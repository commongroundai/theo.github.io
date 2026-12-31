// THE'O Website: Navigation zwischen den Seiten und Anmeldung zum Pilot
(function () {
  var pages = Array.prototype.slice.call(document.querySelectorAll('.page'));
  var ids = pages.map(function (p) { return p.getAttribute('data-page'); });
  var hdr = document.getElementById('hdr'), burger = document.getElementById('burger');

  function show(id) {
    pages.forEach(function (p) { p.hidden = p.getAttribute('data-page') !== id; });
    document.querySelectorAll('.nav a, .mnav a').forEach(function (a) {
      if (a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    var t = document.querySelector('.page[data-page="' + id + '"] h1');
    document.title = id === 'start' ? 'THE’O · Du musst nicht alles wissen' : 'THE’O · ' + (t ? t.textContent.trim().slice(0, 60) : '');
  }
  function route() {
    var h = decodeURIComponent((location.hash || '#start').slice(1));
    hdr.classList.remove('open'); burger.setAttribute('aria-expanded', 'false');
    if (ids.indexOf(h) >= 0) { show(h); window.scrollTo(0, 0); return; }
    var el = h && document.getElementById(h);
    if (el) {
      var pg = el.closest('.page');
      if (pg && pg.hidden) show(pg.getAttribute('data-page'));
      setTimeout(function () { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 0);
      return;
    }
    show('start'); window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  burger.addEventListener('click', function () {
    var o = hdr.classList.toggle('open'); burger.setAttribute('aria-expanded', o ? 'true' : 'false');
  });
  route();

  // Anmeldung zum Pilot
  var f = document.getElementById('pilotForm'); if (!f) return;
  var okFit = document.getElementById('okFit'), okLater = document.getElementById('okLater');
  var alertBox = document.getElementById('fAlert'), sendErr = document.getElementById('fSendErr');
  var btn = f.querySelector('button[type=submit]');
  function setErr(name, bad) {
    var e = f.querySelector('[data-err="' + name + '"]'); if (!e) return;
    e.hidden = !bad; var box = e.closest('.fld'); if (box) box.classList.toggle('bad', bad);
  }
  f.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var d = new FormData(f);
    var data = {
      vorname: (d.get('vorname') || '').trim(), email: (d.get('email') || '').trim(),
      alter: d.get('alter') || '', iphone: d.get('iphone') || '', plz: (d.get('plz') || '').trim(),
      quelle: d.get('quelle') || '', consent: !!d.get('consent'), website: d.get('website') || ''
    };
    var checks = {
      vorname: !data.vorname, email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email), alter: !data.alter,
      iphone: !data.iphone, plz: !!data.plz && !/^\d{4}$/.test(data.plz), consent: !data.consent
    };
    var any = false;
    Object.keys(checks).forEach(function (k) { setErr(k, checks[k]); any = any || checks[k]; });
    alertBox.hidden = !any; sendErr.hidden = true;
    if (any) { alertBox.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    btn.disabled = true; btn.textContent = 'Wird gesendet …';
    fetch('/api/anmeldung', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      .then(function (r) { return r.json().then(function (j) { return { status: r.status, body: j }; }); })
      .then(function (res) {
        if (!res.body.ok) throw new Error(res.body.reason || 'fehler');
        document.querySelectorAll('[data-out="name"]').forEach(function (s) { s.textContent = data.vorname; });
        document.querySelectorAll('[data-out="email"]').forEach(function (s) { s.textContent = data.email; });
        document.querySelectorAll('[data-confirm]').forEach(function (s) { s.hidden = !res.body.bestaetigung; });
        f.hidden = true; okFit.hidden = !res.body.passt; okLater.hidden = !!res.body.passt;
        document.getElementById('anmelden').scrollIntoView({ behavior: 'smooth', block: 'start' });
      })
      .catch(function (e) {
        sendErr.hidden = false;
        sendErr.querySelector('[data-reason]').textContent = e && e.message === 'rate'
          ? 'Es kamen zu viele Anmeldungen von diesem Anschluss. Bitte versuch es später noch einmal.'
          : 'Das Senden hat nicht geklappt.';
        sendErr.scrollIntoView({ behavior: 'smooth', block: 'center' });
      })
      .then(function () { btn.disabled = false; btn.textContent = 'Anmelden'; });
  });
  document.querySelectorAll('[data-edit]').forEach(function (b) {
    b.addEventListener('click', function () { f.hidden = false; okFit.hidden = true; okLater.hidden = true; });
  });
})();

// Beispiel: Moment wählen
(function () {
  var box = document.getElementById('exMoments'); if (!box) return;
  var M = {
    morgen: { head: 'Mitteilung · Gleich geht’s los · 7:15', satz: '«Ich hol dich nach dem Zvieri ab.»', step: 'Sag genau, wann du kommst. Dann kurz tschüss.', woher: false },
    wiedersehen: { head: 'Mitteilung · Gleich Wiedersehen · 16:30', satz: '«Ich hab mich auf dich gefreut.»', step: 'Erst auf Augenhöhe. Dann die Jacke.', woher: true },
    anziehen: { head: 'Mitteilung · Gleich Anziehen', satz: '«Zuerst die Hose, dann das Shirt.»', step: '', woher: false }
  };
  var head = document.getElementById('exHead'), satz = document.getElementById('exSatz'), step = document.getElementById('exStep');
  var wb = document.getElementById('exWoherBtn'), w = document.getElementById('exWoher');
  function pick(k) {
    var m = M[k];
    box.querySelectorAll('.ex-m').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-m') === k ? 'true' : 'false'); });
    head.textContent = m.head; satz.textContent = m.satz; step.textContent = m.step; step.hidden = !m.step;
    wb.hidden = !m.woher; w.hidden = true; wb.setAttribute('aria-expanded', 'false');
  }
  box.addEventListener('click', function (e) { var b = e.target.closest('.ex-m'); if (b) pick(b.getAttribute('data-m')); });
  wb.addEventListener('click', function () { var o = w.hidden; w.hidden = !o; wb.setAttribute('aria-expanded', o ? 'true' : 'false'); });
  pick('morgen');
})();
