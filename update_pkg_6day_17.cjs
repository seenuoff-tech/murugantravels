const fs = require('fs');
const filePath = 'd:/Own prjct/kavya-tours/src/components/PackageDetailSection.tsx';
let content = fs.readFileSync(filePath, 'utf8');

// Fix 16
const searchString16 = `  "pkg-6day-16": {
    title: "Coimbatore - Munnar - Thekkady - Kovalam - Trivandrum - Coimbatore",
    durationLabel: "/ 6 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 28800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 28800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 29800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 38800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 40800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 43800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 42800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 44800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ]`;

const replacementString16 = `  "pkg-6day-16": {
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
    ]`;

if (content.includes(searchString16)) {
  content = content.replace(searchString16, replacementString16);
  console.log("Fixed pkg-6day-16");
} else {
  console.log("Could not find searchString16");
}

const searchString17 = `  "pkg-6day-17": {
    title: "Coimbatore - Ooty - Wayanad - Coorg - Bangalore",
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
    ]`;

const replacementString17 = `  "pkg-6day-17": {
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
    ]`;

if (content.includes(searchString17)) {
  content = content.replace(searchString17, replacementString17);
  console.log("Updated pkg-6day-17 cars");
} else {
  console.log("Could not find searchString17");
}

const parts = content.split('"pkg-6day-17": {');
if (parts.length > 1) {
  const tripPlanSearch = `      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
        <ul className="list-disc pl-5 space-y-2 marker:text-slate-400">
          <li><span className="font-semibold text-slate-700">Detailed itinerary to be updated.</span></li>
        </ul>
        <div className="pt-4 space-y-2">
          <div><span className="font-semibold text-slate-900">Cost Including :</span> <span className="font-bold text-slate-900 text-[13px]">Cab Rent , Fuel , Driver Allowance , Parking, Toll & Interstate Permit Charges.</span></div>
        </div>
      </div>`;
      
  const tripPlanReplacement = `      <div className="px-6 pb-6 pt-6 border-t border-slate-100 text-[13px] sm:text-sm text-slate-600 font-sans leading-relaxed space-y-4">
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
      </div>`;

  parts[1] = parts[1].replace(tripPlanSearch, tripPlanReplacement);
  content = parts.join('"pkg-6day-17": {');
}

fs.writeFileSync(filePath, content);
console.log("Updated pkg-6day-17 itinerary");
