document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("booking-form");
    const submitBtn = document.getElementById("submit-btn");
    const dateInput = document.getElementById("data");

    // Impedisce di selezionare date passate nel calendario
    if (dateInput) {
        const today = new Date().toISOString().split("T")[0];
        dateInput.setAttribute("min", today);
    }

    if (form) {
        form.addEventListener("submit", async (e) => {
            e.preventDefault();

            // Cambia il testo del bottone durante l'invio
            submitBtn.disabled = true;
            submitBtn.textContent = "Invio in corso...";

            const formData = new FormData(form);
            const object = Object.fromEntries(formData);
            const json = JSON.stringify(object);

            try {
                const response = await fetch("https://api.web3forms.com/submit", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: json
                });

                const result = await response.json();

                if (response.status === 200 && result.success) {
                    // Invio riuscito -> apre la pagina di conferma
                    window.location.href = "conferma.html";
                } else {
                    // Errore restituito da Web3Forms -> apre la pagina di errore
                    window.location.href = "errore.html";
                }
            } catch (error) {
                // Errore di rete -> apre la pagina di errore
                window.location.href = "errore.html";
            }
        });
    }
});