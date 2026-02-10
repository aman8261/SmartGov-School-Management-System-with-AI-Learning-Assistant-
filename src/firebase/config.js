// Firebase Configuration for SmartGov Plus
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
    apiKey: "AIzaSyCnxnocu0_rab-SDgMlNalO6utLJNcblCU",
    authDomain: "smartgov-plus-school.firebaseapp.com",
    projectId: "smartgov-plus-school",
    storageBucket: "smartgov-plus-school.firebasestorage.app",
    messagingSenderId: "213073201737",
    appId: "1:213073201737:web:fea1b146b630bfc7b30d98"
};

// Initialize Firebase - Main App
const app = initializeApp(firebaseConfig);

// Secondary App for creating users without affecting main auth session
const secondaryApp = initializeApp(firebaseConfig, 'SecondaryApp');

// Initialize Services
export const auth = getAuth(app);
export const secondaryAuth = getAuth(secondaryApp); // Use this for creating new users
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
