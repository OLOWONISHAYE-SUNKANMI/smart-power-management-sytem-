// firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; 
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDydlNyT5APhs0njT4AZ5Pg4yLI-pK2Ic8",
  authDomain: "smart-power-management-s-7b921.firebaseapp.com",
  projectId: "smart-power-management-s-7b921",
  storageBucket: "smart-power-management-s-7b921.appspot.com", // fixed ".app" to ".appspot.com"
  messagingSenderId: "62311973353",
  appId: "1:62311973353:web:d3839a369fe0e2bf9c4b78",
  measurementId: "G-WNP3G9GVV8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Services you want to use
export const auth = getAuth(app);
export const analytics = getAnalytics(app);
