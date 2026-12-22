(function () {
  var header = document.getElementById('kopf');
  var toggle = document.getElementById('menue-knopf');
  var menu = document.getElementById('menue');
  var form = document.getElementById('anfrage');
  var MAIL = 'yigit@devunox-consulting.com';
  var MODS = [['grundlagen', 'Grundlagen'], ['mm', 'MM'], ['sd', 'SD'], ['pp', 'PP'], ['qm', 'QM'], ['fallstudie', 'Fallstudie']];
  var KEY = 'devunox-anfrage';

  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  toggle.addEventListener('click', function () { setMenu(!menu.classList.contains('is-open')); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  // Links mit data-modul / data-form füllen das Anfrageformular vor,
  // auf der Startseite sofort, von einer Kursseite aus nach dem Wechsel.
  function prefill(wish) {
    if (!form || !wish) return;
    var box = wish.modul && document.getElementById('f-' + wish.modul);
    if (box && !box.checked) box.click();
    var sel = document.getElementById('f-form');
    if (wish.form && sel) {
      sel.value = wish.form;
      sel.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }
  document.querySelectorAll('[data-modul],[data-form]').forEach(function (link) {
    link.addEventListener('click', function () {
      var wish = { modul: link.dataset.modul || '', form: link.dataset.form || '' };
      if (form) { prefill(wish); return; }
      try { sessionStorage.setItem(KEY, JSON.stringify(wish)); } catch (err) {}
    });
  });
  if (!form) return;
  try {
    var saved = sessionStorage.getItem(KEY);
    if (saved) { sessionStorage.removeItem(KEY); prefill(JSON.parse(saved)); }
  } catch (err) {}

  var status = document.getElementById('status');
  function val(id) { return document.getElementById(id).value.trim(); }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var chosen = MODS.filter(function (m) { return document.getElementById('f-' + m[0]).checked; }).map(function (m) { return m[1]; });
    var sel = document.getElementById('f-form');
    var lines = ['Name: ' + val('f-name'), 'E-Mail: ' + val('f-mail')];
    if (val('f-tel')) lines.push('Telefon: ' + val('f-tel'));
    if (val('f-firma')) lines.push('Unternehmen: ' + val('f-firma'));
    if (sel.value) lines.push('Schulungsform: ' + sel.options[sel.selectedIndex].text);
    lines.push('Bausteine: ' + (chosen.length ? chosen.join(', ') : 'noch offen'));
    if (val('f-termin')) lines.push('Wunschtermin: ' + val('f-termin'));
    if (val('f-text')) lines.push('', val('f-text'));
    var subject = 'Anfrage SAP-Weiterbildung' + (chosen.length ? ': ' + chosen.join(', ') : '');
    var url = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
    status.textContent = 'Ihr E-Mail-Programm sollte sich jetzt mit der Anfrage öffnen. Falls nicht, schreiben Sie uns bitte direkt an ' + MAIL + '.';
    try { window.location.href = url; } catch (err) {}
  });
})();
