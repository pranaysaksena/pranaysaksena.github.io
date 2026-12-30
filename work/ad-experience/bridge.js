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
// cover: the live drawing in its own place, a phone. Each letter closes one side of the ad’s place; the finished word cheers; then the ad pops in exactly as a letter does
window.CARD_LEN=3.8;window.COVER_LEN=9.4;
// foot: bottom of the buttons. bk: seconds since "Back to work": the letters lift away, the ad takes its place, and its violet fills the page from there
window.COVER=(t,W,H,foot=0,bk=-1)=>{const ph=W<481,tab=!ph&&W<1100&&!(H<=540&&W>=830);const T=t>=900?5:t%COVER_LEN,LT=i=>.45+i*.5,WON=2.55,AD=3.55,OUT=7.6,pop=q=>.5+.5*back(q,2.4);
 const at=(x,y,k,h)=>`<g transform="translate(${f(x)} ${f(y)}) scale(${f(k)}) translate(${f(-x)} ${f(-y)})">${h}</g>`;
 const u=ph?1:tab?Math.min(1.2,H/800,(W*.9-68)/352):Math.min(1.25,H/722),pw=(ph?Math.min(300,W-104):352)*u,m=(ph?20:24)*u,g=(ph?9:11)*u,z=(pw-2*m-3*g)/4,p=z+g;
 const px=ph?20:Math.min(W/2+487,W*.95)-pw-(H<=540?34:68),py=Math.max(H-((ph?62:76)*u+(ph?4.45:4.5)*p),ph||tab?foot+(ph?22:34):0);
 const x0=px+m,y0=py+(ph?62:76)*u,X=c=>x0+c*p+z/2,Y=r=>y0+r*p+z/2,lw=ph?1.8:2.2;let s='';
 const r=(ph?38:46)*u,R=`M${px} ${H+40}V${py+r}a${r} ${r} 0 0 1 ${r} ${-r}h${pw-2*r}a${r} ${r} 0 0 1 ${r} ${r}V${H+40}`;
 s+=`<path d="${R}" fill="#E7E1F9" stroke="${INK}" stroke-width="${lw}"/><path d="M${px+pw/2-22*u} ${py+(ph?24:29)*u}h${44*u}" stroke="${INK}" stroke-width="${5*u}" stroke-linecap="round" opacity=".85"/>`;
 const q0={fill:P,line:'rgba(43,39,64,.34)',w:lw*.7,ink:'rgba(43,39,64,.42)'};
 [['W',0,1],['R',3,1],['O',0,2],['D',3,2],['R',0,3],['O',1,3],['L',2,3],['L',3,3],['D',0,4],['S',1,4],['P',2,4],['O',3,4]].forEach(([c,a,b])=>{s+=tile(X(a),Y(b),z,c,q0)});
 for(let i=0;i<4;i++)s+=`<rect x="${f(X(i)-z/2)}" y="${f(Y(0)-z/2)}" width="${f(z)}" height="${f(z)}" rx="${f(z*.19)}" fill="#DCD4F5"/>`;
 const aw=2*z+g,ax=X(1)-z/2,ay=Y(1)-z/2,ar=z*.22,cx=ax+aw/2,ccy=ay+aw/2,gone=seg(T,8.45,.5);
 // the ad's place: dashed; one side closes with each letter
 const box=`M${f(ax+ar+1)} ${f(ay+1)}H${f(ax+aw-ar-1)}a${f(ar)} ${f(ar)} 0 0 1 ${f(ar)} ${f(ar)}V${f(ay+aw-ar-1)}a${f(ar)} ${f(ar)} 0 0 1 ${f(-ar)} ${f(ar)}H${f(ax+ar+1)}a${f(ar)} ${f(ar)} 0 0 1 ${f(-ar)} ${f(-ar)}V${f(ay+ar+1)}a${f(ar)} ${f(ar)} 0 0 1 ${f(ar)} ${f(-ar)}Z`;
 s+=`<path d="${box}" stroke="${V}" stroke-opacity=".45" stroke-width="${f(lw*.8)}" stroke-dasharray="${f(7*u)} ${f(8*u)}"/>`;
 const done=[0,1,2,3].reduce((n,i)=>n+io(seg(T,LT(i)+.12,.38)),0)/4*(T>AD+.5?0:1);
 if(done>0)s+=`<path d="${box}" pathLength="100" stroke="${V}" stroke-width="${f(lw*1.25)}" stroke-linecap="round" stroke-dasharray="${f(done*100)} 200"/>`;
 const up=bk<0?0:io(seg(bk,0,.26));window.AD_AT={x:cx,y:ccy,r:aw/2};
 [...'PLAY'].forEach((c,i)=>{const q=seg(T,LT(i),.42);if(q>0&&up<1){const h=seg(T,WON+i*.09,.42),hop=h>0&&h<1?-Math.sin(h*Math.PI)*z*.17:0;s+=at(X(i),Y(0),pop(q)*(1-.35*io(gone)),tile(X(i),Y(0)+hop-up*z*.45,z,c,{fill:'#fff',line:INK,w:lw,ink:INK,o:Math.min(cl(q*5),1-io(gone))*(1-up)}))}});
 const on=seg(T,AD,.5)>=1&&seg(T,OUT,.4)<=0,a=bk<0||on?seg(T,AD,.5):seg(bk,0,.32),l=bk<0?seg(T,OUT,.4):0;if(a>0&&l<1){
  const dot=i=>t>=900?[1,.6,.3][i]:1-.75*io(seg(T,AD+.9+(2-i)*1.05,.3));
  s+=`<g opacity="${f(Math.min(cl(a*5),1-io(l)))}">`+at(cx,ccy,(.5+.5*back(a,1.1))*(1-.35*io(l)),`<rect x="${f(ax)}" y="${f(ay)}" width="${f(aw)}" height="${f(aw)}" rx="${f(ar)}" fill="${V}"/><text x="${f(cx)}" y="${f(ay+aw*.53)}" text-anchor="middle" style="font:500 ${f(z*.56)}px 'General Sans',sans-serif;fill:#fff">Ad</text>${[0,1,2].map(i=>`<circle cx="${f(cx+(i-1)*z*.27)}" cy="${f(ay+aw*.71)}" r="${f(z*.075)}" fill="#fff" opacity="${f(dot(i))}"/>`).join('')}`)+'</g>'}
 return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" fill="none">${s}</svg>`};
})();
// Ad Experience: the line between sections. LINE(stage 0..3, t seconds, width); 99 = resting picture. Stands on the next section's edge
(()=>{const V='#5B3FD0',B='#8A6BFF',INK='#2B2740',cl=x=>Math.max(0,Math.min(1,x)),io=x=>{x=cl(x);return x*x*(3-2*x)},f=n=>(+n).toFixed(2),seg=(t,a,d)=>cl((t-a)/d),back=(x,c)=>{x=cl(x);return 1+(c+1)*(x-1)**3+c*(x-1)**2};
window.LINE_LEN=[1.4,2.4,2.6,2.6];
window.LINE=(n,t,W)=>{const ph=W<700,z=ph?31.5:48,g=ph?4.25:7,G=ph?10:18,mh=z*2+g,mw=mh*1.2,H=190,y=188.5,lw=ph?1.5:1.8,tot=z+G+4*z+3*g+G+mw,R=(W+Math.min(1118,W))/2-Math.max(W*.05,W<641?20:18),x0=R-tot,xw=x0+z+G,xm=xw+4*z+3*g+G,rest=t>=90;let s='';
 const hop=i=>{if(n!==3||rest)return 0;const q=seg(t,.45+i*.11,.5);return q>0&&q<1?-Math.sin(q*Math.PI)*z*.24:0};
 const at=(cx,cy,k,dy,o,h)=>`<g opacity="${f(o)}" transform="translate(${f(cx)} ${f(cy+dy)}) scale(${f(k)}) translate(${f(-cx)} ${f(-cy)})">${h}</g>`,pop=(q,c)=>.5+.5*back(q,c);
 // the two places
 const dash=(x,yy,w,h,d)=>{const q=n===0?seg(t,d,.45):1;return q<=0?'':at(x+w/2,yy+h/2,pop(q,1.6),0,cl(q*4),`<rect x="${f(x+1)}" y="${f(yy+1)}" width="${f(w-2)}" height="${f(h-2)}" rx="${f(z*.2)}" fill="${n===3?'#F4F2EC':'#fff'}" stroke="${V}" stroke-opacity=".5" stroke-width="${lw*.85}" stroke-dasharray="${ph?'5 5.5':'6.5 7'}"/>`)};
 if(n<2)s+=dash(x0,y-z,z,z,.65);if(n<1||(n===1&&t<.95))s+=dash(xm,y-mh,mw,mh,.3);
 [...'PLAY'].forEach((c,i)=>{const q=1,x=xw+i*(z+g);s+=at(x+z/2,y-z/2,pop(q,2.2),hop(i+1),cl(q*5),`<rect x="${f(x)}" y="${f(y-z)}" width="${z}" height="${z}" rx="${f(z*.19)}" fill="#fff" stroke="${INK}" stroke-width="${lw}"/><text x="${f(x+z/2)}" y="${f(y-z*.345)}" text-anchor="middle" style="font:500 ${f(z*.43)}px 'General Sans',sans-serif;fill:${INK}">${c}</text>`)});
 // the MRec
 if(n>0){const q=n===1?seg(t,.6,.5):1;if(q>0){const cx=xm+mw/2;s+=at(cx,y-mh/2,pop(q,1.1),hop(5),cl(q*5),`<rect x="${f(xm)}" y="${f(y-mh)}" width="${f(mw)}" height="${f(mh)}" rx="${f(z*.2)}" fill="${V}"/><text x="${f(cx)}" y="${f(y-mh*.46)}" text-anchor="middle" style="font:500 ${f(z*.52)}px 'General Sans',sans-serif;fill:#fff">Ad</text>`+[0,1,2].map(i=>`<circle cx="${f(cx+(i-1)*z*.27)}" cy="${f(y-mh*.27)}" r="${f(z*.07)}" fill="#fff" opacity="${f(n===1?1-.7*io(seg(t,1.15+(2-i)*.42,.25)):.3)}"/>`).join(''))}}
 // the audio ad: a small tile you hear; its border runs round once
 if(n>1){const q=n===2?seg(t,.6,.5):1;if(q>0){const cx=x0+z/2,on=n===2?io(seg(t,.9,.2))*(1-io(seg(t,2.1,.3))):0,r=n===2?seg(t,.95,1.2):0,m=4,a=z+2*m,rr=z*.19+m,fade=1-io(seg(t,2.15,.35));
  s+=at(cx,y-z/2,pop(q,1.6),hop(0),cl(q*5),`<rect x="${f(x0)}" y="${f(y-z)}" width="${z}" height="${z}" rx="${f(z*.19)}" fill="${V}"/>`+[.2,.4,.27].map((h0,i)=>{const h=z*(h0+on*.13*Math.sin(t*8.5+i*2.1));return `<rect x="${f(cx+(i-1)*z*.19-z*.05)}" y="${f(y-z/2-h/2)}" width="${f(z*.1)}" height="${f(h)}" rx="${f(z*.05)}" fill="#fff"/>`}).join(''));
  if(r>0&&fade>0){const X=x0-m,Y=y-z-m;s+=`<path d="M${f(X+a/2)} ${f(Y)}H${f(X+a-rr)}a${f(rr)} ${f(rr)} 0 0 1 ${f(rr)} ${f(rr)}V${f(Y+a-rr)}a${f(rr)} ${f(rr)} 0 0 1 ${f(-rr)} ${f(rr)}H${f(X+rr)}a${f(rr)} ${f(rr)} 0 0 1 ${f(-rr)} ${f(-rr)}V${f(Y+rr)}a${f(rr)} ${f(rr)} 0 0 1 ${f(rr)} ${f(-rr)}Z" pathLength="100" stroke="${B}" stroke-width="${lw*1.25}" stroke-linecap="round" stroke-dasharray="${f(r*100)} 200" opacity="${f(fade)}"/>`}}}
 return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" fill="none" style="overflow:visible">${s}<path d="M0 189.300H${W}" stroke="${n===3?'#B9B4A8':'#C9BEEE'}" stroke-width="1.4"/></svg>`};
})();
/* Ad Experience: the bridge from the website. Loaded right after the cover, so the first paint is already the drawing. */
(() => {
  const hero = document.getElementById('top'), still = matchMedia('(prefers-reduced-motion: reduce)').matches, clamp = x => Math.max(0, Math.min(1, x)), f1 = n => n.toFixed(1);
  const art = document.createElement('div'); art.className = 'art'; art.setAttribute('role', 'img'); art.setAttribute('aria-label', 'A phone showing a word game. The letters P, L, A, Y are laid in the top row; an ad takes the place kept for it below, counts down and leaves.'); hero.prepend(art);
  let foot = 0, leaving = false, W = 0, H = 0;
  const size = () => { W = hero.clientWidth; H = hero.clientHeight; hero.style.setProperty('--u', W < 700 ? 1 : f1(Math.min(W / 1240, H / 722, 1.3) * 100) / 100); hero.style.setProperty('--v', W < 700 ? 1 : f1(Math.min(H / 722, 1.25) * 100) / 100); if (W >= 700 && H > W) { hero.style.setProperty('--u', Math.min(1.05, W / 860).toFixed(3)); hero.style.setProperty('--v', 1.1); } foot = hero.querySelector('.ctas').getBoundingClientRect().bottom - hero.getBoundingClientRect().top; };
  const draw = (t, bk) => { PS.paint(art, COVER(t, W, H, foot, bk)); };
  // the board starts empty; the clock runs from the moment the opening has cleared
  const T0 = performance.now() + 700; let T = 0;
  const beat = n => { T = Math.max(0, (n - T0) / 1000); draw(T); };
  size(); still ? draw(999) : beat(performance.now());
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!leaving) { size(); if (still) draw(999); } });
  if (!still) { PS.loop(hero, n => { if (!leaving && !document.documentElement.classList.contains('vw-lock')) beat(n); }); }

  /* the way back: the letters lift away, the ad takes its place, and its violet fills the page; Home gathers it into the card's Ad badge */
  const veil = document.createElement('div'); veil.className = 'leave'; hero.appendChild(veil);
  addEventListener('pageshow', e => { if (e.persisted) { leaving = false; veil.getAnimations().forEach(a => a.cancel()); } });
  let pass = false;
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('.psm-back'); if (!b || pass || still || scrollY > hero.clientHeight * .5 || e.metaKey || e.ctrlKey) return;
    e.preventDefault(); e.stopImmediatePropagation(); if (leaving) return; leaving = true;
    const t0 = performance.now(), lift = n => { const k = Math.max(0, (n - t0) / 1000); draw(T, k); if (k < .34) requestAnimationFrame(lift); }; requestAnimationFrame(lift);
    const c = AD_AT, R = Math.hypot(Math.max(c.x, W - c.x), Math.max(c.y, H - c.y)) + 40, at = `at ${f1(c.x)}px ${f1(c.y)}px`;
    veil.animate([{clipPath: `circle(0px ${at})`}, {clipPath: `circle(${f1(c.r * .8)}px ${at})`, offset: .01}, {clipPath: `circle(${f1(R)}px ${at})`}], {duration: 500, delay: 280, easing: 'cubic-bezier(.45,0,.4,1)', fill: 'both'}).onfinish = () => { pass = true; b.click(); pass = false; };
  }, true);

  /* between sections, and the end: PLAY, and the places the two ads take */
  const runs = new Map(), idx = g => g.classList.contains('e') ? 3 : +g.dataset.gap, put = (g, t) => { PS.paint(g, LINE(idx(g), t, document.documentElement.clientWidth)); };
  const play = g => { cancelAnimationFrame(runs.get(g)); if (still) return put(g, 99); const t0 = performance.now(), L = LINE_LEN[idx(g)], go = n => { const t = (n - t0) / 1000; put(g, t < L ? t : 99); if (t < L) runs.set(g, requestAnimationFrame(go)); }; runs.set(g, requestAnimationFrame(go)); };
  const strips = () => document.querySelectorAll('.gapc').forEach(g => put(g, still || g.dataset.on ? 99 : 0));
  let was = '';
  addEventListener('resize', () => { const n = [hero.clientWidth, hero.clientHeight].join(); if (n === was) return; was = n; size(); if (still) draw(999); strips(); });

  /* the two clips: one player for all four buttons, with half speed for the detail */
  const clips = () => {
    const I = d => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`, PLAY = I('<path d="M7 4.500v15l12-7.500z" fill="currentColor"/>'), PAUSE = I('<path d="M8 5v14M16 5v14" stroke-width="3"/>'), AGAIN = I('<path d="M3 12a9 9 0 1 0 3-6.700L3 8"/><path d="M3 3v5h5"/>');
    const v = document.createElement('div'); v.className = 'axv'; v.setAttribute('role', 'dialog'); v.setAttribute('aria-modal', 'true');
    v.innerHTML = `<div class="bx"><video playsinline muted preload="none" disableremoteplayback></video><div class="ctl"><button class="pp" type="button" aria-label="Play">${PLAY}</button><input type="range" min="0" max="1000" value="0" step="1" aria-label="Position in the clip"><span class="spd" role="group" aria-label="Speed"><button type="button" data-r=".5" aria-label="Half speed">0.5x</button><button type="button" data-r="1" aria-label="Normal speed">1x</button></span></div><p class="err" hidden>The clip didn’t load. Close it and try again.</p></div><button class="btn ico x" type="button" aria-label="Close">${I('<path d="M18 6 6 18M6 6l12 12"/>')}</button>`;
    document.body.appendChild(v);
    const q = s => v.querySelector(s), film = q('video'), x = q('.x'), pp = q('.pp'), bar = q('input'), err = q('.err'); film.muted = true;
    let from = null, on = false, rate = 1, raf = 0, drag = false, ran = false, shown = '';
    const icon = () => { const k = film.ended ? 'again' : film.paused ? 'play' : 'pause'; if (k === shown) return; shown = k; pp.innerHTML = {again: AGAIN, play: PLAY, pause: PAUSE}[k]; pp.setAttribute('aria-label', {again: 'Play again', play: 'Play', pause: 'Pause'}[k]); };
    const tell = () => { const p = film.duration ? film.currentTime / film.duration : 0; if (!drag) bar.value = Math.round(p * 1000); bar.style.setProperty('--p', (drag ? bar.value / 10 : p * 100).toFixed(2) + '%'); };
    const tick = () => { tell(); raf = on && !film.paused ? requestAnimationFrame(tick) : 0; };
    const speed = r => { rate = r; film.defaultPlaybackRate = r; film.playbackRate = r; v.querySelectorAll('[data-r]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.r === r)); };
    const go = () => { const p = film.play(); if (p) p.catch(() => icon()); };
    const flip = () => { if (film.paused || film.ended) go(); else film.pause(); };
    ['play', 'pause', 'ended', 'playing'].forEach(k => film.addEventListener(k, () => { icon(); cancelAnimationFrame(raf); tick(); }));
    film.addEventListener('loadedmetadata', () => speed(rate)); film.addEventListener('seeked', tell);
    film.addEventListener('error', () => { if (on) err.hidden = false; });
    film.addEventListener('click', flip); pp.addEventListener('click', flip); v.querySelectorAll('[data-r]').forEach(b => b.addEventListener('click', () => speed(+b.dataset.r)));
    // dragging: the picture follows, one seek at a time, and it carries on if it was playing
    let want = null; const seek = () => { if (want === null || film.seeking || !film.duration) return; film.currentTime = want * film.duration; want = null; }; film.addEventListener('seeked', seek);
    bar.addEventListener('input', () => { if (!drag) { drag = true; ran = !film.paused && !film.ended; film.pause(); } want = Math.min(.999, bar.value / 1000); tell(); seek(); });
    bar.addEventListener('change', () => { drag = false; if (ran) go(); ran = false; });
    const close = () => { if (!on) return; on = drag = ran = false; film.pause(); cancelAnimationFrame(raf); v.classList.remove('on'); document.documentElement.classList.remove('vw-lock'); if (from) from.focus({preventScroll: true}); };
    const open = b => { if (on) return; on = true; from = b; const src = `media/${b.dataset.clip}.mp4`; err.hidden = true; shown = '';
      if (film.getAttribute('src') !== src || film.error) { film.poster = src.replace('.mp4', '.jpg'); film.src = src; } else try { film.currentTime = 0; } catch (e) {}
      film.preload = 'auto'; want = null; speed(1); bar.value = 0; bar.style.setProperty('--p', '0%'); v.setAttribute('aria-label', b.dataset.name); v.classList.add('on'); document.documentElement.classList.add('vw-lock'); icon(); if (!still) go(); pp.focus({preventScroll: true}); };
    document.querySelectorAll('[data-clip]').forEach(b => b.addEventListener('click', () => open(b)));
    x.addEventListener('click', close); v.addEventListener('click', e => { if (e.target === v || e.target.className === 'bx') close(); });
    document.addEventListener('visibilitychange', () => { if (document.hidden && on) film.pause(); });
    // the page behind never scrolls while the player is open
    ['wheel', 'touchmove'].forEach(k => v.addEventListener(k, e => { if (e.target !== bar) e.preventDefault(); }, {passive: false}));
    addEventListener('keydown', e => { if (!on) return; const a = document.activeElement;
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === ' ' && a !== x && !(a && a.dataset.r)) { e.preventDefault(); flip(); }
      else if (a !== bar && ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End'].includes(e.key)) e.preventDefault();
      else if (e.key === 'Tab') { const L = [...v.querySelectorAll('button,input')], i = L.indexOf(a), n = e.shiftKey ? i - 1 : i + 1; e.preventDefault(); L[(n + L.length) % L.length].focus(); } }, true);
    addEventListener('keyup', e => { if (on && e.key === ' ' && document.activeElement === pp) e.preventDefault(); }, true);
  };
  document.addEventListener('DOMContentLoaded', () => {
    const psm = document.querySelector('.psm'); if (psm) { const g = document.createElement('div'); g.className = 'gapc e'; g.setAttribute('aria-hidden', 'true'); psm.before(g); }
    strips(); clips();
    const io = new IntersectionObserver(es => es.forEach(x => { const g = x.target; if (x.intersectionRatio >= .6 && !g.dataset.on) { g.dataset.on = 1; play(g); } else if (!x.isIntersecting && g.dataset.on) { delete g.dataset.on; cancelAnimationFrame(runs.get(g)); put(g, still ? 99 : 0); } }), {threshold: [0, .6]});
    document.querySelectorAll('.gapc').forEach(g => io.observe(g));
  });
})();
