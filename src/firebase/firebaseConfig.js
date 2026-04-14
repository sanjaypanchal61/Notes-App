import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCYnUPn4eqmyuhdvHga8hp3G9Mv2CfUVEk",
  authDomain: "notes-app-854ed.firebaseapp.com",
  projectId: "notes-app-854ed",
  storageBucket: "notes-app-854ed.firebasestorage.app",
  messagingSenderId: "652364195541",
  appId: "1:652364195541:web:5926bec72c1136e3cae45c",
  measurementId: "G-BLLDC0RSHQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Auth export
export const auth = getAuth(app);

// Firestore export
export const db = getFirestore(app);