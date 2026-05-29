import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import CategoryFilter from './components/CategoryFilter';
import FeaturedProducts from './components/FeaturedProducts';
import GlobalShipping from './components/GlobalShipping';
import WhyChooseUs from './components/WhyChooseUs';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import AdminDashboard from './components/AdminDashboard';
import LoginModal from './components/LoginModal';
import { HelpCircle, Package, ArrowRight, AlertCircle } from 'lucide-react';
import { PRODUCTS as STATIC_PRODUCTS, PRODUCT_CATEGORIES as STATIC_PRODUCT_CATEGORIES } from './data/products';
import { subscribeProducts } from './services/firestore';

// Helper to build dynamic category list with subcategories
const buildCategoriesFromProducts = (productsList) => {
  const base = {
    Spices: { icon: 'Flame', subcategories: [] },
    Vegetables: { icon: 'Leaf', subcategories: [] },
    Fruits: { icon: 'Apple', subcategories: [] },
    Grains: { icon: 'Wheat', subcategories: [] },
    Others: { icon: 'Package', subcategories: [] }
  };

  productsList.forEach(product => {
    const cat = product.category || 'Others';
    // Case-insensitive matching to group products correctly
    let matchedKey = Object.keys(base).find(k => k.toLowerCase() === cat.toLowerCase());
    if (!matchedKey) {
      matchedKey = 'Others';
    }

    if (product.subcategory && product.subcategory.trim()) {
      const sub = product.subcategory.trim();
      if (!base[matchedKey].subcategories.includes(sub)) {
        base[matchedKey].subcategories.push(sub);
      }
    }
  });

  return base;
};

export default function App() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(sessionStorage.getItem('admin_auth') === 'true');
  const [showAdminBtn, setShowAdminBtn] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [view, setView] = useState('home'); // 'home' or 'admin'
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeSubcategory, setActiveSubcategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('All'); // 'All', 'Export', 'Import'
  const [selectedInquiryProduct, setSelectedInquiryProduct] = useState('');
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(STATIC_PRODUCT_CATEGORIES);
  const [productsLoading, setProductsLoading] = useState(true);
  const [productsError, setProductsError] = useState(null);

  useEffect(() => {
    const unsubscribe = subscribeProducts(
      (productsList) => {
        setProducts(productsList);
        setCategories(buildCategoriesFromProducts(productsList));
        setProductsLoading(false);
        setProductsError(null);
      },
      (error) => {
        console.error('Firestore subscription error, falling back to static data:', error);
        setProducts(STATIC_PRODUCTS);
        setCategories(buildCategoriesFromProducts(STATIC_PRODUCTS));
        setProductsLoading(false);
        setProductsError('Unable to connect to live database. Displaying offline product catalog.');
      }
    );
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (theme === 'light') {
      document.body.classList.add('light-theme');
      document.body.classList.remove('dark-theme');
    } else {
      document.body.classList.add('dark-theme');
      document.body.classList.remove('light-theme');
    }
  }, [theme]);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
  };

  // Handle direct navigation to pages or anchor scrolls
  const handleNavigate = (sectionId) => {
    if (sectionId === 'admin') {
      setView('admin');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setView('home');
      // If we are at admin panel, let layout render first then scroll
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 100);
    }
  };

  // When a user selects a category from navbar/mega-menu
  const handleSelectCategory = (category, subcategory = 'All') => {
    setView('home');
    setActiveCategory(category);
    setActiveSubcategory(subcategory);
    
    // Scroll down to the products section
    setTimeout(() => {
      const element = document.getElementById('products-section');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 150);
  };

  // Handle search queries from navbar
  const handleNavbarSearch = (query) => {
    setView('home');
    setSearchQuery(query);
    
    // Scroll down to products
    setTimeout(() => {
      const element = document.getElementById('products-section');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 150);
  };

  // Pre-fill contact form from product request buttons
  const handleInquirySelect = (productName) => {
    setSelectedInquiryProduct(productName);
    // State effect inside ContactForm handles scrolling to #contact automatically
  };

  return (
    <div className={`theme-${theme} ${theme === 'light' ? 'light-theme bg-[#F8FAFC]' : 'bg-[#000915]'} min-h-screen flex flex-col justify-between font-sans antialiased selection:bg-gold selection:text-primary`}>
      {/* Sticky Top Header Navigation */}
      <Navbar 
        theme={theme}
        onToggleTheme={toggleTheme}
        onSearch={handleNavbarSearch} 
        onSelectCategory={handleSelectCategory}
        onNavigate={handleNavigate}
        isAdminAuthenticated={isAdminAuthenticated}
        showAdminBtn={showAdminBtn}
        onOpenLoginModal={() => {
          setShowAdminBtn(true);
          setIsLoginModalOpen(true);
        }}
        categories={categories}
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        {view === 'admin' ? (
          <AdminDashboard 
            isAuthenticated={isAdminAuthenticated}
            products={products}
            categories={categories}
            onRefreshProducts={() => {}}
            onLoginSuccess={() => {
              sessionStorage.setItem('admin_auth', 'true');
              setIsAdminAuthenticated(true);
              setShowAdminBtn(true);
            }}
            onSignOut={() => {
              sessionStorage.removeItem('admin_auth');
              setIsAdminAuthenticated(false);
              setShowAdminBtn(false);
            }}
          />
        ) : (
          <>
            {/* 1. Hero Section */}
            <Hero onNavigate={handleNavigate} />

            {/* 2. About Company Section */}
            <About />

            {/* 3. Services Section */}
            <Services onNavigate={handleNavigate} />

            {/* 4. Products Marketplace Section (CategoryFilter + FeaturedProducts combined grid) */}
            <section id="products-section" className="py-24 bg-slate-950 relative">
              <div className="max-w-7xl mx-auto px-6">
                
                {/* Product Section Title */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                  <span className="text-xs uppercase tracking-widest text-gold font-bold">Trade Marketplace</span>
                  <h2 className="text-3xl md:text-4xl font-bold font-serif text-white mt-2 leading-tight">
                    Commodities Catalog
                  </h2>
                  <div className="w-16 h-1 bg-gold mx-auto mt-3 rounded" />
                  <p className="text-xs sm:text-sm text-slate-400 font-sans mt-4 font-light leading-relaxed">
                    Browse our supply chain inventory. We coordinate full documentation, packaging safety parameters, and export logistics for all listed merchandise.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Category Selection Panel (Col-4) */}
                  <div className="lg:col-span-4 lg:sticky lg:top-24">
                    <CategoryFilter 
                      activeCategory={activeCategory}
                      activeSubcategory={activeSubcategory}
                      onSelectCategory={(cat) => { setActiveCategory(cat); setActiveSubcategory('All'); }}
                      onSelectSubcategory={setActiveSubcategory}
                      searchQuery={searchQuery}
                      onSearchChange={setSearchQuery}
                      filterType={filterType}
                      onFilterTypeChange={setFilterType}
                      categories={categories}
                    />
                  </div>

                  {/* Product Details Grid (Col-8) */}
                  <div className="lg:col-span-8 space-y-6">
                    {productsError && (
                      <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 rounded-xl flex items-center space-x-3 text-xs">
                        <AlertCircle className="w-5 h-5 flex-shrink-0" />
                        <span>{productsError}</span>
                      </div>
                    )}

                    {productsLoading ? (
                      <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                        <div className="animate-spin rounded-full h-10 w-10 border-2 border-t-gold border-white/10 mb-4"></div>
                        <p className="text-xs">Loading live trade catalog...</p>
                      </div>
                    ) : (
                      <FeaturedProducts 
                        activeCategory={activeCategory}
                        activeSubcategory={activeSubcategory}
                        searchQuery={searchQuery}
                        filterType={filterType}
                        onInquirySelect={handleInquirySelect}
                        products={products}
                      />
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* 5. Global Shipping Route Map */}
            <GlobalShipping />

            {/* 6. Why Choose Us Section */}
            <WhyChooseUs />

            {/* 7. Process Timeline Section */}
            <Process />

            {/* 8. Testimonials Section */}
            <Testimonials />

            {/* 9. Contact Inquiry Form */}
            <ContactForm initialProductName={selectedInquiryProduct} />
          </>
        )}
      </main>

      {/* Footer Navigation Panel */}
      <Footer onNavigate={handleNavigate} />

      {/* Floating Action Buttons */}
      <WhatsAppFloat />

      {/* Admin Login Modal */}
      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
        onLoginSuccess={() => {
          setIsAdminAuthenticated(true);
          setShowAdminBtn(true);
          setView('admin');
        }}
      />
    </div>
  );
}
