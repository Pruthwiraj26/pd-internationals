import React, { useState } from 'react';
import { X, Shield, AlertCircle } from 'lucide-react';

export default function LoginModal({ isOpen, onClose, onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    // Admin login verification client-side
    const cleanEmail = email.toLowerCase().trim();
    const isPrajwal = cleanEmail === 'adminprajwal@logistic.com' && password === 'Darekar@123';
    const isStandard = cleanEmail === 'admin@logistic.com' && password === 'admin123';

    if (isPrajwal || isStandard) {
      onLoginSuccess();
      setEmail('');
      setPassword('');
      onClose();
      setLoading(false);
    } else {
      setError('Access Denied: Invalid administrator credentials.');
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#0B192C] border-2 border-gold rounded-2xl p-6 md:p-8 max-w-md w-full shadow-2xl relative overflow-hidden animate-scale-up text-left">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-gold to-gold-light" />
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors duration-200"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-2 mb-6">
          <div className="inline-flex p-3 bg-gold/10 rounded-full text-gold mb-1">
            <Shield className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-serif font-bold text-white">Admin Authentication</h2>
          <p className="text-xs text-slate-400 font-sans">Enter authorized credentials to access records.</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/35 text-red-400 rounded-lg text-xs flex items-center space-x-2 font-sans">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-400" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} autoComplete="off" className="space-y-4 font-sans text-xs">
          <div className="space-y-1.5">
            <label className="text-slate-300 font-medium">Administrator Email</label>
            <input
              type="email"
              required
              autoComplete="off"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@logistic.com"
              className="w-full bg-primary-light/40 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-gold/50 focus:bg-primary-light transition-all text-xs"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-slate-300 font-medium">Secure Password</label>
            <input
              type="password"
              required
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-primary-light/40 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-gold/50 focus:bg-primary-light transition-all text-xs"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-gold py-3 text-xs font-bold transition-all flex items-center justify-center space-x-2 shadow-lg shadow-gold/10 hover:shadow-gold/25"
          >
            <span>{loading ? 'Authenticating...' : 'Authenticate Portal'}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
