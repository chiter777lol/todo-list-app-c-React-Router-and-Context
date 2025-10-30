import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyBQGHMdxW7JbAmrOm79KQS_KAu5Y3gslQA",
  authDomain: "todo-list-app-5d374.firebaseapp.com",
  databaseURL: "https://todo-list-app-5d374-default-rtdb.europe-west1.firebasedatabase.app/",
  projectId: "todo-list-app-5d374",
  storageBucket: "todo-list-app-5d374.firebasestorage.app",
  messagingSenderId: "759081568173",
  appId: "1:759081568173:web:75baa0458ed247be128324"
};


const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
