const fs = require('fs');
const path = require('path');

const dir = 'C:\\\\Users\\\\BMRGROUP\\\\Desktop\\\\FullStack_developpement\\\\LARAVEL_SYMFONY\\\\LARAVEL2\\\\srec\\\\resources\\\\js';

const replacements = [
    // Components
    { from: /card-glass/g, to: 'card-saas' },
    { from: /dropdown-glass/g, to: 'dropdown-saas' },
    
    // Text colors (Dark -> Light)
    { from: /text-white/g, to: 'text-slate-900' },
    { from: /text-slate-100/g, to: 'text-slate-900' },
    { from: /text-slate-200/g, to: 'text-slate-800' },
    { from: /text-slate-300/g, to: 'text-slate-700' },
    { from: /text-slate-400/g, to: 'text-slate-500' },
    
    // Backgrounds (Glass/Dark -> Light)
    { from: /bg-surface-900/g, to: 'bg-slate-50' },
    { from: /bg-surface-800/g, to: 'bg-slate-100' },
    { from: /bg-white\/\[0\.0[0-9]\]/g, to: 'bg-white' },
    { from: /bg-white\/5/g, to: 'bg-white' },
    { from: /bg-white\/10/g, to: 'bg-slate-50' },
    { from: /hover:bg-white\/\[0\.0[0-9]\]/g, to: 'hover:bg-slate-50' },
    { from: /hover:bg-white\/10/g, to: 'hover:bg-slate-100' },
    
    // Borders
    { from: /border-white\/\[0\.[0-9]+\]/g, to: 'border-slate-200' },
    { from: /border-white\/5/g, to: 'border-slate-100' },
    { from: /border-white\/10/g, to: 'border-slate-200' },
    { from: /border-white\/20/g, to: 'border-slate-300' },
    
    // Blurs
    { from: /backdrop-blur-[a-z0-9]+/g, to: '' },
    { from: /bg-mesh-gradient/g, to: '' },

    // Animations (Remove them)
    { from: /animate-in/g, to: '' },
    { from: /animate-slide-in/g, to: '' },
    { from: /animate-slide-down/g, to: '' },
    { from: /slide-up/g, to: '' }
];

function walkSync(currentDirPath, callback) {
    fs.readdirSync(currentDirPath).forEach(name => {
        const filePath = path.join(currentDirPath, name);
        const stat = fs.statSync(filePath);
        if (stat.isFile()) {
            callback(filePath, stat);
        } else if (stat.isDirectory()) {
            walkSync(filePath, callback);
        }
    });
}

let modified = 0;
walkSync(dir, (filePath) => {
    if (!filePath.endsWith('.jsx')) return;
    let content = fs.readFileSync(filePath, 'utf8');
    let changed = false;
    
    replacements.forEach(r => {
        if (r.from.test(content)) {
            content = content.replace(r.from, r.to);
            changed = true;
        }
    });

    if (changed) {
        fs.writeFileSync(filePath, content, 'utf8');
        modified++;
    }
});

console.log('Total files migrated to Light SaaS:', modified);
