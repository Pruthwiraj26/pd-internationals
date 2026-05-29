import React from 'react';
import { Flame, Leaf, Apple, Cpu, Wheat, Eye, Shirt, Package, ChevronRight } from 'lucide-react';

const iconMap = {
  Flame: Flame,
  Leaf: Leaf,
  Apple: Apple,
  Cpu: Cpu,
  Wheat: Wheat,
  Nut: Package, // Fallback for Nut icon
  Shirt: Shirt,
  Package: Package
};

export default function MegaMenu({ isOpen, onClose, onSelectCategory, categories = {} }) {
  if (!isOpen) return null;

  return (
    <div 
      className="absolute top-full left-0 w-full bg-primary-dark/95 border-b border-gold/20 shadow-2xl z-50 text-white animate-fade-in-down"
      onMouseLeave={onClose}
    >
      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
        {Object.entries(categories).map(([catName, catInfo]) => {
          const IconComponent = iconMap[catInfo.icon] || Package;
          return (
            <div key={catName} className="flex flex-col space-y-2 border-r border-white/5 pr-4 last:border-r-0">
              <button 
                onClick={() => {
                  onSelectCategory(catName);
                  onClose();
                }}
                className="flex items-center space-x-2 text-gold font-serif font-bold text-sm tracking-wide border-b border-white/10 pb-2 hover:text-gold-light transition-colors text-left"
              >
                <IconComponent className="w-4 h-4 text-gold flex-shrink-0" />
                <span>{catName}</span>
              </button>
              
              <ul className="space-y-1 mt-2">
                {catInfo.subcategories.map((sub) => (
                  <li key={sub}>
                    <button
                      onClick={() => {
                        onSelectCategory(catName, sub);
                        onClose();
                      }}
                      className="text-xs text-slate-300 hover:text-gold hover:translate-x-1 transition-all duration-200 block text-left"
                    >
                      {sub}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
      <div className="bg-primary/90 border-t border-white/5 py-3 px-6 text-center text-xs text-slate-400">
        Browse our premium trade catalog. Click on any category to view full technical specifications and export availability.
      </div>
    </div>
  );
}
