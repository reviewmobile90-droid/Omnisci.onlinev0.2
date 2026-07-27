const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

// 1. Find the TAB CONTROLS section inside the aside
const tabsStart = code.indexOf('{/* TAB CONTROLS */}');
const tabsEnd = code.indexOf('{/* DYNAMIC HELPDESK & GUIDE BUTTON DECK */}');

if (tabsStart !== -1 && tabsEnd !== -1) {
    let tabsCode = code.substring(tabsStart, tabsEnd);
    
    // Convert grid to flex for horizontal layout
    tabsCode = tabsCode.replace('className="grid grid-cols-4 p-1.5 gap-1 border-b border-zinc-900 bg-black/25"', 'className="flex overflow-x-auto gap-2 p-2 px-4 border-b border-zinc-900 bg-[#0a0b0f] scrollbar-hide z-30"');
    
    // Update button classes to be horizontal tabs
    tabsCode = tabsCode.replace(/className={`py-1\.5 text-\[9px\] font-bold uppercase rounded flex flex-col items-center gap-0\.5 transition-all/g, 
        'className={`flex-shrink-0 px-3 py-2 text-[11px] font-bold uppercase rounded-lg flex items-center gap-2 transition-all');
        
    // Remove the tabs from the sidebar
    code = code.substring(0, tabsStart) + code.substring(tabsEnd);
    
    // Find the APPLICATION MAIN CONTENT VIEWPORTS
    const mainContentStart = code.indexOf('{/* APPLICATION MAIN CONTENT VIEWPORTS */}');
    if (mainContentStart !== -1) {
        // Insert the tabsCode BEFORE the main content viewports
        code = code.substring(0, mainContentStart) + 
               '\n          {/* FEATURES TOP BAR (ALWAYS VISIBLE) */}\n          ' + 
               tabsCode + '\n          ' +
               code.substring(mainContentStart);
    }
    
    fs.writeFileSync('src/App.tsx', code);
    console.log("Successfully extracted tabs to top bar.");
} else {
    console.log("Could not find tabs section.");
}
