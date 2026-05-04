(function () {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();

(function initHeaderScroll() {
  const header = document.querySelector("[data-header]");
  if (!header) return;
  let ticking = false;
  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(() => {
        header.classList.toggle("header-scrolled", window.scrollY > 24);
        ticking = false;
      });
      ticking = true;
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();

(function initMotion() {
  const prefersReduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduce || typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
    document.querySelectorAll(".reveal-hero, .reveal-hero-card, .reveal-up, .feature-card, .studio-tile, .pricing-card").forEach((el) => {
      el.style.opacity = "1";
      el.style.transform = "none";
    });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  const easing = "power2.out";

  /*
   * Hero is above the fold: ScrollTrigger positions like "top 88%" often never cross,
   * while fromTo with ScrollTrigger defaults to immediateRender: true → content stays opacity: 0 forever.
   * Run hero entrances without scroll; use immediateRender:false for all ScrollTrigger tweens.
   */

  gsap.fromTo(".reveal-hero > *", 
    { opacity: 0, y: 28 },
    {
      opacity: 1,
      y: 0,
      duration: 0.7,
      ease: easing,
      stagger: 0.08,
      delay: 0.12,
      immediateRender: false,
    });

  gsap.fromTo(".reveal-hero-card",
    { opacity: 0, y: 36, scale: 0.98 },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.85,
      ease: easing,
      delay: 0.22,
      immediateRender: false,
    });

  const scrollTriggerReveal = {
    toggleActions: "play none none none",
  };

  document.querySelectorAll(".reveal-up").forEach((el) => {
    gsap.fromTo(el,
      { opacity: 0, y: 32 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: easing,
        immediateRender: false,
        scrollTrigger: { ...scrollTriggerReveal, trigger: el, start: "top 90%" },
      });
  });

  document.querySelectorAll(".reveal-stagger").forEach((container) => {
    const tiles = container.querySelectorAll(".studio-tile");
    gsap.fromTo(tiles,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.55,
        stagger: 0.12,
        ease: easing,
        immediateRender: false,
        scrollTrigger: { ...scrollTriggerReveal, trigger: container, start: "top 90%" },
      });
  });

  const grid = document.querySelector(".reveal-grid");
  if (grid) {
    const cards = grid.querySelectorAll(".feature-card");
    gsap.fromTo(cards,
      { opacity: 0, y: 36 },
      {
        opacity: 1,
        y: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: easing,
        immediateRender: false,
        scrollTrigger: { ...scrollTriggerReveal, trigger: grid, start: "top 90%" },
      });
  }

  const pricing = document.querySelector(".reveal-pricing");
  if (pricing) {
    const cards = pricing.querySelectorAll(".pricing-card");
    gsap.fromTo(cards,
      { opacity: 0, y: 48 },
      {
        opacity: 1,
        y: 0,
        duration: 0.65,
        stagger: { each: 0.14 },
        ease: easing,
        immediateRender: false,
        scrollTrigger: { ...scrollTriggerReveal, trigger: pricing, start: "top 92%" },
      });
  }

  window.addEventListener("load", () => ScrollTrigger.refresh());

  // Scenario accordion + panel switcher
  const scenarioItems = document.querySelectorAll(".scenario-item");
  const scenarioPanels = document.querySelectorAll(".scenario-panel");

  function activateScenario(index) {
    scenarioItems.forEach((item, i) => {
      const dot     = item.querySelector(".scenario-dot");
      const title   = item.querySelector(".scenario-title");
      const chevron = item.querySelector(".scenario-chevron");
      const body    = item.querySelector(".scenario-body");
      const isActive = i === index;

      dot.style.backgroundColor = isActive ? "#0055FF" : "#CCCCCC";
      title.style.color         = isActive ? "#0055FF" : "#999999";
      title.style.fontWeight    = isActive ? "500"     : "400";
      chevron.style.color       = isActive ? "#0055FF" : "#CCCCCC";
      chevron.style.transform   = isActive ? "rotate(180deg)" : "rotate(0deg)";
      // Use a large fixed ceiling so CSS transition works (0 → big number)
      body.style.maxHeight      = isActive ? body.scrollHeight + 40 + "px" : "0px";
    });

    scenarioPanels.forEach((panel, i) => {
      const isActive = i === index;
      panel.style.opacity       = isActive ? "1"    : "0";
      panel.style.pointerEvents = isActive ? "auto" : "none";
    });
  }

  // Wire up clicks
  scenarioItems.forEach((item) => {
    item.addEventListener("click", () => {
      activateScenario(Number(item.dataset.index));
    });
  });

  // Initialise first item with correct scrollHeight after layout settles
  window.addEventListener("load", () => {
    activateScenario(0);
  });
})();
