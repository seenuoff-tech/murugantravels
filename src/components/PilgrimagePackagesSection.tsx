import React from "react";
import { motion } from "motion/react";
import { Star, MapPin, Car } from "lucide-react";

interface PilgrimagePackagesSectionProps {
  onBookNow: (pkg: { type: "one-day-package"; name: string; id: string ; price?: number | string}) => void;
  onViewPackage: (id: string) => void;
}

const PILGRIMAGE_PACKAGES = [
  {
    id: "pkg-pilgrim-guruvayur",
    title: "Coimbatore - Guruvayur - Coimbatore",
    price: 9800.00,
    image: "https://images.unsplash.com/photo-1627856013091-fed6e4e30025?auto=format&fit=crop&q=80&w=800",
    location: "12 Day Packages",
    availability: "5 Car Available",
  },
  {
    id: "pkg-pilgrim-thiruvannamalai",
    title: "Coimbatore - Thiruvannamalai - Coimbatore",
    price: 13300.00,
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&q=80&w=800",
    location: "12 Day Packages",
    availability: "5 Car Available",
  },
  {
    id: "pkg-pilgrim-sabarimala",
    title: "Coimbatore - Sabarimala - Coimbatore",
    price: 16800.00,
    image: "https://images.unsplash.com/photo-1608958416715-dd03d09a7b97?auto=format&fit=crop&q=80&w=800",
    location: "12 Day Packages",
    availability: "5 Car Available",
  },
  {
    id: "pkg-pilgrim-sabarimala-palani",
    title: "Coimbatore - Sabarimala - Palani - Coimbatore",
    price: 17800.00,
    image: "https://images.unsplash.com/photo-1582234372722-50d7ccc30e4a?auto=format&fit=crop&q=80&w=800",
    location: "12 Day Packages",
    availability: "5 Car Available",
  },
  {
    id: "pkg-pilgrim-palani-kanyakumari",
    title: "Coimbatore - Palani - Kanyakumari - Rameshwaram - Madurai - Coimbatore",
    price: 23800.00,
    image: "https://images.unsplash.com/photo-1627856013091-fed6e4e30025?auto=format&fit=crop&q=80&w=800",
    location: "12 Day Packages",
    availability: "5 Car Available",
  }
];

export default function PilgrimagePackagesSection({ onBookNow, onViewPackage }: PilgrimagePackagesSectionProps) {
  return (
    <section className="bg-[#eef5fd] py-16 sm:py-24 min-h-screen relative overflow-hidden" id="pilgrimage-packages">
      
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
            Pilgrimage Tour Packages
          </h2>
          <p className="max-w-4xl text-sm sm:text-base text-slate-600 font-sans leading-relaxed">
            Embark on a spiritual journey with our exclusive pilgrimage packages covering the most sacred temples.
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-8">
          {PILGRIMAGE_PACKAGES.map((pkg, index) => (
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
                  <span>{pkg.availability}</span>
                </div>
                
                {/* Title */}
                <h3 className="font-sans text-base sm:text-[17px] font-bold text-slate-900 leading-snug line-clamp-3 min-h-[48px]">
                  {pkg.title}
                </h3>

                {/* Location and Rating */}
                <div className="flex items-center justify-between text-[11px] sm:text-xs text-slate-500 font-medium">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{pkg.location}</span>
                  </div>
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-slate-800 text-slate-800" />
                    ))}
                  </div>
                </div>

                <div className="flex-1" />

                {/* Price and Button */}
                <div className="flex items-end justify-between pt-2">
                  <div className="flex flex-col">
                    <span className="font-sans text-[17px] sm:text-lg font-bold text-slate-900">
                      ₹{pkg.price.toFixed(2)}
                    </span>
                    <span className="text-[11px] text-slate-500 font-medium uppercase tracking-wider">
                      / Per Package
                    </span>
                  </div>
                  <button
                    onClick={() => onViewPackage(pkg.id)}
                    className="rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 px-5 py-2 text-[11px] sm:text-xs font-bold transition-colors cursor-pointer"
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
