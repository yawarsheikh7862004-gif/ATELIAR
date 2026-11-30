(()=>{const d=document,r=d.documentElement;r.classList.add('js');
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// progress bar
const bar=d.createElement('div');bar.id='scroll-progress';d.body.prepend(bar);
// floating actions
const ico={ig:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="18" cy="6" r=".8" fill="currentColor"/></svg>',wa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 3.5a11 11 0 0 0-17.3 13L2 22l5.7-1.5A11 11 0 0 0 20.5 3.5Z"/></svg>',up:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>'};
const fab=d.createElement('div');fab.className='fab';
fab.innerHTML=`<button class="top" aria-label="Back to top">${ico.up}</button><a class="ig" href="https://www.instagram.com/atelierthesafari/" target="_blank" rel="noopener" aria-label="Instagram @atelierthesafari">${ico.ig}</a><a class="wa" href="https://wa.me/919602658904" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${ico.wa}</a>`;
d.body.append(fab);const top=fab.querySelector('.top');top.onclick=()=>scrollTo({top:0,behavior:rm?'auto':'smooth'});
// scroll handling
const tb=d.querySelector('.topbar'),heroImg=d.querySelector('.hero .heroimage');let ly=0,tick=false;
const onS=()=>{const y=scrollY,h=r.scrollHeight-innerHeight;bar.style.transform=`scaleX(${h>0?y/h:0})`;
 if(tb){tb.classList.toggle('scrolled',y>40);tb.classList.toggle('hide',y>ly&&y>500&&!(d.querySelector('#site-navigation.open')));}
 top.classList.toggle('show',y>700);
 if(heroImg&&!rm&&y<innerHeight*1.2)heroImg.style.transform=`translate3d(0,${y*.18}px,0) scale(1.05)`;
 ly=y;tick=false};
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(onS)}},{passive:true});onS();
// reveal on scroll with stagger
const sel='.reveal,.section h2,.section .eyebrow,.tile,.home-feature,.split>*,.tiles>*,article,.enq-side a,.ig-banner>*';
const els=[...d.querySelectorAll(sel)].filter((e,i,a)=>a.indexOf(e)===i);
els.forEach(e=>{if(!e.classList.contains('reveal'))e.classList.add('rv');});
d.querySelectorAll('.home-feature').forEach((e,i)=>{e.classList.add(i%2?'rv-r':'rv-l')});
d.querySelectorAll('.tiles,.enq-side').forEach(g=>[...g.children].forEach((c,i)=>c.style.setProperty('--d',i*.1+'s')));
if('IntersectionObserver'in window&&!rm){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});els.forEach(e=>io.observe(e))}else els.forEach(e=>e.classList.add('in'));
// smooth in-page anchors
d.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||a.getAttribute('href').length<2)return;const t=d.querySelector(a.getAttribute('href'));if(t){e.preventDefault();t.scrollIntoView({behavior:rm?'auto':'smooth'})}});
// close mobile nav when a link is tapped
d.querySelectorAll('#site-navigation a').forEach(a=>a.addEventListener('click',()=>{const n=d.querySelector('#site-navigation');n&&n.classList.remove('open')}));
// perf: lazy-load below-the-fold images
d.querySelectorAll('img:not([loading])').forEach(i=>{i.loading='lazy';i.decoding='async'});
// enquiry page: progress bar + thank-you after send
const f=d.querySelector('form.planner');if(f){const p=f.querySelector('.planner-progress');if(p){const b=d.createElement('div');b.className='planner-bar';b.innerHTML='<i></i>';p.after(b);
 const upd=()=>{const m=/Step (\d+) of (\d+)/.exec(p.textContent);if(m)b.firstChild.style.width=(m[1]/m[2]*100)+'%'};new MutationObserver(upd).observe(p,{childList:true,characterData:true,subtree:true});upd()}
 f.addEventListener('submit',()=>setTimeout(()=>{const t=d.querySelector('.thanks');t&&t.classList.add('show')},400))}
})();
