
(function(){
  var rm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  function sync(){
    document.querySelectorAll('video[data-bg]').forEach(function(v){
      v.muted = true;
      if (rm && rm.matches) { v.pause(); }
      else { var p = v.play(); if (p && p.catch) p.catch(function(){}); }
    });
  }
  if (rm && rm.addEventListener) rm.addEventListener('change', sync);
  document.addEventListener('DOMContentLoaded', sync);
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('[data-service]');
    if (!a) return;
    var sel = document.querySelector('select[name="Servicio"]');
    if (sel) sel.value = a.getAttribute('data-service');
  });
  // re-align after images load when opened with #seccion
  window.addEventListener('load', function(){
    if (!location.hash) return;
    var el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (el) el.scrollIntoView({block:'start'});
  });
})();
