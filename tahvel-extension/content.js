(() => {
  const customCSS = `
    :root {
      --tahvel-bg: #f1f5f9;
      --tahvel-card-bg: #ffffff;
      --tahvel-toolbar-bg: #e2e8f0;
      --tahvel-primary: #2563eb;
      --tahvel-text: #0f172a;
      --tahvel-muted: #475569;
      --tahvel-border: #cbd5e1;
      --tahvel-radius: 16px;
      --tahvel-link-hover: #1d4ed8;
    }

    * {
      box-sizing: border-box;
    }

    body {
      background: var(--tahvel-bg) !important;
      color: var(--tahvel-text) !important;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
    }

    /* Üleliigsete elementide peitmine */
    #lang-buttons,
    #help-menu,
    #breadcrumb-wrapper,
    #toolbar-logo,
    dg-navmenu-desktop-expand-button {
      display: none !important;
    }

    /* Põhisisu kaart */
    #main-content {
      background: var(--tahvel-card-bg) !important;
      border-radius: var(--tahvel-radius) !important;
      border: 1px solid var(--tahvel-border) !important;
      box-shadow: 0 10px 30px rgba(15, 23, 42, 0.06) !important;
    }

    /* Laps-selektor (>) ja pseudo-element (::before) */
    #main-content > md-card,
    #main-content > div {
      border-radius: var(--tahvel-radius) !important;
    }

    #main-toolbar {
      background: var(--tahvel-toolbar-bg) !important;
      box-shadow: none !important;
      border-bottom: 1px solid var(--tahvel-border) !important;
      position: relative;
    }

    #main-toolbar::after {
      content: "";
      position: absolute;
      left: 0;
      bottom: 0;
      width: 100%;
      height: 2px;
      background: linear-gradient(90deg, var(--tahvel-primary), transparent);
      opacity: 0.6;
    }

    /* Külgneva venna selektor (+) ja pseudo-klass (:hover) */
    #main-toolbar > button:hover,
    #main-toolbar > a:hover,
    md-list-item:hover {
      background-color: rgba(37, 99, 235, 0.08) !important;
      color: var(--tahvel-link-hover) !important;
      transition: background-color 0.15s ease, color 0.15s ease;
    }

    a:hover {
      color: var(--tahvel-link-hover) !important;
    }

    .md-button.md-primary:not([disabled]) {
      background-color: var(--tahvel-primary) !important;
      border-radius: 10px !important;
    }

    .md-button.md-primary:not([disabled]):hover {
      background-color: var(--tahvel-link-hover) !important;
    }
  `;

  function injectCSS(css) {
    const style = document.createElement("style");
    style.id = "maarja-tahvel-style";
    style.textContent = css;
    document.head.appendChild(style);
  }

  injectCSS(customCSS);
})();
