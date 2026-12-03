
const form = document.getElementById("contactForm");
const feedback = document.getElementById("feedback");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const nom = document.getElementById("nom").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    feedback.className = "";

    // Vérification des champs vides
    if (nom === "" || email === "" || message === "") {

        feedback.textContent = "Veuillez remplir tous les champs.";
        feedback.classList.add("error");

        return;
    }

    // Vérification du format de l'adresse email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {

        feedback.textContent = "Veuillez entrer une adresse email valide.";
        feedback.classList.add("error");

        return;
    }

    // Confirmation de la validation
    feedback.textContent =
        "Merci " + nom + " ! Votre formulaire a été validé.";

    feedback.classList.add("success");

    // Réinitialisation du formulaire
    form.reset();
});
