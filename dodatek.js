const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");

let attempts = localStorage.getItem("loginAttempts")
    ? parseInt(localStorage.getItem("loginAttempts"))
    : 0;

let lockUntil = localStorage.getItem("lockUntil")
    ? parseInt(localStorage.getItem("lockUntil"))
    : 0;

loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const now = Date.now();

    if (now < lockUntil) {
        const seconds = Math.ceil((lockUntil - now) / 1000);
        showError(`Zbyt wiele prób. Spróbuj za ${seconds}s.`);
        return;
    }

    const login = loginForm.querySelector('input[type="text"]').value;
    const password = loginForm.querySelector('input[type="password"]').value;

    // FAKE poprawne dane (symulacja)
    if (login === "admin" && password === "Haslo123") {
        localStorage.removeItem("loginAttempts");
        localStorage.removeItem("lockUntil");
        showSuccess("Zalogowano pomyślnie!");
        return;
    }

    attempts++;
    localStorage.setItem("loginAttempts", attempts);

    if (attempts >= 3) {
        lockUntil = Date.now() + 10000; // 10 sekund blokady
        localStorage.setItem("lockUntil", lockUntil);
        localStorage.setItem("loginAttempts", 0);
        showError("Za dużo prób. Konto tymczasowo zablokowane.");
    } else {
        showError("Nieprawidłowy login lub hasło.");
    }
});

function showError(text) {
    loginMessage.textContent = text;
    loginMessage.className = "form-message error";
    loginMessage.style.display = "block";
}

function showSuccess(text) {
    loginMessage.textContent = text;
    loginMessage.className = "form-message success";
    loginMessage.style.display = "block";
}