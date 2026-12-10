// Add a subtle entrance effect to page content as it enters the viewport.
document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll(".journey-card, .story-card, .plan-item");
  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  items.forEach((item) => observer.observe(item));
});
