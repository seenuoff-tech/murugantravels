const fs = require('fs');
const filePath = 'd:/Own prjct/kavya-tours/src/data/packages.ts';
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

const newPkgs = packages.map(p => `  {
    id: "${p.id}",
    name: "${p.name}",
    duration: "6 Days & 5 Nights",
    price: ${p.price},
    originalPrice: ${p.price + 5000},
    rating: 5.0,
    reviewsCount: 100,
    description: "Enjoy a memorable 6-day tour package across scenic destinations with comfortable rides and expert guides.",
    category: "6 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Customizable Itinerary", "A/C vehicle with expert driver", "Comfortable accommodations", "Local sightseeing included"]
  }`).join(",\n");

const insertionMarker = "// 6 Day Tour Packages\n";
const index = content.indexOf(insertionMarker);
if (index !== -1) {
  const endMarker = "  // 7 Day Tour Packages";
  const endIndex = content.indexOf(endMarker);
  
  if (endIndex !== -1) {
     const before = content.slice(0, index);
     const after = content.slice(endIndex);
     
     const newContent = before + insertionMarker + newPkgs + ",\n\n" + after;
     fs.writeFileSync(filePath, newContent, 'utf8');
     console.log("Successfully updated 6 day packages");
  } else {
     console.log("Could not find end marker");
  }
} else {
  console.log("Could not find insertion marker");
}
