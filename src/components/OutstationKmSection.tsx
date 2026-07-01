import React from "react";
import { Star, Users, Map, Clock, Phone, MapPin, Car, Shield } from "lucide-react";

const dzireImg = "/img/dzire.jpg";
const sedanImg = "/img/seadonnonac.jpg";
const crystaImg = "/img/innovacrysta.jpg";
const innovaImg = "/img/toyotainnova.png";
const traveller10Img = "/img/TRAVELLER 10 SEATER.jpg";
const traveller12Img = "/img/TRAVELLER 12 SEATER.jpg";

interface OutstationKmSectionProps {
  onBookNow: (pkg: { type: "outstation-km"; name: string; id: string ; price?: number | string}) => void;
}

const OUTSTATION_KM_CARS = [
  {
    id: "okm-dzire-non-ac",
    name: "MARUTI SUZUKI DZIRE NON AC",
    price: 5100,
    seats: "4 + 1",
    minKms: 300,
    ratePerKm: 14,
    driverPerDay: 400,
    image: dzireImg,
  },
  {
    id: "okm-sedan-non-ac",
    name: "SEDAN NON AC",
    price: 5700,
    seats: "4 + 1",
    minKms: 300,
    ratePerKm: 16,
    driverPerDay: 400,
    image: sedanImg,
  },
  {
    id: "okm-crysta-ac",
    name: "TOYOTA CRYSTA AC",
    price: 5700,
    seats: "7 + 1",
    minKms: 300,
    ratePerKm: 16,
    driverPerDay: 400,
    image: crystaImg,
  },
  {
    id: "okm-innova-ac",
    name: "TOYOTA INNOVA AC",
    price: 6100,
    seats: "7 + 1",
    minKms: 300,
    ratePerKm: 18,
    driverPerDay: 400,
    image: innovaImg,
  },
  {
    id: "okm-traveller-10",
    name: "TRAVELLER 10 SEATER",
    price: 8700,
    seats: "12 + 1",
    minKms: 350,
    ratePerKm: 22,
    driverPerDay: 500,
    image: traveller10Img,
  },
  {
    id: "okm-traveller-12",
    name: "TRAVELLER 12 SEATER",
    price: 9750,
    seats: "12 + 1",
    minKms: 350,
    ratePerKm: 25,
    driverPerDay: 500,
    image: traveller12Img,
  }
];

export default function OutstationKmSection({ onBookNow }: OutstationKmSectionProps) {
  return (
    <section className="bg-slate-50 py-16 sm:py-24 min-h-screen" id="outstation-km-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Text */}
        <div className="flex flex-col items-center text-center mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-300 text-slate-900 font-bold text-[11px] uppercase tracking-widest shadow-sm">
            <span className="text-green-600">🌍</span> Kavya Tours & Travels Coimbatore
          </div>
          <h2 className="font-sans text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 mt-4">
            Out Station Trip (KM Basis)
          </h2>
          <div className="h-[2px] w-8 bg-orange-500 rounded-full mt-2" />
        </div>

        {/* Cars Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-8 mt-8">
          {OUTSTATION_KM_CARS.map((car) => (
            <div
              key={car.id}
              className="group flex flex-col overflow-hidden rounded-2xl bg-white transition-all duration-500 border border-slate-100 hover:border-green-100 hover:shadow-[0_20px_40px_-15px_rgba(37,99,235,0.15)] hover:-translate-y-2"
            >
              {/* Image Section */}
              <div className="relative h-56 bg-white p-4 flex items-center justify-center border-b border-slate-100">
                <img
                  src={car.image}
                  alt={car.name}
                  className="max-h-full w-full object-contain mix-blend-multiply"
                  loading="lazy"
                />
                
                {/* Car Icon Badge */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-1.5 rounded-full shadow-sm">
                  <Car className="h-4 w-4 text-slate-700" />
                </div>

                {/* Rating Badge */}
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-[11px] font-bold text-slate-800 shadow-md border border-slate-100 z-10 whitespace-nowrap group-hover:-translate-y-1 transition-transform duration-300">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span>4.6 <span className="font-normal text-slate-500">(181 reviews)</span></span>
                </div>
              </div>

              {/* Content Body */}
              <div className="flex flex-1 flex-col p-6 space-y-4">
                
                {/* Price & Name */}
                <div className="space-y-1 text-center sm:text-left">
                  <div className="font-sans text-xl font-bold text-slate-900">
                    ₹ {car.price.toFixed(2)}
                  </div>
                  <div className="flex items-center justify-center sm:justify-start gap-1.5 text-[11px] text-slate-500 font-semibold uppercase tracking-wider">
                    <MapPin className="h-3.5 w-3.5 text-stone-400" />
                    <span className="line-clamp-1">{car.name}</span>
                  </div>
                </div>

                <div className="h-px w-full bg-slate-100 my-2" />

                {/* Specifications Grid */}
                <div className="grid grid-cols-2 gap-y-4 gap-x-2 text-[11px] text-slate-600 font-sans font-medium">
                  
                  <div className="flex items-center gap-2">
                    <Users className="h-3.5 w-3.5 text-slate-400" />
                    <span>{car.seats} seats</span>
                  </div>
                  
                  <div className="flex flex-col gap-0.5 items-end justify-center">
                    <div className="flex items-center gap-1 text-slate-500">
                      <Map className="h-3.5 w-3.5" />
                      <span>Minimum Charge</span>
                    </div>
                    <span className="font-bold text-slate-700">Kms/Day : {car.minKms}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 col-span-2">
                    <Clock className="h-3.5 w-3.5 text-slate-400" />
                    <span>Rate / Hr : {car.ratePerKm.toFixed(2)}</span>
                  </div>

                  <div className="flex items-center gap-2 col-span-2">
                    <Shield className="h-3.5 w-3.5 text-slate-400" />
                    <span>Driver / Day : {car.driverPerDay.toFixed(2)}</span>
                  </div>
                  
                </div>

                <div className="flex-1" />

                {/* Footer Section */}
                <div className="pt-4 mt-2 flex items-center justify-start">
                  <button
                    onClick={() => onBookNow({ type: "outstation-km", name: car.name, id: car.id , price: car.price })}
                    className="w-auto rounded-full bg-slate-50 hover:bg-slate-100 border border-slate-200 px-6 py-2 text-[11px] font-bold text-slate-800 transition-all cursor-pointer"
                  >
                    Book Now
                  </button>
                </div>
                
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
