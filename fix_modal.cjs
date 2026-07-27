const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const regex = /<h2 className="text-display text-3xl font-extrabold tracking-tight mb-1 text-white">Upgrade OMNISCI Packages<\/h2>[\s\S]*?<span className="text-zinc-500 font-mono text-xs ml-auto">\{t\("notice"\)\}<\/span>\s*<\/div>/;

const newCode = `<h2 className="text-display text-3xl font-extrabold tracking-tight mb-2 text-white text-center">Upgrade OMNISCI Packages</h2>
            <p className="text-zinc-400 text-sm mb-8 text-center max-w-lg mx-auto">
              Empower your workflows with localized premium token allocations, high-fidelity modeling, and bulletproof session capabilities.
            </p>

            {/* Toggle Billing period Tab Headers */}
            <div className="flex bg-[#07080d] border border-zinc-900 p-1.5 gap-1 mb-8 rounded-2xl mx-auto w-full sm:w-auto overflow-x-auto justify-start sm:justify-center">
              {[
                { k: "s" as const, l: \`🚗 \${t("sessionPlans") || "Session Plans (Pay Per Use)"}\` },
                { k: "m" as const, l: \`📅 \${t("monthlyPlans") || "Monthly Plans (Subscribe & Save)"}\` },
                { k: "a" as const, l: \`⚡ \${t("annualPlans") || "Annual Plans (Extra Save + 20% Off)"}\` },
              ].map((item) => (
                <button
                  key={item.k}
                  onClick={() => setBillMode(item.k)}
                  className={\`px-4 sm:px-5 py-2.5 text-xs font-extrabold rounded-xl transition-all cursor-pointer whitespace-nowrap \${
                    billMode === item.k ? "bg-lime-400/15 text-lime-400 border border-lime-400/25" : "text-zinc-400 hover:text-white"
                  }\`}
                >
                  {item.l}
                </button>
              ))}
            </div>

            {/* Accept Cards/Cryptos info row */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 p-4 bg-zinc-950/40 border border-zinc-900 rounded-2xl mb-8 mx-auto w-full max-w-3xl">
              <div className="flex items-center gap-2 flex-wrap justify-center">
                <span className="font-mono text-xs uppercase text-zinc-500 tracking-wider mr-1">{t("gateway") || "Secure Processing Gateway"}:</span>
                <span className="px-2 py-0.5 bg-indigo-950/30 border border-indigo-900/30 text-indigo-400 text-xs font-bold rounded">VISA</span>
                <span className="px-2 py-0.5 bg-rose-950/30 border border-rose-900/30 text-rose-400 text-xs font-bold rounded">MasterCard</span>
                <span className="px-2 py-0.5 bg-blue-950/30 border border-blue-900/30 text-blue-400 text-xs font-bold rounded">PayPal</span>
                <span className="px-2 py-0.5 bg-[#052d19] border border-emerald-900/30 text-emerald-400 text-xs font-bold rounded">UPI</span>
                <span className="px-2 py-0.5 bg-purple-950/30 border border-purple-900/30 text-purple-400 text-xs font-bold rounded">Stripe</span>
              </div>
              <span className="text-zinc-500 font-mono text-xs text-center sm:ml-auto">{t("notice") || "Localized pricing matches regional profile automatically"}</span>
            </div>`;

code = code.replace(regex, newCode);
fs.writeFileSync('src/App.tsx', code);
