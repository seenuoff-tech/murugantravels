/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import Hero from "./Hero";
import HoneymoonSection from "./HoneymoonSection";
import AboutUsSection from "./AboutUsSection";
import PopularPackagesSection from "./PopularPackagesSection";
import FeaturesSection from "./FeaturesSection";
import TopRatedPackagesSection from "./TopRatedPackagesSection";
import GoogleReviewsSection from "./GoogleReviewsSection";
import { TOUR_PACKAGES, TESTIMONIALS } from "../data/packages";
import { ArrowRight, Star, Quote, Heart, CheckCircle, Smile, MapPin, Landmark } from "lucide-react";

interface HomeProps {
  setSearchQuery: (query: string) => void;
  setCurrentView: (view: string) => void;
  onBookNow: (pkg: { type: "standard" | "temple"; name: string; id: string ; price?: number | string}) => void;
}

export default function Home({ setSearchQuery, setCurrentView, onBookNow }: HomeProps) {
  // Handpick Ooty, Kodaikanal and local Coimbatore as our primary featured specials
  const featuredPackages = TOUR_PACKAGES.filter(pkg => 
    pkg.id === "1d-ooty-coonoor" || pkg.id === "2d-kodaikanal-magic" || pkg.id === "1d-coimbatore-local"
  );

  return (
    <div id="home-view-wrapper" className="bg-[#FAF9F6]">
      
      {/* 1. Elegant Split Hero Banner */}
      <Hero onSearch={setSearchQuery} setCurrentView={setCurrentView} />

      {/* 2. Honeymoon Section */}
      <HoneymoonSection onBookNow={onBookNow} />

      {/* 3. About Us Composition Section */}
      <AboutUsSection />

      {/* 4. Popular Tour Packages Section */}
      <PopularPackagesSection onBookNow={onBookNow} />

      {/* 5. Features Section (Why Choose Us) */}
      <FeaturesSection />
      {/* 4. Simple Elegant Why Choose Us Strip */}
      <section className="bg-slate-900 text-slate-100 py-16 sm:py-20" id="home-why-us">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-2xl mx-auto text-center mb-12">
            <span className="text-[10px] font-bold uppercase tracking-widest text-orange-500">Our Standards</span>
            <h2 className="mt-1 font-sans text-2xl sm:text-3xl font-light text-white">Experience Southern India with ease</h2>
            <div className="mt-3 h-[1px] w-12 bg-orange-500/60 mx-auto" />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 font-sans">
            {[
              { id: "why1", title: "Completely Transparent", label: "No hidden local administration taxes or vehicle surcharges. All quotes are absolute." },
              { id: "why2", title: "Native Chauffeurs", label: "Punctual, certified professional mountain operators speaking multiple local languages." },
              { id: "why3", title: "Senior Care Priority", label: "Carefully timed stops, direct entry passes, and wheelchair assistance are pre-planned." },
              { id: "why4", title: "Constant Direct Help", label: "Our Coimbatore headquarters provides instant live chat help during your entire trip." }
            ].map((item) => (
              <div key={item.id} className="rounded-lg border border-slate-800 bg-slate-950/40 p-6 flex flex-col space-y-2">
                <span className="text-orange-500 text-xs font-bold font-mono">0{item.id.replace("why", "")}.</span>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider font-sans">{item.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed font-sans">{item.label}</p>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* 5.5 Top Rated Packages Carousel */}
      <TopRatedPackagesSection />

      {/* 5.75 Google Reviews */}
      <GoogleReviewsSection />

      {/* 6. Sophisticated & Minimalist Call-To-Action (Soft blue tone, beautifully styled) */}
      <section className="bg-green-50/35 py-16 sm:py-20 border-b border-slate-100" id="home-cta-block">
        <div className="mx-auto max-w-4xl px-4 text-center space-y-6">
          <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-green-900 bg-green-100/50 px-2.5 py-0.5 rounded">Direct Desk Consultation</span>
          <h2 className="text-3xl sm:text-4xl font-normal text-slate-900 leading-tight">
            Ready to book your <span className="font-semibold text-orange-600 font-serif italic">curated tour?</span>
          </h2>
          
          <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
            Connect directly with Murugan Travels in Coimbatore. We arrange fixed transport itineraries, clear upfront vehicle parameters, and pristine hotel reservations.
          </p>

          <div className="pt-4 flex flex-wrap justify-center gap-3 font-sans">
            <button
              onClick={() => setCurrentView("contact")}
              className="rounded bg-yellow-400 hover:bg-yellow-500 text-slate-900 px-6 py-2.5 font-bold text-xs uppercase tracking-wider  shadow-sm transition-all cursor-pointer"
            >
              Get Free Tour Estimate
            </button>
            <a
              href="https://wa.me/919884845077?text=Hi%20Murugan%20Travels%20Coimbatore!%20I'm%20interested%20in%20reserving%20a%20curated%20Ooty%20and%2520Kodaikanal%20private%20family%20package."
              target="_blank"
              rel="noopener noreferrer"
              className="rounded bg-green-600 hover:bg-green-700 px-6 py-2.5 font-bold text-xs uppercase tracking-wider text-white shadow-sm transition-all flex items-center gap-1.5"
            >
              <Smile className="h-4 w-4" />
              <span>Message on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
