(()=>{
const make=(tag,cls,html='')=>{const e=document.createElement(tag);e.className=cls;e.innerHTML=html;return e};
// صندوق الهدية
const gift=make('div','gift','<button aria-label="افتحي الهدية"><i></i><b></b></button><p>لكِ هدية… اضغطي عليها</p>');document.body.append(gift);
gift.querySelector('button').onclick=()=>{gift.classList.add('open');setTimeout(()=>gift.remove(),1500)};
// قوس الورد
let r='';for(let i=0;i<=16;i++){const a=Math.PI*i/16,x=200-180*Math.cos(a),y=190-165*Math.sin(a);r+=`<circle cx="${x}" cy="${y}" r="${i%2?13:18}" fill="${i%2?'#f08cad':'#c23a6b'}"/><circle cx="${x}" cy="${y}" r="6" fill="#ffd9e4"/><ellipse cx="${x+15}" cy="${y+12}" rx="10" ry="5" fill="#7d9a6a"/>`}
document.querySelector('.hero').after(make('div','arch',`<svg viewBox="0 0 400 215">${r}<text x="200" y="150" text-anchor="middle">حكايتنا</text></svg>`));
// الحديقة
const th=document.querySelector('.thread');
if(th){th.classList.add('garden');const beads=[...th.querySelectorAll('a')];beads.forEach(a=>a.textContent='🌹');
const grow=()=>{th.style.setProperty('--g',Math.min(100,scrollY/Math.max(1,document.body.scrollHeight-innerHeight)*100)+'%');beads.forEach(a=>{const s=document.querySelector(a.getAttribute('href'));a.classList.toggle('bloom',s.getBoundingClientRect().top<innerHeight*.7)})};
addEventListener('scroll',grow);grow()}
// كرة الثلج
const g=document.getElementById('globe');let busy=false;
const shake=()=>{if(busy)return;busy=true;g.classList.add('shake');for(let i=0;i<30;i++){const h=make('span','flake','♥');h.style.left=Math.random()*90+'%';h.style.animationDelay=Math.random()+'s';g.append(h);setTimeout(()=>h.remove(),3600)}setTimeout(()=>{busy=false;g.classList.remove('shake')},1200)};
g.onclick=g.onpointerenter=shake;
// العناوين تُكتب
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('written');io.unobserve(e.target)}}));
document.querySelectorAll('.section-title').forEach(t=>{t.classList.add('write');io.observe(t)});
// الرسالة تُكتب حرفاً حرفاً
let done=false;document.getElementById('envelope').addEventListener('click',()=>{if(done||matchMedia('(prefers-reduced-motion:reduce)').matches)return;done=true;
const w=document.createTreeWalker(document.getElementById('loveLetter'),NodeFilter.SHOW_TEXT),list=[];while(w.nextNode())list.push([w.currentNode,w.currentNode.data]);
list.forEach(n=>n[0].data='');let i=0,j=0;const t=setInterval(()=>{if(i>=list.length)return clearInterval(t);const[n,s]=list[i];j+=2;n.data=s.slice(0,j);if(j>=s.length){i++;j=0}},35)});
})();
