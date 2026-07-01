/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Compass, Mail, Phone, MapPin, Facebook, Instagram, Youtube, MessageCircle } from "lucide-react";
const logoImg = "/img/logo.png";

interface FooterProps {
  setCurrentView: (view: string) => void;
  setPolicyTab: (tab: "privacy" | "refund" | "terms") => void;
}

export default function Footer({ setCurrentView, setPolicyTab }: FooterProps) {
  const handleNavClick = (view: string) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePolicyClick = (tab: "privacy" | "refund" | "terms") => {
    setPolicyTab(tab);
    setCurrentView("policies");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone-900 text-stone-300 font-sans border-t border-stone-850" id="app-footer">
      
      {/* Upper Footer Segment */}
      <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-12 border-b border-stone-800/80">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12">
          
          {/* Column 1: Brand pitch (4/12 width) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center cursor-pointer" onClick={() => handleNavClick("home")}>
              <img 
                src={logoImg} 
                alt="Murugan Travels Logo" 
                className="h-12 w-auto object-contain"
              />
            </div>
            
            <p className="text-xs text-stone-400 leading-relaxed font-normal font-sans">
              Since 2003, we have been Coimbatore's trusted tour custodian, orchestrating luxury family getaways and special pilgrimage packages. Experience pristine hospitality with transparent booking rates and native drivers.
            </p>

            {/* Social Icons Strip */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://facebook.com"
                aria-label="Facebook link"
                target="_blank"
                rel="noreferrer"
                className="h-8 w-8 flex items-center justify-center rounded bg-stone-800 hover:bg-orange-600 hover:text-white transition-colors"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://instagram.com"
                aria-label="Instagram link"
                target="_blank"
                rel="noreferrer"
                className="h-8 w-8 flex items-center justify-center rounded bg-stone-800 hover:bg-orange-600 hover:text-white transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://youtube.com"
                aria-label="YouTube channel link"
                target="_blank"
                rel="noreferrer"
                className="h-8 w-8 flex items-center justify-center rounded bg-stone-800 hover:bg-orange-600 hover:text-white transition-colors"
              >
                <Youtube className="h-4 w-4" />
              </a>
              <a
                href="https://wa.me/919884845077"
                aria-label="WhatsApp live contact number"
                target="_blank"
                rel="noreferrer"
                className="h-8 w-8 flex items-center justify-center rounded bg-stone-800 hover:bg-green-600 hover:text-white transition-colors"
              >
                <MessageCircle className="h-4 w-4 fill-current" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick navigation (2/12 width) */}
          <div className="lg:col-span-2 space-y-3 font-sans">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white border-l border-orange-500 pl-2">
              Sections
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              {["home", "about", "packages", "temple-tours", "contact"].map((v) => (
                <li key={v}>
                  <button
                    onClick={() => handleNavClick(v)}
                    className="hover:text-orange-400 capitalize transition-colors cursor-pointer"
                  >
                    {v.replace("-", " ")}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Legal policy direct triggers (3/12 width) */}
          <div className="lg:col-span-3 space-y-3 font-sans">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white border-l border-orange-500 pl-2">
              Compliance
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <button
                  onClick={() => handlePolicyClick("privacy")}
                  className="hover:text-orange-400 transition-colors cursor-pointer"
                >
                  Privacy Guard Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => handlePolicyClick("refund")}
                  className="hover:text-orange-400 transition-colors cursor-pointer"
                >
                  Cancellations & Refund Limits
                </button>
              </li>
              <li>
                <button
                  onClick={() => handlePolicyClick("terms")}
                  className="hover:text-orange-400 transition-colors cursor-pointer"
                >
                  Terms and Legal Conditions
                </button>
              </li>
              <li className="text-[10px] text-stone-500 mt-4 leading-normal font-sans">
                Certified member of Coimbatore Local Travel Operators Union. Lic no. COI/TNT/7892/A
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Summary (3/12 width) */}
          <div className="lg:col-span-3 space-y-3 text-xs font-sans">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white border-l border-orange-500 pl-2">
              Direct Contact
            </h4>
            
            <div className="space-y-2.5 text-stone-400">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-orange-500 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">Mahaliamman Kovil Street, 50/3, Avinashi Rd, Rangasamy Gounden Pudur, Coimbatore, Tamil Nadu 641062</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-orange-500 flex-shrink-0" />
                <a href="tel:+919884845077" className="text-white hover:underline font-bold">+91 98848 45077</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-orange-500 flex-shrink-0" />
                <a href="mailto:booking@murugantravels.com" className="text-white hover:underline">booking@murugantravels.com</a>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Extreme Bottom Strip: Copyright & Credits */}
      <div className="bg-stone-950 py-8 text-[11px] text-center text-stone-500 font-sans border-t border-stone-900">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-12 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p>© {currentYear} Murugan Travels. All Rights Reserved. Created as a modern travel business portal.</p>
          <div className="flex gap-4">
            <button onClick={() => handlePolicyClick("privacy")} className="hover:underline cursor-pointer">Privacy</button>
            <span>•</span>
            <button onClick={() => handlePolicyClick("refund")} className="hover:underline cursor-pointer">Refunds</button>
            <span>•</span>
            <button onClick={() => handlePolicyClick("terms")} className="hover:underline text-stone-400 cursor-pointer">Terms</button>
          </div>
        </div>
      </div>

    </footer>
  );
}
