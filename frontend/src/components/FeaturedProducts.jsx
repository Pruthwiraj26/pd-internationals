import React from 'react';
import { Compass } from 'lucide-react';
import ProductCard from './ProductCard';

export default function FeaturedProducts({ 
  activeCategory, 
  activeSubcategory, 
  searchQuery, 
  filterType,
  onInquirySelect,
  products = []
}) {
  // Filter products based on search query, active category, active subcategory, and type
  const filteredProducts = products.filter((product) => {
    // 1. Search Query filter (matches name, description, origin, subcategory)
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch = query === '' || 
      product.name.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query) ||
      product.origin.toLowerCase().includes(query) ||
      product.subcategory.toLowerCase().includes(query);

    // 2. Active Category filter
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;

    // 3. Active Subcategory filter
    const matchesSubcategory = activeSubcategory === 'All' || product.subcategory === activeSubcategory;

    // 4. Trade Type filter (Export vs Import)
    let matchesType = true;
    if (filterType !== 'All') {
      matchesType = product.type.includes(filterType);
    }

    return matchesSearch && matchesCategory && matchesSubcategory && matchesType;
  });

  return (
    <div className="space-y-8 text-left">
      {/* Catalog Title Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-white/5 pb-4">
        <div>
          <h2 className="text-2xl font-serif font-bold text-white">
            {activeCategory === 'All' ? 'Featured Commodities' : `${activeCategory} Collection`}
          </h2>
          <p className="text-xs text-slate-400 font-sans mt-0.5">
            Showing {filteredProducts.length} high-grade commodities for international commerce
          </p>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="bg-primary-light/10 border border-white/5 rounded-2xl p-12 text-center text-slate-400">
          <Compass className="w-12 h-12 mx-auto text-gold/30 mb-4 animate-pulse" />
          <p className="font-serif text-lg text-white">No products found</p>
          <p className="text-xs font-sans mt-1">Try resetting filters or adjusting search queries.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onInquirySelect={onInquirySelect} 
            />
          ))}
        </div>
      )}
    </div>
  );
}
