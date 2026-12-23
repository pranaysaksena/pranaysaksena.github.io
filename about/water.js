/* Home's drifting contour lines, for any section. They come in from the right and are gone before they reach the words (data-still). */
{const cv=document.querySelector('canvas.field');if(cv){const host=cv.parentElement,ctx=cv.getContext('2d'),rm=matchMedia('(prefers-reduced-motion: reduce)').matches;let W=0,H=0,D,cols,rows,cell,grid,still=[];
  // one contour line of a grid of heights (marching squares)
  const trace = (ctx, grid, cols, rows, cell, L) => {
    for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
      const a = grid[j * cols + i], b = grid[j * cols + i + 1], c = grid[(j + 1) * cols + i + 1], d = grid[(j + 1) * cols + i];
      const idx = (a > L) | ((b > L) << 1) | ((c > L) << 2) | ((d > L) << 3);
      if (idx === 0 || idx === 15) continue;
      const x = i * cell, y = j * cell;
      const e = [
        [x + cell * (L - a) / (b - a), y],
        [x + cell, y + cell * (L - b) / (c - b)],
        [x + cell * (L - d) / (c - d), y + cell],
        [x, y + cell * (L - a) / (d - a)]
      ];
      const seg = (p, q) => { ctx.moveTo(e[p][0], e[p][1]); ctx.lineTo(e[q][0], e[q][1]); };
      switch (idx) {
        case 1: case 14: seg(3, 0); break;
        case 2: case 13: seg(0, 1); break;
        case 3: case 12: seg(3, 1); break;
        case 4: case 11: seg(1, 2); break;
        case 5: seg(3, 0); seg(1, 2); break;
        case 6: case 9: seg(0, 2); break;
        case 7: case 8: seg(3, 2); break;
        case 10: seg(0, 1); seg(2, 3); break;
      }
    }
  };


  const f=(x,y,t)=>{const u=x/520,v=y/520;return Math.sin(u*1.3+t*.021+Math.sin(v*1.1+t*.013)*1.4)+.7*Math.sin(v*1.9-t*.017+Math.cos(u*.8-t*.011)*1.2)+.45*Math.sin((u+v)*2.6+t*.029)+.25*Math.sin(u*4.1-v*3.3-t*.023);};
  const size=()=>{D=Math.min(2,devicePixelRatio||1);W=host.clientWidth;H=host.clientHeight;cv.width=W*D;cv.height=H*D;cell=W<700?9:11;cols=Math.ceil(W/cell)+1;rows=Math.ceil(H/cell)+1;grid=new Float32Array(cols*rows);
    const o=host.getBoundingClientRect();still=[...host.querySelectorAll('[data-still]')].map(e=>{const r=e.getBoundingClientRect();return[r.left-o.left,r.top-o.top,r.width,r.height]});};
  const paint=now=>{if(!W||!H)return;const t=now/1000*6;for(let j=0;j<rows;j++)for(let i=0;i<cols;i++)grid[j*cols+i]=f(i*cell,j*cell,t);
    ctx.setTransform(D,0,0,D,0,0);ctx.globalCompositeOperation='source-over';ctx.clearRect(0,0,W,H);
    for(let k=-11;k<=11;k++){const L=k*.2+1e-4;ctx.beginPath();trace(ctx,grid,cols,rows,cell,L);if(!k){ctx.strokeStyle='#2F6F69';ctx.globalAlpha=.6;ctx.lineWidth=1.5}else{ctx.strokeStyle=`rgba(30,36,34,${(.05+(1-Math.abs(L)/2.4)*.11).toFixed(3)})`;ctx.lineWidth=1}ctx.stroke();ctx.globalAlpha=1}
    ctx.globalCompositeOperation='destination-out';ctx.fillStyle='#000';ctx.fillStyle='rgba(0,0,0,.2)';for(const[x,y,w,h]of still)for(let m=48;m>=0;m-=4){ctx.beginPath();ctx.roundRect(x-m,y-m*.7,w+m*2,h+m*1.4,20+m);ctx.fill()}ctx.fillStyle='#000';for(const[x,y,w,h]of still){ctx.beginPath();ctx.roundRect(x-10,y-6,w+20,h+12,16);ctx.fill()}for(const[a,b]of[[0,110],[H,H-50]]){const g=ctx.createLinearGradient(0,a,0,b);g.addColorStop(0,'#000');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,Math.min(a,b),W,110)}};
  const renew=()=>{size();paint(rm?0:performance.now())};renew();new ResizeObserver(renew).observe(host);document.fonts.ready.then(renew);addEventListener('pageshow',renew);cv.addEventListener('contextrestored',renew);
  if(!rm){const loop=n=>{requestAnimationFrame(loop);if(scrollY<host.offsetTop+host.offsetHeight)paint(n)};requestAnimationFrame(loop)}}}
