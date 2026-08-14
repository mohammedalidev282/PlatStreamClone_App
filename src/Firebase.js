// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth,GoogleAuthProvider} from "firebase/auth";
import {getFirestore,serverTimestamp} from "firebase/firestore"
const firebaseConfig = {
  apiKey: "AIzaSyATwLgO_ZhM7ICTppvu-qE0kaOYN7dyoLI",
  authDomain: "yt-clone-app-307d7.firebaseapp.com",
  projectId: "yt-clone-app-307d7",
  storageBucket: "yt-clone-app-307d7.firebasestorage.app",
  messagingSenderId: "431179053670",
  appId: "1:431179053670:web:35db426546873188cc0ba7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db=getFirestore();
const auth=getAuth();
const provider=new GoogleAuthProvider();
const timestamp=serverTimestamp();

export {app,db,auth,provider,timestamp}