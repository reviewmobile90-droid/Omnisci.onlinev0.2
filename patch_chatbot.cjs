const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

// Update initial message
code = code.replace(
  'Ask me anything about our July 16th launch, token costs, integration features, or send your suggestions!',
  'Ask me anything about our latest developments, token costs, integration features, or send your suggestions!'
);

// Replace Launch date in getFuturePlansFallback
code = code.replace(
  'return "On July 16, 2026 at 8:30 AM (UTC), we will officially release OMNISCI.ONLINE globally as an ultra-high-performance web application optimized for all desktop and mobile browsers. This launch features unified workspace dashboards, global secure routing gateway, and our 24/7 client helpdesk.";',
  'return "We officially launched OMNISCI.ONLINE globally on July 22, 2026, as an ultra-high-performance web application optimized for all desktop and mobile browsers. This launch features unified workspace dashboards, a global secure routing gateway, and our 24/7 client helpdesk.";'
);

fs.writeFileSync('src/App.tsx', code);
