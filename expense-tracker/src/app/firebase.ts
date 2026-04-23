import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBlVRGXupkvP5VbMmB5SuxmQkToecwKJFU",
  authDomain: "expense-tracker313.firebaseapp.com",
  projectId: "expense-tracker313",
  storageBucket: "expense-tracker313.firebasestorage.app",
  messagingSenderId: "48680171845",
  appId: "1:48680171845:web:5d1b534ad9d2b88a48262c"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

