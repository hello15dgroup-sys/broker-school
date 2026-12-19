const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.site-nav');if(toggle&&nav){const closeMenu=()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open navigation');};toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');});nav.addEventListener('click',event=>{if(event.target instanceof Element&&event.target.closest('a'))closeMenu();});document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu();});}
const search=document.querySelector('[data-help-search]');if(search){const items=[...document.querySelectorAll('[data-help-item]')];search.addEventListener('input',()=>{const q=search.value.toLowerCase().trim();items.forEach(item=>{item.hidden=!item.textContent.toLowerCase().includes(q);});});}

document.querySelectorAll('.parallax-slide').forEach(section=>{section.classList.add('motion-ready');});

// Content must never depend on scroll animation to become readable.
// Keep gentle decorative bubbles in CSS, but do not hide lesson modules.
document.querySelectorAll('.reveal-on-scroll').forEach(el=>el.classList.remove('reveal-on-scroll'));
document.querySelectorAll('.lesson-start,.plain-callout,.people-grid,.app-map,.visual-journey,.school-intro-visual,.parallax-copy').forEach(el=>el.classList.add('is-visible'));

// Beginner glossary: short, plain-English meanings available inside every lesson.
const lesson=document.querySelector('.prose');
const lessonStart=lesson?.querySelector('.lesson-start');
if(lesson&&lessonStart&&!lesson.querySelector('.beginner-glossary')){
 const glossary=document.createElement('details');
 glossary.className='beginner-glossary';
 glossary.innerHTML='<summary>NEW TO AVIATION? START WITH THESE WORDS</summary><dl><div><dt>Charter flight</dt><dd>A flight booked for one person, family or group instead of buying a seat on a normal airline flight.</dd></div><div><dt>Broker</dt><dd>The person who helps the client find and arrange a suitable flight.</dd></div><div><dt>Operator</dt><dd>The licensed company that provides and runs the aircraft and flight.</dd></div><div><dt>Principal</dt><dd>The person or company that is really booking and paying for the trip.</dd></div><div><dt>Mission</dt><dd>The full job of arranging and managing one trip, from the first request to the final update.</dd></div><div><dt>Quote</dt><dd>The price and conditions an operator gives after checking the trip.</dd></div></dl>';
 lessonStart.insertAdjacentElement('afterend',glossary);
}
