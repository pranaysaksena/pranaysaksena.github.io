/* Shared site footer: "hi" waves back once when it comes into view. */
document.querySelectorAll('.psf').forEach(f => {
  const h = f.querySelector('.psf-hi');
  const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { io.disconnect(); h.classList.add('wave'); } }, {threshold: 1});
  io.observe(h);
});
/* Copy the email address and say so in the same place. */
document.querySelectorAll('.cpy').forEach(b=>{const ok=b.querySelector('.ok'),live=b.querySelector('.say-ok');let t;b.addEventListener('click',async()=>{const v=b.dataset.copy;let done=false;
 try{await navigator.clipboard.writeText(v);done=true}catch(e){const a=document.createElement('textarea');a.value=v;a.style.cssText='position:fixed;opacity:0';document.body.append(a);a.select();try{done=document.execCommand('copy')}catch(e){}a.remove();b.focus({preventScroll:true})}
 if(!done){prompt('Copy my email address',v);return}
 b.classList.add('done');live.textContent='Email copied';clearTimeout(t);t=setTimeout(()=>{b.classList.remove('done');live.textContent=''},2200)})});
