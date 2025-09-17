
document.addEventListener('DOMContentLoaded', function(){
  if(window.AOS) AOS.init({duration:700, once:true});
  document.querySelectorAll('[data-count]').forEach(function(el){
    const end = parseInt(el.getAttribute('data-count'),10) || 0;
    let start = 0;
    const step = Math.max(1, Math.floor(end/60));
    const iv = setInterval(function(){
      start += step;
      if(start >= end){ start = end; clearInterval(iv); }
      el.textContent = start + (el.getAttribute('data-suffix') || '');
    }, 16);
  });
  const btn = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-menu');
  if(btn && menu){ btn.addEventListener('click', function(){ menu.classList.toggle('hidden'); }); }
});
