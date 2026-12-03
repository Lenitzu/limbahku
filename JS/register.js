const form = document.querySelector("form");

const password = document.querySelectorAll('input[type="password"]')[0];
const confirmPassword = document.querySelectorAll('input[type="password"]')[1];

form.addEventListener("submit", function (event) {

    if (password.value !== confirmPassword.value) {
        event.preventDefault();

        alert("Password dan konfirmasi password tidak sama!");

        confirmPassword.focus();
        return;
    }

});