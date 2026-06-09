const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const faqList = document.querySelector("[data-faq-list]");

const setHeaderState = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 12);
};

const closeNav = () => {
  nav?.classList.remove("is-open");
  header?.classList.remove("is-open");
  navToggle?.setAttribute("aria-expanded", "false");
};

navToggle?.addEventListener("click", () => {
  const shouldOpen = navToggle.getAttribute("aria-expanded") !== "true";

  navToggle.setAttribute("aria-expanded", String(shouldOpen));
  nav?.classList.toggle("is-open", shouldOpen);
  header?.classList.toggle("is-open", shouldOpen);
});

nav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    closeNav();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeNav();
  }
});

faqList?.addEventListener("click", (event) => {
  const button = event.target instanceof Element
    ? event.target.closest(".faq-item__button")
    : null;

  if (!button) return;

  const isExpanded = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", String(!isExpanded));
});

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });
