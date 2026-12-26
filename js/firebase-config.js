import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

export const firebaseConfig = {
  apiKey: "AIzaSyCNTi1TTEpfX5FqeW2c4KeDu5SrZBNVyuo",
  authDomain: "perfumes-b244b.firebaseapp.com",
  projectId: "perfumes-b244b",
  storageBucket: "perfumes-b244b.firebasestorage.app",
  messagingSenderId: "784816486115",
  appId: "1:784816486115:web:f89b4241f8303607a237d6",
  measurementId: "G-VQ6YQ62NYY"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);