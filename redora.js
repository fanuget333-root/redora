
const menuBtn = document.querySelector("#menuBtn");
const navigation = document.querySelector("#navigation");
const navLinks = document.querySelectorAll(".nav-link");

const contactForm = document.querySelector("#contactForm");
const toast = document.querySelector("#toast");

// MOBILE NAVIGATION

menuBtn.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");

    menuBtn.setAttribute("aria-expanded", isOpen);
    menuBtn.innerHTML = isOpen
        ? '<i data-lucide="x"></i>'
        : '<i data-lucide="menu"></i>';

    lucide.createIcons();
});

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navigation.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.innerHTML = '<i data-lucide="menu"></i>';
        lucide.createIcons();
    });
});

// ACTIVE NAVIGATION ON SCROLL

const sections = document.querySelectorAll("main section[id]");

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            const currentId = entry.target.id;

            navLinks.forEach((link) => {
                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === `#${currentId}`
                );
            });
        }
    });
}, {
    rootMargin: "-35% 0px -55% 0px"
});

sections.forEach((section) => {
    sectionObserver.observe(section);
});

// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach((element) => {
    revealObserver.observe(element);
});

// FAQ ACCORDION

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {
        const wasOpen = item.classList.contains("open");

        faqItems.forEach((faq) => {
            faq.classList.remove("open");
        });

        if (!wasOpen) {
            item.classList.add("open");
        }
    });
});

// CONTACT FORM

let toastTimer;

const showToast = (message) => {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
};

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const service = document.querySelector("#service").value;
    const message = document.querySelector("#message").value.trim();

    if (!name || !email || !service || !message) {
        showToast("Please complete all fields.");
        return;
    }

    showToast("Form checked! Connect a backend to send this message.");

    contactForm.reset();
});

// AUTOMATIC COPYRIGHT YEAR

document.querySelector("#year").textContent = new Date().getFullYear();

// LOAD LUCIDE ICONS

lucide.createIcons();
