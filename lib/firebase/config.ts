import type { FirebaseOptions } from "firebase/app";

// Public Firebase Web SDK config for the "CRM Web" app registered in the
// `mkthacker-crm` project. Safe to commit: it is not a secret (see AGENTS.md) —
// Firestore/Storage security rules, not this config, are what protect data.
export const firebaseConfig: FirebaseOptions = {
  apiKey: "AIzaSyByyZw93oHnX8_ev-OD29Js7gz8GVSOc6w",
  authDomain: "mkthacker-crm.firebaseapp.com",
  projectId: "mkthacker-crm",
  storageBucket: "mkthacker-crm.firebasestorage.app",
  messagingSenderId: "619732201613",
  appId: "1:619732201613:web:1d902c46364d36c482b2c4",
};
