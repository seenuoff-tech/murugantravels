import React from 'react';
import { motion } from "motion/react";
import { ArrowRight, Heart } from 'lucide-react';

const imgOoty = "/img/ooty.jpg";
const imgKodaikanal = "/img/kodaikanal.jpg";
const imgMunnar = "/img/guna_cave.png";

const HONEYMOON_PACKAGES = [
  {
    id: 'hm-1',
    title: 'Coimbatore - Ooty - Coimbatore',
    duration: '2N / 3D',
    image: imgOoty
  },
  {
    id: 'hm-2',
    title: 'Coimbatore - Kodaikanal - Coimbatore',
    duration: '2N / 3D',
    image: imgKodaikanal
  },
  {
    id: 'hm-3',
    title: 'Coimbatore - Munnar - Coimbatore',
    duration: '3N / 4D',
    image: imgMunnar
  },
  {
    id: 'hm-4',
    title: 'Coimbatore - Ooty - Coimbatore',
    duration: '3N / 4D',
    image: imgOoty
  },
  {
    id: 'hm-5',
    title: 'Coimbatore - Kodaikanal - Coimbatore',
    duration: '3N / 4D',
    image: imgKodaikanal
  }
];

export default function HoneymoonSection({ onBookNow }: { onBookNow: (pkg: { type: "standard"; name: string; id: string ; price?: number | string}) => void }) {
  return (
    <section className="py-20 sm:py-28 bg-[#FAF9F6] border-b border-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-orange-600 bg-orange-50 px-3 py-1 rounded-full mb-4">
            <Heart className="w-3 h-3 fill-orange-600" /> Exclusive Romantic Escapes
          </span>
          <h2 className="text-3xl sm:text-4xl font-normal text-slate-900 tracking-tight mb-6 font-sans">
            Best Honey Moon Destinations
          </h2>
          <div className="w-12 h-[2px] bg-slate-300 mb-6"></div>
          <p className="text-sm text-slate-600 max-w-4xl mx-auto leading-relaxed font-sans">
            <span className="font-semibold text-slate-800">Featured Spots:</span> Ooty Centenary Rose Garden, Boat House, Children Park, Government Museum, Dodabeta Peak, Botanical Garden, Coonoor Sims Park, Wax Museum, Ketti Valley View.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {HONEYMOON_PACKAGES.map((pkg, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              key={pkg.id}
              onClick={() => onBookNow({ type: "standard", name: pkg.title, id: pkg.id })}
              className={`group cursor-pointer flex flex-col bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-500 ${
                index === 3 ? 'lg:col-start-1 lg:col-span-1 lg:ml-auto lg:w-full lg:max-w-md' : ''
              } ${
                index === 4 ? 'lg:col-start-2 lg:col-span-1 lg:mr-auto lg:w-full lg:max-w-md' : ''
              }`}
            >
              {/* Image Container */}
              <div className="h-56 overflow-hidden relative">
                <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img 
                  src={pkg.image} 
                  alt={pkg.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-in-out"
                />
                <div className="absolute top-4 right-4 z-20 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded text-[10px] font-bold uppercase tracking-widest text-slate-900 shadow-sm">
                  {pkg.duration}
                </div>
              </div>
              
              {/* Content Container */}
              <div className="p-6 md:p-8 flex flex-col flex-1">
                <h3 className="text-base font-bold text-slate-900 mb-2 font-sans group-hover:text-orange-600 transition-colors leading-snug">
                  {pkg.title}
                </h3>
                
                <div className="mt-auto pt-6 border-t border-slate-100 flex justify-between items-center">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-slate-500 group-hover:text-slate-800 transition-colors">
                    Check Packages
                  </span>
                  <div className="w-8 h-8 rounded-full bg-slate-50 border border-slate-100 group-hover:bg-orange-50 group-hover:border-orange-200 flex items-center justify-center transition-all duration-300">
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-orange-600 transform group-hover:translate-x-0.5 transition-all" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
