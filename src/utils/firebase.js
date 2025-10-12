// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth"; // ✅ Added getAuth

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCAV25SygBdDvGu2PdPmtu5ljKcpffMsMs",
  authDomain: "netflixgpt-8f3e3.firebaseapp.com",
  projectId: "netflixgpt-8f3e3",
  storageBucket: "netflixgpt-8f3e3.firebasestorage.app",
  messagingSenderId: "885330509159",
  appId: "1:885330509159:web:1b7dce1eaf6d9887d7c3c2",
  measurementId: "G-RQCKBDPD3K"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// ✅ Export auth instance
export const auth = getAuth(app);