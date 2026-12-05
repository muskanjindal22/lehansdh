# Phillip Lehans Photography: lehans.com

A static Astro site for Phillip Lehans, a photographer, artist, author and art advisor. It replaces the old site builder version of lehans.com.

- **Spacefast preview:** https://remote-feed.space.fast (builds automatically on every push to `claude/beautiful-heisenberg-fozqw5`; the contact form doesn't send there because it needs PHP)
- **Staging:** https://lehans.dreamhosters.com
- **Production:** https://lehans.com
- **Hosting:** DreamHost shared hosting (Apache + PHP). The site is plain static files plus one PHP script for the contact form.

---

## Quick start

Requires Node.js 22 or newer.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # writes the site to dist/
npm run preview    # serves dist/ locally
```

The first build takes about 3 minutes because it makes AVIF/WebP/JPEG versions of every photo at several sizes. Later builds reuse a cache and take seconds.

| Script                 | What it does                                                |
| ---------------------- | ----------------------------------------------------------- |
| `npm run dev`          | Local dev server with hot reload                            |
| `npm run build`        | Production build into `dist/` (what Spacefast runs)         |
| `npm run build:dreamhost` | Build + add the Apache `.htaccess` for DreamHost         |
| `npm run preview`      | Serve the built `dist/` folder                              |
| `npm run check`        | Type-check `.astro` and `.ts` files                         |
| `npm run fetch-images` | Re-download the original photos (`-- --force` to overwrite) |
| `npm run deploy`       | rsync `dist/` to DreamHost (reads `.env`)                   |

---

## Project structure

```
├── deploy/dreamhost/
│   └── .htaccess              HTTPS, strip www, redirects, clean URLs, caching, 404
├── public/
│   ├── contact.php            Contact form handler (mail() → info@lehans.com)
│   ├── favicon.svg
│   └── robots.txt
├── scripts/
│   ├── fetch-images.mjs       Downloads the photos into src/assets/images/
│   └── deploy.mjs             rsync deploy using .env
├── src/
│   ├── assets/images/<gallery>/   Original photographs (optimised at build time)
│   ├── components/
│   │   ├── CTA.astro          Navy "Have a moment worth keeping?" block
│   │   ├── Footer.astro
│   │   ├── Header.astro       Logo, nav, mobile full-screen menu, Inquire
│   │   ├── Lightbox.astro     Native <dialog> lightbox (keyboard, swipe, focus trap)
│   │   └── SEO.astro          Title, description, canonical, Open Graph, Twitter
│   ├── data/
│   │   ├── site.ts            Contact details, press, books, exhibitions, services
│   │   └── works.ts           Every portfolio photo: image, alt text, caption, category
│   ├── layouts/
│   │   └── BaseLayout.astro   <html>, fonts, header, footer, scroll animations
│   ├── pages/
│   │   ├── index.astro        Home (with Person + ProfessionalService JSON-LD)
│   │   ├── portfolio.astro    Filterable archive (All/Portraits/Events/Commercial/Landscape/Author)
│   │   ├── services.astro     Events, Portraits, Fine Art Prints
│   │   ├── about.astro
│   │   ├── contact.astro
│   │   ├── thank-you.astro
│   │   └── 404.astro
│   └── styles/global.css      Design tokens and base styles
├── astro.config.mjs
└── .env.example
```

---

## Adding photos to the portfolio

1. **Drop the file** into a folder under `src/assets/images/`, e.g. `src/assets/images/homes-gardens/sag-harbor-kitchen.jpg`. Use the largest original you have; the build makes every size and format.
2. **Import it and add one entry** in `src/data/works.ts`:

   ```ts
   import kitchen from '../assets/images/homes-gardens/sag-harbor-kitchen.jpg';
   // …
   { src: kitchen, category: 'Commercial', caption: 'Private residence, Sag Harbor — 2025',
     alt: 'Sunlit kitchen with a long oak table and open shelves of white ceramics.' },
   ```

   - `alt` (required) describes the photo for screen-reader users.
   - `category` is one of the portfolio filters: Portraits, Events, Commercial, Landscape, Author. To add a filter, add it to `categories` in the same file.
   - The order in the list is the order on the page. Filters can be linked directly, e.g. `/portfolio?filter=portraits`.
3. Run `npm run dev` to check it, then build and deploy.

> Don't add any images from `images.remixer.ai`. Those were AI placeholders from the old site builder, not Phillip's work (the old Services page used them; the new one uses his photographs).

---

## Contact form

`public/contact.php` handles the form on `/contact`:

- Validates and sanitises every field, then sends a plain-text email to `RECIPIENT` (top of the file, currently `info@lehans.com`) via PHP `mail()`.
- **From:** `website@lehans.com` (on the site's own domain, so SPF/DMARC pass). **Reply-To:** the visitor, so "Reply" goes straight to them.
- Spam protection: a hidden honeypot field, a minimum time-to-submit check (4 seconds), a link-count check and a per-IP rate limit (5 per hour).
- **Without JavaScript:** a normal form post. It redirects to `/thank-you` on success, or back to `/contact?error=…#form-error` with an error message.
- **With JavaScript:** sends via `fetch` and shows an inline thank-you.
- `?type=print|portrait|commission|event|other` preselects the inquiry type. The service cards on the home page link to `/contact?type=…`.

**Before launch:** send a test inquiry on staging. DreamHost may need `website@lehans.com` to exist as a mailbox or forwarder for mail to deliver reliably.

---

## Deploying to DreamHost

### 1. Build

```bash
npm run build:dreamhost
```

Everything the server needs is in `dist/`, including `contact.php`. This also copies in `.htaccess` from `deploy/dreamhost/`. (`npm run deploy` adds it too, so it can't be forgotten.)

> `.htaccess` is kept out of `public/` because Spacefast rejects it (`static_control_file_not_supported`). Plain `npm run build` gives a clean `dist/` that Spacefast accepts.

### 2. Upload

**Option A: `npm run deploy` (recommended)**

```bash
cp .env.example .env   # once, then fill in your DreamHost SSH user, host and folder
npm run deploy -- --dry-run   # preview the changes
npm run deploy
```

**Option B: rsync by hand**

```bash
rsync -avz --delete --exclude=.well-known/ dist/ USER@HOST:/home/USER/lehans.dreamhosters.com/
```

**Option C: SFTP client** (Cyberduck, Transmit, FileZilla)
Run `npm run build:dreamhost` first, then connect over SFTP to your DreamHost server and upload the *contents* of `dist/` (not the folder itself) into the domain's folder, e.g. `/home/USER/lehans.com/`. Make sure hidden files are shown so `.htaccess` is uploaded too.

> The domain's user needs SSH/SFTP enabled in the DreamHost panel (**Websites → SFTP Users & Files**).

### Staging → production

1. Deploy to the staging folder (`lehans.dreamhosters.com`) and check everything there. Staging sends an `X-Robots-Tag: noindex` header, so search engines ignore it.
2. Change `DEPLOY_PATH` in `.env` to the `lehans.com` folder and deploy again.
3. Make sure HTTPS (Let's Encrypt) is enabled for `lehans.com` in the DreamHost panel *before* go-live, since `.htaccess` forces HTTPS.

### What `.htaccess` does

- Forces HTTPS and strips `www.`
- `/about`, `/services`, `/portfolio` and `/contact` keep the same URLs as the old site, so no redirects are needed.
- Clean URLs: `/about` serves `about.html`. `/about.html` and `/about/` redirect to `/about`.
- `ErrorDocument 404 /404.html`
- One-year immutable caching for `/_astro/*` (fingerprinted CSS, JS and images). HTML is always revalidated.
- Gzip, security headers, and `noindex` on `*.dreamhosters.com`.

---

## Open questions and defaults (please confirm with the client)

1. **Location.** The old site mentions both New York and Boston. The site uses **"New York, NY"** everywhere (footer, contact page, structured data); Boston appears only as his birthplace. To change it, edit `location` in `src/data/site.ts`.
2. **Copy** is taken from lehans.com verbatim. Captions for photos that had none on the old portfolio (e.g. "Lifestyle portrait", "Fragrance still life") are descriptive placeholders.
3. **Portfolio categories.** A "Commercial" filter was added alongside the old site's four. Check the category given to each photo in `src/data/works.ts`.
4. **Image re-mapping.** Several captions in the brief didn't match what the photos show, so photos were filed by what they actually show. Each change is listed below so the client can confirm or correct it.

### Image re-mapping

| File (`account-76248/…`) | Brief said | Photo actually shows | Now used in / caption |
| --- | --- | --- | --- |
| `0c420040a7ef2b05.jpg` | Art and Books, "Hamptons fine art landscape" (**Home hero**) | Woman in sports top in front of a colourful mural | **Lifestyle and Events**, "Lifestyle portrait against a mural" |
| `8b570563e442643d.jpg` | Art and Books, "Fine art. Limited edition." | Pinhole seascape at dusk | Art and Books, **now the Home hero** (and default social-share image) |
| `8cc00ff9726d8907.jpg` | Portraits, "Portrait — film, natural light" | YSL fragrance bottles, still life | **Brands and Business**, "Fragrance still life" |
| `a779612ad1a49dd3.jpg` | Weddings, "Documentary wedding photograph" | Guitarist performing on a lawn | **Music and Theater**, "Acoustic performance" |
| `959fbea58835ff5c.jpg` | Lifestyle, "Celebration — 2024" | Bride and wedding party on church steps | **Wedding and Engagement**, caption kept |
| `eb9cbaac78a257b8.jpg` | Homes and Gardens, "Hamptons Resort Photography" | Women in yellow dresses with a surfboard on a beach | **Lifestyle and Events**, caption kept |
| `8710dd57e174ed90.jpg` | Lifestyle, "Jewish Center, East Hampton, NY" | Timber garden pavilion (architecture) | **Homes and Gardens**, caption kept |
| `1e034fb2df5eea43.jpg` | About, "Phillip Lehans darkroom" | Phillip on a tall ladder photographing among trees | About, "Phillip at work on location" |
| `a3bc7c175d424cca.jpg` | About/Contact, "Phillip Lehans studio" | Gallery space with his large seascape print | Contact page, described as a gallery |

To move a photo, move its file between folders, update the `src:` path in the Markdown, and update the mapping in `scripts/fetch-images.mjs`.

---

## Notes

- **Design** uses the lehans.com palette (white, ink `#0A0A0A`, navy `#001F5B`) and its typefaces: Archivo for headlines, Fraunces italic for the navy accent word, DM Sans for text. Fonts are self-hosted from `@fontsource`, so the site makes no Google Fonts requests.
- **JavaScript** is small and progressive: the header menu, scroll animations, filmstrip buttons, lightbox and form enhancement come to about 4 KB gzipped per page. Everything works without JS (the lightbox falls back to opening the image).
- **Motion** respects `prefers-reduced-motion`: no fade-ins, zooms or smooth scrolling.
- The **© year** in the footer is set at build time, so rebuild once a year (any deploy does it).
