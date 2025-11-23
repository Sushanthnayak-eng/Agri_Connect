/***************************************************
 * Correct Firebase Imports
 ***************************************************/
// Import Firebase core SDK (required to use any Firebase services)
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";

// Import Firebase Authentication functions
import { 
    getAuth,                        // To initialize Firebase Authentication service
    createUserWithEmailAndPassword, // To register new users
    signInWithEmailAndPassword,
    sendPasswordResetEmail,
    sendEmailVerification     // To log in existing users
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

// Import Firestore database functions
import { 
    getFirestore,   // Initialize Firestore database
    setDoc,         // Used to write user data to Firestore
    doc             // To reference a document path inside Firestore
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

// Import analytics (optional)
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-analytics.js";


/***************************************************
 * Firebase Configuration
 ***************************************************/
// This object contains the keys needed to connect your website to Firebase
const firebaseConfig = {
    apiKey: "AIzaSyCAv4QSlu4N8yYhJ81hWh_DQcDRUZFEDBk", // Secret key for authentication
    authDomain: "login-form-739ab.firebaseapp.com",      // Authentication domain
    projectId: "login-form-739ab",                       // Firebase project ID

    /* FIXED AND CORRECT storage bucket */
    storageBucket: "login-form-739ab.appspot.com",       // Your Firebase storage bucket

    messagingSenderId: "812982247744",                   // Sender ID (for notifications)
    appId: "1:812982247744:web:0404a33ede46a4b6511aa5",  // App ID used by Firebase
    measurementId: "G-7R5ZNNVJDP"                        // ID for Google Analytics
};


/***************************************************
 * Initialize Firebase Services
 ***************************************************/
// Create the Firebase app using the config above
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication service
const auth = getAuth(app);

// Initialize Firestore Database
const db = getFirestore(app);

// Initialize Analytics (optional)
const analytics = getAnalytics(app);


/***************************************************
 * Helper Function: Display Messages in UI
 ***************************************************/
// Function to show success/error messages inside the form
function showMessage(message, divId) {
    const msgDiv = document.getElementById(divId); // Get the message div
    msgDiv.style.display = "block";                // Make it visible
    msgDiv.innerHTML = message;                    // Set the message text
}


/***************************************************
 * SIGN UP FUNCTION (Create Account)
 ***************************************************/
// When user clicks the "Sign Up" button
document.getElementById("submitSignUp").addEventListener("click", function(event) {
    event.preventDefault(); // Stop page refresh during form submit

    // Get all input values
    const email = document.getElementById("rEmail").value;
    const password = document.getElementById("rPassword").value;
    const firstName = document.getElementById("fName").value;
    const lastName = document.getElementById("lName").value;

    // Create user in Firebase Authentication
    createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => { // If successful:

            const user = userCredential.user; // Get user object

            // Send verification email
            sendEmailVerification(user)
                .then(() => {
                    showMessage("Verification email sent! Check your inbox.", "signUpMessage");
                })
                .catch((error) => {
                    showMessage("Error sending verification email: " + error.message, "signUpMessage");
                });

            // Save extra user data into Firestore database
            setDoc(doc(db, "users", user.uid), {
                firstName: firstName, // Store first name
                lastName: lastName,   // Store last name
                email: email          // Store email
            });

            showMessage("Account Created Successfully!", "signUpMessage");

            // Redirect user after a short delay
            setTimeout(() => {
                window.location.href = "homepage.html"; // Go to homepage
            }, 1500);
        })

        .catch((error) => { // If failed:
            if (error.code === "auth/email-already-in-use") {
                showMessage("Email is already registered!", "signUpMessage");
            } else {
                showMessage("Error: " + error.message, "signUpMessage");
            }
        });
});


/***************************************************
 * SIGN IN FUNCTION (Login)
 ***************************************************/
// When user clicks the "Sign In" button
document.getElementById("submitSignIn").addEventListener("click", function(event) {
    event.preventDefault(); // Prevent form reload

    // Get login email + password
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // Log user into Firebase Auth
    signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => { // If login success:

            if (!userCredential.user.emailVerified) {
                showMessage("Please verify your email before logging in.", "signInMessage");
                return;
            }
        // If login success:
            showMessage("Login Successful!", "signInMessage");

            // Save user ID for further use in the website
            localStorage.setItem("loggedInUserId", userCredential.user.uid);

            // Redirect to homepage
            setTimeout(() => {
                window.location.href = "homepage.html";
            }, 1000);
        })

        .catch((error) => { // If login failed:

            if (error.code === "auth/invalid-credential") {
                showMessage("Incorrect Email or Password", "signInMessage");
            } else {
                showMessage("Error: " + error.message, "signInMessage");
            }
        });
});
document.getElementById("forgotPassword").addEventListener("click", function () {
    const email = document.getElementById("email").value;

    if (!email) {
        showMessage("Please enter your email to reset password.", "signInMessage");
        return;
    }

    sendPasswordResetEmail(auth, email)
        .then(() => {
            showMessage("Password reset email sent! Check your inbox.", "signInMessage");
        })
        .catch((error) => {
            showMessage("Error: " + error.message, "signInMessage");
        });
});
