// Navbar scroll effect
window.addEventListener("scroll", () => {
  document
    .getElementById("mainNav")
    .classList.toggle("scrolled", window.scrollY > 30);
});

// Hero progress bar animation
setTimeout(() => {
  document.getElementById("heroProgress").style.width = "33%";
}, 600);

// Animated counters
const counters = document.querySelectorAll("[data-target]");
const animateCounter = (el) => {
  const target = parseInt(el.dataset.target);
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent =
      Math.floor(current).toLocaleString("ar-EG") + (target === 98 ? "٪" : "+");
  }, 16);
};

// Intersection Observer for fade-in
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add("visible");
          if (entry.target.querySelector("[data-target]")) {
            entry.target
              .querySelectorAll("[data-target]")
              .forEach(animateCounter);
          }
        }, i * 80);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

document.querySelectorAll(".fade-in-up").forEach((el) => observer.observe(el));

// Trigger counter on hero stats (visible on load)
setTimeout(() => {
  counters.forEach(animateCounter);
}, 800);

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const target = document.querySelector(a.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});
