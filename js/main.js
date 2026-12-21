(() => {
  const header = document.getElementById("header");
  const menu = document.getElementById("menu-toggle");
  const nav = document.getElementById("navigation");

  function closeMenu() {
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-label", "Open navigation");
  }

  menu.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      closeMenu();
      menu.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1100) closeMenu();
  });

  function updateHeader() {
    header.classList.toggle("scrolled", window.scrollY > 10);
  }

  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  document.getElementById("year").textContent =
    new Date().getFullYear();

  const filters = document.querySelectorAll(".filter");
  const cards = document.querySelectorAll(".gallery-card");

  filters.forEach(button => {
    button.addEventListener("click", () => {
      const category = button.dataset.filter;

      filters.forEach(item => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });

      cards.forEach(card => {
        const visible =
          category === "all" || card.dataset.category === category;

        card.hidden = !visible;
        card.classList.remove("filtered-in");

        if (visible) {
          void card.offsetWidth;
          card.classList.add("filtered-in");
        }
      });
    });
  });

  document.getElementById("contact-form")
    .addEventListener("submit", event => {
      event.preventDefault();

      const data = new FormData(event.currentTarget);

      const summary = [
        "Enquiry preview — not sent",
        "Name: " + data.get("name"),
        "Phone: " + data.get("phone"),
        "Email: " + data.get("email"),
        "Type: " + data.get("enquiry"),
        "Details: " + data.get("message")
      ].join("\n");

      document.getElementById("form-status").textContent = summary;
    });
})();
