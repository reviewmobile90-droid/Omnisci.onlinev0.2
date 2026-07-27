const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

// Update roadmap modal date
code = code.replace(
  'date: "July 16, 2026",\n        title: t("roadmap_phase1_title") || "Global OMNISCI.ONLINE Launch",',
  'date: "July 22, 2026",\n        title: t("roadmap_phase1_title") || "Global OMNISCI.ONLINE Launch",'
);

// Update FAQ 1
code = code.replace(
  'a: "• July 16, 2026: Official global launch of OMNISCI.ONLINE as a high-fidelity web-based application optimized for desktop & mobile browsers. Over the next 5-6 months following our launch, we will continuously deploy 1 exciting new workspace feature, integration, or tool upgrade every week or two directly into this live browser release!\\n• January 7, 2027: Tentative plan to launch our official native application on the Google Play Store.\\n• April 17, 2027: Scheduled plan to launch our native iOS application on the Apple App Store."',
  'a: "• July 22, 2026: Official global launch of OMNISCI.ONLINE as a high-fidelity web-based application optimized for desktop & mobile browsers. Over the next 5-6 months following our launch, we will continuously deploy 1 exciting new workspace feature, integration, or tool upgrade every week or two directly into this live browser release!\\n• January 7, 2027: Tentative plan to launch our official native application on the Google Play Store.\\n• April 17, 2027: Scheduled plan to launch our native iOS application on the Apple App Store."'
);

// Update FAQ 2
code = code.replace(
  'a: "OMNISCI.ONLINE goes live globally on July 16, 2026. Prior to this date, early developers can access early token testing pools."',
  'a: "OMNISCI.ONLINE went live globally on July 22, 2026. Prior to this date, early developers had access to early token testing pools."'
);

fs.writeFileSync('src/App.tsx', code);
