const menuButton = document.querySelector(".menu-toggle");
const nav = document.getElementById("nav");
const header = document.querySelector(".header");

function closeMenu() {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}

menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 1000) closeMenu();
});

document.getElementById("year").textContent =
  new Date().getFullYear();

function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 10);
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);

if ("IntersectionObserver" in window && !reducedMotion.matches) {
  document.documentElement.classList.add("js");

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove("pending");

        if (entry.target.classList.contains("blueprint")) {
          entry.target.classList.add("animate");
        }

        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll(".reveal").forEach(element => {
    element.classList.add("pending");
    revealObserver.observe(element);
  });
}

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav a");

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          const active =
            link.getAttribute("href") === "#" + entry.target.id;

          link.classList.toggle("active", active);

          if (active) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      }
    });
  }, { rootMargin: "-20% 0px -55% 0px" });

  sections.forEach(section => sectionObserver.observe(section));
}

document.getElementById("enquiry-form")
  .addEventListener("submit", event => {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    const summary = [
      "Name: " + data.get("name"),
      "Phone: " + data.get("phone"),
      "Type: " + data.get("type"),
      "Details: " + data.get("message")
    ].join("\n");

    const status = document.getElementById("form-status");
    status.style.whiteSpace = "pre-wrap";
    status.textContent =
      "Enquiry preview (not sent):\n" + summary;
  });
