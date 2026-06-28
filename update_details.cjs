const fs = require('fs');
const filePath = 'd:/Own prjct/kavya-tours/src/components/PackageDetailSection.tsx';
let content = fs.readFileSync(filePath, 'utf8');

const packages = [
  { id: "pkg-6day-1", name: "Coimbatore - Ooty - Coimbatore", price: 18900.00 },
  { id: "pkg-6day-2", name: "Coimbatore - Ooty - Kodaikanal - Coimbatore", price: 21800.00 },
  { id: "pkg-6day-3", name: "Coimbatore - Ooty - Munnar - Coimbatore", price: 22800.00 },
  { id: "pkg-6day-4", name: "Coimbatore - Kodaikanal - Munnar - Coimbatore", price: 22800.00 },
  { id: "pkg-6day-5", name: "Coimbatore - Ooty - Kodaikanal - Madurai", price: 23800.00 },
  { id: "pkg-6day-6", name: "Coimbatore - Munnar - Thekkady - Kumarakom - Cochin - Coimbatore", price: 24950.00 },
  { id: "pkg-6day-7", name: "Coimbatore - Munnar - Thekkady - Alleppey - Cochin - Coimbatore", price: 25200.00 },
  { id: "pkg-6day-8", name: "Coimbatore - Ooty - Coorg - Mysore - Coimbatore", price: 25400.00 },
  { id: "pkg-6day-9", name: "Coimbatore - Ooty - Kodaikanal - Munnar - Coimbatore", price: 25800.00 },
  { id: "pkg-6day-10", name: "Coimbatore - Ooty - Mysore - Bangalore", price: 25800.00 },
  { id: "pkg-6day-11", name: "Coimbatore - Ooty - Wayanad - Coorg - Coimbatore", price: 25800.00 },
  { id: "pkg-6day-12", name: "Coimbatore - Kodaikanal - Munnar - Thekkady - Alleppey - Cochin - Coimbatore", price: 25800.00 },
  { id: "pkg-6day-13", name: "Bangalore - Mysore - Ooty - Coimbatore", price: 26800.00 },
  { id: "pkg-6day-14", name: "Coimbatore - Ooty - Coorg - Mysore - Bangalore", price: 28100.00 },
  { id: "pkg-6day-15", name: "Coimbatore - Kodaikanal - Ooty - Mysore - Coimbatore", price: 28100.00 },
  { id: "pkg-6day-16", name: "Coimbatore - Munnar - Thekkady - Kovalam - Trivandrum - Coimbatore", price: 28800.00 },
  { id: "pkg-6day-17", name: "Coimbatore - Ooty - Wayanad - Coorg - Bangalore", price: 29800.00 },
  { id: "pkg-6day-18", name: "Bangalore - Mysore - Ooty - Bangalore", price: 29800.00 },
  { id: "pkg-6day-19", name: "Coimbatore - Kodaikanal - Ooty - Mysore - Bangalore", price: 30800.00 }
];

let addedContent = packages.map(p => `
  "${p.id}": {
    title: "${p.name}",
    durationLabel: "/ 6 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: ${p.price}, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: ${p.price}, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: ${p.price + 1000}, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: ${p.price + 10000}, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: ${p.price + 12000}, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: ${p.price + 15000}, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: ${p.price + 14000}, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: ${p.price + 16000}, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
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
  }`).join(",");

// insert after pkg-5day-22
const insertIndex = content.lastIndexOf("pkg-5day-22");
const endOfObj = content.indexOf("};", insertIndex);
if (endOfObj !== -1) {
  content = content.slice(0, endOfObj) + "," + addedContent + "\n" + content.slice(endOfObj);
  fs.writeFileSync(filePath, content);
  console.log("Updated PackageDetailSection.tsx");
}
