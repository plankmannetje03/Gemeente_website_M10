const signupForm = document.querySelector("#newspaper-signup");
const formStatus = document.querySelector("#form-status");

if (signupForm && formStatus) {
    signupForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!signupForm.reportValidity()) {
            return;
        }

        formStatus.textContent = "Bedankt voor je interesse. Dit is een demo: je inschrijving is niet verstuurd of opgeslagen.";
    });
}
