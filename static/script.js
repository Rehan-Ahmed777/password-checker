const passwordInput = document.getElementById("passwordInput");
const strengthText = document.getElementById("strengthText");
const breachText = document.getElementById("breachText");

// Check strength as user types
passwordInput.addEventListener("input", () => {
    const pwd = passwordInput.value;
    let strengthScore = 0;

    if (pwd.length >= 8) strengthScore++;
    if (/[A-Z]/.test(pwd)) strengthScore++;
    if (/[0-9]/.test(pwd)) strengthScore++;
    if (/[^A-Za-z0-9]/.test(pwd)) strengthScore++;

    if (strengthScore <= 1) {
        strengthText.style.color = "red";
        strengthText.textContent = "Strength: Weak";
    } 
    else if (strengthScore === 2) {
        strengthText.style.color = "orange";
        strengthText.textContent = "Strength: Medium";
    } 
    else {
        strengthText.style.color = "green";
        strengthText.textContent = "Strength: Strong";
    }
});


// Check breach (Send API call to Flask)
async function checkBreach() {
    const password = passwordInput.value;

    if (password.trim() === "") {
        breachText.textContent = "Please enter a password.";
        return;
    }

    breachText.textContent = "Checking breaches...";

    const response = await fetch("/check_breach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: password })
    });

    const data = await response.json();

    if (data.breached) {
        breachText.textContent = `This password was found in ${data.count} breaches!`;
        breachText.style.color = "red";
    } 
    else {
        breachText.textContent = "This password has NOT been found in known breaches.";
        breachText.style.color = "green";
    }
}
