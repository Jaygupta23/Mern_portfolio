import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyAmQj9wL_pdR03DP05padBwQsvpjhNosOw",
  authDomain: "portfolio-1f214.firebaseapp.com",
  projectId: "portfolio-1f214",
  storageBucket: "portfolio-1f214.appspot.com",
  messagingSenderId: "1098272533234",
  appId: "1:1098272533234:web:314b00e3cc06e54ac3fe6b",
  measurementId: "G-K8539ZWY4L",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
