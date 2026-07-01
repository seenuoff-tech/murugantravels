import React from "react";
import { motion } from "motion/react";
import { Star, Users, Map, Clock, Phone, MapPin, Car } from "lucide-react";

const dzireImg = "/img/dzire.jpg";
const sedanImg = "/img/seadonnonac.jpg";
const crystaImg = "/img/innovacrysta.jpg";
const innovaImg = "/img/toyotainnova.png";
const traveller10Img = "/img/TRAVELLER 10 SEATER.jpg";
const traveller12Img = "/img/TRAVELLER 12 SEATER.jpg";

interface LocalTripSectionProps {
  onBookNow: (pkg: { type: "local"; name: string; id: string ; price?: number | string}) => void;
}

const LOCAL_CARS = [
  {
    id: "dzire-non-ac",
    name: "MARUTI SUZUKI DZIRE NON AC",
    price: 2900,
    seats: "4 + 1",
    freeKm: 100,
    extraHrsRate: 100,
    extraKmRate: 13,
    tripDuration: "8 Hour Trip",
    image: dzireImg,
  },
  {
    id: "sedan-non-ac",
    name: "SEDAN NON AC",
    price: 4000,
    seats: "4 + 1",
    freeKm: 100,
    extraHrsRate: 200,
    extraKmRate: 15,
    tripDuration: "8 Hour Trip",
    image: sedanImg,
  },
  {
    id: "crysta-ac",
    name: "TOYOTA CRYSTA AC",
    price: 4000,
    seats: "7 + 1",
    freeKm: 100,
    extraHrsRate: 200,
    extraKmRate: 15,
    tripDuration: "8 Hour Trip",
    image: crystaImg,
  },
  {
    id: "innova-ac",
    name: "TOYOTA INNOVA AC",
    price: 4300,
    seats: "7 + 1",
    freeKm: 100,
    extraHrsRate: 200,
    extraKmRate: 17,
    tripDuration: "8 Hour Trip",
    image: innovaImg,
  },
  {
    id: "traveller-10",
    name: "TRAVELLER 10 SEATER",
    price: 5300,
    seats: "12 + 1",
    freeKm: 100,
    extraHrsRate: 300,
    extraKmRate: 19,
    tripDuration: "8 Hour Trip",
    image: traveller10Img,
  },
  {
    id: "traveller-12",
    name: "TRAVELLER 12 SEATER",
    price: 5400,
    seats: "12 + 1",
    freeKm: 100,
    extraHrsRate: 300,
    extraKmRate: 20,
    tripDuration: "8 Hour Trip",
    image: traveller12Img,
  }
];

export default function LocalTripSection({ onBookNow }: LocalTripSectionProps) {
  return (
    <section className="bg-slate-50 py-16 sm:py-24" id="local-trip-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Text */}
        <div className="flex flex-col items-center text-center mb-12 space-y-2">
          <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-green-900 bg-green-100 px-2.5 py-0.5 rounded">
            Hourly Packages
          </span>
          <h2 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Local Trip (Hour Basis)
          </h2>
          <div className="h-[2px] w-8 bg-orange-500 rounded-full" />
          <p className="max-w-2xl text-xs text-stone-500 font-sans leading-relaxed">
            Convenient and affordable local car rentals for your city commutes, shopping trips, or brief sightseeing. Choose the perfect vehicle for your group size.
          </p>
        </div>

        {/* Cars Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {LOCAL_CARS.map((car, index) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              key={car.id}
              className="group flex flex-col overflow-visible rounded-3xl bg-white shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-xl transition-all duration-300 border border-slate-100"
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
                <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-[11px] text-slate-600 font-sans">
                  
                  <div className="flex items-center gap-2">
                    <Users className="h-3.5 w-3.5 text-slate-400" />
                    <span>{car.seats} seats</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Map className="h-3.5 w-3.5 text-slate-400" />
                    <span>Free Km: {car.freeKm}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 col-span-2">
                    <Clock className="h-3.5 w-3.5 text-slate-400" />
                    <span>Rate / HRS (Extra HRS) : {car.extraHrsRate.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 col-span-2">
                    <MapPin className="h-3.5 w-3.5 text-slate-400" />
                    <span>Rate / KM (After Free KMS) : {car.extraKmRate.toFixed(2)}</span>
                  </div>
                  
                </div>

                <div className="flex-1" />

                {/* Footer Section */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-slate-500 font-sans">
                    {car.tripDuration}
                  </span>
                  
                  <button
                    onClick={() => onBookNow({ type: "local", name: car.name, id: car.id , price: car.price })}
                    className="rounded-full bg-slate-50 hover:bg-slate-100 border border-slate-200 px-4 py-2 text-[11px] font-bold text-slate-800 transition-all cursor-pointer"
                  >
                    Book Now
                  </button>
                </div>
                
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
