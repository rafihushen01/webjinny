
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "webjinny-fd9cf.firebaseapp.com",
  projectId: "webjinny-fd9cf",
  storageBucket: "webjinny-fd9cf.firebasestorage.app",
  messagingSenderId: "398499063764",
  appId: "1:398499063764:web:5254a7076bb1231679d841",
  measurementId: "G-KH3C6K6YD0"
};


const app = initializeApp(firebaseConfig);
const auth=getAuth(app)
const provider=new GoogleAuthProvider(
)
export {auth,provider}