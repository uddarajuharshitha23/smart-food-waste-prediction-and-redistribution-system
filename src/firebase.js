import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBjELHhC2y610BpAJW7qM1mNM3-VnTZ5CE",
  authDomain: "smart-food-waste-system-d35c7.firebaseapp.com",
  projectId: "smart-food-waste-system-d35c7",
  storageBucket: "smart-food-waste-system-d35c7.firebasestorage.app",
  messagingSenderId: "876617863319",
  appId: "1:876617863319:web:eb49689fd0ad77332099d2",
  measurementId: "G-Z1K4P51DZ1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication
export const auth = getAuth(app);

// Initialize Firestore
export const db = getFirestore(app);

export default app;