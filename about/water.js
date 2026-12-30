/* Home's drifting contour lines, for any section. They come in from the right and are gone before they reach the words (data-still). */
{const cv=document.querySelector('canvas.field');if(cv){const host=cv.parentElement,ctx=cv.getContext('2d'),rm=matchMedia('(prefers-reduced-motion: reduce)').matches;let W=0,H=0,D,cols,rows,cell,grid,still=[];
  let veil = null; const LV = []; for (let k = -11; k <= 11; k++) LV.push(k * .2 + 1e-4);
  const fill = t => { const S = Math.sin, C = Math.cos, k = cell / 520, sc = (n, g) => { const s = new Float64Array(n), c = new Float64Array(n); for (let i = 0; i < n; i++) { const a = g(i * k); s[i] = S(a); c[i] = C(a); } return [s, c]; };
    const [a1, b1] = sc(cols, u => u * 1.3 + t * .021), [a2, b2] = sc(rows, v => S(v * 1.1 + t * .013) * 1.4), [a3, b3] = sc(rows, v => v * 1.9 - t * .017), [a4, b4] = sc(cols, u => C(u * .8 - t * .011) * 1.2), [a5, b5] = sc(cols, u => u * 2.6 + t * .029), [a6, b6] = sc(rows, v => v * 2.6), [a7, b7] = sc(cols, u => u * 4.1 - t * .023), [a8, b8] = sc(rows, v => v * 3.3);
    for (let j = 0, o = 0; j < rows; j++) for (let i = 0; i < cols; i++, o++) grid[o] = a1[i] * b2[j] + b1[i] * a2[j] + .7 * (a3[j] * b4[i] + b3[j] * a4[i]) + .45 * (a5[i] * b6[j] + b5[i] * a6[j]) + .25 * (a7[i] * b8[j] - b7[i] * a8[j]); };
  const size=()=>{D=Math.min(2,devicePixelRatio||1);W=host.clientWidth;H=host.clientHeight;cv.width=W*D;cv.height=H*D;cell=W<700?9:11;cols=Math.ceil(W/cell)+1;rows=Math.ceil(H/cell)+1;grid=new Float32Array(cols*rows);
    const o=host.getBoundingClientRect();veil=null;still=[...host.querySelectorAll('[data-still]')].map(e=>{const r=e.getBoundingClientRect();return[r.left-o.left,r.top-o.top,r.width,r.height]});};
  // where the lines fade: one mask, drawn once and kept
  const mask=()=>{veil=document.createElement('canvas');veil.width=Math.ceil(W/2);veil.height=Math.ceil(H/2);const v=veil.getContext('2d');v.scale(.5,.5);
    v.fillStyle='rgba(0,0,0,.2)';for(const[x,y,w,h]of still)for(let m=48;m>=0;m-=4){v.beginPath();v.roundRect(x-m,y-m*.7,w+m*2,h+m*1.4,20+m);v.fill()}v.fillStyle='#000';for(const[x,y,w,h]of still){v.beginPath();v.roundRect(x-10,y-6,w+20,h+12,16);v.fill()}
    for(const[a,b]of[[0,110],[H,H-50]]){const g=v.createLinearGradient(0,a,0,b);g.addColorStop(0,'#000');g.addColorStop(1,'rgba(0,0,0,0)');v.fillStyle=g;v.fillRect(0,Math.min(a,b),W,110)}};
  const paint=now=>{if(!W||!H)return;fill(now/1000*6);if(!veil)mask();
    ctx.setTransform(D,0,0,D,0,0);ctx.globalCompositeOperation='source-over';ctx.clearRect(0,0,W,H);
    PS.contours(grid,cols,rows,cell,LV).forEach((p,k)=>{const L=LV[k];if(k===11){ctx.strokeStyle='#2F6F69';ctx.globalAlpha=.6;ctx.lineWidth=1.5}else{ctx.strokeStyle=`rgba(30,36,34,${(.05+(1-Math.abs(L)/2.4)*.11).toFixed(3)})`;ctx.lineWidth=1}ctx.stroke(p);ctx.globalAlpha=1});
    ctx.globalCompositeOperation='destination-out';ctx.drawImage(veil,0,0,W,H)};
  const renew=()=>{size();paint(rm?0:performance.now())};renew();new ResizeObserver(renew).observe(host);document.fonts.ready.then(renew);addEventListener('pageshow',renew);cv.addEventListener('contextrestored',renew);
  if(!rm){let shown=0;PS.loop(host,n=>{if(n-shown<30)return;shown=n;paint(n)})}}}
