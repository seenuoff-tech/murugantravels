/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { ShieldAlert, RefreshCw, FileText, Scale, CheckCircle2 } from "lucide-react";

interface PoliciesProps {
  activePolicyTab: "privacy" | "refund" | "terms";
  setActivePolicyTab: (tab: "privacy" | "refund" | "terms") => void;
}

export default function Policies({ activePolicyTab, setActivePolicyTab }: PoliciesProps) {
  return (
    <section className="bg-white py-16 sm:py-24" id="policies-section">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        
        {/* Toggle Controls */}
        <div className="flex flex-wrap items-center justify-center gap-2 border-b border-slate-150 pb-8 mb-12">
          <button
            onClick={() => setActivePolicyTab("privacy")}
            className={`flex items-center gap-2 rounded px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all border cursor-pointer ${
              activePolicyTab === "privacy"
                ? "bg-green-900 border-green-900 text-white shadow-none"
                : "bg-white border-slate-200 text-slate-600 hover:border-green-900 hover:text-green-900"
            }`}
          >
            <FileText className="h-4 w-4" />
            <span>Privacy Policy</span>
          </button>

          <button
            onClick={() => setActivePolicyTab("refund")}
            className={`flex items-center gap-2 rounded px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all border cursor-pointer ${
              activePolicyTab === "refund"
                ? "bg-green-900 border-green-900 text-white shadow-none"
                : "bg-white border-slate-200 text-slate-600 hover:border-green-900 hover:text-green-900"
            }`}
          >
            <RefreshCw className="h-4 w-4" />
            <span>Refund & Cancellations</span>
          </button>

          <button
            onClick={() => setActivePolicyTab("terms")}
            className={`flex items-center gap-2 rounded px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all border cursor-pointer ${
              activePolicyTab === "terms"
                ? "bg-green-900 border-green-900 text-white shadow-none"
                : "bg-white border-slate-200 text-slate-600 hover:border-green-900 hover:text-green-900"
            }`}
          >
            <Scale className="h-4 w-4" />
            <span>Terms & Conditions</span>
          </button>
        </div>

        {/* Content Panel */}
        <div className="prose prose-slate max-w-none bg-slate-50 rounded-lg p-6 sm:p-10 border border-slate-200 shadow-none font-sans">
          
          {/* TAB 1: PRIVACY POLICY */}
          {activePolicyTab === "privacy" && (
            <div className="space-y-6" id="privacy-policy-content">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-4 mb-2">
                <FileText className="h-8 w-8 text-orange-500" />
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 m-0 uppercase tracking-wide">Privacy Policy</h2>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Last updated: June 24, 2026</p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
                At **Murugan Travels** (accessible from murugantravels.com), one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that are collected and recorded by Murugan Travels and how we use it to fulfill travel inquiries and transport logistics.
              </p>

              <div className="space-y-2">
                <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider">1. Information We Collect</h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
                  When you request a quote or complete our booking form, we collect the minimum personal details required to orchestrate your tour:
                </p>
                <ul className="list-disc list-inside text-xs text-stone-600 space-y-1 pl-4 font-normal font-sans">
                  <li>Full Name and prefix (to coordinate rooms and passenger records).</li>
                  <li>Contact Mobile/WhatsApp Phone Number (for transport drivers to communicate location tags).</li>
                  <li>Email Address (to transmit standard PDF hotel bookings and itineraries).</li>
                  <li>Travel parameters: Date of journey, passenger counts, and specific preferences.</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider">2. How We Use Your Information</h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
                  We use the collected details strictly to process your selected tour specifications:
                </p>
                <ul className="list-disc list-inside text-xs text-stone-600 space-y-1 pl-4 font-normal font-sans">
                  <li>To coordinate hotel room check-ins securely with third-party lodge operators.</li>
                  <li>To issue designated taxi coordinates and connect you directly with local guides.</li>
                  <li>To provide fast notifications of itinerary modifications due to landslides, hill storms, or public holidays.</li>
                  <li>To measure user interest and continuously improve our day-wise package configurations.</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider">3. Data Retention & Safeguards</h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
                  Murugan Travels implements standard secure database storage protocols. We **never** sell, rent, or lease passenger telephone numbers or email registries to third-party marketing networks. Personal details are securely deleted from our localized CRM logs after 12 months following completion of travel unless the user elects to join our recurring traveler register.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider">4. Third-Party Integrations</h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
                  Our application integrates a direct transition gateway with the **official WhatsApp API** to transmit tour parameters. This is purely client-driven; clicking "Send to WhatsApp" transmits a pre-formatted template using your own local WhatsApp software.
                </p>
              </div>

              <div className="rounded border border-slate-200 bg-slate-100/50 p-4">
                <p className="text-[11px] text-slate-600 leading-relaxed">To submit questions regarding our database policies, or to request permanent purging of your registration data from our offline logs, please mail us directly at <a href="mailto:privacy@murugantravels.com" className="underline font-bold text-slate-900">privacy@murugantravels.com</a>.</p>
              </div>
            </div>
          )}

          {/* TAB 2: REFUND & RETURN POLICY */}
          {activePolicyTab === "refund" && (
            <div className="space-y-6" id="refund-policy-content">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-4 mb-2">
                <RefreshCw className="h-8 w-8 text-orange-500" />
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 m-0 uppercase tracking-wide">Refund & Cancellation Policy</h2>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Last updated: June 24, 2026</p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                At **Murugan Travels**, we prioritize customer satisfaction. Due to the pre-allocated nature of hotel reservations, driver payrolls, and temple special-tariffs, cancellations are governed by a fair, prorated refund system.
              </p>

              {/* Cancellation Table or Rules */}
              <div className="rounded border border-slate-200 overflow-hidden bg-white text-xs">
                <div className="grid grid-cols-3 bg-slate-900 text-white font-bold p-3">
                  <span>Cancellation Timeline</span>
                  <span>Penalty Imposed</span>
                  <span>Refund Eligible</span>
                </div>
                
                <div className="divide-y divide-slate-150">
                  <div className="grid grid-cols-3 p-3 text-slate-600">
                    <span className="font-semibold">Between 7 to 30 days before departure</span>
                    <span>10% Cancellation Charges</span>
                    <span className="text-green-600 font-bold">90% Refunded</span>
                  </div>

                  <div className="grid grid-cols-3 p-3 text-slate-600">
                    <span className="font-semibold">Between 1 to 7 days before departure</span>
                    <span>10% Cancellation Charges</span>
                    <span className="text-green-600 font-bold">90% Refunded</span>
                  </div>

                  <div className="grid grid-cols-3 p-3 text-slate-600">
                    <span className="font-semibold">Between 12 Hrs to 24 Hrs from departure</span>
                    <span>20% Cancellation Charges</span>
                    <span className="text-green-600 font-bold">80% Refunded</span>
                  </div>

                  <div className="grid grid-cols-3 p-3 text-slate-600">
                    <span className="font-semibold">Between 4 Hrs to 12 Hrs from departure</span>
                    <span>50% Cancellation Charges</span>
                    <span className="text-orange-600 font-bold">50% Refunded</span>
                  </div>

                  <div className="grid grid-cols-3 p-3 text-slate-600 bg-orange-50/10">
                    <span className="font-semibold">Less than 4 hours from departure</span>
                    <span>100% Cancellation Charges</span>
                    <span className="text-red-500 font-bold">No Refund</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider">1. Exceptions for Natural Landslides / Hill Closures</h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal font-sans">
                  In hill stations or locations like Ooty, Kodaikanal, and Munnar, extreme climate, heavy monsoon rainfall, or sudden localized landslides might block routes. In such scenarios:
                </p>
                <ul className="list-disc list-inside text-xs text-stone-600 space-y-1.5 pl-4 font-normal font-sans">
                  <li>We will attempt to alter your schedule and route to safe alternatives (e.g., Coimbatore local or adjacent plains) with no modification penalty.</li>
                  <li>In case the traveler chooses complete cancel outright under such Force Majeure blockages, Murugan Travels will process a full refund *excluding* non-refundable hotel advance tokens.</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider">2. Processing of Refund Monies</h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
                  Refund will be processed and credited in 7 working days to the original payment method used.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider">3. Temple Special Entry Ticket Refunds</h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
                  Please note that VIP Darshan bookings (like Tirupati Balaji Special Entry tickets) are directly managed by respective Devasthanams (Tirumala Tirupati Devasthanams - TTD) and are **strictly non-refundable & non-transferable** under any operational conditions.
                </p>
              </div>
            </div>
          )}

          {/* TAB 3: TERMS AND CONDITIONS */}
          {activePolicyTab === "terms" && (
            <div className="space-y-6" id="terms-content">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-4 mb-2">
                <Scale className="h-8 w-8 text-orange-500" />
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 m-0 uppercase tracking-wide">Terms & Conditions</h2>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Last updated: June 24, 2026</p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
                By accessing this digital portal and coordinating with our counselors, you represent that you consent to follow these terms and conditions, outlining our collective rights.
              </p>

              <div className="space-y-2">
                <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider">1. Vehicle Usage & Safe Boundaries</h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
                  Drawn packages are computed on curated point-to-point routes:
                </p>
                <ul className="list-disc list-inside text-xs text-stone-600 space-y-1 pl-4 font-normal font-sans">
                  <li>Our designated travel vehicles operate on a maximum daily operational window of 12 hours (typically 8:00 AM to 8:00 PM).</li>
                  <li>Late night driving on steep hairpin mountain roads (Nilgiri and Western Ghat mountains) is strictly regulated for passenger safety.</li>
                  <li>Overtime extensions are subject to standard driver-per-hour allowances payable directly in cash to the operator.</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider">2. Guest Behavior Codes</h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
                  While undertaking sacred spiritual walks and temple tours, guests must adhere strictly to traditional rules, including conservative footwear rules, photography bans inside garbhagriha shrines, and maintaining appropriate silence. Murugan Travels has the right to refuse transfer of guests showing aggressive behavior or disobeying safety guidelines.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider">3. Package Exclusions</h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
                  Unless explicitly specified in your written package email, standard packages exclude: personal telephone charges, laundry bills, medical emergencies, restaurant tips, camera entry tokens, and pujas/donations to shrines.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider">4. Jurisdictions & Settling Disputes</h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
                  All transactional agreements associated with Murugan Travels are governed strictly by regional laws of Coimbatore, Tamil Nadu, India. Any litigation will be subject exclusively to Coimbatore judicial courts.
                </p>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
