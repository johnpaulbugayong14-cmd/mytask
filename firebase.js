import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyCsCvM6oi3BW2Da_6aiAPldvyEwkjQxA1k",
  authDomain: "task-app-fd87f.firebaseapp.com",
  projectId: "task-app-fd87f",
  storageBucket: "task-app-fd87f.firebasestorage.app",
  messagingSenderId: "171612784526",
  appId: "1:171612784526:web:2fa6fffe4b1157aba986df",
  measurementId: "G-7LFKN007CG"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
