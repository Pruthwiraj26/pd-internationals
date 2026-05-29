import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCFsN259_-LdBwaA0ib-nkee3OXEQjrfKM",
  authDomain: "pd-internations.firebaseapp.com",
  projectId: "pd-internations",
  storageBucket: "pd-internations.firebasestorage.app",
  messagingSenderId: "703824348265",
  appId: "1:703824348265:web:15c79329e17af903680ef8",
  measurementId: "G-KS29PB4SRF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);
