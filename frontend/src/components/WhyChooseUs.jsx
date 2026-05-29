import React from 'react';
import { motion } from 'framer-motion';
import { 
  Zap, 
  Globe2, 
  Handshake, 
  PackageCheck, 
  ShieldCheck, 
  Headphones 
} from 'lucide-react';

const coreValues = [
  {
    icon: Zap,
    title: 'Fast & Timely Delivery',
    description: 'Optimized flight paths and sea-shipping channels guarantee your goods arrive exactly on schedule.'
  },
  {
    icon: Globe2,
    title: 'Expansive Global Network',
    description: 'Strategic alliances with transport nodes, shipping ports, and carriers in Asia, Middle East, Europe, and US.'
  },
  {
    icon: Handshake,
    title: 'Trusted Supplier Network',
    description: 'We source products directly from audited, premium-quality farmers, manufacturers, and producers.'
  },
  {
    icon: PackageCheck,
    title: 'Secure Export Packaging',
    description: 'Multi-layer vacuum sealing and phytosanitary container stuffing designed for extreme maritime weather.'
  },
  {
    icon: ShieldCheck,
    title: 'Rigorous Quality Assurance',
    description: 'Dual batch checks (origin and dispatch points) guarantee strict adherence to global food and manufacturing codes.'
  },
  {
    icon: Headphones,
    title: '24/7 Operational Desk',
    description: 'Dedicated logistics coordinators are available round the clock to track, modify, and report on transit.'
  }
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-24 bg-primary relative overflow-hidden">
      {/* Decorative background grid and spheres */}
      <div className="absolute right-10 top-10 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute left-10 bottom-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-gold font-bold">Why Partner With Us</span>
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-white mt-2 leading-tight">
            Our Commitment to Excellence
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto mt-3 rounded" />
          <p className="text-xs sm:text-sm text-slate-400 font-sans mt-4 font-light leading-relaxed">
            We simplify global logistics and import-export trading. We offer comprehensive quality oversight, custom clear brokerage, and door-to-door transit reliability.
          </p>
        </div>

        {/* Core Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coreValues.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-primary-light/20 border border-white/5 rounded-2xl p-6 text-left hover:border-gold/30 hover:shadow-xl transition-all duration-300 group"
              >
                {/* Icon wrapper */}
                <div className="bg-secondary p-3 rounded-xl text-gold w-fit mb-4 group-hover:bg-gold group-hover:text-primary transition-all duration-300">
                  <Icon className="w-6 h-6" />
                </div>

                <h3 className="font-serif font-bold text-white text-lg mb-2 group-hover:text-gold transition-colors">
                  {value.title}
                </h3>
                <p className="text-xs text-slate-400 font-sans font-light leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
