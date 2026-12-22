/* global i18n */
// Nature Go prototype: reads data/nature-go.json, shows 12 weeks of abundance, the species to gather now as watercolour
// tiles (use, transformation, storage), and photo proofs kept in localStorage as badges "to check" (no upload, no LLM yet).
const WEEKS = 12;
const KEY = 'nature-go.proofs';
// The French dictionary is not loaded by i18n.js (French is written in the page), but these sentences are built here:
// in French we read them from i18n/fr/nature-go.json ourselves, so t() has nothing to warn about.
let FR = {};
const fill = (s, v) => (v ? s.replace(/\{(\w+)\}/g, (m, k) => (k in v ? v[k] : m)) : s);
const T = (k, v) => (i18n.lang === 'fr' && FR['nature-go.' + k] != null ? fill(FR['nature-go.' + k], v) : i18n.t('nature-go.' + k, v));
const P = (v) => i18n.pick(v);
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// ISO week: the week belongs to the month of its Thursday
function weekInfo(d) {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  t.setUTCDate(t.getUTCDate() + 3 - ((t.getUTCDay() + 6) % 7));
  const y = new Date(Date.UTC(t.getUTCFullYear(), 0, 4));
  return { n: 1 + Math.round(((t - y) / 864e5 - 3 + ((y.getUTCDay() + 6) % 7)) / 7), month: t.getUTCMonth() + 1 };
}
const weeks = Array.from({ length: WEEKS }, (_, k) => { const d = new Date(); d.setDate(d.getDate() + 7 * k); return weekInfo(d); });

const proofs = () => JSON.parse(localStorage.getItem(KEY) || '{}');
const saveProof = (id, img) => { const p = proofs(); p[id] = { img, le: new Date().toISOString(), etat: 'à vérifier' }; localStorage.setItem(KEY, JSON.stringify(p)); };

// shrink the photo so localStorage stays small
const thumb = (file) => new Promise((ok) => {
  const img = new Image();
  img.onload = () => { const c = document.createElement('canvas'), s = 240 / Math.max(img.width, img.height); c.width = img.width * s; c.height = img.height * s; c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); ok(c.toDataURL('image/jpeg', .7)); };
  img.src = URL.createObjectURL(file);
});

function render(data) {
  const now = weeks[0], species = data.especes;
  $('week-title').textContent = T(10, { n: now.n, total: WEEKS });
  let t = '<span></span>' + weeks.map((w, k) => `<span class="wk${k ? '' : ' now'}">S${w.n}</span>`).join('');
  for (const s of species) t += `<span class="name">${esc(P(s.nom))}</span>` + weeks.map((w, k) => `<span class="cell${s.mois.includes(w.month) ? ' on' : ''}${k ? '' : ' now'}" title="S${w.n}"></span>`).join('');
  $('timeline').innerHTML = t;

  const ripe = species.filter((s) => s.mois.includes(now.month));
  $('now-title').textContent = ripe.length ? T(11, { count: ripe.length }) : T(12);
  $('now').innerHTML = ripe.map((s) => `
    <article class="tile watercolor paper ng-tile">
      <span class="wash" aria-hidden="true"></span>
      <div class="eyebrow">${esc(P(s.partie))}</div>
      <h3>${esc(P(s.nom))}</h3>
      <p class="latin">${esc(s.latin)}</p>
      <dl>
        <dt>${T(13)}</dt><dd>${esc(P(s.usage))}</dd>
        <dt>${T(14)}</dt><dd>${esc(P(s.transformation))}</dd>
        <dt>${T(15)}</dt><dd>${esc(P(s.stockage))}</dd>
      </dl>
      <p class="ng-alert">${esc(P(s.attention))}</p>
      <div class="row">
        <label class="ng-proof">${T(16)}<input type="file" accept="image/*" capture="environment" data-id="${esc(s.id)}" /></label>
        <a class="ng-source" href="${esc(s.source)}" target="_blank" rel="noopener">${T(17)}</a>
      </div>
    </article>`).join('');

  const p = proofs();
  $('badges-title').textContent = T(18, { done: Object.keys(p).length, total: species.length });
  $('badges').innerHTML = species.map((s) => p[s.id]
    ? `<li><img src="${p[s.id].img}" loading="lazy" decoding="async" alt="${esc(T(19, { name: P(s.nom) }))}" />${esc(P(s.nom))}<span class="state">${esc(p[s.id].etat === 'à vérifier' ? T(21) : p[s.id].etat)}</span></li>`
    : `<li><span class="empty" aria-hidden="true"></span>${esc(P(s.nom))}<span class="state">${T(20)}</span></li>`).join('');
}

i18n.ready.then(() => fetch('i18n/fr/nature-go.json')).then((r) => (r.ok ? r.json() : {})).catch(() => ({})).then((d) => { FR = d; return fetch('data/nature-go.json'); }).then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).then((data) => {
  render(data);
  document.addEventListener('i18n:change', () => render(data));
  document.addEventListener('change', async (e) => {
    const input = e.target.closest('input[type=file][data-id]');
    if (!input || !input.files[0]) return;
    saveProof(input.dataset.id, await thumb(input.files[0]));
    render(data);
  });
}).catch(() => {
  // Network down or data file missing: say what to do instead of leaving empty blocks.
  const main = document.getElementById('contenu');
  const err = document.createElement('p');
  err.className = 'plants-empty';
  err.setAttribute('role', 'alert');
  err.textContent = T(22);
  main.appendChild(err);
});
