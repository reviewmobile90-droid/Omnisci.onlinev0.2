export const createCheckout = async (planKey, price, tokens, email) => {
  try {
    const res = await fetch("/api/create-checkout-session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        planName: planKey,
        priceAmount: 1000,
        userEmail: email,
        successUrl: window.location.origin + "/?payment=success",
        cancelUrl: window.location.origin + "/?payment=cancel"
      })
    });
    const data = await res.json();
    if (data.url) window.location.href = data.url;
  } catch(e) {}
}
