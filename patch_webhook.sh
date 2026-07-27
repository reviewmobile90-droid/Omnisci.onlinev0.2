#!/bin/bash
sed -i '/  \/\/ Vite Integration & Static Asset serving/i \
  // --- RAZORPAY WEBHOOK INTEGRATION ---\
  app.post("/api/webhook", express.json({type: "application/json"}), (req, res) => {\
    try {\
      const secret = process.env.RAZORPAY_WEBHOOK_SECRET || "YOUR_SECRET_HERE";\
      const signature = req.headers["x-razorpay-signature"];\
\
      if (!signature) {\
        return res.status(400).send("Signature missing");\
      }\
\
      const crypto = require("crypto");\
      const expectedSignature = crypto.createHmac("sha256", secret).update(JSON.stringify(req.body)).digest("hex");\
\
      if (expectedSignature === signature) {\
        console.log("Valid Webhook Event received:", req.body.event);\
        // Process event here (e.g., payment.captured, order.paid)\
        if (req.body.event === "payment.captured") {\
           // Implement secure backend fulfillment logic here if needed\
        }\
        res.json({status: "ok"});\
      } else {\
        console.warn("Invalid signature in webhook");\
        res.status(400).send("Invalid signature");\
      }\
    } catch (err: any) {\
      console.error("Webhook Error:", err.message);\
      res.status(500).send("Webhook Error");\
    }\
  });\
' server.ts
