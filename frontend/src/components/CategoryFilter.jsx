import React from 'react';
import { Flame, Leaf, Apple, Wheat, Package, Search, Sparkles } from 'lucide-react';

const iconMap = {
  Spices: Flame,
  Vegetables: Leaf,
  Fruits: Apple,
  Grains: Wheat,
  Others: Package
};

export default function CategoryFilter({
  activeCategory,
  activeSubcategory,
  onSelectCategory,
  onSelectSubcategory,
  searchQuery,
  onSearchChange,
  filterType,
  onFilterTypeChange,
  categories = {}
}) {
  const predefinedCategories = ['Spices', 'Vegetables', 'Fruits', 'Grains', 'Others'];

  return (
    <div className="bg-slate-950 border border-white/5 rounded-2xl p-6 shadow-xl text-left font-sans">
      <div className="flex items-center space-x-2 text-gold mb-6">
        <Sparkles className="w-5 h-5 text-gold glow-gold animate-pulse" />
        <h3 className="font-serif font-bold text-white text-lg">Catalog Directory</h3>
      </div>

      {/* Search Input */}
      <div className="relative mb-6">
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="bg-primary-light/50 border border-white/10 rounded-xl py-3 pl-4 pr-10 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-gold/50 focus:bg-primary-light transition-all w-full"
        />
        <Search className="absolute right-3.5 top-3.5 text-slate-400 w-4 h-4" />
      </div>

      {/* Trade Type Filter */}
      <div className="mb-6">
        <label className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block mb-2">Trade Availability</label>
        <div className="grid grid-cols-3 gap-2">
          {['All', 'Export', 'Import'].map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => onFilterTypeChange(type)}
              className={`py-1.5 px-3 rounded-lg text-xs font-semibold border transition-all ${
                filterType === type 
                  ? 'bg-gold border-gold text-primary' 
                  : 'bg-transparent border-white/10 text-slate-300 hover:border-white/20'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Categories Vertical List */}
      <div className="space-y-2">
        <label className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block mb-2">Categories</label>
        
        {/* All Categories Button */}
        <button
          type="button"
          onClick={() => onSelectCategory('All')}
          className={`w-full flex items-center justify-between p-3 rounded-xl text-left text-xs font-semibold transition-all border ${
            activeCategory === 'All' 
              ? 'bg-gold/15 border-gold/40 text-gold font-bold' 
              : 'bg-transparent border-transparent text-slate-300 hover:bg-white/5'
          }`}
        >
          <div className="flex items-center space-x-3">
            <Package className="w-4 h-4" />
            <span>Show All Products</span>
          </div>
        </button>

        {/* Predefined Categories List */}
        {predefinedCategories.map((catName) => {
          const Icon = iconMap[catName] || Package;
          const isSelected = activeCategory === catName;
          
          // Fetch subcategories list dynamically from metadata if available
          const catInfo = categories[catName] || {};
          const subcategories = catInfo.subcategories || [];
          
          return (
            <div key={catName} className="space-y-1">
              <button
                type="button"
                onClick={() => onSelectCategory(catName)}
                className={`w-full flex items-center justify-between p-3 rounded-xl text-left text-xs font-semibold transition-all border ${
                  isSelected 
                    ? 'bg-gold/15 border-gold/40 text-gold font-bold' 
                    : 'bg-transparent border-transparent text-slate-300 hover:bg-white/5'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className="w-4 h-4" />
                  <span>{catName}</span>
                </div>
              </button>

              {/* Subcategories (Visible only when parent category is active) */}
              {isSelected && subcategories.length > 0 && (
                <div className="pl-6 pr-2 py-1 flex flex-wrap gap-1.5 animate-fade-in-up">
                  <button
                    type="button"
                    onClick={() => onSelectSubcategory('All')}
                    className={`px-2.5 py-1 rounded-md text-[10px] font-medium border transition-all ${
                      activeSubcategory === 'All'
                        ? 'bg-gold text-primary border-gold font-bold'
                        : 'bg-primary border-white/5 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    All {catName}
                  </button>
                  {subcategories.map((sub) => (
                    <button
                      key={sub}
                      type="button"
                      onClick={() => onSelectSubcategory(sub)}
                      className={`px-2.5 py-1 rounded-md text-[10px] font-medium border transition-all ${
                        activeSubcategory === sub
                          ? 'bg-gold text-primary border-gold font-bold'
                          : 'bg-primary border-white/5 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {sub}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
