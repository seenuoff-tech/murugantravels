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
  
  let newContent = content.replace(/className="relative (h-56|h-48) overflow-hidden /g, 'className="relative $1 ');
  
  if(content !== newContent) {
    fs.writeFileSync(p, newContent);
    console.log('Removed overflow-hidden in ' + f);
  } else {
    console.log('Not found in ' + f);
  }
});
