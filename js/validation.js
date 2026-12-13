function verifier(champ, message) {
    document.querySelector(`#err-${champ.id}`).textContent = message;
    champ.setAttribute("aria-invalid", message ? "true" : "false");
    return message === "";
}

const connexion = document.querySelector("#connexion");
const inscription = document.querySelector("#inscription");

if (connexion) {
    const email = document.querySelector("#email");
    const password = document.querySelector("#password");
    connexion.addEventListener("submit", function (event) {
        event.preventDefault();
        const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
        const emailValide = verifier(email, validEmail ? "" : "Adresse e-mail invalide");
        const validPassword = password.value.trim().length >= 8 && /[0-9]/.test(password.value.trim());
        const passwordValide = verifier(password, validPassword ? "" : "8 caractères minimum, dont un chiffre");
        if (emailValide && passwordValide) {
            window.location.href = "dashboard.html";
        }
    });
}

if (inscription) {
    const nom = document.querySelector("#nom");
    const email = document.querySelector("#email");
    const password = document.querySelector("#password");
    const confirmation = document.querySelector("#confirmation");
    inscription.addEventListener("submit", function (event) {
        event.preventDefault();
        const nomValide = verifier(nom, nom.value.trim().length > 1 ? "" : "Le nom doit contenir au moins 2 caractères");
        const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
        const emailValide = verifier(email, validEmail ? "" : "Adresse e-mail invalide");
        const validPassword = password.value.trim().length >= 8 && /[0-9]/.test(password.value.trim());
        const passwordValide = verifier(password, validPassword ? "" : "8 caractères minimum, dont un chiffre");
        const confirmationValide = verifier(
            confirmation,
            confirmation.value === password.value && confirmation.value !== ""
                ? ""
                : "Les mots de passe ne correspondent pas"
        );
        if (nomValide && emailValide && passwordValide && confirmationValide) {
            localStorage.setItem("nom", nom.value.trim());
            window.location.href = "login.html";
        }
    });
}