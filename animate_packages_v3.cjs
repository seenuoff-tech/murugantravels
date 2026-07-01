const fs = require('fs');
const path = require('path');

const componentsDir = path.join(__dirname, 'src', 'components');

const targetFiles = [
  'OneDayPackagesSection.tsx',
  'TwoDayPackagesSection.tsx',
  'ThreeDayPackagesSection.tsx',
  'FourDayPackagesSection.tsx',
  'FiveDayPackagesSection.tsx',
  'SixDayPackagesSection.tsx',
  'SevenDayPackagesSection.tsx',
  'EightDayPackagesSection.tsx',
  'PackagesSection.tsx',
  'PopularPackagesSection.tsx',
  'TopRatedPackagesSection.tsx',
  'HoneymoonSection.tsx',
  'TempleSection.tsx',
  'LocalTripSection.tsx',
  'OutstationDaySection.tsx'
];

for (const file of targetFiles) {
  const filePath = path.join(componentsDir, file);
  if (!fs.existsSync(filePath)) continue;

  let content = fs.readFileSync(filePath, 'utf8');
  if (content.includes('motion/react')) {
    console.log(`Skipping ${file}`);
    continue;
  }

  // 1. Add import
  if (!content.includes('import { motion }')) {
    content = content.replace(/(import React.*)/, '$1\nimport { motion } from "motion/react";');
  }

  // 2. Change map signature
  // .map((pkg) => ( or .map((item) => (
  content = content.replace(/\.map\(\(([^,)]+)\)\s*=>\s*\(/g, '.map(($1, index) => (');

  // 3. Change opening div
  // <div key={pkg.id} className="group flex flex-col...
  // Since we only want to change the outermost div inside the map, let's use regex that matches this specific structure:
  const cardStartRegex = /<div\s+key=\{([^}]+)\}\s+className="group\s+flex\s+flex-col[^"]*"/g;
  
  content = content.replace(cardStartRegex, (match, keyName) => {
    return `<motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              key={${keyName}}
              className="group flex flex-col overflow-visible rounded-3xl bg-white shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-xl transition-all duration-300 border border-slate-100"`;
  });

  // 4. Change closing div
  // This is tricky because there are many closing divs. But the one we want to replace is exactly the one before `))}`
  content = content.replace(/<\/div>\s*\)\)}/g, '</motion.div>\n          ))}');
  
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Animated ${file}`);
}
