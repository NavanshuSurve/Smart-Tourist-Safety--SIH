// firebaseConfig.js

import { initializeApp } from "firebase/app";
import { 
  initializeAuth, 
  getReactNativePersistence 
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Your Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyAGAGMWC_Q3_6cLYIjkc9_qp6Z6hkhq99w",
  authDomain: "touristsafety-dca10.firebaseapp.com",
  projectId: "touristsafety-dca10",
  storageBucket: "touristsafety-dca10.firebasestorage.app",
  messagingSenderId: "1054917891439",
  appId: "1:1054917891439:web:f62c6764cb3d92b42d849a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Correct way: use AsyncStorage persistence
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

// Firestore DB
export const db = getFirestore(app);
