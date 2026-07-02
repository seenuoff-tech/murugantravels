/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import AboutSection from "./components/AboutSection";
import PackagesSection from "./components/PackagesSection";
import TempleSection from "./components/TempleSection";
import ContactSection from "./components/ContactSection";
import Policies from "./components/Policies";
import Footer from "./components/Footer";
import BookingModal from "./components/BookingModal";
import Loader from "./components/Loader";
import LocalTripSection from "./components/LocalTripSection";
import OutstationDaySection from "./components/OutstationDaySection";
import OutstationKmSection from "./components/OutstationKmSection";
import DropOutstationSection from "./components/DropOutstationSection";
import DropKmSection from "./components/DropKmSection";
import DropLocalSection from "./components/DropLocalSection";
import TopRatedPackagesSection from "./components/TopRatedPackagesSection";
import OneDayPackagesSection from "./components/OneDayPackagesSection";
import TwoDayPackagesSection from "./components/TwoDayPackagesSection";
import ThreeDayPackagesSection from "./components/ThreeDayPackagesSection";
import FourDayPackagesSection from "./components/FourDayPackagesSection";
import FiveDayPackagesSection from "./components/FiveDayPackagesSection";
import SixDayPackagesSection from "./components/SixDayPackagesSection";
import SevenDayPackagesSection from "./components/SevenDayPackagesSection";
import EightDayPackagesSection from "./components/EightDayPackagesSection";
import PackageDetailSection from "./components/PackageDetailSection";
import NavagrahaPackagesSection from "./components/NavagrahaPackagesSection";
import CoimbatoreTemplePackagesSection from "./components/CoimbatoreTemplePackagesSection";
import PilgrimagePackagesSection from "./components/PilgrimagePackagesSection";
import { MessageCircle, Phone, ArrowUp } from "lucide-react";

const WhatsAppIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

export default function App() {
  const [currentView, _setCurrentView] = useState<string>(() => {
    const hash = window.location.hash.replace('#', '');
    return hash || "home";
  });

  const setCurrentView = (view: string) => {
    window.location.hash = view;
    _setCurrentView(view);
  };

  React.useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash) {
        _setCurrentView(hash);
      } else {
        _setCurrentView("home");
      }
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const [isLoading, setIsLoading] = useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const [policyTab, setPolicyTab] = useState<"privacy" | "refund" | "terms">("privacy");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false);
  const [selectedBookingPkg, setSelectedBookingPkg] = useState<{
    type: "standard" | "temple" | "local" | "outstation" | "outstation-km" | "drop-outstation" | "drop-km" | "drop-local" | "one-day-package" | "package-car";
    name: string;
    id: string;
    price?: number | string;
  } | null>(null);

  const handleBookNowTrigger = (pkg: { type: "standard" | "temple" | "local" | "outstation" | "outstation-km" | "drop-outstation" | "drop-km" | "drop-local" | "one-day-package" | "package-car"; name: string; id: string; price?: number | string }) => {
    setSelectedBookingPkg(pkg);
    setIsBookingOpen(true);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col justify-between font-sans selection:bg-orange-500/20 selection:text-orange-900" id="main-app-container">
      
      {/* Sticky Header and Navbar */}
      <Navbar
        currentView={currentView}
        setCurrentView={setCurrentView}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main Dynamically Rendered Content Container */}
      <main className={`flex-1 ${currentView !== "home" ? "pt-24 lg:pt-32" : ""}`} id="main-content-flow">
        {currentView === "home" && (
          <Home
            setSearchQuery={setSearchQuery}
            setCurrentView={setCurrentView}
            onBookNow={handleBookNowTrigger}
          />
        )}

        {currentView === "about" && (
          <AboutSection />
        )}

        {currentView === "packages" && (
          <PackagesSection
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onBookNow={handleBookNowTrigger}
          />
        )}

        {currentView === "temple-tours" && (
          <TempleSection
            onEnquiry={handleBookNowTrigger}
          />
        )}

        {currentView === "temple-navagraha" && (
          <NavagrahaPackagesSection
            onBookNow={handleBookNowTrigger}
            onViewPackage={(id) => setCurrentView(`package-detail-${id}`)}
          />
        )}

        {currentView === "temple-coimbatore" && (
          <CoimbatoreTemplePackagesSection
            onBookNow={handleBookNowTrigger}
            onViewPackage={(id) => setCurrentView(`package-detail-${id}`)}
          />
        )}

        {currentView === "temple-pilgrimage" && (
          <PilgrimagePackagesSection
            onBookNow={handleBookNowTrigger}
            onViewPackage={(id) => setCurrentView(`package-detail-${id}`)}
          />
        )}

        {currentView === "contact" && (
          <ContactSection />
        )}

        {currentView === "local-trip" && (
          <LocalTripSection onBookNow={handleBookNowTrigger} />
        )}

        {currentView === "outstation-day" && (
          <OutstationDaySection onBookNow={handleBookNowTrigger} />
        )}

        {currentView === "outstation-km" && (
          <OutstationKmSection onBookNow={handleBookNowTrigger} />
        )}

        {currentView === "drop-outstation" && (
          <DropOutstationSection onBookNow={handleBookNowTrigger} />
        )}

        {currentView === "drop-km" && (
          <DropKmSection onBookNow={handleBookNowTrigger} />
        )}

        {currentView === "drop-local" && (
          <DropLocalSection onBookNow={handleBookNowTrigger} />
        )}

        {currentView === "pkg-one-day" && (
          <OneDayPackagesSection onBookNow={handleBookNowTrigger} onViewPackage={(id) => setCurrentView(`package-detail-${id}`)} />
        )}

        {currentView === "pkg-two-days" && (
          <TwoDayPackagesSection onBookNow={handleBookNowTrigger} onViewPackage={(id) => setCurrentView(`package-detail-${id}`)} />
        )}

        {currentView === "pkg-three-days" && (
          <ThreeDayPackagesSection onBookNow={handleBookNowTrigger} onViewPackage={(id) => setCurrentView(`package-detail-${id}`)} />
        )}

        {currentView === "pkg-four-days" && (
          <FourDayPackagesSection onBookNow={handleBookNowTrigger} onViewPackage={(id) => setCurrentView(`package-detail-${id}`)} />
        )}

        {currentView === "pkg-five-days" && (
          <FiveDayPackagesSection onBookNow={handleBookNowTrigger} onViewPackage={(id) => setCurrentView(`package-detail-${id}`)} />
        )}

        {currentView === "pkg-six-days" && (
          <SixDayPackagesSection onBookNow={handleBookNowTrigger} onViewPackage={(id) => setCurrentView(`package-detail-${id}`)} />
        )}

        {currentView === "pkg-seven-days" && (
          <SevenDayPackagesSection onBookNow={handleBookNowTrigger} onViewPackage={(id) => setCurrentView(`package-detail-${id}`)} />
        )}

        {currentView === "pkg-eight-days" && (
          <EightDayPackagesSection onBookNow={handleBookNowTrigger} onViewPackage={(id) => setCurrentView(`package-detail-${id}`)} />
        )}

        {currentView.startsWith("package-detail") && (
          <PackageDetailSection 
            packageId={currentView.replace("package-detail-", "")}
            onBookNow={handleBookNowTrigger} 
          />
        )}

        {currentView === "policies" && (
          <Policies
            activePolicyTab={policyTab}
            setActivePolicyTab={setPolicyTab}
          />
        )}
      </main>

      {/* Dynamic Overlay Booking Form Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        selectedPackage={selectedBookingPkg}
      />

      {/* Floating Contact Buttons (Bottom Left Controls) */}
      <div className="fixed bottom-6 left-6 z-40 flex flex-col gap-3" id="floating-contact-buttons">
        {/* Call Floating Hotlink */}
        <a
          href="tel:+919884845077"
          aria-label="Call us link"
          className="relative group h-14 w-14 rounded-full bg-green-600 hover:bg-green-700 text-white flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-105"
        >
          <Phone className="h-6 w-6 fill-current" />
          
          {/* Hover tooltip */}
          <span className="absolute left-16 top-4 shrink-0 rounded bg-stone-950 text-white font-extrabold text-[9px] uppercase tracking-wider py-1 px-2.5 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow border border-stone-850 pointer-events-none font-sans">
            Call Us
          </span>
        </a>

        {/* WhatsApp Floating Hotlink */}
        <a
          href="https://wa.me/919884845077?text=Hi%20Murugan%20Travels%20Support!%20I'm%20visiting%20your%2520website%20and%20looking%20for%20a%20tour%20pricing."
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact us on WhatsApp link"
          className="relative group h-14 w-14 rounded-full bg-[#25D366] hover:bg-[#128C7E] text-white flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-105 hover:rotate-3"
          id="floating-whatsapp-badge"
        >
          {/* Pulsing Tag helper */}
          <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-amber-500 ring-2 ring-white animate-pulse" />
          <WhatsAppIcon className="h-7 w-7" />
          
          {/* Hover tooltip */}
          <span className="absolute left-16 top-4 shrink-0 rounded bg-stone-950 text-white font-extrabold text-[9px] uppercase tracking-wider py-1 px-2.5 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow border border-stone-850 pointer-events-none font-sans">
            WhatsApp Us
          </span>
        </a>
      </div>

      {/* Floating Utilities Strip (Bottom Right Controls) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3" id="floating-utilities">
        {/* Scroll To Top button */}
        <button
          onClick={scrollToTop}
          aria-label="Scroll to top of page"
          className="h-11 w-11 rounded-full bg-stone-900 hover:bg-stone-950 text-white flex items-center justify-center shadow-lg transition-transform hover:scale-105 cursor-pointer"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      </div>

      {/* Footer block */}
      <Footer
        setCurrentView={setCurrentView}
        setPolicyTab={setPolicyTab}
      />

    </div>
  );
}
