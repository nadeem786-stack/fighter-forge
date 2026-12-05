
/**
 * FIGHTER FORGE — COMPLETE APPLICATION BUNDLE
 * Built for Champions
 */

const { useState, useEffect, useContext, createContext } = React;

// --- MODULE: siteConfig.js ---
/**
 * FIGHTER FORGE - MASTER SITE CONFIGURATION
 * 
 * ALL business-editable values are located in this ONE file.
 * Modify WhatsApp number, products, pricing, sizes, heights, stories,
 * and company details below without touching application code.
 */

const siteConfig = {
  // ==========================================
  // BUSINESS DETAILS
  // ==========================================
  brandName: "FIGHTER FORGE",
  tagline: "BUILT FOR CHAMPIONS.",
  subTagline: "Premium Boxing Rings & MMA Cages built to BFI and World Boxing standards. Manufactured for fighters, gyms, and pro events with heavy-gauge steel, competition-grade padding, and direct factory pricing.",
  whatsappNumber: "+917838966576", // Official WhatsApp Number: +91 78389 66576
  email: "info@fighterforge.in",
  phoneDisplay: "+91 78389 66576",
  address: {
    line1: "Fighter Forge Manufacturing Arena",
    line2: "Plot 88, Heavy Industrial Cluster, Phase II",
    city: "New Delhi",
    country: "India",
    pin: "110020"
  },
  socials: {
    instagram: "https://www.instagram.com/fighter_forge/",
    youtube: "https://youtube.com/@fighterforge",
    facebook: "https://facebook.com/fighterforge",
    linkedin: "https://www.linkedin.com/company/fighter-forge/"
  },
  communityWhatsappGroup: "https://chat.whatsapp.com/invite/FighterForgeInsidersPlaceholder",

  // ==========================================
  // BRAND COLORS & VISUAL TOKENS
  // ==========================================
  colors: {
    fightRed: "#E10B1F",
    deepBlack: "#0A0A0A",
    charcoal: "#1A1A1A",
    pureWhite: "#FFFFFF",
    steelGray: "#8C8C8C",
    forgeGold: "#C9A24B",
    charcoalDark: "#121212",
    charcoalLight: "#262626"
  },

  // ==========================================
  // BRAND COPY & SLOGANS
  // ==========================================
  slogans: [
    "BUILT FOR CHAMPIONS",
    "FORGED FOR THE FIGHT",
    "DISCIPLINE BUILDS CHAMPIONS",
    "THE ARENA STARTS HERE",
    "NO COMPROMISE. NO SHORTCUTS"
  ],

  // ==========================================
  // ELEVATION HEIGHT STANDARDS
  // ==========================================
  elevationStandards: {
    floor: {
      id: "floor",
      name: "Floor-Level",
      heightDescription: "0 ft (Flush ground mounting)",
      badge: "Gym & Sparring",
      badgeColor: "steel",
      description: "Direct ground bolt-down system. Low profile, fast installation, ideal for standard ceiling heights and heavy daily sparring."
    },
    training: {
      id: "1-2ft",
      name: "1–2 ft Elevated",
      heightDescription: "1–2 ft (≈30–60 cm)",
      badge: "Training & Event",
      badgeColor: "red",
      description: "Intermediate elevated arena feel. Superior spectator visibility, rigid steel substructure, ideal for showcase gyms, fight nights, and club competitions."
    },
    pro: {
      id: "3ft",
      name: "3 ft (≈100 cm)",
      heightDescription: "3 ft (≈100 cm) Official Pro Level",
      badge: "PRO COMPETITION HEIGHT",
      badgeColor: "gold",
      isPro: true,
      description: "Official sanctioning-body championship elevation. Engineered with multi-truss acoustic absorption, dual safety stairs, and judges platform mount points."
    }
  },

  // ==========================================
  // STATS (ANIMATED COUNTERS ON HOME)
  // ==========================================
  stats: [
    { label: "Years of Experience", value: 20, suffix: "+", description: "Heavy steel combat arena engineering & fabrication" },
    { label: "Arenas & Pro Championship Builds", value: 120, suffix: "+", description: "Sanctioned MMA & Boxing title fights and pro gyms outfitted" },
    { label: "Structural Steel Grade", value: 100, suffix: "%", description: "Heavy-gauge ISI certified high-tensile steel" },
    { label: "Customer Satisfaction", value: 99.8, suffix: "%", description: "Direct-from-factory warranty & support" }
  ],

  // ==========================================
  // CLIENT LOGOS (MOVING STRIP ON HOMEPAGE)
  // ==========================================
  clients: [
    { name: "WAKO INDIA", subtitle: "Kickboxing Federation", logo: "./assets/clients/client-wako-india.webp" },
    { name: "AIBA WORLD BOXING", subtitle: "Women's World Championships • Delhi 2018", logo: "./assets/clients/client-aiba-world-boxing.webp" },
    { name: "TRAIN HIGH GYM", subtitle: "Elite Boxing & MMA Academy", logo: "./assets/clients/client-train-high-gym.webp" },
    { name: "SHIV-NARESH", subtitle: "A Quality Sports Wear", logo: "./assets/clients/client-shiv-naresh.webp" },
    { name: "CRPF", subtitle: "Central Reserve Police Force", logo: "./assets/clients/client-crpf.webp" },
    { name: "RAJASTHAN BOXING", subtitle: "Rajasthan Boxing Association", logo: "./assets/clients/client-rajasthan-boxing.webp" },
    { name: "SAI", subtitle: "Sports Authority of India", logo: "./assets/clients/client-sai-sports-authority-india.webp" },
    { name: "TRENZ", subtitle: "Combat Sports Brand", logo: "./assets/clients/client-trenz.webp" }
  ],

  // ==========================================
  // WHY FIGHTER FORGE (6 FEATURE BLOCKS)
  // ==========================================
  whyUs: [
    {
      icon: "ShieldAlert",
      title: "PRO-GRADE STEEL BUILD",
      description: "Constructed with cold-rolled, heavy-gauge structural steel tubes. Zero wobble, rock-solid anchor posts designed to withstand heavyweight world-class impact."
    },
    {
      icon: "Award",
      title: "COMPETITION-STANDARD SPECS",
      description: "Manufactured strictly adhering to Olympic Boxing, IBA, and Unified Rules of MMA dimensions, rope tensions, and safety clearances."
    },
    {
      icon: "Layers",
      title: "FLOOR & ELEVATED OPTIONS",
      description: "Available from space-saving floor-level setups up to our flagship 3 ft (100 cm) Pro Competition stage with vibration dampening."
    },
    {
      icon: "Palette",
      title: "FULLY CUSTOMIZABLE BRANDING",
      description: "Your gym logo printed high-contrast onto anti-slip canvas, corner pads, vinyl cage rail bumpers, and ring skirts. Own your arena."
    },
    {
      icon: "ShieldCheck",
      title: "SAFE PADDED FINISH",
      description: "High-density bonded EVA foam underlayment and heavy-duty ripstop vinyl cushions protect fighters' joints during heavy throws and takedowns."
    },
    {
      icon: "DollarSign",
      title: "DIRECT-FROM-FACTORY PRICING",
      description: "We manufacture every weld, bolt, canvas, and pad in-house. No reseller markups, no agency margins—pure direct factory value."
    }
  ],

  // ==========================================
  // HOW IT WORKS (4 STEPS)
  // ==========================================
  howItWorks: [
    {
      step: "01",
      title: "CHOOSE YOUR SETUP",
      description: "Select Boxing Ring or MMA Cage, pick your size, and choose floor-level or elevated height (1-2 ft or 3 ft Pro)."
    },
    {
      step: "02",
      title: "ADD TO ENQUIRY CART",
      description: "Bundle multiple arena units or gear items into your enquiry cart with your preferred quantities."
    },
    {
      step: "03",
      title: "SEND ON WHATSAPP",
      description: "Click once to dispatch your exact specifications, gym location, and custom requests directly to our head engineer's WhatsApp."
    },
    {
      step: "04",
      title: "GET PRICE & CONFIRM",
      description: "Receive instant factory pricing, floor-plan CAD blueprints, delivery timeline, and direct manufacturing confirmation."
    }
  ],

  // ==========================================
  // PRODUCT CATALOG: BOXING RINGS
  // ==========================================
  boxingRings: [
    {
      id: "ring-floor-01",
      name: "Floor Boxing Ring",
      category: "floor",
      tagline: "Low-Profile Daily Training & Hard Sparring Ring",
      price: "From ₹1.40 L",
      priceDisplay: "From ₹1.40 L",
      priceNumeric: 140000,
      image: "./assets/ring-floor-01.webp",
      images: ["./assets/ring-floor-01.webp"],
      badge: "POPULAR FOR GYMS",
      elevationType: "Floor-Level",
      elevationHeight: "0 ft (Flush ground frame)",
      sizes: ["12×12 ft", "14×14 ft", "16×16 ft"],
      defaultSize: "14×14 ft",
      sizePrices: {
        "12×12 ft": { priceDisplay: "₹1.40 L", priceNumeric: 140000 },
        "14×14 ft": { priceDisplay: "₹1.50 L", priceNumeric: 150000 },
        "16×16 ft": { priceDisplay: "₹1.70 L", priceNumeric: 170000 }
      },
      specs: [
        "Heavy-duty 4-inch square steel corner posts",
        "4-strand synthetic leather wrapped competition ropes",
        "4 heavy corner cushions (1 Red, 1 Blue, 2 White/Black)",
        "Heavy duty turnbuckles with protective padded sleeves",
        "Anti-slip commercial heavy canvas with grommets",
        "Floor bolt anchoring hardware included"
      ],
      description: "Designed for gyms wanting pro boxing ring authenticity without requiring elevated structural clearance. Features our signature high-tensile 4-rope system and thick padded corner cushions."
    },
    {
      id: "ring-elevated-training-02",
      name: "Elevated Boxing Ring (1–2 ft)",
      category: "elevated",
      tagline: "Showcase Gym & Club Fight Night Elevation (45.72 cm – 60 cm)",
      price: "From ₹2.00 L",
      priceDisplay: "From ₹2.00 L",
      priceNumeric: 200000,
      image: "./assets/ring-elevated-1-2ft.webp",
      images: ["./assets/ring-elevated-1-2ft.webp"],
      badge: "1–2 FT EVENT ELEVATION",
      elevationType: "1–2 ft Elevated (Low 45.72–60 cm)",
      elevationHeight: "1–2 ft (45.72 cm – 60 cm)",
      sizes: ["12×12 ft", "14×14 ft", "16×16 ft", "18×18 ft", "20×20 ft"],
      defaultSize: "16×16 ft",
      sizePrices: {
        "12×12 ft": { priceDisplay: "₹2.00 L", priceNumeric: 200000 },
        "14×14 ft": { priceDisplay: "₹2.20 L", priceNumeric: 220000 },
        "16×16 ft": { priceDisplay: "₹2.40 L", priceNumeric: 240000 },
        "18×18 ft": { priceDisplay: "₹2.60 L", priceNumeric: 260000 },
        "20×20 ft": { priceDisplay: "₹3.10 L", priceNumeric: 310000 }
      },
      specs: [
        "Heavy I-beam steel interlocking subfloor frame",
        "Modular quick-connect steel cross members",
        "30mm sound-dampening acoustic subfloor panels",
        "High-density 25mm EVA shock absorption underlayment",
        "1 set of heavy steel access stairs",
        "Full wraparound branded ring apron skirt"
      ],
      description: "The ideal elevated platform for premium combat gyms and club fight events. Elevates fighters into clear view while keeping structural ceiling requirements accessible."
    },
    {
      id: "ring-elevated-pro-03",
      name: "CHAMPIONSHIP BOXING RING",
      category: "elevated",
      tagline: "Official Championship Arena with BFI and World boxing standards.",
      price: "From ₹2.65 L",
      priceDisplay: "From ₹2.65 L",
      priceNumeric: 265000,
      image: "./assets/ring-championship-3ft.webp",
      images: ["./assets/ring-championship-3ft.webp"],
      badge: "CHAMPIONSHIP ARENA (3 FT)",
      isPro: true,
      elevationType: "3 ft (100 cm) High Pro Level",
      elevationHeight: "3 ft (100 cm Official Pro Height)",
      sizes: ["16×16 ft", "18×18 ft", "20×20 ft", "24×24 ft", "25.6×25.6 ft Competition"],
      defaultSize: "25.6×25.6 ft Competition",
      sizePrices: {
        "16×16 ft": { priceDisplay: "₹2.65 L", priceNumeric: 265000 },
        "18×18 ft": { priceDisplay: "₹2.90 L", priceNumeric: 290000 },
        "20×20 ft": { priceDisplay: "₹3.70 L", priceNumeric: 370000 },
        "24×24 ft": { priceDisplay: "₹3.95 L", priceNumeric: 395000 },
        "25.6×25.6 ft Competition": { priceDisplay: "₹4.25 L", priceNumeric: 425000 }
      },
      specs: [
        "Full 3 ft (100 cm) pro championship clearance",
        "Industrial structural box-truss steel frame",
        "2 sets of welded steel stairs (Red and Blue corners)",
        "2 integrated corner stools (swivel or fold-away)",
        "Heavy acoustic vibration isolation pads on all footing posts",
        "Heavy-duty ring skirts with custom sponsor logo printing",
        "BFI and World Boxing sanctioning standards compliance"
      ],
      description: "Official Championship Arena with BFI and World boxing standards. Built strictly to international championship sanctioning standards with 100 cm elevation, dual fighter staircases, and heavy acoustic dampening."
    }
  ],

  // ==========================================
  // RING ACCESSORIES & REPLACEMENT HARDWARE (10 ITEMS FROM OFFICIAL AFE CATALOG)
  // ==========================================
  boxingRingAccessories: [
    {
      id: "acc-canvas-01",
      number: "01",
      name: "Boxing Ring Canvas",
      category: "accessories",
      price: "₹45 per sq. ft.",
      priceDisplay: "₹45 / sq. ft.",
      priceNumeric: 45,
      image: "./assets/accessories/accessory-01-canvas.jpg",
      badge: "ACC 01 • HEAVY COTTON",
      specs: [
        "Upper canvas is made from heavy cotton for heavy gym and competition use",
        "Alongside canvas is industrial velcro & brass eyelets for attachment of skirt & ring frame",
        "Custom-made for champion-makers: contact for customised sizes, non-slip textures & colours"
      ],
      description: "Upper canvas is made from heavy cotton for heavy use. Alongside canvas is velcro & eyelets for attachment of skirt & ring attachment. Contact for customised sizes & colours."
    },
    {
      id: "acc-skirt-02",
      number: "02",
      name: "Boxing Ring Skirt",
      category: "accessories",
      price: "₹18,000 – ₹25,000",
      priceDisplay: "₹18,000 – ₹25,000",
      priceNumeric: 18000,
      image: "./assets/accessories/accessory-02-skirt.jpg",
      badge: "ACC 02 • SIDE PERIMETER",
      specs: [
        "Side canvas or heavy vinyl skirt designed to cover the elevated ring platform from all sides",
        "Prevents visibility of under-ring structural steel and creates a clean broadcast-ready aesthetic",
        "Customized in size, color, and sponsor/academy branding to fit 1-2 ft or 3 ft arena platforms"
      ],
      description: "Side canvas or skirt to cover the ring from the sides. Custom-made for champion-makers with custom size and color options."
    },
    {
      id: "acc-rope-spacer-03",
      number: "03",
      name: "Rope Spacer",
      category: "accessories",
      price: "₹2,000 [8 pieces]",
      priceDisplay: "₹2,000 (8 pcs)",
      priceNumeric: 2000,
      image: "./assets/accessories/accessory-03-rope-spacer.jpg",
      badge: "ACC 03 • SET OF 8 PCS",
      specs: [
        "Extra thick heavy-duty vertical spacer strap with grommets placed every 12 inches",
        "Complete with tie-down lash cords for positive non-slip attachment",
        "Locks the 4 ring ropes at uniform regulation distances to prevent boxer rope entanglement"
      ],
      description: "Extra thick with grommets every 12 inches. Complete with tie-down lash cord. Price: ₹2,000 for set of 8 pieces."
    },
    {
      id: "acc-metal-wire-04",
      number: "04",
      name: "Metal Ring Rope Wire",
      category: "accessories",
      price: "₹30,000",
      priceDisplay: "₹30,000",
      priceNumeric: 30000,
      image: "./assets/accessories/accessory-04-wire.jpg",
      badge: "ACC 04 • COMPETITION STANDARD",
      specs: [
        "Metal rope wire engineered with 6mm thick high-tensile multi-strand iron/steel core",
        "2mm protective seamless outer sleeve coating for superior corrosion resistance and grip",
        "Provided strictly as per national and international competition boxing standards"
      ],
      description: "Metal rope wire with 6mm thick iron wire & 2mm sleeve coating. Provided as per competition standards."
    },
    {
      id: "acc-corner-pads-05",
      number: "05",
      name: "Corner Pads",
      category: "accessories",
      price: "₹8,000 [4 pcs (1 Red, 1 Blue, 2 White)]",
      priceDisplay: "₹8,000 (Set of 4)",
      priceNumeric: 8000,
      image: "./assets/accessories/corner-pad-01-red-front.jpg",
      images: [
        "./assets/accessories/corner-pad-01-red-front.jpg",
        "./assets/accessories/corner-pad-02-blue-front.jpg",
        "./assets/accessories/corner-pad-03-white-front.jpg",
        "./assets/accessories/corner-pad-04-red-side.png",
        "./assets/accessories/corner-pad-05-red-back.png",
        "./assets/accessories/corner-pad-06-red-buckle.jpg",
        "./assets/accessories/corner-pad-07-red-zipper.jpg",
        "./assets/accessories/corner-pad-08-blue-side.png",
        "./assets/accessories/corner-pad-09-blue-back.png",
        "./assets/accessories/corner-pad-10-blue-buckle.jpg",
        "./assets/accessories/corner-pad-11-white-side.png",
        "./assets/accessories/corner-pad-12-white-back.png"
      ],
      badge: "ACC 05 • STRAIGHT FIT (4 PCS) • 12 VIEWS",
      specs: [
        "Vinyl coated heavy-duty leatherette with triangular shape engineered to fit ring corner posts cleanly",
        "High-density soft shock cushion foam core for athlete impact safety during championship competition",
        "Dual heavy-duty quick-release buckle straps and industrial zipper backing for rapid, slip-free assembly",
        "Official regulation 4-pad set: 1 Red Corner, 1 Blue Corner, and 2 White Neutral Corners with Fighter Forge branding"
      ],
      description: "Heavy-duty vinyl coated triangular corner pads engineered to fit standard boxing ring corner posts. Includes quick-release security buckle straps and zipper closure. Set of 4 includes 1 Red, 1 Blue, and 2 White pads."
    },
    {
      id: "acc-bent-corner-pads-06",
      number: "06",
      name: "Special Bent Corner Pads",
      category: "accessories",
      price: "₹8,000 [4 pcs (1 Red, 1 Blue, 2 White)]",
      priceDisplay: "₹8,000 (Set of 4)",
      priceNumeric: 8000,
      image: "./assets/accessories/accessory-06-bent-corner-pads.jpg",
      badge: "ACC 06 • BENT UPPER PROTECTION",
      specs: [
        "Special bent corner pads crafted with extended upper protection curvature to provide safety for boxers",
        "Shields fighters from hard corner post tops and upper turnbuckle clamps",
        "Set of 4: 2 white, 1 red & 1 blue with heavy-duty back mounting straps"
      ],
      description: "Special bent corner pads are made with upper protection to provide safety for boxers. Set of 4 (2 white, 1 red & 1 blue)."
    },
    {
      id: "acc-buckle-cover-07",
      number: "07",
      name: "Buckle Cover",
      category: "accessories",
      price: "₹6,500 [16 pieces (4 red, 4 blue, 4 white, 4 additional)]",
      priceDisplay: "₹6,500 (16 pcs)",
      priceNumeric: 6500,
      image: "./assets/accessories/accessory-07-buckle-covers.jpg",
      badge: "ACC 07 • SET OF 16 PCS",
      specs: [
        "Rope buckle cover designed to protect the metal turnbuckles between boxing ring ropes & corner posts",
        "Shock-absorbing foam cushion easily attached to ropes and turnbuckles with hook & loop (Velcro) fasteners",
        "Complete 16-piece set: 4 red, 4 blue, 4 white, and 4 additional neutral/black covers"
      ],
      description: "Rope buckle cover is to protect the buckle between boxing ring & the pole. The cushion can be easily attached to the ropes with hook & loop fastener. 16 pieces (4 red, 4 blue, 4 white, 4 additional)."
    },
    {
      id: "acc-turnbuckle-08",
      number: "08",
      name: "Turn Buckle",
      category: "accessories",
      price: "₹2,000 [16 pcs]",
      priceDisplay: "₹2,000 (16 pcs)",
      priceNumeric: 2000,
      image: "./assets/accessories/accessory-08-turnbuckle.jpg",
      badge: "ACC 08 • HEAVY M.S. (16 PCS)",
      specs: [
        "Fabricated from high-tensile Mild Steel (MS) material for superior tension endurance",
        "Features eye-to-eye / eye-to-hook positive locking attachment for ring rope cables",
        "Full 16-piece set to rig all four corners across all four regulation rope tiers"
      ],
      description: "Made of MS material, we use eye to eye hook attachment. Complete set of 16 pieces for full ring rigging."
    },
    {
      id: "acc-rope-cover-09",
      number: "09",
      name: "Ring Rope Cover Hand Stitch",
      category: "accessories",
      price: "₹25,000 [8 Red/White + 8 Blue/White (16 total)]",
      priceDisplay: "₹25,000 (16 covers)",
      priceNumeric: 25000,
      image: "./assets/accessories/accessory-09-rope-cover-handstitch.jpg",
      badge: "ACC 09 • HAND-STITCHED PREMIUM",
      specs: [
        "Ring rope cover hand stitched throughout are the most premium, durable rope covers available",
        "Laminated with high-density shock foam structure over the wire to prevent skin friction burns",
        "Supplied as 16 total pieces: 8 Red/White covers + 8 Blue/White covers for championship visual styling"
      ],
      description: "Ring rope cover hand stitched throughout are the most premium rope covers. They come laminated with foam structure over the wire. Set of 16 (8 Red/White covers + 8 Blue/White covers)."
    },
    {
      id: "acc-ring-stairs-10",
      number: "10",
      name: "Ring Stairs",
      category: "accessories",
      price: "₹7,000",
      priceDisplay: "₹7,000 / unit",
      priceNumeric: 7000,
      image: "./assets/accessories/accessory-10-ring-stairs.jpg",
      badge: "ACC 10 • HEAVY STEEL & WOOD",
      specs: [
        "Constructed from high-grade structural stainless / tubular steel frame with solid wooden base treads",
        "Non-slip step surface engineered for athletes with wet canvas shoes and ringside medical staff",
        "Available in championship Blue corner, Red corner, or neutral White finish"
      ],
      description: "Made of high grade stainless steel, wooden base. Built for competition and training elevated rings. Price: ₹7,000 per unit."
    }
  ],

  // ==========================================
  // PRODUCT CATALOG: MMA CAGES
  // ==========================================
  mmaCages: [
    {
      id: "cage-floor-01",
      name: "Floor MMA Cage (Octagon)",
      category: "floor",
      tagline: "Heavy-Gauge 8-Sided Daily Sparring Octagon",
      price: "From ₹1.45 L",
      priceDisplay: "From ₹1.45 L",
      priceNumeric: 145000,
      image: "./assets/cage-floor-level.jpg",
      images: ["./assets/cage-floor-level.jpg"],
      badge: "PRO GYM FAVORITE",
      elevationType: "Floor-Level",
      elevationHeight: "0 ft (Flush ground frame)",
      shapes: ["Octagon (8-Sided)"],
      sizes: ["14 ft Diameter", "16 ft Diameter", "18 ft Diameter", "20 ft Diameter"],
      defaultSize: "16 ft Diameter",
      sizePrices: {
        "14 ft Diameter": { priceDisplay: "₹1.45 L", priceNumeric: 145000 },
        "16 ft Diameter": { priceDisplay: "₹1.75 L", priceNumeric: 175000 },
        "18 ft Diameter": { priceDisplay: "₹2.00 L", priceNumeric: 200000 },
        "20 ft Diameter": { priceDisplay: "₹2.50 L", priceNumeric: 250000 }
      },
      specs: [
        "Heavy steel tubular fence panel frames (6 ft fence height)",
        "Vinyl-coated heavy 9-gauge steel chainlink mesh (anti-catch)",
        "8 high-density foam upright post cushions with vinyl covers",
        "Heavy-duty secure latching steel access door",
        "Heavy ground anchor locking flanges",
        "Complete mat and canvas underlay system available"
      ],
      description: "The workhorse cage of top MMA fight camps. Mounts flush to the gym floor, delivering zero-sag fence panels and heavy vinyl coating that protects fighters' knuckles and toes during wall grappling."
    },
    {
      id: "cage-elevated-training-02",
      name: "Elevated MMA Cage (1–2 ft)",
      category: "elevated",
      tagline: "Tournament & Fight Night Octagon with Elevated Visibility",
      price: "From ₹2.35 L",
      priceDisplay: "From ₹2.35 L",
      priceNumeric: 235000,
      image: "./assets/cage-elevated-1-2ft.jpg",
      images: ["./assets/cage-elevated-1-2ft.jpg"],
      badge: "1–2 FT ARENA CAGE",
      elevationType: "1–2 ft Low / Semi-Elevated",
      elevationHeight: "1–2 ft (30 cm – 60 cm)",
      shapes: ["Octagon (8-Sided)"],
      sizes: ["16 ft Diameter", "18 ft Diameter", "20 ft Diameter", "24 ft Diameter"],
      defaultSize: "20 ft Diameter",
      sizePrices: {
        "16 ft Diameter": { priceDisplay: "₹2.35 L", priceNumeric: 235000 },
        "18 ft Diameter": { priceDisplay: "₹2.80 L", priceNumeric: 280000 },
        "20 ft Diameter": { priceDisplay: "₹3.10 L", priceNumeric: 310000 },
        "24 ft Diameter": { priceDisplay: "₹3.95 L", priceNumeric: 395000 }
      },
      specs: [
        "Interlocking structural steel floor framework",
        "Rigid tongue-and-groove acoustic wooden subfloor panels",
        "Seamless anti-tear vinyl mat with custom center logo",
        "1 access door with double fail-safe lock mechanism",
        "1 heavy steel stairway with non-slip treads",
        "Full 360-degree perimeter tension cabling"
      ],
      description: "Elevate your promotion or training academy. Engineered for quick assembly and structural stability, giving spectators an unobstructed view of brutal wall work and takedowns."
    },
    {
      id: "cage-elevated-pro-03",
      name: "Pro Championship MMA Cages",
      category: "elevated",
      tagline: "Unified Rules UFC-Grade Championship Octagon Platform",
      price: "From ₹3.60 L",
      priceDisplay: "From ₹3.60 L",
      priceNumeric: 360000,
      image: "./assets/cage-pro-competition-arena-1.jpg",
      images: [
        "./assets/cage-pro-competition-arena-1.jpg",
        "./assets/cage-pro-competition-3d-2.jpg"
      ],
      badge: "PRO CHAMPIONSHIP CAGES",
      isPro: true,
      elevationType: "Platform height 3ft (90 cm) to 4ft (120 cm)",
      elevationHeight: "Platform height 3ft (90 cm) to 4ft (120 cm)",
      shapes: ["Octagon (8-Sided)"],
      sizes: ["20 ft High Octagon", "24 ft High Octagon", "28 ft Professional Octagon", "30 ft Competition Octagon"],
      defaultSize: "24 ft High Octagon",
      sizePrices: {
        "20 ft High Octagon": { priceDisplay: "₹3.60 L", priceNumeric: 360000 },
        "24 ft High Octagon": { priceDisplay: "₹4.40 L", priceNumeric: 440000 },
        "28 ft Professional Octagon": { priceDisplay: "₹5.00 L", priceNumeric: 500000 },
        "30 ft Competition Octagon": { priceDisplay: "₹5.50 L", priceNumeric: 550000 }
      },
      specs: [
        "Platform height 3ft (90 cm) to 4ft (120 cm) championship elevation clearance",
        "Dual heavy security doors (Fighter entry & Medic/Cutman entry)",
        "2 steel entrance staircases with safety handrails",
        "Ultra-heavy 100x100mm structural steel corner uprights",
        "Heavy acoustic subfloor dampening with zero reverberation",
        "Full vinyl perimeter skirts with sponsor print readiness",
        "Full certification report for sanctioning athletic commissions"
      ],
      description: "The definitive championship arena octagon. Manufactured for televised combat promotions and world-class MMA arenas demanding uncompromising safety, structural rigidity, and broadcast-ready aesthetics."
    },
    {
      id: "cage-hexagon-04",
      name: "Hexagon MMA Training Cage (Floor / Raised)",
      category: "floor",
      tagline: "Compact 6-Sided Training Cage for Space-Constrained Academies",
      price: "From ₹1.20 L",
      priceDisplay: "From ₹1.20 L",
      priceNumeric: 120000,
      image: "./assets/cage-hexagon-fighterforge.jpg",
      images: ["./assets/cage-hexagon-fighterforge.jpg"],
      badge: "COMPACT FOOTPRINT",
      elevationType: "Floor-Level (0 cm Ground)",
      elevationHeight: "0–1 ft",
      shapes: ["Hexagon (6-Sided)"],
      sizes: ["12 ft Hexagon", "14 ft Hexagon", "16 ft Hexagon", "18 ft Hexagon"],
      defaultSize: "14 ft Hexagon",
      sizePrices: {
        "12 ft Hexagon": { priceDisplay: "₹1.20 L", priceNumeric: 120000 },
        "14 ft Hexagon": { priceDisplay: "₹1.45 L", priceNumeric: 145000 },
        "16 ft Hexagon": { priceDisplay: "₹1.75 L", priceNumeric: 175000 },
        "18 ft Hexagon": { priceDisplay: "₹2.00 L", priceNumeric: 200000 }
      },
      specs: [
        "Space-saving 6-panel geometry",
        "Quick-latch pin connection system for fast installation",
        "Heavy 9-gauge smooth vinyl dip mesh",
        "6 thick bumper pads with gym color customization",
        "Single outward-opening access door",
        "Optimized for cage grappling drilling"
      ],
      description: "Ideal for martial arts academies that need cage wall training but have limited square footage. Fast to erect and easy to relocate."
    }
  ],

  // ==========================================
  // STORIES / BLOG FOR ATHLETES, RINGS & SEO
  // ==========================================
  stories: [
    {
      id: "pro-elevation-standard-3ft",
      slug: "why-3ft-elevated-boxing-rings-are-pro-gold-standard",
      title: "Why 3 ft (100 cm) Elevated Rings are the Gold Standard for Championship Boxing",
      category: "Ring Engineering",
      author: "Vikram Rathore, Lead Arena Structural Engineer",
      date: "October 24, 2026",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=1200&auto=format&fit=crop",
      excerpt: "From spectator eye-line physics to judge sightlines and subfloor shock acoustics, discover why sanctioning bodies require 100 cm elevation for title fights.",
      content: `
When a world-class fighter steps onto an elevated canvas, milliseconds and millimeters matter. In professional boxing, the height of the platform is far from an aesthetic choice—it is a tightly regulated structural standard.

### 1. The Physics of Spectator & Judge Eye-Levels
A 3 ft (approximately 100 cm) platform raises the ring canvas precisely into the natural horizontal eye-level of ringside judges and medics sitting in arena seating. When judges view footwork from below, subtle shifts in balance, pivot slips, and low blows become unmistakably visible.

### 2. Acoustic Absorption and Canvas Rebound
Fighter Forge 3 ft Pro Competition rings incorporate an acoustic vibration-dampening box truss. When two heavyweights clash, standard timber platforms amplify the vibration, causing canvas bounce that fatigues ankle tendons. Our dual-layer subfloor with industrial elastomer dampers absorbs impact while returning firm traction.

### 3. Safety Clearances and Corner Rigidity
At 100 cm elevation, structural corner posts must resist over 2,200 kg of lateral rope tension. Fighter Forge builds with cold-rolled industrial square steel and heavy base gussets, guaranteeing zero post deflection when fighters lean hard on the ropes.
      `,
      tags: ["Boxing Rings", "Pro Arena", "Engineering", "Championship Specs"]
    },
    {
      id: "cage-geometry-octagon-vs-hexagon",
      slug: "octagon-vs-hexagon-engineering-cage-geometry",
      title: "Octagon vs Hexagon: Engineering Cage Geometry for Fighter Safety and Flow",
      category: "Cage Standards",
      author: "Coach Aryan Sen, Combat Sports Director",
      date: "October 18, 2026",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1517438476312-10d79c077509?q=80&w=1200&auto=format&fit=crop",
      excerpt: "How wall angles impact takedown defense, corner trapping, and fighter safety. A complete breakdown for gym owners planning their cage installation.",
      content: `
Choosing the right cage geometry is one of the most critical investments an MMA gym owner makes. While the Octagon remains the worldwide standard made famous by the UFC, 6-sided Hexagons have carved out a strategic training role.

### The Octagon (135° Angles)
The 8-sided geometry creates wide 135-degree interior angles. This prevents fighters from getting trapped in tight 90-degree corners, forcing continuous circular movement, lateral pivoting, and technical wall-walks. It mimics the exact arena dimensions fighters face in professional bouts.

### The Hexagon (120° Angles)
For gyms with space constraints under 600 sq ft, the 6-sided cage allows an effective training radius with fewer modular sections. The slightly tighter 120-degree angles are exceptional for teaching takedown containment and corner cutting during sparring drills.

### Mesh Tension and Vinyl Dipping
Regardless of shape, wire gauge makes or breaks safety. Fighter Forge utilizes heavy 9-gauge steel wire dipped in smooth, medical-grade vinyl. This eliminates burrs that cause cuts during takedown drives and ensures zero finger-snag.
      `,
      tags: ["MMA Cages", "Cage Geometry", "Gym Planning", "Fighter Safety"]
    },
    {
      id: "pro-fight-gym-equipment-blueprint",
      slug: "from-gym-to-glory-choosing-arena-grade-equipment",
      title: "From Gym to Glory: The Blueprint for Choosing Elite Combat Sports Equipment",
      category: "Athletes & Fight Science",
      author: "Devraj Chauhan, Strength & Combat Conditioning",
      date: "October 12, 2026",
      readTime: "4 min read",
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop",
      excerpt: "Elite athletes don't train on wobbling equipment. Learn how top-tier gyms build training environments that forge national and world champions.",
      content: `
A fight gym is defined by its steel. When fighters enter an arena, confidence comes from familiarity with professional-grade surfaces.

### 1. Eliminating Wobble
Cheap imported rings shake on every step. That vibration ruins rhythm and telegraphs movement. Fighter Forge interlocking structural cross-beams eliminate 98% of sway, creating an unwavering stage.

### 2. High-Density EVA Foam vs Cheap Polyethylene
Standard foam bottoms out within six months under heavy sparring, exposing plywood beneath. Fighter Forge specifies 25mm to 30mm high-density cross-linked EVA foam that maintains shock absorption for years.

### 3. The Psychology of Custom Branding
When fighters see their team insignia emblazoned sharply across the canvas and corner pads, pride and discipline surge. Our dye-sublimated non-slip vinyls maintain grip even when drenched in sweat.
      `,
      tags: ["Gym Blueprint", "Combat Athletes", "Pro Gear", "Discipline"]
    },
    {
      id: "inside-the-steel-manufacturing",
      slug: "inside-the-steel-what-separates-fighter-forge-manufacturing",
      title: "Inside the Steel: What Separates Fighter Forge from Commercial Clones",
      category: "Ring Engineering",
      author: "Fighter Forge Fabrication Lab",
      date: "October 05, 2026",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=1200&auto=format&fit=crop",
      excerpt: "A behind-the-scenes look at our laser cutting, precision robotic welding, high-tensile turnbuckles, and zero-compromise quality tests.",
      content: `
We founded Fighter Forge with one rule: **No Compromise. No Shortcuts.**

Every weld in our New Delhi manufacturing facility is executed to structural architectural standards. We don't use hollow sheet-metal tubes that dent when a 90kg fighter crashes into them. We use certified structural tubing, heavy gusset plates, and electrostatically powder-coated finishes that resist sweat corrosion for a lifetime.

When you purchase Fighter Forge, you deal directly with the engineers who cut, weld, and inspect your arena.
      `,
      tags: ["Manufacturing", "Steel Fabrication", "Quality Control", "Made In India"]
    },
    {
      id: "upcoming-combat-gear-ergonomics",
      slug: "upcoming-gear-science-behind-fighter-forge-boxing-gloves",
      title: "Upcoming Combat Gear: The Science Behind Fighter Forge Ergonomic Gloves & Armor",
      category: "Arena News & Events",
      author: "Fighter Forge R&D Team",
      date: "September 28, 2026",
      readTime: "4 min read",
      image: "https://images.unsplash.com/photo-1509563459871-33161a0eb649?q=80&w=1200&auto=format&fit=crop",
      excerpt: "A preview of our upcoming pro sparring gloves, shin guards, and combat duffels—engineered with multi-layered shock dissipation foam.",
      content: `
After outfitting hundreds of fight gyms with rings and cages, our fighters demanded gear forged with the same brutal standard.

Coming soon from Fighter Forge:
- **Pro Sparring Boxing Gloves (12oz, 14oz, 16oz):** Anatomical fist alignment with triple-density injection foam and reinforced wrist stability.
- **MMA Competition Gloves:** Ergonomic curve to minimize eye poke risk while maximizing thumb articulation for submissions.
- **Heavy Combat Duffel Bags:** Military-grade ripstop fabric with ventilated wet gear compartments.

Join our Insider WhatsApp Group or submit your gear design ideas below to get early prototype testing access!
      `,
      tags: ["Combat Gear", "Boxing Gloves", "Coming Soon", "Gear R&D"]
    }
  ],

  // ==========================================
  // COMING SOON GEAR & COMMUNITY INITIATIVES
  // ==========================================
  upcomingGear: {
    title: "GEAR LOCKER: COMING SOON",
    subtitle: "BOXING GLOVES & MORE COMBAT GEAR",
    description: "We are finalizing our pro-grade sparring gloves, fight shorts, shin armor, and heavy combat bags. Built with genuine leather, high-density multi-layer foam, and the Fighter Forge shield.",
    categories: [
      { name: "Pro Boxing Gloves (12oz, 14oz, 16oz)", status: "Prototype Testing" },
      { name: "MMA Pro Sparring & Fight Gloves", status: "Design Finalized" },
      { name: "Heavy Combat Duffels & Gear Bags", status: "Materials Sourcing" },
      { name: "Muay Thai & MMA Shin Guards", status: "Engineering Phase" }
    ]
  },

  // ==========================================
  // EVENT RENTALS (NATIONWIDE INDIA - IPBL & PRO MMA)
  // ==========================================
  eventRentals: {
    badge: "NATIONWIDE EVENT RENTALS",
    title: "RENT BOXING RINGS & MMA CAGES FOR EVENTS IN INDIA",
    tagline: "Official Arena Rental Partner for IPBL (India Pro Boxing League) & Pro MMA Events",
    description: "We provide competition-standard Boxing Rings and MMA Cages on rental for professional events across India—including IPBL (India Pro Boxing League), state championships, and mid-pro to UFC-level fight promotions. Complete package includes structural steel arena, shock-absorbing platform, on-site setup crew, and teardown.",
    features: [
      "Official IPBL (India Pro Boxing League) standard rings",
      "Unified Rules 20ft & 24ft Elevated Championship MMA Octagons",
      "Full professional setup, leveling & dismantle crew included",
      "Custom sponsor branding available for canvas, skirts & corner pads",
      "Heavy acoustic subfloor dampening for zero camera bounce",
      "Nationwide express logistics & on-time event dispatch across India"
    ],
    supportedEvents: [
      "IPBL (India Pro Boxing League)",
      "Pro MMA Fight Nights & Title Fights",
      "State & National Boxing Tournaments",
      "Broadcast, OTT & Televised Combat Shows",
      "Collegiate & Invitational Fight Galas"
    ]
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { siteConfig };
}



// --- MODULE: storiesData.js ---
/**
 * FIGHTER FORGE — STORIES & KNOWLEDGE BASE DATA
 * 
 * Central structured data store for all combat sports technical guides,
 * equipment buyer's guides, facility construction blueprints, and arena news.
 * 
 * To add a new story in the future:
 * 1. Add a new story object into the `stories` array below.
 * 2. Fill in all required fields (slug, title, metaTitle, metaDescription, category,
 *    tags, heroImage, heroImageAlt, author, datePublished, dateModified, readingTime,
 *    excerpt, directAnswer, tableOfContents, sections, faqList, relatedSlugs).
 * 3. Rebuild the bundle (`node scratch/make_bundle.js && node scratch/build_index.js`).
 */

const stories = [
  {
    slug: 'how-to-build-mma-cage',
    title: 'How to Build an MMA Cage: Dimensions, Materials, Costs and Construction Guide',
    metaTitle: 'How to Build an MMA Cage: Sizing, Cost & Safety Guide',
    metaDescription: 'Complete technical guide to building an MMA cage in India: standard octagon sizes, structural steel specs, safety padding, canvas, and estimated costs in INR.',
    category: 'Training Facilities',
    tags: ['MMA Cage', 'Octagon Construction', 'Gym Setup', 'Combat Sports Facility', 'Cage Engineering'],
    heroImage: './assets/story-how-to-build-mma-cage.jpg',
    heroImageAlt: 'Official UFC-Standard MMA Octagon Blueprint: 30x30ft Fighting Area, 4ft Raised Platform, 4ft Catwalk, and Structural Steel Framing Specifications',
    author: 'Fighter Forge Arena Engineering Team',
    datePublished: '2026-11-05',
    dateModified: '2026-11-10',
    readingTime: '9 min read',
    excerpt: 'A comprehensive technical blueprint on building professional MMA cages, from modular foundation geometry and vinyl-coated mesh to championship platform heights and India cost breakdowns.',
    directAnswer: 'Building a regulation MMA cage requires a high-tensile structural steel tubular chassis, 3.8mm to 4.0mm heavy vinyl-coated chain-link mesh, 30mm–40mm high-density EVA sub-mat padding, and heavy-duty 8-post corner bumpers. Basic floor-mounted gym cages (12ft–16ft) cost approximately ₹1.20 L to ₹1.75 L in India, while full 30ft elevated competition octagons range from ₹5.00 L to ₹5.50 L. All structural welding and load calculations must be certified to prevent catastrophic ring collapse under fighter impact.',
    tableOfContents: [
      { id: 'dimensions-standards', title: '1. Standard Cage Dimensions: Octagons vs Hexagons' },
      { id: 'platform-fence-heights', title: '2. Platform Elevation and Fence Heights' },
      { id: 'materials-specs', title: '3. Essential Materials and Engineering Specifications' },
      { id: 'safety-padding-doors', title: '4. Corner Padding, Rail Bumpers, and Entry Doors' },
      { id: 'step-by-step-construction', title: '5. Step-by-Step Construction Overview' },
      { id: 'tools-materials-list', title: '6. Required Tools and Structural Equipment' },
      { id: 'cost-breakdown-india', title: '7. Estimated Costs in India (Basic vs Competition)' },
      { id: 'safety-inspections', title: '8. Safety Standards and Inspection Checklist' },
      { id: 'diy-vs-manufacturer', title: '9. DIY Fabrication vs Professional Manufacturing' },
      { id: 'routine-maintenance', title: '10. Maintenance and Sanitization Protocols' },
      { id: 'frequently-asked-questions', title: '11. Frequently Asked Questions (FAQ)' }
    ],
    sections: [
      {
        id: 'dimensions-standards',
        heading: 'Standard Cage Dimensions: Octagons vs Hexagons',
        content: `When designing a Mixed Martial Arts (MMA) enclosure, the overall geometry dictates fighter footwork, ringmanship, and camera sightlines. The two most common geometric footprints are the 8-sided Octagon and the 6-sided Hexagon.

• **Official Championship Octagon (30 ft / 9.1m):** The gold standard popularized by premier global promotions like the UFC. Measured from opposite fence line to fence line, it provides approximately 750 square feet of fighting area. This vast footprint allows ample lateral footwork, takedown defense, and recovery distance for heavyweights and agile strikers.
• **Pro Club & Gym Octagon (20 ft to 24 ft / 6.1m to 7.3m):** The most popular commercial configuration across top Indian combat facilities. At 20ft to 24ft, athletes experience authentic wall-walking and cage-pinning dynamics without consuming the entire gym floor plan.
• **Compact Training Hexagon (12 ft to 16 ft / 3.6m to 4.8m):** Hexagonal cages feature 6 sides rather than 8, which simplifies frame joints while reducing steel fabrication costs. They are ideal for grappling wall-drill stations, striking clinch work, and boutique academies where ceiling clearance or floor space is constrained.`
      },
      {
        id: 'platform-fence-heights',
        heading: 'Platform Elevation and Fence Heights',
        content: `Enclosures vary significantly depending on whether they are installed for daily club sparring or televised stadium championships:

• **Floor-Level Cages (0 cm platform):** Anchored directly into the concrete slab via chemical wedge anchors or resting on an integrated perimeter frame. Eliminates fall hazards from heights, requires no stairs or scaffolding, and minimizes insurance liability for general membership training.
• **Semi-Elevated / Low Platforms (30 cm to 60 cm / 1 ft to 2 ft):** Provides clear visual sightlines for coaches and judges seated at ring-side while maintaining ease of access with a single step.
• **Championship Elevated Platforms (90 cm to 120 cm / 3 ft to 4 ft):** Mandatory for broadcast events and arena spectator seating (such as IPBL and national fight nights). Elevates the fighters above ringside camera crews, judges, and medical personnel. Requires heavy structural cross-bracing and modular access stairs.

**Fence Height:** Regulation fence panels measure between 5 ft 6 in and 6 ft (1.7m to 1.83m) above the mat surface. This prevents combatants from toppling over the top rail during high clinch battles while allowing unobstructed overhead arena lighting.`
      },
      {
        id: 'materials-specs',
        heading: 'Essential Materials and Engineering Specifications',
        content: `An MMA cage must endure instantaneous dynamic shock loads exceeding 1,200 kg when two 90 kg fighters collide against the fence at full speed. Inferior hardware results in fence blowout or structural failure.

1. **Structural Steel Framing:** Corner posts must be fabricated from heavy-gauge structural steel pipe (minimum 100mm / 4-inch nominal outer diameter with 3.5mm to 4.5mm wall thickness). Horizontal perimeter rails require 50mm × 50mm square hollow section (SHS) or 48mm round steel pipe.
2. **Vinyl-Coated Chain-Link Mesh:** Regular galvanized chain link from hardware stores will slice fighters' fingers, toes, and faces. Commercial cages use heavy 9-gauge or 10-gauge core wire encapsulated in a thick, smooth PVC/vinyl coating (total thickness 3.8mm to 4.2mm). The mesh is typically 50mm (2-inch) diamond weave, tightly tensioned to flex without sagging.
3. **Sub-Floor Platform Decks:** Elevated models utilize 25mm thick marine-grade cross-laminated plywood or heavy tongue-and-groove pine timber. Sub-frames must feature under-deck vibration dampeners to eliminate hollow drumming noises.
4. **Under-Mat Impact Foam:** Beneath the canvas lies 30mm to 40mm of cross-linked high-density EVA or bonded polyurethane foam (minimum 180–220 kg/m³ density). This absorbs impact from suplexes and double-leg slams while remaining firm enough for rapid pivot footwork.
5. **Heavy-Duty Non-Slip Canvas:** The top surface is tailored from 18oz to 22oz heavy-duty cotton duck canvas or non-tear textured PVC vinyl. Canvas provides superior grip when sweat accumulates, whereas smooth PVC is faster to wipe down between sessions.`
      },
      {
        id: 'safety-padding-doors',
        heading: 'Corner Padding, Rail Bumpers, and Entry Doors',
        content: `Safety is dictated by padding quality and latch engineering:

• **Corner Post Pads:** All 8 vertical posts inside the fighting perimeter must be encapsulated with full-length 2-inch to 3-inch (50mm–75mm) high-density shock foam, clad in heavy 650 GSM commercial vinyl.
• **Top & Bottom Rail Bumpers:** Continuous horizontal tubular foam padding encases every perimeter steel rail. Fighters routinely bounce off the top rail; unpadded metal rails cause severe spinal and head contusions.
• **Safety Door Systems:** Regulation cages feature either one or two access doors. Doors must open outwards or swing both ways on heavy-duty industrial barrel hinges. The locking latch must feature a zero-pinch recessed mechanism with secondary safety pins, wrapped in protective foam flaps so fighters cannot catch limbs or toes during grappling exchanges.`
      },
      {
        id: 'step-by-step-construction',
        heading: 'Step-by-Step Construction Overview',
        content: `Constructing a modular commercial MMA cage involves a strict sequence of mechanical assembly:

1. **Site Layout & Foundation Squaring:** Mark the center point and chalk the octagon vertices using geometric trigonometric triangulation (equal radius to all 8 corner posts). Ensure at least 4 to 6 feet of clearance around the perimeter for walkarounds.
2. **Post Anchorage & Sub-Frame Assembly:** Bolt down modular base ring spreader bars connecting the 8 corner posts. For elevated platforms, assemble the central support pillars, perimeter ring beams, and interlocking cross-girders.
3. **Deck Laying:** Screw down the marine plywood sheets with recessed countersunk fasteners. Verify zero lip overhang between adjacent boards.
4. **Foam Layering:** Lay out interlocking high-density EVA shock tiles. Tape all seams with heavy vinyl flooring tape to prevent tile drift under athletic torque.
5. **Canvas Tensioning:** Lay the canvas centrally, allow it to settle, and secure it around the perimeter rim using heavy bungee cord lace or under-deck ratcheted eyelets. The mat must be drum-tight with zero wrinkles.
6. **Fence Panel Installation:** Bolt the modular steel mesh panels to the corner posts using high-tensile Grade 8.8 bolts with nylon locknuts. Ensure tension wires keep the mesh uniformly taut across each section.
7. **Bumper & Corner Pad Clamping:** Wrap the top, bottom, and vertical posts with industrial velcro-sealed high-density vinyl foam protectors.
8. **Stairs & Skirting:** Attach non-slip steel access stairs with double handrails and hang the exterior perimeter skirt.`
      },
      {
        id: 'tools-materials-list',
        heading: 'Required Tools and Structural Equipment',
        content: `To execute this build, standard professional mechanical tools are required:

• **Tools:** Heavy socket set and ratchet wrenches (17mm, 19mm, 24mm), digital spirit level, laser measuring tape, torque wrench, impact driver, high-strength tension puller (come-along winch), and heavy-duty staple/cable wire cutters.
• **Hardware:** M12 and M16 high-tensile Grade 8.8 zinc-plated bolts with double washers and nylon-insert locknuts; heavy-gauge turnbuckles or tension bars; high-tensile wire rope (6mm aircraft cable) for mesh tensioning; industrial canvas perimeter eyelets.
• **Safety Gear:** Steel-toed boots, protective gloves, and eye protection during frame erection.`
      },
      {
        id: 'cost-breakdown-india',
        heading: 'Estimated Costs in India (Basic vs Competition)',
        content: `In the Indian combat sports market, raw material prices fluctuate with steel commodity indices. Below is an approximate expenditure estimate for Indian gym owners and promoters:

| Cage Tier & Geometry | Size / Diameter | Platform Elevation | Typical Price Range (INR) | Best Suited For |
| :--- | :--- | :--- | :--- | :--- |
| **Modular Wall / Floor Hexagon** | 12 ft × 12 ft (3.6m) | Floor Level (0 cm) | **₹1.20 L – ₹1.45 L** | Grappling gyms, personal training, wall drill corners |
| **Club Floor Octagon** | 16 ft to 20 ft (4.8m – 6.1m) | Floor Level (0 cm) | **₹1.75 L – ₹2.50 L** | MMA Academies, commercial fight gyms |
| **Semi-Elevated Club Octagon** | 18 ft to 24 ft (5.5m – 7.3m) | Low (30 cm – 60 cm) | **₹2.80 L – ₹3.95 L** | Regional tournaments, fight academies, media sparring |
| **Pro Championship Octagon** | 28 ft to 30 ft (8.5m – 9.1m) | High (90 cm – 120 cm) | **₹5.00 L – ₹5.50 L** | Televised promotions, IPBL/national bouts, arena events |

*Note: Custom multi-sponsor canvas digital sublimation printing, custom powder-coat hues (red/gold/matte black), and dual-door referee entry access add nominal customization fees.*`
      },
      {
        id: 'safety-inspections',
        heading: 'Safety Standards and Inspection Checklist',
        content: `Before allowing any athlete inside the enclosure, conduct a rigorous multi-point safety inspection:

1. **Welding & Shear Strength:** Check all post baseplates, corner brackets, and joint welds. No hairline cracks, incomplete penetration, or porous welds are permitted.
2. **Pinch Points & Wire Burrs:** Run gloved hands over the entire chain-link fence surface. Confirm that all wire cut ends face outwards away from fighters and are capped with protective PVC.
3. **Impact Rigidity:** Push vigorously against each panel center. The fence should deflect slightly (20mm–40mm) to absorb kinetic shock, but must never touch external structural beams.
4. **Turnbuckle & Bolt Torque:** Verify that all M12/M16 bolts are torqued to manufacturer specifications with nylon locknuts fully engaged.
5. **Canvas Firmness:** Walk the entire perimeter; confirm there are no soft hollow voids or canvas bunched areas that could catch an athlete's toes during a takedown scramble.`
      },
      {
        id: 'diy-vs-manufacturer',
        heading: 'DIY Fabrication vs Professional Manufacturing',
        content: `Gym owners often contemplate hiring a local neighborhood fabricator to weld an octagon from scratch. While tempting from a cost perspective, DIY combat enclosures carry grave structural risks:

• **The Risk of Improper Fence Mesh:** Local hardware stores stock thin galvanized mesh that easily unweaves or shears upon athlete impact, posing severe puncture and laceration hazards.
• **Inadequate Structural Engineering:** Certified arena manufacturers like Fighter Forge engineer interlocking laser-cut modular steel frames capable of quick assembly and disassembly in under 3 hours without on-site welding.
• **Re-sale & Event Rental Value:** Factory-built modular cages retain high commercial resale value and can be rented out for regional fight nights, generating substantial secondary revenue for gym owners.`
      },
      {
        id: 'routine-maintenance',
        heading: 'Maintenance and Sanitization Protocols',
        content: `MMA cages harbor sweat, saliva, and bodily moisture. A daily sanitization routine protects members against ringworm, staph, and mat herpes:

• **Daily:** Sweep canvas and mop using hospital-grade, non-bleach quaternary ammonium disinfectant solutions.
• **Weekly:** Wipe down vinyl fence rails, corner bumper pads, and door handles with disinfectant wipes. Inspect mesh tension wires.
• **Monthly:** Torque-check all frame bolts, examine sub-mat foam for compression divots, and inspect door barrel hinges for smooth, silent operation. Lubricate hinges with non-toxic white lithium grease.`
      }
    ],
    faqList: [
      {
        question: 'How big is an official MMA cage?',
        answer: 'The official UFC competition octagon measures 30 feet (9.1 meters) in diameter from fence line to fence line, standing 6 feet high with a platform elevated 3 to 4 feet off the arena floor. Training and club cages typically range between 16 feet and 24 feet.'
      },
      {
        question: 'What is the difference between an MMA cage and an octagon?',
        answer: 'An octagon is specifically an 8-sided polygon cage structure. All octagons are cages, but cages can also be hexagonal (6-sided) or round/circular. Octagonal geometry provides wider corner angles (135 degrees), preventing fighters from becoming irreversibly trapped in sharp 90-degree corners.'
      },
      {
        question: 'How much does an MMA cage cost in India?',
        answer: 'In India, a basic floor-mounted training cage (12ft to 16ft) costs between ₹1.20 Lakh and ₹1.75 Lakh. Mid-sized elevated club models (18ft to 24ft) cost ₹2.80 Lakh to ₹3.95 Lakh, while full 28ft to 30ft elevated championship octagons range from ₹5.00 Lakh to ₹5.50 Lakh depending on custom branding and platform height.'
      },
      {
        question: 'Can I build an MMA cage at home or in a garage gym?',
        answer: 'Yes, floor-level modular cages (12ft to 14ft hexagon or octagon) can be installed in garages or home gyms with minimum ceiling clearances of 9 to 10 feet. Floor cages require no platform scaffolding and bolt directly to flat concrete floors.'
      },
      {
        question: 'What flooring and padding is used inside an MMA cage?',
        answer: 'Professional cages use 30mm to 40mm high-density cross-linked EVA or polyurethane impact-absorbing foam overlaid with an anti-slip 18oz to 22oz cotton duck canvas or heavy textured PVC mat to ensure fighter safety during takedowns.'
      }
    ],
    relatedSlugs: ['how-to-build-boxing-ring', 'best-boxing-gloves', 'how-to-remove-smell-from-boxing-gloves']
  },
  {
    slug: 'how-to-build-boxing-ring',
    title: 'How to Build a Boxing Ring: Regulation Sizes, Engineering, Ropes and India Costs',
    metaTitle: 'How to Build a Boxing Ring: Dimensions & Cost India',
    metaDescription: 'Step-by-step engineering guide to building a professional boxing ring in India: BFI standards, rope spacing, canvas padding, steel chassis, and INR costs.',
    category: 'Training Facilities',
    tags: ['Boxing Ring', 'Ring Construction', 'BFI Standards', 'Gym Engineering', 'Boxing Equipment'],
    heroImage: './assets/story-how-to-build-boxing-ring.jpg',
    heroImageAlt: 'Official Boxing Federation of India (BFI) Standard Boxing Ring Blueprint: 24x24ft Platform, 20x20ft Inside Ropes, 4-Inch Pipe, 100cm Elevation, and 4-Rope Rigging Details',
    author: 'Fighter Forge Arena Engineering Team',
    datePublished: '2026-11-06',
    dateModified: '2026-11-10',
    readingTime: '8 min read',
    excerpt: 'Detailed technical blueprint for constructing competition-grade boxing rings complying with World Boxing and BFI specifications, including rope physics, canvas tensioning, and cost breakdowns in India.',
    directAnswer: 'Building an official boxing ring requires 4 corner posts fabricated from minimum 4-inch (100mm) structural steel pipe, a cross-braced interlocking chassis, 20mm–25mm high-density shock foam, and 4 vinyl-covered steel ropes spaced at regulation heights. In India, gym floor rings cost approximately ₹1.40 L to ₹1.70 L, while 100cm championship elevated rings (20ft to 25.6ft) range from ₹3.70 L to ₹4.25 L. International amateur and pro regulations require a minimum 85cm outer apron outside the ropes.',
    tableOfContents: [
      { id: 'ring-dimensions-standards', title: '1. Standard Ring Dimensions & Governing Bodies' },
      { id: 'platform-apron-clearance', title: '2. Platform Elevation, Decking & Apron Clearance' },
      { id: 'sub-floor-padding-canvas', title: '3. Sub-Floor Impact Padding & Canvas Mat' },
      { id: 'rope-turnbuckle-system', title: '4. The 4-Rope System, Turnbuckles & Spacers' },
      { id: 'corner-pads-stairs', title: '5. Corner Pads, Posts & Corner Stairs' },
      { id: 'step-by-step-ring-build', title: '6. Step-by-Step Build Overview' },
      { id: 'training-vs-competition-table', title: '7. Training Ring vs Competition Ring Comparison' },
      { id: 'boxing-ring-cost-india', title: '8. Boxing Ring Costs in India (INR Ranges)' },
      { id: 'structural-safety-maintenance', title: '9. Structural Safety, Rigidity & Maintenance' },
      { id: 'frequently-asked-questions', title: '10. Frequently Asked Questions (FAQ)' }
    ],
    sections: [
      {
        id: 'ring-dimensions-standards',
        heading: 'Standard Ring Dimensions & Governing Bodies',
        content: `Boxing ring sizes vary between training gyms, Olympic amateur governing bodies (IBA, World Boxing, Boxing Federation of India - BFI), and professional sanctioning organizations (WBC, WBA, IBF, WBO).

• **Inside Ropes vs Outer Platform:** Ring size is properly specified by two measurements: the outer platform footprint and the inner fighting area bounded inside the ropes.
• **Championship Standard (24 ft × 24 ft Outer / 20 ft × 20 ft Inside):** Required for sanctioned title fights and major national tournaments. Provides 400 square feet of inner canvas, allowing stick-and-move boxers sufficient room to circle away from heavy punchers.
• **International Amateur Spec (25.6 ft × 25.6 ft / 7.8m × 7.8m Outer):** Conforms with top Olympic and World Boxing tournament specifications with extended 85cm outer perimeter aprons.
• **Gym & Club Models (12 ft to 18 ft Outer):** Compact setups designed for routine gym sparring, youth training, and cardio boxing where space optimization is critical.`
      },
      {
        id: 'platform-apron-clearance',
        heading: 'Platform Elevation, Decking & Apron Clearance',
        content: `A boxing ring is subject to continuous rhythmic footwork, pivots, and fighter impacts:

• **Floor-Level Rings (Ground Level):** Mounted directly to concrete or wooden gym sub-floors with perimeter tubular framing. Popular for fitness clubs because they eliminate elevation fall risks and conserve vertical ceiling height.
• **Low Elevated Rings (45 cm to 60 cm / 1.5 ft to 2 ft):** Offers elevation aesthetics and coach eye-level observation while requiring only two steps for entry.
• **Championship Elevated Platforms (100 cm / 3.3 ft):** The mandatory height for sanctioned pro boxing and BFI championships. The 100 cm platform elevates fighters above ringside officials, scorekeepers, timekeepers, and ring-announcers.
• **Ring Apron Clearance:** Regulation rings require an apron extending at least 45 cm to 85 cm (18 to 33 inches) beyond the rope line. This apron prevents boxers who get knocked through the ropes from plummeting to the arena floor.`
      },
      {
        id: 'sub-floor-padding-canvas',
        heading: 'Sub-Floor Impact Padding & Canvas Mat',
        content: `The acoustic feedback and impact absorption of a ring define the fighter experience:

1. **Structural Timber Deck:** 25mm to 30mm thick marine-grade cross-bonded plywood or seasoned tongue-and-groove pine planks supported by transverse steel joists every 400mm to eliminate deck sag.
2. **Impact-Absorbing Under-Pad:** High-density closed-cell EVA or bonded felt-foam padding (20mm to 25mm thickness, minimum 200 kg/m³ density). It must be firm enough to prevent ankle roll during explosive lateral shifts, yet soft enough to pass Head Injury Criterion (HIC) tests during knockdowns.
3. **Heavy-Duty Non-Slip Canvas:** 18oz to 22oz heavy-weave cotton duck canvas. Canvas absorbs sweat without becoming slick, providing essential traction for leather-soled boxing boots. The canvas is tensioned through perimeter brass grommets with heavy bungee or ratchet cords under the apron.`
      },
      {
        id: 'rope-turnbuckle-system',
        heading: 'The 4-Rope System, Turnbuckles & Spacers',
        content: `Modern safety standards mandate a 4-rope configuration (vintage 3-rope designs are obsolete due to fighter head entrapment risks):

• **Rope Diameters & Construction:** 30mm to 40mm thick steel aircraft cable (minimum 6mm to 8mm 7×19 core) wrapped in high-density tubular foam and encased in smooth non-abrasive vinyl or velvet covers.
• **Official Rope Heights (measured from canvas):**
  - Rope 1 (Bottom): 40 cm (15.7 in)
  - Rope 2: 71 cm (28 in)
  - Rope 3: 102 cm (40 in)
  - Rope 4 (Top): 132 cm (52 in)
• **Vertical Rope Spacer Straps:** 8 heavy canvas or nylon straps (2 per side) vertically lock the 4 ropes together, preventing ropes from spreading apart when a boxer is driven against them.
• **Turnbuckles & Tensioning:** Heavy-duty M20 or M24 forged steel turnbuckles connect each rope to the corner post, protected by thick wrap-around padded covers.`
      },
      {
        id: 'corner-pads-stairs',
        heading: 'Corner Pads, Posts & Corner Stairs',
        content: `The ring corners dictate both safety and bout operation:

• **Corner Post Specifications:** 4 vertical corner posts made from heavy structural steel pipe (minimum 100mm / 4-inch OD with 4mm wall thickness). Under tension, the ropes exert inwards forces exceeding 3,000 kg; posts must be cross-braced to avoid inward bending.
• **Corner Cushion Color Coding:**
  - Red Corner: 1 Red Pad (assigned to the higher-seeded boxer)
  - Blue Corner: 1 Blue Pad (assigned to the visiting boxer)
  - Neutral Corners: 2 White Pads (where fighters must wait during knockdowns)
• **Access Stairs:** Elevated rings require 3 sets of stairs: Red Corner (fighter/coaches), Blue Corner (fighter/coaches), and Neutral Corner (Doctor, Referee, Ring Girls).`
      },
      {
        id: 'step-by-step-ring-build',
        heading: 'Step-by-Step Build Overview',
        content: `A systematic approach to assembling a modular competition boxing ring:

1. **Chassis Squaring:** Position the 4 corner post assemblies and connect the outer perimeter box beams. Verify diagonal measurements are identical to ensure a true square.
2. **Cross-Beam & Joist Interlocking:** Lock internal structural support joists in place.
3. **Deck Laying:** Secure tongue-and-groove decking panels with countersunk screws.
4. **Padding Placement:** Lay high-density foam sheets edge-to-edge, taping seams with reinforcing vinyl tape.
5. **Canvas Stretching:** Position canvas centrally, stretch uniformly, and lash under-apron eyelets with ratcheted lacing cords.
6. **Rope Rigging:** Anchor turnbuckles, thread cables through vinyl covers, and tension each rope to regulation rigidity.
7. **Corner Pad & Spacer Fitting:** Strap on the color-coded corner bumpers and lock the 8 vertical anti-spread rope straps in place.`
      },
      {
        id: 'training-vs-competition-table',
        heading: 'Training Ring vs Competition Ring Comparison',
        content: `Understanding key architectural differences helps gym managers choose the right specification:

| Feature / Metric | Training / Club Ring | Official Competition Ring |
| :--- | :--- | :--- |
| **Outer Platform Dimensions** | 12×12 ft to 18×18 ft | 20×20 ft to 25.6×25.6 ft |
| **Inner Fighting Dimensions** | 10×10 ft to 16×16 ft | 18×18 ft to 20×20 ft |
| **Platform Height** | Floor Level (0 cm) to 60 cm Low | 100 cm (approx. 3.3 ft) High |
| **Rope Count** | 3 to 4 Ropes | Strictly 4 Ropes (Steel Core) |
| **Apron Width** | 30 cm – 45 cm | Minimum 50 cm – 85 cm Clearance |
| **Access Stairs** | 0 to 1 Set | 3 Independent Staircases |
| **Sanctioning Suitability** | In-house sparring, daily fitness | BFI, World Boxing, WBC/WBA Bouts |`
      },
      {
        id: 'boxing-ring-cost-india',
        heading: 'Boxing Ring Costs in India (INR Ranges)',
        content: `Fighter Forge manufactures boxing rings domestically in India to international specifications, providing substantial cost savings over European imports:

| Ring Model & Spec | Outer Footprint | Platform Elevation | Standard Price Range (INR) | Ideal Use Case |
| :--- | :--- | :--- | :--- | :--- |
| **Floor Boxing Ring** | 12 ft × 12 ft | Ground Level (0 cm) | **₹1.40 L** | Small studio, boutique boxing gym |
| **Floor Boxing Ring** | 14 ft × 14 ft | Ground Level (0 cm) | **₹1.50 L** | Standard training facility |
| **Floor Boxing Ring** | 16 ft × 16 ft | Ground Level (0 cm) | **₹1.70 L** | Commercial combat gym |
| **Low-Profile Ring (1-2 ft)** | 12 ft × 12 ft | 45 cm – 60 cm High | **₹2.00 L** | Elevated aesthetic for compact gym |
| **Low-Profile Ring (1-2 ft)** | 14 ft × 14 ft | 45 cm – 60 cm High | **₹2.20 L** | Medium-sized boxing academy |
| **Low-Profile Ring (1-2 ft)** | 16 ft × 16 ft | 45 cm – 60 cm High | **₹2.40 L** | Competitive sparring club |
| **Low-Profile Ring (1-2 ft)** | 18 ft × 18 ft | 45 cm – 60 cm High | **₹2.60 L** | Large training gym |
| **Low-Profile Ring (1-2 ft)** | 20 ft × 20 ft | 45 cm – 60 cm High | **₹3.10 L** | State tournament host club |
| **Championship Pro Ring (3 ft)** | 16 ft × 16 ft | 100 cm High | **₹2.65 L** | Compact arena setup |
| **Championship Pro Ring (3 ft)** | 18 ft × 18 ft | 100 cm High | **₹2.90 L** | Regional championship platform |
| **Championship Pro Ring (3 ft)** | 20 ft × 20 ft | 100 cm High | **₹3.70 L** | Official BFI / Pro fight night |
| **Championship Pro Ring (3 ft)** | 24 ft × 24 ft | 100 cm High | **₹3.95 L** | Full-scale pro championship |
| **Championship Competition (3 ft)** | 25.6 ft × 25.6 ft | 100 cm High | **₹4.25 L** | International World Boxing standard |`
      },
      {
        id: 'structural-safety-maintenance',
        heading: 'Structural Safety, Rigidity & Maintenance',
        content: `A boxing ring is an athletic apparatus under continuous mechanical tension:

• **Turnbuckle Tension Verification:** Check rope tension weekly. A slack top rope fails to rebound a fighter and can cause an athlete to tumble backwards over the ropes.
• **Post Deflection Checks:** Inspect corner post welds for hairline fatigue cracks every month.
• **Canvas Sanitization:** After every sparring session, mist the canvas with anti-fungal disinfectant solution and allow to dry completely to prevent athlete ringworm infections.`
      }
    ],
    faqList: [
      {
        question: 'What size is an official boxing ring?',
        answer: 'Under international governing bodies (such as BFI, World Boxing, and pro sanctioning bodies), an official championship boxing ring measures 24ft × 24ft outer platform with 20ft × 20ft inside the ropes. International Olympic formats often use a 25.6ft × 25.6ft outer platform with an 85cm outer apron.'
      },
      {
        question: 'How many ropes does a modern boxing ring have?',
        answer: 'Modern boxing safety regulations mandate strictly 4 ropes. Old 3-rope rings have been discontinued across sanctioned competition because fighters risked falling between widely spaced ropes or getting caught by the neck.'
      },
      {
        question: 'How high is a regulation boxing ring platform?',
        answer: 'An official competition boxing ring platform is 100 cm (approximately 3.3 feet / 39.4 inches) above the arena floor. Training rings in gyms are frequently floor-level (0 cm) or low-profile (45 cm to 60 cm) to conserve ceiling height.'
      },
      {
        question: 'How much does a boxing ring cost in India?',
        answer: 'In India, a basic floor-mounted boxing ring costs between ₹1.40 Lakh and ₹1.70 Lakh. Low-profile elevated rings (1-2 ft) range from ₹2.00 Lakh to ₹3.10 Lakh, while full 100cm championship elevated rings (20ft to 25.6ft) range from ₹3.70 Lakh to ₹4.25 Lakh.'
      },
      {
        question: 'How thick should the padding be under the boxing canvas?',
        answer: 'Regulation boxing rings require 20mm to 25mm of high-density closed-cell EVA or bonded felt-foam padding beneath the canvas to absorb athlete falls while preserving firm footing for rapid pivots.'
      }
    ],
    relatedSlugs: ['how-to-build-mma-cage', 'best-boxing-gloves', 'how-to-remove-smell-from-boxing-gloves']
  },
  {
    slug: 'best-boxing-gloves',
    title: 'Best Boxing Gloves: Complete Buyer\'s Guide by Weight, Material and Price',
    metaTitle: 'Best Boxing Gloves: Weight, Material & Size Guide',
    metaDescription: 'Complete boxing glove buyer guide: how to choose ounces (oz) by body weight, genuine leather vs synthetic, lace vs velcro, brand guide, and India prices.',
    category: 'Gear Guides',
    tags: ['Boxing Gloves', 'Gear Guide', 'Boxing Equipment', 'Sparring Gear', 'Combat Sports Gear'],
    heroImage: './assets/story-best-boxing-gloves.jpg',
    heroImageAlt: "Best Boxing Gloves Buyer's Guide: Ounce Weight Matrix (10oz–16oz), Leather vs Synthetic, Sparring vs Heavy Bag Specifications",
    author: 'Fighter Forge Equipment Specialists',
    datePublished: '2026-11-07',
    dateModified: '2026-11-10',
    readingTime: '9 min read',
    excerpt: 'An unbiased, comprehensive buyer\'s guide breaking down glove weights in ounces, leather grades, padding types, wrist support, and price tiers in India.',
    directAnswer: 'The best boxing gloves depend strictly on your intended use: 12oz to 14oz gloves are optimal for heavy bag and pad conditioning, while 16oz gloves are mandatory for safe gym sparring across most adult weight divisions. Genuine cowhide leather provides multi-year durability and breathability, whereas high-grade synthetic PU offers accessible entry pricing. In India, reliable beginner gloves cost ₹1,200 to ₹2,500, while premium leather training gloves range from ₹6,000 to ₹15,000+.',
    tableOfContents: [
      { id: 'gloves-by-purpose', title: '1. Choosing Gloves by Training Purpose' },
      { id: 'glove-weight-guide', title: '2. Glove Weight Guide (Oz by Body Weight & Use)' },
      { id: 'materials-breakdown', title: '3. Materials: Genuine Leather vs Synthetic' },
      { id: 'padding-types', title: '4. Padding Types & Fist Ergonomics' },
      { id: 'closure-types', title: '5. Closure Systems: Hook-and-Loop (Velcro) vs Lace-Up' },
      { id: 'wrist-support-safety', title: '6. Wrist Support, Splints & Thumb Alignment' },
      { id: 'price-tiers-india', title: '7. Price Tiers in India (INR Ranges)' },
      { id: 'popular-brands-overview', title: '8. Popular Brands Overview (Neutral Breakdown)' },
      { id: 'use-case-comparison-table', title: '9. Quick Comparison Table by Use Case' },
      { id: 'how-to-choose-checklist', title: '10. The 5-Step "How to Choose" Checklist' },
      { id: 'frequently-asked-questions', title: '11. Frequently Asked Questions (FAQ)' }
    ],
    sections: [
      {
        id: 'gloves-by-purpose',
        heading: 'Choosing Gloves by Training Purpose',
        content: `Boxing gloves are not one-size-fits-all tools. Using the wrong glove leads to fractured metacarpals or injured sparring partners:

• **Heavy Bag & Pad Work Gloves (10oz – 14oz):** Feature denser, firmer multi-layer foam engineered to absorb repetitive concussive impact against 100lb heavy bags without compacting. Compact profiles encourage correct knuckle placement.
• **Sparring Gloves (14oz – 18oz, 16oz Standard):** Built with softer, pillowy, shock-dispersing padding designed to safeguard your sparring partner's facial bones and brain. Most combat gyms will strictly ban you from the ring if your sparring gloves are under 16oz.
• **Amateur Competition Gloves (10oz – 12oz):** Regulated by amateur governing bodies (IBA/BFI) with designated white hitting surfaces and open palm construction.
• **Professional Fight Gloves (8oz – 10oz):** Lightweight, compact, and traditionally filled with horsehair or firm latex padding to maximize punching power transfer. Strictly lace-up closure.
• **All-Round Training Gloves (12oz – 14oz):** The best solution for beginners and fitness enthusiasts who want a single pair for heavy bag, mitt work, and partner drills.`
      },
      {
        id: 'glove-weight-guide',
        heading: 'Glove Weight Guide (Oz by Body Weight & Use)',
        content: `Glove sizes are measured in ounces (oz), representing the mass of internal padding rather than hand circumference:

| Athlete Body Weight | Bag & Pad Training | Technical Sparring | Pro Fight Standard |
| :--- | :--- | :--- | :--- |
| **Under 50 kg (Under 110 lbs)** | 10 oz – 12 oz | 14 oz | 8 oz |
| **50 kg – 65 kg (110 – 145 lbs)** | 12 oz | 14 oz – 16 oz | 8 oz – 10 oz |
| **65 kg – 80 kg (145 – 175 lbs)** | 12 oz – 14 oz | 16 oz | 10 oz |
| **80 kg – 95 kg (175 – 210 lbs)** | 14 oz – 16 oz | 16 oz – 18 oz | 10 oz |
| **Over 95 kg (Heavyweights 210+ lbs)**| 16 oz | 18 oz | 10 oz |`
      },
      {
        id: 'materials-breakdown',
        heading: 'Materials: Genuine Leather vs Synthetic',
        content: `The exterior shell determines longevity, moisture resistance, and tactile feel:

• **Genuine Top-Grain Cowhide / Buffalo Leather:** The pinnacle of durability. Molds naturally to your fist contours over months of training, breathes well, and withstands sweat acidity for 2 to 5 years of daily abuse. High initial investment, but lowest cost per session over time.
• **High-Grade Microfiber & Engineered PU:** Modern high-density synthetic polyurethanes (like engineered microfibers) rival genuine leather in tear resistance, wipe clean effortlessly, and require zero leather conditioning.
• **Basic Vinyl / PVC:** Common in entry-level department store gloves. Inexpensive, but prone to cracking, flaking, and severe odor retention within 3 to 6 months of hard sweat exposure.`
      },
      {
        id: 'padding-types',
        heading: 'Padding Types & Fist Ergonomics',
        content: `What is inside your glove dictates hand protection:

1. **Injection-Moulded Foam (IMF):** Uniform, pre-curved polyurethane foam injected as a single block. Excellent knuckle cushioning for beginners, consistent density, and maintains ergonomic fist curvature effortlessly.
2. **Layered Sandwich Foam (Latex + EVA + Sponge):** Found in professional training gloves. Combines high-density shock-dispersing outer foam with softer inner comfort foam, providing tactile knuckle feedback on heavy bags.
3. **Horsehair / Layered Puncher's Padding:** Used in professional championship bout gloves (such as Cleto Reyes). Extremely dense and compact, allowing maximum kinetic transfer through the knuckles.`
      },
      {
        id: 'closure-types',
        heading: 'Closure Systems: Hook-and-Loop (Velcro) vs Lace-Up',
        content: `Choosing the right closure depends on whether you have a coach on hand to lace you up:

• **Hook-and-Loop (Velcro):** The indispensable standard for gym workouts. Allows you to take gloves on and off in 5 seconds to drink water, check a timer, or take notes. Look for wide 3-inch to 4-inch wrist straps for adequate wrist anchoring.
• **Lace-Up Gloves:** Provides the ultimate custom fit and wrist stability. Distributes tension uniformly from forearm to palm. However, you cannot lace them yourself without specialized lace converters or an assistant coach.`
      },
      {
        id: 'wrist-support-safety',
        heading: 'Wrist Support, Splints & Thumb Alignment',
        content: `Wrist sprains and hyper-extensions are the most common injuries in combat sports:

• **Rigid Wrist Splints:** Many modern gloves feature dual-splinting systems that run from the back of the hand down the wrist, preventing backward bending upon off-center heavy bag hooks.
• **Attached Safety Thumb:** Always verify that the thumb is physically connected to the main glove body via a thick leather web or strap. This prevents your thumb from catching on elbows or eyes during sparring exchanges.`
      },
      {
        id: 'price-tiers-india',
        heading: 'Price Tiers in India (INR Ranges)',
        content: `What to expect across different price brackets in India:

• **Entry-Level / Fitness Tier (₹1,200 – ₹2,500):** Synthetic PU construction, injection foam, basic velcro. Perfect for beginners doing cardio kickboxing, introductory boxing classes, or light bag work 1-2 times weekly.
• **Intermediate Training Tier (₹2,800 – ₹6,500):** Quality microfibers or genuine buffalo leather, multi-layer padding, reinforced wrist wraps. Built for dedicated gym athletes training 3 to 4 times weekly.
• **Premium / Pro Leather Tier (₹7,000 – ₹18,000+):** Top-grain cowhide, hand-crafted stitching, authentic Thai or Mexican craftsmanship (or bespoke domestic leathercraft). Designed for competitive athletes and pros.`
      },
      {
        id: 'popular-brands-overview',
        heading: 'Popular Brands Overview (Neutral Breakdown)',
        content: `Combat sports athletes commonly choose from these well-established manufacturers:

• **Everlast:** The historic boxing brand. Offers affordable fitness gloves in department stores as well as respected pro-level fight gloves (Powerlock and MX lines).
• **Venum:** Renowned for eye-catching aesthetics, snug anatomical fit, and versatile semi-leather training gloves widely used in MMA academies.
• **Title Boxing:** Reliable workhorse gear offering exceptional value, dense foam padding, and dedicated heavy bag protection.
• **Cleto Reyes:** Legendary Mexican hand-crafted cowhide gloves with compact puncher's foam. Favored by pro knockout punchers.
• **Hayabusa:** Celebrated for innovative ergonomic engineering, dual-strap wrist stabilization (T3 system), and high-tech synthetic microfibers.
• **Fairtex & Twins Special:** Hand-crafted in Thailand. Renowned for plush padding, shorter cuffs suited for Muay Thai clinch catching, and indestructible leather.
• **Adidas Boxing:** Official Olympic supplier featuring IBA-certified amateur fight gloves and comfortable IMF training gloves.
• **Decathlon (Outshock):** Highly accessible entry-level gloves offering honest ergonomics and value for budget-conscious novices.

<!-- AFFILIATE_LINKS_PLACEHOLDER: Verified equipment distributor links will be added here -->`
      },
      {
        id: 'use-case-comparison-table',
        heading: 'Quick Comparison Table by Use Case',
        content: `| Training Activity | Recommended Oz | Ideal Padding Type | Best Closure | Key Priority |
| :--- | :--- | :--- | :--- | :--- |
| **Heavy Bag Power Striking** | 12 oz – 14 oz | Dense Multi-layer EVA | Wide Velcro | Knuckle protection & wrist rigidity |
| **Technical Sparring** | 16 oz (Strict) | Soft Layered Latex Foam | Velcro or Lace | Partner safety & facial cushioning |
| **Speed Bag & Focus Mitts** | 10 oz – 12 oz | Lightweight IMF Foam | Velcro | Speed, punch feedback, accuracy |
| **Beginner All-Round Gym** | 14 oz | Pre-curved IMF | Velcro | Versatility, comfort, ease of use |
| **Sanctioned Pro Bout** | 8 oz – 10 oz | Horsehair / Firm Latex | Strictly Lace-up | Maximum kinetic impact transfer |`
      },
      {
        id: 'how-to-choose-checklist',
        heading: 'The 5-Step "How to Choose" Checklist',
        content: `Follow these 5 rules before making your purchase:

1. **Identify Primary Activity First:** If you spar, purchase 16oz immediately. If doing bag work only, choose 12oz or 14oz.
2. **Never Skip Hand Wraps When Testing Size:** Always try gloves with 4.5m Mexican-style hand wraps on. A glove that feels snug barehanded will be painfully tight once wrapped.
3. **Check Thumb Ergonomics:** When clenching a fist, your thumb should curl naturally over your index and middle knuckles without pinching against the tip.
4. **Inspect Wrist Rigidity:** Push the glove cuff against a solid surface. If your wrist hinges backwards easily, the glove lacks adequate support for hard punching.
5. **Budget for Wraps and Deodorizers:** Set aside ₹500 for 2 pairs of cotton hand wraps and cedar glove dogs to keep your gear fresh.`
      }
    ],
    faqList: [
      {
        question: 'What ounce (oz) boxing gloves should I buy as a beginner?',
        answer: 'For most adult beginners, a 14oz glove provides the best balance of knuckle cushioning, forearm conditioning, and versatility across heavy bag and pad workouts. If you weigh over 80kg or plan to spar soon, start directly with 16oz gloves.'
      },
      {
        question: 'Are genuine leather boxing gloves worth the extra money?',
        answer: 'Yes, if you train 3 or more times a week. Genuine top-grain leather lasts 3 to 4 times longer than entry-level PVC, conforms comfortably to your fist geometry, and resists tearing from sweaty sessions.'
      },
      {
        question: 'What is the difference between bag gloves and sparring gloves?',
        answer: 'Bag gloves feature dense, compact foam engineered to withstand repetitive heavy bag shock without flattening out. Sparring gloves feature softer, bulkier foam designed specifically to cushion the impact and protect your training partner from cuts and concussions.'
      },
      {
        question: 'How often should I replace my boxing gloves?',
        answer: 'Dedicated athletes training 3 to 5 times a week should replace gloves every 9 to 18 months. When the internal padding compresses, feels lumpy, or your knuckles punch through to the leather, the glove has lost its shock absorption and must be retired.'
      },
      {
        question: 'Can beginners use 16oz gloves on the heavy bag?',
        answer: 'Yes! Using 16oz gloves on the bag builds shoulder stamina, forearm strength, and defensive hand speed while providing maximum knuckle cushioning. Many elite coaches recommend heavy gloves for all routine gym conditioning.'
      }
    ],
    relatedSlugs: ['how-to-remove-smell-from-boxing-gloves', 'how-to-build-boxing-ring', 'how-to-build-mma-cage']
  },
  {
    slug: 'how-to-remove-smell-from-boxing-gloves',
    title: 'How to Remove Smell from Boxing Gloves: Proven Cleaning and Prevention Methods',
    metaTitle: 'How to Remove Smell from Boxing Gloves: 5-Min Clean',
    metaDescription: 'Eliminate bad odor from boxing gloves: safe deodorizing methods, baking soda, cedar inserts, drying routines, what to avoid, and prevention tips.',
    category: 'Gear Care',
    tags: ['Glove Maintenance', 'Boxing Gear Care', 'Hygiene & Odor Removal', 'Combat Sports Gear'],
    heroImage: './assets/story-how-to-remove-smell-from-boxing-gloves.jpg',
    heroImageAlt: 'How to Remove Glove Smell: Proven Cleaning and Prevention Methods, Bacteria Science, Baking Soda, and 5-Min After-Training Routine',
    author: 'Fighter Forge Equipment Specialists',
    datePublished: '2026-11-08',
    dateModified: '2026-11-10',
    readingTime: '7 min read',
    excerpt: 'The ultimate guide to eliminating sweat odor and bacteria from boxing gloves safely, featuring step-by-step deodorizing routines and common mistakes that ruin gear.',
    directAnswer: 'The foul smell in boxing gloves is caused by bacteria multiplying in warm, sweat-soaked interior foam. To remove the smell safely, unstrap gloves immediately after training, wipe out excess sweat, insert baking soda or activated charcoal sachets, and air dry in a well-ventilated room. Never soak gloves in water, machine-wash them, or expose them to high heat, as this disintegrates padding and cracks leather.',
    tableOfContents: [
      { id: 'why-gloves-smell', title: '1. The Science of Why Boxing Gloves Smell' },
      { id: 'quick-fixes-vs-deep-clean', title: '2. Quick Fixes vs Deep Deodorizing Methods' },
      { id: 'effective-cleaning-methods', title: '3. 6 Effective Glove Deodorizing Methods' },
      { id: 'what-never-to-do', title: '4. What NEVER to Do (The Glove Death Traps)' },
      { id: 'five-minute-routine', title: '5. The 5-Minute "After-Training" Routine' },
      { id: 'prevention-hand-wraps', title: '6. Prevention: Hand Wraps and Rotation' },
      { id: 'when-to-replace', title: '7. When It\'s Time to Retire Your Gloves' },
      { id: 'frequently-asked-questions', title: '8. Frequently Asked Questions (FAQ)' }
    ],
    sections: [
      {
        id: 'why-gloves-smell',
        heading: 'The Science of Why Boxing Gloves Smell',
        content: `Your hands contain one of the highest concentrations of sweat glands on your entire body. During an intense 60-minute combat session, each hand expels up to 100ml of sweat inside your gloves.

Fresh sweat itself is virtually odorless. However, the warm, dark, enclosed interior of a boxing glove acts as a greenhouse incubator for anaerobic bacteria (chiefly *Brevibacterium* and *Staphylococcus epidermidis*). These microbes consume dead skin cells and proteins, excreting volatile sulfur and butyric acid compounds. Once this bacterial colony embeds itself deep inside multi-layer open-cell foam, the stench becomes notoriously difficult to eradicate.`
      },
      {
        id: 'quick-fixes-vs-deep-clean',
        heading: 'Quick Fixes vs Deep Deodorizing Methods',
        content: `Treating glove odor requires distinguishing between surface masking and bacterial eradication:

• **Surface Perfuming (Ineffective):** Spraying heavy cologne or body spray directly into smelly gloves merely creates a foul chemical-sweat odor hybrid without killing the bacteria.
• **Desiccation (Moisture Removal):** Bacteria require moisture to thrive. Removing humidity immediately stops microbial reproduction.
• **Antimicrobial Neutralization:** Using targeted, sports-safe antimicrobial compounds (such as hypochlorous acid or diluted tea tree oil) destroys bacterial cell walls without dissolving delicate glove adhesives or degrading latex padding.`
      },
      {
        id: 'effective-cleaning-methods',
        heading: '6 Effective Glove Deodorizing Methods',
        content: `Here are the top laboratory-tested and gym-proven methods to clean and deodorize gloves:

| Deodorizing Method | Elimination Speed | Safe for Leather? | Best Application | Approx. Cost (INR) |
| :--- | :--- | :--- | :--- | :--- |
| **Baking Soda Sachets** | Overnight (8–12 hrs) | 100% Safe | Absorbing deep acidic sweat & moisture | **₹30 – ₹60** |
| **Activated Bamboo Charcoal** | Continuous (24 hrs) | 100% Safe | Daily insertion inside gym bag | **₹350 – ₹600** |
| **Hypochlorous Acid (HOCl) Mist** | Fast (under 2 mins) | 100% Safe | Eradicating 99.9% of bacteria on contact | **₹250 – ₹500** |
| **Cedar Wood Glove Dogs** | Passive (12–24 hrs) | 100% Safe | Natural moisture wicking & fresh pine aroma | **₹400 – ₹700** |
| **Diluted Tea Tree Oil Spray** | 30 minutes | Safe if diluted | Natural botanical antimicrobial protection | **₹150 – ₹300** |

1. **Baking Soda (Sodium Bicarbonate) Sachets:**
   Pour 2 to 3 tablespoons of baking soda into clean cotton socks, tie off the ankles, and slip one into each glove overnight. Baking soda is naturally amphoteric, neutralizing acidic sweat compounds and absorbing ambient moisture.
2. **Activated Bamboo Charcoal & Cedar Glove Dogs:**
   Cedar wood shavings naturally repel bacteria and emit a clean pine aroma, while activated charcoal possesses millions of micro-pores that trap organic odor molecules. Leave them inserted inside your gloves whenever they are in your gym bag.
3. **Crumpled Newspaper / Kraft Paper:**
   Dense newspaper print has remarkable moisture-wicking properties. Ball up several sheets of black-and-white newspaper and stuff them into the thumb and knuckle pockets for 4 to 6 hours after training.
4. **Hypochlorous Acid (HOCl) Mist:**
   Hypochlorous acid is a hospital-grade, non-toxic disinfectant naturally produced by the human immune system. A light mist inside gloves kills 99.9% of bacteria within minutes while remaining 100% skin-safe and non-corrosive to leather.
5. **Diluted Tea Tree Oil Spray:**
   Mix 5 drops of 100% pure tea tree essential oil with 200ml of distilled water in a spray bottle. Tea tree oil possesses potent natural terpene antimicrobials. Spray a very light mist and let air dry completely.
6. **Exterior Shell Conditioning:**
   For genuine leather gloves, wipe down the exterior with a damp microfiber cloth, then apply a dime-sized amount of leather balm or shea butter every 4 weeks to keep the hide supple and crack-free.`
      },
      {
        id: 'what-never-to-do',
        heading: 'What NEVER to Do (The Glove Death Traps)',
        content: `Desperate gym athletes frequently ruin expensive gloves through improper cleaning:

• **NEVER Machine Wash or Submerge in Water:** Soaking saturated gloves causes the internal foam layers to waterlog, dissolve adhesives, and rot the structural stitching. Once soaked, gloves can take 2 weeks to dry, promoting black mold.
• **NEVER Tumble Dry or Use High-Heat Hair Dryers:** High heat cooks leather, causing irreversible brittleness, cracking, and melting internal synthetic EVA foams.
• **NEVER Leave in Direct Midday Sun for Hours:** While UV light kills bacteria, extended exposure to blazing midday sun bleaches leather, destroys exterior polyurethane, and degrades foam elasticity.
• **NEVER Trap Damp Gloves in Your Gym Bag Overnight:** The cardinal sin of gear care. Leaving wet gloves zipped in a dark gym bag overnight creates an unstoppable bacterial bloom within 8 hours.`
      },
      {
        id: 'five-minute-routine',
        heading: 'The 5-Minute "After-Training" Routine',
        content: `Incorporate this simple 5-step protocol after every single workout:

1. **Unstrap Immediately:** Fully open the velcro wrist cuffs as soon as you step out of the ring.
2. **Towel Out Excess Sweat:** Push a dry microfiber towel inside to soak up surface moisture pooling in the palm and fingers.
3. **Apply a Quick Disinfectant Mist:** Spritz 1-2 pumps of hypochlorous acid or mild sports spray inside the cavity.
4. **Insert Glove Dogs / Cedar Sachets:** Place your moisture-absorbing inserts deep into the fist pocket.
5. **Hang in Ventilated Area:** Hang gloves over a fan or in an open, airy room with good air circulation.`
      },
      {
        id: 'prevention-hand-wraps',
        heading: 'Prevention: Hand Wraps and Rotation',
        content: `Prevention is 10 times easier than curing entrenched odor:

• **Wash Your Hand Wraps After Every Session:** Hand wraps are your first line of defense; they absorb 70% of hand perspiration before it touches the glove lining. Never re-use sweat-stiffened wraps. Place wraps inside a mesh laundry bag and machine wash them with mild detergent.
• **Glove Rotation:** If you train 5 to 6 days a week, rotate between two pairs of gloves. Giving each pair 48 hours to dry completely starves bacteria of moisture.`
      },
      {
        id: 'when-to-replace',
        heading: 'When It\'s Time to Retire Your Gloves',
        content: `If you have inherited a pair of old gloves where the foam feels crusty, clumpy, or emits a sour vinegar odor that persists even after baking soda and desiccation, the bacterial colonies have chemically bonded with decaying foam. At this stage, continuing to use them risks skin infections (staph, folliculitis) and brittle knuckle padding. It is time to replace them with fresh gear.`
      }
    ],
    faqList: [
      {
        question: 'Can you wash boxing gloves in a washing machine?',
        answer: 'No! You should never put boxing gloves in a washing machine. Submerging them waterlogs the multi-layer foam padding, dissolves internal adhesives, and ruins leather and stitching. Clean them using dry methods, light surface wipes, and proper airflow.'
      },
      {
        question: 'Does baking soda really remove smell from boxing gloves?',
        answer: 'Yes. Baking soda (sodium bicarbonate) is a natural amphoteric deodorizer that neutralizes acidic sweat compounds and absorbs moisture. Pour baking soda into clean cotton socks, tie them off, and insert them into the gloves overnight.'
      },
      {
        question: 'How long does it take for boxing gloves to dry naturally?',
        answer: 'In a well-ventilated room with open wrist cuffs, boxing gloves typically dry within 4 to 8 hours. Placing them directly in front of a circulating electric fan can speed up drying time to under 2 hours without damaging padding.'
      },
      {
        question: 'Why do my boxing gloves still smell even after cleaning?',
        answer: 'If odor returns immediately when your hands warm up, bacteria have penetrated deep into the porous open-cell foam padding where surface cleaners cannot reach. Use moisture-absorbing charcoal inserts and hospital-grade hypochlorous acid spray, or replace the gloves if the foam is severely degraded.'
      },
      {
        question: 'How often should I clean and deodorize my boxing gloves?',
        answer: 'You should air out and insert moisture-absorbing sachets into your gloves after every single workout. Apply an antimicrobial mist once or twice a week, and wipe down and condition the exterior leather monthly.'
      }
    ],
    relatedSlugs: ['best-boxing-gloves', 'how-to-build-boxing-ring', 'how-to-build-mma-cage']
  },
  {
    slug: 'ufc-events-january-2027-india',
    title: 'UFC Events in January 2027: Dates, Venues and How to Watch from India',
    metaTitle: 'UFC January 2027 Schedule & India Watch Guide',
    metaDescription: 'Complete UFC January 2027 event calendar: Dallas Fight Night, UFC 336 Toronto, approximate India IST broadcast times, and viewing guide for Indian fans.',
    category: 'Events',
    tags: ['UFC 2027', 'Fight Schedule', 'UFC India', 'MMA Events', 'UFC 336'],
    heroImage: './assets/story-ufc-events-january-2027.jpg',
    heroImageAlt: 'UFC Events in January 2027: Fight Dates, Venues and How to Watch from India, Dallas Fight Night, UFC Apex, and UFC 336 Toronto',
    author: 'Fighter Forge Combat Sports News Desk',
    datePublished: '2026-11-09',
    dateModified: '2026-11-10',
    readingTime: '8 min read',
    excerpt: 'Confirmed and reported UFC fight cards for January 2027, featuring UFC Fight Night Dallas, UFC 336 in Toronto, converted India IST timings, and legal viewing options for Indian combat fans.',
    directAnswer: 'There is NO UFC event scheduled in India in January 2027; all international events take place in North America. The UFC opens 2027 with UFC Fight Night at the American Airlines Center in Dallas on Saturday, January 16, 2027 (broadcasting Sunday morning, Jan 17 in India), followed by UFC 336 at Scotiabank Arena in Toronto on Saturday, January 30, 2027 (broadcasting Sunday morning, Jan 31 IST). Indian fans can watch events live on Sunday mornings via official regional streaming and broadcast partners.',
    tableOfContents: [
      { id: 'ufc-january-2027-overview', title: '1. January 2027 UFC Calendar Overview' },
      { id: 'event-schedule-table', title: '2. Confirmed & Reported Events Schedule (with IST)' },
      { id: 'ufc-dallas-breakdown', title: '3. UFC Fight Night: Dallas (January 16, 2027)' },
      { id: 'reported-jan-23-card', title: '4. Reported Event (January 23, 2027) — Status Update' },
      { id: 'ufc-336-toronto', title: '5. UFC 336: Toronto (January 30, 2027) Key Bouts' },
      { id: 'how-to-watch-from-india', title: '6. How to Watch UFC from India (Streaming & TV)' },
      { id: 'india-combat-scene', title: '7. Domestic Combat Sports Events in India' },
      { id: 'frequently-asked-questions', title: '8. Frequently Asked Questions (FAQ)' }
    ],
    sections: [
      {
        id: 'ufc-january-2027-overview',
        heading: 'January 2027 UFC Calendar Overview',
        content: `**Important Accuracy Note for Indian Fight Fans:** As of November 2026, there is **NO UFC event scheduled to take place on Indian soil in January 2027**. All premier UFC numbered events and Fight Nights are staged in North American arenas. 

The Ultimate Fighting Championship launches its 2027 campaign with a high-stakes Fight Night in Texas before heading to Ontario, Canada for its flagship pay-per-view, UFC 336.

*Notice: Fight cards, athlete matchups, and scheduled dates remain subject to official promoter announcements, medical clearances, and athletic commission approvals. This page is continuously updated as new bouts are signed.*`
      },
      {
        id: 'event-schedule-table',
        heading: 'Confirmed & Reported Events Schedule (with IST)',
        content: `Indian Standard Time (IST) is **UTC+5:30**, which is 10.5 hours ahead of US Eastern Time (EST / UTC-5:00) during January. Consequently, Saturday evening fight cards in the United States broadcast in India on **Sunday morning**:

| Event | Date (Local Time) | Venue & City | Approx. India Time (IST) | Status (as of Nov 2026) |
| :--- | :--- | :--- | :--- | :--- |
| **UFC Fight Night: Dallas** | Sat, 16 Jan 2027 (7:00 PM EST) | American Airlines Center, Dallas, Texas, USA | **Sun, 17 Jan 2027, 5:30 AM IST (Main Card 8:30 AM)** | **Officially Scheduled** |
| **UFC Fight Night (TBD)** | Sat, 23 Jan 2027 (Tentative) | UFC APEX, Las Vegas, Nevada, USA (TBD) | **Sun, 24 Jan 2027, 5:30 AM IST** | **Reported, Not Confirmed** |
| **UFC 336 (PPV)** | Sat, 30 Jan 2027 (10:00 PM EST) | Scotiabank Arena, Toronto, Ontario, Canada | **Sun, 31 Jan 2027, 6:30 AM IST (Main Card 8:30 AM)** | **Announced Bouts Pending** |`
      },
      {
        id: 'ufc-dallas-breakdown',
        heading: 'UFC Fight Night: Dallas (January 16, 2027)',
        content: `The 2027 combat sports calendar kicks off at the historic American Airlines Center in Dallas, Texas. As the first major mixed martial arts showcase of the year, this card features pivotal contender bouts across the welterweight and featherweight divisions looking to stake early claims for 2027 title shots.

• **Date & Local Time:** Saturday, January 16, 2027. Preliminary card commences at 4:00 PM CST / 7:00 PM EST.
• **Indian Viewing Time:** Early Sunday morning, January 17, 2027. Early prelims begin at 5:30 AM IST; main card broadcast begins at approximately 8:30 AM IST.`
      },
      {
        id: 'reported-jan-23-card',
        heading: 'Reported Event (January 23, 2027) — Status Update',
        content: `Combat sports media outlets have reported an interim Fight Night placeholder for Saturday, January 23, 2027, potentially staged at the UFC APEX facility in Las Vegas.

• **Current Verification Status:** **Reported, not officially confirmed.** The UFC has not yet released the promotional poster or broadcast agreements for this date. We will update this section the moment the promotion verifies or reschedules this card.`
      },
      {
        id: 'ufc-336-toronto',
        heading: 'UFC 336: Toronto (January 30, 2027) Key Bouts',
        content: `UFC 336 marks the promotion's first flagship pay-per-view of 2027, taking over the Scotiabank Arena in Toronto, Ontario. Canada has historically produced passionate combat audiences, and UFC 336 delivers elite championship stakes.

**Reported & Targeted Matchups (Subject to Change):**
• **Targeted Headliner / Interim Title Bout:** Carlos Prates vs. Morales has been reported by international fight analysts as a potential interim championship showcase. Both combatants boast devastating knockout ratios.
• **Flyweight Feature Bout:** Joshua Van vs. Manel Kape — a high-octane collision between two of the fastest strikers in the 125lb division, with title eliminator implications.

*Note: All bouts are reported verbal agreements and can change due to training camp injuries or weight-cut clearances.*`
      },
      {
        id: 'how-to-watch-from-india',
        heading: 'How to Watch UFC from India (Streaming & TV)',
        content: `Watching UFC live in India has never been more accessible:

1. **Verify Official Broadcast Rights:** Television and digital streaming broadcast rights renew periodically. Indian viewers should always verify current official domestic broadcasters on **[UFC.com/watch](https://www.ufc.com/watch)**.
2. **Television Broadcast (India):** In India, UFC numbered events and main cards have historically been broadcast on Sony Sports Network channels (Sony Sports Ten 1 HD, Sony Sports Ten 2 HD with English commentary, and Sony Sports Ten 3 HD with Hindi commentary).
3. **OTT Digital Streaming (India):** Live mobile and smart TV streaming is typically hosted on the SonyLIV application, providing uninterrupted access to prelims and main cards with multiple language feeds.
4. **UFC Fight Pass:** For comprehensive combat access, international archive libraries, and exclusive early preliminary fights, Indian fans can subscribe directly to UFC Fight Pass online.

<!-- BROADCASTER_INFO_SECTION: Update when current year streaming rights are renewed -->`
      },
      {
        id: 'india-combat-scene',
        heading: 'Domestic Combat Sports Events in India',
        content: `While international promotions dominate world headlines, India's domestic combat ecosystem is expanding rapidly:

• **Indian Pro Boxing League (IPBL):** Professional boxing leagues staging sanctioned bouts across major Indian metropolitan arenas.
• **Matrix Fight Night (MFN):** India's premier professional mixed martial arts promotion, cultivating Indian fighters for international stages.
• **National Amateur Boxing & BJJ Invitationals:** State and national federations host ranking tournaments across New Delhi, Mumbai, Bengaluru, and Chandigarh throughout Q1.

Check back on our stories feed regularly as we publish complete technical previews, fighter profiles, and arena breakdowns for upcoming Indian fight spectacles!`
      }
    ],
    faqList: [
      {
        question: 'Is there a UFC event in India in January 2027?',
        answer: 'No. There is no UFC event scheduled to take place in India in January 2027. All confirmed January 2027 UFC events are being held in North America (Dallas, Texas and Toronto, Canada).'
      },
      {
        question: 'When is the first UFC event of 2027?',
        answer: 'The first UFC event of 2027 is UFC Fight Night: Dallas, scheduled for Saturday, January 16, 2027 at the American Airlines Center in Dallas, Texas. It will broadcast live in India on Sunday morning, January 17, 2027.'
      },
      {
        question: 'What time does UFC 336 start in India (IST)?',
        answer: 'Because India is 10.5 hours ahead of US Eastern Time, UFC 336 (taking place Saturday night, January 30 in Toronto) will broadcast live in India on Sunday morning, January 31, 2027. Preliminary bouts begin around 6:30 AM IST, with the main card starting around 8:30 AM IST.'
      },
      {
        question: 'Where is UFC 336 being held?',
        answer: 'UFC 336 is scheduled to take place at the Scotiabank Arena in Toronto, Ontario, Canada on Saturday, January 30, 2027.'
      },
      {
        question: 'How can Indian combat sports fans watch UFC events live?',
        answer: 'Indian fight fans can watch UFC events live on Sunday mornings via authorized Indian broadcast partners (historically Sony Sports Network on cable and SonyLIV for OTT mobile streaming), or subscribe to UFC Fight Pass. Always check UFC.com/watch for the latest verified Indian distribution partners.'
      }
    ],
    relatedSlugs: ['how-to-build-mma-cage', 'how-to-build-boxing-ring', 'best-boxing-gloves']
  }
];

/**
 * Helper to fetch a story by its unique slug
 */
function getStoryBySlug(slug) {
  if (!slug) return null;
  const cleanSlug = slug.toLowerCase().trim();
  return stories.find(s => s.slug.toLowerCase() === cleanSlug) || null;
}

/**
 * Helper to get related stories for a given story
 */
function getRelatedStories(currentSlug, limit = 3) {
  const current = getStoryBySlug(currentSlug);
  if (!current) return stories.slice(0, limit);

  // If story has explicit relatedSlugs, map them
  if (current.relatedSlugs && current.relatedSlugs.length > 0) {
    const matched = current.relatedSlugs
      .map(slug => getStoryBySlug(slug))
      .filter(Boolean);
    if (matched.length >= limit) return matched.slice(0, limit);
  }

  // Fallback: match by category or return newest excluding current
  return stories
    .filter(s => s.slug !== current.slug)
    .sort((a, b) => (a.category === current.category ? -1 : 1))
    .slice(0, limit);
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { stories, getStoryBySlug, getRelatedStories };
}



// --- MODULE: whatsapp.js ---

/**
 * Format phone number for WhatsApp wa.me link
 * Removes +, spaces, dashes, parentheses
 */
function cleanPhoneNumber(phone) {
  if (!phone) return "917838966576";
  return phone.replace(/[^0-9]/g, "");
}

/**
 * Generate WhatsApp URL
 */
function createWhatsAppUrl(message, phone = siteConfig.whatsappNumber) {
  const cleanPhone = cleanPhoneNumber(phone);
  const encodedText = encodeURIComponent(message.trim());
  return `https://wa.me/${cleanPhone}?text=${encodedText}`;
}

/**
 * Open WhatsApp link in new tab / app
 */
function openWhatsApp(message, phone = siteConfig.whatsappNumber) {
  const url = createWhatsAppUrl(message, phone);
  window.open(url, "_blank", "noopener,noreferrer");
}

/**
 * Format cart items and customer details into a professional WhatsApp enquiry message
 */
function formatCartEnquiryMessage({ items, customer }) {
  const dateStr = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });

  let lines = [
    `🥊 *FIGHTER FORGE — ARENA EQUIPMENT ENQUIRY*`,
    `Date: ${dateStr}`,
    `----------------------------------------`,
    `Hello Fighter Forge, I would like an official factory quotation for the following arena equipment:`,
    ``
  ];

  items.forEach((item, index) => {
    lines.push(`*${index + 1}) ${item.name.toUpperCase()}*`);
    if (item.selectedSize) {
      lines.push(`   • Size: ${item.selectedSize}`);
    }
    if (item.selectedHeight) {
      lines.push(`   • Elevation: ${item.selectedHeight}`);
    } else if (item.elevationType) {
      lines.push(`   • Elevation: ${item.elevationType}`);
    }
    if (item.selectedShape) {
      lines.push(`   • Shape: ${item.selectedShape}`);
    }
    lines.push(`   • Quantity: ${item.quantity || 1}`);
    if (item.priceDisplay) {
      lines.push(`   • Price: ${item.priceDisplay}`);
    } else if (item.priceNumeric && item.priceNumeric > 0) {
      const formattedPrice = new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
      }).format(item.priceNumeric * (item.quantity || 1));
      lines.push(`   • Estimated Value: ${formattedPrice}`);
    } else {
      lines.push(`   • Price: Quote on WhatsApp`);
    }
    lines.push(``);
  });

  lines.push(`----------------------------------------`);
  lines.push(`*CUSTOMER & VENUE DETAILS:*`);
  lines.push(`• Name: ${customer.name || "Not provided"}`);
  lines.push(`• Phone: ${customer.phone || "Not provided"}`);
  lines.push(`• City / Location: ${customer.city || "Not provided"}`);
  if (customer.notes && customer.notes.trim()) {
    lines.push(`• Specific Requirements / Notes: ${customer.notes.trim()}`);
  }
  lines.push(`----------------------------------------`);
  lines.push(`Please share factory pricing, delivery lead time, and installation details.`);
  lines.push(`*BUILT FOR CHAMPIONS.*`);

  return lines.join("\n");
}

/**
 * Format custom build specifications into WhatsApp message
 */
function formatCustomEnquiryMessage({ customData, customer, uploadedUrls = [] }) {
  const isRing = customData.type === "ring";
  const typeLabel = isRing ? "CUSTOM BOXING RING" : "CUSTOM MMA CAGE";

  let lines = [
    `🔨 *FIGHTER FORGE — CUSTOM BUILD SPECIFICATIONS*`,
    `Equipment: *${typeLabel}*`,
    `----------------------------------------`,
    `Hello Fighter Forge, I want a custom-built arena manufactured to our specifications:`,
    ``
  ];

  if (isRing) {
    lines.push(`*RING SPECIFICATIONS:*`);
    lines.push(`• Elevation Type: ${customData.elevation || "Floor / 1-2 ft / 3 ft Pro"}`);
    lines.push(`• Dimensions / Size: ${customData.size || "Custom"}`);
    lines.push(`• Rope Configuration: ${customData.ropeColors || "Standard"}`);
    lines.push(`• Canvas / Mat Color: ${customData.canvasColor || "Black"}`);
    lines.push(`• Corner Pads Color: ${customData.cornerPadsColor || "Custom"}`);
    lines.push(`• Gym Logo Branding on Mat/Pads: ${customData.branding ? "YES (Logo attached)" : "NO"}`);
    lines.push(`• Quantity: ${customData.quantity || 1}`);
  } else {
    lines.push(`*MMA CAGE STRUCTURAL SPECS:*`);
    lines.push(`• Cage Geometry: ${customData.shape || "Octagon"}`);
    lines.push(`• Diameter / Footprint: ${customData.diameter || "24 ft Pro Diameter"}`);
    lines.push(`• Elevation Platform: ${customData.elevation || "Championship"}`);
    lines.push(`• Fence Height: ${customData.fenceHeight || "6 ft Standard"}`);
    lines.push(`• Number of Doors: ${customData.doors || "2 Doors"}`);
    lines.push(`• Access Stairs: ${customData.stairs ? "YES" : "NO"}`);
    lines.push(``);
    lines.push(`*BRANDING, LOGOS & AESTHETICS:*`);
    lines.push(`• Canvas Fabric Color: ${customData.customCanvasColor || customData.canvasColor || "Matte Black (Standard)"}`);
    lines.push(`• Center Canvas Logo Layout: ${customData.logoLayout || "Single Center Logo"}${customData.centerLogoName ? ` [File: ${customData.centerLogoName}]` : ''}`);
    lines.push(`• Corner Pads Color Scheme: ${customData.customCornerPadColor || customData.cornerPadColor || "Classic Red/Blue/Black"}`);
    lines.push(`• Corner Pads Print: ${customData.cornerPadPrint || "No Print"}`);
    lines.push(`• Top Rail Pad Color: ${customData.topRailPadColor || "Matte Black"}`);
    lines.push(`• Top Rail Repeating Print: ${customData.topRailPrint || "No Repeating Print"}${customData.topRailText ? ` (Text: ${customData.topRailText})` : ''}`);
    lines.push(`• Mesh Coating Color: ${customData.customMeshColor || customData.meshColor || "Heavy PVC Black"}`);
    lines.push(`• Frame Powder Coating: ${customData.customFrameCoating || customData.frameCoating || "Industrial Matte Black"}`);
    if (customData.elevation && !customData.elevation.toLowerCase().includes('floor')) {
      lines.push(`• Platform Skirt Branding: ${customData.platformSkirt || "Plain Heavy PVC Skirt"}`);
    }
    lines.push(`• Quantity: ${customData.quantity || 1}`);
  }

  if (customData.additionalNotes && customData.additionalNotes.trim()) {
    lines.push(``);
    lines.push(`*ADDITIONAL GYM / VENUE NOTES:*`);
    lines.push(`${customData.additionalNotes.trim()}`);
  }

  if (uploadedUrls && uploadedUrls.length > 0) {
    lines.push(``);
    lines.push(`*ATTACHED REFERENCE PHOTOS & LOGO LINKS:*`);
    uploadedUrls.forEach((url, i) => {
      lines.push(`• Photo ${i + 1}: ${url}`);
    });
  }

  lines.push(``);
  lines.push(`----------------------------------------`);
  lines.push(`*CLIENT CONTACT:*`);
  lines.push(`• Name: ${customer.name || "Not provided"}`);
  lines.push(`• Phone: ${customer.phone || "Not provided"}`);
  lines.push(`• City / State: ${customer.city || "Not provided"}`);
  lines.push(`----------------------------------------`);
  lines.push(`Please review these specs and send an engineered quote on WhatsApp.`);
  lines.push(`*DISCIPLINE BUILDS CHAMPIONS.*`);

  return lines.join("\n");
}

/**
 * Standard greeting for floating WhatsApp button
 */
function getFloatingWhatsAppGreeting() {
  return `Hello Fighter Forge, I'm looking for a premium Boxing Ring / MMA Cage for my gym/event. Please share catalog, sizing advice, and pricing details.`;
}

/**
 * Gear idea message
 */
function formatGearIdeaMessage({ gearCategory, name, phone, city, idea }) {
  return [
    `🥊 *FIGHTER FORGE — GEAR LOCKER COMMUNITY IDEA*`,
    `----------------------------------------`,
    `Hello Fighter Forge Team, I have a combat gear suggestion for your upcoming SKUs:`,
    ``,
    `• Gear Category: ${gearCategory}`,
    `• Fighter / Coach Name: ${name}`,
    `• Phone: ${phone}`,
    `• City: ${city}`,
    `• Concept / Ideas: ${idea}`,
    `----------------------------------------`,
    `Looking forward to the launch!`
  ].join("\n");
}

/**
 * Format event rental request for WhatsApp (IPBL & Pro MMA events across India)
 */
function formatEventRentalMessage({ eventName, eventType, city, eventDates, elevation, notes, contactName, phone }) {
  return [
    `🏟️ *FIGHTER FORGE — ARENA RENTAL ENQUIRY (INDIA)*`,
    `----------------------------------------`,
    `Hello Fighter Forge (+91 78389 66576), I want to rent a professional arena for an upcoming combat event:`,
    ``,
    `• Event / Promotion: ${eventName || "IPBL / Fight Night"}`,
    `• Arena Required: ${eventType || "Boxing Ring / MMA Octagon"}`,
    `• Height / Elevation: ${elevation || "3 ft Pro Competition (100 cm)"}`,
    `• Event Location / City: ${city || "Across India"}`,
    `• Event Dates / Days: ${eventDates || "Upcoming"}`,
    `• Contact Person: ${contactName || "Promoter / Matchmaker"}`,
    `• Contact Phone: ${phone || "+91 78389 66576"}`,
    notes ? `• Special Notes: ${notes}` : `• Services: Full arena transport, on-site setup crew, and teardown.`,
    `----------------------------------------`,
    `Please share rental package pricing, transport logistics, and date availability.`,
    `*BUILT FOR CHAMPIONS.*`
  ].join("\n");
}

/**
 * Quick direct greeting for rental inquiries
 */
function getQuickRentalGreeting(arenaType = "Boxing Ring / MMA Cage") {
  return `Hello Fighter Forge (+91 78389 66576), I want to rent a ${arenaType} for an upcoming combat sports event in India (IPBL / MMA Fight Night). Please share rental packages, pricing, and availability.`;
}


// --- MODULE: api.js ---
/**
 * Backend API Client for Fighter Forge
 * Communicates with FastAPI / Node server with automatic localStorage fallback
 */

const API_BASE = window.location.origin.includes("localhost") || window.location.origin.includes("127.0.0.1")
  ? window.location.origin
  : "";

/**
 * Save standard enquiry (cart checkout) to MongoDB / backend
 */
async function saveCartEnquiry(enquiryData) {
  try {
    const response = await fetch(`${API_BASE}/api/enquiries`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ...enquiryData,
        createdAt: new Date().toISOString()
      })
    });

    if (response.ok) {
      const data = await response.json();
      return { success: true, data };
    }
  } catch (error) {
    console.warn("Backend API not reachable. Saving to local backup:", error);
  }

  // Fallback: persist in localStorage backup
  try {
    const existing = JSON.parse(localStorage.getItem("fighter_forge_enquiries_backup") || "[]");
    existing.push({
      ...enquiryData,
      id: "local_" + Date.now(),
      createdAt: new Date().toISOString()
    });
    localStorage.setItem("fighter_forge_enquiries_backup", JSON.stringify(existing));
  } catch (e) {
    console.error("Local backup storage error:", e);
  }

  return { success: true, isLocalBackup: true };
}

/**
 * Upload reference photos and submit custom arena build enquiry
 */
async function submitCustomEnquiry(formData) {
  try {
    const response = await fetch(`${API_BASE}/api/custom-enquiry`, {
      method: "POST",
      body: formData // multipart/form-data
    });

    if (response.ok) {
      const data = await response.json();
      return { success: true, data, uploadedUrls: data.uploadedUrls || [] };
    }
  } catch (error) {
    console.warn("Custom enquiry API not reachable, proceeding with local fallback:", error);
  }

  // If offline, extract photo names for display in WhatsApp message
  const uploadedUrls = [];
  return {
    success: true,
    isLocalBackup: true,
    uploadedUrls
  };
}

/**
 * Submit gear idea to backend
 */
async function submitGearIdea(ideaData) {
  try {
    const response = await fetch(`${API_BASE}/api/gear-ideas`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ...ideaData,
        createdAt: new Date().toISOString()
      })
    });

    if (response.ok) {
      return { success: true };
    }
  } catch (error) {
    console.warn("Could not reach backend for gear ideas:", error);
  }
  return { success: true, isLocalBackup: true };
}

/**
 * Save event rental enquiry to MongoDB / backend
 */
async function saveRentalEnquiry(rentalData) {
  try {
    const response = await fetch(`${API_BASE}/api/rentals`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ...rentalData,
        createdAt: new Date().toISOString()
      })
    });

    if (response.ok) {
      const data = await response.json();
      return { success: true, data };
    }
  } catch (error) {
    console.warn("Backend API not reachable. Saving rental enquiry to local backup:", error);
  }

  // Fallback: persist in localStorage backup
  try {
    const existing = JSON.parse(localStorage.getItem("fighter_forge_rentals_backup") || "[]");
    existing.push({
      ...rentalData,
      id: "rental_local_" + Date.now(),
      createdAt: new Date().toISOString()
    });
    localStorage.setItem("fighter_forge_rentals_backup", JSON.stringify(existing));
  } catch (e) {
    console.error("Local rental backup storage error:", e);
  }

  return { success: true, isLocalBackup: true };
}


// --- MODULE: CartContext.jsx ---

const CartContext = createContext();

function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const stored = localStorage.getItem('fighter_forge_cart');
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error('Error loading cart from localStorage', e);
      return [];
    }
  });

  const [toast, setToast] = useState(null); // { message, title, link }
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem('fighter_forge_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.error('Error saving cart to localStorage', e);
    }
  }, [cartItems]);

  const showToast = (title, message = '', link = null) => {
    setToast({ title, message, link, id: Date.now() });
  };

  const hideToast = () => {
    setToast(null);
  };

  const addToCart = (product, options = {}) => {
    const selectedSize = options.size || product.defaultSize || (product.sizes ? product.sizes[0] : null);
    const selectedHeight = options.height || product.defaultHeight || (product.heightOptions ? product.heightOptions[0] : (product.elevationHeight || null));
    const selectedShape = options.shape || product.defaultShape || (product.shapes ? product.shapes[0] : null);
    const quantity = options.quantity || 1;

    setCartItems(prev => {
      // Find if identical configuration exists
      const existingIndex = prev.findIndex(item => 
        item.id === product.id &&
        item.selectedSize === selectedSize &&
        item.selectedHeight === selectedHeight &&
        item.selectedShape === selectedShape
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity
        };
        return updated;
      }

      const newItem = {
        cartId: `${product.id}_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
        id: product.id,
        name: product.name,
        category: product.category,
        image: product.image,
        price: options.priceDisplay || product.price,
        priceDisplay: options.priceDisplay || (product.sizePrices && selectedSize && product.sizePrices[selectedSize] ? product.sizePrices[selectedSize].priceDisplay : null),
        priceNumeric: options.priceNumeric || (product.sizePrices && selectedSize && product.sizePrices[selectedSize] ? product.sizePrices[selectedSize].priceNumeric : product.priceNumeric),
        elevationType: product.elevationType,
        selectedSize,
        selectedHeight,
        selectedShape,
        quantity
      };
      return [...prev, newItem];
    });

    showToast(
      'ADDED TO ENQUIRY CART',
      `${product.name} (${selectedSize || ''}${selectedHeight ? ' • ' + selectedHeight : ''}) added.`,
      '/cart'
    );
  };

  const updateQuantity = (cartId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(cartId);
      return;
    }
    setCartItems(prev => prev.map(item => item.cartId === cartId ? { ...item, quantity } : item));
  };

  const removeFromCart = (cartId) => {
    setCartItems(prev => prev.filter(item => item.cartId !== cartId));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const totalItems = cartItems.reduce((acc, item) => acc + (item.quantity || 1), 0);

  const openQuickView = (product) => {
    setQuickViewProduct(product);
  };

  const closeQuickView = () => {
    setQuickViewProduct(null);
  };

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      totalItems,
      toast,
      showToast,
      hideToast,
      quickViewProduct,
      openQuickView,
      closeQuickView
    }}>
      {children}
    </CartContext.Provider>
  );
}

function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}


// --- MODULE: ClientLogosMarquee.jsx ---


function ClientLogosMarquee() {
  // Duplicate array for seamless infinite marquee loop
  const clientList = [...siteConfig.clients, ...siteConfig.clients];

  return (
    <div className="relative py-8 bg-[#0D0D0D] border-y border-zinc-800/80 overflow-hidden">

      {/* Header Row */}
      <div className="max-w-7xl mx-auto px-4 mb-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="diagonal-slash-pair">
            <span></span>
            <span></span>
          </div>
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-zinc-400">
            TRUSTED BY ELITE ARENAS, CHAMPIONSHIP PROMOTIONS &amp; GOVT FEDERATIONS
          </span>
        </div>
        <div className="hidden md:flex items-center gap-2 text-xs text-[#E10B1F] font-bold tracking-widest">
          <span>FACTORY DIRECT BUILDS</span>
          <span className="text-zinc-600">•</span>
          <span>NATIONWIDE DISPATCH</span>
        </div>
      </div>

      {/* Marquee Track — right to left */}
      <div className="flex overflow-hidden select-none mask-gradient-x">
        <div className="animate-marquee-left flex items-center gap-5 py-2">
          {clientList.map((client, idx) => (
            <div
              key={`${client.name}-${idx}`}
              className="flex items-center gap-3 bg-[#161616] hover:bg-[#1f1f1f] border border-zinc-800 hover:border-[#E10B1F]/60 px-4 py-3 transition-all duration-200 cursor-default shrink-0 group"
              style={{
                clipPath: 'polygon(8px 0%, 100% 0%, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0% 100%, 0% 8px)'
              }}
            >
              {/* Logo thumbnail */}
              <div className="w-12 h-12 bg-white rounded flex items-center justify-center shrink-0 border border-zinc-300 overflow-hidden">
                <img
                  src={client.logo}
                  alt={client.name}
                  className="w-full h-full object-contain p-1"
                  loading="lazy"
                />
              </div>

              {/* Text block */}
              <div>
                <div className="font-display text-sm font-bold tracking-wider text-white group-hover:text-[#E10B1F] transition-colors whitespace-nowrap">
                  {client.name}
                </div>
                <div className="text-[11px] text-zinc-400 font-sans tracking-wide whitespace-nowrap mt-0.5">
                  {client.subtitle}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


// --- MODULE: SloganMarquee.jsx ---


function SloganMarquee() {
  const slogansCombined = [...siteConfig.slogans, ...siteConfig.slogans, ...siteConfig.slogans];

  return (
    <div className="relative bg-[#E10B1F] py-3.5 overflow-hidden text-black select-none shadow-lg">
      <div className="flex animate-marquee-left whitespace-nowrap items-center">
        {slogansCombined.map((slogan, index) => (
          <div key={index} className="flex items-center mx-6">
            <span className="font-display text-lg sm:text-xl font-bold tracking-widest text-black">
              {slogan}
            </span>
            <span className="mx-6 text-black/60 font-black text-xl">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}


// --- MODULE: ElevationDiagram.jsx ---



function ElevationDiagram() {
  const [selectedElevation, setSelectedElevation] = useState('3ft');

  const elevations = [
    {
      id: 'floor',
      title: 'FLOOR-LEVEL',
      height: '0 ft (Flush ground frame)',
      badge: 'TRAINING & SPARRING',
      badgeColor: 'border-zinc-600 text-zinc-300 bg-zinc-900',
      description: 'Mounts directly to gym floor. Perfect for standard ceiling heights (under 11 ft) and heavy daily training without elevated steps.',
      features: [
        'Direct bolt-down floor posts',
        'Zero structural ceiling height conflict',
        'Easy fighter access without stairs',
        'Fast 4-hour setup or teardown'
      ],
      idealFor: 'Commercial Fight Gyms, Sparring Zones, Conditioning Academies',
      diagramHeightPercent: '12%'
    },
    {
      id: '1-2ft',
      title: '1–2 FT ELEVATED',
      height: '1–2 ft (≈30–60 cm)',
      badge: 'EVENT & SHOWCASE',
      badgeColor: 'border-[#E10B1F] text-[#E10B1F] bg-[#E10B1F]/10',
      description: 'The preferred arena sweet spot for fight nights, showcase academies, and club tournaments. Elevates action for clear crowd sightlines.',
      features: [
        'Interlocking structural steel subframe',
        'Sound-dampening acoustic subfloor panels',
        '1 welded non-slip access staircase',
        'Full 360° branded perimeter skirt'
      ],
      idealFor: 'Showcase Combat Gyms, Club Tournaments, Media Sparring',
      diagramHeightPercent: '45%'
    },
    {
      id: '3ft',
      title: '3 FT (≈100 CM) PRO LEVEL',
      height: '3 ft (≈100 cm) Official Pro Level',
      badge: 'PRO COMPETITION HEIGHT',
      isPro: true,
      badgeColor: 'border-[#C9A24B] text-[#C9A24B] bg-[#C9A24B]/15',
      description: 'Official sanctioning-body championship elevation. Engineered strictly for national & international title bouts, arena fight leagues, and TV broadcasts.',
      features: [
        'Official IBA & Olympic Boxing clearance',
        'Unified MMA Rules certified 100 cm platform',
        'Dual fighter entrance stairs (Red & Blue corners)',
        'Heavy industrial box-truss vibration dampening',
        'Judge table line-of-sight elevation geometry'
      ],
      idealFor: 'Championship Fight Leagues, Televised Arenas, Stadium Title Bouts',
      diagramHeightPercent: '85%'
    }
  ];

  const current = elevations.find(e => e.id === selectedElevation) || elevations[2];

  const handleEnquireHeight = () => {
    openWhatsApp(
      `Hello Fighter Forge, I'm reviewing your Elevation Standards. I would like a quote for a ${current.title} (${current.height}) arena setup.`
    );
  };

  return (
    <section className="relative py-20 bg-[#121212] border-t border-zinc-800 text-white overflow-hidden">
      {/* Background Watermark */}
      <img
        src="./assets/fighter-forge-shield.png"
        alt=""
        aria-hidden="true"
        className="shield-watermark left-[-10%] top-[10%] w-[500px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-700 text-xs font-bold tracking-widest text-zinc-300 uppercase mb-3">
            <span className="w-1.5 h-1.5 bg-[#E10B1F]"></span>
            ENGINEERING SPECIFICATION
          </div>
          <h2 className="text-3xl sm:text-5xl font-display tracking-tight text-white uppercase">
            ELEVATION STANDARDS & ARENA HEIGHTS
          </h2>
          <p className="mt-3 text-zinc-400 text-sm sm:text-base leading-relaxed">
            Every arena serves a distinct battleground. Choose between low-profile floor installations, intermediate 1–2 ft event platforms, or our flagship 3 ft (100 cm) Pro Championship stage.
          </p>
        </div>

        {/* 3 Height Selector Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {elevations.map((elev) => {
            const isSelected = selectedElevation === elev.id;
            return (
              <button
                key={elev.id}
                onClick={() => setSelectedElevation(elev.id)}
                className={`relative text-left p-5 transition-all duration-300 border ${
                  isSelected
                    ? elev.isPro
                      ? 'bg-[#1C1810] border-[#C9A24B] glow-gold'
                      : 'bg-[#1A1A1A] border-[#E10B1F] glow-red'
                    : 'bg-[#161616] border-zinc-800 hover:border-zinc-700'
                }`}
                style={{
                  clipPath: 'polygon(12px 0%, 100% 0%, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0% 100%, 0% 12px)'
                }}
              >
                {/* Gold or Red Top Stripe */}
                {isSelected && (
                  <div
                    className={`absolute top-0 left-0 right-0 h-1 ${
                      elev.isPro ? 'bg-[#C9A24B]' : 'bg-[#E10B1F]'
                    }`}
                  />
                )}

                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded uppercase tracking-wider border ${elev.badgeColor}`}>
                    {elev.badge}
                  </span>
                  {elev.isPro && (
                    <span className="text-[#C9A24B] text-xs font-bold">★ GOLD PRO</span>
                  )}
                </div>

                <div className="text-xl font-display text-white tracking-wider">
                  {elev.title}
                </div>
                <div className="text-xs text-zinc-400 font-semibold mt-1">
                  {elev.height}
                </div>
              </button>
            );
          })}
        </div>

        {/* Main Side-View Diagram & Engineering Detail Box */}
        <div
          className={`relative p-6 sm:p-10 border transition-all duration-300 ${
            current.isPro
              ? 'bg-gradient-to-br from-[#1A1712] to-[#121212] border-[#C9A24B]/60'
              : 'bg-[#181818] border-zinc-800'
          }`}
          style={{
            clipPath: 'polygon(16px 0%, 100% 0%, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0% 100%, 0% 16px)'
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Visual Side-View Height Diagram (Col 1-6) */}
            <div className="lg:col-span-6 bg-[#0E0E0E] border border-zinc-800/80 p-6 rounded relative overflow-hidden">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-800 text-xs font-bold uppercase tracking-wider text-zinc-400">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#E10B1F]"></span>
                  SIDE-VIEW ELEVATION BLUEPRINT
                </span>
                <span className="text-zinc-500">SCALE: 1:10</span>
              </div>

              {/* Graphical Blueprint Canvas */}
              <div className="relative h-64 sm:h-72 w-full mt-4 flex flex-col justify-end">
                {/* Horizontal Arena Ceiling Reference */}
                <div className="absolute top-4 left-0 right-0 border-b border-dashed border-zinc-700/60 flex items-center justify-between text-[10px] text-zinc-500 font-mono px-2">
                  <span>OVERHEAD LIGHTING RIG REFERENCE</span>
                  <span>14–16 FT CLEARANCE</span>
                </div>

                {/* Judge Sightline Laser (When 3ft Pro) */}
                {current.id === '3ft' && (
                  <div className="absolute top-[48%] left-0 right-0 border-b border-dotted border-[#C9A24B]/70 flex items-center justify-between text-[9px] text-[#C9A24B] font-mono px-2 z-20">
                    <span>EYE-LINE: SITTING JUDGES & SPECTATOR ROW</span>
                    <span>100 CM EYE LEVEL</span>
                  </div>
                )}

                {/* Platform Deck Body */}
                <div
                  className={`w-full relative transition-all duration-500 flex flex-col justify-end ${
                    current.id === 'floor'
                      ? 'h-6 bg-zinc-800 border-t-2 border-white'
                      : current.id === '1-2ft'
                      ? 'h-24 bg-zinc-900 border-t-4 border-[#E10B1F]'
                      : 'h-40 bg-[#221c11] border-t-4 border-[#C9A24B]'
                  }`}
                >
                  {/* Internal Steel Truss / Post Graphic */}
                  {current.id !== 'floor' && (
                    <div className="absolute inset-0 opacity-40 flex justify-around items-center px-4 pointer-events-none">
                      <div className="w-1.5 h-full bg-zinc-600"></div>
                      <div className="w-1.5 h-full bg-zinc-600"></div>
                      <div className="w-1.5 h-full bg-zinc-600"></div>
                      <div className="w-1.5 h-full bg-zinc-600"></div>
                      <div className="w-1.5 h-full bg-zinc-600"></div>
                    </div>
                  )}

                  {/* Ring Ropes & Posts Graphic on top of platform */}
                  <div className="absolute bottom-full left-4 right-4 h-28 flex justify-between items-end pb-0">
                    {/* Left Post */}
                    <div className="w-3 h-28 bg-[#E10B1F] relative flex flex-col justify-between py-2 items-center">
                      <div className="w-4 h-4 bg-white rounded-full -top-2 absolute"></div>
                    </div>

                    {/* 4 Ropes spanning */}
                    <div className="flex-1 h-24 flex flex-col justify-between py-2 px-1">
                      <div className="w-full h-1 bg-white shadow-sm"></div>
                      <div className="w-full h-1 bg-zinc-300"></div>
                      <div className="w-full h-1 bg-[#E10B1F]"></div>
                      <div className="w-full h-1 bg-zinc-400"></div>
                    </div>

                    {/* Right Post */}
                    <div className="w-3 h-28 bg-blue-600 relative flex flex-col justify-between py-2 items-center">
                      <div className="w-4 h-4 bg-white rounded-full -top-2 absolute"></div>
                    </div>
                  </div>

                  {/* Stairs graphic for elevated */}
                  {current.id !== 'floor' && (
                    <div className="absolute -left-6 bottom-0 w-8 h-full flex flex-col justify-between">
                      <div className="w-full h-1 bg-zinc-500"></div>
                      <div className="w-3/4 h-1 bg-zinc-500"></div>
                      <div className="w-1/2 h-1 bg-zinc-500"></div>
                    </div>
                  )}

                  {/* Platform Label */}
                  <div className="relative z-10 text-center py-2">
                    <span className="font-display tracking-widest text-xs sm:text-sm text-white px-2 py-0.5 bg-black/80 rounded">
                      {current.title} — {current.height}
                    </span>
                  </div>
                </div>

                {/* Ground Reference Baseline */}
                <div className="w-full h-3 bg-zinc-800 border-t border-zinc-600 flex items-center justify-between px-2 text-[9px] text-zinc-400 font-mono">
                  <span>GROUND LEVEL (0.00 M)</span>
                  <span>HEAVY CONCRETE ANCHOR BASE</span>
                </div>
              </div>
            </div>

            {/* Engineering Specifications (Col 7-12) */}
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-2">
                <span className={`text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded border ${current.badgeColor}`}>
                  {current.badge}
                </span>
                {current.isPro && (
                  <span className="text-xs text-[#C9A24B] font-display tracking-wider">
                    ★ SANCTIONED OFFICIAL COMPETITION ELEVATION
                  </span>
                )}
              </div>

              <h3 className="text-2xl sm:text-4xl font-display tracking-wide text-white uppercase">
                {current.title}
              </h3>

              <p className="text-zinc-300 text-sm leading-relaxed">
                {current.description}
              </p>

              <div className="space-y-2 pt-2">
                <div className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
                  ENGINEERED FEATURES:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {current.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-zinc-300">
                      <span className="text-[#E10B1F] font-bold mt-0.5">✔</span>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3.5 bg-black/50 border border-zinc-800 rounded text-xs text-zinc-400">
                <strong className="text-white block mb-0.5">Recommended Installation:</strong>
                {current.idealFor}
              </div>

              <div className="pt-2 flex items-center gap-4">
                <button
                  onClick={handleEnquireHeight}
                  className={`chamfer-btn px-6 py-3 text-sm font-display tracking-widest text-white transition-all flex items-center gap-2 ${
                    current.isPro
                      ? 'bg-[#C9A24B] hover:bg-[#b58f3c] text-black font-bold glow-gold'
                      : 'bg-[#E10B1F] hover:bg-[#c80718] glow-red'
                  }`}
                >
                  <span>GET QUOTE FOR THIS HEIGHT</span>
                  <span>↗</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


// --- MODULE: ProductCard.jsx ---



function ProductCard({ product }) {
  const { addToCart, openQuickView } = useCart();

  const [selectedSize, setSelectedSize] = useState(
    product.defaultSize || (product.sizes ? product.sizes[0] : null)
  );

  const [selectedHeight, setSelectedHeight] = useState(
    product.defaultHeight || (product.heightOptions ? product.heightOptions[0] : (product.elevationHeight || null))
  );

  const [quantity, setQuantity] = useState(1);

  // Multi-image slider state
  const imageList = (product.images && product.images.length > 0) ? product.images : (product.image ? [product.image] : []);
  const [activeImgIndex, setActiveImgIndex] = useState(0);

  const handlePrevImg = (e) => {
    e.stopPropagation();
    e.preventDefault();
    setActiveImgIndex((prev) => (prev === 0 ? imageList.length - 1 : prev - 1));
  };

  const handleNextImg = (e) => {
    e.stopPropagation();
    e.preventDefault();
    setActiveImgIndex((prev) => (prev === imageList.length - 1 ? 0 : prev + 1));
  };

  // Dynamic price calculation based on selectedSize
  const currentPriceDisplay = React.useMemo(() => {
    if (product.sizePrices && selectedSize && product.sizePrices[selectedSize]) {
      return product.sizePrices[selectedSize].priceDisplay;
    }
    if (product.priceDisplay) return product.priceDisplay;
    if (product.priceNumeric) {
      return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
      }).format(product.priceNumeric);
    }
    return 'PRICE ON WHATSAPP';
  }, [product, selectedSize]);

  const currentPriceNumeric = React.useMemo(() => {
    if (product.sizePrices && selectedSize && product.sizePrices[selectedSize]) {
      return product.sizePrices[selectedSize].priceNumeric;
    }
    return product.priceNumeric || null;
  }, [product, selectedSize]);

  const handleAddToCart = () => {
    addToCart(product, {
      size: selectedSize,
      height: selectedHeight,
      quantity,
      priceDisplay: currentPriceDisplay,
      priceNumeric: currentPriceNumeric
    });
  };

  const handleWhatsAppInstantQuote = () => {
    const sizePart = selectedSize ? ` | Size: ${selectedSize}` : '';
    const heightPart = selectedHeight ? ` | Height: ${selectedHeight}` : '';
    const pricePart = currentPriceDisplay && currentPriceDisplay !== 'PRICE ON WHATSAPP' ? ` | Est. Price: ${currentPriceDisplay}` : '';
    const message = `Hello Fighter Forge, I'd like a factory quote for *${product.name}*${sizePart}${heightPart}${pricePart} | Qty: ${quantity}. Please share CAD layout, shipping schedule, and payment terms.`;
    openWhatsApp(message);
  };

  return (
    <div
      className={`group relative flex flex-col bg-[#161616] border transition-all duration-300 hover:-translate-y-1.5 ${
        product.isPro
          ? 'border-[#C9A24B]/50 hover:border-[#C9A24B] hover:shadow-[0_0_30px_rgba(201,162,75,0.25)]'
          : 'border-zinc-800 hover:border-[#E10B1F]/60 hover:shadow-[0_0_30px_rgba(225,11,31,0.25)]'
      }`}
      style={{
        clipPath: 'polygon(14px 0%, 100% 0%, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0% 100%, 0% 14px)'
      }}
    >
      {/* Top Badge: Gold for Pro, Red for Regular */}
      <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5">
        <span
          className={`px-2.5 py-1 text-[11px] font-display tracking-widest uppercase rounded shadow ${
            product.isPro
              ? 'bg-[#C9A24B] text-black font-bold'
              : 'bg-[#E10B1F] text-white font-bold'
          }`}
        >
          {product.badge || (product.isPro ? 'PRO COMPETITION' : 'HEAVY GAUGE')}
        </span>
      </div>

      {/* Image Container with Slider & Zoom */}
      <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-black select-none group/img">
        <img
          src={imageList[activeImgIndex] || product.image}
          alt={`${product.name} - View ${activeImgIndex + 1}`}
          className="w-full h-full object-cover object-center transition-all duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100"
          loading="lazy"
        />

        {/* Diagonal Slash in top-right */}
        <div className="absolute top-0 right-0 p-3 pointer-events-none z-10">
          <div className="diagonal-slash-pair opacity-80">
            <span></span>
            <span></span>
          </div>
        </div>

        {/* Multi-Image Slider Controls if > 1 image */}
        {imageList.length > 1 && (
          <>
            {/* Prev Button */}
            <button
              type="button"
              onClick={handlePrevImg}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 z-30 w-8 h-8 rounded-full bg-black/80 hover:bg-[#E10B1F] border border-white/30 text-white flex items-center justify-center text-lg font-bold transition-all shadow-lg hover:scale-110 active:scale-95 cursor-pointer opacity-90 hover:opacity-100"
              title="Previous View"
              aria-label="Previous view"
            >
              ‹
            </button>

            {/* Next Button */}
            <button
              type="button"
              onClick={handleNextImg}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 z-30 w-8 h-8 rounded-full bg-black/80 hover:bg-[#E10B1F] border border-white/30 text-white flex items-center justify-center text-lg font-bold transition-all shadow-lg hover:scale-110 active:scale-95 cursor-pointer opacity-90 hover:opacity-100"
              title="Next View"
              aria-label="Next view"
            >
              ›
            </button>

            {/* Dot indicators at bottom center */}
            <div className="absolute bottom-3 inset-x-0 z-30 flex items-center justify-center gap-1.5 pointer-events-auto">
              {imageList.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    setActiveImgIndex(idx);
                  }}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    activeImgIndex === idx
                      ? 'w-6 bg-[#E10B1F] shadow-[0_0_8px_#E10B1F]'
                      : 'w-2 bg-white/60 hover:bg-white'
                  }`}
                  aria-label={`Slide to photo ${idx + 1}`}
                />
              ))}
            </div>

            {/* Slide counter pill */}
            <div className="absolute top-3 right-3 z-20 bg-black/85 border border-zinc-700/80 px-2 py-0.5 rounded text-[10px] font-mono text-zinc-300">
              {activeImgIndex + 1} / {imageList.length}
            </div>
          </>
        )}

        {/* Quick View Button overlay on hover */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4 pointer-events-none">
          <button
            onClick={() => openQuickView(product)}
            className="chamfer-btn-sm bg-black/90 hover:bg-black border border-white/40 hover:border-[#E10B1F] text-white px-4 py-2 text-xs font-display tracking-widest uppercase transition-all pointer-events-auto cursor-pointer"
          >
            QUICK VIEW SPECS
          </button>
        </div>

        {/* Bottom image gradient fade */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#161616] to-transparent pointer-events-none"></div>
      </div>

      {/* Product Content */}
      <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between space-y-4">
        <div>
          {/* Category & Elevation Chip */}
          <div className="flex items-center justify-between text-xs text-zinc-400 font-semibold mb-1">
            <span className="uppercase tracking-widest text-[#E10B1F]">{product.elevationType}</span>
            {product.isPro && (
              <span className="text-[#C9A24B] text-[11px] font-bold">★ 100 CM PRO</span>
            )}
          </div>

          <h3 className="text-xl sm:text-2xl font-display tracking-wide text-white uppercase group-hover:text-[#E10B1F] transition-colors">
            {product.name}
          </h3>

          <p className="text-xs text-zinc-400 line-clamp-2 mt-1 leading-relaxed">
            {product.tagline}
          </p>

          {/* Pricing: Dynamic Size Price or "PRICE ON WHATSAPP" */}
          <div className="mt-3 py-2 border-y border-zinc-800/80 flex items-baseline justify-between">
            <div className="text-xs text-zinc-500 font-bold uppercase tracking-wider">
              FACTORY PRICE
            </div>
            <div className="flex items-baseline gap-2">
              <span className={`text-xl font-display tracking-wide ${product.isPro ? 'text-[#C9A24B]' : 'text-white'}`}>
                {currentPriceDisplay}
              </span>
              {currentPriceNumeric && (
                <span className="text-[10px] text-zinc-500 font-mono">
                  ({new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(currentPriceNumeric)})
                </span>
              )}
            </div>
          </div>

          {/* Size Selector */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="mt-3">
              <label className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider block mb-1.5">
                SELECT SIZE:
              </label>
              <div className="flex flex-wrap gap-1.5">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`px-2.5 py-1 text-xs font-semibold rounded border transition-all ${
                      selectedSize === size
                        ? 'bg-[#E10B1F] border-[#E10B1F] text-white'
                        : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:border-zinc-600'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Height Selector (If product has multiple height options) */}
          {product.heightOptions && product.heightOptions.length > 1 && (
            <div className="mt-3">
              <label className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider block mb-1.5">
                SELECT HEIGHT:
              </label>
              <div className="flex flex-wrap gap-1.5">
                {product.heightOptions.map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => setSelectedHeight(h)}
                    className={`px-2.5 py-1 text-xs font-semibold rounded border transition-all ${
                      selectedHeight === h
                        ? 'bg-white border-white text-black font-bold'
                        : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:border-zinc-600'
                    }`}
                  >
                    {h}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Key Specs Pills */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {product.specs && product.specs.slice(0, 3).map((spec, i) => (
              <span
                key={i}
                className="text-[10px] bg-black/60 border border-zinc-800 text-zinc-300 px-2 py-0.5 rounded tracking-wide"
              >
                • {spec}
              </span>
            ))}
          </div>
        </div>

        {/* Action Controls: Quantity Stepper + Add To Cart Button */}
        <div className="pt-2 border-t border-zinc-800 flex items-center gap-2">
          {/* Quantity Stepper */}
          <div className="flex items-center bg-black border border-zinc-800 rounded">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="px-2.5 py-1.5 text-zinc-400 hover:text-white transition-colors"
              aria-label="Decrease quantity"
            >
              -
            </button>
            <span className="px-2 text-xs font-bold text-white min-w-[20px] text-center">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="px-2.5 py-1.5 text-zinc-400 hover:text-white transition-colors"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>

          {/* Add To Cart */}
          <button
            onClick={handleAddToCart}
            className="flex-1 chamfer-btn-sm bg-[#E10B1F] hover:bg-[#c80718] text-white py-2.5 px-3 text-xs font-display tracking-widest uppercase transition-all duration-200 glow-red flex items-center justify-center gap-1.5"
          >
            <span>ADD TO CART</span>
            <span className="text-sm">+</span>
          </button>

          {/* Instant WhatsApp Quote Shortcut */}
          <button
            onClick={handleWhatsAppInstantQuote}
            className="p-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-300 hover:text-white rounded transition-colors"
            title="Instant WhatsApp Quote for this build"
          >
            <svg className="w-4 h-4 fill-current text-green-500" viewBox="0 0 24 24">
              <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.007c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.173.086.275.072.376-.044.101-.116.433-.506.549-.68.116-.173.231-.145.39-.086s1.011.477 1.184.564.289.13.332.203c.043.072.043.419-.101.824z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}


// --- MODULE: QuickViewModal.jsx ---



function QuickViewModal() {
  const { quickViewProduct, closeQuickView, addToCart } = useCart();

  if (!quickViewProduct) return null;

  const modalImages = (quickViewProduct.images && quickViewProduct.images.length > 0)
    ? quickViewProduct.images
    : (quickViewProduct.image ? [quickViewProduct.image] : []);
  const [activeModalImgIdx, setActiveModalImgIdx] = useState(0);

  React.useEffect(() => {
    setActiveModalImgIdx(quickViewProduct?.initialImageIndex || 0);
  }, [quickViewProduct]);

  const handlePrevModalImg = (e) => {
    e.stopPropagation();
    e.preventDefault();
    setActiveModalImgIdx((prev) => (prev === 0 ? modalImages.length - 1 : prev - 1));
  };

  const handleNextModalImg = (e) => {
    e.stopPropagation();
    e.preventDefault();
    setActiveModalImgIdx((prev) => (prev === modalImages.length - 1 ? 0 : prev + 1));
  };

  const [selectedSize, setSelectedSize] = useState(
    quickViewProduct.defaultSize || (quickViewProduct.sizes ? quickViewProduct.sizes[0] : null)
  );

  const [selectedHeight, setSelectedHeight] = useState(
    quickViewProduct.defaultHeight || (quickViewProduct.heightOptions ? quickViewProduct.heightOptions[0] : (quickViewProduct.elevationHeight || null))
  );

  const [quantity, setQuantity] = useState(1);

  // Dynamic price calculation based on selectedSize
  const currentPriceDisplay = React.useMemo(() => {
    if (quickViewProduct.sizePrices && selectedSize && quickViewProduct.sizePrices[selectedSize]) {
      return quickViewProduct.sizePrices[selectedSize].priceDisplay;
    }
    if (quickViewProduct.priceDisplay) return quickViewProduct.priceDisplay;
    if (quickViewProduct.priceNumeric) {
      return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
      }).format(quickViewProduct.priceNumeric);
    }
    return 'PRICE ON WHATSAPP';
  }, [quickViewProduct, selectedSize]);

  const currentPriceNumeric = React.useMemo(() => {
    if (quickViewProduct.sizePrices && selectedSize && quickViewProduct.sizePrices[selectedSize]) {
      return quickViewProduct.sizePrices[selectedSize].priceNumeric;
    }
    return quickViewProduct.priceNumeric || null;
  }, [quickViewProduct, selectedSize]);

  const handleAdd = () => {
    addToCart(quickViewProduct, {
      size: selectedSize,
      height: selectedHeight,
      quantity,
      priceDisplay: currentPriceDisplay,
      priceNumeric: currentPriceNumeric
    });
    closeQuickView();
  };

  const handleWhatsApp = () => {
    const sizePart = selectedSize ? ` | Size: ${selectedSize}` : '';
    const heightPart = selectedHeight ? ` | Height: ${selectedHeight}` : '';
    const pricePart = currentPriceDisplay && currentPriceDisplay !== 'PRICE ON WHATSAPP' ? ` | Est. Price: ${currentPriceDisplay}` : '';
    const msg = `Hello Fighter Forge, I'm reviewing the specs for *${quickViewProduct.name}*${sizePart}${heightPart}${pricePart} (Qty: ${quantity}). Please share factory price and CAD installation drawing.`;
    openWhatsApp(msg);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div
        className="relative w-full max-w-4xl bg-[#141414] border border-zinc-800 text-white shadow-2xl overflow-hidden max-h-[90vh] flex flex-col md:flex-row"
        style={{
          clipPath: 'polygon(16px 0%, 100% 0%, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0% 100%, 0% 16px)'
        }}
      >
        {/* Close Button */}
        <button
          onClick={closeQuickView}
          className="absolute top-4 right-4 z-30 p-2 bg-black/80 hover:bg-[#E10B1F] border border-zinc-700 text-zinc-300 hover:text-white rounded-full transition-colors"
          aria-label="Close modal"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Left Side: Product Imagery & Slider */}
        <div className="md:w-1/2 relative bg-black min-h-[280px] md:min-h-[460px] flex items-center justify-center select-none overflow-hidden">
          <img
            src={modalImages[activeModalImgIdx] || quickViewProduct.image}
            alt={`${quickViewProduct.name} - View ${activeModalImgIdx + 1}`}
            className="w-full h-full object-cover transition-all duration-300"
          />
          <div className="absolute top-4 left-4 z-20">
            <span
              className={`px-3 py-1 text-xs font-display tracking-widest uppercase rounded shadow ${
                quickViewProduct.isPro
                  ? 'bg-[#C9A24B] text-black font-bold'
                  : 'bg-[#E10B1F] text-white font-bold'
              }`}
            >
              {quickViewProduct.badge || 'PRO SPEC'}
            </span>
          </div>

          {/* Slider navigation if multiple images */}
          {modalImages.length > 1 && (
            <>
              {/* Prev Button */}
              <button
                type="button"
                onClick={handlePrevModalImg}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-black/80 hover:bg-[#E10B1F] border border-white/30 text-white flex items-center justify-center text-xl font-bold transition-all shadow-xl hover:scale-110 active:scale-95 cursor-pointer"
                title="Previous Image"
                aria-label="Previous image"
              >
                ‹
              </button>

              {/* Next Button */}
              <button
                type="button"
                onClick={handleNextModalImg}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-black/80 hover:bg-[#E10B1F] border border-white/30 text-white flex items-center justify-center text-xl font-bold transition-all shadow-xl hover:scale-110 active:scale-95 cursor-pointer"
                title="Next Image"
                aria-label="Next image"
              >
                ›
              </button>

              {/* Indicators / Thumbnail dots */}
              <div className="absolute bottom-4 inset-x-0 z-30 flex items-center justify-center gap-2">
                {modalImages.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveModalImgIdx(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      activeModalImgIdx === idx
                        ? 'w-7 bg-[#E10B1F] shadow-[0_0_10px_#E10B1F]'
                        : 'w-2.5 bg-white/60 hover:bg-white'
                    }`}
                    aria-label={`View photo ${idx + 1}`}
                  />
                ))}
              </div>

              {/* Image counter tag */}
              <div className="absolute top-4 right-14 z-20 bg-black/85 border border-zinc-700 px-2.5 py-0.5 rounded text-[11px] font-mono text-zinc-300">
                {activeModalImgIdx + 1} / {modalImages.length}
              </div>
            </>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent md:hidden pointer-events-none"></div>
        </div>

        {/* Right Side: Product Details & Controls */}
        <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between overflow-y-auto">
          <div className="space-y-4">
            <div>
              <div className="text-xs uppercase tracking-widest text-[#E10B1F] font-bold">
                {quickViewProduct.elevationType}
              </div>
              <h3 className="text-2xl sm:text-3xl font-display text-white tracking-wide uppercase mt-1">
                {quickViewProduct.name}
              </h3>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                {quickViewProduct.description}
              </p>
            </div>

            {/* Price Row */}
            <div className="py-2.5 border-y border-zinc-800 flex items-center justify-between">
              <span className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">FACTORY PRICING:</span>
              <div className="flex items-baseline gap-2">
                <span className={`text-xl font-display tracking-wide ${quickViewProduct.isPro ? 'text-[#C9A24B]' : 'text-white'}`}>
                  {currentPriceDisplay}
                </span>
                {currentPriceNumeric && (
                  <span className="text-[11px] text-zinc-500 font-mono">
                    ({new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(currentPriceNumeric)})
                  </span>
                )}
              </div>
            </div>

            {/* Sizes */}
            {quickViewProduct.sizes && quickViewProduct.sizes.length > 0 && (
              <div>
                <label className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider block mb-1.5">
                  AVAILABLE SIZES:
                </label>
                <div className="flex flex-wrap gap-2">
                  {quickViewProduct.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`px-3 py-1 text-xs font-semibold rounded border transition-all ${
                        selectedSize === s
                          ? 'bg-[#E10B1F] border-[#E10B1F] text-white'
                          : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Heights */}
            {quickViewProduct.heightOptions && quickViewProduct.heightOptions.length > 1 && (
              <div>
                <label className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider block mb-1.5">
                  ELEVATION HEIGHT:
                </label>
                <div className="flex flex-wrap gap-2">
                  {quickViewProduct.heightOptions.map((h) => (
                    <button
                      key={h}
                      onClick={() => setSelectedHeight(h)}
                      className={`px-3 py-1 text-xs font-semibold rounded border transition-all ${
                        selectedHeight === h
                          ? 'bg-white border-white text-black font-bold'
                          : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                      }`}
                    >
                      {h}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Specs List */}
            <div>
              <div className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider block mb-1.5">
                ENGINEERED SPECIFICATIONS:
              </div>
              <ul className="space-y-1.5 text-xs text-zinc-300">
                {quickViewProduct.specs && quickViewProduct.specs.map((spec, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#E10B1F] font-bold mt-0.5">✔</span>
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-6 border-t border-zinc-800 mt-6 space-y-3">
            <div className="flex items-center gap-3">
              {/* Stepper */}
              <div className="flex items-center bg-black border border-zinc-800 rounded">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 text-zinc-400 hover:text-white"
                >
                  -
                </button>
                <span className="px-3 text-sm font-bold text-white min-w-[24px] text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 text-zinc-400 hover:text-white"
                >
                  +
                </button>
              </div>

              {/* Add to Cart */}
              <button
                onClick={handleAdd}
                className="flex-1 chamfer-btn bg-[#E10B1F] hover:bg-[#c80718] text-white py-3 font-display tracking-widest text-sm uppercase glow-red transition-all"
              >
                ADD TO ENQUIRY CART
              </button>
            </div>

            {/* Direct WhatsApp Quote */}
            <button
              onClick={handleWhatsApp}
              className="w-full chamfer-btn-sm bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 hover:text-white py-2 text-xs font-display tracking-widest uppercase transition-all flex items-center justify-center gap-2"
            >
              <span>INSTANT WHATSAPP CONSULTATION</span>
              <span>↗</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


// --- MODULE: Toast.jsx ---


function Toast({ navigateTo }) {
  const { toast, hideToast } = useCart();

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      hideToast();
    }, 4500);
    return () => clearTimeout(timer);
  }, [toast, hideToast]);

  if (!toast) return null;

  return (
    <div className="fixed bottom-24 right-6 z-50 max-w-sm w-full animate-slideUp">
      <div
        className="bg-[#181818] border-l-4 border-[#E10B1F] border-y border-r border-zinc-800 text-white p-4 shadow-2xl flex items-start justify-between gap-3"
        style={{
          clipPath: 'polygon(8px 0%, 100% 0%, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0% 100%, 0% 8px)'
        }}
      >
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#E10B1F] animate-ping"></span>
            <span className="font-display text-sm tracking-wider text-white">
              {toast.title}
            </span>
          </div>
          {toast.message && (
            <p className="text-xs text-zinc-400 mt-1 line-clamp-2">
              {toast.message}
            </p>
          )}

          {toast.link && (
            <button
              onClick={() => {
                hideToast();
                navigateTo('cart');
              }}
              className="mt-2.5 text-xs font-bold text-[#E10B1F] hover:text-white uppercase tracking-wider flex items-center gap-1 group transition-colors"
            >
              <span>VIEW ENQUIRY CART</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
          )}
        </div>

        <button
          onClick={hideToast}
          className="text-zinc-500 hover:text-white p-1 text-xs"
          aria-label="Dismiss toast"
        >
          ✕
        </button>
      </div>
    </div>
  );
}


// --- MODULE: GearCommunityModal.jsx ---




function GearCommunityModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState('ideas'); // 'ideas' or 'group'
  const [gearCategory, setGearCategory] = useState('Pro Boxing Gloves (12-16oz)');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [idea, setIdea] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const gearOptions = [
    'Pro Boxing Gloves (12-16oz)',
    'MMA Sparring & Fight Gloves',
    'Heavy-Duty Combat Duffel Bag',
    'Muay Thai / MMA Shin Guards',
    'No-Gi Fight Shorts & Rashguards',
    'Other Custom Combat Gear'
  ];

  const handleSubmitIdea = async (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !idea.trim()) return;

    setLoading(true);
    await submitGearIdea({
      gearCategory,
      name,
      phone,
      city,
      idea
    });
    setLoading(false);
    setSubmitted(true);
  };

  const handleOpenWhatsAppIdea = () => {
    const formatted = formatGearIdeaMessage({
      gearCategory,
      name,
      phone,
      city,
      idea
    });
    openWhatsApp(formatted);
  };

  const handleJoinWhatsAppGroup = () => {
    openWhatsApp(
      `Hello Fighter Forge, I'd like to join the Fighter Forge VIP Insiders Group for upcoming gear prototypes, test batches, and factory updates!`
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div
        className="relative w-full max-w-2xl bg-[#141414] border border-zinc-800 text-white shadow-2xl overflow-hidden p-6 sm:p-8"
        style={{
          clipPath: 'polygon(16px 0%, 100% 0%, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0% 100%, 0% 16px)'
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 text-zinc-400 hover:text-white rounded-full bg-zinc-900 border border-zinc-800"
        >
          ✕
        </button>

        {/* Header */}
        <div className="flex items-center gap-2 mb-2">
          <span className="w-2 h-2 rounded-full bg-[#E10B1F]"></span>
          <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">
            FIGHTER FORGE LABS & COMMUNITY
          </span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-display uppercase tracking-wide text-white">
          BUILD YOUR OWN GEAR • SHAPE UPCOMING SKUS
        </h3>
        <p className="text-xs sm:text-sm text-zinc-400 mt-1">
          We manufacture for champions. Tell our R&D engineers what you need in upcoming gloves, armor, and gear—or join the Fighter Forge Insiders Group.
        </p>

        {/* Tab Buttons */}
        <div className="flex border-b border-zinc-800 mt-6 mb-6">
          <button
            onClick={() => setActiveTab('ideas')}
            className={`flex-1 py-3 text-xs sm:text-sm font-display tracking-widest uppercase border-b-2 transition-all ${
              activeTab === 'ideas'
                ? 'border-[#E10B1F] text-[#E10B1F]'
                : 'border-transparent text-zinc-400 hover:text-white'
            }`}
          >
            💡 SUBMIT GEAR IDEAS & SPECS
          </button>
          <button
            onClick={() => setActiveTab('group')}
            className={`flex-1 py-3 text-xs sm:text-sm font-display tracking-widest uppercase border-b-2 transition-all ${
              activeTab === 'group'
                ? 'border-[#C9A24B] text-[#C9A24B]'
                : 'border-transparent text-zinc-400 hover:text-white'
            }`}
          >
            🔥 JOIN INSIDERS GROUP
          </button>
        </div>

        {/* Tab 1: Submit Ideas */}
        {activeTab === 'ideas' && (
          <div>
            {!submitted ? (
              <form onSubmit={handleSubmitIdea} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-1">
                    Which Gear SKU are you designing?
                  </label>
                  <select
                    value={gearCategory}
                    onChange={(e) => setGearCategory(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-700 text-white px-3.5 py-2.5 rounded text-sm focus:border-[#E10B1F] outline-none"
                  >
                    {gearOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Coach Rahul"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-700 text-white px-3 py-2 rounded text-xs focus:border-[#E10B1F] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-1">
                      WhatsApp Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91..."
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-700 text-white px-3 py-2 rounded text-xs focus:border-[#E10B1F] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-1">
                      City / Gym
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Mumbai"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-700 text-white px-3 py-2 rounded text-xs focus:border-[#E10B1F] outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-1">
                    Your Gear Ideas, Foam Feedback or Custom Needs *
                  </label>
                  <textarea
                    rows="3"
                    required
                    placeholder="e.g., We need boxing gloves with extra wrist support for heavy bag rounds, metallic red foil details, and breathable palms..."
                    value={idea}
                    onChange={(e) => setIdea(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-700 text-white p-3 rounded text-xs focus:border-[#E10B1F] outline-none"
                  ></textarea>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 chamfer-btn bg-[#E10B1F] hover:bg-[#c80718] text-white py-3 font-display tracking-widest text-sm uppercase glow-red transition-all"
                  >
                    {loading ? 'TRANSMITTING...' : 'SUBMIT GEAR IDEA'}
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="chamfer-btn-sm px-4 py-3 bg-zinc-900 border border-zinc-700 text-zinc-300 text-xs font-bold"
                  >
                    CANCEL
                  </button>
                </div>
              </form>
            ) : (
              <div className="text-center py-6 space-y-4 animate-fadeIn">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#E10B1F]/20 border border-[#E10B1F] flex items-center justify-center text-[#E10B1F] text-2xl font-bold">
                  ✓
                </div>
                <h4 className="text-2xl font-display tracking-wide uppercase text-white">
                  IDEA TRANSMITTED TO R&D
                </h4>
                <p className="text-xs text-zinc-300 max-w-md mx-auto">
                  Thank you for contributing to Fighter Forge gear engineering! Would you like to chat with our product designers directly on WhatsApp?
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <button
                    onClick={handleOpenWhatsAppIdea}
                    className="w-full sm:w-auto chamfer-btn bg-green-600 hover:bg-green-700 text-white px-6 py-2.5 font-display text-sm tracking-wider flex items-center justify-center gap-2"
                  >
                    <span>SEND IDEA ON WHATSAPP NOW</span>
                    <span>↗</span>
                  </button>
                  <button
                    onClick={onClose}
                    className="w-full sm:w-auto chamfer-btn-sm bg-zinc-800 text-zinc-300 px-5 py-2.5 text-xs font-bold"
                  >
                    DONE
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Join Group */}
        {activeTab === 'group' && (
          <div className="py-4 space-y-5">
            <div className="p-4 bg-zinc-900 border border-zinc-800 rounded">
              <div className="text-xs font-bold text-[#C9A24B] uppercase tracking-wider mb-1">
                ★ VIP FIGHTER FORGE INSIDERS CIRCLE
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed">
                Connect directly with gym owners, pro coaches, championship athletes, and our manufacturing founders. Get early prototype access, factory-direct discounts on arena builds, and first dibs on limited glove drops.
              </p>
            </div>

            <div className="space-y-2 text-xs text-zinc-300">
              <div className="flex items-center gap-2">
                <span className="text-[#E10B1F] font-bold">✔</span>
                <span>Exclusive beta testing of upcoming 16oz sparring gloves</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#E10B1F] font-bold">✔</span>
                <span>Factory direct updates on arena hardware & blueprint CADs</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#E10B1F] font-bold">✔</span>
                <span>Zero spam, strictly combat sports equipment & fight culture</span>
              </div>
            </div>

            <button
              onClick={handleJoinWhatsAppGroup}
              className="w-full chamfer-btn bg-[#C9A24B] hover:bg-[#b8913a] text-black font-bold py-3.5 font-display tracking-widest text-base uppercase glow-gold transition-all flex items-center justify-center gap-2"
            >
              <span>JOIN INSIDERS GROUP VIA WHATSAPP</span>
              <span>↗</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}


// --- MODULE: EventRentalModal.jsx ---




function EventRentalModal({ isOpen, onClose, preselectedArena = null }) {
  if (!isOpen) return null;

  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    eventName: '',
    eventType: (preselectedArena && preselectedArena.toLowerCase().includes('cage')) ? 'MMA Cages' : 'Boxing Rings',
    city: '',
    eventDates: '',
    elevation: '3 ft Pro Competition (100 cm)',
    contactName: '',
    phone: '',
    notes: ''
  });

  const arenaOptions = [
    'Boxing Rings',
    'MMA Cages'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await saveRentalEnquiry({
        ...formData,
        submittedAt: new Date().toISOString()
      });
    } catch (err) {
      console.warn("Could not save rental enquiry to backend:", err);
    }
    const message = formatEventRentalMessage(formData);
    openWhatsApp(message);
    setSubmitting(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn">
      <div
        className="relative w-full max-w-2xl bg-[#141414] border border-[#C9A24B]/60 text-white shadow-2xl overflow-hidden p-6 sm:p-8 max-h-[92vh] flex flex-col"
        style={{
          clipPath: 'polygon(16px 0%, 100% 0%, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0% 100%, 0% 16px)'
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 text-zinc-400 hover:text-white rounded-full bg-zinc-900 border border-zinc-800"
        >
          ✕
        </button>

        <div className="overflow-y-auto pr-1 space-y-5">
          {/* Header */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#C9A24B]/15 border border-[#C9A24B]/40 text-xs font-bold tracking-widest text-[#C9A24B] uppercase mb-2">
              <span>🏟️ NATIONWIDE EVENT RENTALS (INDIA)</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-display uppercase tracking-wide text-white">
              RENT RINGS & MMA CAGES FOR FIGHT EVENTS
            </h3>
            <p className="text-xs sm:text-sm text-zinc-300 mt-1 leading-relaxed">
              Official arena supplier for <strong>IPBL (India Pro Boxing League)</strong>, State Championships, and <strong>UFC-standard Pro MMA Fight</strong> Promotions across India. Complete professional setup crew, acoustic vibration dampening, and teardown included.
            </p>
          </div>

          {/* Quick Perks Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 py-2 border-y border-zinc-800/80 text-[11px] text-zinc-300">
            <div className="flex items-center gap-1.5">
              <span className="text-[#C9A24B] font-bold">✔</span>
              <span>BFI and World boxing standard rings</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[#C9A24B] font-bold">✔</span>
              <span>Pro MMA Octagons</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[#C9A24B] font-bold">✔</span>
              <span>Full Erection Crew</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[#C9A24B] font-bold">✔</span>
              <span>Sponsor Canvas Branding</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[#C9A24B] font-bold">✔</span>
              <span>Express All-India Transport</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[#C9A24B] font-bold">✔</span>
              <span>Direct WhatsApp Hotline</span>
            </div>
          </div>

          {/* Rental Inquiry Form */}
          <form onSubmit={handleSubmit} className="space-y-4 pt-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-1">
                  Event / Promotion Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. IPBL Fight Night / Pro MMA Championship"
                  value={formData.eventName}
                  onChange={(e) => setFormData({ ...formData, eventName: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-700 text-white p-2.5 rounded text-xs focus:border-[#C9A24B] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-1">
                  Arena Setup Required *
                </label>
                <select
                  value={formData.eventType}
                  onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-700 text-white p-2.5 rounded text-xs focus:border-[#C9A24B] outline-none"
                >
                  {arenaOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-1">
                  Event City & State *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Delhi NCR / Mumbai"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-700 text-white p-2.5 rounded text-xs focus:border-[#C9A24B] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-1">
                  Event Dates / Duration *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Nov 20-22 (3 Days)"
                  value={formData.eventDates}
                  onChange={(e) => setFormData({ ...formData, eventDates: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-700 text-white p-2.5 rounded text-xs focus:border-[#C9A24B] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-1">
                  Elevation Standard
                </label>
                <select
                  value={formData.elevation}
                  onChange={(e) => setFormData({ ...formData, elevation: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-700 text-white p-2.5 rounded text-xs focus:border-[#C9A24B] outline-none"
                >
                  <option value="3 ft Pro Competition (100 cm)">3 ft Pro Level (100 cm)</option>
                  <option value="1–2 ft Elevated (30-60 cm)">1–2 ft Event Height</option>
                  <option value="Floor-Level Flush">Floor-Level Flush</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-1">
                  Your Name / Organization *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Matchmaker / Event Coordinator"
                  value={formData.contactName}
                  onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-700 text-white p-2.5 rounded text-xs focus:border-[#C9A24B] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-1">
                  WhatsApp Contact Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91..."
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-700 text-white p-2.5 rounded text-xs focus:border-[#C9A24B] outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-1">
                Special Requirements (Venue ceiling, lighting truss, sponsor logos, etc.)
              </label>
              <textarea
                rows="2"
                placeholder="Mention venue indoor/outdoor, sponsor logo printing needed on canvas or skirts..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full bg-zinc-900 border border-zinc-700 text-white p-2.5 rounded text-xs focus:border-[#C9A24B] outline-none"
              ></textarea>
            </div>

            {/* Action Button: ONLY SEND RENTAL INQUIRY (stores to DB + opens WhatsApp) */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="w-full chamfer-btn bg-[#E10B1F] hover:bg-[#c80718] text-white py-3.5 font-display text-base tracking-widest uppercase glow-red transition-all flex items-center justify-center gap-2"
              >
                <span>{submitting ? 'SAVING INQUIRY...' : 'SEND RENTAL INQUIRY'}</span>
                <span className="text-lg">↗</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}


// --- MODULE: LoadingScreen.jsx ---

function LoadingScreen({ onFinish }) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setFading(true);
    }, 500);

    const timer2 = setTimeout(() => {
      if (onFinish) onFinish();
    }, 850);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#0A0A0A] flex flex-col items-center justify-center transition-opacity duration-400 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative flex flex-col items-center">
        {/* Pulsing Shield Icon */}
        <div className="relative w-28 h-28 sm:w-36 sm:h-36 flex items-center justify-center animate-pulse">
          <img
            src="./assets/fighter-forge-shield.png"
            alt="Fighter Forge Shield"
            className="w-full h-full object-contain filter drop-shadow-[0_0_25px_rgba(225,11,31,0.6)]"
          />
        </div>

        {/* Brand Text */}
        <div className="mt-6 text-center">
          <h2 className="font-display text-2xl sm:text-3xl tracking-widest text-white uppercase">
            FIGHTER FORGE
          </h2>
          <div className="flex items-center justify-center gap-2 mt-2">
            <span className="w-1.5 h-1.5 bg-[#E10B1F] animate-ping"></span>
            <span className="text-[11px] font-bold text-zinc-400 tracking-[0.3em] uppercase">
              FORGING ARENA HARDWARE
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}


// --- MODULE: Navbar.jsx ---




function Navbar({ currentPage, navigateTo, onOpenRentalModal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItems } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (page) => {
    navigateTo(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGetQuote = () => {
    openWhatsApp(
      `Hello Fighter Forge, I would like to get an official quote and consultation for Boxing Rings / MMA Cages.`
    );
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0A0A0A]/95 backdrop-blur-md border-b border-white/10 shadow-2xl py-3'
            : 'bg-gradient-to-b from-[#0A0A0A]/90 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo on the Left */}
          <div
            onClick={() => handleNavClick('home')}
            className="cursor-pointer flex items-center gap-3 group"
          >
            <img
              src="./assets/fighter-forge-horizontal.png"
              alt="FIGHTER FORGE Logo"
              className="h-9 sm:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            <button
              onClick={() => handleNavClick('home')}
              className={`px-3 py-2 text-sm font-semibold tracking-wider transition-colors duration-200 ${
                currentPage === 'home'
                  ? 'text-[#E10B1F]'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              HOME
            </button>

            {/* BOXING RINGS - Prominent Accent */}
            <button
              onClick={() => handleNavClick('boxing-rings')}
              className={`relative px-4 py-2 text-sm font-bold tracking-wider uppercase transition-all duration-200 flex items-center gap-1.5 ${
                currentPage === 'boxing-rings'
                  ? 'text-white bg-[#E10B1F]/20 border border-[#E10B1F]'
                  : 'text-white hover:text-[#E10B1F] hover:bg-zinc-900/60'
              }`}
              style={{
                clipPath: 'polygon(6px 0%, 100% 0%, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0% 100%, 0% 6px)'
              }}
            >
              <span className="w-1.5 h-1.5 bg-[#E10B1F]"></span>
              BOXING RINGS
            </button>

            {/* MMA CAGES - Prominent Accent */}
            <button
              onClick={() => handleNavClick('mma-cages')}
              className={`relative px-4 py-2 text-sm font-bold tracking-wider uppercase transition-all duration-200 flex items-center gap-1.5 ${
                currentPage === 'mma-cages'
                  ? 'text-white bg-[#E10B1F]/20 border border-[#E10B1F]'
                  : 'text-white hover:text-[#E10B1F] hover:bg-zinc-900/60'
              }`}
              style={{
                clipPath: 'polygon(6px 0%, 100% 0%, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0% 100%, 0% 6px)'
              }}
            >
              <span className="w-1.5 h-1.5 bg-[#E10B1F]"></span>
              MMA CAGES
            </button>

            <button
              onClick={() => handleNavClick('stories')}
              className={`px-3 py-2 text-sm font-semibold tracking-wider transition-colors duration-200 ${
                currentPage === 'stories'
                  ? 'text-[#E10B1F]'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              STORIES
            </button>

            <button
              onClick={() => handleNavClick('customize')}
              className={`px-3 py-2 text-sm font-semibold tracking-wider transition-colors duration-200 flex items-center gap-1.5 ${
                currentPage === 'customize'
                  ? 'text-[#C9A24B]'
                  : 'text-zinc-300 hover:text-[#C9A24B]'
              }`}
            >
              <span className="text-[#C9A24B] text-xs">★</span>
              CUSTOMIZE
            </button>

            {/* EVENT RENTALS (IPBL & PRO MMA) */}
            <button
              onClick={onOpenRentalModal}
              className="chamfer-btn-sm bg-gradient-to-r from-[#C9A24B]/20 via-black to-zinc-900 hover:from-[#C9A24B] hover:to-[#b58f3c] border border-[#C9A24B] text-[#C9A24B] hover:text-black px-3.5 py-1.5 text-xs font-display tracking-widest uppercase transition-all duration-200 flex items-center gap-1.5 glow-gold shadow-sm"
              title="Rent Boxing Rings & MMA Cages for Events across India (World Boxing & BFI Standard)"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#C9A24B] animate-ping"></span>
              <span>RENT FOR EVENTS</span>
            </button>
          </div>

          {/* Right Action Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Cart Icon with badge */}
            <button
              onClick={() => handleNavClick('cart')}
              className="relative p-2.5 text-zinc-300 hover:text-white hover:bg-zinc-900/80 rounded transition-all duration-200"
              title="View Enquiry Cart"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#E10B1F] text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Red "GET A QUOTE" Button */}
            <button
              onClick={handleGetQuote}
              className="chamfer-btn bg-[#E10B1F] hover:bg-[#c80718] text-white px-5 py-2.5 text-sm font-display tracking-widest flex items-center gap-2 glow-red transition-all duration-200"
            >
              <span>GET A QUOTE</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>

          {/* Mobile Right Controls: Cart & Hamburger */}
          <div className="flex items-center space-x-2 lg:hidden">
            <button
              onClick={() => handleNavClick('cart')}
              className="relative p-2 text-zinc-200"
              aria-label="Cart"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 bg-[#E10B1F] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-zinc-200 hover:text-white"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Full-Screen Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#0A0A0A]/98 backdrop-blur-xl flex flex-col justify-between pt-24 pb-8 px-6 lg:hidden animate-fadeIn">
          <div className="flex flex-col space-y-4">
            <div className="text-[11px] font-bold tracking-[0.2em] text-[#8C8C8C] uppercase border-b border-zinc-800 pb-2">
              NAVIGATION
            </div>
            
            <button
              onClick={() => handleNavClick('home')}
              className={`text-left text-2xl font-display tracking-wider py-2 transition-colors ${
                currentPage === 'home' ? 'text-[#E10B1F]' : 'text-zinc-200'
              }`}
            >
              HOME
            </button>

            <button
              onClick={() => handleNavClick('boxing-rings')}
              className={`text-left text-2xl font-display tracking-wider py-2 flex items-center justify-between border-l-2 pl-3 ${
                currentPage === 'boxing-rings'
                  ? 'border-[#E10B1F] text-[#E10B1F]'
                  : 'border-zinc-800 text-white'
              }`}
            >
              <span>BOXING RINGS</span>
              <span className="text-xs bg-[#E10B1F]/20 text-[#E10B1F] px-2 py-0.5 font-sans font-bold">PRO ARENA</span>
            </button>

            <button
              onClick={() => handleNavClick('mma-cages')}
              className={`text-left text-2xl font-display tracking-wider py-2 flex items-center justify-between border-l-2 pl-3 ${
                currentPage === 'mma-cages'
                  ? 'border-[#E10B1F] text-[#E10B1F]'
                  : 'border-zinc-800 text-white'
              }`}
            >
              <span>MMA CAGES</span>
              <span className="text-xs bg-[#E10B1F]/20 text-[#E10B1F] px-2 py-0.5 font-sans font-bold">OCTAGONS</span>
            </button>

            <button
              onClick={() => handleNavClick('customize')}
              className={`text-left text-2xl font-display tracking-wider py-2 flex items-center justify-between ${
                currentPage === 'customize' ? 'text-[#C9A24B]' : 'text-zinc-200'
              }`}
            >
              <span>CUSTOMIZE ARENA</span>
              <span className="text-xs text-[#C9A24B] font-sans font-bold">CUSTOM BUILD</span>
            </button>

            {/* Event Rentals Mobile Drawer Button */}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenRentalModal();
              }}
              className="text-left text-2xl font-display tracking-wider py-2 flex items-center justify-between border-l-2 border-[#C9A24B] pl-3 text-[#C9A24B]"
            >
              <span>RENT FOR EVENTS</span>
              <span className="text-xs bg-[#C9A24B]/20 text-[#C9A24B] px-2 py-0.5 font-sans font-bold">ALL INDIA</span>
            </button>

            <button
              onClick={() => handleNavClick('stories')}
              className={`text-left text-2xl font-display tracking-wider py-2 ${
                currentPage === 'stories' ? 'text-[#E10B1F]' : 'text-zinc-200'
              }`}
            >
              STORIES & NEWS
            </button>

            <button
              onClick={() => handleNavClick('cart')}
              className={`text-left text-2xl font-display tracking-wider py-2 flex items-center justify-between ${
                currentPage === 'cart' ? 'text-[#E10B1F]' : 'text-zinc-200'
              }`}
            >
              <span>ENQUIRY CART</span>
              {totalItems > 0 && (
                <span className="bg-[#E10B1F] text-white text-xs px-2.5 py-0.5 rounded-full font-sans font-bold">
                  {totalItems} ITEMS
                </span>
              )}
            </button>
          </div>

          <div className="pt-6 border-t border-zinc-800 flex flex-col space-y-3">
            <button
              onClick={handleGetQuote}
              className="w-full chamfer-btn bg-[#E10B1F] text-white py-3.5 font-display text-lg tracking-widest text-center flex items-center justify-center gap-2 glow-red"
            >
              <span>GET A QUOTE ON WHATSAPP</span>
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>

            <div className="text-center text-xs text-zinc-500 font-sans pt-2">
              Factory Hotline: {siteConfig.phoneDisplay}
            </div>
          </div>
        </div>
      )}
    </>
  );
}


// --- MODULE: Footer.jsx ---



function Footer({ navigateTo, onOpenGearCommunity, onOpenRentalModal }) {
  const handleNav = (page) => {
    navigateTo(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleWhatsAppContact = () => {
    openWhatsApp(
      `Hello Fighter Forge (+91 78389 66576), I'm reaching out from your website footer. I'd like to talk to a combat arena specialist.`
    );
  };

  return (
    <footer className="relative bg-[#0A0A0A] border-t border-zinc-800 text-zinc-400 overflow-hidden pt-16 pb-12">
      {/* Subtle Background Watermark Shield */}
      <img
        src="./assets/fighter-forge-shield.png"
        alt=""
        aria-hidden="true"
        className="shield-watermark right-[-5%] bottom-[-10%] w-[450px] opacity-[0.03]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-zinc-800/80">
          {/* Col 1 & 2: Brand & Identity */}
          <div className="lg:col-span-2 space-y-4">
            <img
              src="./assets/fighter-forge-horizontal.png"
              alt="FIGHTER FORGE"
              className="h-10 sm:h-12 w-auto object-contain cursor-pointer"
              onClick={() => handleNav('home')}
            />
            <p className="font-display text-lg text-white tracking-widest pt-2 flex items-center gap-2">
              <span className="w-2 h-2 bg-[#E10B1F]"></span>
              {siteConfig.tagline}
            </p>
            <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
              Industrial-grade manufacturer of championship Boxing Rings and MMA Cages. Engineered from heavy-gauge structural steel for fighters, combat academies, and broadcast fight leagues.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-2.5">
              <button
                onClick={handleWhatsAppContact}
                className="chamfer-btn-sm bg-[#E10B1F]/20 hover:bg-[#E10B1F] border border-[#E10B1F] text-white px-4 py-2 text-xs font-bold tracking-wider transition-all duration-200 flex items-center gap-2"
              >
                <span>WHATSAPP</span>
                <span className="text-xs">↗</span>
              </button>
              <button
                onClick={onOpenGearCommunity}
                className="chamfer-btn-sm bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-300 px-3.5 py-2 text-xs font-bold tracking-wider transition-all duration-200"
              >
                GEAR COMMUNITY
              </button>
            </div>

            {/* Social Media Icon Buttons */}
            <div className="pt-3 flex items-center gap-3">
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Fighter Forge on Instagram"
                title="Follow us on Instagram"
                className="w-11 h-11 rounded-full bg-[#15161B] hover:bg-[#E10B1F] border border-zinc-800 hover:border-[#E10B1F] flex items-center justify-center text-white transition-all duration-200 hover:-translate-y-0.5"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Fighter Forge on LinkedIn"
                title="Connect on LinkedIn"
                className="w-11 h-11 rounded-full bg-[#15161B] hover:bg-[#E10B1F] border border-zinc-800 hover:border-[#E10B1F] flex items-center justify-center text-white transition-all duration-200 hover:-translate-y-0.5"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Col 3: Arena Equipment Links */}
          <div className="space-y-3">
            <h4 className="text-white font-display text-base tracking-wider uppercase border-l-2 border-[#E10B1F] pl-2.5">
              ARENA EQUIPMENT
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={onOpenRentalModal}
                  className="text-[#C9A24B] hover:underline font-bold text-left flex items-center gap-1.5"
                >
                  <span>★ Event Rentals (IPBL & MMA)</span>
                  <span className="text-[10px] bg-[#C9A24B]/20 text-[#C9A24B] px-1 py-0.2 rounded font-bold">ALL INDIA</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('boxing-rings')}
                  className="hover:text-white hover:translate-x-1 transition-all text-left"
                >
                  Floor Boxing Rings
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('boxing-rings')}
                  className="hover:text-white hover:translate-x-1 transition-all text-left"
                >
                  Elevated Rings (1–2 ft)
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('boxing-rings')}
                  className="hover:text-[#C9A24B] hover:translate-x-1 transition-all text-left flex items-center gap-1.5"
                >
                  <span>Pro Competition Ring (3 ft)</span>
                  <span className="text-[10px] bg-[#C9A24B]/20 text-[#C9A24B] px-1 py-0.2 rounded font-bold">PRO</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('mma-cages')}
                  className="hover:text-white hover:translate-x-1 transition-all text-left"
                >
                  Floor MMA Octagons
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('mma-cages')}
                  className="hover:text-white hover:translate-x-1 transition-all text-left"
                >
                  Elevated MMA Cages
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('customize')}
                  className="text-[#C9A24B] hover:underline font-semibold text-left pt-1 block"
                >
                  Custom Gym Blueprints →
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Platform & Stories */}
          <div className="space-y-3">
            <h4 className="text-white font-display text-base tracking-wider uppercase border-l-2 border-[#E10B1F] pl-2.5">
              PLATFORM & SPECS
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => handleNav('stories')}
                  className="hover:text-white hover:translate-x-1 transition-all text-left"
                >
                  Arena Engineering Stories
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('stories')}
                  className="hover:text-white hover:translate-x-1 transition-all text-left"
                >
                  Why 100cm (3ft) Pro Height
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('stories')}
                  className="hover:text-white hover:translate-x-1 transition-all text-left"
                >
                  Octagon vs Hexagon Analysis
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('cart')}
                  className="hover:text-white hover:translate-x-1 transition-all text-left"
                >
                  Enquiry Cart Checkout
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenGearCommunity}
                  className="hover:text-white hover:translate-x-1 transition-all text-left"
                >
                  Build Your Own Gear / Ideas
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Factory HQ & Contact */}
          <div className="space-y-3">
            <h4 className="text-white font-display text-base tracking-wider uppercase border-l-2 border-[#E10B1F] pl-2.5">
              FACTORY CONTACT
            </h4>
            <div className="space-y-2.5 text-xs text-zinc-400">
              <p>
                <strong className="text-zinc-200 block text-sm">WhatsApp Hotline:</strong>
                <span className="text-[#E10B1F] font-bold text-sm">{siteConfig.phoneDisplay}</span>
              </p>
              <p>
                <strong className="text-zinc-200 block">Direct Factory Email:</strong>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-white underline">
                  {siteConfig.email}
                </a>
              </p>
              <p>
                <strong className="text-zinc-200 block">Manufacturing Arena:</strong>
                {siteConfig.address.line1}, {siteConfig.address.city}, {siteConfig.address.country}
              </p>

              {/* Coming Soon Notice */}
              <div className="pt-3 border-t border-zinc-800">
                <div className="bg-zinc-900/90 border border-zinc-800 p-2.5 rounded">
                  <div className="text-[11px] font-bold text-[#E10B1F] uppercase tracking-wider flex items-center gap-1">
                    <span>⚡ COMING SOON</span>
                  </div>
                  <p className="text-[11px] text-zinc-400 pt-0.5">
                    Boxing Gloves, Shin Armor & Pro Combat Apparel in R&D.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Brand Elements */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} FIGHTER FORGE. All rights reserved.</span>
            <span className="text-zinc-700">|</span>
            <span className="text-zinc-400 font-semibold tracking-wider">BOXING RINGS & MMA CAGES</span>
          </div>

          <div className="flex items-center space-x-6 text-zinc-400 font-medium">
            <span className="hover:text-white cursor-pointer" onClick={() => handleNav('home')}>Discipline Builds Champions</span>
            <span className="text-zinc-700">•</span>
            <span className="hover:text-white cursor-pointer" onClick={() => handleNav('customize')}>Custom Gym CAD</span>
            <span className="text-zinc-700">•</span>
            <span className="hover:text-[#E10B1F] cursor-pointer" onClick={handleWhatsAppContact}>Direct WhatsApp Enquiry</span>
          </div>
        </div>
      </div>
    </footer>
  );
}


// --- MODULE: FloatingWhatsApp.jsx ---



function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);

  const handleClick = () => {
    openWhatsApp(getFloatingWhatsAppGreeting());
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
      {/* Tooltip Pill */}
      {showTooltip && (
        <div className="hidden sm:flex items-center bg-[#1A1A1A] text-white border border-[#E10B1F]/60 px-3.5 py-2 rounded shadow-2xl text-xs font-semibold tracking-wide animate-fadeIn">
          <span className="w-2 h-2 rounded-full bg-[#E10B1F] animate-ping mr-2"></span>
          <span>WhatsApp Factory Hotline • Direct Quotes</span>
        </div>
      )}

      {/* Main Floating Button */}
      <button
        onClick={handleClick}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="relative group p-3.5 sm:p-4 bg-[#E10B1F] hover:bg-[#c80718] text-white rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 flex items-center justify-center animate-pulse-glow"
        aria-label="Chat on WhatsApp"
        title="Direct WhatsApp Arena Support"
      >
        {/* Subtle Ring Ping */}
        <span className="absolute -inset-1 rounded-full bg-[#E10B1F] opacity-30 group-hover:opacity-60 blur-sm animate-ping"></span>

        {/* WhatsApp Official Style SVG */}
        <svg
          className="w-7 h-7 sm:w-8 sm:h-8 fill-current relative z-10"
          viewBox="0 0 24 24"
        >
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.007c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.173.086.275.072.376-.044.101-.116.433-.506.549-.68.116-.173.231-.145.39-.086s1.011.477 1.184.564.289.13.332.203c.043.072.043.419-.101.824z" />
          <path d="M12.04 2C6.496 2 2 6.496 2 12.04c0 1.95.556 3.774 1.521 5.318L2 22l4.787-1.493C8.28 21.392 10.106 22 12.04 22c5.544 0 10.04-4.496 10.04-10.04C22.08 6.496 17.584 2 12.04 2zm0 18.238c-1.802 0-3.483-.559-4.877-1.517l-.35-.24-2.875.898.913-2.793-.243-.365c-1.03-1.55-1.568-3.37-1.568-5.221 0-4.542 3.696-8.238 8.24-8.238 4.544 0 8.24 3.696 8.24 8.238 0 4.542-3.696 8.238-8.24 8.238z" />
        </svg>

        {/* Small "CHAT" Pill under */}
        <span className="absolute -bottom-2 bg-black border border-[#E10B1F] text-[9px] font-display px-1.5 py-0.2 tracking-wider uppercase text-white rounded">
          CHAT
        </span>
      </button>
    </div>
  );
}


// --- MODULE: HomePage.jsx ---






function HomePage({ navigateTo, onOpenGearCommunity, onOpenRentalModal }) {
  // Animated counters state
  const [counts, setCounts] = useState(siteConfig.stats.map(() => 0));

  useEffect(() => {
    const duration = 1800; // ms
    const steps = 30;
    const interval = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = Math.min(step / steps, 1);
      // easeOutQuad
      const eased = 1 - (1 - progress) * (1 - progress);
      setCounts(siteConfig.stats.map(s => {
        const val = s.value * eased;
        return s.value % 1 === 0 ? Math.round(val) : parseFloat(val.toFixed(1));
      }));

      if (step >= steps) {
        clearInterval(timer);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  const handleHeroWhatsApp = () => {
    openWhatsApp(
      `Hello Fighter Forge (+91 78389 66576), I'm ready to build my combat arena. Please consult me on Boxing Rings & MMA Cages.`
    );
  };

  const handleRentalWhatsApp = () => {
    openWhatsApp(
      `Hello Fighter Forge (+91 78389 66576), I want to rent a Boxing Ring / MMA Cage for an upcoming combat event in India (IPBL / MMA Fight Night). Please share rental packages, logistics, and dates.`
    );
  };

  return (
    <div className="relative bg-[#0A0A0A] text-white overflow-hidden">
      {/* =========================================================
          1. HERO SECTION
          ========================================================= */}
      <section className="relative min-h-[92vh] sm:min-h-screen flex items-center justify-center pt-24 pb-16 px-4 bg-black overflow-hidden spotlight-top-red">
        {/* Full-Bleed Arena Background Video (Bright & Vivid) */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover object-center opacity-90 brightness-105 contrast-105 scale-100"
          >
            <source src="https://res.cloudinary.com/uswackq7/video/upload/v1794950464/hero-bg-video.mp4" type="video/mp4" />
          </video>
          {/* Subtle Top & Bottom Blends to keep Header and Next Section seamless */}
          <div className="absolute top-0 inset-x-0 h-28 bg-gradient-to-b from-black/60 to-transparent pointer-events-none"></div>
          <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent pointer-events-none"></div>
        </div>

        {/* Faded Shield Watermark in Center */}
        <img
          src="./assets/fighter-forge-shield.png"
          alt=""
          aria-hidden="true"
          className="shield-watermark w-[600px] sm:w-[850px] opacity-[0.045] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        />

        <div className="relative z-10 max-w-5xl mx-auto text-center px-4 flex flex-col items-center">
          {/* Red Slash & Brand Subhead */}
          <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-zinc-900/90 border border-zinc-800 rounded-full mb-6">
            <div className="diagonal-slash-pair scale-75">
              <span></span>
              <span></span>
            </div>
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-zinc-300">
              MADE IN INDIA / COMBAT SPORTS EQUIPMENT
            </span>
          </div>

          {/* Main Slogan Headline */}
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display tracking-tight text-white uppercase leading-[0.9] drop-shadow-[0_10px_35px_rgba(0,0,0,0.95)]">
            BUILT FOR <span className="text-[#E10B1F]">CHAMPIONS.</span>
          </h1>

          {/* Subline */}
          <p className="mt-6 text-base sm:text-xl md:text-2xl text-white max-w-3xl font-medium leading-relaxed drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
            {siteConfig.subTagline}
          </p>

          {/* Dual CTAs: SHOP BOXING RINGS & SHOP MMA CAGES */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <button
              onClick={() => navigateTo('boxing-rings')}
              className="w-full sm:w-auto chamfer-btn bg-[#E10B1F] hover:bg-[#c80718] text-white px-8 py-4 font-display text-lg tracking-widest uppercase glow-red transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              <span>SHOP BOXING RINGS</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>

            <button
              onClick={() => navigateTo('mma-cages')}
              className="w-full sm:w-auto chamfer-btn bg-zinc-900 hover:bg-zinc-800 border-2 border-zinc-700 hover:border-[#E10B1F] text-white px-8 py-4 font-display text-lg tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              <span>SHOP MMA CAGES</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>

          {/* Request a Custom Build Shortcut */}
          <div className="mt-6">
            <button
              onClick={() => navigateTo('customize')}
              className="text-xs sm:text-sm font-bold text-zinc-400 hover:text-[#C9A24B] tracking-widest uppercase transition-colors flex items-center gap-2 group"
            >
              <span className="text-[#C9A24B]">★</span>
              <span>Need custom dimensions or gym branding? Request a Custom Build</span>
              <span className="group-hover:translate-x-1 transition-transform text-[#C9A24B]">→</span>
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
          <span className="text-[9px] font-mono tracking-widest text-zinc-400 uppercase mb-1">SCROLL</span>
          <div className="w-4 h-7 border border-zinc-500 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-[#E10B1F] rounded-full animate-bounce"></div>
          </div>
        </div>
      </section>

      {/* =========================================================
          2. CLIENT LOGOS MOVING STRIP (RIGHT TO LEFT)
          ========================================================= */}
      <ClientLogosMarquee />

      {/* =========================================================
          3. TWO BIG CATEGORY CARDS (SPLIT SCREEN)
          ========================================================= */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {/* CARD 1: BOXING RINGS */}
          <div
            onClick={() => navigateTo('boxing-rings')}
            className="group relative h-[420px] sm:h-[480px] bg-[#161616] border border-zinc-800 hover:border-[#E10B1F] overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-[0_0_40px_rgba(225,11,31,0.35)]"
            style={{
              clipPath: 'polygon(20px 0%, 100% 0%, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0% 100%, 0% 20px)'
            }}
          >
            <img
              src="./assets/home-boxing-rings-card.webp"
              alt="Fighter Forge Boxing Rings"
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-108 opacity-75 group-hover:opacity-95"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent"></div>

            {/* Red Accent Slash at Top Right */}
            <div className="absolute top-4 right-4 z-10">
              <div className="diagonal-slash-pair">
                <span></span>
                <span></span>
              </div>
            </div>

            {/* Content Bottom */}
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 flex flex-col justify-end">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#E10B1F] mb-1 flex items-center gap-2">
                <span>OLYMPIC & PRO ARENA LEVEL</span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-display tracking-tight text-white uppercase group-hover:text-[#E10B1F] transition-colors">
                BOXING RINGS
              </h2>
              <p className="text-xs sm:text-sm text-zinc-300 mt-2 max-w-md line-clamp-2">
                Floor-level daily training rings to 3 ft (100 cm) Pro Competition stages. High-tensile 4-rope system & heavy corner pads.
              </p>

              <div className="mt-4 flex items-center gap-2 text-sm font-display tracking-widest text-white group-hover:text-[#E10B1F] transition-colors">
                <span>EXPLORE RINGS</span>
                <span className="text-lg group-hover:translate-x-2 transition-transform">→</span>
              </div>
            </div>
          </div>

          {/* CARD 2: MMA CAGES */}
          <div
            onClick={() => navigateTo('mma-cages')}
            className="group relative h-[420px] sm:h-[480px] bg-[#161616] border border-zinc-800 hover:border-[#E10B1F] overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-[0_0_40px_rgba(225,11,31,0.35)]"
            style={{
              clipPath: 'polygon(20px 0%, 100% 0%, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0% 100%, 0% 20px)'
            }}
          >
            <img
              src="./assets/mma-cages-home-card.webp"
              alt="Fighter Forge MMA Cages"
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-108 opacity-75 group-hover:opacity-95"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent"></div>

            {/* Red Accent Slash at Top Right */}
            <div className="absolute top-4 right-4 z-10">
              <div className="diagonal-slash-pair">
                <span></span>
                <span></span>
              </div>
            </div>

            {/* Content Bottom */}
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 flex flex-col justify-end">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#E10B1F] mb-1 flex items-center gap-2">
                <span>CHAMPIONSHIP OCTAGON & HEXAGON</span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-display tracking-tight text-white uppercase group-hover:text-[#E10B1F] transition-colors">
                MMA CAGES
              </h2>
              <p className="text-xs sm:text-sm text-zinc-300 mt-2 max-w-md line-clamp-2">
                Unified rules fight cages. Heavy 9-gauge vinyl-dipped steel chainlink, zero-sag fence framing, and high-impact post bumpers.
              </p>

              <div className="mt-4 flex items-center gap-2 text-sm font-display tracking-widest text-white group-hover:text-[#E10B1F] transition-colors">
                <span>EXPLORE CAGES</span>
                <span className="text-lg group-hover:translate-x-2 transition-transform">→</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          4. BRAND SLOGAN MARQUEE
          ========================================================= */}
      <SloganMarquee />

      {/* =========================================================
          EVENT RENTALS: IPBL & PRO MMA ARENA RENTALS ACROSS INDIA
          ========================================================= */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#12100C] via-[#0E0E0E] to-[#0A0A0A] border-y border-[#C9A24B]/40 overflow-hidden">
        {/* Subtle Background Watermark */}
        <img
          src="./assets/fighter-forge-shield.png"
          alt=""
          aria-hidden="true"
          className="shield-watermark right-[-5%] top-[-10%] w-[500px] opacity-[0.035]"
        />

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 pb-8 border-b border-zinc-800">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#C9A24B]/15 border border-[#C9A24B]/40 text-xs font-bold tracking-widest text-[#C9A24B] uppercase">
                <span className="w-1.5 h-1.5 bg-[#C9A24B] animate-ping"></span>
                <span>NATIONWIDE EVENT RENTALS • ALL INDIA</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-display tracking-tight text-white uppercase leading-tight">
                RENT BOXING RINGS & MMA CAGES FOR EVENTS IN INDIA
              </h2>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                We supply and install competition-standard Boxing Rings and MMA Cages on rental for professional combat events across India—including <strong>IPBL (India Pro Boxing League)</strong>, State Championships, and mid-pro to UFC-caliber fight leagues. Complete logistics, dedicated erection crew, and teardown included.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full sm:w-auto shrink-0">
              <button
                onClick={onOpenRentalModal}
                className="chamfer-btn bg-[#E10B1F] hover:bg-[#c80718] text-white px-7 py-3.5 font-display text-sm sm:text-base tracking-widest uppercase glow-red transition-all flex items-center justify-center gap-2"
              >
                <span>RENT ON WHATSAPP</span>
                <span className="text-lg">↗</span>
              </button>
            </div>
          </div>

          {/* 4 Feature Columns for Event Promoters */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
            <div className="bg-[#141414] border border-zinc-800 p-5 rounded">
              <div className="text-xs font-bold text-[#C9A24B] uppercase tracking-wider mb-1">
                01. WORLD BOXING & BFI SPECIFICATION RINGS
              </div>
              <h4 className="font-display text-lg text-white uppercase tracking-wide">
                ELEVATED & FLOOR RINGS
              </h4>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                Official 16ft to 24ft competition rings with 1–2 ft and 3 ft (100 cm) Pro sanctioning clearances, rigid posts, and dual corner stairs.
              </p>
            </div>

            <div className="bg-[#141414] border border-zinc-800 p-5 rounded">
              <div className="text-xs font-bold text-[#C9A24B] uppercase tracking-wider mb-1">
                02. UFC-STANDARD MMA OCTAGONS
              </div>
              <h4 className="font-display text-lg text-white uppercase tracking-wide">
                20FT & 24FT PRO CAGES
              </h4>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                Heavy 9-gauge smooth vinyl dip mesh with zero finger-snag, thick padded corner bumpers, and dual fighter/medic entry doors.
              </p>
            </div>

            <div className="bg-[#141414] border border-zinc-800 p-5 rounded">
              <div className="text-xs font-bold text-[#C9A24B] uppercase tracking-wider mb-1">
                03. ON-SITE CREW & DISMANTLE
              </div>
              <h4 className="font-display text-lg text-white uppercase tracking-wide">
                WHITE-GLOVE EVENT LOGISTICS
              </h4>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                Our certified installation crew travels with the hardware. We erect the arena, verify tension safety, and pack up post-event.
              </p>
            </div>

            <div className="bg-[#141414] border border-zinc-800 p-5 rounded">
              <div className="text-xs font-bold text-[#C9A24B] uppercase tracking-wider mb-1">
                04. CUSTOM SPONSOR BRANDING
              </div>
              <h4 className="font-display text-lg text-white uppercase tracking-wide">
                BROADCAST-READY GRAPHICS
              </h4>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                Custom canvas center logo printing, ring skirts, and corner bumper covers tailored to your fight night sponsors and broadcast needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          5. WHY FIGHTER FORGE (6 FEATURE BLOCKS)
          ========================================================= */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-[#E10B1F] uppercase mb-2">
            <span>// NO SHORTCUTS. NO COMPROMISE.</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display tracking-tight text-white uppercase">
            WHY FIGHTER FORGE HARDWARE
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 mt-3 leading-relaxed">
            Every millimeter of steel, foam, and vinyl is precision engineered for championship athletes who test equipment to the absolute limit.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.whyUs.map((feature, idx) => (
            <div
              key={idx}
              className="bg-[#141414] border border-zinc-800 p-6 sm:p-7 hover:border-[#E10B1F]/60 transition-all duration-300 hover:-translate-y-1 group"
              style={{
                clipPath: 'polygon(12px 0%, 100% 0%, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0% 100%, 0% 12px)'
              }}
            >
              <div className="w-12 h-12 bg-black border border-zinc-800 group-hover:border-[#E10B1F] flex items-center justify-center text-[#E10B1F] font-bold text-lg mb-5 transition-colors">
                0{idx + 1}
              </div>
              <h3 className="text-xl font-display text-white tracking-wider uppercase group-hover:text-[#E10B1F] transition-colors">
                {feature.title}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 mt-2.5 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================
          6. ELEVATION SPOTLIGHT & BLUEPRINT DIAGRAM
          ========================================================= */}
      <ElevationDiagram />

      {/* =========================================================
          7. CUSTOMIZE SECTION (VERY VISIBLE)
          ========================================================= */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0A0A0A] via-[#14120D] to-[#0A0A0A] border-y border-zinc-800 overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#C9A24B]/15 border border-[#C9A24B]/40 text-xs font-bold tracking-widest text-[#C9A24B] uppercase">
              <span>★ BESPOKE ARENA ENGINEERING</span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-display tracking-tight text-white uppercase leading-none">
              YOUR RING. YOUR CAGE. <br />
              <span className="text-[#C9A24B]">YOUR BRAND.</span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Don't settle for generic off-the-shelf equipment. We manufacture custom dimensions, custom frame heights, and print high-contrast gym logos on canvases, corner pads, and fence bumpers.
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-zinc-300">
              <div className="flex items-center gap-2">
                <span className="text-[#C9A24B] font-bold">✔</span>
                <span>Custom Ring & Cage Dimensions</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#C9A24B] font-bold">✔</span>
                <span>Full Logo Canvas Printing</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#C9A24B] font-bold">✔</span>
                <span>Custom Corner Pad Colors</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#C9A24B] font-bold">✔</span>
                <span>Free 2D/3D CAD Gym Blueprint</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-4 w-full sm:w-auto">
            <button
              onClick={() => navigateTo('customize')}
              className="chamfer-btn bg-[#C9A24B] hover:bg-[#b8913a] text-black font-bold px-8 py-4 text-base font-display tracking-widest uppercase glow-gold transition-all duration-300 text-center"
            >
              CUSTOMIZE YOURS NOW →
            </button>
            <button
              onClick={() => {
                openWhatsApp(
                  `Hello Fighter Forge, I have a custom gym layout and I want an engineered quote for a bespoke Ring / Cage build.`
                );
              }}
              className="chamfer-btn-sm bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white px-6 py-3 text-xs font-bold tracking-widest uppercase transition-all text-center flex items-center justify-center gap-2"
            >
              <span>WHATSAPP CAD CONSULTATION</span>
              <span>↗</span>
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================
          8. HOW IT WORKS (4 STEPS)
          ========================================================= */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="text-xs font-bold tracking-widest text-[#E10B1F] uppercase mb-2">
            // SEAMLESS PROCESS
          </div>
          <h2 className="text-3xl sm:text-5xl font-display tracking-tight text-white uppercase">
            HOW IT WORKS
          </h2>
          <p className="text-sm text-zinc-400 mt-2">
            Zero online payment hassle. Fast direct-from-factory quotes delivered to your phone.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.howItWorks.map((step) => (
            <div
              key={step.step}
              className="bg-[#141414] border border-zinc-800 p-6 flex flex-col justify-between hover:border-[#E10B1F] transition-all"
              style={{
                clipPath: 'polygon(12px 0%, 100% 0%, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0% 100%, 0% 12px)'
              }}
            >
              <div>
                <div className="font-display text-4xl text-[#E10B1F] tracking-tight mb-3">
                  {step.step}
                </div>
                <h3 className="text-lg font-display text-white tracking-wider uppercase mb-2">
                  {step.title}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================
          9. GEAR LOCKER TEASER & COMMUNITY BUILDER
          ========================================================= */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8 bg-[#111111] border-y border-zinc-800">
        <div className="max-w-7xl mx-auto bg-black border border-zinc-800 p-8 sm:p-12 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E10B1F]/20 text-[#E10B1F] border border-[#E10B1F] text-xs font-bold uppercase tracking-wider">
              <span>⚡ UPCOMING COMBAT GEAR</span>
            </div>
            <h3 className="text-3xl sm:text-4xl font-display uppercase tracking-wide text-white">
              {siteConfig.upcomingGear.subtitle}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              {siteConfig.upcomingGear.description}
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {siteConfig.upcomingGear.categories.map((cat, i) => (
                <span
                  key={i}
                  className="text-[11px] bg-zinc-900 border border-zinc-800 text-zinc-300 px-3 py-1 rounded"
                >
                  • {cat.name} ({cat.status})
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto shrink-0">
            <button
              onClick={onOpenGearCommunity}
              className="chamfer-btn bg-[#E10B1F] hover:bg-[#c80718] text-white px-6 py-3.5 text-xs sm:text-sm font-display tracking-widest uppercase glow-red transition-all text-center flex items-center justify-center gap-2"
            >
              <span>SUBMIT GEAR IDEAS / SHAPE SKUS</span>
              <span>💡</span>
            </button>
            <button
              onClick={() => {
                openWhatsApp(
                  `Hello Fighter Forge, please notify me on WhatsApp as soon as your Boxing Gloves & Combat Gear drop!`
                );
              }}
              className="chamfer-btn-sm bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 px-5 py-3.5 text-xs font-bold tracking-wider uppercase transition-all text-center"
            >
              NOTIFY ME ON WHATSAPP
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================
          10. STATS BAR WITH ANIMATED COUNTERS
          ========================================================= */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.stats.map((stat, i) => (
            <div
              key={i}
              className="bg-[#141414] border border-zinc-800 p-6 text-center group hover:border-[#E10B1F] transition-all"
              style={{
                clipPath: 'polygon(10px 0%, 100% 0%, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0% 100%, 0% 10px)'
              }}
            >
              <div className="text-4xl sm:text-6xl font-display text-white tracking-tight group-hover:text-[#E10B1F] transition-colors">
                {counts[i]}
                {stat.suffix}
              </div>
              <div className="font-display text-sm tracking-wider uppercase text-zinc-300 mt-1">
                {stat.label}
              </div>
              <div className="text-[11px] text-zinc-500 mt-1">
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================
          11. FINAL CTA BANNER
          ========================================================= */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-black text-center border-t border-zinc-800 spotlight-bottom-red">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="diagonal-slash-pair">
            <span></span>
            <span></span>
          </div>
          <h2 className="text-4xl sm:text-7xl font-display tracking-tight text-white uppercase leading-none">
            READY TO BUILD <br />
            <span className="text-[#E10B1F]">YOUR ARENA?</span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Direct from our heavy steel fabrication facility to your venue. Get custom sizes, engineered blueprints, and instant quotes on WhatsApp today.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={handleHeroWhatsApp}
              className="w-full sm:w-auto chamfer-btn bg-[#E10B1F] hover:bg-[#c80718] text-white px-10 py-4 font-display text-xl tracking-widest uppercase glow-red transition-all flex items-center justify-center gap-3"
            >
              <span>TALK TO AN ENGINEER ON WHATSAPP</span>
              <span>↗</span>
            </button>
            <button
              onClick={() => navigateTo('customize')}
              className="w-full sm:w-auto chamfer-btn-sm bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white px-8 py-4 font-display text-base tracking-widest uppercase transition-all"
            >
              OPEN CUSTOM ARENA BUILDER
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}


// --- MODULE: BoxingRingsPage.jsx ---





function AccessoryCard({ accessory }) {
  const { addToCart, openQuickView } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeImgIndex, setActiveImgIndex] = useState(0);

  const imageList = (accessory.images && accessory.images.length > 0)
    ? accessory.images
    : (accessory.image ? [accessory.image] : []);

  const handlePrevImage = (e) => {
    e.stopPropagation();
    setActiveImgIndex((prev) => (prev === 0 ? imageList.length - 1 : prev - 1));
  };

  const handleNextImage = (e) => {
    e.stopPropagation();
    setActiveImgIndex((prev) => (prev === imageList.length - 1 ? 0 : prev + 1));
  };

  const handleAdd = () => {
    addToCart(accessory, {
      quantity,
      priceDisplay: accessory.priceDisplay || accessory.price,
      priceNumeric: accessory.priceNumeric
    });
  };

  return (
    <div
      className="group relative flex flex-col justify-between bg-[#141414] border border-zinc-800 hover:border-[#E10B1F] transition-all duration-300 rounded-lg overflow-hidden hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(225,11,31,0.2)]"
      style={{
        clipPath: 'polygon(12px 0%, 100% 0%, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0% 100%, 0% 12px)'
      }}
    >
      <div>
        {/* Top Badges */}
        <div className="absolute top-3 left-3 z-20 flex items-center gap-2">
          <span className="bg-black/85 border border-[#E10B1F]/60 text-[#E10B1F] text-[10px] font-bold px-2 py-0.5 rounded font-mono tracking-wider">
            {accessory.number}
          </span>
          <span className="bg-[#E10B1F] text-white text-[10px] font-display tracking-widest uppercase px-2 py-0.5 rounded font-bold shadow">
            {accessory.badge || 'OFFICIAL HARDWARE'}
          </span>
        </div>

        {/* Product Image Container with Interactive Multi-Image Slider */}
        <div
          className="relative h-60 sm:h-64 w-full overflow-hidden bg-black/80 flex items-center justify-center p-3 cursor-pointer select-none group/slider"
          onClick={() => openQuickView && openQuickView({ ...accessory, initialImageIndex: activeImgIndex })}
        >
          {/* Main Display Image */}
          <img
            src={imageList[activeImgIndex] || accessory.image}
            alt={`${accessory.name} - View ${activeImgIndex + 1}`}
            className="w-full h-full object-contain group-hover:scale-105 transition-all duration-300"
            loading="lazy"
          />

          {/* Top Right: Multi-Image Counter Pill */}
          {imageList.length > 1 && (
            <div className="absolute top-3 right-3 z-20 bg-black/85 border border-[#E10B1F]/70 text-white px-2 py-0.5 rounded text-[10px] font-mono tracking-wider shadow">
              <span className="text-[#E10B1F] font-bold">{activeImgIndex + 1}</span>
              <span className="text-zinc-500"> / </span>
              <span>{imageList.length}</span>
            </div>
          )}

          {/* Left / Right Interactive Arrow Buttons (Click right to see all!) */}
          {imageList.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrevImage}
                className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/80 hover:bg-[#E10B1F] border border-zinc-700 hover:border-[#E10B1F] text-white flex items-center justify-center text-sm font-bold opacity-80 hover:opacity-100 transition-all shadow-lg active:scale-90"
                aria-label="Previous view"
                title="Previous view"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={handleNextImage}
                className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/80 hover:bg-[#E10B1F] border border-zinc-700 hover:border-[#E10B1F] text-white flex items-center justify-center text-sm font-bold opacity-80 hover:opacity-100 transition-all shadow-lg active:scale-90"
                aria-label="Next view (click to see all)"
                title="Next view (click to see all)"
              >
                ›
              </button>

              {/* Bottom Dot Stepper */}
              <div className="absolute bottom-2 left-0 right-0 z-20 flex items-center justify-center gap-1.5 px-3">
                {imageList.map((_, dotIdx) => (
                  <button
                    key={dotIdx}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveImgIndex(dotIdx);
                    }}
                    className={`h-1.5 rounded-full transition-all ${
                      activeImgIndex === dotIdx
                        ? 'w-5 bg-[#E10B1F]'
                        : 'w-1.5 bg-zinc-600 hover:bg-zinc-400'
                    }`}
                    aria-label={`View photo ${dotIdx + 1}`}
                  />
                ))}
              </div>
            </>
          )}

          {/* Quick Click-Right Hint for Customer */}
          {imageList.length > 1 && (
            <div className="absolute bottom-5 right-3 z-10 pointer-events-none opacity-0 group-hover/slider:opacity-100 transition-opacity bg-black/85 border border-[#C9A24B]/40 text-[9px] text-[#C9A24B] font-mono px-2 py-0.5 rounded uppercase tracking-wider">
              CLICK RIGHT → VIEW ALL {imageList.length}
            </div>
          )}
        </div>


        {/* Card Body */}
        <div className="p-5 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-lg sm:text-xl text-white tracking-wide uppercase group-hover:text-[#E10B1F] transition-colors leading-snug">
              {accessory.name}
            </h3>
          </div>

          {/* Price Pill */}
          <div className="inline-flex items-center gap-2 bg-[#0A0A0A] border border-[#C9A24B]/40 px-3 py-1.5 rounded">
            <span className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider">PRICE:</span>
            <span className="font-display text-base text-[#C9A24B] tracking-wider">
              {accessory.priceDisplay || accessory.price}
            </span>
          </div>

          {/* Spec Sheet List */}
          <div className="pt-2 border-t border-zinc-800/80 space-y-1.5">
            <div className="text-[10px] font-bold tracking-widest uppercase text-zinc-400">
              SPEC SHEET:
            </div>
            <ul className="space-y-1.5 text-xs text-zinc-300 font-sans">
              {accessory.specs && accessory.specs.map((spec, sIdx) => (
                <li key={sIdx} className="flex items-start gap-1.5 leading-relaxed">
                  <span className="text-[#E10B1F] text-xs font-bold leading-none mt-0.5">•</span>
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="p-5 pt-0">
        <div className="flex items-center gap-2 pt-3 border-t border-zinc-800/60">
          {/* Quantity Selector */}
          <div className="flex items-center border border-zinc-700 bg-black rounded">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="px-2.5 py-1 text-xs text-zinc-400 hover:text-white"
            >
              -
            </button>
            <span className="px-2 text-xs font-mono font-bold text-white min-w-[20px] text-center">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="px-2.5 py-1 text-xs text-zinc-400 hover:text-white"
            >
              +
            </button>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAdd}
            className="flex-1 chamfer-btn-sm bg-[#E10B1F] hover:bg-[#c80718] text-white py-2 text-xs font-display tracking-widest uppercase transition-all glow-red"
          >
            ADD TO CART
          </button>
        </div>
      </div>
    </div>
  );
}


function BoxingRingsPage({ navigateTo, onOpenRentalModal }) {
  const [activeFilter, setActiveFilter] = useState('all'); // 'all', 'floor', 'elevated', 'accessories'
  const [elevatedHeightFilter, setElevatedHeightFilter] = useState('all'); // 'all', '1-2ft', '3ft'

  const rings = siteConfig.boxingRings;
  const accessories = siteConfig.boxingRingAccessories || [];

  const filteredRings = rings.filter((ring) => {
    if (activeFilter === 'floor') return ring.category === 'floor';
    if (activeFilter === 'elevated') {
      if (elevatedHeightFilter === '1-2ft') return ring.id.includes('training') || ring.id.includes('1-2');
      if (elevatedHeightFilter === '3ft') return ring.isPro;
      return ring.category === 'elevated';
    }
    return true;
  });

  const handleCustomEnquiry = () => {
    navigateTo('customize');
  };

  const handleWhatsAppConsult = () => {
    openWhatsApp(
      `Hello Fighter Forge (+91 78389 66576), I need expert sizing advice and a quote for a Boxing Ring. My gym/event dimensions are...`
    );
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white pt-24 pb-20">
      {/* Page Header with Breadcrumb */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8 border-b border-zinc-800 bg-[#0F0F0F] spotlight-top-red overflow-hidden">
        {/* Shield Watermark */}
        <img
          src="./assets/fighter-forge-shield.png"
          alt=""
          aria-hidden="true"
          className="shield-watermark right-[-5%] top-[-20%] w-[450px]"
        />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-3">
            <button onClick={() => navigateTo('home')} className="hover:text-white transition-colors">
              HOME
            </button>
            <span>/</span>
            <span className="text-[#E10B1F]">BOXING RINGS & ACCESSORIES</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.25em] text-[#E10B1F] uppercase mb-2">
                <span className="diagonal-slash scale-75"></span>
                <span>HEAVY-GAUGE ARENA STEEL & HARDWARE</span>
              </div>
              <h1 className="text-4xl sm:text-6xl font-display uppercase tracking-tight text-white leading-none">
                BOXING RINGS & ACCESSORIES
              </h1>
              <p className="text-sm sm:text-base text-zinc-400 mt-2 max-w-2xl leading-relaxed">
                Olympic regulation and professional championship boxing rings, plus all 10 official arena accessories, canvas mats, corner pads, turnbuckles, rope covers, and stairs.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={onOpenRentalModal}
                className="chamfer-btn-sm bg-gradient-to-r from-[#C9A24B] to-[#b58f3c] text-black font-bold px-5 py-3 text-xs font-display tracking-widest uppercase transition-all flex items-center gap-2 glow-gold"
              >
                <span>RENT RINGS FOR EVENTS</span>
                <span>↗</span>
              </button>
              <button
                onClick={handleWhatsAppConsult}
                className="chamfer-btn-sm bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white px-5 py-3 text-xs font-display tracking-widest uppercase transition-all flex items-center gap-2"
              >
                <span>RING SIZING GUIDE</span>
                <span>↗</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs & Height Controls */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800">
          {/* Category Tabs: ALL | FLOOR | ELEVATED | ACCESSORIES */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-4 py-2 text-xs font-display tracking-widest uppercase rounded border transition-all ${
                activeFilter === 'all'
                  ? 'bg-[#E10B1F] border-[#E10B1F] text-white glow-red'
                  : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              ALL BOXING RINGS ({rings.length})
            </button>

            <button
              onClick={() => setActiveFilter('floor')}
              className={`px-4 py-2 text-xs font-display tracking-widest uppercase rounded border transition-all ${
                activeFilter === 'floor'
                  ? 'bg-[#E10B1F] border-[#E10B1F] text-white glow-red'
                  : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              FLOOR-LEVEL RINGS
            </button>

            <button
              onClick={() => setActiveFilter('elevated')}
              className={`px-4 py-2 text-xs font-display tracking-widest uppercase rounded border transition-all ${
                activeFilter === 'elevated'
                  ? 'bg-[#E10B1F] border-[#E10B1F] text-white glow-red'
                  : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              ELEVATED RINGS
            </button>

            <button
              onClick={() => setActiveFilter('accessories')}
              className={`px-4 py-2 text-xs font-display tracking-widest uppercase rounded border transition-all flex items-center gap-1.5 ${
                activeFilter === 'accessories'
                  ? 'bg-[#C9A24B] border-[#C9A24B] text-black font-bold glow-gold'
                  : 'bg-zinc-900 border-zinc-800 text-[#C9A24B] hover:border-[#C9A24B]'
              }`}
            >
              <span>★ RING ACCESSORIES ({accessories.length})</span>
            </button>
          </div>

          {/* Elevated Height Sub-Filter (Visible when Elevated or All selected) */}
          {(activeFilter === 'elevated' || activeFilter === 'all') && (
            <div className="flex items-center gap-2 bg-zinc-900/90 border border-zinc-800 p-1.5 rounded">
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider px-2">
                HEIGHT:
              </span>

              <button
                onClick={() => setElevatedHeightFilter('all')}
                className={`px-2.5 py-1 text-[11px] font-semibold rounded transition-colors ${
                  elevatedHeightFilter === 'all'
                    ? 'bg-zinc-700 text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                All
              </button>

              <button
                onClick={() => setElevatedHeightFilter('1-2ft')}
                className={`px-2.5 py-1 text-[11px] font-semibold rounded transition-colors ${
                  elevatedHeightFilter === '1-2ft'
                    ? 'bg-[#E10B1F] text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                1–2 ft Training
              </button>

              <button
                onClick={() => setElevatedHeightFilter('3ft')}
                className={`px-2.5 py-1 text-[11px] font-bold rounded flex items-center gap-1 transition-colors ${
                  elevatedHeightFilter === '3ft'
                    ? 'bg-[#C9A24B] text-black'
                    : 'text-[#C9A24B] hover:bg-[#C9A24B]/10'
                }`}
              >
                <span>★ 3 ft Championship (100 cm)</span>
              </button>
            </div>
          )}
        </div>

        {/* Event Rental Banner for Promoters */}
        <div className="mt-4 p-5 bg-gradient-to-r from-[#17130C] via-[#121212] to-black border-2 border-[#C9A24B] rounded flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-lg">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#E10B1F] animate-ping"></span>
              <span className="text-xs font-bold text-[#C9A24B] uppercase tracking-widest">
                EVENT RENTALS ACROSS INDIA • IPBL & PRO FIGHT NIGHTS
              </span>
            </div>
            <div className="text-lg font-display text-white uppercase tracking-wide">
              NEED A COMPETITION BOXING RING ON RENTAL FOR YOUR EVENT?
            </div>
            <p className="text-xs text-zinc-300 max-w-2xl leading-relaxed">
              We provide elevated 3ft Pro and training rings on rental for IPBL (India Pro Boxing League), state championships, and televised fight nights across India. Includes certified on-site setup crew, acoustic subfloor, and teardown.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
            <button
              onClick={onOpenRentalModal}
              className="chamfer-btn-sm bg-[#E10B1F] hover:bg-[#c80718] text-white px-5 py-2.5 text-xs font-display tracking-widest uppercase glow-red flex items-center justify-center gap-1.5"
            >
              <span>RENT ON WHATSAPP</span>
              <span>↗</span>
            </button>
          </div>
        </div>

        {/* Ring Models Grid (Only when filter is not 'accessories') */}
        {activeFilter !== 'accessories' && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredRings.map((ring) => (
              <ProductCard key={ring.id} product={ring} />
            ))}
          </div>
        )}
      </section>

      {/* =========================================================
          DEDICATED SECTION: 10 RING ACCESSORIES & HARDWARE
          ========================================================= */}
      {(activeFilter === 'all' || activeFilter === 'accessories') && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-12 border-t border-zinc-800">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.25em] text-[#C9A24B] uppercase mb-1">
                <span>★ CUSTOM-MADE FOR CHAMPION-MAKERS</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-display uppercase tracking-tight text-white leading-none">
                RING ACCESSORIES & HARDWARE
              </h2>
              <p className="text-sm text-zinc-400 mt-2 max-w-2xl leading-relaxed">
                Every ring accessory can be customised in size, texture, and colour to match your gym or tournament arena requirements.
              </p>
            </div>

            {/* Quick WhatsApp Accessories Support */}
            <button
              onClick={() => openWhatsApp("Hello Fighter Forge, I want to inquire about custom Boxing Ring Accessories and replacement parts for my ring.")}
              className="chamfer-btn-sm bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-[#C9A24B] hover:text-white px-5 py-3 text-xs font-display tracking-widest uppercase transition-all flex items-center gap-2 self-start md:self-auto"
            >
              <span>ACCESSORY CONSULTATION</span>
              <span>↗</span>
            </button>
          </div>

          {/* 10 Accessories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {accessories.map((acc) => (
              <AccessoryCard key={acc.id} accessory={acc} />
            ))}
          </div>

        </section>
      )}

      {/* Bottom Customization Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div
          className="relative bg-[#161616] border border-zinc-800 p-8 sm:p-12 overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8"
          style={{
            clipPath: 'polygon(16px 0%, 100% 0%, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0% 100%, 0% 16px)'
          }}
        >
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#C9A24B] uppercase tracking-wider">
              <span>★ BESPOKE FABRICATION</span>
            </div>
            <h3 className="text-3xl sm:text-4xl font-display text-white uppercase tracking-wide">
              NEED A SPECIFIC SIZE OR GYM LOGO CANVAS?
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              We manufacture non-standard sizes (e.g. 15×15 ft, 22×22 ft), custom rope wrapping, custom corner cushion colors, and print your gym logo sharp on the canvas.
            </p>
          </div>

          <button
            onClick={handleCustomEnquiry}
            className="chamfer-btn bg-[#C9A24B] hover:bg-[#b8913a] text-black font-bold px-8 py-4 text-sm font-display tracking-widest uppercase glow-gold transition-all whitespace-nowrap"
          >
            CUSTOMIZE YOUR RING →
          </button>
        </div>
      </section>
    </div>
  );
}



// --- MODULE: MmaCagesPage.jsx ---




function MmaCagesPage({ navigateTo, onOpenRentalModal }) {
  const [activeFilter, setActiveFilter] = useState('all'); // 'all', 'floor', 'elevated'
  const [elevatedHeightFilter, setElevatedHeightFilter] = useState('all'); // 'all', '1-2ft', '3ft'

  const cages = siteConfig.mmaCages;

  const filteredCages = cages.filter((cage) => {
    if (activeFilter === 'floor') return cage.category === 'floor';
    if (activeFilter === 'elevated') {
      if (elevatedHeightFilter === '1-2ft') return cage.id.includes('training') || cage.id.includes('1-2');
      if (elevatedHeightFilter === '3ft') return cage.isPro;
      return cage.category === 'elevated';
    }
    return true;
  });

  const handleCustomEnquiry = () => {
    navigateTo('customize');
  };

  const handleWhatsAppConsult = () => {
    openWhatsApp(
      `Hello Fighter Forge (+91 78389 66576), I'm looking for an MMA Cage for my gym/event. Please advise on Octagon vs Hexagon and elevated vs floor.`
    );
  };

  const handleWhatsAppCageRental = () => {
    openWhatsApp(
      `Hello Fighter Forge (+91 78389 66576), I want to rent a Championship MMA Octagon for an upcoming MMA fight event in India. Please share rental rates, transport, and availability.`
    );
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white pt-24 pb-20">
      {/* Header */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8 border-b border-zinc-800 bg-[#0F0F0F] spotlight-top-red overflow-hidden">
        {/* Shield Watermark */}
        <img
          src="./assets/fighter-forge-shield.png"
          alt=""
          aria-hidden="true"
          className="shield-watermark right-[-5%] top-[-20%] w-[450px]"
        />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-3">
            <button onClick={() => navigateTo('home')} className="hover:text-white transition-colors">
              HOME
            </button>
            <span>/</span>
            <span className="text-[#E10B1F]">MMA CAGES</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.25em] text-[#E10B1F] uppercase mb-2">
                <span className="diagonal-slash scale-75"></span>
                <span>UNIFIED RULES COMPETITION SPEC</span>
              </div>
              <h1 className="text-4xl sm:text-6xl font-display uppercase tracking-tight text-white leading-none">
                MMA CAGES & OCTAGONS
              </h1>
              <p className="text-sm sm:text-base text-zinc-400 mt-2 max-w-2xl leading-relaxed">
                Heavy-gauge welded steel fight cages. Engineered with 9-gauge vinyl-coated anti-snag mesh, thick protective post bumpers, fail-safe security doors, and pro stadium elevation.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={onOpenRentalModal}
                className="chamfer-btn-sm bg-gradient-to-r from-[#C9A24B] to-[#b58f3c] text-black font-bold px-5 py-3 text-xs font-display tracking-widest uppercase transition-all flex items-center gap-2 glow-gold"
              >
                <span>RENT MMA CAGES FOR EVENTS</span>
                <span>↗</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs & Height Controls */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800">
          {/* Category Tabs: ALL | FLOOR | ELEVATED */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-4 py-2 text-xs font-display tracking-widest uppercase rounded border transition-all ${
                activeFilter === 'all'
                  ? 'bg-[#E10B1F] border-[#E10B1F] text-white glow-red'
                  : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              ALL MMA CAGES ({cages.length})
            </button>

            <button
              onClick={() => setActiveFilter('floor')}
              className={`px-4 py-2 text-xs font-display tracking-widest uppercase rounded border transition-all ${
                activeFilter === 'floor'
                  ? 'bg-[#E10B1F] border-[#E10B1F] text-white glow-red'
                  : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              FLOOR-LEVEL CAGES
            </button>

            <button
              onClick={() => setActiveFilter('elevated')}
              className={`px-4 py-2 text-xs font-display tracking-widest uppercase rounded border transition-all ${
                activeFilter === 'elevated'
                  ? 'bg-[#E10B1F] border-[#E10B1F] text-white glow-red'
                  : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              ELEVATED CAGES
            </button>
          </div>

          {/* Elevated Height Sub-Filter */}
          {(activeFilter === 'elevated' || activeFilter === 'all') && (
            <div className="flex items-center gap-2 bg-zinc-900/90 border border-zinc-800 p-1.5 rounded">
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider px-2">
                HEIGHT:
              </span>

              <button
                onClick={() => setElevatedHeightFilter('all')}
                className={`px-2.5 py-1 text-[11px] font-semibold rounded transition-colors ${
                  elevatedHeightFilter === 'all'
                    ? 'bg-zinc-700 text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                All
              </button>

              <button
                onClick={() => setElevatedHeightFilter('1-2ft')}
                className={`px-2.5 py-1 text-[11px] font-semibold rounded transition-colors ${
                  elevatedHeightFilter === '1-2ft'
                    ? 'bg-[#E10B1F] text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                1–2 ft Event
              </button>

              <button
                onClick={() => setElevatedHeightFilter('3ft')}
                className={`px-2.5 py-1 text-[11px] font-bold rounded flex items-center gap-1 transition-colors ${
                  elevatedHeightFilter === '3ft'
                    ? 'bg-[#C9A24B] text-black'
                    : 'text-[#C9A24B] hover:bg-[#C9A24B]/10'
                }`}
              >
                <span>★ Pro Championship Cages</span>
              </button>
            </div>
          )}
        </div>

        {/* Event Rental Banner for Promoters */}
        <div className="mt-4 p-5 bg-gradient-to-r from-[#17130C] via-[#121212] to-black border-2 border-[#C9A24B] rounded flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-lg">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#E10B1F] animate-ping"></span>
              <span className="text-xs font-bold text-[#C9A24B] uppercase tracking-widest">
                EVENT RENTALS ACROSS INDIA • PRO MMA FIGHT NIGHTS & LEAGUES
              </span>
            </div>
            <div className="text-lg font-display text-white uppercase tracking-wide">
              NEED AN MMA OCTAGON CAGE ON RENTAL FOR YOUR FIGHT EVENT?
            </div>
            <p className="text-xs text-zinc-300 max-w-2xl leading-relaxed">
              We supply Unified Rules 20ft & 24ft Elevated Championship Octagons on rental across all Indian states. High-impact post padding, 9-gauge vinyl-coated wire, sound-dampened subfloor, certified setup crew, and teardown included.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
            <button
              onClick={onOpenRentalModal}
              className="chamfer-btn-sm bg-[#E10B1F] hover:bg-[#c80718] text-white px-5 py-2.5 text-xs font-display tracking-widest uppercase glow-red flex items-center justify-center gap-1.5"
            >
              <span>RENT ON WHATSAPP</span>
              <span>↗</span>
            </button>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCages.map((cage) => (
            <ProductCard key={cage.id} product={cage} />
          ))}
        </div>
      </section>

      {/* Bottom Customization Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div
          className="relative bg-[#161616] border border-zinc-800 p-8 sm:p-12 overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8"
          style={{
            clipPath: 'polygon(16px 0%, 100% 0%, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0% 100%, 0% 16px)'
          }}
        >
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#C9A24B] uppercase tracking-wider">
              <span>★ BESPOKE CAGE ARCHITECTURE</span>
            </div>
            <h3 className="text-3xl sm:text-4xl font-display text-white uppercase tracking-wide">
              NEED A CUSTOM DIAMETER, SHAPE OR CORNER LOGOS?
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              We fabricate custom cage dimensions from compact 14 ft gym cages up to 30 ft stadium octagons. Custom colored post pads, vinyl fence skirts, and mat branding available.
            </p>
          </div>

          <button
            onClick={handleCustomEnquiry}
            className="chamfer-btn bg-[#C9A24B] hover:bg-[#b8913a] text-black font-bold px-8 py-4 text-sm font-display tracking-widest uppercase glow-gold transition-all whitespace-nowrap"
          >
            CUSTOMIZE YOUR CAGE →
          </button>
        </div>
      </section>
    </div>
  );
}


// --- MODULE: CartEnquiryPage.jsx ---





function CartEnquiryPage({ navigateTo, onOpenRentalModal }) {
  const { cartItems, updateQuantity, removeFromCart, clearCart } = useCart();

  const [customer, setCustomer] = useState({
    name: '',
    phone: '',
    city: '',
    notes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [lastSentMessage, setLastSentMessage] = useState('');

  const calculateSubtotal = () => {
    return cartItems.reduce((acc, item) => {
      const price = item.priceNumeric || 0;
      return acc + price * (item.quantity || 1);
    }, 0);
  };

  const handleSendEnquiry = async (e) => {
    e.preventDefault();
    if (!customer.name.trim() || !customer.phone.trim() || !customer.city.trim()) {
      alert('Please provide your Name, Phone Number, and City so we can calculate factory dispatch logistics.');
      return;
    }

    if (cartItems.length === 0) {
      alert('Your enquiry cart is empty. Please add a Boxing Ring or MMA Cage first.');
      return;
    }

    setIsSubmitting(true);

    const message = formatCartEnquiryMessage({
      items: cartItems,
      customer
    });
    setLastSentMessage(message);

    // 1. Save enquiry to backend / MongoDB backup
    await saveCartEnquiry({
      items: cartItems,
      customer,
      subtotal: calculateSubtotal()
    });

    setIsSubmitting(false);
    setSubmitted(true);

    // 2. Open WhatsApp with formatted text
    openWhatsApp(message);
  };

  const handleDirectChat = () => {
    openWhatsApp(
      `Hello Fighter Forge, I have a few questions about your Boxing Rings and MMA Cages before submitting a full quote.`
    );
  };

  // SUCCESS CONFIRMATION VIEW
  if (submitted) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] text-white pt-28 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto bg-[#141414] border border-[#E10B1F]/60 p-8 sm:p-12 text-center space-y-6 shadow-2xl rounded">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#E10B1F]/20 border-2 border-[#E10B1F] flex items-center justify-center text-[#E10B1F] text-3xl font-bold animate-bounce">
            ✓
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E10B1F]">
              ENQUIRY TRANSMITTED SUCCESSFULLY
            </span>
            <h1 className="text-3xl sm:text-5xl font-display text-white uppercase tracking-tight">
              YOUR ARENA QUOTE IS ON ITS WAY
            </h1>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-lg mx-auto">
              Your specifications have been recorded in our factory database and WhatsApp was opened. Our engineering desk will respond with your official quotation, CAD layout drawings, and estimated dispatch dates.
            </p>
          </div>

          <div className="p-4 bg-black/60 border border-zinc-800 rounded text-left text-xs text-zinc-400 space-y-1">
            <div className="text-zinc-200 font-bold mb-1">Enquiry Summary:</div>
            <div>• Name: <span className="text-white font-semibold">{customer.name}</span></div>
            <div>• Phone: <span className="text-white font-semibold">{customer.phone}</span></div>
            <div>• City: <span className="text-white font-semibold">{customer.city}</span></div>
            <div>• Items: <span className="text-white font-semibold">{cartItems.length} Arena Configuration(s)</span></div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <button
              onClick={() => openWhatsApp(lastSentMessage)}
              className="w-full sm:w-auto chamfer-btn bg-[#E10B1F] hover:bg-[#c80718] text-white px-8 py-3.5 font-display text-sm tracking-widest uppercase glow-red"
            >
              RE-OPEN WHATSAPP CHAT ↗
            </button>
            <button
              onClick={() => {
                clearCart();
                navigateTo('home');
              }}
              className="w-full sm:w-auto chamfer-btn-sm bg-zinc-900 border border-zinc-700 text-zinc-300 hover:text-white px-6 py-3.5 text-xs font-bold uppercase tracking-wider"
            >
              RETURN TO HOME
            </button>
          </div>
        </div>
      </div>
    );
  }

  // EMPTY STATE VIEW
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] text-white pt-28 pb-20 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="max-w-md w-full bg-[#141414] border border-zinc-800 p-8 sm:p-10 text-center space-y-6 rounded">
          <div className="w-16 h-16 mx-auto rounded-full bg-zinc-900 border border-zinc-700 flex items-center justify-center text-zinc-500">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-display uppercase tracking-wide text-white">
              YOUR ENQUIRY CART IS EMPTY
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 mt-2 leading-relaxed">
              Explore our heavy-gauge Boxing Rings and MMA Cages to build your arena setup and request a factory quotation.
            </p>
          </div>

          <div className="flex flex-col gap-3 pt-2">
            <button
              onClick={() => navigateTo('boxing-rings')}
              className="chamfer-btn bg-[#E10B1F] hover:bg-[#c80718] text-white py-3.5 font-display tracking-widest text-sm uppercase glow-red transition-all"
            >
              EXPLORE BOXING RINGS →
            </button>
            <button
              onClick={() => navigateTo('mma-cages')}
              className="chamfer-btn-sm bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white py-3.5 text-xs font-bold tracking-widest uppercase transition-all"
            >
              EXPLORE MMA CAGES →
            </button>
            <button
              onClick={() => navigateTo('customize')}
              className="text-xs text-[#C9A24B] hover:underline font-bold uppercase tracking-wider pt-1"
            >
              Or Build a Custom Arena from Scratch ★
            </button>
          </div>
        </div>
      </div>
    );
  }

  // STANDARD CART / ENQUIRY VIEW
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="py-6 border-b border-zinc-800">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2">
            <button onClick={() => navigateTo('home')} className="hover:text-white">
              HOME
            </button>
            <span>/</span>
            <span className="text-[#E10B1F]">YOUR ENQUIRY CART</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-display uppercase tracking-tight text-white leading-none">
            YOUR ENQUIRY CART
          </h1>
          {/* Prominent No Payment Notice */}
          <div className="mt-3 p-3 bg-zinc-900 border-l-4 border-[#E10B1F] text-xs text-zinc-300">
            <strong>Factory Direct Policy:</strong> No online payment. Send your enquiry and we'll confirm the price, CAD drawings, and logistics on WhatsApp.
          </div>

          {/* Event Rental Option Banner */}
          <div className="mt-3 p-3.5 bg-gradient-to-r from-[#17130C] to-black border border-[#C9A24B] rounded flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-[#C9A24B] font-bold text-sm">🏟️</span>
              <span className="text-zinc-200">
                <strong>Hosting an event or fight league in India?</strong> You can also <span className="text-[#C9A24B] font-bold">RENT</span> these Boxing Rings & MMA Cages for IPBL, state championships, or fight nights with full erection crew & teardown!
              </span>
            </div>
            <button
              type="button"
              onClick={onOpenRentalModal}
              className="chamfer-btn-sm bg-[#C9A24B] hover:bg-[#b8913a] text-black font-bold px-3 py-1.5 font-display tracking-widest uppercase whitespace-nowrap self-start sm:self-auto"
            >
              RENT ON WHATSAPP ↗
            </button>
          </div>
        </div>

        {/* Two-Column Layout: Items on Left, Form on Right */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Cart Items List (Col 1-7) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-zinc-400 pb-2 border-b border-zinc-800">
              <span>CONFIGURED HARDWARE ({cartItems.length})</span>
              <button
                onClick={clearCart}
                className="text-zinc-500 hover:text-[#E10B1F] transition-colors"
              >
                Clear Cart
              </button>
            </div>

            {cartItems.map((item) => (
              <div
                key={item.cartId}
                className="bg-[#141414] border border-zinc-800 p-4 sm:p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between transition-all hover:border-zinc-700"
                style={{
                  clipPath: 'polygon(10px 0%, 100% 0%, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0% 100%, 0% 10px)'
                }}
              >
                {/* Thumb */}
                <div className="w-full sm:w-24 h-24 bg-black rounded overflow-hidden shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 space-y-1">
                  <h3 className="font-display text-lg tracking-wide uppercase text-white">
                    {item.name}
                  </h3>
                  <div className="flex flex-wrap gap-2 text-xs text-zinc-400">
                    {item.selectedSize && (
                      <span className="bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded text-white font-medium">
                        Size: {item.selectedSize}
                      </span>
                    )}
                    {item.selectedHeight && (
                      <span className="bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded text-zinc-300">
                        Elevation: {item.selectedHeight}
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-zinc-400 pt-1 font-mono">
                    {item.priceDisplay ? (
                      <span className="text-white font-bold font-display text-sm tracking-wide">
                        Est. Factory Price: <span className="text-[#C9A24B]">{item.priceDisplay}</span>
                        {item.priceNumeric && (
                          <span className="text-zinc-500 font-mono text-xs ml-1.5 font-normal">
                            ({new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(item.priceNumeric)})
                          </span>
                        )}
                      </span>
                    ) : item.priceNumeric ? (
                      <span>
                        Est. Unit: {new Intl.NumberFormat('en-IN', {
                          style: 'currency',
                          currency: 'INR',
                          maximumFractionDigits: 0
                        }).format(item.priceNumeric)}
                      </span>
                    ) : (
                      <span className="text-[#E10B1F] font-bold">Quote on WhatsApp</span>
                    )}
                  </div>
                </div>

                {/* Stepper & Delete */}
                <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end pt-2 sm:pt-0 border-t sm:border-t-0 border-zinc-800">
                  <div className="flex items-center bg-black border border-zinc-800 rounded">
                    <button
                      onClick={() => updateQuantity(item.cartId, item.quantity - 1)}
                      className="px-2.5 py-1 text-zinc-400 hover:text-white"
                      aria-label="Decrease"
                    >
                      -
                    </button>
                    <span className="px-2.5 text-xs font-bold text-white min-w-[20px] text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
                      className="px-2.5 py-1 text-zinc-400 hover:text-white"
                      aria-label="Increase"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.cartId)}
                    className="p-1.5 text-zinc-500 hover:text-[#E10B1F] transition-colors"
                    title="Remove item"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}

            <div className="pt-2 flex items-center justify-between text-xs text-zinc-500">
              <button
                onClick={() => navigateTo('boxing-rings')}
                className="hover:text-white underline"
              >
                + Add Another Boxing Ring
              </button>
              <button
                onClick={() => navigateTo('mma-cages')}
                className="hover:text-white underline"
              >
                + Add Another MMA Cage
              </button>
            </div>
          </div>

          {/* Enquiry Form on Right (Col 8-12) */}
          <div className="lg:col-span-5 bg-[#141414] border border-zinc-800 p-6 sm:p-8 rounded space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-[#E10B1F]"></span>
                <span className="text-xs font-bold uppercase tracking-widest text-[#E10B1F]">
                  DISPATCH LOGISTICS
                </span>
              </div>
              <h2 className="text-2xl font-display uppercase tracking-wide text-white">
                REQUEST FACTORY QUOTATION
              </h2>
              <p className="text-xs text-zinc-400 mt-1">
                Enter your details and click below to dispatch your enquiry straight to our manufacturing desk on WhatsApp.
              </p>
            </div>

            <form onSubmit={handleSendEnquiry} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1">
                  Full Name / Gym Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Aryan Sharma (Iron Fist Combat Club)"
                  value={customer.name}
                  onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-700 text-white p-3 rounded text-sm focus:border-[#E10B1F] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1">
                  WhatsApp Contact Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={customer.phone}
                  onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-700 text-white p-3 rounded text-sm focus:border-[#E10B1F] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1">
                  City / State (For Freight & Install Quote) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Bangalore, Karnataka"
                  value={customer.city}
                  onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-700 text-white p-3 rounded text-sm focus:border-[#E10B1F] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1">
                  Notes / Ceiling Height / Delivery Timeline (Optional)
                </label>
                <textarea
                  rows="3"
                  placeholder="e.g. Opening next month. Ceiling height is 14 ft. Need logo printing on canvas..."
                  value={customer.notes}
                  onChange={(e) => setCustomer({ ...customer, notes: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-700 text-white p-3 rounded text-xs focus:border-[#E10B1F] outline-none"
                ></textarea>
              </div>

              {/* Big Red Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full chamfer-btn bg-[#E10B1F] hover:bg-[#c80718] text-white py-4 font-display text-lg tracking-widest uppercase glow-red transition-all flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>{isSubmitting ? 'PREPARING ENQUIRY...' : 'SEND ENQUIRY ON WHATSAPP'}</span>
                <span className="text-xl group-hover:translate-x-1 transition-transform">↗</span>
              </button>

              {/* Secondary Direct WhatsApp Link */}
              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={handleDirectChat}
                  className="text-xs text-zinc-400 hover:text-white underline font-semibold"
                >
                  Or just chat with us directly on WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}


// --- MODULE: CustomizePage.jsx ---




function CustomizePage({ navigateTo, onOpenRentalModal }) {
  const [selectedType, setSelectedType] = useState('ring'); // 'ring' or 'cage'
  const [currentStep, setCurrentStep] = useState(1); // 1 = Type, 2 = Specs, 3 = Photos & Contact

  // Boxing Ring Custom Specs
  const [ringSpecs, setRingSpecs] = useState({
    elevation: '3 ft (≈100 cm) Pro Level',
    sizePreset: '20×20 ft',
    customSize: '',
    ropeColors: 'Black & Fight Red',
    canvasColor: 'Deep Black (#0A0A0A)',
    cornerPadsColor: '2 Fight Red, 2 Deep Black',
    branding: true,
    quantity: 1,
    additionalNotes: ''
  });

  // MMA Cage Custom Specs
  const [cageSpecs, setCageSpecs] = useState({
    shape: 'Octagon (8-Sided)',
    diameter: '24 ft Pro Diameter',
    customDiameter: '',
    elevation: 'Championship',
    fenceHeight: '6 ft Competition Standard',
    doors: '2 Doors (Fighter & Medic)',
    stairs: true,
    // Step 3: Branding, Logos & Aesthetics
    canvasColor: 'Matte Black (Standard)',
    customCanvasColor: '',
    logoLayout: 'Single Center Logo', // 'Single Center Logo' | 'Multi-Sponsor Layout'
    centerLogoName: '',
    cornerPadColor: 'Classic Red/Blue/Black (Standard)',
    customCornerPadColor: '',
    cornerPadPrint: 'No Print', // 'No Print' | 'Print Gym/Brand Logo'
    topRailPadColor: 'Matte Black',
    topRailPrint: 'No Repeating Print', // 'No Repeating Print' | 'Add Repeating Brand/Sponsor Text'
    topRailText: '',
    meshColor: 'Heavy PVC Black (Standard)',
    customMeshColor: '',
    frameCoating: 'Industrial Matte Black',
    customFrameCoating: '',
    platformSkirt: 'Plain Heavy PVC Skirt',
    quantity: 1,
    additionalNotes: ''
  });

  // Photo Upload State (up to 5 files)
  const [files, setFiles] = useState([]);
  const [filePreviews, setFilePreviews] = useState([]);

  // Contact Info
  const [contact, setContact] = useState({
    name: '',
    phone: '',
    city: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // File Handlers
  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files);
    if (files.length + selected.length > 5) {
      alert('You can upload a maximum of 5 reference photos or logo files.');
      return;
    }

    const newFiles = [...files, ...selected].slice(0, 5);
    setFiles(newFiles);

    // Generate previews
    const newPreviews = newFiles.map((file) => URL.createObjectURL(file));
    setFilePreviews(newPreviews);
  };

  const removeFile = (index) => {
    const updatedFiles = files.filter((_, i) => i !== index);
    setFiles(updatedFiles);
    const updatedPreviews = filePreviews.filter((_, i) => i !== index);
    setFilePreviews(updatedPreviews);
  };

  const handleSubmitCustomQuote = async (e) => {
    e.preventDefault();
    if (!contact.name.trim() || !contact.phone.trim() || !contact.city.trim()) {
      alert('Please fill in your Name, Phone Number, and City.');
      return;
    }

    setIsSubmitting(true);

    const isRing = selectedType === 'ring';
    const activeSpecs = isRing ? ringSpecs : cageSpecs;

    // Prepare FormData for file upload & backend save
    const formData = new FormData();
    formData.append('type', selectedType);
    formData.append('specs', JSON.stringify(activeSpecs));
    formData.append('customer', JSON.stringify(contact));
    files.forEach((file) => {
      formData.append('photos', file);
    });

    // 1. Submit to backend / MongoDB
    const result = await submitCustomEnquiry(formData);
    const uploadedUrls = result.uploadedUrls || files.map(f => f.name);

    setIsSubmitting(false);
    setSubmitted(true);

    // 2. Format WhatsApp message
    const formattedMessage = formatCustomEnquiryMessage({
      customData: {
        type: selectedType,
        ...activeSpecs,
        size: isRing
          ? (activeSpecs.customSize || activeSpecs.sizePreset)
          : (activeSpecs.customDiameter || activeSpecs.diameter)
      },
      customer: contact,
      uploadedUrls
    });

    // 3. Open WhatsApp
    openWhatsApp(formattedMessage);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white pt-24 pb-20">
      {/* Header */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8 border-b border-zinc-800 bg-[#0F0F0F] spotlight-top-red overflow-hidden">
        {/* Shield Watermark */}
        <img
          src="./assets/fighter-forge-shield.png"
          alt=""
          aria-hidden="true"
          className="shield-watermark right-[-5%] top-[-20%] w-[450px]"
        />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2">
            <button onClick={() => navigateTo('home')} className="hover:text-white">
              HOME
            </button>
            <span>/</span>
            <span className="text-[#C9A24B]">CUSTOM ARENA BUILDER</span>
          </div>

          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.25em] text-[#C9A24B] uppercase mb-2">
            <span className="w-1.5 h-1.5 bg-[#C9A24B]"></span>
            <span>CUSTOM GYM & ARENA ARCHITECTURE</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-display uppercase tracking-tight text-white leading-none">
            CUSTOMIZE YOUR RING / CAGE
          </h1>
          <p className="text-sm sm:text-base text-zinc-400 mt-2 max-w-2xl leading-relaxed">
            Configure custom sizes, frame heights, rope accents, post cushion pads, and upload your gym logo. Our CAD engineers will build your 3D arena blueprint.
          </p>

          {/* Step Progress Indicator */}
          <div className="mt-8 flex items-center gap-3 sm:gap-6 border-t border-zinc-800/80 pt-6">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#E10B1F] text-white text-xs font-bold flex items-center justify-center">
                1
              </span>
              <span className="text-xs font-display tracking-wider uppercase text-white">
                SELECT ARENA
              </span>
            </div>
            <span className="text-zinc-600">→</span>
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#C9A24B] text-black text-xs font-bold flex items-center justify-center">
                2
              </span>
              <span className="text-xs font-display tracking-wider uppercase text-white">
                CONFIGURE SPECS
              </span>
            </div>
            <span className="text-zinc-600">→</span>
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-zinc-800 text-zinc-300 text-xs font-bold flex items-center justify-center">
                3
              </span>
              <span className="text-xs font-display tracking-wider uppercase text-zinc-400">
                UPLOAD & WHATSAPP
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Form */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Event Rental Alert Banner */}
        <div className="mb-8 p-4 sm:p-5 bg-gradient-to-r from-[#17130C] via-[#121212] to-black border-2 border-[#C9A24B] rounded flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#E10B1F] animate-ping"></span>
              <span className="text-xs font-bold text-[#C9A24B] uppercase tracking-widest">
                LOOKING FOR TEMPORARY EVENT RENTALS? (IPBL & PRO MMA)
              </span>
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed">
              If you need a Boxing Ring or MMA Cage on rental for a fight night, tournament, or promotion anywhere in India, we provide turnkey setups with on-site crew and transport.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenRentalModal}
            className="chamfer-btn-sm bg-[#C9A24B] hover:bg-[#b8913a] text-black font-bold px-5 py-2.5 text-xs font-display tracking-widest uppercase glow-gold whitespace-nowrap self-start sm:self-auto"
          >
            RENT FOR EVENT (IPBL) ↗
          </button>
        </div>

        {/* STEP 1: Two Large Cards (Ring vs Cage) */}
        <div className="mb-10">
          <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest block mb-3">
            STEP 1: CHOOSE EQUIPMENT TYPE
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Box 1: Boxing Ring */}
            <div
              onClick={() => setSelectedType('ring')}
              className={`p-6 bg-[#161616] border cursor-pointer transition-all duration-300 relative ${
                selectedType === 'ring'
                  ? 'border-[#E10B1F] bg-[#1a1213] glow-red'
                  : 'border-zinc-800 hover:border-zinc-600'
              }`}
              style={{
                clipPath: 'polygon(12px 0%, 100% 0%, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0% 100%, 0% 12px)'
              }}
            >
              {selectedType === 'ring' && (
                <div className="absolute top-3 right-3 text-[#E10B1F] text-xl font-bold">✓</div>
              )}
              <div className="text-xs font-bold uppercase tracking-wider text-[#E10B1F] mb-1">
                4-ROPE PLATFORM
              </div>
              <h3 className="text-2xl font-display text-white uppercase tracking-wide">
                CUSTOMIZE BOXING RING
              </h3>
              <p className="text-xs text-zinc-400 mt-2">
                Floor-level to 3 ft Pro heights. Customizable ring canvas, corner cushions, and rope wrap colors.
              </p>
            </div>

            {/* Box 2: MMA Cage */}
            <div
              onClick={() => setSelectedType('cage')}
              className={`p-6 bg-[#161616] border cursor-pointer transition-all duration-300 relative ${
                selectedType === 'cage'
                  ? 'border-[#C9A24B] bg-[#1c1810] glow-gold'
                  : 'border-zinc-800 hover:border-zinc-600'
              }`}
              style={{
                clipPath: 'polygon(12px 0%, 100% 0%, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0% 100%, 0% 12px)'
              }}
            >
              {selectedType === 'cage' && (
                <div className="absolute top-3 right-3 text-[#C9A24B] text-xl font-bold">✓</div>
              )}
              <div className="text-xs font-bold uppercase tracking-wider text-[#C9A24B] mb-1">
                8-SIDED / 6-SIDED
              </div>
              <h3 className="text-2xl font-display text-white uppercase tracking-wide">
                CUSTOMIZE MMA CAGE
              </h3>
              <p className="text-xs text-zinc-400 mt-2">
                Octagon or Hexagon geometry. Custom diameter, safety fence height, vinyl dipped mesh, and entry doors.
              </p>
            </div>
          </div>
        </div>

        {/* STEP 2: Detailed Specification Form */}
        <form onSubmit={handleSubmitCustomQuote} className="space-y-10">
          <div className="bg-[#141414] border border-zinc-800 p-6 sm:p-10 rounded space-y-6">
            <div className="border-b border-zinc-800 pb-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#E10B1F]">
                STEP 2: SPECIFICATIONS
              </span>
              <h2 className="text-2xl sm:text-3xl font-display text-white uppercase tracking-wide mt-1">
                {selectedType === 'ring' ? 'BOXING RING CUSTOM SPECIFICATIONS' : 'MMA CAGE CUSTOM SPECIFICATIONS'}
              </h2>
            </div>

            {/* Form Fields for BOXING RING */}
            {selectedType === 'ring' && (
              <div className="space-y-6">
                {/* Elevation Type */}
                <div>
                  <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">
                    Elevation Type & Height
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {['Floor-Level (0 ft)', '1–2 ft Training / Event', '3 ft (≈100 cm) Pro Level'].map((elev) => (
                      <button
                        key={elev}
                        type="button"
                        onClick={() => setRingSpecs({ ...ringSpecs, elevation: elev })}
                        className={`p-3 text-xs font-semibold rounded border text-left transition-all ${
                          ringSpecs.elevation === elev
                            ? elev.includes('3 ft')
                              ? 'bg-[#C9A24B] text-black border-[#C9A24B] font-bold'
                              : 'bg-[#E10B1F] text-white border-[#E10B1F]'
                            : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                        }`}
                      >
                        {elev}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Ring Size Preset */}
                <div>
                  <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">
                    Ring Size
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['12×12 ft', '14×14 ft', '16×16 ft', '18×18 ft', '20×20 ft', '24×24 ft', '25.6×25.6 championship'].map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setRingSpecs({ ...ringSpecs, sizePreset: sz, customSize: '' })}
                        className={`px-3.5 py-2 text-xs font-semibold rounded border transition-all ${
                          ringSpecs.sizePreset === sz && !ringSpecs.customSize
                            ? 'bg-white text-black border-white font-bold'
                            : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                  <div className="mt-3">
                    <input
                      type="text"
                      placeholder="Or enter custom size (e.g. 17×17 ft, 21×21 ft)"
                      value={ringSpecs.customSize}
                      onChange={(e) => setRingSpecs({ ...ringSpecs, customSize: e.target.value })}
                      className="w-full bg-zinc-900 border border-zinc-700 text-white p-3 rounded text-xs focus:border-[#E10B1F] outline-none"
                    />
                  </div>
                </div>

                {/* Rope Colors & Canvas Color (Direct Text Inputs) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">
                      Rope Wrapping Colors
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Black & Fight Red, All Black Stealth, Olympic Red/White/Blue..."
                      value={ringSpecs.ropeColors}
                      onChange={(e) => setRingSpecs({ ...ringSpecs, ropeColors: e.target.value })}
                      className="w-full bg-zinc-900 border border-zinc-700 text-white p-3 rounded text-xs focus:border-[#E10B1F] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">
                      Canvas / Mat Color
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Deep Black (#0A0A0A), Fight Red, Charcoal Gray, Royal Blue..."
                      value={ringSpecs.canvasColor}
                      onChange={(e) => setRingSpecs({ ...ringSpecs, canvasColor: e.target.value })}
                      className="w-full bg-zinc-900 border border-zinc-700 text-white p-3 rounded text-xs focus:border-[#E10B1F] outline-none"
                    />
                  </div>
                </div>

                {/* Corner Pads & Branding Toggle */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">
                      Corner Pads Configuration
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 2 Fight Red, 2 Deep Black or All 4 Black with Gold Logos..."
                      value={ringSpecs.cornerPadsColor}
                      onChange={(e) => setRingSpecs({ ...ringSpecs, cornerPadsColor: e.target.value })}
                      className="w-full bg-zinc-900 border border-zinc-700 text-white p-3 rounded text-xs focus:border-[#E10B1F] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">
                      Gym Logo on Canvas & Pads?
                    </label>
                    <div className="flex items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => setRingSpecs({ ...ringSpecs, branding: true })}
                        className={`flex-1 py-2.5 text-xs font-bold rounded border ${
                          ringSpecs.branding
                            ? 'bg-[#C9A24B] text-black border-[#C9A24B]'
                            : 'bg-zinc-900 border-zinc-800 text-zinc-400'
                        }`}
                      >
                        YES (Include Logo Branding)
                      </button>
                      <button
                        type="button"
                        onClick={() => setRingSpecs({ ...ringSpecs, branding: false })}
                        className={`flex-1 py-2.5 text-xs font-bold rounded border ${
                          !ringSpecs.branding
                            ? 'bg-zinc-700 text-white border-zinc-600'
                            : 'bg-zinc-900 border-zinc-800 text-zinc-400'
                        }`}
                      >
                        NO (Standard Fighter Forge)
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Form Fields for MMA CAGE */}
            {selectedType === 'cage' && (
              <div className="space-y-6">
                {/* Cage Shape & Elevation */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">
                      Cage Geometry Shape
                    </label>
                    <select
                      value={cageSpecs.shape}
                      onChange={(e) => setCageSpecs({ ...cageSpecs, shape: e.target.value })}
                      className="w-full bg-zinc-900 border border-zinc-700 text-white p-3 rounded text-xs focus:border-[#C9A24B] outline-none"
                    >
                      <option value="Octagon (8-Sided)">Octagon (8-Sided) - UFC Championship Standard</option>
                      <option value="Hexagon (6-Sided)">Hexagon (6-Sided) - Space-Optimized</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">
                      Elevation Platform
                    </label>
                    <select
                      value={cageSpecs.elevation}
                      onChange={(e) => setCageSpecs({ ...cageSpecs, elevation: e.target.value })}
                      className="w-full bg-zinc-900 border border-zinc-700 text-white p-3 rounded text-xs focus:border-[#C9A24B] outline-none"
                    >
                      <option value="Floor">Floor</option>
                      <option value="Elevated">Elevated</option>
                      <option value="Championship">Championship</option>
                    </select>
                  </div>
                </div>

                {/* Diameter */}
                <div>
                  <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">
                    Cage Diameter / Footprint
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['16 ft Diameter', '20 ft Diameter', '24 ft Pro Diameter', '30 ft Stadium Octagon'].map((dm) => (
                      <button
                        key={dm}
                        type="button"
                        onClick={() => setCageSpecs({ ...cageSpecs, diameter: dm, customDiameter: '' })}
                        className={`px-3.5 py-2 text-xs font-semibold rounded border transition-all ${
                          cageSpecs.diameter === dm && !cageSpecs.customDiameter
                            ? 'bg-[#C9A24B] text-black border-[#C9A24B] font-bold'
                            : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                        }`}
                      >
                        {dm}
                      </button>
                    ))}
                  </div>
                  <div className="mt-3">
                    <input
                      type="text"
                      placeholder="Or enter custom diameter (e.g. 18 ft, 22 ft, 27 ft)"
                      value={cageSpecs.customDiameter}
                      onChange={(e) => setCageSpecs({ ...cageSpecs, customDiameter: e.target.value })}
                      className="w-full bg-zinc-900 border border-zinc-700 text-white p-3 rounded text-xs focus:border-[#C9A24B] outline-none"
                    />
                  </div>
                </div>

                {/* Doors & Stairs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">
                      Security Access Doors
                    </label>
                    <select
                      value={cageSpecs.doors}
                      onChange={(e) => setCageSpecs({ ...cageSpecs, doors: e.target.value })}
                      className="w-full bg-zinc-900 border border-zinc-700 text-white p-3 rounded text-xs focus:border-[#C9A24B] outline-none"
                    >
                      <option value="1 Heavy Door">1 Heavy Steel Entry Door</option>
                      <option value="2 Doors (Fighter & Medic)">2 Doors (Fighter & Medic/Cutman Corners)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">
                      Access Stairs (For Elevated)
                    </label>
                    <div className="flex items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => setCageSpecs({ ...cageSpecs, stairs: true })}
                        className={`flex-1 py-2.5 text-xs font-bold rounded border ${
                          cageSpecs.stairs
                            ? 'bg-white text-black border-white'
                            : 'bg-zinc-900 border-zinc-800 text-zinc-400'
                        }`}
                      >
                        Include Stairs
                      </button>
                      <button
                        type="button"
                        onClick={() => setCageSpecs({ ...cageSpecs, stairs: false })}
                        className={`flex-1 py-2.5 text-xs font-bold rounded border ${
                          !cageSpecs.stairs
                            ? 'bg-zinc-700 text-white border-zinc-600'
                            : 'bg-zinc-900 border-zinc-800 text-zinc-400'
                        }`}
                      >
                        No Stairs
                      </button>
                    </div>
                  </div>
                </div>

                {/* =========================================================
                    STEP 3: BRANDING, LOGOS & AESTHETICS (MMA CAGES)
                    ========================================================= */}
                <div className="pt-8 mt-6 border-t border-zinc-800 space-y-8">
                  <div className="border-b border-zinc-800 pb-3">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#C9A24B]">
                      STEP 3: BRANDING, LOGOS & AESTHETICS
                    </span>
                    <h3 className="text-xl sm:text-2xl font-display text-white uppercase tracking-wide mt-1">
                      CUSTOM CAGE BRANDING, MAT GRAPHICS & COATING
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1">
                      Tailor your fighting arena with custom canvas colors, high-impact vector sponsor logos, padded bumper guards, and heavy powder coat finishes.
                    </p>
                  </div>

                  {/* 1. Canvas Mat Customization */}
                  <div className="bg-[#121212] border border-zinc-800/90 p-5 sm:p-6 rounded space-y-5">
                    <div className="flex items-center gap-2 pb-2 border-b border-zinc-800">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#C9A24B]">
                        01. CANVAS MAT CUSTOMIZATION
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                      {/* Canvas Fabric Color */}
                      <div className="space-y-3">
                        <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider">
                          Canvas Fabric Color
                        </label>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          {[
                            { name: 'Matte Black (Standard)', color: '#0A0A0A' },
                            { name: 'Dark Slate Gray', color: '#334155' },
                            { name: 'Competition Blue', color: '#1E40AF' },
                            { name: 'Crimson Red', color: '#E10B1F' },
                            { name: 'Off-White', color: '#E2E8F0' },
                            { name: 'Custom PMS Color', isCustom: true }
                          ].map((c) => (
                            <button
                              key={c.name}
                              type="button"
                              onClick={() => setCageSpecs({ ...cageSpecs, canvasColor: c.name })}
                              className={`p-2.5 text-xs font-semibold rounded border text-left flex items-center gap-2 transition-all ${
                                cageSpecs.canvasColor === c.name
                                  ? 'bg-[#C9A24B]/15 border-[#C9A24B] text-white shadow-[0_0_15px_rgba(201,162,75,0.2)]'
                                  : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
                              }`}
                            >
                              <span
                                className="w-4 h-4 rounded-full border border-white/20 shrink-0"
                                style={{
                                  backgroundColor: c.color || 'transparent',
                                  backgroundImage: c.isCustom ? 'linear-gradient(135deg, red, yellow, green, blue)' : 'none'
                                }}
                              ></span>
                              <span className="truncate">{c.name.split(' ')[0]}</span>
                            </button>
                          ))}
                        </div>

                        {cageSpecs.canvasColor === 'Custom PMS Color' && (
                          <div className="pt-1">
                            <input
                              type="text"
                              placeholder="Enter Custom PMS or Hex Code (e.g. Pantone 186 C / #D90429)"
                              value={cageSpecs.customCanvasColor}
                              onChange={(e) => setCageSpecs({ ...cageSpecs, customCanvasColor: e.target.value })}
                              className="w-full bg-zinc-900 border border-zinc-700 text-white p-2.5 rounded text-xs focus:border-[#C9A24B] outline-none"
                            />
                          </div>
                        )}
                      </div>

                      {/* Center Canvas Logo & Layout */}
                      <div className="space-y-3">
                        <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider">
                          Center Canvas Logo & Layout
                        </label>

                        {/* Toggle: Single Center Logo | Multi-Sponsor Layout */}
                        <div className="grid grid-cols-2 gap-2">
                          {['Single Center Logo', 'Multi-Sponsor Layout'].map((layout) => (
                            <button
                              key={layout}
                              type="button"
                              onClick={() => setCageSpecs({ ...cageSpecs, logoLayout: layout })}
                              className={`py-2 px-3 text-xs font-bold rounded border text-center transition-all ${
                                cageSpecs.logoLayout === layout
                                  ? 'bg-[#C9A24B] text-black border-[#C9A24B]'
                                  : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
                              }`}
                            >
                              {layout}
                            </button>
                          ))}
                        </div>

                        {/* Custom Dropzone (.png, .svg, .pdf, max 15MB) */}
                        <div className="relative border-2 border-dashed border-zinc-700 hover:border-[#C9A24B] rounded-lg p-4 text-center bg-black/40 transition-colors cursor-pointer group">
                          <input
                            type="file"
                            accept=".png,.svg,.pdf,.jpg,.webp"
                            onChange={(e) => {
                              const file = e.target.files && e.target.files[0];
                              if (file) {
                                if (file.size > 15 * 1024 * 1024) {
                                  alert('File exceeds 15MB size limit.');
                                  return;
                                }
                                setCageSpecs({ ...cageSpecs, centerLogoName: file.name });
                                setFiles(prev => [...prev.filter(f => f.name !== file.name), file].slice(0, 5));
                              }
                            }}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                          />
                          <div className="space-y-1">
                            <div className="text-xl text-[#C9A24B] group-hover:scale-110 transition-transform">📁</div>
                            <div className="text-xs font-bold text-zinc-200">
                              {cageSpecs.centerLogoName ? (
                                <span className="text-[#C9A24B] flex items-center justify-center gap-1.5">
                                  <span>✓ {cageSpecs.centerLogoName}</span>
                                </span>
                              ) : (
                                <span>Drop Center Mat Logo (.PNG, .SVG, .PDF, Max 15MB)</span>
                              )}
                            </div>
                            <div className="text-[10px] text-zinc-500">
                              Vector format recommended for razor-sharp large format canvas sublimation.
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 2. Corner Pads & Top Rail Bumper Guard Padding */}
                  <div className="bg-[#121212] border border-zinc-800/90 p-5 sm:p-6 rounded space-y-5">
                    <div className="flex items-center gap-2 pb-2 border-b border-zinc-800">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#C9A24B]">
                        02. CORNER PADS & TOP RAIL BUMPER PADDING
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Corner Pad Color Scheme */}
                      <div className="space-y-3">
                        <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider">
                          Corner Pad Color Scheme
                        </label>
                        <select
                          value={cageSpecs.cornerPadColor}
                          onChange={(e) => setCageSpecs({ ...cageSpecs, cornerPadColor: e.target.value })}
                          className="w-full bg-zinc-900 border border-zinc-700 text-white p-2.5 rounded text-xs focus:border-[#C9A24B] outline-none"
                        >
                          <option value="Classic Red/Blue/Black (Standard)">Classic Red/Blue/Black (Standard)</option>
                          <option value="All Matte Black">All Matte Black Stealth</option>
                          <option value="All Red">All Fight Red</option>
                          <option value="All Blue">All Competition Blue</option>
                          <option value="Custom Gym Colors">Custom Gym Colors</option>
                        </select>

                        {cageSpecs.cornerPadColor === 'Custom Gym Colors' && (
                          <input
                            type="text"
                            placeholder="Specify Corner Pad Colors (e.g. Gold & Matte Black, Neon Green)"
                            value={cageSpecs.customCornerPadColor}
                            onChange={(e) => setCageSpecs({ ...cageSpecs, customCornerPadColor: e.target.value })}
                            className="w-full bg-zinc-900 border border-zinc-700 text-white p-2.5 rounded text-xs focus:border-[#C9A24B] outline-none"
                          />
                        )}

                        <div className="pt-1">
                          <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-1.5">
                            Corner Pad Branding Print
                          </label>
                          <div className="grid grid-cols-2 gap-2">
                            {['No Print', 'Print Gym/Brand Logo'].map((opt) => (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => setCageSpecs({ ...cageSpecs, cornerPadPrint: opt })}
                                className={`py-2 px-3 text-xs font-bold rounded border text-center transition-all ${
                                  cageSpecs.cornerPadPrint === opt
                                    ? 'bg-[#C9A24B] text-black border-[#C9A24B]'
                                    : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
                                }`}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Top Perimeter Rail Pad Color & Repeating Print */}
                      <div className="space-y-3">
                        <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider">
                          Top Perimeter Rail Pad Color
                        </label>
                        <select
                          value={cageSpecs.topRailPadColor}
                          onChange={(e) => setCageSpecs({ ...cageSpecs, topRailPadColor: e.target.value })}
                          className="w-full bg-zinc-900 border border-zinc-700 text-white p-2.5 rounded text-xs focus:border-[#C9A24B] outline-none"
                        >
                          <option value="Matte Black">Matte Black (High-Density Heavy Vinyl)</option>
                          <option value="Red">Fight Red</option>
                          <option value="Blue">Competition Blue</option>
                          <option value="Matching Canvas Color">Matching Canvas Color</option>
                        </select>

                        <div className="pt-1">
                          <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-1.5">
                            Top Rail Repeating Logo Print
                          </label>
                          <div className="grid grid-cols-2 gap-2">
                            {['No Repeating Print', 'Add Repeating Brand/Sponsor Text'].map((opt) => (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => setCageSpecs({ ...cageSpecs, topRailPrint: opt })}
                                className={`py-2 px-3 text-xs font-bold rounded border text-center transition-all ${
                                  cageSpecs.topRailPrint === opt
                                    ? 'bg-[#C9A24B] text-black border-[#C9A24B]'
                                    : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
                                }`}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>

                          {cageSpecs.topRailPrint === 'Add Repeating Brand/Sponsor Text' && (
                            <div className="mt-2">
                              <input
                                type="text"
                                placeholder="e.g. FIGHT ACADEMY • PRO MMA LEAGUE • WARRIORS"
                                value={cageSpecs.topRailText}
                                onChange={(e) => setCageSpecs({ ...cageSpecs, topRailText: e.target.value })}
                                className="w-full bg-zinc-900 border border-zinc-700 text-white p-2.5 rounded text-xs focus:border-[#C9A24B] outline-none"
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 3. Chain-Link Mesh & Frame Powder Coating */}
                  <div className="bg-[#121212] border border-zinc-800/90 p-5 sm:p-6 rounded space-y-5">
                    <div className="flex items-center gap-2 pb-2 border-b border-zinc-800">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#C9A24B]">
                        03. CHAIN-LINK MESH & FRAME POWDER COATING
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Vinyl-Coated Mesh Color */}
                      <div className="space-y-3">
                        <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider">
                          Vinyl-Coated Mesh Color (Heavy 9-Gauge)
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          {['Heavy PVC Black (Standard)', 'Industrial Steel Gray', 'Custom PVC'].map((m) => (
                            <button
                              key={m}
                              type="button"
                              onClick={() => setCageSpecs({ ...cageSpecs, meshColor: m })}
                              className={`p-2.5 text-xs font-semibold rounded border text-center transition-all ${
                                cageSpecs.meshColor === m
                                  ? 'bg-[#C9A24B] text-black border-[#C9A24B] font-bold'
                                  : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
                              }`}
                            >
                              {m.split(' ')[0]} {m.includes('Black') ? 'Black' : ''}
                            </button>
                          ))}
                        </div>

                        {cageSpecs.meshColor === 'Custom PVC' && (
                          <input
                            type="text"
                            placeholder="Specify Custom Mesh Color (e.g. Red PVC Dip, Blue PVC)"
                            value={cageSpecs.customMeshColor}
                            onChange={(e) => setCageSpecs({ ...cageSpecs, customMeshColor: e.target.value })}
                            className="w-full bg-zinc-900 border border-zinc-700 text-white p-2.5 rounded text-xs focus:border-[#C9A24B] outline-none"
                          />
                        )}
                      </div>

                      {/* Structural Steel Frame / Post Powder Coating */}
                      <div className="space-y-3">
                        <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider">
                          Steel Frame / Upright Post Powder Coating
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                          {['Gloss Black', 'Industrial Matte Black', 'High-Impact Red', 'Custom Powder Coat'].map((f) => (
                            <button
                              key={f}
                              type="button"
                              onClick={() => setCageSpecs({ ...cageSpecs, frameCoating: f })}
                              className={`p-2.5 text-xs font-semibold rounded border text-center transition-all ${
                                cageSpecs.frameCoating === f
                                  ? 'bg-[#C9A24B] text-black border-[#C9A24B] font-bold'
                                  : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
                              }`}
                            >
                              {f}
                            </button>
                          ))}
                        </div>

                        {cageSpecs.frameCoating === 'Custom Powder Coat' && (
                          <input
                            type="text"
                            placeholder="Specify Custom RAL / Finish (e.g. Stealth Charcoal, Metallic Gold)"
                            value={cageSpecs.customFrameCoating}
                            onChange={(e) => setCageSpecs({ ...cageSpecs, customFrameCoating: e.target.value })}
                            className="w-full bg-zinc-900 border border-zinc-700 text-white p-2.5 rounded text-xs focus:border-[#C9A24B] outline-none"
                          />
                        )}
                      </div>
                    </div>
                  </div>

                  {/* 4. Platform Skirt Branding (Conditional on Elevated Platform Selection) */}
                  {cageSpecs.elevation !== 'Floor' && (
                    <div className="bg-[#121212] border border-[#C9A24B]/30 p-5 sm:p-6 rounded space-y-4">
                      <div className="flex items-center justify-between pb-2 border-b border-zinc-800">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#C9A24B]">
                          04. ELEVATED PLATFORM SKIRT BRANDING
                        </span>
                        <span className="text-[10px] bg-[#C9A24B]/20 text-[#C9A24B] px-2 py-0.5 rounded font-bold uppercase">
                          ELEVATED / CHAMPIONSHIP EXCLUSIVE
                        </span>
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider">
                          Outer Base Perimeter Skirt
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {[
                            'Plain Heavy PVC Skirt',
                            'Custom Printed Sponsor/Event Banner Skirt'
                          ].map((skirt) => (
                            <button
                              key={skirt}
                              type="button"
                              onClick={() => setCageSpecs({ ...cageSpecs, platformSkirt: skirt })}
                              className={`p-3 text-xs font-semibold rounded border text-left transition-all ${
                                cageSpecs.platformSkirt === skirt
                                  ? 'bg-[#C9A24B] text-black border-[#C9A24B] font-bold'
                                  : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
                              }`}
                            >
                              {skirt}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Additional Notes */}
            <div>
              <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">
                Additional Notes & Arena Dimensions
              </label>
              <textarea
                rows="3"
                placeholder="Mention any custom post gusseting, ceiling height constraints, or venue requirements..."
                value={selectedType === 'ring' ? ringSpecs.additionalNotes : cageSpecs.additionalNotes}
                onChange={(e) => {
                  const val = e.target.value;
                  if (selectedType === 'ring') {
                    setRingSpecs({ ...ringSpecs, additionalNotes: val });
                  } else {
                    setCageSpecs({ ...cageSpecs, additionalNotes: val });
                  }
                }}
                className="w-full bg-zinc-900 border border-zinc-700 text-white p-3 rounded text-xs focus:border-[#E10B1F] outline-none"
              ></textarea>
            </div>
          </div>

          {/* STEP 4: Photo & Logo Upload (Drag & Drop, up to 5) */}
          <div className="bg-[#141414] border border-zinc-800 p-6 sm:p-10 rounded space-y-6">
            <div className="border-b border-zinc-800 pb-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C9A24B]">
                STEP 4: REFERENCE PHOTOS & LOGO UPLOAD
              </span>
              <h2 className="text-2xl font-display text-white uppercase tracking-wide mt-1">
                UPLOAD GYM LOGO OR REFERENCE DESIGNS
              </h2>
              <p className="text-xs text-zinc-400 mt-1">
                Upload a reference photo or your logo and we'll quote on it. (Up to 5 images, JPG/PNG/WEBP, max 10MB each).
              </p>
            </div>

            {/* Upload Dropzone */}
            <div className="relative border-2 border-dashed border-zinc-700 hover:border-[#E10B1F] rounded-lg p-8 text-center transition-colors bg-black/40">
              <input
                type="file"
                multiple
                accept="image/png,image/jpeg,image/webp"
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <div className="space-y-2 pointer-events-none">
                <div className="w-12 h-12 mx-auto rounded-full bg-zinc-900 border border-zinc-700 flex items-center justify-center text-zinc-400">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="text-sm font-bold text-white uppercase tracking-wider">
                  DRAG & DROP FILES HERE OR <span className="text-[#E10B1F]">BROWSE FILES</span>
                </div>
                <p className="text-xs text-zinc-500">
                  {files.length}/5 files selected. Supported: PNG, JPG, WEBP
                </p>
              </div>
            </div>

            {/* Preview Thumbnails */}
            {filePreviews.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2">
                {filePreviews.map((preview, idx) => (
                  <div key={idx} className="relative group rounded overflow-hidden border border-zinc-700 bg-black aspect-square">
                    <img src={preview} alt={`Upload ${idx + 1}`} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeFile(idx)}
                      className="absolute top-1 right-1 bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs opacity-90 hover:opacity-100"
                    >
                      ✕
                    </button>
                    <span className="absolute bottom-1 left-1 bg-black/80 text-[10px] text-zinc-300 px-1.5 py-0.5 rounded truncate max-w-[85%]">
                      {files[idx]?.name}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Contact Fields */}
            <div className="pt-4 border-t border-zinc-800 space-y-4">
              <div className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
                STEP 5: DISPATCH CONTACT DETAILS
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1">
                    Your Name / Academy *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Vikram Malhotra"
                    value={contact.name}
                    onChange={(e) => setContact({ ...contact, name: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-700 text-white p-3 rounded text-sm focus:border-[#E10B1F] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1">
                    WhatsApp Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={contact.phone}
                    onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-700 text-white p-3 rounded text-sm focus:border-[#E10B1F] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1">
                    City / Venue Location *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Mumbai, Maharashtra"
                    value={contact.city}
                    onChange={(e) => setContact({ ...contact, city: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-700 text-white p-3 rounded text-sm focus:border-[#E10B1F] outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-6">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full chamfer-btn bg-[#E10B1F] hover:bg-[#c80718] text-white py-4 font-display text-lg tracking-widest uppercase glow-red transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{isSubmitting ? 'UPLOADING ASSETS & TRANSMITTING...' : 'REQUEST CUSTOM QUOTE ON WHATSAPP'}</span>
                <span className="text-xl">↗</span>
              </button>
              <p className="text-center text-xs text-zinc-500 mt-2">
                We will send your bespoke CAD blueprint & quotation directly to your WhatsApp.
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}


// --- MODULE: StoriesPage.jsx ---


function StoriesPage({ navigateTo, onOpenRentalModal }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = [
    'All',
    'Training Facilities',
    'Gear Guides',
    'Gear Care',
    'Events'
  ];

  const filteredStories = activeCategory === 'All'
    ? stories
    : stories.filter(s => s.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white pt-24 pb-20">
      {/* Header Banner */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8 border-b border-zinc-800 bg-[#0F0F0F] spotlight-top-red overflow-hidden">
        {/* Shield Watermark */}
        <img
          src="./assets/fighter-forge-shield.png"
          alt=""
          aria-hidden="true"
          className="shield-watermark right-[-5%] top-[-20%] w-[450px]"
        />

        <div className="max-w-7xl mx-auto relative z-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2">
            <a
              href="/"
              onClick={(e) => { e.preventDefault(); navigateTo('home'); }}
              className="hover:text-white transition-colors"
            >
              HOME
            </a>
            <span>/</span>
            <span className="text-[#E10B1F]">STORIES & ARENA SCIENCE</span>
          </nav>

          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.25em] text-[#E10B1F] uppercase mb-2">
            <span className="diagonal-slash scale-75"></span>
            <span>COMBAT SPORTS KNOWLEDGE BASE & TECHNICAL GUIDES</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-display uppercase tracking-tight text-white leading-none">
            STORIES, BLUEPRINTS & COMBAT NEWS
          </h1>
          <p className="text-sm sm:text-base text-zinc-400 mt-2 max-w-2xl leading-relaxed">
            Technical guides on MMA cage construction, regulation boxing rings, gear maintenance, combat science, and upcoming international fight cards.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-zinc-800/80">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-xs font-display tracking-widest uppercase rounded border transition-all ${
                  activeCategory === cat
                    ? 'bg-[#E10B1F] border-[#E10B1F] text-white glow-red'
                    : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Stories Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredStories.map((story) => (
            <article
              key={story.slug}
              className="bg-[#141414] border border-zinc-800 hover:border-[#E10B1F] transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer group hover:-translate-y-1.5 hover:shadow-[0_0_30px_rgba(225,11,31,0.2)] rounded-lg"
              style={{
                clipPath: 'polygon(14px 0%, 100% 0%, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0% 100%, 0% 14px)'
              }}
            >
              <a
                href={`/stories/${story.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(`stories/${story.slug}`);
                }}
                className="flex-1 flex flex-col justify-between"
              >
                {/* Hero Image */}
                <div className="relative h-56 w-full overflow-hidden bg-black">
                  <img
                    src={story.heroImage}
                    alt={story.heroImageAlt}
                    width="600"
                    height="338"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-black/85 border border-zinc-700 px-2.5 py-1 rounded text-[10px] font-bold text-[#E10B1F] uppercase tracking-wider">
                    {story.category}
                  </div>
                  <div className="absolute top-3 right-3 bg-black/85 px-2 py-0.5 rounded text-[10px] text-zinc-400 font-mono">
                    {story.readingTime}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="text-[11px] text-zinc-500 font-mono mb-1.5">
                      {story.datePublished} • by {story.author.replace('Team', '')}
                    </div>
                    <h2 className="text-xl font-display text-white tracking-wide uppercase group-hover:text-[#E10B1F] transition-colors leading-snug">
                      {story.title}
                    </h2>
                    <p className="text-xs text-zinc-400 mt-2.5 line-clamp-3 leading-relaxed">
                      {story.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {story.tags.slice(0, 2).map((t, idx) => (
                        <span key={idx} className="text-[10px] bg-zinc-900 border border-zinc-800 text-zinc-400 px-2 py-0.5 rounded">
                          #{t}
                        </span>
                      ))}
                    </div>
                    <span className="text-xs font-display tracking-widest text-[#E10B1F] group-hover:translate-x-1 transition-transform">
                      READ STORY →
                    </span>
                  </div>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}


// --- MODULE: StoryDetailPage.jsx ---



function StoryDetailPage({ slug, navigateTo, onOpenRentalModal }) {
  const story = getStoryBySlug(slug);
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (story) {
      document.title = `${story.metaTitle} | FIGHTER FORGE`;
    }
  }, [slug, story]);

  if (!story) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] text-white pt-32 pb-20 px-4">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <span className="text-[#E10B1F] text-5xl font-display">404</span>
          <h1 className="text-3xl font-display uppercase tracking-wide">Story Not Found</h1>
          <p className="text-zinc-400 text-sm">
            The combat sports story or arena engineering guide you are looking for does not exist or has been relocated.
          </p>
          <div>
            <button
              onClick={() => navigateTo('stories')}
              className="chamfer-btn bg-[#E10B1F] hover:bg-[#c80718] text-white px-8 py-3 font-display uppercase tracking-wider text-sm glow-red"
            >
              ← BROWSE ALL STORIES
            </button>
          </div>
        </div>
      </div>
    );
  }

  const related = getRelatedStories(story.slug, 3);

  const handleArticleConsult = () => {
    openWhatsApp(
      `Hello Fighter Forge (+91 78389 66576), I was reading your technical story "${story.title}". I would like to consult with your engineering team regarding equipment and specifications.`
    );
  };

  const toggleFaq = (idx) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  // Convert markdown-style bold, bullet points, and tables to formatted elements
  const renderFormattedContent = (content) => {
    // If it's a table
    if (content.includes('|')) {
      const lines = content.trim().split('\n');
      const tableLines = lines.filter(l => l.trim().startsWith('|'));
      const textLinesBefore = [];
      const textLinesAfter = [];
      let isTable = false;
      let afterTable = false;

      lines.forEach(line => {
        if (line.trim().startsWith('|')) {
          isTable = true;
        } else if (!isTable) {
          textLinesBefore.push(line);
        } else {
          afterTable = true;
          textLinesAfter.push(line);
        }
      });

      const headerLine = tableLines[0];
      const dataRows = tableLines.slice(2); // Skip separator line

      const headers = headerLine ? headerLine.split('|').filter(c => c.trim().length > 0).map(c => c.trim()) : [];

      return (
        <div className="space-y-4">
          {textLinesBefore.length > 0 && (
            <div className="space-y-3 leading-relaxed">
              {textLinesBefore.map((p, pIdx) => renderParagraph(p, pIdx))}
            </div>
          )}

          <div className="overflow-x-auto my-6 border border-zinc-800 rounded-lg bg-[#111111] shadow-xl">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="bg-zinc-900/90 border-b border-zinc-800 text-zinc-300 font-display uppercase tracking-wider">
                  {headers.map((h, hIdx) => (
                    <th key={hIdx} className="p-3.5 sm:p-4 text-white font-bold border-r border-zinc-800/60 last:border-r-0">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/80 text-zinc-300">
                {dataRows.map((row, rIdx) => {
                  const cells = row.split('|').filter(c => c.trim().length > 0).map(c => c.trim());
                  return (
                    <tr key={rIdx} className="hover:bg-zinc-900/40 transition-colors">
                      {cells.map((cell, cIdx) => (
                        <td key={cIdx} className="p-3.5 sm:p-4 border-r border-zinc-800/40 last:border-r-0 font-sans">
                          {renderInlineText(cell)}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {textLinesAfter.length > 0 && (
            <div className="space-y-3 leading-relaxed">
              {textLinesAfter.map((p, pIdx) => renderParagraph(p, pIdx))}
            </div>
          )}
        </div>
      );
    }

    // Standard paragraphs / bullet lists
    const paragraphs = content.split('\n\n');
    return (
      <div className="space-y-4 leading-relaxed">
        {paragraphs.map((p, pIdx) => renderParagraph(p, pIdx))}
      </div>
    );
  };

  const renderParagraph = (text, idx) => {
    const trimmed = text.trim();
    if (!trimmed) return null;

    // Bullet list items
    if (trimmed.startsWith('•') || trimmed.startsWith('-')) {
      const items = trimmed.split('\n');
      return (
        <ul key={idx} className="space-y-2.5 my-3 pl-2">
          {items.map((item, iIdx) => {
            const cleanItem = item.replace(/^[•\-]\s*/, '');
            return (
              <li key={iIdx} className="flex items-start gap-2.5 text-zinc-300 text-sm sm:text-base leading-relaxed">
                <span className="text-[#E10B1F] mt-1.5 text-xs font-bold">▪</span>
                <span className="flex-1">{renderInlineText(cleanItem)}</span>
              </li>
            );
          })}
        </ul>
      );
    }

    // Numbered list items
    if (/^\d+\./.test(trimmed)) {
      const items = trimmed.split('\n');
      return (
        <ol key={idx} className="space-y-3 my-4 pl-2 list-none counter-reset">
          {items.map((item, iIdx) => {
            const match = item.match(/^(\d+)\.\s*(.*)/);
            if (!match) return <p key={iIdx}>{renderInlineText(item)}</p>;
            const num = match[1];
            const rest = match[2];
            return (
              <li key={iIdx} className="flex items-start gap-3 text-zinc-300 text-sm sm:text-base leading-relaxed">
                <span className="bg-zinc-900 border border-zinc-700 text-[#C9A24B] font-display text-xs w-6 h-6 rounded flex items-center justify-center shrink-0 mt-0.5 font-bold">
                  {num}
                </span>
                <span className="flex-1">{renderInlineText(rest)}</span>
              </li>
            );
          })}
        </ol>
      );
    }

    // Callout quote or notice
    if (trimmed.startsWith('>')) {
      const quoteText = trimmed.replace(/^>\s*/, '');
      return (
        <blockquote key={idx} className="border-l-4 border-[#E10B1F] bg-[#141414] p-4 sm:p-5 rounded-r my-4 text-zinc-200 text-sm sm:text-base italic">
          {renderInlineText(quoteText)}
        </blockquote>
      );
    }

    return (
      <p key={idx} className="text-zinc-300 text-sm sm:text-base leading-relaxed">
        {renderInlineText(trimmed)}
      </p>
    );
  };

  const renderInlineText = (text) => {
    // Replace **bold**
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, pIdx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        const inner = part.slice(2, -2);
        return <strong key={pIdx} className="text-white font-semibold">{inner}</strong>;
      }
      // Check for inline links e.g. [text](url)
      const linkMatch = part.match(/\[(.*?)\]\((.*?)\)/);
      if (linkMatch) {
        const before = part.substring(0, linkMatch.index);
        const linkText = linkMatch[1];
        const linkUrl = linkMatch[2];
        const after = part.substring(linkMatch.index + linkMatch[0].length);
        return (
          <React.Fragment key={pIdx}>
            {before}
            <a
              href={linkUrl}
              onClick={(e) => {
                if (linkUrl.startsWith('/stories/')) {
                  e.preventDefault();
                  navigateTo(linkUrl.replace('/stories/', 'stories/'));
                } else if (linkUrl.startsWith('/')) {
                  e.preventDefault();
                  navigateTo(linkUrl.replace('/', ''));
                }
              }}
              className="text-[#E10B1F] underline hover:text-white transition-colors"
            >
              {linkText}
            </a>
            {after}
          </React.Fragment>
        );
      }
      return part;
    });
  };

  return (
    <article className="min-h-screen bg-[#0A0A0A] text-white pt-24 pb-20">
      {/* Article Hero Banner */}
      <header className="relative py-12 px-4 sm:px-6 lg:px-8 border-b border-zinc-800 bg-[#0F0F0F] spotlight-top-red overflow-hidden">
        {/* Shield Watermark */}
        <img
          src="./assets/fighter-forge-shield.png"
          alt=""
          aria-hidden="true"
          className="shield-watermark right-[-5%] top-[-20%] w-[450px]"
        />

        <div className="max-w-4xl mx-auto relative z-10">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-4">
            <a
              href="/"
              onClick={(e) => { e.preventDefault(); navigateTo('home'); }}
              className="hover:text-white transition-colors"
            >
              HOME
            </a>
            <span>/</span>
            <a
              href="/stories"
              onClick={(e) => { e.preventDefault(); navigateTo('stories'); }}
              className="hover:text-white transition-colors"
            >
              STORIES
            </a>
            <span>/</span>
            <span className="text-[#E10B1F] truncate max-w-[200px] sm:max-w-xs">{story.category}</span>
          </nav>

          {/* Category & Read Time Meta */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="bg-[#E10B1F]/20 border border-[#E10B1F] text-[#E10B1F] px-3 py-1 rounded text-xs font-display tracking-widest uppercase font-bold">
              {story.category}
            </span>
            <span className="text-zinc-400 text-xs font-mono">
              ⏱ {story.readingTime}
            </span>
            <span className="text-zinc-600">•</span>
            <time dateTime={story.datePublished} className="text-zinc-400 text-xs font-mono">
              Published: {story.datePublished}
            </time>
            <span className="text-zinc-600">•</span>
            <span className="text-[#C9A24B] text-xs font-mono">
              Updated: {story.dateModified}
            </span>
          </div>

          {/* Main H1 */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display uppercase tracking-tight text-white leading-tight">
            {story.title}
          </h1>

          {/* Author Byline */}
          <div className="flex items-center gap-3 mt-6 pt-6 border-t border-zinc-800/80">
            <div className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-700 flex items-center justify-center text-xs font-bold text-[#E10B1F]">
              FF
            </div>
            <div>
              <div className="text-sm font-semibold text-white">
                By {story.author}
              </div>
              <div className="text-xs text-zinc-500">
                Verified Technical Knowledge • Combat Sports Arena Engineering
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* Direct Answer Summary Box (Engineered for Answer Engines & Quick Takeaways) */}
        {story.directAnswer && (
          <aside className="p-6 sm:p-7 bg-[#141414] border-2 border-[#E10B1F]/40 rounded-lg shadow-[0_0_30px_rgba(225,11,31,0.1)] relative">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E10B1F] mb-2">
              <span className="w-2 h-2 rounded-full bg-[#E10B1F] animate-pulse"></span>
              DIRECT ANSWER SUMMARY
            </div>
            <p className="text-zinc-200 text-sm sm:text-base leading-relaxed font-sans">
              {story.directAnswer}
            </p>
          </aside>
        )}

        {/* Hero Image / Technical Blueprint Diagram */}
        <figure className="relative w-full rounded-xl overflow-hidden border border-zinc-800 bg-[#0F0F0F] flex flex-col items-center justify-center shadow-2xl">
          <div className="w-full flex items-center justify-center p-2 sm:p-4 bg-black/60 min-h-[300px]">
            <img
              src={story.heroImage}
              alt={story.heroImageAlt}
              loading="eager"
              className="max-h-[820px] w-auto max-w-full object-contain rounded shadow transition-transform duration-300"
            />
          </div>
          <figcaption className="w-full bg-[#141414] px-4 py-3 text-xs text-zinc-300 border-t border-zinc-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <span className="font-semibold text-white">📐 {story.heroImageAlt}</span>
            <span className="text-[10px] text-[#C9A24B] uppercase tracking-wider font-bold bg-[#C9A24B]/10 px-2 py-0.5 rounded border border-[#C9A24B]/30 whitespace-nowrap">
              AUTHENTIC TECHNICAL SPECIFICATION
            </span>
          </figcaption>
        </figure>

        {/* Table of Contents */}
        {story.tableOfContents && story.tableOfContents.length > 0 && (
          <nav aria-label="Table of contents" className="p-6 bg-zinc-900/60 border border-zinc-800 rounded-lg">
            <h3 className="text-sm font-display tracking-widest uppercase text-white mb-4 flex items-center gap-2">
              <span className="text-[#E10B1F]">☰</span> TABLE OF CONTENTS
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
              {story.tableOfContents.map((item, idx) => (
                <li key={idx}>
                  <a
                    href={`#${item.id}`}
                    className="text-zinc-400 hover:text-[#E10B1F] transition-colors flex items-center gap-2 py-1"
                  >
                    <span className="text-[#C9A24B] text-[10px]">›</span>
                    <span className="truncate">{item.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {/* Article Body Sections */}
        <div className="space-y-12">
          {story.sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-28 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-display text-white uppercase tracking-wide border-b border-zinc-800 pb-3 flex items-center gap-3">
                <span className="w-1.5 h-6 bg-[#E10B1F] inline-block"></span>
                <span>{section.heading}</span>
              </h2>
              {renderFormattedContent(section.content)}
            </section>
          ))}
        </div>

        {/* Interactive FAQ Section */}
        {story.faqList && story.faqList.length > 0 && (
          <section id="frequently-asked-questions" className="scroll-mt-28 pt-8 border-t border-zinc-800 space-y-6">
            <div className="space-y-1">
              <div className="text-xs font-bold text-[#E10B1F] tracking-widest uppercase">
                FREQUENTLY ASKED QUESTIONS
              </div>
              <h2 className="text-2xl sm:text-3xl font-display text-white uppercase tracking-wide">
                COMMON COMBAT SPORTS QUESTIONS ANSWERED
              </h2>
            </div>

            <div className="space-y-3">
              {story.faqList.map((faq, idx) => (
                <div
                  key={idx}
                  className="border border-zinc-800 rounded-lg bg-[#111111] overflow-hidden transition-all"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 hover:bg-zinc-900/60 transition-colors"
                  >
                    <span className="text-sm sm:text-base font-semibold text-white font-sans">
                      {faq.question}
                    </span>
                    <span className="text-[#E10B1F] text-lg font-bold shrink-0">
                      {openFaqIndex === idx ? '−' : '+'}
                    </span>
                  </button>
                  {openFaqIndex === idx && (
                    <div className="p-4 sm:p-5 pt-0 text-xs sm:text-sm text-zinc-300 leading-relaxed border-t border-zinc-800/60 bg-black/40">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tags Section */}
        <div className="pt-6 border-t border-zinc-800 flex flex-wrap items-center gap-2">
          <span className="text-xs text-zinc-500 uppercase tracking-wider font-semibold mr-2">Topics:</span>
          {story.tags.map((tag, idx) => (
            <span
              key={idx}
              className="text-xs bg-zinc-900 border border-zinc-800 text-zinc-300 px-3 py-1 rounded"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* WhatsApp Consultation Banner */}
        <div className="p-6 sm:p-8 bg-gradient-to-r from-[#181410] to-[#141414] border border-[#C9A24B]/50 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-2">
            <div className="inline-block px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#C9A24B]/20 text-[#C9A24B] uppercase tracking-wider">
              OFFICIAL ARENA CONSULTATION
            </div>
            <h3 className="text-xl sm:text-2xl font-display text-white uppercase tracking-wider">
              NEED CUSTOM ARENA BLUEPRINTS OR EQUIPMENT?
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-xl leading-relaxed">
              Our structural engineers fabricate official BFI-compliant boxing rings, UFC-standard octagons, and bespoke gym fight gear tailored for Indian combat facilities.
            </p>
          </div>
          <button
            onClick={handleArticleConsult}
            className="chamfer-btn bg-[#C9A24B] hover:bg-[#b8913a] text-black font-bold px-7 py-4 text-xs font-display tracking-widest uppercase glow-gold whitespace-nowrap shrink-0"
          >
            CONSULT ON WHATSAPP ↗
          </button>
        </div>

        {/* Back to All Stories Button */}
        <div className="pt-4 flex items-center justify-between">
          <a
            href="/stories"
            onClick={(e) => { e.preventDefault(); navigateTo('stories'); }}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-display tracking-widest uppercase text-zinc-400 hover:text-white transition-colors"
          >
            ← BACK TO ALL STORIES
          </a>

          <a
            href="/customize"
            onClick={(e) => { e.preventDefault(); navigateTo('customize'); }}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-display tracking-widest uppercase text-[#E10B1F] hover:text-white transition-colors"
          >
            CUSTOMIZE YOUR RING / CAGE ↗
          </a>
        </div>

        {/* Related Stories Section */}
        {related && related.length > 0 && (
          <section className="pt-10 border-t border-zinc-800 space-y-6">
            <div className="space-y-1">
              <span className="text-xs font-bold text-[#E10B1F] tracking-widest uppercase">
                RECOMMENDED ARTICLES
              </span>
              <h3 className="text-2xl font-display text-white uppercase tracking-wide">
                RELATED STORIES & KNOWLEDGE
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((relStory) => (
                <article
                  key={relStory.slug}
                  onClick={() => navigateTo(`stories/${relStory.slug}`)}
                  className="bg-[#141414] border border-zinc-800 hover:border-[#E10B1F] transition-all rounded-lg overflow-hidden cursor-pointer group flex flex-col justify-between"
                >
                  <div className="relative h-40 w-full overflow-hidden bg-black">
                    <img
                      src={relStory.heroImage}
                      alt={relStory.heroImageAlt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-2 left-2 bg-black/80 px-2 py-0.5 rounded text-[10px] text-[#E10B1F] font-bold uppercase tracking-wider">
                      {relStory.category}
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <div className="text-[10px] text-zinc-500 font-mono mb-1">
                        {relStory.datePublished} • {relStory.readingTime}
                      </div>
                      <h4 className="text-sm font-display text-white uppercase tracking-wide group-hover:text-[#E10B1F] transition-colors line-clamp-2">
                        {relStory.title}
                      </h4>
                    </div>

                    <span className="text-xs font-display tracking-widest text-[#E10B1F] group-hover:translate-x-1 transition-transform">
                      READ STORY →
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}


// --- MODULE: App.jsx ---










// Pages







const VALID_PAGES = ['home', 'boxing-rings', 'mma-cages', 'customize', 'stories', 'cart'];

function parseCurrentRoute() {
  if (typeof window === 'undefined') {
    return { page: 'home', slug: null };
  }

  const isFile = window.location.protocol === 'file:';
  const rawHash = (window.location.hash || '').replace(/^#\/?/, '').replace(/\/+$/, '').trim();
  const rawPathname = (window.location.pathname || '').replace(/^\/+/, '').replace(/\/+$/, '').trim();

  // Strip file names like index.html or public/index.html from pathname
  let cleanPath = rawPathname
    .replace(/(^|\/)public\/index\.html$/i, '')
    .replace(/(^|\/)index\.html$/i, '')
    .trim();

  // Under file://, pathname includes drive letter and file paths, so NEVER use pathname as route!
  if (isFile) {
    cleanPath = '';
  }

  // Check if hash matches a known page or story
  const isHashPage = VALID_PAGES.includes(rawHash) || rawHash.startsWith('stories/');
  const isPathPage = VALID_PAGES.includes(cleanPath) || cleanPath.startsWith('stories/');

  let candidate = '';
  if (isFile) {
    candidate = isHashPage ? rawHash : 'home';
  } else if (isHashPage) {
    candidate = rawHash;
  } else if (isPathPage) {
    candidate = cleanPath;
  } else if (!cleanPath || cleanPath === 'home') {
    candidate = isHashPage ? rawHash : 'home';
  } else {
    candidate = cleanPath;
  }

  candidate = candidate.replace(/^\/+/, '').replace(/\/+$/, '');

  if (candidate.startsWith('stories/')) {
    const slug = candidate.replace(/^stories\//, '');
    return { page: 'story-detail', slug };
  }
  if (VALID_PAGES.includes(candidate)) {
    return { page: candidate, slug: null };
  }
  return { page: 'home', slug: null };
}

function App() {
  const [route, setRoute] = useState(() => parseCurrentRoute());
  const [isLoading, setIsLoading] = useState(true);
  const [isGearModalOpen, setIsGearModalOpen] = useState(false);
  const [isRentalModalOpen, setIsRentalModalOpen] = useState(false);
  const [preselectedRentalArena, setPreselectedRentalArena] = useState(null);

  const openRentalModal = (arena = null) => {
    setPreselectedRentalArena(arena);
    setIsRentalModalOpen(true);
  };

  // Sync route state with browser back/forward and hash changes
  useEffect(() => {
    const handleLocationChange = () => {
      // Check if hash is an in-page section anchor (e.g. #materials-specs)
      const rawHash = (window.location.hash || '').replace(/^#\/?/, '').trim();
      const isAnchorOnly = rawHash && !VALID_PAGES.includes(rawHash) && !rawHash.startsWith('stories/');
      if (isAnchorOnly) {
        const el = document.getElementById(rawHash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
        return; // Do NOT change the page route!
      }

      const next = parseCurrentRoute();
      setRoute(prev => {
        if (prev.page === next.page && prev.slug === next.slug) {
          return prev; // Prevents unnecessary re-render / race conditions!
        }
        return next;
      });
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  const navigateTo = (target) => {
    let cleanTarget = (target || 'home').replace(/^\/+/, '');
    if (!cleanTarget) cleanTarget = 'home';

    let newPath = '/';
    let targetHash = '#/home';
    let newRoute = { page: 'home', slug: null };

    if (cleanTarget.startsWith('stories/')) {
      const slug = cleanTarget.replace(/^stories\//, '');
      newPath = `/stories/${slug}`;
      targetHash = `#/stories/${slug}`;
      newRoute = { page: 'story-detail', slug };
    } else if (cleanTarget === 'home') {
      newPath = '/';
      targetHash = '#/home';
      newRoute = { page: 'home', slug: null };
    } else {
      newPath = `/${cleanTarget}`;
      targetHash = `#/${cleanTarget}`;
      newRoute = { page: cleanTarget, slug: null };
    }

    const isFile = window.location.protocol === 'file:';

    if (isFile) {
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
    } else {
      try {
        window.history.pushState({}, '', newPath);
      } catch (e) {
        if (window.location.hash !== targetHash) {
          window.location.hash = targetHash;
        }
      }
    }

    setRoute(prev => {
      if (prev.page === newRoute.page && prev.slug === newRoute.slug) {
        return prev;
      }
      return newRoute;
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const { page, slug } = route;

  return (
    <CartProvider>
      <div className="min-h-screen bg-[#0A0A0A] text-white flex flex-col font-sans selection:bg-[#E10B1F] selection:text-white bg-concrete-grain">
        {/* Loading Screen on Entry */}
        {isLoading && <LoadingScreen onFinish={() => setIsLoading(false)} />}

        {/* Global Sticky Navbar */}
        <Navbar
          currentPage={page === 'story-detail' ? 'stories' : page}
          navigateTo={navigateTo}
          onOpenRentalModal={() => openRentalModal()}
        />

        {/* Active Page View */}
        <main className="flex-1">
          {page === 'home' && (
            <HomePage
              navigateTo={navigateTo}
              onOpenGearCommunity={() => setIsGearModalOpen(true)}
              onOpenRentalModal={() => openRentalModal()}
            />
          )}
          {page === 'boxing-rings' && (
            <BoxingRingsPage
              navigateTo={navigateTo}
              onOpenRentalModal={() => openRentalModal('Boxing Rings')}
            />
          )}
          {page === 'mma-cages' && (
            <MmaCagesPage
              navigateTo={navigateTo}
              onOpenRentalModal={() => openRentalModal('MMA Cages')}
            />
          )}
          {page === 'customize' && (
            <CustomizePage
              navigateTo={navigateTo}
              onOpenRentalModal={() => openRentalModal()}
            />
          )}
          {page === 'stories' && (
            <StoriesPage
              navigateTo={navigateTo}
              onOpenRentalModal={() => openRentalModal()}
            />
          )}
          {page === 'story-detail' && (
            <StoryDetailPage
              slug={slug}
              navigateTo={navigateTo}
              onOpenRentalModal={() => openRentalModal()}
            />
          )}
          {page === 'cart' && (
            <CartEnquiryPage
              navigateTo={navigateTo}
              onOpenRentalModal={() => openRentalModal()}
            />
          )}
        </main>

        {/* Global Footer */}
        <Footer
          navigateTo={navigateTo}
          onOpenGearCommunity={() => setIsGearModalOpen(true)}
          onOpenRentalModal={() => openRentalModal()}
        />

        {/* Floating WhatsApp Quick Action Button */}
        <FloatingWhatsApp />

        {/* Quick View Spec Modal */}
        <QuickViewModal />

        {/* Stylish Add-To-Cart Toast */}
        <Toast navigateTo={navigateTo} />

        {/* Gear Community & Idea Builder Modal */}
        <GearCommunityModal
          isOpen={isGearModalOpen}
          onClose={() => setIsGearModalOpen(false)}
        />

        {/* Event Rental Modal (IPBL & Pro MMA) */}
        <EventRentalModal
          isOpen={isRentalModalOpen}
          onClose={() => setIsRentalModalOpen(false)}
          preselectedArena={preselectedRentalArena}
        />
      </div>
    </CartProvider>
  );
}


// --- MOUNT APPLICATION ---
const rootElement = document.getElementById('root');
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(<App />);
}
