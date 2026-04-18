import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, signInAnonymously } from "firebase/auth";

// 請確保這裡填的是你自己的 Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyD2uDkee0t6gpwhDglsVIuWeUjDMJwDt0c",
  authDomain: "roammate-259b3.firebaseapp.com",
  projectId: "roammate-259b3",
  storageBucket: "roammate-259b3.firebasestorage.app",
  messagingSenderId: "106895927809",
  appId: "1:106895927809:web:259006ca86c834f97b2e00"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

export const loginAnonymously = async () => {
  try {
    const userCredential = await signInAnonymously(auth);
    return userCredential.user;
  } catch (error) {
    console.error("匿名登入失敗", error);
  }
};