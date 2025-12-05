import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyBqlhIr8eMXumxBWtslAkKCEUMRmXX1-m0",
  authDomain: "fir-course-52bfb.firebaseapp.com",
  projectId: "fir-course-52bfb",
  storageBucket: "fir-course-52bfb.firebasestorage.app",
  messagingSenderId: "153939419074",
  appId: "1:153939419074:web:3361d236a740d2a531405b",
  measurementId: "G-7ZDKS23MTY"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)
export const googleProvider = new GoogleAuthProvider()

export const db = getFirestore(app)