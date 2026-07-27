#!/bin/bash

# We'll insert the chatbot JSX before {/* COOKIE & DATA CONSENT BANNER (BIG & CLEAR) - FLOATING SMALL TOAST FOR BACKUP/GUEST VIEWPORTS */}

# Read the App.tsx
content=$(cat src/App.tsx)

# Replace
sed -i '/{\/\* COOKIE & DATA CONSENT BANNER (BIG & CLEAR) - FLOATING SMALL TOAST FOR BACKUP\/GUEST VIEWPORTS \*\//i \
      {/* 24X7 AI SUPPORT CHATBOT FLOATING PORTAL */}\
      <>\
        {/* Floating Chat Panel */}\
        {showChatbot && (\
          <div \
            className="fixed z-[6005] flex flex-col overflow-hidden animate-fade-in bg-[#0b0c13] border border-zinc-800/80 rounded-2xl sm:rounded-[28px] shadow-[0_15px_40px_rgba(0,0,0,0.7)]"\
            style={{\
              bottom: "80px", \
              right: "16px",\
              width: "calc(100vw - 32px)",\
              maxWidth: "380px",\
              height: "calc(100vh - 120px)",\
              maxHeight: "560px"\
            }}\
          >\
            {/* Header */}\
            <div className="flex items-center justify-between p-3.5 sm:p-4 border-b border-zinc-800/80 bg-zinc-900/50 backdrop-blur-md">\
              <div className="flex items-center gap-3">\
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-lime-500 to-emerald-400 p-[1px]">\
                  <div className="w-full h-full bg-[#0b0c13] rounded-full flex items-center justify-center relative overflow-hidden">\
                    <Bot size={16} className="text-lime-400 relative z-10" />\
                    <div className="absolute inset-0 bg-lime-400/20 blur-md animate-pulse"></div>\
                  </div>\
                </div>\
                <div>\
                  <h3 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider">OmniAssistant</h3>\
                  <p className="text-[10px] text-lime-400 flex items-center gap-1 font-semibold">\
                    <span className="w-1.5 h-1.5 rounded-full bg-lime-400 animate-pulse"></span>\
                    <span>Online 24X7 Support</span>\
                  </p>\
                </div>\
              </div>\
              <button \
                onClick={() => setShowChatbot(false)}\
                className="w-7 h-7 flex items-center justify-center rounded-full bg-zinc-800/50 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-all cursor-pointer"\
              >\
                <X size={14} />\
              </button>\
            </div>\
\
            {/* Chat History */}\
            <div className="flex-1 overflow-y-auto p-3.5 sm:p-4 space-y-4 scrollbar-thin scrollbar-thumb-zinc-800 bg-[#0b0c13]">\
              {chatbotHistory.map((msg, i) => (\
                <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>\
                  <div className={`max-w-[85%] rounded-2xl p-3 text-xs sm:text-sm leading-relaxed ${msg.role === "user" ? "bg-lime-400 text-black font-medium rounded-tr-sm shadow-[0_5px_15px_rgba(163,230,53,0.15)]" : "bg-zinc-900 border border-zinc-800/60 text-zinc-300 rounded-tl-sm"}`}>\
                    {msg.role === "user" ? (\
                      msg.content\
                    ) : (\
                      <div className="prose prose-invert prose-p:leading-relaxed prose-pre:bg-black/50 prose-pre:border prose-pre:border-zinc-800 max-w-none text-xs sm:text-sm" dangerouslySetInnerHTML={{ __html: msg.displayContent || msg.content }} />\
                    )}\
                  </div>\
                </div>\
              ))}\
              {chatbotLoading && (\
                <div className="flex justify-start">\
                  <div className="bg-zinc-900 border border-zinc-800/60 rounded-2xl rounded-tl-sm p-3.5 flex flex-col gap-2">\
                    <div className="flex items-center gap-1.5">\
                      <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-tb"></span>\
                      <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-tb [animation-delay:0.2s]"></span>\
                      <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-tb [animation-delay:0.4s]"></span>\
                    </div>\
                  </div>\
                </div>\
              )}\
            </div>\
\
            {/* Input */}\
            <div className="p-3 bg-zinc-900/50 backdrop-blur-md border-t border-zinc-800/80">\
              <form \
                onSubmit={(e) => { e.preventDefault(); handleSendChatbotMessage(); }}\
                className="relative flex items-center"\
              >\
                <input\
                  type="text"\
                  value={chatbotMessage}\
                  onChange={(e) => setChatbotMessage(e.target.value)}\
                  placeholder="Ask for support..."\
                  className="w-full bg-black/50 border border-zinc-800 focus:border-lime-400/50 rounded-xl py-2.5 pl-3 pr-10 text-xs sm:text-sm text-white placeholder-zinc-500 outline-none transition-all focus:shadow-[0_0_15px_rgba(163,230,53,0.05)]"\
                />\
                <button\
                  type="submit"\
                  disabled={!chatbotMessage.trim() || chatbotLoading}\
                  className="absolute right-1.5 w-7 h-7 flex items-center justify-center bg-lime-400 text-black rounded-lg disabled:opacity-50 disabled:bg-zinc-800 disabled:text-zinc-500 transition-colors"\
                >\
                  <Send size={12} />\
                </button>\
              </form>\
            </div>\
          </div>\
        )}\
\
        {/* Floating Bubble Button */}\
        <button\
          onClick={() => setShowChatbot(!showChatbot)}\
          className={`fixed bottom-4 right-4 z-[6000] w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 border-2 ${showChatbot ? "bg-zinc-900 text-white border-zinc-800" : "bg-black text-lime-400 hover:text-lime-300 border-lime-400 shadow-[0_0_20px_rgba(163,230,53,0.25)] animate-pulse"}`}\
          title="Click to toggle support Room"\
        >\
          {showChatbot ? (\
            <X size={20} className="sm:w-6 sm:h-6" />\
          ) : (\
            <>\
              <div className="relative">\
                <Bot size={20} className="sm:w-6 sm:h-6" />\
                <span className="absolute -top-1.5 -right-1.5 w-2 h-2 rounded-full bg-lime-400"></span>\
              </div>\
            </>\
          )}\
        </button>\
      </>\
' src/App.tsx

