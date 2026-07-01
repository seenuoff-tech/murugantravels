import React from 'react';
import { ShieldCheck, Headset, FileText, Wrench, ArrowRight } from 'lucide-react';

const FeatureCard = ({ icon, title, desc, iconBg }: { icon: React.ReactNode, title: string, desc: string, iconBg: string }) => (
  <div className="flex gap-4 group max-w-sm">
    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-sm ${iconBg}`}>
      {icon}
    </div>
    <div>
      <h3 className="font-bold text-slate-900 mb-2">{title}</h3>
      <p className="text-[13px] text-slate-500 leading-relaxed mb-3">
        {desc}
      </p>
      <a href="#home-welcome" className="inline-flex items-center gap-1 text-[13px] font-bold text-slate-700 hover:text-orange-500 transition-colors">
        Learn More <ArrowRight className="w-3 h-3" />
      </a>
    </div>
  </div>
);

export default function FeaturesSection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Dashed line background SVG connecting items */}
      <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 z-0 opacity-40 pointer-events-none hidden lg:block">
        <svg width="100%" height="200" viewBox="0 0 1440 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M-100 100 C 200 100, 300 180, 500 180 C 700 180, 750 20, 950 20 C 1150 20, 1250 100, 1540 100" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="6 6" />
          <circle cx="250" cy="130" r="4" fill="#94A3B8" />
          <circle cx="1150" cy="70" r="4" fill="#94A3B8" />
        </svg>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-[1fr_auto_1fr] gap-12 lg:gap-8 items-center">
          
          {/* Left Features */}
          <div className="flex flex-col gap-12 sm:items-center lg:items-end text-left">
            <FeatureCard 
              icon={<ShieldCheck className="w-6 h-6 text-orange-500" />} 
              iconBg="bg-orange-50"
              title="Security Assurance" 
              desc="Security assurance is a process that ensures a system meets its security requirements and is resilient against vulnerabilities, involving activities like threat analysis, penetration testing, and providing recommendations for mitigation." 
            />
            <FeatureCard 
              icon={<Headset className="w-6 h-6 text-red-500" />} 
              iconBg="bg-red-50"
              title="Customer Support" 
              desc="24/7 Customer Support. Dedicated 24/7 support services to help our customers. Cost Effective. Competitive pricing for vehicle rental and tour packages." 
            />
          </div>

          {/* Center Image */}
          <div className="relative flex justify-center px-8 lg:px-0 mt-10 lg:mt-0">
            {/* Main traveler image */}
            <div className="relative w-64 sm:w-80 lg:w-96 mx-auto">
              <img 
                src="/img/happy_traveler.png" 
                alt="Happy Traveler" 
                className="w-full h-auto object-contain scale-110 mix-blend-darken"
              />
              
              {/* Floating Phone Number Pill */}
              <div className="absolute bottom-12 -left-6 sm:-left-12 bg-white px-5 py-2.5 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-slate-100 flex items-center font-bold text-orange-500 text-sm z-20 transition-transform hover:scale-105">
                +91-96559 75077
              </div>
            </div>
          </div>

          {/* Right Features */}
          <div className="flex flex-col gap-12 sm:items-center lg:items-start text-left">
            <FeatureCard 
              icon={<FileText className="w-6 h-6 text-green-500" />} 
              iconBg="bg-green-50"
              title="Transparent Policies" 
              desc="Transparency helps everyone in the workforce understand the current state of the business, the strategy, and how every employee can contribute." 
            />
            <FeatureCard 
              icon={<Wrench className="w-6 h-6 text-cyan-500" />} 
              iconBg="bg-cyan-50"
              title="Vehicle Support" 
              desc="Get 24/7 Car, Bike & EV's roadside assistance service across India. ReadyAssist provides emergency on-spot breakdown support with fastest reach time." 
            />
          </div>

        </div>
      </div>
    </section>
  );
}
