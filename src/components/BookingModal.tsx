/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { X, MessageCircle, Send, CheckCircle } from "lucide-react";
import { ContactFormInput } from "../types";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPackage: { type: "standard" | "temple" | "local" | "outstation" | "outstation-km" | "drop-outstation" | "drop-km" | "drop-local" | "one-day-package" | "package-car"; name: string; id: string } | null;
}

export default function BookingModal({ isOpen, onClose, selectedPackage }: BookingModalProps) {
  const [formData, setFormData] = useState<ContactFormInput>({
    name: "",
    email: "",
    phone: "",
    packageName: "",
    packageType: "Standard Vacation",
    date: "",
    passengers: 2,
    message: "",
  });
  const [vehicle, setVehicle] = useState("A/C Sedan (4 Seater)");
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (selectedPackage) {
      setFormData((prev) => ({
        ...prev,
        packageName: selectedPackage.name,
        packageType: selectedPackage.type === "temple" ? "Spiritual Pilgrimage" : selectedPackage.type === "local" ? "Local Hourly Rental" : selectedPackage.type === "outstation" ? "Outstation Day Trip" : selectedPackage.type === "outstation-km" ? "Outstation KM Trip" : selectedPackage.type === "drop-outstation" ? "One Way Drop Fixed" : selectedPackage.type === "drop-km" ? "One Way Drop KM" : selectedPackage.type === "drop-local" ? "Local Drop Fixed" : selectedPackage.type === "one-day-package" ? "One Day Tour Package" : selectedPackage.type === "package-car" ? "Package Car Booking" : "Standard Holiday",
      }));
      setSubmitted(false);
      setErrorMessage("");
    }
  }, [selectedPackage]);

  if (!isOpen || !selectedPackage) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage("");
  };

  const handleWhatsAppRedirect = () => {
    const formattedMsg = `Hi Murugan Travels! I want to confirm my quick booking:
*Tour Package*: ${formData.packageName}
*Category*: ${formData.packageType}
*My Name*: ${formData.name}
*My Phone*: ${formData.phone}
*Email*: ${formData.email || "Not specified"}
*Target Date*: ${formData.date || "To be decided"}
*Adult Counts*: ${formData.passengers}
*Preferred Car*: ${vehicle}
*Special Notes*: ${formData.message || "None"}`;

    const encoded = encodeURIComponent(formattedMsg);
    window.open(`https://wa.me/919876543210?text=${encoded}`, "_blank");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      setErrorMessage("Please enter both your name and WhatsApp contact number.");
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm" id="booking-modal-overlay">
      
      {/* Modal Card wrapper */}
      <div className="relative w-full max-w-md overflow-hidden rounded-lg bg-white shadow-lg border border-slate-200 flex flex-col max-h-[90vh]">
        
        {/* Header line */}
        <div className="flex items-center justify-between border-b border-slate-150 px-5 py-4 font-sans">
          <div className="space-y-0.5">
            <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider">
              {submitted ? "Booking Received!" : "Reserve Your Curated Tour"}
            </h3>
            <p className="text-[9px] text-stone-400 uppercase tracking-widest font-sans">
              Direct Agency Reservation Desk
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded p-1 text-stone-400 hover:text-stone-900 transition-colors"
            id="close-modal-btn"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Scrollable Form Body content */}
        <div className="overflow-y-auto p-5 flex-1">
          {submitted ? (
            <div className="flex flex-col items-center text-center py-6 space-y-4 font-sans">
              <div className="h-10 w-10 bg-blue-50 border border-blue-100 text-blue-900 rounded flex items-center justify-center">
                <CheckCircle className="h-5 w-5" />
              </div>
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Inquiry Recorded</h4>
              <p className="text-xs text-slate-500 max-w-xs leading-relaxed font-sans">
                Thank you **{formData.name}**! Your request for **{formData.packageName}** is registered by Murugan Travels. 
              </p>

              <div className="rounded border border-slate-200 bg-slate-50 p-4 text-left w-full space-y-2.5">
                <span className="text-[9px] font-bold uppercase tracking-widest text-slate-800 block font-sans">
                  10-Second Confirmation Sync
                </span>
                <p className="text-[10px] text-slate-500 leading-normal">
                  Instantly sync this exact inquiry to our WhatsApp line! This skips email cues and coordinates your private driver immediately.
                </p>
                <button
                  onClick={handleWhatsAppRedirect}
                  className="w-full rounded bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  id="modal-success-whatsapp"
                >
                  <MessageCircle className="h-4 w-4 fill-current" />
                  <span>Send to WhatsApp</span>
                </button>
              </div>

              <button
                onClick={onClose}
                className="text-xs text-stone-400 hover:text-stone-900 underline font-sans cursor-pointer"
              >
                Close Booking Overlay
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 font-sans">
              
              {errorMessage && (
                <div className="p-3 bg-red-50 text-red-700 border border-red-200 rounded text-xs font-semibold">
                  {errorMessage}
                </div>
              )}

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-1">
                  Selected Destination / Package
                </label>
                <input
                  type="text"
                  name="packageName"
                  disabled
                  value={formData.packageName}
                  className="w-full rounded border border-stone-150 bg-stone-50 px-3 py-2 text-xs font-bold text-stone-700"
                />
              </div>

              {/* Passenger and date grids */}
              <div className="grid grid-cols-2 gap-3">
                 <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 font-sans">
                    No. of Adults *
                  </label>
                  <input
                    type="number"
                    name="passengers"
                    required
                    min={1}
                    max={50}
                    value={formData.passengers}
                    onChange={handleChange}
                    className="w-full rounded border border-slate-200 bg-slate-50/50 px-3 py-1.5 text-xs text-stone-800 focus:outline-none focus:ring-1 focus:ring-blue-900 focus:bg-white transition-all"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 font-sans">
                    Planned Date
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full rounded border border-slate-200 bg-slate-50/50 px-3 py-1.5 text-xs text-stone-700 font-bold focus:outline-none focus:ring-1 focus:ring-blue-900 focus:bg-white cursor-pointer transition-all"
                  />
                </div>
              </div>

              {/* Ride type selector */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 font-sans">
                  Preferred Private Transport Cab Category
                </label>
                <select
                  value={vehicle}
                  onChange={(e) => setVehicle(e.target.value)}
                  className="w-full rounded border border-slate-200 bg-slate-50/50 px-3 py-2 text-xs text-stone-700 font-bold focus:outline-none focus:ring-1 focus:ring-blue-900 focus:bg-white cursor-pointer transition-all"
                >
                  <option value="A/C Sedan (4 Seater)">A/C Sedan (Etios, Dzire) - 4 Seater</option>
                  <option value="Premium SUV (7 Seater)">Premium A/C SUV (Ertiga, Triber) - 6-7 Seater</option>
                  <option value="Luxury Innova Crysta">Luxury Innova Crysta (VIP Choice) - 7 Seater</option>
                  <option value="Tempo Traveller Coach">Tempo Traveller (Group Choice) - 12-17 Seater</option>
                </select>
              </div>

              <div className="border-t border-slate-150 pt-3 space-y-3">
                <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-blue-900 bg-blue-50 px-2 py-0.5 rounded mb-2 font-sans">
                  Primary Contact Details
                </span>
                
                <div className="space-y-3">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 font-sans">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Anand Kumar"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full rounded border border-slate-200 bg-slate-50/50 px-3 py-1.5 text-xs text-stone-800 focus:outline-none focus:ring-1 focus:ring-blue-900 focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 font-sans">
                      WhatsApp Phone *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="e.g. +91 99945 12345"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full rounded border border-slate-200 bg-slate-50/50 px-3 py-1.5 text-xs text-stone-800 focus:outline-none focus:ring-1 focus:ring-blue-900 focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 font-sans">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="e.g. anand@gmail.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full rounded border border-slate-200 bg-slate-50/50 px-3 py-1.5 text-xs text-stone-800 focus:outline-none focus:ring-1 focus:ring-blue-900 focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 font-sans">
                      Special Remarks (Optional)
                    </label>
                    <textarea
                      name="message"
                      rows={2}
                      placeholder="Need wheelchair access, hotel breakfast preferences..."
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full rounded border border-slate-200 bg-slate-50/50 px-3 py-1.5 text-xs text-stone-800 focus:outline-none focus:ring-1 focus:ring-blue-900 focus:bg-white transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full rounded bg-orange-600 hover:bg-orange-700 font-bold text-xs tracking-wider uppercase text-white py-2.5 px-6 shadow-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Submit Booking Request</span>
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
}
