import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Ship, Plane, Navigation, Globe, MapPin } from 'lucide-react';

const destinations = [
  { name: 'United Arab Emirates (UAE)', port: 'Jebel Ali Port, Dubai', timeAir: '4 hrs', timeSea: '5 days', type: 'Export & Import', coords: { x: 520, y: 155 } },
  { name: 'United States (USA)', port: 'Port of LA / NY', timeAir: '16 hrs', timeSea: '22 days', type: 'Export', coords: { x: 220, y: 120 } },
  { name: 'United Kingdom (UK)', port: 'Port of Felixstowe, London', timeAir: '9 hrs', timeSea: '18 days', type: 'Export & Import', coords: { x: 440, y: 100 } },
  { name: 'China', port: 'Port of Shanghai', timeAir: '5 hrs', timeSea: '8 days', type: 'Import', coords: { x: 670, y: 140 } },
  { name: 'Singapore', port: 'Port of Singapore', timeAir: '4.5 hrs', timeSea: '6 days', type: 'Export & Import', coords: { x: 630, y: 200 } },
  { name: 'Australia', port: 'Port of Melbourne', timeAir: '12 hrs', timeSea: '16 days', type: 'Export', coords: { x: 740, y: 250 } },
  { name: 'Germany', port: 'Port of Hamburg', timeAir: '9.5 hrs', timeSea: '19 days', type: 'Export & Import', coords: { x: 470, y: 95 } },
  { name: 'Japan', port: 'Port of Tokyo', timeAir: '8 hrs', timeSea: '14 days', type: 'Export', coords: { x: 720, y: 110 } },
  { name: 'Canada', port: 'Port of Vancouver', timeAir: '15 hrs', timeSea: '24 days', type: 'Export', coords: { x: 160, y: 100 } },
  { name: 'Netherlands', port: 'Port of Rotterdam', timeAir: '9 hrs', timeSea: '17 days', type: 'Export & Import', coords: { x: 450, y: 90 } },
  { name: 'Saudi Arabia', port: 'King Abdullah Port, Jeddah', timeAir: '5 hrs', timeSea: '7 days', type: 'Export & Import', coords: { x: 505, y: 175 } }
];

export default function GlobalShipping() {
  const [selectedHub, setSelectedHub] = useState(destinations[0]);

  return (
    <section id="shipping" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Decorative backdrop */}
      <div className="absolute left-10 bottom-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      <div className="absolute right-1/4 top-10 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-gold font-bold">Global Freight Network</span>
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-white mt-2 leading-tight">
            International Trade Routes
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto mt-3 rounded" />
          <p className="text-xs sm:text-sm text-slate-400 font-sans mt-4 font-light leading-relaxed">
            Our logistics infrastructure spans major ocean trade lanes and air cargo corridors. We guarantee smooth port-to-port and door-to-door transit times.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Map Column (SVG illustration) */}
          <div className="lg:col-span-8 bg-primary/40 border border-white/5 rounded-2xl p-4 md:p-6 shadow-2xl relative overflow-hidden">
            <div className="text-left mb-4">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest font-sans">Global Routing Grid</span>
            </div>

            {/* SVG World Map Illustration */}
            <div className="relative w-full aspect-[16/9] min-h-[300px]">
              <svg 
                viewBox="0 0 900 360" 
                className="w-full h-full text-slate-700 select-none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  {/* Grid pattern for a high-tech shipping map look */}
                  <pattern id="map-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                    <path d="M 30 0 L 0 0 0 30" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.08" />
                  </pattern>
                </defs>

                {/* High-tech navigation grid background */}
                <rect width="100%" height="100%" fill="url(#map-grid)" className="text-slate-500/30" />

                {/* Stylized World Continent Outlines */}
                <g fill="currentColor" opacity="0.08" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.2">
                  {/* North America */}
                  <path d="M 60,50 L 80,60 L 120,50 L 240,50 L 260,70 L 260,90 L 230,120 L 245,135 L 235,145 L 200,140 L 180,175 L 170,175 L 175,150 L 155,140 L 130,140 L 105,120 L 85,120 L 75,95 Z" />
                  {/* South America */}
                  <path d="M 180,180 L 205,185 L 230,195 L 245,215 L 235,245 L 210,290 L 195,330 L 190,330 L 185,300 L 175,250 L 175,210 Z" />
                  {/* Europe */}
                  <path d="M 400,60 L 420,50 L 440,55 L 460,50 L 475,70 L 485,75 L 490,95 L 475,115 L 460,125 L 440,125 L 420,115 L 415,95 Z" />
                  {/* Africa */}
                  <path d="M 410,150 L 450,145 L 490,155 L 505,180 L 515,200 L 525,215 L 510,250 L 485,295 L 480,295 L 460,260 L 440,240 L 420,210 L 410,180 Z" />
                  {/* Asia */}
                  <path d="M 490,65 L 520,55 L 600,45 L 700,45 L 750,55 L 780,75 L 790,110 L 760,135 L 740,140 L 730,155 L 700,175 L 675,185 L 655,215 L 640,210 L 635,190 L 610,185 L 590,175 L 565,180 L 555,165 L 545,150 L 515,140 Z" />
                  {/* Australia */}
                  <path d="M 720,240 L 750,235 L 780,245 L 795,260 L 790,285 L 765,295 L 745,290 L 725,275 Z" />
                  {/* Greenland */}
                  <path d="M 270,30 L 305,25 L 320,40 L 290,65 L 265,55 Z" />
                </g>

                {/* India HQ Base Coordinate (Center Hub) */}
                <g transform="translate(585, 160)">
                  <circle r="8" fill="#D4AF37" className="animate-ping opacity-60" />
                  <circle r="4" fill="#D4AF37" />
                  <text y="-10" x="-20" className="map-label-hq" fontSize="10" fontWeight="bold" fontFamily="sans-serif">INDIA HQ</text>
                </g>

                {/* Connection Arcs from India HQ (585, 160) to destinations */}
                {destinations.map((dest) => {
                  const isSelected = selectedHub.name === dest.name;
                  return (
                    <g key={dest.name}>
                      {/* Connection Line */}
                      <path 
                        d={`M 585 160 Q ${(585 + dest.coords.x) / 2} ${(160 + dest.coords.y) / 2 - 40} ${dest.coords.x} ${dest.coords.y}`}
                        fill="none"
                        className={isSelected ? 'map-line-active' : 'map-line-inactive'}
                      />
                      
                      {/* Destination Point */}
                      <g 
                        transform={`translate(${dest.coords.x}, ${dest.coords.y})`}
                        onClick={() => setSelectedHub(dest)}
                        className="cursor-pointer group"
                      >
                        {isSelected && (
                          <circle r="8" fill="#D4AF37" className="animate-ping opacity-60" />
                        )}
                        <circle 
                          r={isSelected ? '6' : '4'} 
                          fill={isSelected ? '#D4AF37' : '#285382'} 
                          className="hover:fill-[#D4AF37] transition-all"
                        />
                      </g>
                    </g>
                  );
                })}
              </svg>

              {/* Floating Instructions */}
              <div className="absolute bottom-4 left-4 bg-primary-dark/80 backdrop-blur-sm border border-white/10 px-3 py-1.5 rounded-lg text-[10px] text-slate-400 font-sans">
                Click on the dots to view port transit metrics.
              </div>
            </div>
          </div>

          {/* Details Column */}
          <div className="lg:col-span-4 flex flex-col space-y-6 text-left">
            <div className="bg-slate-950 border border-white/5 rounded-2xl p-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-gold" />
              
              <div className="space-y-4">
                <div>
                  <span className="text-[10px] text-gold font-bold uppercase tracking-widest font-sans">Selected Gateway Hub</span>
                  <h3 className="font-serif font-bold text-white text-xl mt-1">{selectedHub.name}</h3>
                </div>

                <div className="space-y-3 font-sans text-xs">
                  <div className="flex items-center space-x-2 text-slate-300">
                    <MapPin className="w-4 h-4 text-gold flex-shrink-0" />
                    <span><strong>Primary Port:</strong> {selectedHub.port}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-slate-300">
                    <Navigation className="w-4 h-4 text-gold flex-shrink-0" />
                    <span><strong>Trade Operations:</strong> {selectedHub.type}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-slate-300">
                    <Plane className="w-4 h-4 text-gold flex-shrink-0" />
                    <span><strong>Transit (Air):</strong> ~ {selectedHub.timeAir}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-slate-300">
                    <Ship className="w-4 h-4 text-gold flex-shrink-0" />
                    <span><strong>Transit (Sea):</strong> ~ {selectedHub.timeSea}</span>
                  </div>
                </div>

                <div className="bg-primary-light/35 border border-white/5 rounded-lg p-3 text-[11px] text-slate-400 leading-relaxed font-sans">
                  Customs declaration clearance is executed prior to arrival. Electronic Bill of Lading (eBL) transfer available for faster container release.
                </div>
              </div>
            </div>

            {/* Quick stats panel */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-primary/50 border border-white/5 rounded-xl p-4">
                <Globe className="w-6 h-6 text-gold mb-2" />
                <h4 className="text-xs text-white font-bold font-serif">Hub Locations</h4>
                <p className="text-[10px] text-slate-400 mt-1">6 global corporate offices across continents.</p>
              </div>
              <div className="bg-primary/50 border border-white/5 rounded-xl p-4">
                <Ship className="w-6 h-6 text-gold mb-2" />
                <h4 className="text-xs text-white font-bold font-serif">Vessel Contracts</h4>
                <p className="text-[10px] text-slate-400 mt-1">Partnerships with top shipping alliances.</p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
