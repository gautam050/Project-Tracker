import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyANJ1ZP1pXFAbpIHDNrPWQ_Z-qMJmivTeM",
  authDomain: "project-tracker-d1cf4.firebaseapp.com",
  databaseURL: "https://project-tracker-d1cf4-default-rtdb.firebaseio.com",
  projectId: "project-tracker-d1cf4",
  storageBucket: "project-tracker-d1cf4.firebasestorage.app",
  messagingSenderId: "936343610345",
  appId: "1:936343610345:web:fed4430aea19a1f1dca178",
  measurementId: "G-4FRP38500Z",
};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);
export default app;
