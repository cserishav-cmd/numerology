/**
 * NUMEROLOGY FORTUNE — DEDICATED E-COMMERCE PRODUCT DETAIL PAGE (PDP)
 * Astrologically Accurate, Deterministic & Harmonic Recommendation Engine
 * Razorpay 5-Point Checkout & Cart Drawer Integration
 */

// Target Merchant WhatsApp Number
let WHATSAPP_MERCHANT_NUMBER = "919836394217";

const PRICING = {
  originalPrice: 2500,
  offerPrice: 1499,
  discount: 1001,
  discountPercent: "40%",
  currency: "₹"
};

// ==========================================================================
// 1. DATA: 9 ASTROLOGICAL MULANK FREQUENCIES
// ==========================================================================
const MULANK_DATA = {
  1: {
    mulank: 1,
    id: "BRAC-MUL-01",
    name: "Mulank 1 — Solar Emperor Power Bracelet",
    planet: "Sun (Surya)",
    frequency: "Divine Vitality & Willpower",
    stones: ["Natural Citrine", "Sunstone"],
    vibe: "Leadership • Divine Vitality • Supreme Confidence • Abundance",
    description: "Ruled by the Sun. Combines pure golden solar energy of Natural Citrine with Sunstone to magnify magnetism, authority, and prosperity.",
    idealFor: ["Leadership", "Executive Success", "Vitality", "Wealth Attraction"]
  },
  2: {
    mulank: 2,
    id: "BRAC-MUL-02",
    name: "Mulank 2 — Lunar Intuition & Peace Bracelet",
    planet: "Moon (Chandra)",
    frequency: "Emotional Harmony & Intuition",
    stones: ["Moonstone", "Aquamarine"],
    vibe: "Inner Peace • Deep Intuition • Emotional Balance • Calm Expression",
    description: "Ruled by the Moon. Unites iridescent Moonstone and tranquil ocean-blue Aquamarine to calm mood swings and awaken spiritual intuition.",
    idealFor: ["Emotional Peace", "Intuitive Wisdom", "Tranquil Sleep", "Relationship Harmony"]
  },
  3: {
    mulank: 3,
    id: "BRAC-MUL-03",
    name: "Mulank 3 — Cosmic Jupiter Abundance & Wisdom Bracelet",
    planet: "Jupiter (Guru / Brihaspati)",
    frequency: "Higher Wisdom & Wealth Expansion",
    stones: ["Ametrine", "Citrine", "Aventurine", "Amethyst"],
    vibe: "Creative Genius • Higher Wisdom • Wealth Expansion • Mental Clarity",
    description: "Governed by Jupiter. Combines Ametrine for creative clarity, Citrine for fortune, Aventurine for opportunity, and Amethyst for divine wisdom.",
    idealFor: ["Academic & Career Growth", "Financial Prosperity", "Creative Focus", "Spiritual Expansion"]
  },
  4: {
    mulank: 4,
    id: "BRAC-MUL-04",
    name: "Mulank 4 — Supreme Shield & Grounding Bracelet",
    planet: "Rahu",
    frequency: "Master Strategist, Stability & Psychic Protection",
    stones: ["Hematite", "Tiger Eye", "Black Tourmaline", "Smoky Quartz"],
    vibe: "Psychic Protection • Energetic Grounding • Willpower • Stability",
    description: "Harmonizes Rahu's volatile energies. Blends mirror-finish Hematite, Tiger Eye, Black Tourmaline, and Smoky Quartz to shield against negativity.",
    idealFor: ["Evil Eye Defense", "Emotional Grounding", "Overcoming Anxiety", "Disciplined Focus"]
  },
  5: {
    mulank: 5,
    id: "BRAC-MUL-05",
    name: "Mulank 5 — Mercury Rapid Growth & Magnetism Bracelet",
    planet: "Mercury (Budha)",
    frequency: "Commerce, Intellect & Versatility",
    stones: ["Citrine", "Amethyst", "Ametrine", "Aquamarine"],
    vibe: "Commercial Acumen • Fluid Communication • Financial Luck • Adaptability",
    description: "Specially formulated for entrepreneurs and dynamic minds ruled by Mercury. Combines merchant luck, calm intellect, and persuasive clarity.",
    idealFor: ["Business Expansion", "Stock & Trade Success", "Charismatic Speech", "Stress Relief"]
  },
  6: {
    mulank: 6,
    id: "BRAC-MUL-06",
    name: "Mulank 6 — Venusian Love & Luxury Magnetism Bracelet",
    planet: "Venus (Shukra)",
    frequency: "Divine Beauty, Harmony & Affluence",
    stones: ["Rose Quartz", "Moonstone"],
    vibe: "Unconditional Love • Romantic Harmony • Artistic Grace • Luxury Magnetism",
    description: "Consecrated for souls ruled by Venus. Harnesses authentic Rose Quartz and Moonstone to attract true romance, luxury, aesthetic refinement, and peace.",
    idealFor: ["Soulmate Attraction", "Self-Love & Healing", "Marital Bliss", "Artistic Charisma"]
  },
  7: {
    mulank: 7,
    id: "BRAC-MUL-07",
    name: "Mulank 7 — Ketu Mystic Awakening & Aura Purification Bracelet",
    planet: "Ketu",
    frequency: "Spiritual Liberation & Psychic Clarity",
    stones: ["Clear Quartz", "Selenite"],
    vibe: "Pure Consciousness • Aura Cleansing • Deep Meditation • Sacred Vision",
    description: "For spiritual seekers influenced by Ketu. Combines Clear Quartz and luminous Selenite to dissolve energetic blockages and illuminate the crown chakra.",
    idealFor: ["Meditation & Yoga", "Aura Cleansing", "Spiritual Intuition", "Mind Clearing"]
  },
  8: {
    mulank: 8,
    id: "BRAC-MUL-08",
    name: "Mulank 8 — Saturn Karmic Wealth & Resilient Power Bracelet",
    planet: "Saturn (Shani)",
    frequency: "Karmic Justice, Mastery & Empire Building",
    stones: ["Pyrite", "Hematite"],
    vibe: "Monumental Wealth • Iron Determination • Karmic Protection • Relentless Focus",
    description: "Engineered for visionaries who build enduring legacies under Saturn. Integrates genuine Fool's Gold (Pyrite) for massive financial manifestation with metallic Hematite for root grounding.",
    idealFor: ["Long-term Wealth Creation", "Career Resilience", "Overcoming Obstacles", "Financial Stamina"]
  },
  9: {
    mulank: 9,
    id: "BRAC-MUL-09",
    name: "Mulank 9 — Mars Warrior Courage & Divine Wisdom Bracelet",
    planet: "Mars (Mangal)",
    frequency: "Fiery Courage & Strategic Power",
    stones: ["Amethyst", "Citrine", "Ametrine"],
    vibe: "Dynamic Courage • Tempered Passion • Abundant Victory • Spiritual Harmony",
    description: "Harnesses Mars's fiery dynamism and channels it into enlightened victory. Harmonizes soothing Amethyst with Citrine's joyful wealth energy and Ametrine's balance.",
    idealFor: ["Confidence & Courage", "Strategic Victory", "Anger Management", "Prosperity"]
  }
};

// ==========================================================================
// 2. DATA: 16 SACRED NATURAL EARTH GEMSTONES CATALOG
// ==========================================================================
const GEMSTONES_DATA = [
  {
    id: "GEM-CIT-01",
    name: "Natural Citrine",
    image: "NaturalCitrine.jpg",
    category: "wealth",
    rating: 4.9,
    reviewsCount: 2180,
    assured: true,
    tag: "Bestseller",
    keywords: "Wealth Manifestation • Solar Energy • Abundance",
    shortDesc: "Pure golden solar energy crystal traditionally associated with attracting prosperity, business success, and executive magnetism.",
    idealFor: ["Wealth Attraction", "Business Growth", "Confidence", "Optimism"],
    relatedMulanks: [1, 3, 5, 9],
    planet: "Sun (Surya) & Jupiter (Guru)",
    chakra: "Solar Plexus (Manipura)",
    wearingDay: "Sunday or Thursday morning during Sunrise",
    wearingWrist: "Right wrist for active manifestation; Left for receptive abundance",
    mantra: "Om Hram Hreem Hroum Sah Suryaya Namah"
  },
  {
    id: "GEM-SUN-02",
    name: "Sunstone",
    image: "Sunstone.jpg",
    category: "wealth",
    rating: 4.8,
    reviewsCount: 1420,
    assured: true,
    tag: "Solar Energy",
    keywords: "Vitality • Leadership • Divine Spark",
    shortDesc: "Radiant golden sparkles infused with fiery solar vitality. Empowers leadership authority, bold decision-making, and boundless optimism.",
    idealFor: ["Leadership", "Vitality", "Self-Empowerment", "Joy"],
    relatedMulanks: [1],
    planet: "Sun (Surya)",
    chakra: "Sacral & Solar Plexus",
    wearingDay: "Sunday morning at Brahma Muhurta",
    wearingWrist: "Right wrist for vitality and leadership charisma",
    mantra: "Om Suryaya Namah"
  },
  {
    id: "GEM-MOO-03",
    name: "Moonstone",
    image: "Moonstone.jpg",
    category: "love",
    rating: 4.9,
    reviewsCount: 1960,
    assured: true,
    tag: "Sacred Feminine",
    keywords: "Intuition • Emotional Serenity • Lunar Grace",
    shortDesc: "Iridescent celestial gemstone connected with the lunar realm. Deeply soothes mood swings, heightens subconscious intuition, and invites romantic peace.",
    idealFor: ["Emotional Peace", "Intuition", "Tranquil Sleep", "Harmony"],
    relatedMulanks: [2, 6],
    planet: "Moon (Chandra)",
    chakra: "Third Eye & Crown",
    wearingDay: "Monday evening under moonlight",
    wearingWrist: "Left wrist for deep intuitive balance and romantic peace",
    mantra: "Om Som Somaya Namah"
  },
  {
    id: "GEM-AQU-04",
    name: "Aquamarine",
    image: "Aquamarine.jpg",
    category: "clarity",
    rating: 4.8,
    reviewsCount: 1150,
    assured: true,
    tag: "Ocean Calm",
    keywords: "Throat Chakra • Calm Speech • Eloquence",
    shortDesc: "Tranquil blue stone of the ocean tides. Clears throat chakra blockages, fosters heart-centered communication, and melts away situational anxiety.",
    idealFor: ["Communication", "Public Speaking", "Emotional Clarity", "Peace"],
    relatedMulanks: [2, 5],
    planet: "Mercury & Moon",
    chakra: "Throat Chakra (Vishuddha)",
    wearingDay: "Wednesday or Monday morning",
    wearingWrist: "Right wrist for clear articulation; Left for calming social nerves",
    mantra: "Om Budhaya Namah"
  },
  {
    id: "GEM-AMT-05",
    name: "Ametrine",
    image: "Ametrine.jpg",
    category: "clarity",
    rating: 5.0,
    reviewsCount: 2490,
    assured: true,
    tag: "Top Rated",
    keywords: "Wisdom & Wealth • Dual Synergy • Creative Genius",
    shortDesc: "A rare cosmic crystal uniting the purple spiritual frequency of Amethyst with the golden prosperity flame of Citrine.",
    idealFor: ["Exam Focus", "Creative Genius", "Financial Growth", "Balance"],
    relatedMulanks: [3, 5, 9],
    planet: "Jupiter & Mercury",
    chakra: "Crown & Solar Plexus",
    wearingDay: "Thursday morning",
    wearingWrist: "Right wrist for career ambition; Left for creative flow",
    mantra: "Om Gram Greem Groum Sah Gurave Namah"
  },
  {
    id: "GEM-CIT-06",
    name: "Citrine (Golden)",
    image: "Citrine.jpg",
    category: "wealth",
    rating: 4.9,
    reviewsCount: 1840,
    assured: true,
    tag: "Merchant Stone",
    keywords: "Commerce • Financial Luck • Joyful Momentum",
    shortDesc: "The revered Merchant's Stone in Vedic traditions. Invites cash flow, resolves pending transactions, and inspires persistent optimism.",
    idealFor: ["Cash Flow", "Commercial Luck", "Motivation", "Positivity"],
    relatedMulanks: [3, 5, 9],
    planet: "Jupiter & Mercury",
    chakra: "Solar Plexus",
    wearingDay: "Thursday or Wednesday morning",
    wearingWrist: "Right wrist for active financial gains and business deals",
    mantra: "Om Shreem Hreem Kleem Glaum Gam Ganapataye Vara Varada Sarva Janamme Vashamanaya Svaha"
  },
  {
    id: "GEM-AVE-07",
    name: "Green Aventurine",
    image: "Aventurine.jpg",
    category: "wealth",
    rating: 4.8,
    reviewsCount: 1670,
    assured: true,
    tag: "Stone of Opportunity",
    keywords: "New Beginnings • Good Luck • Renewal",
    shortDesc: "The stone of prime opportunity and unexpected fortune. Fosters heart healing, opens closed doors, and supports career promotions.",
    idealFor: ["New Opportunities", "Career Growth", "Heart Chakra", "Good Luck"],
    relatedMulanks: [3],
    planet: "Mercury (Budha)",
    chakra: "Heart Chakra (Anahata)",
    wearingDay: "Wednesday morning",
    wearingWrist: "Left wrist to receive unexpected lucky turns and promotions",
    mantra: "Om Bum Budhaya Namah"
  },
  {
    id: "GEM-AME-08",
    name: "Amethyst",
    image: "Amethyst.jpg",
    category: "spiritual",
    rating: 4.9,
    reviewsCount: 2310,
    assured: true,
    tag: "Crown Healer",
    keywords: "Spiritual Awareness • Deep Sleep • Calm Mind",
    shortDesc: "Royal purple quartz that quietens mental noise, relieves tension headaches, supports sound sleep, and deepens meditative focus.",
    idealFor: ["Meditation", "Relaxation", "Stress Relief", "Inner Peace"],
    relatedMulanks: [3, 5, 9],
    planet: "Saturn & Jupiter",
    chakra: "Crown & Third Eye",
    wearingDay: "Saturday evening or Thursday morning",
    wearingWrist: "Left wrist for spiritual calm and restful sleep",
    mantra: "Om Sham Shanaishcharaya Namah"
  },
  {
    id: "GEM-HEM-09",
    name: "Hematite",
    image: "Hematite.jpg",
    category: "protection",
    rating: 4.8,
    reviewsCount: 1390,
    assured: true,
    tag: "Root Anchor",
    keywords: "Grounding • Iron Determination • EMF Defense",
    shortDesc: "Heavy metallic crystal with mirror-like polish. Anchors erratic mental currents directly into the earth and builds unshakable emotional fortitude.",
    idealFor: ["Root Grounding", "Discipline", "Stress Defense", "Focus"],
    relatedMulanks: [4, 8],
    planet: "Saturn (Shani)",
    chakra: "Root Chakra (Muladhara)",
    wearingDay: "Saturday morning",
    wearingWrist: "Left wrist for psychic grounding and emotional shielding",
    mantra: "Om Sham Shanaischaraya Namah"
  },
  {
    id: "GEM-TIG-10",
    name: "Tiger Eye",
    image: "TigerEye.jpg",
    category: "protection",
    rating: 4.9,
    reviewsCount: 2050,
    assured: true,
    tag: "Warrior Shield",
    keywords: "Courage • Sharp Discernment • Protection",
    shortDesc: "Chatoyant golden-brown stone of the warrior. Shields the aura from jealousy and evil eye, while sharpening strategic decision-making.",
    idealFor: ["Courage", "Discernment", "Evil Eye Defense", "Willpower"],
    relatedMulanks: [4],
    planet: "Mars & Sun",
    chakra: "Solar Plexus & Root",
    wearingDay: "Tuesday or Sunday morning",
    wearingWrist: "Right wrist for warrior courage and tactical boldness",
    mantra: "Om Kram Kreem Kroum Sah Bhaumaya Namah"
  },
  {
    id: "GEM-BTR-11",
    name: "Black Tourmaline",
    image: "BlackTourmaline.jpg",
    category: "protection",
    rating: 5.0,
    reviewsCount: 2780,
    assured: true,
    tag: "Supreme Fortress",
    keywords: "Aura Shield • Psychic Armor • EMF Protection",
    shortDesc: "The undisputed heavyweight of energetic protection. Repels negative people, psychic vampires, and electromagnetic smog from digital devices.",
    idealFor: ["Psychic Protection", "EMF Shielding", "Grounding", "Aura Safety"],
    relatedMulanks: [4],
    planet: "Rahu & Saturn",
    chakra: "Root Chakra (Muladhara)",
    wearingDay: "Saturday evening",
    wearingWrist: "Left wrist for continuous shielding against external negativity",
    mantra: "Om Rahave Namah"
  },
  {
    id: "GEM-SMQ-12",
    name: "Smoky Quartz",
    image: "SmokyQuartz.jpg",
    category: "protection",
    rating: 4.7,
    reviewsCount: 920,
    assured: true,
    tag: "Stress Transmuter",
    keywords: "Detoxification • Emotional Stability • Release",
    shortDesc: "A master transmuter of heavy emotional debris. Absorbs fear, depression, and overwhelm, recycling them into calm practical focus.",
    idealFor: ["Emotional Release", "Calm Focus", "Stability", "Detox"],
    relatedMulanks: [4],
    planet: "Rahu & Earth",
    chakra: "Root Chakra",
    wearingDay: "Saturday or Wednesday evening",
    wearingWrist: "Left wrist to transmute anxiety and negative thought loops",
    mantra: "Om Hum Hanumate Namah"
  },
  {
    id: "GEM-ROQ-13",
    name: "Rose Quartz",
    image: "RoseQuartz.jpg",
    category: "love",
    rating: 4.9,
    reviewsCount: 2640,
    assured: true,
    tag: "Pure Love",
    keywords: "Heart Chakra • Soulmate Attraction • Compassion",
    shortDesc: "The quintessential stone of unconditional love. Rebalances the heart chakra, restores tenderness after heartbreak, and radiates sweet Venusian warmth.",
    idealFor: ["Soulmate Attraction", "Self-Love", "Marital Bliss", "Gentle Peace"],
    relatedMulanks: [6],
    planet: "Venus (Shukra)",
    chakra: "Heart Chakra (Anahata)",
    wearingDay: "Friday morning at Sunrise",
    wearingWrist: "Left wrist closest to the heart to welcome soulmate love",
    mantra: "Om Shum Shukraya Namah"
  },
  {
    id: "GEM-CLQ-14",
    name: "Clear Quartz",
    image: "ClearQuartz.jpg",
    category: "spiritual",
    rating: 4.8,
    reviewsCount: 1510,
    assured: true,
    tag: "Master Healer",
    keywords: "Pure Light • Energy Amplification • Clarity",
    shortDesc: "Known as the Master Healer across ancient civilizations. Amplifies positive thoughts, cleanses auric haze, and elevates crown chakra awareness.",
    idealFor: ["Clarity", "Meditation", "Aura Cleansing", "Prayer"],
    relatedMulanks: [7],
    planet: "Ketu & Universal Consciousness",
    chakra: "Crown Chakra (Sahasrara)",
    wearingDay: "Monday or Thursday morning",
    wearingWrist: "Right wrist to project clear intent; Left to receive divine light",
    mantra: "Om Namah Shivaya"
  },
  {
    id: "GEM-SEL-15",
    name: "Selenite",
    image: "Selenite.jpg",
    category: "spiritual",
    rating: 4.9,
    reviewsCount: 1890,
    assured: true,
    tag: "Liquid Divine Light",
    keywords: "Aura Purification • Divine Serenity • Peace",
    shortDesc: "Ethereal pearlescent crystal carrying pure celestial vibrations. Dissolves stubborn energetic blockages and creates an aura of undisturbed silence.",
    idealFor: ["Aura Cleansing", "Deep Meditation", "Spiritual Peace", "Renewal"],
    relatedMulanks: [7],
    planet: "Moon & Ketu",
    chakra: "Crown & Soul Star",
    wearingDay: "Monday evening under Moonbeams",
    wearingWrist: "Left wrist for spiritual purification (Do not wet in water)",
    mantra: "Om Kem Ketave Namah"
  },
  {
    id: "GEM-PYR-16",
    name: "Pyrite (Fool's Gold)",
    image: "Pyrite.jpg",
    category: "wealth",
    rating: 5.0,
    reviewsCount: 3120,
    assured: true,
    tag: "Money Magnet",
    keywords: "Financial Empire • Wealth Magnetism • Willpower",
    shortDesc: "Genuine metallic brass-gold mineral celebrated for manifesting massive wealth, asset growth, and relentless Saturnian willpower.",
    idealFor: ["Massive Wealth", "Asset Building", "Overcoming Obstacles", "Confidence"],
    relatedMulanks: [8],
    planet: "Saturn & Sun (Solar-Saturn Bridge)",
    chakra: "Solar Plexus & Root",
    wearingDay: "Saturday or Sunday morning",
    wearingWrist: "Right wrist for active wealth generation, contracts, and investments",
    mantra: "Om Shreem Maha Lakshmiyei Namah"
  }
];

// ==========================================================================
// 3. DETERMINISTIC NON-RANDOM HARMONIC RECOMMENDATION MATRIX
// Strictly calibrated based on Vedic planetary friendships and Chaldean acoustics!
// ==========================================================================
const HARMONIC_RECOMMENDATION_MATRIX = {
  "GEM-CIT-01": [
    { targetId: "GEM-SUN-02", reason: "Sun + Jupiter Harmony: Sunstone amplifies the golden solar vitality and magnetic authority of Natural Citrine." },
    { targetId: "GEM-PYR-16", reason: "Wealth Multiplier: Pyrite anchors Saturnian endurance to Citrine's rapid cash manifestation frequency." },
    { targetId: "GEM-AMT-05", reason: "Wisdom & Wealth: Ametrine unites Jupiter prosperity with higher creative intellect." },
    { targetId: "GEM-AVE-07", reason: "Opportunity Synergy: Green Aventurine opens heart chakra luck for career promotions and deals." }
  ],
  "GEM-SUN-02": [
    { targetId: "GEM-CIT-01", reason: "Solar Emperor Pair: Natural Citrine combines pure abundance with Sunstone's fiery leadership vitality." },
    { targetId: "GEM-TIG-10", reason: "Warrior's Willpower: Tiger Eye grounds solar radiance into fearless, calculated execution." },
    { targetId: "GEM-PYR-16", reason: "Empire Manifestation: Pyrite magnifies solar confidence into enduring physical assets." },
    { targetId: "GEM-CLQ-14", reason: "Radiant Amplifier: Clear Quartz purifies and magnifies Sunstone's luminous solar aura." }
  ],
  "GEM-MOO-03": [
    { targetId: "GEM-ROQ-13", reason: "Lunar-Venusian Synergy: Supreme pairing for deep unconditional love, empathy, and serene heart healing." },
    { targetId: "GEM-AQU-04", reason: "Tranquil Waters: Aquamarine calms emotional volatility and fosters eloquent, tranquil speech." },
    { targetId: "GEM-SEL-15", reason: "Celestial Purity: Selenite dissolves subconscious anxiety and elevates intuitive dream work." },
    { targetId: "GEM-AME-08", reason: "Sound Slumber: Amethyst quiets erratic thoughts and invites restorative, peaceful sleep." }
  ],
  "GEM-AQU-04": [
    { targetId: "GEM-MOO-03", reason: "Water Harmony: Moonstone enhances intuitive emotional balance alongside clear communication." },
    { targetId: "GEM-CIT-06", reason: "Mercury Merchant Duo: Golden Citrine pairs silver-tongued eloquence with lucrative commercial trade." },
    { targetId: "GEM-CLQ-14", reason: "Vocal Clarity: Clear Quartz removes throat chakra blockages for commanding public address." },
    { targetId: "GEM-ROQ-13", reason: "Heart-Voice Bridge: Rose Quartz inspires compassionate speech and dissolves relationship misunderstandings." }
  ],
  "GEM-AMT-05": [
    { targetId: "GEM-CIT-01", reason: "Golden Expansion: Natural Citrine elevates Jupiterian wealth while Ametrine sharpens mental acuity." },
    { targetId: "GEM-AME-08", reason: "Spiritual Deepening: Amethyst reinforces crown chakra meditation and calm reflection." },
    { targetId: "GEM-AVE-07", reason: "Fortunate Genius: Green Aventurine unites analytical problem-solving with prime opportunities." },
    { targetId: "GEM-CLQ-14", reason: "Crown Resonance: Clear Quartz clarifies dual amethyst-citrine vibrations for peak performance." }
  ],
  "GEM-CIT-06": [
    { targetId: "GEM-AVE-07", reason: "The Merchant's Fortune: The sacred Vedic duo for business momentum, store sales, and fresh cash flow." },
    { targetId: "GEM-PYR-16", reason: "Financial Accelerator: Pyrite solidifies business windfalls into lasting investment growth." },
    { targetId: "GEM-CIT-01", reason: "Solar Authority: Natural Citrine infuses charismatic confidence into business negotiation." },
    { targetId: "GEM-TIG-10", reason: "Discerning Merchant: Tiger Eye defends against competitor envy and sharpens commercial intuition." }
  ],
  "GEM-AVE-07": [
    { targetId: "GEM-CIT-06", reason: "Prime Opportunity Duo: Golden Citrine transforms lucky encounters into tangible financial profits." },
    { targetId: "GEM-AMT-05", reason: "Intellectual Fortune: Ametrine supports academic excellence and high-stakes exams." },
    { targetId: "GEM-PYR-16", reason: "Career Accelerator: Pyrite attracts rapid promotion, salary hikes, and asset ownership." },
    { targetId: "GEM-ROQ-13", reason: "Heart Chakra Harmony: Rose Quartz inspires gentle warmth and charismatic interpersonal bonding." }
  ],
  "GEM-AME-08": [
    { targetId: "GEM-SEL-15", reason: "Crown Sanctuary: Selenite and Amethyst form the ultimate spiritual sanctuary for deep meditation." },
    { targetId: "GEM-CLQ-14", reason: "Spiritual Light Bridge: Clear Quartz clarifies mental clutter and raises auric frequency." },
    { targetId: "GEM-AMT-05", reason: "Enlightened Action: Ametrine balances high spiritual contemplation with real-world prosperity." },
    { targetId: "GEM-ROQ-13", reason: "Heart Soother: Rose Quartz dissolves emotional grief, tension headaches, and nervous worry." }
  ],
  "GEM-HEM-09": [
    { targetId: "GEM-BTR-11", reason: "The Supreme Fortress: Ultimate psychic protection combo repelling bad intentions and EMF haze." },
    { targetId: "GEM-TIG-10", reason: "Warrior's Anchor: Tiger Eye combines root grounding with ferocious discernment and courage." },
    { targetId: "GEM-SMQ-12", reason: "Detox & Release: Smoky Quartz filters dark, obsessive thoughts into practical stability." },
    { targetId: "GEM-PYR-16", reason: "Saturnian Empire: Blends iron discipline with monumental financial manifestation." }
  ],
  "GEM-TIG-10": [
    { targetId: "GEM-BTR-11", reason: "Psychic Shield: Black Tourmaline deflects negative vibes while Tiger Eye empowers decisive leadership." },
    { targetId: "GEM-HEM-09", reason: "Tactical Grounding: Hematite stabilizes racing pulses for ice-cold strategic moves." },
    { targetId: "GEM-PYR-16", reason: "Abundant Fortitude: Pyrite attracts high-status wins and financial security." },
    { targetId: "GEM-CIT-01", reason: "Solar Spark: Natural Citrine replenishes physical stamina and victorious enthusiasm." }
  ],
  "GEM-BTR-11": [
    { targetId: "GEM-HEM-09", reason: "Impenetrable Seal: Hematite and Black Tourmaline neutralize evil eye (Nazar) and energy leaks." },
    { targetId: "GEM-TIG-10", reason: "Active Deflection: Tiger Eye converts psychic tension into bold self-confidence." },
    { targetId: "GEM-SMQ-12", reason: "Auric Detox: Smoky Quartz clears environmental smog and emotional heaviness." },
    { targetId: "GEM-SEL-15", reason: "The Sacred Polarity: Tourmaline absorbs density while Selenite floods your aura with celestial light." }
  ],
  "GEM-SMQ-12": [
    { targetId: "GEM-BTR-11", reason: "Deep Auric Reset: Black Tourmaline guards vulnerability while Smoky Quartz detoxes stress." },
    { targetId: "GEM-HEM-09", reason: "Emotional Anchor: Hematite anchors nervous exhaustion directly into grounding earth." },
    { targetId: "GEM-AME-08", reason: "Somatic Serenity: Amethyst turns emotional turbulence into peaceful meditative stillness." },
    { targetId: "GEM-CLQ-14", reason: "Light Infusion: Clear Quartz re-energizes sluggish energy centers with vibrant clarity." }
  ],
  "GEM-ROQ-13": [
    { targetId: "GEM-MOO-03", reason: "Divine Venusian Radiance: The premier cosmic duo for soulmate magnetism and tender intimacy." },
    { targetId: "GEM-AME-08", reason: "Heart Healer: Amethyst dissolves painful past baggage and restores gentle self-worth." },
    { targetId: "GEM-AVE-07", reason: "Heart Chakra Fortune: Green Aventurine brings joyous luck in love and social connections." },
    { targetId: "GEM-CLQ-14", reason: "Pure Affection: Clear Quartz magnifies the radiant loving frequency of Rose Quartz." }
  ],
  "GEM-CLQ-14": [
    { targetId: "GEM-SEL-15", reason: "High-Frequency Light: Supreme illumination of the upper chakras and auric renewal." },
    { targetId: "GEM-AME-08", reason: "Intuitive Vision: Amethyst opens spiritual perception and sacred meditative insight." },
    { targetId: "GEM-CIT-01", reason: "Abundance Focus: Natural Citrine focuses crystalline mental intent onto wealth achievement." },
    { targetId: "GEM-ROQ-13", reason: "Compassionate Resonance: Rose Quartz elevates the mind into universal love and harmony." }
  ],
  "GEM-SEL-15": [
    { targetId: "GEM-CLQ-14", reason: "Pillar of Light: Dissolves auric haze and revitalizes stagnant energy channels." },
    { targetId: "GEM-AME-08", reason: "Temple of Peace: Creates an aura of undisturbed silence and restorative deep sleep." },
    { targetId: "GEM-MOO-03", reason: "Ethereal Intuition: Moonstone awakens vivid, prophetic dreams and emotional serenity." },
    { targetId: "GEM-BTR-11", reason: "The Yin-Yang Seal: Cleanses auric layers while maintaining a solid protective boundary." }
  ],
  "GEM-PYR-16": [
    { targetId: "GEM-HEM-09", reason: "The Saturnian Empire: Unshakable root grounding paired with monumental wealth attraction." },
    { targetId: "GEM-CIT-01", reason: "Solar-Saturn Bridge: Balances immediate revenue with enduring, generational assets." },
    { targetId: "GEM-AVE-07", reason: "Asset Multiplier: Opens unexpected doors for career promotions and lucrative windfalls." },
    { targetId: "GEM-TIG-10", reason: "Warrior's Fortitude: Shields assets from jealousy and sharpens financial strategy." }
  ]
};

// ==========================================================================
// 4. PDP CONTROLLER & STATE
// ==========================================================================
let currentProduct = null;
let currentQuantity = 1;
let cartState = [];

try {
  const saved = localStorage.getItem("nf_sacred_cart");
  if (saved) cartState = JSON.parse(saved);
} catch (e) {
  cartState = [];
}

function saveCartToStorage() {
  try {
    localStorage.setItem("nf_sacred_cart", JSON.stringify(cartState));
  } catch (e) {}
}

function updateCartBadges() {
  const total = cartState.reduce((a, b) => a + b.qty, 0);
  const headerBadge = document.getElementById("headerCartCount");
  const bottomBadge = document.getElementById("bottomCartCount");
  const drawerCount = document.getElementById("cartItemCount");
  if (headerBadge) headerBadge.textContent = total;
  if (bottomBadge) bottomBadge.textContent = total;
  if (drawerCount) drawerCount.textContent = total;
}

// ==========================================================================
// 5. INITIALIZE PRODUCT DATA FROM URL
// ==========================================================================
function resolveCurrentProduct() {
  const params = new URLSearchParams(window.location.search);
  const idParam = params.get("id");
  const mulankParam = params.get("mulank");

  if (idParam) {
    const foundGem = GEMSTONES_DATA.find(g => g.id.toLowerCase() === idParam.toLowerCase());
    if (foundGem) return foundGem;

    const mulankMatch = Object.values(MULANK_DATA).find(m => m.id.toLowerCase() === idParam.toLowerCase());
    if (mulankMatch) {
      // Map mulank bracelet to a compatible stone format
      const primaryStoneName = mulankMatch.stones[0];
      const matchingGem = GEMSTONES_DATA.find(g => g.name.toLowerCase().includes(primaryStoneName.toLowerCase())) || GEMSTONES_DATA[0];
      return {
        ...matchingGem,
        id: mulankMatch.id,
        name: mulankMatch.name,
        shortDesc: mulankMatch.description,
        relatedMulanks: [mulankMatch.mulank],
        planet: mulankMatch.planet,
        keywords: mulankMatch.vibe
      };
    }
  }

  if (mulankParam && MULANK_DATA[mulankParam]) {
    const mInfo = MULANK_DATA[mulankParam];
    const matchingGem = GEMSTONES_DATA.find(g => g.relatedMulanks && g.relatedMulanks.includes(parseInt(mulankParam, 10))) || GEMSTONES_DATA[0];
    return matchingGem;
  }

  // Default to Bestseller Citrine
  return GEMSTONES_DATA[0];
}

// ==========================================================================
// 6. RENDER PRODUCT PAGE CONTENT
// ==========================================================================
function renderProductPage() {
  currentProduct = resolveCurrentProduct();
  if (!currentProduct) return;

  // Title & Metadata
  document.title = `${currentProduct.name} Sacred Energy Bracelet — Numerology Fortune`;

  // Breadcrumbs
  const breadcrumbCurrent = document.getElementById("pdpBreadcrumbCurrent");
  if (breadcrumbCurrent) breadcrumbCurrent.textContent = currentProduct.name;

  // Image & Thumbnails
  const mainImg = document.getElementById("pdpMainImg");
  if (mainImg) {
    mainImg.src = `./${currentProduct.image}`;
    mainImg.alt = `${currentProduct.name} Sacred Consecrated Crystal Bracelet`;
  }

  // Stage Badges
  const badgeMulank = document.getElementById("pdpStageBadgeMulank");
  if (badgeMulank) {
    const mulankLabel = currentProduct.relatedMulanks ? `Mulank ${currentProduct.relatedMulanks.join(', ')}` : "Universal";
    badgeMulank.textContent = `✦ ${mulankLabel}`;
  }

  // Right Column Header
  const kicker = document.getElementById("pdpHeaderKicker");
  if (kicker) {
    kicker.textContent = `✦ Ruled by ${currentProduct.planet || 'Cosmic Frequency'}`;
  }

  const titleEl = document.getElementById("pdpProductTitle");
  if (titleEl) {
    titleEl.textContent = `${currentProduct.name} Sacred Crystal Energy Bracelet`;
  }

  const skuEl = document.getElementById("pdpSku");
  if (skuEl) skuEl.textContent = `ID: ${currentProduct.id}`;

  const ratingEl = document.getElementById("pdpRating");
  if (ratingEl) ratingEl.textContent = `${currentProduct.rating || 4.9} ★`;

  const reviewCountEl = document.getElementById("pdpReviewCount");
  if (reviewCountEl) {
    const rev = currentProduct.reviewsCount ? currentProduct.reviewsCount.toLocaleString() : "2,180";
    reviewCountEl.textContent = `(${rev} Verified Ratings & 480+ Reviews)`;
  }

  // Keywords
  const kwContainer = document.getElementById("pdpKeywords");
  if (kwContainer && currentProduct.keywords) {
    const kws = currentProduct.keywords.split("•").map(s => s.trim());
    kwContainer.innerHTML = kws.map(k => `<span class="pdp-kw-pill">✦ ${k}</span>`).join("");
  }

  // Short Description
  const shortDescEl = document.getElementById("pdpShortDesc");
  if (shortDescEl) shortDescEl.textContent = currentProduct.shortDesc;

  // Specifications Box
  const specPlanet = document.getElementById("specPlanet");
  if (specPlanet) specPlanet.textContent = currentProduct.planet || "Vedic Planetary Alignment";

  const specChakra = document.getElementById("specChakra");
  if (specChakra) specChakra.textContent = currentProduct.chakra || "Heart & Solar Plexus";

  const specMulank = document.getElementById("specMulank");
  if (specMulank) {
    specMulank.textContent = currentProduct.relatedMulanks ? currentProduct.relatedMulanks.join(", ") : "All 1-9 (Universal)";
  }

  // Render Tabs
  renderTabContents();

  // Render Deterministic Non-Random Recommendations
  renderHarmonicRecommendations();

  // Update Cart Badges
  updateCartBadges();
}

// ==========================================================================
// 7. TAB CONTENTS RENDERING
// ==========================================================================
function renderTabContents() {
  const p = currentProduct;

  // Tab 1: Vedic & Metaphysical
  const tabVedic = document.getElementById("tabContentVedic");
  if (tabVedic) {
    tabVedic.innerHTML = `
      <h3>Sacred Metaphysical Frequency of ${p.name}</h3>
      <p>
        In authentic Chaldean and Vedic gemology, gemstones are not decorative stones — they are dense, crystallized frequencies of planetary sound and light. 
        <strong>${p.name}</strong> resonates with the cosmic frequency of <strong>${p.planet || 'Planetary Vibrations'}</strong>, working as a bio-magnetic antenna to channel auspicious vibrations directly into your auric field.
      </p>
      <p>
        When worn against your pulse point, ${p.name} calms restless erratic mental currents, clears blockages in the <strong>${p.chakra || 'Sacred Chakras'}</strong>, and amplifies the positive compound numbers of your destiny chart.
      </p>
      <ul>
        <li><strong>Primary Vibration:</strong> ${p.keywords || 'Abundance, Clarity & High Vitality'}</li>
        <li><strong>Chakra Alignment:</strong> ${p.chakra || 'Manipura & Anahata (Vitality & Heart)'}</li>
        <li><strong>Acoustic Resonance:</strong> Chaldean Harmonized Compound Frequency</li>
        <li><strong>Earth Origin:</strong> 100% Natural Earth-Mined (Untreated & Unheated)</li>
      </ul>
    `;
  }

  // Tab 2: Astrological Compatibility
  const tabAstro = document.getElementById("tabContentAstro");
  if (tabAstro) {
    const mulankStr = p.relatedMulanks ? p.relatedMulanks.join(", ") : "All (Universal)";
    tabAstro.innerHTML = `
      <h3>Vedic Astrological Alignment & Mulank Guide</h3>
      <p>
        <strong>Prescribed Driver / Conductor Numbers:</strong> Mulank <strong>${mulankStr}</strong>.
      </p>
      <p>
        If your birth day reduces to <strong>${mulankStr}</strong> (e.g. ${p.relatedMulanks ? p.relatedMulanks.map(m => `born on ${m}, ${m+9}, ${m+18}, ${m+27}`).join("; ") : "any date"}), ${p.name} works in immediate constructive resonance with your planetary ruler. 
        It softens adverse planetary transits (Dasha & Antardasha friction) and attracts supportive allies, unexpected wealth, and clear decision-making.
      </p>
      <ul>
        <li><strong>Friendly Planets:</strong> Sun, Jupiter, Mercury, Venus (Depending on birth chart)</li>
        <li><strong>Neutralizes:</strong> Karmic obstacles, financial stagnation, and communication anxiety</li>
        <li><strong>Who Should Wear:</strong> Entrepreneurs, corporate leaders, seekers seeking career breakthroughs, and students preparing for high-stakes endeavors</li>
      </ul>
    `;
  }

  // Tab 3: Sacred Wearing & Cleansing Ritual
  const tabRitual = document.getElementById("tabContentRitual");
  if (tabRitual) {
    tabRitual.innerHTML = `
      <h3>Sacred Wearing & Energization Instructions</h3>
      <p>
        To preserve the highest vibrational potency, follow these traditional Vedic guidelines consecrated by our temple pandits:
      </p>
      <ul>
        <li><strong>Auspicious Day:</strong> Start wearing on a <strong>${p.wearingDay || 'Thursday or Sunday morning'}</strong> during Brahma Muhurta (Sunrise).</li>
        <li><strong>Wrist Placement:</strong> Wear on your <strong>${p.wearingWrist || 'Right wrist for active manifestation'}</strong>.</li>
        <li><strong>Cleansing & Recharging:</strong> Once every month on the Full Moon (Purnima), cleanse your bracelet in raw cow's milk or Ganga jal, wipe dry with a soft cloth, and place under moonlight for 4 hours.</li>
      </ul>
      <div class="pdp-mantra-box">
        <div class="pdp-mantra-title">✦ SACRED BEEJ MANTRA (Chant 108 times upon first wearing)</div>
        <p class="pdp-mantra-text">"${p.mantra || 'Om Namah Shivaya'}"</p>
      </div>
    `;
  }

  // Tab 4: Certification & Guarantee
  const tabCert = document.getElementById("tabContentCert");
  if (tabCert) {
    tabCert.innerHTML = `
      <h3>100% Authenticity & Vedic Consecration Certificate</h3>
      <p>
        Every single crystal bead in this bracelet is ethically mined from natural earth geological veins, hand-selected for zero structural fractures, and tested by certified gemological laboratories.
      </p>
      <ul>
        <li><strong>Zero Artificial Dyes:</strong> Never chemically treated, irradiated, or glass-filled.</li>
        <li><strong>Pran Pratishtha Energization:</strong> Each bracelet undergoes an authentic Vedic ritual with sacred Vedic mantras chanted specifically in the seeker's name before dispatch.</li>
        <li><strong>Certificate of Authenticity:</strong> Shipped with an official Numerology Fortune tamper-evident certificate carrying the gemstone's origin and hardness index.</li>
        <li><strong>7-Day Quality Assurance:</strong> If you are not completely enchanted by the stone's vibrational resonance, return it within 7 days for a full replacement.</li>
      </ul>
    `;
  }
}

// ==========================================================================
// 8. NON-RANDOM HARMONIC RECOMMENDATIONS ENGINE
// Strictly pulls astrologically harmonic stones with non-random reasons!
// ==========================================================================
function renderHarmonicRecommendations() {
  const container = document.getElementById("pdpHarmonicGrid");
  if (!container || !currentProduct) return;

  const currentId = currentProduct.id;
  const list = HARMONIC_RECOMMENDATION_MATRIX[currentId] || [];

  if (list.length === 0) {
    // Fallback to related mulank items
    const related = GEMSTONES_DATA.filter(g => g.id !== currentId).slice(0, 4);
    container.innerHTML = related.map(g => createHarmonicCard(g, "Auspicious companion gemstone harmonizing with your planetary aura.")).join("");
    return;
  }

  container.innerHTML = list.map(item => {
    const targetGem = GEMSTONES_DATA.find(g => g.id === item.targetId);
    if (!targetGem) return "";
    return createHarmonicCard(targetGem, item.reason);
  }).join("");
}

function createHarmonicCard(gem, reasonText) {
  const mulankStr = gem.relatedMulanks ? `Mulank ${gem.relatedMulanks.join(', ')}` : "Universal";
  return `
    <div class="pdp-harmonic-card">
      <div class="pdp-harmonic-img-wrap" onclick="navigateToProduct('${gem.id}')">
        <img src="./${gem.image}" alt="${gem.name} Sacred Consecrated Crystal Bracelet" class="pdp-harmonic-img" loading="lazy" />
      </div>
      <div class="pdp-harmonic-mulank-badge">✦ ${mulankStr}</div>
      <h4 class="pdp-harmonic-name" onclick="navigateToProduct('${gem.id}')">${gem.name} Bracelet</h4>
      
      <div class="pdp-harmonic-reason-pill">
        <strong>Astro Synergy:</strong> ${reasonText}
      </div>

      <div class="pdp-harmonic-price-row">
        <span class="pdp-harmonic-price">₹${PRICING.offerPrice}</span>
        <span class="pdp-harmonic-rating">${gem.rating} ★</span>
      </div>

      <button type="button" class="pdp-harmonic-btn" onclick="navigateToProduct('${gem.id}')">
        View Sacred Gemstone →
      </button>
    </div>
  `;
}

window.navigateToProduct = function(productId) {
  window.location.href = `./product.html?id=${encodeURIComponent(productId)}`;
};

// ==========================================================================
// 9. GALLERY THUMBNAIL SWITCHER
// ==========================================================================
function initGalleryThumbnails() {
  const thumbs = document.querySelectorAll(".pdp-thumb-item");
  const mainImg = document.getElementById("pdpMainImg");

  thumbs.forEach(thumb => {
    thumb.addEventListener("click", () => {
      thumbs.forEach(t => t.classList.remove("active"));
      thumb.classList.add("active");

      const targetSrc = thumb.getAttribute("data-src");
      if (mainImg && targetSrc) {
        mainImg.style.opacity = "0.4";
        setTimeout(() => {
          mainImg.src = targetSrc;
          mainImg.style.opacity = "1";
        }, 150);
      }
    });
  });
}

// ==========================================================================
// 10. TAB NAVIGATION HANDLER
// ==========================================================================
function initTabs() {
  const tabBtns = document.querySelectorAll(".pdp-tab-btn");
  const tabPanels = document.querySelectorAll(".pdp-tab-panel");

  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      tabBtns.forEach(b => b.classList.remove("active"));
      tabPanels.forEach(p => p.classList.remove("active"));

      btn.classList.add("active");
      const targetId = btn.getAttribute("data-tab");
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) targetPanel.classList.add("active");
    });
  });
}

// ==========================================================================
// 11. QUANTITY CONTROLS
// ==========================================================================
function initQuantityControls() {
  const btnMinus = document.getElementById("btnQtyMinus");
  const btnPlus = document.getElementById("btnQtyPlus");
  const qtyVal = document.getElementById("qtyValue");

  if (btnMinus && btnPlus && qtyVal) {
    btnMinus.addEventListener("click", () => {
      if (currentQuantity > 1) {
        currentQuantity -= 1;
        qtyVal.textContent = currentQuantity;
      }
    });

    btnPlus.addEventListener("click", () => {
      if (currentQuantity < 10) {
        currentQuantity += 1;
        qtyVal.textContent = currentQuantity;
      }
    });
  }
}

// ==========================================================================
// 12. CART OPERATIONS & DRAWER
// ==========================================================================
function initCartDrawer() {
  const btnOpen = document.getElementById("btnOpenCart");
  const btnClose = document.getElementById("btnCloseCart");
  const overlay = document.getElementById("cartDrawerOverlay");
  const placeOrderBtn = document.getElementById("btnPlaceOrderFromCart");

  function openCart() {
    if (overlay) {
      overlay.classList.add("active");
      document.body.style.overflow = "hidden";
      renderCartDrawer();
    }
  }

  function closeCart() {
    if (overlay) {
      overlay.classList.remove("active");
      document.body.style.overflow = "";
    }
  }

  if (btnOpen) btnOpen.addEventListener("click", openCart);
  if (btnClose) btnClose.addEventListener("click", closeCart);

  if (overlay) {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeCart();
    });
  }

  if (placeOrderBtn) {
    placeOrderBtn.addEventListener("click", () => {
      closeCart();
      if (cartState.length > 0) {
        const first = cartState[0];
        triggerCheckoutModal({
          name: `${first.name} Consecrated Bracelet (${cartState.length} item${cartState.length > 1 ? 's' : ''})`,
          id: first.id,
          stones: cartState.map(c => c.name).join(", "),
          mulank: first.mulank || "Universal",
          image: `./${first.image}`,
          price: PRICING.offerPrice * cartState.reduce((a, b) => a + b.qty, 0)
        });
      }
    });
  }
}

window.addToCartCurrent = function() {
  if (!currentProduct) return;

  const existing = cartState.find(c => c.id === currentProduct.id);
  if (existing) {
    existing.qty += currentQuantity;
  } else {
    cartState.push({
      id: currentProduct.id,
      name: currentProduct.name,
      image: currentProduct.image,
      mulank: currentProduct.relatedMulanks ? currentProduct.relatedMulanks.join(', ') : 'Universal',
      price: PRICING.offerPrice,
      qty: currentQuantity
    });
  }

  saveCartToStorage();
  updateCartBadges();

  // Open cart drawer
  const overlay = document.getElementById("cartDrawerOverlay");
  if (overlay) {
    overlay.classList.add("active");
    document.body.style.overflow = "hidden";
    renderCartDrawer();
  }
};

window.updateCartQty = function(productId, delta) {
  const item = cartState.find(c => c.id === productId);
  if (item) {
    item.qty += delta;
    if (item.qty <= 0) {
      cartState = cartState.filter(c => c.id !== productId);
    }
  }
  saveCartToStorage();
  updateCartBadges();
  renderCartDrawer();
};

window.removeFromCart = function(productId) {
  cartState = cartState.filter(c => c.id !== productId);
  saveCartToStorage();
  updateCartBadges();
  renderCartDrawer();
};

function renderCartDrawer() {
  const container = document.getElementById("cartItemsContainer");
  const footerSection = document.getElementById("cartFooterSection");
  const summaryCount = document.getElementById("cartSummaryItemCount");
  const summaryOrig = document.getElementById("cartSummaryOriginalPrice");
  const summaryDisc = document.getElementById("cartSummaryDiscount");
  const summaryTotal = document.getElementById("cartSummaryTotalAmount");
  const summarySave = document.getElementById("cartSavingsText");

  if (!container) return;

  if (cartState.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 60px 20px; color: var(--text-muted);">
        <div style="font-size: 3rem; margin-bottom: 12px;">🛍️</div>
        <h4 style="color: #FFF; margin-bottom: 8px;">Your Sacred Cart is Empty</h4>
        <p style="font-size: 0.85rem;">Discover energized Vedic crystals tailored to your birth chart.</p>
        <a href="./index.html" class="btn-pdp-cart" style="display: inline-block; margin-top: 18px; padding: 10px 24px; text-decoration: none;">Explore Gemstone Catalog →</a>
      </div>
    `;
    if (footerSection) footerSection.style.display = "none";
    return;
  }

  if (footerSection) footerSection.style.display = "block";

  const totalQty = cartState.reduce((a, b) => a + b.qty, 0);
  const totalAmount = totalQty * PRICING.offerPrice;
  const originalTotal = totalQty * PRICING.originalPrice;
  const totalSavings = originalTotal - totalAmount;

  if (summaryCount) summaryCount.textContent = totalQty;
  if (summaryOrig) summaryOrig.textContent = `₹${originalTotal.toLocaleString()}`;
  if (summaryDisc) summaryDisc.textContent = `-₹${totalSavings.toLocaleString()}`;
  if (summaryTotal) summaryTotal.textContent = `₹${totalAmount.toLocaleString()}`;
  if (summarySave) summarySave.textContent = `₹${totalSavings.toLocaleString()}`;

  container.innerHTML = cartState.map(item => `
    <div class="cart-item-row" style="display: flex; gap: 14px; padding: 14px; border-bottom: 1px solid rgba(255,255,255,0.08);">
      <img src="./${item.image}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: contain; background: #000; border-radius: 6px; border: 1px solid rgba(212,175,55,0.2);" />
      <div style="flex: 1;">
        <h5 style="color: #FFF; font-size: 0.88rem; margin-bottom: 4px;">${item.name}</h5>
        <div style="font-size: 0.76rem; color: var(--gold-400); margin-bottom: 6px;">✦ ${item.mulank}</div>
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <span style="font-weight: 700; color: #FFF; font-size: 0.95rem;">₹${item.price}</span>
          <div style="display: flex; align-items: center; gap: 8px;">
            <button onclick="updateCartQty('${item.id}', -1)" style="width: 24px; height: 24px; background: rgba(255,255,255,0.1); border: none; color: #FFF; border-radius: 4px; cursor: pointer;">-</button>
            <span style="color: #FFF; font-weight: 600; font-size: 0.88rem;">${item.qty}</span>
            <button onclick="updateCartQty('${item.id}', 1)" style="width: 24px; height: 24px; background: rgba(255,255,255,0.1); border: none; color: #FFF; border-radius: 4px; cursor: pointer;">+</button>
            <button onclick="removeFromCart('${item.id}')" style="margin-left: 8px; background: none; border: none; color: #FF5A5F; font-size: 0.78rem; cursor: pointer;">Remove</button>
          </div>
        </div>
      </div>
    </div>
  `).join("");
}

// ==========================================================================
// 13. DIRECT CHECKOUT & RAZORPAY INTEGRATION
// ==========================================================================
window.buyNowCurrent = function() {
  if (!currentProduct) return;
  const customDOB = document.getElementById("pdpConsecrationDOB")?.value || "";

  triggerCheckoutModal({
    name: `${currentProduct.name} Sacred Consecrated Energy Bracelet`,
    id: currentProduct.id,
    stones: currentProduct.name,
    mulank: currentProduct.relatedMulanks ? currentProduct.relatedMulanks.join(', ') : 'Universal',
    dob: customDOB,
    image: `./${currentProduct.image}`,
    price: PRICING.offerPrice * currentQuantity
  });
};

function triggerCheckoutModal(product) {
  const modal = document.getElementById("orderModal");
  if (!modal) return;

  document.getElementById("modalSelectedImg").src = product.image;
  document.getElementById("modalSelectedTitle").textContent = product.name;
  document.getElementById("modalSelectedSku").textContent = `ID: ${product.id}`;
  document.getElementById("modalSelectedMulank").textContent = `Mulank: ${product.mulank || 'Vedic'}`;
  document.getElementById("modalSelectedPrice").textContent = `₹${product.price}`;

  if (product.dob) {
    const dobField = document.getElementById("orderDOB");
    if (dobField) dobField.value = product.dob;
  }

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function initCheckoutModal() {
  const modal = document.getElementById("orderModal");
  const form = document.getElementById("orderForm");
  const closeBtn = document.getElementById("orderModalClose");
  const cancelBtn = document.getElementById("btnCancelOrder");

  if (!modal || !form) return;

  function closeModal() {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (cancelBtn) cancelBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const customerName = (document.getElementById("customerName") || document.getElementById("orderName"))?.value.trim();
    const customerPhone = (document.getElementById("customerPhone") || document.getElementById("orderPhone"))?.value.trim();
    const customerEmail = (document.getElementById("customerEmail") || document.getElementById("orderEmail"))?.value.trim();
    const addressStreet = (document.getElementById("addressStreet") || document.getElementById("orderAddress"))?.value.trim();
    const addressCity = (document.getElementById("addressCity") || document.getElementById("orderCity"))?.value.trim();
    const addressState = (document.getElementById("addressState") || document.getElementById("orderState"))?.value.trim();
    const addressPincode = (document.getElementById("addressPincode") || document.getElementById("orderPincode"))?.value.trim();
    const customDOB = document.getElementById("orderDOB")?.value.trim() || "";
    const wristSize = (document.getElementById("wristSize") || document.getElementById("orderWristSize"))?.value || "Standard";
    const submitBtn = document.getElementById("btnSubmitOrder");

    if (!customerName || !customerPhone || !customerEmail || !addressStreet || !addressPincode) {
      alert("Please fill in all required delivery fields.");
      return;
    }

    const origBtnHtml = submitBtn ? submitBtn.innerHTML : "";
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span>Opening Razorpay Gateway...</span>`;
    }

    try {
      const orderPayload = {
        product_name: currentProduct.name,
        product_id: currentProduct.id,
        name: customerName,
        phone: customerPhone,
        email: customerEmail,
        address: addressStreet,
        city: addressCity,
        state: addressState,
        pincode: addressPincode,
        dob: customDOB,
        wrist_size: wristSize,
        mulank: currentProduct.relatedMulanks ? String(currentProduct.relatedMulanks[0]) : "Universal",
        stones: currentProduct.name,
        quantity: currentQuantity
      };

      const createRes = await fetch("/api/shop/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderPayload)
      });

      if (!createRes.ok) throw new Error("Order creation failed (" + createRes.status + ")");
      const createData = await createRes.json();
      const rzpOrder = createData.data;
      const keyId = createData.key_id;

      if (typeof Razorpay === "undefined") {
        throw new Error("Razorpay checkout SDK failed to load. Please verify your connection.");
      }

      const rzpOptions = {
        key: keyId,
        amount: rzpOrder.amount,
        currency: rzpOrder.currency || "INR",
        name: "Numerology Fortune",
        description: `${currentProduct.name} (${currentProduct.id})`,
        image: "/static/data/logo-nf-mark.png",
        order_id: rzpOrder.order_id,
        prefill: {
          name: customerName,
          email: customerEmail,
          contact: customerPhone
        },
        theme: { color: "#D4AF37" },
        modal: {
          ondismiss: function () {
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.innerHTML = origBtnHtml;
            }
          }
        },
        handler: async function (paymentResponse) {
          if (submitBtn) submitBtn.innerHTML = `<span>Verifying & Sending Tax Receipt...</span>`;

          try {
            const verifyPayload = {
              razorpay_order_id: paymentResponse.razorpay_order_id,
              razorpay_payment_id: paymentResponse.razorpay_payment_id,
              razorpay_signature: paymentResponse.razorpay_signature,
              product_name: currentProduct.name,
              product_id: currentProduct.id,
              name: customerName,
              phone: customerPhone,
              email: customerEmail,
              address: addressStreet,
              city: addressCity,
              state: addressState,
              pincode: addressPincode,
              dob: customDOB,
              wrist_size: wristSize,
              mulank: currentProduct.relatedMulanks ? String(currentProduct.relatedMulanks[0]) : "Universal",
              stones: currentProduct.name,
              quantity: currentQuantity
            };

            await fetch("/api/shop/verify-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(verifyPayload)
            });

            // Construct 5-Point WhatsApp Receipt
            const whatsappMessage = 
`✨ *PAID ORDER CONFIRMED — NUMEROLOGY FORTUNE* ✨
━━━━━━━━━━━━━━━━━━━━━━━━━━
Dear *${customerName}*, your sacred consecrated gemstone bracelet order is confirmed!

📦 *Product:* ${currentProduct.name}
💎 *SKU:* ${currentProduct.id}
🪐 *Mulank Alignment:* ${currentProduct.relatedMulanks ? currentProduct.relatedMulanks.join(', ') : 'Universal'}
💰 *Amount Paid:* ₹${PRICING.offerPrice * currentQuantity}/- (Incl. Taxes & Free Express Delivery)
💳 *Payment ID:* \`${paymentResponse.razorpay_payment_id}\`
🆔 *Order ID:* \`${paymentResponse.razorpay_order_id}\`

📍 *Delivery Address:*
${addressStreet}, ${addressCity}, ${addressState} - ${addressPincode}
📱 *Phone:* ${customerPhone}

🕉️ *Vedic Consecration:* Our temple pandits will perform Pran Pratishtha rituals with your name before dispatch.
Tracking updates will be dispatched within 24 business hours.
━━━━━━━━━━━━━━━━━━━━━━━━━━`;

            closeModal();
            const waUrl = `https://api.whatsapp.com/send?phone=${WHATSAPP_MERCHANT_NUMBER}&text=${encodeURIComponent(whatsappMessage)}`;
            window.location.href = waUrl;

          } catch (err) {
            console.error(err);
            alert("Payment recorded. Our concierge desk will contact you via WhatsApp (+91 98363 94217).");
            closeModal();
          }
        }
      };

      const rzpInstance = new Razorpay(rzpOptions);
      rzpInstance.open();

    } catch (err) {
      console.error(err);
      alert("Unable to initialize Razorpay gateway. Please contact WhatsApp helpline: +91 98363 94217");
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = origBtnHtml;
      }
    }
  });
}

// ==========================================================================
// 14. PINCODE DELIVERY ESTIMATOR
// ==========================================================================
function initPincodeChecker() {
  const btn = document.getElementById("btnCheckPincode");
  const input = document.getElementById("pincodeInput");
  const result = document.getElementById("pdpPincodeResult");

  if (btn && input && result) {
    btn.addEventListener("click", () => {
      const val = input.value.trim();
      if (/^\d{6}$/.test(val)) {
        // Calculate date in 3 days
        const d = new Date();
        d.setDate(d.getDate() + 3);
        const dateStr = d.toLocaleDateString("en-IN", { weekday: 'short', month: 'short', day: 'numeric' });
        result.style.display = "block";
        result.style.color = "#4CAF50";
        result.innerHTML = `✓ Free Express Delivery available to <strong>${val}</strong> by <strong>${dateStr}</strong>. Cash on Delivery available.`;
      } else {
        result.style.display = "block";
        result.style.color = "#FF5A5F";
        result.innerHTML = `⚠️ Please enter a valid 6-digit Indian PIN code.`;
      }
    });
  }
}

// ==========================================================================
// 15. INITIALIZE ON DOM LOAD
// ==========================================================================
document.addEventListener("DOMContentLoaded", async () => {
  try {
    const cfgRes = await fetch("/api/config");
    if (cfgRes.ok) {
      const cfg = (await cfgRes.json()).data || {};
      if (cfg.gemstone_price_inr) {
        PRICING.offerPrice = cfg.gemstone_price_inr;
        PRICING.discount = Math.max(0, PRICING.originalPrice - PRICING.offerPrice);
      }
      if (cfg.support_whatsapp) WHATSAPP_MERCHANT_NUMBER = cfg.support_whatsapp;
    }
  } catch (_) {}

  renderProductPage();
  initGalleryThumbnails();
  initTabs();
  initQuantityControls();
  initCartDrawer();
  initCheckoutModal();
  initPincodeChecker();
});
