const menuButton = document.getElementById("menuButton");
const mainNav = document.getElementById("mainNav");
const header = document.querySelector(".site-header");
const navigationLinks = document.querySelectorAll(".main-nav a");
const revealElements = document.querySelectorAll(".reveal");
const currentYear = document.getElementById("currentYear");

/**
 * Open and close the mobile navigation.
 */
function toggleMenu() {
  const menuIsOpen = mainNav.classList.toggle("open");

  menuButton.classList.toggle("active", menuIsOpen);
  menuButton.setAttribute("aria-expanded", String(menuIsOpen));
  document.body.classList.toggle("menu-open", menuIsOpen);
}

menuButton.addEventListener("click", toggleMenu);

/**
 * Close the mobile menu after a navigation link is selected.
 */
navigationLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuButton.classList.remove("active");
    menuButton.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  });
});

/**
 * Add a visual state to the header while scrolling.
 */
function updateHeader() {
  if (window.scrollY > 20) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
}

window.addEventListener("scroll", updateHeader);
updateHeader();

/**
 * Reveal website elements when they enter the screen.
 */
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
  }
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});

/**
 * Automatically display the current year in the footer.
 */
if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

/**
 * Close the menu when the screen changes from mobile to desktop.
 */
window.addEventListener("resize", () => {
  if (window.innerWidth > 820) {
    mainNav.classList.remove("open");
    menuButton.classList.remove("active");
    menuButton.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  }
});