
// Do NOT hardcode API keys in client-side code.
// Load this key server-side and inject it securely (e.g., via a signed token or server-rendered config).
// const API_KEY = process.env.API_KEY;  // server-side only

function displayMessage(userInput) {
    const welcomeBox = document.getElementById("welcome");

    // Use textContent instead of innerHTML to prevent XSS —
    // textContent never interprets content as HTML.
    welcomeBox.textContent = "Welcome back, " + userInput + "!";
}
