//Selecting the elements
const form = document.getElementById("registrationForm");

const usernameInput = document.getElementById("username");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
//Get the spans where the error messages will show
const usernameError = document.getElementById("usernameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");

const successMessage = document.getElementById("successMessage");

// When the page loads check if a username was saved before
const savedUsername = localStorage.getItem("username");
if (savedUsername) {
  usernameInput.value = savedUsername;
}
// Validation functions
// // each function checks one field with the Constraint Validation API
// sets a custom message and shows it in the <span>.
function validateUsername() {
  if (usernameInput.validity.valueMissing) {
    usernameInput.setCustomValidity("Please enter a username.");
  } else if (usernameInput.validity.tooShort) {
    usernameInput.setCustomValidity(
      "Username must be at least 4 characters long.",
    );
  } else {
    usernameInput.setCustomValidity("");
    // clear the custom error
  }
  usernameError.textContent = usernameInput.validationMessage;
  return usernameInput.validity.valid;
}

function validateEmail() {
  if (emailInput.validity.valueMissing) {
    emailInput.setCustomValidity("We need your email address to contact you!");
  } else if (emailInput.validity.typeMismatch) {
    emailInput.setCustomValidity(
      "Please enter a valid email address, for example, name@example.com.",
    );
  } else {
    emailInput.setCustomValidity("");
  }
  emailError.textContent = emailInput.validationMessage;
  return emailInput.validity.valid;
}

function validatePassword() {
  if (passwordInput.validity.valueMissing) {
    passwordInput.setCustomValidity("Please enter a password.");
  } else if (passwordInput.validity.tooShort) {
    passwordInput.setCustomValidity(
      "Password must be at least 8 characters long.",
    );
  } else if (passwordInput.validity.patternMismatch) {
    passwordInput.setCustomValidity(
      "Password needs an uppercase letter, a lowercase letter, and a number.",
    );
  } else {
    passwordInput.setCustomValidity("");
  }
  passwordError.textContent = passwordInput.validationMessage;
  return passwordInput.validity.valid;
}

function validateConfirmPassword() {
  if (confirmPasswordInput.validity.valueMissing) {
    confirmPasswordInput.setCustomValidity("Please confirm your password.");
  } else if (confirmPasswordInput.value !== passwordInput.value) {
    // Explicit check does it match the Password field?
    confirmPasswordInput.setCustomValidity("Passwords do not match.");
  } else {
    confirmPasswordInput.setCustomValidity("");
  }
  confirmPasswordError.textContent = confirmPasswordInput.validationMessage;
  return confirmPasswordInput.validity.valid;
}

// Check each field while the user types
usernameInput.addEventListener("input", validateUsername);
emailInput.addEventListener("input", validateEmail);

passwordInput.addEventListener("input", function () {
  validatePassword();
  // If the user changes the password, the confirm field must be checked again
  if (confirmPasswordInput.value !== "") {
    validateConfirmPassword();
  }
});

confirmPasswordInput.addEventListener("input", validateConfirmPassword);

// When the user clicks Register
form.addEventListener("submit", function (event) {
  event.preventDefault();

  successMessage.textContent = "";

  // run every function so all errors show)
  const usernameOk = validateUsername();
  const emailOk = validateEmail();
  const passwordOk = validatePassword();
  const confirmOk = validateConfirmPassword();

  if (usernameOk && emailOk && passwordOk && confirmOk) {
    // All fields are valid
    successMessage.textContent = "Registration successful!";
    localStorage.setItem("username", usernameInput.value); // save the username
    form.reset(); // optional: clear the form
  } else {
    // Focus on the first invalid field
    if (!usernameOk) {
      usernameInput.focus();
    } else if (!emailOk) {
      emailInput.focus();
    } else if (!passwordOk) {
      passwordInput.focus();
    } else {
      confirmPasswordInput.focus();
    }
  }
});
