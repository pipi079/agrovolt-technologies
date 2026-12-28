// Add the business WhatsApp number in international format without "+" or spaces.
const WHATSAPP_NUMBER = "";

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("#nav-menu");
const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");

document.querySelector("#year").textContent = new Date().getFullYear();

menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
    navMenu.classList.toggle("is-open", !isExpanded);
});

navMenu.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        navMenu.classList.remove("is-open");
    }
});

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formFeedback.textContent = "";

    if (!WHATSAPP_NUMBER) {
        formFeedback.textContent = "WhatsApp is not configured yet. Add your business number in script.js before using this form.";
        return;
    }

    const formData = new FormData(contactForm);
    const name = formData.get("name").trim();
    const email = formData.get("email").trim();
    const service = formData.get("service");
    const message = formData.get("message").trim();
    const enquiry = [
        "Hello AgroVolt Technologies,",
        "",
        `My name is ${name}.`,
        `I'm interested in: ${service}.`,
        `Project details: ${message}`,
        email ? `Email: ${email}` : ""
    ].filter(Boolean).join("\n");

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(enquiry)}`, "_blank", "noopener,noreferrer");
});
