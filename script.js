const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const tabs = document.querySelectorAll(".category-tab");
const cards = document.querySelectorAll(".tool-card");

function activateCategory(category) {
  tabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.category === category);
  });

  cards.forEach((card) => {
    card.classList.toggle("hidden", card.dataset.category !== category);
  });
}

if (tabs.length && cards.length) {
  activateCategory("texto");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => activateCategory(tab.dataset.category));
  });
}

document.querySelectorAll("[data-jump-category]").forEach((link) => {
  link.addEventListener("click", () => {
    const category = link.dataset.jumpCategory;
    setTimeout(() => activateCategory(category), 100);
  });
  /* COPIAR PROMPTS */

document.querySelectorAll(".copy-prompt").forEach((button) => {
  button.addEventListener("click", async () => {
    const card = button.closest(".prompt-card");
    const text = card.querySelector(".prompt-text").innerText.trim();

    try {
      await navigator.clipboard.writeText(text);
      const originalText = button.innerText;
      button.innerText = "Copiado ✓";

      setTimeout(() => {
        button.innerText = originalText;
      }, 1600);
    } catch (error) {
      button.innerText = "Copia manualmente";
    }
  });
});
});
