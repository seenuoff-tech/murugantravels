const fs = require('fs');
const filePath = 'd:/Own prjct/kavya-tours/src/components/PackageDetailSection.tsx';
let content = fs.readFileSync(filePath, 'utf8');

const searchString = `  "pkg-6day-18": {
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
    ]`;

const replacementString = `  "pkg-6day-18": {
    title: "Bangalore - Mysore - Ooty - Bangalore",
    durationLabel: "/ 6 day",
    cars: [
      { id: "pd-dzire", name: "MARUTI SUZUKI DZIRE NON AC", price: 29800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: dzireImg },
      { id: "pd-etios", name: "TOYOTA ETIOS NON AC", price: 29800, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: etiosImg },
      { id: "pd-sedan", name: "SEDAN NON AC", price: 31250, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "4 + 1 seats", image: sedanImg },
      { id: "pd-innova", name: "TOYOTA INNOVA AC", price: 36300, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: innovaImg },
      { id: "pd-crysta", name: "TOYOTA CRYSTA AC", price: 37600, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-12", name: "TRAVELLER 12 SEATER", price: 45850, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller12Img },
      { id: "pd-hycross", name: "TOYOTA HYCROSS", price: 41200, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "7 + 1 seats", image: crystaImg },
      { id: "pd-traveller-10", name: "TRAVELLER 10 SEATER", price: 48900, miles: "25,100 miles", transmission: "Manual", fuel: "Diesel", seats: "12 + 1 seats", image: traveller10Img }
    ]`;

if (content.includes(searchString)) {
  content = content.replace(searchString, replacementString);
  fs.writeFileSync(filePath, content);
  console.log("Updated pkg-6day-18");
} else {
  console.log("Could not find searchString");
}
