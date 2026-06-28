const fs = require('fs');
const files = [
  'DropKmSection.tsx', 
  'DropLocalSection.tsx', 
  'DropOutstationSection.tsx', 
  'LocalTripSection.tsx', 
  'OutstationDaySection.tsx', 
  'OutstationKmSection.tsx'
];

const search = `{/* Rating Badge */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-slate-800 shadow-md border border-slate-100">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span>4.6</span>
                  <span className="font-normal text-slate-500">(181 reviews)</span>
                </div>`;

const replace = `{/* Rating Badge */}
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-[11px] font-bold text-slate-800 shadow-md border border-slate-100 z-10 whitespace-nowrap">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span>4.6 <span className="font-normal text-slate-500">(181 reviews)</span></span>
                </div>`;

files.forEach(f => {
  const p = 'src/components/' + f;
  let content = fs.readFileSync(p, 'utf8');
  
  // Handle different newline encodings
  const searchCRLF = search.replace(/\n/g, '\r\n');
  const replaceCRLF = replace.replace(/\n/g, '\r\n');
  
  if(content.includes(search)) {
    fs.writeFileSync(p, content.replace(search, replace));
    console.log('Replaced (LF) in ' + f);
  } else if (content.includes(searchCRLF)) {
    fs.writeFileSync(p, content.replace(searchCRLF, replaceCRLF));
    console.log('Replaced (CRLF) in ' + f);
  } else {
    console.log('Not found in ' + f);
  }
});
