import fs from 'fs';

let content = fs.readFileSync('src/pages/Services.tsx', 'utf8');

// replace longDesc: "..." and features: [...]
content = content.replace(/longDesc: "[^"]+",\s*features: \[[^\]]+\]/g, '');

fs.writeFileSync('src/pages/Services.tsx', content);
