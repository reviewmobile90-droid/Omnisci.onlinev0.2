const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

code = code.replace(
  'const target = new Date("2026-07-16T08:30:00Z").getTime();',
  'const target = new Date("2026-07-22T08:30:00Z").getTime();'
);

fs.writeFileSync('src/App.tsx', code);
