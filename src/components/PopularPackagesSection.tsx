import React, { useRef, useEffect } from 'react';
import { motion } from "motion/react";
import { Star, Clock, Users, Car, ChevronLeft, ChevronRight } from 'lucide-react';

const POPULAR_PACKAGES = [
  {
    id: 'pop-1',
    title: 'One Day Tour Packages',
    description: 'Ooty Centenary Rose Garden, Boat House, Children Park, Government Museum, Dodabeta Peak, Botanical Garden, Coonoor Sims Park, Wax Museum , Ketti Valley View.',
    days: '1 days',
    guests: '4-10 guest',
    price: '4275.00',
    image: '/img/pop1.png',
    tag: 'Top Rated'
  },
  {
    id: 'pop-2',
    title: 'Tow Day Tour Packages',
    description: 'Ooty Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Botanical Garden, Dodabetta Peak, Tea Factory, Pine Forest, Kamarajar Dam',
    days: '2 days',
    guests: '4-10 guest',
    price: '8650.00',
    image: '/img/pop2.png',
    tag: 'Top Rated'
  },
  {
    id: 'pop-3',
    title: 'Three Day Tour Packages',
    description: 'From Coimbatore to Munnar & Going to Sightseeing Places like Pothamedu, Athukadu Water Falls, Madupetty Dam & Echo Point, Elephant Lake',
    days: '4 days',
    guests: '4-10 guest',
    price: '10800.00',
    image: '/img/pop3.png',
    tag: 'Best Rated'
  },
  {
    id: 'pop-4',
    title: 'Four Day Tour Packages',
    description: 'From Coimbatore to Munnar & Going to Sightseeing Places like Pothamedu, Athukadu Water Falls, Madupetty Dam & Echo Point, Elephant Lake, Rose Garden, Top Station, Tata Tea Museum.',
    days: '4 days',
    guests: '4-10 guest',
    price: '13700.00',
    image: '/img/pop4.png',
    tag: 'Top Rated'
  },
  {
    id: 'pop-5',
    title: 'Five Day Tour Packages',
    description: 'From Coimbatore to Ooty , Botanical Garden, Ooty Lake ( Boat House), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, Wax Museum.',
    days: '5 days',
    guests: '4-10 guest',
    price: '16800.00',
    image: '/img/pop5.png',
    tag: 'Top Rated'
  },
  {
    id: 'pop-6',
    title: 'Six Day Tour Packages',
    description: 'From Coimbatore to Ooty , Botanical Garden, Ooty Lake ( Boat House), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, Wax Museum.',
    days: '6 days',
    guests: '4-10 guest',
    price: '18900.00',
    image: '/img/pop6.png',
    tag: 'Top Rated'
  },
  {
    id: 'pop-7',
    title: 'Seven Day Tour Packages',
    description: "Coimbatore to Coonoor MRC Military Camp (Outside View), Dolphin's Nose, Lamb's Rock, Tea Gardens, Sims Park, Wax Museum, Ketti Valley View, Nilgiri Mountain Railway and to Ooty.",
    days: '7 days',
    guests: '4-10 guest',
    price: '25800.00',
    image: '/img/pop7.png',
    tag: 'Top Rated'
  },
  {
    id: 'pop-8',
    title: 'Eight Day Tour Packages',
    description: 'Coimbatore to Ooty, After checkin the hotel, Move to Local sightseeing Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, Night sstay in hotel.',
    days: '8 days',
    guests: '4-10 guest',
    price: '26800.00',
    image: '/img/pop8.png',
    tag: 'Top Rated'
  }
];

export default function PopularPackagesSection({ onBookNow }: { onBookNow: (pkg: { type: "standard"; name: string; id: string ; price?: number | string}) => void }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth > 768 ? clientWidth / 2 : clientWidth; // Scroll half width on desktop, full width on mobile
      const scrollTo = direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (scrollRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
        // If reached the end, snap back to start
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          scroll('right');
        }
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 bg-[#F4F6F8] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-4xl">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">Popular Tour Packages</h2>
            <p className="text-sm text-slate-500 leading-relaxed">
              Kavya Tours &amp; Travels Coimbatore in Coimbatore is a pioneer in tours and travels industry with the expertise to deliver the best in class car hire and Package Tours services. Ever since its commencement Kavya Tours &amp; Travels Coimbatore in Coimbatore had turned out to be one of the most innovative Car Rental Service providers in and around Coimbatore.
            </p>
          </div>
          
          {/* Navigation Controls */}
          <div className="flex items-center gap-3 shrink-0">
            <button 
              onClick={() => scroll('left')}
              className="w-12 h-12 flex items-center justify-center rounded-full bg-white border border-slate-200 text-slate-600 hover:text-orange-600 hover:border-orange-200 hover:shadow-md transition-all cursor-pointer"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="w-12 h-12 flex items-center justify-center rounded-full bg-white border border-slate-200 text-slate-600 hover:text-orange-600 hover:border-orange-200 hover:shadow-md transition-all cursor-pointer"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative -mx-4 sm:mx-0">
          <div 
            ref={scrollRef}
            className="flex gap-6 lg:gap-8 overflow-x-auto pb-8 pt-4 px-4 sm:px-0 snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {POPULAR_PACKAGES.map((pkg, index) => (
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                key={pkg.id} 
                className="w-[85vw] sm:w-[340px] lg:w-[380px] snap-start bg-white rounded-[24px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col h-full group shrink-0"
              >
                {/* Image Header */}
                <div className="h-56 relative">
                  <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover rounded-b-[20px]" />
                  <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-[11px] font-bold text-orange-500 shadow-sm">
                    {pkg.tag}
                  </div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur p-2 rounded-full shadow-sm">
                    <Car className="w-4 h-4 text-slate-700" />
                  </div>
                  {/* Rating badge overlapping the image and content */}
                  <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white px-4 py-1.5 rounded-full shadow-md border border-slate-100 flex items-center gap-1.5 whitespace-nowrap z-10">
                    <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                    <span className="font-bold text-xs text-slate-800">4.6</span>
                    <span className="text-[10px] text-slate-500">(181 reviews)</span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 pt-8 flex flex-col flex-1">
                  <h3 className="font-bold text-lg text-slate-900 mb-3">{pkg.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed mb-6 line-clamp-4 flex-1">
                    {pkg.description}
                  </p>

                  <div className="flex items-center gap-4 text-xs text-slate-500 mb-6 font-medium">
                    <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {pkg.days}</span>
                    <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5" /> {pkg.guests}</span>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-auto">
                    <div>
                      <div className="font-bold text-[18px] text-slate-900">₹ {pkg.price}</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">/ Per Packages</div>
                    </div>
                    <button 
                      onClick={() => onBookNow({ type: 'standard', name: pkg.title, id: pkg.id , price: pkg.price })}
                      className="bg-[#F3F4F6] hover:bg-[#E5E7EB] text-slate-800 text-xs font-bold px-5 py-2.5 rounded-xl transition-colors cursor-pointer"
                    >
                      Book Now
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
