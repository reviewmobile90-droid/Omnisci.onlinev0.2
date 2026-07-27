#!/bin/bash
sed -i '1475a\
\
  app.post("/api/verify-payment", (req, res) => {\
    try {\
      const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;\
      const key_secret = process.env.RAZORPAY_KEY_SECRET || \
                         process.env.Razorpay_Live_Key_Secret || \
                         process.env.Razorpay_Live_Key_Se || \
                         process.env.RAZORPAY_LIVE_KEY_SECRET || \
                         process.env.RAZORPAY_SECRET;\
\
      if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {\
        return res.status(400).json({ success: false, error: "Missing required fields for payment verification." });\
      }\
      if (!key_secret) {\
        return res.status(500).json({ success: false, error: "Razorpay Key Secret is missing on the server." });\
      }\
\
      const crypto = require("crypto");\
      const generated_signature = crypto.createHmac("sha256", key_secret).update(razorpay_order_id + "|" + razorpay_payment_id).digest("hex");\
\
      if (generated_signature === razorpay_signature) {\
        res.json({ success: true, message: "Payment verified successfully" });\
      } else {\
        res.status(400).json({ success: false, error: "Payment verification failed. Signature mismatch." });\
      }\
    } catch (error: any) {\
      console.error("Razorpay Verification Error:", error);\
      res.status(500).json({ success: false, error: error.message });\
    }\
  });' server.ts
