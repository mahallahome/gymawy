/* v39-exlib v2 — 13 new free-weight exercises using the site's native detailed figure engine.
   Extends EX/EXK/EXM with existing ZP poses (same engine as تمارين كل عضلة),
   keeps the original exDraw untouched, adds muscle filter chips. */
(function () {
  'use strict';
  if (!window.EX || !window.EXK || !window.EXM || !window.ZP) return;

  // [name, equipLabel, equipChar, ZP key, EXM muscle string, filter group, cue]
  var ADD = [
    ['فلاي دمبل مسطح', 'دامبل', 'd', 'flye', 'chest', 'صدر',
      'نايم على البنش وصدرك مفتوح. افتح الدامبلز جنبك بدراع شبه مفرود وارجع ضمّهم فوق صدرك.'],
    ['بلوفر بالدمبل', 'دامبل', 'd', 'pullover', 'chest+back', 'صدر',
      'نايم على البنش والدامبل فوق صدرك. نزّله ورا راسك بدراع مفرود وارجع تاني.'],
    ['تجديف دمبل بذراع واحدة', 'دامبل', 'd', 'row1', 'back', 'ضهر',
      'إيد وركبة مسنودين على البنش وظهرك مستقيم. اسحب الدامبل ناحية خاصرتك من غير ما تلف جسمك.'],
    ['لانجز بالدمبل', 'دامبل', 'd', 'lunge', 'quads+glutes', 'أرجل',
      'اخطو قدم قدام وانزل لحد ما ركبتك الخلفية تقرب من الأرض. ادفع برجلك الأمامية وارجع.'],
    ['هيب ثراست بالبار', 'بار', 'b', 'thrust', 'glutes+quads', 'أرجل',
      'ظهرك مسنود على البنش والبار على حوضك. ارفع وسطك لفوق واعصر الجلوت ثانية فوق.'],
    ['جود مورنينج', 'بار', 'b', 'gm', 'back+ham', 'أرجل',
      'البار على كتفك. ادفع وسطك لورا بظهر مستقيم لحد ما تحس شد ورا الفخذ وارجع.'],
    ['جوبلت سكوات', 'دامبل', 'd', 'gob', 'quads+glutes', 'أرجل',
      'ماسك الدامبل قدام صدرك. انزل سكوات عميق وصدرك مرفوع وركبك في اتجاه صوابعك.'],
    ['بلغاري سبليت سكوات', 'دامبل', 'd', 'bulg', 'quads+glutes', 'أرجل',
      'رجلك الخلفية مرفوعة على البنش. انزل لحد ما الفخذ الأمامي يبقى أفقي وادفع لفوق.'],
    ['رفرفة جانبية', 'دامبل', 'd', 'lat', 'shoulder', 'أكتاف',
      'كوعك مثني شوية. ارفع الدامبلز جنبك لحد مستوى الكتف ونزّلهم بهدوء.'],
    ['رفرفة خلفية بالدمبل', 'دامبل', 'd', 'rear', 'shoulder+back', 'أكتاف',
      'مايل قدم بظهر مستقيم. ارفع الدامبلز جنبك لحد مستوى كتفك وانت بتضم لوح الكتف.'],
    ['كيك باك', 'دامبل', 'd', 'kick', 'triceps', 'تراي',
      'كوعك مرفوع وثابت جنبك. افرد دراعك لورا من غير ما تحرك الكوع وارجع بهدوء.'],
    ['كرانش بدمبل', 'دامبل', 'd', 'crunch', 'abs', 'بطن',
      'الدامبل على صدرك. ارفع كتفك عن الأرض واعصر بطنك من غير ما تشد رقبتك.'],
    ['روسيان تويست بدمبل', 'دامبل', 'd', 'russ', 'abs', 'بطن',
      'قاعد وجسمك مائل لورا ورجليك مرفوعة. لف الدامبل يمين وشمال بهدوء وتحكم.']
  ];

  var G = ['الكل', 'صدر', 'ضهر', 'أرجل', 'أكتاف', 'باي', 'تراي', 'بطن'];
  // filter group for the site's original 9 entries (kept aligned with EX order)
  var OLDG = ['صدر', 'صدر', 'أرجل', 'ضهر', 'أرجل', 'ضهر', 'أكتاف', 'باي', 'تراي'];
  var groups = OLDG.slice(), cur = 'الكل', chipsBuilt = false;

  ADD.forEach(function (a) {
    for (var i = 0; i < window.EX.length; i++) {
      if (window.EX[i][0] === a[0]) { groups.push(a[5]); return; } // already added
    }
    var zp = window.ZP[a[3]];
    if (!zp || !zp.A || !zp.B) return;
    window.EX.push([a[0], a[1], a[2], zp.A, zp.B, a[6]]);
    window.EXK.push(a[3]);
    window.EXM.push(a[4]);
    groups.push(a[5]);
  });

  function injectChips() {
    if (chipsBuilt) return;
    var grid = document.getElementById('exg');
    if (!grid || !grid.parentNode) return;
    var st = document.createElement('style');
    st.textContent =
      '.v39chips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 10px}' +
      '.v39chips button{border:1px solid var(--line,#333);background:var(--card,#1c1c22);color:var(--ink,#eee);' +
      'border-radius:999px;padding:5px 12px;font-size:12.5px;cursor:pointer;font-family:inherit}' +
      '.v39chips button.on{background:var(--acc,#e0452f);border-color:var(--acc,#e0452f);color:#fff}';
    document.head.appendChild(st);
    var bar = document.createElement('div');
    bar.className = 'v39chips';
    G.forEach(function (g) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = g;
      b.setAttribute('data-g', g);
      if (g === cur) b.className = 'on';
      b.onclick = function () {
        cur = g;
        var bs = bar.querySelectorAll('button');
        for (var i = 0; i < bs.length; i++) bs[i].className = bs[i].getAttribute('data-g') === g ? 'on' : '';
        applyFilter();
      };
      bar.appendChild(b);
    });
    grid.parentNode.insertBefore(bar, grid);
    chipsBuilt = true;
  }

  function applyFilter() {
    var grid = document.getElementById('exg');
    if (!grid) return;
    var cards = grid.children;
    for (var i = 0; i < cards.length; i++) {
      cards[i].style.display = (cur === 'الكل' || groups[i] === cur) ? '' : 'none';
    }
  }

  var wrapped = false;
  function wrap(name) {
    if (typeof window[name] !== 'function') return;
    var _orig = window[name];
    window[name] = function () {
      _orig.apply(this, arguments);
      injectChips();
      applyFilter();
    };
    wrapped = true;
  }
  wrap('exDraw2'); // live animated renderer (site init calls exDraw2)
  wrap('exDraw');  // legacy static fallback
  if (wrapped && document.getElementById('exg')) {
    // re-render now so the new exercises appear without waiting for the next exDraw2 call
    if (typeof window.exDraw2 === 'function') window.exDraw2();
  }
})();
