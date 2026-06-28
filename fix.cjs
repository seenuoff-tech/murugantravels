const fs = require('fs');
const path = require('path');
const dir = './src/components';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));
let totalFixed = 0;
files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  let newContent = content.replace(/import\s+(\w+)\s+from\s+[\"']\.\.\/\.\.\/public\/img\/([^\"']+)[\"'][;]?/g, 'const $1 = \"/img/$2\";');
  newContent = newContent.replace(/\/img\/toyotainnova\.PNG/g, '/img/toyotainnova.png');
  if (content !== newContent) {
    fs.writeFileSync(filePath, newContent);
    console.log('Fixed ' + file);
    totalFixed++;
  }
});
console.log('Total fixed: ' + totalFixed);
