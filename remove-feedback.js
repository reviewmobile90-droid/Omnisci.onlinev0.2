import fs from "fs";
const file = "src/App.tsx";
let content = fs.readFileSync(file, "utf8");

// Remove everything between {/* FEEDBACK MODAL */} and {/* 24X7 AI SUPPORT CHATBOT FLOATING PORTAL */}
const startIdx = content.indexOf("{/* FEEDBACK MODAL */}");
const endIdx = content.indexOf("{/* 24X7 AI SUPPORT CHATBOT FLOATING PORTAL */}");

if (startIdx !== -1 && endIdx !== -1) {
  content = content.substring(0, startIdx) + content.substring(endIdx);
  fs.writeFileSync(file, content, "utf8");
  console.log("Success");
} else {
  console.log("Not found");
}
