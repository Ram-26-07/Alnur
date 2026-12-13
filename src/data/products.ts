import type { Product } from "../types";

const img = (id: string, w = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const products: Product[] = [
  {
    id: "velvet-rose",
    name: "Velvet Rose",
    price: 138,
    category: "Floral",
    tagline: "Damask rose, pink pepper, and soft cashmere.",
    description:
      "A polished floral eau de parfum with a warm, enveloping dry-down. Velvet Rose opens bright and soft, then settles close to the skin.",
    story:
      "Built around a modern damask rose accord, balanced with pepper and a sheer cashmere base. The result is romantic without becoming powdery.",
    specs: [
      { label: "Concentration", value: "Eau de parfum" },
      { label: "Top notes", value: "Pink pepper, bergamot" },
      { label: "Heart", value: "Damask rose, peony" },
      { label: "Base", value: "Cashmere woods, musk" },
      { label: "Size", value: "50 ml" },
    ],
    materials: "Perfume alcohol, fragrance oils, water.",
    care: "Spritz onto pulse points. Avoid rubbing the fragrance after application and keep away from direct heat and sunlight.",
    shipping: "Ships in protective glass-safe packaging. Allow 2–5 business days.",
    image: img("photo-1541643600914-78b084683601"),
    gallery: [
      img("photo-1541643600914-78b084683601"),
      img("photo-1594035910387-fea47794261f"),
      img("photo-1592945403244-b3fbafd7f539"),
    ],
    swatch: "#d8b6b1",
    stock: 18,
    badge: "Bestseller",
    featured: true,
    options: { label: "Size", values: ["50 ml", "100 ml"] },
  },
  {
    id: "cedar-no-7",
    name: "Cedar No. 7",
    price: 152,
    category: "Woody",
    tagline: "Atlas cedar, smoked tea, and quiet vanilla.",
    description:
      "A composed woody fragrance with a dry opening and a soft, smoky finish. Cedar No. 7 wears close while remaining distinctly present.",
    story:
      "We paired crisp cedar with lapsang tea and a restrained vanilla accord, creating a scent that feels warm rather than sweet.",
    specs: [
      { label: "Concentration", value: "Eau de parfum" },
      { label: "Top notes", value: "Cardamom, black tea" },
      { label: "Heart", value: "Atlas cedar, vetiver" },
      { label: "Base", value: "Vanilla, amberwood" },
      { label: "Size", value: "50 ml" },
    ],
    materials: "Perfume alcohol, fragrance oils, water.",
    care: "Apply to clean, moisturized skin. Store in a cool, dark place to preserve the fragrance.",
    shipping: "Ships in protective packaging. 2–5 business days.",
    image: img("photo-1594035910387-fea47794261f"),
    gallery: [img("photo-1594035910387-fea47794261f"), img("photo-1541643600914-78b084683601")],
    swatch: "#b69b7c",
    stock: 14,
    featured: true,
    options: { label: "Size", values: ["50 ml", "100 ml"] },
  },
  {
    id: "salt-fig",
    name: "Salted Fig",
    price: 128,
    category: "Fresh",
    tagline: "Green fig, sea salt, and sparkling bergamot.",
    description:
      "A crisp, sunlit fragrance that blends Mediterranean fig leaf with mineral sea salt and pale woods.",
    story:
      "Inspired by warm stone and a breeze coming off the coast, Salted Fig keeps the freshness green and the finish dry.",
    specs: [
      { label: "Concentration", value: "Eau de toilette" },
      { label: "Top notes", value: "Bergamot, lemon leaf" },
      { label: "Heart", value: "Green fig, sea salt" },
      { label: "Base", value: "Driftwood, white musk" },
      { label: "Size", value: "50 ml" },
    ],
    materials: "Perfume alcohol, fragrance oils, water.",
    care: "Refresh during the day as desired. Avoid spraying on light-colored silk or jewelry.",
    shipping: "Packed in a recyclable gift box. 2–5 business days.",
    image: img("photo-1588405748880-12d1d2a59f75"),
    gallery: [img("photo-1588405748880-12d1d2a59f75"), img("photo-1592945403244-b3fbafd7f539")],
    swatch: "#aab69c",
    stock: 22,
    featured: true,
  },
  {
    id: "amber-hour",
    name: "Amber Hour",
    price: 146,
    category: "Amber",
    tagline: "Golden amber, saffron, and warm vanilla.",
    description:
      "A luminous amber eau de parfum that glows on skin. Saffron adds a dry sparkle before vanilla and resin settle into a warm embrace.",
    story:
      "Inspired by late-afternoon light, Amber Hour uses a resinous amber accord with just enough saffron to keep it elegant and never too sweet.",
    specs: [
      { label: "Concentration", value: "Eau de parfum" },
      { label: "Top notes", value: "Saffron, mandarin" },
      { label: "Heart", value: "Labdanum, osmanthus" },
      { label: "Base", value: "Amber, vanilla" },
      { label: "Size", value: "50 ml" },
    ],
    materials: "Perfume alcohol, fragrance oils, water.",
    care: "Apply to pulse points. A single spray is long-lasting and will soften beautifully through the day.",
    shipping: "Ships in protective glass-safe packaging. 2–5 business days.",
    image: img("photo-1615634260167-c8cdede054de"),
    gallery: [img("photo-1615634260167-c8cdede054de"), img("photo-1541643600914-78b084683601")],
    swatch: "#d8b56d",
    stock: 18,
  },
  {
    id: "jasmine-moon",
    name: "Jasmine Moon",
    price: 160,
    category: "Floral",
    tagline: "Night jasmine, orange blossom, and sandalwood.",
    description:
      "A sensual white-floral perfume with luminous citrus at the opening and creamy sandalwood beneath.",
    story:
      "Jasmine Moon is a study in contrast: bright petals above a cool, woody base that stays elegant after dark.",
    specs: [
      { label: "Concentration", value: "Extrait de parfum" },
      { label: "Top notes", value: "Neroli, mandarin" },
      { label: "Heart", value: "Night jasmine, orange blossom" },
      { label: "Base", value: "Sandalwood, musk" },
      { label: "Size", value: "50 ml" },
    ],
    materials: "Perfume alcohol, fragrance oils, water.",
    care: "Mist lightly on skin or clothing. Store away from heat and direct sunlight.",
    shipping: "Ships in a presentation box. 2–5 business days.",
    image: img("photo-1592945403244-b3fbafd7f539"),
    gallery: [img("photo-1592945403244-b3fbafd7f539"), img("photo-1615634260167-c8cdede054de")],
    swatch: "#cfc5bd",
    stock: 11,
    featured: true,
    options: { label: "Size", values: ["50 ml", "100 ml"] },
  },
  {
    id: "rain-citrus",
    name: "Rain & Citrus",
    price: 118,
    category: "Fresh",
    tagline: "Bergamot, rain accord, and vetiver.",
    description:
      "Clean and energetic, with sparkling citrus, mineral water notes, and a dry green vetiver finish.",
    story:
      "Created for a feeling of open windows after rain: crisp, simple, and easy to wear every day.",
    specs: [
      { label: "Concentration", value: "Eau de toilette" },
      { label: "Top notes", value: "Bergamot, lime" },
      { label: "Heart", value: "Rain accord, basil" },
      { label: "Base", value: "Vetiver, white musk" },
      { label: "Size", value: "50 ml" },
    ],
    materials: "Perfume alcohol, fragrance oils, water.",
    care: "Reapply as desired. Avoid rubbing the skin after application.",
    shipping: "Ships in recyclable packaging. 2–5 business days.",
    image: img("photo-1619994403073-2cec844b8e63"),
    gallery: [img("photo-1619994403073-2cec844b8e63"), img("photo-1588405748880-12d1d2a59f75")],
    swatch: "#b6c9c5",
    stock: 9,
    options: { label: "Size", values: ["50 ml", "100 ml"] },
  },
  {
    id: "dark-reserve",
    name: "Dark Reserve",
    price: 172,
    category: "Woody",
    tagline: "Oud, black pepper, and aged leather.",
    description:
      "An intense, nocturnal eau de parfum with dark oud softened by suede-like leather and polished woods.",
    story:
      "Dark Reserve is composed around an oud accord and rich leather, never smoky for its own sake but deep, warm, and intimate.",
    specs: [
      { label: "Concentration", value: "Extrait de parfum" },
      { label: "Top notes", value: "Black pepper, elemi" },
      { label: "Heart", value: "Oud, incense" },
      { label: "Base", value: "Leather, patchouli" },
      { label: "Size", value: "50 ml" },
    ],
    materials: "Perfume alcohol, fragrance oils, water.",
    care: "Apply sparingly. The extrait concentration offers long-lasting wear.",
    shipping: "Ships in a presentation box. 2–5 business days.",
    image: img("photo-1595425964272-3ba8ef9b5a56"),
    gallery: [img("photo-1595425964272-3ba8ef9b5a56"), img("photo-1594035910387-fea47794261f")],
    swatch: "#6f6258",
    stock: 3,
    badge: "Only 3 left",
  },
  {
    id: "discovery-set",
    name: "The Alnur Discovery Set",
    price: 48,
    category: "Gifts",
    tagline: "Six signature scents, selected to explore.",
    description:
      "A set of six 2 ml fragrance vials featuring the full Alnur collection. Includes a credit toward a full-size bottle.",
    story:
      "Designed to let you wear each scent across a full day and find the fragrance that belongs to you.",
    specs: [
      { label: "Contents", value: "Six 2 ml spray vials" },
      { label: "Includes", value: "Floral, fresh, woody, and amber scents" },
      { label: "Bottle credit", value: "₹48 on a 50 ml bottle" },
      { label: "Packaging", value: "Recycled paper presentation box" },
    ],
    materials: "Glass spray vials, fragrance oils, recycled paper box.",
    care: "Wear one scent at a time to appreciate the full development.",
    shipping: "Ships in 2–4 business days.",
    image: img("photo-1615634260167-c8cdede054de"),
    gallery: [img("photo-1615634260167-c8cdede054de"), img("photo-1541643600914-78b084683601")],
    swatch: "#d7cdbd",
    stock: 30,
  },
];

export const categories = ["Floral", "Woody", "Fresh", "Amber", "Gifts"] as const;

export function getProduct(id: string) {
  return products.find((product) => product.id === id);
}

export function money(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export const FREE_SHIPPING_AT = 150;
export const SHIPPING_FEE = 12;

export function shippingFor(subtotal: number) {
  if (subtotal <= 0) return 0;
  return subtotal >= FREE_SHIPPING_AT ? 0 : SHIPPING_FEE;
}
