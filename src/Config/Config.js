// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB2T9Gbd8jRRHHsG_vHmk7NIYU7fInpPWY",
  authDomain: "aneetta-3d8b8.firebaseapp.com",
  projectId: "aneetta-3d8b8",
  storageBucket: "aneetta-3d8b8.firebasestorage.app",
  messagingSenderId: "628447578984",
  appId: "1:628447578984:web:5b5d65a527abcc371c64dd"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const storage = getStorage(app);
const db = getFirestore(app);

export {app, auth, storage, db};