// Switching between Sign In / Sign Up forms

// Get the "Sign Up" button from the HTML using its ID
const signUpButton = document.getElementById("signUpButton");

// Get the "Sign In" button from the HTML using its ID
const signInButton = document.getElementById("signInButton");

// Get the Sign-In form container using its ID
const signInForm = document.getElementById("signIn");

// Get the Sign-Up form container using its ID
const signUpForm = document.getElementById("signup");

// When user clicks "Sign Up" button → hide Sign-In form & show Sign-Up form
signUpButton.addEventListener("click", () => {
    
    // Hide the sign-in form
    signInForm.style.display = "none";
    
    // Display the sign-up form
    signUpForm.style.display = "block";
});

// When user clicks "Sign In" button → hide Sign-Up form & show Sign-In form
signInButton.addEventListener("click", () => {

    // Hide the sign-up form
    signUpForm.style.display = "none";

    // Display the sign-in form
    signInForm.style.display = "block";
});
