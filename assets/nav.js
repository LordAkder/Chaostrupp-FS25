// Chaostrupp-FS25 — Gemeinsame Navigation für alle Seiten
// Neue Seiten einfach hier im Array NAV_ITEMS ergänzen — erscheint automatisch auf allen Seiten!
(function () {
  const NAV_ITEMS = [
    {
      id: "home",
      label: "Übersicht",
      href: "",
      icon: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`
    },
    {
      id: "precision-farming",
      label: "Boden & Saat",
      href: "precision-farming/",
      icon: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/></svg>`
    },
    {
      id: "pf-guide",
      label: "PF-Guide & Punkte",
      href: "pf-guide/",
      icon: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`
    },
    {
      id: "anbau",
      label: "Anbau & Gewinn",
      href: "anbau/",
      icon: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22V6"/><path d="M12 17c-3-1-5-3-5-6 3 0 5 2 5 6z"/><path d="M12 17c3-1 5-3 5-6-3 0-5 2-5 6z"/><path d="M12 11c-2.5-1-4-3-4-5.5 2.5 0 4 2 4 5.5z"/><path d="M12 11c2.5-1 4-3 4-5.5-2.5 0-4 2-4 5.5z"/></svg>`
    },
    {
      id: "tiere",
      label: "Tiere & Futter",
      href: "tiere/",
      icon: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a4 4 0 0 0-4 4v2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-2V6a4 4 0 0 0-4-4z"/><circle cx="9" cy="13" r="1"/><circle cx="15" cy="13" r="1"/></svg>`
    }
  ];

  const mount = document.getElementById("site-nav");
  if (!mount) return;

  const base = mount.dataset.base || "./";
  const active = mount.dataset.active || "home";

  mount.innerHTML = `
    <nav class="site-nav no-print" aria-label="Hauptnavigation">
      <div class="site-nav-inner">
        <a href="${base}" class="site-brand">
          <span class="site-brand-badge">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3l4 8 5-5 5 15H2L8 3z"/></svg>
          </span>
          <span>Chaostrupp-FS25</span>
        </a>
        <div class="site-nav-links">
          ${NAV_ITEMS.map(item => `
            <a href="${base}${item.href}" class="nav-link ${item.id === active ? "active" : ""}">
              ${item.icon}
              <span>${item.label}</span>
            </a>
          `).join("")}
        </div>
      </div>
    </nav>
  `;
})();
