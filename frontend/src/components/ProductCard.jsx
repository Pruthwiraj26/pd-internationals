import React from 'react';
import { Globe, ArrowRight, DollarSign } from 'lucide-react';

export default function ProductCard({ product, onInquirySelect }) {
  const {
    name,
    category,
    subcategory,
    description,
    image,
    price,
    type,
    origin,
    countries = []
  } = product;

  // Fallback image if none exists
  const fallbackImage = 'https://images.unsplash.com/photo-1618519764620-7403abdbfee9?auto=format&fit=crop&w=600&q=80';

  return (
    <div className="bg-slate-950 border border-white/5 rounded-2xl overflow-hidden shadow-lg hover:border-gold/30 transition-all duration-300 flex flex-col justify-between group text-left">
      {/* Product Image & Badges */}
      <div className="relative h-48 overflow-hidden bg-primary-light">
        <img 
          src={image || fallbackImage} 
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => { e.target.src = fallbackImage; }}
        />
        
        {/* Export / Import badge */}
        <div className="absolute top-4 left-4 flex flex-col gap-1 z-10 font-sans">
          {(type || 'Export').split('&').map((typeText) => {
            const cleanType = typeText.trim();
            return (
              <span 
                key={cleanType}
                className={`text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full shadow-md ${
                  cleanType === 'Export' 
                    ? 'bg-gold text-primary' 
                    : 'bg-secondary text-white'
                }`}
              >
                {cleanType}
              </span>
            );
          })}
        </div>

        {/* Price Badge if available */}
        {price && (
          <div className="absolute top-4 right-4 bg-gold/90 backdrop-blur-sm border border-gold/20 text-primary font-bold text-xs rounded-lg px-2.5 py-1 flex items-center shadow-lg z-10">
            <DollarSign className="w-3 h-3 mr-0.5 text-primary" />
            <span>{price}</span>
          </div>
        )}

        {/* Origin Badge */}
        {origin && (
          <div className="absolute bottom-4 right-4 bg-primary-dark/85 backdrop-blur-sm border border-white/10 rounded-lg px-2.5 py-1 flex items-center space-x-1.5 z-10 text-xs font-medium text-slate-200">
            <Globe className="w-3.5 h-3.5 text-gold" />
            <span>Origin: {origin}</span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-5 flex-grow flex flex-col justify-between space-y-4 font-sans">
        <div className="space-y-2">
          <span className="text-[10px] font-bold text-gold uppercase tracking-wider block">
            {category} {subcategory && `• ${subcategory}`}
          </span>
          <h3 className="font-serif font-bold text-white text-lg leading-tight group-hover:text-gold transition-colors line-clamp-1">
            {name}
          </h3>
          <p className="text-xs text-slate-400 font-light leading-relaxed line-clamp-2">
            {description || 'High-quality commodities sourced and transported via secure global supply networks.'}
          </p>
        </div>

        {/* Shipping Markets & Inquiry button */}
        <div className="space-y-4 pt-4 border-t border-white/5">
          {countries && countries.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
              <span className="font-semibold text-slate-300">Transit Dest:</span>
              {countries.map((country) => (
                <span key={country} className="text-[10px] bg-white/5 border border-white/5 rounded px-1.5 py-0.5">
                  {country}
                </span>
              ))}
            </div>
          )}

          <button
            onClick={() => onInquirySelect(name)}
            className="w-full btn-gold !py-2 !text-xs flex items-center justify-center space-x-2"
          >
            <span>Request Quote</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
