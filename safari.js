(() => {
 const form=document.querySelector('#quick, form.planner');
 if(!form) return;
 const {Reserve:park,Quota:quota}=form.elements;
 const choice=new URLSearchParams(location.search).get('park')||document.body.dataset.park;
 park.selectedIndex=choice==='jhalana'?1:choice==='mukundra'?2:0;
 quota.selectedIndex=choice==='current'?1:0;
 function refresh(){
   quota.disabled=park.selectedIndex!==0;
   form.querySelector('#quota-field').hidden=quota.disabled;
   const fallback=form.querySelector('#backup');
   fallback.hidden=quota.disabled||quota.selectedIndex===1;
   fallback.querySelector('input').disabled=fallback.hidden;
   const vehicle=form.querySelector('[name="Vehicle"]');
   if(vehicle){
     for(const opt of vehicle.options) if(opt.text.startsWith("Canter")) opt.text="Canter";
     for(const opt of vehicle.options) opt.disabled=park.selectedIndex===3?false:opt.text.includes("Cruiser")?park.selectedIndex!==2:opt.text.includes("Canter")?park.selectedIndex===1:false;
     if(vehicle.selectedOptions[0]?.disabled)vehicle.selectedIndex=0;
   }
 }
 park.addEventListener('change',refresh);
 quota.addEventListener('change',refresh);
 refresh();
 if(form.id!=='quick') return;
 const {Date:day,Phone:phone}=form.elements;
 day.min=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Kolkata'}).format(new Date());
 phone.oninput=()=>phone.setCustomValidity(/^[+]?[0-9 ()-]+$/.test(phone.value)&&/^\d{7,15}$/.test(phone.value.replace(/\D/g,''))?'':'Enter a valid contact number.');
 form.onsubmit=e=>{
   e.preventDefault();
   phone.oninput();
   if(!form.reportValidity())return;
   const lines=[...new FormData(form)].map(([key,val])=>key+': '+val.trim());
   location.href='https://wa.me/919602658904?text='+encodeURIComponent(['Hello The Safari Atelier, please send me a safari quote.',...lines].join('\n'));
 };
})();
const visibilityObserver=new IntersectionObserver(entries=>{
 document.body.classList.toggle('form-visible',entries.some(entry=>entry.isIntersecting));
});
document.querySelectorAll('#quick,form.planner').forEach(form=>visibilityObserver.observe(form));
const dock=document.createElement('div');
dock.className='phone-dock';
dock.innerHTML='<a href="tel:+919602658904">Call us</a><a href="https://wa.me/919602658904" aria-label="Chat on WhatsApp">WhatsApp</a>';
const icon=document.querySelector('.fab .wa svg, a[href*="wa.me"] svg');
if(icon)dock.lastElementChild.prepend(icon.cloneNode(true));
document.body.append(dock);
