/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import { TEMPLE_PACKAGES } from "../data/packages";
import { TemplePackage } from "../types";
import { Sparkles, MapPin, Milestone, ArrowRight, Star, Heart, CheckCircle2 } from "lucide-react";

interface TempleSectionProps {
  onEnquiry: (pkg: { type: "standard" | "temple"; name: string; id: string }) => void;
}

export default function TempleSection({ onEnquiry }: TempleSectionProps) {
  const [activeSubcategory, setActiveSubcategory] = useState<string>("All");

  const subcategories = [
    { id: "All", label: "All Spiritual Tours" },
    { id: "Navagraha Temple Packages", label: "Navagraha Packages" },
    { id: "Coimbatore Temple Packages", label: "Coimbatore Local" },
    { id: "Pilgrimage Tour Packages", label: "South Pilgrimages" },
  ];

  const filteredTemples = activeSubcategory === "All"
    ? TEMPLE_PACKAGES
    : TEMPLE_PACKAGES.filter((tp) => tp.subcategory === activeSubcategory);

  return (
    <section className="bg-white py-16 sm:py-24" id="temple-tours-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Spiritual Section Header */}
        <div className="flex flex-col items-center text-center mb-12 space-y-2">
          <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-green-900 bg-green-50 px-2.5 py-0.5 rounded">
            Sacred Darshan Gateways
          </span>
          <h2 className="font-sans text-2xl sm:text-3xl font-normal tracking-tight text-slate-900">
            Temple Tour Packages
          </h2>
          <div className="h-[2px] w-8 bg-orange-500 rounded-full" />
          <p className="max-w-2xl text-xs text-stone-500 font-sans leading-relaxed">
            Embark on holy, worry-free pilgrimage pathways organized with utmost sincerity. We assist with priest arrangements (Purohits), timed planet rituals (Pariharam), and comfortable elderly assistance.
          </p>
        </div>

        {/* Subcategories Selector Bar */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {subcategories.map((sub) => (
            <button
              key={sub.id}
              onClick={() => setActiveSubcategory(sub.id)}
              className={`rounded px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider transition-all border ${
                activeSubcategory === sub.id
                  ? "bg-green-900 border-green-900 text-white shadow-none"
                  : "bg-white border-slate-200 text-slate-600 hover:border-green-900 hover:text-green-900"
              }`}
            >
              {sub.label}
            </button>
          ))}
        </div>

        {/* Traditional Temple Cards Grid */}
        <div className="space-y-12">
          {filteredTemples.map((pkg, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              key={pkg.id}
              className={`flex flex-col lg:flex-row items-stretch rounded-lg overflow-hidden border border-slate-200 bg-white hover:border-slate-400 hover:shadow-sm transition-all ${
                idx % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
              id={`temple-tour-${pkg.id}`}
            >
              {/* Image Column */}
              <div className="relative w-full lg:w-2/5 min-h-[300px] lg:min-h-auto overflow-hidden bg-stone-100 flex-shrink-0">
                <img
                  src={pkg.image}
                  alt={pkg.name}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-102"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <span className="absolute left-3 top-3 rounded bg-white/95 px-2.5 py-1 text-[9px] font-bold text-slate-800 shadow-sm uppercase tracking-wider border border-slate-200/80">
                  {pkg.subcategory}
                </span>

                {/* Sub-Pricing block on image */}
                <div className="absolute bottom-4 left-4 rounded bg-white/95 text-slate-800 p-4 border border-slate-200 shadow-sm font-sans max-w-[170px]">
                  <span className="text-[9px] uppercase tracking-widest text-slate-400 block mb-1">Pilgrimage Budget</span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-base font-bold text-slate-900">₹{pkg.price}</span>
                    <span className="text-[10px] text-slate-400 line-through">₹{pkg.originalPrice}</span>
                  </div>
                  <span className="text-[9px] text-stone-500 block mt-1 leading-normal font-sans">Transparent, all-inclusive pricing</span>
                </div>
              </div>

              {/* Information Column */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center text-orange-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-current" />
                      ))}
                    </div>
                    <span className="text-[11px] font-bold text-slate-700 font-sans">{pkg.rating} / 5</span>
                    <span className="text-[11px] text-slate-400 font-sans">({pkg.reviewsCount} verified pilgrims)</span>
                  </div>

                  <h3 className="font-sans text-lg font-bold text-slate-900 leading-tight">
                    {pkg.name}
                  </h3>

                  <p className="text-xs text-stone-500 leading-relaxed font-sans">
                    {pkg.description}
                  </p>

                  <div className="grid sm:grid-cols-2 gap-6 pt-2">
                    {/* Column 1: Highlighted benefits */}
                    <div className="space-y-2.5">
                      <h4 className="text-[10px] font-bold uppercase tracking-wider text-orange-600 font-sans">
                        Tour Highlights
                      </h4>
                      <ul className="space-y-1.5 text-xs text-slate-650 font-sans">
                        {pkg.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Column 2: Temples List */}
                    <div className="space-y-2.5">
                      <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-800 font-sans">
                        Temples Covered ({pkg.templesVisited.length})
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {pkg.templesVisited.map((t, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center gap-1 rounded bg-slate-50 border border-slate-200 px-2 py-1 text-[9px] font-bold text-slate-600 font-sans"
                          >
                            <MapPin className="h-2.5 w-2.5 text-orange-500" />
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom line actions */}
                <div className="pt-4 border-t border-stone-150 flex flex-wrap items-center justify-between gap-4 font-sans">
                  <div className="flex flex-col">
                    <span className="text-[9px] uppercase tracking-widest text-stone-400 font-bold">Planned Duration</span>
                    <span className="text-xs font-bold text-stone-600">{pkg.duration}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={`https://wa.me/919876543210?text=Hi%20Murugan%20Travels%2C%20I'm%2520interested%20in%20booking%20the%20${encodeURIComponent(pkg.name)}.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded border border-green-500 text-green-650 text-green-600 hover:bg-green-50 px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      WhatsApp
                    </a>
                    <button
                      onClick={() => onEnquiry({ type: "temple", name: pkg.name, id: pkg.id })}
                      className="rounded bg-yellow-400 hover:bg-yellow-500 text-slate-900 px-5 py-2 text-xs font-bold uppercase tracking-wider  shadow-sm transition-all flex items-center gap-1 cursor-pointer"
                      id={`temple-enquire-${pkg.id}`}
                    >
                      <span>Reserve</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
