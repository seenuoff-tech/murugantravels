const fs = require('fs');

const content = `import React from "react";
import { Star, MapPin, Car } from "lucide-react";

import imgOoty from "../../public/img/ooty.jpg";
import imgPop4 from "../../public/img/pop4.png";
import imgPop6 from "../../public/img/pop6.png";
import imgKodaikanal from "../../public/img/kodaikanal.jpg";
import imgPop8 from "../../public/img/pop8.png";
import imgMunnar from "../../public/img/guna_cave.png";
import imgMysore from "../../public/img/coorg_mysore_tour.png";
import imgPop5 from "../../public/img/pop5.png";

interface SixDayPackagesSectionProps {
  onBookNow: (pkg: { type: "one-day-package"; name: string; id: string }) => void;
  onViewPackage: (id: string) => void;
}

const SIX_DAY_PACKAGES = [
  { id: "pkg-6day-1", title: "Coimbatore - Ooty - Coimbatore", price: 18900, image: imgOoty },
  { id: "pkg-6day-2", title: "Coimbatore - Ooty - Kodaikanal - Coimbatore", price: 21800, image: imgPop6 },
  { id: "pkg-6day-3", title: "Coimbatore - Ooty - Munnar - Coimbatore", price: 22800, image: imgMunnar },
  { id: "pkg-6day-4", title: "Coimbatore - Kodaikanal - Munnar - Coimbatore", price: 22800, image: imgKodaikanal },
  { id: "pkg-6day-5", title: "Coimbatore - Ooty - Kodaikanal - Madurai", price: 23800, image: imgPop4 },
  { id: "pkg-6day-6", title: "Coimbatore - Munnar - Thekkady - Kumarakom - Cochin - Coimbatore", price: 24950, image: imgPop8 },
  { id: "pkg-6day-7", title: "Coimbatore - Munnar - Thekkady - Alleppey - Cochin - Coimbatore", price: 25200, image: imgPop5 },
  { id: "pkg-6day-8", title: "Coimbatore - Ooty - Coorg - Mysore - Coimbatore", price: 25400, image: imgMysore },
  { id: "pkg-6day-9", title: "Coimbatore - Ooty - Kodaikanal - Munnar - Coimbatore", price: 25800, image: imgOoty },
  { id: "pkg-6day-10", title: "Coimbatore - Ooty - Mysore - Bangalore", price: 25800, image: imgPop6 },
  { id: "pkg-6day-11", title: "Coimbatore - Ooty - Wayanad - Coorg - Coimbatore", price: 25800, image: imgMunnar },
  { id: "pkg-6day-12", title: "Coimbatore - Kodaikanal - Munnar - Thekkady - Alleppey - Cochin - Coimbatore", price: 25800, image: imgKodaikanal },
  { id: "pkg-6day-13", title: "Bangalore - Mysore - Ooty - Coimbatore", price: 26800, image: imgPop4 },
  { id: "pkg-6day-14", title: "Coimbatore - Ooty - Coorg - Mysore - Bangalore", price: 28100, image: imgMysore },
  { id: "pkg-6day-15", title: "Coimbatore - Kodaikanal - Ooty - Mysore - Coimbatore", price: 28100, image: imgPop8 },
  { id: "pkg-6day-16", title: "Coimbatore - Munnar - Thekkady - Kovalam - Trivandrum - Coimbatore", price: 28800, image: imgPop5 },
  { id: "pkg-6day-17", title: "Coimbatore - Ooty - Wayanad - Coorg - Bangalore", price: 29800, image: imgOoty },
  { id: "pkg-6day-18", title: "Bangalore - Mysore - Ooty - Bangalore", price: 29800, image: imgPop6 },
  { id: "pkg-6day-19", title: "Coimbatore - Kodaikanal - Ooty - Mysore - Bangalore", price: 30800, image: imgMysore }
];

export default function SixDayPackagesSection({ onBookNow, onViewPackage }: SixDayPackagesSectionProps) {
  return (
    <section className="bg-[#eef5fd] py-16 sm:py-24 min-h-screen relative overflow-hidden" id="six-day-packages">
      
      {/* Decorative Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(150,180,250,0.15) 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute w-[200%] h-[200%] top-[-50%] left-[-50%] opacity-10 stroke-blue-300 fill-none" strokeWidth="0.2">
           <path d="M0,50 Q25,30 50,50 T100,50 T150,50 T200,50 M0,60 Q25,40 50,60 T100,60 T150,60 T200,60 M0,70 Q25,50 50,70 T100,70 T150,70 T200,70 M0,40 Q25,20 50,40 T100,40 T150,40 T200,40" />
        </svg>
      </div>

      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Text */}
        <div className="flex flex-col items-center text-center mb-16 space-y-4">
          <h2 className="font-sans text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            Kavya Tours & Travels Coimbatore - Six Days Tour Packages
          </h2>
          <p className="max-w-4xl text-sm sm:text-base text-slate-600 font-sans leading-relaxed">
            Experience our meticulously planned six-day getaways, offering a perfect blend of sightseeing, relaxation, and memorable journeys. 
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-8">
          {SIX_DAY_PACKAGES.map((pkg) => (
            <div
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
                
                {/* Availability Badge overlapping the top of the white card */}
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-[12px] font-bold text-black shadow-sm border border-slate-100 whitespace-nowrap">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span>10 Car Avaliable</span>
                </div>
                
                {/* Title */}
                <h3 className="font-sans text-base sm:text-[17px] font-bold text-slate-900 leading-snug line-clamp-2 min-h-[48px]">
                  {pkg.title}
                </h3>

                {/* Location and Rating */}
                <div className="flex items-center justify-between text-[11px] sm:text-xs text-slate-500 font-medium">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>6 Day Packages</span>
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
                    className="rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 px-5 py-2 text-[11px] sm:text-xs font-bold transition-colors"
                  >
                    View Packages
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
`;

fs.writeFileSync('d:/Own prjct/kavya-tours/src/components/SixDayPackagesSection.tsx', content);

// Update App.tsx
let appContent = fs.readFileSync('d:/Own prjct/kavya-tours/src/App.tsx', 'utf8');

// Insert import
const importFive = "import FiveDayPackagesSection from \"./components/FiveDayPackagesSection\";\n";
const importSix = "import SixDayPackagesSection from \"./components/SixDayPackagesSection\";\n";
if (!appContent.includes(importSix)) {
  appContent = appContent.replace(importFive, importFive + importSix);
}

// Insert rendering logic
const renderFive = `        {currentView === "pkg-five-days" && (
          <FiveDayPackagesSection onBookNow={handleBookNowTrigger} onViewPackage={(id) => setCurrentView(\`package-detail-\${id}\`)} />
        )}

`;
const renderSix = `        {currentView === "pkg-six-days" && (
          <SixDayPackagesSection onBookNow={handleBookNowTrigger} onViewPackage={(id) => setCurrentView(\`package-detail-\${id}\`)} />
        )}

`;

if (!appContent.includes("currentView === \"pkg-six-days\"")) {
  appContent = appContent.replace(renderFive, renderFive + renderSix);
}

fs.writeFileSync('d:/Own prjct/kavya-tours/src/App.tsx', appContent);
console.log("Successfully created SixDayPackagesSection.tsx and updated App.tsx");
