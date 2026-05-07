
document.addEventListener("DOMContentLoaded", () => {
  
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  hamburger?.addEventListener("click", () => navLinks?.classList.toggle("open"));


  document.getElementById("searchBtn")?.addEventListener("click", () => {
    document.getElementById("searchBar")?.classList.toggle("open");
    document.getElementById("searchInput")?.focus();
  });
  document.getElementById("searchInput")?.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      window.location.href = `products.html?search=${encodeURIComponent(e.target.value)}`;
    }
  });

  
  if (typeof renderFeatured === "function") renderFeatured();

  
  const counters = document.querySelectorAll("[data-count]");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = +el.dataset.count;
        let current = 0;
        const step = Math.max(1, target / 60);
        const tick = () => {
          current += step;
          if (current >= target) {
            el.textContent = target.toLocaleString() + (target === 98 ? "%" : target >= 1000 ? "+" : "");
          } else {
            el.textContent = Math.floor(current).toLocaleString();
            requestAnimationFrame(tick);
          }
        };
        tick();
        observer.unobserve(el);
      }
    });
  });
  counters.forEach(c => observer.observe(c));

  
  document.getElementById("newsletterForm")?.addEventListener("submit", e => {
    e.preventDefault();
    document.getElementById("newsletterMsg").textContent = "✓ Welcome to the Elarisse family!";
    e.target.reset();
  });

  
  const btn = document.getElementById("backToTop");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) btn?.classList.add("show");
    else btn?.classList.remove("show");
  });
  btn?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
});