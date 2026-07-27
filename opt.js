import fs from 'fs';

let content = fs.readFileSync('src/App.tsx', 'utf8');

// 1. Rename OAuth buttons
content = content.replace(
  '<span className="text-zinc-400 font-extrabold font-sans">#</span> SSO Portal',
  '<span className="text-zinc-400 font-extrabold font-sans">G</span> Google'
);
content = content.replace(
  '<span className="text-zinc-500 font-mono font-bold">git</span> Repo SSO',
  '<span className="text-zinc-500 font-mono font-bold">git</span> GitHub'
);

// 2. Add terms to the login page (replacing the popup)
const termsHtml = `
              <div className="mt-8 pt-4 border-t border-zinc-900/60 w-full animate-fade-in text-center">
                <div className="bg-[#111218] border border-red-900/40 rounded-xl p-4 mb-4 text-center mx-auto">
                  <div className="flex gap-2 justify-center items-center mb-3">
                    <span className="text-xl text-red-500 font-extrabold">18+</span>
                    <span className="text-xl">🍪</span>
                  </div>
                  <h3 className="text-white text-xs font-bold uppercase tracking-wider mb-2">Age Verification & Cookies</h3>
                  <p className="text-zinc-450 text-[10px] leading-relaxed mb-4">
                    By proceeding to login or signup via Google, GitHub, or Email, you confirm that you are of legal age (18+) to deploy computational tasks, and you agree to the use of cookies for necessary SSO state persistence and functional preferences.
                  </p>
                  <label className="flex items-center gap-2 justify-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="w-3.5 h-3.5 accent-lime-400 cursor-pointer"
                      id="cookie-consent"
                      defaultChecked
                    />
                    <span className="text-[11px] text-zinc-300">I Agree & Continue</span>
                  </label>
                </div>
              </div>
`;

// Insert termsHtml before "CENTRAL OAUTH SELECTOR SCREEN"
content = content.replace(
  '{/* CENTRAL OAUTH SELECTOR SCREEN */}',
  termsHtml + '\n              {/* CENTRAL OAUTH SELECTOR SCREEN */}'
);

// 3. Remove the showCookies block (the forcefully popup)
const cookieIdxStart = content.indexOf('{/* 1. M_C0: FORCEFUL COOKIE & AGE VERIFICATION PANEL */}');
const cookieIdxEnd = content.indexOf('{/* SESSION LIMIT TAKEOVER VIEWPORT (BIG SCREEN OVERLAY) */}');
if (cookieIdxStart !== -1 && cookieIdxEnd !== -1) {
  content = content.slice(0, cookieIdxStart) + content.slice(cookieIdxEnd);
}

const showCookiesDecl = 'const [showCookies, setShowCookies] = useState<boolean>(true);';
if (content.includes(showCookiesDecl)) {
    content = content.replace(showCookiesDecl, '');
}
const oauthCookiesDecl = 'const [oauthCookiesAccepted, setOauthCookiesAccepted] = useState<boolean>(false);';
if (content.includes(oauthCookiesDecl)) {
    content = content.replace(oauthCookiesDecl, '');
}


// 4. Enhance draggable logic to include touch events for moving on mobile
const touchLogicStart = `
  // --- FLOATING DRAG CONTROLLER FOR CHATBOT AI SUPPORT ---
  const handleChatbotMouseDown = (e: React.MouseEvent<HTMLButtonElement> | React.TouchEvent<HTMLButtonElement>) => {
    setIsDraggingChatbot(true);
    chatbotHasMovedRef.current = false;
    
    let clientX, clientY;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = (e as React.MouseEvent).clientX;
      clientY = (e as React.MouseEvent).clientY;
    }

    chatbotDragStartOffset.current = {
      x: clientX - chatbotPos.x,
      y: clientY - chatbotPos.y
    };
  };

  useEffect(() => {
    const handleMove = (e: MouseEvent | TouchEvent) => {
      if (!isDraggingChatbot) return;
      chatbotHasMovedRef.current = true;
      let clientX, clientY;
      if ('touches' in e) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
      } else {
        clientX = (e as MouseEvent).clientX;
        clientY = (e as MouseEvent).clientY;
      }
      
      const newX = clientX - chatbotDragStartOffset.current.x;
      const newY = clientY - chatbotDragStartOffset.current.y;
      const boundedX = Math.max(10, Math.min(newX, window.innerWidth - 80));
      const boundedY = Math.max(10, Math.min(newY, window.innerHeight - 80));
      setChatbotPos({ x: boundedX, y: boundedY });
    };

    const handleUp = () => {
      setIsDraggingChatbot(false);
    };

    if (isDraggingChatbot) {
      window.addEventListener("mousemove", handleMove as any, { passive: false });
      window.addEventListener("mouseup", handleUp);
      window.addEventListener("touchmove", handleMove as any, { passive: false });
      window.addEventListener("touchend", handleUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleMove as any);
      window.removeEventListener("mouseup", handleUp);
      window.removeEventListener("touchmove", handleMove as any);
      window.removeEventListener("touchend", handleUp);
    };
  }, [isDraggingChatbot]);
`;

// Find existing handleChatbotMouseDown and replace
const chatbotLogicIdxStart = content.indexOf('// --- FLOATING DRAG CONTROLLER FOR CHATBOT AI SUPPORT ---');
const chatbotLogicIdxEnd = content.indexOf('// --- FLOATING DRAG CONTROLLER FOR HELP GUIDE MODAL ---');

if (chatbotLogicIdxStart !== -1 && chatbotLogicIdxEnd !== -1) {
   content = content.slice(0, chatbotLogicIdxStart) + touchLogicStart + '\n  ' + content.slice(chatbotLogicIdxEnd);
}

// Ensure the button has onTouchStart
content = content.replace('onMouseDown={handleChatbotMouseDown}', 'onMouseDown={handleChatbotMouseDown} onTouchStart={handleChatbotMouseDown}');

fs.writeFileSync('src/App.tsx', content, 'utf8');
console.log("Success");
