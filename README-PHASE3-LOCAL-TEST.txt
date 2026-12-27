LINKORA PHASE 3 — LOCAL TEST BUILD

Included in this build:
- CMS-editable labels for both homepage hero CTA buttons (Website CMS > Homepage content).
- Cleaner high-contrast announcement ticker without the blue overlay.
- Consistent transparent logo treatment and slightly larger brand mark.
- Animated CMS branding loader; shows the resolved CMS brand name when available and a connection fallback on CMS failure.
- Virtual-number navigation labels remain visible on narrow screens.
- Number selection draft saved locally; simulated active number session is stored under the signed-in user's Firestore account and restored after refresh/re-login.
- Gift delivery form draft is retained locally per signed-in user.
- Simulated gift orders and virtual-number orders are saved to users/{uid}/orders and rendered in account activity.
- Tracking lookup checks the signed-in user's Firestore order history.

IMPORTANT LIMITATIONS:
- The current virtual-number feature is still DEMO MODE. There is no SMS provider adapter/API connected. No real number is reserved, no real OTP is received, and the provider's validity/expiry window cannot be known or enforced. This build deliberately does not invent a five-minute expiry. When a provider is integrated, use its activation reference, expiry and status endpoints/webhooks.
- Gift payments remain simulated. No money is charged, no supplier fulfilment is started, and tracking is a demo order reference only.
- The gift receipt continues to state that delivery/tax/fees are not calculated in demo mode.
- Customer order records are account-linked in Firestore; draft form fields remain in browser localStorage, scoped by UID. Clearing browser storage clears drafts but does not delete saved Firestore orders.

FIREBASE ACTION REQUIRED FOR TESTING:
Review FIRESTORE-RULES.txt and publish its updated rules to the separate Firebase test project before testing account history/session writes. These rules permit each signed-in customer to access only their own nested orders and number session. Do not replace production rules without explicit review/approval.

No GitHub push or production deployment has been performed.
