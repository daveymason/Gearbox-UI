// ===========================================================================
// Gearbox-UI runtime
// Loads HTMX + Alpine (pinned CDN builds), manages the active theme, and wires
// any theme <select> on the page. Pages should NOT duplicate this logic — just
// add `data-gb-theme` to a <select> and it is wired automatically.
// ===========================================================================

const SCRIPTS = [
  'https://unpkg.com/htmx.org@1.9.4/dist/htmx.min.js',
  'https://unpkg.com/alpinejs@3.12.0/dist/cdn.min.js',
];

const THEMES = ['default', 'glass', 'night'];
const STORAGE_KEY = 'gearbox:theme';

function loadScript(url) {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${url}"]`)) return resolve();
    const s = document.createElement('script');
    s.src = url;
    s.defer = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error('Failed to load ' + url));
    document.head.appendChild(s);
  });
}

// Swap the active theme stylesheet and persist the choice.
function setTheme(name) {
  if (!THEMES.includes(name)) name = 'default';
  const id = 'gearbox-theme';
  let link = document.getElementById(id);
  if (!link) {
    link = document.createElement('link');
    link.rel = 'stylesheet';
    link.id = id;
    document.head.appendChild(link);
  }
  link.href = new URL(`themes/${name}.css`, import.meta.url).href;
  localStorage.setItem(STORAGE_KEY, name);
  // Reflect the choice on every theme selector currently in the DOM.
  document.querySelectorAll('[data-gb-theme]').forEach((el) => { el.value = name; });
  // Lock Pico's colour scheme to this theme so its automatic
  // prefers-color-scheme dark mode can't leak into native elements.
  document.documentElement.setAttribute('data-theme', name === 'night' ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme-name', name);
}

function currentTheme() {
  return localStorage.getItem(STORAGE_KEY) || 'default';
}

// Wire a theme <select>. Idempotent — safe to call again when HTMX swaps DOM.
function wireThemeSelect(el) {
  if (!el || el.dataset.gbWired) return;
  el.dataset.gbWired = '1';
  el.value = currentTheme();
  el.addEventListener('change', () => setTheme(el.value));
}

function wireAll() {
  document.querySelectorAll('[data-gb-theme]').forEach(wireThemeSelect);
}

async function init() {
  try {
    for (const url of SCRIPTS) await loadScript(url);
    if (window.htmx) window.htmx.config.indicator = '#htmx-indicator';
    // NOTE: the Alpine CDN build (cdn.min.js) auto-starts itself on load.
    // Do NOT call Alpine.start() here — a second start double-initialises every
    // x-data component (duplicating x-for rows, tabs, etc.).

    setTheme(currentTheme());
    wireAll();
    // Re-wire selects that arrive via HTMX swaps (e.g. a server-rendered nav).
    document.body.addEventListener('htmx:afterSwap', wireAll);
  } catch (e) {
    console.warn('Gearbox init error', e);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

window.Gearbox = Object.assign(window.Gearbox || {}, { init, setTheme, currentTheme, THEMES });

export default { init, setTheme, currentTheme, THEMES };
