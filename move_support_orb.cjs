const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

// 1. Remove the old floating bubble
const oldBubbleStart = code.indexOf('{/* Floating Bubble Button */}');
let oldBubbleEnd = code.indexOf('</button>', oldBubbleStart);
if (oldBubbleStart > -1 && oldBubbleEnd > -1) {
    code = code.substring(0, oldBubbleStart) + code.substring(oldBubbleEnd + 9);
}

// 2. Insert the new static button in the navbar
const navControlsStr = '{/* NAV ALERTS & CONTROLS */}\n            <div className="flex flex-row flex-nowrap items-center gap-1.5 sm:gap-3 flex-shrink-0">';
const newButton = `
              {/* Support Orb */}
              <button
                onClick={() => setShowChatbot(!showChatbot)}
                className={\`relative flex items-center justify-center p-2 rounded-full transition-all active:scale-95 border border-zinc-800 \${showChatbot ? "bg-zinc-800 text-white" : "bg-black text-lime-400 hover:text-lime-300 hover:border-lime-400/50 shadow-[0_0_15px_rgba(163,230,53,0.15)] animate-pulse"}\`}
                title="24/7 OMNISCI Support"
              >
                {showChatbot ? (
                  <X size={16} />
                ) : (
                  <div className="relative">
                    <Atom size={18} />
                    <span className="absolute -top-1 -right-1 w-1.5 h-1.5 rounded-full bg-lime-400"></span>
                  </div>
                )}
              </button>
`;

if (code.includes(navControlsStr)) {
    code = code.replace(navControlsStr, navControlsStr + newButton);
}

fs.writeFileSync('src/App.tsx', code);
