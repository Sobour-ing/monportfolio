document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();
    let result = document.getElementById("result");

    if (name === "" || email === "" || message === "") {
        result.textContent = "Veuillez remplir tous les champs.";
        result.style.color = "red";
        return;
    }

    if (!email.includes("@")) {
        result.textContent = "Veuillez entrer un email valide.";
        result.style.color = "red";
        return;
    }

    result.textContent = "Message envoyé avec succès !";
    result.style.color = "green";
});
