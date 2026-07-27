#!/bin/bash
sed -i 's/        handler: function (response: any) {/        handler: async function (response: any) {/' src/App.tsx
sed -i 's/          triggerToast("✅ Payment successful! Processing...");/          triggerToast("✅ Payment processing... Verifying...");/' src/App.tsx
