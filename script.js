// Select page elements
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("#nav-menu");
const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");

// Automatically update copyright year
document.querySelector("#year").textContent = new Date().getFullYear();

// Mobile navigation
menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";

    menuToggle.setAttribute("aria-expanded", String(!isExpanded));

    menuToggle.setAttribute(
        "aria-label",
        isExpanded ? "Open navigation" : "Close navigation"
    );

    navMenu.classList.toggle("is-open", !isExpanded);
});

// Close mobile navigation after selecting a link
navMenu.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");

        navMenu.classList.remove("is-open");
    }
});

// Demonstration contact form
contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    formFeedback.textContent =
        "Thank you for your interest! This is a demo website. Your enquiry has not been submitted.";

    contactForm.reset();
});
