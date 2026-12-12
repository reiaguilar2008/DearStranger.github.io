function showLoginForm() {
    document.getElementById("loginForm").style.display = "block";
    document.getElementById("createAccountForm").style.display = "none";
    document.getElementById("loginbox").style.marginTop = "15%";
    document.getElementById("loginTab").classList.add("selected");
    document.getElementById("signupTab").classList.remove("selected");
}
function showCreateAccountForm() {
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("createAccountForm").style.display = "block";
    document.getElementById("loginbox").style.marginTop = "8%";
    document.getElementById("loginTab").classList.remove("selected");
    document.getElementById("signupTab").classList.add("selected");
}



function showPassword() {
    let password=document.getElementById("password");
    if (password.type === "password") {
        password.type = "text";
    } else {
        password.type = "password";
    }
}
function showsignupPassword() {
    let password=document.getElementById("signupPassword");
    if (password.type === "password") {
        password.type = "text";
    } else {
        password.type = "password";
    }
}
function showConfirmPassword() {
    let password=document.getElementById("confirmPassword");
    if (password.type === "password") {
        password.type = "text";
    } else {
        password.type = "password";
    }
}
function checkPasswordMatch() {
    let password = document.getElementById("signupPassword");
    let confirmPassword = document.getElementById("confirmPassword");
    if (password.value !== confirmPassword.value) {
        confirmPassword.setCustomValidity("Passwords do not match");
    } else {
        confirmPassword.setCustomValidity("");
    }
}



//for backend
function hideError() {
    document.getElementById("wrongPassword").style.display = "none";
}
function showError() {
    document.getElementById("wrongPassword").style.display = "block";
}