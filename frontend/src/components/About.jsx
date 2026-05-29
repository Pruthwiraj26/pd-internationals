import React, { useEffect, useState, useRef } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { ShieldCheck, Target, Award, Users } from 'lucide-react';
// Founder image removed

const stats = [
  { label: 'Countries Served', target: 30, suffix: '+' },
  { label: 'Shipments Delivered', target: 10000, suffix: '+' },
  { label: 'Happy Clients', target: 500, suffix: '+' },
  { label: 'Years Experience', target: 15, suffix: '+' }
];

function StatCounter({ label, target, suffix }) {
  const [count, setCount] = useState(0);
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (inView) {
      let start = 0;
      const end = target;
      if (start === end) return;

      const duration = 2000;
      const incrementTime = Math.max(Math.floor(duration / end), 10);
      
      const timer = setInterval(() => {
        start += Math.ceil(end / 100);
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [inView, target]);

  const formatNumber = (num) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(0) + 'K';
    }
    return num;
  };

  return (
    <div ref={ref} className="bg-primary-light/30 border border-white/5 rounded-xl p-6 text-center hover:border-gold/30 transition-colors duration-300">
      <div className="text-3xl md:text-4xl font-serif font-bold text-gold glow-gold mb-1">
        {formatNumber(count)}{suffix}
      </div>
      <div className="text-xs uppercase tracking-widest text-slate-400 font-medium">
        {label}
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Abstract background graphics */}
      <div className="absolute right-0 top-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      <div className="absolute left-0 bottom-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Visual Gallery */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="overflow-hidden rounded-2xl border border-white/10 hover:border-gold/30 transition-all duration-300">
                <img 
                  src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=500&q=80" 
                  alt="Warehouse" 
                  className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="overflow-hidden rounded-2xl border border-white/10 hover:border-gold/30 transition-all duration-300 bg-gradient-to-br from-secondary to-primary p-6 text-left">
                <ShieldCheck className="w-8 h-8 text-gold mb-4" />
                <h4 className="font-serif font-bold text-white text-lg mb-1">Licensed Customs Broker</h4>
                <p className="text-xs text-slate-300 leading-relaxed font-sans font-light">Fast-track custom clearance and hassle-free documentation audits globally.</p>
              </div>
            </div>
            
            <div className="space-y-4 pt-8">
              <div className="overflow-hidden rounded-2xl border border-white/10 hover:border-gold/30 transition-all duration-300 bg-gradient-to-br from-gold/10 to-transparent p-6 text-left">
                <Award className="w-8 h-8 text-gold mb-4" />
                <h4 className="font-serif font-bold text-white text-lg mb-1">ISO 9001:2015 Certified</h4>
                <p className="text-xs text-slate-300 leading-relaxed font-sans font-light">Commitment to international quality standards in shipping & supply chains.</p>
              </div>
              <div className="overflow-hidden rounded-2xl border border-white/10 hover:border-gold/30 transition-all duration-300">
                <img 
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=500&q=80" 
                  alt="Cargo Logistics" 
                  className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>

          {/* Right Text Information */}
          <div className="lg:col-span-6 flex flex-col space-y-6 text-left">
            <div>
              <span className="text-xs uppercase tracking-widest text-gold font-bold">Who We Are</span>
              <h2 className="text-3xl md:text-4xl font-bold font-serif text-white mt-2 leading-tight">
                PD International
              </h2>
              <div className="w-16 h-1 bg-gold mt-3 rounded" />
            </div>

            <p className="text-sm md:text-base text-slate-300 leading-relaxed font-sans font-light">
              PD International is an industry-leading import-export trading company and freight forwarder. We specialize in providing customized international logistics solutions that encompass road freight, sea cargo, air shipping, custom brokerage, and smart warehousing.
            </p>

            <p className="text-sm text-slate-400 leading-relaxed font-sans font-light">
              By combining a robust supplier network with advanced transportation planning, we facilitate global trading of premium commodities—including spices, fresh fruits, vegetables, and agricultural products—ensuring safe delivery, strict quality control, and secure transit packaging.
            </p>

            {/* Strategic Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start space-x-3">
                <div className="bg-gold/10 p-2 rounded text-gold mt-1">
                  <Target className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white font-serif">Global Trade Precision</h4>
                  <p className="text-xs text-slate-400">Strict adherence to regulatory protocols and customs clearances.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-gold/10 p-2 rounded text-gold mt-1">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white font-serif">Customer-Centric Supply Chains</h4>
                  <p className="text-xs text-slate-400">Real-time coordinates updates and 24/7 client coordination desk.</p>
                </div>
              </div>
            </div>

            {/* Stats Counter Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
              {stats.map((stat) => (
                <StatCounter 
                  key={stat.label} 
                  label={stat.label} 
                  target={stat.target} 
                  suffix={stat.suffix} 
                />
              ))}
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="w-full h-px bg-white/10 my-16 border-t border-white/10" />

        {/* Founder Bio Sub-section */}
        <div className="max-w-4xl mx-auto w-full flex flex-col space-y-6 text-left">
          <div>
            <span className="text-xs uppercase tracking-widest text-gold font-bold">Leadership Profile</span>
            <h3 className="text-3xl font-serif font-bold text-white mt-1">About the Founder</h3>
            <div className="w-12 h-1 bg-gold mt-2 rounded" />
          </div>

          <p className="text-sm md:text-base text-slate-300 leading-relaxed font-sans font-light">
            Prajwal Darekar is the Founder and Managing Director of PD International, leading the business with a vision to build a trusted global import-export network that connects quality products with international markets.
          </p>

          <p className="text-sm text-slate-400 leading-relaxed font-sans font-light">
            With a strong focus on professionalism, reliability, and customer satisfaction, Prajwal Darekar has developed the company into a growing international trading and logistics partner specializing in:
          </p>

          {/* Specialties & Commitment Grid lists */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 font-sans text-xs">
            <div className="bg-primary/45 border border-white/5 rounded-xl p-5 space-y-3">
              <h4 className="font-serif font-bold text-gold text-sm border-b border-white/5 pb-1">Specialized Portfolios</h4>
              <ul className="space-y-2 text-slate-300">
                {['Spices', 'Fresh Fruits & Vegetables', 'Agricultural Products'].map((item) => (
                  <li key={item} className="flex items-center space-x-2">
                    <span className="text-gold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-primary/45 border border-white/5 rounded-xl p-5 space-y-3">
              <h4 className="font-serif font-bold text-gold text-sm border-b border-white/5 pb-1">Core Deliverables</h4>
              <ul className="space-y-2 text-slate-300">
                {['High-quality products', 'Safe and timely shipments', 'Transparent business operations', 'Competitive global pricing', 'Strong international partnerships'].map((item) => (
                  <li key={item} className="flex items-center space-x-2">
                    <span className="text-gold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-3 text-xs text-slate-400 font-sans font-light leading-relaxed">
            <p>
              The company works with trusted suppliers, farmers, manufacturers, and logistics partners to ensure smooth import and export operations across multiple countries.
            </p>
            <p>
              Prajwal Darekar believes in combining modern global trade practices with long-term business relationships, helping clients receive dependable import-export solutions tailored to their requirements.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
