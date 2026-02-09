const form = document.getElementById("form");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const cpassword = document.getElementById("cpassword");

form.addEventListener("submit", function (e) {
    e.preventDefault(); 

    validateInputs();
});

function validateInputs() {
    
    if (username.value.trim() === "") {
        setError(username, "Username is required");
    } else {
        setSuccess(username);
    }

    
    if (email.value.trim() === "") {
        setError(email, "Email is required");
    } else if (!isValidEmail(email.value.trim())) {
        setError(email, "Enter a valid email");
    } else {
        setSuccess(email);
    }

    
    if (password.value.trim() === "") {
        setError(password, "Password is required");
    } else if (password.value.length < 6) {
        setError(password, "Password must be at least 6 characters");
    } else {
        setSuccess(password);
    }


    if (cpassword.value.trim() === "") {
        setError(cpassword, "Conform password is required");
    } else if (cpassword.value !== password.value) {
        setError(cpassword, "Passwords do not match");
    } else {
        setSuccess(cpassword);
    }
}

function setError(input, message) {
    const inputGroup = input.parentElement;
    const errorDiv = inputGroup.querySelector(".error");
    errorDiv.innerText = message;
    inputGroup.classList.add("error");
    inputGroup.classList.remove("success");
}

function setSuccess(input) {
    const inputGroup = input.parentElement;
    const errorDiv = inputGroup.querySelector(".error");
    errorDiv.innerText = "";
    inputGroup.classList.add("success");
    inputGroup.classList.remove("error");
}
