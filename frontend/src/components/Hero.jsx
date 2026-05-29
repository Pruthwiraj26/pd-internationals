import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Ship, Compass, ArrowDown } from 'lucide-react';

export default function Hero({ onNavigate }) {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary pt-16">
      {/* Background Cargo Visual with Dark and Gold Gradient Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1920&q=80')`
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/95 via-primary/90 to-transparent z-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-transparent to-primary/45 z-10" />

      {/* Decorative Gold Grid lines */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,rgba(212,175,55,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(212,175,55,0.1)_1px,transparent_1px)] bg-[size:4rem_4rem] z-10" />

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 w-full relative z-20">
        <div className="max-w-3xl flex flex-col space-y-6 text-left">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-gold/10 border border-gold/30 rounded-full px-4 py-1.5 w-fit"
          >
            <Compass className="w-4 h-4 text-gold animate-spin-slow" />
            <span className="text-xs font-bold text-gold uppercase tracking-widest">
              Connecting Trade Across Continents
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl font-bold font-serif text-always-white leading-tight"
          >
            Global Import & <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-gold-light to-gold glow-gold">
              Export Solutions
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base sm:text-lg text-slate-300 max-w-xl font-sans font-light leading-relaxed"
          >
            Bridging international borders with world-class freight forwarding, customs clearance, and end-to-end supply chain logistics. PD International is your trusted gateway to global commerce.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <button 
              onClick={() => onNavigate('products')}
              className="btn-gold flex items-center space-x-2"
            >
              <span>Explore Products</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button 
              onClick={() => onNavigate('contact')}
              className="btn-outline-gold"
            >
              Request Quote
            </button>
            <button 
              onClick={() => onNavigate('about')}
              className="btn-outline border-white/10 hover:border-white text-slate-300 hover:text-white"
            >
              About Company
            </button>
          </motion.div>
        </div>
      </div>

      {/* Floating anchor scroll down */}
      <button 
        onClick={() => onNavigate('about')}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 text-slate-400 hover:text-gold transition-colors duration-300 flex flex-col items-center space-y-2 focus:outline-none"
      >
        <span className="text-[10px] uppercase tracking-widest font-sans font-bold">Discover More</span>
        <ArrowDown className="w-4 h-4 animate-bounce text-gold" />
      </button>
    </section>
  );
}
