import React, { useState } from 'react';
import { subscribeNewsletter } from '../services/firestore';
import { Anchor, Mail, Send, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Footer({ onNavigate }) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ success: null, text: '' });

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg({ success: null, text: '' });

    try {
      await subscribeNewsletter(email);
      setMsg({ success: true, text: 'Successfully subscribed to trade updates!' });
      setEmail('');
    } catch (error) {
      console.error('Error subscribing:', error);
      setMsg({
        success: false,
        text: error.message || 'Subscription failed. Please check your email and try again.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-slate-950 border-t border-white/5 pt-20 pb-6 text-slate-400 font-sans text-xs text-left">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 mb-16">
        
        {/* Brand Column (Col-4) */}
        <div className="lg:col-span-4 space-y-4">
          <button 
            onClick={() => onNavigate('hero')}
            className="flex items-center space-x-3 text-left focus:outline-none group"
          >
            <div className="bg-gradient-gold p-1.5 rounded-lg text-primary shadow-md">
              <Anchor className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif font-bold text-lg text-white tracking-wide block leading-none">
                PD
              </span>
              <span className="text-[9px] uppercase font-bold tracking-widest text-gold block mt-0.5 leading-none">
                International
              </span>
            </div>
          </button>
          
          <p className="text-slate-400 leading-relaxed font-light">
            PD International delivers world-class import, export, custom clear brokerage, and maritime logistics. Enabling global commerce, port to port.
          </p>

          <div className="flex space-x-3 pt-2">
            {['twitter', 'facebook', 'linkedin', 'instagram'].map((social) => (
              <a 
                key={social}
                href={`https://${social}.com`}
                target="_blank"
                rel="noreferrer"
                className="bg-primary hover:bg-gold hover:text-primary transition-all duration-300 p-2 rounded-lg text-slate-300 flex items-center justify-center border border-white/5"
              >
                <span className="capitalize text-[10px] font-bold px-1">{social.substring(0, 2)}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links Column (Col-2) */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="font-serif font-bold text-white text-sm tracking-wide uppercase border-b border-white/5 pb-2">Company</h4>
          <ul className="space-y-2">
            {['hero', 'about', 'services', 'shipping', 'why-choose-us'].map((link) => (
              <li key={link}>
                <button 
                  onClick={() => onNavigate(link)}
                  className="hover:text-gold hover:translate-x-1 transition-all block capitalize font-light"
                >
                  {link === 'hero' ? 'Home' : link.replace(/-/g, ' ')}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Services Column (Col-2) */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="font-serif font-bold text-white text-sm tracking-wide uppercase border-b border-white/5 pb-2">Logistics</h4>
          <ul className="space-y-2 font-light">
            <li><button onClick={() => onNavigate('services')} className="hover:text-gold hover:translate-x-1 transition-all text-left">Air Freight</button></li>
            <li><button onClick={() => onNavigate('services')} className="hover:text-gold hover:translate-x-1 transition-all text-left">Sea Freight</button></li>
            <li><button onClick={() => onNavigate('services')} className="hover:text-gold hover:translate-x-1 transition-all text-left">Road Transport</button></li>
            <li><button onClick={() => onNavigate('services')} className="hover:text-gold hover:translate-x-1 transition-all text-left">Customs Broker</button></li>
            <li><button onClick={() => onNavigate('services')} className="hover:text-gold hover:translate-x-1 transition-all text-left">Cold Warehousing</button></li>
          </ul>
        </div>

        {/* Newsletter Subscription (Col-4) */}
        <div className="lg:col-span-4 space-y-4">
          <h4 className="font-serif font-bold text-white text-sm tracking-wide uppercase border-b border-white/5 pb-2">Newsletter</h4>
          <p className="text-slate-400 font-light leading-relaxed">
            Subscribe to our newsletter to receive global trade alerts and market tariffs updates.
          </p>

          <form onSubmit={handleSubscribe} className="space-y-2">
            <div className="flex bg-primary border border-white/10 rounded-lg overflow-hidden focus-within:border-gold/50 transition-colors">
              <input
                type="email"
                required
                placeholder="Enter business email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-transparent border-0 py-2.5 px-3 flex-grow text-white placeholder-slate-400 focus:outline-none focus:ring-0"
              />
              <button 
                type="submit"
                disabled={loading}
                className="bg-gold hover:bg-gold-light text-primary px-4 py-2.5 flex items-center justify-center transition-colors disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            
            {msg.text && (
              <div className={`p-2 rounded flex items-center space-x-2 text-[10px] ${
                msg.success ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'
              }`}>
                {msg.success ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
                <span>{msg.text}</span>
              </div>
            )}
          </form>
        </div>

      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto px-6 border-t border-white/5 pt-6 flex flex-col md:flex-row items-center justify-between text-slate-500 text-[10px]">
        <p>&copy; {new Date().getFullYear()} PD International. All rights reserved. Trade compliance assured.</p>
        <div className="flex space-x-4 mt-2 md:mt-0 font-light">
          <a href="#terms" className="hover:text-gold">Terms of Cargo Shipping</a>
          <a href="#privacy" className="hover:text-gold">Privacy Policy</a>
          <a href="#customs" className="hover:text-gold">Customs Regulations</a>
        </div>
      </div>
    </footer>
  );
}
