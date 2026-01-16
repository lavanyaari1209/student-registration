// Access form and message elements
const form = document.getElementById("registrationForm");
const message = document.getElementById("message");

// Event handling for form submission
form.addEventListener("submit", function (event) {
    event.preventDefault(); // Prevent page refresh

    // Access input values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const course = document.getElementById("course").value;

    // Validation checks
    if (name === "" || email === "" || password === "" || course === "") {
        showMessage("All fields are required!", "red");
        return;
    }

    if (!validateEmail(email)) {
        showMessage("Invalid email format!", "red");
        return;
    }

    if (password.length < 6) {
        showMessage("Password must be at least 6 characters!", "red");
        return;
    }

    // Success message
    showMessage("Registration Successful!", "green");

    // Reset form
    form.reset();
});

// Function to validate email format
function validateEmail(email) {
    return email.includes("@") && email.includes(".");
}

// Function to display messages dynamically
function showMessage(text, color) {
    message.textContent = text;
    message.style.color = color;
}
