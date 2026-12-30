/* EV Charging: the bridge from the website. Loaded right after the cover, so the first paint is already the new one. */
(() => {
  const TEAL = '#057E68', CREAM = '#F6F4F0', INK = '#3A423F', NIGHT = '#0D1714', BAND = '#F5FFFA', NS = 'vector-effect="non-scaling-stroke"';
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, hero = document.getElementById('top');
  const CAR = 'M6 24 L10 12 C12 7 16 5 22 5 L50 5 C56 5 60 8 63 12 L70 22 L76 24 C79 25 80 27 80 30 L80 34 L2 34 L2 28 C2 26 4 24 6 24 Z', WIN = 'M16 13 L20 8 H34 V20 H14 Z M38 8 H50 C54 8 57 10 59 13 L63 20 H38 Z';
  let id = 0;
  // the car and the charger of the card, standing on a line at y
  const car = (x, y, s, o = {}) => { const k = 'bcar' + id++, w = o.w || 1.8;
    return `<g class="car" transform="translate(${x} ${y - 40 * s}) scale(${s})" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"><path d="${CAR}" fill="${o.fill || CREAM}" ${NS}/>`
      + (o.level != null ? `<clipPath id="${k}"><path d="${CAR}"/></clipPath><rect class="lv" width="${2 + 78 * o.level}" height="36" fill="#9BE3D1" stroke="none" clip-path="url(#${k})"/><path d="${CAR}" ${NS}/>` : `<path d="M36 22V33.4M3 28.5H6M75 27.5H78M41 24.5h5M26 24.5h5" ${NS} stroke-width="1.1" opacity=".55"/>`)
      + `<path d="${WIN}" fill="${o.glass || '#fff'}" ${NS} stroke-width="${w * .75}"/>` + (o.level == null ? `<path d="M43 20 L49 8M46.5 20 L52 8.4M20 20 L25 8" ${NS} stroke-width="1" opacity=".22"/>` : '')
      + [20, 63].map(c => `<circle cx="${c}" cy="34" r="6" fill="${o.fill || CREAM}" ${NS}/>` + (o.level == null ? `<circle cx="${c}" cy="34" r="2.2" ${NS} stroke-width="1.1" opacity=".6"/>` : '')).join('') + '</g>'; };
  const charger = (x, y, s, o = {}) => { const w = o.w || 1.8;
    return `<g transform="translate(${x} ${y - 74 * s}) scale(${s})" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"><rect width="36" height="74" rx="6" fill="${o.fill || CREAM}" ${NS}/><rect x="8" y="10" width="20" height="14" rx="2" fill="${o.big ? '#fff' : 'none'}" ${NS} stroke-width="${w * .75}"/>`
      + (o.big ? `<path d="M11.5 18.5h9" ${NS} stroke="${TEAL}" stroke-width="2.6"/><path d="M20.5 18.5h4" ${NS} stroke-width="2.6" opacity=".18"/><path d="M12 62h12M12 65.5h12" ${NS} stroke-width="1.1" opacity=".4"/>` : '')
      + `<circle class="lamp" cx="18" cy="44" r="11" fill="${TEAL}" stroke="none" opacity=".2"/><circle cx="18" cy="44" r="4.2" fill="${TEAL}" stroke="none"/></g>`; };
  const ridge = (W, y, a, b, ph, c = 0) => { let p = ''; for (let x = -10; x <= W + 10; x += 8) p += (p ? 'L' : 'M') + x + ' ' + (y + c * x / W + Math.sin(x / b + ph) * a + Math.sin(x / (b * .47) + ph * 1.7) * a * .26).toFixed(1); return p; };
  const svg = (W, H, s) => `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" fill="none" aria-hidden="true">${s}</svg>`;
  const line = (d, c, w) => `<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const ease = x => x * x * (3 - 2 * x), clamp = x => Math.max(0, Math.min(1, x));

  /* ---------- cover ---------- */
  const art = document.createElement('div'); art.className = 'art'; hero.prepend(art);
  let G = null, leaving = false;
  const draw = () => {
    const W = hero.clientWidth, H = hero.clientHeight, ph = W < 700, m = ph ? 1.15 : 1;
    const foot = hero.querySelector('.ctas').getBoundingClientRect().bottom - hero.getBoundingClientRect().top + 22, road = Math.min(158, Math.max(96, H - foot - 144));   // phones: the drawing always clears the buttons
    const s = ph ? Math.min(1.95, Math.max(1.1, (H - road - foot) / 74)) : 3.1 * Math.min(H / 722, W / 1240), u = s / 3.1, gy = Math.round(ph ? H - road : H > W ? H - 210 : H / 2 + 71 * s), cx = ph ? W - 28 - 36 * s : W / 2 + 100 * s, kx = ph ? cx - 104 * s + 9 : W / 2 - 4 * s;
    hero.style.setProperty('--u', Math.min(H / 722, 1.3, W / 1240)); hero.style.setProperty('--v', Math.min(H / 722, 1.25)); if (W >= 700 && H > W) { hero.style.setProperty('--u', Math.min(1, W / 955).toFixed(3)); hero.style.setProperty('--v', 1.1); }   // tablets: the title is as large as on the other covers
    const L = [[-84, 18, 265, 2.75, -146, '#DCE9E2'], [-80, 16, 215, .35, -92, '#A3CFC1'], [-64, 14, 250, 3.4, -80, TEAL], [-26, 9, 190, 1.2, -14, '#04604F']];
    const hill = ([o, a, b, p, c, f]) => `<path d="${ridge(W, gy + o * u * m, a * u, b * u, p, c * u)}V${gy}H-10Z" fill="${f}"/>`;
    const top = (i, x) => { const [o, a, b, p, c] = L[i]; return gy + o * u * m + c * u * x / W + Math.sin(x / (b * u) + p) * a * u + Math.sin(x / (b * .47 * u) + p * 1.7) * a * .26 * u; };
    const cr = hero.querySelector('.ctas').lastElementChild.getBoundingClientRect(), near = !ph && top(1, W * .425) - 46 * u < foot - 4 ? Math.max(0, cr.right + 34 * u - W * .425) : 0;   // never against the buttons
    const trees = (ph ? [.12] : [.425, .455, .93]).map((t, i) => { const k = u * [1, .78, .95][i], x = W * t + (i < 2 ? near : 0); return `<g transform="translate(${x} ${top(1, x)}) scale(${k})"><path d="M0 3V-24" stroke="#04604F" stroke-width="${2 / k}"/><path d="M-13 -21C-19 -23 -18 -33 -11 -33C-10 -42 6 -43 8 -35C17 -36 18 -23 11 -21Z" fill="#04604F"/></g>`; }).join('');
    let lane = ''; const ly = gy + (H - 66 - gy) * .5; for (let i = ph ? -20 : W / 2 - 536 * s; i < W; i += 44 * s) if (i > -90) lane += `M${i} ${ly}h${26 * s}`;
    art.innerHTML = svg(W, H, hill(L[0]) + hill(L[1]) + trees + hill(L[2]) + hill(L[3]) + `<rect y="${gy}" width="${W}" height="${H - gy}" fill="${NIGHT}"/><path d="${lane}" stroke="${CREAM}" stroke-width="1.5" opacity=".4"/>`
      + charger(cx, gy - .4, s, {big: 1}) + `<circle class="glow" cx="${cx + 18 * s}" cy="${gy - 30 * s}" r="${11 * s}" fill="${TEAL}" opacity="0"/><circle cx="${cx + 18 * s}" cy="${gy - 30 * s}" r="${4.2 * s}" fill="${TEAL}"/><g class="roll">` + car(kx, gy - .4, s) + '</g>'
      + `<path class="cable" d="M${cx} ${gy - 22 * s}C${cx - 9 * s} ${gy - 15 * s} ${kx + 88 * s} ${gy - 3 * s} ${kx + 80 * s} ${gy - 9 * s}" stroke="${CREAM}" stroke-width="2.6" stroke-linecap="round"/><circle class="bead" r="${ph ? 4 : 5}" fill="#8FE6CF" stroke="${CREAM}" stroke-width="1.5" opacity="0"/><path d="M0 ${gy + .6}H${W}" stroke="${CREAM}" stroke-width="2"/>`);
    const q = c => art.querySelector(c); G = {W, H, s, lx: cx + 18 * s, ly: gy - 30 * s, r: 4.2 * s, cable: q('.cable'), bead: q('.bead'), glow: q('.glow'), roll: q('.roll')}; G.len = G.cable.getTotalLength();
  };
  // a small charge travels down the cable; the light breathes with it
  const charge = t => { const u = (t % 3.4) / 3.4, m = clamp((u - .12) / .42), p = G.cable.getPointAtLength(G.len * ease(m));
    G.bead.setAttribute('cx', p.x); G.bead.setAttribute('cy', p.y); G.bead.setAttribute('opacity', m <= 0 || m >= 1 ? 0 : Math.min(1, m * 8, (1 - m) * 8));
    G.glow.setAttribute('opacity', (.22 * Math.sin(Math.PI * Math.min(1, u / .36)) ** 2).toFixed(3)); };
  draw();
  let size = [hero.clientWidth, hero.clientHeight].join();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!leaving) draw(); });
  addEventListener('resize', () => { const n = [hero.clientWidth, hero.clientHeight].join(); if (n !== size) { size = n; draw(); strips(); } });
  if (!still) { const t0 = performance.now() + 1200; PS.loop(hero, n => { if (!leaving && n > t0) charge((n - t0) / 1000); }); }

  /* ---------- the way back: the cable drops, the car rolls back, the colour fills the page; Home folds it into the card ---------- */
  const veil = document.createElement('div'); veil.className = 'leave'; hero.appendChild(veil);
  const rest = () => { leaving = false; veil.getAnimations().forEach(a => a.cancel()); G.roll.removeAttribute('transform'); G.cable.removeAttribute('stroke-dasharray'); };
  addEventListener('pageshow', e => { if (e.persisted) rest(); });
  let pass = false;
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('.psm-back'); if (!b || pass || still || scrollY > hero.clientHeight * .5 || e.metaKey || e.ctrlKey) return;
    e.preventDefault(); e.stopImmediatePropagation(); if (leaving) return; leaving = true; G.bead.setAttribute('opacity', 0);
    const t0 = performance.now(), step = n => { const t = n - t0, a = ease(clamp(t / 260)), c = ease(clamp((t - 180) / 420));
      G.cable.setAttribute('stroke-dasharray', `${G.len * (1 - a)} ${G.len * 2}`); if (a >= 1) G.cable.setAttribute('stroke-dasharray', `0 ${G.len * 2}`); G.roll.setAttribute('transform', `translate(${(-9 * G.s * c).toFixed(1)} 0)`); if (t < 620) requestAnimationFrame(step); };
    requestAnimationFrame(step);
    const y = G.ly - scrollY * 0, R = Math.hypot(Math.max(G.lx, G.W - G.lx), Math.max(y, G.H - y)) + 40, at = `at ${G.lx}px ${y}px`;
    veil.animate([{clipPath: `circle(0px ${at})`}, {clipPath: `circle(${G.r}px ${at})`, offset: .02}, {clipPath: `circle(${R}px ${at})`}], {duration: 520, delay: 430, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'both'}).onfinish = () => { pass = true; b.click(); pass = false; };
  }, true);

  /* ---------- between sections, and the end ---------- */
  const runs = new Map();
  const play = (el, ms, f) => { cancelAnimationFrame(runs.get(el)); if (still) return f(1); const t0 = performance.now(); const go = n => { const p = clamp((n - t0) / ms); f(p); if (p < 1) runs.set(el, requestAnimationFrame(go)); }; runs.set(el, requestAnimationFrame(go)); };
  const stop = (el, f) => { cancelAnimationFrame(runs.get(el)); f(still ? 1 : 0); };
  const strips = () => document.querySelectorAll('.gapc').forEach(g => {
    // one drawing everywhere: each space adds a quarter; the end adds the last one, and the light answers with one soft ring
    const W = document.documentElement.clientWidth, ph = W < 700, e = g.classList.contains('e'), i = e ? 3 : +g.dataset.gap, v = (i + 1) * .25, y = 189, k = ph ? 1.2 : 1.45, cs = ph ? 1.4 : 1.6, c = (ph || W < 1022 ? W - 24 : (W + 974) / 2) - 57.6 - (ph ? 18 : 78), x = c - 164 * (k / 1.45);
    const T = e ? {a: CREAM, b: '#E9E6DF', l: '#CFCABE', g: '#B9B4A8', o: CREAM} : {a: '#FBFFFD', b: BAND, l: '#C9D6D1', g: '#A9BDB6', o: '#fff'};
    g.innerHTML = svg(W, 190, `<path d="${ridge(W, 96, 16, 190, 1 + v * 4)}V${y}H-10Z" fill="${T.a}"/>` + line(ridge(W, 96, 16, 190, 1 + v * 4), T.l, 1.2) + `<path d="${ridge(W, 136, 12, 150, 2 + v * 5)}V${y}H-10Z" fill="${T.b}"/>` + line(ridge(W, 136, 12, 150, 2 + v * 5), T.l, 1.2)
      + charger(c, y - .4, cs, {fill: T.o, w: 1.4}) + (e ? `<circle class="ring" cx="${c + 18 * cs}" cy="${y - 30 * cs}" r="${11 * cs}" stroke="${TEAL}" stroke-width="1.6" opacity="0"/>` : '') + car(x, y - .4, k, {fill: T.o, glass: T.o, level: v, w: 1.4}) + line(`M${x + 80 * k} ${y - 9 * k}C${x + 80 * k + 14} ${y - 4} ${c - 20} ${y - 34} ${c} ${y - 37}`, TEAL, 2) + line(`M0 ${y}H${W}`, T.g, 1.4));
    const lv = g.querySelector('.lv'), ring = g.querySelector('.ring'); g.ms = e ? 2000 : 1000;
    g.f = p => { const f = e ? clamp(p / .5) : p, r = clamp((p - .5) / .5); lv.setAttribute('width', 2 + 78 * (v - .25 + .25 * ease(f))); if (ring) { ring.setAttribute('r', (11 + 15 * (1 - (1 - r) ** 2)) * cs); ring.setAttribute('opacity', r > 0 && r < 1 ? (.55 * (1 - r)).toFixed(3) : 0); } };
    g.f(still || g.dataset.on ? 1 : 0);
  });
  document.addEventListener('DOMContentLoaded', () => {
    const psm = document.querySelector('.psm'); if (psm) { const g = document.createElement('div'); g.className = 'gapc e'; g.setAttribute('aria-hidden', 'true'); psm.before(g); }
    strips();
    const io = new IntersectionObserver(es => es.forEach(x => { const g = x.target; if (x.intersectionRatio >= .6 && !g.dataset.on) { g.dataset.on = 1; play(g, g.ms, p => g.f(p)); } else if (!x.isIntersecting && g.dataset.on) { delete g.dataset.on; stop(g, p => g.f(p)); } }), {threshold: [0, .6]});
    document.querySelectorAll('.gapc').forEach(g => io.observe(g));
    // the Quick read button keeps the width of its longer label, so its neighbour never changes row or place
    const q = hero.querySelector('.qrbtn'), t = q && q.querySelector('span');
    const keep = () => { if (!t) return; const now = t.textContent; q.style.minWidth = ''; t.textContent = QRL(); const w = q.getBoundingClientRect().width; t.textContent = /^Quick/.test(now) ? QRL() : now; q.style.minWidth = Math.ceil(w) + 'px'; };
    keep(); addEventListener('load', keep); addEventListener('resize', keep); if (document.fonts) document.fonts.ready.then(keep);
  });
})();
