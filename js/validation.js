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
    connexion.addEventListener("submit", function(event){
        event.preventDefault();
        const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
        const emailValide = verifier(email,validEmail ? "" : "Adresse e-mail invalide");
        const validPassword = password.value.trim().length >= 8 && /[0-9]/.test(password.value.trim());
        const passwordValide = verifier(password, validPassword ? "" : "8 caractères minimum, dont un chiffre" );
        if (emailValide && passwordValide) {
            window.location.href = "dashboard.html";
        };
    });
}

if(inscription) {
    const nom = document.querySelector("#nom");
    const email = document.querySelector("#email");
    const password = document.querySelector("#password");
    const confirmation = document.querySelector("#confirmation");
    inscription.addEventListener("submit", function(event){
        event.preventDefault();
        const nameValid = nom.value.trim().length > 1;
        const nomValide = verifier(nom, nameValid ? "" : "Le nom doit contenir au moins 2 caractères");
        const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
        const emailValide = verifier(email, validEmail ? "" : "Adresse e-mail invalide");
        const validPassword = password.value.trim().length >= 8 && /[0-9]/.test(password.value.trim());
        const passwordValide = verifier(password, validPassword ? "" : "8 caractères minimum, dont un chiffre" );
        const confirm = confirmation.value.trim().length >= 8 && /[0-9]/.test(confirmation.value.trim());
        const confirmationValide = verifier(confirmation, confirm === passwordValide ? "" : "Les mots de passe ne correspondent pas" );
        if(nomValide && emailValide && passwordValide && confirmationValide){
            window.location.href = "login.html";
        }
    });
}