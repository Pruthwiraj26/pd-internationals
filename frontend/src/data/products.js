export const PRODUCT_CATEGORIES = {
  Spices: {
    icon: 'Flame',
    subcategories: ['Turmeric', 'Red Chilli', 'Black Pepper', 'Cardamom', 'Cumin'],
  },
  Vegetables: {
    icon: 'Leaf',
    subcategories: ['Onion', 'Tomato', 'Potato', 'Garlic', 'Ginger'],
  },
  Fruits: {
    icon: 'Apple',
    subcategories: ['Mango', 'Banana', 'Grapes', 'Pomegranate'],
  },
  Grains: {
    icon: 'Wheat',
    subcategories: ['Basmati Rice', 'Wheat Flour', 'Maize', 'Millet'],
  },
  Others: {
    icon: 'Package',
    subcategories: ['General Cargo', 'Handicrafts', 'Industrial Parts'],
  }
};

export const PRODUCTS = [
  // --- Spices ---
  {
    id: 'prod_turmeric',
    name: 'Organic Turmeric Finger',
    category: 'Spices',
    subcategory: 'Turmeric',
    description: 'High curcumin content double-polished organic turmeric fingers directly from the farms of India.',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80',
    type: 'Export & Import',
    origin: 'India',
    countries: ['UAE', 'USA', 'Germany', 'Singapore'],
    featured: true
  },
  {
    id: 'prod_chilli',
    name: 'Stemless Guntur Red Chilli',
    category: 'Spices',
    subcategory: 'Red Chilli',
    description: 'Premium quality Guntur Red Chilli with deep red color and fiery hot flavor, dried naturally.',
    image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=600&q=80',
    type: 'Export',
    origin: 'India',
    countries: ['China', 'USA', 'Singapore', 'Malaysia'],
    featured: true
  },
  {
    id: 'prod_pepper',
    name: 'Malabar Black Pepper',
    category: 'Spices',
    subcategory: 'Black Pepper',
    description: 'Bold black pepper hand-harvested in the Malabar coast, known for its intense aroma and bold heat.',
    image: 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=600&q=80',
    type: 'Export & Import',
    origin: 'India',
    countries: ['USA', 'UK', 'Australia', 'UAE'],
    featured: true
  },
  {
    id: 'prod_cardamom',
    name: 'Green Cardamom Bold',
    category: 'Spices',
    subcategory: 'Cardamom',
    description: 'Extra bold green cardamom pods with rich essential oil content, graded and sorted.',
    image: 'https://images.unsplash.com/photo-1608686207856-001b95cf60ca?auto=format&fit=crop&w=600&q=80',
    type: 'Export',
    origin: 'India',
    countries: ['UAE', 'Saudi Arabia', 'Kuwait', 'UK'],
    featured: false
  },
  {
    id: 'prod_cumin',
    name: 'Premium Cumin Seeds',
    category: 'Spices',
    subcategory: 'Cumin',
    description: 'Fresh aromatic cumin seeds with minimal moisture and maximum purity.',
    image: 'https://images.unsplash.com/photo-1615485291232-47166a7db9b9?auto=format&fit=crop&w=600&q=80',
    type: 'Export',
    origin: 'India',
    countries: ['USA', 'UAE', 'Singapore'],
    featured: false
  },

  // --- Vegetables ---
  {
    id: 'prod_onion',
    name: 'Fresh Red Onion (Nashik Quality)',
    category: 'Vegetables',
    subcategory: 'Onion',
    description: 'Premium red onions with high shelf-life, sourced directly from Nashik farms, perfect for shipping.',
    image: 'https://images.unsplash.com/photo-1618519764620-7403abdbfee9?auto=format&fit=crop&w=600&q=80',
    type: 'Export',
    origin: 'India',
    countries: ['UAE', 'Singapore', 'Malaysia', 'Bangladesh'],
    featured: true
  },
  {
    id: 'prod_garlic',
    name: 'Organic Grade-A Garlic',
    category: 'Vegetables',
    subcategory: 'Garlic',
    description: 'White single-clove and multi-clove garlic with rich aroma and robust flavor.',
    image: 'https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?auto=format&fit=crop&w=600&q=80',
    type: 'Export & Import',
    origin: 'India',
    countries: ['UAE', 'Australia', 'Canada'],
    featured: true
  },
  {
    id: 'prod_ginger',
    name: 'Fresh Aromatic Ginger',
    category: 'Vegetables',
    subcategory: 'Ginger',
    description: 'Fibrous and juicy fresh ginger roots, cleaned and washed for international freight.',
    image: 'https://images.unsplash.com/photo-1582845512747-e420d1195638?auto=format&fit=crop&w=600&q=80',
    type: 'Export & Import',
    origin: 'India',
    countries: ['UK', 'USA', 'UAE', 'Saudi Arabia'],
    featured: false
  },
  {
    id: 'prod_tomato',
    name: 'Hybrid Salad Tomatoes',
    category: 'Vegetables',
    subcategory: 'Tomato',
    description: 'Firm, red, and round tomatoes harvested at pre-ripe stage to ensure perfect transit state.',
    image: 'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=600&q=80',
    type: 'Export',
    origin: 'India',
    countries: ['UAE', 'Oman', 'Qatar'],
    featured: false
  },

  // --- Fruits ---
  {
    id: 'prod_mango',
    name: 'Premium Alphonso Mangoes',
    category: 'Fruits',
    subcategory: 'Mango',
    description: 'The King of Mangoes. Rich, sweet, and golden yellow fiberless pulp mangoes packed in security-sealed crates.',
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=600&q=80',
    type: 'Export',
    origin: 'India',
    countries: ['USA', 'UK', 'UAE', 'Singapore', 'Australia'],
    featured: true
  },
  {
    id: 'prod_pomegranate',
    name: 'Bhagwa Pomegranate',
    category: 'Fruits',
    subcategory: 'Pomegranate',
    description: 'Bhagwa variety pomegranates with soft seeds, deep red arils, and thick skin ideal for export transport.',
    image: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=600&q=80',
    type: 'Export',
    origin: 'India',
    countries: ['Netherlands', 'UAE', 'UK', 'Saudi Arabia'],
    featured: false
  },
  {
    id: 'prod_grapes',
    name: 'Seedless Green Grapes',
    category: 'Fruits',
    subcategory: 'Grapes',
    description: 'Crispy and sweet seedless green grapes, cold-chain shipped for maximum freshness preservation.',
    image: 'https://images.unsplash.com/photo-1601275868399-45bec4f2cd9e?auto=format&fit=crop&w=600&q=80',
    type: 'Export',
    origin: 'India',
    countries: ['Germany', 'Netherlands', 'UK', 'UAE'],
    featured: false
  },

  // --- Grains ---
  {
    id: 'prod_rice',
    name: 'Premium Basmati Rice (1121 Sella)',
    category: 'Grains',
    subcategory: 'Basmati Rice',
    description: 'Long grain, highly aromatic Basmati rice aged for 2 years. Excellent cooking quality.',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80',
    type: 'Export & Import',
    origin: 'India',
    countries: ['Saudi Arabia', 'UAE', 'USA', 'UK', 'Kuwait'],
    featured: false
  }
];
