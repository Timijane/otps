LINKORA PUBLIC CMS INTEGRATION UPDATE

This update extends the existing Admin CMS settings (Firestore: site_content/global) to the public-facing pages.

Connected pages:
- Homepage (index.html)
- Gift storefront (gifts.html)
- Sign-in / registration (auth.html)
- Customer dashboard (dashboard.html)
- Gift checkout (checkout.html)

Shared CMS values applied:
- Site name: updates page titles and visible LINKORA brand-name text.
- Logo: updates supported brand marks, store marks and phone-preview brand marks.
- Favicon: updates the browser tab icon.
- Announcement: displays the saved announcement on public pages when enabled; hides it when disabled.
- Existing homepage hero images, hero title/description, featured heading and footer text remain supported.

Navigation:
- Public navigation links are added to the sign-in, dashboard and checkout headers where the page did not previously have public navigation.
- The homepage and gift storefront retain their existing navigation.
- These links are currently standard page links; the existing CMS does not yet expose editable navigation-menu fields.

No Firebase data, authentication records, product records, admin records or production deployment were changed. The update only changes local website files.

Important existing limitations remain unchanged:
- Virtual-number pricing, availability, number delivery and OTP are still test/demo mode until a real provider API is integrated.
- Gift checkout still does not submit paid orders or process payments.
- Only fields already present in the Admin CMS are dynamically controlled. Other page copy and service labels remain part of the page content until separate CMS fields are added.

After installing, test in a private/incognito browser window. Change the site name, logo and announcement in Admin > Website CMS, save, then refresh each public page. If using an existing deployed site, upload/deploy the updated files only after local approval.
