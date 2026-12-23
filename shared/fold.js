/* Portfolio site: the bridge between a card and its case study, both ways, shared by Home and "While you're here".
   One pattern for every project: the card grows to the full screen, then the project's ground spreads out from one
   point of its drawing (EV: the charger's light; Braille Beads: the front bead with its pins up). Closing plays it
   backwards: the ground gathers into that same point in the card. Also: the hand-off store, and the bead drawing. */
(function () {
  const KEY = '\u2063ps:';
  const rd = () => { try { const n = window.name, i = n.indexOf(KEY); return {b: i < 0 ? n : n.slice(0, i), o: i < 0 ? {} : JSON.parse(n.slice(i + KEY.length))}; } catch (e) { return {b: '', o: {}}; } };
  const wr = (b, o) => { try { window.name = b + (Object.keys(o).length ? KEY + JSON.stringify(o) : ''); } catch (e) {} };
  // hand-offs between pages: sessionStorage where allowed, and the window's name, which survives a sandboxed viewer
  const store = (k, v) => { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} const r = rd(); r.o[k] = v; wr(r.b, r.o); };
  const peek = k => { const r = rd(); if (k in r.o) return r.o[k]; try { const v = sessionStorage.getItem(k); return v && JSON.parse(v); } catch (e) { return null; } };
  const take = k => { const v = peek(k); try { sessionStorage.removeItem(k); } catch (e) {} const r = rd(); if (k in r.o) { delete r.o[k]; wr(r.b, r.o); } return v; };
  const hold = () => document.querySelectorAll('#ps-hold').forEach(h => h.remove());

  // each project's ground (its cover's colour) and the colour of the point it spreads from
  const LOOK = {ev: {ground: '#0D1714', point: '#057E68'}, bb: {ground: '#2A2A2A', point: '#3A3D3F'}};
  const look = k => LOOK[k] || LOOK.bb;

  /* the Braille Beads drawing: ten beads evenly spaced along the ring (by length, not by angle, so they never bunch
     at the sides), larger towards the front; the front bead raises the letter "p" (dots 1, 2, 3, 4) */
  const beads = () => {
    const cx = 200, cy = 120, rx = 134, ry = 58, n = 10, N = 1440, L = [0];
    for (let i = 1; i <= N; i++) { const a = (i - 1) / N * 2 * Math.PI, b = i / N * 2 * Math.PI; L.push(L[i - 1] + Math.hypot(rx * (Math.cos(b) - Math.cos(a)), ry * (Math.sin(b) - Math.sin(a)))); }
    const P = L[N], s0 = L[N / 4];   // start at the front (the bottom of the ring)
    const at = s => { s = ((s % P) + P) % P; let lo = 0, hi = N; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (L[m] <= s) lo = m; else hi = m; } return lo / N * 2 * Math.PI; };
    const list = [...Array(n)].map((_, j) => { const t = at(s0 + j * P / n), depth = (Math.sin(t) + 1) / 2; return {x: cx + rx * Math.cos(t), y: cy + ry * Math.sin(t), w: 25 + 19 * depth, depth, j}; }).sort((a, b) => a.y - b.y);
    let h = `<ellipse class="ln" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" style="stroke:rgba(30,36,34,.2)"/>`;
    list.forEach(b => {
      const x = b.x - b.w / 2, y = b.y - b.w / 2;
      h += `<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${b.w.toFixed(2)}" height="${b.w.toFixed(2)}" rx="${(b.w * .24).toFixed(2)}" style="fill:#F6F4F0;stroke:rgba(30,36,34,${(.32 + .38 * b.depth).toFixed(2)});stroke-width:1.2" vector-effect="non-scaling-stroke"/>`;
      if (b.j === 0) {
        const up = [1, 2, 3, 4], d = b.w / 4.2;
        [1, 2, 3, 4, 5, 6].forEach(k => {
          const col = k > 3 ? 1 : 0, row = (k - 1) % 3, px = b.x + (col ? d * .62 : -d * .62), py = b.y - d * 1.05 + row * d * 1.05;
          h += `<circle class="pin${up.includes(k) ? ' up' : ''}" style="--d:${(.25 + up.indexOf(k) * .18).toFixed(2)}s" cx="${px.toFixed(2)}" cy="${py.toFixed(2)}" r="${(d * .36).toFixed(2)}"/>`;
        });
      }
    });
    return h;
  };

  // geometry
  const box = r => ({x: r.left, y: r.top, w: r.width, h: r.height});
  const full = () => ({x: 0, y: 0, w: innerWidth, h: innerHeight});
  const place = (el, b) => Object.assign(el.style, {left: b.x + 'px', top: b.y + 'px', width: b.w + 'px', height: b.h + 'px'});
  const kf = b => ({left: b.x + 'px', top: b.y + 'px', width: b.w + 'px', height: b.h + 'px'});
  const fit = (b, k) => { const s = Math.min(b.w / 400, b.h / 250) * k, w = 400 * s, h = 250 * s; return {x: b.x + (b.w - w) / 2, y: b.y + (b.h - h) / 2, w, h}; };
  // where the 400×250 drawing actually sits inside its <svg> (meet, centred)
  const drawn = svg => fit(box(svg.getBoundingClientRect()), 1);
  // the point the ground spreads from / gathers into, on screen
  const pointBox = (svg, kind) => {
    const els = kind === 'ev' ? [svg.querySelector('.bulb')] : [...svg.querySelectorAll('.pin')];
    const rs = els.filter(Boolean).map(e => e.getBoundingClientRect()).filter(r => r.width);
    if (!rs.length) { const d = drawn(svg); return {x: d.x + d.w / 2 - 6, y: d.y + d.h / 2 - 6, w: 12, h: 12}; }
    const x0 = Math.min(...rs.map(r => r.left)), x1 = Math.max(...rs.map(r => r.right)), y0 = Math.min(...rs.map(r => r.top)), y1 = Math.max(...rs.map(r => r.bottom));
    return {x: x0, y: y0, w: x1 - x0, h: y1 - y0};
  };
  const EASE = 'cubic-bezier(.65,0,.25,1)';
  const motionless = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* open(card, o): o = {kind, href, cls: classes for the growing panel (gives the drawing its look), fragCls, fragSel, radius} */
  let busy = false;
  const open = (card, o) => {
    if (busy) return; busy = true;
    const frag = card.querySelector(o.fragSel), src = frag.querySelector('svg'), C = look(o.kind);
    const cr = box(card.getBoundingClientRect()), fr = box(frag.getBoundingClientRect());
    // where the point sits in the drawing, in drawing units, measured from the card itself
    const d0 = drawn(src), pb = pointBox(src, o.kind), p = {x: (pb.x + pb.w / 2 - d0.x) / d0.w * 400, y: (pb.y + pb.h / 2 - d0.y) / d0.h * 250};
    const ov = document.createElement('div'); ov.className = o.cls; place(ov, cr);
    ov.style.setProperty('--a', getComputedStyle(card).getPropertyValue('--a'));
    const inner = document.createElement('div'); inner.className = o.fragCls;
    const svg = src.cloneNode(true); svg.removeAttribute('id'); inner.appendChild(svg);
    const s0 = {x: fr.x - cr.x, y: fr.y - cr.y, w: fr.w, h: fr.h};
    place(inner, s0); ov.appendChild(inner); document.body.appendChild(ov);
    card.style.visibility = 'hidden';
    const leave = () => { store('ps-bridge', {bg: C.ground}); location.href = o.href; };
    if (motionless()) {
      place(ov, full()); ov.style.borderRadius = 0; inner.remove(); ov.style.background = C.ground;
      ov.animate([{opacity: 0}, {opacity: 1}], {duration: 200, fill: 'both'}).onfinish = leave; return;
    }
    const F = full();
    ov.animate([{...kf(cr), borderRadius: o.radius + 'px'}, {...kf(F), borderRadius: '0px'}], {duration: 620, easing: EASE, fill: 'both'});
    // the drawing grows; on a tall screen it comes in close on its point rather than shrinking to fit
    const tall = F.h > F.w;
    const s1 = tall ? (w => ({x: F.w * (o.kind === 'ev' ? .68 : .5) - p.x / 400 * w, y: (F.h - w * .625) / 2, w, h: w * .625}))(F.w * (o.kind === 'ev' ? 2.3 : 1.7))
                    : fit(F, o.kind === 'ev' ? 1.08 : .9);
    inner.animate([kf(s0), kf(s1)], {duration: 620, easing: EASE, fill: 'both'});
    let delay = 560;
    if (o.kind === 'ev') {   // EV: the cable reaches the car first
      const cable = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      cable.setAttribute('vector-effect', 'non-scaling-stroke'); cable.setAttribute('d', 'M336 156 C352 170 300 196 276 186');
      cable.setAttribute('style', 'fill:none;stroke:#057E68;stroke-width:2;stroke-linecap:round');
      svg.appendChild(cable); const L = cable.getTotalLength();
      cable.style.strokeDasharray = L; cable.animate([{strokeDashoffset: L}, {strokeDashoffset: 0}], {duration: 420, delay: 520, easing: EASE, fill: 'both'});
      delay = 820;
    }
    const k = s1.w / 400, bx = s1.x + p.x * k, by = s1.y + p.y * k;
    const fl = document.createElement('div'); fl.style.cssText = 'position:absolute;inset:0;clip-path:circle(0 at 50% 50%);background:' + C.point; ov.appendChild(fl);
    const R = Math.hypot(Math.max(bx, F.w - bx), Math.max(by, F.h - by)) + 40;
    fl.animate([{clipPath: `circle(0px at ${bx}px ${by}px)`, backgroundColor: C.point}, {clipPath: `circle(${R * .35}px at ${bx}px ${by}px)`, backgroundColor: C.point, offset: .35}, {clipPath: `circle(${R}px at ${bx}px ${by}px)`, backgroundColor: C.ground}],
      {duration: 820, delay, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'both'}).onfinish = leave;
  };
  const reset = () => { busy = false; };

  /* fold(card, o): the opening backwards. o = {kind, svg: the card's drawing, rest(): card to its finished state, done()} */
  const fold = (card, o) => {
    o.rest();
    const C = look(o.kind);
    const ov = document.createElement('div'); ov.setAttribute('aria-hidden', 'true');
    ov.style.cssText = 'position:fixed;inset:0;z-index:2147483001;pointer-events:none;overflow:hidden';
    document.body.appendChild(ov); hold();
    let ended = false;
    const end = () => { if (ended) return; ended = true; ov.remove(); o.done && o.done(); };
    const bail = setTimeout(end, 2600);   // whatever happens, never leave a layer on the page
    const finish = () => { clearTimeout(bail); end(); };
    if (motionless()) { ov.style.background = C.ground; ov.animate([{opacity: 1}, {opacity: 0}], {duration: 250, fill: 'both'}).onfinish = finish; return; }
    const b = pointBox(o.svg, o.kind), cx = b.x + b.w / 2, cy = b.y + b.h / 2;
    const r0 = Math.max(3, (o.kind === 'ev' ? b.w : Math.max(b.w, b.h)) / 2);
    const R = Math.hypot(Math.max(cx, innerWidth - cx), Math.max(cy, innerHeight - cy)) + 40;
    const g = document.createElement('div'); g.style.cssText = 'position:absolute;inset:0;background:' + C.ground; ov.appendChild(g);
    g.animate([
      {clipPath: `circle(${R}px at ${cx}px ${cy}px)`, backgroundColor: C.ground},
      {clipPath: `circle(${R * .22}px at ${cx}px ${cy}px)`, backgroundColor: C.ground, offset: .62},
      {clipPath: `circle(${r0 * 2.2}px at ${cx}px ${cy}px)`, backgroundColor: C.point, offset: .9},
      {clipPath: `circle(${r0}px at ${cx}px ${cy}px)`, backgroundColor: C.point}
    ], {duration: 1050, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'both'});
    g.animate([{opacity: 1}, {opacity: 1, offset: .88}, {opacity: 0}], {duration: 1050, fill: 'both'}).onfinish = finish;
  };

  window.PS = {store, peek, take, hold, beads, open, fold, reset};
})();
