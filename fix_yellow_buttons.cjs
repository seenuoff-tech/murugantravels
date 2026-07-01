const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

function walkDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      walkDir(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      fixYellowButtons(fullPath);
    }
  }
}

function fixYellowButtons(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let changed = false;

  // Fix buttons that have both text-slate-900 and text-white
  if (content.includes('text-slate-900') && content.includes('text-white')) {
    // A quick hack for the previous script's bug
    content = content.replace(/text-slate-900([^"']+)text-white/g, 'text-slate-900$1');
    changed = true;
  }

  // Find any remaining "Book Now" buttons that might have been missed (e.g. they use bg-[#F3F4F6] or bg-slate-100)
  // Let's use a regex to match the button tag and its contents.
  const btnRegex = /<button([^>]*)>([^<]*?(?:Book Now|Reserve Now)[^<]*?)<\/button>/g;
  
  content = content.replace(btnRegex, (match, attrs, text) => {
    if (attrs.includes('className=')) {
      let newAttrs = attrs.replace(/className=(["'])([^"']*)(["'])/, (clsMatch, q1, cls, q2) => {
        
        // Skip if already pure yellow
        if (cls.includes('bg-yellow-400') && !cls.includes('bg-[#F3F4F6]')) {
           return clsMatch;
        }

        let newCls = cls.split(' ').filter(c => 
          !c.startsWith('bg-') && 
          !c.startsWith('hover:bg-') && 
          !c.startsWith('text-white') &&
          !c.startsWith('text-slate-') &&
          !c.startsWith('from-') &&
          !c.startsWith('to-') &&
          !c.startsWith('hover:from-') &&
          !c.startsWith('hover:to-')
        ).join(' ');
        
        newCls = 'bg-yellow-400 hover:bg-yellow-500 text-slate-900 ' + newCls;
        
        // Re-add text size if it was lost
        if (cls.includes('text-xs')) newCls += ' text-xs';
        if (cls.includes('text-sm')) newCls += ' text-sm';
        
        return `className=${q1}${newCls.replace(/\s+/g, ' ').trim()}${q2}`;
      });
      if (newAttrs !== attrs) {
        changed = true;
      }
      return `<button${newAttrs}>${text}</button>`;
    }
    return match;
  });

  if (changed) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated yellow buttons in ${filePath}`);
  }
}

walkDir(srcDir);
console.log('Done fixing yellow buttons.');
