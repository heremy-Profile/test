const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

function setMobileMenu(open) {
  const panel = $("#mobilePanel");
  const toggle = $("#mobileToggle");
  if (!panel || !toggle) return;
  panel.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.innerHTML = open ? '<i class="ri-close-line"></i>' : '<i class="ri-menu-3-line"></i>';
  document.body.style.overflow = open ? "hidden" : "";
}

document.addEventListener("DOMContentLoaded", () => {
  $("#mobileToggle")?.addEventListener("click", () => setMobileMenu(!$("#mobilePanel").classList.contains("open")));
  $("#mobileClose")?.addEventListener("click", () => setMobileMenu(false));
  $$("#mobilePanel a").forEach((link) => link.addEventListener("click", () => setMobileMenu(false)));

  const form = $("#interestForm") || $("#contactForm");
  const note = $("#interestNote") || $("#contactNote");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    if (note) note.style.display = "block";
    form.reset();
  });

  const reveal = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("in");
    });
  }, { threshold: .12 });
  $$(".reveal").forEach((element) => reveal.observe(element));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMobileMenu(false);
});
