import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// ⚡ REPLACE WITH YOUR REAL CONFIG BELOW ⚡
const firebaseConfig = {
  apiKey: "AIzaSyDnTHp8OEgfLLKbs_PGFx2hLfbVelF6lEw",
  authDomain: "dossy-movie-reviews.firebaseapp.com",
  projectId: "dossy-movie-reviews",
  storageBucket: "dossy-movie-reviews.firebasestorage.app",
  messagingSenderId: "1077296212105",
  appId: "1:1077296212105:web:72cfef8bc93268ec7b7e58"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export default app;