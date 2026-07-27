const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

// Fix Upgrade Plan button in the navbar
code = code.replace(
  'className="px-3 sm:px-5 py-2 bg-gradient-to-r from-indigo-600 to-violet-500 hover:shadow-[0_0_20px_rgba(99,102,241,0.3)] text-white text-xs sm:text-sm md:text-base font-extrabold uppercase tracking-wider rounded-lg transition-all active:scale-95 flex-shrink-0 cursor-pointer"',
  'className="px-2 py-1 sm:px-5 sm:py-2 bg-lime-400 hover:shadow-[0_0_20px_rgba(163,230,53,0.3)] text-black text-[10px] sm:text-sm md:text-base font-extrabold uppercase tracking-wider rounded-lg transition-all active:scale-95 flex-shrink-0 cursor-pointer"'
);

// Fix Token Badge
code = code.replace(
  'className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-4.5 py-1.5 sm:py-2 bg-[#0f1119] border border-indigo-500/25 shadow-[0_0_15px_rgba(99,102,241,0.06)] rounded-lg text-sm md:text-base flex-shrink-0"',
  'className="flex items-center gap-1 sm:gap-2 px-1.5 py-1 sm:px-4.5 sm:py-2 bg-[#0f1119] border border-indigo-500/25 shadow-[0_0_15px_rgba(99,102,241,0.06)] rounded-lg text-[10px] sm:text-sm md:text-base flex-shrink-0"'
);

// Fix Chatbot Drag Icon indicator
code = code.replace(
  '<Atom size={20} className="sm:w-6 sm:h-6" />',
  '<Atom size={20} className="sm:w-6 sm:h-6" />\n                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 opacity-60 flex items-center justify-center w-full pointer-events-none"><Move size={10} className="text-lime-400" /></div>'
);

// Import Move if it doesn\'t exist
if (!code.includes("Move,")) {
  code = code.replace("LogOut,", "LogOut, Move,");
}

fs.writeFileSync('src/App.tsx', code);
