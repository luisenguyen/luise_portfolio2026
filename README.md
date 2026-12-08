# Luise Nguyen — Portfolio Site (v23)

Static site: open `index.html` in a browser, or upload the whole folder to any static host (Netlify, Vercel, GitHub Pages).

## Where to edit
| What | File |
|---|---|
| Projects (cards + case-study modals) | `js/projects.js` — one object per project |
| Companies in the Work section (name, role, dates, order) | `js/projects.js` → `COMPANIES` |
| Which company a project sits under / its order | `js/projects.js` → `"company"` and the project's position in the list (first 6 per company show before "Show N more"; 3 on phones) |
| Toolkit (software logos) | `index.html` → `#skills`; logos in `img/tools/` (official SVGs) |
| Contact links (email, Zalo, Behance, CV) | `index.html` → `#contact` |
| CV | two files: `cv/Linh-Nguyen-CV-Tieng-Viet.pdf` and `cv/Linh-Nguyen-CV-English.pdf` — replace them keeping the same names (export from Illustrator with "Preserve Illustrator Editing Capabilities" OFF to keep it small) |
| Colors | `css/style.css` → `:root` tokens; each version's additions are at the bottom of the file (V2 … V7) |
| Fonts | self-hosted: `css/fonts.css` + `fonts/` — Arimo (Arial look) for the name and headings, Nunito for text (both incl. Vietnamese) |
| Link preview image | `img/og-cover.jpg` (1200×630) |

## After deploying (one-time)
In `index.html`, change `og:image` to the full URL, e.g. `https://your-domain/img/og-cover.jpg`,
so Facebook / Zalo / LinkedIn show the preview image.

## Adding a project
1. Put the images in `img/work/<project-name>/` (01.jpg = cover, 02.jpg … = gallery).
2. Add an object to `PROJECTS` in `js/projects.js` (copy an existing one) inside its company's block,
   with `"company": "os" | "ysnt" | "tdtu" | "sm" | "free"`.
   Filters: `branding social ecommerce landing posm layout video` (space-separated).
3. Optional: `gallery: [...]`, `videos: [{src:'video/x.mp4', poster:'video/x.jpg'}]`, `link: 'https://…'` for a live landing page.
4. Optional: `groups: [{title, images: [...]}]` — gallery split into labelled sets (one per post folder);
   a board can be `{src, spots: [{p: 'x,y x,y …', img: '…'}]}` so each design on it opens on its own;
   `boards: [...]` — wide presentation slides shown full width at the top of the gallery;
   `flipbook: {title, ratio, pages: [...]}` — a magazine/booklet the visitor can leaf through (see "Book & Magazine Design").
5. Optional but recommended: add `"thumb"` (small WebP for the card) and `"ratio"` (cover width ÷ height).
   Without them the card simply uses the full cover image — it still works, just loads more data.

## What changed in v31
- **Project titles on cards stay on one line:** long titles have a short card name (`"short"` in `js/projects.js`, e.g. Christmas 2025); the full title still shows in the case study and on hover. On narrow cards (portrait covers, phones) the title font shrinks down to 13px to stay on one line; only past that does it end in "…".
- **Email in Contact no longer splits mid-word** (it stays on one line, shrinking slightly on narrow cards).
- Toolkit: "Adobe Premiere Pro" → "Adobe Premiere".
- `style.css` and `projects.js` load with `?v=31` so returning visitors get the new version; raise the number on each update.

## What changed in v30
- **Two CVs, Vietnamese and English** (`cv/Linh-Nguyen-CV-Tieng-Viet.pdf`, `cv/Linh-Nguyen-CV-English.pdf`); the old `Luise-Nguyen-CV.pdf` is removed. Hero and About show two buttons ("CV Tiếng Việt", "CV English"); the CV contact card has two links; the footer has "CV (VI)" and "CV (EN)".

## What changed in v29
- **About (01) photo cropped** to the framing the user sent: head down to the first button of the vest, no legs. New file `img/ab-portrait.webp` (815×1120, transparent background kept); `img/ab-img.webp` removed. The photo now fills more of its card.

## What changed in v28
- **"Designer" colour sweep fixed:** the fill now covers the whole word, including the tail of the "g", and no pink outline shows around letters that are already filled. The outline and the fill are two copies of the word that share one moving edge: left of it is colour, right of it is outline.

## What changed in v27
- **Name "Luise Nguyen" no longer breaks mid-word.** The letters are grouped per word (`.hw`, no wrapping inside), and the size now follows the space it has: up to 6.4rem in the 7/12 desktop column (5.4vw), up to 5.6rem when the hero stacks below 992 px (10vw), never below 2.6rem. Checked from 320 to 1920 px wide: always one line.
- **Cover title a little smaller** (up to 8.6rem, 8.4vw).
- **"Designer" animates like "Creative Visual Designer" in the Matias template:** the word is drawn as an outline, and its colour fill (pink-to-violet) sweeps in from the left to full and back out, every 3 s, without stopping. Visitors who turn off motion see it fully coloured.

## What changed in v26
- **Cover page** (new first screen, `#cover`): "Digital Marketing / Designer" large in the centre ("Designer" in the pink-to-violet gradient), "Portfolio 2026" in the bottom-left corner, "Luise Nguyen" in the bottom-right, a small scroll cue in the middle. The title rises in line by line after the loading screen. The hero (photo, name, stats) is now the second screen and plays its entrance when it scrolls into view. Logo and "Home" go to the cover.
- **Heading font → Arimo** (replaces Kanit) for the name "Luise Nguyen" and everything that used Kanit. The reference template (Matias, "Creative Visual Designer") asks for Kanit but never loads it, so visitors see Arial Bold; Arimo has the same shapes and widths as Arial, includes Vietnamese, and is self-hosted (`fonts/arimo-*-wght-normal.woff2`, OFL licence in `fonts/`), so every device shows the same letters. Headings are bold (700).

## What changed in v25
- **Contents (03):** two columns — "Explore The Work / By Category" on the left (narrower, stays in view while you scroll the list on desktop), the 7 categories on the right. Each category now shows its description under the title instead of beside it. On phones the heading sits above the list.
- **Work Showcase rows now glide continuously** (no more one-card jumps): each company's line drifts left at `PF_SPEED` (42 px a second, in `js/projects.js`) in an endless loop — a copy of the cards follows the last one, so it never runs out. It pauses while the pointer is on it, while a card has keyboard focus, and for 8 s after a swipe, wheel or arrow click; the ‹ › arrows still step one project. Rows that fit on screen don't move. Nothing moves for visitors who turn off motion.
- Work Showcase intro line updated ("Open any project to see the full set of visuals"), since the project window no longer shows the brief and approach.

## What changed in v24
- **Work showcase:** each company shows its projects on one line that slides sideways on its own every few seconds (it pauses while you hover, touch or use the keyboard, and stops for people who turn off motion). Arrow buttons step through it; "Show N more" still adds the rest. Speed: `PF_AUTO_MS` in `js/projects.js`.
- **Project window, leaner:** the images come first, then one short summary line and one line of client · year · tools. The Brief / My Approach / Deliverables blocks are no longer shown (their text is still in `PROJECTS` if you want them back).
- **B2B Corporate Gifts — Tết 2026:** the images are now grouped like the source folders: Ads 1 (6), Ads 2 (5), Ads 3 (7), Ads 4 (4).
- **Landing pages:** "Visit live page" is now a large pink-to-violet button that slowly grows and shrinks like breathing, with a soft glow; the "Live" tag on those cards breathes too. Both stay still for visitors who turn off motion.

## What changed in v23
- Background tone: mostly **white**, with soft **pink and lavender/violet** light (aqua and peach removed, colours weaker, an extra white glow); still moving. Light-theme neutrals moved to a near-white lilac (`--bg #F8F7FD`, cards pure white). Dark mode follows the same pink/violet family.
- Square covers for two One Solution projects so the first row is even: Women's Day 20.10 "One Day For Her" now opens on "Deal Xịn Ngập Tràn" (`os-kv-20-10/02.jpg`), Day-Sales Shopee Banners on "X2 Ưu Đãi – Giờ Vàng Săn Deal" (`os-shopee-banners/02.jpg`). The previous covers are still in each case study.

## What changed in v22
- **New main background: a moving pastel gradient** (pink, lavender, sky blue, aqua, peach — the holographic / frosted look of the two reference images). It is built from a base gradient, a slowly turning colour wash, five drifting colour lights and two thin light rings, all moving continuously behind the page. Light theme surfaces switched from warm beige to a cool off-white to match; the big watermark letters/numbers are now frosted white. Dark mode uses the same colours as deep glowing light. "Reduce motion" on a device stops the movement.
- **Contact ("Got a project in mind?")** now sits in the same dark panel as the Toolkit (navy, magenta glow, pink label and accent); the four contact cards are dark glass with a pink icon and a small arrow. Content unchanged.
- Fixed: the new light-theme colours briefly overrode the dark theme ("Get In Touch" text was invisible in dark mode).

## What changed in v21
- **Toolkit** redesigned: a dark navy panel with a magenta glow (pink label and accent), and each tool is a tall frosted-glass card with a large logo and what it is used for, the tool name underneath. Same content as before, minus **Microsoft Office** (12 tools: 6 design & video, 6 generative AI). ChatGPT, CapCut and Midjourney logos show in white on the dark panel.
- **Hero stats are back** on the photo, as in the earlier portfolio: "30+ Campaigns" and "3 Years Experience" (glass cards, count up on load). Edit them in `index.html` → `#hC1`, `#hC2` (`data-count`).
- **New "Contents" section** (between Toolkit and Work): an index of the work by category — E-Commerce Visuals, Social Media & Key Visuals, Short Video & Gen AI, Landing Pages, POSM & Print, Layout & Editorial, Branding — each with a one-line description, its project count (counted automatically) and an arrow; clicking a row opens Work Showcase filtered to that category. Section numbers are now 01–05.

## What changed in v20
- **Headings in Kanit**, the font of "Creative Visual Designer" in the Matias template: the name, the logo, section titles, company names, project and tool titles, the case-study title and summary, and the big section numbers. Weight 600 for headings (as in the template), 500 for small titles. Body text stays **Nunito**.
- Kanit is self-hosted with Vietnamese (`fonts/kanit-{latin,latin-ext,vietnamese}-{400,500,600,700}-normal.woff2`, SIL Open Font License). Link-preview image redone with Kanit headings.

## What changed in v19
- **Glass look** (frosted / "liquid glass", in the spirit of the Visiblo template):
  - Soft colour light (pink, violet, blue, orange) sits behind the whole page and drifts slowly; sections are now transparent so it shows through. Strongest in dark mode.
  - Project cards, toolkit tiles, contact cards, filter pills, outline buttons, section labels, the dark-mode button and the case-study window are frosted glass: see-through fill, background blur, a thin light border and an inner highlight.
  - The menu bar turns into a floating glass bar once you scroll.
  - On Chrome/Edge (desktop) the menu bar, labels and outline buttons also bend what is behind them slightly (an SVG "refraction" filter). Safari, Firefox and phones get the plain frosted blur.
  - Phones use a lighter blur and still colour light, so scrolling stays smooth; "reduce motion" stops the drift.
- Fixed: in dark mode some text in the case-study window (client, year, headings) was dark on dark.
- All of it lives in the "V19 — Glass look" block at the end of `css/style.css` (colours in `--gl-*` and `.aura i` rules).

## What changed in v18
- Daily Weather Forecast — AI Shorts: "Nắng trưa Thanh Hóa…" removed (12 Shorts now).
- Each Short shows its **YouTube view count** under the title, plus the series total above the grid. The numbers are a snapshot from YouTube (07/12/2026, field `views` and `youtubeViewsAsOf` in `js/projects.js`).
  - **Live counts (optional):** create a YouTube Data API v3 key (Google Cloud console → APIs & Services → enable "YouTube Data API v3" → Credentials → Create API key → restrict it to your website's domain) and paste it into `const YT_API_KEY = ''` in `js/projects.js`. The counts then refresh every time the case study opens; without a key the snapshot stays.
- Shorts play **inside the page**: clicking a tile swaps in the YouTube player right there (one Short plays at a time; closing the case study stops it). The "YouTube ↗" link under each tile is gone. This works once the site is online (or served by a local web server). Opening `index.html` straight from a folder, or the claude.ai preview, cannot embed YouTube; there the tile opens the Short on YouTube instead.

## What changed in v17
- **One font for the whole site: Nunito** — a rounded sans-serif that is easy to read, with full Vietnamese support (self-hosted variable font, weights 200–1000, `fonts/nunito-*.woff2`, SIL Open Font License). It replaces Phudu (the condensed all-caps display face) and Instrument Sans (body text, which had no Vietnamese glyphs, so Vietnamese words used to fall back to a system font).
- Headings now keep the case they are typed in ("Luise Nguyen", "Work Showcase"); heading letter-spacing loosened for the wider letters. Link-preview image (`img/og-cover.jpg`) redone in Nunito.

## What changed in v16
- Project order: **Ton Duc Thang University** — UAV Competition 2024, AUN-QA, Admissions 2025, Book & Magazine Design, then Graduation & Welcome K28, Discovery Day, Desk Calendar (behind "Show 1 more"). **Freelance & Personal** — Sunhouse first, then DNC Body Scrub, Aura Clinic, DNC Catalogue, Print Ads, Changi.

## What changed in v15
- **One Solution → new project "Daily Weather Forecast — AI Shorts"** ("Dự Báo Thời Tiết Mỗi Ngày", Khúc Chạm Channel, 13 episodes, 38 projects in total). The case study embeds each YouTube Short: a 9:16 tile with the episode thumbnail — click it and the YouTube player loads in place (youtube-nocookie.com, nothing from YouTube loads before the click). Each tile also links to the Short on YouTube.
- To add or change Shorts: `js/projects.js` → that project's `youtube: [{id, title, poster}]` (id = the part after `/shorts/`; poster = `img/work/os-weather-shorts/NN.jpg`).
- In "All", One Solution shows Livestream, 20.10, Shopee Banners, Social Media Assets, AI Short Videos and the weather series first; Website Banners, Shopee Thumbnails and Mid-Autumn 2026 sit behind "Show 3 more".

## What changed in v14
- **SM E-Commerce → new project "Short-Form Video — ShopMi App"** (37 projects): 6 vertical videos from `Short Video/SM` — "Rinh iPhone 15 Pro Max" referral teaser, "Mừng Đại Lễ" motorbike cashback teaser, coffee-frother, shoe-dryer and kids' ride-on car reviews, and the "rút tiền từ ví ShopMi" app tutorial. Compressed to 720 px wide (`video/sm-short-video-01…06.mp4` + poster JPGs); cover = three frames (`img/work/sm-short-video/01.jpg`). SM now shows 3 projects in one row.

## What changed in v13
- **Toolkit → Generative AI** now also lists ChatGPT, Gemini and Google Flow (6 tools: Claude, ChatGPT, Gemini, Google Flow, Veo 3, Midjourney). Google Flow uses its official app icon (`img/tools/google-flow.png`).
- **Work Showcase layout**: each company now has a full-width header row on top — number + company name on the left; role, dates and note on the right with the project count — and its projects underneath.
- Projects sit in **justified rows** of 3 (2 on tablets, 1 on phones): every cover in a row has the same height and each row spans the full width, so the blocks look even. A short last row keeps a normal height and is centred. Cards read left to right (01 02 03 / 04 05 06). Covers taller than 3:4 or wider than 1.8:1 are cropped slightly in the grid (the full image is in the case study).

## What changed in v12
- **Title → Digital Marketing Designer** (hero, page title, search/social description, profile data, link preview image).
- **Leaner page — what the CV already says is no longer repeated**: hero counters, About details/stats, the Experience & Education timeline, What I Do (services + process) and the contact form are gone. About is 2–3 sentences; Contact is four direct links (email, phone/Zalo, Behance, CV). Nav: About · Toolkit · Work · Landing Page · Contact.
- **Toolkit** replaces Skills: official logos of Photoshop, Illustrator, InDesign, Premiere Pro, CapCut, Canva, Microsoft Office, Claude, Veo 3 (Google DeepMind logo) and Midjourney, each with one line on what it is used for.
- **Work Showcase** (was "Recent Projects"): "All" is grouped by company — One Solution, Yen Sao Nha Trang, Ton Duc Thang University, SM E-Commerce, Freelance & Personal. (v13: header row on top, justified rows below.) Up to 6 per company (3 on phones) with "Show N more from …"; category filters keep the grouping and hide companies with no match.
- Note: the CV PDF itself still says "Graphic Designer" — update it in Illustrator if the title should match.

## What changed in v11
- Landing Page covers "Bộ Quà Tặng Tết 2026" and "Đặt Bánh Trung Thu" are now real captures of each page's first screen (desktop for Tết, mobile for the QR order page).

## What changed in v10
- **Image viewer**: every image in a case study opens full size with ← / → buttons (and arrow keys / swipe) through the whole project.
- **Clickable boards**: on Aura Clinic, Product Social Posts and App Campaign Key Visuals each design on a presentation board can be clicked to open the single file (or a sharp crop of the 8000-px slide when no single file exists).
- **App Campaign Key Visuals** now also holds "Tháng Của Nàng" and "Mừng Đại Lễ"; removed "Tung deal 0 đồng", "Valentine năm nay" and the pink 8/3 pop-up.
- **Grouped galleries** (one labelled row per folder): Social Media Assets (Post 1–10), Mid-Autumn 2026, Sunhouse.
- **Covers**: DNC Body Scrub (logo wall), Sunhouse ("Gió lành mát dịu"), Women's Day 20.10 YSNT ("Yến ngọt trao nàng"), Cơ Hội Hợp Tác (real page from the PDF).
- **Landing pages**: Showroom Franchise + Online Store Partner merged into "Cơ Hội Hợp Tác" (their parent page; one live link).
- **Magazine**: the PDF has 2-page spreads — split into 70 single pages, so the flip-book shows the same facing pages as the PDF.
- Admissions 2025: removed the booth board. 36 projects in total.

## What changed in v9
- **Layout like the 2025 PDF portfolio**: 15 projects that also appear in the old portfolio now open with its presentation boards (45 slides, full width, same order as the PDF), followed only by the extra images not already on a board. The category menu on the old slides was cropped off.
  DNC Body Scrub · Product Social Posts · App Campaign · Tháng Của Nàng · Mừng Đại Lễ · Aura Clinic · UAV · AUN-QA · Discovery Day · Admissions 2025 · Desk Calendar & Tết 2025 · Graduation & K28 · Print Ads · DNC Catalogue · Changi brochure.
- **Book & Magazine Design** (was "Tài Chính Xanh" Book Cover): adds the 36-page magazine "Nhịp Sống TDTU 2024" as a page-turning flip-book (StPageFlip, MIT — `js/page-flip.browser.js`). Drag a corner, click the page edges, use the arrow buttons/keys or go full screen.
- UAV Competition 2024: removed the invitation card that did not belong to the event.
- Duplicate single images now shown on the boards were removed from `img/work/` (site is smaller).

## What changed in v8
- **One Solution added** (07/2026 – present, Graphic Designer): About text, timeline, "4+ companies" stat and search-engine profile updated; Yen Sao Nha Trang dates set to 06/2025 – 06/2026.
- **8 new projects** (40 in total): TikTok Livestream Backgrounds (featured, first), Day-Sales Shopee Banners, Day-Sales Website Banners, Shopee Product Thumbnails — 3 Brands, Women’s Day 20.10 "One Day For Her", Social Media Assets — Day-Sales Brands, Mid-Autumn 2026 "Đón Ngày Thu Về", AI Short Videos.
- **14 new videos** in `video/os-*` (livestream backgrounds, 20.10 motion clips, AI short videos).
- **More work in existing projects**: DNC Body Scrub (+11 branding/stationery mockups), DNC Body Scrub Catalogue (+17 pages), Product Social Posts (+1).
- **Featured 9**: Livestream Backgrounds replaces App Campaign Key Visuals (still in the full list). "Show 31 more projects".
- Landing Page projects unchanged from v7.

## What changed in v7
- **Work section**: opens on 9 featured projects with a "Show 23 more projects" button; filter buttons show project counts.
- **Faster**: cards use WebP thumbnails (covers 6.6 MB → 1.6 MB) and lazy-load; grid lays out before images arrive.
- **Mobile hero** now shows the portrait (it was hidden below 992px).
- **Fixes**: lower project cards no longer wait up to 2.5 s to appear; About title animation; video badge overlapping "View case study" on hover; custom cursor only on mouse devices.
- Self-hosted fonts, JSON-LD profile for search engines, 1200×630 link preview image, unused icon fonts removed.
