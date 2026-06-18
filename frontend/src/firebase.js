import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyAonWkMBQcn4CsgN5Vkxn7zwdkLqO_Qtk0",
  authDomain: "ai-code-reviewer-dcd88.firebaseapp.com",
  projectId: "ai-code-reviewer-dcd88",
  storageBucket: "ai-code-reviewer-dcd88.firebasestorage.app",
  messagingSenderId: "894381809336",
  appId: "1:894381809336:web:b1a04144d22614e7ec5e4d",
  measurementId: "G-5W469STR7F"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);