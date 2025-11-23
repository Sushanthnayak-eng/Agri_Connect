/***************************************************
 * Import Required Firebase Modules
 * - initializeApp → Starts Firebase
 * - getAuth, onAuthStateChanged → Authentication
 * - signOut → Logout functionality
 * - getFirestore, getDoc, doc → Fetch user data
 ***************************************************/
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.11.1/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.11.1/firebase-auth.js";
import { getFirestore, getDoc, doc } from "https://www.gstatic.com/firebasejs/10.11.1/firebase-firestore.js";

/***************************************************
 * Firebase Configuration
 * Replace with your actual Firebase config details
 ***************************************************/
const firebaseConfig = {
    apiKey: "AIzaSyCAv4QSlu4N8yYhJ81hWh_DQcDRUZFEDBk",
    authDomain: "login-form-739ab.firebaseapp.com",
    projectId: "login-form-739ab",
    storageBucket: "login-form-739ab.appspot.com",
    messagingSenderId: "812982247744",
    appId: "1:812982247744:web:0404a33ede46a4b6511aa5",
    measurementId: "G-7R5ZNNVJDP"
};

/***************************************************
 * Initialize Firebase Services
 ***************************************************/
const app = initializeApp(firebaseConfig);
const auth = getAuth();          // Firebase Authentication instance
const db = getFirestore();       // Firestore database instance

/***************************************************
 * CHECK LOGIN STATUS
 * onAuthStateChanged → Runs when Firebase detects login/logout
 ***************************************************/
onAuthStateChanged(auth, (user) => {

    // Get stored user ID from localStorage
    const loggedInUserId = localStorage.getItem('loggedInUserId');

    if (loggedInUserId) {

        console.log("User logged in:", user);

        // Reference to Firestore document /users/<UID>
        const docRef = doc(db, "users", loggedInUserId);

        /***************************************************
         * Fetch user data from Firestore
         ***************************************************/
        getDoc(docRef)
            .then((docSnap) => {
                if (docSnap.exists()) {

                    // Extract data from Firestore document
                    const userData = docSnap.data();

                    // Display user data on homepage
                    document.getElementById('loggedUserFName').innerText = userData.firstName;
                    document.getElementById('loggedUserLName').innerText = userData.lastName;
                    document.getElementById('loggedUserEmail').innerText = userData.email;

                } else {
                    console.log("No matching user document found in Firestore.");
                }
            })
            .catch((error) => {
                console.log("Error fetching document:", error);
            });

    } else {
        console.log("No user ID found in localStorage — user may not be logged in.");
    }
});

/***************************************************
 * LOGOUT FUNCTIONALITY
 ***************************************************/
const logoutButton = document.getElementById('logout');

// When user clicks logout
logoutButton.addEventListener('click', () => {

    // Remove stored user ID
    localStorage.removeItem('loggedInUserId');

    // Sign out from Firebase Auth
    signOut(auth)
        .then(() => {
            // Redirect user to login page
            window.location.href = 'index.html';
        })
        .catch((error) => {
            console.error('Error signing out:', error);
        });
});
