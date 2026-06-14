const BRAND = 'NOIR ATELIER';

const CATEGORIES = [
  'Luxury Watches',
  'Designer Shoes',
  'Premium Wallets',
  'Perfumes',
  'Jackets',
  'Suits',
  'T-Shirts',
  'Accessories',
  'Sunglasses',
  'Handbags',
];

const PRODUCTS = [
  {
    id: 1,
    name: 'Chronograph Heritage',
    brand: 'NOIR Atelier',
    category: 'Luxury Watches',
    price: 12450,
    rating: 4.9,
    reviews: 128,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200&q=80',
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=1200&q=80',
      'https://images.unsplash.com/photo-1547996160-81dfa6352040?w=1200&q=80',
      'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=1200&q=80',
    ],
    description: 'A masterpiece of horological artistry. The Chronograph Heritage features a Swiss automatic movement encased in 18K rose gold, with a sapphire crystal face that reveals the intricate mechanics within.',
    specs: { Movement: 'Swiss Automatic', Case: '18K Rose Gold', 'Water Resistance': '100m', Crystal: 'Sapphire' },
    featured: true,
    trending: true,
  },
  {
    id: 2,
    name: 'Velvet Oxford Elite',
    brand: 'NOIR Atelier',
    category: 'Designer Shoes',
    price: 1890,
    rating: 4.8,
    reviews: 94,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1603487744691-8a7e5e7b9b8e?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=1200&q=80',
      'https://images.unsplash.com/photo-1603487744691-8a7e5e7b9b8e?w=1200&q=80',
      'https://images.unsplash.com/photo-1614252230536-56c4a3eb5e8f?w=1200&q=80',
    ],
    description: 'Handcrafted Italian leather oxford shoes with a velvet finish. Each pair is meticulously stitched by master artisans in Florence.',
    specs: { Material: 'Italian Calf Leather', Sole: 'Leather & Rubber', Origin: 'Florence, Italy', Fit: 'True to Size' },
    featured: true,
    trending: false,
  },
  {
    id: 3,
    name: 'Signature Bifold',
    brand: 'NOIR Atelier',
    category: 'Premium Wallets',
    price: 890,
    rating: 4.7,
    reviews: 67,
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1627123424574-724758594e93?w=1200&q=80',
      'https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=1200&q=80',
    ],
    description: 'Minimalist elegance in full-grain leather. The Signature Bifold features RFID protection and a slim profile that fits seamlessly in any pocket.',
    specs: { Material: 'Full-Grain Leather', Slots: '8 Card Slots', Protection: 'RFID Blocking', Color: 'Noir Black' },
    featured: false,
    trending: true,
  },
  {
    id: 4,
    name: 'Élixir Noir',
    brand: 'NOIR Atelier',
    category: 'Perfumes',
    price: 420,
    rating: 4.9,
    reviews: 203,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1541643600914-78b084683601?w=1200&q=80',
      'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=1200&q=80',
    ],
    description: 'An intoxicating blend of oud, amber, and black rose. Élixir Noir is a unisex fragrance that captures the essence of midnight luxury.',
    specs: { Volume: '100ml EDP', Notes: 'Oud, Amber, Black Rose', Longevity: '12+ Hours', Concentration: 'Eau de Parfum' },
    featured: true,
    trending: true,
  },
  {
    id: 5,
    name: 'Cashmere Overcoat',
    brand: 'NOIR Atelier',
    category: 'Jackets',
    price: 3200,
    rating: 4.8,
    reviews: 56,
    image: 'https://images.unsplash.com/photo-1539533018447-63fcce267801?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1539533018447-63fcce267801?w=1200&q=80',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=1200&q=80',
    ],
    description: 'Double-breasted cashmere overcoat with peak lapels. Tailored in London with the finest Mongolian cashmere for unparalleled warmth and drape.',
    specs: { Material: '100% Mongolian Cashmere', Fit: 'Slim Tailored', Lining: 'Silk', Origin: 'London' },
    featured: true,
    trending: false,
  },
  {
    id: 6,
    name: 'Savile Row Suit',
    brand: 'NOIR Atelier',
    category: 'Suits',
    price: 4500,
    rating: 5.0,
    reviews: 42,
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=1200&q=80',
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1200&q=80',
    ],
    description: 'Bespoke three-piece suit in Super 150s wool. Hand-finished with working button cuffs and a half-canvas construction for the perfect silhouette.',
    specs: { Fabric: 'Super 150s Wool', Construction: 'Half Canvas', Buttons: 'Horn', Origin: 'Savile Row' },
    featured: true,
    trending: false,
  },
  {
    id: 7,
    name: 'Silk Essential Tee',
    brand: 'NOIR Atelier',
    category: 'T-Shirts',
    price: 380,
    rating: 4.6,
    reviews: 89,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1200&q=80',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=1200&q=80',
    ],
    description: 'Pure silk jersey t-shirt with a relaxed fit. The ultimate luxury basic — soft, breathable, and effortlessly refined.',
    specs: { Material: '100% Silk Jersey', Fit: 'Relaxed', Weight: '180gsm', Care: 'Dry Clean Only' },
    featured: false,
    trending: true,
  },
  {
    id: 8,
    name: 'Gold Link Bracelet',
    brand: 'NOIR Atelier',
    category: 'Accessories',
    price: 2100,
    rating: 4.8,
    reviews: 73,
    image: 'https://images.unsplash.com/photo-1611591437281-460bfac2470c?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1611591437281-460bfac2470c?w=1200&q=80',
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1200&q=80',
    ],
    description: '18K gold link bracelet with a signature clasp. A timeless piece that transitions seamlessly from day to evening.',
    specs: { Material: '18K Yellow Gold', Length: '20cm', Clasp: 'Signature Lock', Weight: '42g' },
    featured: false,
    trending: false,
  },
  {
    id: 9,
    name: 'Aviator Noir',
    brand: 'NOIR Atelier',
    category: 'Sunglasses',
    price: 650,
    rating: 4.7,
    reviews: 112,
    image: 'https://images.unsplash.com/photo-1572635196233-14b4f7bab7a8?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1572635196233-14b4f7bab7a8?w=1200&q=80',
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=1200&q=80',
    ],
    description: 'Titanium aviator sunglasses with polarized lenses and 24K gold-plated accents. UV400 protection with anti-reflective coating.',
    specs: { Frame: 'Titanium', Lenses: 'Polarized', Protection: 'UV400', Finish: '24K Gold Plated' },
    featured: true,
    trending: true,
  },
  {
    id: 10,
    name: 'Quilted Icon Bag',
    brand: 'NOIR Atelier',
    category: 'Handbags',
    price: 5800,
    rating: 4.9,
    reviews: 156,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=1200&q=80',
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=1200&q=80',
    ],
    description: 'Iconic quilted lambskin handbag with chain strap. Hand-stitched in Paris with a magnetic closure and silk-lined interior.',
    specs: { Material: 'Quilted Lambskin', Hardware: 'Gold-Tone', Lining: 'Silk', Origin: 'Paris' },
    featured: true,
    trending: true,
  },
  {
    id: 11,
    name: 'Tourbillon Master',
    brand: 'NOIR Atelier',
    category: 'Luxury Watches',
    price: 28900,
    rating: 5.0,
    reviews: 34,
    image: 'https://images.unsplash.com/photo-1547996160-81dfa6352040?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1547996160-81dfa6352040?w=1200&q=80',
      'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=1200&q=80',
    ],
    description: 'The pinnacle of watchmaking. A flying tourbillon with a skeleton dial, housed in platinum with a crocodile leather strap.',
    specs: { Movement: 'Flying Tourbillon', Case: 'Platinum', 'Power Reserve': '72 Hours', Strap: 'Crocodile Leather' },
    featured: true,
    trending: false,
  },
  {
    id: 12,
    name: 'Suede Chelsea Boot',
    brand: 'NOIR Atelier',
    category: 'Designer Shoes',
    price: 1450,
    rating: 4.8,
    reviews: 78,
    image: 'https://images.unsplash.com/photo-1603487744691-8a7e5e7b9b8e?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1614252230536-56c4a3eb5e8f?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1603487744691-8a7e5e7b9b8e?w=1200&q=80',
      'https://images.unsplash.com/photo-1614252230536-56c4a3eb5e8f?w=1200&q=80',
    ],
    description: 'Classic Chelsea boot in premium suede with elastic side panels. Goodyear welted for durability and timeless style.',
    specs: { Material: 'Premium Suede', Construction: 'Goodyear Welted', Sole: 'Leather', Color: 'Midnight Blue' },
    featured: false,
    trending: true,
  },
];

const HERO_SLIDES = [
  {
    title: 'Luxury Watches',
    subtitle: 'Timeless Precision',
    cta: 'Explore Collection',
    link: 'shop.html?category=Luxury+Watches',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1920&q=85',
  },
  {
    title: "Men's Premium",
    subtitle: 'Autumn Winter 2026',
    cta: 'Discover More',
    link: 'shop.html?category=Suits',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1920&q=85',
  },
  {
    title: 'Designer Accessories',
    subtitle: 'Curated Excellence',
    cta: 'Shop Now',
    link: 'shop.html?category=Accessories',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfac2470c?w=1920&q=85',
  },
  {
    title: 'Luxury Perfumes',
    subtitle: 'Scent of Elegance',
    cta: 'View Collection',
    link: 'shop.html?category=Perfumes',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=1920&q=85',
  },
];

const TESTIMONIALS = [
  { name: 'Alexandra Chen', role: 'Fashion Editor, Vogue', text: 'NOIR ATELIER redefines what luxury e-commerce can be. Every piece feels like a work of art.' },
  { name: 'Marcus Laurent', role: 'Creative Director', text: 'The attention to detail is extraordinary. From packaging to product, everything screams exclusivity.' },
  { name: 'Isabella Rossi', role: 'Luxury Consultant', text: 'Finally, an online experience that matches the quality of the products. Absolutely stunning.' },
];

const FASHION_STORIES = [
  { title: 'The Art of Tailoring', image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80', link: 'shop.html?category=Suits' },
  { title: 'Midnight in Milan', image: 'https://images.unsplash.com/photo-1483985988355-763728e9e0a6?w=800&q=80', link: 'shop.html' },
  { title: 'Horological Heritage', image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80', link: 'shop.html?category=Luxury+Watches' },
];

const INSTAGRAM_GALLERY = [
  'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80',
  'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80',
  'https://images.unsplash.com/photo-1483985988355-763728e9e0a6?w=600&q=80',
  'https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&q=80',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80',
];

function formatPrice(price) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(price);
}

function getProductById(id) {
  return PRODUCTS.find((p) => p.id === Number(id));
}

function getProductsByCategory(category) {
  return PRODUCTS.filter((p) => p.category === category);
}

function getFeaturedProducts() {
  return PRODUCTS.filter((p) => p.featured);
}

function getTrendingProducts() {
  return PRODUCTS.filter((p) => p.trending);
}

function searchProducts(query) {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
  );
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let html = '';
  for (let i = 0; i < full; i++) html += '<span class="text-luxury-gold">★</span>';
  if (half) html += '<span class="text-luxury-gold opacity-60">★</span>';
  for (let i = full + (half ? 1 : 0); i < 5; i++) html += '<span class="text-gray-600">★</span>';
  return html;
}
