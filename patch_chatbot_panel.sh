#!/bin/bash

# Find the exact style block in App.tsx
sed -i 's/bottom: "80px",/left: typeof window !== "undefined" ? Math.max(16, Math.min(chatbotPos.x - 320, window.innerWidth - 396)) : 16,/g' src/App.tsx
sed -i 's/right: "16px",/top: typeof window !== "undefined" ? Math.max(16, Math.min(chatbotPos.y - 580, window.innerHeight - 600)) : 16,/g' src/App.tsx

