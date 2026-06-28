const fs = require('fs');
const filePath = 'd:/Own prjct/kavya-tours/src/components/PackageDetailSection.tsx';
let content = fs.readFileSync(filePath, 'utf8');

const searchString = `  "pkg-6day-5": {
    title: "Coimbatore - Ooty - Kodaikanal - Madurai",
    durationLabel: "/ 6 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 23800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 23800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 24800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 33800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 35800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 38800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 37800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 39800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ]`;

const replacementString = `  "pkg-6day-5": {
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
    ]`;

content = content.replace(searchString, replacementString);

const parts = content.split('"pkg-6day-5": {');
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
      </div>`;

  parts[1] = parts[1].replace(tripPlanSearch, tripPlanReplacement);
  content = parts.join('"pkg-6day-5": {');
}

fs.writeFileSync(filePath, content);
console.log("Updated pkg-6day-5");
