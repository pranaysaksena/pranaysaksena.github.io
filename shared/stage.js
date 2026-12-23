/* Portfolio site: who may move, and when. Shared by Home and "While you're here".
   - Each drawing plays once, then stays finished. Only a refresh starts it fresh.
   - One drawing moves at a time, in reading order, once scrolling has paused and most of it is in view.
   - Nothing interrupts a drawing that has started.
   - Replay is deliberate: the pointer rests on the drawing itself for a moment. Scrolling under a still pointer never counts.
   PS.stage(page, items) -> {settle, wake}. item = {id, el: takes the class "play", art: the drawing's area, kind, before(first): optional} */
(function () {
  const REST = 600, PAUSE = 180, GAP = 200, SEEN = .6;
  // how long each drawing needs, in ms
  const LONG = {ev: 2600, bb: 1400, sah: 2800, adx: 1400, stones: 2900, vessels: 3200, hum: 3000, boat: 4200, voice: 1900, streak: 2700, gift: 2200, climb: 2600, calm: 2300, trace: 2600};
  window.PS.stage = (page, list, top) => {
    const rm = matchMedia('(prefers-reduced-motion: reduce)').matches, key = 'ps-seen-' + page;
    const items = list.map(i => ({...i, state: 'new'}));
    let current = null, scrolled = 0, soon = 0;
    // back from a case study (window.PSQ is set in the page's head): drawings already seen stay finished
    const seen = new Set((window.PSQ && window.PS.peek(key)) || []);
    const remember = it => { seen.add(it.id); window.PS.store(key, [...seen]); };
    if (!seen.size) window.PS.take(key);
    // finished, without moving
    const settle = el => { el.classList.add('rest', 'play'); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('rest'))); const it = items.find(i => i.el === el); if (it && it !== current) { it.state = 'done'; remember(it); } };
    if (rm) { items.forEach(i => i.el.classList.add('play')); return {settle, wake: () => { window.PSQ = false; }}; }
    items.forEach(i => { if (seen.has(i.id)) settle(i.el); });

    const inView = a => { const r = a.getBoundingClientRect(), t = top ? top() : 0; if (!r.width || !r.height) return 0;
      return Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, t)) * Math.max(0, Math.min(r.right, innerWidth) - Math.max(r.left, 0)) / (r.width * r.height); };
    const start = (it, first) => {
      current = it; it.state = 'playing'; const wait = it.before ? it.before(first) : 0;
      it.el.classList.add('play'); if (!it.el.classList.contains('scene')) it.el.classList.add('ps-live');
      remember(it);
      setTimeout(() => { if (it.el.classList.contains('ps-live')) it.el.classList.remove('ps-live'); it.state = 'done'; current = null; later(GAP); }, wait + LONG[it.kind]);
    };
    const next = () => {
      if (window.PSQ || current || document.hidden) return;
      const still = performance.now() - scrolled; if (still < PAUSE) { later(PAUSE - still + 10); return; }
      const it = items.find(i => i.state === 'new' && inView(i.art) >= SEEN); if (it) start(it, true);
    };
    const later = ms => { clearTimeout(soon); soon = setTimeout(next, ms); };
    const again = it => {   // a replay fades back to its beginning rather than snapping to it
      if (it.same) { current = it; it.state = 'playing'; it.el.classList.remove('play'); requestAnimationFrame(() => requestAnimationFrame(() => start(it, false))); return; }   // starts as it ends: no fade
      current = it; it.state = 'playing'; const pic = it.art.querySelector('svg');
      pic.style.transition = 'opacity .28s ease'; pic.style.opacity = 0;
      setTimeout(() => {
        it.el.classList.add('rest'); it.el.classList.remove('play'); void it.el.offsetWidth; it.el.classList.remove('rest'); pic.style.opacity = 1;
        setTimeout(() => { pic.style.transition = pic.style.opacity = ''; start(it, false); }, 320);
      }, 300);
    };

    addEventListener('scroll', () => { scrolled = performance.now(); later(PAUSE + 10); items.forEach(i => i.disarm()); }, {passive: true, capture: true});
    addEventListener('resize', () => later(300)); document.addEventListener('visibilitychange', () => later(300));
    addEventListener('load', () => later(300)); later(400);

    let mx = -1, my = -1;
    items.forEach(it => {
      let timer = 0, ax = 0, ay = 0, used = false;
      it.disarm = () => { clearTimeout(timer); timer = 0; };
      const fire = () => {
        timer = 0; if (used || window.PSQ) return;
        if (it.state !== 'done') { used = true; return; }                 // it is having its moment already
        if (current) { timer = setTimeout(fire, 250); return; }          // someone else's turn: wait, still resting here
        used = true; again(it);
      };
      const spots = it.also ? [it.art, it.also] : [it.art];   // also: a second place that replays it, such as the words it acts out
      spots.forEach(spot => spot.addEventListener('pointermove', e => {
        if (e.pointerType !== 'mouse') return;
        const real = e.screenX !== mx || e.screenY !== my; mx = e.screenX; my = e.screenY;
        if (!real || used || performance.now() - scrolled < 250) return;   // browsers also report a "move" when the page slides under the pointer
        if (!timer || Math.hypot(e.screenX - ax, e.screenY - ay) > 8) { it.disarm(); ax = e.screenX; ay = e.screenY; timer = setTimeout(fire, REST); }
      }));
      spots.forEach(spot => spot.addEventListener('pointerleave', () => { it.disarm(); used = false; }));
      // touch screens: cards that lead nowhere yet replay on a tap
      if (it.tap) [it.el, it.also].filter(Boolean).forEach(spot => spot.addEventListener('click', () => { if (matchMedia('(hover: none)').matches && it.state === 'done' && !current && !window.PSQ) again(it); }));
    });
    return {settle, wake: ms => setTimeout(() => { window.PSQ = false; later(50); }, ms === undefined ? 600 : ms)};
  };
})();
