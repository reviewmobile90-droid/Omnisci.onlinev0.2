const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const states = `
  const setInfogLocStep = (val: any) => {};
  const setInfogLocText = (val: any) => {};
  const setInfogSessions = (val: any) => {};
  const setUploadedStudioFiles = (val: any) => {};
  const setBuilderSessions = (val: any) => {};
  const setTranslationLoading = (val: any) => {};
  const setDynamicTranslations = (val: any) => {};
  const setPaymentSuccessSplash = (val: any) => {};
  const setPromptModalSource = (val: any) => {};
  const setImgDownloadFormat = (val: any) => {};
`;

const insertIndex = code.indexOf('const [chatInput, setChatInput] = useState("");');
if (insertIndex > -1) {
  code = code.substring(0, insertIndex) + states + code.substring(insertIndex);
  fs.writeFileSync('src/App.tsx', code);
}
