LINKORA AUTHENTICATION TEST

1. Firebase Authentication Email/Password must be enabled.
2. Firestore must contain admins/{YOUR_AUTH_UID} with role=super_admin and status=active.
3. In Firestore > Rules, publish the contents of FIRESTORE-RULES.txt.
4. Serve this folder over localhost (not by opening auth.html as a file).
5. Open /auth.html and sign in with the Super Admin email/password.
6. Successful admin verification opens /admin-dashboard.html.

Registration is intentionally held for the next stage. This test package routes existing admin accounts only. The admin document is protected from client-side self-creation. Do not allow public users to write to admins.
