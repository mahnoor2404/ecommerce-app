// src/services/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBHHgU4Cn_mb4NA_nslBV-4ZRCsijv5Vv8",
  authDomain: "ecommerceapp-4e1b8.firebaseapp.com",
  projectId: "ecommerceapp-4e1b8",
  storageBucket: "ecommerceapp-4e1b8.firebasestorage.app",
  messagingSenderId: "249907054830",
  appId: "1:249907054830:web:a7458d53aee05195448bff"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
