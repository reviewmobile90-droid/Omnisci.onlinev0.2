const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const regex = /useEffect\(\(\) => \{\s*const handleResize = \(\) => \{\s*setChatbotPos\([\s\S]*?\}\);[\s\S]*?\}, \[\]\);/g;
code = code.replace(regex, '');

fs.writeFileSync('src/App.tsx', code);
