(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  const languageButton = document.querySelector(".language-switch");
  const themeButton = document.querySelector(".theme-dot");
  const navLinks = document.querySelectorAll(".nav-link");

  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "بستن منو" : "باز کردن منو");
  });

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      navLinks.forEach(item => item.classList.remove("active"));
      link.classList.add("active");
    });
  });

  let currentLanguage = "fa";
  languageButton.addEventListener("click", () => {
    currentLanguage = currentLanguage === "fa" ? "en" : "fa";
    const isEnglish = currentLanguage === "en";
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = isEnglish ? "ltr" : "rtl";
    document.body.classList.toggle("en", isEnglish);
    document.querySelectorAll("[data-fa][data-en]").forEach(element => {
      element.textContent = element.dataset[currentLanguage];
    });
    document.querySelectorAll("[data-fa-html][data-en-html]").forEach(element => {
      element.innerHTML = element.dataset[`${currentLanguage}Html`];
    });
    document.querySelectorAll(".nav-link").forEach(element => {
      element.textContent = element.dataset[currentLanguage];
    });
    languageButton.querySelector(".lang-fa").style.color = isEnglish ? "#aaa2c4" : "#c28aff";
    languageButton.querySelector(".lang-en").style.color = isEnglish ? "#c28aff" : "#aaa2c4";
    document.querySelector(".skip-link").textContent = isEnglish ? "Skip to main content" : "رفتن به محتوای اصلی";
  });

  themeButton.addEventListener("click", () => {
    document.body.classList.toggle("lights-on");
    themeButton.textContent = document.body.classList.contains("lights-on") ? "✧" : "✦";
  });

  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
          });
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => observer.observe(section));
  }
})();