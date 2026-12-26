LINKORA FRONTEND STARTER — UPDATED PREVIEW

Included:
- Original animated LINKORA welcome screen (preserved)
- Main landing page with a five-scene, video-style hero slider
- Automatic progression, previous/next controls, slide dots and timed progress bar
- Animated smartphone showcase alternating between virtual-number and gift-shopping screens
- Responsive desktop and mobile layout
- Footer credit marked with CMS content keys for future admin control

PREVIEW LOCALLY
1. Extract the ZIP.
2. Run a local server in this folder, for example: python -m http.server 8099 --bind 0.0.0.0
3. Open http://localhost:8099 on the same phone.

IMPORTANT
This is still a frontend preview. Firebase Authentication, Firestore CMS, Cloudinary uploads, provider APIs, payments, checkout and order tracking are NOT connected yet. The footer fields are identified for future CMS control, but are not editable through an admin panel yet.

The Firebase project configuration supplied by the user will be used in the next authentication/CMS implementation stage. Cloudinary details are reserved for that stage. The hero and gift photography use external Unsplash URLs and require internet access.


AUTHENTICATION PAGE PREVIEW
Open auth.html to preview the shared customer/admin/super-admin login design. The appearance switcher is intentionally scoped to auth.html and does not change the homepage theme. Registration asks for username, email and password; login asks for email and password. This is currently a front-end preview only: Firebase Authentication, unique username checks, password reset, role claims and dashboard routing are not connected yet.
