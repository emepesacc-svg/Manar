const a=document.getElementById('audioPlayer'),play=document.getElementById('play'),seek=document.getElementById('seek'),pl=document.querySelector('.player');
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
play.onclick=()=>a.paused?a.play().catch(()=>{}):a.pause();
const sync=()=>{pl.classList.toggle('on',!a.paused);play.textContent=a.paused?'▶':'❚❚'};
a.onplay=a.onpause=sync;
a.ontimeupdate=()=>{seek.value=a.currentTime/a.duration*100||0;document.getElementById('time').textContent=fmt(a.currentTime)};
seek.oninput=()=>{if(a.duration)a.currentTime=seek.value/100*a.duration};
const notes=['ابتسامتكِ أحلى ما في يومي','أنا فخور بكِ','وجودكِ يجعل الأيام أخف','اشتقت إليكِ، حتى لو تحدثنا قبل قليل','اشربي ماءً واعتني بنفسكِ','أنتِ أول من أريد أن أحكي له','شكراً لأنكِ أنتِ'];
document.getElementById('jar').onclick=()=>document.getElementById('note').textContent=notes[Math.floor(Date.now()/86400000)%notes.length]+' ♡';
document.querySelectorAll('.coupons article').forEach(c=>{c.tabIndex=0;c.onclick=()=>c.classList.toggle('used');c.onkeydown=e=>{if(e.key==='Enter')c.click()}});
addEventListener('scroll',()=>document.getElementById('progress').style.width=scrollY/(document.body.scrollHeight-innerHeight)*100+'%');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.section-title,.photo-card,.timeline article,.when-card,.coupons article').forEach(el=>{el.classList.add('rise');io.observe(el)});

// الفصول + الفهرس + خيط الحكاية
const chapters=[...document.querySelectorAll('section:not(.hero)')].filter(s=>s.querySelector('h2'));
const index=document.createElement('div'),thread=document.createElement('div'),heart=document.createElement('i');
index.className='index';thread.className='thread';heart.textContent='♥';thread.append(heart);
chapters.forEach((s,i)=>{
 s.classList.add('chapter');s.id=s.id||'chapter'+(i+1);
 const n=i+1,name=s.querySelector('h2').textContent.trim();
 const tag=document.createElement('span');tag.className='tag';tag.textContent='الفصل '+n;s.prepend(tag);
 const link=document.createElement('a');link.href='#'+s.id;link.innerHTML='<b>'+n+'</b>';link.append(name);index.append(link);
 const bead=document.createElement('a');bead.href='#'+s.id;bead.title=name;bead.setAttribute('aria-label',name);bead.style.top=(i/Math.max(chapters.length-1,1)*100)+'%';thread.append(bead);
});
document.body.append(thread);
const move=()=>heart.style.top=Math.min(100,scrollY/Math.max(1,document.body.scrollHeight-innerHeight)*100)+'%';
addEventListener('scroll',move);move();
