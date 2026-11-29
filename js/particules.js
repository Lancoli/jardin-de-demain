// Floating background: pollen, petals and leaves drifting in depth, with a focal plane (depth of field).
// Each particle has a depth z (0 = near the lens, 1 = far). Its blur grows with the distance to the focal plane;
// pollen out of focus becomes bokeh (soft disc, brighter rim). Blur levels are drawn once into sprites, so a frame
// only draws images. Calm by design: no motion with prefers-reduced-motion (one still frame), paused when hidden.
//   <script src="js/particules.js" defer></script>     the canvas is created behind the page
(function () {
  const FOCUS = 0.42;          // focal plane depth
  const APERTURE = 26;         // blur in px per unit of distance to the focal plane (larger = shallower depth of field)
  const LEVELS = 7;            // pre-rendered blur levels per sprite
  const MAX = 70;              // particle cap

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.className = 'particules';
  Object.assign(canvas.style, { position: 'fixed', inset: '0', width: '100%', height: '100%', zIndex: '-1', pointerEvents: 'none' });
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const hasFilter = 'filter' in ctx;

  const light = () => document.documentElement.dataset.theme === 'clair' || matchMedia('(prefers-color-scheme: light)').matches && !document.documentElement.dataset.theme;
  const palette = () => light()
    ? { pollen: ['#e9b949', '#f2cf6b', '#d99a2b'], petal: ['#f4c7cf', '#f7dfe3', '#ffffff', '#e8b3c4'], leaf: ['#7f9f6a', '#a3b77f', '#5f8253'], glow: 'source-over', alpha: 0.75 }
    : { pollen: ['#ffd36b', '#ffe59a', '#f5b942'], petal: ['#f6c4d2', '#ffe9ee', '#fff7f0', '#d9a7c7'], leaf: ['#8fbf7a', '#b9d68f', '#6f9d63'], glow: 'lighter', alpha: 0.85 };

  // --- sprites -------------------------------------------------------------------------------------------------
  const R = 32; // sprite drawing radius (shape fits in a 2R box, margin added for blur)
  function shape(c, kind, color) {
    c.fillStyle = color;
    if (kind === 'pollen') {
      const g = c.createRadialGradient(0, 0, 0, 0, 0, R * 0.5);
      g.addColorStop(0, '#fff'); g.addColorStop(0.35, color); g.addColorStop(1, 'transparent');
      c.fillStyle = g; c.beginPath(); c.arc(0, 0, R * 0.5, 0, Math.PI * 2); c.fill();
    } else if (kind === 'petal') {
      c.beginPath();
      c.moveTo(0, -R * 0.9);
      c.bezierCurveTo(R * 0.75, -R * 0.55, R * 0.6, R * 0.6, 0, R * 0.9);
      c.bezierCurveTo(-R * 0.6, R * 0.6, -R * 0.75, -R * 0.55, 0, -R * 0.9);
      c.fill();
      const g = c.createLinearGradient(0, -R, 0, R);
      g.addColorStop(0, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = g; c.fill();
    } else { // leaf
      c.beginPath();
      c.moveTo(0, -R * 0.95);
      c.quadraticCurveTo(R * 0.62, -R * 0.1, 0, R * 0.95);
      c.quadraticCurveTo(-R * 0.62, -R * 0.1, 0, -R * 0.95);
      c.fill();
      c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(0, -R * 0.8); c.lineTo(0, R * 0.9); c.stroke();
    }
  }
  function bokeh(c, color, blur) {
    // out-of-focus light: an even disc with a slightly brighter rim, its edge softened by the blur
    const r = R * 0.5 + blur * 0.9;
    const g = c.createRadialGradient(0, 0, 0, 0, 0, r);
    g.addColorStop(0, color + '55'); g.addColorStop(0.72, color + '66'); g.addColorStop(0.88, color + '99');
    g.addColorStop(1, color + '00');
    c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.fill();
  }
  function sprite(kind, color, level) {
    const blur = (level / (LEVELS - 1)) * APERTURE * 0.9;
    const half = R + blur * 2 + 4;
    const s = document.createElement('canvas');
    s.width = s.height = Math.ceil(half * 2);
    const c = s.getContext('2d');
    c.translate(half, half);
    if (kind === 'pollen' && level > 1) bokeh(c, color, blur);
    else {
      if (hasFilter && blur > 0.3) c.filter = `blur(${blur}px)`;
      else if (blur > 0.3) { c.shadowColor = color; c.shadowBlur = blur * 2; }
      shape(c, kind, color);
    }
    return { img: s, half };
  }
  let sprites = {};
  function buildSprites(pal) {
    sprites = {};
    for (const kind of ['pollen', 'petal', 'leaf'])
      sprites[kind] = pal[kind].map((col) => Array.from({ length: LEVELS }, (_, l) => sprite(kind, col, l)));
  }

  // --- particles -----------------------------------------------------------------------------------------------
  let W = 0, H = 0, dpr = 1, parts = [], pal = palette();
  const rand = (a, b) => a + Math.random() * (b - a);
  function make(anywhere) {
    const r = Math.random();
    const kind = r < 0.55 ? 'pollen' : r < 0.85 ? 'petal' : 'leaf';
    const z = Math.pow(Math.random(), 0.8);                     // a few near the lens, most in the middle and far
    const size = (kind === 'pollen' ? rand(0.12, 0.3) : rand(0.28, 0.55)) * (1.6 - z * 1.1);
    return {
      kind, z, size,
      color: Math.floor(Math.random() * pal[kind].length),
      x: rand(-0.1, 1.1) * W,
      y: anywhere ? rand(-0.1, 1.1) * H : (kind === 'pollen' && Math.random() < 0.5 ? H + 60 : -60),
      vx: 0, vy: 0,
      fall: kind === 'pollen' ? rand(-0.08, 0.05) : rand(0.12, 0.3),  // pollen hovers, petals and leaves sink slowly
      rot: rand(0, Math.PI * 2), spin: rand(-0.6, 0.6),
      flip: rand(0, Math.PI * 2), flipSpeed: rand(0.6, 1.6),       // 3D tumble, drawn as a horizontal squash
      seed: rand(0, 1000), twinkle: rand(0, Math.PI * 2),
    };
  }
  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    const want = Math.min(MAX, Math.round((W * H) / 22000));
    while (parts.length < want) parts.push(make(true));
    parts.length = want;
    parts.sort((a, b) => b.z - a.z);                              // far first
  }

  // smooth wind: a few slow sines, cheap stand-in for a noise field
  const wind = (x, y, t, s) => ({
    x: Math.sin(t * 0.07 + y * 0.004 + s) * 0.35 + Math.sin(t * 0.13 + x * 0.002) * 0.25 + 0.12,
    y: Math.cos(t * 0.09 + x * 0.003 + s * 0.5) * 0.22,
  });

  let mx = 0, my = 0, px = 0, py = 0;                             // pointer parallax, eased
  addEventListener('pointermove', (e) => { mx = e.clientX / W - 0.5; my = e.clientY / H - 0.5; }, { passive: true });

  function draw(t, dt) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    px += (mx - px) * 0.03; py += (my - py) * 0.03;
    const scrollY = scrollY_();
    for (const p of parts) {
      const depth = 1 - p.z;                                      // near particles move and grow more
      if (dt) {
        const w = wind(p.x, p.y, t, p.seed);
        p.vx += (w.x * (0.4 + depth) - p.vx) * 0.02;
        p.vy += (w.y + p.fall * (0.5 + depth) - p.vy) * 0.02;
        p.x += p.vx * dt * 0.06; p.y += p.vy * dt * 0.06;
        p.rot += p.spin * dt * 0.001; p.flip += p.flipSpeed * dt * 0.001;
        const m = 120;
        if (p.y > H + m || p.y < -m * 1.5 || p.x > W + m || p.x < -m) Object.assign(p, make(false), { z: p.z, size: p.size });
      }
      const blurPx = Math.abs(p.z - FOCUS) * APERTURE;
      const level = Math.min(LEVELS - 1, Math.round((blurPx / (APERTURE * 0.9)) * (LEVELS - 1)));
      const s = sprites[p.kind][p.color][level];
      const scale = p.size * (0.55 + depth * 0.9);
      const x = p.x + px * 40 * depth;
      const y = p.y + py * 30 * depth - scrollY * 0.15 * depth;  // near layers slide with the scroll, far ones stay
      const yy = ((y % (H + 240)) + H + 240) % (H + 240) - 120;
      // in focus: crisp and opaque; far from it: fainter, so bokeh stays a veil and never a stain
      let a = pal.alpha * (1 - Math.min(0.65, blurPx / APERTURE * 0.9)) * (0.45 + 0.55 * (1 - p.z * 0.6));
      if (p.kind === 'pollen') a *= 0.75 + 0.25 * Math.sin(t * 0.002 + p.twinkle);
      ctx.globalAlpha = a;
      ctx.globalCompositeOperation = p.kind === 'pollen' ? pal.glow : 'source-over';
      ctx.save();
      ctx.translate(x, yy);
      ctx.rotate(p.rot);
      if (p.kind !== 'pollen') ctx.scale(Math.max(0.15, Math.abs(Math.cos(p.flip))) * scale, scale);
      else ctx.scale(scale, scale);
      ctx.drawImage(s.img, -s.half, -s.half);
      ctx.restore();
    }
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  }
  const scrollY_ = () => window.scrollY || 0;

  let last = 0, raf = 0;
  function frame(t) {
    const dt = last ? Math.min(50, t - last) : 16;
    last = t;
    draw(t, dt);
    raf = requestAnimationFrame(frame);
  }
  function start() { if (!still && !raf) { last = 0; raf = requestAnimationFrame(frame); } }
  function stop() { cancelAnimationFrame(raf); raf = 0; }

  function init() {
    document.body.prepend(canvas);
    buildSprites(pal);
    resize();
    if (still) draw(0, 0); else start();
    addEventListener('resize', () => { resize(); if (still) draw(0, 0); });
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
    addEventListener('scroll', () => { if (still) draw(0, 0); }, { passive: true });
    // theme switch (data-theme on <html>): new colours
    new MutationObserver(() => { pal = palette(); buildSprites(pal); if (still) draw(0, 0); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true }); else init();
})();
