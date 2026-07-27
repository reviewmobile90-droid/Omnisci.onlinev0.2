const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

// Replace the style prop that used chatbotPos
const styleString = `style={{
              left: typeof window !== "undefined" ? Math.max(16, Math.min(chatbotPos.x - 320, window.innerWidth - 396)) : 16, 
              top: typeof window !== "undefined" ? Math.max(16, Math.min(chatbotPos.y - 580, window.innerHeight - 600)) : 16,
              width: "calc(100vw - 32px)",
              maxWidth: "380px",
              height: "calc(100vh - 120px)",
              maxHeight: "560px"
            }}`;

const newStyleString = `className="fixed top-[72px] right-2 sm:right-6 z-[6005] flex flex-col overflow-hidden animate-fade-in bg-[#0b0c13] border border-zinc-800/80 rounded-2xl sm:rounded-[28px] shadow-[0_15px_40px_rgba(0,0,0,0.7)]"
            style={{
              width: "calc(100vw - 16px)",
              maxWidth: "380px",
              height: "calc(100vh - 90px)",
              maxHeight: "560px"
            }}`;

if (code.includes(styleString)) {
    code = code.replace(
        'className="fixed z-[6005] flex flex-col overflow-hidden animate-fade-in bg-[#0b0c13] border border-zinc-800/80 rounded-2xl sm:rounded-[28px] shadow-[0_15px_40px_rgba(0,0,0,0.7)]"\n            ' + styleString,
        newStyleString
    );
}

// Also remove handleChatbotTouchStart and handleChatbotMouseDown from the file, they are orphaned now
const touchStartRegex = /const handleChatbotTouchStart = \(e: React\.TouchEvent<HTMLButtonElement>\) => \{[\s\S]*?y: e\.touches\[0\]\.clientY - chatbotPos\.y\n\s*};\n\s*};/g;
const mouseDownRegex = /const handleChatbotMouseDown = \(e: React\.MouseEvent<HTMLButtonElement>\) => \{[\s\S]*?y: e\.clientY - chatbotPos\.y\n\s*};\n\s*};/g;

code = code.replace(touchStartRegex, '');
code = code.replace(mouseDownRegex, '');

fs.writeFileSync('src/App.tsx', code);
