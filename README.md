# Luise Nguyen — Portfolio Site (v51)

Static site: open `index.html` in a browser, or upload the whole folder to any static host (Netlify, Vercel, GitHub Pages).

## Where to edit
| What | File |
|---|---|
| Projects (cards + project pages) | `js/projects.js` — one object per project |
| Companies in the Work section (name, role, dates, order) | `js/projects.js` → `COMPANIES` |
| Which company a project sits under / its order | `js/projects.js` → `"company"` and the project's position in the list (first 6 per company show before "Show N more"; 3 on phones) |
| Toolkit (software logos) | `index.html` → `#skills`; logos in `img/tools/` (official SVGs) |
| Contact links (email, Zalo, Behance, CV) | `index.html` → `#contact` |
| CV | two files: `cv/Linh-Nguyen-Multimedia-Designer-CV-English.pdf` and `cv/Linh-Nguyen-Multimedia-Designer-CV-Tieng-Viet.pdf` — replace them keeping the same names |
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

## What changed in v51
- **Title is now "Multimedia Designer"** everywhere: cover ("Multimedia / Designer"), hero, page title, search/social description, profile data (JSON-LD) and the link-preview image `img/og-cover.jpg` (same Kanit 500 pink line, only the words changed).
- **New CVs (Multimedia Designer):** `cv/Linh-Nguyen-Multimedia-Designer-CV-English.pdf` and `cv/Linh-Nguyen-Multimedia-Designer-CV-Tieng-Viet.pdf`; every CV link (menu, Resume dropdown, hero, contact card, footer) points to them. The old CV files are removed. New file names, so nobody gets a cached old CV.
- `projects.js?v=51`, `style.css?v=51`, `main.js?v=51`.

## What changed in v50
- **Removed Day-Sales — Shopee Banners** (data, `img/work/os-shopee-banners/`, cover and cover spec).
- **Yen Sao Nha Trang — Shopee Store split in two** so 01 E-commerce & Landing Page keeps 9 projects:
  - *Yen Sao Nha Trang — Shopee Store 2025* (`shopee-store-design`, unchanged link): the red 2025 sale system (`01`–`10`), the 2025 storefront in the Shopee app (`11`, `12`) and the store results.
  - *Yen Sao Nha Trang — Summer Sales 2026* (new, `shopee-summer-sales-2026`, project title “Shopee Summer Sales 2026”): May and June 2026 store takeovers, store sections, May / June fanpage posts with the motion ad, and the mid-June Combo 12 lọ add-on (`13`–`27`, both videos). Main image `20.jpg` (Flash Sale Bùng Nổ); card = three store sections side by side (`tri`, new `th` height option in `make_covers.py`).
- **Day-Sales — Brand Social Posts** regrouped by format, four blocks: 01 Daysales — Fanpage posts (Post 5, Post 1, Post 8) · 02 Daysales — TikTok photo posts (Post 9, Post 4, Post 3, Post 8 carousels) · 03 Khuc Cham Plaza — Fanpage posts (the three single posts, then Post 2 and Post 4) · 04 Khuc Cham Plaza — TikTok photo posts (Post 7, Post 6). An `fb` block with `posts` takes `row: 'fbflex'` (posts 380 px, wrapped, last row centred) or `row: 'ttrow'` (TikTok phones 262 px, four to a row).
- **Title rule “[Brand] Project”** for every card title, project-page heading and brand-led block heading (e.g. “[Daysales] Shopee Thumbnails”, “[Daysales & Yen Sao Nha Trang] Livestream Backgrounds”, “[Marble Caffè & UNICEF] Print Ads”, “[Khuc Cham Plaza] Fanpage Posts”). **The brand is spelled “Daysales”** everywhere on the site (was Day-Sales) — only the internal project title “Social Media Assets — Day-Sales Brands” keeps the old spelling because the page link is built from it.
- **New cursor:** a holographic glass arrow (pink → lavender → sky blue, light violet rim and thickness, glossy edge) drawn as inline SVG in `#cI`, tip exactly at the pointer, with a soft magenta/violet glow (`#cO`) trailing behind. Over links, buttons and cards the arrow grows and tilts and the glow widens; a click squeezes it. The system cursor is hidden only after a real mouse moves (`html.cc`, mouse + width ≥ 769 px); text fields keep the text cursor; the cursor hides when the mouse leaves the window. Hover is now detected for every clickable element, also ones added later (project pages).
- **[Yen Sao Nha Trang] 12.12 & Christmas:** removed the flat Shopee-store design (`ysnt-christmas-2025/08.jpg`); the store takeover block keeps the live screenshot from the Shopee app (`09.jpg`).
- **[Yen Sao Nha Trang] 12.12 & Christmas** rebuilt as ordered blocks: Key visual · Marketplace & web banners · **Fanpage posts** (02, 03 as two single posts on CTCP Yến Sào Nha Trang) · **Sale videos on Reels & TikTok** (video 01 as a Facebook Reel on the fanpage, video 02 as a TikTok video post on the CTCP Yến Sào Nha Trang channel) · Shopee store takeover (09). New post options: `reel:1` + `vid` (Facebook Reels phone: Reels top bar, Like / Comment / Share, page name + “Theo dõi”, original-sound line) and `tt:1` + `vid` (TikTok phone playing a video). Videos play muted in a loop; the speaker button turns the sound on (one video at a time).
- **Video sections with more than 4 clips** (Daysales AI Product Videos 7, Yen Sao Nha Trang Motion Videos 6, Short Videos 6): 4 to a row, unfinished last row centred (`.pmvids.c4`; 3 to a row on tablets, 2 on phones).
- **[Nest Art Paradise] Partner Standees & Landing Page:** the hotel block is now a flow — print standee, digital standee, a “Scan” cue, then the new landing page (`ysnt-nest-art-paradise/10.jpg`, from `Social Media/7. Nha Trang Prince Hotel/Giao diện Landing Page.jpg`) inside a phone with a status bar and a browser address bar showing the link the standee QR code opens (paradise.nestart.vn/ntph, read from the QR). Block type `qrflow` (`imgs`, `labels`, `phone`, `url`, `phoneLabel`).
- **[Yen Sao Nha Trang] Summer Sales 2026 — Mid-June add-on:** one row across channels — the Shopee app screenshot, the animated banner as a video post on the CTCP Yến Sào Nha Trang fanpage, and the Zalo banner inside a **Zalo OA broadcast** (new post kind `zalo:1`: blue OA header with the verified badge and “Tài khoản OA”, send time, a card with the banner, title, text and views, the message bar; `shot` = a plain phone screenshot; row `mixrow`). The desktop website banner is shown on ysnt.vn (`site` block).
- **[Yen Sao Nha Trang] Tet 2026 — Sale posts:** the three square posts are single posts on the CTCP Yến Sào Nha Trang fanpage.
- **[Yen Sao Nha Trang] Tet 2026 Corporate Gifts:** Ads 1–4 are now four sponsored multi-image posts from the CTCP Yến Sào Nha Trang fanpage (two to a row, `row: 'fb2'`; one large image on top and three below, “+N” for the rest), images in the order of the file names in `Social Media/2. Yến Sào Nha Trang/Campaign B2B (Tết 2026)/Ads 1–4` (Ads 1 ends with the “Quà Tết Doanh Nghiệp 2026” key visual). Post options `ad: 1` (“Được tài trợ” under the page name) and `cta: {h, btn, site}` (the ad's grey call-to-action bar, here “Quà Tết Doanh Nghiệp 2026 · Gửi tin nhắn”). The images moved from `groups` into the gallery.
- **Scroll cue on the Shopee app phones** (every `app` block): a soft fade and a bobbing “Scroll to see more” tag with a mouse-wheel icon at the bottom of the screen, a thin magenta-violet progress bar on the right, and a one-time peek — when a phone comes into view the screen glides down a little and back (phones in a row take turns). The tag fades once the visitor scrolls or reaches the end; nothing shows when the content fits; no peek with reduced motion (`scrollCue`, `.scue`, `.scbar`).
- **[Yen Sao Nha Trang] Zalo Mini App Launch — Zalo banner:** the 16:9 banner now sits in the hero slot of the CTCP Yến Sào Nha Trang **Zalo Mini App home screen** (block `zmini`: status bar, header with logo, title, cart, chat and Zalo's “••• | ✕” capsule, “Bạn đang cần gì?” search, the banner, six round red-and-gold category icons, “Sản phẩm bán chạy” with placeholder cards, the floating call/chat/star bar and the bottom menu Trang chủ · Danh mục · Giỏ hàng · ĐDBH · Cá nhân). The launch post now comes from the CTCP Yến Sào Nha Trang fanpage.
- **[TDTU] Graduation & Welcome K28 — Final visuals:** a 2 × 2 grid filled row by row (backdrop, hand fan / notebook cover, notebook mock-up), tiles 4:3 (`V34X.galCls: 'g2'`).
- **[Marble Caffè & UNICEF] Print Ads — Final visuals:** removed the Marble Caffè tiled-wall poster (`print-ads/01.jpg`) from the gallery; it stays the project's main image (card + hero).
- **Card titles on two lines:** the “[Brand]” part is a small pink line next to the year and the project name sits on its own line below, wrapped evenly (`text-wrap: balance`) so no word is left alone on a line (`ttlHTML`, `.wkbrand`, `.wkname`); project-page headings are balanced too.
- **Images that open the viewer are buttons, not links to the image file** (`lbLinks`: `href` moved to `data-src`, `role="button"`, `tabindex="0"`; Enter/Space open the viewer). In the claude.ai preview a click on a link to a file showed a “download file” prompt instead of the viewer. The CV links stay real download links.
- `projects.js?v=50`, `style.css?v=50`, `main.js?v=50`.

## What changed in v49
- Day-Sales — Brand Social Posts: the main image (card cover + project hero) is now the KeyOne Men "Bật vòi đón ngày mới" post (`img/work/os-social-assets/05.jpg`); the card crops it from the top so the logo and headline stay whole (`cover_spec.json` `vy: 0`).
- Landing pages (Partner Pages, Tet 2026 Page, Mooncake Order): the browser frame no longer tries to load the live site inside the page (it stayed blank). It shows the page's first screen over a blurred copy of itself, and a big “Visit the live page” button pops up in the middle when the frame scrolls into view, with a ring pulse; the whole frame opens the live page in a new tab (`livePreview`, `lpArm`, `.lpshot`, `.lppop`).
- Card titles and project-page headings are all in English; Vietnamese proper names are written without diacritics (Yen Sao Nha Trang, Tet, Khuc Cham, Nhip Song; Đại Tiệc Yến → Bird’s Nest Feast Combos). Only `V34.cards[*].t` / `.h` changed — project `title`s and slugs are unchanged, so links keep working.
- DNC Body Scrub — Brand Identity is the third card of 03 Brand, POSM & Editorial; TDTU — Graduation & Welcome K28 and TDTU — Desk Calendar & Tet 2025 are its last two cards.
- `projects.js?v=49`, `style.css?v=49`.

## What changed in v48
- Sunhouse — Product Carousels is now the first card of 02 Campaign & Social Media (`V34.order`).
- The top menu (`#nav`) slides up out of view while Work Showcase fills the top of the screen and comes back above and below it (`.navhide`).
- Zalo Mini App Launch moved to the end of 02 Campaign & Social and folded away: a card with `more:1` in `V34.cards` is hidden until the visitor presses “View all N projects” under its group (`.wkmore`, `.wkall`, `.wkgrp.showall`; “Show fewer” folds it again). `style.css?v=48`, `projects.js?v=48`.

## What changed in v47
- **Yến Sào Nha Trang — Official Shopee Store:** "May" and "June" blocks are now posts on the CTCP Yến Sào Nha Trang fanpage (the May motion ad as a video post), with a caption under each post.
- **Yến Sào Nha Trang — Tết 2026:** the twelve gift-set thumbnails are product cards in the red "Ưu đãi đặc biệt" section of a ysnt.vn page (new block `type:'ysprod'`: image, vendor, name, "Thêm vào giỏ"; names from the thumbnails, vendors as on ysnt.vn; no prices — the Tết 2026 prices are not in the files).
- **Day-Sales — Mid-Autumn 2026:** the four product & offer posts are one multi-image post (tall + 3) on the Daysales fanpage; the key visuals stay a gallery.
- **Day-Sales — Women's Day 20.10:** the Shopee banner sits on the Khúc Chạm Plaza shop page in the Shopee app (grey placeholder products under it, `body:[{skel:4}]`); the "Deal xịn ngập tràn" sale post is a single post on the Khúc Chạm Plaza fanpage.
- **Day-Sales — Brand Social Posts:** TikTok-size posts shown in the TikTok app (new `tt:1` on an `fb` post: phone feed, photo or swipeable photo carousel, channel name and avatar): Daysales — Post 3 KeyOne Men story ads, Post 4 "Bí kíp chọn mùi" and Post 9 KeyOne Men AI mood scenes ("Bật mood khí chất" first) as carousels, Post 8 Alo Clean as a two-photo carousel; Khúc Chạm Plaza — Post 7 MenCode and Post 6 livestream deals as single-photo posts.
- **Videos:** "Yến Sào Nha Trang — Motion Videos" uses the Đoàn Viên clip (`ysnt-short-video-04`) as its main image; the ShopMi wallet tutorial (`sm-short-video-06`) moved to "ShopMi — Motion Videos" (3 clips), "ShopMi — Product Review Videos" keeps the 3 reviews.
- **Day-Sales — AI Product Videos:** main image = three of its videos side by side (Khô xơ / Alo Clean nước giặt xả / Ám ảnh mùi ẩm mốc; cover style `tri`).
- **Print Ads:** the UNICEF poster is now the framed mock-up from `POSM/Poster Unicef.png` (`print-ads/05.jpg`, replaces `04.jpg`). **TDTU — Admissions 2025:** removed the blue “Tuyển sinh đại học 2025 — Phân hiệu Khánh Hòa” flyer (`04.jpg`).
- **Flip-book cue:** until the first page turns, the cover's bottom-right corner peels, a “Click or drag to flip” tag nods towards it and the next button pulses; clicking the corner turns the page (`.fbcue`, `.fb.used`).
- Three posts now fit on one row (`.fbrow` columns 280–400 px). `style.css?v=47`, `projects.js?v=47`.

## What changed in v46
- **Sharp presentation boards (ShopMi — Product Social Posts, ShopMi — App Campaign Key Visuals).** The old `board-NN.jpg` (2000 px, cut from the soft 2025 slides) are replaced by `bd-NN.jpg` (3000 px): the board's region of the 8000-px slide "Port me 2025NN.png" (titles, frames, phone mock-ups stay crisp) with every design pasted back from the original file in the user's folders (`Social Media/3. SM`, `Ecommerce/SM`), found by template matching; designs shown in perspective (phone mock-ups, tilted cards) are found with SIFT, warped onto the board and pasted only where they are visible. Spots follow the pasted designs. Script: `/home/claude/work/sharpen_boards.py` + `run_boards.py` (workspace only). Four App boards (15 iPhone 15 referral, 25 Tết 0đ, 29 Chốt đơn mỗi ngày, 30 X4 deal hời / Bổ sung dưỡng chất) and two pieces of board 24 have no original file, so they are only as sharp as the slide.
- **Aura Clinic — Instagram Posts:** boards replaced by the original 3000-px files from `Social Media/4. Aura Clinic`: 01 Instagram feed posts (`ig-01…04`, the four mock-ups on the board pink #F4CEC5), 02 skin-care guide & treatment posts (`post-01/02`, cut from "Aura.png"). Cover + hero = "Aura 1.png" (the Cryo + LDM post) — `cover-src.jpg`, `ig-04.jpg`. New gallery class `.pmgal.c2`.
- **Nest Art Paradise:** the digital standee for Nha Trang Prince Hotel (`06.jpg`) is the cover and hero; "Partner standees — Nha Trang Prince Hotel" is now block 01.
- **Yến Sào Nha Trang — Đại Tiệc Yến Combos:** the eight visuals are one Facebook multi-image post from the "CTCP Yến Sào Nha Trang" fanpage (`SHOPS.ysntfb`): hero post on top, three below, "+4" on the last; all eight open in the viewer. `fb` blocks take `layout:'top'` and any number of images (`.fbmore`, `.fbx`).
- **Women's Day 20.10 (Yến Sào Nha Trang)** regrouped by where each piece ran (folder `[7 hình_Tháng của nàng]`): 01 the minigame clip as a looping GIF-style post, 02 the multi-image post (tall + 2) and the single post, 03 the Shopee app shop page of "Yến Sào Nha Trang Official" (`SHOPS.ysntoff`), 04 the desktop + mobile banners inside a ysnt.vn mock-up, 05 the pop-up over the ysnt.vn page (`08.webp`, transparent). New block `type:'site'` (`desk`, `mob`, `popup`; header, menu and banner slot measured on ysnt.vn at 1440 / 375 px; white logo `img/shop/ysnt-white.png`).
- **Mid-Autumn 2025 (Yến Sào Nha Trang):** 01 fanpage header (cover `09` + profile picture `01`, new block `type:'fbpage'`), 02 workshop post, 03 minigame 1 multi-image post (landscape + 3, `layout:'topw'`) + winners post, 04 minigame 2 as three video posts (`fb` with `vid`), 05 website banner in the ysnt.vn mock-up, 06 printed gift vouchers.
- **Day-Sales — Brand Social Posts:** the ten posts as Facebook posts on the fanpage whose logo they carry — Daysales (`SHOPS.daysales`, avatar cut from the posts' own logo) or Khúc Chạm Plaza; captions under each post (`cap`); new layouts `n2`/`tall2`, `top2`. The collage `01.jpg` is no longer shown.
- **Video split:** "Yến Sào Nha Trang — Motion Videos" (new, `motion-videos-yen-sao-nha-trang`: 5 motion clips + the AI partnership teaser `os-ai-video-08`, moved from Day-Sales — AI Product Videos) and "Yến Sào Nha Trang — Live-Action Short Videos" (`short-form-video`, 6 clips, keeps the TikTok results); "ShopMi — Motion Videos" (new, `motion-videos-shopmi-app`, 2 teasers) and "ShopMi — Product Review & Tutorial Videos" (`short-form-video-shopmi-app`, 4 clips). 40 projects; Video & Gen AI = 6.
- `style.css?v=46`, `projects.js?v=46`.

## What changed in v45
- **Sunhouse — Product Carousels** rebuilt as Facebook posts from the "Sunhouse" Fanpage (`SHOPS.sunhouse`, avatar `img/shop/sunhouse.jpg` cropped from the post's own logo): 01 Post 7 · ceiling fan APF7681G (tall hero `07` + `08`–`10`), 02 Post 10 · pot set SHG826 (tall `02` + `03`–`05`), 03 the two single posts side by side (`11`, `12`). Removed the old 04 "Final visuals" block and the two grid previews (`sunhouse/06.jpg` fan preview, `sunhouse/01.jpg` pot preview). `fb` blocks now take `posts:[…]` for several posts in a row (`.fbrow`); a one-image post keeps its own ratio (`.fbgrid.n1`). `style.css?v=45`, `projects.js?v=45`.

## What changed in v44
- **Full, uncropped hero on every project page.** The hero is now the whole artwork the card cover is cut from (`V34.cards[slug].hs`, ratio `hr`, natural width `hw`; taken from `tools/cover_spec.json`), shown at its own ratio and never wider than its natural size — no more 16:9 crop. The four video projects keep their phone mock-up cover.
  - Wide artwork (ratio ≥ 1.2): full width above Challenge | Solution (max height 78vh).
  - Square and vertical artwork (ratio < 1.2): image on the left, Challenge and Solution stacked as two rows beside it (`.pgheros`); stacked under the image on phones.
  - Tapping the hero opens it in the viewer. The framed mock-ups in `img/hero/` (v38) and the `hv` field are no longer used and were removed.
- `style.css?v=44`, `projects.js?v=44`.

## What changed in v43
- **Yến Sào Nha Trang — Women's Day 20.10:** removed the "Giữa tháng săn deal — Sạc nhanh năng lượng" (14.10–15.10) image (`img/work/ysnt-thang-cua-nang/10.jpg`). `projects.js?v=43`.

## What changed in v42
- **Shopee mock-ups on Shopee-related project pages** (new `V34X.blocks` = ordered, typed blocks; `SHOPS` = shop name, avatar `img/shop/*.jpg`, header colours):
  - `app` — the shop page in the Shopee app (`.shpphone`): status bar, Shop / Sản phẩm / Danh mục tabs, shop card with Mall badge, then the decoration — long page (`img`, `tall`), carousel (`car`, slides every 3.5 s, dots), 2-up grid (`grid`), section bar (`sec`). Optional `side` images beside the phone.
  - `web` — the shop on Shopee web (`.shpweb`): shop header + nav, Danh Mục sidebar, sort bar, listing sections with "Xem tất cả"; the nav, the sidebar and "Xem tất cả" filter the sections.
  - also `fb` (Facebook 1 + 3 post), `promo` (real screenshot + video + banners), `phones`, `flow`, `gal` (`cls`: `c4`, `row`, `one`).
- Used on: **Day-Sales — Shopee Product Thumbnails** (web shop, Khúc Chạm Plaza), **Day-Sales — Shopee Banners** (app mock-up built from the banners), **Yến Sào Nha Trang — Shopee Store** (May / June takeovers in app phones) and **Yến Sào Nha Trang — Tết 2026** (app phone + sections).
- New work from the user's folder:
  - **Yến Sào Nha Trang — Shopee Store**: June posts (`ysnt-shopee-store/22–24`), mid-June add-on promotion — website and Zalo banners (`25`, `26`), live screenshot (`27`), animated Shopee banner (`video/ysnt-sale-t6-01.mp4`).
  - **Tết Gift Set Thumbnails → "Yến Sào Nha Trang — Tết 2026"** (folder `Campaign Tet 2026`): Shopee store takeover (`ysnt-tet-gift-thumbnails/15–17`), sale posts (`18–20`); new cover from `20.jpg`; year 2025–2026.
  - New project **Yến Sào Nha Trang — Zalo Mini App Launch** (`img/work/ysnt-zalo-mini-app/`, Campaign & Social).
  - New project **Nest Art Paradise — Tour Posters & Standees** (`img/work/ysnt-nest-art-paradise/`, Brand, POSM & Editorial): 4 QR audio-guide posters, Nha Trang Prince Hotel standees, menu and offer posts.
- 38 projects. `style.css?v=42`, `projects.js?v=42`.

## What changed in v41
- **Day-Sales — Shopee Product Thumbnails:** removed the MenCode "Dứt điểm sơ rối" concept (`os-shopee-thumbnails/14.jpg`, also gone from the user's folder) and added 8 new thumbnails from `Ecommerce/One Solution/[Shopee] Thumbnail SP` as `25.jpg`–`32.jpg`: KeyOne Men Tro Núi Lửa Jeju gội / tắm 500 ml, MenCode Hemp n' Citrus Limon (sạch gàu 350 G / 630 G, 2in1 630 G, gel tắm ngừa mụn 630 G), MenCode gel tắm khử mùi Bergamot and kháng khuẩn Cedarwood 630 G. Retail now 22 cards: KeyOne Men 2 rows (Nano Bạc · Tro Núi Lửa Jeju, each gội 500 / 750 then tắm 500 / 750), MenCode 3 rows (Bergamot · Cedarwood · Citrus Limon, each gội 350 / 630 → 2in1 → gel tắm), Alo Clean 2. Wholesale unchanged (8). `projects.js?v=41`.

## What changed in v40
- **Day-Sales — Multi-Brand Shopee Banners:** Tools now read Photoshop, Illustrator, Generative AI, ChatGPT.
- **Day-Sales — Shopee Product Thumbnails:** the 23 thumbnails are shown as Shopee-style product cards (`V34X.shop`, `.spcard`): square image, product name, the lead benefit in Shopee orange, an outlined tag (type · size). Two blocks — **Retail listings** (KeyOne Men: Nano Bạc then Tro Núi Lửa Jeju · MenCode Hemp Series: Bergamot then Cedarwood · Alo Clean laundry) and **Wholesale cartons** (Alo Clean floor cleaner, 4 × 3.8 L then 12 × 1 L, same scent order). Four cards per row on desktop, so each product line fills its own row; 3 on tablets, 2 on phones.
- **Livestream backgrounds** is now a two-brand project: card "Day-Sales & Yến Sào Nha Trang — Livestream Backgrounds", page "TikTok Livestream Backgrounds — Day-Sales & Yến Sào Nha Trang" (slug unchanged). Blocks: safe-zone mock-up · **Day-Sales · 2026** (3 loops + 2 stills in one row of 9:16 tiles) · **Yến Sào Nha Trang · 2025–2026** (its own loop). New `V34X` options: `co` (company line on the page), flow-step `cls` / `vfirst`.
- `style.css?v=40`, `projects.js?v=40`.

## What changed in v39
- **Yến Sào Nha Trang — Shopee Store** now includes the summer sales of **May and June 2026** (from the folder `Ecommerce/Yến Sào Nha Trang/Sale Tháng 5` and `Sale Tháng 6`): `img/work/ysnt-shopee-store/13.jpg`–`21.jpg` and the motion ad `video/ysnt-sale-t5-01.mp4`. Card year 2025–2026 and a new one-line description.
- New project-page blocks, in order: **01 Summer sale takeovers** — each full store page (13 = May, 14 = June) sits in a phone frame you can scroll inside (`V34X.longs`); tapping opens the viewer, which keeps long images at a readable width and lets them scroll (`.lb.lbtall`). **02 Store sections** (15–19). **03 Social posts & motion ad** (20, 21 + the video; a flow step can now carry videos with `vids: [index]`, and those are not repeated in the Videos block). Then the 2025 phones and the 2025 red system as before.
- `style.css?v=39`, `projects.js?v=39`.

## What changed in v38
- **Full-bleed card covers for 01 E-commerce and 02 Campaign & Social** (21 projects), like the cards in 03: each cover is now a real piece of the work cropped to fill the whole 4:3 frame edge to edge — no tinted backdrop, phone frame or browser window around it. Made by `tools/make_covers.py` with style `bleed` (`vy` / new `vx` move the crop so headlines stay in view); sources are listed in `tools/cover_spec.json`.
- The project pages of those 21 keep their framed mock-up at the top (phone, browser window, product on a backdrop). Those images moved to `img/hero/<project>.webp` and are linked with the new `"hv"` field in `V34.cards`; the spec that made each one is kept as `<project>@hero` in `cover_spec.json`. `projects.js?v=38`.

## What changed in v37
- The whole Work Showcase (title, filter pills, the four category groups and all cards) sits on the same navy panel as the Toolkit: `#1C1C2E` with the magenta glow top-right and the blue glow bottom-left, rounded 32 px. Text, pills, group headings and cards switch to light-on-dark (cards are dark glass with a light border); the floating filter dock is dark glass to match. `style.css?v=37`.

## What changed in v36
- The filter pills (All · E-commerce · Campaign & Social · Brand & Print · Video & Gen AI) sit right under the "Work Showcase" title, left-aligned in one straight row; on narrow screens the row scrolls sideways instead of wrapping. `style.css?v=36`.

## What changed in v35
- **Landing pages viewed in place:** on the real site each landing page (Cơ Hội Hợp Tác, Bộ Quà Tặng Tết 2026, Đặt Bánh Trung Thu) is embedded live in a browser frame on its project page — visitors scroll it right there, and switch between **Desktop** and **Mobile** (a 390 px phone frame). A small ↗ button still opens it in a new tab. The three sites allow embedding (checked from the GitHub Pages address). Where a host blocks other sites inside it (the claude.ai preview), the page shows the cover and the "Visit live page" button instead.
- **Removed two projects:** Day-Sales Website Banners and Yến Sào Nha Trang — Bản Sắc Việt Combo Deals (data, images and covers). Now 36 projects: E-commerce 9 · Campaign & Social 12 · Brand & Print 11 · Video & Gen AI 4.
- `style.css?v=35`, `projects.js?v=36`.

## What changed in v34
- **Header** as in the reference: LUISE. on the left; Work · About · Resume (a small menu with CV English / CV Tiếng Việt) · a grey **Contact** pill on the right. Toolkit and Landing Page links left the header; the dark-mode switch moved to the footer.
- **Four categories** for all 38 projects (none hidden): 01. E-commerce & Landing Page (11) · 02. Campaign & Social Media (12) · 03. Brand, POSM & Editorial (11) · 04. Short Video & Gen AI (4). Contents (02) lists the four with their counts. The Work Showcase is no longer grouped by company.
- **Filter pills with counts** (All 38 · E-commerce 11 · Campaign & Social 12 · Brand & Print 11 · Video & Gen AI 4). Once the pill row scrolls away while the projects are on screen, the same pills float in a frosted-glass dock at the bottom centre (short names on phones).
- **Uniform cards**: one 4:3 cover per project (`img/cover/<project>.webp`, made by `tools/make_covers.py`: the piece on a soft tinted backdrop, vertical work in a phone frame, page captures in a browser window, photo mock-ups cropped), title `[Brand] — [Campaign]` + year on one line, a 12–18-word description, 2–3 tags (the first is the category). Card copy lives in `V34.cards` in `js/projects.js`. The old `img/thumbs` are gone.
- **Project page** in six parts: category · H1 · one-line summary · Role / Industry / Timeline / Tools; a 16:9 hero; Challenge | Solution (with deliverables); numbered showcase blocks with a caption each; Results cards (only real figures); Back to Work · Next project (with its cover). Extras per project in `V34X`: storefront screenshots in phone frames (YSNT Shopee store, Tết website, Christmas store), campaign steps key visual → marketplace banners → ads (Christmas 12.12, Women's Day 20.10 Day-Sales, Mid-Autumn 2025), carousels in one swipeable row (MenCode "Bí kíp chọn mùi", Sunhouse, minigame rules), and a **livestream mock-up** for the TikTok livestream backgrounds with comments, pinned product and cart, plus a "Show safe zones" switch.
- Results shown: Day-Sales Shopee Thumbnails (+58% Shopee search CTR, +52% TikTok Shop product CTR), YSNT Shopee Store (+191% product clicks, 2× orders, +120% store visits), Christmas (2× December revenue, 4.6× clicks), November Vouchers (2.1×), B2B Tết (3× Tết-quarter revenue, +64% AOV), YSNT Short Video (TikTok Shop conversion 1.76% → 2.91%, 26% of GMV from own videos), Weather Shorts (45+ AI videos a month), TDTU events (50+ pieces per event, 20+ events), Partnership pages (10+ landing pages).
- `style.css?v=34`, `projects.js?v=35`.

## What changed in v33
- **Moving purple background only at the top:** the cover ("Digital Marketing Designer") and the intro with the photo keep the moving pink/purple background; from Toolkit (01) down, the page is plain white (everything from Toolkit to the footer sits in `.plainbg`). Project pages are plain white too. The faint film-grain layer now sits only on the moving background.
- `style.css?v=33`.

## What changed in v32
- **One intro section:** the hero and the former About (01) are merged. Same layout as the hero (name, role, description, View My Work + the two CV buttons, the 30+ / 3 Years cards), now with the About portrait (`img/ab-portrait.webp`, cut-out on a soft pink backdrop) in the hero shape; the description carries the About text. `img/me.jpg` and the About section are removed; sections are renumbered (Toolkit 01, Contents 02, Work 03, Contact 04); "About" links go to the intro.
- **Work Showcase back to the gallery:** each company's projects in rows of 3 (2 on tablets, 1 on phones) under its header, 6 per company in "All" (3 on phones) + "Show N more". The auto-sliding row is removed.
- **A project opens as a full-screen page of its work** instead of a pop-up window: a slim bar on top (← All work · title · 03 / 38 · ‹ ›), the title, one summary line and one meta line, then the work in a large masonry gallery (boards, groups, videos, YouTube Shorts, live landing page, flip-book as before). **No cover image on top:** a cover that is a collage of the other pieces is only the card thumbnail; a cover that is a real design is now the first image of the gallery. Each page has its own address (`#work/<project-name>`): the browser's Back button returns to the portfolio at the same scroll position, and a shared link opens the project directly. Previous / next project at the end of the page.
- `style.css?v=32`, `projects.js?v=34`, `main.js?v=32`.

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
