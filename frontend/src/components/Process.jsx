import React from 'react';
import { motion } from 'framer-motion';
import { 
  FileSearch, 
  Files, 
  Package, 
  Container, 
  FileCheck, 
  Truck 
} from 'lucide-react';

const workflowSteps = [
  {
    step: '01',
    icon: FileSearch,
    title: 'Product Inquiry',
    description: 'Submit product specs, volume, and target shipping address. Our desk responds with a detailed pro-forma quote.'
  },
  {
    step: '02',
    icon: Files,
    title: 'Documentation',
    description: 'We compile the legal bills, phytosanitary certifications, trade agreements, and insurance policies.'
  },
  {
    step: '03',
    icon: Package,
    title: 'Custom Packaging',
    description: 'Products are sorted, graded, and sealed in export-quality vacuum wrap or protective containers to ensure zero damage.'
  },
  {
    step: '04',
    icon: Container,
    title: 'Global Shipping',
    description: 'Cargo is loaded onto ocean vessels or express aircraft under strict cold-chain or secure dry logs management.'
  },
  {
    step: '05',
    icon: FileCheck,
    title: 'Customs Clearance',
    description: 'Our certified customs brokers file documents, pay required duties, and secure cargo exit/entry releases.'
  },
  {
    step: '06',
    icon: Truck,
    title: 'Final Mile Delivery',
    description: 'Goods are dispatched from port terminals and delivered straight to your warehouse via our domestic trucks.'
  }
];

export default function Process() {
  return (
    <section id="process" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Decorative gradients */}
      <div className="absolute right-0 bottom-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      <div className="absolute left-0 top-10 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-widest text-gold font-bold">Standard Operating Procedure</span>
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-white mt-2 leading-tight">
            Our Trade Workflow
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto mt-3 rounded" />
          <p className="text-xs sm:text-sm text-slate-400 font-sans mt-4 font-light leading-relaxed">
            From initial negotiations to customs release and port transport, our operations department follows a structured 6-step checklist to ensure seamless shipping.
          </p>
        </div>

        {/* Timeline Grid (Alternating Left/Right layout) */}
        <div className="relative">
          {/* Vertical Connecting Line (Desktop) */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-gold/50 via-secondary to-white/10" />

          <div className="space-y-12 md:space-y-20">
            {workflowSteps.map((item, index) => {
              const Icon = item.icon;
              const isEven = index % 2 === 0;

              return (
                <div key={item.step} className="flex flex-col md:flex-row items-center relative z-10">
                  {/* Left Side Content */}
                  <div className={`w-full md:w-1/2 flex ${isEven ? 'md:justify-end' : 'md:justify-start md:order-2'}`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-50px' }}
                      transition={{ duration: 0.6 }}
                      className="bg-primary/45 border border-white/5 rounded-2xl p-6 md:p-8 max-w-md text-left shadow-lg hover:border-gold/30 transition-all duration-300 relative group"
                    >
                      {/* Accent Step Counter */}
                      <span className="absolute top-4 right-4 text-3xl font-bold font-serif text-gold/15 group-hover:text-gold/25 transition-colors">
                        {item.step}
                      </span>
                      
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="bg-secondary p-2.5 rounded-lg text-gold group-hover:bg-gold group-hover:text-primary transition-all duration-300">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="font-serif font-bold text-white text-lg">{item.title}</h3>
                      </div>
                      
                      <p className="text-xs text-slate-400 font-sans leading-relaxed font-light">
                        {item.description}
                      </p>
                    </motion.div>
                  </div>

                  {/* Central Node Badge */}
                  <div className="my-4 md:my-0 flex items-center justify-center relative z-20">
                    <div className="bg-primary-dark border-2 border-gold rounded-full w-10 h-10 flex items-center justify-center text-gold text-xs font-bold font-serif shadow-lg shadow-gold/20">
                      {item.step}
                    </div>
                  </div>

                  {/* Right Side Empty Space (Desktop Alignment Placeholder) */}
                  <div className={`hidden md:block w-full md:w-1/2 ${isEven ? 'md:order-2' : ''}`} />
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
