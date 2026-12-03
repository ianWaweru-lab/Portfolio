const menuButton = document.getElementById("menu-icon");
const navbar = document.querySelector(".navbar");
const header = document.querySelector(".header");
const navLinks = [...document.querySelectorAll(".navbar a[href^='#']")];
const sections = navLinks
    .map(link => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

function setMenuOpen(isOpen) {
    navbar.classList.toggle("active", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "×" : "☰";
}

menuButton.setAttribute("role", "button");
menuButton.setAttribute("tabindex", "0");
menuButton.setAttribute("aria-label", "Toggle navigation menu");
menuButton.setAttribute("aria-controls", "site-navigation");
menuButton.setAttribute("aria-expanded", "false");
navbar.id = "site-navigation";

menuButton.addEventListener("click", () => {
    setMenuOpen(navbar.classList.contains("active") === false);
});

menuButton.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        menuButton.click();
    }
});

navLinks.forEach(link => {
    link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") setMenuOpen(false);
});

// Close the mobile menu if the screen is resized to desktop width
window.addEventListener("resize", () => {
    if (window.innerWidth > 768) setMenuOpen(false);
});

let scrollPending = false;

function updateActiveLink() {
    const currentPosition = window.scrollY + 140;
    let currentSection = sections[0];

    sections.forEach(section => {
        if (section.offsetTop <= currentPosition) currentSection = section;
    });

    navLinks.forEach(link => {
        const isActive = currentSection &&
            link.getAttribute("href") === `#${currentSection.id}`;

        link.classList.toggle("active", Boolean(isActive));

        if (isActive) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }
    });

    // Adds the border under the header once the page is scrolled
    header.classList.toggle("sticky", window.scrollY > 100);

    scrollPending = false;
}

window.addEventListener("scroll", () => {
    if (!scrollPending) {
        window.requestAnimationFrame(updateActiveLink);
        scrollPending = true;
    }
}, { passive: true });

window.addEventListener("resize", updateActiveLink);
updateActiveLink();