(function () {
  var root = document.documentElement;
  function setLang(l) {
    root.setAttribute('data-lang', l);
    root.lang = l === 'en' ? 'en' : 'pt-BR';
    var p = document.getElementById('b-pt'), e = document.getElementById('b-en');
    if (p) p.setAttribute('aria-pressed', String(l === 'pt'));
    if (e) e.setAttribute('aria-pressed', String(l === 'en'));
    try { localStorage.setItem('portfolio-lang', l); } catch (x) {}
  }
  var start = null;
  try { start = localStorage.getItem('portfolio-lang'); } catch (x) {}
  if (!start) start = (navigator.language || '').toLowerCase().indexOf('pt') === 0 ? 'pt' : 'en';
  setLang(start === 'en' ? 'en' : 'pt');
  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-set')); });
  });
  document.querySelectorAll('[data-dot]').forEach(function (el, i) {
    var id = 'ring' + i;
    el.innerHTML = '<svg viewBox="0 0 120 120" aria-hidden="true"><defs><path id="' + id + '" d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0"/></defs>' +
      '<text><textPath href="#' + id + '" textLength="292" lengthAdjust="spacing">product designer · ux · ui · research · </textPath></text></svg>';
  });
  var copyBtn = document.getElementById('copy');
  if (copyBtn) copyBtn.addEventListener('click', function () {
    var el = document.getElementById('email');
    function select() { var r = document.createRange(); r.selectNodeContents(el); var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); }
    try { navigator.clipboard.writeText(el.textContent.trim()).catch(select); } catch (x) { select(); }
    var spans = copyBtn.querySelectorAll('span'), old = [];
    spans.forEach(function (s, k) { old[k] = s.textContent; s.textContent = s.lang === 'pt' ? 'copiado' : 'copied'; });
    setTimeout(function () { spans.forEach(function (s, k) { s.textContent = old[k]; }); }, 1600);
  });
})();
