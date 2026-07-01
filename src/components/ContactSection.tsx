/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Phone, Mail, MapPin, MessageCircle, Clock, Send, CheckCircle2 } from "lucide-react";
import { ContactFormInput } from "../types";

export default function ContactSection() {
  const [formData, setFormData] = useState<ContactFormInput>({
    name: "",
    email: "",
    phone: "",
    packageType: "Standard Vacation",
    packageName: "",
    date: "",
    passengers: 2,
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage("");
  };

  const handleWhatsAppRedirect = () => {
    const whatsappMessage = `Hi Murugan Travels! I submitted an enquiry:
*Name*: ${formData.name}
*Phone*: ${formData.phone}
*Package*: ${formData.packageName || "Curated Tour Selection"} (${formData.packageType})
*Travel Date*: ${formData.date || "Not set"}
*Passengers*: ${formData.passengers}
*My Message*: ${formData.message}`;

    const encodedMessage = encodeURIComponent(whatsappMessage);
    window.open(`https://wa.me/919884845077?text=${encodedMessage}`, "_blank");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      setErrorMessage("Please enter both your name and WhatsApp contact number.");
      return;
    }
    setSubmitted(true);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      packageType: "Standard Vacation",
      packageName: "",
      date: "",
      passengers: 2,
      message: ""
    });
    setSubmitted(false);
    setErrorMessage("");
  };

  return (
    <section className="bg-white py-16 sm:py-24" id="contact-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Contact Header */}
        <div className="flex flex-col items-center text-center mb-12 space-y-2">
          <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-green-900 bg-green-50 px-2.5 py-0.5 rounded">
            Quick Booking & Service Desk
          </span>
          <h2 className="font-sans text-2xl sm:text-3xl font-normal tracking-tight text-slate-900">
            Contact Murugan Travels
          </h2>
          <div className="h-[2px] w-8 bg-orange-500 rounded-full" />
          <p className="max-w-2xl text-xs text-stone-500 font-sans leading-relaxed">
            Have questions about timings, tour packages, or hotels? Fill out the brief contact slip below. Our travel experts reply within 30 minutes!
          </p>
        </div>

        {/* Info Grid + Form */}
        <div className="grid gap-10 lg:grid-cols-12 items-stretch">
          
          {/* Left Column: Quick Credentials & Map */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            {/* Direct Channel Details */}
            <div className="rounded-lg bg-slate-900 text-slate-300 p-8 shadow-none border border-slate-950 space-y-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">Our Office Headquarters</h3>
              
              <div className="space-y-5 font-sans">
                <div className="flex items-start gap-4">
                  <MapPin className="h-4.5 w-4.5 text-orange-500 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Office Address</h4>
                    <p className="text-xs mt-1 leading-relaxed text-slate-200">
                      Mahaliamman Kovil Street, 50/3, Avinashi Rd, Rangasamy Gounden Pudur, Coimbatore, Tamil Nadu 641062
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="h-4.5 w-4.5 text-orange-500 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Phone & Hotline</h4>
                    <p className="text-xs mt-1 text-slate-200">
                      <a href="tel:+919884845077" className="hover:underline font-bold text-white">+91 98848 45077</a>
                    </p>
                    <p className="text-[10px] text-slate-500 mt-0.5">Landline Desk: +91 422 2894567</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="h-4.5 w-4.5 text-orange-500 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">General Queries Email</h4>
                    <p className="text-xs mt-1 text-slate-200">
                      <a href="mailto:booking@murugantravels.com" className="hover:underline">booking@murugantravels.com</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="h-4.5 w-4.5 text-orange-500 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Operational Hours</h4>
                    <p className="text-xs mt-1 text-slate-200">Daily: 06:00 AM to 10:00 PM (IST)</p>
                    <p className="text-[10px] text-slate-500 mt-0.5">Continuous WhatsApp response support</p>
                  </div>
                </div>
              </div>

              {/* Instant WhatsApp Hotlink Banner */}
              <div className="pt-6 border-t border-slate-800 flex items-center justify-between gap-3 font-sans">
                <div className="flex items-center gap-2">
                  <div className="h-9 w-9 flex items-center justify-center bg-green-600 rounded-full text-white shadow-sm">
                    <MessageCircle className="h-4.5 w-4.5 fill-current" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-slate-200 block">Immediate Booking</span>
                    <span className="text-[10px] text-slate-500">Live Operator chat</span>
                  </div>
                </div>
                <a
                  href="https://wa.me/919884845077?text=Hi%20Murugan%20Travels%2C%20I'm%20looking%20to%20book%20a%20private%20cab%20package."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded bg-green-600 hover:bg-green-700 px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white transition-colors"
                >
                  Chat
                </a>
              </div>
            </div>

            {/* Structured Google Map Iframe Placeholder */}
            <div className="rounded-lg overflow-hidden border border-slate-200 shadow-none h-64 relative bg-slate-100">
              <iframe
                title="Murugan Travels Corporate Office Location"
                src="https://www.google.com/maps/embed?pb=!11m18!1m12!1m3!1d3916.0274154948!2d76.89531121014389!3d11.036683854238515!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba85f1c2436d4df%3A0xc3fec8de1bf90b9b!2sMaruthamalai!5e0!3m2!1sen!2sin!4v1711200000000!5m2!1sen!2sin"
                className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-500"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Column: Custom Modern Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-lg p-6 sm:p-8 border border-slate-200 shadow-none flex flex-col justify-between">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center h-full space-y-4">
                <div className="h-12 w-12 bg-green-50 border border-green-100 text-green-900 rounded flex items-center justify-center">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="font-sans text-lg font-bold text-slate-900 uppercase tracking-wider">Enquiry Submitted</h3>
                <p className="text-xs text-slate-500 max-w-md font-sans">
                  Thank you, **{formData.name}**! Your holiday interest in **{formData.packageName || formData.packageType}** has been securely recorded by our travel coordinator.
                </p>
                
                {/* Instant WhatsApp Sync Button */}
                <div className="rounded border border-slate-200 bg-slate-50/50 p-5 max-w-md space-y-3 font-sans">
                  <h4 className="text-[11px] font-bold text-slate-800 uppercase tracking-widest flex items-center justify-center gap-1">
                    <MessageCircle className="h-4 w-4 fill-current text-green-600" />
                    <span>Get 10-Second Quotation</span>
                  </h4>
                  <p className="text-[10px] text-slate-550 leading-normal">
                    Send these details directly to our WhatsApp support line for an instant pricing draft in under 10 seconds.
                  </p>
                  <button
                    onClick={handleWhatsAppRedirect}
                    className="w-full rounded bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 text-xs uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Sync to WhatsApp
                  </button>
                </div>

                <button
                  onClick={resetForm}
                  className="text-xs text-slate-400 hover:text-slate-900 underline font-sans cursor-pointer"
                >
                  Submit Alternative Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 font-sans" id="enquiry-form">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">Request Free Travel Quote</h3>
                  <p className="text-xs text-slate-500 mt-1">Please share your contact details and tour preferences below.</p>
                </div>

                {errorMessage && (
                  <div className="p-3 bg-red-50 text-red-700 border border-red-200 rounded text-xs font-semibold">
                    {errorMessage}
                  </div>
                )}

                {/* Form Row 1 */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 font-sans">Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g., Ramesh Kumar"
                      className="w-full rounded border border-slate-200 bg-slate-50/50 px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-green-900 focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 font-sans">WhatsApp Mobile *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g., +91 98848 45077"
                      className="w-full rounded border border-slate-200 bg-slate-50/50 px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-green-900 focus:bg-white transition-all"
                    />
                  </div>
                </div>

                {/* Form Row 2 */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 font-sans">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g., ramesh@gmail.com"
                      className="w-full rounded border border-slate-200 bg-slate-50/50 px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-green-900 focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 font-sans">Trip Subcategory</label>
                    <select
                      name="packageType"
                      value={formData.packageType}
                      onChange={handleChange}
                      className="w-full rounded border border-slate-200 bg-slate-50/50 px-3 py-2 text-xs text-slate-700 font-bold focus:outline-none focus:ring-1 focus:ring-green-900 focus:bg-white cursor-pointer"
                    >
                      <option value="Standard Vacation">Holiday Packages (1 to 8 Days)</option>
                      <option value="Navagraha Spiritual">Navagraha Temple Circuit</option>
                      <option value="Coimbatore Local">Coimbatore Local Devasthanam</option>
                      <option value="South India Pilgrimage">South India Heritage & Pilgrimage</option>
                      <option value="Standard Taxi Hire">Only Car/Cab Hire Booking</option>
                    </select>
                  </div>
                </div>

                {/* Form Row 3 */}
                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 font-sans">Target Package Name (Or Blank)</label>
                    <input
                      type="text"
                      name="packageName"
                      value={formData.packageName}
                      onChange={handleChange}
                      placeholder="e.g., Kodaikanal escape / Navagraha Tour"
                      className="w-full rounded border border-slate-200 bg-slate-50/50 px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-green-900 focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 font-sans">Approx Travel Date</label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full rounded border border-slate-200 bg-slate-50/50 px-3 py-2 text-xs text-slate-700 font-bold focus:outline-none focus:ring-1 focus:ring-green-900 focus:bg-white cursor-pointer"
                    />
                  </div>
                </div>

                {/* Form Row 4 */}
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 font-sans">No. of Passengers / Adults</label>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {[1, 2, 3, 4, 6, "8+"].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setFormData((prev) => ({ ...prev, passengers: typeof num === "number" ? num : 8 }))}
                        className={`flex-1 rounded py-1.5 text-xs font-bold transition-all border cursor-pointer ${
                          (formData.passengers === num || (num === "8+" && formData.passengers >= 8))
                            ? "bg-green-900 border-green-900 text-white"
                            : "bg-white border-slate-200 text-slate-600 hover:border-green-900 hover:text-green-900"
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message Box */}
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 font-sans">Special Requests / Hotel preferences</label>
                  <textarea
                    name="message"
                    rows={2}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about special requirements (e.g. wheelchair, 4-star hotels, vegetarian breakfast, airport pickup...)"
                    className="w-full rounded border border-slate-200 bg-slate-50/50 px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-green-900 focus:bg-white placeholder-slate-400 transition-all"
                  />
                </div>

                {/* Submit Container */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full rounded bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-bold text-xs tracking-wider  py-3 px-6 uppercase shadow-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Submit Enquiry slip</span>
                    <Send className="h-3.5 w-3.5" />
                  </button>
                  <p className="text-[9px] text-center text-stone-400 mt-2 leading-normal">
                    By submitting, you agree to receive a brief itinerary draft or follow-up call from Murugan Travels. No spam guaranteed.
                  </p>
                </div>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
