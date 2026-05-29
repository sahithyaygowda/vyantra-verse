import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyAG4_r-PxFDBsPewC1_XS_2SoE42hasIVk",
    authDomain: "bridgeable-be263.firebaseapp.com",
    projectId: "bridgeable-be263",
    storageBucket: "bridgeable-be263.firebasestorage.app",
    messagingSenderId: "250040917018",
    appId: "1:250040917018:web:93d61e259b7fb06183c5a3",
    measurementId: "G-J9ZV8LTKKX"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);