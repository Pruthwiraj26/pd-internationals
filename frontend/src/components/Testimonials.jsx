import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Ahmed Al-Mansoori',
    role: 'Director of Procurement',
    company: 'Al-Farooq Foods Trading (Dubai, UAE)',
    text: 'PD International has been our primary logistics partner for Nashik Onion and Cardamom imports. Their cold-chain containers kept the vegetables extremely fresh, and custom clearance in Jebel Ali was handled flawlessly.',
    stars: 5,
    cargo: 'Fresh Vegetables & Spices'
  },
  {
    name: 'Sarah Jenkins',
    role: 'Supply Chain Manager',
    company: 'Global Harvest Ltd (London, UK)',
    text: 'Importing organic turmeric finger and dry fruits from India used to involve lengthy documentation delays. Since partnering with PD, the documents are processed electronically, reducing transit times by 4 days.',
    stars: 5,
    cargo: 'Organic Spices & Nuts'
  },
  {
    name: 'Marcus Tan',
    role: 'VP of Electronics Distribution',
    company: 'Nexus Connect (Singapore)',
    text: 'We utilize PD International for our multi-modal logistics from manufacturing hubs in China to Singapore and India. Their sea-air freight combos saved us 30% in transport fees without sacrificing speeds.',
    stars: 5,
    cargo: 'Electronics Cargo'
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-primary relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute right-0 top-10 w-96 h-96 bg-secondary/15 rounded-full blur-3xl" />
      <div className="absolute left-0 bottom-10 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-gold font-bold">Client Testimonials</span>
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-white mt-2 leading-tight">
            Trusted by Global Importers
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto mt-3 rounded" />
          <p className="text-xs sm:text-sm text-slate-400 font-sans mt-4 font-light leading-relaxed">
            Discover how we help multinational corporations, wholesale distributors, and manufacturers navigate international trade routes.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-slate-950 border border-white/5 rounded-2xl p-6 md:p-8 flex flex-col justify-between hover:border-gold/30 transition-all duration-300 relative shadow-xl group"
            >
              {/* Quote Mark Decoration */}
              <Quote className="absolute top-6 right-6 w-12 h-12 text-white/5 group-hover:text-gold/10 transition-colors" />

              <div className="space-y-4 text-left">
                {/* Rating Stars */}
                <div className="flex items-center space-x-1">
                  {[...Array(t.stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-sans font-light italic">
                  "{t.text}"
                </p>
              </div>

              {/* Client Profile */}
              <div className="pt-6 mt-6 border-t border-white/5 text-left">
                <h4 className="font-serif font-bold text-white text-base">{t.name}</h4>
                <p className="text-[11px] text-slate-400 font-sans">{t.role}</p>
                <p className="text-[10px] text-gold font-sans font-medium mt-0.5">{t.company}</p>
                <div className="inline-block mt-3 bg-white/5 border border-white/5 rounded px-2.5 py-0.5 text-[9px] uppercase tracking-wider text-slate-400 font-sans">
                  Cargo: {t.cargo}
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
