export const ALL_CATEGORIES = [
  {
    id: 1,
    title: "Skincare",
    showOnHome: true,
    image:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80",
    subcategories: [
      "Face Wash & Cleansers",
      "Face Toners",
      "Face Serums",
      "Face Moisturizers",
      "Face Creams (Night Creams & Day Creams)",
      "Face Masks",
      "Face Scrubs & Exfoliators",
      "Face Oils",
      "Makeup Removers",
    ],
  },
  {
    id: 2,
    title: "Makeup",
    showOnHome: true,
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80",
    subcategories: {
      Face: [
        "Face Primer",
        "Foundation",
        "BB & CC Cream",
        "Concealer",
        "Compact Powder",
        "Blush",
        "Highlighter",
        "Bronzer & Contour",
        "Setting Spray",
      ],
      Eyes: [
        "Eyeshadow",
        "Eyeliner & Kajal",
        "Mascara",
        "Eyebrow Products",
        "False Eyelashes",
      ],
      Lips: ["Lipstick", "Lip Gloss", "Lip Liner"],
    },
  },
  {
    id: 3,
    title: "Bath & Bodycare",
    showOnHome: true,
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=600&q=80",
    subcategories: [
      "Body Wash",
      "Body Scrubs",
      "Body Lotions",
      "Body Oils",
      "Body Creams",
      "Hand Creams",
      "Foot Creams",
      "Body Mists",
      "Bath Salts",
      "Soaps & Cleansers",
      "Deodorants",
    ],
  },
  {
    id: 4,
    title: "Haircare",
    showOnHome: true,
    image:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80",
    subcategories: [
      "Shampoo",
      "Conditioner",
      "Hair Masks",
      "Hair Serums",
      "Hair Oils",
      "Leave-in Conditioners",
      "Heat Protection Products",
      "Hair Color",
    ],
  },
  {
    id: 5,
    title: "Sunscreen",
    showOnHome: false,
    image:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80",
    subcategories: [
      { name: "Face Sunscreen", skinType: "For Oily Skin / Dry Skin / Sensitive Skin" },
      { name: "Body Sunscreen", skinType: "For Dry Skin & Sensitive Skin" },
      { name: "Sunscreen Gel", skinType: "For Oily Skin" },
      { name: "Sunscreen Cream", skinType: "For Dry Skin" },
      { name: "Sunscreen Lotion", skinType: "For Dry Skin & Sensitive Skin" },
      { name: "Sunscreen Spray", skinType: "For Oily Skin" },
      { name: "Sunscreen Stick", skinType: "For Oily Skin & Sensitive Skin" },
      { name: "Tinted Sunscreen", skinType: "For Oily Skin / Dry Skin / Sensitive Skin" },
    ],
  },
  {
    id: 6,
    title: "Lip Care",
    showOnHome: false,
    image:
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80",
    subcategories: [
      "Lip Balm (Tinted Lip Balm)",
      "Lip Oil",
      "Lip Gloss",
      "Lip Serum",
      "Lip Mask",
      "Lip Scrub",
      "Lip Sleeping Mask",
      "Lip SPF",
      "Lip Repair Cream",
    ],
  },
  {
    id: 7,
    title: "Eye Care",
    showOnHome: false,
    image:
      "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=600&q=80",
    subcategories: [
      "Under-Eye Cream",
      "Eye Serums",
      "Eye Masks",
      "Under-Eye Patches",
      "Eye Creams",
      "Eye Makeup Removers",
      "Cooling Eye Rollers",
    ],
  },
  {
    id: 8,
    title: "Accessories",
    showOnHome: false,
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80",
    subcategories: [
      "Makeup Brushes & sets",
      "Makeup Sponges & Beauty Blenders",
      "Makeup Bags",
      "Vanity Mirrors",
      "Eyelash Curlers",
      "Travel Bottles & Containers",
      "Hair Clips",
      "Scrunchies",
      "Hair Brushes & Combs",
    ],
  },
];

export const HOME_CATEGORIES = ALL_CATEGORIES.filter((cat) => cat.showOnHome);

export const ALL_PRODUCTS = [
  {
    id: 1,
    category: "Skincare",
    subcategory: "Face Serums",
    name: "Celeste Luminosity Serum",
    subtitle: "Vitamin C & Hyaluronic Acid",
    price: "₹4,850",
    priceValue: 4850,
    rating: 4.9,
    reviews: 128,
    description:
      "An advanced, lightweight daily formula designed to restore skin radiance, even out tone, and defend against environmental stressors. Formulated with stabilized Vitamin C, hyaluronic acid, and botanical extracts for a luminous, dewy finish.",
    sizes: [
      { label: "30ml", price: "₹4,850", priceValue: 4850 },
      { label: "50ml", price: "₹6,950", priceValue: 6950 },
    ],
    keyIngredients:
      "15% Stabilized Vitamin C (Ethyl Ascorbic Acid), Multi-Weight Hyaluronic Acid, Organic White Tea Extract, Cold-Pressed Rosehip Oil, Ferulic Acid.",
    howToUse:
      "Apply 3–4 drops onto cleansed, toned face and neck each morning and evening. Gently press into skin until absorbed before applying your CELESTE moisturizer and sunscreen.",
    deliveryReturns:
      "Complimentary express shipping on all orders over ₹4,000. Dispatched within 24 hours in signature recyclable glass packaging. Unopened items may be returned within 14 days of delivery.",
    image:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: 2,
    category: "Skincare",
    subcategory: "Face Creams (Night Creams & Day Creams)",
    name: "Damask Rose Velvet Cream",
    subtitle: "Hydrating Day & Night Cream",
    price: "₹4,450",
    priceValue: 4450,
    rating: 4.8,
    reviews: 94,
    description:
      "A cushiony botanical cream infused with steam-distilled Damask Rose hydrosol and ceramides to replenish the skin barrier and lock in 24-hour moisture.",
    sizes: [
      { label: "50ml", price: "₹4,450", priceValue: 4450 },
      { label: "100ml", price: "₹7,400", priceValue: 7400 },
    ],
    keyIngredients:
      "Damask Rose Distillate, Bio-Identical Ceramide Complex, Shea Butter, Squalane, Niacinamide.",
    howToUse:
      "Warm a pearl-sized amount between fingertips and press gently onto face and neck morning and night after serum.",
    deliveryReturns:
      "Complimentary express shipping on all orders over ₹4,000. Easy 14-day returns on unopened items.",
    image:
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: 3,
    category: "Makeup",
    subcategory: "Lipstick",
    name: "Cashmere Matte Lipstick",
    subtitle: "Long-wear nourishing lip color",
    price: "₹2,950",
    priceValue: 2950,
    rating: 4.9,
    reviews: 210,
    description:
      "Weightless, soft-focus velvet pigment enriched with cold-pressed rosehip oil and vitamin E for seamless, non-drying luxury wear.",
    sizes: [
      { label: "3.5g", price: "₹2,950", priceValue: 2950 },
    ],
    keyIngredients:
      "Organic Rosehip Seed Oil, Candelilla Wax, Vitamin E, Micro-Milled Mineral Pigments.",
    howToUse:
      "Glide directly onto lips from the center outward, or tap gently with fingertips for a diffused stain.",
    deliveryReturns:
      "Complimentary express shipping on all orders over ₹4,000. Easy 14-day returns on unopened items.",
    image:
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: 4,
    category: "Makeup",
    subcategory: "Eyeshadow",
    name: "Atelier Eyeshadow Palette",
    subtitle: "12-shade silk eyeshadow",
    price: "₹5,950",
    priceValue: 5950,
    rating: 4.7,
    reviews: 76,
    description:
      "Twelve curated neutral, bronze, and rose-gold tones in buttery matte and luminous satin finishes that blend effortlessly without fallout.",
    sizes: [
      { label: "18g Palette", price: "₹5,950", priceValue: 5950 },
    ],
    keyIngredients:
      "Silk Amino Acids, Camellia Japonica Seed Oil, Pearl Mineral Mica.",
    howToUse:
      "Sweep matte shades through the crease with a fluffy brush and press shimmer shades onto the lid with fingertips.",
    deliveryReturns:
      "Complimentary express shipping on all orders over ₹4,000. Easy 14-day returns on unopened items.",
    image:
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: 5,
    category: "Makeup",
    subcategory: "Foundation",
    name: "Silk Veil Foundation SPF 30",
    subtitle: "Weightless luminous coverage",
    price: "₹4,350",
    priceValue: 4350,
    rating: 4.9,
    reviews: 112,
    description:
      "A serum-infused fluid foundation delivering buildable medium coverage, mineral SPF 30 protection, and a second-skin satin glow.",
    sizes: [
      { label: "30ml", price: "₹4,350", priceValue: 4350 },
    ],
    keyIngredients:
      "Non-Nano Zinc Oxide, Hyaluronic Acid, Squalane, Chamomile Extract.",
    howToUse:
      "Shake well. Dot onto center of face and blend outward using a damp sponge or brush.",
    deliveryReturns:
      "Complimentary express shipping on all orders over ₹4,000. Easy 14-day returns on unopened items.",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 6,
    category: "Lip Care",
    subcategory: "Lip Oil",
    name: "Velour Tinted Lip Oil",
    subtitle: "Nourishing botanical shine",
    price: "₹2,650",
    priceValue: 2650,
    rating: 4.9,
    reviews: 51,
    description:
      "A non-sticky botanical lip oil that drenches lips in glass-like sheen while repairing dryness with cloudberry and jojoba oils.",
    sizes: [
      { label: "7ml", price: "₹2,650", priceValue: 2650 },
    ],
    keyIngredients:
      "Golden Jojoba Oil, Cloudberry Seed Oil, Vitamin E, Shea Butter.",
    howToUse:
      "Sweep across bare lips throughout the day or layer over Cashmere Matte Lipstick.",
    deliveryReturns:
      "Complimentary express shipping on all orders over ₹4,000. Easy 14-day returns on unopened items.",
    image:
      "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 7,
    category: "Bath & Bodycare",
    subcategory: "Body Wash",
    name: "Botanical Neroli Body Wash",
    subtitle: "Gentle aromatic cleanser",
    price: "₹2,850",
    priceValue: 2850,
    rating: 4.8,
    reviews: 89,
    description:
      "A sulfate-free silky gel wash scented with Moroccan neroli blossom and petitgrain that cleanses without stripping skin's natural lipids.",
    sizes: [
      { label: "250ml", price: "₹2,850", priceValue: 2850 },
      { label: "500ml", price: "₹4,650", priceValue: 4650 },
    ],
    keyIngredients:
      "Neroli Blossom Oil, Aloe Vera Juice, Plant-Derived Glycerin, Oat Amino Surfactants.",
    howToUse:
      "Massage onto damp skin in the shower to create a delicate lather, then rinse thoroughly.",
    deliveryReturns:
      "Complimentary express shipping on all orders over ₹4,000. Easy 14-day returns on unopened items.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 8,
    category: "Skincare",
    subcategory: "Face Masks",
    name: "French Clay Radiance Mask",
    subtitle: "Purifying botanical treatment",
    price: "₹3,850",
    priceValue: 3850,
    rating: 4.9,
    reviews: 67,
    description:
      "Mineral-rich French green and kaolin clays blended with rosewater and honey to refine pores and restore clarity in 10 minutes.",
    sizes: [
      { label: "75g", price: "₹3,850", priceValue: 3850 },
    ],
    keyIngredients:
      "French Illite Clay, Kaolin, Raw Acacia Honey, Centella Asiatica.",
    howToUse:
      "Smooth an even layer onto clean skin, leave for 10 minutes, and rinse with lukewarm water.",
    deliveryReturns:
      "Complimentary express shipping on all orders over ₹4,000. Easy 14-day returns on unopened items.",
    image:
      "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 9,
    category: "Haircare",
    subcategory: "Hair Serums",
    name: "Camellia Repair Hair Elixir",
    subtitle: "Weightless shine & heat shield",
    price: "₹4,200",
    priceValue: 4200,
    rating: 4.8,
    reviews: 37,
    description:
      "Cold-pressed Japanese camellia oil and argan elixir that tames frizz, protects up to 230°C, and leaves hair luminous and weightless.",
    sizes: [
      { label: "50ml", price: "₹4,200", priceValue: 4200 },
    ],
    keyIngredients:
      "Cold-Pressed Camellia Seed Oil, Moroccan Argan Oil, Abyssinian Oil, Vitamin E.",
    howToUse:
      "Work 1–2 drops through damp mid-lengths and ends before styling, or smooth onto dry hair for shine.",
    deliveryReturns:
      "Complimentary express shipping on all orders over ₹4,000. Easy 14-day returns on unopened items.",
    image:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 10,
    category: "Sunscreen",
    subcategory: "Sunscreen Gel",
    name: "Invisible Dew Sunscreen Gel",
    subtitle: "Sunscreen for Oily & Sensitive Skin",
    price: "₹3,250",
    priceValue: 3250,
    rating: 4.9,
    reviews: 64,
    description:
      "Broad-spectrum SPF 50 PA++++ water-gel sunscreen crafted specifically for oily and sensitive skin—zero white cast, zero greasiness.",
    sizes: [
      { label: "50ml", price: "₹3,250", priceValue: 3250 },
    ],
    keyIngredients:
      "Next-Gen UV Filters, Centella Asiatica, Panthenol (Vitamin B5), Green Tea Polyphenols.",
    howToUse:
      "Apply generously as the final step of your morning skincare routine 15 minutes before sun exposure.",
    deliveryReturns:
      "Complimentary express shipping on all orders over ₹4,000. Easy 14-day returns on unopened items.",
    image:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 11,
    category: "Eye Care",
    subcategory: "Under-Eye Cream",
    name: "Caviar Peptide Eye Cream",
    subtitle: "Brightening & firming under-eye care",
    price: "₹4,600",
    priceValue: 4600,
    rating: 4.8,
    reviews: 53,
    description:
      "Targeted peptide and caffeine eye treatment that visibly depuffs, smooths fine lines, and illuminates tired under-eyes.",
    sizes: [
      { label: "15ml", price: "₹4,600", priceValue: 4600 },
    ],
    keyIngredients:
      "Acetyl Tetrapeptide-5, Botanical Caffeine, Squalane, Niacinamide.",
    howToUse:
      "Tap a rice-grain amount gently along the orbital bone using your ring finger morning and night.",
    deliveryReturns:
      "Complimentary express shipping on all orders over ₹4,000. Easy 14-day returns on unopened items.",
    image:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 12,
    category: "Accessories",
    subcategory: "Makeup Brushes & sets",
    name: "Artisan Vegan Brush Set",
    subtitle: "7 ultra-soft sculpted brushes",
    price: "₹5,200",
    priceValue: 5200,
    rating: 5.0,
    reviews: 45,
    description:
      "Seven hand-sculpted cruelty-free synthetic brushes with weighted champagne-gold ferrules and sustainable birchwood handles.",
    sizes: [
      { label: "7-Piece Set", price: "₹5,200", priceValue: 5200 },
    ],
    keyIngredients:
      "Ultra-Fine Taklon Vegan Fibers, FSC-Certified Birchwood, Brushed Brass Ferrules.",
    howToUse:
      "Cleanse weekly with mild brush soap and lay flat to dry to preserve bristle softness.",
    deliveryReturns:
      "Complimentary express shipping on all orders over ₹4,000. Easy 14-day returns on unopened items.",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80",
  },
];

export const NEW_ARRIVALS = [
  ALL_PRODUCTS[0],
  ALL_PRODUCTS[9],
  ALL_PRODUCTS[5],
  ALL_PRODUCTS[8],
];

export const BEST_SELLERS = [
  ALL_PRODUCTS[0],
  ALL_PRODUCTS[1],
  ALL_PRODUCTS[2],
  ALL_PRODUCTS[3],
];

export const PRODUCT_REVIEWS = [
  {
    id: 1,
    title: "An absolute staple!",
    rating: 5,
    author: "Zara J.",
    date: "Oct 12, 2026",
    comment:
      "I've tried so many high-end formulas, and this is truly superior. Non-greasy texture, delicately scented, and my skin tone looks even and luminous after two weeks of morning application.",
  },
  {
    id: 2,
    title: "Gorgeous dewy finish",
    rating: 4,
    author: "Hina M.",
    date: "Oct 04, 2026",
    comment:
      "Layers seamlessly under makeup and gives a natural glow without feeling heavy. Lost one star only because I wish the larger size was always in stock!",
  },
  {
    id: 3,
    title: "Highly recommend for dull skin",
    rating: 5,
    author: "Fatima R.",
    date: "Sep 26, 2026",
    comment:
      "Instantly revived my tired, dehydrated complexion. Gentle enough for sensitive skin and wears like silk all day.",
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    quote:
      "The Celeste Luminosity Serum completely transformed my skin texture. It feels weightless, absorbs effortlessly, and imparts an unmistakable, refined glow.",
    author: "Elena Rostova",
    role: "Verified Buyer",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
  },
  {
    id: 2,
    quote:
      "Finally a luxury beauty house that balances pure botanicals with rich, sophisticated payoff. The Cashmere Matte Lipstick feels like silk all day.",
    author: "Amara Okafor",
    role: "Verified Buyer",
    avatar:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=150&q=80",
  },
  {
    id: 3,
    quote:
      "From the Damask Rose Cream to the Camellia Hair Elixir, every CELESTE formula turns my daily routine into an indulgent ritual.",
    author: "Claire Bennett",
    role: "Verified Buyer",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
  },
];