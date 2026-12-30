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
  const LOOK = {ev: {ground: '#057E68', point: '#057E68'}, bb: {ground: '#1F1F1F', point: '#3A3D3F'}, adx: {ground: '#5B3FD0', point: '#5B3FD0'}};
  const look = k => LOOK[k] || LOOK.bb;

  /* the Braille Beads drawing: an open book, print on the left page and Braille on the right. Everything is pale but the two
     large Braille letters, "r" and "e" of "read again"; their six dots rise one at a time */
  const beads = () => {
    const ns='vector-effect="non-scaling-stroke"',P=a=>`rgba(30,36,34,${a})`,ln=(d,a=.28,w=1)=>`<path d="${d}" fill="none" stroke="${P(a)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${ns}/>`;
    const M=200,HW=136,T=50,B=204,cv=u=>9*(1-u)**3-5*Math.sin(Math.PI*u**.85);   // u: 0 fold, 1 outer edge
    const at=(s,u,y)=>`${(M+s*u*HW).toFixed(1)} ${(y+cv(u)).toFixed(1)}`;
    const edge=(s,y,a=0,b=1)=>[...Array(21)].map((_,i)=>at(s,a+(b-a)*i/20,y));
    const r=7,c=1-r/HW;let o='';
    for(const s of[-1,1]){for(const d of[8,4])o+=ln('M'+[...edge(s,B+d,0,c)].join('L')+`Q${at(s,1,B+d)} ${at(s,1,B+d-r)}`,d>4?.24:.16);
     const t=edge(s,T,0,c),b=edge(s,B,0,c).reverse();
     o+=`<path d="M${t.join('L')}Q${at(s,1,T)} ${at(s,1,T+r)}L${at(s,1,B-r)}Q${at(s,1,B)} ${b.join('L')}" fill="#F6F4F0" stroke="${P(.55)}" stroke-width="1.2" stroke-linejoin="round" ${ns}/>`}
    o+=ln(`M${M} ${T+cv(0)}V${B+cv(0)}`,.4);
    // print: pale lines, words of different lengths, following the page
    const y0=T+23,G=8.2,R=2.8,h=2*G+2*R,st=18.4,Lx=M-HW+16;
    const seg=(q,w,y)=>{const p=[];for(let k=0;k<=6;k++){const x=q+w*k/6;p.push(`${x.toFixed(1)} ${(y+cv((M-x)/HW)).toFixed(1)}`)}o+=ln('M'+p.join('L'),.27,1.5)};
    const row=(q,y,l)=>l.forEach(w=>{seg(q,w,y);q+=w+8});
    const F="font-family:'Fraunces','PSM Fraunces',Georgia,serif;font-weight:400;font-variation-settings:'opsz' 72,'SOFT' 100;fill:rgba(30,36,34,.3)",fs=31,slope=x=>{const d=.5;return Math.atan((cv((M-x-d)/HW)-cv((M-x+d)/HW))/(2*d))*57.3};
    [['A',Lx+fs*.33],['a',Lx+fs*.95]].forEach(([c,x])=>{o+=`<text text-anchor="middle" transform="translate(${x.toFixed(1)} ${(y0-1+h-1.6+cv((M-x)/HW)).toFixed(1)}) rotate(${slope(x).toFixed(1)})" style="${F};font-size:${fs}px">${c}</text>`});
    const rx=Lx+fs*1.32+4;row(rx,y0+2,[22,30]);row(rx,y0+h-4,[34,16]);
    const by2=y0+h+15.5;[[36,24,22],[20,14,32,10],[42,34],[18,28,34],[30]].forEach((l,i)=>row(Lx,by2+i*st,l));
    // Braille (uncontracted), the card's own line; "read" is the one dark thing
    const BR={a:[1],c:[1,4],d:[1,4,5],e:[1,5],g:[1,2,4,5],h:[1,2,5],i:[2,4],l:[1,2,3],n:[1,3,4,5],o:[1,3,5],r:[1,2,3,5],s:[2,3,4],t:[2,3,4,5],w:[2,4,5,6]};
    let nth=0;const bx=M+18,by=y0-1,dot=(x,y,r,hot,xc)=>{o+=`<circle ${hot?`class="pin up" style="stroke:none;--d:${(.25+nth++*.18).toFixed(2)}s"`:`style="fill:${P(.3)};stroke:none"`} cx="${x.toFixed(1)}" cy="${(y+cv((xc-M)/HW)).toFixed(1)}" r="${r}"/>`};
    const put=(t,x,y,p,r,hot)=>[...t].forEach((ch,j)=>{if(ch!==' ')BR[ch].forEach(n=>dot(x+j*p*2.5+(n>3?p:0),y+((n-1)%3)*p,r,hot,x+j*p*2.5+p/2))});
    const p=3.9;put('re',bx+R-1.2,by+R-1.2,G,R,1);
    const sx=bx+G*3.5+R*2+8;put('ad',sx,by,p,1.25);put('again',sx,by+h-2*p-2.4,p,1.25);
    ['a child who','loses their','sight has','to learn to'].forEach((t,i)=>put(t,bx,by+h+10.5+i*21.6,p,1.25));
    return o;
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
    if (kind === 'adx') { const q = svg.querySelector('.adb').getBoundingClientRect(); return {x: q.left + (q.width - q.height) / 2, y: q.top, w: q.height, h: q.height}; }   // the small violet Ad badge
    if (kind !== 'ev') { const c = [...svg.querySelectorAll('.pin.up')].pop(), m = c && c.ownerSVGElement.getScreenCTM(); if (m) { const x = +c.getAttribute('cx'), y = +c.getAttribute('cy'), r = +c.getAttribute('r') * m.a; return {x: x * m.a + m.e - r, y: y * m.d + m.f - r, w: 2 * r, h: 2 * r}; } }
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
    if (o.kind === 'adx') src.innerHTML = CARD(99);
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
    const s1 = tall && o.kind === 'adx' ? fit(F, 1.15) : tall ? (w => ({x: F.w * (o.kind === 'ev' ? .68 : .5) - p.x / 400 * w, y: (F.h - w * .625) / 2, w, h: w * .625}))(F.w * (o.kind === 'ev' ? 2.3 : 1.7))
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
    o.rest(); if (o.kind === 'adx') o.svg.innerHTML = CARD(99);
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
    const r0 = o.kind === 'ev' ? Math.max(3, b.w / 2) : b.w / 2;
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

/* ---------- moving pictures that cost nothing when nobody sees them ---------- */
(function () {
  // run f on every frame, only while el is on screen
  window.PS.loop = (el, f) => { let on = false, raf = 0; const go = n => { raf = requestAnimationFrame(go); f(n); };
    new IntersectionObserver(e => { const v = e[e.length - 1].isIntersecting; if (v === on) return; on = v; if (on) raf = requestAnimationFrame(go); else cancelAnimationFrame(raf); }).observe(el); };
  // redraw a flat drawing by changing only what changed since the last frame
  const same = (a, b) => { if (a.nodeName !== b.nodeName || a.childNodes.length !== b.childNodes.length) return false; for (let i = 0; i < a.childNodes.length; i++) if (!same(a.childNodes[i], b.childNodes[i])) return false; return true; };
  const sync = (a, b) => { if (a.nodeType === 3) { if (a.data !== b.data) a.data = b.data; return; }
    const B = b.attributes, A = a.attributes; for (let i = 0; i < B.length; i++) if (a.getAttribute(B[i].name) !== B[i].value) a.setAttribute(B[i].name, B[i].value);
    if (A.length > B.length) for (let i = A.length - 1; i >= 0; i--) if (!b.hasAttribute(A[i].name)) a.removeAttribute(A[i].name);
    for (let i = 0; i < a.childNodes.length; i++) sync(a.childNodes[i], b.childNodes[i]); };
  const last = new WeakMap();
  window.PS.paint = (el, html) => { const l = last.get(el); if (l && l.html === html && el.firstChild === l.first) return;
    const c = el.cloneNode(false); c.innerHTML = html;
    if (el.childNodes.length === c.childNodes.length && [...el.childNodes].every((n, i) => same(n, c.childNodes[i]))) [...el.childNodes].forEach((n, i) => sync(n, c.childNodes[i])); else el.replaceChildren(...c.childNodes);
    last.set(el, {html, first: el.firstChild}); };
  // the water's contour lines, all levels in one pass (marching squares). levels rise by one step
  window.PS.contours = (grid, cols, rows, cell, levels) => {
    const P = levels.map(() => new Path2D()), n = levels.length, L0 = levels[0], step = (levels[n - 1] - L0) / (n - 1);
    for (let j = 0; j < rows - 1; j++) for (let i = 0, o = j * cols; i < cols - 1; i++, o++) {
      const a = grid[o], b = grid[o + 1], d = grid[o + cols], c = grid[o + cols + 1], lo = Math.min(a, b, c, d), hi = Math.max(a, b, c, d);
      for (let k = Math.max(0, Math.floor((lo - L0) / step) - 1), k1 = Math.min(n - 1, Math.ceil((hi - L0) / step) + 1); k <= k1; k++) {
        const L = levels[k], x = (a > L ? 1 : 0) | (b > L ? 2 : 0) | (c > L ? 4 : 0) | (d > L ? 8 : 0); if (x === 0 || x === 15) continue;
        const X = i * cell, Y = j * cell, p = P[k];
        const go = (s, t) => { for (let q = s, m = 0; m < 2; m++, q = t) { const u = q === 0 ? X + cell * (L - a) / (b - a) : q === 1 ? X + cell : q === 2 ? X + cell * (L - d) / (c - d) : X, v = q === 0 ? Y : q === 1 ? Y + cell * (L - b) / (c - b) : q === 2 ? Y + cell : Y + cell * (L - a) / (d - a); m ? p.lineTo(u, v) : p.moveTo(u, v); } };
        if (x === 1 || x === 14) go(3, 0); else if (x === 2 || x === 13) go(0, 1); else if (x === 3 || x === 12) go(3, 1); else if (x === 4 || x === 11) go(1, 2); else if (x === 5) { go(3, 0); go(1, 2); } else if (x === 6 || x === 9) go(0, 2); else if (x === 7 || x === 8) go(3, 2); else { go(0, 1); go(2, 3); }
      } }
    return P; };
  // small endless movements (arrows, hints) rest while they are off screen
  const st = document.createElement('style'); st.textContent = '.ps-off,.ps-off *,.ps-off::before,.ps-off::after,.ps-off *::before,.ps-off *::after{animation-play-state:paused!important}'; document.head.appendChild(st);
  document.addEventListener('DOMContentLoaded', () => { const io = new IntersectionObserver(e => e.forEach(x => x.target.classList.toggle('ps-off', !x.isIntersecting)), {rootMargin: '80px'});
    document.querySelectorAll('.cue,.jfig,.eco-nudge,.eco-steps,.s2-road,.s2d-steps,.s3-bar,.rdw').forEach(n => io.observe(n)); });
})();

// Ad Experience, final (28 Dec): round 4, card with one push, cover clear of its buttons, and the way back. Flat drawings as functions of time (seconds); 99 = resting picture
(()=>{const V='#5B3FD0',INK='#2B2740',P='#F6F4F0',K=a=>`rgba(30,36,34,${a})`;
const cl=x=>Math.max(0,Math.min(1,x)),io=x=>{x=cl(x);return x*x*(3-2*x)},f=n=>(+n).toFixed(2),seg=(t,a,d)=>cl((t-a)/d);
const back=(x,c)=>{x=cl(x);return 1+(c+1)*(x-1)**3+c*(x-1)**2},mix=(a,b,k)=>a+(b-a)*k;
const tile=(cx,cy,z,ch,o)=>`<g transform="translate(${f(cx)} ${f(cy)}) rotate(${f(o.a||0)})" opacity="${f(o.o==null?1:o.o)}"><rect x="${f(-z/2)}" y="${f(-z/2)}" width="${f(z)}" height="${f(z)}" rx="${f(z*.19)}" fill="${o.fill}" stroke="${o.line}" stroke-width="${o.w}"/><text y="${f(z*.155)}" text-anchor="middle" style="font:500 ${f(z*.43)}px 'General Sans',sans-serif;fill:${o.ink}">${ch}</text></g>`;
// card: the word stands whole; the ad drops into it; the letters try once to close up again, bump, and give up
window.CARD=(t=99)=>{const z=38,cy=128,w=132,h=110,fall=seg(t,1.0,.42),dy=-190*(1-fall*fall),hit=1.0+.42*.78;
 const b=seg(t,1.42,.45),bounce=b>0&&b<1?-7*Math.sin(b*Math.PI)*(1-b*.4):0;
 const k=t>90?1:back(seg(t,hit,.5),2.1),A=[137,179,221,263],B=[[62,146,-13],[107,108,-6],[293,112,7],[338,149,14]];
 // one try to get back together
 const go=(a,m)=>{const q=seg(t,a,.95);return q<=0||q>=1?0:q<.42?m*io(q/.42):m*(1-back((q-.42)/.58,1.5))};
 const push=go(2.75,1),jolt=(a,m)=>{const q=seg(t,a,.3);return q>0&&q<1?m*Math.sin(q*Math.PI*2)*(1-q):0},sh=jolt(3.13,1.6);
 const C=[[73,136,-4],[115,122,0],[285,124,0],[327,138,5]];let s='';   // as close as the ad lets them
 [...'PLAY'].forEach((c,i)=>{s+=tile(mix(mix(A[i],B[i][0],k),C[i][0],push),mix(mix(cy,B[i][1],k),C[i][1],push),z,c,{a:mix(B[i][2]*k,C[i][2],push),fill:P,line:K(.42),w:1.2,ink:K(.6)})});
 if(t>1.0){const y=cy-h/2+dy+bounce,x=200-w/2+sh;s+=`<g><rect x="${f(x)}" y="${f(y)}" width="${w}" height="${h}" rx="10" fill="${P}" stroke="${K(.5)}" stroke-width="1.3"/><rect class="adb" x="${f(x+9)}" y="${f(y+9)}" width="25" height="17" rx="5" fill="${V}"/><text x="${f(x+21.5)}" y="${f(y+21.3)}" text-anchor="middle" style="font:500 10.5px 'General Sans',sans-serif;fill:#fff">Ad</text>`+[0,1,2].map(i=>{const p=t>90?[1,.6,.3][i]:.3+.7*Math.max(0,Math.cos(((t*.8-i/3)%1)*6.283))**2;return `<circle cx="${f(200+sh+(i-1)*14)}" cy="${f(y+h/2+5)}" r="3" fill="${K(.6)}" opacity="${f(p)}"/>`}).join('')+'</g>'}
 return t>1.42?s:`<clipPath id="axc"><rect width="400" height="250"/></clipPath><g clip-path="url(#axc)">${s}</g>`   /* only while the ad falls in: a clip inside a hidden card would hide the copy that opens */};
})();
/* the Ad Experience card is drawn frame by frame: it follows the "play" and "rest" classes the other cards use */
window.CARD_LEN = 3.8;
window.PS.adx = svg => {
  const card = svg.closest('.pc,.psm-c'), still = matchMedia('(prefers-reduced-motion: reduce)').matches; let raf = 0, on = null;
  const run = () => { const t0 = performance.now(), go = n => { const t = (n - t0) / 1000; PS.paint(svg, CARD(t < CARD_LEN ? t : 99)); if (t < CARD_LEN) raf = requestAnimationFrame(go); }; raf = requestAnimationFrame(go); };
  const sync = () => { const p = card.classList.contains('play'); if (p === on) return; on = p; cancelAnimationFrame(raf); if (!p) PS.paint(svg, CARD(0)); else if (still || card.classList.contains('rest')) PS.paint(svg, CARD(99)); else run(); };
  new MutationObserver(sync).observe(card, {attributes: true, attributeFilter: ['class']}); sync();
};
