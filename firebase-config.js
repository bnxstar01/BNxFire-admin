// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

/ Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBjA3AWA9DlxOzPu8Ki0rhlwQskmTaybyk",
  authDomain: "android-efedb.firebaseapp.com",
  databaseURL: "https://android-efedb-default-rtdb.firebaseio.com",
  projectId: "android-efedb",
  storageBucket: "android-efedb.firebasestorage.app",
  messagingSenderId: "396128797610",
  appId: "1:396128797610:web:8adf31ea4d48446c82e1d3",
  measurementId: "G-HR6MDSXJPT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };