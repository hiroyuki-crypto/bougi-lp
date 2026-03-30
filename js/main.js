document.addEventListener("DOMContentLoaded", () => {

  const header = document.getElementById("header");
  const hamburger = document.getElementById("hamburger");
  const nav = document.getElementById("nav");
  const bottomCta = document.getElementById("bottomCta");

  // Header scroll + 下部固定CTA
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 50);
    if (bottomCta) bottomCta.classList.toggle("visible", window.scrollY > 400);
  });

  // Hamburger
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    nav.classList.toggle("active");
    document.body.style.overflow = nav.classList.contains("active") ? "hidden" : "";
  });
  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      nav.classList.remove("active");
      document.body.style.overflow = "";
    });
  });
  const headerTel = document.querySelector(".header__tel");
  if (headerTel) {
    headerTel.addEventListener("click", () => {
      hamburger.classList.remove("active");
      nav.classList.remove("active");
      document.body.style.overflow = "";
    });
  }
  document.querySelectorAll(".bottom-cta a").forEach(link => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      nav.classList.remove("active");
      document.body.style.overflow = "";
    });
  });

  // FAQ accordion
  document.querySelectorAll(".faq__q").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.parentElement;
      const wasActive = item.classList.contains("active");
      document.querySelectorAll(".faq__item").forEach(el => el.classList.remove("active"));
      if (!wasActive) item.classList.add("active");
    });
  });

  // Scroll animations
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
    });
  }, { rootMargin: "0px 0px -40px 0px", threshold: 0.1 });

  [".numbers__item",".trust-strip__item",".problem__card",".proof-card",".danger__card",".features__card",
   ".price__card",".company__box",".authority__badge",".voice__card",".flow__step",
   ".faq__item",".inline-cta__box",".faq-lead-cta__inner",".area-band__card"].forEach(sel => {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.classList.add("fade-in");
      el.style.transitionDelay = `${i * 0.08}s`;
      observer.observe(el);
    });
  });

  // Form（Formspree へネイティブ送信。送信直前にボタン状態を更新）
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", () => {
      const btn = form.querySelector('button[type="submit"]');
      btn.textContent = "送信中...";
      btn.disabled = true;
    });
  }
});
