import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCLIBdALwssGzG8mluVfpwgBhu4_2GKx2U",
  authDomain: "drilltrack-erp.firebaseapp.com",
  projectId: "drilltrack-erp",
  storageBucket: "drilltrack-erp.firebasestorage.app",
  messagingSenderId: "498271594848",
  appId: "1:498271594848:web:09366d9c7b1e5d5d445605",
  measurementId: "G-8SVRP71ZRL"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
