import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(express.json());

// Setup local JSON files for mock database storage
const INQUIRIES_FILE = path.join(__dirname, 'inquiries.json');
const SUBSCRIBERS_FILE = path.join(__dirname, 'subscribers.json');
const PRODUCTS_FILE = path.join(__dirname, 'products.json');

const defaultProductsData = {
  categories: {
    Spices: { icon: 'Flame', subcategories: ['Turmeric', 'Red Chilli', 'Black Pepper', 'Cardamom', 'Cumin'] },
    Vegetables: { icon: 'Leaf', subcategories: ['Onion', 'Tomato', 'Potato', 'Garlic', 'Ginger'] },
    Fruits: { icon: 'Apple', subcategories: ['Mango', 'Banana', 'Grapes', 'Pomegranate'] },
    Grains: { icon: 'Wheat', subcategories: ['Basmati Rice', 'Wheat Flour', 'Maize', 'Millet'] },
    Others: { icon: 'Package', subcategories: ['General Cargo', 'Handicrafts', 'Industrial Parts'] }
  },
  products: [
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
  ]
};

const initFile = (filePath, initialData = []) => {
  if (!fs.existsSync(filePath)) {
    try {
      fs.writeFileSync(filePath, JSON.stringify(initialData, null, 2), 'utf8');
      console.log(`Created file storage at ${filePath}`);
    } catch (error) {
      console.error(`Error initializing file ${filePath}:`, error);
    }
  }
};

// Initialize file databases
initFile(INQUIRIES_FILE);
initFile(SUBSCRIBERS_FILE);
initFile(PRODUCTS_FILE, defaultProductsData);

// Helper functions for reading/writing data
const readJSONFile = (filePath) => {
  try {
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error reading ${filePath}:`, error);
    return [];
  }
};

const writeJSONFile = (filePath, data) => {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error(`Error writing to ${filePath}:`, error);
    return false;
  }
};

// --- Endpoints ---

// Admin Authentication & Credentials (stored securely on backend)
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'adminprajwal@logistic.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Darekar@123';

app.post('/api/admin/login', (req, res) => {
  const { email, password } = req.body;
  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    res.status(200).json({ success: true });
  } else {
    res.status(401).json({ error: 'Access Denied: Invalid administrator credentials.' });
  }
});

app.get('/api/admin/credentials', (req, res) => {
  res.status(200).json({
    email: ADMIN_EMAIL,
    password: ADMIN_PASSWORD
  });
});

// 1. Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Darekar Transport Services API is running.' });
});

// 2. Submit Inquiry
app.post('/api/inquiries', (req, res) => {
  try {
    const { name, email, country, productName, quantity, type, message } = req.body;

    if (!name || !email || !country || !productName || !quantity || !type) {
      return res.status(400).json({ error: 'Please provide all required fields.' });
    }

    const newInquiry = {
      id: `inq_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      name,
      email,
      country,
      productName,
      quantity,
      type, // 'import' or 'export'
      message: message || '',
      createdAt: new Date().toISOString()
    };

    const inquiries = readJSONFile(INQUIRIES_FILE);
    inquiries.push(newInquiry);
    
    if (writeJSONFile(INQUIRIES_FILE, inquiries)) {
      console.log(`New inquiry saved: ${newInquiry.id} from ${name}`);
      res.status(201).json({
        success: true,
        message: 'Inquiry submitted successfully!',
        data: newInquiry
      });
    } else {
      res.status(500).json({ error: 'Failed to write inquiry data.' });
    }
  } catch (error) {
    console.error('Error handling inquiry submission:', error);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// 3. Get Inquiries (Admin)
app.get('/api/inquiries', (req, res) => {
  try {
    const inquiries = readJSONFile(INQUIRIES_FILE);
    // Return newest inquiries first
    const sortedInquiries = [...inquiries].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.status(200).json(sortedInquiries);
  } catch (error) {
    console.error('Error fetching inquiries:', error);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// 4. Submit Newsletter Subscription
app.post('/api/newsletter', (req, res) => {
  try {
    const { email } = req.body;

    if (!email || !email.includes('@')) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }

    const subscribers = readJSONFile(SUBSCRIBERS_FILE);

    if (subscribers.some(sub => sub.email.toLowerCase() === email.toLowerCase())) {
      return res.status(400).json({ error: 'This email is already subscribed to our newsletter.' });
    }

    const newSubscriber = {
      email: email.toLowerCase(),
      subscribedAt: new Date().toISOString()
    };

    subscribers.push(newSubscriber);

    if (writeJSONFile(SUBSCRIBERS_FILE, subscribers)) {
      console.log(`New newsletter subscriber: ${email}`);
      res.status(200).json({
        success: true,
        message: 'Thank you for subscribing to our newsletter!'
      });
    } else {
      res.status(500).json({ error: 'Failed to save subscription.' });
    }
  } catch (error) {
    console.error('Error handling newsletter subscription:', error);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// 5. Get Subscribers (Admin)
app.get('/api/subscribers', (req, res) => {
  try {
    const subscribers = readJSONFile(SUBSCRIBERS_FILE);
    res.status(200).json(subscribers);
  } catch (error) {
    console.error('Error fetching subscribers:', error);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// 6. Get Products (Catalog & Admin)
app.get('/api/products', (req, res) => {
  try {
    const productsData = readJSONFile(PRODUCTS_FILE);
    res.status(200).json(productsData);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// 7. Add Product (Admin Backend Section)
app.post('/api/products', (req, res) => {
  try {
    const { name, category, subcategory, description, image, type, origin, countries, featured } = req.body;
    
    if (!name || !category || !subcategory || !description || !image || !type || !origin || !countries) {
      return res.status(400).json({ error: 'Please provide all required product fields.' });
    }

    const productsData = readJSONFile(PRODUCTS_FILE);
    
    const newProduct = {
      id: `prod_${Date.now()}`,
      name,
      category,
      subcategory,
      description,
      image,
      type,
      origin,
      countries: Array.isArray(countries) ? countries : countries.split(',').map(c => c.trim()),
      featured: !!featured
    };

    // Ensure category structure exists in database
    if (!productsData.categories) {
      productsData.categories = {};
    }
    if (!productsData.categories[category]) {
      productsData.categories[category] = {
        icon: 'Package',
        subcategories: [subcategory]
      };
    } else if (!productsData.categories[category].subcategories.includes(subcategory)) {
      productsData.categories[category].subcategories.push(subcategory);
    }

    productsData.products.push(newProduct);
    
    if (writeJSONFile(PRODUCTS_FILE, productsData)) {
      res.status(201).json({ success: true, product: newProduct });
    } else {
      res.status(500).json({ error: 'Failed to save product.' });
    }
  } catch (error) {
    console.error('Error adding product:', error);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// 8. Delete Product (Admin Backend Section)
app.delete('/api/products/:id', (req, res) => {
  try {
    const { id } = req.params;
    const productsData = readJSONFile(PRODUCTS_FILE);
    
    const initialLength = productsData.products.length;
    productsData.products = productsData.products.filter(p => p.id !== id);
    
    if (productsData.products.length === initialLength) {
      return res.status(404).json({ error: 'Product not found.' });
    }

    if (writeJSONFile(PRODUCTS_FILE, productsData)) {
      res.status(200).json({ success: true });
    } else {
      res.status(500).json({ error: 'Failed to delete product.' });
    }
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// 9. Edit Product (Admin Backend Section)
app.put('/api/products/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { name, category, subcategory, description, image, type, origin, countries, featured } = req.body;

    if (!name || !category || !subcategory || !description || !image || !type || !origin || !countries) {
      return res.status(400).json({ error: 'Please provide all required product fields.' });
    }

    const productsData = readJSONFile(PRODUCTS_FILE);
    const productIndex = productsData.products.findIndex(p => p.id === id);

    if (productIndex === -1) {
      return res.status(404).json({ error: 'Product not found.' });
    }

    // Update the product fields
    productsData.products[productIndex] = {
      ...productsData.products[productIndex],
      name,
      category,
      subcategory,
      description,
      image,
      type,
      origin,
      countries: Array.isArray(countries) ? countries : countries.split(',').map(c => c.trim()),
      featured: !!featured
    };

    // Ensure category structure exists in database
    if (!productsData.categories) {
      productsData.categories = {};
    }
    if (!productsData.categories[category]) {
      productsData.categories[category] = {
        icon: 'Package',
        subcategories: [subcategory]
      };
    } else if (!productsData.categories[category].subcategories.includes(subcategory)) {
      productsData.categories[category].subcategories.push(subcategory);
    }

    if (writeJSONFile(PRODUCTS_FILE, productsData)) {
      res.status(200).json({ success: true, product: productsData.products[productIndex] });
    } else {
      res.status(500).json({ error: 'Failed to update product.' });
    }
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
