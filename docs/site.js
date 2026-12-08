(() => {
  const root = document.documentElement;

  /* ------------------------------------------------------------------
   * 1. Theme (System default + manual toggle)
   * ------------------------------------------------------------------ */
  const THEME_KEY = 'ocelot-site-theme';
  const themeBtn = document.querySelector('[data-theme-toggle]');
  const mediaDark = window.matchMedia('(prefers-color-scheme: dark)');

  const PALETTES = {
    ocelot:     { light: '#097322', dark: '#59cf7c' },
    github:     { light: '#0969da', dark: '#58a6ff' },
    tokyo:      { light: '#3d59a1', dark: '#7aa2f7' },
    onedark:    { light: '#4078f2', dark: '#61afef' },
    dracula:    { light: '#7c3aed', dark: '#bd93f9' },
    catppuccin: { light: '#8839ef', dark: '#cba6f7' },
    everforest: { light: '#3a94c5', dark: '#a7c080' },
    gruvbox:    { light: '#b57614', dark: '#fabd2f' },
    rosepine:   { light: '#b4637a', dark: '#ebbcba' }
  };

  let activePalette = 'ocelot';

  function getEffectiveTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
    return mediaDark.matches ? 'dark' : 'light';
  }

  function applyAccent() {
    const theme = root.dataset.theme === 'dark' ? 'dark' : 'light';
    const pair = PALETTES[activePalette] || PALETTES.ocelot;
    root.style.setProperty('--accent', pair[theme]);
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    if (themeBtn) {
      const isDark = theme === 'dark';
      themeBtn.setAttribute('aria-pressed', String(isDark));
      const sun = themeBtn.querySelector('[data-icon="sun"]');
      const moon = themeBtn.querySelector('[data-icon="moon"]');
      if (sun) sun.hidden = !isDark;
      if (moon) moon.hidden = isDark;
    }
    applyAccent();
  }

  applyTheme(getEffectiveTheme());

  mediaDark.addEventListener('change', () => {
    if (!localStorage.getItem(THEME_KEY)) {
      applyTheme(mediaDark.matches ? 'dark' : 'light');
    }
  });

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      localStorage.setItem(THEME_KEY, next);
      applyTheme(next);
    });
  }

  /* ------------------------------------------------------------------
   * 2. 9-Palette Live Accent Switcher
   * ------------------------------------------------------------------ */
  const swatchButtons = document.querySelectorAll('[data-palette]');
  for (const btn of swatchButtons) {
    btn.addEventListener('click', () => {
      activePalette = btn.dataset.palette;
      for (const other of swatchButtons) {
        other.setAttribute('aria-pressed', String(other === btn));
      }
      applyAccent();
    });
  }

  /* ------------------------------------------------------------------
   * 3. Hero Workbench Screenshot Switcher & Lightbox
   * ------------------------------------------------------------------ */
  const shotButtons = document.querySelectorAll('[data-shot]');
  const frames = document.querySelectorAll('[data-frame]');
  const windowTitle = document.querySelector('[data-window-title]');

  for (const button of shotButtons) {
    button.addEventListener('click', () => {
      const target = button.dataset.shot;
      for (const tab of shotButtons) {
        tab.setAttribute('aria-pressed', String(tab === button));
      }
      for (const frame of frames) {
        frame.hidden = frame.dataset.frame !== target;
      }
      if (windowTitle && button.dataset.title) {
        windowTitle.textContent = button.dataset.title;
      }
    });
  }

  const viewer = document.getElementById('viewer');
  if (viewer) {
    for (const link of document.querySelectorAll('.zoom')) {
      link.addEventListener('click', (event) => {
        if (
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          window.matchMedia('(max-width: 730px)').matches ||
          !viewer.showModal
        ) {
          return;
        }
        event.preventDefault();
        const img = viewer.querySelector('img') || viewer.appendChild(new Image());
        img.src = link.href;
        const figImg = link.closest('figure')?.querySelector('img');
        img.alt = figImg ? figImg.alt : '';
        viewer.showModal();
      });
    }

    viewer.addEventListener('click', (event) => {
      if (event.target === viewer) viewer.close();
    });
  }

  /* ------------------------------------------------------------------
   * 4. Interactive Walkthrough (Source -> Document History -> Durable Task)
   * ------------------------------------------------------------------ */
  const sceneButtons = document.querySelectorAll('[data-scene]');
  const scenePanels = document.querySelectorAll('[data-panel]');

  function selectScene(index) {
    for (const btn of sceneButtons) {
      btn.setAttribute('aria-pressed', String(btn.dataset.scene === index));
    }
    for (const panel of scenePanels) {
      panel.hidden = panel.dataset.panel !== index;
    }
  }

  for (const btn of sceneButtons) {
    btn.addEventListener('click', () => selectScene(btn.dataset.scene));
  }

  for (const link of document.querySelectorAll('[data-open]')) {
    link.addEventListener('click', () => {
      const idx = link.dataset.open;
      selectScene(idx);
      const targetBtn = document.querySelector(`[data-scene="${idx}"]`);
      if (targetBtn) targetBtn.focus({ preventScroll: true });
    });
  }

  const restore = document.querySelector('[data-restore]');
  if (restore) {
    const label = restore.textContent;
    const comparison = document.querySelectorAll('[data-comparison]');
    const restored = document.querySelectorAll('[data-restored]');
    restore.addEventListener('click', () => {
      const showSaved = restored[0].hidden;
      for (const node of comparison) node.hidden = showSaved;
      for (const node of restored) node.hidden = !showSaved;
      restore.textContent = showSaved ? restore.dataset.reset : label;
    });
  }

  /* ------------------------------------------------------------------
   * 5. Built-in Slash Skills Interactive Explorer
   * ------------------------------------------------------------------ */
  const skillButtons = document.querySelectorAll('[data-skill-btn]');
  const skillPanels = document.querySelectorAll('[data-skill-panel]');

  for (const btn of skillButtons) {
    btn.addEventListener('click', () => {
      const key = btn.dataset.skillBtn;
      for (const other of skillButtons) {
        other.setAttribute('aria-pressed', String(other === btn));
      }
      for (const panel of skillPanels) {
        panel.hidden = panel.dataset.skillPanel !== key;
      }
    });
  }

  /* ------------------------------------------------------------------
   * 6. Keep the bundled download when GitHub is unavailable or stale
   * ------------------------------------------------------------------ */
  async function resolveLatestRelease() {
    const response = await fetch(
      'https://api.github.com/repos/YeeZC/ocelot-shift-releases/releases/latest',
      { headers: { Accept: 'application/vnd.github+json' } }
    );
    if (!response.ok) return;
    const release = await response.json();
    const tag = release.tag_name;
    const badges = document.querySelectorAll('[data-version]');
    if (!/^v\d+\.\d+\.\d+$/.test(tag) || release.draft || release.prerelease) return;
    const current = badges[0]?.textContent.trim();
    if (current && tag.localeCompare(current, 'en', { numeric: true }) < 0) return;

    // Keep both Mac downloads and all version labels on the same release.
    const downloads = new Map();
    for (const link of document.querySelectorAll('[data-download]')) {
      const name = `OcelotShift-darwin-${link.dataset.download}.zip`;
      const url = `https://github.com/YeeZC/ocelot-shift-releases/releases/download/${tag}/${name}`;
      if (!release.assets?.some(asset => asset.name === name && asset.browser_download_url === url)) return;
      downloads.set(link, url);
    }
    for (const [link, url] of downloads) link.href = url;
    for (const badge of badges) badge.textContent = tag;
  }
  resolveLatestRelease().catch(() => {});

  /* ------------------------------------------------------------------
   * 7. Subtle Scroll Reveal (handles anchor jumps & above-viewport elements)
   * ------------------------------------------------------------------ */
  const reveals = document.querySelectorAll('.reveal');
  function revealInOrAboveViewport() {
    const vh = window.innerHeight || 900;
    for (const el of reveals) {
      if (!el.classList.contains('is-visible')) {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh + 40) el.classList.add('is-visible');
      }
    }
  }
  if ('IntersectionObserver' in window && reveals.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.04, rootMargin: '0px 0px -10px 0px' }
    );
    for (const el of reveals) observer.observe(el);
    revealInOrAboveViewport();
    window.addEventListener('hashchange', () => setTimeout(revealInOrAboveViewport, 60));
  } else {
    for (const el of reveals) el.classList.add('is-visible');
  }
})();
