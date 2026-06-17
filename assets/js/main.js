
(function(){
  const preloader = document.querySelector('.preloader');
  window.addEventListener('load', () => setTimeout(() => preloader && preloader.classList.add('loaded'), 250));
  const header = document.querySelector('.site-header');
  const scrollTop = document.querySelector('.scroll-top');
  const onScroll = () => { const y = window.scrollY || document.documentElement.scrollTop; if(header) header.classList.toggle('scrolled', y > 24); if(scrollTop) scrollTop.classList.toggle('show', y > 600); };
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();
  if(scrollTop) scrollTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));
  document.querySelectorAll('.navbar-collapse .nav-link, .navbar-collapse .btn').forEach(link => link.addEventListener('click', () => { const collapse = document.querySelector('.navbar-collapse.show'); if(collapse && window.bootstrap) bootstrap.Collapse.getOrCreateInstance(collapse).hide(); }));
  if(window.gsap){
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.hero-reveal', {y:50, opacity:0, duration:1, stagger:.16, ease:'power3.out', delay:.25});
      gsap.from('.hero-product-card', {scale:.9, rotate:-8, opacity:0, duration:1.1, ease:'power3.out', delay:.35});
      gsap.to('.hero-product-card', {y:-18, duration:3.4, yoyo:true, repeat:-1, ease:'sine.inOut'});
      gsap.to('.tube-orbit', {y:18, x:-10, duration:4.5, yoyo:true, repeat:-1, ease:'sine.inOut'});
      gsap.utils.toArray('.reveal-up').forEach(el => gsap.from(el,{scrollTrigger:{trigger:el,start:'top 85%'},y:46,opacity:0,duration:.85,ease:'power3.out'}));
      gsap.utils.toArray('.reveal-scale').forEach(el => gsap.from(el,{scrollTrigger:{trigger:el,start:'top 85%'},scale:.94,opacity:0,duration:.85,ease:'power3.out'}));
      gsap.utils.toArray('.cap-card,.market-card,.audit-card,.gallery-item,.tech-label,.process-card').forEach((el,i) => gsap.from(el,{scrollTrigger:{trigger:el,start:'top 88%'},y:34,opacity:0,duration:.7,delay:(i%6)*.035,ease:'power3.out'}));
      gsap.utils.toArray('.counter').forEach(counter => { const end = parseFloat(counter.dataset.count || '0'); const suffix = counter.dataset.suffix || ''; const obj = {val:0}; gsap.to(obj,{val:end,duration:1.7,ease:'power2.out',scrollTrigger:{trigger:counter,start:'top 88%',once:true},onUpdate(){counter.textContent = Math.round(obj.val).toLocaleString() + suffix;}}); });
      gsap.to('.cta-panel',{backgroundPosition:'50% 65%',scrollTrigger:{trigger:'.cta-panel',start:'top bottom',end:'bottom top',scrub:true}});
    });
  }
  const tabs = document.querySelectorAll('.spec-tab');
  const panels = document.querySelectorAll('.spec-panel');
  tabs.forEach(tab => tab.addEventListener('click', () => { const id = tab.dataset.target; tabs.forEach(t => t.classList.remove('active')); panels.forEach(p => p.classList.remove('active')); tab.classList.add('active'); const panel = document.getElementById(id); if(panel){ panel.classList.add('active'); if(window.gsap) gsap.fromTo(panel,{y:16,opacity:0},{y:0,opacity:1,duration:.35}); }}));
  const form = document.getElementById('quoteForm');
  if(form){
    let current = 0;
    const steps = Array.from(form.querySelectorAll('.form-step'));
    const progress = form.querySelector('.form-progress span');
    const success = form.querySelector('.success-message');
    const showStep = (i) => { current = Math.max(0, Math.min(i, steps.length - 1)); steps.forEach((step, index) => step.classList.toggle('active', index === current)); if(progress) progress.style.width = (((current + 1) / steps.length) * 100) + '%'; if(window.gsap) gsap.fromTo(steps[current],{x:18,opacity:0},{x:0,opacity:1,duration:.3}); };
    const validateStep = () => { const required = Array.from(steps[current].querySelectorAll('[required]')); let ok = true; required.forEach(field => { const valid = field.type === 'email' ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim()) : field.value.trim().length > 0; field.classList.toggle('is-invalid', !valid); if(!valid) ok = false; }); return ok; };
    form.querySelectorAll('[data-next]').forEach(btn => btn.addEventListener('click', () => { if(validateStep()) showStep(current + 1); }));
    form.querySelectorAll('[data-prev]').forEach(btn => btn.addEventListener('click', () => showStep(current - 1)));
    form.addEventListener('input', e => { if(e.target.matches('.is-invalid')) e.target.classList.remove('is-invalid'); });
    form.addEventListener('submit', e => { e.preventDefault(); if(validateStep()){ if(success) success.style.display = 'block'; form.reset(); showStep(0); setTimeout(() => success && (success.style.display = 'none'), 7000); } });
    showStep(0);
  }
})();
