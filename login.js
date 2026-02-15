
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const showPasswordCheckbox = document.getElementById("showPassword");
const submitBtn = document.getElementById("submitBtn");
const usernameInfo = document.getElementById("usernameInfo");
const passwordInfo = document.getElementById("passwordInfo");
const loginForm = document.getElementById("loginForm");




function validateUsername() {
  return usernameInput.value.includes("@");
}


function validatePassword() {
  const value = passwordInput.value;
  const hasLower = /[a-z]/.test(value); 
  const hasUpper = /[A-Z]/.test(value); 
  const hasNumber = /[0-9]/.test(value); 
  const hasMinLength = value.length >= 8; 

  return hasLower && hasUpper && hasNumber && hasMinLength;
}


showPasswordCheckbox.addEventListener("change", () => {
  passwordInput.type = showPasswordCheckbox.checked ? "text" : "password";
});


function checkFormValidity() {
  const isUsernameValid = validateUsername();
  const isPasswordValid = validatePassword();


  usernameInfo.style.display = isUsernameValid ? "none" : "block";
  passwordInfo.style.display = isPasswordValid ? "none" : "block";

  
  submitBtn.style.display = (isUsernameValid && isPasswordValid) ? "block" : "none";
}


usernameInput.addEventListener("input", checkFormValidity);
passwordInput.addEventListener("input", checkFormValidity);


loginForm.addEventListener("submit", (e) => {
  e.preventDefault(); 
  window.location.href = "pelis.html";
});