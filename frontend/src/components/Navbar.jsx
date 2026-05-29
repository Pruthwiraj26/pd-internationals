import React, { useState, useEffect } from 'react';
import { Menu, X, Search, ChevronDown, Anchor, Award, Sun, Moon } from 'lucide-react';
import MegaMenu from './MegaMenu';

export default function Navbar({ theme, onToggleTheme, onSearch, onSelectCategory, onNavigate, isAdminAuthenticated, showAdminBtn, onOpenLoginModal, categories }) {
  const [isOpen, setIsOpen] = useState(false);
  const [showMegaMenu, setShowMegaMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.toLowerCase() === 'admin') {
      setSearchTerm('');
      setIsOpen(false);
      if (onOpenLoginModal) {
        onOpenLoginModal();
      }
    } else {
      onSearch(searchTerm);
      onNavigate('products');
    }
  };

  const navLinks = [
    { name: 'Home', id: 'hero' },
    { name: 'About', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Global Trade', id: 'shipping' },
    { name: 'Why Us', id: 'why-choose-us' },
    { name: 'Workflow', id: 'process' },
    { name: 'Reviews', id: 'testimonials' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-primary/95 backdrop-blur-md py-3 shadow-lg border-b border-gold/10' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-4">
        {/* Logo */}
        <button 
          onClick={() => onNavigate('hero')}
          className="flex items-center space-x-3 text-left focus:outline-none group flex-shrink-0 mr-4 md:mr-8"
        >
          <div className="bg-gradient-gold p-2 rounded-lg text-primary shadow-md group-hover:rotate-12 transition-transform duration-300">
            <Anchor className="w-6 h-6" />
          </div>
          <div>
            <span className="font-serif font-bold text-xl md:text-2xl text-white tracking-wide block leading-none">
              PD
            </span>
            <span className="text-[10px] uppercase font-bold tracking-widest text-gold block mt-0.5 leading-none">
              International
            </span>
          </div>
        </button>

        {/* Desktop Menu */}
        <div className="hidden xl:flex items-center space-x-5 xl:space-x-8 flex-shrink-0">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => onNavigate(link.id)}
              className="text-sm font-medium text-slate-300 hover:text-gold transition-colors duration-200"
            >
              {link.name}
            </button>
          ))}

          {/* Products Dropdown (Mega Menu Trigger) */}
          <div 
            className="relative"
            onMouseEnter={() => setShowMegaMenu(true)}
            onMouseLeave={() => setShowMegaMenu(false)}
          >
            <button
              onClick={() => onNavigate('products')}
              className="flex items-center space-x-1 text-sm font-medium text-slate-300 hover:text-gold transition-colors duration-200"
            >
              <span>Products</span>
              <ChevronDown className={`w-4 h-4 transform transition-transform duration-200 ${showMegaMenu ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {(isAdminAuthenticated || showAdminBtn) && (
            <button
              onClick={() => onNavigate('admin')}
              className="text-sm font-semibold text-gold/80 hover:text-gold border border-gold/30 hover:border-gold/80 px-3 py-1 rounded transition-all duration-300 animate-pulse"
            >
              Admin
            </button>
          )}
        </div>

        {/* Action Elements */}
        <div className="hidden xl:flex items-center space-x-3 xl:space-x-4 flex-shrink-0">
          {/* Search Bar */}
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-primary-light/50 border border-white/10 rounded-full py-1.5 pl-4 pr-10 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-gold/50 focus:bg-primary-light transition-all w-32 focus:w-48 xl:w-44 xl:focus:w-56"
            />
            <button type="submit" className="absolute right-3 top-2.5 text-slate-400 hover:text-gold">
              <Search className="w-4 h-4" />
            </button>
          </form>


          
          {/* Theme Switcher Button */}
          <button
            type="button"
            onClick={onToggleTheme}
            className="text-slate-300 hover:text-gold focus:outline-none p-1.5 rounded-lg hover:bg-white/5 transition-all"
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          >
            {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-gold" />}
          </button>

          {/* CTA */}
          <button
            onClick={() => onNavigate('contact')}
            className="btn-gold !py-2 !px-4 !text-xs"
          >
            Request Quote
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex items-center space-x-3 xl:hidden">
          {/* Theme switcher mobile */}
          <button
            type="button"
            onClick={onToggleTheme}
            className="text-slate-300 hover:text-gold p-1 focus:outline-none"
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          >
            {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5 text-gold" />}
          </button>



          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-slate-300 hover:text-gold focus:outline-none"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mega Menu container */}
      <MegaMenu 
        isOpen={showMegaMenu} 
        onClose={() => setShowMegaMenu(false)} 
        onSelectCategory={onSelectCategory}
        categories={categories}
      />

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="xl:hidden bg-primary/98 border-b border-gold/15 py-4 px-6 absolute top-full left-0 w-full shadow-2xl z-40 space-y-4 max-h-[85vh] overflow-y-auto">
          {/* Search form in mobile */}
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-primary-light border border-white/10 rounded-lg py-2 pl-4 pr-10 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-gold/50 w-full"
            />
            <button type="submit" className="absolute right-3 top-3 text-slate-400 hover:text-gold">
              <Search className="w-4 h-4" />
            </button>
          </form>

          {/* Navigation links in mobile */}
          <div className="flex flex-col space-y-3 font-serif">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => {
                  onNavigate(link.id);
                  setIsOpen(false);
                }}
                className="text-left text-base font-medium text-slate-200 hover:text-gold py-1 border-b border-white/5"
              >
                {link.name}
              </button>
            ))}

            <button
              onClick={() => {
                onNavigate('products');
                setIsOpen(false);
              }}
              className="text-left text-base font-medium text-slate-200 hover:text-gold py-1 border-b border-white/5"
            >
              Browse All Products
            </button>

            {(isAdminAuthenticated || showAdminBtn) && (
              <button
                onClick={() => {
                  onNavigate('admin');
                  setIsOpen(false);
                }}
                className="text-left text-base font-semibold text-gold/80 hover:text-gold py-1 border-b border-white/5 animate-pulse"
              >
                Admin Dashboard
              </button>
            )}
          </div>

          {/* CTA in mobile */}
          <button
            onClick={() => {
              onNavigate('contact');
              setIsOpen(false);
            }}
            className="btn-gold w-full text-center py-2.5 text-sm"
          >
            Request Quote
          </button>
        </div>
      )}
    </nav>
  );
}
