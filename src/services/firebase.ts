import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB2mFReLkrey7iT5GZ9a2uyr_3z9_dVYZE",
  authDomain: "csp1-6a50f.firebaseapp.com",
  projectId: "csp1-6a50f",
  storageBucket: "csp1-6a50f.firebasestorage.app",
  messagingSenderId: "16441139102",
  appId: "1:16441139102:web:60ceeb9a89148706f0008f",
  measurementId: "G-0SE2Y9BG4Q"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };

