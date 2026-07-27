const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const states = `
  const [infogDownloadFormat, setInfogDownloadFormat] = useState("PNG");
  const [activeInfogHtml, setActiveInfogHtml] = useState("");
  const [transFromLang, setTransFromLang] = useState("English");
  const [detectedLanguage, setDetectedLanguage] = useState("");
  const [transInput, setTransInput] = useState("");
  const [transToLang, setTransToLang] = useState("Spanish");
  const [transLoading, setTransLoading] = useState(false);
  const [transResult, setTransResult] = useState("");
  const [builderMode, setBuilderMode] = useState("Preview");
  const [builderLoading, setBuilderLoading] = useState(false);
  const [builderResult, setBuilderResult] = useState<any>(null);
  const [builderViewMode, setBuilderViewMode] = useState<"desktop" | "mobile" | "tablet">("desktop");
  const [builderPrompt, setBuilderPrompt] = useState("");
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [shopLastSynchronized, setShopLastSynchronized] = useState("");
  const [shopSyncLogs, setShopSyncLogs] = useState<string[]>([]);
  const [shopIsCrawling, setShopIsCrawling] = useState(false);
  const [availableCategories, setAvailableCategories] = useState<any[]>([]);
  const [shoppingCategory, setShoppingCategory] = useState("All");
  const [shoppingResults, setShoppingResults] = useState<any[]>([]);
  const [shoppingVacancies, setShoppingVacancies] = useState<any[]>([]);
  const [activeShoppingItem, setActiveShoppingItem] = useState<any>(null);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const [showChatTargetMenu, setShowChatTargetMenu] = useState(false);
  const [chatLoading, setChatLoading] = useState(false);
  const [storyboardPanels, setStoryboardPanels] = useState<any[]>([]);
  const [imagePrompt, setImagePrompt] = useState("");
  const [infogInput, setInfogInput] = useState("");
  const [currentChatMessages, setCurrentChatMessages] = useState<any[]>([]);
`;

const insertIndex = code.indexOf('const [chatInput, setChatInput] = useState("");');
code = code.substring(0, insertIndex) + states + code.substring(insertIndex);

fs.writeFileSync('src/App.tsx', code);
