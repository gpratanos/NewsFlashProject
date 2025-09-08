
// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getMessaging } from "firebase/messaging";

// Your web app's Firebase configuration
const firebaseConfig = {"apiKey":"some-api-key","authDomain":"newsroom-2024.firebaseapp.com","projectId":"newsroom-2024","storageBucket":"newsroom-2024.appspot.com","messagingSenderId":"367258383836","appId":"1:367258383836:web:600e84c9651a82d00c3b53"};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

// Conditional Auth and Messaging initialization
export const auth = (typeof window !== 'undefined') ? getAuth(app) : ({} as any); // Return a mock for server
export const messaging = (typeof window !== 'undefined') ? getMessaging(app) : null;
