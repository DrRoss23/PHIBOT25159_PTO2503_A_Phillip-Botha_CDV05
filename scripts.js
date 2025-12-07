// scripts.js — minimal CDV05 helpers
document.addEventListener("DOMContentLoaded", () => {
  // footer year (if you add one later)
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle (if you later show it)
  const btn = document.getElementById("navToggle");
  const nav = document.getElementById("primary-nav");
  if (btn && nav) {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      nav.setAttribute("aria-hidden", String(expanded));
    });
  }

  // Project modal content map
  const projects = {
    jslpp: {
      title: "JSLPP — Task Management",
      body: `<p><strong>Overview</strong><br>Modular vanilla JS task manager with localStorage persistence and accessible forms.</p>
             <ul><li>Create / edit / delete tasks</li><li>Filter & organise tasks</li><li>Local storage persistence</li></ul>`,
      repo: "https://github.com/DrRoss23/PHIBOT25159_PTO2503_A_Phillip-Botha__JSLPP",
    },
    podcast: {
      title: "React Podcast Landing",
      body: `<p><strong>Overview</strong><br>React-based podcast discovery landing page demonstrating API fetch, component design and JSDoc.</p>
             <ul><li>API data fetching</li><li>Reusable component architecture</li><li>Responsive layout</li></ul>`,
      repo: "https://github.com/DrRoss23/PHIBOT25159_PTO2503_A_Phillip-Botha_DJS03",
    },
  };

  // Modal elements
  const modal = document.getElementById("projectModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalRepo = document.getElementById("modalRepo");
  const modalClose = document.getElementById("modalClose");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalBackdrop = document.querySelector(".modal-backdrop");

  if (modal) {
    if (!modal.hasAttribute("aria-hidden"))
      modal.setAttribute("aria-hidden", "true");

    function openModal(key) {
      const p = projects[key];
      if (!p) return;
      modalTitle.textContent = p.title;
      modalBody.innerHTML = p.body;
      if (modalRepo) {
        modalRepo.href = p.repo;
        modalRepo.textContent = "View Repository";
      }
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }
    function closeModal() {
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    document.querySelectorAll(".project-card").forEach((card) => {
      const key = card.getAttribute("data-project");
      card.addEventListener("click", () => openModal(key));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(key);
        }
      });
    });

    [modalClose, modalCloseBtn].forEach((el) => {
      if (el) el.addEventListener("click", closeModal);
    });
    if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }
});
