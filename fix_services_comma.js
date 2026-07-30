import fs from 'fs';

let content = fs.readFileSync('src/pages/Services.tsx', 'utf8');

// replace ",\s*," with ","
content = content.replace(/,\s*,/g, ',');

fs.writeFileSync('src/pages/Services.tsx', content);
