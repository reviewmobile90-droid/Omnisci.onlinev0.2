#!/bin/bash
sed -i 's/if (!selectedPlanDetails) return;/if (!selectedPlanDetails) return;\n\n    if (paymentMode === "razorpay") {\n      handleRazorpayCheckout();\n      return;\n    }/' src/App.tsx
