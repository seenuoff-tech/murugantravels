const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

function processDirectory(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            processDirectory(fullPath);
        } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            let modified = false;

            // Update type definitions for onBookNow
            if (content.includes('onBookNow: (pkg: { type:')) {
                content = content.replace(/onBookNow:\s*\(pkg:\s*\{([^}]+)\}\)\s*=>\s*void/g, (match, p1) => {
                    if (!p1.includes('price')) {
                        modified = true;
                        return `onBookNow: (pkg: {${p1}; price?: number | string}) => void`;
                    }
                    return match;
                });
            }

            // Update App.tsx state
            if (file === 'App.tsx' && content.includes('selectedBookingPkg')) {
               content = content.replace(/id:\s*string;\n\s*\}/g, 'id: string;\n    price?: number | string;\n  }');
               content = content.replace(/id:\s*string\s*\}/g, 'id: string; price?: number | string }');
               modified = true;
            }

            // Update BookingModal Props
            if (file === 'BookingModal.tsx' && content.includes('selectedPackage: {')) {
                content = content.replace(/id:\s*string\s*\}/g, 'id: string; price?: number | string }');
                modified = true;
            }

            // Update onBookNow calls
            const callRegex = /onBookNow\(\{\s*type:\s*([^,]+),\s*name:\s*([^,]+),\s*id:\s*([^}]+)\s*\}\)/g;
            content = content.replace(callRegex, (match, type, name, id) => {
                modified = true;
                let priceVar = '0';
                if (id.includes('pkg.')) priceVar = 'pkg.price';
                else if (id.includes('car.')) priceVar = 'car.price';
                
                return `onBookNow({ type: ${type}, name: ${name}, id: ${id}, price: ${priceVar} })`;
            });

            if (modified) {
                fs.writeFileSync(fullPath, content, 'utf8');
                console.log(`Updated ${file}`);
            }
        }
    }
}

processDirectory(srcDir);
