// Theme switcher: dark/light mode with localStorage persistence and system preference detection.
// Light theme is the default; visitors can switch via the footer button (saved in localStorage).
//
//   <script src="js/theme.js"></script>                     loaded early, before i18n
//   <button id="theme-switch" data-i18n="theme.switch">Mode sombre</button>
//
// A <html data-theme="clair"> or <html data-theme="sombre"> forces a theme; without it, the script applies
// the user's saved choice or the system preference (prefers-color-scheme).
(function () {
  const LIGHT = 'clair', DARK = 'sombre', STORE = 'theme';
  const prefersDark = () => matchMedia('(prefers-color-scheme: dark)').matches;

  let saved = null;
  try { saved = localStorage.getItem(STORE); } catch { /* private mode */ }

  // If the page already has data-theme set, respect it; otherwise use saved preference or system preference
  const initial = document.documentElement.dataset.theme;
  if (!initial) {
    const theme = saved || (prefersDark() ? DARK : LIGHT);
    document.documentElement.dataset.theme = theme;
  }

  const updateButton = () => {
    const btn = document.getElementById('theme-switch');
    if (!btn) return;
    const current = document.documentElement.dataset.theme;
    // Button shows the theme we'll switch TO (not the current one)
    const key = current === LIGHT ? 'theme.switch.dark' : 'theme.switch.light';
    if (!window.i18n) return;
    // French is the text written in the HTML and is not in the dictionary (i18n.js): French fallback, no warning
    const fr = { 'theme.switch.dark': 'Mode sombre', 'theme.switch.light': 'Mode clair' };
    // English: wait for the dictionary, otherwise t() warns about a missing key
    window.i18n.ready.then(() => { btn.textContent = window.i18n.lang === 'fr' ? fr[key] : window.i18n.t(key); });
  };

  const apply = (theme) => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem(STORE, theme); } catch { /* private mode */ }
    updateButton();
    document.dispatchEvent(new CustomEvent('theme:change', { detail: { theme } }));
  };

  const toggle = () => {
    const current = document.documentElement.dataset.theme;
    apply(current === LIGHT ? DARK : LIGHT);
  };

  window.theme = { toggle, get current() { return document.documentElement.dataset.theme; } };

  // footer switch: <button id="theme-switch">
  const wire = () => {
    const btn = document.getElementById('theme-switch');
    if (btn) {
      btn.addEventListener('click', toggle);
      updateButton(); // initial state
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire, { once: true });
  else wire();

  // Update button text when language changes
  document.addEventListener('i18n:change', updateButton);
})();
