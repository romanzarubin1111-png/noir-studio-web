
document.addEventListener("DOMContentLoaded", () => {
  // Плавное появление элементов
  const elements = document.querySelectorAll(
    ".about, .services, .portfolio, .contact, .service-item"
  );

  elements.forEach((element) => {
    element.classList.add("reveal");
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((element) => observer.observe(element));

  // Анимация главного экрана
  const hero = document.querySelector(".hero");
  if (hero) {
    hero.classList.add("hero-loaded");
  }

  // Подсветка года в футере
  const footer = document.querySelector("footer p");
  if (footer) {
    footer.textContent = `© ${new Date().getFullYear()} NØIR CREATIVE STUDIO`;
  }

  // Плавная прокрутка по ссылкам
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = document.querySelector(link.getAttribute("href"));

      if (target) {
        event.preventDefault();
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });
});
