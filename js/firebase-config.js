import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
import { getFirestore, collection, doc, getDoc, getDocs, setDoc, addDoc, updateDoc, deleteDoc, query, where, orderBy } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

// GANTI KONFIGURASI DI BAWAH INI DENGAN CONFIG PROJECT FIREBASE ANDA
export const firebaseConfig = {
  apiKey: "AIzaSyAI68HB4empSsuAyO3aEke26xWgJz05sXs",
  authDomain: "webgis-merauke-7aa03.firebaseapp.com",
  projectId: "webgis-merauke-7aa03",
  storageBucket: "webgis-merauke-7aa03.firebasestorage.app",
  messagingSenderId: "434205410258",
  appId: "1:434205410258:web:b873cc2ed942a9bf25fe0b",
  measurementId: "G-EE6Y1LY87E"
};

export const isFirebaseConfigured = !firebaseConfig.apiKey.startsWith("GANTI_DENGAN");

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export async function getUserProfile(uid) {
  if (!uid) return null;
  const snap = await getDoc(doc(db, "users", uid));
  if (!snap.exists()) return null;
  return { uid, ...snap.data() };
}

export { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged, collection, doc, getDoc, getDocs, setDoc, addDoc, updateDoc, deleteDoc, query, where, orderBy };
