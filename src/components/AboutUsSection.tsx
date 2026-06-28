import React from 'react';
import { ChevronsRight } from 'lucide-react';

export default function AboutUsSection() {
  return (
    <section className="py-24 relative bg-gradient-to-r from-orange-50/40 via-white to-transparent overflow-hidden">
      {/* Background decorations */}
      <div className="absolute left-[-5%] top-[20%] w-[30%] h-[60%] border-[2px] border-dashed border-orange-200/60 rounded-full z-0 pointer-events-none" />
      <div className="absolute right-0 bottom-0 opacity-[0.03] w-1/2 h-full bg-[url('https://cdn-icons-png.flaticon.com/512/3069/3069155.png')] bg-contain bg-no-repeat bg-right-bottom z-0 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left: Images Composition */}
          <div className="relative pt-10 pb-20 pr-10">
             {/* Back Image (Rafting style) */}
             <div className="relative z-10 w-4/5 h-[350px]">
                <img 
                  src="https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&q=80&w=800" 
                  alt="River Rafting Adventure" 
                  className="w-full h-full object-cover rounded-tl-[100px] rounded-tr-lg rounded-bl-lg rounded-br-lg shadow-xl"
                />
             </div>
             
             {/* Front Image (Jumping style) */}
             <div className="absolute bottom-0 right-0 w-[65%] h-[300px] z-20 border-[10px] border-white rounded-tl-lg rounded-bl-lg rounded-tr-lg rounded-br-[100px] shadow-2xl overflow-hidden bg-white">
                <img 
                  src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&q=80&w=800" 
                  alt="Happy traveler jumping" 
                  className="w-full h-full object-cover"
                />
             </div>
             
             {/* Green bar decoration */}
             <div className="absolute top-[20%] right-0 w-3.5 h-32 bg-[#1BBA53] rounded-full z-0"></div>
          </div>

          {/* Right: Content */}
          <div className="lg:pl-6 mt-12 lg:mt-0">
             {/* Tagline */}
             <div className="inline-block bg-[#FFF0E5] text-[#FF7A28] px-4 py-1.5 rounded text-xs sm:text-sm font-medium mb-6 font-serif italic tracking-wide">
               Best Travel Agency from Coimbatore, Tamil Nadu, South India.
             </div>
             
             {/* Heading */}
             <h2 className="text-4xl sm:text-[44px] font-bold mb-6 leading-tight">
               <span className="text-[#FF7A28] block mb-2">About</span>
               <span className="text-[#FF7A28] italic">Kavya Tours </span>
               <span className="text-[#1BBA53] italic">&amp; Travels</span>
             </h2>
             
             {/* Description */}
             <p className="text-slate-500 text-sm sm:text-[15px] leading-loose mb-10 text-justify">
               Kavya Tours &amp; Travels is a professional tour operator in Coimbatore, Tamil Nadu, South India. With over 20 years of experience in the travel industry, the company has grown in strength and stature across Tamil Nadu and South India. Today, Kavya Tours &amp; Travels caters to diverse domestic travel needs, specializing in curated hill station and pilgrimage tours. We are a leading travel agency providing comprehensive and premium tour packages for Ooty, Kodaikanal, Munnar, Kerala, and major spiritual destinations across South India. Moreover, we are recognized as one of the most trusted tour operators and premium car rental service providers in the region.
             </p>

             {/* CTA Button */}
             <button className="bg-[#FF7A28] hover:bg-[#F06A18] text-white font-bold py-3.5 px-7 rounded-full flex items-center gap-3 transition-colors shadow-lg shadow-orange-500/30 group cursor-pointer">
               <span className="tracking-wide">Discover More</span>
               <span className="bg-white text-[#FF7A28] rounded-full w-8 h-8 flex items-center justify-center transition-transform group-hover:scale-110">
                 <ChevronsRight className="w-5 h-5" />
               </span>
             </button>
          </div>

        </div>
      </div>
    </section>
  );
}
