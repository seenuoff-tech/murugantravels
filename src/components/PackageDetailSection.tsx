import React, { useState } from "react";
import { Star, MapPin, Car, Settings, Fuel, Users, ChevronDown, ChevronUp } from "lucide-react";

const dzireImg = "/img/dzire.jpg";
const etiosImg = "/img/seadonnonac.jpg"; 
const sedanImg = "/img/seadonnonac.jpg";
const innovaImg = "/img/toyotainnova.png";
const crystaImg = "/img/innovacrysta.jpg";
const traveller12Img = "/img/TRAVELLER 12 SEATER.jpg";
const traveller10Img = "/img/TRAVELLER 10 SEATER.jpg";

interface PackageDetailSectionProps {
  packageId: string;
  onBookNow: (pkg: { type: "package-car"; name: string; id: string ; price?: number | string}) => void;
}

const PACKAGE_DATA: Record<string, any> = {
  "pkg-navagraha-2days": {
    title: "Navagraha Temple Package 2 Days",
    durationLabel: "/ 11 day",
    cars: [
      { id: "pd-dzire", name: "SUZUKI DZIRE AC", price: 15800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS AC", price: 15800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN AC", price: 16800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 20800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 22300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-2 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 & 2 :</span> Navagraha Temple Package 2 Days itinerary covering all 9 planetary temples with guided rituals.</li>
        </ul>
        <div className="pt-2 pl-2">
          <span className="font-semibold text-slate-800">Cost Including:</span> Vehicle rent , Fuel , Driver Allowance , Parking & Toll Charges.
        </div>
      </div>
    )
  },
  "pkg-cbe-temple-west": {
    title: "Coimbatore Famous Temple Tour (West)",
    durationLabel: "/ 9 day",
    cars: [
      { id: "pd-dzire", name: "SUZUKI DZIRE AC", price: 4800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS AC", price: 4160.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN AC", price: 5300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: sedanImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 6300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-8">
        <div>
          <span className="font-semibold text-slate-900">Visiting Places :</span> Maruthamalai - Lord Murugan Temple Perur -Lord SivaTemple Isha Yoga Centre Vellingiri Adivaram Puliyakulam Vinayagar temple ( Asia's Biggest Statue)
        </div>
        
        <div>
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Alloancwe , Parking &Toll Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-cbe-temple-east": {
    title: "Coimbatore Historical Temple Tour (East)",
    durationLabel: "/ 9 day",
    cars: [
      { id: "pd-dzire", name: "SUZUKI DZIRE AC", price: 4800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS AC", price: 4800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN AC", price: 5300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: sedanImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 6300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <div className="grid grid-cols-[120px_1fr] gap-y-1">
          <div className="font-semibold text-slate-900">Visiting Places</div>
          <div className="space-y-4">
            <div>
              <div className="font-bold text-slate-900">Avinashi Lingeshwara Temple</div>
              <div className="underline underline-offset-2">Pooja Timings :</div>
              <div>Temple opening : 5.00 A.M Ushat Kalam : 5.30 - 6.00 A.M Kaala Sandhi : 8.00 - 8.30 A.M Uchikalam : 12.00 - 12.30 P.M Sayarakshai : 5.30 - 6.00 P.M</div>
            </div>
            <div>
              <div className="font-bold text-slate-900">Pariyur amman Temple</div>
              <div className="underline underline-offset-2">Pooja Timings :</div>
              <div>Vizha pooja 06:00 A.M Kalai sandhi pooja 09:00 A.M Siru kalai sandhi pooja 10:30 A.M Noon pooja 12.00 P.M Malai kaala pooja 05:00 P.M</div>
            </div>
            <div>
              <div className="font-bold text-slate-900">Bhavani sangameshwarar temple</div>
              <div className="underline underline-offset-2">Pooja Timings :</div>
              <div>Morning - 5.00 A.M. to 1.00 P.M. Evening - 4.00 P.M. to 8.30 P.M.</div>
            </div>
            <div>
              <div className="font-bold text-slate-900">Chennimalai Murugan Temple</div>
              <div className="underline underline-offset-2">Pooja Timings :</div>
              <div>First Time Pooja 7.00 A.M Morning Pooja 8.00 A.M. Utchi Kala Pooja 12.00 P.M. Saya Raksha Pooja 5.00 P.M. Rakkala Pooja 7.00 P.M. Arthajama Pooja 8.00 P.M</div>
            </div>
            <div>
              <div className="font-bold text-slate-900">Sivanmalai Subramanyaswamy Temple</div>
              <div className="underline underline-offset-2">Pooja Timings :</div>
              <div>Vizha Pooja 06:00 A.M Kaala Sandhi Pooja 09:00 A.M Uchchi Kaala Pooja 12:00 Noon Sayaratchi Pooja 06:00 P.M</div>
            </div>
          </div>
        </div>
        
        <div className="pt-2">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-cbe-temple-north": {
    title: "Coimbatore Temple Tour (North)",
    durationLabel: "/ 9 day",
    cars: [
      { id: "pd-dzire", name: "SUZUKI DZIRE AC", price: 5300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS AC", price: 5150.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN AC", price: 5600.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: sedanImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 6800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-8">
        <div className="flex gap-4">
          <span className="font-semibold text-slate-900 whitespace-nowrap">Visiting Places</span>
          <span className="flex-1">
            Karamadai Ranganathar temple, Vanabathrakaliamman temple - <br /><br />
            Mettupalayam, Then Thirupathi, Idukampalayam Anjineyar temple, Bannariamman temple, Bhavanisagar Dam.
          </span>
        </div>
        
        <div>
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-cbe-temple-south": {
    title: "Coimbatore Temple Tour (South)",
    durationLabel: "/ 9 day",
    cars: [
      { id: "pd-dzire", name: "SUZUKI DZIRE AC", price: 6200.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS AC", price: 6200.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN AC", price: 6800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: sedanImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 7300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <div className="flex gap-4">
          <span className="font-semibold text-slate-900 whitespace-nowrap">Visiting Places</span>
          <span className="flex-1">
            Palani, Thirumoorthi Hills, Pollachi Masaniamman temple, Aaliyar dam, Eachanari Vinayagar Temple, Mahalakshmi Temple.
          </span>
        </div>
        
        <div>
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-pilgrim-guruvayur": {
    title: "Coimbatore - Guruvayur - Coimbatore",
    durationLabel: "/ 12 day",
    cars: [
      { id: "pd-dzire", name: "SUZUKI DZIRE AC", price: 9800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS AC", price: 9800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 11800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 13300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-14", name: "TRAVELLER 14 SEATER", price: 18800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: traveller12Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-6">
        <div className="space-y-4">
          <div className="grid grid-cols-[60px_1fr] gap-4">
            <div className="text-slate-900">Day 1</div>
            <div>Vadakkumnathar Temple, Archeological Museum, Arattupuzha temple, Paramekavu Bhagavathy temple, State Museum.</div>
          </div>
          <div className="grid grid-cols-[60px_1fr] gap-4">
            <div className="text-slate-900">Day 2</div>
            <div className="space-y-4">
              <div>The Guruvayur Sri Krishna Temple is one of the most important and sacred pilgrim centres in South India.</div>
              <div>It is called the 'Dwarka of the South', Parthasarathi Temple, Harikanyaka Temple,Chavakkad Beach.</div>
            </div>
          </div>
        </div>

        <div>
          <div className="font-semibold text-slate-900 mb-4">Guruvayur Temple Pooja Timings :</div>
          <table className="w-full text-left max-w-2xl">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="py-2 font-semibold text-slate-900 w-1/3">Time</th>
                <th className="py-2 font-semibold text-slate-900">Pooja</th>
              </tr>
            </thead>
            <tbody className="space-y-1">
              <tr>
                <td className="py-1.5">3.00am to 3.20am</td>
                <td className="py-1.5">Nirmalyam</td>
              </tr>
              <tr>
                <td className="py-1.5">3.20am to 3.30am</td>
                <td className="py-1.5">Thailabhishekam, Vakacharthu, Sankhabhishekam</td>
              </tr>
              <tr>
                <td className="py-1.5">3.30am to 4.15am</td>
                <td className="py-1.5">Malar Nivedyam, Alankaram</td>
              </tr>
              <tr>
                <td className="py-1.5">4.15am to 4.30am</td>
                <td className="py-1.5">Usha Nivedyam</td>
              </tr>
              <tr>
                <td className="py-1.5">4.30am to 6.15am</td>
                <td className="py-1.5">Ethirettu pooja followed by Usha pooja</td>
              </tr>
              <tr>
                <td className="py-1.5 align-top">7.15am to 9.00am</td>
                <td className="py-1.5">Seeveli,Palabhishekam,Navakabhishekam, Pantheeradi Nivedyam, and Pooja</td>
              </tr>
              <tr>
                <td className="py-1.5">11.30am to 12.30pm</td>
                <td className="py-1.5">Ucha pooja (The Noon Pooja)</td>
              </tr>
              <tr>
                <td className="py-1.5">4.30pm to 5.00pm</td>
                <td className="py-1.5">Seeveli</td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <div className="pt-2">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll Charges & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-pilgrim-thiruvannamalai": {
    title: "Coimbatore - Thiruvannamalai - Coimbatore",
    durationLabel: "/ 12 day",
    cars: [
      { id: "pd-dzire", name: "SUZUKI DZIRE AC", price: 13300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS AC", price: 13300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 17800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 19800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-14", name: "TRAVELLER 14 SEATER", price: 23200.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: traveller12Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-6">
        <div className="space-y-2">
          <div className="grid grid-cols-[60px_1fr] gap-4">
            <div className="text-slate-900">Day 1</div>
            <div>Coimbatore to Thiruvannamalai Temple.</div>
          </div>
          <div className="grid grid-cols-[60px_1fr] gap-4">
            <div className="text-slate-900">Day 2</div>
            <div>After dharsan in Thiruvannamalai Temple and back to Coimbatore.</div>
          </div>
        </div>

        <div className="space-y-4">
          <div><span className="font-semibold text-blue-600">Thiruvannamalai</span> - A Divine retreat for weary souls.</div>
          <p className="text-justify">Temple is an externalized aspect of faith, and it is a place to restore peace and harmony. What great seers have visualized has been made outwardly real in a temple. This temple is safely edifice consecrated to the Lord of Light and other deities, built centuries ago at the foot of the hill to form the seat of worship. The main entrance to the sanctum sanctorum is in the eastern tower, the tallest structure in proportion to the other dimensions of this largest temple forming part of it. The tower rising heavenward is marvelously massive and magnificently majestic one with its imposing structural elegance and inviting architectural excellence and awes people at a distance.</p>
          <p className="text-justify">Temple is the world's only social hope and the sole promise of peace and harmony; It purifies the society, and looks at the world with the intention of serving it, and strengthening society spiritually uniting people. The temple stands for the eternal, and the great glory of god where people praise the name of god and sing his glory. The temple offers you something you simply cannot get else where.</p>
        </div>

        <div>
          <div className="font-semibold text-slate-900 mb-6 text-center">Daily Poojas at Temple</div>
          <div className="grid grid-cols-2 max-w-sm mx-auto gap-y-6 text-sm">
            <div className="text-blue-700 font-medium text-center">05.30 AM</div>
            <div>Ushathkalam</div>
            
            <div className="text-blue-700 font-medium text-center">08.00 AM</div>
            <div>Kalasanthi</div>
            
            <div className="text-blue-700 font-medium text-center">10.00 AM</div>
            <div>Uchikalam</div>
            
            <div className="text-blue-700 font-medium text-center">06.00 PM</div>
            <div>Sayarakshai</div>
            
            <div className="text-blue-700 font-medium text-center">08.00 PM</div>
            <div>IrandamKalam</div>
            
            <div className="text-blue-700 font-medium text-center">09.30 PM</div>
            <div>Artha Jamam</div>
          </div>
        </div>
        
        <div className="pt-6">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking & Toll Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-pilgrim-sabarimala": {
    title: "Coimbatore - Sabarimala - Coimbatore",
    durationLabel: "/ 12 day",
    cars: [
      { id: "pd-dzire", name: "SUZUKI DZIRE AC", price: 16800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS AC", price: 16800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 19800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 20900.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-14", name: "TRAVELLER 14 SEATER", price: 27800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: traveller12Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-6">
        <div className="space-y-2">
          <div className="grid grid-cols-[60px_1fr] gap-4">
            <div className="text-slate-900">Day 1</div>
            <div>Coimbatore to Sabarimala Temple.</div>
          </div>
          <div className="grid grid-cols-[60px_1fr] gap-4">
            <div className="text-slate-900">Day 2</div>
            <div>After dharsan in Sabarimala Temple and back to Coimbatore.</div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="text-slate-900 font-semibold">Sabarimala Temple , Kerala</div>
          <p className="text-justify">Sabarimala Sree Dharma Sastha Temple, dedicated to Lord Ayyappa, is the most famous and prominent among all the Sastha temples in Kerala. The temple is situated on a hilltop (about 3000 feet above sea level) named Sabarimala in Pathanamthitta district, which is unique in many respects. The uniqueness gathers its voice, as the temple is open to all, irrespective of caste, creed or religion. An interesting fact is that it is not open throughout the year. It is open for worship only during the days of Mandalapooja, Makaravilakku and Chitra Vishu. It is said that the pilgrims have to follow fasting for 41 days to cleanse their minds before going to Sabarimala. The journey to the temple is to be taken through difficult paths in the forest as the vehicles can go only up to Pampa.</p>
        </div>

        <div>
          <div className="font-semibold text-slate-900 mb-4">Call In Emergency :</div>
          <ul className="list-disc pl-5 space-y-2">
            <li>Railway Alert, Kerala Police 9846 200 100</li>
            <li>Highway Alert, Kerala Police 9846 100 100</li>
            <li>Police Control Room, Pampa 04735 203386</li>
            <li>Police Control Room, Sannidhanam 04735 202016</li>
            <li>Police Station, Pampa 04735 203412</li>
            <li>Police Station, Sannidhanam 04735 202014</li>
            <li>Highway Police, Pathanamthitta 04735 202101</li>
            <li>SMS Centre, Kerala Police 9497 900 000</li>
          </ul>
        </div>
        
        <div className="pt-2">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll Charges & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-pilgrim-sabarimala-palani": {
    title: "Coimbatore - Sabarimala - Palani - Coimbatore",
    durationLabel: "/ 12 day",
    cars: [
      { id: "pd-dzire", name: "SUZUKI DZIRE AC", price: 17800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS AC", price: 17800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 21800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 22800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-14", name: "TRAVELLER 14 SEATER", price: 34300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: traveller12Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-6">
        
        <div className="grid grid-cols-[140px_1fr] gap-4">
          <div className="font-semibold text-slate-900 uppercase">SABARIMALA TEMPLE, KERALA</div>
          <div className="text-justify">Sabarimala Sree Dharma Sastha Temple, dedicated to Lord Ayyappa, is the most famous and prominent among all the Sastha temples in Kerala. The temple is situated on a hilltop (about 3000 feet above sea level) named Sabarimala in Pathanamthitta district, which is unique in many respects. The uniqueness gathers its voice, as the temple is open to all, irrespective of caste, creed or religion. An interesting fact is that it is not open throughout the year. It is open for worship only during the days of Mandalapooja, Makaravilakku and Chitra Vishu. It is said that the pilgrims have to follow fasting for 41 days to cleanse their minds before going to Sabarimala. The journey to the temple is to be taken through difficult paths in the forest as the vehicles can go only up to Pampa.</div>
        </div>

        <div className="grid grid-cols-[140px_1fr] gap-4">
          <div className="font-semibold text-slate-900 uppercase">PALANI TEMPLE, TAMILNADU</div>
          <div className="text-justify">The idol of Palani Andavar is said to have been made of Navapashanam ( a combination of Veeram, Pooram, Rasam, Jathilingam, Kandagam, Gauri Pasanam, Vellai Pasanam, Mridharsingh, Silasat), by a siddhar called Bhogar.</div>
        </div>

        <div className="grid grid-cols-[140px_1fr] gap-4">
          <div className="text-slate-900">Day 1</div>
          <div>Coimbatore to Sabarimala Temple in Kerala and dharsan.</div>
          
          <div className="text-slate-900">Day 2</div>
          <div>After dharsan in Sabarimala and proceed to Palani Temple in Tamil Nadu.</div>
          
          <div className="text-slate-900">Day 3</div>
          <div>After dharsan in Palani Temple and back to Coimbatore.</div>
        </div>

        <div>
          <div className="font-semibold text-slate-900 mb-4">Call In Emergency</div>
          <ul className="list-disc pl-5 space-y-2">
            <li>Railway Alert, Kerala Police 9846 200 100</li>
            <li>Highway Alert, Kerala Police 9846 100 100</li>
            <li>Police Control Room, Pampa 04735 203386</li>
            <li>Police Control Room, Sannidhanam 04735 202016</li>
            <li>Police Station, Pampa 04735 203412</li>
            <li>Police Station, Sannidhanam 04735 202014</li>
            <li>Highway Police, Pathanamthitta 04735 202101</li>
            <li>SMS Centre, Kerala Police 9497 900 000</li>
          </ul>
        </div>
        
        <div className="pt-2">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll Charges & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-pilgrim-palani-kanyakumari": {
    title: "Coimbatore - Palani - Kanyakumari - Rameshwaram - Madurai - Coimbatore",
    durationLabel: "/ 12 day",
    cars: [
      { id: "pd-dzire", name: "SUZUKI DZIRE AC", price: 23800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS AC", price: 23800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 27800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 30800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-14", name: "TRAVELLER 14 SEATER", price: 36700.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: traveller12Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        
        <div className="grid grid-cols-[60px_1fr] gap-2">
          <div className="text-slate-900">Day 1</div>
          <div>Coimbatore to Palani to Kanyakumari.</div>
          
          <div className="text-slate-900">Day 2</div>
          <div>Kanyakumari to Rameshwaram.</div>
          
          <div className="text-slate-900">Day 3</div>
          <div>Rameshwaram to Madurai to Coimbatore.</div>
        </div>

        <div className="pt-2">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowances , Parking & Toll Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-1day-black-thunder": {
    title: "Coimbatore - Black Thunder Water Theme Park - Coimbatore",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 4275, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 4275, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 4800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 5225, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 6700, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 7800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 8800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-2 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> Karamadai Ranganathar Temple, Mettupalayam Bathirakaliamman Temple, Black Thunder.</li>
        </ul>
        <div className="grid grid-cols-[80px_1fr] gap-y-2 pl-2">
          <div className="text-slate-500">Time: 07.00 am</div>
          <div>Tour starting at Coimbatore</div>
          
          <div className="text-slate-500">In Between</div>
          <div>Sightseeing</div>
          
          <div className="text-slate-500">Time: 09.00 Pm</div>
          <div>Tour Ending at Coimbatore</div>
        </div>
        <div className="pt-2 pl-2">
          <span className="font-semibold text-slate-800">Cost Including:</span> Vehicle rent , Fuel , Driver Allowance , Parking & Toll Charges.
        </div>
      </div>
    )
  },
  "pkg-1day-palani": {
    title: "Coimbatore - Palani - Coimbatore",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 5540, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 5540, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 6300, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 6720, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 8540, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 9370, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 10800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-2 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> The idol of Palani Andavar is said to have been made of Navapashanam ( a combination of Veeram, Pooram, Rasam, Jathilingam, Kandagam, Gauri Pasanam, Vellai Pasanam, Mridharsingh, Silasat), by a siddhar called Bhogar.</li>
        </ul>
        <div className="grid grid-cols-[100px_1fr] gap-y-2 pl-2">
          <div className="text-slate-900 font-semibold">Time: 06.00 AM</div>
          <div className="text-slate-900">Tour starting at Coimbatore</div>
          
          <div className="text-red-500 font-medium">Time: 7.00 Pm</div>
          <div className="text-red-500">Tour ending at Coimbatore</div>
        </div>
        
        <div className="pt-4 pl-2 space-y-3">
          <div className="font-semibold text-slate-800">Tourist Attractions in Palani Package</div>
          <div className="space-y-4 pl-2 mt-4 text-slate-700 font-medium">
            <div>Palani Temple</div>
            <div>Thirumoorthy Falls</div>
            <div>Aaliyar Dam</div>
          </div>
        </div>

        <div className="pt-6 pl-2 space-y-4">
          <div className="font-semibold text-slate-800 underline underline-offset-4">Palani Temple Pooja Timings :</div>
          <div className="grid grid-cols-2 gap-y-3 text-sm mt-6">
            <div className="font-bold text-slate-900">Pooja</div><div className="font-bold text-slate-900">Time</div>
            <div>Vishvaruba Dharsanam</div><div>5.40 A.M</div>
            <div>Vila pooja</div><div>6.50 A.M</div>
            <div>Sirukala Shanthi Pooja</div><div>8.00 AM</div>
            <div>Kala Shanthi Pooja</div><div>9.00 A.M</div>
            <div>Uchi Kaala Pooja (Afternoon pooja)</div><div>12.00 NOON</div>
            <div>Sayaraksha (Evening) Pooja</div><div>5.30 P.M</div>
            <div>Rakaala Pooja</div><div>8.00 P.M</div>
          </div>
        </div>

        <div className="pt-6 pl-2">
          <span className="font-semibold text-slate-800">Cost Including :</span> Vehicle rent , Fuel , Driver Allowance , Parking & Toll Charges.
        </div>
      </div>
    )
  },
  "pkg-1day-parambikulam": {
    title: "Coimbatore - Parambikulam - Topslip - Coimbatore",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 6350, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 6350, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 7300, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 7650, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 9650, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 10600, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 11800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-2 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> Parambikulam can be reached from both Tamil Nadu as well as Kerala. For those who are travelling through Tamil Nadu the best option is to pass through the Indira Gandhi Forest and reach Parambikulam. The roads are hilly and taxis are the best option. Jeeps can climb these sleeps easily. The best way to reach Parambikulam is from Coimbatore. Coimbatore is the nearest railway station and this is the best option.</li>
        </ul>
        <div className="grid grid-cols-[100px_1fr] gap-y-2 pl-2 mt-4">
          <div className="text-slate-900 font-medium">Time: 6.00 AM</div>
          <div className="text-slate-900">Tour starting at Coimbatore</div>
          
          <div className="text-slate-900 font-medium">In Between</div>
          <div className="text-slate-900">Parambikulam Visit</div>

          <div className="text-slate-900 font-medium">Time: 9.00 PM</div>
          <div className="text-slate-900">Tour ending at Coimbatore</div>
        </div>
        
        <div className="pt-4 pl-2 space-y-4">
          <div className="font-semibold text-slate-900 underline underline-offset-4">Tourist Attractions :</div>
          
          <div className="space-y-1">
            <div className="font-semibold text-slate-900 underline underline-offset-2">Parambikulam :</div>
            <div className="text-slate-700 pt-2 font-medium">Parambikulam Checkpost Entry Timings :</div>
            <div className="text-slate-900 font-bold text-[13px]">All days of the week</div>
            <div className="text-slate-900 font-bold pt-2 text-[13px]">7:00 AM - 6:00 PM</div>
            <div className="text-slate-900 font-bold pt-2 text-[13px]">Parambikulam Dam, Lake Thoonakkadavu, The World's Largest Teak Tree, Boat Cruises and watch Towers , Trekking.</div>
          </div>
          
          <div className="space-y-1 pt-2">
            <div className="font-semibold text-slate-900 underline underline-offset-2">Top Slip :</div>
            <div className="text-slate-900 font-bold pt-2 text-[13px]">Topslip Wildlife Sanctuary , Elephant Safari.</div>
          </div>

          <div className="space-y-1 pt-2">
            <div className="font-semibold text-slate-900 underline underline-offset-2">Pollachi :</div>
            <div className="text-slate-900 font-bold pt-2 text-[13px]">Thirumoorthy Temple, Maasani Amman Temple, Aaliyar Dam, Aliyar Ashram.</div>
          </div>
        </div>

        <div className="pt-6 pl-2">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Vehicle rent , Fuel , Driver Allowance , Parking & Toll Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-1day-ooty": {
    title: "Coimbatore - Ooty - Coimbatore",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 6700, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 6700, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 7300, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 8300, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 10550, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 12050, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 13300, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-2 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> Ooty Centenary Rose Garden, Boat House, Children Park, Government Museum, Dodabeta Peak, Botanical Garden, Coonoor Sims Park, Wax Museum , Ketti Valley View.</li>
        </ul>
        <div className="grid grid-cols-[110px_1fr] gap-y-2 pl-2 mt-4">
          <div className="text-slate-900 font-semibold">Time: 06.00 AM</div>
          <div className="text-slate-700 font-medium"> : Tour starting at Coimbatore</div>
          
          <div className="text-slate-900 font-semibold">In Between</div>
          <div className="text-slate-700 font-medium"> : Ooty local sightseeing</div>

          <div className="text-slate-900 font-semibold">Time: 9.00 Pm</div>
          <div className="text-slate-700 font-medium"> : Tour ending at Coimbatore</div>
        </div>
        
        <div className="pt-4 pl-2">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Vehicle rent , Fuel , Driver Allowance , Parking & Toll Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-1day-valparai": {
    title: "Coimbatore - Valparai - Coimbatore",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 7400, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 7400, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 8100, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 9050, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 11200, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 13050, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 14300, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-2 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1:</span> In Valparai, there are several tea and coffee estates, dams, water falls and 15 tea factories. Valparai totally gives us a Wonderful natural scenery, which stands majestically with forest all around. Sholayar Dam in valparai is a fantastic dam to watch. Other important places to visit around Valparai are Balaji temple, Puncha Mugha Vinayagar Koil and spread across tea estates.</li>
        </ul>
        <div className="grid grid-cols-[100px_1fr] gap-y-2 pl-2 mt-4">
          <div className="text-slate-900 font-semibold">Time: 6.00 Am</div>
          <div className="text-slate-700 font-medium">Tour Starting at Coimbatore</div>
          
          <div className="text-slate-900 font-semibold">In Between</div>
          <div className="text-slate-700 font-medium">Valparai Local Sightseeing</div>

          <div className="text-slate-900 font-semibold">Time:9.00 Pm</div>
          <div className="text-slate-700 font-medium">Tour Ending at Coimbatore</div>
        </div>
        
        <div className="pt-4 pl-2 space-y-3">
          <div className="font-semibold text-slate-900">Tourist Attractions in Valaparai Package.</div>
          <div className="text-slate-700 font-medium pt-2">
            Eachanari, Masaniamman Temple, Aaliyar Dam,Monkey Falls, Balaji Temple, Sholayar Dam, Tea Estates, View Points
          </div>
        </div>

        <div className="pt-6 pl-2">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Vehicle Rent , Fuel , Driver Allowance , Parking & Toll Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-1day-guruvayur": {
    title: "Coimbatore - Guruvayur - Coimbatore",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 7625.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 7625.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 8300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 9075.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 11300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 13000.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 14800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-2 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> Guruvayur is one of the most sacred and important pilgrim centres of Kerala. Its main attraction is the Sree Krishna temple. According to belief, the temple is the creation of Guru, the preceptor of the Gods, and Vayu, the God of winds. The eastern nada is the main entrance to the shrine. Within the temple there are also the images of Ganapathy, Lord Ayyappa and Edathedattu Kavil Bhagavathy. Only Hindus are allowed inside the temple</li>
        </ul>
        <div className="grid grid-cols-[100px_1fr] gap-y-2 pl-2 mt-4">
          <div className="text-slate-900 font-medium">Time: 05.00 am</div>
          <div className="text-slate-900">Tour starting at Coimbatore</div>
          
          <div className="text-slate-900 font-medium">In Between</div>
          <div className="text-slate-900">Thrissur & Guruvayur Local Sightseeing</div>

          <div className="text-slate-900 font-medium">Time: 9.00 Pm</div>
          <div className="text-slate-900">Tour Ending at Coimbatore</div>
        </div>
        
        <div className="pt-4 pl-2 space-y-4">
          <div className="font-semibold text-slate-900 underline underline-offset-4">Tourist Attractions in Thrissur & Guruvayur Package</div>
          
          <div className="space-y-1">
            <div className="font-semibold text-slate-900 underline underline-offset-2">Thrissur :</div>
            <div className="text-slate-700 pt-2 font-medium">Vadakkumnathan Temple, Archeological Museum, Arattupuzha temple, Paramekavu Bhagavathy temple, State Museum</div>
          </div>
          
          <div className="space-y-1 pt-2">
            <div className="font-semibold text-slate-900 underline underline-offset-2">Guruvayur</div>
            <div className="text-slate-700 pt-2 font-medium">The Guruvayur Sri Krishna Temple is one of the most important and sacred pilgrim centres in South India. It is called the 'Dwarka of the South', Parthasarathi Temple, Harikanyaka Temple, Chavakkad Beach.</div>
          </div>
        </div>

        <div className="pt-6 pl-2 space-y-4">
          <div className="font-semibold text-slate-800 underline underline-offset-4">Guruvayur Temple Pooja Timings :</div>
          <div className="grid grid-cols-2 gap-y-3 text-[13px] sm:text-sm mt-6 text-slate-700 font-medium">
            <div className="font-bold text-slate-900">Time</div><div className="font-bold text-slate-900">Pooja</div>
            <div>3.00am to 3.20am</div><div>Nirmalyam</div>
            <div>3.20am to 3.30am</div><div>Thailabhishekam, Vakacharthu, Sankhabhishekam</div>
            <div>3.30am to 4.15am</div><div>Malar Nivedyam, Alankaram</div>
            <div>4.15am to 4.30am</div><div>Usha Nivedyam</div>
            <div>4.30am to 6.15am</div><div>Ethirettu pooja followed by Usha pooja</div>
            <div>7.15am to 9.00am</div><div>Seeveli,Palabhishekam,Navakabhishekam, Pantheeradi Nivedyam, and Pooja</div>
            <div>11.30am to 12.30pm</div><div>Ucha pooja (The Noon Pooja)</div>
            <div>4.30pm to 5.00pm</div><div>Seeveli</div>
          </div>
        </div>

        <div className="pt-6 pl-2">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Vehicle rent , Fuel , Driver Allowance , Parking & Toll Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-1day-athirappilly": {
    title: "Coimbatore - Athirappilly Water Falls - Malampuzha Dam - Coimbatore",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 7640.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 7640.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 8800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 8780.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 9920.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 12620.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 10500.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 14200.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-2 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> Athirapally falls, a popular picnic spot, is located at a distance of 78 km from the buzzing town of Cochin in Kerala. Boasting of being 80 ft in length, the waterfall is a haven for flora and fauna alike. This gushing waterfall finds its source from Chalakudy River.</li>
        </ul>
        <div className="grid grid-cols-[100px_1fr] gap-y-2 pl-2 mt-4">
          <div className="text-slate-900 font-medium">Time: 05.00 AM</div>
          <div className="text-slate-900">Tour starting at Coimbatore</div>
          
          <div className="col-start-2 text-slate-900">Athirappilly water falls & Malampuzha Dam Visit</div>

          <div className="text-slate-900 font-medium">Time: 09.00 PM</div>
          <div className="text-slate-900">Tour ending at Coimbatore</div>
        </div>
        
        <div className="pt-4 pl-2 space-y-4">
          <div className="text-slate-900 font-medium">Athirappilly Visiting Timings : Morning 8am to evening 6pm</div>
        </div>

        <div className="pt-6 pl-2">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Vehicle rent , Fuel , Driver Allowance , Parking Toll & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-1day-yercaud": {
    title: "Coimbatore - Yercuad - Coimbatore",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 8150.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 8150.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 8900.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 9500.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 10850.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 13350.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 11300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 14700.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-2 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> This quiet little hill station on the Shevaroy hills of the Eastern ghats is the only one of its kind in northern Tamil Nadu. While the rest of this region is generally dry, including the predominantly short and rocky hills of the Eastern ghats, Yercaud presents a welcome contrast with its cool climate where temperature never rises above 30°C and dip below 13°C . It is also a less expensive place than either Udhagamandalam or Kodaikkanal. Coffee and citrus fruits, most notably oranges, are grown in abundance apart from bananas, pears and jack. Scenically, Yercaud is as enchanting and picturesque as the hill stations on the Western ghats and trekking here can be one of the most pleasurable ways to pass time. Places for sight-seeing include the Lake, Lady's Seat, Killiyur Falls, Pagoda Point, Arthur's Seat, Kaveri Peak and the Shevaroyan temple</li>
        </ul>
        <div className="grid grid-cols-[100px_1fr] gap-y-2 pl-2 mt-4">
          <div className="text-slate-900 font-medium">Time: 05.00 AM</div>
          <div className="text-slate-900">Tour starting at Coimbatore</div>
          
          <div className="text-slate-900 font-medium">In Between</div>
          <div className="text-slate-900">Yercuad local sightseeing</div>

          <div className="text-slate-900 font-medium">Time: 9.00 Pm</div>
          <div className="text-slate-900">Tour ending at Coimbatore</div>
        </div>
        
        <div className="pt-4 pl-2 space-y-4">
          <div className="font-semibold text-slate-900 underline underline-offset-4">Tourist Attractions in Yercuad</div>
          
          <div className="space-y-1">
            <div className="text-slate-700 pt-2 font-medium leading-relaxed">
              One Day Yercuad Tour Package main attractions are Big Lake, Yercaud, Botanical Garden, The Pagoda Point, Servarayan Temple, Lady's Seat, Gent's Seat and Children's Seat, Sri Raja Rajeswari Temple, Killiyur Falls, Shevaroy Temple, Yercaud Town, Anna Park, Karadiyur View Point, 32-km Loop Road, Yercaud, Silk Farm.
            </div>
          </div>
        </div>

        <div className="pt-6 pl-2">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Vehicle rent , Fuel , Driver Allowance , Parking & Toll Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-1day-hogenakkal": {
    title: "Coimbatore - Hogenakkal Falls - Coimbatore",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 8510.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 8510.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 9500.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 9920.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 11330.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 13780.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 12300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 15200.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-6">
        <div className="text-slate-900 font-medium pl-2">
          Coimbatore - Hogennakal Falls - Coimbatore
        </div>
        
        <div className="pl-2">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Vehicle Rent , Fuel , Driver Allowance , Parking & Toll Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-1day-madurai-palani": {
    title: "Coimbatore - Madurai - Palani - Coimbatore",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 8550.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 8550.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 9600.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 10050.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 11550.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 14250.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 15800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-2 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <div className="pl-2 space-y-2">
          <div><span className="font-semibold text-slate-700">Day : 1</span> Sree Meenakshi Temple, Thirumalai Nayak Palace, Gandhi Museum, Mariamman Teppakulam, Thirupparankunram, Alagar Koil, & Palani Temple.</div>
        </div>
        <div className="grid grid-cols-[110px_1fr] gap-y-2 pl-2 mt-4">
          <div className="text-slate-900 font-medium">Time: 4.00 Am</div>
          <div className="text-slate-900">Tour Starting at Coimbatore</div>
          
          <div className="text-slate-900 font-medium">In Between</div>
          <div className="text-slate-900">Madurai Local Sightseeing & Madurai to Palani</div>

          <div className="text-slate-900 font-medium">Time: 10.00 Pm</div>
          <div className="text-slate-900">Tour Ending at Coimbatore</div>
        </div>
        
        <div className="pt-6 pl-2">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Tolls & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-1day-kodaikanal": {
    title: "Coimbatore - Kodaikanal - Coimbatore",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 8850.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 8850.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 9600.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 10350.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 11850.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 14600.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 16800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-2 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1:</span> Silver Cascade, Green Valley View, Shenbaganur Museum of Natural History, Coaker's Walk, Kurinji Andavar Murugan temple, Bryant Park, Pillar Rocks, Dolphin's Nose, Guna caves, Bear Shola Falls.</li>
        </ul>
        <div className="grid grid-cols-[100px_1fr] gap-y-2 pl-2 mt-4">
          <div className="text-slate-900 font-medium">Time: 05.00 am</div>
          <div className="text-slate-900">Tour starting at Coimbatore</div>
          
          <div className="text-slate-900 font-medium">In Between</div>
          <div className="text-slate-900">Kodaikanal Local Sightseeing</div>

          <div className="text-slate-900 font-medium">Time: 10.00 Pm</div>
          <div className="text-slate-900">Tour Ending at Coimbatore.</div>
        </div>
        
        <div className="pt-6 pl-2">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Vehicle rent , Fuel , Driver Allowance , Parking & Toll Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-1day-munnar": {
    title: "Coimbatore - Munnar - Coimbatore",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 8950.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 8950.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 9800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 10450.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 11950.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 15200.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 17100.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-2 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <div className="pl-2 space-y-2">
          <div><span className="font-semibold text-slate-700">Day 1 :</span> Echo Point, Elephant Lake, Rose Garden, Mattupetty Dam, Chinnar Wildlife Sanctuary, Top Station, Tata Tea Museum, Rajamalai WildLife Sanctuary, Power House Falls.</div>
        </div>
        <div className="grid grid-cols-[110px_1fr] gap-y-2 pl-2 mt-4">
          <div className="text-slate-900 font-medium">Time: 4.00 Am</div>
          <div className="text-slate-900">Tour Starting at Coimbatore</div>
          
          <div className="text-slate-900 font-medium">Between</div>
          <div className="text-slate-900">Munnar Local Sightseeing</div>

          <div className="text-slate-900 font-medium">Time: 10.00 Pm</div>
          <div className="text-slate-900">Tour Ending at Coimbatore</div>
        </div>
        
        <div className="pt-6 pl-2">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Tolls & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-1day-mysore": {
    title: "Coimbatore - Mysore - Coimbatore",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 9460.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 9460.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 9900.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 12020.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 13580.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 17430.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 18800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <div className="grid grid-cols-[110px_1fr] gap-y-2 pl-2">
          <div className="text-slate-900 font-medium">Time: 06.00 AM</div>
          <div className="text-slate-900">Tour starting at Mysore</div>
          
          <div className="text-slate-900 font-medium">In Between</div>
          <div className="text-slate-900">Ooty local sightseeing</div>

          <div className="text-slate-900 font-medium">Time: 9.00 Pm</div>
          <div className="text-slate-900">Tour ending at Mysore</div>
        </div>
        
        <div className="pt-6 pl-2">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-2day-ooty": {
    title: "Coimbatore - Ooty - Coimbatore",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 8650.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 8650.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 9800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 10750.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 14000.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 15550.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 14300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 16800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <div className="text-slate-900 font-bold mb-2 uppercase">TWO DAYS TOUR PACKAGE - 1N / 2D</div>
        
        <div className="font-semibold text-slate-800">Coimbatore - Ooty - Coonoor - Coimbatore</div>
        <p>
          <span className="font-semibold text-green-600">Ooty -</span> Ooty Centenary Rose Garden, Lake (Boathouse), Thread Garden, Children Park, Botanical Garden, Dodabetta Peak, Tea Factory, Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village), Golf course, Pykara falls, Pykara lake(Boating) , Wax Museum, Ketti Valley View, MRC Military Camp (Outside View), Sims Park, Dolphin's Nose, Lamb's Rock, Tea Gardens, Nilgiri Mountain Railway.
        </p>

        <div className="pt-6">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Vehicle Rent , Fuel , Driver Allowance , Parking & Toll Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-2day-valparai": {
    title: "Coimbatore - Valparai - Coimbatore",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 9000.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 9000.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 9800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 11600.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 14850.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 16250.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 16100.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 17800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <p>
          In Valparai, there are several tea and coffee estates, dams, water falls and 15 tea factories. Valparai totally gives us a Wonderful natural scenery, which stands majestically with forest all around. Sholayar Dam in valparai is a fantastic dam to watch. Other important places to visit around Valparai are Balaji temple, Puncha Mugha Vinayagar Koil and spread across tea estates.
        </p>

        <div className="pt-2 font-semibold text-slate-800">
          Tourist Attractions in Valaparai Package.
        </div>
        <p>
          Eachanari, Masaniamman Temple, Aaliyar Dam,Monkey Falls, Balaji Temple, Sholayar Dam, Tea Estates, View Points
        </p>

        <div className="pt-6">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Vehicle Rent , Fuel , Driver Allowance , Parking & Toll Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-2day-guruvayur": {
    title: "Coimbatore - Guruvayur - Coimbatore",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 9160.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 9160.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 9500.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 11280.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 14560.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 16730.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 15800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 18900.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <div className="font-semibold text-slate-800">Coimbatore - Thrissur - Guruvayur - Coimbatore</div>
        
        <div className="pt-2 font-semibold text-slate-800">Tourist Attractions in Cochin Package</div>
        
        <div className="pt-2">
          <div className="font-semibold text-slate-900">Thrissur, Kerala Local Sight Seeing</div>
          <p>Vadakkumnathar Temple, Archeological Museum, Arattupuzha temple, Paramekavu Bhagavathy temple, State Museum,</p>
        </div>
        
        <div className="pt-2">
          <div className="font-semibold text-green-600">Guruvayur, Kerala Local Sight Seeing</div>
          <p>The Guruvayur Sri Krishna Temple is one of the most important and sacred pilgrim centres in South India. It is called the 'Dwarka of the South'.</p>
          <p>Parthasarathi Temple, Harikanyaka Temple, Chavakkad Beach</p>
        </div>

        <div className="pt-4 overflow-x-auto">
          <div className="font-semibold text-slate-900 mb-2">Guruvayur Temple Pooja Timings :</div>
          <div className="grid grid-cols-[140px_1fr] gap-y-2 text-[12px] sm:text-[13px] min-w-[500px]">
            <div className="font-medium text-slate-700">Time</div>
            <div className="font-medium text-slate-700">Pooja</div>
            
            <div>3.00am to 3.20am</div>
            <div>Nirmalyam</div>
            
            <div>3.20am to 3.30am</div>
            <div>Thailabhishekam, Vakacharthu, Sankhabhishekam</div>
            
            <div>3.30am to 4.15am</div>
            <div>Malar Nivedyam, Alankaram</div>
            
            <div>4.15am to 4.30am</div>
            <div>Usha Nivedyam</div>
            
            <div>4.30am to 6.15am</div>
            <div>Ethirettu pooja followed by Usha pooja</div>
            
            <div>7.15am to 9.00am</div>
            <div>Seeveli,Palabhishekam,Navakabhishekam, Pantheeradi Nivedyam, and Pooja</div>
            
            <div>11.30am to 12.30pm</div>
            <div>Ucha pooja (The Noon Pooja)</div>
            
            <div>4.30pm to 5.00pm</div>
            <div>Seeveli</div>
          </div>
        </div>

        <div className="pt-6">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-2day-yercaud": {
    title: "Coimbatore - Yercaud - Coimbatore",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 9475.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 9475.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 10800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 11725.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 15200.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 26700.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 15800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 17800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <span className="font-semibold text-slate-800">Day 1 :</span> Yercaud Anna Park, Arthurs Seat, Bears cave, Big Lake, Killiyur Falls,
          </li>
          <li>
            <span className="font-semibold text-slate-800">Day 2 :</span> Shevaroy Temple, The Pagoda Point,Small Lake, Silk Farm and back to Coimbatore.
          </li>
        </ul>

        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Vehicle Rent , Fuel , Driver Allowance , Parking & Toll Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-2day-kodaikanal": {
    title: "Coimbatore - Kodaikanal - Coimbatore",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 10300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 10300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 11800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 12500.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 16200.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 17900.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 16800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 18900.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <div className="font-semibold text-slate-800">Coimbatore - Palani - Kodaikanal - Coimbatore</div>
        <p>
          <span className="font-semibold text-green-600">Kodaikanal -</span> Kodaikanal Lake, Coaker's Walk, Pillar Rocks, Bryant Park, Green Valley View, Kurinji Andavar Temple, Silver Cascade Falls, Guna Cave, Berijam Lake is about 20 - 25 kms from kodaikanal inside forest area, Dolphin's Nose, Bear Shola Falls, Shenbaganur Museum
        </p>

        <div className="pt-6">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking & Toll Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-2day-valparai-athirappalli": {
    title: "Coimbatore - Valparai - Athirappalli Water Falls - Coimbatore",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 10770.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 10770.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 11800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 13610.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 17220.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 19460.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 18800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 20800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <div className="font-semibold text-slate-800">Coimbatore - Valparai - Athirapalli Water Falls - Coimbatore</div>
        <p>
          In Valparai, there are several tea and coffee estates, dams, water falls and 15 tea factories. Valparai totally gives us a Wonderful natural scenery, which stands majestically with forest all around. Sholayar Dam in valparai is a fantastic dam to watch. Other important places to visit around Valparai are Balaji temple, Puncha Mugha Vinayagar Koil and spread across tea estates.
        </p>
        <p>
          Athirapally falls, a popular picnic spot, is located at a distance of 78 km from the buzzing town of Cochin in Kerala. Boasting of being 80 ft in length, the waterfall is a haven for flora and fauna alike. This gushing waterfall finds its source from Chalakudy River.
        </p>

        <div className="pt-2 font-semibold text-slate-800">
          Athirappilly Visiting Timings : <span className="font-normal text-slate-600">Morning 8am to evening 6pm</span>
        </div>

        <div className="pt-6">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Vehicle rent , Fuel , Driver Allowance , Parking Toll & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-2day-munnar": {
    title: "Coimbatore - Munnar - Coimbatore",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 11100.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 11100.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 12300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 12950.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 16650.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 19000.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 17800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 20300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <div className="font-semibold text-slate-800">Coimbatore - Munnar - Coimbatore</div>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <span className="font-semibold text-slate-800">Day 1 :</span> Echo Point, Elephant Lake, Rose Garden, Mattupetty Dam, Chinnar Wildlife Sanctuary, Top Station, Tata Tea Museum.
          </li>
          <li>
            <span className="font-semibold text-slate-800">Day 2 :</span> Rajamalai WildLife Sanctuary, Power House Falls.
          </li>
        </ul>

        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Tolls & Interstate Permit Charges</span>
        </div>
      </div>
    )
  },
  "pkg-2day-guruvayur-cochin": {
    title: "Coimbatore - Guruvayur - Cochin - Coimbatore",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 11125.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 11125.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 11300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 13575.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 17350.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 19800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 19800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 22200.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <div className="font-semibold text-slate-800">Coimbatore - Thrissur - Guruvayur - Kochi - Veega Land - Coimbatore</div>
        
        <div className="pt-2 font-semibold text-slate-800">Tourist Attractions in Cochin Package</div>
        
        <div className="pt-2">
          <div className="font-semibold text-slate-900">Thrissur, Kerala Local Sight Seeing</div>
          <p className="text-fuchsia-500">Vadakkumnathar Temple, Archeological Museum, Arattupuzha temple, Paramekavu Bhagavathy temple, State Museum,</p>
        </div>
        
        <div className="pt-2">
          <div className="font-semibold text-green-600">Guruvayur, Kerala Local Sight Seeing</div>
          <p className="text-fuchsia-500">The Guruvayur Sri Krishna Temple is one of the most important and sacred pilgrim centres in South India. It is called the 'Dwarka of the South', Parthasarathi Temple, Harikanyaka Temple,Chavakkad Beach</p>
        </div>

        <div className="pt-2">
          <div className="font-semibold text-green-600">Kochi, Kerala Local Sight Seeing</div>
          <p className="text-fuchsia-500">Fort Kochi, Kochi Beach, Cochin Harbour, Museum of Kerala History, Veega Land.</p>
        </div>

        <div className="pt-6">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-2day-wayanad": {
    title: "Coimbatore - Wayanad - Coimbatore",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 11500.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 11500.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 12500.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 16200.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 17850.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 20400.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 19900.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 22600.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <div className="font-semibold text-slate-800">Coimbatore - Wayanad - Coimbatore</div>
        
        <div className="pt-2">
          <div className="font-semibold text-green-600">Wayanad, Kerala Local Sight Seeing</div>
          <p className="text-slate-500">Ananthanatha Swami temple, Muthanga Wildlife Sanctuary, Banasura dam, Begur Wildlife Sanctuary, Chembra Peak, Edakkal Caves, Meenmutty Falls, Kanthapara Falls, Soochipara Falls</p>
        </div>

        <div className="pt-6">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-2day-mysore": {
    title: "Coimbatore - Mysore - Coimbatore",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 11800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 11800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 12800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 15800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 19800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 22900.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 20500.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 23900.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <div className="font-semibold text-slate-800">Coimbatore - Mysore - Coimbatore</div>
        
        <p className="font-semibold text-slate-900 pt-2 leading-loose">
          <span className="text-green-600">Mysore -</span> Mysore Palace, Brindavan Gardens, Chamundi Hills, Mysore Zoo, Lalita Mahal Palace, Rail Museum, Sri Ranganatha Swamy Temple, Datta Peetham, Karanji Lake Nature Park, Tipu Sultan's Palace
        </p>

        <div className="pt-6">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-2day-thiruvannamalai": {
    title: "Coimbatore - Thiruvannamalai - Coimbatore",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 12580.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 12580.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 13800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 15340.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 19580.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 21640.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 21200.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 23100.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <div className="font-semibold text-slate-800">Coimbatore - Thiruvannamalai - Coimbatore</div>
        
        <div className="pt-2">
          <span className="font-semibold text-green-600">Thiruvannamalai</span> <span className="text-slate-500">- A Divine retreat for weary souls.</span>
        </div>
        
        <p className="text-slate-500 text-justify">
          Temple is an externalized aspect of faith, and it is a place to restore peace and harmony. What great seers have visualized has been made outwardly real in a temple. This temple is safely edifice consecrated to the Lord of Light and other deities, built centuries ago at the foot of the hill to form the seat of worship. The main entrance to the sanctum sanctorum is in the eastern tower, the tallest structure in proportion to the other dimensions of this largest temple forming part of it. The tower rising heavenward is marvelously massive and magnificently majestic one with its imposing structural elegance and inviting architectural excellence and awes people at a distance.
        </p>

        <p className="text-slate-500 text-justify">
          Temple is the world's only social hope and the sole promise of peace and harmony; It purifies the society, and looks at the world with the intention of serving it, and strengthening society spiritually uniting people. The temple stands for the eternal, and the great glory of god where people praise the name of god and sing his glory. The temple offers you something you simply cannot get else where.
        </p>

        <div className="pt-4 flex flex-col items-center">
          <div className="font-bold text-slate-900 pb-4">Daily Poojas at Temple</div>
          <table className="w-full max-w-sm mx-auto text-sm text-left">
            <tbody>
              <tr className="border-b border-transparent">
                <td className="py-2 text-green-600 font-semibold w-1/2 text-right pr-6">05.30 AM</td>
                <td className="py-2 text-slate-500 w-1/2 pl-6">Ushathkalam</td>
              </tr>
              <tr className="border-b border-transparent">
                <td className="py-2 text-green-600 font-semibold w-1/2 text-right pr-6">08.00 AM</td>
                <td className="py-2 text-slate-500 w-1/2 pl-6">Kalasanthi</td>
              </tr>
              <tr className="border-b border-transparent">
                <td className="py-2 text-green-600 font-semibold w-1/2 text-right pr-6">10.00 AM</td>
                <td className="py-2 text-slate-500 w-1/2 pl-6">Uchikalam</td>
              </tr>
              <tr className="border-b border-transparent">
                <td className="py-2 text-green-600 font-semibold w-1/2 text-right pr-6">06.00 PM</td>
                <td className="py-2 text-slate-500 w-1/2 pl-6">Sayarakshai</td>
              </tr>
              <tr className="border-b border-transparent">
                <td className="py-2 text-green-600 font-semibold w-1/2 text-right pr-6">08.00 PM</td>
                <td className="py-2 text-slate-500 w-1/2 pl-6">IrandamKalam</td>
              </tr>
              <tr className="border-b border-transparent">
                <td className="py-2 text-green-600 font-semibold w-1/2 text-right pr-6">09.30 PM</td>
                <td className="py-2 text-slate-500 w-1/2 pl-6">Artha Jamam</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="pt-6">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking & Toll Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-2day-rameshwaram": {
    title: "Coimbatore - Rameshwaram - Coimbatore",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 13900.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 13900.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 15100.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 16450.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 19000.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 23700.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 20800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 25800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <div className="font-semibold text-slate-800">Coimbatore - Rameshwaram - Madurai - Coimbatore</div>
        
        <p className="font-semibold text-slate-900 pt-2 leading-loose">
          <span className="text-green-600">Rameshwaram -</span> <span className="text-slate-500 font-normal">Sri Ramanathaswamy Temple , Dhanushkodi Temple, Hanuman Temple, Kothandaramaswamy Temple , Rama Tirtham (Gandamadana) , Lakshmana Tirtham , The Five-faced Hanuman Temple , Pamban Bridge.</span>
        </p>

        <p className="font-semibold text-slate-900 leading-loose">
          <span className="text-green-600">Madurai -</span> <span className="text-slate-500 font-normal">Madurai Meenakshi Temple</span>
        </p>

        <div className="pt-6">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking & Toll Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-3day-ooty": {
    title: "Coimbatore - Ooty - Coimbatore",
    durationLabel: "/ 3 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 10800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 10800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 12300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 12950.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 17300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 19400.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 18800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 20900.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <div className="text-slate-900 font-bold mb-2 uppercase">THREE DAYS TOUR PACKAGE - 2N / 3D</div>
        
        <div className="font-semibold text-slate-800">Coimbatore - Ooty - Coonoor - Coimbatore</div>
        <p>
          <span className="font-semibold text-green-600">Ooty -</span> Ooty Centenary Rose Garden, Lake (Boathouse), Thread Garden, Children Park, Botanical Garden, Dodabetta Peak, Tea Factory, Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village), Golf course, Pykara falls, Pykara lake(Boating) , Wax Museum, Ketti Valley View, MRC Military Camp (Outside View), Sims Park, Dolphin's Nose, Lamb's Rock, Tea Gardens, Nilgiri Mountain Railway.
        </p>

        <div className="pt-6">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-3day-valparai": {
    title: "Coimbatore - Valparai - Coimbatore",
    durationLabel: "/ 3 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 10800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 10800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 12500.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 13950.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 18450.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 20900.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 20800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 22700.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-6">
        
        <div className="flex gap-4">
          <span className="font-semibold text-slate-800 shrink-0">Tour-Info</span>
          <div className="space-y-4 text-slate-500">
            <p>In Valparai, there are several tea and coffee estates, dams, water falls and 15 tea factories. Valparai totally gives us a Wonderful natural scenery, which stands majestically with forest all around. Sholayar Dam in valparai is a fantastic dam to watch.</p>
            <p>Other important places to visit around Valparai are Balaji temple, Puncha Mugha Vinayagar Koil and spread across tea estates.</p>
          </div>
        </div>

        <div className="flex gap-4">
          <span className="font-semibold text-slate-800 shrink-0">Visiting Places</span>
          <p className="text-slate-500">Eachanari, Masaniamman Temple, Aaliyar Dam,Monkey Falls, Balaji Temple, Sholayar Dam, Tea Estates, View Points</p>
        </div>

        <div className="flex gap-4">
          <span className="font-semibold text-slate-800 shrink-0">Cost Including :</span>
          <p className="text-slate-500 font-medium text-[13px]">Vehicle Rent , Fuel , Driver Allowance , Parking & Toll Charges.</p>
        </div>

      </div>
    )
  },
  "pkg-3day-valparai-athirappalli": {
    title: "Coimbatore - Valparai - Athirappalli Water Falls - Coimbatore",
    durationLabel: "/ 3 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 12300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 12300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 13600.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 15400.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 20200.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 22700.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 21200.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 24400.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-6">
        
        <div className="flex gap-4">
          <span className="font-semibold text-slate-800 shrink-0">Tour-Info</span>
          <div className="space-y-4 text-slate-500">
            <p>In Valparai, there are several tea and coffee estates, dams, water falls and 15 tea factories. Valparai totally gives us a Wonderful natural scenery, which stands majestically with forest all around. Sholayar Dam in valparai is a fantastic dam to watch.</p>
            <p>Athirapally falls, a popular picnic spot, is located at a distance of 78 km from the buzzing town of Cochin in Kerala. Boasting of being 80 ft in length, the waterfall is a haven for flora and fauna alike.</p>
          </div>
        </div>

        <div className="flex gap-4">
          <span className="font-semibold text-slate-800 shrink-0">Visiting Places</span>
          <p className="text-slate-500">Eachanari, Masaniamman Temple, Aaliyar Dam,Monkey Falls, Balaji Temple, Sholayar Dam, Tea Estates, View Points, Athirappilly water falls.</p>
        </div>

        <div className="flex gap-4">
          <span className="font-semibold text-slate-800 shrink-0">Cost Including :</span>
          <p className="text-slate-500 font-medium text-[13px]">Vehicle Rent , Fuel , Driver Allowance , Parking & Toll Charges.</p>
        </div>

      </div>
    )
  },
  "pkg-3day-kodaikanal": {
    title: "Coimbatore - Kodaikanal - Coimbatore",
    durationLabel: "/ 3 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 12800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 12800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 14200.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 15400.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 20350.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 22500.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 21800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 25800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> From Coimbatore to Palani Temple, Kodaikanal Lake, Coaker's Walk, Kurinji Andavar Temple, Silver Cascade Falls.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Pillar Rocks, Bryant Park, Green Valley View,Berijam Lake is about 20 - 25 kms from kodaikanal inside forest Area.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Guna Cave, Dolphin's Nose, Bear Shola Falls, Shenbaganur Museum & Dropping to Coimbatore</li>
        </ul>
      </div>
    )
  },
  "pkg-3day-wayanad": {
    title: "Coimbatore - Wayanad - Coimbatore",
    durationLabel: "/ 3 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 13080.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 13080.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 13800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 16340.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 21380.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 24290.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 22600.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 25200.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> From Coimbatore to Wayand & Banasura Sagar Dam, Edakkal Cave, Kuruva Island and night stay in Wayanad hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> After brake fast visiting to local sight seeing Muthanga Wild Life Sanctuary, Pakshipathalam, Pazhassi Tourist Resort and back to hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Local sight seeing Pookot Lake, Soochippara Waterfall & back to Coimbatore.</li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-3day-munnar": {
    title: "Coimbatore - Munnar - Coimbatore",
    durationLabel: "/ 3 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 13300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 13300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 14200.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 15800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 20750.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 23500.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 22200.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 26100.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> From Coimbatore to Munnar & Going to Sightseeing Places like Pothamedu, Athukadu Water Falls.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Madupetty Dam & Echo Point, Elephant Lake,Rose Garden, Top Station,Tata Tea Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Kundaly, RajaMalai Wild Life Sanctuary, Power House Falls & Dropping to Coimbatore.</li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-3day-ooty-mysore": {
    title: "Coimbatore - Ooty - Mysore - Coimbatore",
    durationLabel: "/ 3 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 14800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 14800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 15800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 19200.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 24600.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 28950.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 25800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 30800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> Coimbatore to Coonoor Sim's Park, Dolphin's Nose, Lamb's Rock, TeaGardens, MRC Military Camp (Outside View) Ketti Valley View, Wax Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Botanical Garden, Boat House(Lake), Rose Garden, Thread Garden, Doddabetta Peak, 6th& 9th Mile Shooting Point, Pykara falls & Lake , Mudumalai Wild Life Sanctuary Sightseeing and to Mysore</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Mysore Palace, Brindavan Gardens, Mysore Zoo,Rail Museum,Art Gallery, Sri Ranganatha Swamy Temple, Chamundi Hills,Datta Peetham,Tipu Sultan Fort & Dropping to Coimbatore.</li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-3day-mysore-coorg": {
    title: "Coimbatore - Mysore - Coorg - Coimbatore",
    durationLabel: "/ 3 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 15600.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 15600.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 18100.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 20300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 26000.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 30100.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 27500.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 30900.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> From Coimbatore to Mysore, Local Sightseeing Mysore Palace, Mysore Zoo,Rail Museum,Art Gallery, Sri Ranganatha Swamy Temple, Chamundi Hills,Datta Peetham, Tipu Sultan Fort, Brindavan Gardens and Nigt stay in Mysore.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Mysore to Coorg, Coorg Local Sightseeing - Abbey Falls, Madikeri Fort, Omakareshwara Temple, Gaddige, Dubare Elephant Camp, Nisargadhama, Golden Temple, Night stay in Coorg.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Talakaveri, Bhagamandala Temple, Raja Seat Musical Fountain, After local Sightseeing proceeding to Dropping at Mysore / Coimbatore.</li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-3day-sabarimala-palani": {
    title: "Coimbatore - Sabarimala - Palani - Coimbatore",
    durationLabel: "/ 3 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 15600.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 15600.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 17200.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 19300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 25000.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 28450.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 26900.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 29900.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-6">
        
        <div>
          <div className="font-semibold text-slate-800 underline underline-offset-2 mb-2">Sabarimala Temple , Kerala</div>
          <p className="text-slate-500 text-justify">
            Sabarimala Sree Dharma Sastha Temple, dedicated to Lord Ayyappa, is the most famous and prominent among all the Sastha temples in Kerala. The temple is situated on a hilltop (about 3000 feet above sea level) named Sabarimala in Pathanamthitta district, which is unique in many respects. The uniqueness gathers its voice, as the temple is open to all, irrespective of caste, creed or religion. An interesting fact is that it is not open throughout the year. It is open for worship only during the days of Mandalapooja, Makaravilakku and Chitra Vishu. It is said that the pilgrims have to follow fasting for 41 days to cleanse their minds before going to Sabarimala. The journey to the temple is to be taken through difficult paths in the forest as the vehicles can go only up to Pampa.
          </p>
        </div>

        <div>
          <div className="font-semibold text-slate-800 underline underline-offset-2 mb-2">Palani Temple , Tamilnadu</div>
          <p className="text-slate-500 text-justify">
            The idol of Palani Andavar is said to have been made of Navapashanam ( a combination of Veeram, Pooram, Rasam, Jathilingam, Kandagam, Gauri Pasanam, Vellai Pasanam, Mridharsingh, Silasat), by a siddhar called Bhogar.
          </p>
        </div>

        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400 mt-4">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> Coimbatore to Sabarimala Temple in Kerala and dharsan.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> After dharsan in Sabarimala and proceed to Palani Temple in Tamil Nadu.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> After dharsan in Palani Temple and back to Coimbatore</li>
        </ul>
        <div className="pt-2">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll Charges & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-4day-kodaikanal": {
    title: "Coimbatore - Kodaikanal - Coimbatore",
    durationLabel: "/ 4 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 13700.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 13700.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 15500.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 17600.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 23650.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 26100.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 26900.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 29800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> From Coimbatore to Palani Temple, Kodaikanal Lake, Coaker's Walk, Silver Casacade Falls.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Kurinji Andavar Temple, Pillar Rocks, Bryant Park, Green Valley View, Berijam Lake is about 20- 25Kms from Kodaikanal inside forest Area.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Guna Cave, Dolphin's Nose, Bear Shola Falls,.</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Shenbaganur Museum & Dropping to Coimbatore.</li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent, Fuel, Driver Allowance, Parking & Toll Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-4day-ooty": {
    title: "Coimbatore - Ooty - Coimbatore",
    durationLabel: "/ 4 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 13800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 13800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 14900.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 15800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 21400.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 23650.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 23700.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 26800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <p className="italic text-slate-400">Detailed trip plan itinerary is currently unavailable. Please contact support for day-by-day details.</p>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent, Fuel, Driver Allowance, Parking & Toll Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-4day-munnar": {
    title: "Coimbatore - Munnar - Coimbatore",
    durationLabel: "/ 4 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 14100.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 14100.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 15900.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 18000.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 24050.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 27000.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 25150.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 31000.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> From Coimbatore to Munnar & Going to Sightseeing Places like Pothamedu, Athukadu Water Falls.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Madupetty Dam & Echo Point, Elephant Lake, Rose Garden, Top Station, Tata Tea Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Kundaly, RajaMalai Wild Life Sanctuary, Power House Falls</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Local Shoping & Back to Coimbatore</li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-4day-kodaikanal-madurai": {
    title: "Coimbatore - Kodaikanal - Madurai - Coimbatore",
    durationLabel: "/ 4 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 15400.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 15400.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 17100.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 19600.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 26100.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 28800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 27600.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 25800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> From Coimbatore to Palani Temple, Kodaikanal Lake, Coaker's Walk, Silver Casacade Falls, Kurinji Andavar Temple, Pillar Rocks, Byrant Park, Green Valley View</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Berijam Lake is about 20- 25Kms from Kodaikanal inside forest Area , Guna Cave, Dolphin's Nose, Bear Shola Falls, Shenbaganur Museum .</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Kodaikanal to Sree Meenakshi Temple, Thirumalai Nayak Palace, Gandhi Museum, Mariamman Teppakulam, Thirupparankunram, Alagar Koil, night stay in Madurai Hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> After breakfast local sightseeing Pazhamudhirsolai Temple, Thiruparankundram and back to Coimbatore.</li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent, Fuel, Driver Allowance, Parking & Toll Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-4day-ooty-mysore": {
    title: "Coimbatore - Ooty - Mysore - Coimbatore",
    durationLabel: "/ 4 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 16250.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 16250.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 17100.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 21350.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 27850.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 32050.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 29700.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 35800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> Coimbatore to Coonoor Ketti Valley View,Sim's Park, Dolphin's Nose,Lamb's Rock,TeaGardens.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Botanical Garden, Boat House(Lake), Rose Garden, Museum, Doddabetta Peak, 6th& 9th Mile Shooting Point, Pykara falls & Lake and back to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> From Ooty to Mysore Palace, Brindavan Gardens, Mysore Zoo,Rail Museum,Art Gallery.</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Sri Ranganatha Swamy Temple, Chamundi Hills,Datta Peetham,Tipu Sultan Fort & Dropping to Coimbatore.</li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-4day-ooty-wayanad": {
    title: "Coimbatore - Ooty - Wayanad - Coimbatore",
    durationLabel: "/ 4 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 16425.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 16425.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 18100.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 20675.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 27250.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 30750.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 30250.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 32200.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> From Coimbatore to Ooty Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, Wax Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Ooty to Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village), Golf course, Pykara falls, Pykara lake (Boating), to Wayanad.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> From Ooty to wayanad Ananthanatha Swami temple, Muthanga Wildlife Sanctuary, Banasura dam, Chembra Peak, Edakkal Caves,Kanthapara Falls, Soochipara Falls.</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Begur Wildlife Sanctuary ,Kanthapara Falls & Dropping to Coimbatore.</li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent, Fuel, Driver Allowance, Parking, Toll Charges & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-4day-kodaikanal-munnar": {
    title: "Coimbatore - Kodaikanal - Munnar - Coimbatore",
    durationLabel: "/ 4 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 17000.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 17000.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 18200.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 21400.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 28200.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 31700.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 30250.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 35800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> From Coimbatore to Palani Temple, Kodaikanal Lake, Coaker's Walk, Silver Casacade Falls, Kurinji Andavar Temple, Pillar Rocks, Byrant Park, Green Valley View</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Berijam Lake is about 20- 25Kms from Kodaikanal inside forest Area , Guna Cave, Dolphin's Nose, Bear Shola Falls, Shenbaganur Museum . Kodaikanal to munnar</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Echo Point, Elephant Lake, Rose Garden, Mattupetty Dam, Chinnar Wildlife Sanctuary, Top Station, Tata Tea Museum, Rajamalai Wildlife Sanctuary, Power House Falls</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Rajamalai Wildlife Sanctuary & Dropping to Coimbatore.</li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent, Fuel, Driver Allowance, Parking, Toll Charges & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-4day-ooty-kodaikanal": {
    title: "Coimbatore - Ooty - Kodaikanal - Coimbatore",
    durationLabel: "/ 4 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 17030.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 17030.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 17800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 21490.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 28380.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 31490.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 30800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 35500.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> From Coimbatore to Coonoor Ketti Valley View,Sim's Park, Dolphin's Nose,Lamb's Rock, Tea Gardens.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Botanical Garden, Boat House(Lake), Rose Garden, Museum, Doddabetta Peak, 6th& 9th Mile Shooting Point, Pykara falls & Lake.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> From Ooty to Kodaikanal Silver Cascade Falls, Lake, Coakers's Walk, Green Valley View.</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Kurinji Andavar Temple, Pillar Rocks, Dolphin Nose, Shenbaganar Museum & Drop at Coimbatore.</li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent, Fuel, Driver Betta, Parking Toll Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-4day-coorg-mysore": {
    title: "Coimbatore - Coorg - Mysore - Coimbatore",
    durationLabel: "/ 4 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 17100.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 17100.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 18150.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 22400.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 30550.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 33500.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 32800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 35800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> From Coimbatore to Coorg & local sightseeing.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Abbi Falls, Brahmagiri peak, Iruppu Falls, Kaveri Nisargadhama, Madikeri Fort, Talakaveri.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> From Coorg to Mysore Palace, Brindavan Gardens, Mysore Zoo,Rail Museum,Art Gallery.</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Sri Ranganatha Swamy Temple, Chamundi Hills,Datta Peetham,Tipu Sultan Fort & back to Coimbatore.</li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-4day-munnar-alleppey": {
    title: "Coimbatore - Munnar - Alleppey - Coimbatore",
    durationLabel: "/ 4 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 17150.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 17150.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 18800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 21550.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 28350.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 32050.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 31100.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 34950.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> From Coimbatore to Munnar Echo Point, Elephant Lake, Rose Garden, Mattupetty Dam</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Chinnar wild life Sanctuary, Top Staion, Tea Museum, Rajamalai wild life Sanctuary, Power House falls</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> From Munnar to Alleppey House boat, Overnight Staying in House Boat.</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> From Alleppey to Coimbatore Dropping</li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-4day-munnar-thekkady": {
    title: "Coimbatore - Munnar - Thekkady - Coimbatore",
    durationLabel: "/ 4 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 17450.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 17450.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 18800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 21850.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 28650.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 31700.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 30950.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 35150.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> From Coimbatore to Munnar Echo Point, Elephant Lake, Rose Garden, Mattupetty Dam.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Chinnar wild life Sanctuary, Top Staion, Tea Museum, Rajamalai wild life Sanctuary, Power House falls.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> From Munnar to Thekkady. Thekkady local sight seeing Mangladevi Temple, Periyar Wildlife Sanctuary, Elephant Ride, kathakali dance show, Chellarkovil is famous for its beautiful views of the cascading waterfalls.</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Thekkady Lake Boating and back to Coimbatore Dropping.</li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-4day-ooty-munnar": {
    title: "Coimbatore - Ooty - Munnar - Coimbatore",
    durationLabel: "/ 4 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 17800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 17800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 20500.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 22300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 29250.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 33000.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 31800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 35800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> From Coimbatore to Ooty Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, Wax Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Ooty to Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village), Golf course, Pykara falls, Pykara lake (Boating), to munnar.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Echo Point, Elephant Lake, Rose Garden, Mattupetty Dam, Chinnar Wildlife Sanctuary, Top Station, Tata Tea Museum, Rajamalai Wildlife Sanctuary, Power House Falls.</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Rajamalai Wildlife Sanctuary & Dropping to Coimbatore.</li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent, Fuel, Driver Allowance, Parking, Toll Charges & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-4day-ooty-coorg": {
    title: "Coimbatore - Ooty - Coorg - Coimbatore",
    durationLabel: "/ 4 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 19000.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 19000.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 20200.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 24600.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 31850.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 36800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 33950.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 39100.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> Coimbatore to Coonoor Ketti Valley View,Sim's Park, Dolphin's Nose,Lamb's Rock,TeaGardens, - Botanical Garden, Boat House(Lake), Rose Garden, Museum, Doddabetta Peak.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Ooty to Coorg on the way , 6th& 9th Mile Shooting Point, Pykara falls & proceed to Coorg.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Coorg Local Sightseeing - Abbey Falls, Madikeri Fort, Omakareshwara Temple, Gaddige, Dubare Elephant Camp, Nisargadhama, Golden Temple, Night stay in Coorg.</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Coorg to Mysore local sightseeing (If Time Permits) and Dropping at Mysore / Coimbatore.</li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent, Fuel, Driver Allowance, Parking, Toll & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-4day-bangalore-mysore-ooty": {
    title: "Bangalore - Mysore - Ooty - Bangalore",
    durationLabel: "/ 4 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 19450.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 19450.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 20950.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 25350.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 26550.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 32250.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 29100.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 35900.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> Bangalore to Mysore, Localsightseeing like Mysore Palace, Brindavan Gardens, Chamundi Hills, Mysore Zoo, Sri Ranganatha Swamy Temple, Datta Peetham, Karanji Lake Nature Park and proceed to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Ooty, to Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village), Golf course, Pykara falls, Pykara lake (Boating), and back to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Ooty to Ooty Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, Wax Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Ooty to Mudumalai Wild Life Sanctuary Sightseeing, and proceed to Mysore / Bangalore drop.</li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent, Fuel, Driver Allowance, Parking, Toll Charges & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-4day-ooty-mysore-bangalore": {
    title: "Coimbatore - Ooty - Mysore - Bangalore",
    durationLabel: "/ 4 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 21400.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 21400.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 22800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 27300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 35000.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 40250.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 36900.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 41800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> Coimbatore to Ooty, On the way Coonoor Local Sightseeing Ketti Valley View, MRC Military Camp (Outside View), Dolphin's Nose, Lamb's Rock, Tea Gardens, Sims Park and proceeding to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Ooty local Sightseeing Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, Wax Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Ooty to Mysore, On the way Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village), Golf course, Pykara falls, Pykara lake (Boating), Mudumalai Wild Life Sanctuary Sightseeing & Proceeding to Mysore.</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Mysore Palace, Brindavan Gardens, Chamundi Hills, Mysore Zoo, Lalita Mahal Palace, Rail Museum, Datta Peetham, and proceed to Bangalore & Drop at Bangalore City / Airport.</li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent, Fuel, Driver Allowance, Parking, Toll & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-4day-madurai-rameshwaram-kanyakumari-cochin": {
    title: "Coimbatore - Madurai - Rameshwaram - Kanyakumari - Trivandrum - Cochin - Guruvayur - Coimbatore",
    durationLabel: "/ 4 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 22500.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 22500.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 24000.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 26700.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 30900.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 39100.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 32800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 43100.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> Coimbatore - Palani - Madurai to Rameshwaram, Night Halt in Rameshwaram.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Rameshwaram - Thiruchendhur - Kanyakumari. Night halt in Kanyakumari.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Kanyakumari - trivandrum - Cochin. Night hali in Cochin.</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Cochin - Kalady - Guruvayur and back to Coimbatore.</li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-5day-1": {
    title: "Coimbatore - Ooty - Coimbatore",
    durationLabel: "/ 5 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 16800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 16800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 18800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 21800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 24800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 29300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 26200.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 30800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> From Coimbatore to Ooty, Botanical Garden, Ooty Lake (Boat House).</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, Wax Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Ooty to Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village). Golf course, Pykara falls, Pykara lake (Boating), Mudumalai Wild Life Sanctuary Sightseeing & back to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Ooty to Avalanche, Tribal Museum, Emerald Lake and back to Ooty</li>
          <li><span className="font-semibold text-slate-700">Day 5 :</span> Nilgiri Mountain Railway, Ketti Valley View, Sims Park, Dolphin's Nose, Lamb's Rock & Dropping to Coimbatore.</li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent, Fuel, Driver Allowance, Parking & Toll Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-5day-2": {
    title: "Coimbatore - Munnar - Coimbatore",
    durationLabel: "/ 5 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 17800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 17800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 19800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 26900.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 28150.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 31550.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 31000.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 35800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> From Coimbatore to Munnar</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Madupetty Dam & Echo Point, Elephant Lake,Rose Garden, Top Station,Tata Tea Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Pothamedu, Athukadu Water Falls., Kundaly, RajaMalai Wild Life Sanctuary, Power House Falls</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Local sightseeing & day leisure</li>
          <li><span className="font-semibold text-slate-700">Day 5 :</span> Local Shoping & Back to Coimbatore</li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-5day-3": {
    title: "Coimbatore - Kodaikanal - Coimbatore",
    durationLabel: "/ 5 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 18300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 18300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 19800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 25800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 27100.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 29850.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 29200.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 32800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> Coimbatore to Kodaikanal, Check-in, Silver Cascade Falls, Kodai Lake (Boating).</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Coaker's Walk, Green Valley View, Golf Course, Pillar Rocks, Moier Point.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Guna Caves, Pine Forest, Bear Shola Falls, Bryant Park.</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Silent Valley View, Kurinji Andavar Temple, Chettiar Park.</li>
          <li><span className="font-semibold text-slate-700">Day 5 :</span> Dolphin's Nose, Echo Point, Local Shopping and Drop at Coimbatore.</li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-5day-4": {
    title: "Coimbatore - Ooty - Mysore - Coimbatore",
    durationLabel: "/ 5 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 18800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 18800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 20900.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 28800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 31250.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 35900.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 34800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 39800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> Coimbatore to Coonoor MRC Military Camp (Outside View), Dolphin's Nose, Lamb's Rock, Tea Gardens, Sims Park, Wax Museum, Ketti Valley View, Nilgiri Mountain Railway and to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Ooty Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, and back to hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Ooty to Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village), Golf course, Pykara falls, Pykara lake (Boating), Mudumalai Wild Life Sanctuary Sightseeing & Proceeding to Mysore.</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Mysore Palace, Brindavan Gardens, Chamundi Hills, Mysore Zoo, Lalita Mahal Palace, Rail Museum, Datta Peetham, Karanji Lake Nature Park, and back to hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 5 :</span> Sri Ranganatha Swamy Temple, Tipu Sultan's Palace and back to Coimbatore.</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span></div>
          <div><span className="font-semibold text-slate-900">Note :</span> <span className="text-[13px]">Same Charges for Pick up from Mysore & ( Mysore - Ooty - Coimbatore drop ).</span></div>
        </div>
      </div>
    )
  },
  "pkg-5day-5": {
    title: "Coimbatore - Munnar - Alleppey - Cochin - Coimbatore",
    durationLabel: "/ 5 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 18800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 18800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 19800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 31100.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 32400.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 36350.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 34750.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 40810.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> Coimbatore to Munnar</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Munnar Local sightseeing, Madupetty Dam & Echo Point, Elephant Lake,Rose Garden, Top Station,Tata Tea Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Munnar Local sightseeing Pothamedu, Athukadu Water Falls., Kundaly, RajaMalai Wild Life Sanctuary, Power House Falls</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Munnar to Alleppey, House boat</li>
          <li><span className="font-semibold text-slate-700">Day 5 :</span> Alleppey to Cochin local sightseeing, & back to cochin / Coimbatore drop.</li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-5day-6": {
    title: "Coimbatore - Ooty - Kodaikanal - Coimbatore",
    durationLabel: "/ 5 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 19000.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 19000.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 19900.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 29800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 32250.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 35800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 33800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 37800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> Coimbatore to Ooty, Ooty local Sightseeing Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, Wax Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Ooty to Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village), Golf course, Pykara falls, Pykara lake (Boating), Mudumalai Wild Life Sanctuary Sightseeing & back to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Ooty to Kodaikanal, On the way Coonoor Local Sightseeing Ketti Valley View, MRC Military Camp (Outside View), Dolphin's Nose, Lamb's Rock, Tea Gardens, Sims Park and proceeding to Kodaikanal.</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Kodaikanal local sightseeing Kodaikanal Lake, Coaker's Walk, Pillar Rocks, Bryant Park, Green Valley View, Guna Cave, Berijam Lake is about 20 - 25 kms from kodaikanal inside forest area, Dolphin's Nose, Bear Shola Falls, & back to Hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 5 :</span> Kurinji Andavar Temple, Shenbaganur Museum, Silver Cascade Falls & Back to Coimbatore.</li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Betta , Parking &Toll Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-5day-7": {
    title: "Coimbatore - Ooty - Munnar - Coimbatore",
    durationLabel: "/ 5 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 19300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 19300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 20800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 29900.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 32550.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 36600.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 34100.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 39400.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> Coimbatore to Ooty, Ooty local Sightseeing Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, Wax Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Ooty to Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village), Golf course, Pykara falls, Pykara lake (Boating), Mudumalai Wild Life Sanctuary Sightseeing & back to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Ooty to Munnar, On the way Coonoor Local Sightseeing Ketti Valley View, MRC Military Camp (Outside View), Dolphin's Nose, Lamb's Rock, Tea Gardens, Sims Park and proceeding to Munnar.</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Munnar & Local sightseeing Chinnar Wildlife Sanctuary, Rajamalai Wildlife Sanctuary, Power House Falls, Echo Point, Elephant Lake, Rose Garden, Mattupetty Dam, Top Station, Tata Tea Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 5 :</span> Munnar Local sightseeing & Back to Coimbatore.</li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Betta , Parking, Toll Charges & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-5day-8": {
    title: "Coimbatore - Ooty - Wayanad - Coimbatore",
    durationLabel: "/ 5 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 19800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 19800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 21100.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 29300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 30950.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 34800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 33200.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 36100.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> From Coimbatore to Ooty, Botanical Garden, Ooty Lake (Boat House), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, Wax Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Nilgiri Mountain Railway, Ketti Valley View, Sims Park, Dolphin's Nose, Lamb's Rock & Back to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Ooty to Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village), Golf course, Pykara falls, Pykara lake (Boating), Mudumalai Wild Life Sanctuary Sightseeing & To Wayanad.</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Wayanad Local Sightseeing - Ananthanatha Swami temple, Muthanga Wildlife Sanctuary, Banasura dam, Begur Wildlife Sanctuary, Chembra Peak, Edakkal Caves, Meenmutty Falls, Kanthapara Falls, Soochipara Falls.</li>
          <li><span className="font-semibold text-slate-700">Day 5 :</span> After local sight seeing, & Waynad to Coimbatore drop.</li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent, Fuel, Driver Allowance, Parking, Toll Charges & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-5day-9": {
    title: "Coimbatore - Ooty - Wayanad - Calicut",
    durationLabel: "/ 5 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 19800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 19800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 20950.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 29800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 31650.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 35500.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 34100.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 38200.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> From Coimbatore to Ooty, Botanical Garden, Ooty Lake (Boat House), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, Wax Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Nilgiri Mountain Railway, Ketti Valley View, Sims Park, Dolphin's Nose, Lamb's Rock & Back to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Ooty to Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village), Golf course, Pykara falls, Pykara lake (Boating), Mudumalai Wild Life Sanctuary Sightseeing & To Wayanad.</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Wayanad Local Sightseeing - Ananthanatha Swami temple, Muthanga Wildlife Sanctuary, Banasura dam, Begur Wildlife Sanctuary, Chembra Peak, Edakkal Caves, Meenmutty Falls, Kanthapara Falls, Soochipara Falls.</li>
          <li><span className="font-semibold text-slate-700">Day 5 :</span> After local sight seeing, Waynad to Calicut / Coimbatore.</li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent, Fuel, Driver Allowance, Parking, Toll Charges & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-5day-10": {
    title: "Coimbatore - Kodaikanal - Munnar - Coimbatore",
    durationLabel: "/ 5 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 19800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 19800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 20900.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 28800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 31450.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 35300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 35800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 38210.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-4 marker:text-slate-400">
          <li>
            <span className="font-semibold text-slate-700 block mb-1">Kodaikanal :</span>
            Kodaikanal Lake, Coaker's Walk, Pillar Rocks, Bryant Park, Green Valley View, Kurinji Andavar Temple, Silver Cascade Falls, Guna Cave, Berijam Lake is about 20 - 25 kms from kodaikanal inside forest area, Dolphin's Nose, Bear Shola Falls, Shenbaganur Museum.
          </li>
          <li>
            <span className="font-semibold text-slate-700 block mb-1">Munnar :</span>
            Echo Point, Elephant Lake, Rose Garden, Mattupetty Dam, Chinnar Wildlife Sanctuary, Top Station, Tata Tea Museum, Rajamalai Wildlife Sanctuary, Power House Falls
          </li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-5day-11": {
    title: "Coimbatore - Munnar - Thekkady - Alleppey - Cochin - Coimbatore",
    durationLabel: "/ 5 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 19800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 19800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 20900.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 32500.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 34150.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 38300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 35900.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 41200.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> Start from Coimbatore and proceed to Munnar. Enjoy the scenic drive, check-in to your hotel, and relax for the evening.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Munnar local sightseeing covering Eravikulam National Park (Rajamalai), Mattupetty Dam, Echo Point, Tea Gardens, and Rose Garden.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Drive from Munnar to Thekkady. Visit the Periyar Wildlife Sanctuary for a boat safari, explore spice plantations, and enjoy an elephant ride (optional).</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Proceed to Alleppey from Thekkady. Check-in to a traditional Kerala houseboat or resort, enjoy the serene backwaters, and experience the local village life.</li>
          <li><span className="font-semibold text-slate-700">Day 5 :</span> Drive to Cochin for local sightseeing including Fort Kochi, Chinese Fishing Nets, and Mattancherry Palace, then return to Coimbatore.</li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent, Fuel, Driver Allowance, Parking, Toll & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-5day-12": {
    title: "Coimbatore - Munnar - Thekkady - Kumarakom - Cochin - Coimbatore",
    durationLabel: "/ 5 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 19800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 19800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 20800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 22800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 34000.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 38150.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 37800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 40800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> Drive from Coimbatore to Munnar. Enjoy the beautiful hills and check-in to your resort for a relaxing evening.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Munnar to Thekkady. Experience the spice plantations and Periyar Wildlife Sanctuary in the afternoon.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Proceed to Kumarakom. Enjoy the tranquil backwaters, Vembanad Lake, and the famous Kumarakom Bird Sanctuary.</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Drive to Cochin. Explore Fort Kochi, the Chinese Fishing Nets, and the local markets.</li>
          <li><span className="font-semibold text-slate-700">Day 5 :</span> Morning at leisure in Cochin, followed by the return journey to Coimbatore for drop-off.</li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent, Fuel, Driver Allowance, Parking, Toll & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-5day-13": {
    title: "Coimbatore - Ooty - Kodaikanal - Madurai - Coimbatore",
    durationLabel: "/ 5 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 21350.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 21350.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 23800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 32800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 35600.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 39700.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 35800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 42300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> Coimbatore to Ooty, Ooty local Sightseeing Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, Wax Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Ooty to Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village), Golf course, Pykara falls, Pykara lake (Boating), Mudumalai Wild Life Sanctuary Sightseeing & back to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Ooty to Kodaikanal, On the way Coonoor Local Sightseeing Ketti Valley View, MRC Military Camp (Outside View), Dolphin's Nose, Tea Gardens, Sims Park and proceeding to Kodaikanal.</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Kodaikanal local sightseeing Kodaikanal Lake, Coaker's Walk, Pillar Rocks, Bryant Park, Green Valley View, Guna Cave, Dolphin's Nose, Kurinji Andavar Temple, Shenbaganur Museum. Silver Cascade Falls & back to Hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 5 :</span> Kodaikanal to Madurai & Local sightseeing - Sree Meenakshi Temple, Thirumalai Nayak Palace, Gandhi Museum & Final drop at Madurai / Coimbatore.</li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Betta , Parking &Toll Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-5day-14": {
    title: "Coimbatore - Ooty - Mysore - Bangalore",
    durationLabel: "/ 5 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 23425.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 23425.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 25800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 36900.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 38950.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 44750.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 40800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 47150.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> Coimbatore to Coonoor MRC Military Camp (Outside View), Dolphin's Nose, Lamb's Rock, Tea Gardens, Sims Park, Wax Museum, Ketti Valley View, Nilgiri Mountain Railway and to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Ooty Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, and back to hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Ooty to Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village), Golf course, Pykara falls, Pykara lake (Boating), Mudumalai Wild Life Sanctuary Sightseeing & Proceeding to Mysore.</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Mysore Palace, Brindavan Gardens, Chamundi Hills, Mysore Zoo, Lalita Mahal Palace, Rail Museum, Datta Peetham, Karanji Lake Nature Park, and back to hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 5 :</span> Sri Ranganatha Swamy Temple, Tipu Sultan's Palace and proceeding to Bangalore Local sightseeing and Bangalore city (or) Airport Drop.</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span></div>
          <div><span className="font-semibold text-slate-900">Note :</span> <span className="font-bold text-slate-900 text-[13px]">Same Charges for Pick up from Bangalore & ( Mysore - Ooty - Coimbatore drop ).</span></div>
        </div>
      </div>
    )
  },
  "pkg-5day-15": {
    title: "Coimbatore - Ooty - Mysore - Coorg - Mangalore",
    durationLabel: "/ 5 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 24700.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 24700.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 26500.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 38300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 41100.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 47550.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 42900.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 50050.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> Coimbatore to Coonoor MRC Military Camp (Outside View), Dolphin's Nose, Lamb's Rock, Tea Gardens, Sims Park, Wax Museum, Ketti Valley View, Nilgiri Mountain Railway and to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Ooty Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden. Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village), Golf course, Pykara falls, Pykara lake (Boating), and back to hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Ooty to Mudumalai Wild Life Sanctuary Sightseeing & to Mysore Local sightseeing. Mysore Palace, Brindavan Gardens, Chamundi Hills, Mysore Zoo, and proceeding to Coorg.</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Coorg Local Sightseeing, Abbi Falls, Brahmagiri peak, Iruppu Falls, Kaveri Nisargadhama, Madikeri Fort, Talakaveri, and back to hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 5 :</span> Local sightseeing and to Mangalore airport or Railway station drop.</li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent, Fuel, Driver Allowance, Parking, Toll & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-5day-16": {
    title: "Coimbatore - Munnar - Ooty - Mysore",
    durationLabel: "/ 5 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 25200.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 25200.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 25800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 41100.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 41950.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 48100.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 45300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 51150.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> Coimbatore to Munnar, Munnar & Local sightseeing Chinnar Wildlife Sanctuary, Rajamalai Wildlife Sanctuary, Power House Falls.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Munnar Local sightseeing Pothamedu, Athukadu Water Falls., Kundaly, Echo Point, Elephant Lake, Rose Garden, Mattupetty Dam, Top Station, Tata Tea Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Munnar to Ooty, On the way Coonoor Local Sightseeing Ketti Valley View, MRC Military Camp (Outside View), Dolphin's Nose, Lamb's Rock, Tea Gardens, Sims Park and proceeding to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Ooty Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, Wax Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 5 :</span> Ooty to Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village), Golf course, Pykara falls, Pykara lake (Boating), Mudumalai Wild Life Sanctuary Sightseeing and proceeding to Mysore & drop.</li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent, Fuel, Driver Allowance, Parking, Toll & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-5day-17": {
    title: "Bangalore - Mysore - Ooty - Coimbatore",
    durationLabel: "/ 5 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 25300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 25300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 27000.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 37800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 38550.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 44050.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 42950.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 46920.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-4 marker:text-slate-400">
          <li>
            <span className="font-semibold text-slate-700 block mb-1">Bangalore :</span>
            Vidhana Soudha, Lalbagh Park, Cubbon Park, Government Museum, The Bangalore Palace & Fort, The Bull Temple, Indian Institute Of Science.
          </li>
          <li>
            <span className="font-semibold text-slate-700 block mb-1">Mysore :</span>
            Mysore Palace, Brindavan Gardens, Chamundi Hills, Mysore Zoo, Lalita Mahal Palace, Rail Museum, Sri Ranganatha Swamy Temple, Datta Peetham, Karanji Lake Nature Park, Tipu Sultan's Palace
          </li>
          <li>
            <span className="font-semibold text-slate-700 block mb-1">Ooty :</span>
            Botanical Garden, Ooty Lake (Boat House), Rose Garden, Nilgiri Mountain Railway, Government Museum, Doddabetta Peak (Standing at an altitude of 2,623 mts), 6th & 9th Mile (Shooting Spot), Pykara Falls & Boating, Mudumalai wildlife sanctuary.
          </li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span></div>
          <div><span className="font-semibold text-slate-900">Note :</span> <span className="font-bold text-slate-900 text-[13px]">Same Charges for Pick up from Coimbatore & ( Coimbatore - Ooty - Mysore - Bangalore drop ).</span></div>
        </div>
      </div>
    )
  },
  "pkg-5day-18": {
    title: "Coimbatore - Ooty - Mysore - Coorg - Bangalore",
    durationLabel: "/ 5 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 25500.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 25500.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 27100.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 39300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 42150.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 48200.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 43950.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 50200.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> Arrive in Coimbatore and drive to Ooty. Enjoy local sightseeing including the Botanical Garden and Ooty Lake.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Drive from Ooty to Mysore, passing through the scenic Mudumalai/Bandipur forest. Visit Mysore Palace and Brindavan Gardens in the evening.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Explore Mysore Zoo and Chamundi Hills in the morning, then proceed to Coorg. Relax and check-in to your resort.</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Coorg full day sightseeing covering Abbey Falls, Dubare Elephant Camp, Raja's Seat, and Talakaveri.</li>
          <li><span className="font-semibold text-slate-700">Day 5 :</span> Morning at leisure in Coorg, followed by a scenic drive to Bangalore for your onward journey / drop-off.</li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent, Fuel, Driver Allowance, Parking, Toll & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-5day-19": {
    title: "Madurai - Ooty - Mysore - Bangalore",
    durationLabel: "/ 5 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 25800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 26800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 28100.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 28800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 31000.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 37500.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 35800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 39200.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> Madurai to Coonoor MRC Military Camp (Outside View), Dolphin's Nose, Lamb's Rock, Tea Gardens, Sims Park, Wax Museum, Ketti Valley View, Nilgiri Mountain Railway and to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Ooty Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, and back to hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Ooty to Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village), Golf course, Pykara falls, Pykara lake (Boating), Mudumalai Wild Life Sanctuary Sightseeing & Proceeding to Mysore.</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Mysore Palace, Brindavan Gardens, Chamundi Hills, Mysore Zoo, Lalita Mahal Palace, Rail Museum, Datta Peetham, Karanji Lake Nature Park, and back to hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 5 :</span> Sri Ranganatha Swamy Temple, Tipu Sultan's Palace and proceeding to Bangalore Local sightseeing and Bangalore city (or) Airport Drop.</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span></div>
          <div><span className="font-semibold text-slate-900">Note :</span> <span className="font-bold text-slate-900 text-[13px]">Same Charges for Pick up from Bangalore & ( Mysore - Ooty - Madurai drop ).</span></div>
        </div>
      </div>
    )
  },
  "pkg-5day-20": {
    title: "Mysore - Ooty - Munnar - Coimbatore",
    durationLabel: "/ 5 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 27200.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 27200.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 27500.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 40800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 41800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 48200.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 44900.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 51250.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> Mysore to Ooty , Mudumalai Wild Life Sanctuary Sightseeing, Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village), Golf course, Pykara falls, Pykara lake (Boating), & to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Ooty local Sightseeing Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, Wax Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Ooty to Munnar, On the way Coonoor Local Sightseeing Ketti Valley View, MRC Military Camp (Outside View), Dolphin's Nose, Lamb's Rock, Tea Gardens, Sims Park and proceeding to Munnar</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Munnar & Local sightseeing Chinnar Wildlife Sanctuary, Rajamalai Wildlife Sanctuary, Power House Falls, Echo Point, Elephant Lake, Rose Garden, Mattupetty Dam, Top Station, Tata Tea Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 5 :</span> Munnar Local sightseeing & Back to Coimbatore</li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Betta , Parking, Toll Charges & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-5day-21": {
    title: "Bangalore - Mysore - Coorg - Ooty - Coimbatore",
    durationLabel: "/ 5 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 27800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 27800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 28900.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 41300.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 43750.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 50000.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 45800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 52550.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> Bangalore to Mysore Local sightseeing, Mysore Palace, Brindavan Gardens, Chamundi Hills, Mysore Zoo, and proceeding to Coorg.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Coorg Local Sightseeing, Abbi Falls, Brahmagiri peak, Iruppu Falls, Kaveri Nisargadhama, Madikeri Fort, Talakaveri, and back to hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> From Coorg to Ooty, on the way Mudumalai Wild Life Sanctuary Sightseeing, Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village), Golf course, Pykara falls, Pykara lake (Boating), & to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Ooty local sightseeing - Ooty Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, back to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 5 :</span> Wax Museum, Ketti Valley View, MRC Military Camp (Outside View), Dolphin's Nose, Lamb's Rock, Tea Gardens, Sims Park, Nilgiri Mountain Railway and proceeding to Coimbatore city or Airport drop.</li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll Charges & Interstate Permit Charges.</span>
        </div>
      </div>
    )
  },
  "pkg-5day-22": {
    title: "Madurai - Kodaikanal - Rameshwaram - Kanyakumari - Trivandrum",
    durationLabel: "/ 5 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 28000.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 28000.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 29800.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 29100.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 40250.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 43050.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 43400.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 44950.00, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> Madurai to Kodaikanal, Local sightseeing Kodaikanal Lake, Coaker's Walk.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Kodaikanal Local sightseeing & Local sightseeing - Pillar Rocks, Bryant Park, Green Valley View, Kurinji Andavar Temple, Silver Cascade Falls, Guna Cave, Dolphin's Nose, Bear Shola Falls, Shenbaganur Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Kodaikanal to Madurai & Local sightseeing - Sree Meenakshi Temple, Thirumalai Nayak Palace, Gandhi Museum, Mariamman Teppakulam, Thirupparankunram, Alagar Koil, and proceeding to Rameshwaram.</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Rameshwaram Local & to Kanyakumari.</li>
          <li><span className="font-semibold text-slate-700">Day 5 :</span> Kanyakumari Local and drop at Trivandrum.</li>
        </ul>
        <div className="pt-4">
          <span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent, Fuel, Driver Allowance, Parking & Toll Charges.</span>
        </div>
      </div>
    )
  }
,
  "pkg-6day-1": {
    title: "Coimbatore - Ooty - Coimbatore",
    durationLabel: "/ 6 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 18900, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 18900, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 20200, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 29800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 31200, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 34450, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 32800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 36700, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1:</span> Coimbatore to Ooty. Pick up and proceed to Ooty. Check-in and relax.</li>
          <li><span className="font-semibold text-slate-700">Day 2-5:</span> Explore the beauty of Ooty and surrounding attractions.</li>
          <li><span className="font-semibold text-slate-700">Day 6:</span> Ooty to Coimbatore drop.</li>
          <li><span className="font-semibold text-slate-700">Note:</span> (The original itinerary was unavailable due to a server error, but you will cover all major Ooty sightseeing spots over these 6 days).</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span></div>
        </div>
      </div>
    )
  },
  "pkg-6day-2": {
    title: "Coimbatore - Ooty - Kodaikanal - Coimbatore",
    durationLabel: "/ 6 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 21800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 21800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 23150, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 34800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 35450, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 39150, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 37800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 42500, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1:</span> Coimbatore to Ooty. Ooty Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, Wax Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 2:</span> Ooty to Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village). Golf course, Pykara falls, Pykara lake (Boating), Mudumalai Wild Life Sanctuary Sightseeing & back to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 3:</span> Ooty to Kodaikanal - On the way local sightseeing - Ketti Valley View, MRC Military Camp (Outside View). Dolphin's Nose, Lamb's Rock, Tea Gardens, Sims Park, and proceeding to Kodaikanal.</li>
          <li><span className="font-semibold text-slate-700">Day 4:</span> Kodaikanal local sightseeing - Coakers Walk, Green Valley View, Golf Course, Pillar Rocks, Devil's Kitchen (Guna Cave - Outer View). Pine Forest, Moier Point, Shanthy Valley, Upper Lake View, Kodai City View, Kurinji Andavar Temple, Palani View, Chettiar Park, Bear Shola Falls, Bryant Park, Kodai Lake.</li>
          <li><span className="font-semibold text-slate-700">Day 5:</span> Silent Valley View, Fire Tower, Berijam Lake View, Caps Fly Valley, Berijam Lake (This lake is about 25 kms from kodaikanal inside forest area), 500 Hundred Old Tree, Dolphin's Nose, Mountain Beauty, Pambar Falls, Fairy Falls & back to Hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 6:</span> Kodaikanal to Coimbatore, On the way - Shenbaganur Museum. Silver Cascade Falls & proceeding to Coimbatore.</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking & Toll Charges.</span></div>
        </div>
      </div>
    )
  },
  "pkg-6day-3": {
    title: "Coimbatore - Ooty - Munnar - Coimbatore",
    durationLabel: "/ 6 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 22800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 22800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 24200, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 34300, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 35800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 40100, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 37800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 43400, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1:</span> Coimbatore to Ooty. Ooty Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, Wax Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 2:</span> Ooty to Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village). Golf course, Pykara falls, Pykara lake (Boating), Mudumalai Wild Life Sanctuary Sightseeing & back to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 3:</span> Ooty to Munnar - On the way local sightseeing - Ketti Valley View, MRC Military Camp (Outside View). Dolphin's Nose, Lamb's Rock, Tea Gardens, Sims Park, and proceeding to Munnar.</li>
          <li><span className="font-semibold text-slate-700">Day 4:</span> Munnar local sightseeing - Rose Garden, Photo Point, Honey Bee Tree, Elephant Ride, Mattupetty Dam & Boating, Film Shooting Point, Echo Point, Trible Village View, Kundaladam & Boating, Top Station, and back to Munnar.</li>
          <li><span className="font-semibold text-slate-700">Day 5:</span> Cochin Road sector local sightseeing : Ideal Park, Pothamedu View Point, Aathukadu Water Falls, Spice Garden Tour (Entrance Fee Rs 100.00 / Head), Thekkady Road sector local sightseeing : Lock Heart View, Gap road View, Power House Water Falls, Anayirangal Dam View, and back to Munnar.</li>
          <li><span className="font-semibold text-slate-700">Day 6:</span> Munnar to Coimbatore, On the way - Tea mesuem, Green Valley View, Sandal Wood Forest, Rajamalai Wildlife Sanctuary & proceeding to Coimbatore.</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span></div>
        </div>
      </div>
    )
  },
  "pkg-6day-4": {
    title: "Coimbatore - Kodaikanal - Munnar - Coimbatore",
    durationLabel: "/ 6 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 22800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 22800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 25950, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 28300, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 29950, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 39800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 31000, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 42950, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1:</span> Coimbatore to Kodaikanal , Local Sightseeing like Kodaikanal Lake, Coaker's Walk, Pillar Rocks, Bryant Park.</li>
          <li><span className="font-semibold text-slate-700">Day 2:</span> Kodaikanal local sightseeing - Green Valley View, Kurinji Andavar Temple, Guna Cave, Berijam Lake is about 20 - 25 kms from kodaikanal inside forest area, Dolphin's Nose, Bear Shola Falls.</li>
          <li><span className="font-semibold text-slate-700">Day 3:</span> Kodaikanal to Munnar - On the way local sightseeing - Silver Cascade Falls, Shenbaganur Museum, and proceeding to Munnar.</li>
          <li><span className="font-semibold text-slate-700">Day 4:</span> Munnar local sightseeing - Rose Garden, Photo Point, Honey Bee Tree, Elephant Ride, Mattupetty Dam & Boating, Film Shooting Point, Echo Point, Trible Village View, Kundaladam & Boating, Top Station, and back to Munnar.</li>
          <li><span className="font-semibold text-slate-700">Day 5:</span> Cochin Road sector local sightseeing : Ideal Park, Pothamedu View Point, Aathukadu Water Falls, Spice Garden Tour (Entrance Fee Rs 100.00 / Head), Thekkady Road sector local sightseeing : Lock Heart View, Gap road View, Power House Water Falls, Anayirangal Dam View, and back to Munnar.</li>
          <li><span className="font-semibold text-slate-700">Day 6:</span> Munnar to Coimbatore, On the way - Tea mesuem, Green Valley View, Sandal Wood Forest, Rajamalai Wildlife Sanctuary & proceeding to Coimbatore.</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Alloancwe , Parking, Toll & Interstate Permit Charges.</span></div>
        </div>
      </div>
    )
  },
  "pkg-6day-5": {
    title: "Coimbatore - Ooty - Kodaikanal - Madurai",
    durationLabel: "/ 6 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 23800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 23800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 24980, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 37800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 38650, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 42750, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 40200, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 45800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1:</span> Coimbatore to Ooty. Ooty Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, Wax Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 2:</span> Ooty to Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village). Golf course, Pykara falls, Pykara lake (Boating), Mudumalai Wild Life Sanctuary Sightseeing & back to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 3:</span> Ooty to Kodaikanal - On the way local sightseeing - Ketti Valley View, MRC Military Camp (Outside View). Dolphin's Nose, Lamb's Rock, Tea Gardens, Sims Park, and proceeding to Kodaikanal.</li>
          <li><span className="font-semibold text-slate-700">Day 4:</span> Kodaikanal local sightseeing - Coakers Walk, Green Valley View, Golf Course, Pillar Rocks,Devil's Kitchen (Guna Cave - Outer View). Pine Forest, Moier Point, Shanthy Valley, Upper Lake View, Kodai City View, Kurinji Andavar Temple, Palani View, Chettiar Park, Bear Shola Falls, Bryant Park, Kodai Lake.</li>
          <li><span className="font-semibold text-slate-700">Day 5:</span> Silent Valley View, Fire Tower, Berijam Lake View, Caps Fly Valley, Berijam Lake (This lake is about 25 kms from kodaikanal inside forest area). 500 Hundred Old Tree, Dolphin's Nose, Mountain Beauty, Pambar Falls, Fairy Falls & back to Hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 6:</span> Kodaikanal to Madurai, Local Madurai Meenakashi Temple Sightseeing, and dropping at Madurai or Coimbatore.</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking & Toll Charges.</span></div>
        </div>
      </div>
    )
  },
  "pkg-6day-6": {
    title: "Coimbatore - Munnar - Thekkady - Kumarakom - Cochin - Coimbatore",
    durationLabel: "/ 6 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 24950, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 24950, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 26650, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 31300, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 32800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 42650, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 35800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 46150, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1:</span> Coimbatore to Munnar & Local sightseeing Chinnar Wildlife Sanctuary, Rajamalai Wildlife Sanctuary, Power House Falls.</li>
          <li><span className="font-semibold text-slate-700">Day 2:</span> Echo Point, Elephant Lake, Rose Garden, Mattupetty Dam, Top Station, Tata Tea Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 3:</span> Munnar to Thekkady & Local Sightseeing.</li>
          <li><span className="font-semibold text-slate-700">Day 4:</span> Mangaladevi Temple, Periyar WildLife Sanctuary, Elephant Ride, Kathakali Dance Show, Chellarkovil is famous for its beautiful views of the cascading waterfalls.</li>
          <li><span className="font-semibold text-slate-700">Day 5:</span> Thakkedy to Kumarakom, Houseboat / Resorts Check in.</li>
          <li><span className="font-semibold text-slate-700">Day 6:</span> Kumarakom to Cochin local sightseeing Fort Kochi, Bolghatty Palace,Wellington Island, Kochi Beach, Jew Town, Mattancherry Palace ( Dutch Palace) 10Km from Ernakulam city, & Cochin drop or back to Coimbatore.</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span></div>
        </div>
      </div>
    )
  },
  "pkg-6day-7": {
    title: "Coimbatore - Munnar - Thekkady - Alleppey - Cochin - Coimbatore",
    durationLabel: "/ 6 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 25200, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 25200, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 26200, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 35200, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 37200, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 40200, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 39200, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 41200, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1:</span> Coimbatore to Munnar & Local sightseeing Chinnar Wildlife Sanctuary, Rajamalai Wildlife Sanctuary, Power House Falls.</li>
          <li><span className="font-semibold text-slate-700">Day 2:</span> Echo Point, Elephant Lake, Rose Garden, Mattupetty Dam, Top Station, Tata Tea Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 3:</span> Munnar to Thekkady & Local Sightseeing.</li>
          <li><span className="font-semibold text-slate-700">Day 4:</span> Mangaladevi Temple, Periyar WildLife Sanctuary, Elephant Ride, Kathakali Dance Show, Chellarkovil is famous for its beautiful views of the cascading waterfalls.</li>
          <li><span className="font-semibold text-slate-700">Day 5:</span> Thakkedy to Alleppey, Houseboat / Resorts Check in.</li>
          <li><span className="font-semibold text-slate-700">Day 6:</span> Alleppey to Cochin local sightseeing Fort Kochi, Bolghatty Palace,Wellington Island, Kochi Beach, Jew Town, Mattancherry Palace ( Dutch Palace) 10Km from Ernakulam city, & Cochin drop or back to Coimbatore.</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span></div>
        </div>
      </div>
    )
  },
  "pkg-6day-8": {
    title: "Coimbatore - Ooty - Coorg - Mysore - Coimbatore",
    durationLabel: "/ 6 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 25400, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 25400, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 26400, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 35400, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 37400, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 40400, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 39400, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 41400, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1:</span> Coimbatore to Coonoor MRC Military Camp (Outside View), Dolphin's Nose, Lamb's Rock, Tea Gardens, Sims Park, Wax Museum, Ketti Valley View, Nilgiri Mountain Railway and to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 2:</span> Ooty Local sightseeing, Ooty Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, and back to hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 3:</span> Ooty to Coorg, On the way Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village). Golf course, Pykara falls, Pykara lake (Boating) & Proceeding to Coorg. Night stay in Coorg.</li>
          <li><span className="font-semibold text-slate-700">Day 4:</span> Coorg Local Sightseeing - Talakaveri, Bhagamandala Temple, Raja Seat Musical Fountain, Abbey Falls, Madikeri Fort, Omakareshwara Temple, Gaddige, Dubare Elephant Camp, Nisargadhama, Golden Temple, Night stay in Coorg.</li>
          <li><span className="font-semibold text-slate-700">Day 5:</span> Coorg Local Sightseeing - Dubare Elephant Camp, Kushalnagar Buddha Temple, Tibetan Monastery, Nisargadhama ans proceeding to Mysore. Local sightseeing Mysore Palace, Brindavan Gardens & Night stay in Mysore.</li>
          <li><span className="font-semibold text-slate-700">Day 6:</span> Mysore Local Mysore Local sightseeing, Chamundi Hills, Mysore Zoo, and Mysore Drop or proceeding to Coimbatore City / Airport drop.</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span></div>
        </div>
      </div>
    )
  },
  "pkg-6day-9": {
    title: "Coimbatore - Ooty - Kodaikanal - Munnar - Coimbatore",
    durationLabel: "/ 6 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 25800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 25800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 26800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 35800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 37800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 40800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 39800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 41800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1:</span> Coimbatore to Ooty, Ooty Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, Wax Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 2:</span> Ooty to Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village). Golf course, Pykara falls, Pykara lake (Boating), Mudumalai Wild Life Sanctuary Sightseeing & back to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 3:</span> Ooty to Kodaikanal - Kodaikanal local sightseeing - Coakers Walk, Green Valley View, Golf Course, Pillar Rocks, Devil's Kitchen (Guna Cave - Outer View). Pine Forest, Moier Point, Shanthy Valley, Upper Lake View, Kodai City View, Kurinji Andavar Temple.</li>
          <li><span className="font-semibold text-slate-700">Day 4:</span> Kodai Lake and proceeding to Munnar, Lock Heart View, Gap road View, Power House Water Falls, Anayirangal Dam View, and back to Munnar Hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 5:</span> Munnar local sightseeing - Rose Garden, Photo Point, Honey Bee Tree, Elephant Ride, Mattupetty Dam & Boating, Film Shooting Point, Echo Point, Trible Village View, Kundaladam & Boating, Top Station, and back to Munnar.</li>
          <li><span className="font-semibold text-slate-700">Day 6:</span> Munnar to Coimbatore, On the way - Tea mesuem, Green Valley View, Sandal Wood Forest, Rajamalai Wildlife Sanctuary & proceeding to Coimbatore.</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span></div>
        </div>
      </div>
    )
  },
  "pkg-6day-10": {
    title: "Coimbatore - Ooty - Mysore - Bangalore",
    durationLabel: "/ 6 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 25800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 25800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 27200, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 39800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 42250, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 48350, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 43600, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 52300, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Detailed itinerary to be updated.</span></li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span></div>
        </div>
      </div>
    )
  },
  "pkg-6day-11": {
    title: "Coimbatore - Ooty - Wayanad - Coorg - Coimbatore",
    durationLabel: "/ 6 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 25800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 25800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 27400, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 38800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 39650, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 45250, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 41800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 48500, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1:</span> Coimbatore to Coonoor MRC Military Camp (Outside View), Dolphin's Nose, Lamb's Rock, Tea Gardens, Sims Park, Wax Museum, Ketti Valley View, Nilgiri Mountain Railway and to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 2:</span> Ooty Local sightseeing, Ooty Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden. and back to hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 3:</span> Ooty to Wayanad, On the way Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village). Golf course, Pykara falls, Pykara lake (Boating) & Proceeding to Wayanad. Night stay in Wayanad.</li>
          <li><span className="font-semibold text-slate-700">Day 4:</span> Wayanad Local Sightseeing - Ananthanatha Swami temple, Muthanga Wildlife Sanctuary, Banasura dam, Begur Wildlife Sanctuary, Chembra Peak, Edakkal Caves, Meenmutty Falls, Kanthapara Falls, Soochipara Falls & Proceeding to Wayanad. Night stay in Coorg.</li>
          <li><span className="font-semibold text-slate-700">Day 5:</span> Coorg Local Sightseeing - Talakaveri, Bhagamandala Temple, Raja Seat Musical Fountain, Abbey Falls, Madikeri Fort, Omakareshwara Temple, Gaddige, Dubare Elephant Camp, Nisargadhama, Golden Temple, Night stay in Coorg.</li>
          <li><span className="font-semibold text-slate-700">Day 6:</span> Coorg to Mysore, Mysore Local Mysore Local sightseeing, Mysore Palace, Brindavan Gardens, Chamundi Hills, Mysore Zoo.</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span></div>
        </div>
      </div>
    )
  },
  "pkg-6day-12": {
    title: "Coimbatore - Kodaikanal - Munnar - Thekkady - Alleppey - Cochin - Coimbatore",
    durationLabel: "/ 6 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 25800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 25800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 26800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 35800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 37800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 40800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 39800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 41800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1:</span> Kodaikanal Lake, Coaker's Walk, Pillar Rocks, Bryant Park, Green Valley View, Kurinji Andavar Temple, Silver Cascade Falls, Guna Cave, Berijam Lake is about 20 - 25 kms from kodaikanal inside forest area, Dolphin's Nose, Bear Shola Falls, Shenbaganur Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 2:</span> Thekkady Mangaladevi Temple,Periyar WildLife Sanctuary,Elephant Ride,Kathakali Dance Show,Chellarkovil is famous for its beautiful views of the cascading waterfalls.</li>
          <li><span className="font-semibold text-slate-700">Day 3:</span> Munnar Echo Point, Elephant Lake, Rose Garden, Mattupetty Dam, Chinnar Wildlife Sanctuary, Top Station, Tata Tea Museum, Rajamalai Wildlife Sanctuary, Power House Falls.</li>
          <li><span className="font-semibold text-slate-700">Day 4:</span> Alleppey House Boat.</li>
          <li><span className="font-semibold text-slate-700">Day 5:</span> Fort Kochi,Bolghatty Palace,Wellington Island,Cherai Beach,Kochi Beach,Jew Town,Mattancherry Palace ( Dutch Palace) 10Km from Ernakulam city,Museum of Kerala History,Santhanagopala - Krishnaswamy Temple,Shiva Temple.</li>
          <li><span className="font-semibold text-slate-700">Day 6:</span> Local Shopping and back to Coimbatore.</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span></div>
        </div>
      </div>
    )
  },
  "pkg-6day-13": {
    title: "Bangalore - Mysore - Ooty - Coimbatore",
    durationLabel: "/ 6 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 26800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 26800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 28900, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 41300, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 42500, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 48350, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 44860, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 52500, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1:</span> Pick up from Bangalore Airprot / Railwaystation, Local sightseeing - Tipu's Palace, Bull Temple, Lalbagh, Vidhana Soudha (Outside view), Museum, Gavi Gangadhareshwara Temple, Visvesvaraya Technological Museum, & Night stay in Bangalore.</li>
          <li><span className="font-semibold text-slate-700">Day 2:</span> Bangalore to Mysore, Localk Sightseeing - Mysore Palace, Brindavan Garden, Chamundi Hills, Mysore Zoo, Lalita Mahal Palace, Rail Museum, Datta Peetham, Tipu Sultan's Palace. & Night stay in Mysore.</li>
          <li><span className="font-semibold text-slate-700">Day 3:</span> Mysore to Ooty, on the way local sightseeing , Mudumalai Wild Life Sanctuary Sightseeing, Pykara falls, Pykara lake (Boating). 6th Mile, 9th Mile Cine shooting point, Pine Forest, Kamarajar Dam, Toda settlements (Tribal Village). Golf course, tnen moving to Ooty hotel for night stay.</li>
          <li><span className="font-semibold text-slate-700">Day 4:</span> Ooty Local Sightseeing - Ooty Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, Wax Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 5:</span> Ooty to Avalanche, Tribal Museum, Emerald Lake and back to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 6:</span> Ooty to Coimbatore, on the way Coonoor local sightseeing Ketti Valley View, MRC Military Camp (Outside View), Dolphin's Nose, Lamb's Rock, Tea Gardens, Sims Park & proceeding to Coimbatore.</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span></div>
        </div>
      </div>
    )
  },
  "pkg-6day-14": {
    title: "Coimbatore - Ooty - Coorg - Mysore - Bangalore",
    durationLabel: "/ 6 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 28100, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 28100, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 29100, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 38100, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 40100, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 43100, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 42100, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 44100, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1:</span> Coimbatore to Coonoor MRC Military Camp (Outside View), Dolphin's Nose, Lamb's Rock, Tea Gardens, Sims Park, Wax Museum, Ketti Valley View, Nilgiri Mountain Railway and to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 2:</span> Ooty Local sightseeing, Ooty Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden. and back to hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 3:</span> Ooty to Coorg, On the way Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village). Golf course, Pykara falls, Pykara lake (Boating) & Proceeding to Coorg. Night stay in Coorg.</li>
          <li><span className="font-semibold text-slate-700">Day 4:</span> Coorg Local Sightseeing - Talakaveri, Bhagamandala Temple, Raja Seat Musical Fountain, Abbey Falls, Madikeri Fort, Omakareshwara Temple, Gaddige, Dubare Elephant Camp, Nisargadhama, Golden Temple, Night stay in Coorg.</li>
          <li><span className="font-semibold text-slate-700">Day 5:</span> Coorg Local Sightseeing - Dubare Elephant Camp, Kushalnagar Buddha Temple, Tibetan Monastery, Nisargadhama ans proceeding to Mysore. Local sightseeing Mysore Palace, Brindavan Gardens & Night stay in Mysore.</li>
          <li><span className="font-semibold text-slate-700">Day 6:</span> Mysore Local Mysore Local sightseeing,, Chamundi Hills, Mysore Zoo, and Mysore Drop or proceeding to Bangalore City / Airport drop.</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span></div>
        </div>
      </div>
    )
  },
  "pkg-6day-15": {
    title: "Coimbatore - Kodaikanal - Ooty - Mysore - Coimbatore",
    durationLabel: "/ 6 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 28100, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 28100, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 29100, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 38100, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 40100, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 43100, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 42100, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 44100, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1:</span> Coimbatore to Kodaikanal, Local sightseeing Kodaikanal Lake, Coaker's Walk.</li>
          <li><span className="font-semibold text-slate-700">Day 2:</span> Kodaikanal Local sightseeing Kodaikanalr & Local sightseeing - Pillar Rocks, Bryant Park, Green Valley View, Kurinji Andavar Temple, Silver Cascade Falls, Guna Cave, Dolphin's Nose, Bear Shola Falls, Shenbaganur Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 3:</span> Kodaikanal to Ooty, On the way Coonoor local sightseeing - MRC Military Camp (Outside View), Dolphin's Nose, Lamb's Rock, Tea Gardens, Sims Park, Nilgiri Mountain Railway, Wax Museum, Ketti Valley View, and to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 4:</span> Ooty Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, Wax Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 5:</span> Ooty to Mysore, On the way ooty local sightseeing - Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village), Golf course, Pykara falls, Pykara lake (Boating), Mudumalai Wild Life Sanctuary Sightseeing & Proceeding to Mysore.</li>
          <li><span className="font-semibold text-slate-700">Day 6:</span> Mysore Palace, Brindavan Gardens, Chamundi Hills, Mysore Zoo, Lalita Mahal Palace, and at Mysore or back to Coimbatore.</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span></div>
          <div><span className="font-semibold text-slate-900">Note :</span> <span className="font-bold text-slate-900 text-[13px]">Same Tariff for Pick up from Mysore & ( Mysore - Ooty - Kodaikanal - Coimbatore drop ).</span></div>
        </div>
      </div>
    )
  },
  "pkg-6day-16": {
    title: "Coimbatore - Munnar - Thekkady - Kovalam - Trivandrum - Coimbatore",
    durationLabel: "/ 6 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 28800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 28800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 31150, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 40200, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 42200, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 47250, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 43490, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 51100, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1:</span> Coimbatore to Munnar & Local sightseeing Chinnar Wildlife Sanctuary, Rajamalai Wildlife Sanctuary, Power House Falls.</li>
          <li><span className="font-semibold text-slate-700">Day 2:</span> Echo Point, Elephant Lake, Rose Garden, Mattupetty Dam, Top Station, Tata Tea Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 3:</span> Munnar to Thekkady & Local Sightseeing.</li>
          <li><span className="font-semibold text-slate-700">Day 4:</span> Mangaladevi Temple, Periyar WildLife Sanctuary, Elephant Ride, Kathakali Dance Show, Chellarkovil is famous for its beautiful views of the cascading waterfalls.</li>
          <li><span className="font-semibold text-slate-700">Day 5:</span> Thakkedy to Kovalam Beach, Local Visit to some other places & Back to Hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 6:</span> Kovalam to Trivandrum local sightseeing Aruvikkara Dam, Kalari, Mahadeva Temple, Padmanabhapuram Palace & Trivandrum Drop or Back to Coimbatore.</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span></div>
        </div>
      </div>
    )
  },
  "pkg-6day-17": {
    title: "Coimbatore - Ooty - Wayanad - Coorg - Bangalore",
    durationLabel: "/ 6 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 29800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 29800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 31200, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 46100, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 46650, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 53200, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 49800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 55500, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1:</span> Coimbatore to Coonoor MRC Military Camp (Outside View), Dolphin's Nose, Lamb's Rock, Tea Gardens, Sims Park, Wax Museum, Ketti Valley View, Nilgiri Mountain Railway and to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 2:</span> Ooty Local sightseeing, Ooty Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden. and back to hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 3:</span> Ooty to Wayanad, On the way Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village). Golf course, Pykara falls, Pykara lake (Boating) & Proceeding to Wayanad. Night stay in Wayanad.</li>
          <li><span className="font-semibold text-slate-700">Day 4:</span> Wayanad Local Sightseeing - Ananthanatha Swami temple, Muthanga Wildlife Sanctuary, Banasura dam, Begur Wildlife Sanctuary, Chembra Peak, Edakkal Caves, Meenmutty Falls, Kanthapara Falls, Soochipara Falls & Proceeding to Wayanad. Night stay in Coorg.</li>
          <li><span className="font-semibold text-slate-700">Day 5:</span> Coorg Local Sightseeing - Talakaveri, Bhagamandala Temple, Raja Seat Musical Fountain, Abbey Falls, Madikeri Fort, Omakareshwara Temple, Gaddige, Dubare Elephant Camp, Nisargadhama, Golden Temple, Night stay in Coorg.</li>
          <li><span className="font-semibold text-slate-700">Day 6:</span> Coorg to Mysore, Mysore Local Mysore Local sightseeing, Mysore Palace, Brindavan Gardens, Chamundi Hills, Mysore Zoo, and proceeding to Bangalore City / Airport drop</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span></div>
        </div>
      </div>
    )
  },
  "pkg-6day-18": {
    title: "Bangalore - Mysore - Ooty - Bangalore",
    durationLabel: "/ 6 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 29800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 29800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 30800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 39800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 41800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 44800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 43800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 45800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Detailed itinerary to be updated.</span></li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span></div>
        </div>
      </div>
    )
  },
  "pkg-6day-19": {
    title: "Coimbatore - Kodaikanal - Ooty - Mysore - Bangalore",
    durationLabel: "/ 6 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 30800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 30800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 32800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-etios-ac", name: "TOYOTA ETIOS AC", price: 36900, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan-ac", name: "SEDAN AC", price: 39400, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 47100, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 48000, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 54550, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 50800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 58700, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1:</span> Coimbatore to Kodaikanal, Local sightseeing Kodaikanal Lake, Coaker's Walk.</li>
          <li><span className="font-semibold text-slate-700">Day 2:</span> Kodaikanal Local sightseeing Kodaikanalr & Local sightseeing - Pillar Rocks, Bryant Park, Green Valley View, Kurinji Andavar Temple, Silver Cascade Falls, Guna Cave, Dolphin's Nose, Bear Shola Falls, Shenbaganur Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 3:</span> Kodaikanal to Ooty, On the way Coonoor local sightseeing - MRC Military Camp (Outside View), Dolphin's Nose, Lamb's Rock, Tea Gardens, Sims Park, Nilgiri Mountain Railway, Wax Museum, Ketti Valley View, and to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 4:</span> Ooty Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, Wax Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 5:</span> Ooty to Mysore, On the way ooty local sightseeing - Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village), Golf course, Pykara falls, Pykara lake (Boating), Mudumalai Wild Life Sanctuary Sightseeing & Proceeding to Mysore.</li>
          <li><span className="font-semibold text-slate-700">Day 6:</span> Mysore Palace, Brindavan Gardens, Chamundi Hills, Mysore Zoo, Lalita Mahal Palace, and proceeding to Bangalore, (Bangalore city or Airport drop).</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span></div>
          <div className="mt-2"><span className="font-semibold text-slate-900">Note :</span> <span className="text-[13px]">Same Charges for Pick up from Bangalore & ( Mysore - Ooty - Kodaikanal - Coimbatore drop ).</span></div>
        </div>
      </div>
    )
  },
  "pkg-7day-1": {
    title: "Coimbatore - Ooty - Kodaikanal - Coimbatore",
    durationLabel: "/ 7 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 25800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 24800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 25900, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-etios-ac", name: "TOYOTA ETIOS AC", price: 31800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan-ac", name: "SEDAN AC", price: 33300, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 40800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 41800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 48100, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 49300, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1:</span> Coimbatore to Ooty, Ooty Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden.</li>
          <li><span className="font-semibold text-slate-700">Day 2:</span> Ooty to Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village), Golf course, Pykara falls, Pykara lake (Boating). Mudumalai Wild Life Sanctuary Sightseeing & back to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 3:</span> Ooty to Avalanche, Tribal Museum, Emerald Lake and back to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 4:</span> Ooty to Kodaikanal, on the way Coonoor local sightseeing Nilgiri Mountain Railway, Ketti Valley View, MRC Military Camp (Outside View), Dolphin's Nose, Lamb's Rock, Tea Gardens, Sims Park, and proceeding to Kodaikanal.</li>
          <li><span className="font-semibold text-slate-700">Day 5:</span> Kodaikanal Lake, Coaker's Walk, Pillar Rocks, Bryant Park, Green Valley View, Kurinji Andavar Temple, Silver Cascade Falls.</li>
          <li><span className="font-semibold text-slate-700">Day 6:</span> Kodaikanal Guna Cave, Berijam Lake is about 20 - 25 kms from kodaikanal inside forest area, Dolphin's Nose, Bear Shola Falls, Shenbaganur Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 7:</span> Kodaikanal to Palani to Coimbatore.</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Vehicle rent , Fuel , Driver Allowance , Parking & Toll Charges.</span></div>
        </div>
      </div>
    )
  },
  "pkg-7day-2": {
    title: "Coimbatore - Ooty - Kodaikanal - Madurai",
    durationLabel: "/ 7 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 26800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 26800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 28900, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-etios-ac", name: "TOYOTA ETIOS AC", price: 32800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan-ac", name: "SEDAN AC", price: 34800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 43300, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 45800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 50800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 52300, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1:</span> Coimbatore to Ooty, Ooty Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, Wax Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 2:</span> Ooty to Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village), Golf course, Pykara falls, Pykara lake (Boating). Mudumalai Wild Life Sanctuary Sightseeing & back to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 3:</span> Ooty to Avalanche, Tribal Museum, Emerald Lake and back to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 4:</span> Ooty to Kodaikanal - On the way local sightseeing - Ketti Valley View, MRC Military Camp (Outside View), Dolphin's Nose, Lamb's Rock, Tea Gardens, Sims Park, and proceeding to Kodaikanal.</li>
          <li><span className="font-semibold text-slate-700">Day 5:</span> Kodaikanal local sightseeing - Coakers Walk, Green Valley View, Golf Course, Pillar Rocks, Devil's Kitchen (Guna Cave - Outer View), Pine Forest, Moier Point, Shanthy Valley, Upper Lake View, Kodai City View, Kurinji Andavar Temple, Palani View, Chettiar Park, Bear Shola Falls, Bryant Park, Kodai Lake.</li>
          <li><span className="font-semibold text-slate-700">Day 6:</span> Silent Valley View, Fire Tower, Berijam Lake View, Caps Fly Valley, Berijam Lake (This lake is about 25 kms from kodaikanal inside forest area), 500 Hundred Old Tree, Dolphin's Nose, Mountain Beauty, Pambar Falls, Fairy Falls & back to Hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 7:</span> Kodaikanal to Madurai, Local Madurai Meenakashi Temple Sightseeing, and dropping at Madurai or Coimbatore.</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Vehicle rent , Fuel , Driver Allowance , Parking & Toll Charges.</span></div>
        </div>
      </div>
    )
  },
  "pkg-7day-3": {
    title: "Coimbatore - Ooty - Kodaikanal - Munnar - Coimbatore",
    durationLabel: "/ 7 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 28000, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 28000, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 29700, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-etios-ac", name: "TOYOTA ETIOS AC", price: 34450, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan-ac", name: "SEDAN AC", price: 33900, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 45400, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 48100, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 52500, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 56200, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1:</span> Coimbatore to Ooty, Ooty Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden.</li>
          <li><span className="font-semibold text-slate-700">Day 2:</span> Ooty to Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village), Golf course, Pykara falls, Pykara lake (Boating). Mudumalai Wild Life Sanctuary Sightseeing & back to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 3:</span> Ooty to Kodaikanal, on the way Coonoor local sightseeing Nilgiri Mountain Railway, Ketti Valley View, MRC Military Camp (Outside View), Dolphin's Nose, Lamb's Rock, Tea Gardens, Sims Park, and proceeding to Kodaikanal.</li>
          <li><span className="font-semibold text-slate-700">Day 4:</span> Kodaikanal Local sightseeing - Kodaikanal Lake, Coaker's Walk, Pillar Rocks, Guna Cave, Bryant Park, Green Valley View, Dolphin's Nose, Shenbaganur Museum, Kurinji Andavar Temple, Silver Cascade Falls.</li>
          <li><span className="font-semibold text-slate-700">Day 5:</span> Kodaikanl to Munnar, & local Sightseeing - Cochin Road sector local sightseeing : Ideal Park, Pothamedu View Point, Aathukadu Water Falls, Spice Garden Tour (Entrance Fee Rs 100.00 / Head), Thekkady Road sector local sightseeing : Lock Heart View, Gap road View, Power House Water Falls, Anayirangal Dam View, and back to Munnar.</li>
          <li><span className="font-semibold text-slate-700">Day 6:</span> Munnar local sightseeing - Rose Garden, Photo Point, Honey Bee Tree, Elephant Ride, Mattupetty Dam & Boating, Film Shooting Point, Echo Point, Trible Village View, Kundaladam & Boating, Top Station, and back to Munnar.</li>
          <li><span className="font-semibold text-slate-700">Day 7:</span> Munnar to Coimbatore, On the way - Tea mesuem, Green Valley View, Sandal Wood Forest, Rajamalai Wildlife Sanctuary and proceeding to Coimbatore.</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Alloancwe , Parking, Toll & Interstate Permit Charges.</span></div>
        </div>
      </div>
    )
  },
  "pkg-7day-4": {
    title: "Coimbatore - Ooty - Mysore - Bangalore",
    durationLabel: "/ 7 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI Suzuki DZIRE NON AC", price: 28800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 28800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 29950, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-etios-ac", name: "TOYOTA ETIOS AC", price: 37200, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan-ac", name: "SEDAN AC", price: 38200, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 46300, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 48650, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 51850, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 54800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1:</span> Coimbatore to Coonoor MRC Military Camp (Outside View), Dolphin's Nose, Lamb's Rock, Tea Gardens, Sims Park, Wax Museum, Ketti Valley View, Nilgiri Mountain Railway and to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 2:</span> Ooty Local sightseeing, Ooty Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, and back to hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 3:</span> Ooty to Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village), Golf course, Pykara falls, Pykara lake (Boating) & Back to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 4:</span> Ooty to Avalanche, Tribal Museum, Emerald Lake and back to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 5:</span> Ooty to Mysore onthe way Mudumalai Wildlife santuary sight seeing and proceed to Mysore. & Night stay in Mysore.</li>
          <li><span className="font-semibold text-slate-700">Day 6:</span> Mysore Local sightseeing,Mysore Palace, Brindavan Garden, Chamundi Hills, Mysore Zoo, Lalita Mahal Palace, Rail Museum, Datta Peetham, Tipu Sultan's Palace, Sri Ranga Patna, and night stay in Mysore or to move to Bangalore.</li>
          <li><span className="font-semibold text-slate-700">Day 7:</span> Bangalore local sightseeing - Tipu's Palace, Bull Temple, Lalbagh, Vidhana Soudha (Outside view), Museum, Gavi Gangadhareshwara Temple, Visvesvaraya Technological Museum, & dropping at Bangalore city or Airport.</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span></div>
          <div className="mt-2"><span className="font-semibold text-slate-900">Note :</span> <span className="text-[13px]">Same Charges for Pick up from Bangalore & ( Mysore - Ooty - Coimbatore drop ).</span></div>
        </div>
      </div>
    )
  },
  "pkg-7day-5": {
    title: "Coimbatore - Ooty - Kodaikanal - Munnar - Cochin",
    durationLabel: "/ 7 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 29800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 29800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 31150, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-etios-ac", name: "TOYOTA ETIOS AC", price: 35500, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan-ac", name: "SEDAN AC", price: 36000, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 46500, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 48800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 54300, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 57800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1:</span> Coimbatore to Ooty, Ooty Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden.</li>
          <li><span className="font-semibold text-slate-700">Day 2:</span> Ooty to Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village), Golf course, Pykara falls, Pykara lake (Boating). Mudumalai Wild Life Sanctuary Sightseeing & back to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 3:</span> Ooty to Kodaikanal, on the way Coonoor local sightseeing Nilgiri Mountain Railway, Ketti Valley View, MRC Military Camp (Outside View), Dolphin's Nose, Lamb's Rock, Tea Gardens, Sims Park, and proceeding to Kodaikanal.</li>
          <li><span className="font-semibold text-slate-700">Day 4:</span> Kodaikanal Local sightseeing - Kodaikanal Lake, Coaker's Walk, Pillar Rocks, Guna Cave, Bryant Park, Green Valley View, Dolphin's Nose, Shenbaganur Museum, Kurinji Andavar Temple, Silver Cascade Falls.</li>
          <li><span className="font-semibold text-slate-700">Day 5:</span> Kodaikanl to Munnar, & local Sightseeing - Cochin Road sector local sightseeing : Ideal Park, Pothamedu View Point, Aathukadu Water Falls, Spice Garden Tour (Entrance Fee Rs 100.00 / Head), Thekkady Road sector local sightseeing : Lock Heart View, Gap road View, Power House Water Falls, Anayirangal Dam View, and back to Munnar.</li>
          <li><span className="font-semibold text-slate-700">Day 6:</span> Munnar local sightseeing - Rose Garden, Photo Point, Honey Bee Tree, Elephant Ride, Mattupetty Dam & Boating, Film Shooting Point, Echo Point, Trible Village View, Kundaladam & Boating, Top Station, and back to Munnar.</li>
          <li><span className="font-semibold text-slate-700">Day 7:</span> Munnar to Some Local Shopping & Proceeding to Cochin Dropping.</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Alloancwe , Parking, Toll & Interstate Permit Charges.</span></div>
        </div>
      </div>
    )
  },
  "pkg-7day-6": {
    title: "Coimbatore - Ooty - Coorg - Mysore - Bangalore",
    durationLabel: "/ 7 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 31100, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 31100, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 32800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-etios-ac", name: "TOYOTA ETIOS AC", price: 40200, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan-ac", name: "SEDAN AC", price: 41800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 50800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 52550, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 56350, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 59800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1:</span> Coimbatore to Coonoor MRC Military Camp (Outside View), Dolphin's Nose, Lamb's Rock, Tea Gardens, Sims Park, Wax Museum, Ketti Valley View, Nilgiri Mountain Railway and to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 2:</span> Ooty Local sightseeing, Ooty Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, and back to hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 3:</span> Ooty to Coorg. On the way Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village), Golf course, Pykara falls, Pykara lake (Boating) & Proceeding to Coorg. Night stay in Coorg.</li>
          <li><span className="font-semibold text-slate-700">Day 4:</span> Coorg Local Sightseeing - Talakaveri, Bhagamandala Temple, Raja Seat Musical Fountain, Abbey Falls, Madikeri Fort, Omakareshwara Temple, Gaddige, Dubare Elephant Camp, Nisargadhama, Golden Temple, Night stay in Coorg.</li>
          <li><span className="font-semibold text-slate-700">Day 5:</span> Coorg Local Sightseeing - Dubare Elephant Camp, Kushalnagar Buddha Temple, Tibetan Monastery, Nisargadhama ans proceeding to Mysore. & Night stay in Mysore.</li>
          <li><span className="font-semibold text-slate-700">Day 6:</span> Mysore Local sightseeing,Mysore Palace, Brindavan Garden, Chamundi Hills, Mysore Zoo, Lalita Mahal Palace, Rail Museum, Datta Peetham, Tipu Sultan's Palace, Sri Ranga Patna, and proceeding to Bangalore.</li>
          <li><span className="font-semibold text-slate-700">Day 7:</span> Bangalore local sightseeing - Tipu's Palace, Bull Temple, Lalbagh, Vidhana Soudha (Outside view), Museum, Gavi Gangadhareshwara Temple, Visvesvaraya Technological Museum, & dropping at Bangalore city or Airport.</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span></div>
          <div className="mt-2"><span className="font-semibold text-slate-900">Note :</span> <span className="text-[13px]">Same Charges for Pick up from Bangalore & ( Mysore - Coorg - Ooty - Coimbatore drop ).</span></div>
        </div>
      </div>
    )
  },
  "pkg-7day-7": {
    title: "Coimbatore - Ooty - Kodaikanal - Munnar - Thekkdy - Alleppey - Coimbatore",
    durationLabel: "/ 7 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 31800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 31800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 33800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-etios-ac", name: "TOYOTA ETIOS AC", price: 38950, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan-ac", name: "SEDAN AC", price: 40900, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 51440, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 53600, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 58300, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 60300, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1:</span> Botanical Garden, Ooty Lake (Boat House), Rose Garden, Nilgiri Mountain Railway, Government Museum, Doddabetta Peak (Standing at an altitude of 2,623 mts), 6th & 9th Mile (Shooting Spot), Pykara Falls & Boating, Mudumalai wildlife sanctuary.</li>
          <li><span className="font-semibold text-slate-700">Day 2:</span> Ketti Valley View, Sims Park, Dolphin's Nose, Lamb's Rock , Tea Gardens.</li>
          <li><span className="font-semibold text-slate-700">Day 3:</span> Kodaikanal Lake, Coaker's Walk, Pillar Rocks, Bryant Park, Green Valley View, Kurinji Andavar Temple, Silver Cascade Falls, Guna Cave, Berijam Lake is about 20 - 25 kms from kodaikanal inside forest area, Dolphin's Nose, Bear Shola Falls, Shenbaganur Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 4:</span> Echo Point, Elephant Lake, Rose Garden, Mattupetty Dam, Chinnar Wildlife Sanctuary, Top Station, Tata Tea Museum, Rajamalai Wildlife Sanctuary, Power House Falls.</li>
          <li><span className="font-semibold text-slate-700">Day 5:</span> Mangaladevi Temple,Periyar WildLife Sanctuary,Elephant Ride,Kathakali Dance Show,Chellarkovil is famous for its beautiful views of the cascading waterfalls.</li>
          <li><span className="font-semibold text-slate-700">Day 6:</span> Alleppey House Boat.</li>
          <li><span className="font-semibold text-slate-700">Day 7:</span> Alleppey to Some Local Shopping & Proceeding to Coimbatore Dropping.</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span></div>
        </div>
      </div>
    )
  },
  "pkg-7day-8": {
    title: "Coimbatore - Munnar - Thekkdy - Alleppey - Kovalam - Coimbatore",
    durationLabel: "/ 7 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 33800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 33800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 35500, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-etios-ac", name: "TOYOTA ETIOS AC", price: 39950, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan-ac", name: "SEDAN AC", price: 41500, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 51300, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 53400, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 58100, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 60300, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1:</span> Munnar Echo Point, Elephant Lake, Rose Garden, Mattupetty Dam, Chinnar Wildlife Sanctuary, Top Station, Tata Tea Museum, Rajamalai Wildlife Sanctuary, Power House Falls.</li>
          <li><span className="font-semibold text-slate-700">Day 2:</span> Thekkady Mangaladevi Temple,Periyar WildLife Sanctuary,Elephant Ride,Kathakali Dance Show,Chellarkovil is famous for its beautiful views of the cascading waterfalls.</li>
          <li><span className="font-semibold text-slate-700">Day 3:</span> Alleppey House Boat.</li>
          <li><span className="font-semibold text-slate-700">Day 4:</span> Alleppey Beach, Ambalapuzha Sree Krishna Temple, Chavaran Bhawan, Karumadi Kuttan, Kayamkulam Lake, Krishnapuram Palace,Pandavan Rock.</li>
          <li><span className="font-semibold text-slate-700">Day 5:</span> Kovalam Beach.</li>
          <li><span className="font-semibold text-slate-700">Day 6:</span> Kanyakumari Vivekananda Rock Memorial, Vivekananda Mandapam, Guganathaswamy Temple, Kumari Amman Temple, Thiruvalluvar Statue, Mahatma Gandhi Memorial, Udayagiri Fort, Padmanabhapuram Palace.</li>
          <li><span className="font-semibold text-slate-700">Day 7:</span> Trivandrum Padmanaba Swamy Temple East fort, Kanakakunnu Palace, Kalari, Koyikkal Palace, Marine Aquarium, Napier Museum, Kuthiramalika Palace Museum, Padmanabhapuram Palace.</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span></div>
        </div>
      </div>
    )
  },
  "pkg-7day-9": {
    title: "Coimbatore - Kodaikanal - Ooty - Mysore - Bangalore",
    durationLabel: "/ 7 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 34150, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 34150, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 35200, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-etios-ac", name: "TOYOTA ETIOS AC", price: 41000, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan-ac", name: "SEDAN AC", price: 42800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 52900, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 54400, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 57300, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 60800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1:</span> Coimbatore to Kodaikanal, Local sightseeing Kodaikanal Lake, Coaker's Walk.</li>
          <li><span className="font-semibold text-slate-700">Day 2:</span> Kodaikanal Local sightseeing Kodaikanalr & Local sightseeing - Pillar Rocks, Bryant Park, Green Valley View, Kurinji Andavar Temple, Silver Cascade Falls, Guna Cave,Dolphin's Nose, Bear Shola Falls, Shenbaganur Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 3:</span> Kodaikanal to Ooty, On the way Coonoor local sightseeing - MRC Military Camp (Outside View), Dolphin's Nose, Lamb's Rock, Tea Gardens, Sims Park, Nilgiri Mountain Railway, Ketti Valley View, and to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 4:</span> Ooty Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, Wax Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 5:</span> Ooty to Mysore, On the way ooty local sightseeing - Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village), Golf course, Pykara falls, Pykara lake (Boating). Mudumalai Wild Life Sanctuary Sightseeing & Proceeding to Mysore.</li>
          <li><span className="font-semibold text-slate-700">Day 6:</span> Mysore Palace, Brindavan Gardens, Chamundi Hills, Mysore Zoo, Lalita Mahal Palace, Srirangapatna and proceeding to Bangalore.</li>
          <li><span className="font-semibold text-slate-700">Day 7:</span> Bangalore local sightseeing - Tipu's Palace, Bull Temple, Lalbagh, Vidhana Soudha (Outside view), Museum, Gavi Gangadhareshwara Temple, Visvesvaraya Technological Museum, & dropping at Bangalore city or Airport.</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Alloancwe , Parking, Toll & Interstate Permit Charges.</span></div>
          <div className="mt-2"><span className="font-semibold text-slate-900">Note :</span> <span className="text-[13px]">Same Charges for Pick up from Bangalore & ( Mysore - Ooty - Kodaikanal - Coimbatore drop ).</span></div>
        </div>
      </div>
    )
  },
  "pkg-7day-10": {
    title: "Bangalore - Mysore - Ooty - Kodaikanal - Bangalore",
    durationLabel: "/ 7 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 34980, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 34980, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 37150, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-etios-ac", name: "TOYOTA ETIOS AC", price: 45200, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan-ac", name: "SEDAN AC", price: 46900, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 46100, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 47800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 53400, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 56100, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1:</span> Bangalore Pick up - local sightseeing - Tipu's Palace, Bull Temple, Lalbagh, Vidhana Soudha (Outside view), Museum, Gavi Gangadhareshwara Temple, Visvesvaraya Technological Museum, & Night stay Bangalore hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 2:</span> Bangalore to Mysore - Local sightseeing Mysore Palace, Brindavan Gardens, Chamundi Hills, Mysore Zoo, Lalita Mahal Palace, Srirangapatna and night stay in Mysore hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 3:</span> Mysore to Ooty, On the way ooty local sightseeing - Mudumalai Wild Life Sanctuary Sightseeing Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village), Golf course, Pykara falls, Pykara lake (Boating) & Proceeding to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 4:</span> Ooty Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, Wax Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 5:</span> Ooty to Kodaikanal, On the way Coonoor local sightseeing - MRC Military Camp (Outside View), Dolphin's Nose, Lamb's Rock, Tea Gardens, Sims Park, Nilgiri Mountain Railway, Ketti Valley View, and proceeding to Kodaikanal.</li>
          <li><span className="font-semibold text-slate-700">Day 6:</span> Kodaikanal Local sightseeing Kodaikanalr & Local sightseeing - Pillar Rocks, Bryant Park, Green Valley View, Kurinji Andavar Temple, Silver Cascade Falls, Guna Cave,Dolphin's Nose, Bear Shola Falls, Shenbaganur Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 7:</span> Kodaikanal to Coimbatore / Bangalore City (or) Airport Drop.</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span></div>
        </div>
      </div>
    )
  },
  "pkg-7day-11": {
    title: "Bangalore - Mysore - Ooty - Kodaikanal - Coimbatore",
    durationLabel: "/ 7 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 35800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 35800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 37700, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-etios-ac", name: "TOYOTA ETIOS AC", price: 44150, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan-ac", name: "SEDAN AC", price: 46300, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 54800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 57800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 62850, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 64300, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1:</span> Bangalore Pick up - local sightseeing - Tipu's Palace, Bull Temple, Lalbagh, Vidhana Soudha (Outside view), Museum, Gavi Gangadhareshwara Temple, Visvesvaraya Technological Museum, & Night stay Bangalore hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 2:</span> Bangalore to Mysore - Local sightseeing Mysore Palace, Brindavan Gardens, Chamundi Hills, Mysore Zoo, Lalita Mahal Palace, Srirangapatna and night stay in Mysore hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 3:</span> Mysore to Ooty, On the way ooty local sightseeing - Mudumalai Wild Life Sanctuary Sightseeing Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village), Golf course, Pykara falls, Pykara lake (Boating) & Proceeding to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 4:</span> Ooty Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, Wax Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 5:</span> Ooty to Kodaikanal, On the way Coonoor local sightseeing - MRC Military Camp (Outside View), Dolphin's Nose, Lamb's Rock, Tea Gardens, Sims Park, Nilgiri Mountain Railway, Ketti Valley View, and proceeding to Kodaikanal.</li>
          <li><span className="font-semibold text-slate-700">Day 6:</span> Kodaikanal Local sightseeing Kodaikanalr & Local sightseeing - Pillar Rocks, Bryant Park, Green Valley View, Kurinji Andavar Temple, Silver Cascade Falls, Guna Cave,Dolphin's Nose, Bear Shola Falls, Shenbaganur Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 7:</span> Kodaikanal to Coimbatore / Bangalore City (or) Airport Drop.</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span></div>
        </div>
      </div>
    )
  },
  "pkg-8day-1": {
    title: "Coimbatore - Ooty - Kodaikanal - Coimbatore",
    durationLabel: "/ 8 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 26800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios-nonac", name: "TOYOTA ETIOS NON AC", price: 25800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-etios-ac", name: "TOYOTA ETIOS AC", price: 29800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan-ac", name: "SEDAN AC", price: 27800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 38300, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 42750, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 47150, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 48800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1:</span> Coimbatore Pick up - local sightseeing & Night stay.</li>
          <li><span className="font-semibold text-slate-700">Day 2:</span> Proceed to Ooty, local sightseeing & Night stay.</li>
          <li><span className="font-semibold text-slate-700">Day 3:</span> Ooty local sightseeing & Night stay.</li>
          <li><span className="font-semibold text-slate-700">Day 4:</span> Proceed to Kodaikanal, local sightseeing & Night stay.</li>
          <li><span className="font-semibold text-slate-700">Day 5:</span> Kodaikanal local sightseeing & Night stay.</li>
          <li><span className="font-semibold text-slate-700">Day 6:</span> Kodaikanal local sightseeing & Night stay.</li>
          <li><span className="font-semibold text-slate-700">Day 7:</span> Kodaikanal local sightseeing & Night stay.</li>
          <li><span className="font-semibold text-slate-700">Day 8:</span> Return to Coimbatore and Drop.</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span></div>
        </div>
      </div>
    )
  },
  "pkg-8day-2": {
    title: "Coimbatore - Ooty - Mysore - Bangalore",
    durationLabel: "/ 8 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 30800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios-nonac", name: "TOYOTA ETIOS NON AC", price: 30800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-etios-ac", name: "TOYOTA ETIOS AC", price: 29800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan-ac", name: "SEDAN AC", price: 31800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 46800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 49750, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 56450, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 58500, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> Coimbatore to Ooty , on the way Coonoor, MRC Military Camp (Outside View), Dolphin's Nose, Lamb's Rock, Tea Gardens, Sims Park., Night stay in Ooty Hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Ooty Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden. and back to hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Ooty to Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village), Pykara falls, Pykara lake (Boating) & Proceeding to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Ooty to Mysore, on the way Mudumalai Wild Life Sanctuary Sightseeing & Proceeding to Mysore.</li>
          <li><span className="font-semibold text-slate-700">Day 5 :</span> Mysore - Local sightseeing Mysore Palace, Brindavan Gardens, Chamundi Hills, Mysore Zoo, Lalita Mahal Palace, Srirangapatna and night stay in Mysore hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 6 :</span> Mysore to Bangalore, onthe way Tippu's Summer Palace, Gumbuz Ganjam, Nimishamba Temple, Tippu Fort, Sri RanganathaSwamy Temple and proceed to bangalore, Nightsaty in Bangalore Hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 7 :</span> Bangalore Pick up - local sightseeing - Tipu's Palace, Bull Temple, Lalbagh, Vidhana Soudha (Outside view), Museum, Gavi Gangadhareshwara Temple, Visvesvaraya Technological Museum, & Night stay Bangalore hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 8 :</span> After checkot the hotel and proceed to Railwaysation or Airport for onward journey.</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span></div>
        </div>
      </div>
    )
  },
  "pkg-8day-3": {
    title: "Coimbatore - Ooty - Munnar - Thekkady - Alleppey - Coimbatore",
    durationLabel: "/ 8 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 31800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios-nonac", name: "TOYOTA ETIOS NON AC", price: 31800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-etios-ac", name: "TOYOTA ETIOS AC", price: 31800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan-ac", name: "SEDAN AC", price: 34800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 46300, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 49150, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 54850, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 58300, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> Coimbatore to Ooty Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, Wax Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Ooty to Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village), Golf course, Pykara falls, Pykara lake (Boating), Mudumalai Wild Life Sanctuary Sightseeing & back to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Ooty to Munnar on the way Coonoor Ketti Valley View, MRC Military Camp (Outside View), Dolphin's Nose, Lamb's Rock, Tea Gardens, Sims Park & Proceeding to Munnar.</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> After Brakefast Munnar local Sightseeing - Cochin Road sector local sightseeing : Ideal Park, Pothamedu View Point, Aathukadu Water Falls, Spice Garden Tour (Entrance Fee Rs 100.00 / Head), Thekkady Road sector local sightseeing : Lock Heart View, Gap road View, Power House Water Falls, Anayirangal Dam View, and back to Munnar.</li>
          <li><span className="font-semibold text-slate-700">Day 5 :</span> Munnar local sightseeing - Rose Garden, Photo Point, Honey Bee Tree, Elephant Ride, Mattupetty Dam & Boating, Film Shooting Point, Echo Point, Trible Village View, Kundaladam & Boating, Top Station, and back to Munnar.</li>
          <li><span className="font-semibold text-slate-700">Day 6 :</span> Munnar to Thekkady, Local Sightseeing - Thekkady Lake, Periyar WildLife Sanctuary, Tiger Reserve, Elephant Ride, Kathakali Dance Show, Chellarkovil is famous for its beautiful views of the cascading waterfalls, Managala Devi temple (The temple opens only once in a year for the public during the annual chithrapournami festival.) over night stay in Thekkady hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 7 :</span> Thekkady to Alleppey, Check in House boat / Resort - Full Day in Back Water, Over Night Stay House Boat / Resort.</li>
          <li><span className="font-semibold text-slate-700">Day 8 :</span> From Alleppey to Cochin / Coimbatore Drop.</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span></div>
        </div>
      </div>
    )
  },
  "pkg-8day-4": {
    title: "Coimbatore - Ooty - Kodaikanal - Munnar - Alleppey - Coimbatore",
    durationLabel: "/ 8 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 33400, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios-nonac", name: "TOYOTA ETIOS NON AC", price: 33400, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-etios-ac", name: "TOYOTA ETIOS AC", price: 34700, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan-ac", name: "SEDAN AC", price: 36700, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 50300, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 52400, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 58450, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 62300, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> Coimbatore to Ooty Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, Wax Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Ooty to Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village), Golf course, Pykara falls, Pykara lake (Boating), Mudumalai Wild Life Sanctuary Sightseeing & back to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Ooty to Coonoor Ketti Valley View, MRC Military Camp (Outside View), Dolphin's Nose, Lamb's Rock, Tea Gardens, Sims Park & Proceeding to Kodaikanal.</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> After Brakefast Kodaikanal Local Sightseeing Coaker's Walk, Pillar Rocks, Bryant Park, Green Valley View, Kurinji Andavar Temple, Silver Cascade Falls, Guna Cave, Berijam Lake is about 20 - 25 kms from kodaikanal inside forest area, Dolphin's Nose, Bear Shola Falls, and back to Hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 5 :</span> Kodaikanl to Munnar, Check in the Hotel & local Sightseeing - Cochin Road sector local sightseeing : Ideal Park, Pothamedu View Point, Aathukadu Water Falls, Spice Garden Tour (Entrance Fee Rs 100.00 / Head), Thekkady Road sector local sightseeing : Lock Heart View, Gap road View, Power House Water Falls, Anayirangal Dam View, and back to Munnar.</li>
          <li><span className="font-semibold text-slate-700">Day 6 :</span> Munnar local sightseeing - Rose Garden, Photo Point, Honey Bee Tree, Elephant Ride, Mattupetty Dam & Boating, Film Shooting Point, Echo Point, Trible Village View, Kundaladam & Boating, Top Station, and back to Munnar.</li>
          <li><span className="font-semibold text-slate-700">Day 7 :</span> Munnar to Alleppey, Check in House boat / Resort - Full Day in Back Water, Over Night Stay House Boat / Resort.</li>
          <li><span className="font-semibold text-slate-700">Day 8 :</span> From Alleppey to Cochin / Coimbatore Drop.</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span></div>
        </div>
      </div>
    )
  },
  "pkg-8day-5": {
    title: "Coimbatore - Ooty - Kodaikanal - Munnar - Alleppey - Kovalam - Cochin - Coimbatore",
    durationLabel: "/ 8 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 35800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios-nonac", name: "TOYOTA ETIOS NON AC", price: 35800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-etios-ac", name: "TOYOTA ETIOS AC", price: 35800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan-ac", name: "SEDAN AC", price: 37800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 54300, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 56400, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 62850, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 65800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> Coimbatore to Ooty. After checkin the hotel, Move to Local sightseeing Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, Night sstay in hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Ooty to Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village), Golf course, Pykara falls, Pykara lake (Boating), Mudumalai Wild Life Sanctuary Sightseeing & back to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Ooty to Kodaikanal. Coaker's Walk, Pillar Rocks, Bryant Park, Green Valley View, Kurinji Andavar Temple, Silver Cascade Falls, Guna Cave, Dolphin's Nose, and back to hotel over nightstay in kodai hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Kodaikanl to Munnar, Check in the Hotel & local Sightseeing - Cochin Road sector local sightseeing : Ideal Park, Pothamedu View Point, Aathukadu Water Falls, Spice Garden Tour (Entrance Fee Rs 100.00 / Head), ( If Time permits) Thekkady Road sector local sightseeing : Lock Heart View, Gap road View, Power House Water Falls, Anayirangal Dam View, and back to Munnar.</li>
          <li><span className="font-semibold text-slate-700">Day 5 :</span> Munnar local sightseeing - Rose Garden, Photo Point, Honey Bee Tree, Elephant Ride, Mattupetty Dam & Boating, Film Shooting Point, Echo Point, Trible Village View, Kundaladam & Boating, Top Station, and back to Munnar.</li>
          <li><span className="font-semibold text-slate-700">Day 6 :</span> Munnar to Alleppey, Check in House boat / Resort - Full Day in Back Water, Over Night Stay House Boat / Resort.</li>
          <li><span className="font-semibold text-slate-700">Day 7 :</span> After breakfast proceed to Kovalam check into hotel Visit Kovalam Beach , Padmanabhapuram Temple of Trivandram , Shopping . Overnight stay at Kovlam.</li>
          <li><span className="font-semibold text-slate-700">Day 8 :</span> After breakfast proceed to Trivandrum Airport / Cochin / Coimbatore for final Drop.</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span></div>
        </div>
      </div>
    )
  },
  "pkg-8day-6": {
    title: "Coimbatore - Ooty - Munnar - Alleppey - Kovalam - Kanyakumari - Trivandrum",
    durationLabel: "/ 8 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 36800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios-nonac", name: "TOYOTA ETIOS NON AC", price: 36800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-etios-ac", name: "TOYOTA ETIOS AC", price: 37500, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan-ac", name: "SEDAN AC", price: 39900, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 54300, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 56950, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 63700, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 68800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> Coimbatore to Ooty Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, Wax Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Ooty to Pine Forest, Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village), Golf course, Pykara falls, Pykara lake (Boating), Mudumalai Wild Life Sanctuary Sightseeing & back to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Ooty to Coonoor Ketti Valley View, MRC Military Camp (Outside View), Dolphin's Nose, Lamb's Rock, Tea Gardens, Sims Park & Proceeding to Munnar.</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Munnar & Local sightseeing Chinnar Wildlife Sanctuary, Rajamalai Wildlife Sanctuary, Power House Falls, Echo Point, Elephant Lake, Rose Garden, Mattupetty Dam, Top Station, Tata Tea Museum, & Back to Hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 5 :</span> Munnar to Alleppey House Boat.</li>
          <li><span className="font-semibold text-slate-700">Day 6 :</span> Alleppey to Kovalam Beach & Local Visit / Drop at Kovalam Resort.</li>
          <li><span className="font-semibold text-slate-700">Day 7 :</span> Kovalam to Kanyakumari Local Sightseeing - Vivekananda Rock Memorial, Vivekananda Mandapam, Guganathaswamy Temple, Kumari Amman Temple, Thiruvalluvar Statue, Mahatma Gandhi Memorial & Back to Kovalam Resort.</li>
          <li><span className="font-semibold text-slate-700">Day 8 :</span> Kovalam to Trivandrum local Sightseeing / Drop to Trivandrum or Coimbatore.</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span></div>
        </div>
      </div>
    )
  },
  "pkg-8day-7": {
    title: "Bangalore - Mysore - Coorg - Ooty - Coimbatore",
    durationLabel: "/ 8 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 37800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios-nonac", name: "TOYOTA ETIOS NON AC", price: 37800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-etios-ac", name: "TOYOTA ETIOS AC", price: 38300, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan-ac", name: "SEDAN AC", price: 41050, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 53300, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 56600, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 64050, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 68800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> Bangalore Pick up - local sightseeing & Night stay.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Bangalore to Mysore - Local sightseeing & Night stay.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Mysore to Coorg - Local sightseeing & Night stay.</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Coorg local sightseeing - Dubare Elephant Camp, Abbey Falls, Raja's Seat & Night stay.</li>
          <li><span className="font-semibold text-slate-700">Day 5 :</span> Coorg to Ooty - Check in hotel & Night stay.</li>
          <li><span className="font-semibold text-slate-700">Day 6 :</span> Ooty local sightseeing - Botanical Garden, Rose Garden, Ooty Lake & Night stay.</li>
          <li><span className="font-semibold text-slate-700">Day 7 :</span> Ooty to Coonoor local sightseeing & return to Ooty for Night stay.</li>
          <li><span className="font-semibold text-slate-700">Day 8 :</span> Proceed to Coimbatore for final Drop.</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span></div>
        </div>
      </div>
    )
  },
  "pkg-8day-8": {
    title: "Bangalore - Mysore - Ooty - Kodaikanal - Coimbatore",
    durationLabel: "/ 8 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 39800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios-nonac", name: "TOYOTA ETIOS NON AC", price: 39800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-etios-ac", name: "TOYOTA ETIOS AC", price: 39300, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan-ac", name: "SEDAN AC", price: 41800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 56500, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 58900, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 67100, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 69900, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ],
    tripPlan: (
      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Day 1 :</span> Bangalore Pick up - local sightseeing - Tipu's Palace, Bull Temple, Lalbagh, Vidhana Soudha (Outside view), Museum, Gavi Gangadhareshwara Temple, Visvesvaraya Technological Museum, & Night stay Bangalore hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 2 :</span> Bangalore to Mysore - Local sightseeing Mysore Palace, Brindavan Gardens, Chamundi Hills, Mysore Zoo, Lalita Mahal Palace, Srirangapatna and night stay in Mysore hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 3 :</span> Mysore to Ooty, On the way ooty local sightseeing - Mudumalai Wild Life Sanctuary Sightseeing Kamarajar Dam, 6th Mile, 9th Mile Cine shooting point, Toda settlements (Tribal Village), Pykara falls, Pykara lake (Boating) & Proceeding to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 4 :</span> Ooty Centenary Rose Garden, Lake(Boathouse), Thread Garden, Children Park, Government Museum, Dodabetta Peak, Tea Factory, Botanical Garden, Wax Museum.</li>
          <li><span className="font-semibold text-slate-700">Day 5 :</span> Ooty to Ketti Valley View, MRC Military Camp (Outside View), Dolphin's Nose, Lamb's Rock, Tea Gardens, Sims Park, Nilgiri Mountain Railway and back to Ooty.</li>
          <li><span className="font-semibold text-slate-700">Day 6 :</span> Ooty to Kodaikanal - 275 kms minimum 6 hrs journey via Palani. Check in the hotel and move to Kodaikanal Lake and back to Hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 7 :</span> After Brakefast Kodaikanal Local Sightseeing Coaker's Walk, Pillar Rocks, Bryant Park, Green Valley View, Kurinji Andavar Temple, Silver Cascade Falls, Guna Cave, Berijam Lake is about 20 - 25 kms from kodaikanal inside forest area, Dolphin's Nose, Bear Shola Falls, and back to Hotel.</li>
          <li><span className="font-semibold text-slate-700">Day 8 :</span> Kodaikanal to Coimbatore City (or) Airport Drop.</li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span></div>
        </div>
      </div>
    )
  }
};

export default function PackageDetailSection({ packageId, onBookNow }: PackageDetailSectionProps) {
  const [tripPlanOpen, setTripPlanOpen] = useState(true);
  const [includedOpen, setIncludedOpen] = useState(true);

  // Fallback to black thunder if package not found (or for UI demo purposes)
  const data = PACKAGE_DATA[packageId] || PACKAGE_DATA["pkg-1day-black-thunder"];

  return (
    <section className="bg-slate-50 py-16 sm:py-24 min-h-screen" id="package-detail">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Text */}
        <div className="flex flex-col items-center text-center mb-12 space-y-3">
          <h2 className="font-sans text-2xl sm:text-4xl font-bold tracking-tight text-slate-900">
            {data.title}
          </h2>
        </div>

        {/* Cars Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-8 mt-8">
          {data.cars.map((car: any) => (
            <div
              key={car.id}
              className="group flex flex-col overflow-hidden rounded-3xl bg-white transition-all duration-500 border border-slate-100 hover:border-green-100 hover:shadow-[0_20px_40px_-15px_rgba(37,99,235,0.15)] hover:-translate-y-2"
            >
              {/* Image Section */}
              <div className="relative h-56 bg-white p-4 flex items-center justify-center border-b border-slate-100 rounded-t-3xl">
                <img
                  src={car.image}
                  alt={car.name}
                  className="max-h-full w-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                
                {/* Car Icon Badge */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-1.5 rounded-full shadow-sm">
                  <Car className="h-4 w-4 text-slate-900" />
                </div>

                {/* Rating Badge */}
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-[11px] font-bold text-slate-800 shadow-md border border-slate-100 z-10 whitespace-nowrap group-hover:-translate-y-1 transition-transform duration-300">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span>4.6 <span className="font-normal text-slate-500">(181 reviews)</span></span>
                </div>
              </div>

              {/* Content Body */}
              <div className="flex flex-1 flex-col p-6 pt-10 space-y-4">
                
                {/* Title */}
                <div className="space-y-1.5 text-center sm:text-left">
                  <h3 className="font-sans text-lg font-bold text-slate-900 line-clamp-2">
                    {car.name}
                  </h3>
                  <div className="flex items-start justify-center sm:justify-start gap-1.5 text-xs text-slate-500 font-medium">
                    <MapPin className="h-4 w-4 text-slate-300 shrink-0 mt-0.5" />
                    <span className="leading-snug">{data.title}</span>
                  </div>
                </div>

                <div className="h-px w-full bg-slate-100 my-3" />

                {/* Specifications Grid */}
                <div className="grid grid-cols-2 gap-y-4 gap-x-2 text-[13px] text-slate-700 font-sans font-medium">
                  
                  <div className="flex items-center gap-2">
                    <div className="p-1 rounded-full bg-slate-50"><Settings className="h-4 w-4 text-slate-400 opacity-70" /></div>
                    <span>{car.miles}</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <div className="p-1 rounded-full bg-slate-50"><Settings className="h-4 w-4 text-slate-400" /></div>
                    <span>{car.transmission}</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <div className="p-1 rounded-full bg-slate-50"><Fuel className="h-4 w-4 text-slate-400" /></div>
                    <span>{car.fuel}</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <div className="p-1 rounded-full bg-slate-50"><Users className="h-4 w-4 text-slate-400" /></div>
                    <span>{car.seats}</span>
                  </div>
                  
                </div>

                <div className="flex-1" />

                {/* Footer Section */}
                <div className="pt-4 mt-2 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="font-sans text-xl font-bold text-slate-900">
                      ₹ {car.price.toFixed(2)}
                    </span>
                    <span className="text-[12px] text-slate-500 font-medium">
                      {data.durationLabel || "/ 1 day"}
                    </span>
                  </div>
                  <button
                    onClick={() => onBookNow({ type: "package-car", name: car.name, id: car.id , price: car.price })}
                    className="rounded-full bg-slate-900 px-6 py-2.5 text-[12px] font-bold text-white transition-all duration-300 hover:bg-green-600 hover:shadow-[0_8px_20px_-6px_rgba(37,99,235,0.5)] hover:-translate-y-0.5"
                  >
                    Book Now
                  </button>
                </div>
                
              </div>
            </div>
          ))}
        </div>

        {/* Info Accordions */}
        <div className="mt-16 max-w-4xl space-y-4 mx-auto">
          
          {/* Trip Plan Information */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
            <button 
              className="w-full flex items-center justify-between p-6 text-left"
              onClick={() => setTripPlanOpen(!tripPlanOpen)}
            >
              <h3 className="font-sans text-lg font-bold text-slate-900">Trip Plan Information</h3>
              {tripPlanOpen ? <ChevronUp className="h-5 w-5 text-slate-500" /> : <ChevronDown className="h-5 w-5 text-slate-500" />}
            </button>
            
            {tripPlanOpen && data.tripPlan}
          </div>

          {/* Included in the price */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
            <button 
              className="w-full flex items-center justify-between p-6 text-left"
              onClick={() => setIncludedOpen(!includedOpen)}
            >
              <h3 className="font-sans text-lg font-bold text-slate-900">Included in the price</h3>
              {includedOpen ? <ChevronUp className="h-5 w-5 text-slate-500" /> : <ChevronDown className="h-5 w-5 text-slate-500" />}
            </button>
            
            {includedOpen && (
              <div className="px-6 pb-6 pt-2 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed pl-10">
                Free cancellation up to 48 hours before pick-up
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
