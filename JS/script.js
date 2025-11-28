// MENU TOGGLE
const menuBtn = document.getElementById("menu-button");
const navLinks = document.getElementById("nav-links");

if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        menuBtn.textContent = isOpen ? "✕" : "☰";
    });

    // Close menu when link clicked
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
                navLinks.classList.remove('open');
                menuBtn.textContent = "☰";
        });
    });
}

// CONTACT FORM - VALIDATION + LABEL RED
const contactForm = document.getElementById('contact-form-id');
const formMessage = document.getElementById('form-message');

if (contactForm && formMessage) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const nameField = document.getElementById("name");
        const emailField = document.getElementById("email");
        const messageField = document.getElementById("message");

        let isValid = true;

        // Reset label colors
        document.querySelectorAll(".form-label").forEach(label => {
            label.style.color = "";
        });

        // Required field checks
        if (!nameField.value.trim()) {
            const lab = document.querySelector('label[for="name"]');
            if (lab) lab.style.color = "red";
            isValid = false;
        }

        if (!emailField.value.trim()) {
            const lab = document.querySelector('label[for="email"]');
            if (lab) lab.style.color = "red";
            isValid = false;
        }

        if (!messageField.value.trim()) {
            const lab = document.querySelector('label[for="message"]');
            if (lab) lab.style.color = "red";
            isValid = false;
        }

        // If any field empty → show error
        if (!isValid) {
            formMessage.textContent = "⚠ Please fill all required fields!";
            formMessage.className = "form-message error";
            return;
        }

        // Email format validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(emailField.value.trim())) {
            const lab = document.querySelector('label[for="email"]');
            if (lab) lab.style.color = "red";
            formMessage.textContent = "⚠ Please enter a valid email address!";
            formMessage.className = "form-message error";
            return;
        }

        // SUCCESS
        formMessage.textContent = "✔ Message sent successfully!";
        formMessage.className = "form-message success";

        contactForm.reset();

        // Small delay then clear message (optional)
        setTimeout(() => {
            formMessage.textContent = "";
            formMessage.className = "form-message";
            // Reset label colors back to CSS
            document.querySelectorAll(".form-label").forEach(label => {
                label.style.color = "";
            });
        }, 4000);
    });
}

// FOOTER YEAR - safe guard
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();