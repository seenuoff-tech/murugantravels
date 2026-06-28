const fs = require('fs');
const filePath = 'd:/Own prjct/kavya-tours/src/components/PackageDetailSection.tsx';
let content = fs.readFileSync(filePath, 'utf8');

const searchString = `  "pkg-6day-13": {
    title: "Bangalore - Mysore - Ooty - Coimbatore",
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

const replacementString = `  "pkg-6day-13": {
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
    ]`;

if (content.includes(searchString)) {
  content = content.replace(searchString, replacementString);
} else {
  // If searchString exactly doesn't match due to formatting, log error and exit.
  console.log("Could not find the target string for pkg-6day-13");
}

const parts = content.split('"pkg-6day-13": {');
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
      </div>`;

  parts[1] = parts[1].replace(tripPlanSearch, tripPlanReplacement);
  content = parts.join('"pkg-6day-13": {');
}

fs.writeFileSync(filePath, content);
console.log("Updated pkg-6day-13");
