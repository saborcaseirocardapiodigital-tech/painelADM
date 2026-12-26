import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

export const firebaseConfig = {
  apiKey: "AIzaSyAs1ERDskS8F7VaqSXjDh4kNmzVIKAqcPU",
  authDomain: "sabor-caseiro-1c4e9.firebaseapp.com",
  projectId: "sabor-caseiro-1c4e9",
  storageBucket: "sabor-caseiro-1c4e9.firebasestorage.app",
  messagingSenderId: "592573307968",
  appId: "1:592573307968:web:7b9acbf8e215412c5913a5",
  measurementId: "G-Q6TEPDY88T"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
