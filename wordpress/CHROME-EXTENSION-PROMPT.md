# Prompt for the Claude Chrome extension

**Before you paste this:** upload the updated child theme yourself, because the extension can't pick files from your computer.

1. Go to https://lehans.dreamsites.io/wp-admin/ → Appearance → Themes → Add New Theme → Upload Theme.
2. Choose `astra-child.zip` → Install Now → **Replace active with uploaded**.
3. Make sure the parent theme **Astra** is installed. Astra Child should be active and show version 1.1.0.

Then open the WordPress admin in Chrome and paste everything below the line into the Claude extension.

---

You are building the Phillip Lehans Photography website on a WordPress staging site: https://lehans.dreamsites.io/wp-admin/ (I'm already logged in). Use the Gutenberg block editor and the Astra theme with the active **Astra Child** theme (version 1.1.0). The child theme already contains every design section as block patterns (Inserter → Patterns → category **Phillip Lehans**) and the custom block styles. The design is dark and editorial: charcoal background, Playfair Display headings, Cabin text and a slate-blue accent (#546078).

Main rule: **set everything globally in Astra's Customizer and use the patterns.** Don't add custom CSS anywhere (not in Additional CSS, not on blocks), don't set colours or fonts on individual blocks, and don't install page builders. The client must be able to change colours and fonts later from Customizer → Global. If something can't be done with these settings, stop and tell me instead of adding CSS.

Work through the steps in order. After each step, save or publish, then tell me in one line what you did. Ask me before deleting anything.

## Step 1: Basic settings
- **Settings → General:** Site Title `Phillip Lehans`, Tagline `Photography`.
- **Settings → Reading:** tick "Discourage search engines from indexing this site" (it's a staging site).
- **Settings → Permalinks:** Post name.

## Step 2: Global colours (Appearance → Customize → Global → Colors)
Set the **Global Palette** to these values, in this order (Astra names the slots Color 1–9):

| Slot | Use | Hex |
|---|---|---|
| 1 | Brand / accent (buttons, rules) | #546078 |
| 2 | Accent hover | #66738E |
| 3 | Headings | #F1EFEC |
| 4 | Body text | #A7A9B1 |
| 5 | Page background | #1B1C20 |
| 6 | Panel background | #232429 |
| 7 | Second panel | #2A2B31 |
| 8 | Lines and borders | #33353C |
| 9 | Footer background | #15161A |

In the same Colors panel, pick each colour **from the palette** (click the palette swatch, don't type a hex code):
- Text colour → Color 4.
- Link colour → Color 3, Link hover → Color 2.
- Heading colour (H1–H6) → Color 3.
- Site background → Color 5. Content background → Color 5.

## Step 3: Global typography (Customize → Global → Typography)
- **Body:** font family Cabin, weight 400, size 16px, line height 1.75.
- **All headings (H1–H6):** font family Playfair Display, weight 400, line height 1.15, no text transform.
- **Heading sizes** (desktop / tablet / mobile):

| Heading | Desktop | Tablet | Mobile |
|---|---|---|---|
| H1 | 68px | 48px | 40px |
| H2 | 44px | 36px | 30px |
| H3 | 28px | 25px | 23px |
| H4 | 20px | 20px | 19px |
| H5 | 18px | 18px | 17px |
| H6 | 15px | 15px | 15px |

## Step 4: Global buttons (Customize → Global → Buttons)
- Background → Color 1, hover background → Color 2.
- Text → #FFFFFF, hover text → #FFFFFF.
- Border radius 0. Padding 16px top/bottom, 32px left/right.
- Font: Cabin, weight 500, size 12px, uppercase, letter spacing 2.4px (0.2em). Set any of these the panel offers and skip the rest.

## Step 5: Layout (Customize → Global → Container, and Sidebar)
- Container width: 1200px.
- Page layout: **Full Width / Stretched**. Use it for Pages and for Blog/Archive.
- Sidebar: **No Sidebar** everywhere.

## Step 6: Header (Customize → Header Builder)
- **Primary header row:**
  - Left: Site Title & Logo. Show the site title and tagline, no logo image yet.
  - Right: Primary Menu, then a Button.
  - Row height 96px. Background → Color 5. Bottom border 1px in Color 8.
- **Site Title typography:** Cabin, weight 400, 22px, uppercase, letter spacing 5px. Colour → Color 3.
- **Tagline typography:** Cabin, 10px, uppercase, letter spacing 5px. Colour → Color 4.
- **Primary Menu:** link colour → Color 3, hover/active → Color 1 lightened (use Color 2 if there's no lighter option). Font size 14px, letter spacing 1px.
- **Header Button:**
  - Text `Contact`, link `/contact/`.
  - Outline style: transparent background, 1px border in #FFFFFF at about 40% opacity, white text.
  - On hover: background #FFFFFF, text Color 5.
- **Mobile header:** site title on the left, menu toggle on the right. The mobile menu background → Color 6.
- **Transparent Header** (Customize → Header → Transparent Header): leave it **off** for the whole site. Turn it on only for the Home page in Step 9.

## Step 7: Footer (Customize → Footer Builder)
- One centred row, background → Color 9, padding 64px top, 30px bottom. Inside it:
  - An HTML element with `<strong style="letter-spacing:.26em">PHILLIP LEHANS</strong><br><small style="letter-spacing:.58em">PHOTOGRAPHY</small>`. This is the only inline styling allowed; it copies the logo.
  - The Footer Menu (built in Step 10).
  - Social Icons: Instagram → https://www.instagram.com/philliplehans/ and Email → mailto:info@lehans.com. Use outline circle icons.
- Copyright row (below the footer): `© [current_year] Phillip Lehans Photography · New York, NY`, centred, 12px, colour Color 4, top border in Color 8.

## Step 8: Contact form
1. Install and activate the free plugin **WPForms Lite**.
2. Create a form named **Contact** with these fields:
   - Name (required)
   - Email (required)
   - Phone
   - Dropdown "Inquiry" with options Portrait, Wedding, Event, Commercial, Fine art, Other
   - Single line text "Date and location"
   - Paragraph "Message"
3. Submit button text: `Send inquiry`.
4. Notifications:
   - Send To `info@lehans.com`.
   - Subject `New website inquiry from {field_id="1"}`. Use the real Name field ID.
   - Reply-To: the Email field.
5. Confirmation message: "Thank you, your message has been sent. Phillip will be in touch soon."

## Step 9: Pages
For every page below, in the editor's Astra Settings panel:
- Disable the page title.
- Content layout: Full Width / Stretched.
- Sidebar: none.

Then insert the listed patterns in order: block inserter (+) → **Patterns** → **Phillip Lehans**. Don't change the patterns' colours or fonts.

1. **Home** (slug `home`): PL Hero, PL Intro with photo row, PL About Phillip, PL Press band, PL Services rows, PL Portfolio tiles, PL Books, PL Fine art editions, PL Exhibitions, PL Call to action.
   - In this page's Astra Settings, set **Transparent Header: Enabled**.
2. **About** (`about`): PL Page header, PL About Phillip, PL Press band, PL Exhibitions, PL Call to action.
   - Change the page header title to `About`. Replace its image with `phillip-lehans-at-work.jpg`, which is already in the theme. If you can't pick it from the theme, keep the default image.
3. **Services** (`services`): PL Page header (title `Services`), PL Services rows, PL Call to action.
4. **Portfolio** (`portfolio`): PL Page header (title `Portfolio`), PL Portfolio tiles, PL Call to action.
5. Seven child pages with **Parent = Portfolio**. Each one gets PL Page header (title = page name, label `Portfolio`), then the matching **PL Gallery** pattern, then PL Call to action:

   | Page | Slug |
   |---|---|
   | Art & Books | `art-books` |
   | Portrait & People | `portrait-people` |
   | Wedding & Engagement | `wedding-engagement` |
   | Lifestyle & Events | `lifestyle-events` |
   | Homes & Gardens | `homes-gardens` |
   | Brands & Business | `brands-business` |
   | Music & Theater | `music-theater` |

6. **Art & Books** (top level, slug `art-books`): PL Page header (title `Art & Books`), PL Books, PL Fine art editions, PL Call to action.
   - WordPress may change the slug because the Portfolio child uses `art-books` too. If it does, use `art-and-books` and update the "Art & Books" links in the menu.
7. **Contact** (`contact`): PL Page header (title `Contact`), PL Contact.
   - In PL Contact, replace the placeholder paragraph with the **WPForms** block and select the "Contact" form.
   - In the WPForms block's style settings, set field and label colours to match the dark design: labels Color 4, field text Color 3, field borders Color 8, button Color 1. Use the block's own style controls, not CSS.

After inserting patterns, if any block shows "This block contains unexpected or invalid content", click **Attempt Block Recovery**, then save.

## Step 10: Menus (Appearance → Menus)
- **Primary Menu** (assign to Primary Menu / header): Home, About, Services, Portfolio (with the 7 portfolio pages nested under it as a dropdown), Art & Books. Contact is the header button, so leave it out.
- **Footer Menu** (assign to the footer menu location): About, Services, Portfolio, Art & Books, Contact.

## Step 11: Homepage
Settings → Reading → "Your homepage displays: A static page" → Homepage: **Home**.

## Step 12: Check and report
1. Open every page on the front end at full desktop width, then at phone width (use Chrome's device toolbar or narrow the window).
2. Check:
   - The background is dark everywhere.
   - Headings are Playfair Display.
   - Buttons are slate.
   - The header is transparent only over the Home hero.
   - The dropdown shows the 7 portfolio pages.
   - Book links open Amazon in a new tab.
   - Nothing overflows sideways on a phone.
   - The editor shows no block warnings.
3. Send one test message through the contact form. Tell me whether WPForms reports it as sent (Entries are a WPForms Pro feature, so check the notification instead).
4. Finish with a short list: what's done, anything you couldn't do through the settings (and why), and anything that looks different from the design.
