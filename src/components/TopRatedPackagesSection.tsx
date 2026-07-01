import React, { useRef } from 'react';
import { motion } from "motion/react";
import { Star, MapPin, Car, ChevronLeft, ChevronRight } from 'lucide-react';

const TOP_RATED_PACKAGES = [
  {
    id: 'tr-1',
    title: 'Coimbatore - Valparai - Coimbatore',
    days: '1 Day Packages',
    price: '7400.00',
    cars: 7,
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'tr-2',
    title: 'Coimbatore - Ooty - Coimbatore - 3N / 4D',
    days: '4 Day Packages',
    price: '13800.00',
    cars: 4,
    image: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'tr-3',
    title: 'Coimbatore - Munnar - Coimbatore - 2N / 3D',
    days: '3 Day Packages',
    price: '13600.00',
    cars: 4,
    image: '/img/guna_cave.png'
  },
  {
    id: 'tr-4',
    title: 'Coimbatore - Munnar - Coimbatore',
    days: '1 Day Packages',
    price: '8950.00',
    cars: 7,
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'tr-5',
    title: 'Coimbatore - Ooty - Mysore - Coorg - Bangalore',
    days: '5 Day Packages',
    price: '25500.00',
    cars: 11,
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'tr-6',
    title: 'Coimbatore - Rameshwaram - Coimbatore',
    days: '2 Day Packages',
    price: '13900.00',
    cars: 8,
    image: '/img/rameswaram_beach.png'
  },
  {
    id: 'tr-7',
    title: 'Coimbatore - Kodaikanal - Munnar - Thekkady - Alleppey - Cochin - Coimbatore',
    days: '6 Day Packages',
    price: '25800.00',
    cars: 10,
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'tr-8',
    title: 'Coimbatore - Ooty - Kodaikanal - Madurai',
    days: '6 Day Packages',
    price: '23800.00',
    cars: 10,
    image: 'https://images.unsplash.com/photo-1627856013091-fed6e4e30025?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'tr-9',
    title: 'Coimbatore - Ooty - Coorg - Mysore - Bangalore',
    days: '6 Day Packages',
    price: '28100.00',
    cars: 10,
    image: '/img/coorg_mysore_tour.png'
  },
  {
    id: 'tr-10',
    title: 'Coimbatore - Ooty - Mysore - Coimbatore',
    days: '3 Day Packages',
    price: '14800.00',
    cars: 8,
    image: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=800'
  }
];

export default function TopRatedPackagesSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth > 768 ? clientWidth / 2 : clientWidth;
      const scrollTo = direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-24 bg-[#FCFBF8] relative overflow-hidden" style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M54.627 0l.83.83v58.34l-.83.83H5.373l-.83-.83V.83l.83-.83h49.254zM53.5 2H6.5v56h47V2zM15 15h30v30H15V15zm2 2v26h26V17H17z' fill='%23f1ede4' fill-opacity='0.4' fill-rule='evenodd'/%3E%3C/svg%3E")`
    }}>
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Area */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Best Top Rated Packages</h2>
            <p className="text-[13px] text-slate-500">Favorite destinations based on customer reviews</p>
          </div>
          
          {/* Navigation Controls */}
          <div className="flex items-center justify-center gap-2 shrink-0">
            <button 
              onClick={() => scroll('left')}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-200/60 hover:bg-slate-300 text-slate-600 transition-colors cursor-pointer"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-200/60 hover:bg-slate-300 text-slate-600 transition-colors cursor-pointer"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative -mx-4 sm:mx-0">
          <div 
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto pb-8 pt-4 px-4 sm:px-0 snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {TOP_RATED_PACKAGES.map((pkg, index) => (
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                key={pkg.id} 
                className="w-[85vw] sm:w-[320px] lg:w-[340px] snap-start bg-white rounded-3xl overflow-visible shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-slate-100 flex flex-col h-full group shrink-0"
              >
                {/* Image Header */}
                <div className="relative h-[220px] w-full p-2.5 pb-0">
                  <div className="w-full h-full relative">
                    <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover rounded-[20px]" />
                    
                    {/* Car Icon Pill */}
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur w-7 h-7 rounded-full flex items-center justify-center shadow-sm">
                      <Car className="w-3.5 h-3.5 text-slate-700" />
                    </div>
                    
                    {/* Floating Availability Tag */}
                    <div className="absolute -bottom-3 right-6 bg-white px-3 py-1.5 rounded-full shadow-[0_4px_12px_rgb(0,0,0,0.08)] border border-slate-100 flex items-center gap-1.5 z-10">
                      <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                      <span className="text-[11px] font-bold text-slate-900">{pkg.cars} Car Avaliable</span>
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 pt-7 flex flex-col flex-1">
                  <h3 className="font-bold text-[15px] text-slate-900 mb-4 leading-relaxed line-clamp-2 min-h-[46px]">
                    {pkg.title}
                  </h3>

                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-1.5 text-slate-400">
                      <MapPin className="w-3.5 h-3.5" />
                      <span className="text-[11px]">{pkg.days}</span>
                    </div>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-slate-900 text-slate-900" />
                      ))}
                    </div>
                  </div>

                  <div className="flex items-end justify-between mt-auto border-t border-slate-100 pt-5">
                    <div>
                      <div className="font-bold text-[17px] text-slate-900">₹{pkg.price}</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">/ Per Package</div>
                    </div>
                    <button className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-[11px] font-bold px-4 py-2.5 rounded-lg transition-colors cursor-pointer">
                      View Packages
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <style dangerouslySetInnerHTML={{__html: `
            div::-webkit-scrollbar {
              display: none;
            }
          `}} />
        </div>
      </div>
    </section>
  );
}
