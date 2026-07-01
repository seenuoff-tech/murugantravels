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
  'TempleSection.tsx'
];

for (const file of targetFiles) {
  const filePath = path.join(componentsDir, file);
  if (!fs.existsSync(filePath)) continue;

  let content = fs.readFileSync(filePath, 'utf8');

  // Skip if already animated
  if (content.includes('motion/react') || content.includes('framer-motion')) {
    console.log(`Skipping ${file}, already animated.`);
    continue;
  }

  // Inject import
  content = `import { motion } from "motion/react";\n` + content;

  // Replace map function signature
  // We look for something like `.map((pkg) => (` or `.map((item) => (` or `.map((pkg, index) => (`
  content = content.replace(/\.map\(\(([^,)]+)\)\s*=>\s*\(/g, '.map(($1, index) => (');
  
  // Replace the card div with motion.div
  // The structure is usually <div key={pkg.id} className="group flex flex-col...
  content = content.replace(
    /(<div\s+key=\{[^}]+\}\s+className="group\s+flex\s+flex-col[^"]*")/g,
    `<motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              $1`.replace('<div', '') // removes the initial <div since we replace it entirely below
  );

  // We need to properly replace <div and closing </div> for the card.
  // Instead of complex regex, let's just do string replacement on the opening tag and hope it works, but wait - the closing tag needs to be </motion.div>.
  // A better way: replace `<div\n              key={` with `<motion.div...` and `</div>`? Hard to match the exact closing div.
  
  // Let's use a simpler approach: finding the map start and replacing the outermost div inside it.
}

console.log('Script loaded, evaluating approach...');
