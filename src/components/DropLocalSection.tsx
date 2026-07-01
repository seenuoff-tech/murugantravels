import React from "react";
import { Star, Users, MapPin, Car } from "lucide-react";

const dzireImg = "/img/dzire.jpg";
const sedanImg = "/img/seadonnonac.jpg";
const crystaImg = "/img/innovacrysta.jpg";
const innovaImg = "/img/toyotainnova.png";

interface DropLocalSectionProps {
  onBookNow: (pkg: { type: "drop-local"; name: string; id: string ; price?: number | string}) => void;
}

const DROP_LOCAL_CARS = [
  {
    id: "drop-local-dzire-non-ac",
    name: "MARUTI SUZUKI DZIRE NON AC",
    price: 1200,
    seats: "4 + 1",
    image: dzireImg,
  },
  {
    id: "drop-local-crysta-ac",
    name: "TOYOTA CRYSTA AC",
    price: 1500,
    seats: "7 + 1",
    image: crystaImg,
  },
  {
    id: "drop-local-sedan-non-ac",
    name: "SEDAN NON AC",
    price: 1500,
    seats: "4 + 1",
    image: sedanImg,
  },
  {
    id: "drop-local-innova-ac",
    name: "TOYOTA INNOVA AC",
    price: 2000,
    seats: "7 + 1",
    image: innovaImg,
  }
];

export default function DropLocalSection({ onBookNow }: DropLocalSectionProps) {
  return (
    <section className="bg-slate-50 py-16 sm:py-24 min-h-screen" id="drop-local-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Text */}
        <div className="flex flex-col items-center text-center mb-12 space-y-3">
          <h2 className="font-sans text-2xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Coimbatore to Airport to Railway Station
          </h2>
        </div>

        {/* Cars Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-8 mt-8">
          {DROP_LOCAL_CARS.map((car) => (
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
                <div className="grid grid-cols-1 gap-y-4 text-[11px] text-slate-600 font-sans font-medium">
                  <div className="flex items-center gap-2">
                    <Users className="h-3.5 w-3.5 text-slate-400" />
                    <span>{car.seats} seats</span>
                  </div>
                </div>

                <div className="flex-1" />

                {/* Footer Section */}
                <div className="pt-4 mt-2 flex items-center justify-start">
                  <button
                    onClick={() => onBookNow({ type: "drop-local", name: car.name, id: car.id , price: car.price })}
                    className="w-auto rounded-full bg-slate-50 hover:bg-slate-100 border border-slate-200 px-6 py-2 text-[11px] font-bold text-slate-800 transition-all cursor-pointer"
                  >
                    Book Now
                  </button>
                </div>
                
              </div>
            </div>
          ))}
        </div>

        {/* Trip Details Section */}
        <div className="mt-16 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-slate-900 font-sans">Trip Details</h3>
          </div>
          <ul className="space-y-3 font-sans text-sm text-slate-600 list-disc pl-5 marker:text-slate-400">
            <li>The above cost including Cab Rent, Fuel & Driver Allowance.</li>
            <li>Parking, Toll & Interstate permit charges extra.</li>
            <li>If any deviation in the dropping route it will be charged extra.</li>
            <li>Ac will not work in Hill areas (upwards) and stopped / parked vehicle.</li>
            <li>Driver Allowance will be extra if the driver drives between 10.00pm to 6.00am.</li>
          </ul>
        </div>

      </div>
    </section>
  );
}
