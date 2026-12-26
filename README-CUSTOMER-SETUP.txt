LINKORA CUSTOMER REGISTRATION + DASHBOARD TEST

1. Firebase Authentication > Sign-in method: Email/Password must be enabled.
2. Firestore > Rules: replace the current rules with FIRESTORE-RULES.txt and Publish.
3. Keep the existing admins/{SUPER_ADMIN_UID} document unchanged. It must have role=super_admin and status=active.
4. Serve this folder over localhost (do not open HTML files directly).
5. Open /auth.html, choose Create account, enter a unique username, email and password (8+ characters).
6. Successful registration creates Authentication user, users/{uid}, and usernames/{lowercase-username} in one Firestore transaction, then opens dashboard.html.
7. Log out and test customer login with the new customer email/password. The Super Admin login continues to route to admin-dashboard.html.

Username policy: 3–20 characters; letters, numbers and underscores only; case-insensitive uniqueness.

IMPORTANT TEST MODE NOTES:
- Virtual number prices, purchases and OTP are simulated locally. No live number provider or real OTP is connected.
- Gift catalogue and checkout are still placeholders.
- Wallet and payment processing are not enabled.
- Never use demo OTP values for real account verification.

LINKORA INTERNATIONAL GIFT STORE (NEW)
- Open gifts.html. It is a standalone public storefront; browsing does not require login.
- Product and category records are loaded from Firestore, not hard-coded sample cards.
- The store reads published documents from gift_products and gift_categories where status='active'.
- Admins manage the catalogue by creating/updating those Firestore documents. The next admin-dashboard build can provide a proper product/category management interface.
- Gift products should include: name, description, shortDescription, categoryId, categoryName, price (number), currency (e.g. GBP, USD, NGN), imageUrl (hosted image URL), status ('draft' or 'active'), visible (boolean), inStock (boolean), available (boolean), deliveryCountries (array), featuredOrder (number), createdAt (timestamp).
- Gift categories should include: name, status ('draft' or 'active'), visible (boolean), sortOrder (number).
- Only active catalogue records are public. Active admins and Super Admins can manage catalogue records under the updated Firestore rules.
- Visitors can search, filter, sort, view product details and add published products to a local basket. The basket persists in that browser.
- Checkout prompts for authentication only when the visitor proceeds from the basket. After sign-in/registration, the visitor returns to checkout.
- Checkout currently collects delivery details as a local draft only. No payment provider, order submission, delivery calculation or order tracking has been connected. The page explicitly does not create a paid order.
- Product cards use a fixed three-column grid at desktop and mobile widths as requested. Very narrow screens keep three columns, with compact card sizing.

FIRESTORE CATALOGUE DOCUMENT EXAMPLES (CREATE THROUGH FIREBASE CONSOLE)
Collection: gift_categories
Document ID: flowers
Fields: name='Flowers', status='active', visible=true, sortOrder=1

Collection: gift_products
Document ID: use a unique product ID
Fields: name, description, shortDescription, categoryId='flowers', categoryName='Flowers', price=45, currency='GBP', imageUrl='https://your-approved-image-host/product.jpg', status='active', visible=true, inStock=true, available=true, deliveryCountries=['United Kingdom'], featuredOrder=1, createdAt=Firestore timestamp.

Do not create sample/test product records for production. Add only real products, real prices, approved product images and confirmed delivery destinations.

ADMIN CONTROL CENTRE (INITIAL MODULE)
- Open admin-dashboard.html after signing in with an active admin account.
- The dashboard verifies admins/{uid}; only active admin and super_admin accounts can enter.
- Gift products are stored in gift_products. Required fields: name, categoryId, imageUrl, price, currency. Description and shortDescription are supported. Optional fields include discountPrice, discountLabel, availableQuantity, lowStockThreshold, deliveryCountries, featured and displayOrder.
- Categories are stored in gift_categories. Create a category before creating products.
- Stock adjustments update gift_products.availableQuantity and create immutable-by-admin stock_movements records. Quantity and low-stock threshold are optional product fields.
- Classification settings are stored in gift_display_rules/default. They configure thresholds for hot items, recommendations (unique customer count threshold), best sellers and new arrivals. These settings are saved but the storefront's automatic classification display logic still needs to be connected in a subsequent integration step.
- Website settings are stored in site_content/global. The CMS form saves central content settings, but the public pages must be wired to read these settings before changes appear on the live storefront. Product and category images can be selected directly from a phone or computer in the admin browser and uploaded to Cloudinary. The current upload configuration uses cloud name `dmbjrohtn` and unsigned upload preset `pelumi`; the preset must be enabled for unsigned image uploads in Cloudinary. The CMS logo, favicon and hero image fields still require URLs in this release.
- Dashboard charts use actual gift_orders records. No sample data is generated. If the database has no orders, the charts will correctly show zero activity.
- Order status management expects gift_orders documents. The existing checkout flow does not yet create paid orders or integrate a payment provider; do not treat this module as a live payment/fulfilment system until order creation, payment verification and fulfilment integrations are completed.
- Virtual number provider controls are not included in this initial admin release; they will be added when the provider API is selected.
- After updating, publish the complete FIRESTORE-RULES.txt contents in Firebase Console > Firestore Database > Rules.


DIRECT IMAGE UPLOAD (ADMIN)
- In Gift products > Add product, use the Product image file picker to select an image from your phone gallery/files or computer. No image URL needs to be pasted.
- Category images also support direct file selection.
- Images are uploaded to Cloudinary folders `linkora/products` and `linkora/categories`; the returned secure URL is saved in Firestore.
- Accepted files: image formats supported by the browser/Cloudinary; maximum 10 MB.
- Cloudinary unsigned upload preset `pelumi` must be enabled for unsigned uploads. If upload returns an error, check Cloudinary Console > Settings > Upload > Upload presets and confirm that preset exists and is unsigned.


ADMIN IMAGE UPLOAD + CMS UPDATE
- Product images are selected directly from the phone/computer using the Upload images button. A product supports 1 to 7 images. The images are uploaded to Cloudinary and their URLs are stored in gift_products.images; imageUrl stores the first image for compatibility with older storefront code.
- Product details now show the uploaded image gallery.
- Optional discount/quantity/threshold fields are omitted on create. FieldValue.delete() is only used in update operations, never in addDoc(), fixing the Firestore publish/create warning.
- Website CMS includes editable site name, announcement banner (the existing blue rectangle), homepage heading/text, contact details, featured heading, footer text, logo and favicon uploads, five hero carousel image slots, and two other homepage photography slots.
- Media management provides a central upload library stored in the Firestore site_media collection; files themselves are stored in Cloudinary. Product/category uploads and CMS hero/brand uploads also use Cloudinary.
- Cloudinary configuration currently uses cloud name dmbjrohtn and unsigned upload preset pelumi. The preset must allow unsigned image uploads.
- Publish the updated FIRESTORE-RULES.txt. Public read is enabled only for site_content so the public homepage can load its CMS-managed settings; site_media remains admin-only.
- SEO fields have been removed from the CMS interface.
