// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// Your web app's Firebase configuration

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "webgenie-4fc93.firebaseapp.com",
  projectId: "webgenie-4fc93",
  storageBucket: "webgenie-4fc93.firebasestorage.app",
  messagingSenderId: "713006915480",
  appId: "1:713006915480:web:480b0c41f0e68c0584d5ed",
  measurementId: "G-J1J30E2GD2",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };
