const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

code = code.replace(
  'lower.includes("july 16") || lower.includes("16 july") || lower.includes("16th july")',
  'lower.includes("july 22") || lower.includes("22 july") || lower.includes("22nd july")'
);

code = code.replace(
  'return "On July 16, 2026, we will officially release OMNISCI.ONLINE globally as an ultra-high-performance web application optimized for all desktop & mobile browsers. Features include unified workspaces, global gateways, and 24/7 helpdesk support.";',
  'return "On July 22, 2026, we officially released OMNISCI.ONLINE globally as an ultra-high-performance web application optimized for all desktop & mobile browsers. Features include unified workspaces, global gateways, and 24/7 helpdesk support.";'
);

code = code.replace(
  'Here is the official OMNISCI Strategic Future Plans and release roadmap (July 16, 2026 to April 17, 2027):',
  'Here is the official OMNISCI Strategic Future Plans and release roadmap:'
);

code = code.replace(
  '• 🚀 July 16, 2026 (Global OMNISCI.ONLINE Launch): Official public deployment of OMNISCI.ONLINE',
  '• 🚀 July 22, 2026 (Global OMNISCI.ONLINE Launch): Official public deployment of OMNISCI.ONLINE'
);

fs.writeFileSync('src/App.tsx', code);
