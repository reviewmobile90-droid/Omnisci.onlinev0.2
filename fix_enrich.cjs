const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

code = code.replace(
  'const enrichPromptWithActiveOptions = (prompt: string, view: string) => prompt;',
  'const enrichPromptWithActiveOptions = (prompt: string, view?: string) => prompt;'
);

fs.writeFileSync('src/App.tsx', code);
