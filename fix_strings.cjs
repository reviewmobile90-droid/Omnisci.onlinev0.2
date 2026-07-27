const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

code = code.replace(
  'let fallback = "Our 24x7 Support desk is ready for July 16th! Ask me about active workspaces, tokens, or security keys.";',
  'let fallback = "Our 24x7 Support desk is ready! Ask me about active workspaces, tokens, or security keys.";'
);

code = code.replace(
  'fallback = "The official, global go-live date for OMNISCI.ONLINE is July 16, 2026! We will deploy full global capabilities with complete legal coverage across 167+ sovereign jurisdictions.";',
  'fallback = "The official, global go-live date for OMNISCI.ONLINE was July 22, 2026! We deployed full global capabilities with complete legal coverage across 167+ sovereign jurisdictions.";'
);

code = code.replace(
  'OMNISCI.ONLINE July 16th Global Launch Countdown',
  'OMNISCI.ONLINE Global Launch Countdown'
);

fs.writeFileSync('src/App.tsx', code);
