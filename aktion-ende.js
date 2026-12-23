// Hinweisleiste für abgelaufene Aktionsbeiträge (noindex). Sprache folgt Dateiname bzw. body.en.
(function () {
  var en = /-en\.html$/.test(location.pathname);
  function mount() {
    var css = document.createElement('style');
    css.textContent =
      '.ae{position:fixed;left:50%;bottom:1rem;transform:translateX(-50%);z-index:400;max-width:calc(100vw - 1.5rem);display:flex;align-items:center;gap:.9rem;flex-wrap:wrap;justify-content:center;' +
      'background:#1e3d3a;color:#f5f0e8;border-radius:18px;padding:.75rem 1.1rem;box-shadow:0 14px 40px -12px rgba(30,61,58,.55);font-family:"DM Sans",sans-serif;font-size:.82rem;line-height:1.4}' +
      '.ae b{font-weight:600}.ae a{background:#d4efe6;color:#1e3d3a;text-decoration:none;font-weight:600;font-size:.78rem;border-radius:100px;padding:.45rem 1rem;white-space:nowrap}' +
      '.ae a:hover{background:#fff}.ae a:focus-visible{outline:2px solid #9b8fd4;outline-offset:2px}';
    document.head.appendChild(css);
    var bar = document.createElement('div');
    bar.className = 'ae'; bar.setAttribute('role', 'note');
    bar.innerHTML = '<span><b>' + (en ? 'This offer has ended.' : 'Diese Aktion ist beendet.') + '</b> ' +
      (en ? 'Current offers are on the home page.' : 'Aktuelle Angebote findest du auf der Startseite.') + '</span>' +
      '<a href="index.html">' + (en ? 'To the home page' : 'Zur Startseite') + '</a>';
    document.body.appendChild(bar);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
