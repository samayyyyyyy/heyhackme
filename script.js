
// MOBILE NAVIGATION

function toggleMenu() {
    const nav = document.getElementById("navLinks");
    if (nav) {
        nav.classList.toggle("active");
    }
}

// REGISTRATION FORM

const form = document.getElementById("registrationForm");

if (form) {

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        const formData = new FormData(form);

        const teamName = formData.get("team");
        const captain = formData.get("captain");

        const message = document.getElementById("formMessage");

        message.textContent =
            "Thanks, " + captain + "! Your team " + teamName +
            " has passed the demo form validation.";

        // This is a front-end demo only.
        // No information is saved or sent to a server.

        form.reset();

    });

}
