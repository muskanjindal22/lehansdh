<?php
/**
 * Commission inquiry handler for lehans.com (DreamHost shared hosting).
 *
 * - Without JavaScript: the form POSTs here and the visitor is redirected to
 *   /thank-you on success, or back to /contact?error=…#form-error on failure.
 * - With JavaScript: the form sends `Accept: application/json` and gets JSON back.
 *
 * Spam protection: a hidden honeypot field, a minimum time-to-submit check
 * (set by JS on the contact page) and a simple per-IP rate limit.
 */

// ---------------------------------------------------------------------------
// Configuration
// ---------------------------------------------------------------------------
const RECIPIENT     = 'info@lehans.com';
// Must be an address on the site's own domain, or DreamHost / receiving servers
// may reject or spam-folder the message (SPF/DMARC).
const FROM_ADDRESS  = 'website@lehans.com';
const FROM_NAME     = 'lehans.com';
const SUBJECT       = 'New inquiry from lehans.com';
const MIN_SECONDS   = 4;      // reject forms submitted faster than this after page load
const MAX_AGE       = 86400;  // reject timestamps older than a day
const RATE_LIMIT    = 5;      // max submissions per IP…
const RATE_WINDOW   = 3600;   // …per this many seconds

const INQUIRY_TYPES = [
    'event'      => 'Event photography',
    'portrait'   => 'Portrait session',
    'print'      => 'Fine art print',
    'commission' => 'Commission',
    'other'      => 'Other',
];

// ---------------------------------------------------------------------------

header('X-Robots-Tag: noindex, nofollow');
header('Cache-Control: no-store');

$wantsJson = isset($_SERVER['HTTP_ACCEPT']) && stripos($_SERVER['HTTP_ACCEPT'], 'application/json') !== false;

function respond(bool $ok, string $error = '', string $code = 'invalid', string $type = ''): void
{
    global $wantsJson;
    if ($wantsJson) {
        http_response_code($ok ? 200 : ($code === 'method' ? 405 : 400));
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => $ok, 'error' => $error]);
        exit;
    }
    if ($ok) {
        header('Location: /thank-you', true, 303);
    } else {
        $query = http_build_query(array_filter(['error' => $code, 'type' => $type]));
        header('Location: /contact?' . $query . '#form-error', true, 303);
    }
    exit;
}

/** Trim, strip control characters (keeping newlines where allowed) and cap length. */
function clean(string $key, int $max, bool $multiline = false): string
{
    $value = isset($_POST[$key]) && is_string($_POST[$key]) ? $_POST[$key] : '';
    $value = str_replace(["\r\n", "\r"], "\n", $value);
    $value = $multiline
        ? preg_replace('/[^\P{C}\n\t]/u', '', $value)
        : preg_replace('/\p{C}/u', '', $value);
    $value = trim((string) $value);
    return mb_substr($value, 0, $max);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    if ($wantsJson) {
        respond(false, 'Method not allowed.', 'method');
    }
    header('Location: /contact', true, 303);
    exit;
}

// 1. Honeypot: real visitors never fill this in. Pretend it worked.
if (!empty($_POST['website'])) {
    respond(true);
}

// 2. Time-to-submit (only enforced when the browser ran the page's script).
$ts = isset($_POST['ts']) ? (int) $_POST['ts'] : 0;
if ($ts > 0) {
    $elapsed = time() - $ts;
    if ($elapsed < MIN_SECONDS || $elapsed > MAX_AGE) {
        respond(false, 'That was a little quick. Please wait a moment and try again.', 'timing');
    }
}

// 3. Validate fields.
$name    = clean('name', 120);
$email   = clean('email', 200);
$phone   = clean('phone', 40);
$typeKey = clean('type', 20);
$message = clean('message', 5000, true);

$type = INQUIRY_TYPES[$typeKey] ?? INQUIRY_TYPES['other'];
$typeKey = array_key_exists($typeKey, INQUIRY_TYPES) ? $typeKey : 'other';

if ($name === '' || $message === '' || mb_strlen($message) < 10) {
    respond(false, 'Please add your name and a few words about the project.', 'missing', $typeKey);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || preg_match('/[\r\n]/', $email)) {
    respond(false, 'Please check your email address.', 'email', $typeKey);
}
if ($phone !== '' && !preg_match('/^[0-9 +().\-\/x]{5,40}$/i', $phone)) {
    respond(false, 'Please check your phone number.', 'phone', $typeKey);
}
// Links are a strong spam signal in a first message.
if (preg_match_all('#https?://#i', $message) > 3) {
    respond(false, 'Please remove some of the links from your message.', 'links', $typeKey);
}

// 4. Simple per-IP rate limit, stored in the system temp dir.
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = rtrim(sys_get_temp_dir(), '/') . '/lehans-contact-' . hash('sha256', $ip);
$now = time();
$hits = [];
if (is_readable($rateFile)) {
    $hits = array_filter(
        array_map('intval', explode(',', (string) file_get_contents($rateFile))),
        fn ($t) => $t > $now - RATE_WINDOW
    );
}
if (count($hits) >= RATE_LIMIT) {
    respond(false, 'Too many messages from this connection. Please try again later or email directly.', 'rate', $typeKey);
}
$hits[] = $now;
@file_put_contents($rateFile, implode(',', $hits), LOCK_EX);

// 5. Send.
$safeName = preg_replace('/["<>\r\n]/', '', $name);
$body = implode("\n", [
    'New commission inquiry from lehans.com',
    str_repeat('-', 40),
    'Name:          ' . $name,
    'Email:         ' . $email,
    'Phone:         ' . ($phone !== '' ? $phone : '(not given)'),
    'Inquiry type:  ' . $type,
    '',
    'Project:',
    $message,
    '',
    str_repeat('-', 40),
    'Sent ' . gmdate('Y-m-d H:i') . ' UTC from ' . $ip,
]);

$headers = [
    'From: ' . FROM_NAME . ' <' . FROM_ADDRESS . '>',
    'Reply-To: ' . ($safeName !== '' ? '"' . $safeName . '" ' : '') . '<' . $email . '>',
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'X-Mailer: lehans.com contact form',
];

$subject = '=?UTF-8?B?' . base64_encode(SUBJECT . ' (' . $type . ') — ' . $safeName) . '?=';
$sent = mail(RECIPIENT, $subject, $body, implode("\r\n", $headers), '-f' . FROM_ADDRESS);

if (!$sent) {
    error_log('lehans contact form: mail() failed for ' . $email);
    respond(false, 'The message could not be sent right now.', 'send', $typeKey);
}

respond(true);
