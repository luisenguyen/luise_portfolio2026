/* =====================================================
   PROJECTS — edit this list to update the Work section.
   Each project becomes a card + a full case-study modal.
   - filter:  one or more of branding social ecommerce landing posm layout video (space-separated)
   - img:     cover image at ANY size/ratio (masonry grid shows it uncropped; covers taller than ~5:8 show their top)
   - boards:  presentation boards (wide slides from the 2025 PDF portfolio), shown full width and in
              order at the top of the gallery — the case study reads like the original deck.
              A board can be  {src, spots: [{p: 'x,y x,y …' (polygon in % of the board), img: '…' or ['…', …]}]}:
              each spot is a clickable design that opens its own image in the viewer
   - groups:  [{title, images: [...]}] — gallery split into labelled sets (e.g. one per post folder)
   - gallery: extra images shown in the case study (3-column grid, after the boards)
   - videos:  [{src:'video/x.mp4', poster:'video/x.jpg'}] played inside the case study
   - youtube: [{id, title, poster}] — YouTube Shorts shown as click-to-play tiles in the case study
   - company: one of the COMPANIES ids below (os ysnt tdtu sm free). "All" groups the Work section by
              company; within a company, projects keep their order in this list and the first 6 show
              before "Show N more". Keep the list sorted by company.
   - featured: legacy flag (v7–v11 collapsed view); kept for reference, no longer used for display.
   - thumb / ratio: small WebP used on the card + the cover's width/height ratio, so the grid can
               lay out before images load. Both are optional — without them the card simply uses
               `img` and measures it once loaded.
   - flipbook: { title, ratio (page width ÷ height), pages: ['…/p01.jpg', …] } → the case study opens
               with a book you can leaf through page by page (first and last page are the hard covers).
   ===================================================== */
const PROJECTS = [
 {
  "title": "TikTok Livestream Backgrounds",
  "short": "Livestream Backgrounds",
  "company": "os",
  "cat": "E-Commerce · Livestream",
  "filter": "ecommerce video",
  "featured": true,
  "tags": [
   "Livestream BG",
   "9:16 Motion",
   "11.11"
  ],
  "client": "One Solution — Daysales · Yen Sao Nha Trang",
  "year": "2025–2026",
  "type": "In-house",
  "tools": [
   "Photoshop",
   "Illustrator",
   "CapCut"
  ],
  "summary": "Vertical studio backgrounds for TikTok shopping livestreams for two brands: daily sessions, Mid-Autumn and the 11.11 sale for the Daysales brands (KeyOne Men, MenCode, Alo Clean), and an official-store set for Yến Sào Nha Trang.",
  "brief": "Hosts stream for hours in front of these backgrounds, so each one has to frame the host and the products, carry the sale message at a glance and still look calm on a phone screen.",
  "approach": [
   "Built 9:16 studio scenes with a clear centre for the host, a product table at the bottom and a screen area for deals.",
   "Changed only the headline and decoration per event — daily deals, \"Đại tiệc siêu sale 11.11\", a lantern-lit Mid-Autumn night — so one set-up serves the whole sales calendar.",
   "Animated the backgrounds with light loops so they feel alive without pulling attention from the host.",
   "For Yến Sào Nha Trang, built a separate gold-lit official-store set: shelves of bird’s-nest products and a “Săn deal chính hãng” headline."
  ],
  "deliverables": [
   "9:16 livestream backgrounds",
   "Event variants (daily, Mid-Autumn, 11.11)",
   "Animated previews",
   "Brand bar for KeyOne Men · MenCode · Alo Clean",
   "Yến Sào Nha Trang livestream background"
  ],
  "img": "img/work/os-livestream/01.jpg",
  "ratio": 1.5,
  "gallery": [
   "img/work/os-livestream/02.jpg",
   "img/work/os-livestream/03.jpg"
  ],
  "videos": [
   {
    "src": "video/os-livestream-01.mp4",
    "poster": "video/os-livestream-01.jpg"
   },
   {
    "src": "video/os-livestream-02.mp4",
    "poster": "video/os-livestream-02.jpg"
   },
   {
    "src": "video/os-livestream-03.mp4",
    "poster": "video/os-livestream-03.jpg"
   },
   {
    "src": "video/os-livestream-04.mp4",
    "poster": "video/os-livestream-04.jpg"
   }
  ],
  "alt": "TikTok Livestream Backgrounds",
  "role": "Graphic Designer"
 },
 {
  "title": "Women’s Day 20.10 — \"One Day For Her\"",
  "short": "Women’s Day 20.10",
  "company": "os",
  "cat": "Social · E-Commerce",
  "filter": "social ecommerce video",
  "tags": [
   "Key Visual",
   "Fanpage Cover",
   "Motion"
  ],
  "client": "One Solution — Daysales",
  "year": "2026",
  "type": "In-house",
  "tools": [
   "Photoshop",
   "Illustrator",
   "CapCut"
  ],
  "summary": "A pink gift-box key visual for the Daysales Women’s Day sale, rolled out to Shopee, the Fanpage cover, a sale post and two short motion clips.",
  "brief": "October 20 is a gifting moment. The campaign needed one romantic visual that could hold products from three brands plus freeship, discount and voucher offers.",
  "approach": [
   "Built the key visual around a giant gift box and roses, with the three offers set as tickets in one row.",
   "Adapted it to a Shopee banner, a \"Deal xịn ngập tràn\" post and an 828×315 Fanpage cover.",
   "Animated a coming-soon teaser and a launch clip from the same artwork."
  ],
  "deliverables": [
   "Key visual",
   "Shopee banner",
   "Fanpage cover",
   "Sale post",
   "2 motion clips"
  ],
  "img": "img/work/os-kv-20-10/02.jpg",
  "ratio": 1,
  "gallery": [
   "img/work/os-kv-20-10/02.jpg",
   "img/work/os-kv-20-10/01.jpg",
   "img/work/os-kv-20-10/03.jpg",
   "img/work/os-kv-20-10/04.jpg"
  ],
  "videos": [
   {
    "src": "video/os-kv-20-10-01.mp4",
    "poster": "video/os-kv-20-10-01.jpg"
   },
   {
    "src": "video/os-kv-20-10-02.mp4",
    "poster": "video/os-kv-20-10-02.jpg"
   }
  ],
  "alt": "Women’s Day 20.10 — \"One Day For Her\"",
  "role": "Graphic Designer"
 },
 {
  "title": "Social Media Assets — Day-Sales Brands",
  "short": "Social Media Assets",
  "company": "os",
  "cat": "Social Media · Gen AI",
  "filter": "social",
  "tags": [
   "Gen AI",
   "Fanpage / TikTok",
   "Product Ads"
  ],
  "client": "One Solution — Daysales",
  "year": "2026",
  "type": "In-house",
  "tools": [
   "Photoshop",
   "Illustrator",
   "Generative AI"
  ],
  "summary": "Social posts and ads for KeyOne Men, MenCode and Alo Clean that combine AI-generated scenes with the brands’ product shots.",
  "brief": "The brands post and advertise every day. Each post needed a fresh scene that fits the product’s story — volcanic ash, citrus, Mid-Autumn — without a photoshoot for every idea.",
  "approach": [
   "Generated mood scenes with AI (volcanic rocks, citrus, city nights) and combined them with the real packshots in Photoshop.",
   "Kept each brand’s type and colour rules, so a post reads as KeyOne Men, MenCode or Alo Clean at a glance.",
   "Produced every post in the sizes its channel needs: square feed, 9:16 story and TikTok, and Fanpage."
  ],
  "deliverables": [
   "10 social campaigns · 26 artworks",
   "Posts for the Daysales and Khúc Chạm Plaza fanpages",
   "Feed, story and TikTok sizes",
   "Livestream deal posts"
  ],
  "img": "img/work/os-social-assets/01.jpg",
  "ratio": 1.4818,
  "gallery": [
   "img/work/os-social-assets/02.jpg",
   "img/work/os-social-assets/03.jpg",
   "img/work/os-social-assets/04.jpg",
   "img/work/os-social-assets/05.jpg",
   "img/work/os-social-assets/06.jpg",
   "img/work/os-social-assets/07.jpg",
   "img/work/os-social-assets/08.jpg",
   "img/work/os-social-assets/09.jpg",
   "img/work/os-social-assets/10.jpg",
   "img/work/os-social-assets/11.jpg",
   "img/work/os-social-assets/12.jpg",
   "img/work/os-social-assets/13.jpg",
   "img/work/os-social-assets/14.jpg",
   "img/work/os-social-assets/15.jpg",
   "img/work/os-social-assets/16.jpg",
   "img/work/os-social-assets/17.jpg",
   "img/work/os-social-assets/18.jpg",
   "img/work/os-social-assets/19.jpg",
   "img/work/os-social-assets/20.jpg",
   "img/work/os-social-assets/21.jpg",
   "img/work/os-social-assets/22.jpg",
   "img/work/os-social-assets/23.jpg",
   "img/work/os-social-assets/24.jpg",
   "img/work/os-social-assets/25.jpg",
   "img/work/os-social-assets/26.jpg",
   "img/work/os-social-assets/27.jpg"
  ],
  "videos": [],
  "alt": "Social Media Assets — Daysales Brands",
  "role": "Graphic Designer"
 },
 {
  "title": "AI Short Videos",
  "company": "os",
  "cat": "Video · Gen AI",
  "filter": "video",
  "tags": [
   "Gen AI",
   "TikTok / Reels",
   "Short Video"
  ],
  "client": "One Solution — Daysales",
  "year": "2026",
  "type": "In-house",
  "tools": [
   "Generative AI",
   "CapCut"
  ],
  "summary": "Vertical short videos made with generative AI — product reveals and problem-solution clips for KeyOne Men, MenCode and Alo Clean — edited for TikTok and Reels.",
  "brief": "The brands needed a steady flow of short videos without filming each one. AI generation made it possible to test hooks and scenes quickly, as long as the products looked right.",
  "approach": [
   "Wrote hooks around everyday problems: \"Khô xơ, dầu thừa, bết dính\", \"Ám ảnh mùi ẩm mốc?\", \"Đừng rửa chén kiểu này!\".",
   "Generated scenes and product moments with AI video tools, then cut, captioned and paced them in CapCut.",
   "Kept logos, packaging and brand colours consistent from clip to clip."
  ],
  "deliverables": [
   "7 vertical videos (15–43 s)",
   "Hooks & captions",
   "Edits for TikTok / Reels"
  ],
  "img": "img/work/os-ai-video/01.jpg",
  "ratio": 1.5,
  "gallery": [],
  "videos": [
   {
    "src": "video/os-ai-video-01.mp4",
    "poster": "video/os-ai-video-01.jpg"
   },
   {
    "src": "video/os-ai-video-02.mp4",
    "poster": "video/os-ai-video-02.jpg"
   },
   {
    "src": "video/os-ai-video-03.mp4",
    "poster": "video/os-ai-video-03.jpg"
   },
   {
    "src": "video/os-ai-video-04.mp4",
    "poster": "video/os-ai-video-04.jpg"
   },
   {
    "src": "video/os-ai-video-05.mp4",
    "poster": "video/os-ai-video-05.jpg"
   },
   {
    "src": "video/os-ai-video-06.mp4",
    "poster": "video/os-ai-video-06.jpg"
   },
   {
    "src": "video/os-ai-video-07.mp4",
    "poster": "video/os-ai-video-07.jpg"
   }
  ],
  "alt": "AI Short Videos",
  "role": "Graphic Designer"
 },
 {
  "title": "Daily Weather Forecast — AI Shorts",
  "short": "Daily Weather Forecast",
  "company": "os",
  "cat": "Video · Gen AI",
  "filter": "video",
  "tags": [
   "YouTube Shorts",
   "Gen AI",
   "Daily Series"
  ],
  "client": "One Solution · Khúc Chạm Channel",
  "year": "2026",
  "type": "In-house",
  "tools": [
   "Generative AI"
  ],
  "summary": "\"Dự Báo Thời Tiết Mỗi Ngày\" — a daily weather series on YouTube Shorts, made with generative AI: each episode turns the forecast for one place into a short story with the channel’s mascot.",
  "brief": "Khúc Chạm Channel wanted a daily weather bulletin people would actually stop for: a useful warning, told in a short, local, story-led format.",
  "approach": [
   "Each episode picks one place and moment — An Giang at night, the Sapa night market, fog at Bắc Hà, the Trường Sơn pass — and builds a small story around the weather warning.",
   "Scenes and characters generated with AI, keeping the mascot and the series’ look consistent from one episode to the next.",
   "Thumbnails with a big hook headline and the date (\"Coi chừng giông sét\", \"Cẩn thận đường trơn trượt!!!\", \"Tầm nhìn = 0?\") so the series reads at a glance in the Shorts feed."
  ],
  "deliverables": [
   "12 YouTube Shorts (9:16)",
   "Hook titles & thumbnails",
   "AI-generated scenes"
  ],
  "img": "img/work/os-weather-shorts/cover.jpg",
  "ratio": 1.5,
  "gallery": [],
  "youtube": [
   {
    "id": "3rYAMH7TPBo",
    "title": "Đòi ra Tháp Nghinh Phong chụp hình giữa trời giông: Quyết định phút chót khiến cả nhóm thở phào!",
    "poster": "img/work/os-weather-shorts/01.jpg",
    "views": 921
   },
   {
    "id": "sCE30kR3YjM",
    "title": "Vợ nhét 4 món đồ vào túi trước khi lên nương Hòa Bình, đến chiều người chồng mới hiểu lý do!",
    "poster": "img/work/os-weather-shorts/02.jpg",
    "views": 754
   },
   {
    "id": "2dBXzQ0arQA",
    "title": "TP.HCM tối nay có mưa đêm, bà con đi đường hãy xem để tránh lối ngập",
    "poster": "img/work/os-weather-shorts/03.jpg",
    "views": 560
   },
   {
    "id": "QwsmmKgiy5E",
    "title": "Bà con An Giang cẩn thận! Đêm về có mưa lớn",
    "poster": "img/work/os-weather-shorts/04.jpg",
    "views": 853
   },
   {
    "id": "NEXvVd9grG8",
    "title": "Dạo phố đêm ở SaPa tối nay nhớ mang theo thứ này, chớ thấy trời khô ráo mà chủ quan!",
    "poster": "img/work/os-weather-shorts/06.jpg",
    "views": 644
   },
   {
    "id": "69UTbT1eh7g",
    "title": "Ra đường ở Tây Ninh đêm nay nhớ tuyệt đối không phóng nhanh vì lý do này!",
    "poster": "img/work/os-weather-shorts/07.jpg",
    "views": 773
   },
   {
    "id": "Zk3sUZyuw9Q",
    "title": "Tối nay gió sông tràn qua Đồng Nai, hàng nến cầu hôn bị thổi tắt ngấm.",
    "poster": "img/work/os-weather-shorts/08.jpg",
    "views": 756
   },
   {
    "id": "4LPTuxUXMHM",
    "title": "Chợ phiên Bắc Hà sớm rét buốt, có tiếng khèn dẫn lối giữa màn sương mù dày.",
    "poster": "img/work/os-weather-shorts/09.jpg",
    "views": 678
   },
   {
    "id": "iqd57z-oDr4",
    "title": "Cảnh báo tầm nhìn của các bác tài trên đỉnh Trường Sơn!",
    "poster": "img/work/os-weather-shorts/10.jpg",
    "views": 820
   },
   {
    "id": "adnh6i6wAT8",
    "title": "Quá nguy hiểm tại miền Bắc ngày hôm nay!",
    "poster": "img/work/os-weather-shorts/11.jpg",
    "views": 661
   },
   {
    "id": "XCFTkv2jetM",
    "title": "Cảnh báo nguy hiểm làm việc ngoài trời!",
    "poster": "img/work/os-weather-shorts/12.jpg",
    "views": 727
   },
   {
    "id": "hxNPDw7AEAI",
    "title": "Sẽ là một thiếu sót nếu như bạn chưa xem clip này trước khi ra khỏi nhà…",
    "poster": "img/work/os-weather-shorts/13.jpg",
    "views": 966
   }
  ],
  "alt": "Daily Weather Forecast — AI Shorts: three episode thumbnails with the red mascot (thunderstorm in An Giang, slippery roads in Tây Ninh, floods and wildfires)",
  "role": "Graphic Designer",
  "youtubeViewsAsOf": "2026-12-07"
 },
 {
  "title": "Shopee Product Thumbnails — 3 Brands",
  "short": "Shopee Thumbnails",
  "company": "os",
  "cat": "E-Commerce",
  "filter": "ecommerce",
  "tags": [
   "Shopee",
   "Product Thumbnail",
   "Template"
  ],
  "client": "One Solution — Daysales",
  "year": "2026",
  "type": "In-house",
  "tools": [
   "Photoshop",
   "Illustrator"
  ],
  "summary": "Thumbnails for the KeyOne Men, MenCode and Alo Clean listings on Shopee — one system per brand, one clear benefit per image.",
  "brief": "Each brand lists many variants — scents, sizes, formulas and multi-pack cartons — and every listing needed a thumbnail that stands out in search yet stays consistent with its siblings.",
  "approach": [
   "Gave each brand its own template: KeyOne Men's cool studio light, MenCode's hemp illustration with one colour per scent (orange Bergamot, red Cedarwood, green Citrus Limon), Alo Clean's bright, airy look.",
   "Led every thumbnail with one big benefit — \"Sức mạnh Nano Bạc\", \"X3 sức mạnh sạch sâu\", \"Công nghệ 2X tinh khiết\".",
   "Built carton thumbnails that show pack size and count for Alo Clean's 3.8 L and 1 L multi-packs."
  ],
  "deliverables": [
   "22 product thumbnails (1200×1200)",
   "8 multi-pack carton thumbnails",
   "Per-brand thumbnail templates"
  ],
  "img": "img/work/os-shopee-thumbnails/01.jpg",
  "ratio": 1,
  "gallery": [
   "img/work/os-shopee-thumbnails/02.jpg",
   "img/work/os-shopee-thumbnails/03.jpg",
   "img/work/os-shopee-thumbnails/04.jpg",
   "img/work/os-shopee-thumbnails/05.jpg",
   "img/work/os-shopee-thumbnails/06.jpg",
   "img/work/os-shopee-thumbnails/07.jpg",
   "img/work/os-shopee-thumbnails/08.jpg",
   "img/work/os-shopee-thumbnails/09.jpg",
   "img/work/os-shopee-thumbnails/10.jpg",
   "img/work/os-shopee-thumbnails/11.jpg",
   "img/work/os-shopee-thumbnails/12.jpg",
   "img/work/os-shopee-thumbnails/13.jpg",
   "img/work/os-shopee-thumbnails/15.jpg",
   "img/work/os-shopee-thumbnails/16.jpg",
   "img/work/os-shopee-thumbnails/17.jpg",
   "img/work/os-shopee-thumbnails/18.jpg",
   "img/work/os-shopee-thumbnails/19.jpg",
   "img/work/os-shopee-thumbnails/20.jpg",
   "img/work/os-shopee-thumbnails/21.jpg",
   "img/work/os-shopee-thumbnails/22.jpg",
   "img/work/os-shopee-thumbnails/23.jpg",
   "img/work/os-shopee-thumbnails/24.jpg",
   "img/work/os-shopee-thumbnails/25.jpg",
   "img/work/os-shopee-thumbnails/26.jpg",
   "img/work/os-shopee-thumbnails/27.jpg",
   "img/work/os-shopee-thumbnails/28.jpg",
   "img/work/os-shopee-thumbnails/29.jpg",
   "img/work/os-shopee-thumbnails/30.jpg",
   "img/work/os-shopee-thumbnails/31.jpg",
   "img/work/os-shopee-thumbnails/32.jpg"
  ],
  "videos": [],
  "alt": "Shopee Product Thumbnails — 3 Brands",
  "role": "Graphic Designer"
 },
 {
  "title": "Mid-Autumn 2026 — \"Đón Ngày Thu Về\"",
  "short": "Mid-Autumn 2026",
  "company": "os",
  "cat": "Social · E-Commerce",
  "filter": "social ecommerce",
  "tags": [
   "Mid-Autumn",
   "Key Visual",
   "Promo"
  ],
  "client": "One Solution — Daysales",
  "year": "2026",
  "type": "In-house",
  "tools": [
   "Photoshop",
   "Illustrator"
  ],
  "summary": "A blue-and-gold Mid-Autumn campaign for the Daysales brands: one \"Đón ngày thu về\" key visual in three brand versions, plus product and offer posts.",
  "brief": "The September sale (01.09 – 30.09) ran for all three brands at once. Each brand needed its own version while the campaign still looked like one event.",
  "approach": [
   "Built a lantern-and-moon key visual with a podium that swaps in each brand’s products.",
   "Turned the mooncake theme into product posts — \"3 loại nhân\" and \"Nhân gel tắm\" 144K — pairing the gels with mooncake fillings.",
   "Added an \"X3 ưu đãi\" post for freeship, vouchers and discounts."
  ],
  "deliverables": [
   "Key visual × 3 brand versions",
   "Product posts",
   "Offer post",
   "Feed and story sizes"
  ],
  "img": "img/work/os-trung-thu-2026/01.jpg",
  "ratio": 1.8,
  "gallery": [
   "img/work/os-trung-thu-2026/02.jpg",
   "img/work/os-trung-thu-2026/03.jpg",
   "img/work/os-trung-thu-2026/04.jpg",
   "img/work/os-trung-thu-2026/05.jpg",
   "img/work/os-trung-thu-2026/06.jpg",
   "img/work/os-trung-thu-2026/07.jpg",
   "img/work/os-trung-thu-2026/08.jpg"
  ],
  "videos": [],
  "alt": "Mid-Autumn 2026 — \"Đón Ngày Thu Về\"",
  "role": "Graphic Designer"
 },
 {
  "title": "B2B Corporate Gifts — Tết 2026",
  "short": "B2B Corporate Gifts",
  "company": "ysnt",
  "cat": "Social Media · Ads",
  "filter": "social",
  "featured": true,
  "tags": [
   "Ad Creatives",
   "Product Visuals",
   "Tết Campaign"
  ],
  "client": "Yen Sao Nha Trang JSC",
  "year": "2025",
  "type": "In-house",
  "tools": [
   "Photoshop",
   "Illustrator",
   "Generative AI"
  ],
  "summary": "A Tết 2026 ad campaign selling bird’s-nest gift sets to businesses — four ad sets built on one red-and-gold festive system.",
  "brief": "The B2B team needed ads that presented premium gift sets to companies as corporate Tết gifts, with clear prices, discount tiers and services such as free delivery and logo printing.",
  "approach": [
   "Created a festive red-and-gold set system (drapes, fans, peach blossoms, lanterns) so every gift box reads as premium.",
   "Split the campaign into four ad sets: gift-set lineup, refined bird’s nest, hampers and \"up to 15% off\" price cards.",
   "Kept each card to one product, one price and one benefit so the ads read quickly in a feed."
  ],
  "deliverables": [
   "4 ad sets (22 visuals)",
   "Product key visuals",
   "Price & discount cards",
   "Carousel preview"
  ],
  "img": "img/work/ysnt-b2b-tet-2026/01.jpg",
  "ratio": 1.2003,
  "gallery": [
   "img/work/ysnt-b2b-tet-2026/18.jpg",
   "img/work/ysnt-b2b-tet-2026/19.jpg",
   "img/work/ysnt-b2b-tet-2026/20.jpg",
   "img/work/ysnt-b2b-tet-2026/21.jpg",
   "img/work/ysnt-b2b-tet-2026/22.jpg",
   "img/work/ysnt-b2b-tet-2026/01.jpg",
   "img/work/ysnt-b2b-tet-2026/02.jpg",
   "img/work/ysnt-b2b-tet-2026/03.jpg",
   "img/work/ysnt-b2b-tet-2026/04.jpg",
   "img/work/ysnt-b2b-tet-2026/05.jpg",
   "img/work/ysnt-b2b-tet-2026/06.jpg",
   "img/work/ysnt-b2b-tet-2026/07.jpg",
   "img/work/ysnt-b2b-tet-2026/08.jpg",
   "img/work/ysnt-b2b-tet-2026/09.jpg",
   "img/work/ysnt-b2b-tet-2026/10.jpg",
   "img/work/ysnt-b2b-tet-2026/11.jpg",
   "img/work/ysnt-b2b-tet-2026/12.jpg",
   "img/work/ysnt-b2b-tet-2026/13.jpg",
   "img/work/ysnt-b2b-tet-2026/14.jpg",
   "img/work/ysnt-b2b-tet-2026/15.jpg",
   "img/work/ysnt-b2b-tet-2026/16.jpg",
   "img/work/ysnt-b2b-tet-2026/17.jpg"
  ],
  "videos": [],
  "alt": "B2B Corporate Gifts — Tết 2026",
  "role": "Graphic Designer",
  "groups": []
 },
 {
  "title": "Mid-Autumn 2025 — \"Vui Hội Trăng Rằm\"",
  "short": "Mid-Autumn 2025",
  "company": "ysnt",
  "cat": "Social Media · Event",
  "filter": "social video",
  "featured": true,
  "tags": [
   "Workshop",
   "Minigame",
   "Fanpage"
  ],
  "client": "Yen Sao Nha Trang JSC",
  "year": "2025",
  "type": "In-house",
  "tools": [
   "Illustrator",
   "Photoshop",
   "CapCut"
  ],
  "summary": "A Mid-Autumn campaign around a children’s lantern workshop and two Fanpage minigames, with illustrated visuals across social, web and print.",
  "brief": "The brand ran an in-store Mid-Autumn workshop and online minigames, and needed one friendly visual world to promote the event, explain the rules and announce winners.",
  "approach": [
   "Built an illustrated moonlit scene with children and lanterns, reused across avatar, cover, posts and the website banner.",
   "Designed step-by-step rule posts and a word-puzzle minigame, then animated posts for the maze game and the winner announcement.",
   "Extended the system to printed gift vouchers and a QR registration post for the workshop."
  ],
  "deliverables": [
   "Fanpage avatar & cover",
   "Event & rule posts",
   "Minigame posts + animated videos",
   "Website banner",
   "Gift vouchers"
  ],
  "img": "img/work/ysnt-trung-thu-2025/01.jpg",
  "ratio": 1,
  "gallery": [
   "img/work/ysnt-trung-thu-2025/01.jpg",
   "img/work/ysnt-trung-thu-2025/02.jpg",
   "img/work/ysnt-trung-thu-2025/03.jpg",
   "img/work/ysnt-trung-thu-2025/04.jpg",
   "img/work/ysnt-trung-thu-2025/05.jpg",
   "img/work/ysnt-trung-thu-2025/06.jpg",
   "img/work/ysnt-trung-thu-2025/07.jpg",
   "img/work/ysnt-trung-thu-2025/08.jpg",
   "img/work/ysnt-trung-thu-2025/09.jpg",
   "img/work/ysnt-trung-thu-2025/10.jpg",
   "img/work/ysnt-trung-thu-2025/11.jpg"
  ],
  "videos": [
   {
    "src": "video/ysnt-trung-thu-2025-01.mp4",
    "poster": "video/ysnt-trung-thu-2025-01.jpg"
   },
   {
    "src": "video/ysnt-trung-thu-2025-02.mp4",
    "poster": "video/ysnt-trung-thu-2025-02.jpg"
   },
   {
    "src": "video/ysnt-trung-thu-2025-03.mp4",
    "poster": "video/ysnt-trung-thu-2025-03.jpg"
   }
  ],
  "alt": "Mid-Autumn 2025 — \"Vui Hội Trăng Rằm\"",
  "role": "Graphic Designer"
 },
 {
  "title": "Christmas 2025 — \"Đón Tuyết Đầu Mùa\"",
  "short": "Christmas 2025",
  "company": "ysnt",
  "cat": "E-Commerce · Social",
  "filter": "ecommerce social video",
  "featured": true,
  "tags": [
   "Shopee Store",
   "Website Banner",
   "Zalo OA"
  ],
  "client": "Yen Sao Nha Trang JSC",
  "year": "2025",
  "type": "In-house",
  "tools": [
   "Photoshop",
   "Illustrator",
   "CapCut"
  ],
  "summary": "A December campaign that carried one snowy, festive look across the Shopee store, website, Zalo OA, social posts and short videos.",
  "brief": "December stacks several sales (12.12, payday, mid-month) on top of Christmas. Each needed its own message while staying recognisable as one seasonal campaign.",
  "approach": [
   "Created a snow-globe and mascot visual language in red and green, used on every channel.",
   "Designed the full Shopee store decoration and website banners for desktop and mobile.",
   "Produced Zalo OA messages, voucher posts and two short videos for the 12.12 and payday sales."
  ],
  "deliverables": [
   "Shopee store decoration",
   "Website banners (desktop/mobile)",
   "Pop-up",
   "Zalo OA visuals",
   "Social posts",
   "2 short videos"
  ],
  "img": "img/work/ysnt-christmas-2025/01.jpg",
  "ratio": 1,
  "gallery": [
   "img/work/ysnt-christmas-2025/01.jpg",
   "img/work/ysnt-christmas-2025/02.jpg",
   "img/work/ysnt-christmas-2025/03.jpg",
   "img/work/ysnt-christmas-2025/04.jpg",
   "img/work/ysnt-christmas-2025/05.jpg",
   "img/work/ysnt-christmas-2025/06.jpg",
   "img/work/ysnt-christmas-2025/07.jpg",
   "img/work/ysnt-christmas-2025/09.jpg"
  ],
  "videos": [
   {
    "src": "video/ysnt-christmas-2025-01.mp4",
    "poster": "video/ysnt-christmas-2025-01.jpg"
   },
   {
    "src": "video/ysnt-christmas-2025-02.mp4",
    "poster": "video/ysnt-christmas-2025-02.jpg"
   }
  ],
  "alt": "Christmas 2025 — \"Đón Tuyết Đầu Mùa\"",
  "role": "Graphic Designer"
 },
 {
  "title": "Shopee Store Design",
  "short": "Shopee Store",
  "company": "ysnt",
  "cat": "E-Commerce Visuals",
  "filter": "ecommerce",
  "featured": true,
  "tags": [
   "Shopee",
   "Store Banners",
   "Flash Sale"
  ],
  "client": "Yen Sao Nha Trang JSC",
  "year": "2025",
  "type": "In-house",
  "tools": [
   "Photoshop",
   "Illustrator"
  ],
  "summary": "Banners and sections for the official Shopee store through 2025 — one red system for monthly sale events, flash sales, vouchers, category tiles and best-seller sections.",
  "brief": "The Shopee store needed a consistent set of banners that could be swapped each month for 11.11, mid-month and payday sales without redesigning the whole page.",
  "approach": [
   "Designed a reusable banner system in the brand’s red with clear headline, offer and date zones.",
   "Created category tiles and best-seller sections to help shoppers browse the range.",
   "Checked every banner in the live mobile store layout."
  ],
  "deliverables": [
   "Sale event banners",
   "Flash sale & voucher banners",
   "Category tiles",
   "Best-seller & combo sections",
   "Store decoration (mobile)"
  ],
  "img": "img/work/ysnt-shopee-store/01.jpg",
  "ratio": 0.75,
  "gallery": [
   "img/work/ysnt-shopee-store/01.jpg",
   "img/work/ysnt-shopee-store/02.jpg",
   "img/work/ysnt-shopee-store/03.jpg",
   "img/work/ysnt-shopee-store/04.jpg",
   "img/work/ysnt-shopee-store/05.jpg",
   "img/work/ysnt-shopee-store/06.jpg",
   "img/work/ysnt-shopee-store/07.jpg",
   "img/work/ysnt-shopee-store/08.jpg",
   "img/work/ysnt-shopee-store/09.jpg",
   "img/work/ysnt-shopee-store/10.jpg",
   "img/work/ysnt-shopee-store/11.jpg",
   "img/work/ysnt-shopee-store/12.jpg"
  ],
  "videos": [],
  "alt": "Shopee Store Design",
  "role": "Graphic Designer"
 },
 {
  "title": "Shopee Summer Sales 2026",
  "short": "Summer Sales 2026",
  "company": "ysnt",
  "cat": "E-Commerce Visuals",
  "filter": "ecommerce",
  "featured": false,
  "tags": [
   "Shopee",
   "Store Takeover",
   "Summer Sale"
  ],
  "client": "Yen Sao Nha Trang JSC",
  "year": "2026",
  "type": "In-house",
  "tools": [
   "Photoshop",
   "Illustrator"
  ],
  "summary": "The official Shopee store redressed in summer blue for the May and June 2026 sales — store takeovers built from stacked sections, fanpage posts, a motion ad and a mid-June add-on promotion for Shopee, the website and Zalo.",
  "brief": "For the 2026 summer sale season the store needed a fresh look that could change between May and June without redrawing the whole page, and the same offers had to carry onto the fanpage, the website and Zalo.",
  "approach": [
   "Built summer-blue store takeovers from stacked sections — hero with vouchers, sale windows, flash-sale combo shelf — so one block could change without redrawing the page.",
   "Carried the look into fanpage posts and a 30-second motion ad for the end-of-month sale.",
   "Added a mid-June promotion for 12-jar combos: an animated Shopee banner, the same offer for the website and Zalo, and checked it live in the shop."
  ],
  "deliverables": [
   "Summer sale takeovers (May & June 2026)",
   "Store sections",
   "Fanpage posts & motion ad",
   "Mid-June add-on promotion (Shopee, website, Zalo)"
  ],
  "img": "img/work/ysnt-shopee-store/20.jpg",
  "ratio": 1.0,
  "gallery": [
   "img/work/ysnt-shopee-store/13.jpg",
   "img/work/ysnt-shopee-store/14.jpg",
   "img/work/ysnt-shopee-store/15.jpg",
   "img/work/ysnt-shopee-store/16.jpg",
   "img/work/ysnt-shopee-store/17.jpg",
   "img/work/ysnt-shopee-store/18.jpg",
   "img/work/ysnt-shopee-store/19.jpg",
   "img/work/ysnt-shopee-store/20.jpg",
   "img/work/ysnt-shopee-store/21.jpg",
   "img/work/ysnt-shopee-store/22.jpg",
   "img/work/ysnt-shopee-store/23.jpg",
   "img/work/ysnt-shopee-store/24.jpg",
   "img/work/ysnt-shopee-store/25.jpg",
   "img/work/ysnt-shopee-store/26.jpg",
   "img/work/ysnt-shopee-store/27.jpg"
  ],
  "videos": [
   {
    "src": "video/ysnt-sale-t5-01.mp4",
    "poster": "video/ysnt-sale-t5-01.jpg"
   },
   {
    "src": "video/ysnt-sale-t6-01.mp4",
    "poster": "video/ysnt-sale-t6-01.jpg"
   }
  ],
  "alt": "Shopee Summer Sales 2026",
  "role": "Graphic Designer"
 },
 {
  "title": "Motion Videos — Yến Sào Nha Trang",
  "company": "ysnt",
  "cat": "Video · Motion",
  "filter": "video",
  "tags": [
   "Motion Graphics",
   "TikTok / Reels",
   "Gen AI"
  ],
  "client": "Yen Sao Nha Trang JSC",
  "year": "2025 — 2026",
  "type": "In-house",
  "tools": [
   "CapCut",
   "Premiere Pro",
   "Generative AI"
  ],
  "summary": "Motion-graphic videos for TikTok and Fanpage — Mid-Autumn gift-set and mooncake launches, Black Friday and mid-month sale teasers — and an AI-made teaser for the partnership programme.",
  "brief": "Every sale and launch needed a short video quickly, without a shoot for each one.",
  "approach": [
   "Built sale teasers (Black Friday, “Ưu đãi bất tận” mid-month sale) from the campaign key visuals, with the offer in the first seconds.",
   "Animated the Mid-Autumn gift sets (Đoàn Viên, Gà quay Yến Sào, mooncakes) as launch clips ending on the price and hotline.",
   "Made an AI-generated teaser for the “Cơ hội hợp tác” partnership programme — “Mặt bằng đẹp?” — ending on the sign-up screen."
  ],
  "deliverables": [
   "6 vertical videos (11–44 s)",
   "Sale teasers",
   "Gift-set launch clips",
   "AI partnership teaser"
  ],
  "img": "video/ysnt-short-video-02.jpg",
  "ratio": 0.5625,
  "gallery": [],
  "videos": [
   {
    "src": "video/ysnt-short-video-01.mp4",
    "poster": "video/ysnt-short-video-01.jpg"
   },
   {
    "src": "video/ysnt-short-video-02.mp4",
    "poster": "video/ysnt-short-video-02.jpg"
   },
   {
    "src": "video/ysnt-short-video-03.mp4",
    "poster": "video/ysnt-short-video-03.jpg"
   },
   {
    "src": "video/ysnt-short-video-04.mp4",
    "poster": "video/ysnt-short-video-04.jpg"
   },
   {
    "src": "video/ysnt-short-video-05.mp4",
    "poster": "video/ysnt-short-video-05.jpg"
   },
   {
    "src": "video/os-ai-video-08.mp4",
    "poster": "video/os-ai-video-08.jpg"
   }
  ],
  "alt": "Motion Videos — Yến Sào Nha Trang",
  "role": "Graphic Designer",
  "short": "YSNT Motion Videos"
 },
 {
  "title": "Short-Form Video",
  "company": "ysnt",
  "cat": "Video",
  "filter": "video",
  "featured": true,
  "tags": [
   "TikTok",
   "Reels",
   "Live Action"
  ],
  "client": "Yen Sao Nha Trang JSC",
  "year": "2025",
  "type": "In-house",
  "tools": [
   "CapCut",
   "Premiere Pro"
  ],
  "summary": "Live-action vertical videos shot with real people and products — tasting, unboxing and everyday-moment clips — for TikTok and Fanpage.",
  "brief": "The shop needed a steady flow of authentic, people-first clips to support sales and product launches on TikTok and Fanpage.",
  "approach": [
   "Filmed real people and products: office snack breaks, the dried-yogurt and Tổ Yến Thật packs in hand, tabletop close-ups.",
   "Opened each clip with a relatable hook (“Trễ nữa rồi”, “Mình chọn…”) and big captions that read on mute (“Ngọt thanh”, “Giòn tan”, “Vị ổi hồng”).",
   "Cut and captioned in 9:16 for TikTok and Reels."
  ],
  "deliverables": [
   "6 vertical videos (16–44 s)",
   "Product tasting & unboxing",
   "UGC-style edits"
  ],
  "img": "video/ysnt-short-video-09.jpg",
  "ratio": 0.5625,
  "gallery": [],
  "videos": [
   {
    "src": "video/ysnt-short-video-06.mp4",
    "poster": "video/ysnt-short-video-06.jpg"
   },
   {
    "src": "video/ysnt-short-video-07.mp4",
    "poster": "video/ysnt-short-video-07.jpg"
   },
   {
    "src": "video/ysnt-short-video-08.mp4",
    "poster": "video/ysnt-short-video-08.jpg"
   },
   {
    "src": "video/ysnt-short-video-09.mp4",
    "poster": "video/ysnt-short-video-09.jpg"
   },
   {
    "src": "video/ysnt-short-video-10.mp4",
    "poster": "video/ysnt-short-video-10.jpg"
   },
   {
    "src": "video/ysnt-short-video-11.mp4",
    "poster": "video/ysnt-short-video-11.jpg"
   }
  ],
  "alt": "Short-Form Video",
  "role": "Graphic Designer"
 },
 {
  "title": "Landing Page — Bộ Quà Tặng Tết 2026",
  "short": "Bộ Quà Tặng Tết 2026",
  "company": "ysnt",
  "cat": "Landing Page (UI)",
  "filter": "landing",
  "tags": [
   "Landing Page",
   "Gift Sets",
   "Tết"
  ],
  "client": "Yen Sao Nha Trang JSC",
  "year": "2025",
  "type": "In-house",
  "tools": [
   "Photoshop",
   "Figma / page builder"
  ],
  "link": "https://boquatang.ysnt.vn/tet2026",
  "summary": "A campaign landing page presenting the Tết 2026 gift-set range for retail and corporate buyers.",
  "brief": "The Tết campaign needed one page where customers could browse every gift set and get in touch to order.",
  "approach": [
   "Built the page visually from the Tết 2026 campaign key visuals.",
   "Organised gift sets into clear sections with prices and calls to action.",
   "Designed for mobile first, since most traffic comes from social ads."
  ],
  "deliverables": [
   "Landing page design",
   "Mobile layout"
  ],
  "img": "img/work/lp/lp-tet-2026.jpg",
  "ratio": 1.6,
  "gallery": [],
  "videos": [],
  "alt": "Landing Page — Bộ Quà Tặng Tết 2026",
  "role": "Graphic Designer"
 },
 {
  "title": "Landing Page — Đặt Bánh Trung Thu",
  "short": "Bánh Trung Thu",
  "company": "ysnt",
  "cat": "Landing Page (UI)",
  "filter": "landing",
  "tags": [
   "Landing Page",
   "Order Form",
   "QR"
  ],
  "client": "Yen Sao Nha Trang JSC",
  "year": "2025",
  "type": "In-house",
  "tools": [
   "Photoshop",
   "Figma / page builder"
  ],
  "link": "https://trungthu.ysnt.vn/datbanhtrungthhu",
  "summary": "A QR-linked order page for Mid-Autumn mooncake gift sets (Sum Vầy, Yến Nguyệt, Đoàn Viên, Nguyệt Yến Viên).",
  "brief": "Customers scanning a QR code needed to pick a set, quantity, delivery time and payment method quickly on their phone.",
  "approach": [
   "Presented the four mooncake sets with the campaign visuals.",
   "Kept the order form short: set, quantity, delivery time, payment method.",
   "Designed the page for one-hand use on mobile."
  ],
  "deliverables": [
   "Landing page design",
   "Order form",
   "Mobile layout"
  ],
  "img": "img/work/lp/lp-trung-thu-2025.jpg",
  "ratio": 0.7408,
  "gallery": [],
  "videos": [],
  "alt": "Landing Page — Đặt Bánh Trung Thu",
  "role": "Graphic Designer"
 },
 {
  "title": "Landing Page — Cơ Hội Hợp Tác",
  "short": "Cơ Hội Hợp Tác",
  "company": "ysnt",
  "cat": "Landing Page (UI)",
  "filter": "landing",
  "tags": [
   "Landing Page",
   "Partnership",
   "B2B",
   "Lead Form"
  ],
  "client": "Yen Sao Nha Trang JSC",
  "year": "2025",
  "type": "In-house",
  "tools": [
   "Photoshop",
   "Figma / page builder"
  ],
  "link": "https://chgtsp.ysnt.com.vn/cohoihoptac",
  "summary": "A partnership hub for Yen Sao Nha Trang: one entry page where business visitors pick a model, leading to two sub-pages — Showroom Franchise and Online Store Partner — each with its own sign-up.",
  "brief": "Business visitors needed one entry point that explains the partnership options, then a page per model that presents the offer and collects qualified leads.",
  "approach": [
   "Designed the hub as a visual choice between two models — product showroom or online store — in the brand's red and gold.",
   "Showroom page: About → Highlights → Benefits → Contact, network figures as large stats, and a lead form with budget, location and experience fields.",
   "Online Store page: the offer as bold “KHÔNG” benefit blocks (no stock, no risk, no running costs), with Register / Download profile calls to action and a four-field sign-up form.",
   "Designed all three pages mobile-first."
  ],
  "deliverables": [
   "Hub landing page",
   "Showroom franchise page",
   "Online store partner page",
   "Lead & sign-up forms",
   "Mobile layouts"
  ],
  "img": "img/work/lp/lp-co-hoi-hop-tac.jpg",
  "ratio": 0.925,
  "gallery": [],
  "videos": [],
  "alt": "Landing Page — Cơ Hội Hợp Tác",
  "role": "Graphic Designer"
 },
 {
  "title": "Women’s Day 20.10 — \"Chiều Nàng Lên Deal\"",
  "short": "Women’s Day 20.10",
  "company": "ysnt",
  "cat": "E-Commerce · Social",
  "filter": "ecommerce social",
  "tags": [
   "Website Banner",
   "Shopee",
   "Minigame"
  ],
  "client": "Yen Sao Nha Trang JSC",
  "year": "2025",
  "type": "In-house",
  "tools": [
   "Photoshop",
   "Illustrator",
   "CapCut"
  ],
  "summary": "A soft-pink campaign for Vietnamese Women’s Day across the website, Shopee, TikTok Shop and Fanpage, with a minigame video.",
  "brief": "The October campaign promoted discount codes on Shopee, TikTok Shop and the website, and needed a warm, feminine look that still made the codes easy to read.",
  "approach": [
   "Chose a pink palette with flowers and checkerboard floors to set a playful, feminine tone.",
   "Laid out discount codes as clear ticket-style tiles that work at every size.",
   "Adapted the key visual to website (desktop/mobile), Shopee banners, a pop-up, social posts and a minigame video."
  ],
  "deliverables": [
   "Key visual",
   "Website banners (desktop/mobile)",
   "Shopee banners",
   "Pop-up",
   "Social posts",
   "Minigame video"
  ],
  "img": "img/work/ysnt-thang-cua-nang/09.jpg",
  "ratio": 1,
  "gallery": [
   "img/work/ysnt-thang-cua-nang/09.jpg",
   "img/work/ysnt-thang-cua-nang/01.jpg",
   "img/work/ysnt-thang-cua-nang/02.jpg",
   "img/work/ysnt-thang-cua-nang/03.jpg",
   "img/work/ysnt-thang-cua-nang/04.jpg",
   "img/work/ysnt-thang-cua-nang/05.jpg",
   "img/work/ysnt-thang-cua-nang/06.jpg",
   "img/work/ysnt-thang-cua-nang/07.jpg",
   "img/work/ysnt-thang-cua-nang/08.webp"
  ],
  "videos": [
   {
    "src": "video/ysnt-thang-cua-nang-01.mp4",
    "poster": "video/ysnt-thang-cua-nang-01.jpg"
   }
  ],
  "alt": "Women’s Day 20.10 — \"Chiều Nàng Lên Deal\"",
  "role": "Graphic Designer"
 },
 {
  "title": "Tết Gift Set Thumbnails",
  "short": "Tết Gift Thumbnails",
  "company": "ysnt",
  "cat": "E-Commerce Visuals",
  "filter": "ecommerce",
  "tags": [
   "Shopee",
   "Website",
   "Product Thumbnails",
   "Tết"
  ],
  "client": "Yen Sao Nha Trang JSC",
  "year": "2025–2026",
  "type": "In-house",
  "tools": [
   "Photoshop"
  ],
  "summary": "The Tết 2026 campaign on Shopee and the brand website: a red-and-gold store takeover, sale posts for Shopee Mall and TikTok Shop Mall, and twelve gift-set thumbnails.",
  "brief": "For Tết the Shopee store and the website had to feel festive and premium at once, push the exclusive vouchers and the January sale days, and show every gift set with its price and bonus gifts.",
  "approach": [
   "Dressed the Shopee store in red and gold: a “Sắm yến đón Tết bùng nổ” voucher hero, Tết combo shelves and a “Tưng bừng ưu đãi” calendar for 1.1, 15.1 and payday 25.1.",
   "Carried the look into square posts for Shopee Mall and TikTok Shop Mall — the exclusive voucher, the flash sale and the mid-month “Đầu năm có lộc”.",
   "Designed a festive red stage with blossoms and fireworks as the shared background of the website gift-set thumbnails, with product name, set photo and bonus gift box in fixed positions.",
   "Checked the thumbnails in the live mobile website."
  ],
  "deliverables": [
   "Shopee store takeover (Tết 2026)",
   "Store sections",
   "Sale posts (Shopee Mall & TikTok Shop Mall)",
   "12 website product thumbnails",
   "Mobile website check"
  ],
  "img": "img/work/ysnt-tet-gift-thumbnails/01.jpg",
  "ratio": 1,
  "gallery": [
   "img/work/ysnt-tet-gift-thumbnails/01.jpg",
   "img/work/ysnt-tet-gift-thumbnails/02.jpg",
   "img/work/ysnt-tet-gift-thumbnails/03.jpg",
   "img/work/ysnt-tet-gift-thumbnails/04.jpg",
   "img/work/ysnt-tet-gift-thumbnails/05.jpg",
   "img/work/ysnt-tet-gift-thumbnails/06.jpg",
   "img/work/ysnt-tet-gift-thumbnails/07.jpg",
   "img/work/ysnt-tet-gift-thumbnails/08.jpg",
   "img/work/ysnt-tet-gift-thumbnails/09.jpg",
   "img/work/ysnt-tet-gift-thumbnails/10.jpg",
   "img/work/ysnt-tet-gift-thumbnails/11.jpg",
   "img/work/ysnt-tet-gift-thumbnails/12.jpg",
   "img/work/ysnt-tet-gift-thumbnails/13.jpg",
   "img/work/ysnt-tet-gift-thumbnails/14.jpg",
   "img/work/ysnt-tet-gift-thumbnails/15.jpg",
   "img/work/ysnt-tet-gift-thumbnails/16.jpg",
   "img/work/ysnt-tet-gift-thumbnails/17.jpg",
   "img/work/ysnt-tet-gift-thumbnails/18.jpg",
   "img/work/ysnt-tet-gift-thumbnails/19.jpg",
   "img/work/ysnt-tet-gift-thumbnails/20.jpg"
  ],
  "videos": [],
  "alt": "Tết Gift Set Thumbnails",
  "role": "Graphic Designer"
 },
 {
  "title": "November Voucher Campaign",
  "short": "November Vouchers",
  "company": "ysnt",
  "cat": "E-Commerce Visuals",
  "filter": "ecommerce",
  "tags": [
   "Website Banner",
   "Pop-up",
   "Vouchers"
  ],
  "client": "Yen Sao Nha Trang JSC",
  "year": "2025",
  "type": "In-house",
  "tools": [
   "Photoshop",
   "Illustrator"
  ],
  "summary": "A treasure-chest themed voucher campaign pushing discount codes on Shopee, TikTok Shop and the brand website.",
  "brief": "November discount codes had to stand out across three sales channels and several banner sizes, including a narrow vertical web banner.",
  "approach": [
   "Used a treasure chest overflowing with vouchers as the central image.",
   "Grouped code values into gold ticket tiles so the biggest discounts are seen first.",
   "Adapted the layout to square posts, desktop and mobile banners, a vertical banner and a pop-up."
  ],
  "deliverables": [
   "Social posts",
   "Website banners (desktop/mobile/vertical)",
   "Pop-up"
  ],
  "img": "img/work/ysnt-voucher-t11/01.jpg",
  "ratio": 1,
  "gallery": [
   "img/work/ysnt-voucher-t11/01.jpg",
   "img/work/ysnt-voucher-t11/02.jpg",
   "img/work/ysnt-voucher-t11/03.jpg",
   "img/work/ysnt-voucher-t11/04.jpg",
   "img/work/ysnt-voucher-t11/05.jpg",
   "img/work/ysnt-voucher-t11/06.jpg",
   "img/work/ysnt-voucher-t11/07.jpg"
  ],
  "videos": [],
  "alt": "November Voucher Campaign",
  "role": "Graphic Designer"
 },
 {
  "title": "\"Đại Tiệc Yến\" Combo Sale",
  "short": "Đại Tiệc Yến Combo",
  "company": "ysnt",
  "cat": "Social Media",
  "filter": "social ecommerce",
  "tags": [
   "Combo Posts",
   "Product Cards"
  ],
  "client": "Yen Sao Nha Trang JSC",
  "year": "2025",
  "type": "In-house",
  "tools": [
   "Photoshop"
  ],
  "summary": "A combo sale series: one hero post and seven product cards with original and discounted prices.",
  "brief": "The sale offered seven combos at up to 10% off and needed a hero image plus a matching card for each combo.",
  "approach": [
   "Created a hero post with the campaign title and discount.",
   "Designed seven product cards on a shared podium layout with numbered combos.",
   "Showed original and sale prices side by side."
  ],
  "deliverables": [
   "Hero post",
   "7 combo cards"
  ],
  "img": "img/work/ysnt-dai-tiec-yen/01.jpg",
  "ratio": 1,
  "gallery": [
   "img/work/ysnt-dai-tiec-yen/01.jpg",
   "img/work/ysnt-dai-tiec-yen/02.jpg",
   "img/work/ysnt-dai-tiec-yen/03.jpg",
   "img/work/ysnt-dai-tiec-yen/04.jpg",
   "img/work/ysnt-dai-tiec-yen/05.jpg",
   "img/work/ysnt-dai-tiec-yen/06.jpg",
   "img/work/ysnt-dai-tiec-yen/07.jpg",
   "img/work/ysnt-dai-tiec-yen/08.jpg"
  ],
  "videos": [],
  "alt": "\"Đại Tiệc Yến\" Combo Sale",
  "role": "Graphic Designer"
 },
 {
  "title": "UAV Competition 2024",
  "company": "tdtu",
  "cat": "Event POSM",
  "filter": "posm",
  "tags": [
   "Billboard",
   "Booklet",
   "Invitation"
  ],
  "client": "Ton Duc Thang University",
  "year": "2024",
  "type": "In-house",
  "tools": [
   "Illustrator",
   "InDesign",
   "Photoshop"
  ],
  "summary": "Event identity and print collateral for the first international competition on unmanned aerial vehicles hosted by Ton Duc Thang University.",
  "brief": "An international, technical audience needed collateral that felt modern and credible, from invitation to billboard, nametag and prize certificate.",
  "approach": [
   "Set a deep-blue, tech-forward system with a bold \"UAV Competition 2024\" lockup.",
   "Rolled it out to billboards, a digital standee, the event booklet, invitations and certificates.",
   "Prepared every file print-ready (bleed, CMYK, correct sizes)."
  ],
  "deliverables": [
   "Billboards",
   "Digital standee",
   "Event booklet",
   "Invitation",
   "Certificates",
   "Nametag"
  ],
  "img": "img/work/tdtu-uav-2024/01.jpg",
  "ratio": 1.3333,
  "boards": [
   "img/work/tdtu-uav-2024/board-32.jpg",
   "img/work/tdtu-uav-2024/board-33.jpg",
   "img/work/tdtu-uav-2024/board-34.jpg",
   "img/work/tdtu-uav-2024/board-35.jpg"
  ],
  "gallery": [
   "img/work/tdtu-uav-2024/01.jpg",
   "img/work/tdtu-uav-2024/02.jpg",
   "img/work/tdtu-uav-2024/03.jpg"
  ],
  "videos": [],
  "alt": "UAV Competition 2024",
  "role": "Graphic Designer"
 },
 {
  "title": "AUN-QA International Conference 2024",
  "short": "AUN-QA Conference 2024",
  "company": "tdtu",
  "cat": "Event POSM",
  "filter": "posm",
  "featured": true,
  "tags": [
   "Billboard",
   "Booklet",
   "Merchandise"
  ],
  "client": "Ton Duc Thang University",
  "year": "2024",
  "type": "In-house",
  "tools": [
   "Illustrator",
   "InDesign",
   "Photoshop"
  ],
  "summary": "Visual identity and print collateral for an international quality-assurance conference — billboards, booklet, standees, badges, tote bags and certificates.",
  "brief": "The conference welcomed international delegates and needed a clean, academic look that worked from outdoor billboards to small name badges.",
  "approach": [
   "Built a blue-to-purple gradient system with a strong \"AUN-QA 2024\" lockup.",
   "Designed the programme booklet, standees and certificates on a shared grid.",
   "Extended the identity to merchandise: tote bags and delegate badges."
  ],
  "deliverables": [
   "Billboards",
   "Programme booklet",
   "Standee",
   "Delegate badges",
   "Tote bag",
   "Certificates"
  ],
  "img": "img/work/tdtu-aun-qa-2024/01.jpg",
  "ratio": 1.3333,
  "boards": [
   "img/work/tdtu-aun-qa-2024/board-36.jpg",
   "img/work/tdtu-aun-qa-2024/board-37.jpg",
   "img/work/tdtu-aun-qa-2024/board-38.jpg"
  ],
  "gallery": [
   "img/work/tdtu-aun-qa-2024/01.jpg",
   "img/work/tdtu-aun-qa-2024/02.jpg",
   "img/work/tdtu-aun-qa-2024/10.jpg"
  ],
  "videos": [],
  "alt": "AUN-QA International Conference 2024",
  "role": "Graphic Designer"
 },
 {
  "title": "Admissions 2025 Print Collateral",
  "short": "Admissions 2025",
  "company": "tdtu",
  "cat": "POSM · Layout",
  "filter": "posm layout",
  "featured": true,
  "tags": [
   "Flyer",
   "Tri-fold",
   "Table Tent"
  ],
  "client": "Ton Duc Thang University",
  "year": "2025",
  "type": "In-house",
  "tools": [
   "InDesign",
   "Illustrator",
   "Photoshop"
  ],
  "summary": "Admissions flyers for undergraduate, postgraduate and branch-campus programmes, plus table tents.",
  "brief": "Each programme needed a flyer with scholarships, majors and contact details, all recognisable as one 2025 admissions campaign.",
  "approach": [
   "Created a red-and-blue \"2025\" campaign look with student photography.",
   "Laid out folded A4 flyers with clear sections for majors, scholarships and QR contact.",
   "Adapted the design to triangular table tents for fairs."
  ],
  "deliverables": [
   "A4 folded flyers (3 versions)",
   "Table tents",
   "Flyer spreads"
  ],
  "img": "img/work/tdtu-admissions-2025/01.jpg",
  "ratio": 1.3333,
  "boards": [
   "img/work/tdtu-admissions-2025/board-41.jpg",
   "img/work/tdtu-admissions-2025/board-45.jpg"
  ],
  "gallery": [
   "img/work/tdtu-admissions-2025/01.jpg",
   "img/work/tdtu-admissions-2025/05.jpg",
   "img/work/tdtu-admissions-2025/08.jpg"
  ],
  "videos": [],
  "alt": "Admissions 2025 Print Collateral",
  "role": "Graphic Designer"
 },
 {
  "title": "Book & Magazine Design",
  "company": "tdtu",
  "cat": "Layout & Editorial",
  "filter": "layout",
  "tags": [
   "Magazine",
   "Book Cover",
   "Editorial"
  ],
  "client": "Ton Duc Thang University · Tài Chính Xanh",
  "year": "2024 — 2025",
  "type": "—",
  "tools": [
   "InDesign",
   "Photoshop",
   "Illustrator"
  ],
  "summary": "Editorial work for print: \"Nhịp Sống TDTU 2024\", a 70-page magazine on Ton Duc Thang University's 2023–2024 academic year that you can leaf through above, and the cover for the book \"Tài Chính Xanh\".",
  "brief": "The university's yearly magazine had to gather a full year of news — rankings, international cooperation, partnerships with local government and businesses, union activities, student achievements — into one publication that is easy to read and clearly TDTU. The book cover had to feel academic and sustainable at the same time.",
  "approach": [
   "Structured the magazine around a numbered contents page, with a full-page navy divider opening every chapter (04.1 – 04.6) so readers always know where they are.",
   "Kept the university's navy and white throughout: large campus photography on openers, a calm grid of photos and captions on news pages.",
   "Gave the year context with a milestones timeline (1997 – 2019), the University Council page and a closing photo story on the green campus.",
   "For \"Tài Chính Xanh\", used deep green with a clean typographic layout and designed front, spine and back as one spread."
  ],
  "deliverables": [
   "70-page magazine (200 × 260 mm)",
   "Chapter dividers",
   "Book cover — front, spine & back",
   "Mockups"
  ],
  "img": "img/work/tdtu-magazine-2024/cover.jpg",
  "ratio": 1.5,
  "flipbook": {
   "title": "Nhịp Sống TDTU 2024",
   "ratio": 0.7692,
   "pages": [
    "img/work/tdtu-magazine-2024/p01.jpg",
    "img/work/tdtu-magazine-2024/p02.jpg",
    "img/work/tdtu-magazine-2024/p03.jpg",
    "img/work/tdtu-magazine-2024/p04.jpg",
    "img/work/tdtu-magazine-2024/p05.jpg",
    "img/work/tdtu-magazine-2024/p06.jpg",
    "img/work/tdtu-magazine-2024/p07.jpg",
    "img/work/tdtu-magazine-2024/p08.jpg",
    "img/work/tdtu-magazine-2024/p09.jpg",
    "img/work/tdtu-magazine-2024/p10.jpg",
    "img/work/tdtu-magazine-2024/p11.jpg",
    "img/work/tdtu-magazine-2024/p12.jpg",
    "img/work/tdtu-magazine-2024/p13.jpg",
    "img/work/tdtu-magazine-2024/p14.jpg",
    "img/work/tdtu-magazine-2024/p15.jpg",
    "img/work/tdtu-magazine-2024/p16.jpg",
    "img/work/tdtu-magazine-2024/p17.jpg",
    "img/work/tdtu-magazine-2024/p18.jpg",
    "img/work/tdtu-magazine-2024/p19.jpg",
    "img/work/tdtu-magazine-2024/p20.jpg",
    "img/work/tdtu-magazine-2024/p21.jpg",
    "img/work/tdtu-magazine-2024/p22.jpg",
    "img/work/tdtu-magazine-2024/p23.jpg",
    "img/work/tdtu-magazine-2024/p24.jpg",
    "img/work/tdtu-magazine-2024/p25.jpg",
    "img/work/tdtu-magazine-2024/p26.jpg",
    "img/work/tdtu-magazine-2024/p27.jpg",
    "img/work/tdtu-magazine-2024/p28.jpg",
    "img/work/tdtu-magazine-2024/p29.jpg",
    "img/work/tdtu-magazine-2024/p30.jpg",
    "img/work/tdtu-magazine-2024/p31.jpg",
    "img/work/tdtu-magazine-2024/p32.jpg",
    "img/work/tdtu-magazine-2024/p33.jpg",
    "img/work/tdtu-magazine-2024/p34.jpg",
    "img/work/tdtu-magazine-2024/p35.jpg",
    "img/work/tdtu-magazine-2024/p36.jpg",
    "img/work/tdtu-magazine-2024/p37.jpg",
    "img/work/tdtu-magazine-2024/p38.jpg",
    "img/work/tdtu-magazine-2024/p39.jpg",
    "img/work/tdtu-magazine-2024/p40.jpg",
    "img/work/tdtu-magazine-2024/p41.jpg",
    "img/work/tdtu-magazine-2024/p42.jpg",
    "img/work/tdtu-magazine-2024/p43.jpg",
    "img/work/tdtu-magazine-2024/p44.jpg",
    "img/work/tdtu-magazine-2024/p45.jpg",
    "img/work/tdtu-magazine-2024/p46.jpg",
    "img/work/tdtu-magazine-2024/p47.jpg",
    "img/work/tdtu-magazine-2024/p48.jpg",
    "img/work/tdtu-magazine-2024/p49.jpg",
    "img/work/tdtu-magazine-2024/p50.jpg",
    "img/work/tdtu-magazine-2024/p51.jpg",
    "img/work/tdtu-magazine-2024/p52.jpg",
    "img/work/tdtu-magazine-2024/p53.jpg",
    "img/work/tdtu-magazine-2024/p54.jpg",
    "img/work/tdtu-magazine-2024/p55.jpg",
    "img/work/tdtu-magazine-2024/p56.jpg",
    "img/work/tdtu-magazine-2024/p57.jpg",
    "img/work/tdtu-magazine-2024/p58.jpg",
    "img/work/tdtu-magazine-2024/p59.jpg",
    "img/work/tdtu-magazine-2024/p60.jpg",
    "img/work/tdtu-magazine-2024/p61.jpg",
    "img/work/tdtu-magazine-2024/p62.jpg",
    "img/work/tdtu-magazine-2024/p63.jpg",
    "img/work/tdtu-magazine-2024/p64.jpg",
    "img/work/tdtu-magazine-2024/p65.jpg",
    "img/work/tdtu-magazine-2024/p66.jpg",
    "img/work/tdtu-magazine-2024/p67.jpg",
    "img/work/tdtu-magazine-2024/p68.jpg",
    "img/work/tdtu-magazine-2024/p69.jpg",
    "img/work/tdtu-magazine-2024/p70.jpg"
   ]
  },
  "gallery": [
   "img/work/tai-chinh-xanh/01.jpg",
   "img/work/tai-chinh-xanh/02.jpg"
  ],
  "videos": [],
  "alt": "Nhịp Sống TDTU 2024 magazine — cover and contents spread",
  "role": "Graphic Designer"
 },
 {
  "title": "Graduation & Welcome K28 POSM",
  "short": "Graduation & K28 POSM",
  "company": "tdtu",
  "cat": "Event POSM",
  "filter": "posm",
  "tags": [
   "Backdrop",
   "Standee",
   "Signage"
  ],
  "client": "Ton Duc Thang University",
  "year": "2024",
  "type": "In-house",
  "tools": [
   "Illustrator",
   "Photoshop"
  ],
  "summary": "Campus POSM for graduation ceremonies and the K28 freshman welcome — backdrop, standees, A-frame signs, hand fans and notebooks.",
  "brief": "Graduation and welcome events needed festive, on-brand signage across the campus in the university’s red and blue.",
  "approach": [
   "Designed a graduation backdrop and standee as the photo point of each ceremony.",
   "Created A-frame headers (\"Happy Graduation\", \"Welcome K28\", \"Khởi đầu cùng TDTU\") for wayfinding.",
   "Added branded giveaways: hand fans and notebooks."
  ],
  "deliverables": [
   "Backdrop",
   "Standees",
   "A-frame signs",
   "Hand fan",
   "Notebook"
  ],
  "img": "img/work/tdtu-graduation-welcome/01.jpg",
  "ratio": 1.3333,
  "boards": [
   "img/work/tdtu-graduation-welcome/board-44.jpg",
   "img/work/tdtu-graduation-welcome/board-46.jpg"
  ],
  "gallery": [
   "img/work/tdtu-graduation-welcome/01.jpg",
   "img/work/tdtu-graduation-welcome/08.jpg",
   "img/work/tdtu-graduation-welcome/09.jpg",
   "img/work/tdtu-graduation-welcome/10.jpg"
  ],
  "videos": [],
  "alt": "Graduation & Welcome K28 POSM",
  "role": "Graphic Designer"
 },
 {
  "title": "TDTU Discovery Day Games",
  "short": "Discovery Day Games",
  "company": "tdtu",
  "cat": "Event POSM",
  "filter": "posm",
  "tags": [
   "Standee",
   "Game Rules",
   "Flyer"
  ],
  "client": "Ton Duc Thang University",
  "year": "2025",
  "type": "In-house",
  "tools": [
   "Illustrator",
   "Photoshop"
  ],
  "summary": "A game-themed print set for a campus discovery day — schedule standee and A5 rule cards for each game.",
  "brief": "Visitors needed to understand the day’s game schedule and rules at a glance.",
  "approach": [
   "Used a dark-blue, game-like style with neon accents.",
   "Designed a schedule standee and A5 rule cards (\"Lật thẻ cùng TDTU\").",
   "Kept steps short and numbered for quick reading."
  ],
  "deliverables": [
   "Schedule standee",
   "A5 rule cards"
  ],
  "img": "img/work/tdtu-discovery-games/01.jpg",
  "ratio": 1.3333,
  "boards": [
   "img/work/tdtu-discovery-games/board-40.jpg"
  ],
  "gallery": [
   "img/work/tdtu-discovery-games/01.jpg",
   "img/work/tdtu-discovery-games/04.jpg",
   "img/work/tdtu-discovery-games/05.jpg"
  ],
  "videos": [],
  "alt": "TDTU Discovery Day Games",
  "role": "Graphic Designer"
 },
 {
  "title": "Desk Calendar & Tết 2025",
  "company": "tdtu",
  "cat": "Layout · POSM",
  "filter": "layout posm",
  "tags": [
   "Desk Calendar",
   "Backdrop"
  ],
  "client": "Ton Duc Thang University",
  "year": "2024",
  "type": "In-house",
  "tools": [
   "InDesign",
   "Illustrator"
  ],
  "summary": "A 2025 desk calendar for the university, plus lobby backdrops for Tết 2025, graduation, the honours board and Teachers' Day (20/11).",
  "brief": "The university needed a branded desk calendar for partners and staff, and a festive Tết setup for the main lobby.",
  "approach": [
   "Designed a red calendar cover and 12 monthly pages with campus photos.",
   "Checked the full layout on a single page before printing.",
   "Created lobby backdrops for Tết 2025, the graduation ceremony, the honours board and Vietnamese Teachers' Day (20/11)."
  ],
  "deliverables": [
   "Desk calendar (cover + 12 months)",
   "Event backdrops (Tết, graduation, honours, 20/11)"
  ],
  "img": "img/work/tdtu-calendar-tet-2025/01.jpg",
  "ratio": 1.3333,
  "boards": [
   "img/work/tdtu-calendar-tet-2025/board-42.jpg",
   "img/work/tdtu-calendar-tet-2025/board-43.jpg"
  ],
  "gallery": [
   "img/work/tdtu-calendar-tet-2025/01.jpg"
  ],
  "videos": [],
  "alt": "Desk Calendar & Tết 2025",
  "role": "Graphic Designer"
 },
 {
  "title": "App Campaign Key Visuals",
  "short": "App Key Visuals",
  "company": "sm",
  "cat": "E-Commerce Visuals",
  "filter": "ecommerce social",
  "tags": [
   "Key Visuals",
   "Mascot",
   "Pop-ups",
   "Web & App Slides"
  ],
  "client": "SM E-Commerce Co., Ltd",
  "year": "2023 — 2024",
  "type": "In-house",
  "tools": [
   "Photoshop",
   "Illustrator"
  ],
  "summary": "Campaign visuals for the Shopmi shopping app: app launches, 0đ and free-shipping deals, Tết, Women's Month (8/3) X5 offers, the national-holiday motorbike sale, air-conditioner and iPhone launches, monthly X4 deals — as posts, web and app slides and pop-ups.",
  "brief": "The app ran frequent promotions and needed fast, eye-catching visuals with a consistent mascot and red brand colour.",
  "approach": [
   "Built the visuals around the app's cat mascot for a friendly, recognisable look.",
   "Kept one big headline and a short list of benefits on each visual.",
   "For every larger campaign, delivered a matching set: square post, web slide, app slide and pop-up.",
   "Used bold red-and-yellow sale styling for holiday campaigns such as Mừng Đại Lễ and Tháng Của Nàng."
  ],
  "deliverables": [
   "Social key visuals",
   "Web & app slides",
   "Pop-ups",
   "Campaign sets (Tết, 8/3, 30/4)"
  ],
  "img": "img/work/sm-campaigns/01.jpg",
  "ratio": 1,
  "boards": [
   {
    "src": "img/work/sm-campaigns/bd-15.jpg",
    "spots": [
     {
      "p": "0.00,0.41 27.77,0.41 27.77,100.00 0.00,100.00",
      "img": "img/work/sm-campaigns/v15-1.jpg"
     },
     {
      "p": "27.77,0.41 46.80,0.41 46.80,33.29 27.77,33.29",
      "img": "img/work/sm-campaigns/v15-2.jpg"
     },
     {
      "p": "27.77,33.29 46.80,33.29 46.80,66.65 27.77,66.65",
      "img": "img/work/sm-campaigns/v15-3.jpg"
     },
     {
      "p": "27.77,66.71 46.80,66.71 46.80,100.00 27.77,100.00",
      "img": "img/work/sm-campaigns/v15-4.jpg"
     },
     {
      "p": "48.73,6.28 73.00,6.28 73.00,49.41 48.73,49.41",
      "img": "img/work/sm-campaigns/v15-5.jpg"
     },
     {
      "p": "73.67,6.28 97.93,6.28 97.93,49.41 73.67,49.41",
      "img": "img/work/sm-campaigns/v15-6.jpg"
     },
     {
      "p": "48.73,50.53 73.00,50.53 73.00,93.66 48.73,93.66",
      "img": "img/work/sm-campaigns/v15-7.jpg"
     },
     {
      "p": "73.67,50.53 97.93,50.53 97.93,93.66 73.67,93.66",
      "img": "img/work/sm-campaigns/v15-8.jpg"
     }
    ]
   },
   {
    "src": "img/work/sm-campaigns/bd-16.jpg",
    "spots": [
     {
      "p": "5.87,12.50 48.13,12.50 48.13,87.62 5.87,87.62",
      "img": "img/work/sm-campaigns/v16-1.jpg"
     },
     {
      "p": "51.47,12.56 71.30,12.56 71.30,47.81 51.47,47.81",
      "img": "img/work/sm-campaigns/v16-2.jpg"
     },
     {
      "p": "74.30,12.56 94.17,12.56 94.17,47.87 74.30,47.87",
      "img": "img/work/sm-campaigns/v16-3.jpg"
     },
     {
      "p": "51.43,52.07 71.23,52.07 71.23,87.26 51.43,87.26",
      "img": "img/work/sm-campaigns/v16-4.jpg"
     },
     {
      "p": "74.50,52.13 94.27,52.13 94.27,87.26 74.50,87.26",
      "img": "img/work/sm-campaigns/v16-5.jpg"
     }
    ]
   },
   {
    "src": "img/work/sm-mung-dai-le/bd-24.jpg",
    "spots": [
     {
      "p": "16.23,4.99 38.23,4.99 38.23,63.47 16.23,63.47",
      "img": "img/work/sm-campaigns/v24-1.jpg"
     },
     {
      "p": "40.17,5.06 66.30,5.06 66.30,63.39 40.17,63.39",
      "img": "img/work/sm-campaigns/v24-2.jpg"
     },
     {
      "p": "69.87,4.61 93.20,4.61 93.20,62.65 69.87,62.65",
      "img": "img/work/sm-campaigns/v24-3.jpg"
     },
     {
      "p": "16.30,66.00 36.93,66.00 36.93,88.39 16.30,88.39",
      "img": "img/work/sm-campaigns/v24-4.jpg"
     },
     {
      "p": "37.50,65.94 64.81,65.94 64.81,88.42 37.50,88.42",
      "img": "img/work/sm-campaigns/v24-5.jpg"
     },
     {
      "p": "65.30,65.92 94.80,65.92 94.80,88.39 65.30,88.39",
      "img": "img/work/sm-campaigns/v24-6.jpg"
     }
    ]
   },
   {
    "src": "img/work/sm-campaigns/bd-25.jpg",
    "spots": [
     {
      "p": "0.00,22.63 32.20,22.63 32.20,90.76 0.00,90.76",
      "img": "img/work/sm-campaigns/v25-1.jpg"
     },
     {
      "p": "33.27,22.69 100.00,22.69 100.00,66.17 33.27,66.17",
      "img": "img/work/sm-campaigns/v25-2.jpg"
     },
     {
      "p": "33.13,68.07 66.70,68.07 66.70,90.76 33.13,90.76",
      "img": "img/work/sm-campaigns/v25-3.jpg"
     },
     {
      "p": "67.70,68.07 100.00,68.07 100.00,90.76 67.70,90.76",
      "img": "img/work/sm-campaigns/v25-4.jpg"
     }
    ]
   },
   {
    "src": "img/work/sm-campaigns/bd-26.jpg",
    "spots": [
     {
      "p": "4.00,20.00 50.00,20.00 50.00,80.00 4.00,80.00",
      "img": [
       "img/work/sm-campaigns/v26-1a.jpg",
       "img/work/sm-campaigns/v26-1b.jpg",
       "img/work/sm-campaigns/v26-1c.jpg",
       "img/work/sm-campaigns/v26-1d.jpg"
      ]
     },
     {
      "p": "59.37,18.42 92.30,18.42 92.30,83.18 59.37,83.18",
      "img": "img/work/sm-campaigns/v26-2.jpg"
     }
    ]
   },
   {
    "src": "img/work/sm-thang-cua-nang/bd-27.jpg",
    "spots": [
     {
      "p": "10.13,0.00 57.47,0.00 57.47,100.00 10.13,100.00",
      "img": "img/work/sm-campaigns/v27-1.jpg"
     },
     {
      "p": "59.67,0.06 100.00,0.06 100.00,71.74 59.67,71.74",
      "img": "img/work/sm-campaigns/v27-2.jpg"
     },
     {
      "p": "59.70,75.71 100.00,75.71 100.00,100.00 59.70,100.00",
      "img": "img/work/sm-campaigns/v27-3.jpg"
     }
    ]
   },
   {
    "src": "img/work/sm-campaigns/bd-28.jpg",
    "spots": [
     {
      "p": "2.07,6.22 52.37,6.22 52.37,95.62 2.07,95.62",
      "img": "img/work/sm-campaigns/v28-1.jpg"
     },
     {
      "p": "53.57,17.59 98.33,17.59 98.33,65.23 53.57,65.23",
      "img": "img/work/sm-campaigns/v28-2.jpg"
     },
     {
      "p": "53.93,68.90 98.07,68.90 98.07,96.09 53.93,96.09",
      "img": "img/work/sm-campaigns/v28-3.jpg"
     }
    ]
   },
   {
    "src": "img/work/sm-campaigns/bd-29.jpg",
    "spots": [
     {
      "p": "2.80,7.88 51.37,7.88 51.37,92.06 2.80,92.06",
      "img": "img/work/sm-campaigns/v29-1.jpg"
     },
     {
      "p": "52.60,19.55 96.87,19.55 96.87,61.08 52.60,61.08",
      "img": "img/work/sm-campaigns/v29-2.jpg"
     },
     {
      "p": "52.60,62.97 96.87,62.97 96.87,92.06 52.60,92.06",
      "img": "img/work/sm-campaigns/v29-3.jpg"
     }
    ]
   },
   {
    "src": "img/work/sm-campaigns/bd-30.jpg",
    "spots": [
     {
      "p": "5.20,25.30 41.07,25.30 41.07,56.28 5.20,56.28",
      "img": "img/work/sm-campaigns/v30-1.jpg"
     },
     {
      "p": "42.17,25.30 94.80,25.30 94.80,56.28 42.17,56.28",
      "img": "img/work/sm-campaigns/v30-2.jpg"
     },
     {
      "p": "5.20,60.66 41.07,60.66 41.07,90.76 5.20,90.76",
      "img": "img/work/sm-campaigns/v30-3.jpg"
     },
     {
      "p": "42.17,60.66 94.80,60.66 94.80,90.76 42.17,90.76",
      "img": "img/work/sm-campaigns/v30-4.jpg"
     }
    ]
   }
  ],
  "gallery": [],
  "videos": [],
  "alt": "App Campaign Key Visuals",
  "role": "Graphic Designer"
 },
 {
  "title": "Product Social Posts",
  "company": "sm",
  "cat": "Social Media",
  "filter": "social",
  "tags": [
   "Product Posts",
   "Series"
  ],
  "client": "SM E-Commerce Co., Ltd",
  "year": "2023 — 2024",
  "type": "In-house",
  "tools": [
   "Photoshop"
  ],
  "summary": "Over 40 product posts for the app’s Fanpage — beauty, health, electronics and home products, as single posts and 4–6 post series.",
  "brief": "The Fanpage needed daily product posts across many categories, each with the price, deal and free-shipping message.",
  "approach": [
   "Gave each series its own colour theme (mint for toothpaste, orange for supplements, red for phones).",
   "Designed single product posts with a clear product shot and short benefit list.",
   "Prepared grid previews to check how each series looks together on the page."
  ],
  "deliverables": [
   "5 post series",
   "20 single posts",
   "Grid previews"
  ],
  "img": "img/work/sm-social-posts/01.jpg",
  "ratio": 1.4995,
  "boards": [
   {
    "src": "img/work/sm-social-posts/bd-13.jpg",
    "spots": [
     {
      "p": "13.67,33.85 34.87,33.85 34.87,80.54 13.67,80.54",
      "img": "img/work/sm-social-posts/v13-1.jpg"
     },
     {
      "p": "38.17,32.09 60.87,32.09 60.87,82.09 38.17,82.09",
      "img": "img/work/sm-social-posts/v13-2.jpg"
     },
     {
      "p": "64.07,33.85 85.27,33.85 85.27,80.54 64.07,80.54",
      "img": "img/work/sm-social-posts/v13-3.jpg"
     }
    ]
   },
   {
    "src": "img/work/sm-social-posts/bd-14.jpg",
    "spots": [
     {
      "p": "12.27,25.18 34.27,25.18 34.27,64.28 12.27,64.28",
      "img": "img/work/sm-social-posts/v14-1.jpg"
     },
     {
      "p": "37.70,23.64 61.30,23.64 61.30,65.58 37.70,65.58",
      "img": "img/work/sm-social-posts/v14-2.jpg"
     },
     {
      "p": "64.67,25.18 86.67,25.18 86.67,64.28 64.67,64.28",
      "img": "img/work/sm-social-posts/v14-3.jpg"
     }
    ]
   },
   {
    "src": "img/work/sm-social-posts/bd-17.jpg",
    "spots": [
     {
      "p": "34.59,15.11 52.37,15.92 48.46,48.52 30.30,46.57",
      "img": "img/work/sm-social-posts/v17-1.jpg"
     },
     {
      "p": "48.09,33.83 64.38,35.22 61.00,63.69 44.78,61.51",
      "img": "img/work/sm-social-posts/v17-2.jpg"
     },
     {
      "p": "24.82,33.04 42.35,34.23 38.06,67.96 20.04,65.67",
      "img": "img/work/sm-social-posts/v17-3.jpg"
     },
     {
      "p": "60.38,39.42 80.47,41.03 77.11,76.99 56.57,74.09",
      "img": "img/work/sm-social-posts/v17-4.jpg"
     }
    ]
   },
   {
    "src": "img/work/sm-social-posts/bd-18.jpg",
    "spots": [
     {
      "p": "42.77,36.97 57.30,36.97 57.30,62.80 42.77,62.80",
      "img": "img/work/sm-social-posts/v18-1.jpg"
     },
     {
      "p": "58.27,50.41 72.87,50.41 72.87,76.36 58.27,76.36",
      "img": "img/work/sm-social-posts/v18-2.jpg"
     },
     {
      "p": "27.23,22.57 41.80,22.57 41.80,48.46 27.23,48.46",
      "img": "img/work/sm-social-posts/v18-3.jpg"
     },
     {
      "p": "42.73,64.28 57.30,64.28 57.30,90.17 42.73,90.17",
      "img": "img/work/sm-social-posts/v18-4.jpg"
     },
     {
      "p": "11.57,36.55 26.17,36.55 26.17,62.50 11.57,62.50",
      "img": "img/work/sm-social-posts/v18-5.jpg"
     },
     {
      "p": "42.73,9.60 57.33,9.60 57.33,35.55 42.73,35.55",
      "img": "img/work/sm-social-posts/v18-6.jpg"
     },
     {
      "p": "58.23,22.51 72.87,22.51 72.87,48.52 58.23,48.52",
      "img": "img/work/sm-social-posts/v18-7.jpg"
     },
     {
      "p": "73.80,36.91 88.43,36.91 88.43,62.91 73.80,62.91",
      "img": "img/work/sm-social-posts/v18-8.jpg"
     },
     {
      "p": "27.20,50.41 41.80,50.41 41.80,76.36 27.20,76.36",
      "img": "img/work/sm-social-posts/v18-9.jpg"
     }
    ]
   },
   {
    "src": "img/work/sm-social-posts/bd-19.jpg",
    "spots": [
     {
      "p": "27.53,18.13 47.87,18.13 47.87,54.27 27.53,54.27",
      "img": "img/work/sm-social-posts/v19-1.jpg"
     },
     {
      "p": "73.40,54.27 93.73,54.27 93.73,90.40 73.40,90.40",
      "img": "img/work/sm-social-posts/v19-2.jpg"
     },
     {
      "p": "73.40,18.13 93.77,18.13 93.77,54.32 73.40,54.32",
      "img": "img/work/sm-social-posts/v19-3.jpg"
     },
     {
      "p": "7.17,54.27 27.53,54.27 27.53,90.46 7.17,90.46",
      "img": "img/work/sm-social-posts/v19-4.jpg"
     },
     {
      "p": "7.13,18.13 27.50,18.13 27.50,54.32 7.13,54.32",
      "img": "img/work/sm-social-posts/v19-5.jpg"
     },
     {
      "p": "53.07,18.13 73.40,18.13 73.40,54.27 53.07,54.27",
      "img": "img/work/sm-social-posts/v19-6.jpg"
     },
     {
      "p": "27.50,54.27 47.87,54.27 47.87,90.46 27.50,90.46",
      "img": "img/work/sm-social-posts/v19-7.jpg"
     },
     {
      "p": "53.07,54.27 73.40,54.27 73.40,90.40 53.07,90.40",
      "img": "img/work/sm-social-posts/v19-8.jpg"
     }
    ]
   },
   {
    "src": "img/work/sm-social-posts/bd-20.jpg",
    "spots": [
     {
      "p": "28.53,59.12 48.63,59.12 48.63,94.85 28.53,94.85",
      "img": "img/work/sm-social-posts/v20-1.jpg"
     },
     {
      "p": "51.33,59.12 71.43,59.12 71.43,94.85 51.33,94.85",
      "img": "img/work/sm-social-posts/v20-2.jpg"
     },
     {
      "p": "51.33,18.07 71.43,18.07 71.43,53.79 51.33,53.79",
      "img": "img/work/sm-social-posts/v20-3.jpg"
     },
     {
      "p": "5.73,59.12 25.83,59.12 25.83,94.85 5.73,94.85",
      "img": "img/work/sm-social-posts/v20-4.jpg"
     },
     {
      "p": "5.77,18.13 25.80,18.13 25.80,53.73 5.77,53.73",
      "img": "img/work/sm-social-posts/v20-5.jpg"
     },
     {
      "p": "28.53,18.07 48.63,18.07 48.63,53.79 28.53,53.79",
      "img": "img/work/sm-social-posts/v20-6.jpg"
     },
     {
      "p": "74.13,18.07 94.23,18.07 94.23,53.79 74.13,53.79",
      "img": "img/work/sm-social-posts/v20-7.jpg"
     },
     {
      "p": "74.17,59.18 94.20,59.18 94.20,94.79 74.17,94.79",
      "img": "img/work/sm-social-posts/v20-8.jpg"
     }
    ]
   }
  ],
  "gallery": [],
  "videos": [],
  "alt": "Product Social Posts",
  "role": "Graphic Designer"
 },
 {
  "title": "Motion Videos — ShopMi App",
  "short": "ShopMi Motion Videos",
  "company": "sm",
  "cat": "Video",
  "filter": "video",
  "tags": [
   "Motion Graphics",
   "TikTok / Reels",
   "Tutorial"
  ],
  "client": "SM E-Commerce Co., Ltd",
  "year": "2023 — 2024",
  "type": "In-house",
  "tools": [
   "CapCut",
   "Premiere Pro"
  ],
  "summary": "Motion videos for the ShopMi app: campaign teasers animated from the key visuals — “Rinh iPhone 15 Pro Max siêu hời” (refer-a-friend) and “Mừng Đại Lễ — xe máy hoàn tới 100%” — and an animated tutorial on withdrawing money from the ShopMi wallet.",
  "brief": "The app’s campaigns needed teasers that moved, in the same look as the key visuals.",
  "approach": [
   "Animated the key visuals layer by layer so the offer lands in the first seconds.",
   "Kept the campaign’s red brand colour, mascot and offer tiles from frame to frame, ending on the call to action.",
   "An app tutorial — “Hướng dẫn rút tiền từ ví ShopMi về tài khoản cá nhân” — with an animated title card, step captions and highlights over the app screens."
  ],
  "deliverables": [
   "3 vertical videos (16–45 s)",
   "Campaign teasers",
   "App tutorial"
  ],
  "img": "video/sm-short-video-01.jpg",
  "ratio": 0.5625,
  "gallery": [],
  "videos": [
   {
    "src": "video/sm-short-video-01.mp4",
    "poster": "video/sm-short-video-01.jpg"
   },
   {
    "src": "video/sm-short-video-02.mp4",
    "poster": "video/sm-short-video-02.jpg"
   },
   {
    "src": "video/sm-short-video-06.mp4",
    "poster": "video/sm-short-video-06.jpg"
   }
  ],
  "alt": "Motion Videos — ShopMi App",
  "role": "Graphic Designer"
 },
 {
  "title": "Short-Form Video — ShopMi App",
  "short": "ShopMi Short Video",
  "company": "sm",
  "cat": "Video",
  "filter": "video",
  "tags": [
   "TikTok / Reels",
   "Product Review"
  ],
  "client": "SM E-Commerce Co., Ltd",
  "year": "2023 — 2024",
  "type": "In-house",
  "tools": [
   "CapCut",
   "Premiere Pro"
  ],
  "summary": "Hands-on product review videos for the ShopMi app — coffee frother, shoe dryer and kids’ ride-on car — cut for TikTok and Reels.",
  "brief": "ShopMi needed short, real-looking videos to sell everyday products on TikTok and Reels.",
  "approach": [
   "Hands-on review clips — coffee frother, shoe dryer, kids’ ride-on car — each opening with an everyday hook (“Giày dính nước bẩn...”, “Đi làm muộn nhưng vẫn không thể bỏ qua bước này...”) and short captions for each feature."
  ],
  "deliverables": [
   "3 vertical videos (37–41 s)",
   "Product reviews"
  ],
  "img": "video/sm-short-video-04.jpg",
  "ratio": 0.5625,
  "gallery": [],
  "videos": [
   {
    "src": "video/sm-short-video-03.mp4",
    "poster": "video/sm-short-video-03.jpg"
   },
   {
    "src": "video/sm-short-video-04.mp4",
    "poster": "video/sm-short-video-04.jpg"
   },
   {
    "src": "video/sm-short-video-05.mp4",
    "poster": "video/sm-short-video-05.jpg"
   }
  ],
  "alt": "ShopMi — product review and app tutorial short videos",
  "role": "Graphic Designer"
 },
 {
  "title": "Sunhouse",
  "company": "free",
  "cat": "Social Media",
  "filter": "social",
  "tags": [
   "Product Posts",
   "Carousel"
  ],
  "client": "Sunhouse",
  "year": "—",
  "type": "Freelance",
  "tools": [
   "Photoshop",
   "Generative AI"
  ],
  "summary": "Product posts for the Sunhouse Fanpage — ceiling fans, wall fans and stainless-steel cookware — as multi-image and single-image Facebook posts.",
  "brief": "Each product post had to explain features (BLDC motor, remote control, 316 stainless steel) in a lifestyle setting.",
  "approach": [
   "Placed products in realistic home and kitchen scenes.",
   "Turned features into separate square cards, each with one clear message.",
   "Built each carousel for a Facebook multi-image post: one tall hero beside three square feature cards."
  ],
  "deliverables": [
   "Single posts",
   "2 multi-image posts (1 tall + 3 square)"
  ],
  "img": "img/work/sunhouse/07.jpg",
  "ratio": 0.6669,
  "gallery": [
   "img/work/sunhouse/07.jpg",
   "img/work/sunhouse/08.jpg",
   "img/work/sunhouse/09.jpg",
   "img/work/sunhouse/10.jpg",
   "img/work/sunhouse/02.jpg",
   "img/work/sunhouse/03.jpg",
   "img/work/sunhouse/04.jpg",
   "img/work/sunhouse/05.jpg",
   "img/work/sunhouse/11.jpg",
   "img/work/sunhouse/12.jpg"
  ],
  "videos": [],
  "alt": "Sunhouse",
  "role": "Graphic Designer"
 },
 {
  "title": "DNC Body Scrub",
  "company": "free",
  "cat": "Brand Identity",
  "filter": "branding",
  "featured": true,
  "img": "img/work/dnc-branding/board-11.jpg",
  "ratio": 1.7778,
  "tags": [
   "Logo",
   "Stationery",
   "Brand Colors"
  ],
  "client": "DNC Body Scrub",
  "year": "2023",
  "type": "Team project",
  "tools": [
   "Illustrator",
   "Photoshop"
  ],
  "summary": "A warm, earthy identity for D.N.C — Defense, Natural, Clarifying — a body-care line made from natural ingredients.",
  "brief": "A new cosmetics line needed an identity that felt natural and trustworthy and could stretch from a logo to packaging and print.",
  "approach": [
   "Built a monogram that wraps the \"N\" inside a soft \"C\" curve.",
   "Took the palette from the product itself: coffee-scrub browns, taupe and cream.",
   "Paired a refined serif wordmark with a clean sans for supporting text."
  ],
  "deliverables": [
   "Logo & monogram",
   "Business card",
   "Brand color palette",
   "Stationery (letterhead, envelope, folder)",
   "Gift voucher",
   "Signage & poster mockups"
  ],
  "boards": [
   "img/work/dnc-branding/board-05.jpg",
   "img/work/dnc-branding/board-06.jpg",
   "img/work/dnc-branding/board-07.jpg",
   "img/work/dnc-branding/board-08.jpg",
   "img/work/dnc-branding/board-09.jpg",
   "img/work/dnc-branding/board-10.jpg",
   "img/work/dnc-branding/board-11.jpg"
  ],
  "gallery": [
   "img/work/dnc-branding/10.jpg"
  ],
  "videos": [],
  "alt": "DNC Body Scrub",
  "role": "Graphic Designer"
 },
 {
  "title": "Aura Clinic",
  "company": "free",
  "cat": "Social Media",
  "filter": "social",
  "tags": [
   "Instagram Posts",
   "Beauty Clinic"
  ],
  "client": "Aura Clinic",
  "year": "—",
  "type": "Freelance",
  "tools": [
   "Photoshop",
   "Illustrator"
  ],
  "summary": "An Instagram post set for an aesthetic clinic — treatment highlights, combos and skin-care tips in one soft look.",
  "brief": "The clinic posted about many treatments (Pico Fraxel, combo packages, skin services) and wanted posts that looked like one brand.",
  "approach": [
   "Designed a soft-pink template with fixed zones for headline, photo and offer.",
   "Used portrait photos as the hero and kept copy short.",
   "Built the set to look good together on the profile grid."
  ],
  "deliverables": [
   "Post templates",
   "Treatment posts",
   "Combo posts"
  ],
  "img": "img/work/aura-clinic/01.jpg",
  "ratio": 1.4995,
  "boards": [],
  "gallery": [
   "img/work/aura-clinic/ig-01.jpg",
   "img/work/aura-clinic/ig-02.jpg",
   "img/work/aura-clinic/ig-03.jpg",
   "img/work/aura-clinic/ig-04.jpg",
   "img/work/aura-clinic/post-01.jpg",
   "img/work/aura-clinic/post-02.jpg"
  ],
  "videos": [],
  "alt": "Aura Clinic",
  "role": "Graphic Designer"
 },
 {
  "title": "DNC Body Scrub Catalogue",
  "short": "DNC Catalogue",
  "company": "free",
  "cat": "Layout & Editorial",
  "filter": "layout",
  "tags": [
   "Catalogue",
   "Brochure"
  ],
  "client": "DNC Body Scrub",
  "year": "2023",
  "type": "Team project",
  "tools": [
   "InDesign",
   "Photoshop",
   "Illustrator"
  ],
  "summary": "A product catalogue and brochure that carry the DNC identity into print — four scrub flavours, brand story and contact page.",
  "brief": "The brand needed a printed catalogue introducing its four body-scrub versions (Arabica, Grapefruit, Sea Salt, Avocado) and a matching brochure.",
  "approach": [
   "Opened with a botanical product scene and an editorial contents page.",
   "Gave each scrub a colour-coded arch layout.",
   "Finished with a thank-you page and a brochure with brand story and contact details."
  ],
  "deliverables": [
   "Catalogue cover & spreads",
   "Brochure",
   "Mockups"
  ],
  "img": "img/work/dnc-catalogue/01.jpg",
  "ratio": 1.0499,
  "boards": [
   "img/work/dnc-catalogue/board-52.jpg",
   "img/work/dnc-catalogue/board-53.jpg",
   "img/work/dnc-catalogue/board-54.jpg",
   "img/work/dnc-catalogue/board-55.jpg"
  ],
  "gallery": [
   "img/work/dnc-catalogue/01.jpg",
   "img/work/dnc-catalogue/03.jpg",
   "img/work/dnc-catalogue/04.jpg",
   "img/work/dnc-catalogue/05.jpg",
   "img/work/dnc-catalogue/06.jpg",
   "img/work/dnc-catalogue/07.jpg",
   "img/work/dnc-catalogue/08.jpg",
   "img/work/dnc-catalogue/09.jpg",
   "img/work/dnc-catalogue/10.jpg",
   "img/work/dnc-catalogue/11.jpg",
   "img/work/dnc-catalogue/12.jpg",
   "img/work/dnc-catalogue/13.jpg",
   "img/work/dnc-catalogue/14.jpg",
   "img/work/dnc-catalogue/15.jpg",
   "img/work/dnc-catalogue/16.jpg",
   "img/work/dnc-catalogue/17.jpg",
   "img/work/dnc-catalogue/18.jpg",
   "img/work/dnc-catalogue/19.jpg",
   "img/work/dnc-catalogue/20.jpg",
   "img/work/dnc-catalogue/21.jpg",
   "img/work/dnc-catalogue/22.jpg",
   "img/work/dnc-catalogue/23.jpg",
   "img/work/dnc-catalogue/24.jpg",
   "img/work/dnc-catalogue/25.jpg",
   "img/work/dnc-catalogue/26.jpg"
  ],
  "videos": [],
  "alt": "DNC Body Scrub Catalogue",
  "role": "Graphic Designer"
 },
 {
  "title": "Print Ads — Marble Caffè & UNICEF",
  "short": "Print Ads",
  "company": "free",
  "cat": "Print Ads",
  "filter": "posm",
  "tags": [
   "Poster",
   "Print Ad"
  ],
  "client": "Personal project",
  "year": "2025",
  "type": "Personal project",
  "tools": [
   "Photoshop"
  ],
  "summary": "Print ad and poster studies: a premium coffee brand and a black-and-white UNICEF awareness poster.",
  "brief": "Self-initiated print ads to practise art direction and type in single, strong images.",
  "approach": [
   "Marble Caffè: dark marble texture, a hero cup and minimal gold type.",
   "UNICEF: a black-and-white photo with a short message for maximum contrast."
  ],
  "deliverables": [
   "Print ads",
   "Poster",
   "Frame mockups"
  ],
  "img": "img/work/print-ads/01.jpg",
  "ratio": 1.3333,
  "boards": [
   "img/work/print-ads/board-50.jpg"
  ],
  "gallery": [
   "img/work/print-ads/03.jpg",
   "img/work/print-ads/05.jpg"
  ],
  "videos": [],
  "alt": "Print Ads — Marble Caffè & UNICEF",
  "role": "Graphic Designer"
 },
 {
  "title": "Changi Airport Tri-fold Brochure",
  "short": "Changi Brochure",
  "company": "free",
  "cat": "Layout & Editorial",
  "filter": "layout",
  "tags": [
   "Tri-fold",
   "Brochure"
  ],
  "client": "Course project",
  "year": "2023",
  "type": "School project",
  "tools": [
   "InDesign",
   "Photoshop"
  ],
  "summary": "A tri-fold travel brochure introducing the highlights of Changi Airport, Singapore — the Rain Vortex, gardens and amenities.",
  "brief": "A course brief: design a tri-fold brochure that presents a destination clearly and makes readers want to visit.",
  "approach": [
   "Used a purple accent from the airport’s palette with large photos.",
   "Organised content into panels: highlights, Rain Vortex and practical info.",
   "Presented the result in print mockups."
  ],
  "deliverables": [
   "Tri-fold layout (2 sides)",
   "Print mockups"
  ],
  "img": "img/work/changi-brochure/01.jpg",
  "ratio": 1.2003,
  "boards": [
   "img/work/changi-brochure/board-56.jpg"
  ],
  "gallery": [
   "img/work/changi-brochure/01.jpg",
   "img/work/changi-brochure/03.jpg",
   "img/work/changi-brochure/04.jpg"
  ],
  "videos": [],
  "alt": "Changi Airport Tri-fold Brochure",
  "role": "Graphic Designer"
 },
 {
  "title": "Zalo Mini App Launch",
  "short": "Zalo Mini App",
  "company": "ysnt",
  "cat": "Social Media · Launch",
  "filter": "social",
  "featured": true,
  "tags": [
   "Launch",
   "Zalo",
   "Multi-post"
  ],
  "client": "Yen Sao Nha Trang JSC",
  "year": "2025–2026",
  "type": "In-house",
  "tools": [
   "Photoshop",
   "Illustrator"
  ],
  "summary": "Launch visuals for the Yến Sào Nha Trang shop on Zalo Mini App: a four-image Facebook post and a Zalo banner.",
  "brief": "Customers had to learn that they could now buy bird’s-nest products inside Zalo without installing anything — and why it was worth trying: a first-order discount, deals to share with friends and commission for sales representatives.",
  "approach": [
   "Led with a launch hero: a sales host presenting the Mini App on a phone, “Tìm là thấy – Chạm là mua”, and the 20% first-order offer.",
   "Split the benefits into three square cards — 20% off as a house-warming gift, shopping together through a shared link and QR code, and lifetime commission as a sales representative — to sit beside the tall hero in one multi-image post.",
   "Recomposed the hero as a 16:9 banner for Zalo with the two offers as buttons."
  ],
  "deliverables": [
   "Multi-image post (1 tall + 3 square)",
   "Zalo banner (1600×900)"
  ],
  "img": "img/work/ysnt-zalo-mini-app/01.jpg",
  "ratio": 1.7778,
  "gallery": [
   "img/work/ysnt-zalo-mini-app/01.jpg",
   "img/work/ysnt-zalo-mini-app/02.jpg",
   "img/work/ysnt-zalo-mini-app/03.jpg",
   "img/work/ysnt-zalo-mini-app/04.jpg",
   "img/work/ysnt-zalo-mini-app/05.jpg"
  ],
  "videos": [],
  "alt": "Zalo Mini App Launch",
  "role": "Graphic Designer"
 },
 {
  "title": "Nest Art Paradise",
  "short": "Nest Art Paradise",
  "company": "ysnt",
  "cat": "Event POSM",
  "filter": "posm social",
  "featured": true,
  "tags": [
   "Poster",
   "Standee",
   "Menu"
  ],
  "client": "Yen Sao Nha Trang JSC — Nest Art Paradise",
  "year": "2025",
  "type": "In-house",
  "tools": [
   "Photoshop",
   "Illustrator"
  ],
  "summary": "Print and social pieces for Nest Art Paradise, Yến Sào Nha Trang’s bird’s-nest showroom and café in Nha Trang: QR audio-guide posters for the tour, partner standees at Nha Trang Prince Hotel, and menu and offer posts.",
  "brief": "Visitors from many countries walk through the showroom stop by stop, so each stop needed a poster that lets them listen in their own language; a hotel partnership needed standees that turn hotel guests into visitors; and the café needed posts for its signature sets.",
  "approach": [
   "Gave each of the four tour stops — raw bird’s nest, processing, stewing and products — an A4 poster in warm gold with a QR code and audio-guide buttons in five languages: Vietnamese, English, Chinese, Russian and Korean.",
   "Designed a 0.8 × 1.8 m print standee and a digital standee for the Nha Trang Prince Hotel lobby: a welcome headline, a 15% voucher for hotel guests at Nest Art Paradise and Nest Art Café, and a QR code to claim it.",
   "Created posts for the signature “Yến chưng dừa Ninh Đa” set and the Sweet Afternoon Tea, plus a “Chỉ còn 5 ngày nữa!” voucher reminder, in deep teal and gold."
  ],
  "deliverables": [
   "4 A4 QR audio-guide posters",
   "Print standee (0.8 × 1.8 m)",
   "Digital standee (2218 × 3943 px)",
   "Menu & offer posts"
  ],
  "img": "img/work/ysnt-nest-art-paradise/01.jpg",
  "ratio": 0.7075,
  "gallery": [
   "img/work/ysnt-nest-art-paradise/01.jpg",
   "img/work/ysnt-nest-art-paradise/02.jpg",
   "img/work/ysnt-nest-art-paradise/03.jpg",
   "img/work/ysnt-nest-art-paradise/04.jpg",
   "img/work/ysnt-nest-art-paradise/05.jpg",
   "img/work/ysnt-nest-art-paradise/06.jpg",
   "img/work/ysnt-nest-art-paradise/07.jpg",
   "img/work/ysnt-nest-art-paradise/08.jpg",
   "img/work/ysnt-nest-art-paradise/09.jpg",
   "img/work/ysnt-nest-art-paradise/10.jpg"
  ],
  "videos": [],
  "alt": "Nest Art Paradise",
  "role": "Graphic Designer"
 }
];

/* ---------- Companies (v12) — the Work section's "All" view is grouped by these, in this order ---------- */
const COMPANIES = [
  { id: 'os',   name: 'One Solution',             role: 'Graphic Designer',                                  period: '07/2026 — Present', note: 'Daysales brands: KeyOne Men, MenCode, Alo Clean' },
  { id: 'ysnt', name: 'Yen Sao Nha Trang',        role: 'Design & Communications Specialist',                period: '06/2025 — 06/2026', note: 'Shopee, TikTok Shop, Fanpage, Zalo, website' },
  { id: 'tdtu', name: 'Ton Duc Thang University', role: 'Graphic Designer, Communications & PR Office',      period: '05/2024 — 03/2025' },
  { id: 'sm',   name: 'SM E-Commerce',            role: 'Graphic Designer',                                  period: '09/2023 — 03/2024' },
  { id: 'free', name: 'Freelance & Personal',     role: 'Freelance clients, team and school projects',       period: '2023 — 2025' }
];
/* ======== V34 — four categories, one card per project, floating filter dock ========
   Every project keeps its own card; the cards are grouped into four categories (GROUPS) in the order of
   V34.order. Card copy (title, year, short description, tags) and the cover tint live in V34.cards; the
   project page extras (storefront phones, campaign steps, carousels, results) live in V34X. */
const GROUPS = [
  { id: 'ecom',     pill: 'E-commerce',        short: 'E-com',    no: '01', title: 'E-commerce & Landing Page', desc: 'Storefronts, product thumbnails, livestream backgrounds, web banners and landing pages' },
  { id: 'campaign', pill: 'Campaign & Social', short: 'Campaign', no: '02', title: 'Campaign & Social Media',   desc: 'Campaign key visuals carried to marketplace banners, ads and social posts' },
  { id: 'print',    pill: 'Brand & Print',     short: 'Print',    no: '03', title: 'Brand, POSM & Editorial',   desc: 'Event identities, POSM, a yearly magazine, catalogues and brochures' },
  { id: 'video',    pill: 'Video & Gen AI',    short: 'Video',    no: '04', title: 'Short Video & Gen AI',      desc: 'Short-form edits, AI product videos and a daily AI weather series' }
];
const V34 = {"order":["shopee-product-thumbnails-3-brands","tiktok-livestream-backgrounds","shopee-summer-sales-2026","shopee-store-design","november-voucher-campaign","tet-gift-set-thumbnails","landing-page-co-hoi-hop-tac","landing-page-bo-qua-tang-tet-2026","landing-page-dat-banh-trung-thu","sunhouse","mid-autumn-2026-don-ngay-thu-ve","women-s-day-20-10-one-day-for-her","social-media-assets-day-sales-brands","b2b-corporate-gifts-tet-2026","christmas-2025-don-tuyet-dau-mua","mid-autumn-2025-vui-hoi-trang-ram","women-s-day-20-10-chieu-nang-len-deal","dai-tiec-yen-combo-sale","app-campaign-key-visuals","product-social-posts","aura-clinic","zalo-mini-app-launch","nest-art-paradise","aun-qa-international-conference-2024","dnc-body-scrub","uav-competition-2024","book-magazine-design","admissions-2025-print-collateral","tdtu-discovery-day-games","dnc-body-scrub-catalogue","print-ads-marble-caffe-unicef","changi-airport-tri-fold-brochure","graduation-welcome-k28-posm","desk-calendar-tet-2025","daily-weather-forecast-ai-shorts","ai-short-videos","motion-videos-yen-sao-nha-trang","short-form-video","motion-videos-shopmi-app","short-form-video-shopmi-app"],"cards":{"shopee-product-thumbnails-3-brands":{"g":"ecom","t":"[Daysales] Shopee Thumbnails","y":"2026","d":"One thumbnail system per brand, each image leading with a single benefit to stand out in search.","tags":["Thumbnail","Template"],"tint":"#eceef0","h":"[Daysales] Shopee Product Thumbnails","cv":"img/cover/shopee-product-thumbnails-3-brands.webp","hs":"img/work/os-shopee-thumbnails/02.jpg","hr":1.0,"hw":1200},"tiktok-livestream-backgrounds":{"g":"ecom","t":"[Daysales & Yen Sao Nha Trang] Livestream Backgrounds","y":"2025–2026","d":"9:16 studio backgrounds for two brands’ TikTok live sessions, framing the host and the deals.","tags":["Livestream","Safe Zone"],"tint":"#e9eef4","h":"[Daysales & Yen Sao Nha Trang] TikTok Livestream Backgrounds","cv":"img/cover/tiktok-livestream-backgrounds.webp","hs":"img/work/os-livestream/01.jpg","hr":1.5,"hw":1800},"shopee-store-design":{"g":"ecom","t":"[Yen Sao Nha Trang] Shopee Store 2025","y":"2025","d":"One red sale system for every 2025 sale month — monthly, flash-sale and voucher banners, category tiles and best-seller sections.","tags":["Storefront","Flash Sale"],"tint":"#f3ebea","h":"[Yen Sao Nha Trang] Official Shopee Store 2025","cv":"img/cover/shopee-store-design.webp","hs":"img/work/ysnt-shopee-store/01.jpg","hr":0.75,"hw":1200},"november-voucher-campaign":{"g":"ecom","t":"[Yen Sao Nha Trang] November Vouchers","y":"2025","d":"A treasure-chest voucher campaign that sets codes as gold tickets so the biggest discount reads first.","tags":["Voucher","Pop-up"],"tint":"#f3eeea","h":"[Yen Sao Nha Trang] November Vouchers","cv":"img/cover/november-voucher-campaign.webp","hs":"img/work/ysnt-voucher-t11/05.jpg","hr":0.902,"hw":1444},"tet-gift-set-thumbnails":{"g":"ecom","t":"[Yen Sao Nha Trang] Tet 2026","y":"2025–2026","d":"The Tết 2026 push on Shopee and the website: a red-gold store takeover, sale posts and twelve gift-set thumbnails.","tags":["Storefront","Thumbnail"],"tint":"#f3ecea","h":"[Yen Sao Nha Trang] Tet 2026 on Shopee & the Website","cv":"img/cover/tet-gift-set-thumbnails.webp","b":1,"hs":"img/work/ysnt-tet-gift-thumbnails/20.jpg","hr":1.0,"hw":1600},"landing-page-co-hoi-hop-tac":{"g":"ecom","t":"[Yen Sao Nha Trang] Partner Pages","y":"2025","d":"A partnership hub and two sub-pages that explain each business model and collect qualified leads.","tags":["Landing Page","Lead Form"],"tint":"#f0eeed","h":"[Yen Sao Nha Trang] Partnership Landing Pages","cv":"img/cover/landing-page-co-hoi-hop-tac.webp","hs":"img/work/lp/lp-co-hoi-hop-tac.jpg","hr":0.925,"hw":1480},"landing-page-bo-qua-tang-tet-2026":{"g":"ecom","t":"[Yen Sao Nha Trang] Tet 2026 Page","y":"2025","d":"A mobile-first campaign page presenting the Tết 2026 gift sets for retail and corporate buyers.","tags":["Landing Page","Tết"],"tint":"#f4eae9","h":"[Yen Sao Nha Trang] Tet 2026 Gift-Set Page","cv":"img/cover/landing-page-bo-qua-tang-tet-2026.webp","hs":"img/work/lp/lp-tet-2026.jpg","hr":1.6,"hw":800},"landing-page-dat-banh-trung-thu":{"g":"ecom","t":"[Yen Sao Nha Trang] Mooncake Order","y":"2025","d":"A QR-linked order page where buyers choose a set, quantity, delivery time and payment in a few taps.","tags":["Landing Page","Order Form"],"tint":"#f4eae9","h":"[Yen Sao Nha Trang] Mooncake Order Page","cv":"img/cover/landing-page-dat-banh-trung-thu.webp","hs":"img/work/lp/lp-trung-thu-2025.jpg","hr":0.741,"hw":563},"mid-autumn-2026-don-ngay-thu-ve":{"g":"campaign","t":"[Daysales] Mid-Autumn 2026","y":"2026","d":"A lantern-and-moon key visual in three brand versions, plus product and offer posts for the September sale.","tags":["Key Visual","3 Brands"],"tint":"#ededf0","h":"[Daysales] Mid-Autumn 2026","cv":"img/cover/mid-autumn-2026-don-ngay-thu-ve.webp","hs":"img/work/os-trung-thu-2026/06.jpg","hr":0.667,"hw":1067},"women-s-day-20-10-one-day-for-her":{"g":"campaign","t":"[Daysales] Women’s Day 20.10","y":"2026","d":"A pink gift-box key visual carried to Shopee, the Fanpage cover, a sale post and motion clips.","tags":["Key Visual","Motion"],"tint":"#f3eae9","h":"[Daysales] Women’s Day 20.10","cv":"img/cover/women-s-day-20-10-one-day-for-her.webp","hs":"img/work/os-kv-20-10/02.jpg","hr":1.0,"hw":1600},"social-media-assets-day-sales-brands":{"g":"campaign","t":"[Daysales] Brand Social Posts","y":"2026","d":"Daily posts for KeyOne Men, MenCode and Alo Clean that combine AI-generated scenes with real packshots.","tags":["Gen AI","Carousel"],"tint":"#edeef0","h":"[Daysales] Brand Social Posts","cv":"img/cover/social-media-assets-day-sales-brands.webp","hs":"img/work/os-social-assets/05.jpg","hr":1.0,"hw":1200},"b2b-corporate-gifts-tet-2026":{"g":"campaign","t":"[Yen Sao Nha Trang] Tet B2B Gifts","y":"2025","d":"Four ad sets selling bird’s-nest gift boxes to companies, with clear prices, discount tiers and services.","tags":["Performance Ads","Tết"],"tint":"#f4eae9","h":"[Yen Sao Nha Trang] Tet 2026 Corporate Gifts","cv":"img/cover/b2b-corporate-gifts-tet-2026.webp","hs":"img/work/ysnt-b2b-tet-2026/02.jpg","hr":1.0,"hw":1600},"christmas-2025-don-tuyet-dau-mua":{"g":"campaign","t":"[Yen Sao Nha Trang] 12.12 & Christmas","y":"2025","d":"One snowy campaign look carried from key visual to Shopee store, website, Zalo OA and sale videos.","tags":["Mega Sale","Key Visual"],"tint":"#f1edec","h":"[Yen Sao Nha Trang] 12.12 & Christmas Sale","cv":"img/cover/christmas-2025-don-tuyet-dau-mua.webp","hs":"img/work/ysnt-christmas-2025/02.jpg","hr":1.0,"hw":1600},"mid-autumn-2025-vui-hoi-trang-ram":{"g":"campaign","t":"[Yen Sao Nha Trang] Mid-Autumn 2025","y":"2025","d":"An illustrated moonlit world for a lantern workshop and two Fanpage minigames, from rules to winners.","tags":["Minigame","Illustration"],"tint":"#eeeeef","h":"[Yen Sao Nha Trang] Mid-Autumn Workshop & Minigames","cv":"img/cover/mid-autumn-2025-vui-hoi-trang-ram.webp","hs":"img/work/ysnt-trung-thu-2025/01.jpg","hr":1.0,"hw":1600},"women-s-day-20-10-chieu-nang-len-deal":{"g":"campaign","t":"[Yen Sao Nha Trang] Women’s Day","y":"2025","d":"A soft-pink voucher campaign across the website, Shopee, TikTok Shop and Fanpage, with a minigame video.","tags":["Voucher","Minigame"],"tint":"#f4e9e9","h":"[Yen Sao Nha Trang] Women’s Day 20.10","cv":"img/cover/women-s-day-20-10-chieu-nang-len-deal.webp","hs":"img/work/ysnt-thang-cua-nang/09.jpg","hr":1.0,"hw":1600},"dai-tiec-yen-combo-sale":{"g":"campaign","t":"[Yen Sao Nha Trang] Bird’s Nest Feast Combos","y":"2025","d":"A combo sale series: one hero post and seven product cards with original and sale prices side by side.","tags":["Social Post","Combo"],"tint":"#f3ebea","h":"[Yen Sao Nha Trang] “Dai Tiec Yen” Bird’s Nest Feast Combos","cv":"img/cover/dai-tiec-yen-combo-sale.webp","hs":"img/work/ysnt-dai-tiec-yen/01.jpg","hr":1.0,"hw":1600},"app-campaign-key-visuals":{"g":"campaign","t":"[ShopMi] App Campaign Key Visuals","y":"2023–2024","d":"Launch, holiday and monthly-deal campaigns for a shopping app, built around its cat mascot.","tags":["Launch","App Banners"],"tint":"#f3ebea","h":"[ShopMi] App Campaign Key Visuals","cv":"img/cover/app-campaign-key-visuals.webp","hs":"img/work/sm-campaigns/v15-8.jpg","hr":1.0,"hw":1600},"product-social-posts":{"g":"campaign","t":"[ShopMi] Product Social Posts","y":"2023–2024","d":"Daily product posts and series for the app’s Fanpage, each series with its own colour theme.","tags":["Social Post","Series"],"tint":"#f5ece8","h":"[ShopMi] Product Social Posts","cv":"img/cover/product-social-posts.webp","hs":"img/work/sm-social-posts/v13-1.jpg","hr":1.0,"hw":1200},"aura-clinic":{"g":"campaign","t":"[Aura Clinic] Instagram Posts","y":"Freelance","d":"A soft-pink post template with fixed zones for headline, photo and offer, built for the profile grid.","tags":["Beauty","Template"],"tint":"#f4cec5","h":"[Aura Clinic] Instagram Posts","cv":"img/cover/aura-clinic.webp","hs":"img/work/aura-clinic/ig-04.jpg","hr":0.7475,"hw":1400},"sunhouse":{"g":"campaign","t":"[Sunhouse] Product Carousels","y":"Freelance","d":"Product posts and four-slide carousels that turn fan and cookware features into one message per slide.","tags":["Carousel","Gen AI"],"tint":"#ebf0f1","h":"[Sunhouse] Product Carousels","cv":"img/cover/sunhouse.webp","hs":"img/work/sunhouse/07.jpg","hr":0.667,"hw":1067},"aun-qa-international-conference-2024":{"g":"print","t":"[TDTU] AUN-QA Conference 2024","y":"2024","d":"A blue-to-purple identity for an international quality-assurance conference, from billboards to badges.","tags":["Event Identity","POSM"],"tint":"#eaeff3","b":1,"h":"[TDTU] AUN-QA Conference 2024","cv":"img/cover/aun-qa-international-conference-2024.webp","hs":"img/work/tdtu-aun-qa-2024/01.jpg","hr":1.333,"hw":1600},"uav-competition-2024":{"g":"print","t":"[TDTU] UAV Competition 2024","y":"2024","d":"A tech-forward identity and print set for the university’s first international drone competition.","tags":["Event Identity","Billboard"],"tint":"#ebeef2","b":1,"h":"[TDTU] UAV Competition 2024","cv":"img/cover/uav-competition-2024.webp","hs":"img/work/tdtu-uav-2024/02.jpg","hr":1.333,"hw":1600},"book-magazine-design":{"g":"print","t":"[TDTU] Nhip Song 2024 Magazine","y":"2024–2025","d":"A 70-page yearly magazine to leaf through on the page, plus a cover for the book Tài Chính Xanh.","tags":["Editorial","Flip-book"],"tint":"#edeef0","b":1,"h":"[TDTU] Nhip Song TDTU 2024 Magazine","cv":"img/cover/book-magazine-design.webp","hs":"img/work/tdtu-magazine-2024/cover.jpg","hr":1.5,"hw":1800},"admissions-2025-print-collateral":{"g":"print","t":"[TDTU] Admissions 2025","y":"2025","d":"Folded admissions flyers and table tents with clear sections for majors, scholarships and QR contact.","tags":["Flyer","Layout"],"tint":"#efeeef","b":1,"h":"[TDTU] Admissions 2025","cv":"img/cover/admissions-2025-print-collateral.webp","hs":"img/work/tdtu-admissions-2025/01.jpg","hr":1.333,"hw":1600},"graduation-welcome-k28-posm":{"g":"print","t":"[TDTU] Graduation & Welcome K28","y":"2024","d":"Backdrops, standees, A-frame signs and giveaways for graduation ceremonies and the freshman welcome.","tags":["POSM","Event"],"tint":"#f2ebeb","b":1,"h":"[TDTU] Graduation & Welcome K28","cv":"img/cover/graduation-welcome-k28-posm.webp","hs":"img/work/tdtu-graduation-welcome/01.jpg","hr":1.333,"hw":1600},"tdtu-discovery-day-games":{"g":"print","t":"[TDTU] Discovery Day Games","y":"2025","d":"A game-themed standee and numbered rule cards so visitors understand each game at a glance.","tags":["POSM","Standee"],"tint":"#ecedf0","b":1,"h":"[TDTU] Discovery Day Games","cv":"img/cover/tdtu-discovery-day-games.webp","hs":"img/work/tdtu-discovery-games/01.jpg","hr":1.333,"hw":1600},"desk-calendar-tet-2025":{"g":"print","t":"[TDTU] Desk Calendar & Tet 2025","y":"2024","d":"A 2025 desk calendar with campus photos, plus lobby backdrops for Tết, graduation and Teachers’ Day.","tags":["Calendar","Backdrop"],"tint":"#f1eceb","b":1,"h":"[TDTU] Desk Calendar & Tet 2025","cv":"img/cover/desk-calendar-tet-2025.webp","hs":"img/work/tdtu-calendar-tet-2025/01.jpg","hr":1.333,"hw":1600},"dnc-body-scrub":{"g":"print","t":"[DNC Body Scrub] Brand Identity","y":"2023","d":"A warm, earthy identity for a natural body-care line: monogram, palette, stationery and signage.","tags":["Brand Identity","Team Project"],"tint":"#f1eeec","b":1,"h":"[DNC Body Scrub] Brand Identity","cv":"img/cover/dnc-body-scrub.webp","hs":"img/work/dnc-branding/board-11.jpg","hr":1.778,"hw":2000},"dnc-body-scrub-catalogue":{"g":"print","t":"[DNC Body Scrub] Catalogue","y":"2023","d":"A product catalogue with a colour-coded arch layout for each of the four scrub flavours.","tags":["Catalogue","Team Project"],"tint":"#f0efed","b":1,"h":"[DNC Body Scrub] Catalogue & Brochure","cv":"img/cover/dnc-body-scrub-catalogue.webp","hs":"img/work/dnc-catalogue/01.jpg","hr":1.05,"hw":1600},"print-ads-marble-caffe-unicef":{"g":"print","t":"[Marble Caffè & UNICEF] Print Ads","y":"2025","d":"Self-initiated print ads that practise art direction and type in single, strong images.","tags":["Poster","Personal"],"tint":"#f0efec","b":1,"h":"[Marble Caffè & UNICEF] Print Ads","cv":"img/cover/print-ads-marble-caffe-unicef.webp","hs":"img/work/print-ads/01.jpg","hr":1.333,"hw":1600},"changi-airport-tri-fold-brochure":{"g":"print","t":"[Changi Airport] Tri-fold Brochure","y":"2023","d":"A course-project travel brochure introducing the Rain Vortex, gardens and amenities of Changi Airport.","tags":["Brochure","School Project"],"tint":"#eeeeef","b":1,"h":"[Changi Airport] Tri-fold Brochure","cv":"img/cover/changi-airport-tri-fold-brochure.webp","hs":"img/work/changi-brochure/01.jpg","hr":1.2,"hw":1600},"daily-weather-forecast-ai-shorts":{"g":"video","t":"[Khuc Cham] AI Weather Shorts","y":"2026","d":"A daily YouTube Shorts weather series made with generative AI, with a recurring mascot and hook thumbnails.","tags":["YouTube Shorts","Daily Series"],"tint":"#f0edef","h":"[Khuc Cham] Daily Weather AI Shorts","cv":"img/cover/daily-weather-forecast-ai-shorts.webp","hs":"img/cover/daily-weather-forecast-ai-shorts.webp","hr":1.333,"hw":1200},"ai-short-videos":{"g":"video","t":"[Daysales] AI Product Videos","y":"2026","d":"Vertical AI-generated product videos for TikTok and Reels, built on everyday-problem hooks and real packaging.","tags":["TikTok / Reels","Product Video"],"tint":"#f0eeed","h":"[Daysales] AI Product Videos","cv":"img/cover/ai-short-videos.webp","hs":"img/cover/ai-short-videos.webp","hr":1.333,"hw":1200},"short-form-video":{"g":"video","t":"[Yen Sao Nha Trang] Short Videos","y":"2025","d":"Clips shot with real people and products — tasting, unboxing and everyday moments — for TikTok and Fanpage.","tags":["TikTok / Reels","Live Action"],"tint":"#f3ebea","h":"[Yen Sao Nha Trang] Live-Action Short Videos","cv":"img/cover/short-form-video.webp","hs":"img/cover/short-form-video.webp","hr":1.333,"hw":1200},"short-form-video-shopmi-app":{"g":"video","t":"[ShopMi] Short Videos","y":"2023–2024","d":"Hands-on product reviews filmed and cut for TikTok and Reels.","tags":["Product Review","Live Action"],"tint":"#f5e9e8","h":"[ShopMi] Product Review Videos","cv":"img/cover/short-form-video-shopmi-app.webp","hs":"img/cover/short-form-video-shopmi-app.webp","hr":1.333,"hw":1200},"zalo-mini-app-launch":{"g":"campaign","t":"[Yen Sao Nha Trang] Zalo Mini App Launch","y":"2025–2026","d":"Launch posts and a Zalo banner: shop inside Zalo with no app to install, share deals, earn commission.","tags":["Launch","Multi-post"],"tint":"#f5e8e8","h":"[Yen Sao Nha Trang] Zalo Mini App Launch","cv":"img/cover/zalo-mini-app-launch.webp","b":1,"hs":"img/work/ysnt-zalo-mini-app/02.jpg","hr":0.667,"hw":1067,"more":1},"nest-art-paradise":{"g":"print","t":"[Nest Art Paradise] Tour Posters & Standees","y":"2025","d":"QR audio-guide posters for a bird’s-nest showroom tour, hotel partner standees and café menu posts.","tags":["Poster","Standee"],"tint":"#edefee","h":"[Nest Art Paradise] Tour Posters, Hotel Standees & Menu Posts","cv":"img/cover/nest-art-paradise.webp","b":1,"hs":"img/work/ysnt-nest-art-paradise/06.jpg","hr":0.5628,"hw":1013},"motion-videos-yen-sao-nha-trang":{"g":"video","t":"[Yen Sao Nha Trang] Motion Videos","y":"2025–2026","d":"Animated sale teasers and gift-set launches, plus an AI-made partnership teaser, for TikTok and Fanpage.","tags":["Motion Graphics","Gen AI"],"tint":"#f3ebea","h":"[Yen Sao Nha Trang] Motion Videos","cv":"img/cover/motion-videos-yen-sao-nha-trang.webp","hs":"img/cover/motion-videos-yen-sao-nha-trang.webp","hr":1.333,"hw":1200},"motion-videos-shopmi-app":{"g":"video","t":"[ShopMi] Motion Videos","y":"2023–2024","d":"Campaign teasers animated from the app’s key visuals, plus an animated wallet tutorial.","tags":["Motion Graphics","Tutorial"],"tint":"#f5e9e8","h":"[ShopMi] Motion Videos","cv":"img/cover/motion-videos-shopmi-app.webp","hs":"img/cover/motion-videos-shopmi-app.webp","hr":1.333,"hw":1200},"shopee-summer-sales-2026":{"g":"ecom","t":"[Yen Sao Nha Trang] Summer Sales 2026","y":"2026","d":"The Shopee store redressed in summer blue for the May and June 2026 sales, with fanpage posts, a motion ad and a mid-June add-on.","tags":["Storefront","Motion"],"tint":"#f2edeb","h":"[Yen Sao Nha Trang] Shopee Summer Sale Takeovers, May & June 2026","cv":"img/cover/shopee-summer-sales-2026.webp","hs":"img/work/ysnt-shopee-store/20.jpg","hr":1.0,"hw":1600}}};
// v50: card titles “[Brand] Project” on two lines — the brand as a small line, the project name below (balanced, no orphan word)
const ttlHTML = t => { const m = /^(\[[^\]]+\])\s*(.+)$/.exec(t || ''); return m ? `<span class="wkbrand">${m[1]}</span><span class="wkname">${m[2]}</span>` : `<span class="wkname">${t}</span>`; };
const slugOf = p => p.title.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const SLUG = PROJECTS.map(slugOf);
const ORDER = V34.order.map(s => SLUG.indexOf(s)).filter(i => i > -1);
const CARD = i => V34.cards[SLUG[i]];
const GRP = i => GROUPS.find(g => g.id === CARD(i).g);
const COVER = i => CARD(i).cv;
// v38: card covers fill the 4:3 frame; the project page keeps its framed mock-up where one exists
// v44: the page hero is the full, uncropped artwork the card cover is cut from (hs) with its ratio (hr);
// the four video projects keep their phone mock-up cover.
const HERO = i => ({ src: CARD(i).hs || CARD(i).cv, r: CARD(i).hr || 4 / 3, w: CARD(i).hw || 1200 });

(function renderProjects() {
  const root = document.getElementById('pfGrid');
  if (!root) return;
  const card = i => {
    const p = PROJECTS[i], c = CARD(i), g = GRP(i);
    const nV = (p.videos || []).length + (p.youtube || []).length;
    return `
    <div class="pfi${c.more ? ' wkmore' : ''}" data-g="${c.g}" data-i="${i}">
      <button class="pfcard wkcard" data-idx="${i}" aria-label="Open project: ${c.t}">
        <span class="wkimg" style="background:${c.tint}"><img src="${COVER(i)}" alt="${p.alt}" width="1200" height="900" loading="lazy" decoding="async">
          ${nV ? `<span class="wkbadge"><i class="fas fa-play"></i>${nV}</span>` : ''}${p.link ? '<span class="wkbadge wklive"><i class="fas fa-circle"></i>Live</span>' : ''}${p.flipbook ? '<span class="wkbadge"><i class="fas fa-book-open"></i>Flip-book</span>' : ''}
          <span class="wkgo"><i class="fas fa-arrow-right"></i></span>
        </span>
        <span class="wkbody">
          <span class="wkhead"><span class="pfttl wkttl" title="${c.t}">${ttlHTML(c.t)}</span><span class="wkyr">${c.y}</span></span>
          <span class="wkdesc">${c.d}</span>
          <span class="wktags"><span class="wktag pri">${g.pill}</span>${c.tags.map(t => `<span class="wktag">${t}</span>`).join('')}</span>
        </span>
      </button>
    </div>`;
  };
  root.innerHTML = GROUPS.map(g => {
    const list = ORDER.filter(i => CARD(i).g === g.id);
    const nMore = list.filter(i => CARD(i).more).length;   // v48: cards marked "more" stay folded until "View all"
    return `
    <section class="wkgrp${nMore ? ' hasmore' : ''}" data-g="${g.id}" aria-labelledby="wkg-${g.id}">
      <header class="wkgrphd"><h3 id="wkg-${g.id}"><span>${g.no}.</span> ${g.title}</h3><span class="wkgrpn">${list.length} projects</span></header>
      <div class="wkgrid">${list.map(card).join('')}</div>
      ${nMore ? `<div class="wkallwrap"><button type="button" class="wkall" aria-expanded="false"><span>View all ${list.length} projects</span><i class="fas fa-chevron-down"></i></button></div>` : ''}
    </section>`;
  }).join('');

  const count = id => id === 'all' ? ORDER.length : ORDER.filter(i => CARD(i).g === id).length;
  const pills = [{ id: 'all', pill: 'All', short: 'All' }, ...GROUPS].map(g =>
    `<button type="button" class="pfbtn wkpill" data-pf="${g.id}" aria-pressed="false"><span class="wkpl">${g.pill}</span><span class="wkps">${g.short}</span><span class="wkpn">${count(g.id)}</span></button>`).join('');
  document.querySelectorAll('.pffilter').forEach(f => { f.innerHTML = pills; });
  document.querySelectorAll('[data-toc-count]').forEach(el => {
    const n = count(el.dataset.tocCount); el.textContent = n + (n === 1 ? ' project' : ' projects');
  });

  let cur = 'all';
  window.pfApply = function (f, opts = {}) {
    cur = f || cur;
    root.querySelectorAll('.wkgrp').forEach(s => { s.hidden = !(cur === 'all' || s.dataset.g === cur); });
    document.querySelectorAll('.pfbtn').forEach(b => { const on = b.dataset.pf === cur; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    const shown = [...root.querySelectorAll('.wkgrp:not([hidden]) .wkcard')];
    if (opts.scroll) {
      const top = document.getElementById('portfolio').getBoundingClientRect().top + window.scrollY + 40;
      if (window.scrollY > top) window.scrollTo({ top, behavior: 'smooth' });
    }
    if (window.gsap && opts.animate) {
      gsap.fromTo(shown.slice(0, 9), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .45, stagger: .035, ease: 'power3.out', clearProps: 'transform' });
      gsap.set(shown.slice(9), { opacity: 1, y: 0 });
    }
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('.pfbtn[data-pf]');
    if (b) window.pfApply(b.dataset.pf, { animate: true, scroll: !!b.closest('#pfDock') });
    const a = e.target.closest('.wkall');
    if (a) {
      const sec = a.closest('.wkgrp'), open = !sec.classList.contains('showall'), n = sec.querySelectorAll('.wkcard').length;
      sec.classList.toggle('showall', open); a.setAttribute('aria-expanded', open);
      a.innerHTML = open ? '<span>Show fewer</span><i class="fas fa-chevron-up"></i>' : `<span>View all ${n} projects</span><i class="fas fa-chevron-down"></i>`;
      const extra = [...sec.querySelectorAll('.wkmore .wkcard')];
      if (open && window.gsap) gsap.fromTo(extra, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .45, stagger: .05, ease: 'power3.out', clearProps: 'transform' });
      if (!open) { const r = sec.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) sec.scrollIntoView({ behavior: 'smooth' }); }
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    }
  });
  window.pfApply('all');

  /* Floating pill dock: once the filter row has scrolled away while the visitor is still among the projects,
     the same pills float in a frosted-glass bar at the bottom centre of the screen */
  const dock = document.getElementById('pfDock'), inline = document.querySelector('#portfolio .pffilter');
  if (dock && inline && 'IntersectionObserver' in window) {
    let inlineVis = true, gridVis = false;
    const upd = () => {
      const on = !inlineVis && gridVis && !document.body.classList.contains('modal-open');
      dock.classList.toggle('on', on); dock.setAttribute('aria-hidden', !on);
      dock.querySelectorAll('button').forEach(b => { b.tabIndex = on ? 0 : -1; });
    };
    new IntersectionObserver(([e]) => { inlineVis = e.isIntersecting; upd(); }, { rootMargin: '-72px 0px 0px 0px' }).observe(inline);
    new IntersectionObserver(([e]) => { gridVis = e.isIntersecting; upd(); }, { rootMargin: '0px 0px -30% 0px' }).observe(root);
    const pm = document.getElementById('pm');
    if (pm) { pm.addEventListener('show.bs.modal', () => { dock.classList.remove('on'); }); pm.addEventListener('hidden.bs.modal', upd); }
    upd();
  }
  /* v48: hide the top menu while Work Showcase fills the top of the screen; it comes back above and below the section */
  const nav = document.getElementById('nav'), work = document.getElementById('portfolio');
  if (nav && work) {
    const navUpd = () => { const r = work.getBoundingClientRect(); nav.classList.toggle('navhide', r.top < 90 && r.bottom > 160); };
    addEventListener('scroll', navUpd, { passive: true }); addEventListener('resize', navUpd); navUpd();
  }
})();

/* ---------- Live landing-page preview ----------
   On the real site the page is embedded in a browser frame. Hosts that block embedding
   (e.g. this claude.ai preview) show the cover image with a "Visit live page" button instead. */
const CAN_EMBED = !/claude\.ai|claudeusercontent|anthropic/.test(location.hostname);
function livePreview(p) {
  const host = p.link.replace(/^https?:\/\//, '').replace(/\/$/, '');
  // v49: the live page cannot load inside the frame on every host (it stayed blank), so the frame shows the page's
  // first screen with a big call-to-action that pops up when it scrolls into view and opens the real page in a new tab
  return `<div class="lpwrap lpshot">
      <div class="lpbar"><i></i><i></i><i></i><span>${host}</span>
        <a class="lpnew" href="${p.link}" target="_blank" rel="noopener" title="Open in a new tab" aria-label="Open the live page in a new tab"><i class="fas fa-arrow-up-right-from-square"></i></a>
      </div>
      <a class="lpview lpstage" href="${p.link}" target="_blank" rel="noopener" aria-label="Visit the live page ${host} (opens in a new tab)">
        <img class="lpbg" src="${p.img}" alt="" aria-hidden="true" loading="lazy">
        <img class="lpimg" src="${p.img}" alt="${p.alt} — first screen of the live page" loading="lazy">
        <span class="lpshade"></span>
        <span class="lppop"><span class="lppopbtn"><i class="fas fa-arrow-pointer"></i><b>Visit the live page</b><i class="fas fa-arrow-up-right-from-square"></i></span><small>${host} · opens in a new tab</small></span>
      </a>
    </div>`;
}
/* v50: scroll cue for the phone mock-ups you can scroll inside — a fade and a "Scroll to see more" tag at the bottom,
   a thin progress bar on the right, and a one-time peek (the screen glides down a little and back) when the phone comes
   into view. The tag goes away once the visitor scrolls; nothing shows when the content fits. */
function scrollCue(root) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scrs = [...root.querySelectorAll('.shpscr')].filter(s => !s.dataset.sc);
  if (!scrs.length) return;
  const glide = (el, to, ms) => new Promise(res => { const from = el.scrollTop, t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / ms), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; el.scrollTop = from + (to - from) * e; k < 1 ? requestAnimationFrame(step) : res(); };
    requestAnimationFrame(step); });
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    const scr = e.target, body = scr.querySelector('.shpbody'), k = scrs.indexOf(scr);
    if (reduce || scr.classList.contains('noscroll') || scr.classList.contains('scrolled')) return;
    setTimeout(async () => { if (scr.classList.contains('scrolled') || body.scrollTop > 2) return;
      scr.classList.add('peek'); await glide(body, Math.min(170, body.scrollHeight - body.clientHeight), 900);
      await new Promise(r => setTimeout(r, 380)); await glide(body, 0, 750); scr.classList.remove('peek'); }, 500 + Math.max(0, k) % 3 * 420);
  }), { threshold: .6 }) : null;
  scrs.forEach(scr => {
    scr.dataset.sc = 1;
    const body = scr.querySelector('.shpbody'), bar = scr.querySelector('.scbar'), th = bar && bar.firstElementChild;
    if (!body || !bar) return;
    const upd = () => {
      const H = body.scrollHeight, h = body.clientHeight, fits = H <= h + 8;
      scr.classList.toggle('noscroll', fits);
      bar.style.top = body.offsetTop + 6 + 'px';
      if (!fits) { th.style.height = Math.max(12, h / H * 100) + '%'; th.style.top = (body.scrollTop / H * 100) + '%'; }
      scr.classList.toggle('atend', body.scrollTop + h >= H - 6);
      if (body.scrollTop > 30 && !scr.classList.contains('peek')) scr.classList.add('scrolled');
    };
    body.addEventListener('scroll', upd, { passive: true });
    body.querySelectorAll('img').forEach(im => im.complete || im.addEventListener('load', upd, { once: true }));
    addEventListener('resize', upd, { passive: true });
    upd(); setTimeout(upd, 600);
    io ? io.observe(scr) : null;
  });
}
/* v50: images that open the viewer are buttons, not links to the image file — in the claude.ai preview a click on a
   link to a file is turned into a "download file" prompt before the page can open its own viewer. */
function lbLinks(root) {
  root.querySelectorAll('a[data-lb][href]').forEach(a => { a.dataset.src = a.getAttribute('href'); a.removeAttribute('href'); a.setAttribute('role', 'button'); a.tabIndex = 0; });
}
document.addEventListener('keydown', e => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const a = e.target instanceof Element && e.target.closest('#pm [data-lb]');
  if (!a || (LB.el && !LB.el.hidden)) return;
  e.preventDefault(); lbOpen(+a.dataset.lb, a);
});
function lpArm(root) {
  const els = [...root.querySelectorAll('.lpshot:not(.armed)')];
  if (!els.length) return;
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('pop'); io.unobserve(e.target); }
  }), { threshold: .35 }) : null;
  els.forEach(el => { el.classList.add('armed'); io ? io.observe(el) : el.classList.add('pop'); });
}
document.addEventListener('click', e => {   // v50: sound on / off for the video posts in phone mock-ups
  const b = e.target.closest('.vsnd');
  if (!b) return;
  const v = b.parentElement.querySelector('video'); if (!v) return;
  v.muted = !v.muted; if (!v.muted) { v.play().catch(() => {}); document.querySelectorAll('#pm video').forEach(o => { if (o !== v && !o.muted) { o.muted = true; const ob = o.parentElement.querySelector('.vsnd'); if (ob) { ob.innerHTML = '<i class="fas fa-volume-xmark"></i>'; ob.setAttribute('aria-label', 'Turn the sound on'); } } }); }
  b.innerHTML = `<i class="fas fa-volume-${v.muted ? 'xmark' : 'high'}"></i>`; b.setAttribute('aria-label', v.muted ? 'Turn the sound on' : 'Turn the sound off');
});
document.addEventListener('click', e => {
  const b = e.target.closest('.lpdev button');
  if (!b) return;
  const w = b.closest('.lpwrap');
  w.dataset.dev = b.dataset.dev;
  w.querySelectorAll('.lpdev button').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
});

/* ---------- Flip-book (magazines) ----------
   A project with  flipbook: { title, ratio (page width ÷ height), pages: [...] }  shows the pages as a book
   you can leaf through (StPageFlip, js/page-flip.browser.js). Pages load a few at a time as you turn. */
let FB = null;
function flipbookHTML(p) {
  const f = p.flipbook, n = f.pages.length;
  return `<div class="fb" id="fbWrap">
    <div class="fbhead"><div class="fbtitle">${f.title}<small>${n} pages</small></div></div>
    <div class="fbstage"><div class="fbbook" id="fbBook">${f.pages.map((pg, k) => {
      const [src, half] = pg.split('#');   // 'spread.jpg#L' / '#R' = left / right half of a 2-page image
      return `<div class="fbpage"${k === 0 || k === n - 1 ? ' data-density="hard"' : ''}><img data-i="${k}" data-src="${src}"${half ? ` class="fbhalf fb${half}"` : ''} alt="${f.title} — page ${k + 1}"></div>`;
    }).join('')}</div>
      <button type="button" class="fbcue" data-fb="next" aria-label="Turn the page"><span class="fbcurl"></span><span class="fbtap"><i class="fas fa-hand-pointer"></i>Click or drag to flip</span></button></div>
    <div class="fbbar">
      <button type="button" class="fbbtn" data-fb="prev" aria-label="Previous page"><i class="fas fa-arrow-left"></i></button>
      <span class="fbcount" aria-live="polite">1 / ${n}</span>
      <button type="button" class="fbbtn" data-fb="next" aria-label="Next page"><i class="fas fa-arrow-right"></i></button>
      <button type="button" class="fbbtn" data-fb="full" aria-label="Full screen"><i class="fas fa-expand"></i></button>
    </div>
    <p class="fbhint">Drag a page corner, click near the page edges or use the ← → keys to turn pages.</p>
  </div>`;
}
function fbLoad(around) {
  const el = document.getElementById('fbBook');
  if (!el) return;
  for (let k = around - 2; k <= around + 5; k++)
    el.querySelectorAll(`img[data-i="${k}"][data-src]`).forEach(img => { img.src = img.dataset.src; img.removeAttribute('data-src'); });
}
function fbCount() {
  const w = document.getElementById('fbWrap');
  if (!FB || !w) return;
  const pf = FB.pf, n = pf.getPageCount(), i = pf.getCurrentPageIndex();
  const land = pf.getOrientation() === 'landscape';
  w.querySelector('.fbcount').textContent = land && i > 0 && i < n - 1 ? `${i + 1}–${i + 2} / ${n}` : `${i + 1} / ${n}`;
  w.querySelector('[data-fb="prev"]').disabled = i === 0;
  w.querySelector('[data-fb="next"]').disabled = i >= n - 1;
}
function fbDestroy() {
  if (document.fullscreenElement) { try { document.exitFullscreen(); } catch (e) {} }
  if (FB) { try { FB.pf.destroy(); } catch (e) {} FB = null; }
}
function fbInit(p) {
  const el = document.getElementById('fbBook');
  if (!el || FB || typeof St === 'undefined' || !p.flipbook) return;
  const f = p.flipbook, H = 715, W = Math.round(H * f.ratio);
  fbLoad(0);
  const pf = new St.PageFlip(el, {
    width: W, height: H, size: 'stretch',
    minWidth: 200, maxWidth: 1100, minHeight: Math.round(200 / f.ratio), maxHeight: Math.round(1100 / f.ratio),
    showCover: true, usePortrait: true, maxShadowOpacity: .45, flippingTime: 800, mobileScrollSupport: true
  });
  pf.loadFromHTML(el.querySelectorAll('.fbpage'));
  FB = { pf, p };
  fbLoad(0);
  pf.on('flip', e => { fbLoad(e.data); fbCount(); const w = document.getElementById('fbWrap'); if (w) w.classList.add('used'); });   // v47: the "flip me" cue goes once a page has turned
  pf.on('changeOrientation', () => { fbLoad(pf.getCurrentPageIndex()); fbCount(); });
  fbCount();
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-fb]');
  if (!b || !FB) return;
  if (b.dataset.fb === 'prev') FB.pf.flipPrev();
  if (b.dataset.fb === 'next') FB.pf.flipNext();
  if (b.dataset.fb === 'full') {
    const w = document.getElementById('fbWrap');
    try {
      const r = document.fullscreenElement ? document.exitFullscreen() : w.requestFullscreen();
      if (r && r.catch) r.catch(() => {});
    } catch (err) {}
  }
});
document.addEventListener('fullscreenchange', () => {
  const b = document.querySelector('[data-fb="full"] i');
  if (b) b.className = document.fullscreenElement ? 'fas fa-compress' : 'fas fa-expand';
});

/* ---------- Image viewer (lightbox) ----------
   Every image in a case study opens here, full size, with previous / next through the whole project. */
const LB = { items: [], i: 0, el: null, from: null };
function lbBuild() {
  const m = document.getElementById('pm');
  if (LB.el || !m) return;
  m.insertAdjacentHTML('beforeend', `<div class="lb" id="lb" hidden role="dialog" aria-modal="true" aria-label="Image viewer">
    <button type="button" class="lbbtn lbx" aria-label="Close viewer"><i class="fas fa-xmark"></i></button>
    <button type="button" class="lbbtn lbnav lbp" aria-label="Previous image"><i class="fas fa-arrow-left"></i></button>
    <figure class="lbfig"><img class="lbimg" alt=""><figcaption class="lbcap"></figcaption></figure>
    <button type="button" class="lbbtn lbnav lbn" aria-label="Next image"><i class="fas fa-arrow-right"></i></button>
  </div>`);
  LB.el = document.getElementById('lb');
  LB.el.querySelector('.lbx').addEventListener('click', lbClose);
  LB.el.querySelector('.lbp').addEventListener('click', () => lbGo(LB.i - 1));
  LB.el.querySelector('.lbn').addEventListener('click', () => lbGo(LB.i + 1));
  LB.el.addEventListener('click', e => { if (e.target === LB.el || e.target.classList.contains('lbfig')) lbClose(); });
  let x0 = null;
  LB.el.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  LB.el.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 45) lbGo(LB.i + (dx < 0 ? 1 : -1));
  });
}
function lbGo(i) {
  const n = LB.items.length;
  if (!n) return;
  LB.i = (i + n) % n;
  const it = LB.items[LB.i], img = LB.el.querySelector('.lbimg');
  img.classList.add('lbload');
  img.onload = () => img.classList.remove('lbload');
  LB.el.classList.toggle('lbtall', !!it.tall);   // v39: a long store page scrolls in the viewer
  LB.el.querySelector('.lbfig').scrollTop = 0;
  img.src = it.src; img.alt = it.alt;
  LB.el.querySelector('.lbcap').textContent = `${LB.i + 1} / ${n}`;
  [LB.i + 1, LB.i - 1].forEach(k => { const im = new Image(); im.src = LB.items[(k + n) % n].src; });
}
function lbOpen(i, from) {
  lbBuild();
  LB.from = from || null;
  LB.el.hidden = false;
  document.documentElement.classList.add('lbopen');
  lbGo(i);
  LB.el.querySelector('.lbx').focus({ preventScroll: true });
}
function lbClose() {
  if (!LB.el || LB.el.hidden) return;
  LB.el.hidden = true;
  document.documentElement.classList.remove('lbopen');
  if (LB.from) LB.from.focus({ preventScroll: true });
}
document.addEventListener('click', e => {
  const a = e.target.closest('#pm [data-lb]');
  if (!a) return;
  e.preventDefault();
  lbOpen(+a.dataset.lb, a);
});
// while the viewer is open, the keyboard drives the viewer only (not the project / flip-book / modal)
window.addEventListener('keydown', e => {
  if (!LB.el || LB.el.hidden) return;
  if (e.key === 'Escape') lbClose();
  else if (e.key === 'ArrowLeft') lbGo(LB.i - 1);
  else if (e.key === 'ArrowRight') lbGo(LB.i + 1);
  else return;
  e.preventDefault(); e.stopPropagation();
}, true);

/* ---------- Case study modal ---------- */
/* ---------- YouTube Shorts (v15, views v18) ----------
   A project with  youtube: [{id, title, poster, views}]  shows each Short as a 9:16 tile (local poster + play
   button) with its YouTube view count. Clicking a tile plays the Short right there, inside the page
   (youtube-nocookie.com player; nothing from YouTube loads before the click). Hosts that block other sites'
   players (the claude.ai preview) open the Short on YouTube instead.
   View counts: `views` is a snapshot taken on `youtubeViewsAsOf`. Put a YouTube Data API v3 key in YT_API_KEY
   (Google Cloud console → APIs → YouTube Data API v3 → Credentials → API key, restricted to this site's
   domain) and the counts refresh live whenever the case study opens. */
const YT_API_KEY = '';
const fmtViews = n => n.toLocaleString('en-US') + (n === 1 ? ' view' : ' views');
const fmtDate = d => d.split('-').reverse().join('/');
function ytTiles(p) {
  const list = p.youtube;
  if (!list || !list.length) return '';
  const total = list.reduce((s, v) => s + (v.views || 0), 0);
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  return `<p class="ytnote"><i class="fas fa-eye"></i><span data-yt-total>${fmtViews(total)}</span> in total on YouTube
      <span class="ytasof" data-yt-asof>· counts as of ${fmtDate(p.youtubeViewsAsOf || '')}</span></p>
    <div class="pmyt">${list.map((v, k) => {
    const url = `https://www.youtube.com/shorts/${v.id}`;
    const inner = `<span class="ytposter"><img src="${v.poster}" alt="" loading="lazy" decoding="async"></span>
        <span class="ytplay"><i class="fab fa-youtube"></i></span><span class="ytnum">${String(k + 1).padStart(2, '0')}</span>`;
    return `<figure class="ytitem">
      ${CAN_EMBED ? `<button type="button" class="ytbox" data-yt="${v.id}" aria-label="Play: ${esc(v.title)}">${inner}</button>`
                  : `<a class="ytbox" href="${url}" target="_blank" rel="noopener" aria-label="Watch on YouTube: ${esc(v.title)}">${inner}</a>`}
      <figcaption><span class="yttitle">${esc(v.title)}</span>${v.views != null ? `<span class="ytviews"><i class="fas fa-eye"></i><b data-yt-views="${v.id}">${fmtViews(v.views)}</b></span>` : ''}</figcaption>
    </figure>`;
  }).join('')}</div>`;
}
// Live view counts (only with an API key, and only where the page may call other sites)
function ytRefreshViews(p) {
  if (!YT_API_KEY || !CAN_EMBED || !(p.youtube || []).length) return;
  fetch(`https://www.googleapis.com/youtube/v3/videos?part=statistics&id=${p.youtube.map(v => v.id).join(',')}&key=${YT_API_KEY}`)
    .then(r => r.ok ? r.json() : Promise.reject(r.status))
    .then(d => {
      let total = 0;
      (d.items || []).forEach(it => {
        const n = +it.statistics.viewCount; total += n;
        const v = p.youtube.find(x => x.id === it.id); if (v) v.views = n;
        document.querySelectorAll(`[data-yt-views="${it.id}"]`).forEach(el => { el.textContent = fmtViews(n); });
      });
      document.querySelectorAll('[data-yt-total]').forEach(el => { el.textContent = fmtViews(total); });
      document.querySelectorAll('[data-yt-asof]').forEach(el => { el.textContent = '· live'; });
    })
    .catch(() => {});   // keep the snapshot
}
document.addEventListener('click', e => {
  const b = e.target.closest('.ytbox[data-yt]');
  if (!b) return;
  // one Short plays at a time: stop any other playing tile first
  document.querySelectorAll('.ytlive').forEach(l => {
    const btn = l._tile; if (btn) l.replaceWith(btn); else l.remove();
  });
  const f = document.createElement('iframe');
  f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0&playsinline=1&modestbranding=1`;
  f.title = b.getAttribute('aria-label');
  f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  f.allowFullscreen = true;
  f.referrerPolicy = 'strict-origin-when-cross-origin';
  const box = document.createElement('div'); box.className = 'ytbox ytlive'; box.appendChild(f);
  box._tile = b;
  b.replaceWith(box);
});
function videoEmbed(v) {
  if (!v) return '';
  if (/\.mp4($|\?)/.test(v)) return `<video class="pmvid" src="${v}" controls playsinline></video>`;
  return `<div class="pmvid"><iframe src="${v}" allowfullscreen loading="lazy" title="Project video"></iframe></div>`;
}
/* ---------- V34 project page: overview + meta, hero, challenge / solution, numbered showcase, results, next ---------- */
/* v42: shops shown in the Shopee mock-ups (avatar cropped from the brand's own artwork) */
const SHOPS = {
  ysnt: { name: 'Yến Sào Nha Trang', logo: 'img/shop/ysnt.jpg', c1: '#9E0F1E', c2: '#E3343C' },
  kcp: { name: 'Khúc Chạm Plaza', logo: 'img/shop/kcp.jpg', c1: '#7A3220', c2: '#C8643E' },
  sunhouse: { name: 'Sunhouse', logo: 'img/shop/sunhouse.jpg', c1: '#0F6E7A', c2: '#2A93A0' },
  ysntfb: { name: 'CTCP Yến Sào Nha Trang', logo: 'img/shop/ysnt.jpg', c1: '#9E0F1E', c2: '#E3343C' },
  ysntoff: { name: 'Yến Sào Nha Trang Official', logo: 'img/shop/ysnt.jpg', c1: '#9E0F1E', c2: '#E3343C' },
  daysales: { name: 'Daysales', logo: 'img/shop/daysales.jpg', c1: '#1A3FD0', c2: '#3D6BF0' }
};
const INDUSTRY = { os: 'FMCG — personal & home care', ysnt: 'Bird’s-nest foods & gifting', tdtu: 'Higher education', sm: 'E-commerce app' };
const V34X = {
 "tiktok-livestream-backgrounds": {
  "live": "Each background inside a live-shopping screen: comments on the left, cart and pinned product at the bottom. Switch on the safe zones to see where the host, the deals and the app’s own buttons sit.",
  "flow": [
   {
    "t": "Daysales · 2026",
    "c": "KeyOne Men · MenCode · Alo Clean: light loops for daily sessions and Mid-Autumn, plus the 11.11 and wholesale-session stills — one studio set-up with the brand bar on the counter.",
    "imgs": [
     "02.jpg",
     "03.jpg"
    ],
    "vids": [
     0,
     1,
     2
    ],
    "cls": "tall",
    "vfirst": 1
   },
   {
    "t": "Yến Sào Nha Trang · 2025–2026",
    "c": "A separate set for Yến Sào Nha Trang’s own live sessions: a gold-lit official-store shelf of bird’s-nest products under a “Săn deal chính hãng” headline.",
    "imgs": [],
    "vids": [
     3
    ],
    "cls": "tall"
   }
  ],
  "res": [
   [
    "1 set-up",
    "reused across the sales calendar — daily sessions, Mid-Autumn and 11.11 change only the headline and decoration"
   ]
  ],
  "co": "One Solution · Yến Sào Nha Trang",
  "industry": "FMCG personal & home care · bird’s-nest foods"
 },
 "shopee-product-thumbnails-3-brands": {
  "blocks": [
   {
    "type": "web",
    "t": "Shopee shop",
    "c": "The thumbnails as listings in the Khúc Chạm Plaza shop on Shopee, grouped by brand and product line — pick a brand under Danh Mục to filter. The orange line under each name is the one benefit the thumbnail leads with; tap a card to see the thumbnail full size.",
    "shop": "kcp",
    "cats": [
     {
      "id": "ko",
      "h": "KeyOne Men",
      "short": "KeyOne Men",
      "sub": "Sản phẩm lẻ · Nano Bạc · Tro Núi Lửa Jeju",
      "items": [
       {
        "img": "02.jpg",
        "n": "Gel Gội KEYONE MEN Nano Bạc (Chai 500ml)",
        "lead": "Sức mạnh Nano Bạc",
        "tag": "Gel gội · 500ml"
       },
       {
        "img": "03.jpg",
        "n": "Gel Gội KEYONE MEN Nano Bạc (Chai 750ml)",
        "lead": "Sức mạnh Nano Bạc",
        "tag": "Gel gội · 750ml"
       },
       {
        "img": "05.jpg",
        "n": "Gel Tắm KEYONE MEN Nano Bạc (Chai 500ml)",
        "lead": "Sức mạnh Nano Bạc",
        "tag": "Gel tắm · 500ml"
       },
       {
        "img": "06.jpg",
        "n": "Gel Tắm KEYONE MEN Nano Bạc (Chai 750ml)",
        "lead": "Sức mạnh Nano Bạc",
        "tag": "Gel tắm · 750ml"
       },
       {
        "img": "25.jpg",
        "n": "Gel Gội KEYONE MEN Tro Núi Lửa Jeju (Chai 500ml)",
        "lead": "Khoáng núi lửa Jeju",
        "tag": "Gel gội · 500ml"
       },
       {
        "img": "04.jpg",
        "n": "Gel Gội KEYONE MEN Tro Núi Lửa Jeju (Chai 750ml)",
        "lead": "Khoáng núi lửa Jeju",
        "tag": "Gel gội · 750ml"
       },
       {
        "img": "26.jpg",
        "n": "Gel Tắm KEYONE MEN Tro Núi Lửa Jeju (Chai 500ml)",
        "lead": "Khoáng núi lửa Jeju",
        "tag": "Gel tắm · 500ml"
       },
       {
        "img": "07.jpg",
        "n": "Gel Tắm KEYONE MEN Tro Núi Lửa Jeju (Chai 750ml)",
        "lead": "Khoáng núi lửa Jeju",
        "tag": "Gel tắm · 750ml"
       }
      ]
     },
     {
      "id": "mc",
      "h": "MenCode Hemp Series",
      "short": "MenCode",
      "sub": "Sản phẩm lẻ · Bergamot · Cedarwood · Citrus Limon",
      "items": [
       {
        "img": "08.jpg",
        "n": "Gel Gội Dưỡng Tóc MEN CODE Hemp n' Bergamot 350G",
        "lead": "Nạp Omega, khỏe từ chân tóc",
        "tag": "Dưỡng tóc · 350G"
       },
       {
        "img": "09.jpg",
        "n": "Gel Gội Dưỡng Tóc MEN CODE Hemp n' Bergamot 630G",
        "lead": "Nạp Omega, khỏe từ chân tóc",
        "tag": "Dưỡng tóc · 630G"
       },
       {
        "img": "12.jpg",
        "n": "Gel Tắm Gội 2in1 MEN CODE Hemp n' Bergamot 630G",
        "lead": "Công nghệ 2X tối ưu",
        "tag": "Tắm gội 2in1 · 630G"
       },
       {
        "img": "31.jpg",
        "n": "Gel Tắm Sạch Khử Mùi MEN CODE Hemp n' Bergamot 630G",
        "lead": "Khử mùi vượt trội",
        "tag": "Gel tắm · 630G"
       },
       {
        "img": "10.jpg",
        "n": "Gel Gội Sạch Khỏe MEN CODE Hemp n' Cedarwood 350G",
        "lead": "X3 sức mạnh sạch sâu",
        "tag": "Sạch khỏe · 350G"
       },
       {
        "img": "11.jpg",
        "n": "Gel Gội Sạch Khỏe MEN CODE Hemp n' Cedarwood 630G",
        "lead": "X3 sức mạnh sạch sâu",
        "tag": "Sạch khỏe · 630G"
       },
       {
        "img": "13.jpg",
        "n": "Gel Tắm Gội 2in1 MEN CODE Hemp n' Cedarwood 630G",
        "lead": "Công nghệ 2X tối ưu",
        "tag": "Tắm gội 2in1 · 630G"
       },
       {
        "img": "30.jpg",
        "n": "Gel Tắm Sạch Kháng Khuẩn MEN CODE Hemp n' Cedarwood 630G",
        "lead": "Chuyên biệt da nổi mụn lưng",
        "tag": "Gel tắm · 630G"
       },
       {
        "img": "27.jpg",
        "n": "Gel Gội Sạch Gàu MEN CODE Hemp n' Citrus Limon 350G",
        "lead": "Đánh bay nhờn vượt trội",
        "tag": "Sạch gàu · 350G"
       },
       {
        "img": "28.jpg",
        "n": "Gel Gội Sạch Gàu MEN CODE Hemp n' Citrus Limon 630G",
        "lead": "Đánh bay nhờn vượt trội",
        "tag": "Sạch gàu · 630G"
       },
       {
        "img": "29.jpg",
        "n": "Gel Tắm Gội 2in1 MEN CODE Hemp n' Citrus Limon 630G",
        "lead": "Công nghệ 2X tối ưu",
        "tag": "Tắm gội 2in1 · 630G"
       },
       {
        "img": "32.jpg",
        "n": "Gel Tắm Sạch Ngừa Mụn MEN CODE Hemp n' Citrus Limon 630G",
        "lead": "Công nghệ kép chống viêm",
        "tag": "Gel tắm · 630G"
       }
      ]
     },
     {
      "id": "ac",
      "h": "Alo Clean",
      "short": "Alo Clean",
      "sub": "Sản phẩm lẻ · Nước giặt xả 2in1",
      "items": [
       {
        "img": "15.jpg",
        "n": "Nước Giặt Xả 2in1 Alo Clean — Hoa Ban Mai (2L)",
        "lead": "Công nghệ 2X tinh khiết",
        "tag": "Giặt xả · 2L"
       },
       {
        "img": "16.jpg",
        "n": "Nước Giặt Xả 2in1 Alo Clean — Hoa Thơm Mát (2L)",
        "lead": "Công nghệ 2X tinh khiết",
        "tag": "Giặt xả · 2L"
       }
      ]
     },
     {
      "id": "si",
      "h": "Thùng sỉ Alo Clean",
      "short": "Thùng sỉ",
      "sub": "Nước lau sàn · thùng 4 can × 3.8L · thùng 12 can × 1L",
      "items": [
       {
        "img": "17.jpg",
        "n": "Nước Lau Sàn Alo Clean Lavender — Can 3.8L",
        "lead": "4 can / thùng",
        "tag": "Lavender"
       },
       {
        "img": "18.jpg",
        "n": "Nước Lau Sàn Alo Clean Bạc Hà & Quế — Can 3.8L",
        "lead": "4 can / thùng",
        "tag": "Bạc hà & quế"
       },
       {
        "img": "19.jpg",
        "n": "Nước Lau Sàn Alo Clean Sả Chanh — Can 3.8L",
        "lead": "4 can / thùng",
        "tag": "Sả chanh"
       },
       {
        "img": "20.jpg",
        "n": "Nước Lau Sàn Alo Clean Hương Hoa — Can 3.8L",
        "lead": "4 can / thùng",
        "tag": "Hương hoa"
       },
       {
        "img": "21.jpg",
        "n": "Nước Lau Sàn Alo Clean Lavender — Can 1L",
        "lead": "12 can / thùng",
        "tag": "Lavender"
       },
       {
        "img": "22.jpg",
        "n": "Nước Lau Sàn Alo Clean Bạc Hà & Quế — Can 1L",
        "lead": "12 can / thùng",
        "tag": "Bạc hà & quế"
       },
       {
        "img": "23.jpg",
        "n": "Nước Lau Sàn Alo Clean Sả Chanh — Can 1L",
        "lead": "12 can / thùng",
        "tag": "Sả chanh"
       },
       {
        "img": "24.jpg",
        "n": "Nước Lau Sàn Alo Clean Hương Hoa — Can 1L",
        "lead": "12 can / thùng",
        "tag": "Hương hoa"
       }
      ]
     }
    ]
   }
  ],
  "res": [
   [
    "+58%",
    "Shopee search CTR, 07 → 11/2026"
   ],
   [
    "+52%",
    "TikTok Shop product CTR, 07 → 11/2026"
   ]
  ],
  "resNote": "Store-wide figures from Shopee and TikTok Shop seller statistics."
 },
 "day-sales-website-banners": {
  "galT": "Website banner system",
  "galC": "Every slot from the 1200×400 hero down to 360×95, re-composed per size so product and headline stay readable on mobile."
 },
 "shopee-store-design": {
  "blocks": [
   {
    "type": "phones",
    "t": "Storefront on mobile — 2025",
    "c": "The live store as shoppers saw it in the Shopee app: the 8.8 sale and the monthly deals page.",
    "imgs": [
     "11.jpg",
     "12.jpg"
    ]
   }
  ],
  "galT": "Red sale system — 2025",
  "galC": "Monthly sale, flash-sale and voucher banners, category tiles and best-seller sections on one red system with fixed headline, offer and date zones.",
  "res": [
   [
    "+191%",
    "product clicks on Shopee, second half vs first half of 2025"
   ],
   [
    "2×",
    "confirmed Shopee orders, second half vs first half of 2025"
   ],
   [
    "+120%",
    "store visits, 09/2025 → 01/2026"
   ]
  ],
  "resNote": "Store-wide Shopee figures from the seller statistics, during my time designing the store."
 },
 "tet-gift-set-thumbnails": {
  "blocks": [
   {
    "type": "app",
    "t": "Tết storefront on Shopee",
    "c": "The Shopee store dressed for Tết 2026 in red and gold: the “Sắm yến đón Tết bùng nổ” voucher hero, the Tết combo shelves and a “Tưng bừng ưu đãi” calendar for 1.1, 15.1 and payday 25.1. Scroll inside the phone, or tap a section to see it full size.",
    "phones": [
     {
      "shop": "ysnt",
      "label": "Tết 2026 — “Sắm yến đón Tết”",
      "mark": 1,
      "body": [
       {
        "img": "15.jpg",
        "tall": 1
       }
      ]
     }
    ],
    "side": [
     "16.jpg",
     "17.jpg"
    ]
   },
   {
    "type": "fb",
    "row": "fbflex",
    "t": "Sale posts",
    "c": "Three single posts on the CTCP Yến Sào Nha Trang fanpage, for the Shopee Mall and TikTok Shop Mall sales: the exclusive Tết voucher, the flash-sale “Săn deal chớp nhoáng” and the mid-month “Đầu năm có lộc”.",
    "posts": [
     {
      "shop": "ysntfb",
      "imgs": [
       "20.jpg"
      ],
      "cap": "“Sắm yến đón Tết bùng nổ” · exclusive voucher"
     },
     {
      "shop": "ysntfb",
      "imgs": [
       "18.jpg"
      ],
      "cap": "“Săn deal chớp nhoáng” · flash sale"
     },
     {
      "shop": "ysntfb",
      "imgs": [
       "19.jpg"
      ],
      "cap": "“Đầu năm có lộc” · mid-month sale"
     }
    ]
   },
   {
    "type": "phones",
    "t": "Gift-set thumbnails on the website",
    "c": "The thumbnails in the live Tết section of the brand website.",
    "imgs": [
     "13.jpg",
     "14.jpg"
    ]
   },
   {
    "type": "ysprod",
    "t": "Gift-set thumbnails on ysnt.vn",
    "c": "The twelve Tết gift-set thumbnails as product cards in the “Ưu đãi đặc biệt” section of ysnt.vn: the gift set, its name and the bonus gifts on one festive stage. Click a card to see the thumbnail full size.",
    "cap": "ysnt.vn · Tết 2026 gift sets",
    "items": [
     {
      "img": "01.jpg",
      "v": "Yến Sào Nha Trang",
      "n": "Tổ Yến Tinh Chế Yến Sào Nha Trang 30g"
     },
     {
      "img": "12.jpg",
      "v": "Yến Sào Nha Trang",
      "n": "Tổ Yến Tinh Chế Yến Sào Nha Trang 50g"
     },
     {
      "img": "03.jpg",
      "v": "Yến Sào Nha Trang",
      "n": "Tổ Yến Tinh Chế Yến Sào Nha Trang 100g"
     },
     {
      "img": "02.jpg",
      "v": "Nest Art",
      "n": "Tổ Yến Tinh Chế Nest Art 50g"
     },
     {
      "img": "04.jpg",
      "v": "Nest Art",
      "n": "Tổ Yến Tinh Chế Nest Art 100g"
     },
     {
      "img": "09.jpg",
      "v": "Nest Art",
      "n": "Tổ Yến Ăn Liền 110g Nguyên Chất"
     },
     {
      "img": "05.jpg",
      "v": "Nest Art",
      "n": "Tổ Yến Ăn Liền 110g Đông Trùng Hạ Thảo"
     },
     {
      "img": "06.jpg",
      "v": "Nest Art",
      "n": "Tổ Yến Ăn Liền 110g Fucoidan"
     },
     {
      "img": "07.jpg",
      "v": "Nest Art",
      "n": "Tổ Yến Ăn Liền 110g Lá Dứa & Collagen"
     },
     {
      "img": "08.jpg",
      "v": "Nest Art",
      "n": "Tổ Yến Ăn Liền 110g Hạt Sen & Đường Isomalt"
     },
     {
      "img": "10.jpg",
      "v": "Nest Art",
      "n": "Tổ Yến Ăn Liền 110g Nhân Sâm"
     },
     {
      "img": "11.jpg",
      "v": "Nest Art",
      "n": "Tổ Yến Ăn Liền 110g Nhụy Hoa Nghệ Tây"
     }
    ]
   }
  ]
 },
 "christmas-2025-don-tuyet-dau-mua": {
  "res": [
   [
    "2×",
    "Shopee revenue in December vs the first-half 2025 monthly average"
   ],
   [
    "4.6×",
    "product clicks in December vs the first-half 2025 monthly average — the year’s peak"
   ]
  ],
  "resNote": "Store-wide Shopee figures from the seller statistics.",
  "blocks": [
   {
    "type": "flow",
    "t": "Key visual",
    "c": "“Trao An Lành”: the gift-tower key visual that sets the season’s look.",
    "imgs": [
     "01.jpg"
    ]
   },
   {
    "type": "flow",
    "t": "Marketplace & web banners",
    "c": "The key visual re-composed for the Shopee store and the website, horizontal and square.",
    "imgs": [
     "04.jpg",
     "05.jpg",
     "06.jpg",
     "07.jpg"
    ]
   },
   {
    "type": "fb",
    "row": "fbflex",
    "t": "Fanpage posts",
    "c": "Two single posts on the CTCP Yến Sào Nha Trang fanpage, for 12.12 and the mid-month sale.",
    "posts": [
     {
      "shop": "ysntfb",
      "imgs": [
       "02.jpg"
      ],
      "cap": "12.12 · “Đón tuyết đầu mùa — Chạy đua săn mã”"
     },
     {
      "shop": "ysntfb",
      "imgs": [
       "03.jpg"
      ],
      "cap": "Mid-month · “Giữa tháng chốt deal”, 14–15.12"
     }
    ]
   },
   {
    "type": "fb",
    "row": "ttrow",
    "t": "Sale videos on Reels & TikTok",
    "c": "The 12.12 video as a Reel on the CTCP Yến Sào Nha Trang fanpage, and the payday video on the brand’s TikTok channel. Tap the speaker for sound.",
    "posts": [
     {
      "shop": "ysntfb",
      "reel": 1,
      "vid": 0,
      "imgs": [],
      "text": "Giáng sinh trao quà – Yến sào trao tay. Duy nhất 10.12 – 12.12",
      "cap": "Facebook Reels · 12.12 “Giáng sinh trao quà”"
     },
     {
      "shop": "ysntfb",
      "tt": 1,
      "vid": 1,
      "imgs": [],
      "text": "Lương về rủng rỉnh – Săn deal cực đỉnh. Duy nhất 24 – 25.12",
      "cap": "TikTok · payday sale 24–25.12"
     }
    ]
   },
   {
    "type": "phones",
    "t": "Shopee store takeover",
    "c": "The Christmas decoration live in the Shopee app.",
    "imgs": [
     "09.jpg"
    ]
   }
  ]
 },
 "women-s-day-20-10-one-day-for-her": {
  "blocks": [
   {
    "type": "flow",
    "t": "Key visual",
    "c": "A gift box and roses that hold all three brands, with the freeship, discount and voucher offers as tickets in one row.",
    "imgs": [
     "01.jpg",
     "04.jpg"
    ]
   },
   {
    "type": "app",
    "t": "[Khuc Cham Plaza] Shopee Banner",
    "c": "The key visual adapted to the store banner, as it sits on the Khúc Chạm Plaza shop page in the Shopee app.",
    "phones": [
     {
      "shop": "kcp",
      "label": "Shopee app · Khúc Chạm Plaza",
      "mark": 1,
      "body": [
       {
        "img": "03.jpg"
       },
       {
        "sec": "Ưu đãi 20.10 · One Day For Her"
       },
       {
        "skel": 4
       }
      ]
     }
    ]
   },
   {
    "type": "fb",
    "t": "Sale post",
    "c": "“Deal xịn ngập tràn — Nâng niu bàn tay nàng” as a single post on the Khúc Chạm Plaza fanpage.",
    "shop": "kcp",
    "imgs": [
     "02.jpg"
    ],
    "narrow": 1
   }
  ],
  "vidT": "Motion",
  "vidC": "A coming-soon teaser and a launch clip animated from the same artwork."
 },
 "mid-autumn-2025-vui-hoi-trang-ram": {
  "blocks": [
   {
    "type": "fbpage",
    "t": "Fanpage cover & avatar",
    "c": "The Mid-Autumn cover and profile picture on the CTCP Yến Sào Nha Trang fanpage. Click either to see it full size.",
    "shop": "ysntfb",
    "cover": "09.jpg",
    "avatar": "01.jpg"
   },
   {
    "type": "fb",
    "t": "Workshop post",
    "c": "The “Vui Hội Trăng Rằm” lantern workshop (17h–21h, 03.10–04.10.2025) with a QR code to sign up.",
    "shop": "ysntfb",
    "imgs": [
     "02.jpg"
    ],
    "narrow": 1
   },
   {
    "type": "fb",
    "t": "Minigame 1 — “Giải mã Trăng Rằm”",
    "c": "The puzzle post with how to join, how prizes are given and the prizes as one multi-image post, then the winners post.",
    "posts": [
     {
      "shop": "ysntfb",
      "imgs": [
       "03.jpg",
       "04.jpg",
       "05.jpg",
       "06.jpg"
      ],
      "layout": "topw"
     },
     {
      "shop": "ysntfb",
      "imgs": [
       "07.jpg"
      ]
     }
    ]
   },
   {
    "type": "fb",
    "t": "Minigame 2 — “Giải mã mê cung”",
    "c": "The maze game post and the winner announcement as animated video posts. Tap a video for sound.",
    "posts": [
     {
      "shop": "ysntfb",
      "vid": 0,
      "imgs": []
     },
     {
      "shop": "ysntfb",
      "vid": 1,
      "imgs": []
     },
     {
      "shop": "ysntfb",
      "vid": 2,
      "imgs": []
     }
    ]
   },
   {
    "type": "site",
    "t": "Website banner — ysnt.vn",
    "c": "The workshop banner (1920 × 750) in the hero slot of ysnt.vn.",
    "desk": "08.jpg"
   },
   {
    "type": "gal",
    "t": "Print — gift vouchers",
    "c": "Gift vouchers for workshop guests, with the QR code and the invitation on the back.",
    "imgs": [
     "10.jpg",
     "11.jpg"
    ],
    "cls": "one"
   }
  ]
 },
 "social-media-assets-day-sales-brands": {
  "blocks": [
   {
    "type": "fb",
    "row": "fbflex",
    "t": "[Daysales] Fanpage Posts",
    "c": "Single and multi-image posts on the Daysales fanpage. Click any image to browse the set.",
    "posts": [
     {
      "shop": "daysales",
      "imgs": [
       "05.jpg"
      ],
      "cap": "Post 5 · KeyOne Men — “Bật vòi đón ngày mới”"
     },
     {
      "shop": "daysales",
      "imgs": [
       "19.jpg",
       "20.jpg",
       "21.jpg",
       "22.jpg"
      ],
      "cap": "Post 1 · MenCode — real customer reviews"
     },
     {
      "shop": "daysales",
      "imgs": [
       "23.jpg"
      ],
      "cap": "Post 8 · Alo Clean — dishwashing liquid"
     }
    ]
   },
   {
    "type": "fb",
    "row": "ttrow",
    "t": "[Daysales] TikTok Photo Posts",
    "c": "Photo carousels on the Daysales TikTok channel — swipe inside a phone, or click an image to see it full size.",
    "posts": [
     {
      "shop": "daysales",
      "imgs": [
       "04.jpg",
       "02.jpg",
       "03.jpg"
      ],
      "cap": "Post 9 · KeyOne Men — AI mood scenes",
      "tt": 1
     },
     {
      "shop": "daysales",
      "imgs": [
       "16.jpg",
       "13.jpg",
       "14.jpg",
       "15.jpg"
      ],
      "cap": "Post 4 · MenCode — “Bí kíp chọn mùi”",
      "tt": 1
     },
     {
      "shop": "daysales",
      "imgs": [
       "09.jpg",
       "10.jpg"
      ],
      "cap": "Post 3 · KeyOne Men — story ads",
      "tt": 1
     },
     {
      "shop": "daysales",
      "imgs": [
       "24.jpg",
       "25.jpg"
      ],
      "tt": 1,
      "cap": "Post 8 · Alo Clean — green tea & lemon"
     }
    ]
   },
   {
    "type": "fb",
    "row": "fbflex",
    "t": "[Khuc Cham Plaza] Fanpage Posts",
    "c": "Single and multi-image posts on the Khúc Chạm Plaza fanpage.",
    "posts": [
     {
      "shop": "kcp",
      "imgs": [
       "17.jpg"
      ],
      "cap": "Post 7 · MenCode — fanpage sale"
     },
     {
      "shop": "kcp",
      "imgs": [
       "26.jpg"
      ],
      "cap": "Post 6 · December livestream deals"
     },
     {
      "shop": "kcp",
      "imgs": [
       "11.jpg"
      ],
      "cap": "Post 10 · KeyOne Men — gift combo"
     },
     {
      "shop": "kcp",
      "imgs": [
       "06.jpg",
       "07.jpg",
       "08.jpg"
      ],
      "cap": "Post 2 · KeyOne Men — shampoo & shower gel 184K"
     },
     {
      "shop": "kcp",
      "imgs": [
       "12.jpg",
       "13.jpg",
       "14.jpg",
       "15.jpg"
      ],
      "layout": "top",
      "cap": "Post 4 · MenCode — “Bí kíp chọn mùi”"
     }
    ]
   },
   {
    "type": "fb",
    "row": "ttrow",
    "t": "[Khuc Cham Plaza] TikTok Photo Posts",
    "c": "Single-photo posts on the Khúc Chạm Plaza TikTok channel.",
    "posts": [
     {
      "shop": "kcp",
      "imgs": [
       "18.jpg"
      ],
      "cap": "Post 7 · MenCode — sale post",
      "tt": 1
     },
     {
      "shop": "kcp",
      "imgs": [
       "27.jpg"
      ],
      "cap": "Post 6 · December livestream deals",
      "tt": 1
     }
    ]
   }
  ]
 },
 "sunhouse": {
  "blocks": [
   {
    "type": "fb",
    "t": "Post 7 · Ceiling fan APF7681G",
    "c": "A four-image post: the tall lifestyle hero — “Gió lành mát dịu, nhẹ gánh chi tiêu” — beside three feature cards for the BLDC motor, the 3D blades and the remote control.",
    "shop": "sunhouse",
    "imgs": [
     "07.jpg",
     "08.jpg",
     "09.jpg",
     "10.jpg"
    ]
   },
   {
    "type": "fb",
    "t": "Post 10 · Stainless-steel pot set SHG826",
    "c": "The same 1 + 3 post for cookware: the 316-stainless “Titanium” hero beside cards for corrosion resistance, even heat and heat resistance.",
    "shop": "sunhouse",
    "imgs": [
     "02.jpg",
     "03.jpg",
     "04.jpg",
     "05.jpg"
    ]
   },
   {
    "type": "fb",
    "t": "Single posts · Fans APF7336W & APF7320GY",
    "c": "One-image posts for a smart ceiling fan and a wall fan, each a lifestyle scene with one headline.",
    "posts": [
     {
      "shop": "sunhouse",
      "imgs": [
       "11.jpg"
      ]
     },
     {
      "shop": "sunhouse",
      "imgs": [
       "12.jpg"
      ]
     }
    ]
   }
  ],
  "industry": "Home appliances"
 },
 "b2b-corporate-gifts-tet-2026": {
  "res": [
   [
    "3×",
    "Shopee revenue in the Tết quarter, Q1/2026 vs Q1/2025"
   ],
   [
    "+64%",
    "average order value in the Tết quarter, Q1/2026 vs Q1/2025"
   ]
  ],
  "resNote": "Store-wide Shopee figures for the Tết season. Tết fell on 29/01 in 2025 and on 17/02 in 2026.",
  "blocks": [
   {
    "type": "fb",
    "row": "fb2",
    "t": "Ad sets on the fanpage",
    "c": "The four ad sets as multi-image sponsored posts from the CTCP Yến Sào Nha Trang fanpage, images in the order of the ad. Click a post to browse all of its images.",
    "posts": [
     {
      "shop": "ysntfb",
      "ad": 1,
      "cta": {
       "h": "Quà Tết Doanh Nghiệp 2026",
       "btn": "Gửi tin nhắn"
      },
      "imgs": [
       "18.jpg",
       "19.jpg",
       "20.jpg",
       "21.jpg",
       "22.jpg",
       "01.jpg"
      ],
      "cap": "Ads 1 · “Chiết khấu lên đến 15%” price cards — one product, one price, one benefit each.",
      "layout": "top"
     },
     {
      "shop": "ysntfb",
      "ad": 1,
      "cta": {
       "h": "Quà Tết Doanh Nghiệp 2026",
       "btn": "Gửi tin nhắn"
      },
      "imgs": [
       "02.jpg",
       "03.jpg",
       "04.jpg",
       "05.jpg",
       "06.jpg"
      ],
      "cap": "Ads 2 · The campaign key visual and gift sets on the red-and-gold festive set.",
      "layout": "top"
     },
     {
      "shop": "ysntfb",
      "ad": 1,
      "cta": {
       "h": "Quà Tết Doanh Nghiệp 2026",
       "btn": "Gửi tin nhắn"
      },
      "imgs": [
       "07.jpg",
       "08.jpg",
       "09.jpg",
       "10.jpg",
       "11.jpg",
       "12.jpg",
       "13.jpg"
      ],
      "cap": "Ads 3 · Health gift sets and refined bird’s nest, with the price of each box.",
      "layout": "top"
     },
     {
      "shop": "ysntfb",
      "ad": 1,
      "cta": {
       "h": "Quà Tết Doanh Nghiệp 2026",
       "btn": "Gửi tin nhắn"
      },
      "imgs": [
       "14.jpg",
       "15.jpg",
       "16.jpg",
       "17.jpg"
      ],
      "cap": "Ads 4 · Corporate gifts and hampers.",
      "layout": "top"
     }
    ]
   }
  ]
 },
 "november-voucher-campaign": {
  "res": [
   [
    "2.1×",
    "Shopee revenue in November vs the first-half 2025 monthly average — the best month of 2025"
   ]
  ],
  "resNote": "Store-wide Shopee figures from the seller statistics."
 },
 "landing-page-co-hoi-hop-tac": {
  "res": [
   [
    "10+",
    "landing pages designed at Yến Sào Nha Trang"
   ]
  ]
 },
 "short-form-video": {
  "res": [
   [
    "1.76% → 2.91%",
    "TikTok Shop conversion rate, 12/2025 → 03/2026"
   ],
   [
    "26%",
    "of TikTok Shop GMV in 03/2026 came from the brand’s own videos"
   ]
  ],
  "resNote": "Store-wide TikTok Shop figures from the seller statistics.",
  "vidC": "Six clips shot with real people and products — tap one to play."
 },
 "daily-weather-forecast-ai-shorts": {
  "industry": "Digital media",
  "res": [
   [
    "45+",
    "AI short videos produced each month at One Solution"
   ]
  ]
 },
 "aun-qa-international-conference-2024": {
  "res": [
   [
    "50+",
    "print pieces for each major event"
   ]
  ]
 },
 "uav-competition-2024": {
  "res": [
   [
    "50+",
    "print pieces for each major event"
   ]
  ]
 },
 "graduation-welcome-k28-posm": {
  "res": [
   [
    "20+",
    "campus events supported in one year"
   ]
  ],
  "galCls": "g2"
 },
 "aura-clinic": {
  "blocks": [
   {
    "type": "gal",
    "t": "Instagram feed posts",
    "c": "Four posts as they appear in the feed — the Cryo + LDM combo, an acne-causes explainer, Pico Fraxel before and after, and the moisturising duo. Click a post to see it full size.",
    "imgs": [
     "ig-01.jpg",
     "ig-02.jpg",
     "ig-03.jpg",
     "ig-04.jpg"
    ],
    "cls": "c4"
   },
   {
    "type": "gal",
    "t": "Skin-care guide & treatment posts",
    "c": "A “Cùng Aura khám da” skin-care guide (oily filaments or blackheads?) and the clinic’s top acne-scar treatments.",
    "imgs": [
     "post-01.jpg",
     "post-02.jpg"
    ],
    "cls": "c2"
   }
  ],
  "industry": "Aesthetic clinic"
 },
 "dnc-body-scrub": {
  "industry": "Body care"
 },
 "dnc-body-scrub-catalogue": {
  "industry": "Body care"
 },
 "print-ads-marble-caffe-unicef": {
  "industry": "Self-initiated"
 },
 "changi-airport-tri-fold-brochure": {
  "industry": "Travel"
 },
 "zalo-mini-app-launch": {
  "blocks": [
   {
    "type": "fb",
    "t": "Launch post",
    "c": "One multi-image post on the CTCP Yến Sào Nha Trang fanpage: the tall launch hero with three square benefit cards beside it, laid out the way Facebook shows a 1 + 3 post.",
    "shop": "ysntfb",
    "imgs": [
     "02.jpg",
     "03.jpg",
     "04.jpg",
     "05.jpg"
    ]
   },
   {
    "type": "zmini",
    "t": "Zalo banner",
    "c": "The launch hero recomposed at 16:9 for Zalo, with the 20% first-order offer and the volume discount as buttons — shown in the hero slot of the CTCP Yến Sào Nha Trang Zalo Mini App home screen. Click the banner to see it full size.",
    "banner": "01.jpg",
    "cap": "Zalo Mini App · home banner"
   }
  ]
 },
 "nest-art-paradise": {
  "blocks": [
   {
    "type": "qrflow",
    "t": "[Nha Trang Prince Hotel] Partner Standees & Landing Page",
    "c": "A print standee (0.8 × 1.8 m) and a digital standee in the hotel lobby offer guests 15% at Nest Art Paradise and Nest Art Café. The QR code opens a landing page on the phone, where guests leave a name and phone number to claim the voucher.",
    "imgs": [
     "05.jpg",
     "06.jpg"
    ],
    "labels": [
     "Print standee · 0.8 × 1.8 m",
     "Digital standee · 2218 × 3943 px"
    ],
    "phone": "10.jpg",
    "url": "paradise.nestart.vn/ntph",
    "phoneLabel": "Landing page · opened from the QR code"
   },
   {
    "type": "gal",
    "t": "QR audio-guide posters",
    "c": "One A4 poster per stop of the showroom tour; the QR code opens an audio guide in five languages.",
    "imgs": [
     "01.jpg",
     "02.jpg",
     "03.jpg",
     "04.jpg"
    ],
    "cls": "c4"
   },
   {
    "type": "gal",
    "t": "Menu & offer posts",
    "c": "The signature “Yến chưng dừa Ninh Đa” set, the Sweet Afternoon Tea and a five-days-left voucher reminder.",
    "imgs": [
     "07.jpg",
     "08.jpg",
     "09.jpg"
    ]
   }
  ],
  "industry": "Bird’s-nest showroom & café"
 },
 "dai-tiec-yen-combo-sale": {
  "blocks": [
   {
    "type": "fb",
    "t": "Facebook multi-image post",
    "c": "The hero post and seven combo cards as one multi-image post on the CTCP Yến Sào Nha Trang fanpage. Click any image to browse all eight.",
    "shop": "ysntfb",
    "layout": "top",
    "imgs": [
     "01.jpg",
     "02.jpg",
     "03.jpg",
     "04.jpg",
     "05.jpg",
     "06.jpg",
     "07.jpg",
     "08.jpg"
    ]
   }
  ]
 },
 "women-s-day-20-10-chieu-nang-len-deal": {
  "blocks": [
   {
    "type": "fb",
    "t": "Minigame video — single post",
    "c": "The 20.10 minigame clip as a looping, GIF-style post on the CTCP Yến Sào Nha Trang fanpage.",
    "shop": "ysntfb",
    "vid": 0,
    "imgs": [],
    "narrow": 1,
    "gif": 1
   },
   {
    "type": "fb",
    "t": "Facebook posts",
    "c": "A multi-image post (one tall image and two squares) and the single post “Yến ngọt trao nàng, yêu thương ngập tràn” on the CTCP Yến Sào Nha Trang fanpage.",
    "posts": [
     {
      "shop": "ysntfb",
      "imgs": [
       "02.jpg",
       "01.jpg",
       "03.jpg"
      ]
     },
     {
      "shop": "ysntfb",
      "imgs": [
       "09.jpg"
      ]
     }
    ]
   },
   {
    "type": "app",
    "t": "Shopee store decoration",
    "c": "The 2000 × 1000 shop banner and the square banner in the Yến Sào Nha Trang Official store on Shopee.",
    "phones": [
     {
      "shop": "ysntoff",
      "label": "Shopee app · shop page",
      "mark": 1,
      "body": [
       {
        "img": "06.jpg"
       },
       {
        "sec": "Tháng của nàng · Ưu đãi 20.10"
       },
       {
        "img": "04.jpg"
       }
      ]
     }
    ]
   },
   {
    "type": "site",
    "t": "Website banners — ysnt.vn",
    "c": "The desktop (1920 × 750) and mobile (767 × 850) banners in the hero slot of ysnt.vn.",
    "desk": "05.jpg",
    "mob": "07.jpg"
   },
   {
    "type": "site",
    "t": "Website pop-up",
    "c": "The 20.10 pop-up as visitors see it when they open ysnt.vn.",
    "desk": "05.jpg",
    "popup": "08.webp"
   }
  ],
  "industry": "Bird’s-nest foods & gifting"
 },
 "motion-videos-yen-sao-nha-trang": {
  "vidC": "Five motion-graphic clips and one AI-generated teaser — tap one to play."
 },
 "short-form-video-shopmi-app": {
  "vidC": "Three hands-on product reviews — tap one to play."
 },
 "motion-videos-shopmi-app": {
  "vidC": "Two campaign teasers and an app tutorial — tap one to play."
 },
 "mid-autumn-2026-don-ngay-thu-ve": {
  "blocks": [
   {
    "type": "gal",
    "t": "Key visual · one version per brand",
    "c": "The same moonlit scene in three brand versions.",
    "imgs": [
     "06.jpg",
     "07.jpg",
     "08.jpg"
    ]
   },
   {
    "type": "fb",
    "t": "Product & offer posts",
    "c": "The key visual, the “X3 ưu đãi” offers and the two KeyOne Men shower-gel price posts as one multi-image post on the Daysales fanpage.",
    "shop": "daysales",
    "imgs": [
     "02.jpg",
     "03.jpg",
     "04.jpg",
     "05.jpg"
    ]
   }
  ]
 },
 "shopee-summer-sales-2026": {
  "blocks": [
   {
    "type": "app",
    "t": "Summer sale takeovers",
    "c": "The whole Shopee store redressed for the May and June 2026 sales in a fresh summer blue — vouchers first, then the sale windows and the flash-sale combo shelf. Scroll inside each phone, or tap the page to read it full length.",
    "phones": [
     {
      "shop": "ysnt",
      "label": "May 2026 — “Săn mã liền tay”",
      "mark": 1,
      "body": [
       {
        "img": "13.jpg",
        "tall": 1
       }
      ]
     },
     {
      "shop": "ysnt",
      "label": "June 2026 — “Deal sale rộn ràng”",
      "mark": 1,
      "body": [
       {
        "img": "14.jpg",
        "tall": 1
       }
      ]
     }
    ]
   },
   {
    "type": "flow",
    "t": "Store sections",
    "c": "Each takeover is stacked from sections — hero with vouchers, sale windows, flash-sale shelf, combo cards — so one block can change without redrawing the page.",
    "imgs": [
     "15.jpg",
     "16.jpg",
     "17.jpg",
     "18.jpg",
     "19.jpg"
    ]
   },
   {
    "type": "fb",
    "t": "May — fanpage posts & motion ad",
    "c": "The May sale carried beyond Shopee, as posts on the CTCP Yến Sào Nha Trang fanpage: the Flash Sale post, the 14–15 mid-month post and a 30-second motion ad for the end-of-month sale.",
    "posts": [
     {
      "shop": "ysntfb",
      "imgs": [
       "20.jpg"
      ],
      "cap": "Flash Sale “Bùng nổ” — combo shelf"
     },
     {
      "shop": "ysntfb",
      "imgs": [
       "21.jpg"
      ],
      "cap": "Mid-month sale · 14–15 May"
     },
     {
      "shop": "ysntfb",
      "vid": 0,
      "imgs": [],
      "cap": "End-of-month sale · 30-second motion ad"
     }
    ]
   },
   {
    "type": "fb",
    "t": "June — fanpage posts",
    "c": "Three posts for June on the CTCP Yến Sào Nha Trang fanpage.",
    "posts": [
     {
      "shop": "ysntfb",
      "imgs": [
       "22.jpg"
      ],
      "cap": "“Deal sale rộn ràng” · 6.6 · 15.6 · 25.6"
     },
     {
      "shop": "ysntfb",
      "imgs": [
       "23.jpg"
      ],
      "cap": "06.06 double-day sale"
     },
     {
      "shop": "ysntfb",
      "imgs": [
       "24.jpg"
      ],
      "cap": "Mid-month sale · 14–16 June"
     }
    ]
   },
   {
    "type": "fb",
    "row": "mixrow",
    "t": "Mid-June add-on — Combo 12 lọ",
    "c": "A promotion added in mid-June 2026 for 12-jar bird’s-nest combos, carried across channels: live in the Shopee app, the animated banner as a video post on the CTCP Yến Sào Nha Trang fanpage, and a Zalo OA broadcast to followers.",
    "posts": [
     {
      "shot": "27.jpg",
      "cap": "Shopee · live in the app"
     },
     {
      "shop": "ysntfb",
      "vid": 1,
      "imgs": [],
      "cap": "Fanpage · video post"
     },
     {
      "zalo": 1,
      "shop": "ysntfb",
      "img": "26.jpg",
      "clock": "10:00",
      "date": "09:59 10/06/2026",
      "title": "🔥 ƯU ĐÃI ĐẶC BIỆT - MUA COMBO 6 LỌ YẾN CHỈ VỚI GIÁ 135K 🔥",
      "lines": [
       "👉 Dinh dưỡng tiện lợi - Chăm sóc sức khỏe cả nhà mỗi ngày",
       "Từ 10/6 - 20/6, CTCP Yến Sào Nha Trang triển khai chương trình tri ân đặc biệt dành riêng cho combo 12 lọ tổ yến thật chưng sẵn (2,5g và 3,5g yến tươi) - giải pháp dinh dưỡng tiện lợi cho cả gia đình."
      ],
      "views": 22,
      "cap": "Zalo OA · broadcast message"
     }
    ]
   },
   {
    "type": "site",
    "t": "Mid-June add-on — website banner",
    "c": "The same offer as the desktop banner on ysnt.vn.",
    "desk": "25.jpg"
   }
  ]
 }
};
function liveMock(p) {
  const shots = [].concat((p.gallery || []).map(src => ({ src })), (p.videos || []).slice(0, 2).map(v => ({ src: v.poster, video: v.src })));
  const ui = `<span class="lvui" aria-hidden="true">
      <span class="lvtop"><span class="lvav"></span><span class="lvname">Daysales Official</span><span class="lvlive">LIVE</span><span class="lvx"><i class="fas fa-eye"></i> <i class="lvsk" style="width:22px"></i></span></span>
      <span class="lvcom">${[64, 88, 52, 76].map(w => `<span><i class="lvdot"></i><i class="lvsk" style="width:${w}%"></i></span>`).join('')}</span>
      <span class="lvpin"><img src="img/work/os-shopee-thumbnails/02.jpg" alt=""><span>KeyOne Men<br><b>Nano Bạc</b></span><em>Buy</em></span>
      <span class="lvbar"><span class="lvin">Comment…</span><i class="fas fa-bag-shopping"></i><i class="fas fa-heart"></i></span>
    </span>
    <span class="lvsafe" aria-hidden="true"><span class="szt">Status & live badge</span><span class="szh">Host zone</span><span class="szc">Comments</span><span class="szr">App buttons & cart</span></span>`;
  return `<div class="lvwrap">
    <button type="button" class="lvtoggle" aria-pressed="false"><i class="fas fa-border-all"></i><span>Show safe zones</span></button>
    <div class="lvrow">${shots.map(s => `<figure class="lvphone">${s.video
      ? `<video src="${s.video}" poster="${s.src}" muted loop playsinline preload="none" data-lvplay></video>`
      : `<img src="${s.src}" alt="${p.title} — livestream background" loading="lazy">`}${ui}</figure>`).join('')}</div>
  </div>`;
}
document.addEventListener('click', e => {
  const t = e.target.closest('.lvtoggle');
  if (!t) return;
  const w = t.closest('.lvwrap'), on = !w.classList.contains('sz');
  w.classList.toggle('sz', on); t.setAttribute('aria-pressed', on); t.querySelector('span').textContent = on ? 'Hide safe zones' : 'Show safe zones';
});
/* v42: Shopee mock-up behaviour — carousels slide every 3.5 s (not with reduced motion, paused on hover / touch),
   dots follow the scroll; the web-shop mock filters its sections from Danh Mục, the nav row or "Xem tất cả". */
const SHP = { timers: [] };
function shpInit(root) {
  SHP.timers.forEach(clearInterval); SHP.timers = [];
  const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.querySelectorAll('[data-shpcar]').forEach(car => {
    const tr = car.querySelector('.shpcartr'), dots = [...car.querySelectorAll('.shpdots i')];
    if (!tr || dots.length < 2) return;
    const cur = () => Math.round(tr.scrollLeft / Math.max(1, tr.clientWidth));
    tr.addEventListener('scroll', () => { const k = cur(); dots.forEach((d, j) => d.classList.toggle('on', j === k)); }, { passive: true });
    let hold = false;
    ['pointerenter', 'touchstart', 'focusin'].forEach(ev => car.addEventListener(ev, () => { hold = true; }, { passive: true }));
    ['pointerleave', 'touchend', 'focusout'].forEach(ev => car.addEventListener(ev, () => { hold = false; }, { passive: true }));
    if (!still) SHP.timers.push(setInterval(() => {
      if (hold || !tr.clientWidth || !document.getElementById('pm').classList.contains('show')) return;
      tr.scrollTo({ left: ((cur() + 1) % dots.length) * tr.clientWidth, behavior: 'smooth' });
    }, 3500));
  });
}
document.addEventListener('click', e => {
  const b = e.target.closest('#pm .shpweb [data-shpc]');
  if (!b) return;
  const w = b.closest('.shpweb'), id = b.dataset.shpc;
  w.querySelectorAll('[data-shpc]').forEach(x => x.classList.toggle('on', x.dataset.shpc === id && !x.closest('.shpwsech')));
  w.querySelectorAll('.shpwsec').forEach(sec => { sec.hidden = id !== 'all' && sec.dataset.c !== id; });
  w.classList.toggle('shpwone', id !== 'all');
  const top = w.getBoundingClientRect().top;
  if (top < 0) w.scrollIntoView({ block: 'start', behavior: 'smooth' });
});
function openProject(i) {
  const n = ORDER.length;
  if (ORDER.indexOf(i) < 0) i = ORDER[0];
  const pos = ORDER.indexOf(i);
  const p = PROJECTS[i], c = CARD(i), g = GRP(i), s = SLUG[i], X = V34X[s] || {};
  const co = COMPANIES.find(x => x.id === p.company) || {};
  const m = document.getElementById('pm');
  fbDestroy();
  lbClose();
  m.dataset.idx = i;
  m.querySelector('.modal-title').innerHTML = `<span class="pmcat">${g.title}</span>${c.h || c.t}`;
  m.querySelector('.pmcount').textContent = `${String(pos + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
  const L = []; const add = (src, alt, tall) => L.push(tall ? { src, alt, tall: 1 } : { src, alt }) - 1;
  const HS = HERO(i), heroLb = add(HS.src, p.alt, HS.r < .5), side = HS.r < 1.2;   // square & vertical heroes sit beside Challenge / Solution
  const pick = names => names.map(nm => (p.gallery || []).find(x => x.endsWith('/' + nm))).filter(Boolean);
  const used = new Set();
  const imgs = (list, label, strip) => `<div class="${strip ? 'pgstrip' : 'pmgal'}">${list.map(im => { used.add(im);
    return `<a href="${im}" data-lb="${add(im, `${c.t} — ${label}`)}"><img src="${im}" alt="${c.t} — ${label}" loading="lazy"></a>`; }).join('')}</div>`;
  const phones = (list, label) => `<div class="pgphones">${list.map(im => { used.add(im);
    return `<a class="pgphone" href="${im}" data-lb="${add(im, `${c.t} — ${label}`)}"><span><img src="${im}" alt="${c.t} — ${label}" loading="lazy"></span></a>`; }).join('')}</div>`;
  const B = [];   // showcase blocks, numbered 01, 02… in this order
  if (p.flipbook) B.push({ t: 'Flip-book', c: 'Every page of the magazine — turn them with a click, a drag or the arrow keys.', h: flipbookHTML(p) });
  if (p.link) B.push({ t: 'Live page', c: 'The first screen of the page as it runs today — open the live page to scroll through all of it.', h: livePreview(p) });
  if (X.live) B.push({ t: 'Livestream screen & safe zones', c: X.live, h: liveMock(p) });
  // v39: long store pages shown in a phone you can scroll inside; the viewer opens them full length
  const longs = X.longs ? { t: X.longs.t, c: X.longs.c, h: `<div class="pgphones pglongs">${pick(X.longs.imgs).map((im, k) => { used.add(im);
    const lab = (X.longs.labels || [])[k] || X.longs.t;
    return `<figure class="pglongf"><a class="pgphone pglong" href="${im}" data-lb="${add(im, `${c.t} — ${lab}`, 1)}"><span><img src="${im}" alt="${c.t} — ${lab}" loading="lazy"></span></a><figcaption>${lab}</figcaption></figure>`; }).join('')}</div>` } : null;
  if (longs) B.push(longs);
  const phonesB = X.phones ? { t: X.phonesT, c: X.phonesC, h: phones(pick(X.phones), X.phonesT) } : null;
  // v40: listings shown as Shopee-style product cards, in clusters (brand → product line); the orange line is the benefit the thumbnail leads with
  const shopB = (X.shop || []).map(sec => ({ t: sec.t, c: sec.c, h: `<div class="pgshop">${sec.groups.map(gp => `<div class="spgrp">
      <div class="spbar"><b>${gp.h}</b>${(gp.lines || []).map(l => `<span>${l}</span>`).join('')}<em>${gp.items.length} listing${gp.items.length > 1 ? 's' : ''}</em></div>
      <div class="spgrid">${gp.items.map(itm => { const im = pick([itm.img])[0]; if (!im) return ''; used.add(im);
        return `<a class="spcard" href="${im}" data-lb="${add(im, itm.n)}"><span class="spimg"><img src="${im}" alt="${itm.n}" loading="lazy"></span><span class="spbody"><span class="spname">${itm.n}</span><span class="splead">${itm.lead}</span><span class="sptag">${itm.tag}</span></span></a>`; }).join('')}</div></div>`).join('')}</div>` }));
  shopB.forEach(b => B.push(b));
  if (phonesB && X.phonesFirst) B.push(phonesB);
  const vids = list => `<div class="pmvids${list.length > 4 ? ' c4' : ''}">${list.map(v => `<video src="${v.src}" poster="${v.poster}" controls playsinline preload="none"></video>`).join('')}</div>`;
  const usedV = new Set();   // videos shown inside a flow step are not repeated in the Videos block
  // a step with videos lays its images and videos out in one row of equal height (square posts + 3:4 video)
  const mix = (list, label, vlist, cls, vfirst) => { const A = list.map(im => { used.add(im);
    return `<a href="${im}" data-lb="${add(im, `${c.t} — ${label}`)}"><img src="${im}" alt="${c.t} — ${label}" loading="lazy"></a>`; }).join(''), V = vlist.map(v => `<video src="${v.src}" poster="${v.poster}" controls playsinline preload="none"></video>`).join('');
    return `<div class="pgmix${cls ? ' ' + cls : ''}">${vfirst ? V + A : A + V}</div>`; };
  (X.flow || []).forEach(f => B.push({ t: f.t, c: f.c, h: f.vids ? mix(pick(f.imgs || []), f.t, f.vids.map(k => { usedV.add(k); return p.videos[k]; }).filter(Boolean), f.cls, f.vfirst) : imgs(pick(f.imgs), f.t, f.strip), step: 1 }));
  if (phonesB && !X.phonesFirst) B.push(phonesB);
  /* v42: ordered, typed showcase blocks (X.blocks) — Shopee app / Shopee web shop mock-ups, a Facebook 1 + 3 post,
     a promo row (real screenshot + video + banners), real-screenshot phones, flows and plain galleries. */
  const lbA = (im, label, tall, cls, inner) => `<a${cls ? ` class="${cls}"` : ''} href="${im}" data-lb="${add(im, `${c.t} — ${label}`, tall)}">${inner || `<img src="${im}" alt="${c.t} — ${label}" loading="lazy">`}</a>`;
  const shopHead = S => `<img class="shpav" src="${S.logo}" alt=""><span class="shpnm"><b>${S.name}</b><em><i>Mall</i>Shopee Mall</em></span>`;
  const appPhone = ph => { const S = SHOPS[ph.shop] || {}, lab = ph.label || '';
    const one = (im, tall) => { if (ph.mark) used.add(im); return lbA(im, lab, tall, 'shpimg'); };
    const body = (ph.body || []).map(it => {
      if (it.img) { const im = pick([it.img])[0]; return im ? one(im, it.tall) : ''; }
      if (it.car) { const L2 = pick(it.car); return `<div class="shpcar" data-shpcar><div class="shpcartr">${L2.map(im => one(im)).join('')}</div><div class="shpdots">${L2.map((_, k) => `<i${k ? '' : ' class="on"'}></i>`).join('')}</div></div>`; }
      if (it.grid) return `<div class="shpgrid">${pick(it.grid).map(im => one(im)).join('')}</div>`;
      if (it.sec) return `<div class="shpsec"><b><i class="fas fa-fire"></i>${it.sec}</b><span>Xem thêm <i class="fas fa-chevron-right"></i></span></div>`;
      if (it.skel) return `<div class="shpgrid shpskel" aria-hidden="true">${'<span><i></i><u></u><u></u></span>'.repeat(it.skel)}</div>`;
      return '';
    }).join('');
    return `<figure class="shpf"><div class="shpphone"><div class="shpscr">
      <div class="shpstat" aria-hidden="true"><b>9:41</b><span><i class="fas fa-signal"></i><i class="fas fa-wifi"></i><i class="fas fa-battery-three-quarters"></i></span></div>
      <div class="shptabs" aria-hidden="true"><i class="fas fa-arrow-left"></i><span class="on">Shop</span><span>Sản phẩm</span><span>Danh mục</span><i class="fas fa-magnifying-glass"></i><i class="fas fa-comment-dots"></i><i class="fas fa-ellipsis"></i></div>
      <div class="shpbody"><div class="shpcard" style="--c1:${S.c1};--c2:${S.c2}" aria-hidden="true">${shopHead(S)}<u>+ Theo dõi</u></div>${body}<div class="shpend"></div></div>
      <div class="scue" aria-hidden="true"><span class="scpill"><i class="scmouse"><b></b></i>Scroll to see more<i class="fas fa-chevron-down"></i></span></div><span class="scbar" aria-hidden="true"><i></i></span>
    </div></div>${lab ? `<figcaption>${lab}</figcaption>` : ''}</figure>`; };
  const webShop = w => { const S = SHOPS[w.shop] || {}, all = w.cats.reduce((n, ct) => n + ct.items.length, 0);
    const card = itm => { const im = pick([itm.img])[0]; if (!im) return ''; used.add(im);
      return `<a class="spcard" href="${im}" data-lb="${add(im, itm.n)}"><span class="spimg"><img src="${im}" alt="${itm.n}" loading="lazy"></span><span class="spbody"><span class="spname">${itm.n}</span><span class="splead">${itm.lead}</span><span class="sptag">${itm.tag}</span></span></a>`; };
    return `<div class="shpweb">
      <div class="shpwhead" style="--c1:${S.c1};--c2:${S.c2}"><div class="shpwshop">${shopHead(S)}</div>
        <nav class="shpwnav"><span aria-hidden="true">Dạo</span><button type="button" data-shpc="all" class="on">Tất cả sản phẩm</button>${w.cats.map(ct => `<button type="button" data-shpc="${ct.id}">${ct.short}</button>`).join('')}</nav></div>
      <div class="shpwmain"><aside class="shpwcat"><div class="shpwcath"><i class="fas fa-list-ul"></i>Danh Mục</div>
        <button type="button" data-shpc="all" class="on">Sản Phẩm <em>${all}</em></button>${w.cats.map(ct => `<button type="button" data-shpc="${ct.id}">${ct.h} <em>${ct.items.length}</em></button>`).join('')}</aside>
        <div class="shpwlist"><div class="shpwsort" aria-hidden="true"><span>Sắp xếp theo</span><b>Phổ Biến</b><u>Mới Nhất</u><u>Bán Chạy</u><u class="shpwprice">Giá <i class="fas fa-chevron-down"></i></u><em>1/1</em><u class="shpwpg"><i class="fas fa-chevron-left"></i></u><u class="shpwpg"><i class="fas fa-chevron-right"></i></u></div>
        ${w.cats.map(ct => `<section class="shpwsec" data-c="${ct.id}"><div class="shpwsech"><b>${ct.h}</b><span>${ct.sub}</span><button type="button" data-shpc="${ct.id}">Xem tất cả <i class="fas fa-chevron-right"></i></button></div><div class="spgrid">${ct.items.map(card).join('')}</div></section>`).join('')}
      </div></div></div>`; };
  // v46: more than four images — the fourth shows "+N" like Facebook, the rest stay in the viewer only
  /* v47: a TikTok post — the phone feed with the photo (or a swipeable photo carousel), side actions and the channel name */
  // v50: short-video posts — a video plays muted in the phone; the speaker button turns the sound on
  const vidPhone = (V, lb, cls) => `<div class="${cls}"><video src="${V.src}" poster="${V.poster}" autoplay muted loop playsinline preload="metadata" data-lvplay aria-label="${c.t} — ${lb}"></video><button type="button" class="vsnd" aria-label="Turn the sound on"><i class="fas fa-volume-xmark"></i></button></div>`;
  const ttPost = (f, lb) => { const S = SHOPS[f.shop] || {}, L2 = pick(f.imgs || []); L2.forEach(im => used.add(im));
    const V = f.vid != null ? (p.videos || [])[f.vid] : null; if (V) usedV.add(f.vid);
    const slides = L2.map(im => lbA(im, lb, 0, 'ttsl')).join('');
    return `<div class="ttph"><div class="ttscr">
      ${V ? vidPhone(V, lb, 'ttvid') : L2.length > 1 ? `<div class="shpcar ttcar" data-shpcar><div class="shpcartr">${slides}</div><div class="shpdots ttdots">${L2.map((_, k) => `<i${k ? '' : ' class="on"'}></i>`).join('')}</div></div>` : `<div class="ttcar">${slides}</div>`}
      <div class="tttop" aria-hidden="true"><span>Đang theo dõi</span><b>Dành cho bạn</b><i class="fas fa-magnifying-glass"></i></div>
      <div class="ttside" aria-hidden="true"><span class="ttav"><img src="${S.logo}" alt=""><u><i class="fas fa-plus"></i></u></span><span><i class="fas fa-heart"></i><em>Thích</em></span><span><i class="fas fa-comment-dots"></i><em>Bình luận</em></span><span><i class="fas fa-bookmark"></i><em>Lưu</em></span><span><i class="fas fa-share"></i><em>Chia sẻ</em></span></div>
      <div class="ttcap" aria-hidden="true"><b>${S.name}</b>${f.text ? `<p>${f.text}</p>` : ''}${V ? `<span><i class="fas fa-music"></i>Âm thanh gốc · ${S.name}</span>` : `<span><i class="fas fa-images"></i>Ảnh${L2.length > 1 ? ` · ${L2.length} ảnh` : ''}</span>`}</div>
      <div class="ttnav" aria-hidden="true"><span class="on"><i class="fas fa-house"></i>Trang chủ</span><span><i class="fas fa-user-group"></i>Bạn bè</span><span class="ttplus"><i class="fas fa-plus"></i></span><span><i class="fas fa-inbox"></i>Hộp thư</span><span><i class="fas fa-user"></i>Hồ sơ</span></div>
    </div></div>`; };
  const reelPost = (f, lb) => { const S = SHOPS[f.shop] || {}, V = (p.videos || [])[f.vid]; if (!V) return ''; usedV.add(f.vid);
    return `<div class="ttph rlph"><div class="ttscr rlscr">${vidPhone(V, lb, 'rlvid')}
      <div class="rltop" aria-hidden="true"><i class="fas fa-arrow-left"></i><b>Reels</b><span><i class="fas fa-magnifying-glass"></i><i class="fas fa-camera"></i></span></div>
      <div class="rlside" aria-hidden="true"><span><i class="fas fa-thumbs-up"></i><em>Thích</em></span><span><i class="fas fa-comment"></i><em>Bình luận</em></span><span><i class="fas fa-share"></i><em>Chia sẻ</em></span><span><i class="fas fa-ellipsis"></i></span></div>
      <div class="rlcap" aria-hidden="true"><div class="rlwho"><img src="${S.logo}" alt=""><b>${S.name}</b><u>Theo dõi</u></div>${f.text ? `<p>${f.text}</p>` : ''}<span><i class="fas fa-music"></i>Âm thanh gốc · ${S.name}</span></div>
    </div></div>`; };
  // v50: a Zalo OA broadcast as followers receive it — OA header, send time, a card with the banner, title, text and views
  const zaloPost = (f, lb) => { const S = SHOPS[f.shop] || {}, im = pick([f.img])[0]; if (!im) return ''; used.add(im);
    return `<div class="zlph"><div class="zlscr">
      <div class="zlhd" aria-hidden="true"><div class="zlst"><b>${f.clock || '10:00'}</b><span><i class="fas fa-signal"></i><i class="fas fa-wifi"></i><i class="fas fa-battery-full"></i></span></div>
        <div class="zlbar"><i class="fas fa-chevron-left"></i><span><b>${S.name}<i class="fas fa-circle-check"></i></b><em>Tài khoản OA</em></span><i class="fas fa-phone"></i><i class="fas fa-list-ul"></i></div></div>
      <div class="zlbody"><span class="zldate" aria-hidden="true">${f.date || ''}</span>
        <div class="zlcard"><a class="zlimg" href="${im}" data-lb="${add(im, `${c.t} — ${lb}`)}"><img src="${im}" alt="${c.t} — ${lb}" loading="lazy"></a>
          <div class="zltx" aria-hidden="true"><b>${f.title || ''}</b>${(f.lines || []).map(l => `<p>${l}</p>`).join('')}${f.views ? `<span><i class="fas fa-eye"></i>${f.views} lượt xem</span>` : ''}</div></div></div>
      <div class="zlin" aria-hidden="true"><i class="fas fa-circle-info"></i><i class="fas fa-face-smile"></i><span>Tin nhắn</span><i class="fas fa-ellipsis"></i><i class="fas fa-microphone"></i><i class="fas fa-image"></i></div>
    </div></div>`; };
  const shotPost = (f, lb) => { const im = pick([f.shot])[0]; if (!im) return ''; used.add(im);
    return `<a class="pgphone" href="${im}" data-lb="${add(im, `${c.t} — ${lb}`)}"><span><img src="${im}" alt="${c.t} — ${lb}" loading="lazy"></span></a>`; };
  const fbPost = (f, lab) => { if (f.zalo) return zaloPost(f, lab || f.t); if (f.shot) return shotPost(f, lab || f.t); if (f.reel) return reelPost(f, lab || f.t); if (f.tt) return ttPost(f, lab || f.t); const S = SHOPS[f.shop] || {}, L2 = pick(f.imgs), N = L2.length, more = N > 4 ? N - 4 : 0, lb = lab || f.t;
    L2.forEach(im => used.add(im));
    const V = f.vid != null ? (p.videos || [])[f.vid] : null; if (V) usedV.add(f.vid);
    const cells = V ? `<div class="fbvid"><video src="${V.src}" poster="${V.poster}" autoplay muted loop playsinline preload="metadata" data-lvplay${f.gif ? '' : ' controls'} aria-label="${c.t} — ${lb}"></video>${f.gif ? '<span class="fbgif">GIF</span>' : ''}</div>`
      : L2.map((im, k) => k < 3 || (k === 3 && !more) ? lbA(im, lb) : k === 3 ? lbA(im, lb, 0, 'fbmore', `<img src="${im}" alt="${c.t} — ${lb}" loading="lazy"><b>+${more}</b>`) : lbA(im, lb, 0, 'fbx')).join('');
    return `<div class="fbpost"><div class="fbhd" aria-hidden="true"><img src="${S.logo}" alt=""><span><b>${S.name}</b><em>${f.ad ? 'Được tài trợ' : 'Bài viết'} · <i class="fas fa-earth-asia"></i></em></span><i class="fas fa-ellipsis"></i></div>
      <div class="fbgrid n${V ? 1 : Math.min(N, 4)}${f.layout ? ' ' + f.layout : ''}">${cells}</div>${f.cta ? `
      <div class="fbcta" aria-hidden="true"><span><em>${f.cta.site || S.name}</em><b>${f.cta.h}</b></span><u>${f.cta.btn || 'Tìm hiểu thêm'}</u></div>` : ''}
      <div class="fbft" aria-hidden="true"><span><i class="fas fa-thumbs-up"></i>Thích</span><span><i class="fas fa-comment"></i>Bình luận</span><span><i class="fas fa-share"></i>Chia sẻ</span></div></div>`; };
  /* v46: the client's own website (ysnt.vn) — header, menu and banner slot as on the live site, desktop and mobile */
  const ysLogo = `<span class="yslogo"><img src="img/shop/ysnt-white.png" alt=""><b>CTCP YẾN SÀO NHA TRANG</b></span>`;
  const ysDeal = `<div class="ysdeal" aria-hidden="true"><b><i class="fas fa-circle"></i>Ưu đãi đặc biệt</b><span><u>15<em>Ngày</em></u><u>00<em>Giờ</em></u><u>14<em>Phút</em></u><u>42<em>Giây</em></u></span></div>`;
  const ysDots = `<div class="ysdots" aria-hidden="true"><i class="on"></i><i></i><i></i></div>`;
  const ysSite = bk => {
    const [dk, mb, pp] = ['desk', 'mob', 'popup'].map(k => bk[k] ? pick([bk[k]])[0] : null);
    [dk, mb, pp].forEach(im => im && used.add(im));
    const lab = bk.t;
    const desk = dk ? `<figure class="ysf ysdf"><div class="ysd">
      <div class="ysbr" aria-hidden="true"><i></i><i></i><i></i><span><i class="fas fa-lock"></i>ysnt.vn</span></div>
      <div class="yspg"><div class="yshd" aria-hidden="true">${ysLogo}
        <div class="yssr"><div class="yssearch"><span>Tìm kiếm sản phẩm...</span><u><i class="fas fa-magnifying-glass"></i></u></div>
          <div class="yspol"><span><i class="fas fa-medal"></i>Đảm bảo chất lượng</span><span><i class="fas fa-truck-fast"></i>Miễn phí vận chuyển</span><span><i class="fas fa-box-open"></i>Mở hộp kiểm tra nhận hàng</span></div></div>
        <div class="ysact"><span><i class="fas fa-user"></i><em>Đăng nhập / Đăng ký<b>Tài khoản của tôi</b></em></span><span><i class="fas fa-bag-shopping"></i><em>Giỏ hàng</em></span></div></div>
        <nav class="ysnav" aria-hidden="true"><span>Trang chủ</span><span>Sản phẩm <i class="fas fa-chevron-down"></i></span><span>Cơ hội hợp tác <i class="fas fa-chevron-down"></i></span><span>Về Yến Sào Nha Trang</span><span>Tin tức <i class="fas fa-chevron-down"></i></span><span>Hệ thống cửa hàng</span></nav>
        <div class="ysmain">${pp ? `<img class="ysbn" src="${dk}" alt="" loading="lazy">` : lbA(dk, `${lab} · desktop`, 0, 'ysbn')}${ysDots}</div>${ysDeal}</div>
      ${pp ? `<div class="ysov">${lbA(pp, `${lab} · pop-up`, 0, 'yspop')}<i class="fas fa-xmark" aria-hidden="true"></i></div>` : ''}
    </div><figcaption>${pp ? 'Pop-up · desktop' : 'Desktop · 1920 × 750'}</figcaption></figure>` : '';
    const mob = mb ? `<figure class="ysf ysmf"><div class="ysph"><div class="ysscr">
      <div class="ysmh" aria-hidden="true"><i class="fas fa-bars"></i>${ysLogo}<span><i class="fas fa-user"></i><i class="fas fa-bag-shopping"></i></span></div>
      <div class="ysms" aria-hidden="true"><div><span>Tìm kiếm sản phẩm...</span><i class="fas fa-magnifying-glass"></i></div></div>
      <div class="ysmain">${lbA(mb, `${lab} · mobile`, 0, 'ysbn')}${ysDots}</div>${ysDeal}</div></div><figcaption>Mobile · 767 × 850</figcaption></figure>` : '';
    return `<div class="ysweb${dk && mb ? ' two' : ''}">${desk}${mob}</div>`;
  };
  /* v47: product cards as on ysnt.vn — image, vendor, name, add-to-cart — inside the site's red "Ưu đãi đặc biệt" section */
  const ysProd = bk => {
    const cards = bk.items.map(it => { const im = pick([it.img])[0]; if (!im) return ''; used.add(im);
      return `<a class="yscard" href="${im}" data-lb="${add(im, `${c.t} — ${it.n}`)}"><span class="ysimg"><img src="${im}" alt="${it.n}" loading="lazy"></span><span class="ysvend">${it.v}</span><span class="ysname">${it.n}</span><span class="ysbuy" aria-hidden="true"><u>Thêm vào giỏ</u><i class="fas fa-bag-shopping"></i></span></a>`; }).join('');
    return `<figure class="ysf ysdf ysprodf"><div class="ysd">
      <div class="ysbr" aria-hidden="true"><i></i><i></i><i></i><span><i class="fas fa-lock"></i>ysnt.vn</span></div>
      <div class="yspg"><div class="yshd" aria-hidden="true">${ysLogo}
        <div class="yssr"><div class="yssearch"><span>Tìm kiếm sản phẩm...</span><u><i class="fas fa-magnifying-glass"></i></u></div>
          <div class="yspol"><span><i class="fas fa-medal"></i>Đảm bảo chất lượng</span><span><i class="fas fa-truck-fast"></i>Miễn phí vận chuyển</span><span><i class="fas fa-box-open"></i>Mở hộp kiểm tra nhận hàng</span></div></div>
        <div class="ysact"><span><i class="fas fa-user"></i><em>Đăng nhập / Đăng ký<b>Tài khoản của tôi</b></em></span><span><i class="fas fa-bag-shopping"></i><em>Giỏ hàng</em></span></div></div>
        <nav class="ysnav" aria-hidden="true"><span>Trang chủ</span><span>Sản phẩm <i class="fas fa-chevron-down"></i></span><span>Cơ hội hợp tác <i class="fas fa-chevron-down"></i></span><span>Về Yến Sào Nha Trang</span><span>Tin tức <i class="fas fa-chevron-down"></i></span><span>Hệ thống cửa hàng</span></nav>
        <div class="ysdealsec">${ysDeal.replace('class="ysdeal"', 'class="ysdeal ysdealh"')}<div class="ysgrid">${cards}</div><div class="ysmore" aria-hidden="true"><span>Xem tất cả <i class="fas fa-circle-chevron-right"></i></span></div></div></div>
    </div><figcaption>${bk.cap || 'Website · product cards'}</figcaption></figure>`;
  };
  (X.blocks || []).forEach(bk => {
    let h = '';
    if (bk.type === 'app') {
      const ph = `<div class="pgphones shpphones">${bk.phones.map(appPhone).join('')}</div>`;
      h = bk.side ? `<div class="shpwrap">${ph}<div class="shpside">${pick(bk.side).map(im => { used.add(im); return lbA(im, bk.t); }).join('')}</div></div>` : ph;
    } else if (bk.type === 'web') h = webShop(bk);
    else if (bk.type === 'fb') h = bk.posts ? `<div class="fbrow${bk.row ? ' ' + bk.row : ''}">${bk.posts.map(f => f.cap ? `<figure class="fbfig">${fbPost(f, f.cap)}<figcaption>${f.cap}</figcaption></figure>` : fbPost(f, bk.t)).join('')}</div>` : (bk.narrow ? `<div class="fbnarrow">${fbPost(bk)}</div>` : fbPost(bk));
    else if (bk.type === 'site') h = ysSite(bk);
    else if (bk.type === 'ysprod') h = `<div class="ysweb">${ysProd(bk)}</div>`;
    else if (bk.type === 'fbpage') {   // v46: the fanpage header — cover photo and profile picture as Facebook shows them
      const S = SHOPS[bk.shop] || {}, [cv, av] = pick([bk.cover, bk.avatar]); [cv, av].forEach(im => im && used.add(im));
      h = `<div class="fbpage"><a class="fbcov" href="${cv}" data-lb="${add(cv, `${c.t} — fanpage cover`)}"><img src="${cv}" alt="${c.t} — fanpage cover" loading="lazy"></a>
        <div class="fbpinfo"><a class="fbav" href="${av}" data-lb="${add(av, `${c.t} — fanpage avatar`)}"><img src="${av}" alt="${c.t} — fanpage avatar" loading="lazy"></a>
          <div class="fbpname"><b>${S.name}</b><em>Trang</em></div>
          <span class="fbpbtn" aria-hidden="true"><u><i class="fas fa-thumbs-up"></i>Thích</u><u class="on"><i class="fas fa-comment-dots"></i>Nhắn tin</u></span></div>
        <nav class="fbptabs" aria-hidden="true"><span class="on">Bài viết</span><span>Giới thiệu</span><span>Ảnh</span><span>Video</span></nav></div>`;
    }
    else if (bk.type === 'qrflow') {   // v50: standees → scan the QR → the landing page as it opens on a phone (status bar + browser address bar)
      const st = pick(bk.imgs), ph = pick([bk.phone])[0]; st.forEach(im => used.add(im)); used.add(ph);
      h = `<div class="qrflow">${st.map((im, k) => { const lab = (bk.labels || [])[k] || bk.t; return `<figure class="qrst"><a href="${im}" data-lb="${add(im, `${c.t} — ${lab}`)}"><img src="${im}" alt="${c.t} — ${lab}" loading="lazy"></a><figcaption>${lab}</figcaption></figure>`; }).join('')}
        <div class="qrarrow" aria-hidden="true"><i class="fas fa-qrcode"></i><span>Scan</span><i class="fas fa-arrow-right qrar"></i><i class="fas fa-arrow-down qrad"></i></div>
        <figure class="qrph"><div class="mbph"><div class="mbscr">
          <div class="mbbar" aria-hidden="true"><b>9:41</b><span><i class="fas fa-signal"></i><i class="fas fa-wifi"></i><i class="fas fa-battery-full"></i></span></div>
          <div class="mburl" aria-hidden="true"><i class="fas fa-earth-asia"></i><span>${bk.url}</span><i class="fas fa-rotate-right"></i></div>
          <a class="mbpage" href="${ph}" data-lb="${add(ph, `${c.t} — ${bk.phoneLabel || 'landing page'}`)}"><img src="${ph}" alt="${c.t} — ${bk.phoneLabel || 'landing page'}" loading="lazy"></a>
          <div class="mbhome" aria-hidden="true"><i></i></div></div></div><figcaption>${bk.phoneLabel || ''}</figcaption></figure></div>`;
    }
    else if (bk.type === 'zmini') {   // v50: the brand's Zalo Mini App home screen with the banner in its hero slot
      const im = pick([bk.banner])[0]; used.add(im); const S = SHOPS[bk.shop || 'ysntfb'] || {};
      const cats = [['fa-dove', 'Tổ Yến Tinh Chế'], ['fa-prescription-bottle', 'Tổ Yến Chưng Sẵn'], ['fa-mortar-pestle', 'Tổ Yến Ăn Liền'], ['fa-cubes', 'Sữa Chua Khô'], ['fa-gift', 'Bộ Quà Tặng'], ['fa-ellipsis', 'Tất Cả Sản Phẩm']];
      h = `<div class="zmrow"><figure class="zmf"><div class="zmph"><div class="zmscr">
        <div class="zmst" aria-hidden="true"><b>${bk.clock || '09:41'}</b><span><i class="fas fa-signal"></i><i class="fas fa-wifi"></i><i class="fas fa-battery-full"></i></span></div>
        <div class="zmhd" aria-hidden="true"><span class="zmlogo"><img src="${S.logo}" alt=""><em>CTCP YẾN SÀO NHA TRANG</em></span><b>${S.name}</b><u><i class="fas fa-cart-shopping"></i></u><u><i class="fas fa-comment-dots"></i></u><span class="zmcap"><i class="fas fa-ellipsis"></i><i class="fas fa-xmark"></i></span></div>
        <div class="zmsearch" aria-hidden="true"><i class="fas fa-magnifying-glass"></i>Bạn đang cần gì?</div>
        <div class="zmbody"><a class="zmban" href="${im}" data-lb="${add(im, `${c.t} — ${bk.cap || bk.t}`)}"><img src="${im}" alt="${c.t} — ${bk.cap || bk.t}" loading="lazy"></a>
          <div class="zmcats" aria-hidden="true">${cats.map(([ic, n]) => `<span><i class="fas ${ic}"></i><em>${n}</em></span>`).join('')}</div>
          <div class="zmsec" aria-hidden="true"><b>SẢN PHẨM BÁN CHẠY</b></div>
          <div class="zmgrid" aria-hidden="true">${'<span><i></i><u></u><u></u></span>'.repeat(2)}</div></div>
        <div class="zmfab" aria-hidden="true"><i class="fas fa-phone"></i><i class="fas fa-comment-dots"></i><i class="fas fa-star"></i><i class="fas fa-compress"></i></div>
        <div class="zmnav" aria-hidden="true"><span class="on"><i class="fas fa-house"></i>Trang chủ</span><span><i class="fas fa-table-cells-large"></i>Danh mục</span><span><i class="fas fa-cart-shopping"></i>Giỏ hàng</span><span><i class="fas fa-user-group"></i>ĐDBH</span><span><i class="fas fa-user"></i>Cá nhân</span></div>
      </div></div>${bk.cap ? `<figcaption>${bk.cap}</figcaption>` : ''}</figure></div>`;
    }
    else if (bk.type === 'phones') h = phones(pick(bk.imgs), bk.t);
    else if (bk.type === 'promo') {
      const im = pick([bk.phone])[0]; used.add(im);
      const V2 = (bk.vids || []).map(k => { usedV.add(k); return p.videos[k]; }).filter(Boolean);
      h = `<div class="pgpromo"><figure class="pgpromoph"><a class="pgphone" href="${im}" data-lb="${add(im, `${c.t} — ${bk.phoneLabel || bk.t}`)}"><span><img src="${im}" alt="${c.t} — ${bk.phoneLabel || bk.t}" loading="lazy"></span></a>${bk.phoneLabel ? `<figcaption>${bk.phoneLabel}</figcaption>` : ''}</figure>
        <div class="pgpromor">${V2.map(v => `<video src="${v.src}" poster="${v.poster}" controls playsinline preload="none"></video>`).join('')}${pick(bk.imgs || []).map(im2 => { used.add(im2); return lbA(im2, bk.t); }).join('')}</div></div>`;
    } else if (bk.type === 'flow') h = bk.vids ? mix(pick(bk.imgs || []), bk.t, bk.vids.map(k => { usedV.add(k); return p.videos[k]; }).filter(Boolean), bk.cls, bk.vfirst) : imgs(pick(bk.imgs), bk.t, bk.strip);
    else if (bk.type === 'gal') h = imgs(pick(bk.imgs), bk.t).replace('class="pmgal"', `class="pmgal${bk.cls ? ' ' + bk.cls : ''}"`);
    if (h) B.push({ t: bk.t, c: bk.c, h, step: 1 });
  });
  const bSrc = b => typeof b === 'string' ? b : b.src;
  const nSpot = (p.boards || []).reduce((t, b) => t + ((b.spots || []).length), 0);
  if ((p.boards || []).length) {
    const h = (p.boards || []).map((b, bi) => {
      const k = add(bSrc(b), `${c.t} — board ${bi + 1}`);
      const spots = (b.spots || []).map((sp, si) => {
        const list = [].concat(sp.img); const first = L.length;
        list.forEach((im, j) => add(im, `${c.t} — board ${bi + 1}, design ${si + 1}${list.length > 1 ? '.' + (j + 1) : ''}`));
        return `<a href="${list[0]}" data-lb="${first}" aria-label="View design ${si + 1} on board ${bi + 1}${list.length > 1 ? ` (${list.length} images)` : ''}"><polygon points="${sp.p}"/></a>`;
      }).join('');
      return `<div class="pmbd"><a href="${bSrc(b)}" data-lb="${k}"><img src="${bSrc(b)}" alt="${c.t} — presentation board ${bi + 1}" loading="lazy"></a>${spots ? `<svg class="pmspots" viewBox="0 0 100 100" preserveAspectRatio="none">${spots}</svg>` : ''}</div>`;
    }).join('');
    B.push({ t: X.boardsT || 'Presentation boards', c: X.boardsC || (nSpot ? 'Click any design on a board to see it full size · ← → to browse.' : 'Click a board to see it full size.'), h: `<div class="pmboards">${h}</div>` });
  }
  (p.groups || []).forEach((gr, gi) => B.push({ t: gr.title, c: (X.gcap || {})[gr.title] || (((X.strips || []).includes(gi) ? 'Carousel — ' : '') + `${gr.images.length} visual${gr.images.length > 1 ? 's' : ''}`), h: imgs(gr.images, gr.title, (X.strips || []).includes(gi)) }));
  const vRest = (p.videos || []).filter((v, k) => !usedV.has(k));
  if (vRest.length) B.push({ t: X.vidT || 'Videos', c: X.vidC || `${vRest.length} vertical video${vRest.length > 1 ? 's' : ''} — tap one to play.`, h: vids(vRest) });
  if ((p.youtube || []).length) B.push({ t: 'YouTube Shorts', c: CAN_EMBED ? 'Tap a Short to play it here.' : 'Tap a Short to watch it on YouTube.', h: ytTiles(p) });
  if (p.video) B.push({ t: 'Video', c: '', h: videoEmbed(p.video) });
  const rest = (p.gallery || []).filter(im => !used.has(im));
  if (rest.length) B.push({ t: X.galT || 'Final visuals', c: X.galC || (p.deliverables || []).join(' · '), h: imgs(rest, X.galT || 'visual').replace('class="pmgal"', `class="pmgal${X.galCls ? ' ' + X.galCls : ''}"`) });   // v50: X.galCls = layout class for this gallery
  LB.items = L;
  const role = p.company === 'free' ? `Graphic Designer · ${p.type}` : (X.role || co.role || p.role);
  const meta = [['Role', role], ['Industry', X.industry || INDUSTRY[p.company] || ''], ['Timeline', p.year && p.year !== '—' ? p.year : ''], ['Tools', (p.tools || []).join(', ')]].filter(r => r[1]);
  const sol = [].concat(p.approach || []);
  const R = X.res || [];
  const nextI = ORDER[(pos + 1) % n], prevI = ORDER[(pos - 1 + n) % n];
  m.querySelector('.pgcontent').innerHTML = `
    <header class="pgintro">
      <div class="pmcat">${g.no}. ${g.title}${X.co || co.name ? ` · ${X.co || co.name}` : ''}</div>
      <h2 class="pgtitle">${c.h || c.t}</h2>
      <p class="pmsum">${p.summary}</p>
      <dl class="pgmeta">${meta.map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl>
    </header>
    ${side ? '<div class="pgheros">' : ''}<figure class="pghero ${side ? 'side' : 'wide'}"><a href="${HS.src}" data-lb="${heroLb}" style="--hr:${HS.r}"><img src="${HS.src}" alt="${p.alt}" width="${HS.w}" height="${Math.round(HS.w / HS.r)}" style="--hw:${HS.w}px"></a></figure>
    <section class="pgcs">
      <div class="pgcsb"><h3 class="pgsh">Challenge</h3><p>${p.brief || p.summary}</p></div>
      <div class="pgcsb"><h3 class="pgsh">Solution</h3><ul>${sol.map(x => `<li>${x}</li>`).join('')}</ul>
        ${(p.deliverables || []).length ? `<div class="pgdel">${p.deliverables.map(d => `<span>${d}</span>`).join('')}</div>` : ''}</div>
    </section>${side ? '</div>' : ''}
    ${B.map((b, k) => `<section class="pgblk${b.step ? ' step' : ''}">
      <header class="pgblkhd"><span class="pgno">${String(k + 1).padStart(2, '0')}</span><div><h3>${b.t}</h3>${b.c ? `<p>${b.c}</p>` : ''}</div></header>
      ${b.h}</section>`).join('')}
    ${R.length ? `<section class="pgres"><h3 class="pgsh">Results</h3><div class="pgresg">${R.map(r => `<div class="pgr"><b>${r[0]}</b><span>${r[1]}</span></div>`).join('')}</div>${X.resNote ? `<p class="pgnote">${X.resNote}</p>` : ''}</section>` : ''}`;
  const nx = m.querySelector('.pmnext');
  nx.querySelector('.pmnt span').textContent = CARD(nextI).t;
  const th = nx.querySelector('img'); if (th) { th.src = COVER(nextI); th.style.background = CARD(nextI).tint; }
  m.querySelector('.pgprev').setAttribute('aria-label', 'Previous project: ' + CARD(prevI).t);
  m.querySelector('.pgnext').setAttribute('aria-label', 'Next project: ' + CARD(nextI).t);
  m.querySelector('.modal-body').scrollTop = 0;
  pgRoute(p, i);
  if (p.flipbook && m.classList.contains('show')) requestAnimationFrame(() => fbInit(p));
  lpArm(m);
  scrollCue(m);
  lbLinks(m);
  ytRefreshViews(p);
  shpInit(m);
  // the two animated livestream backgrounds play only while their phone is on screen
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause(); }), { threshold: .3 });
    m.querySelectorAll('video[data-lvplay]').forEach(v => io.observe(v));
  }
}
/* v32: each project page has its own address (#work/<name>) — the browser's Back button returns to the
   portfolio, and a shared link opens that project straight away. */
const pgSlug = slugOf;
const PG = { open: false, pushed: false, popping: false, y: null };
function pgRoute(p) {
  const url = '#work/' + pgSlug(p);
  try {
    if (PG.open) history.replaceState({ pg: 1 }, '', url);
    else { history.pushState({ pg: 1 }, '', url); PG.pushed = true; }
  } catch (e) { /* some hosts do not allow changing the address; the page still works */ }
}
document.addEventListener('DOMContentLoaded', () => {
  const m = document.getElementById('pm');
  if (!m) return;
  const modal = bootstrap.Modal.getOrCreateInstance(m);
  try { history.scrollRestoration = 'manual'; } catch (e) {}
  m.addEventListener('show.bs.modal', () => { PG.y = window.scrollY; setTimeout(() => { PG.open = true; }, 0); });
  m.addEventListener('hide.bs.modal', () => {
    PG.open = false;
    if (PG.popping) { PG.popping = false; return; }
    try {
      if (PG.pushed && history.state && history.state.pg) history.back();
      else history.replaceState(null, '', location.pathname + location.search + '#portfolio');
    } catch (e) {}
    PG.pushed = false;
  });
  // back on the portfolio exactly where the visitor left it
  m.addEventListener('hidden.bs.modal', () => { if (PG.y != null) window.scrollTo({ top: PG.y, behavior: 'instant' }); });
  window.addEventListener('popstate', () => {
    if (m.classList.contains('show') && !(history.state && history.state.pg)) { PG.popping = true; PG.pushed = false; modal.hide(); }
  });
  const deep = /^#work\/(.+)$/.exec(location.hash);
  if (deep) {
    const k = PROJECTS.findIndex(p => pgSlug(p) === decodeURIComponent(deep[1]));
    if (k > -1) { PG.open = true; openProject(k); PG.open = false; modal.show(); }
  }
  document.querySelectorAll('.pfcard[data-idx]').forEach(c =>
    c.addEventListener('click', () => { openProject(+c.dataset.idx); modal.show(); }));
  m.addEventListener('shown.bs.modal', () => fbInit(PROJECTS[+m.dataset.idx]));
  m.addEventListener('hidden.bs.modal', () => { fbDestroy(); lbClose(); m.querySelectorAll('.ytlive iframe').forEach(f => f.remove()); });
  const step = d => { const n = ORDER.length, k = ORDER.indexOf(+m.dataset.idx); openProject(ORDER[(k + d + n) % n]); };
  m.querySelectorAll('.pgprev').forEach(b => b.addEventListener('click', () => step(-1)));
  m.querySelectorAll('.pmnext, .pgnext').forEach(b => b.addEventListener('click', () => step(1)));
  document.addEventListener('keydown', e => {
    if (!m.classList.contains('show')) return;
    if (FB) {   // inside a flip-book the arrow keys turn pages
      if (e.key === 'ArrowLeft') FB.pf.flipPrev();
      if (e.key === 'ArrowRight') FB.pf.flipNext();
      return;
    }
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });
});


/* ======== V31 — keep each card title on one line ========
   Long titles use their "short" name; if a card is still too narrow (portrait covers on phones),
   the title's font shrinks in 0.5px steps down to 13px; past that it ends in "…". */
(function () {
  if (!('ResizeObserver' in window)) return;
  const MIN = 16;
  const fit = h => {
    h.style.fontSize = '';
    if (!h.clientWidth) return;
    let fs = parseFloat(getComputedStyle(h).fontSize);
    while (h.scrollWidth > h.clientWidth + 1 && fs > MIN) { fs -= .5; h.style.fontSize = fs + 'px'; }
  };
  const ro = new ResizeObserver(es => es.forEach(e => fit(e.target)));
  const seen = new WeakSet();   // a WeakSet, so cards rebuilt by a filter are observed too
  const scan = () => document.querySelectorAll('.pfttl').forEach(h => { if (!seen.has(h)) { seen.add(h); ro.observe(h); } });
  new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
  scan();
  if (document.fonts) document.fonts.ready.then(() => document.querySelectorAll('.pfttl').forEach(fit));
})();

/* ======== V34 — Resume menu in the header (two CVs) ======== */
(function () {
  const li = document.querySelector('.nres'); if (!li) return;
  const b = li.querySelector('.nresbtn');
  const set = on => { li.classList.toggle('open', on); b.setAttribute('aria-expanded', on); };
  b.addEventListener('click', e => { e.stopPropagation(); set(!li.classList.contains('open')); });
  document.addEventListener('click', e => { if (!li.contains(e.target)) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
})();
