/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { motion } from "motion/react";
import { TOUR_PACKAGES } from "../data/packages";
import { TourPackage } from "../types";
import { Clock, Star, ArrowRight, CornerDownRight, Landmark, Search, CheckCircle, Compass } from "lucide-react";

interface PackagesSectionProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onBookNow: (pkg: { type: "standard" | "temple"; name: string; id: string ; price?: number | string}) => void;
}

export default function PackagesSection({
  searchQuery,
  setSearchQuery,
  onBookNow,
}: PackagesSectionProps) {
  const [activeTab, setActiveTab] = useState<string>("All");

  const categories = [
    { id: "All", label: "Show All Packages" },
    { id: "1 Day Tour", label: "1 Day Tours" },
    { id: "2 Day Tour", label: "2 Day Tours" },
    { id: "3 Day Tour", label: "3 Day Tours" },
    { id: "4 Day Tour", label: "4 Day Tours" },
    { id: "5 Day Tour", label: "5 Day Tours" },
    { id: "6 Day Tour", label: "6 Day Tours" },
    { id: "7 Day Tour", label: "7 Day Tours" },
    { id: "8 Day Tour", label: "8 Day Tours" },
  ];

  const filteredPackages = useMemo(() => {
    return TOUR_PACKAGES.filter((pkg) => {
      // Filter by active tab (category)
      const matchesCategory = activeTab === "All" || pkg.category === activeTab;
      
      // Filter by search query
      const matchesSearch =
        searchQuery === "" ||
        pkg.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pkg.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pkg.highlights.some((h) => h.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesSearch;
    });
  }, [activeTab, searchQuery]);

  return (
    <section className="bg-white py-16 sm:py-24" id="packages-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Text */}
        <div className="flex flex-col items-center text-center mb-12 space-y-2">
          <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-green-900 bg-green-50 px-2.5 py-0.5 rounded">
            Curated Itineraries
          </span>
          <h2 className="font-sans text-2xl sm:text-3xl font-normal tracking-tight text-slate-900">
            Popular Tour Packages
          </h2>
          <div className="h-[2px] w-8 bg-orange-500 rounded-full" />
          <p className="max-w-2xl text-xs text-stone-500 font-sans leading-relaxed">
            Select standard holiday and leisure packages ranging from swift 1-day tours to luxurious 8-day grand South India expeditions. Handpicked stays & comfortable private rides are guaranteed.
          </p>
        </div>

        {/* Dynamic Horizontal Subcategories Selector */}
        <div className="mb-10 flex flex-col items-center gap-4">
          <div className="w-full overflow-x-auto pb-2 scrollbar-none flex justify-start md:justify-center items-center gap-2 max-w-5xl font-sans">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`flex-shrink-0 rounded px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider transition-all border ${
                  activeTab === cat.id
                    ? "bg-green-900 border-green-900 text-white shadow-none"
                    : "bg-white border-slate-200 text-slate-600 hover:border-green-900 hover:text-green-900"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search notice if active / clear trigger */}
          {searchQuery && (
            <div className="flex items-center gap-2 rounded bg-green-50 border border-green-100 px-3.5 py-1 text-xs text-green-900 font-sans font-semibold">
              <span>Showing results for "{searchQuery}"</span>
              <button 
                onClick={() => setSearchQuery("")} 
                className="text-orange-600 hover:underline font-bold"
              >
                Clear
              </button>
            </div>
          )}
        </div>

        {/* Empty State */}
        {filteredPackages.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg bg-slate-50 p-12 text-center border border-slate-200 my-8">
            <Landmark className="h-10 w-10 text-slate-450 mb-4" />
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">No Packages Found</h3>
            <p className="text-xs text-slate-500 mt-2 max-w-md font-sans">
              We couldn't find packages matching your current filter combo. Try clearing your search query or selecting another day duration category!
            </p>
            <button
              onClick={() => {
                setActiveTab("All");
                setSearchQuery("");
              }}
              className="mt-5 rounded bg-green-900 px-5 py-2 text-xs font-bold uppercase tracking-widest text-white shadow-sm hover:bg-green-950 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          /* Cards Grid */
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPackages.map((pkg, index) => (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                key={pkg.id}
                className="group flex flex-col overflow-hidden rounded-lg bg-white transition-all duration-300 border border-slate-200 hover:border-slate-400 hover:shadow-sm"
                id={`pkg-card-${pkg.id}`}
              >
                {/* Thumbnail Header with Duration overlay */}
                <div className="relative h-48 overflow-hidden bg-stone-50">
                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-102"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Category Pill */}
                  <span className="absolute left-3 top-3 rounded bg-white/95 px-2.5 py-1 text-[9px] font-bold text-slate-800 shadow-sm uppercase tracking-wider border border-slate-200/80">
                    {pkg.category}
                  </span>

                  {/* Price Banner overlay */}
                  <div className="absolute bottom-3 left-3 rounded bg-white/95 px-3 py-1.5 shadow-sm font-sans flex flex-col border border-slate-200/50">
                    <span className="text-[9px] text-slate-400 line-through">
                      ₹{pkg.originalPrice}
                    </span>
                    <span className="text-xs font-bold text-slate-900">
                      ₹{pkg.price} <span className="text-[9px] font-normal text-slate-500">/ person</span>
                    </span>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="flex flex-1 flex-col p-5 space-y-3.5">
                  {/* Rating / Metas */}
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                    <div className="flex items-center text-orange-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-current" />
                      ))}
                    </div>
                    <span className="font-bold text-slate-850">{pkg.rating}</span>
                    <span>({pkg.reviewsCount} reviews)</span>
                  </div>

                  <h3 className="font-sans text-base font-bold text-slate-900 leading-snug">
                    {pkg.name}
                  </h3>

                  {/* Highlights Bulleting */}
                  <div className="space-y-1 font-sans">
                    {pkg.highlights.slice(0, 3).map((highlight, index) => (
                      <div key={index} className="flex items-start gap-1.5 text-[11px] text-slate-600 font-sans">
                        <CornerDownRight className="h-3 w-3 text-orange-500 flex-shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{highlight}</span>
                      </div>
                    ))}
                  </div>

                  <p className="text-xs text-stone-500 flex-1 leading-relaxed font-sans">
                    {pkg.description}
                  </p>

                  {/* Bottom Strip Actions */}
                  <div className="pt-3 border-t border-stone-150 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-stone-500 uppercase tracking-wider font-sans">
                      <Clock className="h-3.5 w-3.5 text-stone-400" />
                      <span>{pkg.duration}</span>
                    </div>

                    <button
                      onClick={() => onBookNow({ type: "standard", name: pkg.name, id: pkg.id , price: pkg.price })}
                      className="rounded bg-yellow-400 hover:bg-yellow-500 text-slate-900 px-4 py-2 text-xs font-bold uppercase tracking-wider  shadow-sm transition-all cursor-pointer"
                      id={`pkg-book-btn-${pkg.id}`}
                    >
                      Reserve Now
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
