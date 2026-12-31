(()=>{
const $=id=>document.getElementById(id),R=Math.random;
// النجوم تكتب الاسم
const c=$('stars'),x=c.getContext('2d'),o=document.createElement('canvas');o.width=600;o.height=300;
const ox=o.getContext('2d');ox.font='bold 170px Amiri,serif';ox.textAlign='center';ox.textBaseline='middle';ox.fillText('منار',300,150);
const d=ox.getImageData(0,0,600,300).data,pts=[];
for(let j=0;j<300;j+=6)for(let i=0;i<600;i+=6)if(d[(j*600+i)*4+3]>128)pts.push([i,j]);
const st=pts.map(p=>({x:R()*600,y:R()*300,hx:R()*600,hy:R()*300,p}));let on=false;
c.onclick=()=>on=!on;
(function draw(){x.clearRect(0,0,600,300);x.fillStyle='#ffe9b8';st.forEach(s=>{const t=on?s.p:[s.hx,s.hy];s.x+=(t[0]-s.x)*.05;s.y+=(t[1]-s.y)*.05;x.beginPath();x.arc(s.x,s.y,1+R(),0,7);x.fill()});requestAnimationFrame(draw)})();
// امسحي الصورة
const g=$('gold'),gx=g.getContext('2d');g.width=360;g.height=480;
const gr=gx.createLinearGradient(0,0,360,480);gr.addColorStop(0,'#d9a85b');gr.addColorStop(.5,'#f7dfae');gr.addColorStop(1,'#c28f42');
gx.fillStyle=gr;gx.fillRect(0,0,360,480);gx.fillStyle='#4d1029';gx.font='34px Amiri,serif';gx.textAlign='center';gx.fillText('امسحي هنا ♡',180,245);
const rub=e=>{if(e.type==='pointermove'&&!e.buttons&&e.pointerType==='mouse')return;const r=g.getBoundingClientRect();gx.globalCompositeOperation='destination-out';gx.beginPath();gx.arc((e.clientX-r.left)*360/r.width,(e.clientY-r.top)*480/r.height,28,0,7);gx.fill()};
g.onpointerdown=g.onpointermove=rub;
// لعبة القلوب
let n=0;const game=$('game');
const spawn=()=>{const h=document.createElement('button');h.className='catch';h.textContent='♥';h.style.left=R()*84+'%';h.style.top=R()*78+'%';game.append(h);const t=setTimeout(()=>{h.remove();spawn()},1600);
h.onpointerdown=()=>{clearTimeout(t);h.remove();$('score').textContent=++n;if(n<20)spawn();else game.innerHTML='<p class="win">ربحتِ! قلبي كله لكِ ♡</p>'}};
$('start').onclick=e=>{e.target.remove();spawn()};
// الظرف يخرج الرسالة
const letter=document.querySelector('.love-letter'),env=$('env');
if(letter){env.after(letter);letter.classList.add('folded')}
env.onclick=()=>{env.classList.add('open');setTimeout(()=>letter&&letter.classList.remove('folded'),500)};
// بتلات تبتعد عن الإصبع
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const petals=Array.from({length:18},()=>{const e=document.createElement('i');e.className='petal';document.body.append(e);return{e,x:R()*innerWidth,y:R()*innerHeight,v:.5+R(),vx:0}});
let mx=-999,my=-999;addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY});addEventListener('pointerdown',e=>{mx=e.clientX;my=e.clientY});
(function fall(){petals.forEach(p=>{const dx=p.x-mx,dy=p.y-my,k=Math.hypot(dx,dy);if(k<110)p.vx+=dx/(k+1)*1.2;p.vx*=.95;p.x+=p.vx+Math.sin(p.y/60)*.4;p.y+=p.v;if(p.y>innerHeight){p.y=-20;p.x=R()*innerWidth}p.e.style.transform=`translate(${p.x}px,${p.y}px) rotate(${p.y}deg)`});requestAnimationFrame(fall)})();
})();
