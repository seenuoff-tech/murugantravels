const fs = require('fs');
const files = [
  'DropKmSection.tsx', 
  'DropLocalSection.tsx', 
  'DropOutstationSection.tsx', 
  'LocalTripSection.tsx', 
  'OutstationDaySection.tsx', 
  'OutstationKmSection.tsx',
  'PackageDetailSection.tsx'
];

files.forEach(f => {
  const p = 'src/components/' + f;
  let content = fs.readFileSync(p, 'utf8');
  let originalContent = content;
  
  // 1. Update Card Wrapper
  // Before: className="group flex flex-col overflow-hidden rounded-2xl bg-white transition-all duration-300 border border-slate-200 hover:border-slate-300 hover:shadow-lg"
  content = content.replace(/className="group flex flex-col overflow-hidden (rounded-[^\s]+) bg-white transition-all duration-300 border border-slate-\d+ hover:[^"]+"/g, 
    'className="group flex flex-col overflow-hidden $1 bg-white transition-all duration-500 border border-slate-100 hover:border-blue-100 hover:shadow-[0_20px_40px_-15px_rgba(37,99,235,0.15)] hover:-translate-y-2"');

  // 2. Update Image Scale
  content = content.replace(/group-hover:scale-105/g, 'group-hover:scale-110');
  
  // 3. Update Book Now Button
  // Before: rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 px-6 py-2.5 text-[12px] font-bold text-slate-800 transition-colors
  // Sometimes missing border border-slate-200.
  content = content.replace(/rounded-full bg-slate-100 hover:bg-slate-200 (?:border border-slate-200 )?px-6 py-2\.5 text-\[12px\] font-bold text-slate-800 transition-colors/g,
    'rounded-full bg-slate-900 px-6 py-2.5 text-[12px] font-bold text-white transition-all duration-300 hover:bg-blue-600 hover:shadow-[0_8px_20px_-6px_rgba(37,99,235,0.5)] hover:-translate-y-0.5');

  // 4. Update the Rating Badge for bounce animation
  content = content.replace(/z-10 whitespace-nowrap/g, 'z-10 whitespace-nowrap group-hover:-translate-y-1 transition-transform duration-300');
  
  if(content !== originalContent) {
    fs.writeFileSync(p, content);
    console.log('Updated UI in ' + f);
  } else {
    console.log('No changes needed in ' + f);
  }
});
