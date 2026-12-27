LINKORA / SUBLIMELOGS — PHASE 3 TARGETED FIX

BASELINE
This build was made from the uploaded LINKORA-PHASE3-LOCAL-TEST.zip. Existing CMS, gift, number, customer dashboard, history, receipt, tracking, and admin features were otherwise retained.

ONLY TARGETED CHANGES
1. Number purchase save / false offline message:
   - Customer order and active demo number session are now saved in one Firestore batch.
   - The order payload includes both uid and userId, as required by the supplied Firestore rules.
   - Error messages distinguish permission, authentication, and temporary service errors instead of calling every failure an internet problem.
   - Account-history errors now show a more specific message.

2. CMS branding performance and animation:
   - Last successfully loaded public CMS data is cached locally and applied immediately on the next visit.
   - Firestore CMS refresh runs in the background with a bounded wait; a slow refresh no longer blocks the page or holds a full-screen loader over it.
   - The compact brand indicator appears only when the CMS has not resolved quickly. The brand word sweeps from left to right while rotating through a full circle, with a circular spinner.
   - The phone preview logo on auth.html is explicitly marked as a CMS logo slot and uses the CMS logoUrl, like the other logo holders.

3. PWA installation:
   - Replaced the runtime Blob manifest with a static, served manifest.
   - Added proper 192x192 and 512x512 PNG icons.
   - Updated service worker cache version and network-first handling for HTML, JavaScript, CSS, and the manifest to reduce stale-code problems.
   - Kept the install prompt handler and service-worker registration.

TEST RESULTS
- All project JavaScript files passed Node syntax checks.
- manifest.webmanifest parsed successfully.
- Both PNG icons were checked against their declared dimensions.
- ZIP integrity checked after packaging.

IMPORTANT PWA NOTE
The static install manifest currently uses the observed current brand label SUBLIMELOGS and a neutral app icon. A browser-installed Android app may retain the name/icon captured at install time; remove the old installed app and install again to test the corrected app-drawer entry. Future CMS-driven changes to the installed app name/icon require a server-served dynamic manifest/icon endpoint and may still require reinstalling or OS refresh. The website's visible logo and favicon remain CMS-driven.

FIREBASE NOTE
The supplied FIRESTORE-RULES.txt requires userId and uid on customer order creation. The number purchase code now supplies both. Publish the supplied rules to the separate Firebase test project if they have not already been published. No production rules were changed remotely.

LOCAL TESTING
Run from Termux with:
cd ~/storage/shared/Download && unzip -o LINKORA-PHASE3-FIXED-LOCAL-TEST.zip -d ~/LINKORA-PHASE3-FIXED-TEST && cd ~/LINKORA-PHASE3-FIXED-TEST/otps-main && python -m http.server 8107 --bind 127.0.0.1
Then open http://127.0.0.1:8107

No GitHub push or production deployment was performed.
