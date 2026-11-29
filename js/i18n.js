// i18n (same loader as LancoliCode): the pages carry the French (readable without script, indexable); i18n/<lang>.json
// carry each sentence under a key (<page>.<n>, common.<n> when shared). French is the default; ?lang=en or the footer
// switch (saved in localStorage) gives English. No dependency, classic script, loaded with defer at the end of each page.
//
//   <script src="js/i18n.js"></script>                    before the scripts that need t()
//   <h1 data-i18n="home.title"></h1>                      text content
//   <input data-i18n-attr="placeholder:search.hint">      attributes, comma-separated "attr:key" pairs
//   <p data-i18n-html="page.h1">…<em>…</em></p>         inner HTML (inline tags), from our own dictionaries only
//   i18n.t('player.play')  ·  i18n.t('feed.count', { n: 3 })   "{n} items" → "3 items"
//   i18n.set('en')                                        switch language (saved in localStorage)
//   await i18n.ready                                      dictionary loaded and the page translated
//
//   i18n.pick({ fr: '…', en: '…' })                      content data: the current language, French as fallback
//   i18n.locale()                                         'fr-FR' or 'en-GB', for toLocaleDateString
//
// A missing key: t() returns the key and warns once; a data-i18n element keeps its written (French) text.
(function () {
  const DEFAULT = 'fr', SUPPORTED = ['fr', 'en'], STORE = 'lang';
  const base = (document.currentScript?.src || '').replace(/js\/i18n\.js(\?.*)?$/, '');
  const fromUrl = new URLSearchParams(location.search).get('lang');
  let saved = null; try { saved = localStorage.getItem(STORE); } catch { /* private mode */ }
  let lang = [fromUrl, saved].find((l) => SUPPORTED.includes(l)) || DEFAULT;
  let dict = {};
  const warned = new Set();

  const t = (key, vars) => {
    let s = dict[key];
    if (s == null) { if (!warned.has(key)) { warned.add(key); console.warn(`i18n: missing "${key}" (${lang})`); } s = key; }
    return vars ? s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : s;
  };
  const apply = (root = document) => {
    // a key missing from the dictionary leaves the element as written (its French text is the fallback)
    root.querySelectorAll('[data-i18n]').forEach((el) => { if (el.dataset.i18n in dict) el.textContent = t(el.dataset.i18n); });
    // inline markup (em, strong, br, span): our own dictionaries only, never visitor text
    root.querySelectorAll('[data-i18n-html]').forEach((el) => { if (el.dataset.i18nHtml in dict) el.innerHTML = t(el.dataset.i18nHtml); });
    root.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      for (const pair of el.dataset.i18nAttr.split(',')) { const [a, k] = pair.split(':').map((x) => x.trim()); if (a && k && k in dict) el.setAttribute(a, t(k)); }
    });
    // <html data-i18n-title="key">: the <title> itself stays bare (crawlers and the meta check read it as written)
    const tk = document.documentElement.dataset.i18nTitle; if (tk && tk in dict) document.title = t(tk);
    document.documentElement.lang = lang;
  };
  const load = (l) => fetch(`${base}i18n/${l}.json`).then((r) => (r.ok ? r.json() : {})).catch(() => ({}));

  // content data (descriptions, log entries) carries both languages: { fr: '…', en: '…' } → the current one
  const pick = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? (v[lang] ?? v[DEFAULT] ?? '') : (v ?? ''));
  const locale = () => (lang === 'fr' ? 'fr-FR' : 'en-GB');

  const api = {
    t, apply, pick, locale,
    get lang() { return lang; },
    set(l) {
      if (!SUPPORTED.includes(l)) return Promise.resolve();
      lang = l; try { localStorage.setItem(STORE, l); } catch { /* private mode */ }
      return load(l).then((d) => { dict = d; apply(); document.dispatchEvent(new CustomEvent('i18n:change', { detail: { lang } })); });
    },
  };
  // French is already in the HTML: no download until the visitor asks for another language
  api.ready = (lang === DEFAULT ? Promise.resolve({}) : load(lang)).then((d) => {
    dict = d;
    if (document.readyState === 'loading') return new Promise((ok) => document.addEventListener('DOMContentLoaded', () => { apply(); ok(); }, { once: true }));
    apply();
  });
  window.i18n = api;
  // footer switch: <button id="lang-switch" data-i18n="lang.switch">English</button> names the other language
  const wire = () => document.getElementById('lang-switch')?.addEventListener('click', () => api.set(lang === 'fr' ? 'en' : 'fr'));
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire, { once: true }); else wire();
})();
