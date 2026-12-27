document.documentElement.classList.add('js');
const b=document.getElementById('menu'),n=document.querySelector('nav');
b.addEventListener('click',()=>b.setAttribute('aria-expanded',n.classList.toggle('ouvert')));
document.getElementById('an').textContent=new Date().getFullYear();
const io=new IntersectionObserver(l=>l.forEach(e=>e.isIntersecting&&e.target.classList.add('vu')));
document.querySelectorAll('main>:not(.hero)').forEach(e=>{e.classList.add('rv');io.observe(e)});
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('a[href$=".html"]').forEach(a=>a.addEventListener('click',e=>{
 if(calme||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();document.body.classList.add('sortie');setTimeout(()=>location.href=a.href,250)}));
addEventListener('pageshow',()=>document.body.classList.remove('sortie'));
const c=document.createElement('canvas');c.id='fx';c.setAttribute('aria-hidden','true');document.body.append(c);
const x=c.getContext('2d'),taille=()=>{c.width=innerWidth;c.height=innerHeight};taille();addEventListener('resize',taille);
const p=Array.from({length:45},()=>({x:Math.random(),y:Math.random(),r:Math.random()*1.8+.4,v:Math.random()*.0006+.0002}));
function dessine(){x.clearRect(0,0,c.width,c.height);x.fillStyle='rgba(255,220,130,.55)';
 for(const q of p){q.y-=q.v;if(q.y<0)q.y=1;x.beginPath();x.arc(q.x*c.width,q.y*c.height,q.r,0,7);x.fill()}
 requestAnimationFrame(dessine)}
if(!calme)dessine();