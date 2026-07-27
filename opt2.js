import fs from 'fs';

let content = fs.readFileSync('src/App.tsx', 'utf8');

// remove handleAcceptCookies function definition and usages
const funcStart = content.indexOf('const handleAcceptCookies = (option: "all" | "necessary") => {');
if (funcStart !== -1) {
  const funcEnd = content.indexOf('  };', funcStart) + 4;
  content = content.slice(0, funcStart) + content.slice(funcEnd);
}

// remove missing state setters in handleSignOut
content = content.replace('setShowCookies(true);', '');
content = content.replace('setOauthCookiesAccepted(false);', '');

fs.writeFileSync('src/App.tsx', content, 'utf8');
console.log("Success");
