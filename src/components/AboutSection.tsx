/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from "react";
import { Shield, Sparkles, Smile, Landmark, Heart, Compass, HeartHandshake, Eye } from "lucide-react";

export default function AboutSection() {
  const widgetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (widgetRef.current && !widgetRef.current.querySelector('script')) {
      const script = document.createElement("script");
      script.src = "https://cdn.trustindex.io/loader.js?890e4b6757301810e146888b124";
      script.defer = true;
      script.async = true;
      widgetRef.current.appendChild(script);
    }
  }, []);

  const stats = [
    { label: "Years Experience", value: "20+" },
    { label: "Happy Pilgrims & Tourists", value: "20,000+" },
    { label: "Verified Vehicles & Cabs", value: "150+" },
    { label: "Curated Fixed Itineraries", value: "45+" },
  ];

  const credentials = [
    {
      title: "Deep Spiritual Knowledge",
      desc: "For temple tours, we understand exact planetary ritual sequences, avoiding crowded hours, ensuring elders get priority chairs without physical stress.",
      icon: <Landmark className="h-5 w-5 text-orange-600" />
    },
    {
      title: "100% Curated Private Tours",
      desc: "No rigid group bus rushes! Enjoy standard family-only transport packages along our meticulously planned scenic routes.",
      icon: <Compass className="h-5 w-5 text-orange-600" />
    },
    {
      title: "Trusted Chauffeurs",
      desc: "Our native drivers are trained in patient hillside driving, polite manners, and speak local languages fluently (Tamil, Malayalam, English, Hindi, Telugu).",
      icon: <HeartHandshake className="h-5 w-5 text-orange-600" />
    },
    {
      title: "Safe Hotel Partners",
      desc: "We screen every hotel ourselves, ensuring standard running hot water, sterile bedding, secure car parking, and highly cooperative desk managers.",
      icon: <Shield className="h-5 w-5 text-orange-600" />
    }
  ];

  return (
    <section className="bg-white py-16 sm:py-24" id="about-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Brand Narrative Section */}
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          
          {/* Brand Left Visual Collage (Ooty & Kodaikanal hills) */}
          <div className="relative grid grid-cols-2 gap-4 h-[380px] sm:h-[450px]">
            <div className="relative overflow-hidden rounded-lg border border-stone-200 shadow-sm h-full">
              <img
                src="https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800"
                alt="Beautiful Nilgiris in Ooty Hills"
                className="h-full w-full object-cover brightness-95 hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-2 left-2 px-2 py-0.5 bg-stone-900/80 backdrop-blur-sm rounded text-[8px] font-bold tracking-widest text-white uppercase font-sans">
                Ooty Tea Hills
              </div>
            </div>
            
            <div className="relative overflow-hidden rounded-lg border border-stone-200 shadow-sm h-[85%] mt-auto">
              <img
                src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800"
                alt="Mystical Kodaikanal Pine Hills"
                className="h-full w-full object-cover brightness-95 hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-2 left-2 px-2 py-0.5 bg-stone-900/80 backdrop-blur-sm rounded text-[8px] font-bold tracking-widest text-white uppercase font-sans">
                Kodaikanal Pines
              </div>
            </div>
            
            {/* Superimposed Floating Stats Box */}
            <div className="absolute -bottom-6 left-6 right-6 sm:left-auto sm:right-6 rounded-lg bg-stone-900 text-white p-5 shadow-md border border-stone-850 max-w-xs font-sans z-10">
              <div className="flex items-center gap-1.5 text-orange-500 font-bold text-[8px] uppercase tracking-widest mb-1">
                <Sparkles className="h-3 w-3" />
                <span>Certified Local Network</span>
              </div>
              <h4 className="text-[10px] font-bold uppercase tracking-wider text-white">Coimbatore’s Premier Service</h4>
              <p className="mt-1 text-[9px] text-stone-400 leading-relaxed font-sans">
                Coordinating pristine private mountain itineraries across Ooty & Kodaikanal with dedicated guides.
              </p>
            </div>
          </div>

          {/* Narrative content block */}
          <div className="flex flex-col justify-center space-y-4">
            <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-green-900 bg-green-50 px-2.5 py-0.5 rounded mr-auto">
              The Murugan Chronicle
            </span>
            <h2 className="font-sans text-2xl sm:text-3xl font-normal tracking-tight text-slate-900">
              Crafting sacred & scenic <br />
              <span className="font-semibold text-slate-800">holiday memories</span>
            </h2>
            <div className="h-[2px] w-8 bg-orange-500 rounded-full" />
            
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
              Founded in 2003 in Coimbatore, **Murugan Travels** was built on a simple promise: providing travelers with authentic, safe, and highly structured tour packages. We specialize in hill escapes like **Ooty** and **Kodaikanal**, alongside deep spiritual temple trips to the Kumbakonam Navagraha circles and Madurai.
            </p>
            
            <p className="text-[11px] text-stone-500 leading-relaxed font-sans">
              By removing third-party agencies and broker fees, we pass direct, transparent values onto families. Our service model coordinates arrival pick-up through departure transfers with flawless professional care.
            </p>

            {/* Quick Core Mission / Vision Pillars */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2 font-sans">
              <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-4">
                <div className="inline-flex h-8 w-8 items-center justify-center rounded bg-green-50 border border-green-100 text-green-900 mb-2">
                  <Heart className="h-4 w-4" />
                </div>
                <h4 className="text-xs font-bold text-slate-850 uppercase tracking-wider">Our Mission</h4>
                <p className="text-[10px] text-slate-500 mt-1 font-sans">
                  To offer safe, pristine, affordable travel experiences focused purely on spiritual peace and family leisure.
                </p>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-4">
                <div className="inline-flex h-8 w-8 items-center justify-center rounded bg-green-50 border border-green-100 text-green-900 mb-2">
                  <Eye className="h-4 w-4" />
                </div>
                <h4 className="text-xs font-bold text-slate-850 uppercase tracking-wider">Our Vision</h4>
                <p className="text-[10px] text-slate-500 mt-1 font-sans">
                  To be South India's most trustworthy local travel partner, prioritized by families and elder generations alike.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Strip layout */}
        <div className="mt-20 border-y border-slate-200 py-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center text-center font-sans">
              <span className="text-3xl font-light text-green-900">
                {stat.value}
              </span>
              <span className="mt-1 text-[9px] font-bold text-slate-400 uppercase tracking-widest font-sans">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Deep Trust Details Why Us */}
        <div className="mt-20">
          <div className="text-center mb-12 max-w-2xl mx-auto space-y-1">
            <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-green-900 bg-green-50 px-2.5 py-0.5 rounded">
              Primacy & Trust
            </span>
            <h3 className="text-xl sm:text-2xl font-normal text-slate-900">
              Why Travelers Choose Murugan Travels?
            </h3>
            <p className="text-xs text-slate-500 font-sans">
              From quick single-day hill view trips to 8-day pre-planned multi-state vacations, we treat every single travel request with meticulous care.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {credentials.map((cred, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-slate-200 bg-white p-5 shadow-none hover:border-slate-400 hover:shadow-sm transition-all flex flex-col justify-between font-sans"
              >
                <div>
                  <div className="mb-4 rounded bg-slate-50 p-2.5 inline-block border border-slate-200/50">
                    {cred.icon}
                  </div>
                  <h4 className="text-xs font-bold text-slate-850 uppercase tracking-wider font-sans">
                    {cred.title}
                  </h4>
                  <p className="mt-2 text-[11px] text-slate-550 text-slate-500 leading-relaxed font-sans">
                    {cred.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trustindex Google Reviews Widget */}
        <div className="mt-24 border-t border-slate-200 pt-16">
           <div className="text-center mb-10">
             <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-green-900 bg-green-50 px-2.5 py-0.5 rounded mb-2">
               Verified Experiences
             </span>
             <h3 className="text-2xl font-bold text-slate-900">What Our Travelers Say</h3>
           </div>
           
           {/* Widget injection container */}
           <div ref={widgetRef} className="w-full min-h-[300px]"></div>
        </div>

      </div>
    </section>
  );
}
