import React from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowDownLeft, 
  ArrowUpRight, 
  Plane, 
  Ship, 
  Truck, 
  FileText, 
  Boxes, 
  MapPin, 
  CheckCircle 
} from 'lucide-react';

const servicesData = [
  {
    icon: ArrowDownLeft,
    title: 'Import Services',
    description: 'Direct sourcing, cargo inspection, and legal compliance management for bringing foreign goods into local markets smoothly.'
  },
  {
    icon: ArrowUpRight,
    title: 'Export Services',
    description: 'Seamless outbound distribution channels, foreign buyers matching, phytosanitary certificates support, and port logistics.'
  },
  {
    icon: Plane,
    title: 'Air Freight Services',
    description: 'Time-critical global delivery via top airline carriers. Temperature-controlled chambers and express clearance ready.'
  },
  {
    icon: Ship,
    title: 'Sea Freight Services',
    description: 'Cost-effective FCL (Full Container Load) and LCL (Less than Container Load) shipping options across global sea lanes.'
  },
  {
    icon: Truck,
    title: 'Road Logistics',
    description: 'Modern fleet of temperature-controlled trucks, trailers, and multi-axle vehicles for cross-border and domestic cargo transit.'
  },
  {
    icon: FileText,
    title: 'Customs Clearance',
    description: 'Expert classification, duty calculation, customs audit, documentation preparation, and port liaisoning support.'
  },
  {
    icon: Boxes,
    title: 'Warehousing & Storage',
    description: 'Secure, clean, dry, and cold-storage warehouse facilities to store spices, fruits, grains, and industrial merchandise.'
  },
  {
    icon: MapPin,
    title: 'Door-to-Door Delivery',
    description: 'End-to-end shipping solutions taking custody at supplier premises and delivering directly to buyer doorsteps.'
  }
];

export default function Services({ onNavigate }) {
  return (
    <section id="services" className="py-24 bg-primary relative overflow-hidden">
      {/* Background visual graphics */}
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute left-1/3 top-1/4 w-96 h-96 bg-secondary/15 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-gold font-bold">Solutions Portfolio</span>
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-white mt-2 leading-tight">
            Our Trading & Logistics Services
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto mt-3 rounded" />
          <p className="text-xs sm:text-sm text-slate-400 font-sans mt-4 font-light leading-relaxed">
            PD International operates a fully integrated logistics network. We coordinate raw material trade routes, freight transport, and final delivery logistics with custom-grade precision.
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesData.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card-corporate hover:bg-primary-light/40 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  {/* Icon */}
                  <div className="bg-secondary p-3 rounded-lg text-gold w-fit group-hover:bg-gold group-hover:text-primary transition-all duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  
                  {/* Title & Description */}
                  <div className="space-y-2">
                    <h3 className="font-serif font-bold text-white text-lg group-hover:text-gold transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed font-sans font-light">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Footer link in card */}
                <button 
                  onClick={() => onNavigate('contact')}
                  className="text-xs text-gold flex items-center space-x-1.5 pt-4 hover:text-gold-light mt-4 w-fit border-t border-white/5 w-full text-left"
                >
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span className="font-sans font-medium tracking-wide">Inquire Service</span>
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic CTA Footer Section */}
        <div className="mt-16 bg-gradient-to-r from-secondary-dark via-secondary to-primary border border-white/10 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-left">
            <h4 className="font-serif font-bold text-white text-xl">Need a Customized Logistic Package?</h4>
            <p className="text-xs text-slate-300 mt-1 font-sans">Get in touch with our operations team for multi-modal logistics quotes.</p>
          </div>
          <button 
            onClick={() => onNavigate('contact')}
            className="btn-gold !py-2.5 !px-6 text-sm"
          >
            Get Custom Quote
          </button>
        </div>

      </div>
    </section>
  );
}
