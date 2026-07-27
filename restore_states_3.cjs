const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const states = `
  const [activePanelId, setActivePanelId] = useState<string | null>(null);
  const [builderSessions, setBuilderSessions] = useState<any[]>([]);
  const [chatSessions, setChatSessions] = useState<any[]>([]);
  const [currencyCode, setCurrencyCode] = useState("USD");
  const [currencyRate, setCurrencyRate] = useState(1);
  const [currencySymbol, setCurrencySymbol] = useState("$");
  const [currentChatId, setCurrentChatId] = useState<string | null>(null);
  const [dynamicTranslations, setDynamicTranslations] = useState<any>({});
  const [generatedImgModel, setGeneratedImgModel] = useState("imagen3");
  const [generatedImgPrompt, setGeneratedImgPrompt] = useState("");
  const [generatedImgSrc, setGeneratedImgSrc] = useState<string | null>(null);
  const [generatedImgStats, setGeneratedImgStats] = useState<any>(null);
  const [imageError, setImageError] = useState("");
  const [imageLoading, setImageLoading] = useState(false);
  const [imageLocStep, setImageLocStep] = useState(0);
  const [imageLocText, setImageLocText] = useState("");
  const [imageSessions, setImageSessions] = useState<any[]>([]);
  const [imgDownloadFormat, setImgDownloadFormat] = useState("PNG");
  const [imgOrientation, setImgOrientation] = useState("Square");
  const [imgSubTab, setImgSubTab] = useState("result");
  const [infogLoading, setInfogLoading] = useState(false);
  const [infogLocStep, setInfogLocStep] = useState(0);
  const [infogLocText, setInfogLocText] = useState("");
  const [infogOrientation, setInfogOrientation] = useState("Vertical");
  const [infogSessions, setInfogSessions] = useState<any[]>([]);
  const [isImgIncognito, setIsImgIncognito] = useState(false);
  const [isIncognito, setIsIncognito] = useState(false);
  const [isInfoIncognito, setIsInfoIncognito] = useState(false);
  const [isLimitReached, setIsLimitReached] = useState(false);
  const [paymentSuccessSplash, setPaymentSuccessSplash] = useState(false);
  const [promptModalSource, setPromptModalSource] = useState("");
  const [sbBulkLoading, setSbBulkLoading] = useState(false);
  const [selectedModel, setSelectedModel] = useState("gemini-2.5-flash");
  const [translationLoading, setTranslationLoading] = useState(false);
  const [uploadedStudioFiles, setUploadedStudioFiles] = useState<any[]>([]);
  const [shoppingSearch, setShoppingSearch] = useState("");
  const enrichPromptWithActiveOptions = (prompt: string, view: string) => prompt;
  const renderPromptWorkspaceActions = (mode: string, input: string, setInput: any) => null;
  const renderPromptOptions = (mode: string) => null;
`;

const insertIndex = code.indexOf('const [chatInput, setChatInput] = useState("");');
if (insertIndex > -1) {
  code = code.substring(0, insertIndex) + states + code.substring(insertIndex);
  fs.writeFileSync('src/App.tsx', code);
} else {
  console.log("Could not find insert index");
}
