import React, { useState, useEffect } from 'react';
import { addProduct, updateProduct, deleteProduct, getInquiries, getSubscribers } from '../services/firestore';
import { 
  Users, 
  Inbox, 
  Send, 
  Download, 
  Search, 
  TrendingUp, 
  RefreshCw, 
  AlertCircle, 
  CheckCircle,
  Clock,
  Package,
  Plus,
  Trash2,
  Globe,
  Tag,
  X,
  Layers,
  Star,
  Pencil,
  Upload
} from 'lucide-react';

export default function AdminDashboard({ isAuthenticated, onLoginSuccess, onSignOut, products = [], categories = {}, onRefreshProducts }) {
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState('inquiries');
  const [inquiries, setInquiries] = useState([]);
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [editingProductId, setEditingProductId] = useState(null);
  const [adminCategoryFilter, setAdminCategoryFilter] = useState('All');

  // Add Product Form States
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState('');
  const [formNewCategory, setFormNewCategory] = useState('');
  const [formSubcategory, setFormSubcategory] = useState('');
  const [formNewSubcategory, setFormNewSubcategory] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formImage, setFormImage] = useState('');
  const [formType, setFormType] = useState('Export');
  const [formOrigin, setFormOrigin] = useState('');
  const [formCountries, setFormCountries] = useState('');
  const [formFeatured, setFormFeatured] = useState(false);
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [imageSource, setImageSource] = useState('url'); // 'url' or 'upload'

  const resetForm = () => {
    setEditingProductId(null);
    setFormName('');
    setFormCategory('');
    setFormNewCategory('');
    setFormSubcategory('');
    setFormNewSubcategory('');
    setFormDescription('');
    setFormImage('');
    setFormType('Export');
    setFormOrigin('');
    setFormCountries('');
    setFormFeatured(false);
    setFormError('');
    setImageSource('url');
  };

  const handleEditProductClick = (product) => {
    setEditingProductId(product.id);
    setFormName(product.name);
    setFormCategory(product.category);
    setFormSubcategory(product.subcategory);
    setFormDescription(product.description);
    setFormImage(product.image);
    setFormType(product.type);
    setFormOrigin(product.origin);
    setFormCountries(Array.isArray(product.countries) ? product.countries.join(', ') : product.countries);
    setFormFeatured(product.featured);
    if (product.image && product.image.startsWith('data:')) {
      setImageSource('upload');
    } else {
      setImageSource('url');
    }
    setIsAddModalOpen(true);
  };

  const compressAndSetImage = (file) => {
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const MAX_WIDTH = 800;
        const MAX_HEIGHT = 800;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        const compressedBase64 = canvas.toDataURL('image/jpeg', 0.85);
        setFormImage(compressedBase64);
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  };

  const handleAddProductSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    
    const finalCategory = formCategory === 'NEW_CATEGORY' ? formNewCategory.trim() : formCategory;
    const finalSubcategory = (formCategory === 'NEW_CATEGORY' || formSubcategory === 'NEW_SUBCATEGORY') 
      ? formNewSubcategory.trim() 
      : formSubcategory;

    if (!finalCategory) {
      setFormError('Please specify a category.');
      return;
    }
    if (!finalSubcategory) {
      setFormError('Please specify a subcategory.');
      return;
    }

    setFormSubmitting(true);
    try {
      const productData = {
        name: formName,
        category: finalCategory,
        subcategory: finalSubcategory,
        description: formDescription,
        image: formImage,
        type: formType,
        origin: formOrigin,
        countries: formCountries,
        featured: formFeatured
      };

      if (editingProductId) {
        await updateProduct(editingProductId, productData);
      } else {
        await addProduct(productData);
      }

      setIsAddModalOpen(false);
      resetForm();
      if (onRefreshProducts) {
        await onRefreshProducts();
      }
    } catch (err) {
      console.error('Error saving product:', err);
      setFormError(err.message || 'Failed to save the product.');
    } finally {
      setFormSubmitting(false);
    }
  };

  const handleDeleteProduct = async (productId, productName) => {
    if (window.confirm(`Are you sure you want to permanently delete "${productName}"? This action cannot be undone.`)) {
      try {
        await deleteProduct(productId);
        if (onRefreshProducts) {
          await onRefreshProducts();
        }
      } catch (err) {
        console.error('Error deleting product:', err);
        alert(err.message || 'Failed to delete the product.');
      }
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginError('');
    
    const cleanEmail = loginEmail.toLowerCase().trim();
    const isPrajwal = cleanEmail === 'adminprajwal@logistic.com' && loginPassword === 'Darekar@123';
    const isStandard = cleanEmail === 'admin@logistic.com' && loginPassword === 'admin123';

    if (isPrajwal || isStandard) {
      if (onLoginSuccess) onLoginSuccess();
    } else {
      setLoginError('Access Denied: Invalid administrator credentials.');
    }
  };

  const handleSignOut = () => {
    if (onSignOut) onSignOut();
    setLoginEmail('');
    setLoginPassword('');
  };

  const fetchAdminData = async () => {
    setLoading(true);
    setError('');
    try {
      const inquiriesData = await getInquiries();
      // Sort inquiries by newest first
      const sortedInquiries = (inquiriesData || []).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setInquiries(sortedInquiries);

      const subscribersData = await getSubscribers();
      // Sort subscribers by newest first
      const sortedSubscribers = (subscribersData || []).sort((a, b) => new Date(b.subscribedAt) - new Date(a.subscribedAt));
      setSubscribers(sortedSubscribers);
    } catch (err) {
      console.error('Error fetching admin data from Firestore:', err);
      setError('Could not establish a connection to Cloud Firestore. Using mock statistics for preview.');
      
      // Load mock items for preview
      setInquiries([
        {
          id: 'inq_mock_1',
          name: 'Ahmed Al-Mansoori',
          email: 'ahmed@al-farooq.ae',
          country: 'UAE',
          productName: 'Fresh Red Onion (Nashik Quality)',
          quantity: '25 Tons',
          type: 'export',
          message: 'Need refrigerated cargo containers for sea shipment.',
          createdAt: new Date(Date.now() - 3600000 * 2).toISOString()
        },
        {
          id: 'inq_mock_2',
          name: 'Sarah Jenkins',
          email: 'sjenkins@globalharvest.co.uk',
          country: 'UK',
          productName: 'Organic Turmeric Finger',
          quantity: '5 Tons',
          type: 'export',
          message: 'Please attach grade specifications and Phytosanitary certificates.',
          createdAt: new Date(Date.now() - 3600000 * 12).toISOString()
        },
        {
          id: 'inq_mock_3',
          name: 'John Doe',
          email: 'johndoe@uselectronics.com',
          country: 'USA',
          productName: 'Universal Fast Chargers (GaN 65W)',
          quantity: '10,000 Units',
          type: 'import',
          message: 'Requesting CIF rates to New York Port.',
          createdAt: new Date(Date.now() - 3600000 * 48).toISOString()
        }
      ]);
      setSubscribers([
        { email: 'procurement@emiratesfood.com', subscribedAt: new Date(Date.now() - 3600000 * 5).toISOString() },
        { email: 'shipping_hq@londoncargo.co.uk', subscribedAt: new Date(Date.now() - 3600000 * 24).toISOString() },
        { email: 'm.tan@nexuslogistics.sg', subscribedAt: new Date(Date.now() - 3600000 * 72).toISOString() }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  // Filter lists based on search term
  const filteredInquiries = inquiries.filter(inq => 
    inq.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    inq.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    inq.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    inq.country.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredSubscribers = subscribers.filter(sub => 
    sub.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredProducts = (products || []).filter(prod => {
    const matchesSearch = prod.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prod.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prod.subcategory.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prod.origin.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = adminCategoryFilter === 'All' || prod.category === adminCategoryFilter;
    
    return matchesSearch && matchesCategory;
  });

  // Statistics calculation
  const totalInquiries = inquiries.length;
  const exportRequests = inquiries.filter(i => i.type === 'export').length;
  const importRequests = inquiries.filter(i => i.type === 'import').length;
  const totalSubscribers = subscribers.length;

  // Export to CSV Function
  const exportToCSV = (dataType) => {
    let dataToExport = [];
    let headers = [];
    let filename = '';

    if (dataType === 'inquiries') {
      dataToExport = inquiries;
      headers = ['ID', 'Name', 'Email', 'Country', 'Product', 'Quantity', 'Type', 'Message', 'Created At'];
      filename = 'inquiries_report.csv';
    } else {
      dataToExport = subscribers;
      headers = ['Email', 'Subscribed At'];
      filename = 'newsletter_subscribers.csv';
    }

    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += headers.join(",") + "\n";

    dataToExport.forEach((item) => {
      let row = [];
      if (dataType === 'inquiries') {
        row = [
          item.id,
          `"${item.name.replace(/"/g, '""')}"`,
          item.email,
          item.country,
          `"${item.productName.replace(/"/g, '""')}"`,
          item.quantity,
          item.type,
          `"${(item.message || '').replace(/"/g, '""').replace(/\n/g, ' ')}"`,
          item.createdAt
        ];
      } else {
        row = [item.email, item.subscribedAt];
      }
      csvContent += row.join(",") + "\n";
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!isAuthenticated) {
    return (
      <section className="py-28 bg-slate-950 min-h-screen flex items-center justify-center text-left">
        <div className="bg-primary/40 border border-white/5 rounded-2xl p-8 max-w-md w-full shadow-2xl space-y-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-gold to-gold-light" />
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-serif font-bold text-white">Admin Authentication</h2>
            <p className="text-xs text-slate-400 font-sans">Enter authorized credentials to access records.</p>
          </div>

          {loginError && (
            <div className="p-3 bg-red-500/10 border border-red-500/35 text-red-400 rounded-lg text-xs flex items-center space-x-2 font-sans">
              <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-400" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLoginSubmit} autoComplete="off" className="space-y-4 font-sans text-xs">
            <div className="space-y-1.5">
              <label className="text-slate-300 font-medium">Administrator Email</label>
              <input
                type="email"
                required
                autoComplete="off"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@logistic.com"
                className="w-full bg-primary-light/40 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-gold/50 focus:bg-primary-light transition-all"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-slate-300 font-medium">Secure Password</label>
              <input
                type="password"
                required
                autoComplete="new-password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-primary-light/40 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-gold/50 focus:bg-primary-light transition-all"
              />
            </div>

            <button
              type="submit"
              className="w-full btn-gold py-3 text-xs font-bold"
            >
              Authenticate Portal
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="py-28 bg-slate-950 min-h-screen text-left">
      <div className="max-w-7xl mx-auto px-6 space-y-8">
        
        {/* Header section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-6">
          <div>
            <h1 className="text-3xl font-serif font-bold text-white">Back-Office Lead Panel</h1>
            <p className="text-xs text-slate-400 font-sans mt-1">Monitor inbound customer inquiries, track trade requests, and compile newsletter databases.</p>
          </div>
          
          <div className="flex items-center space-x-3 w-full md:w-auto">
            <button
              onClick={fetchAdminData}
              disabled={loading}
              className="bg-primary hover:bg-white/5 text-slate-300 hover:text-white border border-white/10 px-4 py-2 rounded-lg text-xs font-semibold flex items-center space-x-2 transition-all disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh Feeds</span>
            </button>

            <button
              onClick={handleSignOut}
              className="bg-red-950/20 hover:bg-red-950/40 text-red-400 border border-red-900/30 hover:border-red-500/50 px-4 py-2 rounded-lg text-xs font-semibold transition-all"
            >
              Sign Out
            </button>
          </div>
        </div>

        {/* Warning Indicator */}
        {error && (
          <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 rounded-xl flex items-start space-x-3 text-xs">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span className="font-sans leading-relaxed">{error}</span>
          </div>
        )}

        {/* Analytics Statistics Panel */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-primary/40 border border-white/5 rounded-2xl p-5 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest font-sans">Total inquiries</span>
              <h3 className="text-2xl font-bold font-serif text-white">{totalInquiries}</h3>
            </div>
            <div className="bg-blue-500/10 p-3 rounded-lg text-blue-400">
              <Inbox className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-primary/40 border border-white/5 rounded-2xl p-5 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest font-sans">Exports Requests</span>
              <h3 className="text-2xl font-bold font-serif text-gold glow-gold">{exportRequests}</h3>
            </div>
            <div className="bg-gold/10 p-3 rounded-lg text-gold">
              <TrendingUp className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-primary/40 border border-white/5 rounded-2xl p-5 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest font-sans">Imports Requests</span>
              <h3 className="text-2xl font-bold font-serif text-white">{importRequests}</h3>
            </div>
            <div className="bg-purple-500/10 p-3 rounded-lg text-purple-400">
              <Send className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-primary/40 border border-white/5 rounded-2xl p-5 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest font-sans">Subscribers</span>
              <h3 className="text-2xl font-bold font-serif text-white">{totalSubscribers}</h3>
            </div>
            <div className="bg-green-500/10 p-3 rounded-lg text-green-400">
              <Users className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Filters and Tab Navigation */}
        <div className="bg-primary/40 border border-white/5 rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-4 font-sans text-xs">
          {/* Tab buttons */}
          <div className="flex bg-primary-dark/80 p-1 border border-white/5 rounded-xl w-full md:w-fit">
            <button
              onClick={() => { setActiveTab('inquiries'); setSearchTerm(''); }}
              className={`flex-1 md:flex-none px-4 py-2 rounded-lg font-semibold transition-all flex items-center justify-center space-x-2 ${
                activeTab === 'inquiries' 
                  ? 'bg-gold text-primary' 
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Inbox className="w-3.5 h-3.5" />
              <span>Inquiries ({filteredInquiries.length})</span>
            </button>
            
            <button
              onClick={() => { setActiveTab('subscribers'); setSearchTerm(''); }}
              className={`flex-1 md:flex-none px-4 py-2 rounded-lg font-semibold transition-all flex items-center justify-center space-x-2 ${
                activeTab === 'subscribers' 
                  ? 'bg-gold text-primary' 
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Subscribers ({filteredSubscribers.length})</span>
            </button>

            <button
              onClick={() => { setActiveTab('products'); setSearchTerm(''); }}
              className={`flex-1 md:flex-none px-4 py-2 rounded-lg font-semibold transition-all flex items-center justify-center space-x-2 ${
                activeTab === 'products' 
                  ? 'bg-gold text-primary' 
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Package className="w-3.5 h-3.5" />
              <span>Backend Section ({filteredProducts.length})</span>
            </button>
          </div>

          {/* Search and Action */}
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            {/* Table Search */}
            <div className="relative w-full sm:w-64">
              <input
                type="text"
                placeholder={
                  activeTab === 'inquiries' 
                    ? "Search leads..." 
                    : activeTab === 'subscribers' 
                      ? "Search emails..." 
                      : "Search products..."
                }
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-primary-light/50 border border-white/10 rounded-xl py-2 pl-3 pr-8 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-gold/50 w-full"
              />
              <Search className="absolute right-2.5 top-2.5 text-slate-400 w-3.5 h-3.5" />
            </div>

            {/* Category Filter for products */}
            {activeTab === 'products' && (
              <select
                value={adminCategoryFilter}
                onChange={(e) => setAdminCategoryFilter(e.target.value)}
                className="bg-primary-light/50 border border-white/10 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-gold/50 cursor-pointer w-full sm:w-auto font-sans text-left"
              >
                <option value="All">All Categories</option>
                {Object.keys(categories || {}).map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            )}

            {/* CSV Exporter / Add Product Button */}
            {activeTab === 'products' ? (
              <button
                onClick={() => setIsAddModalOpen(true)}
                className="bg-gold hover:bg-gold-light text-primary border-0 py-2 px-4 rounded-xl font-bold flex items-center justify-center space-x-1.5 transition-all w-full sm:w-auto flex-shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Product</span>
              </button>
            ) : (
              <button
                onClick={() => exportToCSV(activeTab)}
                className="bg-gold hover:bg-gold-light text-primary border-0 py-2 px-4 rounded-xl font-bold flex items-center justify-center space-x-1.5 transition-all w-full sm:w-auto"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export CSV</span>
              </button>
            )}
          </div>
        </div>

        {/* Data Grid Table */}
        <div className="bg-primary/20 border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
          {activeTab === 'inquiries' ? (
            <div className="overflow-x-auto">
              <table className="w-full font-sans text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-primary border-b border-white/5 text-slate-300 font-bold uppercase tracking-wider text-[9px]">
                    <th className="p-4">Customer Details</th>
                    <th className="p-4">Commodity / Quantity</th>
                    <th className="p-4">Route Type</th>
                    <th className="p-4">Message / Requirements</th>
                    <th className="p-4">Logged Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredInquiries.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="p-12 text-center text-slate-400">
                        <Clock className="w-8 h-8 mx-auto text-slate-600 mb-2" />
                        No inquiries matches.
                      </td>
                    </tr>
                  ) : (
                    filteredInquiries.map((inq) => (
                      <tr key={inq.id} className="hover:bg-white/5 transition-colors text-slate-300">
                        <td className="p-4 space-y-1">
                          <p className="font-bold text-white text-sm">{inq.name}</p>
                          <p className="text-[11px] text-slate-400">{inq.email}</p>
                          <p className="text-[10px] bg-white/5 border border-white/5 rounded px-1.5 py-0.5 w-fit font-semibold text-slate-300 mt-1">Country: {inq.country}</p>
                        </td>
                        <td className="p-4 space-y-1">
                          <p className="font-semibold text-white">{inq.productName}</p>
                          <p className="text-slate-400">Qty: {inq.quantity}</p>
                        </td>
                        <td className="p-4">
                          <span className={`text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full ${
                            inq.type === 'export' 
                              ? 'bg-gold/15 text-gold border border-gold/30' 
                              : 'bg-blue-500/15 text-blue-400 border border-blue-500/30'
                          }`}>
                            {inq.type}
                          </span>
                        </td>
                        <td className="p-4 max-w-xs truncate font-light" title={inq.message}>
                          {inq.message || 'N/A'}
                        </td>
                        <td className="p-4 text-slate-400 text-[10px]">
                          {new Date(inq.createdAt).toLocaleString()}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          ) : activeTab === 'subscribers' ? (
            <div className="overflow-x-auto">
              <table className="w-full font-sans text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-primary border-b border-white/5 text-slate-300 font-bold uppercase tracking-wider text-[9px]">
                    <th className="p-4">Subscriber Email</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Subscribed At</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredSubscribers.length === 0 ? (
                    <tr>
                      <td colSpan="3" className="p-12 text-center text-slate-400">
                        <Clock className="w-8 h-8 mx-auto text-slate-600 mb-2" />
                        No subscribers matches.
                      </td>
                    </tr>
                  ) : (
                    filteredSubscribers.map((sub, i) => (
                      <tr key={i} className="hover:bg-white/5 transition-colors text-slate-300">
                        <td className="p-4 font-bold text-white text-sm">
                          {sub.email}
                        </td>
                        <td className="p-4">
                          <span className="text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full bg-green-500/10 text-green-400 border border-green-500/30 flex items-center space-x-1.5 w-fit">
                            <CheckCircle className="w-3 h-3" />
                            <span>Active</span>
                          </span>
                        </td>
                        <td className="p-4 text-slate-400 text-[10px]">
                          {new Date(sub.subscribedAt).toLocaleString()}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full font-sans text-xs text-left border-collapse border-spacing-0">
                <thead>
                  <tr className="bg-primary border-b border-white/5 text-slate-300 font-bold uppercase tracking-wider text-[9px]">
                    <th className="p-4">Product Details</th>
                    <th className="p-4">Category / Subcategory</th>
                    <th className="p-4">Trade Type</th>
                    <th className="p-4">Origin & Transit</th>
                    <th className="p-4">Featured</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredProducts.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="p-12 text-center text-slate-400">
                        <Clock className="w-8 h-8 mx-auto text-slate-600 mb-2" />
                        No products found.
                      </td>
                    </tr>
                  ) : (
                    filteredProducts.map((prod) => (
                      <tr key={prod.id} className="hover:bg-white/5 transition-colors text-slate-300">
                        <td className="p-4">
                          <div className="flex items-center space-x-3">
                            <img 
                              src={prod.image} 
                              alt={prod.name} 
                              className="w-10 h-10 object-cover rounded-lg border border-white/10 flex-shrink-0" 
                              onError={(e) => { e.target.style.display = 'none'; }}
                            />
                            <div>
                              <p className="font-bold text-white text-sm leading-tight">{prod.name}</p>
                              <p className="text-[11px] text-slate-400 line-clamp-1 max-w-xs mt-0.5">{prod.description}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 space-y-1">
                          <p className="font-semibold text-white">{prod.category}</p>
                          <p className="text-slate-400">{prod.subcategory}</p>
                        </td>
                        <td className="p-4">
                          <span className={`text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full ${
                            prod.type.includes('Export') 
                              ? 'bg-gold/15 text-gold border border-gold/30' 
                              : 'bg-blue-500/15 text-blue-400 border border-blue-500/30'
                          }`}>
                            {prod.type}
                          </span>
                        </td>
                        <td className="p-4 space-y-1">
                          <p className="text-[11px] text-slate-300 font-semibold flex items-center gap-1">
                            <Globe className="w-3 h-3 text-gold" />
                            <span>Origin: {prod.origin}</span>
                          </p>
                          <p className="text-[10px] text-slate-400">Dests: {Array.isArray(prod.countries) ? prod.countries.join(', ') : prod.countries}</p>
                        </td>
                        <td className="p-4">
                          {prod.featured ? (
                            <span className="text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full bg-green-500/10 text-green-400 border border-green-500/30 flex items-center space-x-1.5 w-fit">
                              <Star className="w-3 h-3 fill-green-400 text-green-400" />
                              <span>Featured</span>
                            </span>
                          ) : (
                            <span className="text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full bg-slate-500/10 text-slate-400 border border-slate-500/30 flex items-center space-x-1.5 w-fit">
                              <span>Standard</span>
                            </span>
                          )}
                        </td>
                        <td className="p-4">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => handleEditProductClick(prod)}
                              className="bg-blue-950/20 hover:bg-blue-950/40 text-blue-400 border border-blue-900/30 hover:border-blue-500/50 p-2 rounded-lg transition-all"
                              title="Edit Product"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(prod.id, prod.name)}
                              className="bg-red-950/20 hover:bg-red-950/40 text-red-400 border border-red-900/30 hover:border-red-500/50 p-2 rounded-lg transition-all"
                              title="Delete Product"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>

      {/* Add Product Modal Overlay */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-white/10 rounded-2xl p-6 md:p-8 max-w-2xl w-full shadow-2xl space-y-6 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => {
                setIsAddModalOpen(false);
                resetForm();
              }}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="border-b border-white/5 pb-4">
              <h2 className="text-xl font-serif font-bold text-white flex items-center gap-2">
                <Plus className="w-5 h-5 text-gold animate-pulse" />
                <span>{editingProductId ? 'Edit Commodity' : 'Add New Commodity'}</span>
              </h2>
              <p className="text-xs text-slate-400 font-sans mt-1">
                {editingProductId ? 'Modify the details of this existing product.' : 'Introduce a new product to the catalog.'} Sourcing and transport routes can be configured below.
              </p>
            </div>

            {formError && (
              <div className="p-3 bg-red-500/10 border border-red-500/35 text-red-400 rounded-lg text-xs flex items-center space-x-2 font-sans">
                <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-400" />
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleAddProductSubmit} className="space-y-4 font-sans text-xs text-left">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Product Name */}
                <div className="space-y-1">
                  <label className="text-slate-300 font-semibold">Product Name *</label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="e.g. Stemless Guntur Red Chilli"
                    className="w-full bg-primary-light/40 border border-white/10 rounded-lg p-2.5 text-white focus:outline-none focus:border-gold/50"
                  />
                </div>

                {/* Sourcing Origin */}
                <div className="space-y-1">
                  <label className="text-slate-300 font-semibold">Country of Origin *</label>
                  <input
                    type="text"
                    required
                    value={formOrigin}
                    onChange={(e) => setFormOrigin(e.target.value)}
                    placeholder="e.g. India"
                    className="w-full bg-primary-light/40 border border-white/10 rounded-lg p-2.5 text-white focus:outline-none focus:border-gold/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Category Select */}
                <div className="space-y-1">
                  <label className="text-slate-300 font-semibold">Category *</label>
                  <select
                    value={formCategory}
                    onChange={(e) => {
                      setFormCategory(e.target.value);
                      setFormSubcategory('');
                    }}
                    className="w-full bg-primary-light/40 border border-white/10 rounded-lg p-2.5 text-white focus:outline-none focus:border-gold/50 cursor-pointer"
                  >
                    <option value="">-- Select Category --</option>
                    {Object.keys(categories || {}).map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                    <option value="NEW_CATEGORY">+ Create New Category...</option>
                  </select>

                  {formCategory === 'NEW_CATEGORY' && (
                    <input
                      type="text"
                      required
                      value={formNewCategory}
                      onChange={(e) => setFormNewCategory(e.target.value)}
                      placeholder="Type new category name..."
                      className="w-full bg-primary-light/40 border border-gold/40 rounded-lg p-2.5 text-white focus:outline-none mt-2 animate-fade-in"
                    />
                  )}
                </div>

                {/* Subcategory Select */}
                <div className="space-y-1">
                  <label className="text-slate-300 font-semibold">Subcategory *</label>
                  {formCategory !== 'NEW_CATEGORY' ? (
                    <select
                      value={formSubcategory}
                      onChange={(e) => setFormSubcategory(e.target.value)}
                      disabled={!formCategory}
                      className="w-full bg-primary-light/40 border border-white/10 rounded-lg p-2.5 text-white focus:outline-none focus:border-gold/50 cursor-pointer disabled:opacity-50"
                    >
                      <option value="">-- Select Subcategory --</option>
                      {formCategory && categories[formCategory]?.subcategories.map(sub => (
                        <option key={sub} value={sub}>{sub}</option>
                      ))}
                      <option value="NEW_SUBCATEGORY">+ Create New Subcategory...</option>
                    </select>
                  ) : (
                    <input
                      type="text"
                      required
                      value={formNewSubcategory}
                      onChange={(e) => setFormNewSubcategory(e.target.value)}
                      placeholder="Type new subcategory name..."
                      className="w-full bg-primary-light/40 border border-gold/40 rounded-lg p-2.5 text-white focus:outline-none"
                    />
                  )}

                  {formCategory !== 'NEW_CATEGORY' && formSubcategory === 'NEW_SUBCATEGORY' && (
                    <input
                      type="text"
                      required
                      value={formNewSubcategory}
                      onChange={(e) => setFormNewSubcategory(e.target.value)}
                      placeholder="Type new subcategory name..."
                      className="w-full bg-primary-light/40 border border-gold/40 rounded-lg p-2.5 text-white focus:outline-none mt-2 animate-fade-in"
                    />
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Product Image */}
                <div className="space-y-1">
                  <label className="text-slate-300 font-semibold block">Product Image *</label>
                  
                  {/* Selector Tabs */}
                  <div className="flex bg-primary-dark/80 p-0.5 border border-white/5 rounded-lg mb-2 w-fit">
                    <button
                      type="button"
                      onClick={() => {
                        setImageSource('url');
                        if (formImage && formImage.startsWith('data:')) setFormImage('');
                      }}
                      className={`px-3 py-1 rounded-md text-[10px] font-semibold transition-all ${
                        imageSource === 'url'
                          ? 'bg-gold text-primary'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      Image URL
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setImageSource('upload');
                        if (formImage && !formImage.startsWith('data:')) setFormImage('');
                      }}
                      className={`px-3 py-1 rounded-md text-[10px] font-semibold transition-all ${
                        imageSource === 'upload'
                          ? 'bg-gold text-primary'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      Upload File
                    </button>
                  </div>

                  {imageSource === 'url' ? (
                    <input
                      type="url"
                      required
                      value={formImage}
                      onChange={(e) => setFormImage(e.target.value)}
                      placeholder="https://images.unsplash.com/..."
                      className="w-full bg-primary-light/40 border border-white/10 rounded-lg p-2.5 text-white focus:outline-none focus:border-gold/50"
                    />
                  ) : (
                    <div className="space-y-2">
                      <div className="relative border-2 border-dashed border-white/10 hover:border-gold/30 rounded-lg p-4 flex flex-col items-center justify-center bg-primary-light/10 transition-all cursor-pointer group">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) compressAndSetImage(file);
                          }}
                          className="absolute inset-0 opacity-0 cursor-pointer"
                        />
                        <Upload className="w-6 h-6 text-slate-400 group-hover:text-gold transition-colors mb-1.5" />
                        <span className="text-[10px] text-slate-300 font-semibold group-hover:text-white transition-colors">
                          {formImage && formImage.startsWith('data:') ? 'Change uploaded image' : 'Choose image file'}
                        </span>
                        <span className="text-[9px] text-slate-500 mt-0.5">Supports JPG, PNG (Max 5MB)</span>
                      </div>
                    </div>
                  )}

                  {formImage && (
                    <div className="mt-2 h-20 w-32 border border-white/10 rounded-lg overflow-hidden bg-primary-light relative group">
                      <img src={formImage} alt="Preview" className="w-full h-full object-cover" onError={(e) => { e.target.style.display = 'none'; }} />
                      <button
                        type="button"
                        onClick={() => setFormImage('')}
                        className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center text-red-400 font-bold transition-opacity duration-200 text-[10px]"
                      >
                        Clear Image
                      </button>
                    </div>
                  )}
                </div>

                {/* Trade Type Selection */}
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-semibold block">Trade Type *</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Export', 'Import', 'Export & Import'].map((trade) => (
                      <button
                        key={trade}
                        type="button"
                        onClick={() => setFormType(trade)}
                        className={`py-2 px-3 rounded-lg text-xs font-semibold border transition-all ${
                          formType === trade
                            ? 'bg-gold border-gold text-primary'
                            : 'bg-transparent border-white/10 text-slate-300 hover:border-white/20'
                        }`}
                      >
                        {trade}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Transit Destinations (comma separated) */}
              <div className="space-y-1">
                <label className="text-slate-300 font-semibold">Transit Destinations (comma separated) *</label>
                <input
                  type="text"
                  required
                  value={formCountries}
                  onChange={(e) => setFormCountries(e.target.value)}
                  placeholder="e.g. UAE, USA, Germany, Singapore"
                  className="w-full bg-primary-light/40 border border-white/10 rounded-lg p-2.5 text-white focus:outline-none focus:border-gold/50"
                />
              </div>

              {/* Product Description */}
              <div className="space-y-1">
                <label className="text-slate-300 font-semibold">Product Description *</label>
                <textarea
                  required
                  rows="3"
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Provide a detailed description of quality grade, sorting details, and shipping parameters..."
                  className="w-full bg-primary-light/40 border border-white/10 rounded-lg p-2.5 text-white focus:outline-none focus:border-gold/50 resize-none"
                />
              </div>

              {/* Featured Status Toggle */}
              <div className="flex items-center space-x-3 py-2">
                <input
                  type="checkbox"
                  id="featured-checkbox"
                  checked={formFeatured}
                  onChange={(e) => setFormFeatured(e.target.checked)}
                  className="w-4 h-4 rounded border-white/10 text-gold focus:ring-0 focus:ring-offset-0 bg-primary-light/40 cursor-pointer accent-gold"
                />
                <label htmlFor="featured-checkbox" className="text-slate-300 font-medium cursor-pointer select-none">
                  Feature this product on homepage catalog
                </label>
              </div>

              {/* Action buttons */}
              <div className="flex justify-end space-x-3 pt-4 border-t border-white/5">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddModalOpen(false);
                    resetForm();
                  }}
                  className="px-5 py-2.5 rounded-xl border border-white/10 text-slate-300 hover:text-white font-semibold hover:bg-white/5 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={formSubmitting}
                  className="px-6 py-2.5 rounded-xl bg-gold hover:bg-gold-light text-primary font-bold transition-all disabled:opacity-50"
                >
                  {formSubmitting ? 'Saving Commodity...' : editingProductId ? 'Update Product' : 'Add Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
