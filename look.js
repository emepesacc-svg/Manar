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
