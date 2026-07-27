import fs from 'fs';

let content = fs.readFileSync('src/App.tsx', 'utf8');

// I want to add an effect that checks localStorage on mount and restores the session.
const restoreSessionEffect = `
  // --- RESTORE SESSION ON MOUNT ---
  useEffect(() => {
    const savedUserStr = localStorage.getItem("omni_user");
    if (savedUserStr) {
      try {
        const activeUser = JSON.parse(savedUserStr);
        setUser(activeUser);

        // Load custom session assets
        const loadedChats = localStorage.getItem(\`omni_chats_\${activeUser.email}\`) || "[]";
        setChatSessions(JSON.parse(loadedChats));

        const loadedImages = localStorage.getItem(\`omni_imgs_\${activeUser.email}\`) || "[]";
        setImageSessions(JSON.parse(loadedImages));

        const loadedInfogs = localStorage.getItem(\`omni_infos_\${activeUser.email}\`) || "[]";
        setInfogSessions(JSON.parse(loadedInfogs));

        const loadedCodes = localStorage.getItem(\`omni_codes_\${activeUser.email}\`) || "[]";
        setCodeSessions(JSON.parse(loadedCodes));

        const loadedTrans = localStorage.getItem(\`omni_trans_\${activeUser.email}\`) || "[]";
        setTransSessions(JSON.parse(loadedTrans));

        const loadedVids = localStorage.getItem(\`omni_vids_\${activeUser.email}\`) || "[]";
        setVideoSessions(JSON.parse(loadedVids));

        const loadedBuilds = localStorage.getItem(\`omni_builds_\${activeUser.email}\`) || "[]";
        setBuilderSessions(JSON.parse(loadedBuilds));

        const savedTok = localStorage.getItem(\`omni_tok_\${activeUser.email}\`) || "10000";
        setTokens(parseInt(savedTok));
        
        pullHistoryFromCloud(activeUser.email);
      } catch (err) {
         console.warn("Could not parse saved user session:", err);
      }
    }
  }, []);
`;

const insertAfter = '  const chatbotHasMovedRef = useRef(false);';
if (content.includes(insertAfter)) {
  content = content.replace(insertAfter, insertAfter + '\n' + restoreSessionEffect);
} else {
  // alternative
  const otherInsertAfter = 'const [authTab, setAuthTab] = useState<"si" | "su">("si");';
  content = content.replace(otherInsertAfter, otherInsertAfter + '\n' + restoreSessionEffect);
}

fs.writeFileSync('src/App.tsx', content, 'utf8');
console.log("Success");
