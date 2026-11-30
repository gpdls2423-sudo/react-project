// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASEKEY,
  authDomain: "inha-4dd07.firebaseapp.com",
  databaseURL: "https://inha-4dd07-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "inha-4dd07",
  storageBucket: "inha-4dd07.firebasestorage.app",
  messagingSenderId: "740127477808",
  appId: "1:740127477808:web:876d3c4353c0d864675df5",
  measurementId: "G-6Y4JH62EM1"

};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);