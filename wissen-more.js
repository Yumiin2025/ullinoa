// Fügt in Wissensbeiträgen einen "Weiterlesen"-Block ein (Daten: wissen-data.js).
(function () {
  var W = window.WISSEN;
  if (!W) return;
  var file = location.pathname.split('/').pop() || '';
  var me = null;
  W.items.forEach(function (it) { if (it.de.u === file || it.en.u === file) me = it; });
  if (!me) return;

  var css = document.createElement('style');
  css.textContent =
    '.wm{margin:3.2rem 0 1rem}' +
    '.wm-h{font-family:"Cormorant Garamond",serif;font-weight:300;font-size:clamp(1.6rem,3.4vw,2.1rem);color:var(--moss,#1e3d3a);margin-bottom:1.1rem}' +
    '.wm-g{display:grid;grid-template-columns:repeat(3,1fr);gap:.9rem}' +
    '.wm-c{display:flex;flex-direction:column;background:var(--cream,#f5f0e8);border:1px solid var(--sand,#e0d5c1);border-radius:16px;overflow:hidden;text-decoration:none;color:inherit;transition:transform .35s,box-shadow .35s,border-color .3s}' +
    '.wm-c:hover{transform:translateY(-4px);box-shadow:0 16px 36px -16px rgba(30,61,58,.3);border-color:var(--sage,#72b8ae)}' +
    '.wm-m{aspect-ratio:16/10;background:var(--sand,#e0d5c1);overflow:hidden}' +
    '.wm-m img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .6s}' +
    '.wm-c:hover .wm-m img{transform:scale(1.05)}' +
    '.wm-w{width:100%;height:100%;display:grid;place-items:center;background:linear-gradient(135deg,#9b8fd4,#7a6eb4);color:#fff;font-family:"Cormorant Garamond",serif;font-style:italic;font-size:1.8rem}' +
    '.wm-b{padding:.9rem 1rem 1.1rem}' +
    '.wm-t{font-size:.62rem;letter-spacing:.14em;text-transform:uppercase;font-weight:500;color:var(--sage-dk,#3a8a7e);margin-bottom:.35rem;display:block}' +
    '.wm-n{font-family:"Cormorant Garamond",serif;font-size:1.12rem;line-height:1.25;color:var(--moss,#1e3d3a);display:block}' +
    '.wm-all{display:inline-block;margin-top:1.1rem;font-size:.82rem;font-weight:500;color:var(--sage-dk,#3a8a7e);text-decoration:none}' +
    '.wm-all:hover{color:var(--moss,#1e3d3a)}' +
    '@media(max-width:700px){.wm-g{grid-template-columns:1fr}.wm-c{flex-direction:row}.wm-m{aspect-ratio:auto;width:38%;flex-shrink:0}.wm-b{align-self:center}}';
  document.head.appendChild(css);

  function pick() {
    var same = [], other = [];
    var idx = W.items.indexOf(me);
    for (var k = 1; k < W.items.length; k++) {
      var it = W.items[(idx + k) % W.items.length];
      (it.cat === me.cat ? same : other).push(it);
    }
    return same.concat(other).slice(0, 3);
  }

  var box = document.createElement('section');
  box.className = 'wm';
  box.setAttribute('aria-label', 'Weiterlesen');

  function render() {
    var en = document.body.classList.contains('en') || /-en\.html$/.test(file);
    var lang = en ? 'en' : 'de';
    var cards = pick().map(function (it) {
      var t = it[lang], c = W.cats[it.cat][lang];
      var media = it.img === null
        ? '<div class="wm-w">' + it.word + '</div>'
        : '<img src="assets/images/wissen/' + it.id + '.jpg" alt="" loading="lazy" style="object-position:' + (it.pos || '50% 50%') + '">';
      return '<a class="wm-c" href="' + t.u + '"><div class="wm-m">' + media + '</div><div class="wm-b"><span class="wm-t">' + c + '</span><span class="wm-n">' + t.t + '</span></div></a>';
    }).join('');
    box.innerHTML = '<h2 class="wm-h">' + (en ? 'Keep reading' : 'Weiterlesen') + '</h2><div class="wm-g">' + cards + '</div>' +
      '<a class="wm-all" href="wissen.html">' + (en ? 'All guides →' : 'Alle Beiträge →') + '</a>';
  }

  function mount() {
    var anchor = document.querySelector('.article-cta');
    var body = document.querySelector('.article-body');
    render();
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(box, anchor);
    else if (body) body.appendChild(box);
    new MutationObserver(render).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
