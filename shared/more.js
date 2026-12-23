/* Portfolio site layer for case studies: the way back to Home, and "While you're here".
   One list of projects; the case study itself is untouched. */
(function () {
  const sec = document.querySelector('section.psm');
  const here = sec ? sec.dataset.current : '';
  const HOME = '../../index.html';
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const {store, peek, take} = window.PS;
  const ARROW_L = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
  const ARROW_R = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  // ---------- the projects: the one list every page reads ----------
  const P = [
    {id: 'ev', a: '#057E68', live: true, href: '../ev-charging/index.html', name: "Reimagining Tomorrow's EV Charging", line: 'EVs win in the city. They lose on the highway.'},
    {id: 'bb', a: '#3A3D3F', live: true, href: '../braille-beads/index.html', name: 'Enhancing the Learnability of Braille', line: 'A child who loses their sight has to learn to read again.', hon: 'Silver Prize, Taiwan International Student Design Competition 2025'},
    {id: 'sah', a: '#2D5FA8', live: false, name: 'Assisting Navigation & Safety in Pilgrimages', line: 'On a mountain pilgrimage, the path, the weather and the signal can all fail at once.', hon: 'Finalist, Smart India Hackathon 2023'},
    {id: 'adx', a: '#5B3FD0', live: false, name: 'Making Ads feel Part of the Game', line: 'For most players, ads are the price of the game.'}
  ];

  // ---------- the way back ----------
  // came here straight from Home's card for this project? then going back is literally going back
  const cameFromHome = () => { const r = peek('ps-return'); return !!(r && r.id === here && !r.toWork && history.length > 1); };
  const toHome = () => { store('ps-return', {id: here, toWork: true}); location.href = HOME; };
  const goBack = e => {
    e.preventDefault();
    if (cameFromHome()) {
      let left = false; addEventListener('pagehide', () => { left = true; }, {once: true});
      history.back();
      setTimeout(() => { if (!left) toHome(); }, 700);   // a viewer that ignores history: go forward to Home instead
      return;
    }
    toHome();
  };
  const hero = document.querySelector('header.hero');
  if (hero) {
    const b = document.createElement('a'); b.className = 'psm-back'; b.href = HOME; b.setAttribute('aria-label', 'Back to work');
    b.innerHTML = ARROW_L + '<span>Back to work</span>'; b.addEventListener('click', goBack); hero.appendChild(b);
    // keep the cover's card clear of the pill: push it down only by what it overlaps
    const main = hero.querySelector('.main'), card = hero.querySelector('.glass') || main;
    if (main) {
      const base = parseFloat(getComputedStyle(main).paddingTop) || 0;
      const room = () => { main.style.paddingTop = ''; const need = b.getBoundingClientRect().bottom + 16 - card.getBoundingClientRect().top; if (need > 0) main.style.paddingTop = (parseFloat(getComputedStyle(main).paddingTop) + need) + 'px'; };
      room(); addEventListener('resize', room);
    }
  }
  const nw = document.querySelector('.nav .wrap');
  if (nw) {
    const n = document.createElement('a'); n.className = 'psm-nb'; n.href = HOME; n.title = 'Back to work'; n.setAttribute('aria-label', 'Back to work');
    n.innerHTML = ARROW_L; n.addEventListener('click', goBack); nw.insertBefore(n, nw.firstChild);
  }
  if (!sec) return;

  // ---------- drawings ----------
  const EV = `<path class="ln" style="stroke:rgba(30,36,34,.14)" d="M-600 136 C-450 108 -270 118 -180 146 S-50 168 0 150 C50 132 90 120 130 128 S200 150 240 138 S330 112 400 132 C470 152 560 152 640 134 S860 112 1000 134"/>
    <path class="ln" style="stroke:rgba(30,36,34,.1)" d="M-600 158 C-480 140 -330 152 -230 172 S-70 182 0 166 C70 150 120 146 170 154 S280 168 400 150 C520 132 620 138 720 152 S900 168 1000 156"/>
    <path class="ln" d="M-600 196 H1000"/>
    <path class="ln" style="stroke:rgba(30,36,34,.2)" d="M-616 214 H-590 M-572 214 H-546 M-528 214 H-502 M-484 214 H-458 M-440 214 H-414 M-396 214 H-370 M-352 214 H-326 M-308 214 H-282 M-264 214 H-238 M-220 214 H-194 M-176 214 H-150 M-132 214 H-106 M-88 214 H-62 M-44 214 H-18 M0 214 H26 M44 214 H70 M88 214 H114 M132 214 H158 M176 214 H202 M220 214 H246 M264 214 H290 M308 214 H334 M352 214 H378 M396 214 H422 M440 214 H466 M484 214 H510 M528 214 H554 M572 214 H598 M616 214 H642 M660 214 H686 M704 214 H730 M748 214 H774 M792 214 H818 M836 214 H862 M880 214 H906 M924 214 H950 M968 214 H994"/>
    <g transform="translate(300 122)"><rect x="0" y="0" width="36" height="74" rx="6" fill="#F6F4F0" stroke="rgba(30,36,34,.6)" stroke-width="1.2" vector-effect="non-scaling-stroke"/>
      <rect class="ln" x="8" y="10" width="20" height="14" rx="2"/><path class="ln" d="M36 34 C50 36 52 58 44 70"/>
      <circle class="halo" cx="18" cy="44" r="11"/><circle class="bulb" cx="18" cy="44" r="4"/></g>
    <g class="car"><g transform="translate(196 162)">
      <path d="M6 24 L10 12 C12 7 16 5 22 5 L50 5 C56 5 60 8 63 12 L70 22 L76 24 C79 25 80 27 80 30 L80 34 L2 34 L2 28 C2 26 4 24 6 24 Z" fill="#F6F4F0" stroke="rgba(30,36,34,.75)" stroke-width="1.3" vector-effect="non-scaling-stroke"/>
      <path d="M16 13 L20 8 H34 V20 H14 Z M38 8 H50 C54 8 57 10 59 13 L63 20 H38 Z" fill="none" stroke="rgba(30,36,34,.45)" stroke-width="1" vector-effect="non-scaling-stroke"/>
      <circle cx="20" cy="34" r="6" fill="#F6F4F0" stroke="rgba(30,36,34,.75)" stroke-width="1.3" vector-effect="non-scaling-stroke"/>
      <circle cx="63" cy="34" r="6" fill="#F6F4F0" stroke="rgba(30,36,34,.75)" stroke-width="1.3" vector-effect="non-scaling-stroke"/></g></g>`;
  const BB = () => PS.beads();
  const SAH = () => {
    let h = ''; const cx = 214, cy = 118;
    for (let k = 0; k < 8; k++) {
      const R = 112 - k * 13.5, pts = [];
      for (let i = 0; i <= 96; i++) { const t = i / 96 * Math.PI * 2; const r = R * (1 + .12 * Math.sin(3 * t + k * .35) + .06 * Math.cos(5 * t - k * .5)); pts.push(`${(cx + r * 1.55 * Math.cos(t) * .62).toFixed(1)},${(cy + r * Math.sin(t) * .78).toFixed(1)}`); }
      h += `<path class="ln" style="stroke:rgba(30,36,34,${(.1 + k * .045).toFixed(3)})" d="M${pts.join(' L')} Z"/>`;
    }
    const d = 'M62 232 C96 218 104 196 92 178 S104 140 136 146 S170 172 184 150 S168 118 192 112 S212 122 214 118';
    h += `<path class="ac path" d="${d}"/><path class="mask" d="${d}"/>`;
    h += `<g class="flag"><circle cx="214" cy="118" r="5" fill="var(--a)"/><path d="M214 118 V96" stroke="var(--a)" stroke-width="1.4"/><path d="M214 96 L231 101 L214 106 Z" fill="var(--a)"/></g>`;
    return h;
  };
  const ADX = () => {
    let h = ''; const word = 'ROLLWORDSPLAY'.split(''); let n = 0;
    for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) {
      const x = 74 + c * 44, y = 34 + r * 44; if (r >= 1 && r <= 2 && c >= 3 && c <= 4) continue;
      h += `<rect x="${x}" y="${y}" width="36" height="36" rx="7" fill="#F6F4F0" stroke="rgba(30,36,34,.35)" stroke-width="1.1" vector-effect="non-scaling-stroke"/><text x="${x + 18}" y="${y + 24}" text-anchor="middle" font-family="General Sans" font-weight="500" font-size="15" fill="rgba(30,36,34,.55)">${word[n++ % word.length]}</text>`;
    }
    h += `<rect class="ac slot" x="206" y="78" width="80" height="80" rx="10" style="stroke:rgba(91,63,208,.5)"/>`;
    h += `<g class="drop"><rect x="206" y="78" width="80" height="80" rx="10" fill="var(--a)"/><text x="246" y="124" text-anchor="middle" font-family="General Sans" font-weight="500" font-size="18" fill="#F6F4F0">Ad</text><circle cx="234" cy="138" r="2.4" fill="#F6F4F0"/><circle cx="246" cy="138" r="2.4" fill="#F6F4F0" opacity=".6"/><circle cx="258" cy="138" r="2.4" fill="#F6F4F0" opacity=".3"/></g>`;
    return h;
  };
  const DRAW = {ev: () => EV, bb: BB, sah: SAH, adx: ADX};

  // ---------- the section: the next project first, so all four read as a path ----------
  const i0 = P.findIndex(p => p.id === here);
  const others = [1, 2, 3].map(k => P[(i0 + k) % P.length]);
  const card = p => {
    const tag = p.live ? 'a' : 'article';
    const attrs = p.live ? `href="${p.href}" data-k="${p.id}" aria-label="${esc(p.name)}: open the case study"` : `tabindex="0" aria-label="${esc(p.name)}: case study coming soon"`;
    return `<${tag} class="psm-c psm-${p.id}" style="--a:${p.a}" ${attrs}>
      <div class="psm-f"><svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${DRAW[p.id]()}</svg></div>
      <div class="psm-t"><div class="psm-n">${esc(p.name)}</div><h3>${esc(p.line)}</h3>${p.hon ? `<div class="psm-hon">${esc(p.hon)}</div>` : ''}
        <div class="psm-ft">${p.live ? `<span class="psm-open">Open the case study ${ARROW_R}</span>` : `<span class="psm-soon"><i></i>Case study coming soon</span>`}</div></div>
    </${tag}>`;
  };
  sec.innerHTML = `<div class="psm-in">
      <div class="psm-top"><div><p class="psm-k">While you're here</p><h2 class="psm-h">One more, while the water's warm.</h2></div>
        <div class="psm-arrows"><button type="button" data-s="-1" aria-label="Previous project">${ARROW_L}</button><button type="button" data-s="1" aria-label="Next project">${ARROW_R}</button></div></div>
      <div class="psm-row">${others.map(card).join('')}</div></div>`;
  sec.querySelectorAll('.psm-sah .mask').forEach(m => m.style.setProperty('--L', m.getTotalLength()));

  // arrows (tablet): move one card at a time
  const row = sec.querySelector('.psm-row'), arrows = sec.querySelectorAll('.psm-arrows button');
  const step = d => { const c = row.firstElementChild; row.scrollBy({left: d * (c.getBoundingClientRect().width + 16), behavior: rm ? 'auto' : 'smooth'}); };
  arrows.forEach(b => b.addEventListener('click', () => step(+b.dataset.s)));
  const edge = () => { arrows[0].disabled = row.scrollLeft < 4; arrows[1].disabled = row.scrollLeft + row.clientWidth > row.scrollWidth - 4; };
  row.addEventListener('scroll', edge, {passive: true}); addEventListener('resize', edge); edge();
  row.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); step(e.key === 'ArrowRight' ? 1 : -1); } });

  // the three drawings take turns, once each, by the same rules as on Home (shared/stage.js)
  const stage = PS.stage(here, [...sec.querySelectorAll('.psm-c')].map(el => { const kind = ['ev', 'bb', 'sah', 'adx'].find(k => el.classList.contains('psm-' + k)); return {id: kind, kind, el, art: el.querySelector('.psm-f'), tap: el.tagName !== 'A'}; }),
    () => { const n = document.querySelector('nav.nav'); return n ? Math.max(0, n.getBoundingClientRect().bottom) : 0; });
  const settle = stage.settle, wake = () => stage.wake();
  // the drawings' own colours and lettering are fixed here, so no case study's stylesheet can reach them
  sec.querySelectorAll('.psm-f svg *').forEach(el => {
    ['fill', 'stroke'].forEach(p => { const v = el.getAttribute(p); if (v && !el.style.getPropertyValue(p)) el.style.setProperty(p, v, 'important'); });
    if (el.tagName === 'text') ['font-family', 'font-weight', 'font-size'].forEach(p => { const v = el.getAttribute(p); if (v) el.style.setProperty(p, p === 'font-size' ? v + 'px' : v, 'important'); });
  });

  // ---------- the bridge: the same hand-off as from Home ----------
  sec.querySelectorAll('a.psm-c[data-k]').forEach(a => {
    a.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; e.preventDefault();
      store('ps-return-cs', {id: a.dataset.k, y: scrollY, top: a.getBoundingClientRect().top - (new DOMMatrix(getComputedStyle(a).transform).m42 || 0)});
      PS.open(a, {kind: a.dataset.k, href: a.getAttribute('href'), cls: 'psm-bridge psm-' + a.dataset.k + ' play', fragCls: 'psm-f', fragSel: '.psm-f', radius: 22});
    });
    a.addEventListener('pointerenter', () => { const l = document.createElement('link'); l.rel = 'prefetch'; l.href = a.getAttribute('href'); document.head.appendChild(l); }, {once: true});
  });

  // coming back from the next case study: its opening plays in reverse into this card
  addEventListener('pageshow', e => {
    const nav = performance.getEntriesByType('navigation')[0];
    const back = e.persisted || (nav && nav.type === 'back_forward');
    document.querySelectorAll('.psm-bridge').forEach(b => b.remove());
    sec.querySelectorAll('.psm-c').forEach(c => c.style.visibility = '');
    PS.reset();
    const r = back ? take('ps-return-cs') : null;
    const c = r && sec.querySelector(`.psm-c[data-k="${r.id}"]`);
    if (!c) { PS.hold(); if (window.PSQ) stage.wake(0); return; }
    window.PSQ = true;
    // the case study's own script sends the page to the top once it has loaded; restore the place after it
    setTimeout(() => {
      // put the card back exactly where it was on screen, even if the page above it has shifted
      const want = r.top != null ? scrollY + c.getBoundingClientRect().top - r.top : r.y;
      if (Math.abs(scrollY - want) > 2) scrollTo({top: want, behavior: 'instant'});
      PS.fold(c, {kind: r.id, svg: c.querySelector('.psm-f svg'), rest: () => settle(c), done: wake});
    }, 60);
  });

  // the case study's floating buttons step aside while these cards or the footer are on screen
  const near = new Set(), nio = new IntersectionObserver(es => { es.forEach(e => near[e.isIntersecting ? 'add' : 'delete'](e.target)); document.documentElement.classList.toggle('psm-near', near.size > 0); }, {rootMargin: '0px 0px -70px 0px'});
  [sec, document.querySelector('.psf')].forEach(e => e && nio.observe(e));

  // the row of cards stays within one screen
  const fitRow = () => {
    row.style.setProperty('--artmax', 'none'); row.style.alignItems = 'start';
    const txt = Math.max(...[...row.querySelectorAll('.psm-t')].map(t => t.offsetHeight)); row.style.alignItems = '';
    row.style.setProperty('--artmax', Math.max(140, innerHeight - txt - 96) + 'px');
  };
  fitRow(); addEventListener('resize', fitRow); if (document.fonts) document.fonts.ready.then(fitRow);
})();
