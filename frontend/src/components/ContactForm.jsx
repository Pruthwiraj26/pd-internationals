import React, { useState, useEffect } from 'react';
import { addInquiry } from '../services/firestore';
import { Mail, Phone, MapPin, MessageCircle, Send, CheckCircle2, AlertCircle } from 'lucide-react';

export default function ContactForm({ initialProductName }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    country: '',
    productName: '',
    quantity: '',
    type: 'export',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ success: null, message: '' });

  // Update product name field if user selected a product from catalogs
  useEffect(() => {
    if (initialProductName) {
      setFormData(prev => ({ ...prev, productName: initialProductName }));
      
      // Smooth scroll to form container
      const section = document.getElementById('contact');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [initialProductName]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ success: null, message: '' });

    try {
      await addInquiry(formData);
      setStatus({
        success: true,
        message: 'Inquiry saved successfully! Our team will contact you within 2 business hours.'
      });
      setFormData({
        name: '',
        email: '',
        country: '',
        productName: '',
        quantity: '',
        type: 'export',
        message: ''
      });
    } catch (error) {
      console.error('Error submitting form to Firestore:', error);
      setStatus({
        success: false,
        message: error.message || 'Failed to submit inquiry to the live database. Please try again later.'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsAppRedirect = () => {
    const { name, country, productName, quantity, type, message } = formData;
    
    // Construct pre-filled text
    const textMessage = `Hello PD International,\n\nI want to make an inquiry.\n\n*Name:* ${name || 'N/A'}\n*Country:* ${country || 'N/A'}\n*Trade Option:* ${type.toUpperCase()}\n*Product:* ${productName || 'N/A'}\n*Quantity:* ${quantity || 'N/A'}\n*Message:* ${message || 'N/A'}`;
    
    const encodedText = encodeURIComponent(textMessage);
    const whatsappUrl = `https://wa.me/919112957710?text=${encodedText}`; // Business WhatsApp number
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute left-0 top-10 w-96 h-96 bg-secondary/15 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-gold font-bold">Contact Operations</span>
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-white mt-2 leading-tight">
            Request an Instant Quote
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto mt-3 rounded" />
          <p className="text-xs sm:text-sm text-slate-400 font-sans mt-4 font-light leading-relaxed">
            Fill in the details below. Our supply chain engineers will review the routes, freight shipping codes, and dispatch quotes immediately.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Contact Details (Col-5) */}
          <div className="lg:col-span-5 flex flex-col space-y-6 text-left">
            <div className="bg-primary/40 border border-white/5 rounded-2xl p-6 md:p-8 space-y-6">
              <h3 className="font-serif font-bold text-white text-xl">Head Office Contacts</h3>
              
              <div className="space-y-4 font-sans text-xs">
                <div className="flex items-start space-x-4">
                  <div className="bg-secondary p-3 rounded-lg text-gold mt-1">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-300">Office Location</h4>
                    <a 
                      href="https://maps.app.goo.gl/jCn6kX83AFxgNVNr9"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-gold mt-1 leading-relaxed block transition-colors"
                    >
                      5G39+F9, Hivre Korda, Bhangadwadi,<br />
                      Maharashtra 414103
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-secondary p-3 rounded-lg text-gold mt-1">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-300">Operations Desk</h4>
                    <p className="text-slate-400 mt-1 leading-relaxed">
                      +91 91129 57710
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-secondary p-3 rounded-lg text-gold mt-1">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-300">Email Address</h4>
                    <p className="text-slate-400 mt-1 leading-relaxed">
                      info@pdinternational.com<br />
                      ops@pdinternational.com
                    </p>
                  </div>
                </div>
              </div>



            </div>

            {/* Google Map Mockup */}
            <div className="border border-white/5 rounded-2xl overflow-hidden shadow-lg h-60 relative bg-primary/45">
              <iframe 
                title="Office Location Map"
                src="https://maps.google.com/maps?q=Hivre%20Korda,%20Bhangadwadi,%20Maharashtra%20414103&t=&z=14&ie=UTF8&iwloc=&output=embed" 
                className="w-full h-full border-0 opacity-75 hover:opacity-90 transition-opacity"
                allowFullScreen="" 
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Form (Col-7) */}
          <div className="lg:col-span-7 bg-slate-950 border border-white/5 rounded-2xl p-6 md:p-8 shadow-xl text-left">
            <h3 className="font-serif font-bold text-white text-xl mb-6">Online Lead Form</h3>

            {status.success !== null && (
              <div className={`p-4 mb-6 rounded-xl flex items-start space-x-3 text-xs ${
                status.success ? 'bg-green-500/10 border border-green-500/30 text-green-400' : 'bg-red-500/10 border border-red-500/30 text-red-400'
              }`}>
                {status.success ? <CheckCircle2 className="w-5 h-5 flex-shrink-0" /> : <AlertCircle className="w-5 h-5 flex-shrink-0" />}
                <span>{status.message}</span>
              </div>
            )}

            <form onSubmit={handleFormSubmit} className="space-y-4 font-sans text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-medium">Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    className="w-full bg-primary-light/40 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-gold/50 focus:bg-primary-light transition-all"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-medium">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter business email"
                    className="w-full bg-primary-light/40 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-gold/50 focus:bg-primary-light transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Country */}
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-medium">Target / Origin Country *</label>
                  <input
                    type="text"
                    name="country"
                    required
                    value={formData.country}
                    onChange={handleChange}
                    placeholder="e.g. UAE, USA, Germany"
                    className="w-full bg-primary-light/40 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-gold/50 focus:bg-primary-light transition-all"
                  />
                </div>

                {/* Import/Export type */}
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-medium">Transaction Type *</label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    className="w-full bg-primary-light/40 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-gold/50 focus:bg-primary-light transition-all cursor-pointer"
                  >
                    <option value="export" className="bg-primary text-white">Export (Outbound from India)</option>
                    <option value="import" className="bg-primary text-white">Import (Inbound to India)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Product Name */}
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-medium">Product / Commodity Name *</label>
                  <input
                    type="text"
                    name="productName"
                    required
                    value={formData.productName}
                    onChange={handleChange}
                    placeholder="e.g. Red Onion, Grains, Textiles"
                    className="w-full bg-primary-light/40 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-gold/50 focus:bg-primary-light transition-all"
                  />
                </div>

                {/* Quantity */}
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-medium">Tonnage / Quantity *</label>
                  <input
                    type="text"
                    name="quantity"
                    required
                    value={formData.quantity}
                    onChange={handleChange}
                    placeholder="e.g. 20 Tons, 1 Container"
                    className="w-full bg-primary-light/40 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-gold/50 focus:bg-primary-light transition-all"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label className="text-slate-300 font-medium">Specifications / Instructions</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Tell us about cargo parameters, delivery date schedules, or packing guidelines..."
                  className="w-full bg-primary-light/40 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-gold/50 focus:bg-primary-light transition-all"
                />
              </div>

              {/* Submit Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-gold flex-1 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4" />
                  <span>{loading ? 'Submitting...' : 'Submit Inquiry'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleWhatsAppRedirect}
                  className="bg-transparent border-2 border-green-600/50 hover:bg-green-600/10 text-green-500 font-semibold py-3 px-6 rounded-lg flex items-center justify-center space-x-2 transition-all duration-300"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Share on WhatsApp</span>
                </button>
              </div>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
