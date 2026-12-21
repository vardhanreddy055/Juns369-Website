(() => {
  const slides = Array.from(document.querySelectorAll(".slide"));
  const copy = document.getElementById("hero-copy");
  const title = document.getElementById("slide-title");
  const kicker = document.getElementById("slide-kicker");
  const description = document.getElementById("slide-description");
  const current = document.getElementById("slide-current");
  const progress = document.getElementById("progress-fill");
  const pauseButton = document.getElementById("pause-slide");

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let paused = reduced.matches;
  let index = 0;
  let timer = null;

  const content = [
    {
      kicker: "INFRASTRUCTURE",
      title: "Building the<br>future of infrastructure.",
      description: "Construction and civil engineering solutions built around planning, people and execution."
    },
    {
      kicker: "BUILDING CONSTRUCTION",
      title: "Strong foundations.<br>Lasting structures.",
      description: "Explore construction capabilities for residential and commercial project requirements."
    },
    {
      kicker: "CIVIL WORKS",
      title: "From planning<br>to execution.",
      description: "Coordinated civil works and workforce solutions for infrastructure projects."
    }
  ];

  function stopTimer() {
    window.clearTimeout(timer);
    timer = null;
    progress.classList.remove("running");
  }

  function schedule() {
    stopTimer();

    if (paused || document.hidden) return;

    void progress.offsetWidth;
    progress.classList.add("running");

    timer = window.setTimeout(() => show(index + 1), 7000);
  }

  function show(next) {
    index = (next + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      slide.classList.toggle("is-active", i === index);
    });

    kicker.textContent = content[index].kicker;
    title.innerHTML = content[index].title;
    description.textContent = content[index].description;
    current.textContent = String(index + 1).padStart(2, "0");

    copy.classList.remove("entering");

    if (!reduced.matches) {
      void copy.offsetWidth;
      copy.classList.add("entering");
    }

    schedule();
  }

  function updatePauseButton() {
    pauseButton.textContent = paused ? "▶" : "Ⅱ";
    pauseButton.setAttribute(
      "aria-label", paused ? "Play slideshow" : "Pause slideshow"
    );
  }

  document.getElementById("prev-slide")
    .addEventListener("click", () => show(index - 1));

  document.getElementById("next-slide")
    .addEventListener("click", () => show(index + 1));

  pauseButton.addEventListener("click", () => {
    paused = !paused;
    updatePauseButton();
    schedule();
  });

  document.addEventListener("visibilitychange", schedule);

  reduced.addEventListener("change", event => {
    if (event.matches) {
      paused = true;
      updatePauseButton();
      stopTimer();
    }
  });

  updatePauseButton();
  show(0);
})();
