// LINKORA Firebase project configuration
// This web config identifies the Firebase project; it is not an admin secret.
const firebaseConfig = {
  apiKey: "AIzaSyC9GdErAd9P80Kni5kd3ecUvj6Sh2t_fkM",
  authDomain: "otps-66f61.firebaseapp.com",
  projectId: "otps-66f61",
  storageBucket: "otps-66f61.firebasestorage.app",
  messagingSenderId: "606554471139",
  appId: "1:606554471139:web:12e3c0d3ed5e7529a723d6",
  measurementId: "G-4E2DPZCSG2"
};
if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
const linkoraAuth = firebase.auth();
const linkoraDb = firebase.firestore();

// Expose shared Firebase services to the public CMS bridge on every page.
window.linkoraAuth = linkoraAuth;
window.linkoraDb = linkoraDb;
