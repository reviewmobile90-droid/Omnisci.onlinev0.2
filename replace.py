import re

with open('src/App.tsx', 'r') as f:
    content = f.read()

old_handler = """        handler: async function (response: any) {
          triggerToast("✅ Payment processing... Verifying...");
          // In a real application, you'd send the response back to the server for verification
          // and then update the user's plan. Here we just update the token count.
          const gained = selectedPlanDetails.tok;
          const newTokens = tokens + gained;
          setTokens(newTokens);
          if (user) {
            safeLocalStorage.setItem(`omni_tok_${(user?.email || 'guest')}`, newTokens.toString());
          }
          setSelectedPlanDetails(null);
        },"""

new_handler = """        handler: async function (response: any) {
          triggerToast("✅ Payment processing... Verifying...");
          try {
            const verifyRes = await fetch("/api/verify-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature
              })
            });
            const verifyData = await verifyRes.json();
            if (verifyData.success) {
              triggerToast("✅ Payment verified and successful!");
              const gained = selectedPlanDetails.tok;
              const newTokens = tokens + gained;
              setTokens(newTokens);
              if (user) {
                safeLocalStorage.setItem(`omni_tok_${(user?.email || 'guest')}`, newTokens.toString());
                
                // Notify analytics server
                const planKey = selectedPlanDetails.key;
                const plan = PLANS[planKey as keyof typeof PLANS];
                let priceInr = plan ? plan.sInr : 49;
                let billingType = "session";
                if (billMode === "m") {
                  priceInr = plan ? plan.mInr : 149;
                  billingType = "monthly";
                } else if (billMode === "a") {
                  priceInr = plan ? plan.yInr : 1430;
                  billingType = "annual";
                }
                notifyServerOfAnalytics("purchase", (user?.email || 'guest'), {
                  planName: `${plan ? plan.name : "Pack"} (${billingType})`,
                  priceInr: priceInr,
                  currency: currencyCode,
                  actualPrice: selectedPlanDetails.price,
                });
              }
              setSelectedPlanDetails(null);
              setPaymentSuccessSplash(true);
              setShowLowTokenWarn(false);
            } else {
              triggerToast("⚠️ Verification failed: " + verifyData.error);
            }
          } catch(err) {
             console.error("Verification error", err);
             triggerToast("⚠️ Verification request failed.");
          }
        },"""

if old_handler in content:
    content = content.replace(old_handler, new_handler)
    with open('src/App.tsx', 'w') as f:
        f.write(content)
    print("Replaced successfully")
else:
    print("Could not find the target string")

