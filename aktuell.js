// ============================================================
//  AKTUELL: die eine Zeile ganz oben auf der Startseite.
//
//  Hier änderst du alles. Datum "until" = letzter Tag, an dem die
//  Zeile noch zu sehen ist. Danach verschwindet sie von selbst,
//  der Rest der Seite rückt automatisch nach oben.
//  Neue Aktion: Felder anpassen, speichern, fertig. Kein Blogpost nötig.
//
//  Zeile ausblenden ohne Datum: "until" auf '2000-01-01' setzen.
// ============================================================
window.AKTUELL = {
  from:  '2026-10-19',            // optional: ab wann sichtbar (JJJJ-MM-TT)
  until: '2026-12-31',            // letzter sichtbarer Tag (JJJJ-MM-TT)
  badge: { de: 'X-Mas 2026', en: 'X-Mas 2026' },
  text:  { de: 'Der Weihnachtskatalog ist da: limitierte Editions',
           en: 'The X-Mas catalogue is live: limited editions' },
  cta:   { de: 'Zum Katalog', en: 'See catalogue' },
  link:  { de: '/xmas.html',  en: '/xmas-en.html' },
  code:  'PRILLER20',            // optional, leer lassen ('') = kein Code-Chip
  track: 'xmas_strip_click'      // Name des Analytics-Events
};

(function () {
  var A = window.AKTUELL, root = document.documentElement;
  function day(s, end) { var p = (s || '').split('-'); return p.length === 3 ? new Date(+p[0], +p[1] - 1, +p[2], end ? 23 : 0, end ? 59 : 0, end ? 59 : 0) : null; }
  var now = new Date(), f = day(A.from, false), u = day(A.until, true);
  var live = !!A.text && (!f || now >= f) && (!u || now <= u);
  if (!live) return;
  root.classList.add('has-strip');

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; }
  function mount() {
    var host = document.getElementById('sale-strip'); if (!host) return;
    var inner = el('div', 'ss-inner'), left = el('div', 'ss-left'), right = el('div', 'ss-right');
    ['de', 'en'].forEach(function (l) { left.appendChild(el('span', 'ss-badge ' + l + '-only', (A.badge && A.badge[l]) || (l === 'de' ? 'Aktuell' : 'Now'))); });
    ['de', 'en'].forEach(function (l) { left.appendChild(el('strong', 'ss-product ' + l + '-only', A.text[l] || A.text.de)); });
    ['de', 'en'].forEach(function (l) {
      if (!A.link || !A.link[l]) return;
      var a = el('a', 'ss-btn ' + l + '-only', ((A.cta && A.cta[l]) || 'Mehr') + ' \u2192');
      a.href = A.link[l];
      a.addEventListener('click', function () { if (window.gtag && A.track) gtag('event', A.track, { label: l }); });
      right.appendChild(a);
    });
    if (A.code) { var c = el('span', 'ss-code'); c.appendChild(el('strong', '', A.code)); right.appendChild(c); }
    inner.appendChild(left); inner.appendChild(right);
    host.appendChild(inner);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
