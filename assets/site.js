
const m=document.getElementById('menu'),n=document.getElementById('links');if(m&&n)m.onclick=()=>n.classList.toggle('open');
const y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
const departure=document.getElementById('departureDate');
if(departure){
  const today=new Date();const localToday=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);
  departure.min=localToday;
}
const f=document.getElementById('leadForm');if(f){const q=new URLSearchParams(location.search).get('destination');if(q){[...f.elements.destination.options].forEach(o=>{if(o.text===q)o.selected=true})}f.onsubmit=e=>{e.preventDefault();if(!f.reportValidity())return;const d=new FormData(f);const t=['Здравствуйте! Хочу обсудить путешествие с Villa Nomade.','Имя: '+d.get('name'),'Телефон: '+d.get('phone'),'Направление: '+d.get('destination'),'Бюджет: '+d.get('budget'),'Дата вылета: '+(d.get('departureDate')||'не указана'),'Длительность: '+(d.get('duration')||'не указана'),'Гостей: '+d.get('guests'),'Пожелания: '+d.get('message')].join('\\n');window.open('https://wa.me/79777777777?text='+encodeURIComponent(t),'_blank','noopener')}}

// Entire destination cards are clickable; links inside keep their normal behavior.
document.querySelectorAll('.card-clickable[data-href]').forEach(card=>{
  card.addEventListener('click',event=>{
    if(event.target.closest('a,button')) return;
    window.location.href=card.dataset.href;
  });
  card.addEventListener('keydown',event=>{
    if(event.key==='Enter'||event.key===' '){
      event.preventDefault();
      window.location.href=card.dataset.href;
    }
  });
});


// Subtle scroll reveals for content sections and cards.
(() => {
  const targets = document.querySelectorAll(
    'main section, main .card, main .service, main .step, main .feature, main .photo, main .faq, main .contactgrid'
  );
  if (!targets.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion || !('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('is-visible'));
    return;
  }

  targets.forEach((el, index) => {
    el.classList.add('reveal');
    if (el.classList.contains('card') || el.classList.contains('service') || el.classList.contains('step')) {
      el.dataset.revealDelay = String((index % 4) + 1);
    }
  });

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });

  targets.forEach(el => observer.observe(el));
})();
