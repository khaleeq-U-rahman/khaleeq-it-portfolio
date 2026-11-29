document.getElementById("year").textContent = new Date().getFullYear();
const p = window.portfolioProfile || {};
document.querySelectorAll("[data-profile]").forEach(el => {
  const key = el.dataset.profile;
  if (p[key]) {
    if (el.tagName === "A" && key === "email") el.href = `mailto:${p.email}`;
    el.textContent = p[key];
  }
});
document.querySelectorAll("[data-link]").forEach(el => {
  const url = p[el.dataset.link];
  if (url) { el.href = url; el.hidden = false; } else { el.hidden = true; }
});
const emailButton = document.querySelector("[data-email-button]");
if (emailButton && p.email) emailButton.href = `mailto:${p.email}?subject=Portfolio%20contact`;
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#navigation");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));