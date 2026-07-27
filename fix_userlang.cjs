const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const targetStr = 'const [showChatbot, setShowChatbot] = useState(false);';
const newStr = 'const [userLang, setUserLang] = useState<string>("English");\n  const [showChatbot, setShowChatbot] = useState(false);';

if (code.includes(targetStr)) {
    code = code.replace(targetStr, newStr);
}

fs.writeFileSync('src/App.tsx', code);
