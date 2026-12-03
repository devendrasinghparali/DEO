
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyCxk16OtY3tvYgp8QVjDp4_l3rp5I0ychg",
  authDomain: "th-mandsaur.firebaseapp.com",
  projectId: "th-mandsaur",
  storageBucket: "th-mandsaur.firebasestorage.app",
  messagingSenderId: "118485242902",
  appId: "1:118485242902:web:754be2fec87bd113b59137"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, auth, db, storage };
