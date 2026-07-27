const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

// Remove chatbot drag states and functions
code = code.replace(/const \[isDraggingChatbot.*?\n/, '');
code = code.replace(/const \[chatbotPos.*?\n/, '');
code = code.replace(/const chatbotHasMovedRef.*?\n/, '');

// Remove the handleChatbotMouseDown and handleChatbotTouchStart functions
const fnStart = code.indexOf('// --- FLOATING DRAG CONTROLLER FOR CHATBOT AI SUPPORT ---');
const fnEnd = code.indexOf('// --- MULTILINGUAL VOICE INPUT FOR HELPDESK ---');
if (fnStart > -1 && fnEnd > -1) {
    code = code.substring(0, fnStart) + code.substring(fnEnd);
}

// Remove useEffect for window resize of chatbotPos
const resizeUseEffectRegex = /useEffect\(\(\) => \{\n\s*const handleResize = \(\) => \{\n\s*setChatbotPos\([^;]+;\n\s*\};\n\s*window.addEventListener\("resize", handleResize\);\n\s*return \(\) => window.removeEventListener\("resize", handleResize\);\n\s*\}, \[\]\);\n/g;
code = code.replace(resizeUseEffectRegex, '');

fs.writeFileSync('src/App.tsx', code);
