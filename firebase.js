import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyAcKtzBz3Papwi8QloH9FYJ-yk9hD1OKMg",
  authDomain: "recipes2-b15ee.firebaseapp.com",
  projectId: "recipes2-b15ee",
  storageBucket: "recipes2-b15ee.firebasestorage.app",
  messagingSenderId: "179099061205",
  appId: "1:179099061205:web:1167ef49f11ff2ecd2cb5c",
  measurementId: "G-1ZGPERTXWS"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);
