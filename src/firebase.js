import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyCA8KUi11nIvEd-_c0jkXgqFDRQd4E6j-k",
  authDomain: "braindump-app-489c9.firebaseapp.com",
  projectId: "braindump-app-489c9",
  storageBucket: "braindump-app-489c9.firebasestorage.app",
  messagingSenderId: "874433433283",
  appId: "1:874433433283:web:ffbfca694612bae409dc76"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
