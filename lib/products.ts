export type Category = "skincare" | "makeup" | "hair" | "body";

export type Concern =
  | "tan"
  | "glow"
  | "oily"
  | "dry"
  | "frizz"
  | "damaged"
  | "longwear"
  | "everyday";

export type Product = {
  slug: string;
  name: string;
  line: string;
  category: Category;
  size?: string;
  price: number;
  mrp: number;
  image: string;
  accent: string;
  badge?: "Bestseller" | "New" | "Salon Pro" | "India's First";
  description: string;
  benefits: string[];
  howToUse: string[];
  concerns: Concern[];
};

export const CATEGORIES: { id: Category; label: string; blurb: string }[] = [
  { id: "skincare", label: "Skincare", blurb: "Cleanse, glow & de-tan" },
  { id: "makeup", label: "Makeup", blurb: "Bold looks that last" },
  { id: "hair", label: "Hair Care", blurb: "Salon-grade keratin rituals" },
  { id: "body", label: "Body", blurb: "Soft, nourished skin" },
];

const img = (slug: string) => `/products/${slug}.jpg`;

export const PRODUCTS: Product[] = [
  // ───────────── HAIR ─────────────
  {
    slug: "keratin-shampoo",
    name: "Keratin & Straightening Shampoo",
    line: "Formulated with Keratin & Marula Oil",
    category: "hair",
    size: "300 ml",
    price: 499,
    mrp: 699,
    image: img("keratin-shampoo"),
    accent: "#d61f3c",
    badge: "India's First",
    description:
      "India's first keratin straightening shampoo. A paraben-free cleanser enriched with keratin and marula oil that washes away buildup while keeping strands smooth, sleek and manageable.",
    benefits: ["Keratin + Marula Oil", "Keeps hair straight & sleek", "Paraben free", "Gentle daily cleanse"],
    howToUse: ["Wet hair thoroughly.", "Massage a coin-sized amount into scalp and lengths.", "Rinse well and follow with the Keratin Conditioner."],
    concerns: ["frizz", "damaged", "everyday"],
  },
  {
    slug: "keratin-conditioner",
    name: "Keratin & Straightening Conditioner",
    line: "Anti-itching & Scalp Care",
    category: "hair",
    size: "300 ml",
    price: 549,
    mrp: 749,
    image: img("keratin-conditioner"),
    accent: "#b3125f",
    badge: "India's First",
    description:
      "India's first keratin straightening conditioner. Detangles, softens and seals the cuticle while soothing the scalp — the perfect partner to our Keratin Shampoo.",
    benefits: ["Anti-itching scalp care", "Seals in smoothness", "Paraben free", "Detangles instantly"],
    howToUse: ["After shampooing, squeeze out excess water.", "Apply from mid-lengths to ends.", "Leave for 2–3 minutes, then rinse."],
    concerns: ["frizz", "damaged", "dry"],
  },
  {
    slug: "keratin-treatment",
    name: "Keratin Treatment with Botox",
    line: "Smooth & Renews Formula",
    category: "hair",
    size: "300 ml",
    price: 999,
    mrp: 1399,
    image: img("keratin-treatment"),
    accent: "#b3125f",
    badge: "Salon Pro",
    description:
      "A professional keratin treatment boosted with a botox-style complex that fills in damaged areas of the hair shaft for a glass-smooth, renewed finish.",
    benefits: ["Repairs damaged strands", "Mirror-like shine", "Long-lasting smoothness", "Paraben free"],
    howToUse: ["Wash hair with Pre Shampoo and towel-dry.", "Apply section by section from root to tip.", "Process as directed, then blow-dry and iron to seal."],
    concerns: ["damaged", "frizz"],
  },
  {
    slug: "pre-shampoo",
    name: "Pre Shampoo",
    line: "Keratin & Marula Oil Prep",
    category: "hair",
    size: "300 ml",
    price: 449,
    mrp: 599,
    image: img("pre-shampoo"),
    accent: "#b3125f",
    badge: "Salon Pro",
    description:
      "The first step of every BEB smoothening ritual. Deep-cleans and opens up the hair cuticle so treatments absorb evenly and results last longer.",
    benefits: ["Preps hair for treatment", "Removes oil & product buildup", "Keratin + Marula Oil", "Paraben free"],
    howToUse: ["Apply to wet hair and lather well.", "Leave for 1 minute.", "Rinse thoroughly before applying treatment."],
    concerns: ["damaged", "oily"],
  },
  {
    slug: "straightening-cream-h1",
    name: "Straightening Cream H1",
    line: "Formulated for Damaged Hair",
    category: "hair",
    size: "500 ml",
    price: 899,
    mrp: 1199,
    image: img("straightening-cream-h1"),
    accent: "#b3125f",
    badge: "Salon Pro",
    description:
      "Professional-grade straightening cream for permanent smoothening and rebonding. Best results on wavy, curly and frizzy hair — gentle enough for damaged hair.",
    benefits: ["Best for wavy, curly & frizzy hair", "Safe for damaged hair", "Salon-size spout pouch", "Step 1 of the H-System"],
    howToUse: ["Apply evenly on sectioned, dry hair avoiding the scalp.", "Leave on as per hair texture.", "Rinse, blow-dry, iron, then follow with Neutralizer H-2."],
    concerns: ["frizz"],
  },
  {
    slug: "neutralizer-cream-h2",
    name: "Neutralizer Cream H-2",
    line: "Hair Smoothing, Straightening & Rebonding",
    category: "hair",
    size: "500 ml",
    price: 899,
    mrp: 1199,
    image: img("neutralizer-cream-h2"),
    accent: "#b3125f",
    badge: "Salon Pro",
    description:
      "Locks in the new straight structure after the H1 Straightening Cream. Restores balance to the hair so your smoothening stays put, wash after wash.",
    benefits: ["Locks in straight results", "Rebalances hair after treatment", "Wavy, curly & frizzy hair", "Step 2 of the H-System"],
    howToUse: ["Apply on ironed hair after H1.", "Comb through evenly and leave as directed.", "Rinse and condition."],
    concerns: ["frizz"],
  },
  {
    slug: "anti-frizz-hair-serum",
    name: "Anti-Frizz Gel Hair Serum",
    line: "With Argan Oil · Shine · Smooth",
    category: "hair",
    size: "100 ml",
    price: 399,
    mrp: 549,
    image: img("anti-frizz-hair-serum"),
    accent: "#e8a317",
    badge: "India's First",
    description:
      "India's first anti-frizz gel serum. A lightweight argan-oil gel that instantly controls frizz and adds vibrancy, shine and silky smoothness — without the grease.",
    benefits: ["Instantly controls frizz", "Argan oil enriched", "Vibrancy · Shine · Smooth", "Non-greasy gel texture"],
    howToUse: ["Take 2–3 pumps on palms.", "Work through damp or dry lengths.", "Style as usual."],
    concerns: ["frizz", "dry", "everyday"],
  },

  // ───────────── SKINCARE ─────────────
  {
    slug: "d-derma-tan-removal",
    name: "Professional D-Derma",
    line: "Chroma Whitening System · Tan Removal",
    category: "skincare",
    size: "500 g",
    price: 1299,
    mrp: 1799,
    image: img("d-derma-tan-removal"),
    accent: "#b3125f",
    badge: "Salon Pro",
    description:
      "Our professional tan-removal treatment, trusted in salons. The Chroma system lifts stubborn tan and dullness to reveal brighter, even-toned skin.",
    benefits: ["Removes stubborn tan", "Professional salon size", "Evens out skin tone", "Face & body"],
    howToUse: ["Cleanse the area.", "Apply an even layer and leave for 10–15 minutes.", "Massage gently and rinse off."],
    concerns: ["tan", "glow"],
  },
  {
    slug: "face-pack",
    name: "De-Tan Face Pack",
    line: "For Brightening & Glowing Skin",
    category: "skincare",
    price: 349,
    mrp: 499,
    image: img("face-pack"),
    accent: "#2fa84f",
    description:
      "A clarifying face pack that de-tans and evens skin tone, leaving your complexion brighter and visibly glowing. Suits all skin types.",
    benefits: ["De-tan & even skin tone", "Brightening & glow", "Suits all skin types", "Weekly treat"],
    howToUse: ["Apply a thin layer to clean skin.", "Leave for 10–15 minutes until dry.", "Rinse with lukewarm water."],
    concerns: ["tan", "glow", "oily"],
  },
  {
    slug: "face-scrub",
    name: "Face Scrub",
    line: "For Brightening & Glowing Skin",
    category: "skincare",
    price: 349,
    mrp: 499,
    image: img("face-scrub"),
    accent: "#2b7fd4",
    description:
      "A gentle exfoliating scrub that buffs away dead skin and dullness for a smooth, shiny face glow. Suits all skin types.",
    benefits: ["Smooth & shiny face glow", "Buffs away dead skin", "Suits all skin types", "Use 2–3× a week"],
    howToUse: ["Wet your face.", "Take a small amount and massage in circles for 1–2 minutes.", "Rinse off and pat dry."],
    concerns: ["glow", "oily", "tan"],
  },
  {
    slug: "day-cream",
    name: "Day Cream",
    line: "Even Skin Tone & Powerhouse Antioxidant",
    category: "skincare",
    price: 399,
    mrp: 549,
    image: img("day-cream"),
    accent: "#e2662b",
    description:
      "A lightweight daytime cream packed with antioxidants to protect, brighten and even out skin tone from morning to night. Suits all skin types.",
    benefits: ["Even skin tone", "Powerhouse antioxidant", "Lightweight daily wear", "Suits all skin types"],
    howToUse: ["After cleansing, take a pea-sized amount.", "Dot on face and neck.", "Massage upward until absorbed."],
    concerns: ["glow", "tan", "everyday"],
  },
  {
    slug: "moisturiser",
    name: "Protecting Light Moisturiser",
    line: "Suits All Skin Types",
    category: "skincare",
    price: 349,
    mrp: 499,
    image: img("moisturiser"),
    accent: "#c8102e",
    description:
      "A light, protecting moisturiser that hydrates without heaviness. Keeps skin soft, supple and comfortable all day.",
    benefits: ["Light, non-sticky", "All-day hydration", "Protects skin barrier", "Suits all skin types"],
    howToUse: ["Apply on clean skin morning and night.", "Massage gently until absorbed."],
    concerns: ["dry", "everyday"],
  },
  {
    slug: "vitamin-c-face-wash",
    name: "Vitamin C Face Wash",
    line: "For Skin Lightening & Brightening",
    category: "skincare",
    size: "100 ml",
    price: 249,
    mrp: 349,
    image: img("vitamin-c-face-wash"),
    accent: "#c8102e",
    badge: "Bestseller",
    description:
      "A brightening daily cleanser powered by Vitamin C that washes away impurities and dullness for fresh, radiant skin.",
    benefits: ["Vitamin C brightening", "Removes dullness", "Daily gentle cleanse", "All skin types"],
    howToUse: ["Wet face.", "Lather one pump and massage for 30 seconds.", "Rinse and pat dry."],
    concerns: ["glow", "everyday"],
  },
  {
    slug: "turmeric-face-wash",
    name: "Turmeric Face Wash",
    line: "For Skin Lightening & Brightening",
    category: "skincare",
    size: "100 ml",
    price: 249,
    mrp: 349,
    image: img("turmeric-face-wash"),
    accent: "#e8b417",
    description:
      "The goodness of turmeric in a gentle foaming wash. Purifies, calms and brightens for a naturally healthy glow.",
    benefits: ["Turmeric goodness", "Brightens & purifies", "Calms skin", "All skin types"],
    howToUse: ["Wet face.", "Lather one pump and massage for 30 seconds.", "Rinse and pat dry."],
    concerns: ["glow", "oily", "tan"],
  },
  {
    slug: "ubtan-face-wash",
    name: "Ubtan Face Wash",
    line: "For Skin Lightening & Brightening",
    category: "skincare",
    size: "100 ml",
    price: 249,
    mrp: 349,
    image: img("ubtan-face-wash"),
    accent: "#e2662b",
    badge: "Bestseller",
    description:
      "Inspired by the traditional Indian ubtan ritual — herbal, turmeric-rich goodness in a modern daily wash that helps de-tan and brighten.",
    benefits: ["Traditional ubtan ritual", "Helps remove tan", "Brightening", "All skin types"],
    howToUse: ["Wet face.", "Lather one pump and massage for 30 seconds.", "Rinse and pat dry."],
    concerns: ["tan", "glow"],
  },
  {
    slug: "charcoal-face-wash",
    name: "Charcoal Face Wash",
    line: "For Skin Lightening & Brightening",
    category: "skincare",
    size: "100 ml",
    price: 249,
    mrp: 349,
    image: img("charcoal-face-wash"),
    accent: "#3a3a3a",
    description:
      "Activated charcoal draws out dirt, oil and pollution from deep within pores for a clean, matte, refreshed face.",
    benefits: ["Activated charcoal detox", "Deep pore cleanse", "Controls excess oil", "All skin types"],
    howToUse: ["Wet face.", "Lather one pump and massage for 30 seconds.", "Rinse and pat dry."],
    concerns: ["oily", "everyday"],
  },
  {
    slug: "vitamin-c-cleansing-milk",
    name: "Vitamin C Cleansing Milk",
    line: "Deep Cleansing & Hydration",
    category: "skincare",
    price: 299,
    mrp: 399,
    image: img("vitamin-c-cleansing-milk"),
    accent: "#e2862b",
    description:
      "A creamy cleansing milk with essential nutrients and Vitamin C, enriched with natural extracts. Deep-cleans pores while keeping skin hydrated.",
    benefits: ["Essential nutrients with Vitamin C", "Deep cleansing + hydration", "Natural extracts", "Great for dry skin"],
    howToUse: ["Apply onto dry face with fingertips.", "Massage gently in circles.", "Wipe off with cotton or rinse."],
    concerns: ["dry", "glow"],
  },

  // ───────────── MAKEUP ─────────────
  {
    slug: "waterproof-foundation",
    name: "Waterproof HD Foundation",
    line: "HD Coverage · Photogenic Look · Super Smooth",
    category: "makeup",
    size: "30 ml",
    price: 549,
    mrp: 799,
    image: img("waterproof-foundation"),
    accent: "#d8b48a",
    badge: "Bestseller",
    description:
      "A waterproof liquid foundation with HD coverage that blurs, perfects and photographs beautifully. Super-smooth finish that stays put.",
    benefits: ["HD coverage", "Photogenic finish", "Waterproof wear", "Super smooth blend"],
    howToUse: ["Prep with Platinum Primer.", "Dot foundation on face.", "Blend outward with a sponge or brush."],
    concerns: ["longwear", "oily"],
  },
  {
    slug: "platinum-primer",
    name: "Platinum Primer",
    line: "HD Coverage · Photogenic Look · Super Smooth",
    category: "makeup",
    size: "30 ml",
    price: 499,
    mrp: 699,
    image: img("platinum-primer"),
    accent: "#9aa3ad",
    description:
      "A silky makeup primer that smooths texture and blurs pores, creating the perfect canvas so your base looks flawless for longer.",
    benefits: ["Blurs pores & texture", "Makeup lasts longer", "Silky smooth finish", "Lightweight"],
    howToUse: ["After moisturiser, apply one pump.", "Smooth over face.", "Follow with foundation."],
    concerns: ["longwear", "oily"],
  },
  {
    slug: "makeup-fixer",
    name: "Matt Finish Make Up Fixer",
    line: "Long Lasting · For All Skin Types",
    category: "makeup",
    size: "100 ml",
    price: 449,
    mrp: 599,
    image: img("makeup-fixer"),
    accent: "#b3125f",
    badge: "Bestseller",
    description:
      "A fine-mist setting spray that locks your look in place with a soft matte finish. Long-lasting wear for all skin types.",
    benefits: ["Matt finish", "Long-lasting hold", "Fine mist", "All skin types"],
    howToUse: ["Shake well.", "Hold 8–10 inches from face.", "Mist in an X and T motion and let dry."],
    concerns: ["longwear", "oily"],
  },
  {
    slug: "matte-liquid-lipstick",
    name: "Matte Liquid Lipstick",
    line: "Bold Colour · Matte Finish",
    category: "makeup",
    price: 299,
    mrp: 449,
    image: img("matte-liquid-lipstick"),
    accent: "#e01e2b",
    badge: "New",
    description:
      "Statement colour in one swipe. A rich, velvety liquid lipstick that dries down to a bold, long-wearing matte finish.",
    benefits: ["Intense colour payoff", "Velvet matte finish", "Long-wearing", "Precise applicator"],
    howToUse: ["Outline lips with the applicator tip.", "Fill in from the centre outward.", "Let it set for 30 seconds."],
    concerns: ["longwear"],
  },
  {
    slug: "liquid-eyeliner",
    name: "Liquid Eyeliner",
    line: "Intense Black · Precise Tip",
    category: "makeup",
    price: 249,
    mrp: 349,
    image: img("liquid-eyeliner"),
    accent: "#1a1a1a",
    description:
      "Deep black liquid liner with a fine, precise tip for sharp wings and smooth lines that stay put all day.",
    benefits: ["Intense black", "Precise fine tip", "Smudge resistant", "Quick dry"],
    howToUse: ["Start from the inner corner.", "Draw along the lash line.", "Flick outward for a wing."],
    concerns: ["longwear"],
  },
  {
    slug: "volume-mascara",
    name: "Volume Max Ultra Curl Mascara",
    line: "Waterproof",
    category: "makeup",
    size: "15 ml",
    price: 349,
    mrp: 499,
    image: img("volume-mascara"),
    accent: "#1a1a1a",
    description:
      "Big, bold lashes that last. Waterproof mascara that volumises, lifts and curls with every coat.",
    benefits: ["Max volume", "Ultra curl lift", "Waterproof", "Clump-free"],
    howToUse: ["Wiggle the wand at the lash base.", "Sweep upward to the tips.", "Layer for more drama."],
    concerns: ["longwear"],
  },
  {
    slug: "makeup-remover",
    name: "Make Up Remover",
    line: "Cleanse · Tone · Nourish",
    category: "makeup",
    size: "100 ml",
    price: 299,
    mrp: 399,
    image: img("makeup-remover"),
    accent: "#e46a9a",
    description:
      "A bi-phase remover that melts away even waterproof makeup while it cleanses, tones and nourishes. For all skin types.",
    benefits: ["Removes waterproof makeup", "Cleanse · Tone · Nourish", "Bi-phase formula", "All skin types"],
    howToUse: ["Shake to mix both layers.", "Soak a cotton pad.", "Hold on eyes and lips, then wipe gently."],
    concerns: ["everyday", "dry"],
  },

  // ───────────── BODY ─────────────
  {
    slug: "body-lotion",
    name: "Almond & Shea Butter Body Lotion",
    line: "Skin Smoothening · Moisturising · 24 Hours",
    category: "body",
    size: "250 ml",
    price: 399,
    mrp: 549,
    image: img("body-lotion"),
    accent: "#e8b417",
    badge: "Bestseller",
    description:
      "Rich almond and shea butter in a fast-absorbing lotion that smoothens and moisturises for up to 24 hours.",
    benefits: ["Almond & shea butter", "24-hour moisture", "Skin smoothening", "Non-greasy"],
    howToUse: ["Apply on clean, slightly damp skin.", "Massage until fully absorbed.", "Use daily, especially after a bath."],
    concerns: ["dry", "everyday"],
  },
];

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);

/** The BEB salon smoothening ritual, in the order it's used. */
export const HAIR_RITUAL: { slug: string; step: string; note: string }[] = [
  { slug: "pre-shampoo", step: "Prep", note: "Deep-clean and open the cuticle so treatment absorbs evenly." },
  { slug: "straightening-cream-h1", step: "Straighten", note: "H1 cream restructures waves, curls and frizz." },
  { slug: "neutralizer-cream-h2", step: "Neutralise", note: "H2 locks the new straight structure in place." },
  { slug: "keratin-treatment", step: "Treat", note: "Keratin + botox fills damage for a glass finish." },
  { slug: "keratin-shampoo", step: "Cleanse", note: "Keep it sleek with keratin & marula oil, wash after wash." },
  { slug: "keratin-conditioner", step: "Condition", note: "Seal the cuticle and soothe the scalp." },
  { slug: "anti-frizz-hair-serum", step: "Finish", note: "Argan-oil gel serum for instant shine and zero frizz." },
];

export const FREE_SHIPPING_AT = 999;
export const COUPONS: Record<string, number> = { BOLD10: 0.1, BEB15: 0.15 };
