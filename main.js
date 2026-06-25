/* ============================================================
   js/main.js
   Shared header/footer injection, mobile nav, and small helpers
   used across pages (SabSeekhein.escapeHtml, getQueryParam).
   ============================================================ */

const SabSeekhein = {
  escapeHtml(str) {
    if (str === undefined || str === null) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  },

  getQueryParam(key) {
    const search = window.location.search.replace(/^\?/, "");
    if (!search) return null;
    const pairs = search.split("&");
    for (let i = 0; i < pairs.length; i++) {
      const [k, v] = pairs[i].split("=");
      if (decodeURIComponent(k) === key) {
        return v ? decodeURIComponent(v.replace(/\+/g, " ")) : "";
      }
    }
    return null;
  }
};

(function () {
  const NAV_LINKS = [
    { href: "index.html", label: "Home" },
    { href: "resources.html", label: "All Resources" },
    { href: "scholarships.html", label: "Scholarships" },
    { href: "about.html", label: "About" }
  ];

  function currentFile() {
    const path = window.location.pathname.split("/").pop();
    return path === "" ? "index.html" : path;
  }

  function renderHeader() {
    const mount = document.getElementById("site-header");
    if (!mount) return;
    const current = currentFile();

    mount.innerHTML = `
      <header class="site-header">
        <div class="container header-inner">
          <a href="index.html" class="brand">
            <span class="brand-mark" aria-hidden="true">سب</span>
            <span class="brand-text">
              <span class="brand-name">Sab Seekhein</span>
              <span class="brand-sub">سب سیکھیں &middot; everyone learns</span>
            </span>
          </a>
          <nav class="main-nav" aria-label="Primary">
            <ul>
              ${NAV_LINKS.map(l => `
                <li><a href="${l.href}" class="${l.href === current ? "is-current" : ""}">${l.label}</a></li>
              `).join("")}
            </ul>
          </nav>
          <button class="nav-toggle" id="nav-toggle" aria-expanded="false" aria-controls="mobile-nav" aria-label="Open menu">
            <span></span><span></span><span></span>
          </button>
        </div>
        <div class="mobile-nav" id="mobile-nav">
          <ul>
            ${NAV_LINKS.map(l => `
              <li><a href="${l.href}" class="${l.href === current ? "is-current" : ""}">${l.label}</a></li>
            `).join("")}
          </ul>
        </div>
      </header>
    `;

    const toggle = document.getElementById("nav-toggle");
    const mobileNav = document.getElementById("mobile-nav");
    if (toggle && mobileNav) {
      toggle.addEventListener("click", () => {
        const isOpen = mobileNav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
        toggle.classList.toggle("is-open", isOpen);
      });
      mobileNav.addEventListener("click", (e) => {
        if (e.target.tagName === "A") {
          mobileNav.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
          toggle.classList.remove("is-open");
        }
      });
    }
  }

  function renderFooter() {
    const mount = document.getElementById("site-footer");
    if (!mount) return;

    const stageLinks = (typeof SITE_DATA !== "undefined")
      ? SITE_DATA.stages.map(s => `<li><a href="stage.html?id=${s.id}">${s.label}</a></li>`).join("")
      : "";
    const stageColumn = stageLinks
      ? `<div class="footer-col"><h4>Stages</h4><ul>${stageLinks}</ul></div>`
      : "";

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container footer-grid">
          <div class="footer-col footer-brand">
            <span class="brand-name">Sab Seekhein</span>
            <p>A free directory of free learning. No accounts, no paywalls, no catch — built and kept up to date by people who used these resources themselves.</p>
          </div>
          ${stageColumn}
          <div class="footer-col">
            <h4>Site</h4>
            <ul>
              <li><a href="resources.html">All Resources</a></li>
              <li><a href="scholarships.html">Scholarships</a></li>
              <li><a href="about.html">About</a></li>
              <li><a href="contribute.html">Suggest a resource</a></li>
            </ul>
          </div>
        </div>
        <div class="container footer-bottom">
          <p>Sab Seekhein is an independent, unaffiliated directory. We link to official sources — we don't host or charge for anything.</p>
        </div>
      </footer>
    `;
  }
  document.addEventListener("DOMContentLoaded", function () {
    renderHeader();
    renderFooter();
  });
})();
