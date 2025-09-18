
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBnURI2_G-t1f0eZag2mg9Vx3bcVxOX5jI",
  authDomain: "studio-3497074575-eca78.firebaseapp.com",
  projectId: "studio-3497074575-eca78",
  storageBucket: "studio-3497074575-eca78.appspot.com",
  messagingSenderId: "751566688144",
  appId: "1:751566688144:web:3edda4c6913d527ce86d15"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

const firestore = getFirestore(app);
const storage = getStorage(app);
const auth = getAuth(app);

export { app, firestore, storage, auth };
