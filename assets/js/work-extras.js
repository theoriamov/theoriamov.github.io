/* =========================================================
   PÁGINA EM INGLÊS (work.html) — vídeos extras / destaques (aparecem primeiro).
   Para adicionar um vídeo novo, copie uma linha e troque:
   - YouTube:  { tipo: "youtube", id: "ID_DO_VIDEO", titulo: "...", categoria: "..." }
               (o ID é o que vem depois de "watch?v=" ou "youtu.be/")
   - Arquivo:  { tipo: "video", src: "assets/midia/extras/arquivo.mp4", poster: "assets/midia/extras/arquivo-thumb.jpg", vertical: true, titulo: "...", categoria: "..." }
   categoria (7 abas, desde 08/12/2026): reels | ai | youtube | documentary | motion | business | food
   (cortes de podcast = youtube; explainers animados = motion; UGC, moda, eventos, academia = reels;
    imóveis, viagem, carros, anúncio de produto = business). Não criar aba nova com menos de 5 vídeos.
   Para um vídeo aparecer em duas abas sem duplicar: categoria: ["documentary", "youtube"]
   ========================================================= */
const X = "assets/midia/extras/";
const vid = (nome, titulo, categoria, vertical = true) => ({ tipo: "video", src: `${X}${nome}.mp4`, poster: `${X}${nome}-thumb.jpg`, vertical, titulo, categoria });

const WORK_EXTRAS = [
  // ---- Reels & Social ----
  vid("voce-sabia-ocean-facts-short", "Faceless short in Portuguese: 3 ocean facts with word-by-word captions", "reels"),
  vid("before-after-reel-2", "Before and after: raw vs edited talking-head reel", "reels"),
  vid("before-after-reel-4", "Before and after: education brand ad with kinetic text", "reels"),
  vid("digital-asset-empire-motion", "Podcast reel with kinetic captions and motion graphics", "reels"),
  vid("is-this-real-reel", "Is this real? Talking-head reel with motion graphics", "reels"),
  vid("before-after-reel-1", "Before and after: phone footage turned into a cinematic reel", "reels"),
  vid("before-after-reel-3", "Before and after: interview reel with animated captions and graphics", "reels"),
  vid("before-after-reel-5", "Before and after: Spanish talking-head reel with animated captions and UI", "reels"),
  vid("knicks-mahjong-reel", "Not your grandma's mahjong: event promo reel with kinetic text", "reels"),
  vid("vacation-rental-reel", "Vacation rental reel: themed rooms with kinetic captions (Portuguese)", "reels"),
  vid("brightside-rowing-reel", "Brightside Rowing: brand reel with kinetic text and giveaway call to action", "reels"),
  vid("real-estate-finance-reel", "Real estate finance reel: mortgage math with UI motion graphics", "reels"),
  vid("barbershop-haircut-design-reel", "Barbershop reel: haircut design explained with paper-collage motion graphics", "reels"),
  vid("barbershop-fade-reel", "Barbershop reel: fade step by step with numbered chapters", "reels"),
  vid("hair-salon-cut-reel", "Hair salon reel: haircut step by step with on-screen labels", "reels"),
  vid("freelancer-intro-video", "Video editor intro: talking head with motion graphics and text behind the subject", "reels", false),
  // ---- AI Video Ads ----
  vid("ai-cinematic-reel", "AI video reel: cinematic historical scenes made with AI", "ai", false),
  vid("ai-zone-of-genius-ad", "Zone of Genius: AI cinematic ad with narration, kinetic captions and sound design", "ai"),
  vid("ai-middleman-ad", "The Middleman: AI cinematic ad with narration and motion graphics (1-minute preview)", "ai"),
  vid("ai-container-ship-hook", "Notre Dame container ship: AI cinematic story hook with map animation", "ai", false),
  vid("ai-travel-agency-reel", "Travel agency reel: AI scenes, maps and kinetic captions (Spanish)", "ai"),
  vid("minotauro-energy-ad", "Minotauro Energy: AI commercial", "ai"),
  vid("ai-perfume-ad", "AI product ad: perfume", "ai", false),
  vid("property-mailers-explainer", "Adocs Property Mailers: AI-made narrated product explainer with UI animation", "ai", false),
  vid("ai-knight-selfie", "AI video: medieval knight selfie", "ai"),
  // ---- YouTube ----
  { tipo: "youtube", id: "qkkjGzhDDk8", titulo: "Ryan Garcia vs Gervonta Davis: full boxing story video for a YouTube channel (Spanish)", categoria: "youtube" },
  { tipo: "youtube", id: "DLHHQUKzaJc", titulo: "David Haye vs Valuev: full boxing story video with freeze-frame punches (Spanish)", categoria: "youtube" },
  { tipo: "youtube", id: "ovpGFQMu5x0", titulo: "Julio Cesar Chavez's revenge fight: full boxing story video (Spanish)", categoria: "youtube" },
  vid("youtube-cinematic-promo", "Cinematic YouTube editing promo: hooks, B-roll, sound design and thumbnails", "youtube", false),
  vid("faceless-top5-abandoned-places", "Faceless YouTube video: Top 5 abandoned places", "youtube", false),
  vid("binance-hack-youtube", "Binance hack: YouTube video hook with kinetic text and motion graphics", "youtube", false),
  { tipo: "youtube", id: "fR-1Sz2qlPI", titulo: "Nelson Piquet's garage: long-form YouTube episode", categoria: "youtube" },
  vid("youtube-editing-promo", "YouTube editing promo: motion graphics ad with portfolio clips", "youtube", false),
  { tipo: "youtube", id: "VHMRHH2D6nQ", titulo: "YouTube video built from a script with images and B-roll", categoria: "youtube" },
  { tipo: "youtube", id: "q1t6UABJddg", titulo: "5 watches I wouldn't buy without trying first: YouTube review", categoria: "youtube" },
    { tipo: "youtube", id: "BmCNkSZKHd8", titulo: "DIY water filter experiment: science YouTube video", categoria: "youtube" },
  { tipo: "youtube", id: "YvmUsIe6v_o", titulo: "35 fights unbeaten: boxing YouTube video (Spanish)", categoria: "youtube" },
  { tipo: "youtube", id: "GJ_xzg0lY8o", titulo: "6 Christmas ornament painting ideas: DIY YouTube video", categoria: "youtube" },
  // ---- YouTube Clips (cortes de vídeos longos) ----
  vid("finance-clip-motion", "Finance clip: short cut from a long video with data-driven motion graphics", "youtube"),
  vid("podcast-wellness-reel", "Podcast clip: captions, B-roll and motion graphics for a wellness brand", "youtube"),
  vid("podcast-cut-speaker-reframe", "Podcast clip in Portuguese: speaker-tracking reframe and dynamic captions", "youtube"),
  // ---- Animated Explainers (faceless YouTube, illustration only) ----
  vid("grandpa-max-full-explainer", "Grandpa Max: full 11-minute animated YouTube explainer (2D characters, charts and UI)", "motion", false),
  vid("psychology-animated-explainer", "Social psychology: hand-drawn animated YouTube explainer", "motion", false),
  vid("us-vs-mexico-map-explainer", "US vs Mexico: animated map explainer", "motion", false),
  vid("grandpa-max-brake-scam", "Explainer animation: how a brake-pad upsell works (2D motion)", "motion", false),
  vid("grandpa-max-chalkboard", "Chalkboard-style explainer animation with charts and characters", "motion", false),
  vid("dinosaur-explainer", "Dinosaur extinction explainer: kinetic text, UI and 3D Earth", "motion", false),
  // ---- Documentary ----
  vid("documentary-process", "Documentary editing process: B-roll research, sound design and motion", "documentary", false),
  vid("undersea-cables-documentary", "Undersea internet cables: documentary YouTube video with 3D maps and motion graphics", ["documentary", "youtube"], false),
  vid("antarctica-shortcut-documentary", "Antarctica shortcut: geography documentary sample with maps and narration", "documentary", false),
  vid("cesium-137-goiania-documentary", "Cesium-137: the blue glow of Goiânia (documentary in Portuguese)", "documentary", false),
  vid("plano-collor-1990-documentary", "Plano Collor: the day Brazil woke up without money (documentary in Portuguese, 90s TV style)", "documentary", false),
  vid("fordlandia-amazon-documentary", "Fordlândia: the American city Henry Ford lost to the Amazon (documentary in Portuguese)", "documentary", false),
  vid("apollo-13-houston-problem-documentary", "Apollo 13: \"Houston, we've had a problem\" (documentary)", "documentary", false),
  vid("lake-tahoe-documentary", "Lake Tahoe: geography documentary with animated 3D maps", "documentary", false),
  { tipo: "youtube", id: "1bMs1gvvmUA", titulo: "Stalin's Secret: full WWII documentary on YouTube (archival footage, narration, maps)", categoria: "documentary" },
  vid("megalodon-documentary", "Megalodon: documentary edit with narration and sound design", "documentary", false),
  vid("trex-documentary", "T. rex: documentary editing sample (real footage only)", "documentary", false),
  vid("vintage-war-documentary", "Archive documentary: vintage footage, titles and sound design", "documentary", false),
  vid("five-dollar-habit", "The 5 Dollar Habit: finance documentary", "documentary", false),
  vid("minimum-payment-trap", "The Minimum Payment Trap: finance documentary", "documentary", false),
  { tipo: "youtube", id: "1Na6ipU6JEE", titulo: "Pompeii, 72 AD: documentary edit", categoria: "documentary" },
  // ---- Motion Graphics ----
  vid("funk-lab-ai-saas-explainer", "Funk Lab AI: SaaS product explainer with real UI, animated waveforms and sound design", "motion", false),
  vid("motivation-vs-discipline-motion-reel", "Motivation vs Discipline: minimalist motion graphics reel", "motion"),
  vid("kinetic-typography-music-reel", "Kinetic typography music reel: beat-synced text and neon grade", "motion"),
  vid("saas-launch-motion", "SaaS product launch: UI motion graphics (spec ad)", "motion", false),
  vid("herbal-pitahaya-retail-screen", "Herbal Pitahaya: ultra-wide retail screen animation", "motion", false),
  vid("dove-derma-retail-screen", "Dove Derma: ultra-wide retail screen animation (spec sample)", "motion", false),
  vid("showreel-2026", "Showreel 2026", "motion"),
  vid("watch-ui-animation", "Watch specs: UI motion graphics", "motion", false),
  vid("energy-drink-3d", "Energy drink: 3D product animation (Blender)", "motion"),
  // ---- Food & Restaurants ----
  vid("food-reel-restaurant-tour", "Japanese restaurant: menu and ambience reel", "food"),
  vid("food-reel-kids-day", "Burger restaurant: fun themed reel with text hooks", "food"),
  vid("food-reel-chef", "Japanese restaurant: chef and dishes reel", "food"),
  vid("food-reel-cocktails", "Bar: cocktail making reel", "food"),
  vid("food-reel-burger-week", "Burger restaurant: trend-style weekly menu reel", "food"),
  // ---- Brand & Business ----
  vid("juspago-ente-devedor", "Juspago: educational video for a fintech", "business"),
  vid("juspago-about", "Juspago: brand explainer with UI animation", "business"),
  vid("onda-x1-speaker-product-ad", "ONDA X1 speaker: 3D product ad for e-commerce (Blender)", "business"),
  // ---- Automotive ----
  vid("silverado-win-this-ad", "Chevy Silverado Trail Boss giveaway: \"Win This\" dealership ad", "auto"),
  vid("silverado-the-sound-ad", "Chevy Silverado Trail Boss giveaway: \"The Sound\" ad with kinetic text", "auto"),
  vid("kairos-endurance-spec-ad-reel", "KAIROS Motorsport: endurance racing spec ad", "auto"),
  // ---- Sports & Fitness ----
  vid("haldryn-endurance-watch-spec-ad", "HALDRYN: black-and-white sports watch spec ad with voiceover", "business"),
  vid("gym-cinematic-dark-reel", "Cinematic gym reel: dark teal grade and beat-synced cuts", "reels"),
  vid("gym-golden-light-reel", "Cinematic gym reel: golden window light and slow motion", "reels"),
  vid("football-velocity-edit-reel", "Football velocity edit: speed ramps, flashes and beat-synced cuts", "reels"),
  // ---- Real Estate ----
  vid("luxury-home-tour-reel", "Luxury home tour: real estate listing reel", "business"),
  // ---- UGC ----
  vid("ugc-vitamin-c-serum-ad", "UGC-style ad: vitamin C serum (Portuguese)", "reels"),
  // ---- Travel ----
  vid("maldives-resort-travel-reel", "Maldives resort: travel reel with animated route map", "business"),
  // ---- Events ----
  vid("solar-fest-aftermovie-reel", "SOLAR FEST: festival aftermovie reel", "reels"),
  // ---- Fashion ----
  vid("corisco-fit-check-fashion-reel", "CORISCO: fashion fit-check reel with flash transitions", "reels"),
];
