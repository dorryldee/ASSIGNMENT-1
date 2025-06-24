// Smooth scroll for navigation links
document.addEventListener("DOMContentLoaded", () => {
    const links = document.querySelectorAll("nav a");
    for (const link of links) {
        link.addEventListener("click", function(e) {
            e.preventDefault();
            const targetId = this.getAttribute("href").substring(1);
            const target = document.getElementById(targetId);
            if (target) {
                target.scrollIntoView({ behavior: "smooth" });
            }
        });
    }
});
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("navbar");

  toggle.addEventListener("click", () => {
    nav.classList.toggle("active");
  });
});

