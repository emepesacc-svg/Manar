(()=>{
// ستارة بعد فتح القفل
const t=setInterval(()=>{if(typeof unlocked!=='undefined'&&unlocked){clearInterval(t);const c=document.createElement('div');c.className='curtain';c.innerHTML='<i></i><i></i>';document.body.append(c);setTimeout(()=>c.classList.add('open'),1000);setTimeout(()=>c.remove(),3200)}},100);
// فواصل متموجة
document.querySelectorAll('.chapter').forEach(s=>{const w=document.createElement('div');w.className='wave';s.after(w)});
// الخلفية من الصباح إلى الليل
const bg=document.querySelector('.ambient'),a=[253,236,238],b=[77,16,41];
const tint=()=>{const p=Math.min(1,scrollY/Math.max(1,document.body.scrollHeight-innerHeight)),c='rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*p))+')';if(bg)bg.style.background=c;document.body.style.background=c};
addEventListener('scroll',tint);tint();
// ظهور الصور واحدة بعد الأخرى
document.querySelectorAll('.photo-card').forEach((p,i)=>p.style.transitionDelay=(i%4)*.25+'s');
})();

(()=>{
const add=(cls,html='')=>{const e=document.createElement('div');e.className=cls;e.innerHTML=html;e.setAttribute('aria-hidden','true');document.body.append(e);return e};
// شاشة تحميل
const l=add('loader','<svg viewBox="0 0 100 90"><path pathLength="1" d="M50 82C10 55 5 35 12 20C22 2 44 6 50 24C56 6 78 2 88 20C95 35 90 55 50 82Z"/></svg>');
setTimeout(()=>l.classList.add('done'),1900);setTimeout(()=>l.remove(),2600);
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
// هالة تتبع الإصبع
const g=add('glow'),move=e=>{g.style.translate=e.clientX+'px '+e.clientY+'px';g.style.opacity=1};
addEventListener('pointermove',move);addEventListener('pointerdown',move);
// عمق عند النزول
const art=document.querySelector('.hero-art'),h1=document.querySelector('.hero h1');
addEventListener('scroll',()=>{if(scrollY<innerHeight){if(art)art.style.translate='0 '+scrollY*.18+'px';if(h1)h1.style.translate='0 '+scrollY*.08+'px'}});
})();

// باقة ورد تتفتح خلف الصورة
(()=>{const b=document.createElement('div');b.className='bouquet';b.setAttribute('aria-hidden','true');
const rose=(x,y,s,d)=>`<g transform="translate(${x} ${y}) scale(${s})"><g style="animation-delay:${d}s"><circle r="30" fill="#f08cad"/><circle r="21" fill="#e56a94"/><circle r="13" fill="#c23a6b"/><path d="M-8 0q8-12 16 0q-8 9-12 1" fill="none" stroke="#ffd9e4" stroke-width="2"/></g></g>`;
b.innerHTML='<svg viewBox="0 0 220 220"><path d="M110 215Q80 130 50 80M110 215Q115 120 110 45M110 215Q145 140 175 90" fill="none" stroke="#7d9a6a" stroke-width="4"/>'+rose(50,80,1,.4)+rose(110,45,1.2,.9)+rose(175,90,.9,1.4)+rose(105,115,.8,1.9)+'</svg>';
const h=document.querySelector('.hero');h.append(b,b.cloneNode(true))})();
