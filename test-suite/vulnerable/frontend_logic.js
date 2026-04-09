// DANGER: Hardcoded API Key
const API_KEY = "hcL_internal_prod_key_99x";

function displayMessage(userInput) {
    const welcomeBox = document.getElementById("welcome");
    
    // DANGER: XSS vulnerability using innerHTML
    welcomeBox.innerHTML = "Welcome back, " + userInput + "!";
}