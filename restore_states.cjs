const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const states = `
  const [chatInput, setChatInput] = useState("");
  const [chatTargetFeature, setChatTargetFeature] = useState<string>("chat");
  const [showToast, setShowToast] = useState(false);
  const [toastText, setToastText] = useState("");
  const [showPromptModal, setShowPromptModal] = useState(false);
  const [promptModalId, setPromptModalId] = useState("");
  const [promptModalSize, setPromptModalSize] = useState<"sm" | "md" | "lg">("md");
  const [promptModalText, setPromptModalText] = useState("");
  const [showSafeLicenseInfo, setShowSafeLicenseInfo] = useState(false);
  const [isTrademarkSafeActive, setIsTrademarkSafeActive] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [billMode, setBillMode] = useState("yearly");
  const [selectedPlanDetails, setSelectedPlanDetails] = useState<any>(null);
  const [payProcessing, setPayProcessing] = useState(false);
  const [paymentMode, setPaymentMode] = useState("card");
  const [payCardNo, setPayCardNo] = useState("");
  const [payExpiry, setPayExpiry] = useState("");
  const [payCvv, setPayCvv] = useState("");
  const [payName, setPayName] = useState("");
  const [payUpiId, setPayUpiId] = useState("");
  const [showLegalModal, setShowLegalModal] = useState<string | null>(null);
  const [showDeploymentOverlay, setShowDeploymentOverlay] = useState(false);
  const [deploymentLogs, setDeploymentLogs] = useState<string[]>([]);
  const [omniLiveState, setOmniLiveState] = useState("staging");
`;

const insertIndex = code.indexOf('const startImmediateGoLive = () => {');
code = code.substring(0, insertIndex) + states + code.substring(insertIndex);

fs.writeFileSync('src/App.tsx', code);
