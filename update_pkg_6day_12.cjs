const fs = require('fs');
const filePath = 'd:/Own prjct/kavya-tours/src/components/PackageDetailSection.tsx';
let content = fs.readFileSync(filePath, 'utf8');

const searchString = `  "pkg-6day-12": {
    title: "Coimbatore - Kodaikanal - Munnar - Thekkady - Alleppey - Cochin - Coimbatore",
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

const replacementString = `  "pkg-6day-12": {
    title: "Coimbatore - Kodaikanal - Munnar - Thekkady - Alleppey - Cochin - Coimbatore",
    durationLabel: "/ 6 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 25800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 25800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 24700, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 39800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 42000, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 47050, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 43650, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 51100, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ]`;

content = content.replace(searchString, replacementString);

const parts = content.split('"pkg-6day-12": {');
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
      </div>`;

  parts[1] = parts[1].replace(tripPlanSearch, tripPlanReplacement);
  content = parts.join('"pkg-6day-12": {');
}

fs.writeFileSync(filePath, content);
console.log("Updated pkg-6day-12");
