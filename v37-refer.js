/* جيماوي — برنامج الدعوة (referral program) v37
   Invite link ?ref=GYM-XXXXXX → stored at boot, joined once after sign-in.
   Both sides get 7 PRO days when the referee first becomes paying PRO.
   Card lives in v4 (باقتك tab) as #rfbox. Ungated by design (growth loop):
   free users can invite; rewards land as PRO days, which they then enjoy.
*/
var RF = null;      /* {code, invited, rewarded} */
var RFBUSY = false;

function rfT(ar, en) { return (typeof LANG !== 'undefined' && LANG === 'en') ? en : ar; }

function rfUrl(code) { return 'https://mahallahome.github.io/gymawy/?ref=' + code; }

/* capture ?ref= as early as possible */
(function rfCapture() {
    try {
        var m = /[?&]ref=(GYM-[0-9A-Za-z]{6})\b/i.exec(location.search || '');
        if (m) localStorage.setItem('gymawi_refby', 'GYM-' + m[1].slice(4).toUpperCase());
    } catch (e) {}
})();

function rfPost(fn, body, cb) {
    if (typeof GCFG === 'undefined' || !GCFG.url) { cb(null); return; }
    pwTok().then(function(tok) {
        if (!tok) { cb(null); return; }
        fetch(GCFG.url + '/rest/v1/rpc/' + fn, {
            method: 'POST',
            headers: pwHeaders(tok),
            body: JSON.stringify(body || {})
        }).then(function(r) { return r.json(); })
          .then(function(j) { cb(j); })
          .catch(function() { cb(null); });
    });
}

/* join once if we arrived via a link (runs after sign-in appears) */
function rfTryJoin() {
    var code;
    try { code = localStorage.getItem('gymawi_refby'); } catch (e) { return; }
    if (!code || typeof pwSess !== 'function' || !pwSess()) return;
    rfPost('referral_join', { p_code: code }, function(ok) {
        try { localStorage.removeItem('gymawi_refby'); } catch (e) {}
        if (ok === true) rfToast(rfT('اتسجلت بدعوة صاحبك 🎁 لو اشتركت برو هتاخد انت وهو 7 أيام هدية', 'Joined with your friend\'s invite 🎁 when you go Pro you both get 7 free days'));
    });
}

function rfToast(msg) {
    var t = document.createElement('div');
    t.textContent = msg;
    t.style.cssText = 'position:fixed;bottom:84px;left:50%;transform:translateX(-50%);background:#1a2620;color:#ecebe4;border:1px solid #d9a441;border-radius:12px;padding:10px 18px;font-size:13px;font-weight:700;z-index:9999;max-width:86vw;text-align:center;box-shadow:0 6px 24px rgba(0,0,0,.5)';
    document.body.appendChild(t);
    setTimeout(function() { t.remove(); }, 4000);
}

function rfLoad(silent) {
    if (RFBUSY) return;
    RFBUSY = true;
    rfPost('my_referrals', {}, function(j) {
        RFBUSY = false;
        if (j && j.code) { RF = j; try { localStorage.setItem('gymawi_refer', JSON.stringify(j)); } catch (e) {} }
        else if (!RF) { try { var c = localStorage.getItem('gymawi_refer'); if (c) RF = JSON.parse(c); } catch (e) {} }
        rfDraw();
        if (!silent && !j) rfToast(rfT('سجّل دخولك الأول من تبويب أسبوعي.', 'Sign in from the Weekly tab first.'));
    });
}

function rfShare() {
    if (!RF || !RF.code) { rfLoad(); return; }
    var txt = rfT(
        'جرّب تطبيق جيماوي: تمرينك وأكلك وخطتك في مكان واحد 💪 سجّل من اللينك ده ولو اشتركت برو هتاخد 7 أيام هدية زيادة (وأنا كمان 🎁)\n',
        'Try the Gymawi app: workouts, meals and your plan in one place 💪 sign up with this link and when you go Pro you get 7 extra free days (and so do I 🎁)\n'
    ) + rfUrl(RF.code);
    if (navigator.share) {
        navigator.share({ text: txt }).catch(function() {});
    } else {
        window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank', 'noopener');
    }
}

function rfCopy() {
    if (!RF || !RF.code) return;
    var done = function() { rfToast(rfT('الكود اتنسخ ✅', 'Code copied ✅')); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(RF.code).then(done, done);
    } else done();
}

function rfDraw() {
    var box = $('rfbox');
    if (!box) return;
    var signedIn = (typeof pwSess === 'function' && pwSess());
    var h = '<h2>' + rfT('ادعُ صحابك 🎁', 'Invite your friends 🎁') + '</h2>';
    h += '<p class="note">' + rfT('صاحبك يسجّل من لينكك، وأول ما يشترك برو تاخد انت وهو <b>7 أيام برو هدية</b>.', 'Your friend signs up with your link, and when they go Pro you both get <b>7 free Pro days</b>.') + '</p>';
    if (!signedIn && !RF) {
        h += '<p class="note">' + rfT('سجّل دخولك من تبويب أسبوعي عشان يظهرلك كود الدعوة.', 'Sign in from the Weekly tab to get your invite code.') + '</p>';
    } else if (RF && RF.code) {
        var days = (RF.rewarded || 0) * 7;
        h += '<div class="rfcode" onclick="rfCopy()" title="' + rfT('اضغط للنسخ', 'Tap to copy') + '">' + RF.code + '</div>';
        h += '<div class="rfstats">'
           + '<div><b>' + (RF.invited || 0) + '</b><span>' + rfT('دعوة', 'invited') + '</span></div>'
           + '<div><b>' + (RF.rewarded || 0) + '</b><span>' + rfT('اشتركوا', 'joined Pro') + '</span></div>'
           + '<div><b>' + days + '</b><span>' + rfT('يوم هدية', 'gift days') + '</span></div>'
           + '</div>';
        h += '<button class="btn inv" onclick="rfShare()">' + rfT('📤 ابعت لينك الدعوة', '📤 Send invite link') + '</button>';
    } else {
        h += '<button class="btn" onclick="rfLoad()">' + rfT('إظهار كود الدعوة', 'Show my invite code') + '</button>';
    }
    box.innerHTML = h;
}

/* keep the invite button in sync with the referral code */
if (typeof inviteFriends === 'function') {
    var rfOrigInvite = inviteFriends;
    inviteFriends = function() {
        if (RF && RF.code) rfShare();
        else rfOrigInvite();
    };
}

/* refresh the card when the account tab opens; retry join then too */
if (typeof tab === 'function') {
    var rfOrigTab = tab;
    tab = function(n) {
        var r = rfOrigTab.apply(this, arguments);
        if (n === 4) { rfTryJoin(); if (!RF) rfLoad(true); else rfDraw(); }
        return r;
    };
}

/* boot: try join for ~2 min while sign-in state settles, draw card */
var rfBootN = 0;
var rfBootT = setInterval(function() {
    rfBootN++;
    rfTryJoin();
    if (rfBootN === 2) rfDraw();
    if (rfBootN >= 24 || (typeof pwSess === 'function' && pwSess() && !(function(){ try { return localStorage.getItem('gymawi_refby'); } catch (e) { return null; } })())) clearInterval(rfBootT);
}, 5000);
rfTryJoin();
