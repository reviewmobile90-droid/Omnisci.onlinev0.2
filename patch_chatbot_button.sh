#!/bin/bash

sed -i 's/onClick={() => setShowChatbot(!showChatbot)}/onClick={(e) => { if (!chatbotHasMovedRef.current) setShowChatbot(!showChatbot); }}\n          onMouseDown={handleChatbotMouseDown}\n          onTouchStart={handleChatbotTouchStart}\n          style={{ left: chatbotPos.x, top: chatbotPos.y, touchAction: "none", cursor: isDraggingChatbot ? "grabbing" : "grab" }}/g' src/App.tsx

sed -i 's/className={`fixed bottom-4 right-4 z-\[6000\] w-12 h-12/className={`fixed z-\[6000\] w-12 h-12/g' src/App.tsx
sed -i 's/transition-all duration-300 hover:scale-110 active:scale-95/transition-shadow duration-300 active:scale-95/g' src/App.tsx

