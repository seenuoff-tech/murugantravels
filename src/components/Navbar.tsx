/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Phone, Compass, MessageCircle, Menu, X, Landmark, Search, ChevronDown } from "lucide-react";
const logoImg = "/img/logo.png";
const motLogoImg = "/img/mot-logo.png";

const WhatsAppIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

interface NavbarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function Navbar({
  currentView,
  setCurrentView,
  searchQuery,
  setSearchQuery,
}: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [internalSearch, setInternalSearch] = useState(searchQuery);
  const [isScrolled, setIsScrolled] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About Us" },
    { 
      id: "tariff", 
      label: "Tariff", 
      hasDropdown: true, 
      dropdownItems: [
        { id: "local-trip", label: "Local Trip ( Hour Basis )" },
        { id: "outstation-day", label: "Out Station Trip ( Day Basis )" },
        { id: "outstation-km", label: "Out Station Trip ( KM Basis )" },
        { id: "drop-outstation", label: "One Way Dropping (Out Station Fixed)" },
        { id: "drop-local", label: "One Way Dropping (Local Fixed)" },
        { id: "drop-km", label: "One Way Dropping (KM Basis )" }
      ]
    },
    { 
      id: "packages", 
      label: "Tour Packages",
      hasDropdown: true,
      dropdownItems: [
        { id: "pkg-one-day", label: "One Day Tour Packages" },
        { id: "pkg-two-days", label: "Two Days Tour Packages" },
        { id: "pkg-three-days", label: "Three Days Tour Packages" },
        { id: "pkg-four-days", label: "Four Days Tour Packages" },
        { id: "pkg-five-days", label: "Five Days Tour Packages" },
        { id: "pkg-six-days", label: "Six Days Tour Packages" },
        { id: "pkg-seven-days", label: "Seven Days Tour Packages" },
        { id: "pkg-eight-days", label: "Eight Days Tour Packages" },
        { id: "pkg-honeymoon", label: "Honey Moon Packages" }
      ]
    },
    { 
      id: "temple-packages", 
      label: "Temple Packages",
      hasDropdown: true,
      dropdownItems: [
        { id: "temple-navagraha", label: "Navagraha Temple Packages" },
        { id: "temple-coimbatore", label: "Coimbatore Temple Packages" },
        { id: "temple-pilgrimage", label: "Pilgrimage Tour Packages" },
        { id: "temple-adventure", label: "Adventure Tour Package" }
      ]
    },
    { id: "contact", label: "Contact Us" },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(internalSearch);
    setCurrentView("packages");
  };

  const handleNavClick = (id: string) => {
    setCurrentView(id);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isTransparent = currentView === "home" && !isScrolled;

  return (
    <header className={`fixed top-0 z-50 w-full transition-all duration-300 font-sans ${isTransparent ? "bg-transparent text-white" : "bg-white/95 backdrop-blur-md shadow-sm border-b border-stone-100 text-slate-800"}`}>
      <div className="mx-auto w-full px-4 sm:px-8 xl:px-12 2xl:px-16">
        <div className="flex h-24 lg:h-32 items-center justify-between gap-4">
          
          {/* Logo Section */}
          <div 
            onClick={() => handleNavClick("home")}
            className="flex flex-shrink-0 cursor-pointer items-center"
            id="nav-logo"
          >
            <img 
              src={logoImg} 
              alt="Murugan Travels Logo" 
              className="h-20 lg:h-24 w-auto object-contain"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8" id="nav-desktop-menu">
            {navItems.map((item) => (
              <div key={item.id} className="relative group">
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`text-[15px] font-medium transition-colors pb-1 cursor-pointer font-heading flex items-center gap-1 ${
                    currentView === item.id
                      ? (isTransparent ? "text-white border-b-2 border-white" : "text-green-700 border-b-2 border-green-700")
                      : (isTransparent ? "text-white/80 hover:text-white" : "text-slate-600 hover:text-green-700")
                  }`}
                >
                  {item.label}
                  {item.hasDropdown && <ChevronDown className="w-3.5 h-3.5 opacity-70" />}
                </button>

                {/* Hover Dropdown Menu */}
                {item.hasDropdown && (
                  <div className="absolute top-full left-0 mt-4 w-[280px] bg-white rounded-lg shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50">
                    <div className="py-2">
                      {item.dropdownItems?.map((dropItem, idx) => (
                        <div 
                          key={idx}
                          className="px-5 py-3.5 text-[14px] text-slate-600 hover:text-green-700 hover:bg-slate-50 cursor-pointer transition-colors border-b border-slate-50 last:border-0"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleNavClick(dropItem.id || item.id);
                          }}
                        >
                          {dropItem.label}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right Side: Actions & Image */}
          <div className="flex items-center gap-6">

            {/* Ministry of Tourism Image */}
            <img 
              src={motLogoImg} 
              alt="Ministry of Tourism" 
              className="h-10 sm:h-12 lg:h-16 w-auto object-contain"
            />

            {/* Mobile Menu Toggle Button */}
            <div className="flex md:hidden items-center gap-2">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`rounded p-2 focus:outline-none ${isTransparent ? "text-white hover:bg-white/20" : "text-stone-900 hover:bg-stone-100"}`}
                id="mobile-menu-toggle"
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-stone-100 bg-white" id="mobile-menu-dropdown">
          <div className="space-y-1.5 px-4 pb-4 pt-3">

            {navItems.map((item) => (
              <div key={item.id}>
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`block w-full text-left rounded px-4 py-3 text-sm font-bold uppercase tracking-wider transition-colors font-heading flex justify-between items-center ${
                    currentView === item.id
                      ? "bg-green-50/60 text-green-900"
                      : "text-slate-700 hover:bg-slate-50 hover:text-green-900"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.hasDropdown && <ChevronDown className="w-4 h-4 opacity-70" />}
                </button>
                {item.hasDropdown && (
                  <div className="pl-4 pr-2 py-2 space-y-1 bg-slate-50/30">
                    {item.dropdownItems?.map((dropItem, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleNavClick(dropItem.id || item.id)}
                        className={`block w-full text-left rounded px-4 py-2 text-[13px] font-semibold text-slate-600 hover:bg-slate-100 hover:text-green-800 transition-colors ${
                          currentView === dropItem.id ? "text-green-800 bg-green-50" : ""
                        }`}
                      >
                        {dropItem.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

          </div>
        </div>
      )}
    </header>
  );
}
