import React from "react";
import { motion } from "motion/react";
import { Star, MapPin, Car } from "lucide-react";

const imgOoty = "/img/ooty.jpg";
const imgPop4 = "/img/pop4.png";
const imgPop6 = "/img/pop6.png";
const imgKodaikanal = "/img/kodaikanal.jpg";
const imgPop8 = "/img/pop8.png";
const imgMunnar = "/img/guna_cave.png";
const imgMysore = "/img/coorg_mysore_tour.png";
const imgPop5 = "/img/pop5.png";

interface SevenDayPackagesSectionProps {
  onBookNow: (pkg: { type: "one-day-package"; name: string; id: string ; price?: number | string}) => void;
  onViewPackage: (id: string) => void;
}

const SEVEN_DAY_PACKAGES = [
  { id: "pkg-7day-1", title: "Coimbatore - Ooty - Kodaikanal - Coimbatore", price: 25800, image: imgPop5 },
  { id: "pkg-7day-2", title: "Coimbatore - Ooty - Kodaikanal - Madurai", price: 26800, image: imgPop4 },
  { id: "pkg-7day-3", title: "Coimbatore - Ooty - Kodaikanal - Munnar - Coimbatore", price: 28000, image: imgMunnar },
  { id: "pkg-7day-4", title: "Coimbatore - Ooty - Mysore - Bangalore", price: 28800, image: imgPop6 },
  { id: "pkg-7day-5", title: "Coimbatore - Ooty - Kodaikanal - Munnar - Cochin", price: 29800, image: imgPop8 },
  { id: "pkg-7day-6", title: "Coimbatore - Ooty - Coorg - Mysore - Bangalore", price: 31100, image: imgOoty },
  { id: "pkg-7day-7", title: "Coimbatore - Ooty - Kodaikanal - Munnar - Thekkady - Alleppey - Coimbatore", price: 31800, image: imgKodaikanal },
  { id: "pkg-7day-8", title: "Coimbatore - Munnar - Thekkady - Alleppey - Kovalam - Coimbatore", price: 33800, image: imgMysore },
  { id: "pkg-7day-9", title: "Coimbatore - Kodaikanal - Ooty - Mysore - Bangalore", price: 34150, image: imgPop4 },
  { id: "pkg-7day-10", title: "Bangalore - Mysore - Ooty - Kodaikanal - Bangalore", price: 34980, image: imgMysore },
  { id: "pkg-7day-11", title: "Bangalore - Mysore - Ooty - Kodaikanal - Coimbatore", price: 35800, image: imgPop6 }
];

export default function SevenDayPackagesSection({ onBookNow, onViewPackage }: SevenDayPackagesSectionProps) {
  return (
    <section className="bg-[#eef5fd] py-16 sm:py-24 min-h-screen relative overflow-hidden" id="seven-day-packages">
      
      {/* Decorative Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(150,180,250,0.15) 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute w-[200%] h-[200%] top-[-50%] left-[-50%] opacity-10 stroke-green-300 fill-none" strokeWidth="0.2">
           <path d="M0,50 Q25,30 50,50 T100,50 T150,50 T200,50 M0,60 Q25,40 50,60 T100,60 T150,60 T200,60 M0,70 Q25,50 50,70 T100,70 T150,70 T200,70 M0,40 Q25,20 50,40 T100,40 T150,40 T200,40" />
        </svg>
      </div>

      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Text */}
        <div className="flex flex-col items-center text-center mb-16 space-y-4">
          <h2 className="font-sans text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            Kavya Tours & Travels - Seven Days Tour Packages
          </h2>
          <p className="max-w-4xl text-sm sm:text-base text-slate-600 font-sans leading-relaxed">
            Experience our meticulously planned seven-day getaways, offering a perfect blend of sightseeing, relaxation, and memorable journeys. 
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-8">
          {SEVEN_DAY_PACKAGES.map((pkg, index) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              key={pkg.id}
              className="group flex flex-col overflow-visible rounded-3xl bg-white shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-xl transition-all duration-300 border border-slate-100"
            >
              {/* Image Section */}
              <div className="relative h-[250px] rounded-t-[30px] overflow-hidden bg-gray-100">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                
                {/* Car Icon Badge */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-sm">
                  <Car className="h-5 w-5 text-black" />
                </div>
              </div>

              {/* Content Body */}
              <div className="relative flex flex-1 flex-col p-6 pt-10 space-y-5 bg-white -mt-8 rounded-[30px] z-10 shadow-[0_-8px_15px_-3px_rgba(0,0,0,0.05)]">
                
                {/* Availability Badge */}
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-[12px] font-bold text-black shadow-sm border border-slate-100 whitespace-nowrap">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span>9 Car Avaliable</span>
                </div>
                
                {/* Title */}
                <h3 className="font-sans text-base sm:text-[17px] font-bold text-slate-900 leading-snug line-clamp-2 min-h-[48px]">
                  {pkg.title}
                </h3>
                
                <div className="flex items-center gap-1.5 text-xs text-slate-500 font-sans">
                  <MapPin className="h-3.5 w-3.5 text-slate-400" />
                  <span>7 Day Packages</span>
                  <div className="ml-auto flex items-center gap-0.5 text-slate-900">
                     <Star className="h-3 w-3 fill-current" />
                     <Star className="h-3 w-3 fill-current" />
                     <Star className="h-3 w-3 fill-current" />
                     <Star className="h-3 w-3 fill-current" />
                     <Star className="h-3 w-3 fill-current" />
                  </div>
                </div>

                <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-100 font-sans">
                  <div className="flex flex-col">
                    <span className="text-[17px] font-extrabold text-slate-900">
                      ₹{pkg.price.toFixed(2)}
                    </span>
                    <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">
                      / Per Package
                    </span>
                  </div>
                  <button 
                    onClick={() => onViewPackage(pkg.id)}
                    className="rounded-full bg-slate-50 px-5 py-2.5 text-[11px] font-bold tracking-wide text-slate-700 transition-all hover:bg-slate-900 hover:text-white border border-slate-200 hover:border-slate-900"
                  >
                    View Packages
                  </button>
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
