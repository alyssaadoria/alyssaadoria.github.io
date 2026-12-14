/* Alyssa Doria portfolio: shared scripts (theme, motion, design viewer) */
(function(){
  var r=document.documentElement, b=document.getElementById('theme');
  function sync(){ var d=r.getAttribute('data-theme')==='dark'; b.setAttribute('aria-label', d?'Switch to light mode':'Switch to dark mode'); }
  sync();
  b.addEventListener('click',function(){ var t=r.getAttribute('data-theme')==='dark'?'light':'dark'; r.setAttribute('data-theme',t); try{localStorage.setItem('ad-theme',t)}catch(e){} sync(); });
})();
(function(){
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Mark what should fade up on scroll; siblings get a small stagger.
  var groups = ['.section .kicker','.section-title','.section > .intro','.band','.folder','.skills > div','.seal','.contact','.gallery figure'];
  var targets = [];
  groups.forEach(function(sel){
    document.querySelectorAll(sel).forEach(function(el){
      var sibs = el.parentElement ? [].filter.call(el.parentElement.children, function(c){ return c.matches(sel); }) : [el];
      el.style.setProperty('--d', Math.max(0, sibs.indexOf(el)));
      el.classList.add('reveal'); targets.push(el);
    });
  });
  document.querySelectorAll('.journey li').forEach(function(li, i){ li.style.setProperty('--i', i); });
  var journey = document.querySelector('.journey'); if (journey) targets.push(journey);

  function countUp(el){
    var end = +el.getAttribute('data-count'), suffix = el.getAttribute('data-suffix') || '';
    if (reduce || !end) return;
    var start = null, dur = 1400;
    function step(t){
      if (start === null) start = t;
      var k = Math.min(1, (t - start) / dur), eased = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(end * eased).toLocaleString('en-US') + suffix;
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function show(el){
    el.classList.add('in');
    if (el.classList.contains('band')) el.querySelectorAll('[data-count]').forEach(countUp);
  }
  if (!('IntersectionObserver' in window)) { targets.forEach(show); return; }
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){ if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } });
  }, { rootMargin:'0px 0px -10% 0px', threshold:0.15 });
  targets.forEach(function(el){ io.observe(el); });
})();
(function(){
  var d=document.getElementById('lightbox'); if(!d || !d.showModal) return;
  var shots=[].slice.call(document.querySelectorAll('.shot')), i=0, img=document.getElementById('lb-img'), cap=document.getElementById('lb-cap');
  function load(n){ i=(n+shots.length)%shots.length; var a=shots[i]; img.src=a.getAttribute('href'); img.alt=a.querySelector('img').alt; cap.innerHTML=''; var b=document.createElement('b'); b.textContent=a.dataset.title; cap.appendChild(b); cap.appendChild(document.createTextNode(' · '+a.dataset.sub)); }
  shots.forEach(function(a,n){ a.addEventListener('click',function(e){ e.preventDefault(); load(n); d.showModal(); }); });
  document.getElementById('lb-prev').onclick=function(){ load(i-1); };
  document.getElementById('lb-next').onclick=function(){ load(i+1); };
  document.getElementById('lb-close').onclick=function(){ d.close(); };
  d.addEventListener('click',function(e){ if(e.target===d) d.close(); });
  d.addEventListener('keydown',function(e){ if(e.key==='ArrowRight') load(i+1); if(e.key==='ArrowLeft') load(i-1); });
  d.addEventListener('close',function(){ if(shots[i]) shots[i].focus(); });
})();
