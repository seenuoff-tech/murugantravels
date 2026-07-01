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
      replaceColors(fullPath);
    }
  }
}

function replaceColors(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let changed = false;

  // Replace blue with green
  const blueRegex = /blue-(50|100|200|300|400|500|600|700|800|900|950)/g;
  if (blueRegex.test(content)) {
    content = content.replace(blueRegex, 'green-$1');
    changed = true;
  }
  
  // To incorporate more yellow, let's replace some specific orange buttons with a yellow-orange gradient
  const btnRegex = /bg-orange-(600|500)\s+hover:bg-orange-(700|600)/g;
  if (btnRegex.test(content)) {
    content = content.replace(btnRegex, 'bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white');
    changed = true;
  }
  
  // Replace orange text with a mix of orange and green where appropriate?
  // Let's leave text-orange-500 as is, it's a good accent.

  if (changed) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated colors in ${filePath}`);
  }
}

walkDir(srcDir);
console.log('Done updating color palette.');
