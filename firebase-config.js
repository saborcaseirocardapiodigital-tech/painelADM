import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAsiERDskS8F7VaqGXjDk4kNezVIKAqcPU",
  authDomain: "sabor-caseiro-1c4e9.firebaseapp.com",
  projectId: "sabor-caseiro-1c4e9",
  storageBucket: "sabor-caseiro-1c4e9.firebasestorage.app",
  messagingSenderId: "592573307960",
  appId: "1:592573307960:web:7b5acbf0e215412c5913a5",
  measurementId: "G-Q6TEPOY58T"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
