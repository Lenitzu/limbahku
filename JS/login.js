const form = document.querySelector("form");
const emailInput = document.querySelector('input[type="email"]');
const passwordInput = document.querySelector('input[type="password"]');

form.addEventListener("submit", function (event) {

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    // Hapus pesan error sebelumnya
    const oldError = document.querySelector(".error-message");

    if (oldError) {
        oldError.remove();
    }

    // Validasi email kosong
    if (email === "") {
        event.preventDefault();
        showError("Email wajib diisi!");
        emailInput.focus();
        return;
    }

    // Validasi format email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        event.preventDefault();
        showError("Format email tidak valid!");
        emailInput.focus();
        return;
    }

    // Validasi password kosong
    if (password === "") {
        event.preventDefault();
        showError("Password wajib diisi!");
        passwordInput.focus();
        return;
    }

    // Validasi password
    if (password.length < 6) {
        event.preventDefault();
        showError("Password minimal 6 karakter!");
        passwordInput.focus();
        return;
    }

    // Kalau semua valid:
    // Biarkan form dikirim ke login.php
});


function showError(message) {
    const error = document.createElement("p");

    error.className = "error-message";
    error.textContent = message;

    error.style.color = "#d32f2f";
    error.style.textAlign = "center";
    error.style.marginTop = "10px";
    error.style.fontWeight = "bold";

    form.appendChild(error);
}