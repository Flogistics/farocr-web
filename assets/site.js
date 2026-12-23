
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
  // send the contact form instantly without leaving the page
  document.addEventListener('submit', function(e){
    var f = e.target;
    if (!f.action || f.action.indexOf('formspree.io/') < 0 || !window.fetch) return;
    e.preventDefault();
    var btn = f.querySelector('button[type="submit"]');
    var label = btn ? btn.textContent : '';
    if (btn) { btn.disabled = true; btn.textContent = 'Enviando...'; }
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function(){ if (ctrl) ctrl.abort(); }, 10000);
    fetch(f.action, { method: 'POST', headers: { 'Accept': 'application/json' }, body: new FormData(f), signal: ctrl ? ctrl.signal : undefined })
      .then(function(r){
        clearTimeout(timer);
        if (!r.ok) throw new Error('fail');
        var msg = document.createElement('div');
        msg.setAttribute('role', 'status');
        msg.style.cssText = 'grid-column:1/-1;padding:28px;border-radius:12px;background:#FFFFFF;border:2px solid #F0A848;font-size:17px;line-height:1.6;color:#231F20';
        msg.innerHTML = '<strong style="font-size:20px">¡Gracias! Recibimos su mensaje.</strong><br>Un asesor de Faro Logistics le responderá pronto.';
        f.innerHTML = ''; f.appendChild(msg);
      })
      .catch(function(){
        clearTimeout(timer);
        if (btn) { btn.disabled = false; btn.textContent = label; }
        var err = f.querySelector('.form-error');
        if (!err) {
          err = document.createElement('p'); err.className = 'form-error'; err.setAttribute('role', 'alert');
          err.style.cssText = 'grid-column:1/-1;margin:0;color:#9B1C1C;font-size:15px';
          f.appendChild(err);
        }
        err.textContent = 'No pudimos enviar su mensaje. Inténtelo de nuevo o escríbanos a logistica@farocr.com.';
      });
  });
  // re-align after images load when opened with #seccion
  window.addEventListener('load', function(){
    if (!location.hash) return;
    var el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (el) el.scrollIntoView({block:'start'});
  });
})();
