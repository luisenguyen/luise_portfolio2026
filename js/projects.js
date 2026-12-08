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
  "client": "One Solution · Yen Sao Nha Trang",
  "year": "2025–2026",
  "type": "In-house",
  "tools": [
   "Photoshop",
   "Illustrator",
   "CapCut"
  ],
  "summary": "Vertical studio backgrounds for TikTok shopping livestreams — daily sessions, Mid-Autumn and the 11.11 sale for the Day-Sales brands, plus an earlier background for Yen Sao Nha Trang.",
  "brief": "Hosts stream for hours in front of these backgrounds, so each one has to frame the host and the products, carry the sale message at a glance and still look calm on a phone screen.",
  "approach": [
   "Built 9:16 studio scenes with a clear centre for the host, a product table at the bottom and a screen area for deals.",
   "Changed only the headline and decoration per event — daily deals, \"Đại tiệc siêu sale 11.11\", a lantern-lit Mid-Autumn night — so one set-up serves the whole sales calendar.",
   "Animated the backgrounds with light loops so they feel alive without pulling attention from the host."
  ],
  "deliverables": [
   "9:16 livestream backgrounds",
   "Event variants (daily, Mid-Autumn, 11.11)",
   "Animated previews",
   "Brand bar for KeyOne Men · MenCode · Alo Clean"
  ],
  "img": "img/work/os-livestream/01.jpg",
  "thumb": "img/thumbs/tiktok-livestream-backgrounds.webp",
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
  "client": "One Solution — Day-Sales",
  "year": "2026",
  "type": "In-house",
  "tools": [
   "Photoshop",
   "Illustrator",
   "CapCut"
  ],
  "summary": "A pink gift-box key visual for the Day-Sales Women’s Day sale, rolled out to Shopee, the Fanpage cover, a sale post and two short motion clips.",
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
  "thumb": "img/thumbs/womens-day-20-10-one-day-for-her.webp",
  "ratio": 1,
  "gallery": [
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
  "title": "Day-Sales Shopee Banners",
  "short": "Shopee Banners",
  "company": "os",
  "cat": "E-Commerce",
  "filter": "ecommerce",
  "tags": [
   "Shopee Banner",
   "Key Visual",
   "Voucher"
  ],
  "client": "One Solution — Day-Sales",
  "year": "2026",
  "type": "In-house",
  "tools": [
   "Photoshop",
   "Illustrator"
  ],
  "summary": "Shop banners for the Day-Sales Shopee store, where KeyOne Men, MenCode and Alo Clean share one shelf: store-wide sale visuals, a brand series and a voucher hero.",
  "brief": "Three brands with very different looks sell from one Shopee store. Banners had to show all three together for store-wide sales, and each one alone for brand weeks.",
  "approach": [
   "Built store-wide sale banners (\"Discount 17%\", \"X2 ưu đãi\", \"Ngập tràn deal sốc\") around one line-up of all three brands.",
   "Created a \"Sạch sâu – thơm lâu – chuẩn men\" series with one shared layout, letting each brand bring its own mood: deep navy, volcanic bronze and green hemp.",
   "Designed a voucher hero with the Day-Sales mascot for the exclusive voucher event, plus a desktop adaptation."
  ],
  "deliverables": [
   "Store sale banners (2000×1200, 2000×2000, 1200×2000)",
   "Brand banner series",
   "Voucher key visual",
   "Desktop banner adaptation"
  ],
  "img": "img/work/os-shopee-banners/02.jpg",
  "thumb": "img/thumbs/day-sales-shopee-banners.webp",
  "ratio": 1,
  "gallery": [
   "img/work/os-shopee-banners/01.jpg",
   "img/work/os-shopee-banners/03.jpg",
   "img/work/os-shopee-banners/04.jpg",
   "img/work/os-shopee-banners/05.jpg",
   "img/work/os-shopee-banners/06.jpg",
   "img/work/os-shopee-banners/07.jpg",
   "img/work/os-shopee-banners/08.jpg",
   "img/work/os-shopee-banners/09.jpg",
   "img/work/os-shopee-banners/10.jpg"
  ],
  "videos": [],
  "alt": "Day-Sales Shopee Banners",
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
  "client": "One Solution — Day-Sales",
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
   "Feed, story and TikTok sizes",
   "Product, review and price posts",
   "Livestream deal posts"
  ],
  "img": "img/work/os-social-assets/01.jpg",
  "thumb": "img/thumbs/social-media-assets-day-sales-brands.webp",
  "ratio": 1.4818,
  "groups": [
   {
    "title": "Post 1 · MenCode — real customer reviews",
    "images": [
     "img/work/os-social-assets/19.jpg",
     "img/work/os-social-assets/20.jpg",
     "img/work/os-social-assets/21.jpg",
     "img/work/os-social-assets/22.jpg"
    ]
   },
   {
    "title": "Post 2 · KeyOne Men — shampoo & shower gel 184K",
    "images": [
     "img/work/os-social-assets/06.jpg",
     "img/work/os-social-assets/07.jpg",
     "img/work/os-social-assets/08.jpg"
    ]
   },
   {
    "title": "Post 3 · KeyOne Men — story ads",
    "images": [
     "img/work/os-social-assets/09.jpg",
     "img/work/os-social-assets/10.jpg"
    ]
   },
   {
    "title": "Post 4 · MenCode — “Bí kíp chọn mùi” carousel",
    "images": [
     "img/work/os-social-assets/12.jpg",
     "img/work/os-social-assets/13.jpg",
     "img/work/os-social-assets/14.jpg",
     "img/work/os-social-assets/15.jpg",
     "img/work/os-social-assets/16.jpg"
    ]
   },
   {
    "title": "Post 5 · KeyOne Men — “Bật vòi đón ngày mới”",
    "images": [
     "img/work/os-social-assets/05.jpg"
    ]
   },
   {
    "title": "Post 6 · December livestream deals",
    "images": [
     "img/work/os-social-assets/26.jpg",
     "img/work/os-social-assets/27.jpg"
    ]
   },
   {
    "title": "Post 7 · MenCode — Fanpage & TikTok sale",
    "images": [
     "img/work/os-social-assets/17.jpg",
     "img/work/os-social-assets/18.jpg"
    ]
   },
   {
    "title": "Post 8 · Alo Clean — dishwashing liquid",
    "images": [
     "img/work/os-social-assets/23.jpg",
     "img/work/os-social-assets/24.jpg",
     "img/work/os-social-assets/25.jpg"
    ]
   },
   {
    "title": "Post 9 · KeyOne Men — AI mood scenes",
    "images": [
     "img/work/os-social-assets/02.jpg",
     "img/work/os-social-assets/03.jpg",
     "img/work/os-social-assets/04.jpg"
    ]
   },
   {
    "title": "Post 10 · KeyOne Men — gift combo",
    "images": [
     "img/work/os-social-assets/11.jpg"
    ]
   }
  ],
  "gallery": [],
  "videos": [],
  "alt": "Social Media Assets — Day-Sales Brands",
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
  "client": "One Solution · Yen Sao Nha Trang",
  "year": "2026",
  "type": "In-house",
  "tools": [
   "Generative AI",
   "CapCut"
  ],
  "summary": "Vertical short videos made with generative AI — product reveals, problem-solution clips and a franchise teaser — edited for TikTok and Reels.",
  "brief": "The brands needed a steady flow of short videos without filming each one. AI generation made it possible to test hooks and scenes quickly, as long as the products looked right.",
  "approach": [
   "Wrote hooks around everyday problems: \"Khô xơ, dầu thừa, bết dính\", \"Ám ảnh mùi ẩm mốc?\", \"Đừng rửa chén kiểu này!\".",
   "Generated scenes and product moments with AI video tools, then cut, captioned and paced them in CapCut.",
   "Kept logos, packaging and brand colours consistent from clip to clip."
  ],
  "deliverables": [
   "8 vertical videos (15–43 s)",
   "Hooks & captions",
   "Edits for TikTok / Reels"
  ],
  "img": "img/work/os-ai-video/01.jpg",
  "thumb": "img/thumbs/ai-short-videos.webp",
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
   },
   {
    "src": "video/os-ai-video-08.mp4",
    "poster": "video/os-ai-video-08.jpg"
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
  "thumb": "img/thumbs/daily-weather-forecast-ai-shorts.webp",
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
  "title": "Day-Sales Website Banners",
  "short": "Website Banners",
  "company": "os",
  "cat": "E-Commerce · Web",
  "filter": "ecommerce",
  "tags": [
   "Website Banner",
   "Desktop / Mobile",
   "Banner System"
  ],
  "client": "One Solution — Day-Sales",
  "year": "2026",
  "type": "In-house",
  "tools": [
   "Photoshop",
   "Illustrator"
  ],
  "summary": "A full banner set for the Day-Sales website — main hero, promo banners, strips and a product banner — each built in a desktop and a mobile size.",
  "brief": "The website has fixed banner slots from 1200×400 down to 360×95. Every campaign needed the whole set, and the small mobile sizes still had to be readable.",
  "approach": [
   "Designed the 1200×400 hero first, then re-composed each smaller size instead of just shrinking it, so product and headline stay legible.",
   "Kept the three brands in the same order and colour band across every slot.",
   "Delivered an \"X2 giảm giá\" voucher artboard that was reused across web and social."
  ],
  "deliverables": [
   "Hero banner 1200×400 / 360×120",
   "Promo banners 800×150, 400×150, 360×128",
   "Strip banners 1200×100 / 360×95",
   "Mobile product banner 375×211",
   "Voucher artboard"
  ],
  "img": "img/work/os-website-banners/01.jpg",
  "thumb": "img/thumbs/day-sales-website-banners.webp",
  "ratio": 1.3793,
  "gallery": [
   "img/work/os-website-banners/02.jpg",
   "img/work/os-website-banners/03.jpg",
   "img/work/os-website-banners/04.jpg"
  ],
  "videos": [],
  "alt": "Day-Sales Website Banners",
  "role": "Graphic Designer"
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
  "client": "One Solution — Day-Sales",
  "year": "2026",
  "type": "In-house",
  "tools": [
   "Photoshop",
   "Illustrator"
  ],
  "summary": "Thumbnails for the KeyOne Men, MenCode and Alo Clean listings on Shopee — one system per brand, one clear benefit per image.",
  "brief": "Each brand lists many variants — scents, sizes, formulas and multi-pack cartons — and every listing needed a thumbnail that stands out in search yet stays consistent with its siblings.",
  "approach": [
   "Gave each brand its own template: KeyOne Men's cool studio light, MenCode's warm orange with its hemp illustration, Alo Clean's bright, airy look.",
   "Led every thumbnail with one big benefit — \"Sức mạnh Nano Bạc\", \"X3 sức mạnh sạch sâu\", \"Công nghệ 2X tinh khiết\".",
   "Built carton thumbnails that show pack size and count for Alo Clean's 3.8 L and 1 L multi-packs."
  ],
  "deliverables": [
   "15 product thumbnails (1200×1200)",
   "8 multi-pack carton thumbnails",
   "Per-brand thumbnail templates"
  ],
  "img": "img/work/os-shopee-thumbnails/01.jpg",
  "thumb": "img/thumbs/shopee-product-thumbnails-3-brands.webp",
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
   "img/work/os-shopee-thumbnails/14.jpg",
   "img/work/os-shopee-thumbnails/15.jpg",
   "img/work/os-shopee-thumbnails/16.jpg",
   "img/work/os-shopee-thumbnails/17.jpg",
   "img/work/os-shopee-thumbnails/18.jpg",
   "img/work/os-shopee-thumbnails/19.jpg",
   "img/work/os-shopee-thumbnails/20.jpg",
   "img/work/os-shopee-thumbnails/21.jpg",
   "img/work/os-shopee-thumbnails/22.jpg",
   "img/work/os-shopee-thumbnails/23.jpg",
   "img/work/os-shopee-thumbnails/24.jpg"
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
  "client": "One Solution — Day-Sales",
  "year": "2026",
  "type": "In-house",
  "tools": [
   "Photoshop",
   "Illustrator"
  ],
  "summary": "A blue-and-gold Mid-Autumn campaign for the Day-Sales brands: one \"Đón ngày thu về\" key visual in three brand versions, plus product and offer posts.",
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
  "thumb": "img/thumbs/mid-autumn-2026-don-ngay-thu-ve.webp",
  "ratio": 1.8,
  "groups": [
   {
    "title": "Key visual · one version per brand",
    "images": [
     "img/work/os-trung-thu-2026/06.jpg",
     "img/work/os-trung-thu-2026/07.jpg",
     "img/work/os-trung-thu-2026/08.jpg"
    ]
   },
   {
    "title": "Product & offer posts",
    "images": [
     "img/work/os-trung-thu-2026/02.jpg",
     "img/work/os-trung-thu-2026/03.jpg",
     "img/work/os-trung-thu-2026/04.jpg",
     "img/work/os-trung-thu-2026/05.jpg"
    ]
   }
  ],
  "gallery": [],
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
  "thumb": "img/thumbs/b2b-corporate-gifts-tet-2026.webp",
  "ratio": 1.2003,
  "gallery": [],
  "videos": [],
  "alt": "B2B Corporate Gifts — Tết 2026",
  "role": "Graphic Designer",
  "groups": [
   {
    "title": "Ads 1",
    "images": [
     "img/work/ysnt-b2b-tet-2026/18.jpg",
     "img/work/ysnt-b2b-tet-2026/19.jpg",
     "img/work/ysnt-b2b-tet-2026/20.jpg",
     "img/work/ysnt-b2b-tet-2026/21.jpg",
     "img/work/ysnt-b2b-tet-2026/22.jpg",
     "img/work/ysnt-b2b-tet-2026/01.jpg"
    ]
   },
   {
    "title": "Ads 2",
    "images": [
     "img/work/ysnt-b2b-tet-2026/02.jpg",
     "img/work/ysnt-b2b-tet-2026/03.jpg",
     "img/work/ysnt-b2b-tet-2026/04.jpg",
     "img/work/ysnt-b2b-tet-2026/05.jpg",
     "img/work/ysnt-b2b-tet-2026/06.jpg"
    ]
   },
   {
    "title": "Ads 3",
    "images": [
     "img/work/ysnt-b2b-tet-2026/07.jpg",
     "img/work/ysnt-b2b-tet-2026/08.jpg",
     "img/work/ysnt-b2b-tet-2026/09.jpg",
     "img/work/ysnt-b2b-tet-2026/10.jpg",
     "img/work/ysnt-b2b-tet-2026/11.jpg",
     "img/work/ysnt-b2b-tet-2026/12.jpg",
     "img/work/ysnt-b2b-tet-2026/13.jpg"
    ]
   },
   {
    "title": "Ads 4",
    "images": [
     "img/work/ysnt-b2b-tet-2026/14.jpg",
     "img/work/ysnt-b2b-tet-2026/15.jpg",
     "img/work/ysnt-b2b-tet-2026/16.jpg",
     "img/work/ysnt-b2b-tet-2026/17.jpg"
    ]
   }
  ]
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
  "thumb": "img/thumbs/mid-autumn-2025-vui-hoi-trang-ram.webp",
  "ratio": 1,
  "gallery": [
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
  "thumb": "img/thumbs/christmas-2025-don-tuyet-dau-mua.webp",
  "ratio": 1,
  "gallery": [
   "img/work/ysnt-christmas-2025/02.jpg",
   "img/work/ysnt-christmas-2025/03.jpg",
   "img/work/ysnt-christmas-2025/04.jpg",
   "img/work/ysnt-christmas-2025/05.jpg",
   "img/work/ysnt-christmas-2025/06.jpg",
   "img/work/ysnt-christmas-2025/07.jpg",
   "img/work/ysnt-christmas-2025/08.jpg",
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
  "summary": "Banners and sections for the official Shopee store — category tiles, flash sale, vouchers, best-sellers and monthly sale events.",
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
  "thumb": "img/thumbs/shopee-store-design.webp",
  "ratio": 0.75,
  "gallery": [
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
  "title": "Short-Form Video",
  "company": "ysnt",
  "cat": "Video",
  "filter": "video",
  "featured": true,
  "tags": [
   "TikTok",
   "Reels",
   "Product Video"
  ],
  "client": "Yen Sao Nha Trang JSC",
  "year": "2025",
  "type": "In-house",
  "tools": [
   "CapCut",
   "Premiere Pro",
   "Generative AI"
  ],
  "summary": "Vertical videos for TikTok and Fanpage: product launches, combo promotions, sale countdowns and UGC-style clips.",
  "brief": "The shop needed a steady flow of short videos to support every sale and product launch on TikTok and Fanpage.",
  "approach": [
   "Mixed formats: motion-graphic sale teasers (Black Friday, mid-month sale), product-launch clips (Yến Nguyệt, Đoàn Viên sets) and casual UGC-style edits.",
   "Hooked viewers in the first seconds with the offer or product, then kept text short and readable on mobile.",
   "Exported in 9:16 for TikTok and Reels."
  ],
  "deliverables": [
   "11 vertical videos",
   "Sale teasers",
   "Product launch clips",
   "UGC-style edits"
  ],
  "img": "video/ysnt-short-video-01.jpg",
  "thumb": "img/thumbs/short-form-video.webp",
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
  "thumb": "img/thumbs/landing-page-bo-qua-tang-tet-2026.webp",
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
  "thumb": "img/thumbs/landing-page-dat-banh-trung-thu.webp",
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
  "thumb": "img/thumbs/landing-page-co-hoi-hop-tac.webp",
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
  "thumb": "img/thumbs/womens-day-20-10-chieu-nang-len-deal.webp",
  "ratio": 1,
  "gallery": [
   "img/work/ysnt-thang-cua-nang/01.jpg",
   "img/work/ysnt-thang-cua-nang/02.jpg",
   "img/work/ysnt-thang-cua-nang/03.jpg",
   "img/work/ysnt-thang-cua-nang/04.jpg",
   "img/work/ysnt-thang-cua-nang/05.jpg",
   "img/work/ysnt-thang-cua-nang/06.jpg",
   "img/work/ysnt-thang-cua-nang/07.jpg",
   "img/work/ysnt-thang-cua-nang/08.jpg",
   "img/work/ysnt-thang-cua-nang/10.jpg"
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
  "title": "\"Bản Sắc Việt\" Deal Thumbnails",
  "short": "Bản Sắc Việt Deals",
  "company": "ysnt",
  "cat": "E-Commerce Visuals",
  "filter": "ecommerce",
  "tags": [
   "Product Thumbnails",
   "Combo Deals"
  ],
  "client": "Yen Sao Nha Trang JSC",
  "year": "2025",
  "type": "In-house",
  "tools": [
   "Photoshop"
  ],
  "summary": "A set of 11 product thumbnails for combo deals, built on one template so prices and quantities compare at a glance.",
  "brief": "Each combo needed a thumbnail that showed the products, quantity, original price and deal price clearly in a small square.",
  "approach": [
   "Built a single template: combo name on top, price block in the middle, products and gift below.",
   "Used the warm orange-red theme of the campaign across all 11 thumbnails.",
   "Kept quantity badges and gift tags in the same position on every thumbnail."
  ],
  "deliverables": [
   "11 product thumbnails",
   "Thumbnail template"
  ],
  "img": "img/work/ysnt-ban-sac-viet/01.jpg",
  "thumb": "img/thumbs/ban-sac-viet-deal-thumbnails.webp",
  "ratio": 1,
  "gallery": [
   "img/work/ysnt-ban-sac-viet/02.jpg",
   "img/work/ysnt-ban-sac-viet/03.jpg",
   "img/work/ysnt-ban-sac-viet/04.jpg",
   "img/work/ysnt-ban-sac-viet/05.jpg",
   "img/work/ysnt-ban-sac-viet/06.jpg",
   "img/work/ysnt-ban-sac-viet/07.jpg",
   "img/work/ysnt-ban-sac-viet/08.jpg",
   "img/work/ysnt-ban-sac-viet/09.jpg",
   "img/work/ysnt-ban-sac-viet/10.jpg",
   "img/work/ysnt-ban-sac-viet/11.jpg"
  ],
  "videos": [],
  "alt": "\"Bản Sắc Việt\" Deal Thumbnails",
  "role": "Graphic Designer"
 },
 {
  "title": "Tết Gift Set Thumbnails",
  "short": "Tết Gift Thumbnails",
  "company": "ysnt",
  "cat": "E-Commerce Visuals",
  "filter": "ecommerce",
  "tags": [
   "Website",
   "Product Thumbnails",
   "Tết"
  ],
  "client": "Yen Sao Nha Trang JSC",
  "year": "2025",
  "type": "In-house",
  "tools": [
   "Photoshop"
  ],
  "summary": "Product thumbnails for the Tết gift-set range on the brand website, each showing the set, price and bonus gifts.",
  "brief": "The website needed a uniform set of Tết product images that made every gift set look premium and showed the free gifts included.",
  "approach": [
   "Designed a festive red stage with blossoms and fireworks as a shared background.",
   "Placed the product name, gift-set photo and bonus gift box in fixed positions for easy comparison.",
   "Checked the thumbnails in the live mobile website."
  ],
  "deliverables": [
   "12 product thumbnails",
   "Mobile website check"
  ],
  "img": "img/work/ysnt-tet-gift-thumbnails/01.jpg",
  "thumb": "img/thumbs/tet-gift-set-thumbnails.webp",
  "ratio": 1,
  "gallery": [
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
   "img/work/ysnt-tet-gift-thumbnails/14.jpg"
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
  "thumb": "img/thumbs/november-voucher-campaign.webp",
  "ratio": 1,
  "gallery": [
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
  "thumb": "img/thumbs/dai-tiec-yen-combo-sale.webp",
  "ratio": 1,
  "gallery": [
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
  "thumb": "img/thumbs/uav-competition-2024.webp",
  "ratio": 1.3333,
  "boards": [
   "img/work/tdtu-uav-2024/board-32.jpg",
   "img/work/tdtu-uav-2024/board-33.jpg",
   "img/work/tdtu-uav-2024/board-34.jpg",
   "img/work/tdtu-uav-2024/board-35.jpg"
  ],
  "gallery": [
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
  "thumb": "img/thumbs/aun-qa-international-conference-2024.webp",
  "ratio": 1.3333,
  "boards": [
   "img/work/tdtu-aun-qa-2024/board-36.jpg",
   "img/work/tdtu-aun-qa-2024/board-37.jpg",
   "img/work/tdtu-aun-qa-2024/board-38.jpg"
  ],
  "gallery": [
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
  "thumb": "img/thumbs/admissions-2025-print-collateral.webp",
  "ratio": 1.3333,
  "boards": [
   "img/work/tdtu-admissions-2025/board-41.jpg",
   "img/work/tdtu-admissions-2025/board-45.jpg"
  ],
  "gallery": [
   "img/work/tdtu-admissions-2025/04.jpg",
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
  "thumb": "img/thumbs/book-magazine-design.webp",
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
  "thumb": "img/thumbs/graduation-welcome-k28-posm.webp",
  "ratio": 1.3333,
  "boards": [
   "img/work/tdtu-graduation-welcome/board-44.jpg",
   "img/work/tdtu-graduation-welcome/board-46.jpg"
  ],
  "gallery": [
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
  "thumb": "img/thumbs/tdtu-discovery-day-games.webp",
  "ratio": 1.3333,
  "boards": [
   "img/work/tdtu-discovery-games/board-40.jpg"
  ],
  "gallery": [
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
  "thumb": "img/thumbs/desk-calendar-tet-2025.webp",
  "ratio": 1.3333,
  "boards": [
   "img/work/tdtu-calendar-tet-2025/board-42.jpg",
   "img/work/tdtu-calendar-tet-2025/board-43.jpg"
  ],
  "gallery": [],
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
  "thumb": "img/thumbs/app-campaign-key-visuals.webp",
  "ratio": 1,
  "boards": [
   {
    "src": "img/work/sm-campaigns/board-15.jpg",
    "spots": [
     {
      "p": "0.00,0.40 27.75,0.40 27.75,100.00 0.00,100.00",
      "img": "img/work/sm-campaigns/v15-1.jpg"
     },
     {
      "p": "27.75,0.40 46.80,0.40 46.80,33.30 27.75,33.30",
      "img": "img/work/sm-campaigns/v15-2.jpg"
     },
     {
      "p": "27.75,33.30 46.80,33.30 46.80,66.70 27.75,66.70",
      "img": "img/work/sm-campaigns/v15-3.jpg"
     },
     {
      "p": "27.75,66.70 46.80,66.70 46.80,100.00 27.75,100.00",
      "img": "img/work/sm-campaigns/v15-4.jpg"
     },
     {
      "p": "48.75,6.33 73.00,6.33 73.00,49.44 48.75,49.44",
      "img": "img/work/sm-campaigns/v15-5.jpg"
     },
     {
      "p": "73.69,6.33 97.94,6.33 97.94,49.44 73.69,49.44",
      "img": "img/work/sm-campaigns/v15-6.jpg"
     },
     {
      "p": "48.75,50.56 73.00,50.56 73.00,93.67 48.75,93.67",
      "img": "img/work/sm-campaigns/v15-7.jpg"
     },
     {
      "p": "73.69,50.56 97.94,50.56 97.94,93.67 73.69,93.67",
      "img": "img/work/sm-campaigns/v15-8.jpg"
     }
    ]
   },
   {
    "src": "img/work/sm-campaigns/board-16.jpg",
    "spots": [
     {
      "p": "5.44,12.44 48.12,12.44 48.12,88.44 5.44,88.44",
      "img": "img/work/sm-campaigns/v16-1.jpg"
     },
     {
      "p": "50.88,12.44 71.31,12.44 71.31,48.67 50.88,48.67",
      "img": "img/work/sm-campaigns/v16-2.jpg"
     },
     {
      "p": "74.25,12.56 94.12,12.56 94.12,47.89 74.25,47.89",
      "img": "img/work/sm-campaigns/v16-3.jpg"
     },
     {
      "p": "51.25,51.89 71.25,51.89 71.25,87.67 51.25,87.67",
      "img": "img/work/sm-campaigns/v16-4.jpg"
     },
     {
      "p": "73.81,51.89 94.31,51.89 94.31,88.44 73.81,88.44",
      "img": "img/work/sm-campaigns/v16-5.jpg"
     }
    ]
   },
   {
    "src": "img/work/sm-mung-dai-le/board-24.jpg",
    "spots": [
     {
      "p": "16.25,4.94 38.25,4.94 38.25,63.43 16.25,63.43",
      "img": "img/work/sm-campaigns/v24-1.jpg"
     },
     {
      "p": "40.19,4.94 66.31,4.94 66.31,63.43 40.19,63.43",
      "img": "img/work/sm-campaigns/v24-2.jpg"
     },
     {
      "p": "70.25,6.06 92.81,6.06 92.81,63.02 70.25,63.02",
      "img": "img/work/sm-campaigns/v24-3.jpg"
     },
     {
      "p": "16.25,65.94 37.00,65.94 37.00,88.42 16.25,88.42",
      "img": "img/work/sm-campaigns/v24-4.jpg"
     },
     {
      "p": "37.50,65.94 64.81,65.94 64.81,88.42 37.50,88.42",
      "img": "img/work/sm-campaigns/v24-5.jpg"
     },
     {
      "p": "65.31,65.94 94.81,65.94 94.81,88.42 65.31,88.42",
      "img": "img/work/sm-campaigns/v24-6.jpg"
     }
    ]
   },
   {
    "src": "img/work/sm-campaigns/board-25.jpg",
    "spots": [
     {
      "p": "0.00,22.67 32.19,22.67 32.19,90.78 0.00,90.78",
      "img": "img/work/sm-campaigns/v25-1.jpg"
     },
     {
      "p": "33.25,22.67 100.00,22.67 100.00,66.22 33.25,66.22",
      "img": "img/work/sm-campaigns/v25-2.jpg"
     },
     {
      "p": "33.12,68.11 66.69,68.11 66.69,90.78 33.12,90.78",
      "img": "img/work/sm-campaigns/v25-3.jpg"
     },
     {
      "p": "67.69,68.11 100.00,68.11 100.00,90.78 67.69,90.78",
      "img": "img/work/sm-campaigns/v25-4.jpg"
     }
    ]
   },
   {
    "src": "img/work/sm-campaigns/board-26.jpg",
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
      "p": "60.94,20.44 91.56,20.44 91.56,77.22 60.94,77.22",
      "img": "img/work/sm-campaigns/v26-2.jpg"
     }
    ]
   },
   {
    "src": "img/work/sm-thang-cua-nang/board-27.jpg",
    "spots": [
     {
      "p": "10.14,0.04 57.48,0.04 57.48,100.00 10.14,100.00",
      "img": "img/work/sm-campaigns/v27-1.jpg"
     },
     {
      "p": "59.68,0.01 100.00,0.01 100.00,71.80 59.68,71.80",
      "img": "img/work/sm-campaigns/v27-2.jpg"
     },
     {
      "p": "59.70,75.71 100.00,75.71 100.00,100.00 59.70,100.00",
      "img": "img/work/sm-campaigns/v27-3.jpg"
     }
    ]
   },
   {
    "src": "img/work/sm-campaigns/board-28.jpg",
    "spots": [
     {
      "p": "1.94,14.67 52.50,14.67 52.50,96.00 1.94,96.00",
      "img": "img/work/sm-campaigns/v28-1.jpg"
     },
     {
      "p": "53.94,27.00 98.06,27.00 98.06,65.67 53.94,65.67",
      "img": "img/work/sm-campaigns/v28-2.jpg"
     },
     {
      "p": "53.94,68.89 98.06,68.89 98.06,96.11 53.94,96.11",
      "img": "img/work/sm-campaigns/v28-3.jpg"
     }
    ]
   },
   {
    "src": "img/work/sm-campaigns/board-29.jpg",
    "spots": [
     {
      "p": "2.81,7.89 51.38,7.89 51.38,92.11 2.81,92.11",
      "img": "img/work/sm-campaigns/v29-1.jpg"
     },
     {
      "p": "52.62,19.56 96.88,19.56 96.88,61.11 52.62,61.11",
      "img": "img/work/sm-campaigns/v29-2.jpg"
     },
     {
      "p": "52.62,63.00 96.88,63.00 96.88,92.11 52.62,92.11",
      "img": "img/work/sm-campaigns/v29-3.jpg"
     }
    ]
   },
   {
    "src": "img/work/sm-campaigns/board-30.jpg",
    "spots": [
     {
      "p": "5.19,25.33 41.06,25.33 41.06,56.33 5.19,56.33",
      "img": "img/work/sm-campaigns/v30-1.jpg"
     },
     {
      "p": "42.19,25.33 94.81,25.33 94.81,56.33 42.19,56.33",
      "img": "img/work/sm-campaigns/v30-2.jpg"
     },
     {
      "p": "5.19,60.67 41.06,60.67 41.06,90.78 5.19,90.78",
      "img": "img/work/sm-campaigns/v30-3.jpg"
     },
     {
      "p": "42.19,60.67 94.81,60.67 94.81,90.78 42.19,90.78",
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
  "thumb": "img/thumbs/product-social-posts.webp",
  "ratio": 1.4995,
  "boards": [
   {
    "src": "img/work/sm-social-posts/board-13.jpg",
    "spots": [
     {
      "p": "13.70,33.84 34.90,33.84 34.90,80.55 13.70,80.55",
      "img": "img/work/sm-social-posts/v13-1.jpg"
     },
     {
      "p": "38.10,31.98 60.90,31.98 60.90,82.16 38.10,82.16",
      "img": "img/work/sm-social-posts/v13-2.jpg"
     },
     {
      "p": "64.10,33.84 85.30,33.84 85.30,80.55 64.10,80.55",
      "img": "img/work/sm-social-posts/v13-3.jpg"
     }
    ]
   },
   {
    "src": "img/work/sm-social-posts/board-14.jpg",
    "spots": [
     {
      "p": "12.20,25.10 34.30,25.10 34.30,64.30 12.20,64.30",
      "img": "img/work/sm-social-posts/v14-1.jpg"
     },
     {
      "p": "37.70,23.60 61.30,23.60 61.30,65.60 37.70,65.60",
      "img": "img/work/sm-social-posts/v14-2.jpg"
     },
     {
      "p": "64.60,25.10 86.70,25.10 86.70,64.30 64.60,64.30",
      "img": "img/work/sm-social-posts/v14-3.jpg"
     }
    ]
   },
   {
    "src": "img/work/sm-social-posts/board-17.jpg",
    "spots": [
     {
      "p": "34.59,15.11 52.39,15.91 48.45,48.48 30.37,46.48",
      "img": "img/work/sm-social-posts/v17-1.jpg"
     },
     {
      "p": "48.10,33.84 64.39,35.20 61.00,63.70 44.84,61.46",
      "img": "img/work/sm-social-posts/v17-2.jpg"
     },
     {
      "p": "24.83,33.05 42.37,34.22 38.07,67.99 20.04,65.70",
      "img": "img/work/sm-social-posts/v17-3.jpg"
     },
     {
      "p": "60.39,39.43 80.47,41.03 77.10,76.96 56.58,74.08",
      "img": "img/work/sm-social-posts/v17-4.jpg"
     }
    ]
   },
   {
    "src": "img/work/sm-social-posts/board-18.jpg",
    "spots": [
     {
      "p": "42.73,36.90 57.35,36.90 57.35,62.84 42.73,62.84",
      "img": "img/work/sm-social-posts/v18-1.jpg"
     },
     {
      "p": "58.25,50.43 72.86,50.43 72.86,76.39 58.25,76.39",
      "img": "img/work/sm-social-posts/v18-2.jpg"
     },
     {
      "p": "27.21,22.55 41.84,22.55 41.84,48.50 27.21,48.50",
      "img": "img/work/sm-social-posts/v18-3.jpg"
     },
     {
      "p": "42.72,64.25 57.35,64.25 57.35,90.20 42.72,90.20",
      "img": "img/work/sm-social-posts/v18-4.jpg"
     },
     {
      "p": "11.58,36.57 26.19,36.57 26.19,62.52 11.58,62.52",
      "img": "img/work/sm-social-posts/v18-5.jpg"
     },
     {
      "p": "42.72,9.57 57.33,9.57 57.33,35.53 42.72,35.53",
      "img": "img/work/sm-social-posts/v18-6.jpg"
     },
     {
      "p": "58.24,22.51 72.86,22.51 72.86,48.47 58.24,48.47",
      "img": "img/work/sm-social-posts/v18-7.jpg"
     },
     {
      "p": "73.80,36.90 88.43,36.90 88.43,62.85 73.80,62.85",
      "img": "img/work/sm-social-posts/v18-8.jpg"
     },
     {
      "p": "27.20,50.44 41.81,50.44 41.81,76.38 27.20,76.38",
      "img": "img/work/sm-social-posts/v18-9.jpg"
     }
    ]
   },
   {
    "src": "img/work/sm-social-posts/board-19.jpg",
    "spots": [
     {
      "p": "27.52,18.18 47.87,18.18 47.87,54.29 27.52,54.29",
      "img": "img/work/sm-social-posts/v19-1.jpg"
     },
     {
      "p": "73.38,54.24 93.73,54.24 93.73,90.41 73.38,90.41",
      "img": "img/work/sm-social-posts/v19-2.jpg"
     },
     {
      "p": "73.39,18.17 93.76,18.17 93.76,54.30 73.39,54.30",
      "img": "img/work/sm-social-posts/v19-3.jpg"
     },
     {
      "p": "7.17,54.26 27.53,54.26 27.53,90.41 7.17,90.41",
      "img": "img/work/sm-social-posts/v19-4.jpg"
     },
     {
      "p": "7.15,18.17 27.51,18.17 27.51,54.30 7.15,54.30",
      "img": "img/work/sm-social-posts/v19-5.jpg"
     },
     {
      "p": "53.06,18.12 73.41,18.12 73.41,54.28 53.06,54.28",
      "img": "img/work/sm-social-posts/v19-6.jpg"
     },
     {
      "p": "27.52,54.27 47.88,54.27 47.88,90.42 27.52,90.42",
      "img": "img/work/sm-social-posts/v19-7.jpg"
     },
     {
      "p": "53.06,54.29 73.41,54.29 73.41,90.43 53.06,90.43",
      "img": "img/work/sm-social-posts/v19-8.jpg"
     }
    ]
   },
   {
    "src": "img/work/sm-social-posts/board-20.jpg",
    "spots": [
     {
      "p": "28.55,59.11 48.64,59.11 48.64,94.82 28.55,94.82",
      "img": "img/work/sm-social-posts/v20-1.jpg"
     },
     {
      "p": "51.33,59.12 71.43,59.12 71.43,94.81 51.33,94.81",
      "img": "img/work/sm-social-posts/v20-2.jpg"
     },
     {
      "p": "51.33,18.07 71.43,18.07 71.43,53.76 51.33,53.76",
      "img": "img/work/sm-social-posts/v20-3.jpg"
     },
     {
      "p": "5.73,59.12 25.84,59.12 25.84,94.81 5.73,94.81",
      "img": "img/work/sm-social-posts/v20-4.jpg"
     },
     {
      "p": "5.72,18.06 25.87,18.06 25.87,53.83 5.72,53.83",
      "img": "img/work/sm-social-posts/v20-5.jpg"
     },
     {
      "p": "28.54,18.04 48.65,18.04 48.65,53.74 28.54,53.74",
      "img": "img/work/sm-social-posts/v20-6.jpg"
     },
     {
      "p": "74.15,18.07 94.24,18.07 94.24,53.76 74.15,53.76",
      "img": "img/work/sm-social-posts/v20-7.jpg"
     },
     {
      "p": "74.00,59.11 94.25,59.11 94.25,95.00 74.00,95.00",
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
  "title": "Short-Form Video — ShopMi App",
  "short": "ShopMi Short Video",
  "company": "sm",
  "cat": "Video",
  "filter": "video",
  "tags": [
   "TikTok / Reels",
   "Motion Graphics",
   "Product Review"
  ],
  "client": "SM E-Commerce Co., Ltd",
  "year": "2023 — 2024",
  "type": "In-house",
  "tools": [
   "CapCut",
   "Premiere Pro"
  ],
  "summary": "Vertical videos for the ShopMi app: campaign teasers, hands-on product reviews and an in-app how-to, cut for TikTok and Reels.",
  "brief": "ShopMi needed short videos to push its app campaigns (refer-a-friend, holiday cashback) and to sell everyday products on TikTok and Reels.",
  "approach": [
   "Campaign teasers in motion graphics, built from the key visuals: \"Rinh iPhone 15 Pro Max siêu hời\" (refer-a-friend) and \"Mừng Đại Lễ — xe máy hoàn tới 100%\".",
   "Hands-on review clips — coffee frother, shoe dryer, kids’ ride-on car — each opening with an everyday hook (\"Giày dính nước bẩn...\", \"Đi làm muộn nhưng vẫn không thể bỏ qua bước này...\") and short captions for each feature.",
   "A screen-recorded tutorial on withdrawing money from the ShopMi wallet to a bank account, with step captions and highlights."
  ],
  "deliverables": [
   "6 vertical videos (16–45 s)",
   "Campaign teasers",
   "Product reviews",
   "App tutorial"
  ],
  "img": "img/work/sm-short-video/01.jpg",
  "thumb": "img/thumbs/sm-short-form-video.webp",
  "ratio": 1.5,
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
   },
   {
    "src": "video/sm-short-video-06.mp4",
    "poster": "video/sm-short-video-06.jpg"
   }
  ],
  "alt": "Short-Form Video — ShopMi App: three vertical video frames (iPhone 15 referral teaser, holiday motorbike cashback, shoe dryer review)",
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
  "summary": "Product posts and carousels for Sunhouse home appliances — ceiling fans, wall fans and stainless-steel cookware.",
  "brief": "Each product post had to explain features (BLDC motor, remote control, 316 stainless steel) in a lifestyle setting.",
  "approach": [
   "Placed products in realistic home and kitchen scenes.",
   "Turned features into separate carousel slides, each with one clear message.",
   "Prepared a grid preview so the client could see the carousel as a whole."
  ],
  "deliverables": [
   "Single posts",
   "2 carousels (4 slides each)",
   "Carousel previews"
  ],
  "img": "img/work/sunhouse/07.jpg",
  "thumb": "img/thumbs/sunhouse.webp",
  "ratio": 0.6669,
  "groups": [
   {
    "title": "Post 7 · Ceiling fan APF7681G",
    "images": [
     "img/work/sunhouse/08.jpg",
     "img/work/sunhouse/09.jpg",
     "img/work/sunhouse/10.jpg",
     "img/work/sunhouse/06.jpg"
    ]
   },
   {
    "title": "Post 10 · Stainless-steel pot set SHG826",
    "images": [
     "img/work/sunhouse/02.jpg",
     "img/work/sunhouse/03.jpg",
     "img/work/sunhouse/04.jpg",
     "img/work/sunhouse/05.jpg",
     "img/work/sunhouse/01.jpg"
    ]
   },
   {
    "title": "Single posts · Fans APF7336W & APF7320GY",
    "images": [
     "img/work/sunhouse/12.jpg",
     "img/work/sunhouse/11.jpg"
    ]
   }
  ],
  "gallery": [],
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
  "thumb": "img/thumbs/dnc-body-scrub.webp",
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
  "thumb": "img/thumbs/aura-clinic.webp",
  "ratio": 1.4995,
  "boards": [
   {
    "src": "img/work/aura-clinic/board-21.jpg",
    "spots": [
     {
      "p": "6.56,30.89 26.56,30.89 26.56,80.22 6.56,80.22",
      "img": "img/work/aura-clinic/v21-1.jpg"
     },
     {
      "p": "29.00,30.89 49.00,30.89 49.00,80.22 29.00,80.22",
      "img": "img/work/aura-clinic/v21-2.jpg"
     },
     {
      "p": "51.50,30.89 71.50,30.89 71.50,80.22 51.50,80.22",
      "img": "img/work/aura-clinic/v21-3.jpg"
     },
     {
      "p": "73.94,30.89 93.94,30.89 93.94,80.22 73.94,80.22",
      "img": "img/work/aura-clinic/v21-4.jpg"
     }
    ]
   },
   {
    "src": "img/work/aura-clinic/board-22.jpg",
    "spots": [
     {
      "p": "5.19,11.22 49.69,11.22 49.69,90.33 5.19,90.33",
      "img": "img/work/aura-clinic/v22-1.jpg"
     },
     {
      "p": "50.56,11.22 95.25,11.22 95.25,90.33 50.56,90.33",
      "img": "img/work/aura-clinic/v22-2.jpg"
     }
    ]
   }
  ],
  "gallery": [],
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
  "thumb": "img/thumbs/dnc-body-scrub-catalogue.webp",
  "ratio": 1.0499,
  "boards": [
   "img/work/dnc-catalogue/board-52.jpg",
   "img/work/dnc-catalogue/board-53.jpg",
   "img/work/dnc-catalogue/board-54.jpg",
   "img/work/dnc-catalogue/board-55.jpg"
  ],
  "gallery": [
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
  "thumb": "img/thumbs/print-ads-marble-caffe-unicef.webp",
  "ratio": 1.3333,
  "boards": [
   "img/work/print-ads/board-50.jpg"
  ],
  "gallery": [
   "img/work/print-ads/03.jpg",
   "img/work/print-ads/04.jpg"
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
  "thumb": "img/thumbs/changi-airport-tri-fold-brochure.webp",
  "ratio": 1.2003,
  "boards": [
   "img/work/changi-brochure/board-56.jpg"
  ],
  "gallery": [
   "img/work/changi-brochure/03.jpg",
   "img/work/changi-brochure/04.jpg"
  ],
  "videos": [],
  "alt": "Changi Airport Tri-fold Brochure",
  "role": "Graphic Designer"
 }
];

/* ---------- Companies (v12) — the Work section's "All" view is grouped by these, in this order ---------- */
const COMPANIES = [
  { id: 'os',   name: 'One Solution',             role: 'Graphic Designer',                                  period: '07/2026 — Present', note: 'Day-Sales brands: KeyOne Men, MenCode, Alo Clean' },
  { id: 'ysnt', name: 'Yen Sao Nha Trang',        role: 'Design & Communications Specialist',                period: '06/2025 — 06/2026', note: 'Shopee, TikTok Shop, Fanpage, Zalo, website' },
  { id: 'tdtu', name: 'Ton Duc Thang University', role: 'Graphic Designer, Communications & PR Office',      period: '05/2024 — 03/2025' },
  { id: 'sm',   name: 'SM E-Commerce',            role: 'Graphic Designer',                                  period: '09/2023 — 03/2024' },
  { id: 'free', name: 'Freelance & Personal',     role: 'Freelance clients, team and school projects',       period: '2023 — 2025' }
];
const PF_LIMIT = 6;          // "All" shows at most this many projects per company; "Show N more" adds the rest
const PF_SPEED = 42;         // v25: each company's row glides sideways on its own, in an endless loop — pixels per second (paused on hover / touch)

/* ---------- Render: one block per company — a header row (name, role, dates) above ONE sliding row of covers (v24) ---------- */
const PF_MIN_RATIO = 0.62;   // very tall covers (e.g. full landing-page screenshots) are capped at ~5:8 and show their top part
(function renderProjects() {
  const root = document.getElementById('pfGrid');
  if (!root) return;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const card = (p, i, k) => `
    <div class="pfi" data-cat="${p.filter}" data-i="${i}">
      <button class="pfcard" data-idx="${i}" aria-label="Open case study: ${p.title}">
        <div class="pfimgbox"><img src="${p.thumb || p.img}" alt="${p.alt}" style="aspect-ratio:${p.ratio ? Math.max(p.ratio, PF_MIN_RATIO) : '4/3'}"${i < 3 ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">
          <div class="pfov"><span>View case study <i class="fas fa-arrow-right"></i></span></div>
          <div class="pfxp"><i class="fas fa-expand-alt"></i></div>
          <div class="pfno">${String(k + 1).padStart(2, '0')}</div>
          ${(p.videos || []).length + (p.youtube || []).length ? `<div class="pfplay"><i class="fas fa-play"></i>${(p.videos || []).length + (p.youtube || []).length}</div>` : ''}
          ${p.link ? '<div class="pfplay pflive"><i class="fas fa-circle"></i>Live</div>' : ''}
          ${p.flipbook ? `<div class="pfplay pfbook"><i class="fas fa-book-open"></i>Flip-book</div>` : ''}
        </div>
        <div class="pfbody">
          <div class="pfcat">${p.cat}</div>
          <h4 class="pfttl" title="${p.title}">${p.short || p.title}</h4>
          <div class="pftags">${p.tags.map(t => `<span class="pftag">${t}</span>`).join('')}</div>
        </div>
      </button>
    </div>`;
  root.innerHTML = COMPANIES.map((c, ci) => {
    const list = PROJECTS.map((p, i) => [p, i]).filter(([p]) => p.company === c.id);
    return `
    <div class="pfco" data-co="${c.id}">
      <header class="pfcohd">
        <div class="pfcoid">
          <div class="pfcoidx">${String(ci + 1).padStart(2, '0')}<span>/${String(COMPANIES.length).padStart(2, '0')}</span></div>
          <h3 class="pfconm">${esc(c.name)}</h3>
        </div>
        <div class="pfcometa">
          <div class="pfcorole">${esc(c.role)}</div>
          <div class="pfcosub"><span><i class="far fa-calendar"></i>${c.period}</span>${c.note ? `<span>${esc(c.note)}</span>` : ''}</div>
        </div>
        <div class="pfcoct"><b data-co-n>${list.length}</b> <span data-co-w>projects</span></div>
      </header>
      <div class="pfcobody">
        <div class="pfcogrid">${list.map(([p, i], k) => card(p, i, k)).join('')}</div>
        <div class="pfcomore" hidden><button type="button" class="bto"><span>Show <b></b> more from ${esc(c.name)}</span><i class="fas fa-arrow-down"></i></button></div>
      </div>
    </div>`;
  }).join('');

  const groups = [...root.querySelectorAll('.pfco')].map(el => ({
    el, grid: el.querySelector('.pfcogrid'), items: [...el.querySelectorAll('.pfi')],
    more: el.querySelector('.pfcomore'), open: false, n: 0
  }));
  const items = groups.flatMap(g => g.items);
  const colCount = w => w < 520 ? 1 : w < 900 ? 2 : 3;   // projects per row, by the width of the company's grid
  // Each row is justified: every card in it gets a width proportional to its cover's ratio, so all covers
  // in a row share one height and every row spans the full width. Ratios are clamped so one very tall or
  // very wide cover doesn't squeeze its neighbours (tall covers show their top part).
  const PF_ROW_MIN = 0.75, PF_ROW_MAX = 1.8;
  const ratioOf = it => {
    const r = PROJECTS[it.dataset.i].ratio || parseFloat(it.dataset.r) || 4 / 3;
    return Math.min(Math.max(r, PF_ROW_MIN), PF_ROW_MAX);
  };

  /* v24: every company is a single-line carousel. All covers in it share one height (--ph) and keep their
     own shape (width = height × ratio); it scrolls sideways (swipe, trackpad, arrows) and moves on by itself. */
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function layoutGroup(g) {
    g.n = colCount(g.grid.clientWidth || root.clientWidth);
    const bin = document.createElement('div');
    bin.className = 'pfbin';
    g.items.forEach(it => bin.appendChild(it));        // cards hidden by the filter / limit stay here
    g.grid.textContent = '';
    const car = document.createElement('div'); car.className = 'pfcar';
    const track = document.createElement('div'); track.className = 'pftrack';
    g.items.filter(it => !it.classList.contains('hide')).forEach(it => {
      const r = ratioOf(it);
      it.style.flex = '';
      it.style.setProperty('--r', r);
      it.querySelector('img').style.aspectRatio = r;
      track.appendChild(it);
    });
    car.appendChild(track);
    car.insertAdjacentHTML('beforeend',
      '<button type="button" class="pfnav prev" aria-label="Previous projects"><i class="fas fa-arrow-left"></i></button>' +
      '<button type="button" class="pfnav next" aria-label="Next projects"><i class="fas fa-arrow-right"></i></button>');
    g.grid.appendChild(car);
    g.grid.appendChild(bin);
    g.track = track; g.car = car;
    car.querySelector('.prev').addEventListener('click', () => { hold(g); step(g, -1); });
    car.querySelector('.next').addEventListener('click', () => { hold(g); step(g, 1); });
    car.addEventListener('mouseenter', () => { g.hover = true; });
    car.addEventListener('mouseleave', () => { g.hover = false; });
    car.addEventListener('focusin', () => { g.focus = true; });
    car.addEventListener('focusout', () => { g.focus = false; });
    ['pointerdown', 'wheel', 'touchstart'].forEach(ev => track.addEventListener(ev, () => hold(g), { passive: true }));
    requestAnimationFrame(() => { navState(g); loopSetup(g); });
  }
  const cardPos = (t, c) => c.offsetLeft - t.firstElementChild.offsetLeft;
  /* v25 endless loop: when a row is longer than the screen, a copy of its cards is added after the last one
     (hidden from screen readers, not reachable with Tab). The row glides left continuously; when it has moved
     by exactly one set of cards it jumps back by that amount, which looks seamless because the copy is identical. */
  function loopSetup(g) {
    const t = g.track;
    if (!t) return;
    t.querySelectorAll('.pfclone').forEach(c => c.remove());
    g.loopW = 0; g.tw = null;
    const real = [...t.children];
    const loop = !reduced && real.length > 1 && t.scrollWidth - t.clientWidth > 2;
    t.classList.toggle('pfloop', loop);
    g.car.classList.toggle('looping', loop);
    if (!loop) return;
    real.forEach(it => {
      const c = it.cloneNode(true);
      c.classList.add('pfclone');
      c.setAttribute('aria-hidden', 'true');
      c.querySelectorAll('button,a').forEach(b => { b.tabIndex = -1; });
      const pc = c.querySelector('.pfcard'); if (pc) pc.removeAttribute('style');   // a copy made before the reveal animation would stay invisible
      t.appendChild(c);
    });
    g.loopW = t.children[real.length].offsetLeft - real[0].offsetLeft;
    g.pos = t.scrollLeft % g.loopW;
  }
  function glide(g, to) {   // smooth move to a position (arrows, "Show more"), done by the frame loop below
    const t = g.track;
    if (!g.loopW) { t.scrollTo({ left: to, behavior: reduced ? 'auto' : 'smooth' }); return; }
    g.pos = t.scrollLeft;
    g.tw = { a: g.pos, b: to, t0: performance.now(), d: 650 };
  }
  function step(g, dir) {
    const t = g.track;
    if (!t || !t.firstElementChild) return;
    const max = t.scrollWidth - t.clientWidth;
    if (max <= 2) return;
    let x = t.scrollLeft;
    if (g.loopW) {   // stay inside the first set so there is always a card on either side
      if (dir < 0 && x < 8) { x += g.loopW; t.scrollLeft = x; }
      if (dir > 0 && x >= g.loopW) { x -= g.loopW; t.scrollLeft = x; }
    }
    const pos = [...t.children].map(c => Math.min(cardPos(t, c), max));
    let to;
    if (dir > 0) to = x >= max - 4 ? 0 : pos.find(p => p > x + 4);          // at the end → back to the start
    else to = x <= 4 ? max : [...pos].reverse().find(p => p < x - 4);         // at the start → to the end
    glide(g, to == null ? 0 : to);
  }
  function hold(g) { g.holdUntil = Date.now() + 8000; }                       // the visitor is browsing: wait a while
  function navState(g) { if (g.car) g.car.classList.toggle('scrollable', g.track.scrollWidth - g.track.clientWidth > 2); }
  window.pfLayout = function () {
    groups.forEach(g => { if (!g.el.hidden) layoutGroup(g); });
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  };

  // Projects without a precomputed ratio get theirs from the image once it loads
  items.forEach(it => {
    if (PROJECTS[it.dataset.i].ratio) return;
    const img = it.querySelector('img');
    img.loading = 'eager';
    const set = () => {
      if (!img.naturalWidth) return;
      it.dataset.r = img.naturalWidth / img.naturalHeight;
      clearTimeout(window._pfT); window._pfT = setTimeout(window.pfLayout, 30);
    };
    img.complete ? set() : img.addEventListener('load', set);
  });

  /* ---------- Filters (v12) ----------
     "All": every company, at most PF_LIMIT projects each in its row (+ a "Show N more" button per company).
     A category: every matching project, still one row per company; companies with none are hidden. */
  const btns = [...document.querySelectorAll('.pfbtn')];
  const empty = document.getElementById('pfEmpty');
  let cur = 'all';

  document.querySelectorAll('[data-toc-count]').forEach(el => {   // v21: Contents rows show how many projects each category has
    const n = items.filter(it => it.dataset.cat.split(' ').includes(el.dataset.tocCount)).length;
    el.textContent = n + (n === 1 ? ' project' : ' projects');
  });
  btns.forEach(b => {   // project count on every filter button
    const f = b.dataset.pf;
    const n = f === 'all' ? items.length : items.filter(it => it.dataset.cat.split(' ').includes(f)).length;
    b.insertAdjacentHTML('beforeend', `<sup>${n}</sup>`);
  });

  window.pfApply = function (f, opts = {}) {
    cur = f || cur;
    const shown = [];
    let total = 0;
    groups.forEach(g => {
      const match = g.items.filter(it => cur === 'all' || it.dataset.cat.split(' ').includes(cur));
      const limit = cur === 'all' && !g.open ? PF_LIMIT : Infinity;
      g.items.forEach(it => {
        const k = match.indexOf(it), show = k > -1 && k < limit;
        const was = !it.classList.contains('hide');
        it.classList.toggle('hide', !show);
        if (show && (!was || opts.animateAll)) shown.push(it);
      });
      const extra = Math.max(0, match.length - limit);
      g.more.hidden = !extra;
      g.more.querySelector('b').textContent = extra;
      g.el.hidden = !match.length;
      g.el.querySelector('[data-co-n]').textContent = match.length;
      g.el.querySelector('[data-co-w]').textContent = match.length === 1 ? 'project' : 'projects';
      total += match.length;
    });
    btns.forEach(b => b.classList.toggle('on', b.dataset.pf === cur));
    window.pfLayout();
    if (window.gsap && shown.length) {
      shown.forEach(it => gsap.set(it.querySelector('.pfcard'), { opacity: 1, y: 0 }));
      gsap.fromTo(shown, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .45, stagger: .04, ease: 'power3.out', clearProps: 'transform' });
    }
    if (empty) empty.hidden = total > 0;
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  };

  btns.forEach(b => b.addEventListener('click', () => window.pfApply(b.dataset.pf, { animateAll: true })));
  // "Show N more": the rest of that company's projects join its row, which then slides to the first new one
  groups.forEach(g => g.more.querySelector('button').addEventListener('click', () => {
    g.open = true; window.pfApply(cur); hold(g);
    const first = g.track && g.track.children[PF_LIMIT];
    if (first) requestAnimationFrame(() => requestAnimationFrame(() => glide(g, cardPos(g.track, first))));
  }));

  // Auto-glide (v25): every company row that is on screen drifts left at PF_SPEED, all the time, in a loop.
  // It pauses while the pointer is over it, while something in it has keyboard focus, and for 8 s after a
  // swipe / wheel / arrow click; it never moves for visitors who ask their system for reduced motion.
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
    const g = groups.find(x => x.el === e.target); if (g) g.inView = e.isIntersecting;
  }), { threshold: .15 }) : null;
  groups.forEach(g => { if (io) io.observe(g.el); else g.inView = true; });
  // a copy of a card has no click handler of its own: open the same project as the original
  root.addEventListener('click', e => {
    const c = e.target.closest('.pfclone .pfcard');
    if (!c) return;
    openProject(+c.dataset.idx);
    bootstrap.Modal.getOrCreateInstance(document.getElementById('pm')).show();
  });
  let last = 0;
  function frame(now) {
    const dt = Math.min(100, now - (last || now)); last = now;
    const ms = Date.now();
    groups.forEach(g => {
      const t = g.track;
      if (!t || !g.loopW) return;
      if (g.tw) {   // a glide in progress (arrow / Show more) runs even under the pointer
        const k = Math.min(1, (now - g.tw.t0) / g.tw.d), e = 1 - Math.pow(1 - k, 3);
        g.pos = g.tw.a + (g.tw.b - g.tw.a) * e;
        if (k >= 1) g.tw = null;
        t.scrollLeft = g.pos;
        return;
      }
      if (g.el.hidden || !g.inView || g.hover || g.focus || document.hidden || ms < (g.holdUntil || 0)) {
        g.pos = t.scrollLeft;   // the visitor may be scrolling it by hand
        return;
      }
      g.pos += PF_SPEED * dt / 1000;
      if (g.pos >= g.loopW) g.pos -= g.loopW;
      t.scrollLeft = g.pos;
    });
    requestAnimationFrame(frame);
  }
  if (!reduced) requestAnimationFrame(frame);

  window.pfApply('all');
  let rT;
  window.addEventListener('resize', () => {
    clearTimeout(rT);
    rT = setTimeout(() => {
      groups.forEach(g => { navState(g); loopSetup(g); });
    }, 150);
  });
})();

/* ---------- Live landing-page preview ----------
   On the real site the page is embedded in a browser frame. Hosts that block embedding
   (e.g. this claude.ai preview) show the cover image with a "Visit live page" button instead. */
const CAN_EMBED = !/claude\.ai|claudeusercontent|anthropic/.test(location.hostname);
function livePreview(p) {
  const host = p.link.replace(/^https?:\/\//, '');
  const frame = CAN_EMBED
    ? `<iframe src="${p.link}" title="${p.title}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`
    : `<img src="${p.img}" alt="${p.alt}">`;
  return `<div class="lpwrap"><div class="lpbar"><i></i><i></i><i></i><span>${host}</span></div><div class="lpview">${frame}</div></div>
    <div class="lpcta"><a class="lpgo" href="${p.link}" target="_blank" rel="noopener"><span>Visit live page</span><i class="fas fa-arrow-up-right-from-square"></i></a></div>`;
}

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
    }).join('')}</div></div>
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
  pf.on('flip', e => { fbLoad(e.data); fbCount(); });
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
function openProject(i) {
  const n = PROJECTS.length;
  i = (i + n) % n;
  const p = PROJECTS[i];
  const m = document.getElementById('pm');
  fbDestroy();
  lbClose();
  m.dataset.idx = i;
  m.querySelector('.modal-title').innerHTML = `<span class="pmcat">${p.cat}</span>${p.title}`;
  m.querySelector('.pmcount').textContent = `${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
  const bSrc = b => typeof b === 'string' ? b : b.src;
  const nSpot = (p.boards || []).reduce((t, b) => t + ((b.spots || []).length), 0);
  const nGrp = (p.groups || []).reduce((t, g) => t + g.images.length, 0);
  const nImg = nSpot + nGrp + (nSpot ? 0 : (p.boards || []).length) + (p.gallery || []).length + ((p.img || '').startsWith('video/') || p.flipbook ? 0 : 1), nVid = (p.videos || []).length, nYt = (p.youtube || []).length;
  // viewer sequence: cover → each board followed by its designs → grouped images → gallery
  const L = []; const add = (src, alt) => L.push({ src, alt }) - 1;
  const heroI = (!p.flipbook && !p.link && !(p.img || '').startsWith('video/')) ? add(p.img, p.alt) : -1;
  const boardsHTML = (p.boards || []).map((b, bi) => {
    const k = add(bSrc(b), `${p.title} — board ${bi + 1}`);
    const spots = (b.spots || []).map((sp, si) => {
      const imgs = [].concat(sp.img); const first = L.length;
      imgs.forEach((im, j) => add(im, `${p.title} — board ${bi + 1}, design ${si + 1}${imgs.length > 1 ? '.' + (j + 1) : ''}`));
      return `<a href="${imgs[0]}" data-lb="${first}" aria-label="View design ${si + 1} on board ${bi + 1}${imgs.length > 1 ? ` (${imgs.length} images)` : ''}"><polygon points="${sp.p}"/></a>`;
    }).join('');
    return `<div class="pmbd"><a href="${bSrc(b)}" data-lb="${k}"><img src="${bSrc(b)}" alt="${p.title} — presentation board ${bi + 1}" loading="lazy"></a>${spots ? `<svg class="pmspots" viewBox="0 0 100 100" preserveAspectRatio="none">${spots}</svg>` : ''}</div>`;
  }).join('');
  const groupsHTML = (p.groups || []).map(g => `<div class="pmgrp"><div class="pmgrpt">${g.title}<span>${g.images.length} visual${g.images.length > 1 ? 's' : ''}</span></div>
    <div class="pmgrpimgs">${g.images.map(im => `<a href="${im}" data-lb="${add(im, `${p.title} — ${g.title}`)}"><img src="${im}" alt="${p.title} — ${g.title}" loading="lazy"></a>`).join('')}</div></div>`).join('');
  const galHTML = (p.gallery || []).map(g => `<a href="${g}" data-lb="${add(g, `${p.title} detail`)}"><img src="${g}" alt="${p.title} detail" loading="lazy"></a>`).join('');
  LB.items = L;
  const nBook = p.flipbook ? p.flipbook.pages.length + '-page flip-book' : '';
  // v24: lean window — one meta line (client · year · tools), no Brief / Approach / Deliverables blocks.
  // Those texts stay in PROJECTS (brief, approach, deliverables) in case they are wanted back.
  const meta = [p.client, p.year, (p.tools || []).join(' · ')].filter(x => x && x !== '—');
  m.querySelector('.modal-body').innerHTML = `
    ${p.flipbook ? flipbookHTML(p) : p.link ? livePreview(p) : (p.img || '').startsWith('video/') ? '' : `<a href="${p.img}" data-lb="${heroI}" class="pmimgwrap"><img class="pmimg" src="${p.img}" alt="${p.alt}"></a>`}
    <div class="pmlean"><p class="pmsum">${p.summary}</p>
      <div class="pmmeta">${meta.map(x => `<span>${x}</span>`).join('')}</div></div>
    ${nSpot ? `<p class="pmhint"><i class="fas fa-hand-pointer"></i>Click a design to enlarge · ← → to browse</p>` : ''}
    ${boardsHTML ? `<div class="pmboards">${boardsHTML}</div>` : ''}
    ${groupsHTML}
    ${(p.videos || []).length ? `<div class="pmvids">${p.videos.map(v => `<video src="${v.src}" poster="${v.poster}" controls playsinline preload="none"></video>`).join('')}</div>` : ''}
    ${ytTiles(p)}
    ${videoEmbed(p.video)}
    ${galHTML ? `<div class="pmgal">${galHTML}</div>` : ''}`;
  const prev = PROJECTS[(i - 1 + n) % n], next = PROJECTS[(i + 1) % n];
  m.querySelector('.pmprev span').textContent = prev.title;
  m.querySelector('.pmnext span').textContent = next.title;
  m.querySelector('.modal-body').scrollTop = 0;
  if (p.flipbook && m.classList.contains('show')) requestAnimationFrame(() => fbInit(p));
  ytRefreshViews(p);
}
document.addEventListener('DOMContentLoaded', () => {
  const m = document.getElementById('pm');
  if (!m) return;
  const modal = bootstrap.Modal.getOrCreateInstance(m);
  document.querySelectorAll('.pfcard[data-idx]').forEach(c =>
    c.addEventListener('click', () => { openProject(+c.dataset.idx); modal.show(); }));
  m.addEventListener('shown.bs.modal', () => fbInit(PROJECTS[+m.dataset.idx]));
  m.addEventListener('hidden.bs.modal', () => { fbDestroy(); lbClose(); m.querySelectorAll('.ytlive iframe').forEach(f => f.remove()); });
  m.querySelector('.pmprev').addEventListener('click', () => openProject(+m.dataset.idx - 1));
  m.querySelector('.pmnext').addEventListener('click', () => openProject(+m.dataset.idx + 1));
  document.addEventListener('keydown', e => {
    if (!m.classList.contains('show')) return;
    if (FB) {   // inside a flip-book the arrow keys turn pages
      if (e.key === 'ArrowLeft') FB.pf.flipPrev();
      if (e.key === 'ArrowRight') FB.pf.flipNext();
      return;
    }
    if (e.key === 'ArrowLeft') openProject(+m.dataset.idx - 1);
    if (e.key === 'ArrowRight') openProject(+m.dataset.idx + 1);
  });
});


/* ======== V31 — keep each card title on one line ========
   Long titles use their "short" name; if a card is still too narrow (portrait covers on phones),
   the title's font shrinks in 0.5px steps down to 13px; past that it ends in "…". */
(function () {
  if (!('ResizeObserver' in window)) return;
  const MIN = 13;
  const fit = h => {
    h.style.fontSize = '';
    if (!h.clientWidth) return;
    let fs = parseFloat(getComputedStyle(h).fontSize);
    while (h.scrollWidth > h.clientWidth + 1 && fs > MIN) { fs -= .5; h.style.fontSize = fs + 'px'; }
  };
  const ro = new ResizeObserver(es => es.forEach(e => fit(e.target)));
  const seen = new WeakSet();   // not a data- attribute: the gliding rows clone cards, and clones must be observed too
  const scan = () => document.querySelectorAll('.pfttl').forEach(h => { if (!seen.has(h)) { seen.add(h); ro.observe(h); } });
  new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
  scan();
  if (document.fonts) document.fonts.ready.then(() => document.querySelectorAll('.pfttl').forEach(fit));
})();
