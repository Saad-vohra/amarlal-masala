// All product names, pack sizes and notes below are taken from the Amarlal
// "CATALOGUE 2025". Nothing (prices, ingredients, nutrition, certifications)
// is invented. Pack-price points (e.g. "₹10 pack") are printed in the catalogue.

export const site = {
  name: "Amarlal Masala",
  legalName: "Amarlal Masala Udhyog",
  tagline: "Experience the Perfect Taste",
  descriptor: "A Quality Food and Spices Co.",
  since: 1992,
  phone: "+91 7567697000",
  phoneHref: "tel:+917567697000",
  whatsapp: "https://wa.me/917567697000",
  addressLines: ["88/89 GIDC Industrial Estate,", "Godhra - 389001, Gujarat, India."],
  catalogueAddress: "Plot 88, 89, G.I.D.C., Lunwada Road, Godhra, PIN-389 001, Dist. Panchmahals (Gujarat)",
  fssaiLicence: "10722016000060",
  careHours: "Any working day, 9:00 am to 6:00 pm",
  founder: "Late Shri Parshottamdas Khimani",
};

export type Brand = "Amarlal" | "Varun" | "SoyaKesar";

export type Category = {
  slug: string;
  name: string;
  short: string;
  description: string;
  image: string; // editorial / ingredient photograph
  pack?: string; // representative packaging
  tone: string; // card background accent
};

export const categories: Category[] = [
  {
    slug: "grounded-spices",
    name: "Grounded Spices",
    short: "Chilli, coriander and turmeric — the everyday essentials.",
    description:
      "The foundation of every Indian kitchen. Our premium grounded spices include chilli, Kashmiri chilli, coriander and turmeric powders, packed in 500g, 200g and 100g packs.",
    image: "/images/ingredients/chilli-bowl.webp",
    pack: "/images/products/grounded-spices/chilli-powder.webp",
    tone: "#7a1c17",
  },
  {
    slug: "blended-spices",
    name: "Blended Spices",
    short: "Garam masala, chai masala and signature blends.",
    description:
      "Carefully composed blends for the dishes you love — from Dhaniya-Jeera and Garam Masala to Chai Masala, Chicken and Mutton Masala, and authentic Achaar Masala.",
    image: "/images/ingredients/mortar-spices.webp",
    pack: "/images/products/blended-spices/garam-masala.webp",
    tone: "#4f5a22",
  },
  {
    slug: "powdered-spices",
    name: "Powdered Spices",
    short: "Fenugreek, dried ginger and peepramul powders.",
    description:
      "Traditional powdered spices including Fenugreek (Methi) Powder — our winter special — along with Dried Ginger (Sunth) and Dried Peepramul (Ganthoda) powders.",
    image: "/images/ingredients/fenugreek-leaves.webp",
    pack: "/images/products/powdered-spices/fenugreek-powder.webp",
    tone: "#6b5a2c",
  },
  {
    slug: "papad-products",
    name: "Papad Products",
    short: "Urad papad, rice papad, chorafali and mathiya.",
    description:
      "Crisp, ready-to-fry Gujarati favourites — Premium Urad Papad, Rice Papad, Premium Chorafali and Mathiya, with selected items also available in container packs.",
    image: "/images/products/papad/chorafali-container.webp",
    pack: "/images/products/papad/chorafali.webp",
    tone: "#1d5a3a",
  },
  {
    slug: "instant-flours",
    name: "Instant Flours",
    short: "Bhajiya, gota and mathiya flours, plus Besan Gold.",
    description:
      "Ready flours for classic Gujarati snacks — Bhajiya Flour, Gota Flour and Mathiya Flour (Jada) — alongside Besan Gold gram flour.",
    image: "/images/food/bhajiya.webp",
    pack: "/images/products/instant-flours/mathiya-flour.webp",
    tone: "#9a6a12",
  },
  {
    slug: "instant-mixes",
    name: "Instant Mixes",
    short: "Khaman and idli, made simple.",
    description: "Convenient instant mixes for soft Khaman and Idli, packed in 400g cartons.",
    image: "/images/products/instant-mixes/khaman-mix.webp",
    pack: "/images/products/instant-mixes/idli-mix.webp",
    tone: "#5d6b2e",
  },
  {
    slug: "whole-spices",
    name: "Whole Spices",
    short: "Whole and blended whole spices for every pantry.",
    description:
      "Whole spices and blended whole spices made with proper hygiene under the quality control of experts — available as Goa, Super, Golden, Rajbhog and Rajwadi.",
    image: "/images/ingredients/spice-platter-2.webp",
    tone: "#5a3a1e",
  },
  {
    slug: "soya-chunks",
    name: "Soya Chunks",
    short: "SoyaKesar — our premium soya chunks brand.",
    description:
      "SoyaKesar is Amarlal's premium soya chunks brand, available in cartons and pouches for homes and retailers.",
    image: "/images/ingredients/soya-sack.webp",
    pack: "/images/products/soyakesar/soya-chunks-box.webp",
    tone: "#a3121a",
  },
  {
    slug: "essentials",
    name: "Besan & Essentials",
    short: "Besan Gold, cooking soda and institutional packs.",
    description:
      "Kitchen essentials from Amarlal — Besan Gold gram flour, cooking soda (sodium bicarbonate) and institutional packs for businesses.",
    image: "/images/food/besan-chilla.webp",
    pack: "/images/products/instant-flours/besan-gold.webp",
    tone: "#8a7a1c",
  },
];

/** The eight categories shown in "Explore Our Flavour Collection" */
export const homeCategorySlugs = [
  "grounded-spices",
  "blended-spices",
  "powdered-spices",
  "papad-products",
  "instant-flours",
  "instant-mixes",
  "whole-spices",
  "soya-chunks",
];

export type Product = {
  slug: string;
  name: string;
  localName?: string;
  brand: Brand;
  category: string;
  image?: string; // actual packaging from catalogue
  gallery?: string[];
  illustrative?: string; // ingredient image when no packaging exists in the catalogue
  sizes: string[];
  notes?: string[];
  description: string;
  featured?: boolean;
  badge?: string;
};

export const products: Product[] = [
  // ——— Grounded spices
  {
    slug: "premium-chilli-powder",
    name: "Premium Chilli Powder",
    localName: "मिर्च पाउडर",
    brand: "Amarlal",
    category: "grounded-spices",
    image: "/images/products/grounded-spices/chilli-powder.webp",
    sizes: ["500g", "200g", "100g"],
    description:
      "Amarlal Premium Chilli Powder brings vibrant colour and warmth to curries, dals, sabzis and everyday Indian cooking.",
    featured: true,
  },
  {
    slug: "premium-kashmiri-chilli-powder",
    name: "Premium Kashmiri Chilli Powder",
    localName: "कश्मीरी मिर्च पाउडर · Kumthi",
    brand: "Amarlal",
    category: "grounded-spices",
    image: "/images/products/grounded-spices/kashmiri-chilli-powder.webp",
    sizes: ["500g"],
    description:
      "Premium Kumthi Kashmiri Chilli Powder from Amarlal, prized in Indian kitchens for the rich red colour it lends to gravies, tandoori dishes and tadkas.",
    featured: true,
  },
  {
    slug: "premium-coriander-powder",
    name: "Premium Coriander Powder",
    localName: "धनिया पाउडर",
    brand: "Amarlal",
    category: "grounded-spices",
    image: "/images/products/grounded-spices/coriander-powder.webp",
    sizes: ["500g", "200g", "100g"],
    description:
      "Amarlal Premium Coriander Powder — an essential base for curries, dals and vegetable preparations across Indian cuisine.",
    featured: true,
  },
  {
    slug: "premium-turmeric-powder",
    name: "Premium Turmeric Powder",
    localName: "हल्दी पाउडर",
    brand: "Amarlal",
    category: "grounded-spices",
    image: "/images/products/grounded-spices/turmeric-powder.webp",
    sizes: ["500g", "200g", "100g"],
    description:
      "Amarlal Premium Turmeric Powder adds its signature golden colour and earthy character to dals, curries and everyday tadkas.",
    featured: true,
  },
  // ——— Blended spices
  {
    slug: "dhaniya-jeera-powder",
    name: "Dhaniya-Jeera Powder",
    localName: "धनिया-जीरा पाउडर",
    brand: "Amarlal",
    category: "blended-spices",
    image: "/images/products/blended-spices/dhaniya-jeera-powder.webp",
    sizes: ["500g", "200g"],
    description:
      "A Gujarati kitchen staple — Amarlal's coriander-cumin powder blend for dals, kadhi, shaak and farsan.",
    featured: true,
  },
  {
    slug: "premium-garam-masala",
    name: "Premium Garam Masala",
    brand: "Amarlal",
    category: "blended-spices",
    image: "/images/products/blended-spices/garam-masala.webp",
    sizes: ["500g", "200g", "100g", "50g"],
    notes: ["Premium authentic taste"],
    description:
      "Amarlal Premium Garam Masala, made from assorted ingredients to give a true Indian taste to your recipes, as described on the pack.",
    featured: true,
  },
  {
    slug: "premium-chai-masala",
    name: "Premium Chai Masala",
    localName: "चाय मसाला",
    brand: "Amarlal",
    category: "blended-spices",
    image: "/images/products/blended-spices/chai-masala.webp",
    sizes: ["50g"],
    notes: ["Also in ₹20 and ₹10 packs"],
    description: "Amarlal Premium Chai Masala, a fragrant blend for a comforting cup of masala chai.",
  },
  {
    slug: "premium-chicken-masala",
    name: "Premium Chicken Masala",
    brand: "Amarlal",
    category: "blended-spices",
    illustrative: "/images/ingredients/chilli-bowl.webp",
    sizes: [],
    description: "Part of Amarlal's range of other blends. Contact us for pack sizes and availability.",
  },
  {
    slug: "premium-mutton-masala",
    name: "Premium Mutton Masala",
    brand: "Amarlal",
    category: "blended-spices",
    illustrative: "/images/ingredients/spice-platter-2.webp",
    sizes: [],
    description: "Part of Amarlal's range of other blends. Contact us for pack sizes and availability.",
  },
  {
    slug: "shahi-garam-masala",
    name: "Shahi Garam Masala",
    brand: "Amarlal",
    category: "blended-spices",
    illustrative: "/images/ingredients/mortar-pestle.webp",
    sizes: [],
    description: "Part of Amarlal's range of other blends. Contact us for pack sizes and availability.",
  },
  {
    slug: "achaar-masala",
    name: "Achaar Masala",
    localName: "Authentic pickle mix · Sweet & Spicy",
    brand: "Amarlal",
    category: "blended-spices",
    image: "/images/products/blended-spices/achaar-masala-spicy.webp",
    gallery: ["/images/products/blended-spices/achaar-masala-sweet.webp"],
    sizes: ["500g", "200g"],
    notes: ["Available in Sweet and Spicy variants"],
    description:
      "Amarlal Premium Achaar Masala — authentic pickle mixes in Sweet and Spicy variants for traditional homemade pickles.",
  },
  // ——— Powdered spices
  {
    slug: "fenugreek-powder",
    name: "Fenugreek Powder",
    localName: "मेथी पाउडर",
    brand: "Amarlal",
    category: "powdered-spices",
    image: "/images/products/powdered-spices/fenugreek-powder.webp",
    sizes: ["500g"],
    notes: ["Winter special product"],
    description: "Amarlal Fenugreek (Methi) Seed Powder — a winter special product from our powdered spices range.",
  },
  {
    slug: "dried-ginger-powder",
    name: "Dried Ginger (Sunth) Powder",
    brand: "Amarlal",
    category: "powdered-spices",
    illustrative: "/images/food/methi-ladoo.webp",
    sizes: [],
    description: "Listed among Amarlal's other powdered spices. Contact us for pack sizes and availability.",
  },
  {
    slug: "dried-peepramul-powder",
    name: "Dried Peepramul (Ganthoda) Powder",
    brand: "Amarlal",
    category: "powdered-spices",
    illustrative: "/images/ingredients/mortar-spices.webp",
    sizes: [],
    description: "Listed among Amarlal's other powdered spices. Contact us for pack sizes and availability.",
  },
  // ——— Papad products
  {
    slug: "premium-urad-papad",
    name: "Premium Urad Papad",
    brand: "Amarlal",
    category: "papad-products",
    image: "/images/products/papad/urad-papad.webp",
    sizes: ["200g", "100g", "35/40g (₹10)"],
    notes: ["Also available in disco / coin size"],
    description: "Amarlal Premium Urad Papad — a crisp accompaniment for Indian meals, also available in disco and coin sizes.",
  },
  {
    slug: "rice-papad",
    name: "Rice Papad",
    localName: "ખીચીયા પાપડ",
    brand: "Amarlal",
    category: "papad-products",
    image: "/images/products/papad/rice-papad.webp",
    sizes: ["500g", "1kg"],
    description: "Amarlal Rice Papad (Khichiya Papad), a much-loved Gujarati favourite.",
  },
  {
    slug: "premium-chorafali",
    name: "Premium Chorafali",
    localName: "ચોળાફળી",
    brand: "Amarlal",
    category: "papad-products",
    image: "/images/products/papad/chorafali.webp",
    gallery: ["/images/products/papad/chorafali-container.webp"],
    sizes: ["500g", "200g"],
    notes: ["Also available in container pack", "Best seller"],
    badge: "Best Seller",
    description: "Amarlal Premium Chorafali — ready-to-fry and a festive Gujarati classic. Also available in a container pack.",
  },
  {
    slug: "premium-mathiya",
    name: "Premium Mathiya",
    localName: "મઠીયા",
    brand: "Amarlal",
    category: "papad-products",
    image: "/images/products/papad/mathiya.webp",
    gallery: ["/images/products/papad/mathiya-container.webp"],
    sizes: ["500g", "200g"],
    notes: ["Also available in container pack", "Best seller"],
    badge: "Best Seller",
    description: "Amarlal Premium Mathiya — ready-to-fry and crisp. Also available in a container pack.",
  },
  // ——— Instant flours
  {
    slug: "bhajiya-flour",
    name: "Bhajiya Flour",
    localName: "ભજીયા નો લોટ",
    brand: "Amarlal",
    category: "instant-flours",
    image: "/images/products/instant-flours/bhajiya-flour.webp",
    sizes: ["400g"],
    description: "Amarlal Premium Bhajiya Flour for crisp, golden bhajiyas at home.",
  },
  {
    slug: "gota-flour",
    name: "Gota Flour",
    localName: "ગોટા નો લોટ",
    brand: "Amarlal",
    category: "instant-flours",
    image: "/images/products/instant-flours/gota-flour.webp",
    sizes: ["400g"],
    description: "Amarlal Premium Gota Flour for the classic Gujarati methi gota.",
  },
  {
    slug: "mathiya-flour-jada",
    name: "Mathiya Flour (Jada)",
    localName: "મઠીયા નો લોટ",
    brand: "Amarlal",
    category: "instant-flours",
    image: "/images/products/instant-flours/mathiya-flour.webp",
    sizes: ["500g"],
    description: "Amarlal Premium Mathiya Flour (Jada) for making traditional mathiya at home.",
  },
  // ——— Instant mixes
  {
    slug: "khaman-instant-mix",
    name: "Khaman Instant Mix",
    brand: "Amarlal",
    category: "instant-mixes",
    image: "/images/products/instant-mixes/khaman-mix.webp",
    sizes: ["400g"],
    description: "Amarlal Khaman Instant Mix for soft, spongy Gujarati khaman.",
  },
  {
    slug: "idli-instant-mix",
    name: "Idli Instant Mix",
    brand: "Amarlal",
    category: "instant-mixes",
    image: "/images/products/instant-mixes/idli-mix.webp",
    sizes: ["400g"],
    description: "Amarlal Idli Instant Mix for quick, fluffy idlis.",
  },
  // ——— Whole spices
  {
    slug: "blended-whole-spices",
    name: "Blended Whole Spices",
    brand: "Amarlal",
    category: "whole-spices",
    illustrative: "/images/ingredients/spice-platter-2.webp",
    sizes: [],
    notes: ["Available as: Goa, Super, Golden, Rajbhog, Rajwadi"],
    description:
      "Best-quality whole blended spices made with proper hygiene under the quality control of experts. Available as Goa, Super, Golden, Rajbhog and Rajwadi.",
  },
  // ——— Soya chunks
  {
    slug: "soyakesar-soya-chunks-carton",
    name: "SoyaKesar Soya Chunks — Carton",
    brand: "SoyaKesar",
    category: "soya-chunks",
    image: "/images/products/soyakesar/soya-chunks-box.webp",
    sizes: ["180–200g"],
    notes: ["Carton quantity: 60 nos"],
    description: "SoyaKesar — the premium soya chunks brand from Amarlal — in a convenient carton pack.",
  },
  {
    slug: "soyakesar-soya-chunks-pouch",
    name: "SoyaKesar Soya Chunks — Pouch",
    brand: "SoyaKesar",
    category: "soya-chunks",
    image: "/images/products/soyakesar/soya-chunks-20.webp",
    gallery: ["/images/products/soyakesar/soya-chunks-10.webp"],
    sizes: ["60/70/100g", "30/35/50g"],
    notes: ["60/70/100g: 160 nos in bag", "30/35/50g: 320 nos in bag"],
    description: "SoyaKesar Delicious Soya Chunks in pouch packs for everyday cooking.",
  },
  // ——— Besan & essentials
  {
    slug: "besan-gold",
    name: "Besan Gold",
    localName: "बेसन · Gram Flour",
    brand: "Amarlal",
    category: "essentials",
    image: "/images/products/instant-flours/besan-gold.webp",
    gallery: ["/images/products/instant-flours/besan-gold-back.webp"],
    sizes: ["500g"],
    description: "Amarlal Besan Gold gram flour for farsan, kadhi, chilla and sweets.",
  },
  {
    slug: "cooking-soda",
    name: "Cooking Soda",
    localName: "Sodium bicarbonate",
    brand: "Amarlal",
    category: "essentials",
    sizes: ["₹2 · ₹7 · ₹15 packs", "1kg"],
    notes: ["Quality cooking soda, lab tested"],
    description: "Amarlal Cooking Soda (sodium bicarbonate), available in ₹2, ₹7 and ₹15 packs and 1 kilo packing.",
  },
  {
    slug: "institutional-packs",
    name: "Institutional Packs",
    brand: "Amarlal",
    category: "essentials",
    illustrative: "/images/ingredients/spice-bowls.webp",
    sizes: [],
    notes: [
      "Chilli powders: Tikhalal, Hot, Superhot, Rajbhog, Kashmiri",
      "Turmeric powder: Goldselam, Selam, Rajapuri",
      "Dhaniya powder, Dhaniya-Jeera powder",
      "Garam masala, Rajwadi garam masala, Chicken masala & more",
    ],
    description:
      "In-demand quality institutional packs. Institutional packaging for other Amarlal and Varun products can be supplied as per quantitative order.",
  },
  // ——— Varun
  {
    slug: "varun-hot-chilli-powder",
    name: "Varun Hot Chilli Powder",
    localName: "Double Extra Hot",
    brand: "Varun",
    category: "grounded-spices",
    image: "/images/products/varun/hot-chilli-powder.webp",
    sizes: ["500g", "₹10 pack", "₹5 pack"],
    description: "Varun Double Extra Hot Chilli Powder — Minimal Budget! Maximum Taste!",
  },
  {
    slug: "varun-turmeric-powder",
    name: "Varun Turmeric Powder",
    brand: "Varun",
    category: "grounded-spices",
    image: "/images/products/varun/turmeric-powder.webp",
    sizes: ["500g", "100g", "₹10 pack", "₹5 pack"],
    description: "Varun Turmeric Powder for everyday cooking — Minimal Budget! Maximum Taste!",
  },
  {
    slug: "varun-rajwadi-garam-masala",
    name: "Varun Rajwadi Garam Masala",
    brand: "Varun",
    category: "blended-spices",
    image: "/images/products/varun/rajwadi-garam-masala.webp",
    sizes: ["500g", "₹10 pack", "₹5 pack"],
    description: "Varun Rajwadi Garam Masala, an everyday blend from the Varun range.",
  },
  {
    slug: "varun-patla-mathiya",
    name: "Varun Patla Mathiya",
    brand: "Varun",
    category: "papad-products",
    image: "/images/products/varun/patla-mathiya.webp",
    gallery: ["/images/products/varun/patla-mathiya-container.webp"],
    sizes: ["500g", "200g"],
    notes: ["Also available in container pack"],
    description: "Varun Patla Mathiya — thin, ready-to-fry mathiya. Also available in a container pack.",
  },
  {
    slug: "varun-mathiya-flour",
    name: "Varun Mathiya Flour (Jada)",
    brand: "Varun",
    category: "instant-flours",
    image: "/images/products/varun/mathiya-flour.webp",
    sizes: ["500g"],
    description: "Varun Mathiya no Lot (Jada) for making mathiya at home.",
  },
  {
    slug: "varun-mix-gota-flour",
    name: "Varun Mix Gota Flour",
    brand: "Varun",
    category: "instant-flours",
    image: "/images/products/varun/mix-gota-flour.webp",
    sizes: ["400g"],
    description: "Super Varun Mix Gota Flour for mixed gota and pakoda.",
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const productsIn = (cat: string) => products.filter((p) => p.category === cat);
export const bySlugs = (slugs: string[]) =>
  slugs.map((s) => getProduct(s)).filter((p): p is Product => Boolean(p));

export const featuredSlugs = [
  "premium-chilli-powder",
  "premium-coriander-powder",
  "premium-turmeric-powder",
  "premium-kashmiri-chilli-powder",
  "dhaniya-jeera-powder",
  "premium-garam-masala",
];

export const varunSlugs = [
  "varun-hot-chilli-powder",
  "varun-turmeric-powder",
  "varun-rajwadi-garam-masala",
  "varun-patla-mathiya",
  "varun-mix-gota-flour",
];

export type Recipe = {
  slug: string;
  title: string;
  kicker: string;
  image: string;
  summary: string;
  uses: string[]; // product slugs
  steps: string[];
};

// Illustrative flavour inspiration — not verified recipes from the company.
export const recipes: Recipe[] = [
  {
    slug: "gujarati-kadhi",
    title: "Traditional Gujarati Kadhi",
    kicker: "Comfort classic",
    image: "/images/food/kadhi.webp",
    summary: "A gently sweet-and-tangy yoghurt curry thickened with besan — a Gujarati thali essential.",
    uses: ["besan-gold", "dhaniya-jeera-powder", "premium-turmeric-powder"],
    steps: [
      "Whisk yoghurt, water and Besan Gold until completely smooth.",
      "Simmer gently, stirring, with a pinch of turmeric and Dhaniya-Jeera Powder.",
      "Finish with a tempering of whole spices and curry leaves in ghee.",
    ],
  },
  {
    slug: "besan-chilla",
    title: "Golden Besan Chilla",
    kicker: "Quick breakfast",
    image: "/images/food/besan-chilla.webp",
    summary: "Thin, savoury gram-flour pancakes flecked with herbs and a warm hint of spice.",
    uses: ["besan-gold", "premium-chilli-powder", "premium-turmeric-powder"],
    steps: [
      "Make a pourable batter of Besan Gold, water, salt, turmeric and chilli powder.",
      "Fold in chopped onion, tomato and coriander leaves.",
      "Spread thin on a hot tawa and cook until golden on both sides.",
    ],
  },
  {
    slug: "crispy-bhajiya",
    title: "Monsoon-Style Crispy Bhajiya",
    kicker: "Teatime favourite",
    image: "/images/food/bhajiya.webp",
    summary: "Crisp onion and chilli fritters — best enjoyed hot with chutney and a cup of masala chai.",
    uses: ["bhajiya-flour", "premium-kashmiri-chilli-powder", "premium-chai-masala"],
    steps: [
      "Toss sliced onions and green chillies with Bhajiya Flour.",
      "Add a little water to coat, along with a pinch of Kashmiri Chilli Powder.",
      "Fry small portions in hot oil until crisp and golden.",
    ],
  },
  {
    slug: "masala-chai",
    title: "Spiced Masala Chai",
    kicker: "Everyday ritual",
    image: "/images/food/masala-chai.webp",
    summary: "A comforting cup of milky tea, warmed through with a spoonful of chai masala.",
    uses: ["premium-chai-masala"],
    steps: [
      "Boil water with tea leaves and a pinch of Premium Chai Masala.",
      "Add milk and sugar to taste, and bring back to a gentle boil.",
      "Strain and serve hot.",
    ],
  },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/our-story", label: "Our Story" },
  { href: "/products", label: "Products", dropdown: true },
  { href: "/quality", label: "Quality" },
  { href: "/recipes", label: "Recipes" },
  { href: "/partnerships", label: "Partnerships" },
  { href: "/contact", label: "Contact" },
];
