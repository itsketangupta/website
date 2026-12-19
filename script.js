const menuToggle = document.querySelector(".menu-toggle");
const sidebar = document.querySelector(".sidebar");
const sections = document.querySelectorAll(".content section[id]");
const iconImages = document.querySelectorAll(".nav-icon img");

function updateNavIcons() {
  iconImages.forEach((icon) => {
    const color = icon.closest(".nav-link").classList.contains("active") ? "red" : "0x999999";
    icon.src = `https://icons.hackclub.com/api/icons/${color}/${icon.dataset.glyph}.svg`;
  });
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  sidebar.classList.toggle("is-open", !isOpen);
  menuToggle.querySelector(".menu-icon").textContent = isOpen ? "☰" : "×";
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    sidebar.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.querySelector(".menu-icon").textContent = "☰";
  });
});

updateNavIcons();

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const currentId = `#${entry.target.id}`;
      document.querySelectorAll(".nav-link, .toc a[href^='#']").forEach((link) => {
        const active = link.getAttribute("href") === currentId;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
      updateNavIcons();
    });
  },
  { rootMargin: "-18% 0px -68% 0px" },
);

sections.forEach((section) => sectionObserver.observe(section));
