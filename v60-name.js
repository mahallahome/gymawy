/* Pump: rename pass for brand strings rendered from the sealed v29 bundle */
(function () {
  if (window.__pumpName) return; window.__pumpName = 1;
  var AR = /جيماوي/g, LA = /Gymawy/g;
  function fix(s) { AR.lastIndex = 0; LA.lastIndex = 0; return s.replace(AR, 'بمب').replace(LA, 'Pump'); }
  function dirty(s) { return s.indexOf('جيماوي') > -1 || s.indexOf('Gymawy') > -1; }
  function walk(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode;
        if (!p || /^(SCRIPT|STYLE|TEXTAREA)$/.test(p.tagName)) return NodeFilter.FILTER_REJECT;
        return dirty(n.nodeValue || '') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      }
    });
    var list = [], n; while ((n = w.nextNode())) list.push(n);
    for (var i = 0; i < list.length; i++) list[i].nodeValue = fix(list[i].nodeValue);
  }
  /* Arabic wordmark reads smaller than Latin at the same size; scale brand headings up once */
  function scaleBrand() {
    var hs = document.querySelectorAll('h1,h2');
    for (var i = 0; i < hs.length; i++) {
      var e = hs[i]; if (e.__pumpScaled) continue;
      var t = (e.textContent || '').trim(), m = 0;
      if (t === 'بمب' || t === 'Pump') m = 1.32;
      else if (t === 'بمب برو' || t === 'Pump PRO' || t === 'بمب PRO') m = 1.2;
      if (!m) continue;
      e.__pumpScaled = 1;
      e.style.fontSize = (parseFloat(getComputedStyle(e).fontSize) * m) + 'px';
      e.style.lineHeight = '1.15';
    }
  }
  function run() {
    try {
      if (dirty(document.title)) document.title = fix(document.title);
      if (document.body) { walk(document.body); scaleBrand(); }
    } catch (e) {}
  }
  var t = null;
  function soon() { if (t) return; t = setTimeout(function () { t = null; run(); }, 120); }
  function start() {
    run();
    try { new MutationObserver(soon).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
