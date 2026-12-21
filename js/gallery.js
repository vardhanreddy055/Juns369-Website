(() => {
  const services = [
    ["Building Construction",
      "Residential and commercial construction support."],
    ["Road Construction",
      "Roadworks and associated civil infrastructure."],
    ["Infrastructure Works",
      "Civil works and infrastructure project support."],
    ["Labour Supply",
      "Workforce coordination for construction sites."],
    ["Electrical Works",
      "Electrical works coordination for building projects."],
    ["Plumbing Works",
      "Plumbing installation and related services."],
    ["Interior Works",
      "Interior finishing and fit-out support."],
    ["Civil Engineering Contracts",
      "Civil construction and project coordination."]
  ];

  const icons = [
    '<path d="M4 21V8l8-5 8 5v13M2 21h20M9 21v-7h6v7"/>',
    '<path d="M6 21 10 3h4l4 18M12 5v3m0 4v3m0 4v2"/>',
    '<path d="M2 17h20M4 17V9m16 8V9M4 9q8 9 16 0"/>',
    '<circle cx="9" cy="7" r="3"/><path d="M2 21v-3a7 7 0 0 1 14 0v3M16 4a3 3 0 0 1 0 6m2 4q4 1 4 6"/>',
    '<path d="m13 2-9 12h7l-1 8 10-13h-7z"/>',
    '<path d="M3 7h9v5h5v9h4V8h-5V3H3z"/>',
    '<path d="M3 21V3h18v18H3zm0-7h18M10 3v11"/>',
    '<path d="M3 20h18M5 20V9l7-6 7 6v11M9 20v-7h6v7"/>'
  ];

  const grid = document.getElementById("service-grid");

  services.forEach(([name, description], index) => {
    const card = document.createElement("article");
    card.className = "service-card reveal";

    card.innerHTML = `
      <span class="service-number">${String(index + 1).padStart(2,"0")}</span>
      <svg class="service-icon" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" stroke-width="1.5"
        stroke-linecap="round" stroke-linejoin="round"
        aria-hidden="true">${icons[index]}</svg>
      <h3>${name}</h3>
      <p>${description}</p>
    `;

    grid.appendChild(card);
  });
})();
