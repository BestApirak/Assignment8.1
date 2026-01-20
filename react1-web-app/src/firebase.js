// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDmZ1P8OB0Lwt0hYfysxB20MFu_3ZpoJXo",
  authDomain: "best-apirak020.firebaseapp.com",
  projectId: "best-apirak020",
  storageBucket: "best-apirak020.firebasestorage.app",
  messagingSenderId: "240706788008",
  appId: "1:240706788008:web:1945d0d0bdd41839f3c09d",
  measurementId: "G-CSPQ35G20Q"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth =getAuth(app);
export const db = getFirestore(app);