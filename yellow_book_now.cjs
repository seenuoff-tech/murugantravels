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
      replaceBookNowColor(fullPath);
    }
  }
}

function replaceBookNowColor(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let changed = false;

  // We want to find buttons containing "Book Now".
  // A button might span multiple lines.
  // We can use a regex to match the entire button tag.
  const btnRegex = /<button([^>]*)>(\s*Book Now\s*)<\/button>/gs;
  
  content = content.replace(btnRegex, (match, p1, p2) => {
    // p1 contains the attributes, including className
    if (p1.includes('className=')) {
      let newP1 = p1.replace(/className=(["'])([^"']*)(["'])/, (clsMatch, q1, cls, q2) => {
        // Remove existing background, text, and hover colors
        let newCls = cls.split(' ').filter(c => 
          !c.startsWith('bg-') && 
          !c.startsWith('hover:bg-') && 
          !c.startsWith('text-') &&
          !c.startsWith('hover:text-') &&
          !c.startsWith('from-') &&
          !c.startsWith('to-') &&
          !c.startsWith('hover:from-') &&
          !c.startsWith('hover:to-')
        ).join(' ');
        
        // Add yellow styling
        newCls = 'bg-yellow-400 hover:bg-yellow-500 text-slate-900 ' + newCls;
        
        // Ensure text layout properties are preserved if they were removed (e.g. text-xs)
        if (cls.includes('text-xs')) newCls += ' text-xs';
        if (cls.includes('text-sm')) newCls += ' text-sm';
        
        return `className=${q1}${newCls.trim()}${q2}`;
      });
      changed = true;
      return `<button${newP1}>${p2}</button>`;
    }
    return match;
  });

  if (changed) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated Book Now button in ${filePath}`);
  }
}

walkDir(srcDir);
console.log('Done updating Book Now buttons.');
