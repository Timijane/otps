LINKORA — PHASE 2 LOCAL TEST BUILD

Changes in this build:
- Virtual-number purchase/dashboard styling now follows the International Gifts palette: warm white/neutral surfaces, deep navy, restrained warm accent.
- Removed blue tile/backplate styling from shared logo holders and increased brand mark and wordmark sizing.
- Public pages with CMS-pending state stay visually hidden until CMS branding is applied or the CMS fallback path is reached, preventing a flash of stale hard-coded branding.
- Gift checkout now supports an explicitly labelled LOCAL DEMO PAYMENT flow.
- Successful demo flow creates a local-only receipt and tracking ID, with print/save receipt and local tracking lookup.
- Receipt includes recipient, destination, address, items, quantities, subtotal, and transparent notes that delivery and VAT are not calculated in this demo.
- Demo order data is stored only in this browser's localStorage. It is not written to Firestore, does not charge money, does not contact a payment provider, and does not initiate fulfilment.
- Service worker cache version bumped to invalidate the previous shell cache.

IMPORTANT
This is a local interface-testing build. Demo payment/receipt/tracking records are device/browser-local and are not real payment confirmations, order records, or delivery tracking. Do not use as a production checkout. Real payment integration, server-side order creation, tax/delivery calculations, and secure cross-device tracking remain future work.

TEST
Serve the extracted folder over localhost and test the customer dashboard's Virtual Numbers view, gifts catalogue, checkout form, demo payment, receipt printing, and tracking lookup.
