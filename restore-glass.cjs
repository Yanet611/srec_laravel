const fs = require('fs');
const path = require('path');

const dir = 'C:\\Users\\BMRGROUP\\Desktop\\FullStack_developpement\\LARAVEL_SYMFONY\\LARAVEL2\\srec\\resources\\js';

const replacements = [
    // Components - restore glass classes
    { from: /\bcard-saas\b/g,    to: 'card-glass' },
    { from: /\bdropdown-saas\b/g, to: 'dropdown-glass' },

    // Text colors (Light → Dark)
    { from: /\btext-slate-900\b/g, to: 'text-slate-100' },
    { from: /\btext-slate-800\b/g, to: 'text-slate-200' },
    { from: /\btext-slate-700\b/g, to: 'text-slate-300' },

    // Backgrounds (Light → Glass/Dark)
    { from: /\bbg-slate-50\b/g,   to: 'bg-surface-900' },
    { from: /\bbg-slate-100\b/g,  to: 'bg-surface-800' },

    // Borders (Light → Glass)
    { from: /\bborder-slate-200\b/g, to: 'border-white/[0.08]' },
    { from: /\bborder-slate-300\b/g, to: 'border-white/20' },
    { from: /\bborder-slate-100\b/g, to: 'border-white/5' },

    // Hover backgrounds (Light → Glass)
    { from: /\bhover:bg-slate-50\b/g,  to: 'hover:bg-white/[0.04]' },
    { from: /\bhover:bg-slate-100\b/g, to: 'hover:bg-white/10' },
    { from: /\bhover:bg-slate-200\b/g, to: 'hover:bg-white/15' },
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
    // Skip layout files (already fixed manually)
    if (filePath.includes('\\Layouts\\')) return;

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
        console.log('  ✓', filePath.split('\\js\\')[1]);
        modified++;
    }
});

console.log('\nTotal files restored to Glassmorphism:', modified);
