// src/firebase.js

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAiD9-kQhBF0VqgVB4qaPWIG7LyXOX4DCQ",
  authDomain: "ecommerce-bc422.firebaseapp.com",
  projectId: "ecommerce-bc422",
  storageBucket: "ecommerce-bc422.firebasestorage.app",
  messagingSenderId: "738000989770",
  appId: "1:738000989770:web:b1b28448ee6c13abec40b3",
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

export { db, auth, storage };
export default app;
