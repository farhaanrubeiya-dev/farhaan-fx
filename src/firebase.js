import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyDWTBznrKETAOYLUWNibWHZfwDO6-aQlG8",
  authDomain: "farhaan-fx.firebaseapp.com",
  projectId: "farhaan-fx",
  storageBucket: "farhaan-fx.firebasestorage.app",
  messagingSenderId: "655591006706",
  appId: "1:655591006706:web:c8ea4e02ccfef5da440b6b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
