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
│   │   ├── CTA.astro          "Have a moment worth keeping?" block
│   │   ├── Footer.astro
│   │   ├── Gallery.astro      Justified, uncropped gallery grid
│   │   ├── Header.astro       Logo, Work dropdown, mobile full-screen menu, Inquire
│   │   ├── Lightbox.astro     Native <dialog> lightbox (keyboard, swipe, focus trap)
│   │   └── SEO.astro          Title, description, canonical, Open Graph, Twitter
│   ├── content/galleries/     One Markdown file per category page
│   ├── content.config.ts      Gallery collection schema
│   ├── data/site.ts           Contact details, press, books, services, inquiry types
│   ├── layouts/
│   │   ├── BaseLayout.astro   <html>, fonts, header, footer, scroll fade-in
│   │   └── GalleryLayout.astro  Shared layout for all 7 category pages
│   ├── pages/
│   │   ├── index.astro        Home (with Person + ProfessionalService JSON-LD)
│   │   ├── [slug].astro       Builds the 7 category pages from the collection
│   │   ├── about.astro
│   │   ├── contact.astro
│   │   ├── thank-you.astro
│   │   └── 404.astro
│   └── styles/global.css      Design tokens and base styles
├── astro.config.mjs
└── .env.example
```

---

## Adding photos to a gallery

1. **Drop the file** into the gallery's folder, e.g.
   `src/assets/images/homes-gardens/sag-harbor-kitchen.jpg`.
   Use the largest original you have (2000 px or more on the long edge is ideal). Don't resize or crop it: the build does that, and the gallery shows each photo at its own aspect ratio.
2. **Add one entry** to the gallery's Markdown file, e.g. `src/content/galleries/homes-gardens.md`:

   ```yaml
   images:
     - src: ../../assets/images/homes-gardens/jewish-center-east-hampton.jpg
       alt: …
       caption: Jewish Center, East Hampton, NY
     - src: ../../assets/images/homes-gardens/sag-harbor-kitchen.jpg   # ← new
       alt: Sunlit kitchen with a long oak table and open shelves of white ceramics.
       caption: Private residence, Sag Harbor — 2025
   ```

   - `alt` (required) describes what's in the photo for people using screen readers. One plain sentence is enough.
   - `caption` (optional) shows on hover and in the lightbox.
   - The order in the file is the order on the page.
3. Run `npm run dev` to check it, then build and deploy.

To change a gallery's **cover** (its tile on the home page), point `cover:` at a different image and update `coverAlt:`. To change the **order** of the categories, edit `order:`.

The layout adapts to the number of photos: one photo is shown large like a framed print, a few fill one row, and larger sets flow into justified rows (tested up to 50+).

> Don't add any images from `images.remixer.ai`. Those were AI placeholders from the old site builder, not Phillip's work.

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
- 301 redirects from the old site: `/portfolio` → `/`, `/services` → `/#services`. `/about` and `/contact` keep the same URLs.
- Clean URLs: `/about` serves `about.html`. `/about.html` and `/about/` redirect to `/about`.
- `ErrorDocument 404 /404.html`
- One-year immutable caching for `/_astro/*` (fingerprinted CSS, JS and images). HTML is always revalidated.
- Gzip, security headers, and `noindex` on `*.dreamhosters.com`.

---

## Open questions and defaults (please confirm with the client)

1. **Location.** The old site mentions both New York and Boston. The site uses **"New York, NY"** everywhere (footer, contact page, structured data); Boston appears only as his birthplace. To change it, edit `location` in `src/data/site.ts`.
2. **Category intro copy.** The one-line intros on the 7 category pages are placeholders, marked `# TODO client copy` in each `src/content/galleries/*.md` and `<!-- TODO client copy -->` in the page HTML.
3. **Thin galleries.** Homes and Gardens has 1 image. Weddings, Lifestyle, Brands and Music have 2 each. The layout handles this, but they need more photos.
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

- **Fonts** are self-hosted from `@fontsource` (Instrument Serif for display type, Inter for text), with no Google Fonts requests.
- **JavaScript** is small and progressive: the header menu, scroll animations, filmstrip buttons, lightbox and form enhancement come to about 4 KB gzipped per page. Everything works without JS (the lightbox falls back to opening the image).
- **Motion** respects `prefers-reduced-motion`: no fade-ins, zooms or smooth scrolling.
- The **© year** in the footer is set at build time, so rebuild once a year (any deploy does it).
