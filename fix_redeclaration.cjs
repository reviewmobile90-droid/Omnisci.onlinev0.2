const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const regex = /const setInfogLocStep = \(val: any\) => \{\};[\s\S]*?const setImgDownloadFormat = \(val: any\) => \{\};/g;
code = code.replace(regex, '');

fs.writeFileSync('src/App.tsx', code);
