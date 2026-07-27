const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const effectStart = code.indexOf('useEffect(() => {\n    const handleMouseMove = (e: MouseEvent) => {');
const effectEnd = code.indexOf('}, [isDraggingChatbot]);') + 24;

if (effectStart > -1 && effectEnd > -1) {
    code = code.substring(0, effectStart) + code.substring(effectEnd);
}

// And any dragging refs
code = code.replace(/const chatbotDragStartOffset.*?\n/, '');

fs.writeFileSync('src/App.tsx', code);
