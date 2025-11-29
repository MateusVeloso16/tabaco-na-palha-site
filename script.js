// Rolagem suave para os links do menu
document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
        const targetId = link.getAttribute("href");
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});

// Lógica da verificação de idade
const overlay = document.getElementById("age-overlay");
const yesBtn = document.getElementById("btn-age-yes");
const noBtn = document.getElementById("btn-age-no");

function hideOverlay() {
    if (overlay) {
        overlay.classList.add("hidden");
    }
}

function showOverlay() {
    if (overlay) {
        overlay.classList.remove("hidden");
    }
}

if (localStorage.getItem("tabaconapalha_age_verified") === "true") {
    hideOverlay();
} else {
    showOverlay();
}

if (yesBtn) {
    yesBtn.addEventListener("click", () => {
        localStorage.setItem("tabaconapalha_age_verified", "true");
        hideOverlay();
    });
}

if (noBtn) {
    noBtn.addEventListener("click", () => {
        localStorage.removeItem("tabaconapalha_age_verified");
        if (overlay) {
            overlay.innerHTML = `
                <div class="overlay-content">
                    <h1>Acesso Restrito</h1>
                    <p>Este conteúdo é exclusivo para pessoas com idade legal para consumo de tabaco.</p>
                    <p class="small-text">
                        Se você é menor de idade, deixe este site. Para informações sobre os riscos do tabagismo
                        e ajuda para parar de fumar, procure os serviços de saúde oficiais.
                    </p>
                </div>
            `;
        }
    });
}

// Formulário de contato (demonstração)
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (formStatus) {
            formStatus.textContent =
                "Obrigado! Este é apenas um formulário de demonstração, nenhuma mensagem foi enviada.";
            formStatus.classList.remove("error");
            formStatus.classList.add("success");
        }
        contactForm.reset();
    });
}

// Ano do rodapé
const yearSpan = document.getElementById("year");
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}
