// Get the form from the html
const form = document.getElementById("registrationForm");
const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const age = document.getElementById("age");

// Validate the form
form.addEventListener("submit", function(event) {
        event.preventDefault();

// Validate Full Name
if (fullName.value.trim() === "") {
        alert("Full Name cannot be empty!");
} else if (fullName.value.trim().split(" ").length <2){
        alert("Full Name must contain at least 2 words!");
}

// Validate email
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!emailPattern.test(email.value)) {
        alert("Please enter a valid email address!");
}

// Validate password
const passwordPattern = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/;
if (!passwordPattern.test(password.value)) {
        alert("Password must be at least 8 characters, with one uppercase letter, one number, and one special character!");
}

// Validate Confirm Password
if (password.value !== confirmPassword.value){
        alert("Passwords do not match!");
}

// Validate age
        if (age.value === "" || age.value < 18) {
                alert("You must be 18 or older to register!");
        } else {
                alert("Registration successful! Welcome!");
        }

});

