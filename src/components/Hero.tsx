/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Search, Compass, Shield, MapPin, Sparkles, Star, ArrowRight } from "lucide-react";
const bgVideo = "/videos/Slider video.mp4";

interface HeroProps {
  onSearch: (query: string) => void;
  setCurrentView: (view: string) => void;
}

export default function Hero({ onSearch, setCurrentView }: HeroProps) {
  const [searchInput, setSearchInput] = useState("");
  const [selectedDuration, setSelectedDuration] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput || selectedDuration) {
      const combinedSearch = `${searchInput} ${selectedDuration}`.trim();
      onSearch(combinedSearch);
      setCurrentView("packages");
      window.scrollTo({ top: 600, behavior: "smooth" });
    }
  };

  const handleQuickDestination = (dest: string) => {
    setSearchInput(dest);
    onSearch(dest);
    setCurrentView("packages");
    window.scrollTo({ top: 600, behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden bg-stone-900 min-h-[90vh] flex items-center justify-center pt-24" id="app-hero">
      
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        src={bgVideo}
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      {/* Dark Overlay for better text readability */}
      <div className="absolute inset-0 z-0 bg-black/50 pointer-events-none" />

      <div className="relative z-10 mx-auto w-full max-w-4xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 text-center">
        
        <div className="space-y-8 flex flex-col items-center">
          
          {/* Minimal Premium Accent Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded text-[10px] font-bold text-white uppercase tracking-widest">
            <Sparkles className="h-3 w-3 text-orange-400" />
            <span>Coimbatore’s Curated Travel House</span>
          </div>

          <h1 className="font-sans text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-white leading-[1.1]">
            Curated travel <br className="hidden md:block" />
            across the misty hills of <br />
            <span className="font-semibold text-orange-400 font-serif italic">Ooty- kodai- munnar- mysore- kerala</span>
          </h1>
          
          <p className="max-w-2xl text-sm sm:text-base text-slate-200 leading-relaxed font-normal">
            Escape the ordinary. We specialize in planning private, leisurely family getaways, luxurious high-altitude tea-estate retreats, and tailored spiritual temple trails with native hospitality.
          </p>

          {/* Incredibly Sleek & Minimal Search Bar */}
          <form
            onSubmit={handleSearchSubmit}
            className="mt-8 w-full max-w-2xl rounded-lg bg-white p-2 shadow-xl text-stone-800 border border-slate-200 flex flex-col sm:flex-row items-center gap-2 focus-within:ring-2 focus-within:ring-orange-500 transition-all"
            id="hero-filter-form"
          >
            {/* Destination Search Input */}
            <div className="flex items-center gap-2 px-3 py-2 w-full sm:flex-1 border-b sm:border-b-0 sm:border-r border-slate-200">
              <MapPin className="h-5 w-5 text-slate-400 flex-shrink-0" />
              <input
                type="text"
                placeholder="Where to? (e.g., Ooty, Kodaikanal)"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full bg-transparent font-sans text-sm text-slate-800 focus:outline-none placeholder-slate-400"
              />
            </div>

            {/* Duration Selector */}
            <div className="flex items-center gap-2 px-3 py-2 w-full sm:w-48">
              <Compass className="h-5 w-5 text-slate-400 flex-shrink-0" />
              <select
                value={selectedDuration}
                onChange={(e) => setSelectedDuration(e.target.value)}
                className="w-full bg-transparent font-sans text-sm text-slate-750 focus:outline-none appearance-none cursor-pointer font-bold"
              >
                <option value="">Any Duration</option>
                <option value="1 Day">1 Day Tour</option>
                <option value="2 Day">2 Day Tour</option>
                <option value="3 Day">3 Day Tour</option>
                <option value="5 Day">5 Day Tour</option>
                <option value="8 Day">8 Day Grand Tour</option>
              </select>
            </div>

            {/* Submit CTA */}
            <button
              type="submit"
              className="w-full sm:w-auto px-8 py-3 bg-yellow-400 hover:bg-yellow-500 text-slate-900  font-bold text-sm uppercase tracking-wider rounded transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Search className="h-4 w-4" />
              <span>Search</span>
            </button>
          </form>

          {/* Popular quick-suggestions */}
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-sans mt-4">
            <span className="text-white/80 font-medium">Popular Escapes:</span>
            {["Ooty Hill Station", "Kodaikanal Lake", "Adiyogi Shrines", "Kumbakonam Navagraha"].map((dest) => (
              <button
                key={dest}
                onClick={() => handleQuickDestination(dest)}
                className="rounded-full border border-white/30 bg-white/10 backdrop-blur-sm hover:bg-white/20 px-4 py-1.5 text-white transition-all cursor-pointer font-sans"
              >
                {dest}
              </button>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
