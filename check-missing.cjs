const fs = require('fs');
const path = require('path');

const dir = 'C:\\\\Users\\\\BMRGROUP\\\\Desktop\\\\FullStack_developpement\\\\LARAVEL_SYMFONY\\\\LARAVEL2\\\\srec\\\\resources\\\\js';

let imports = new Set();
function walkSync(currentDirPath) {
    fs.readdirSync(currentDirPath).forEach(name => {
        const filePath = path.join(currentDirPath, name);
        const stat = fs.statSync(filePath);
        if (stat.isFile() && filePath.endsWith('.jsx')) {
            let content = fs.readFileSync(filePath, 'utf8');
            const importRegex = /import\s+\{([^}]+)\}\s+from\s+['"]@phosphor-icons\/react['"];?/g;
            let match;
            while ((match = importRegex.exec(content)) !== null) {
                const tokens = match[1].split(',').map(s => s.trim()).filter(s => s.length > 0);
                tokens.forEach(t => {
                    const base = t.split(' as ')[0].trim();
                    imports.add(base);
                });
            }
        } else if (stat.isDirectory()) {
            walkSync(filePath);
        }
    });
}
walkSync(dir);

// We don't have direct access to require('@phosphor-icons/react') easily if it's ESM only,
// so let's just log ALL the imports and we can manually review them, 
// or let's try to dynamic import it.
(async () => {
    try {
        const phosphor = await import('@phosphor-icons/react');
        const missing = [];
        for (let icon of imports) {
            if (!phosphor[icon]) {
                missing.push(icon);
            }
        }
        console.log('Missing exports:', missing.join(', '));
    } catch(e) {
        console.error(e);
        console.log('ALL IMPORTS FOUND:', Array.from(imports).join(', '));
    }
})();
