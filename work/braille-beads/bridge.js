/* Braille Beads: the bridge from the website. Loaded right after the cover, so the first paint is already the new one. */
(() => {
  const INK = '#33373A', NIGHT = '#1F1F1F', PLATE = '#1E2022', D = Math.PI / 180, C = Math.cos, S = Math.sin;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, hero = document.getElementById('top');
  const BR = {r: [1, 2, 3, 5], e: [1, 5], a: [1], d: [1, 4, 5]}, WORD = [...'read'];
  const ease = x => x * x * (3 - 2 * x), clamp = x => Math.max(0, Math.min(1, x)), f1 = n => n.toFixed(1);
  const svg = (W, H, s) => `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" fill="none" aria-hidden="true">${s}</svg>`;

  /* ---------- a cube with soft corners, turned in space and drawn flat (y down, z towards the viewer) ---------- */
  const mul = (A, B) => A.map(r => [0, 1, 2].map(j => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j]));
  const Rx = a => [[1, 0, 0], [0, C(a), -S(a)], [0, S(a), C(a)]], Ry = a => [[C(a), 0, S(a)], [0, 1, 0], [-S(a), 0, C(a)]], ap = (M, p) => M.map(r => r[0] * p[0] + r[1] * p[1] + r[2] * p[2]);
  const hull = P => { P = [...P].sort((a, b) => a[0] - b[0] || a[1] - b[1]); const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const h = Q => { const r = []; for (const p of Q) { while (r.length > 1 && cr(r[r.length - 2], r[r.length - 1], p) <= 0) r.pop(); r.push(p); } r.pop(); return r; }; return h(P).concat(h(P.reverse())); };
  const poly = (P, a) => `<path d="M${P.map(p => f1(p[0]) + ' ' + f1(p[1])).join('L')}Z" ${a}/>`, line = w => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const FACE = {front: [[0, 0, 1], [1, 0, 0], [0, 1, 0]], right: [[1, 0, 0], [0, 0, -1], [0, 1, 0]], left: [[-1, 0, 0], [0, 0, 1], [0, 1, 0]], top: [[0, -1, 0], [1, 0, 0], [0, 0, 1]], bottom: [[0, 1, 0], [1, 0, 0], [0, 0, -1]], back: [[0, 0, -1], [-1, 0, 0], [0, 1, 0]]};
  let id = 0;
  // on: {face: draw(at, disc)}; soft: corner size; inset: how far the shaded panel stays from the edge
  const cube = (x, y, e, M, {soft, inset, corner, on = {}, w = 2.1}) => {
    const pr = p => { const q = ap(M, p); return [x + q[0], y + q[1]]; }, r = e * soft, k = e - r, H = [], n = 'bbc' + id++;
    for (const a of [-1, 1]) for (const b of [-1, 1]) for (const c of [-1, 1]) { const q = pr([a * k, b * k, c * k]); for (let i = 0; i < 40; i++) H.push([q[0] + r * C(i * Math.PI / 20), q[1] + r * S(i * Math.PI / 20)]); }
    const O = hull(H); let s = poly(O, 'fill="#fff"') + `<clipPath id="${n}">${poly(O, '')}</clipPath><g clip-path="url(#${n})">`;
    for (const name in FACE) { const [nn, u, v] = FACE[name], N = ap(M, nn); if (N[2] < .08) continue;
      const at = (a, b) => pr([0, 1, 2].map(i => (nn[i] + u[i] * a + v[i] * b) * e)), disc = (a, b, ra, attr) => { const P = []; for (let i = 0; i < 28; i++) P.push(at(a + ra * C(i * Math.PI / 14), b + ra * S(i * Math.PI / 14))); return poly(P, attr); };
      if (on[name] && on[name].plate) { s += on[name](at, disc); continue; }
      const P = []; [[1, 1, 0], [-1, 1, 90], [-1, -1, 180], [1, -1, 270]].forEach(([sx, sy, a0]) => { for (let i = 0; i <= 8; i++) { const a = (a0 + i * 11.25) * D; P.push(at(sx * (inset - corner) + corner * C(a), sy * (inset - corner) + corner * S(a))); } });
      const lit = -N[1] * .75 - N[0] * .35 + N[2] * .45; s += poly(P, `fill="${lit > .62 ? '#fff' : lit > .3 ? '#F4F5F2' : lit > .05 ? '#E6E8E4' : '#D6DAD6'}"`);
      if (on[name]) s += on[name](at, disc); }
    return s + '</g>' + poly(O, line(w)); };
  // the shadow: the cube's base, slid along the surface
  const shade = (x, y, e, cam, yaw, dx, dz, c) => { const B = mul(cam, Ry(yaw)), P = []; for (const a of [-1, 1]) for (const b of [-1, 1]) for (const [ox, oz] of [[0, 0], [dx * e, dz * e]]) { const q = ap(B, [a * e * .95, e, b * e * .95]), t = ap(cam, [ox, 0, oz]); P.push([x + q[0] + t[0], y + q[1] + t[1]]); } return poly(hull(P), `fill="${c}" stroke="${c}" stroke-width="${f1(e * .2)}" stroke-linejoin="round"`); };

  /* ---------- the loop: ten beads, 100 mm across, 16 mm each. The slant sits below every letter; with the loop lying flat it falls on the left, and the letters lie sideways ---------- */
  const plate = ch => { const f = (at, disc) => { const q = .18, a = -.36, b = .74, Y = .74, Z = [at(a, -Y), at(a, Y)], sl = []; for (let i = 0; i <= 8; i++) { const g = (90 - i * 11.25) * D; Z.push(at(b - q + q * C(g), Y - q + q * S(g))); } for (let i = 0; i <= 8; i++) { const g = -i * 11.25 * D; Z.push(at(b - q + q * C(g), -Y + q + q * S(g))); }
      for (let i = 0; i <= 8; i++) { const g = (90 + i * 11.25) * D; sl.push(at(-Y + q + q * C(g), Y - q + q * S(g))); } for (let i = 0; i <= 8; i++) { const g = (180 + i * 11.25) * D; sl.push(at(-Y + q + q * C(g), -Y + q + q * S(g))); } sl.push(at(a, -Y), at(a, Y));
      let s = poly(sl, 'fill="#C6CBC8"') + poly([at(-.52, -Y), at(a, -Y), at(a, Y), at(-.52, Y)], 'fill="#AEB4B2"') + poly(Z, `fill="${PLATE}"`);
      for (let m = 1; m <= 6; m++) { const u = .19 + (1 - (m - 1) % 3) * .32, v = m > 3 ? .17 : -.17, up = BR[ch].includes(m), c = at(u, v); s += up ? disc(u, v, .13, `class="up" data-l="${WORD.indexOf(ch)}" data-c="${f1(c[0])} ${f1(c[1])}" fill="#fff"`) : disc(u, v, .07, 'fill="#6A7073"'); }
      return s; }; f.plate = 1; return f; };
  const logo = (at, disc) => { const P = []; for (let i = 0; i <= 22; i++) { const a = (-35 + i * 14) * D; P.push(at(-.1 + .2 * C(a), .04 + .2 * S(a))); } const w = 'fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"'; return disc(0, 0, .52, `fill="${PLATE}"`) + `<path d="M${P.map(p => p.map(f1).join(' ')).join('L')}" ${w}/><path d="M${at(.02, -.2).map(f1).join(' ')}L${at(.3, -.2).map(f1).join(' ')}" ${w}/>`; };
  const loop = (cx, cy, e, tilt, edge, W, H) => {
    const cam = Rx(-tilt * D), R = e * 5.25, at = a => { const q = ap(cam, [R * S(a), 0, R * C(a)]); return [cx + q[0], cy + q[1]]; }, L = {'-54': 'r', '-18': 'e', 18: 'a', 54: 'd'};
    let ring = '', under = '', sh = '', b = '', k = e / 48;
    for (let i = 0; i < 120; i++) { const a = i * Math.PI / 60, p = at(a), q = ap(cam, [R * S(a) - e * .35, e, R * C(a) + e * .2]); ring += (i ? 'L' : 'M') + f1(p[0]) + ' ' + f1(p[1]); under += (i ? 'L' : 'M') + f1(cx + q[0]) + ' ' + f1(cy + q[1]); }
    [162, -162, 126, -126, 90, -90, 54, -54, 18, -18].forEach(g => { const p = at(g * D); sh += shade(p[0], p[1], e, cam, g * D, -.5, .3, '#0E0E0E'); b += cube(p[0], p[1], e, mul(cam, Ry(g * D)), {soft: .44, inset: .62, corner: .26, on: L[g] ? {front: plate(L[g])} : g === 90 ? {top: logo} : {}, w: Math.max(1.5, 2.1 * Math.min(1, k + .15))}); });
    return `<rect y="${f1(edge)}" width="${W}" height="${H - edge + 2}" fill="${NIGHT}"/><clipPath id="bbt"><rect y="${f1(edge)}" width="${W}" height="${H}"/></clipPath><g clip-path="url(#bbt)">${sh}<path d="${under}Z" stroke="#0E0E0E" stroke-width="${f1(16 * k)}"/></g><path d="${ring}Z" stroke="${INK}" stroke-width="${f1(19 * k)}"/><path d="${ring}Z" stroke="#C9CDCA" stroke-width="${f1(15 * k)}"/>${b}`; };

  /* ---------- cover ---------- */
  const art = document.createElement('div'); art.className = 'art'; art.setAttribute('role', 'img'); art.setAttribute('aria-label', 'Braille Beads: a loop of ten beads on a dark table. Four of them spell “read” in Braille.'); hero.prepend(art);
  const seal = document.createElement('div'); seal.className = 'seal'; seal.setAttribute('role', 'img'); seal.setAttribute('aria-label', '2025 TISDC Silver Prize, Product Design, Ministry of Education, Taiwan'); hero.appendChild(seal);
  let G = null, leaving = false;
  const pins = k => G.pins.forEach(([p, l, cx, cy]) => { const v = ease(clamp(k(l))), s = .54 + .46 * v, m = (a, b) => Math.round(a + (b - a) * v); p.setAttribute('transform', `translate(${cx} ${cy}) scale(${s.toFixed(3)}) translate(${-cx} ${-cy})`); p.setAttribute('fill', `rgb(${m(106, 255)},${m(112, 255)},${m(115, 255)})`); });
  const draw = () => {
    const W = hero.clientWidth, H = hero.clientHeight, ph = W < 700, tall = !ph && H > W, u = ph ? 1 : tall ? Math.min(1.15, W / 860) : Math.min(H / 722, 1.3, W / 1240);
    hero.style.setProperty('--u', u.toFixed(4)); hero.style.setProperty('--v', (tall ? 1.1 : Math.min(H / 722, 1.25)).toFixed(4));
    const top = hero.getBoundingClientRect().top, rect = q => { const r = hero.querySelector(q).getBoundingClientRect(); return {l: r.left, r: r.right, t: r.top - top, b: r.bottom - top}; }, foot = rect('.ctas').b, arrow = rect('.cue');
    // the loop is always whole, clear of the buttons above and the arrow below
    let e, tilt, cx, cy, edge;
    if (ph) { tilt = 26; const lo = arrow.t - 12, up = foot + 14; e = Math.min(28 * Math.min(1.25, W / 390), (W - 34) / 12.7, (lo - up) / 7.3); cx = W / 2; const h = 3.65 * e; cy = Math.min(lo - h, Math.max(up + h, (up + lo) / 2 + 6)); edge = Math.max(foot + 14, cy - 2.57 * e); }
    else if (tall) { tilt = 24; e = Math.min(58, (W - 48) / 13); cx = W / 2; const h = 3.5 * e; cy = Math.max(foot + 40 + h, Math.min(H - 90 - h, H * .66)); edge = cy - 1.9 * e; }
    else { tilt = 20; e = Math.min(H <= 540 ? 28 : 99, 48 * u, (W - 48 - hero.querySelector('.ctas').lastElementChild.getBoundingClientRect().right) / 12.95); edge = Math.max(foot + 23 * u, H * .65); cx = Math.min(W / 2 + 315 * u, W - 22 - 6.45 * e); cy = edge + 44 * u; const over = cy + 2.42 * e - (arrow.t - 8); if (over > 0 && arrow.l < cx + 6.4 * e) { const up = Math.min(over, Math.max(0, edge - foot - 10)); cy -= up; edge -= up; } }
    art.innerHTML = svg(W, H, loop(cx, cy, e, tilt, edge, W, H));
    G = {W, H, cx, cy, e, pins: [...art.querySelectorAll('.up')].map(p => [p, +p.dataset.l, ...p.dataset.c.split(' ').map(Number)])};
    const from = G.pins.filter(p => p[1] === 1).pop(); G.lx = from[2]; G.ly = from[3];   // the way back starts in one real dot: the lower dot of "e", as on the card
    // the seal keeps close to the title
    const h1 = rect('h1'), em = rect('h1 em span'), fs = parseFloat(getComputedStyle(hero.querySelector('h1')).fontSize), z = ph ? Math.min(86, em.t + fs * .1 - 10) : 148 * Math.min(1.12, u), x = ph ? W - 14 - z : Math.min(em.r + 36 * u, W - 20 - z), y = ph ? em.t + fs * .1 - z : (h1.t + h1.b) / 2 - z / 2;
    Object.assign(seal.style, {left: f1(x) + 'px', top: f1(y) + 'px', width: f1(z) + 'px', height: f1(z) + 'px'});
    const T = (y, s, f, w = 500) => `<text x="74" y="${y}" text-anchor="middle" style="font:${w} ${f}px 'General Sans',Helvetica,Arial,sans-serif;fill:#1E2224">${s}</text>`;
    seal.innerHTML = `<svg viewBox="-1 -1 150 150" aria-hidden="true"><g transform="rotate(-8 74 74)"><circle cx="74" cy="74" r="73" fill="#E3E3E0" stroke="${INK}" stroke-width="${ph ? 2.4 : 1.8}"/><circle cx="74" cy="74" r="66" fill="none" stroke="${INK}" stroke-width="${ph ? 1.7 : 1.1}" stroke-dasharray="${ph ? '4 4' : '3 3'}" opacity=".6"/>` + (ph ? T(41, '2025 TISDC', 14, 600) + T(70, 'Silver', 28, 600) + T(97, 'Prize', 28, 600) + T(115, 'Product Design', 12, 500) : T(38, '2025 TISDC', 11, 600) + T(61, 'Silver', 21, 600) + T(82, 'Prize', 21, 600) + T(99, 'Product Design', 10.5) + T(112, 'Ministry of', 8.8) + T(123, 'Education, Taiwan', 8.8)) + '</g></svg>';
    if (!still && !leaving) beat(performance.now());
  };
  // the pins rise one letter at a time, r, e, a, d; the word rests; then they sink together and begin again
  const T0 = performance.now() + 1300, UP = .42, CYCLE = 9.4;
  const beat = n => { const t = (n - T0) / 1000; if (t < 0) return pins(() => 0); const c = t % CYCLE; pins(l => c > 7.9 ? 1 - (c - 7.9) / .5 : (c - l * .5) / UP); };
  draw();
  let size = [hero.clientWidth, hero.clientHeight].join();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!leaving) draw(); });
  addEventListener('resize', () => { const n = [hero.clientWidth, hero.clientHeight].join(); if (n !== size) { size = n; draw(); strips(); } });
  if (!still) { PS.loop(hero, n => { if (!leaving) beat(n); }); }

  /* ---------- the way back: the pins sink, the table's dark fills the page; Home folds it into the card's dots ---------- */
  const veil = document.createElement('div'); veil.className = 'leave'; hero.appendChild(veil);
  addEventListener('pageshow', e => { if (e.persisted) { leaving = false; veil.getAnimations().forEach(a => a.cancel()); } });
  let pass = false;
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('.psm-back'); if (!b || pass || still || scrollY > hero.clientHeight * .5 || e.metaKey || e.ctrlKey) return;
    e.preventDefault(); e.stopImmediatePropagation(); if (leaving) return; leaving = true;
    const t0 = performance.now(), was = G.pins.map(p => /255,255,255/.test(p[0].getAttribute('fill'))), sink = n => { const v = 1 - clamp((n - t0) / 300); G.pins.forEach((p, i) => { if (was[i]) { const k = G.pins; G.pins = [p]; pins(() => v); G.pins = k; } }); if (v > 0) requestAnimationFrame(sink); }; requestAnimationFrame(sink);
    const R = Math.hypot(Math.max(G.lx, G.W - G.lx), Math.max(G.ly, G.H - G.ly)) + 40, at = `at ${f1(G.lx)}px ${f1(G.ly)}px`;
    veil.animate([{clipPath: `circle(0px ${at})`}, {clipPath: `circle(${f1(G.e * .13)}px ${at})`, offset: .12}, {clipPath: `circle(${f1(R)}px ${at})`}], {duration: 560, delay: 260, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'both'}).onfinish = () => { pass = true; b.click(); pass = false; };
  }, true);

  /* ---------- between sections, and the end: four dice say "read"; at each one, a die rolls back from print to Braille ---------- */
  const letter = (ch, b = .36) => at => { const O = at(0, b), X = at(1, b), Z = at(0, 1 + b), m = [X[0] - O[0], X[1] - O[1], Z[0] - O[0], Z[1] - O[1]].map(n => (n / 100).toFixed(4)); return `<text transform="matrix(${m} ${f1(O[0])} ${f1(O[1])})" text-anchor="middle" style="font:500 138px 'PSM Fraunces',Fraunces,Georgia,serif;font-variation-settings:'opsz' 72,'SOFT' 100;fill:#1E2022">${ch}</text>`; };
  const dots = ch => (at, disc) => BR[ch].map(m => disc(m > 3 ? .27 : -.27, ((m - 1) % 3 - 1) * .5, .155, 'fill="#1E2022"')).join('');
  const CAM = Rx(-27 * D), YAW = -15 * D;
  const die = (x, y, e, ch, ang, yaw = YAW, b) => { const a = ang * D, lift = e * (S(a) + C(a) - 1) * C(27 * D); return cube(x, y - lift, e, mul(CAM, mul(Ry(yaw), Rx(a))), {soft: .24, inset: .8, corner: .2, on: {front: letter(ch, b), bottom: dots(ch)}, w: e < 30 ? 1.7 : 2.1}); };
  const runs = new Map();
  const play = (g, ms) => { cancelAnimationFrame(runs.get(g)); if (still) return g.f(1); const t0 = performance.now(), go = n => { const p = clamp((n - t0) / ms); g.f(p); if (p < 1) runs.set(g, requestAnimationFrame(go)); }; runs.set(g, requestAnimationFrame(go)); };
  const strips = () => document.querySelectorAll('.gapc').forEach(g => {
    const W = document.documentElement.clientWidth, ph = W < 700, i = g.classList.contains('e') ? 3 : +g.dataset.gap, y = 190, step = ph ? Math.min(79, (W - 66) / 3.7) : 106, e = step * (ph ? .342 : .349), right = ph || W < 1022 ? W - 24 : (W + 974) / 2, x0 = right - e * 1.28 - 3 * step, cy = y - e * (ph ? .95 : .7);
    let sh = '', s = ''; WORD.forEach((ch, k) => { sh += shade(x0 + k * step, cy, e, CAM, YAW, -1.05, .25, '#C9CDCA'); s += `<g>${die(x0 + k * step, cy, e, ch, k < i ? 90 : 0)}</g>`; });
    g.innerHTML = svg(W, 230, sh + `<g class="d">${s}</g>`); const me = g.querySelectorAll('.d>g')[i];
    if (i === 3) {   // the end: the last letter lands, then the four dice straighten and draw together, letters side by side on one line
      g.ms = 2350; const row = right - e - 1, w2 = 2 * e + (ph ? 1.7 : 2.1), all = g.firstElementChild; let was = '';
      g.f = p => { const t = p * g.ms, a = 90 * ease(clamp((t - 375) / 875)), q = WORD.map((_, k) => 1 - (1 - clamp((t - 1400 - (3 - k) * 70) / 740)) ** 3), key = a + q.join(); if (key === was) return; was = key; let sh = '', s = '';
        WORD.forEach((ch, k) => { const yaw = YAW * (1 - q[k]), x = x0 + k * step + (row - (3 - k) * w2 - x0 - k * step) * q[k]; sh += shade(x, cy, e, CAM, yaw, -1.05, .25, '#C9CDCA'); s += die(x, cy, e, ch, k < 3 ? 90 : a, yaw, .36 + .17 * q[k]); }); all.innerHTML = sh + s; };
      g.f(still || g.dataset.on ? 1 : 0); return; }
    let last = -1; g.f = p => { const a = 90 * ease(clamp((p - .3) / .7)); if (a === last) return; last = a; me.innerHTML = die(x0 + i * step, cy, e, WORD[i], a); };   // it waits a moment in print, then rolls
    g.f(still || g.dataset.on ? 1 : 0);
  });
  document.addEventListener('DOMContentLoaded', () => {
    const psm = document.querySelector('.psm'); if (psm) { const g = document.createElement('div'); g.className = 'gapc e'; g.setAttribute('aria-hidden', 'true'); psm.before(g); }
    strips(); if (document.fonts && document.fonts.load) document.fonts.load('500 60px "PSM Fraunces"').then(strips, () => {});
    const io = new IntersectionObserver(es => es.forEach(x => { const g = x.target; if (x.intersectionRatio >= .6 && !g.dataset.on) { g.dataset.on = 1; play(g, g.ms || 1250); } else if (!x.isIntersecting && g.dataset.on) { delete g.dataset.on; cancelAnimationFrame(runs.get(g)); g.f(still ? 1 : 0); } }), {threshold: [0, .6]});
    document.querySelectorAll('.gapc').forEach(g => io.observe(g));
  });
})();
