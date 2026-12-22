/* Teilnehmerbereich. Die Daten stehen in portal-daten.js; ein Konto-Dienst ist noch nicht angeschlossen,
   deshalb öffnet die Anmeldung den Bereich mit Beispieldaten. */
(function () {
  'use strict';
  var D = window.DEVUNOX_PORTAL;
  if (!D) return;
  var KEY = 'devunox-portal';
  var mem = null;
  var SVG = 'http://www.w3.org/2000/svg';
  var $ = function (id) { return document.getElementById(id); };

  function load() { try { var s = sessionStorage.getItem(KEY); if (s) return JSON.parse(s); } catch (e) {} return mem; }
  function save(v) { mem = v; try { if (v) sessionStorage.setItem(KEY, JSON.stringify(v)); else sessionStorage.removeItem(KEY); } catch (e) {} }

  function el(tag, attrs, kids) {
    var n = document.createElement(tag), k;
    for (k in (attrs || {})) {
      if (attrs[k] == null || attrs[k] === false) continue;
      if (k === 'class') n.className = attrs[k]; else if (k === 'text') n.textContent = attrs[k]; else n.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (c) { if (c != null && c !== false) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }
  function icon(name, cls) {
    var s = document.createElementNS(SVG, 'svg'), u = document.createElementNS(SVG, 'use');
    s.setAttribute('class', 'ic' + (cls ? ' ' + cls : '')); s.setAttribute('aria-hidden', 'true');
    u.setAttribute('href', '#pi-' + name); s.appendChild(u); return s;
  }
  function chip(text, kind, ic) { return el('span', { class: 'chip' + (kind ? ' chip--' + kind : '') }, [ic ? icon(ic) : null, text]); }

  // ---------- Termine: Der Beispielkurs läuft immer in seiner dritten Woche ----------
  var fLong = new Intl.DateTimeFormat('de-DE', { weekday: 'long', day: 'numeric', month: 'long' });
  var fShort = new Intl.DateTimeFormat('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit' });
  var fDate = new Intl.DateTimeFormat('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' });
  var now = new Date();
  var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  var start = new Date(today); start.setDate(start.getDate() - ((start.getDay() + 6) % 7) - 14);
  var days = [];
  D.bausteine.forEach(function (b) {
    b.first = days.length;
    b.wochen.forEach(function (w, wi) { w.first = days.length; w.tage.forEach(function (t) { days.push({ b: b, w: w, wi: wi, t: t }); }); });
    b.last = days.length - 1;
  });
  days.forEach(function (x, i) {
    x.n = i + 1;
    x.date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + Math.floor(i / 5) * 7 + (i % 5));
  });
  var todayIdx = -1, nextIdx = days.length;
  days.forEach(function (x, i) { if (+x.date === +today) todayIdx = i; });
  for (var i = 0; i < days.length; i++) { if (days[i].date >= today) { nextIdx = i; break; } }
  var cur = days[Math.min(nextIdx, days.length - 1)];
  function state(i) { return i === todayIdx ? 'today' : (days[i].date < today ? 'done' : 'plan'); }
  function bLabel(b) { return 'Baustein ' + b.nr + ': ' + b.kurz; }

  var events = [];
  D.bausteine.forEach(function (b) {
    if (b.tage === 20) for (var w = 0; w < 3; w++) events.push({ b: b, key: b.id + ':w' + (w + 1), day: days[b.first + w * 5 + 4], name: 'Kurztest und Systemübung, Woche ' + (w + 1), info: '15 Fragen in 20 Minuten, danach eine Fallaufgabe im SAP-System' });
    events.push({ b: b, key: b.id + ':abschluss', day: days[b.last], final: true, name: 'Abschlussprüfung', info: b.tage === 20 ? 'Theorie 60 Minuten, Praxis 120 Minuten im SAP-System' : 'Theorie und Praxis am letzten Tag des Bausteins' });
  });
  events.sort(function (a, b) { return a.day.date - b.day.date; });
  function result(ev) {
    if (ev.day.date >= today) return null;
    var r = D.ergebnisse[ev.key];
    return r ? r.map(function (x) { return x[0] + ' ' + x[1] + ' %'; }).join(' · ') : '';
  }

  function docState(d) {
    if (!d.datei) return { kind: 'missing' };
    if (d.woche != null) {
      var b = D.bausteine.filter(function (x) { return x.id === d.baustein; })[0];
      var first = days[b.wochen[d.woche].first];
      if (first.date > today) return { kind: 'wait', date: first.date };
    }
    return { kind: 'ok' };
  }
  function docRow(d) {
    var st = docState(d), b = D.bausteine.filter(function (x) { return x.id === d.baustein; })[0];
    var meta = d.art + (b ? ' · Baustein ' + b.nr : ' · alle Bausteine') + (d.umfang && st.kind === 'ok' ? ' · PDF, ' + d.umfang : '');
    var act = st.kind === 'ok'
      ? el('a', { class: 'p-btn p-btn--ghost', href: d.datei, target: '_blank', rel: 'noopener' }, [icon('download'), 'PDF öffnen', el('span', { class: 'sr', text: ': ' + d.titel })])
      : st.kind === 'wait' ? chip('Ab ' + fShort.format(st.date), 'wait', 'clock') : chip('Noch nicht hochgeladen');
    return el('li', { class: st.kind === 'missing' ? 'is-missing' : '' }, [el('span', { class: 'ficon' }, [icon('file')]), el('div', {}, [el('strong', { text: d.titel }), el('small', { text: meta })]), act]);
  }

  // ---------- Ansichten ----------
  var VIEWS = { uebersicht: 'Übersicht', kursplan: 'Kursplan', unterlagen: 'Unterlagen', pruefungen: 'Prüfungen', zugang: 'Zugang und Hilfe' };
  function head(title, text) { return el('header', {}, [el('h2', { tabindex: '-1', text: title }), text ? el('p', { text: text }) : null]); }
  function card(cls, kids) { return el('section', { class: 'card' + (cls ? ' ' + cls : '') }, kids); }

  function vUebersicht() {
    var done = days.filter(function (x) { return x.date < today; }).length;
    var pct = Math.round(done / days.length * 100);
    var todayCard = todayIdx < 0 && nextIdx >= days.length
      ? card('card--wide today', [el('div', { class: 'kicker' }, [icon('check'), 'Kurs abgeschlossen']), el('h3', { text: 'Alle Kurstage sind absolviert' })])
      : card('card--wide today', [
        el('div', { class: 'kicker' }, [icon('cal'), (todayIdx >= 0 ? 'Heute, ' : 'Nächster Kurstag: ') + fLong.format(cur.date)]),
        el('h3', { text: cur.t.t }),
        el('div', { class: 'meta num' }, [el('span', {}, [icon('layers'), 'Tag ' + cur.n + ' von ' + days.length]), el('span', {}, [icon('book'), bLabel(cur.b)]), el('span', {}, [icon('clock'), D.zeitKurz])]),
        el('p', { text: cur.t.inh + '.' }),
        el('div', { class: 'sys' }, [el('b', { text: 'Im System: ' }), cur.t.ueb + '.']),
        el('div', { class: 'actions' }, [el('a', { class: 'p-btn', href: '#kursplan/' + cur.b.id }, ['Zum Kursplan']), el('a', { class: 'p-btn p-btn--ghost', href: '#unterlagen/' + cur.b.id }, ['Unterlagen zum Baustein'])])
      ]);
    var bars = el('ul', { class: 'bars' }, D.bausteine.map(function (b) {
      var d = 0; for (var i = b.first; i <= b.last; i++) if (days[i].date < today) d++;
      var bar = el('i', {}); bar.style.transform = 'scaleX(' + (d / b.tage) + ')';
      return el('li', {}, [el('span', { text: bLabel(b) }), el('small', { class: 'num', text: d + ' von ' + b.tage + ' Tagen' }), el('span', { class: 'bar' }, [bar])]);
    }));
    var upcoming = events.filter(function (e) { return e.day.date >= today; }).slice(0, 3);
    var latest = D.dokumente.filter(function (d) { return docState(d).kind === 'ok' && d.baustein === cur.b.id; }).slice(-3).reverse();
    return [
      head('Willkommen im Teilnehmerbereich', D.kurs.titel + ' · ' + D.kurs.umfang),
      el('div', { class: 'grid' }, [
        todayCard,
        card('card--narrow', [el('h3', { text: 'Ihr Fortschritt' }), el('div', { class: 'big num' }, [pct + ' %', el('small', { text: done + ' von ' + days.length + ' Kurstagen' })]), bars]),
        card('', [el('h3', { text: 'Nächste Prüfungen' }), upcoming.length ? el('ul', { class: 'list' }, upcoming.map(function (e) {
          return el('li', {}, [el('div', {}, [el('strong', { text: e.name }), el('small', { text: bLabel(e.b) })]), chip(fShort.format(e.day.date), +e.day.date === +today ? 'now' : '')]);
        })) : el('p', { text: 'Es stehen keine Prüfungen mehr an.' }), el('div', { class: 'actions' }, [el('a', { class: 'p-btn p-btn--ghost', href: '#pruefungen' }, ['Alle Prüfungen'])])]),
        card('', [el('h3', { text: 'Aktuelle Unterlagen' }), latest.length ? el('ul', { class: 'list' }, latest.map(function (d) {
          return el('li', {}, [el('div', {}, [el('strong', { text: d.titel }), el('small', { text: d.art + (d.umfang ? ' · PDF, ' + d.umfang : '') })]), el('a', { class: 'p-btn p-btn--ghost', href: d.datei, target: '_blank', rel: 'noopener' }, ['Öffnen', el('span', { class: 'sr', text: ': ' + d.titel })])]);
        })) : el('p', { text: 'Für diesen Baustein sind noch keine Unterlagen freigeschaltet.' }), el('div', { class: 'actions' }, [el('a', { class: 'p-btn p-btn--ghost', href: '#unterlagen' }, ['Alle Unterlagen'])])]),
        card('card--full', [el('h3', { text: 'Ablauf eines Kurstags' }), el('table', { class: 'times num' }, [el('tbody', {}, D.tagesablauf.map(function (r) {
          return el('tr', { class: r[2] ? '' : 'pause' }, [el('th', { scope: 'row', text: r[0] }), el('td', { text: r[1] })]);
        }))])])
      ])
    ];
  }

  function vKursplan(param) {
    var b = D.bausteine.filter(function (x) { return x.id === param; })[0] || cur.b;
    var tabs = el('nav', { class: 'tabs', 'aria-label': 'Baustein wählen' }, D.bausteine.map(function (x) {
      return el('a', { href: '#kursplan/' + x.id, 'aria-current': x === b ? 'true' : null, text: 'Baustein ' + x.nr + ': ' + x.kurz });
    }));
    var weeks = b.wochen.map(function (w, wi) {
      var open = b === cur.b ? wi === cur.wi : wi === 0;
      var last = days[w.first + w.tage.length - 1];
      var det = el('details', { class: 'week' }, [
        el('summary', {}, [el('span', {}, [w.titel, el('small', { class: 'num', text: fDate.format(days[w.first].date) + ' bis ' + fDate.format(last.date) + ' · ' + w.tage.length * 8 + ' Unterrichtseinheiten' })]), icon('chev', 'chev')]),
        el('ul', { class: 'days' }, w.tage.map(function (t, ti) {
          var i = w.first + ti, s = state(i);
          return el('li', { class: s === 'today' ? 'is-today' : '' }, [
            el('span', { class: 'when num' }, [fShort.format(days[i].date), el('small', { text: 'Tag ' + days[i].n })]),
            el('div', {}, [el('h4', { text: t.t }), el('p', { text: t.inh + '.' }), el('p', {}, [el('b', { text: 'Im System: ' }), t.ueb + '.'])]),
            s === 'done' ? chip('Erledigt', 'ok', 'check') : s === 'today' ? chip('Heute', 'now') : chip('Geplant')
          ]);
        }))
      ]);
      det.open = open; return det;
    });
    return [head('Kursplan', 'Alle Kurstage Ihrer Bausteine mit Thema, Inhalten und der Übung im SAP-System. Unterricht: ' + D.zeit + '.'), tabs].concat(weeks);
  }

  function vUnterlagen(param) {
    var b = D.bausteine.filter(function (x) { return x.id === param; })[0];
    var tabs = el('nav', { class: 'tabs', 'aria-label': 'Unterlagen filtern' }, [el('a', { href: '#unterlagen', 'aria-current': b ? null : 'true', text: 'Alle' })].concat(D.bausteine.map(function (x) {
      return el('a', { href: '#unterlagen/' + x.id, 'aria-current': x === b ? 'true' : null, text: 'Baustein ' + x.nr + ': ' + x.kurz });
    })));
    var rows = D.dokumente.filter(function (d) { return !b || d.baustein === b.id || !d.baustein; });
    return [head('Unterlagen', 'Lehrpläne, Foliensätze, Skripte und Übungshefte als PDF. Foliensätze werden zum Beginn der jeweiligen Kurswoche freigeschaltet.'), tabs,
      rows.length ? el('ul', { class: 'docs' }, rows.map(docRow)) : el('p', { class: 'empty', text: 'Für diese Auswahl sind noch keine Unterlagen hinterlegt.' })];
  }

  function vPruefungen() {
    var list = el('ul', { class: 'list' }, events.map(function (e) {
      var r = result(e);
      return el('li', {}, [el('div', {}, [el('strong', { text: e.name }), el('small', { text: bLabel(e.b) + ' · ' + e.info })]),
        r === null ? chip(fShort.format(e.day.date), +e.day.date === +today ? 'now' : '') : r ? chip(r, 'ok', 'check') : chip('Ergebnis folgt', 'wait')]);
    }));
    var certs = el('ul', { class: 'list' }, D.bausteine.map(function (b) {
      var fin = days[b.last].date < today;
      return el('li', {}, [el('div', {}, [el('strong', { text: bLabel(b) }), el('small', { text: fin ? 'Teilnahmebescheinigung und Zertifikat werden hier bereitgestellt' : 'Verfügbar nach Abschluss des Bausteins am ' + fDate.format(days[b.last].date) })]), fin ? chip('Abgeschlossen', 'ok', 'check') : chip('Offen')]);
    }));
    return [head('Prüfungen', 'Lernstandskontrollen, Abschlussprüfungen und Ihre Bescheinigungen.'), el('div', { class: 'grid' }, [
      card('card--full', [el('h3', { text: 'Termine und Ergebnisse' }), list]),
      card('', [el('h3', { text: 'So wird bewertet' }), el('ul', { class: 'ticks' }, D.regeln.map(function (t) { return el('li', {}, [icon('check'), t]); }))]),
      card('', [el('h3', { text: 'Bescheinigungen' }), certs])
    ])];
  }

  function kv(rows) { return el('dl', { class: 'kv' }, rows.map(function (r) { return el('div', {}, [el('dt', { text: r[0] }), el('dd', { text: r[1] })]); })); }
  function vZugang() {
    var s = load() || {};
    return [head('Zugang und Hilfe', 'Ihr SAP-Schulungssystem, das virtuelle Klassenzimmer und Ihre Ansprechpartner.'), el('div', { class: 'grid' }, [
      card('', [el('h3', { text: 'SAP-Schulungssystem' }), kv(D.zugang.sap)]),
      card('', [el('h3', { text: 'Virtuelles Klassenzimmer' }), kv(D.zugang.klassenzimmer)]),
      card('', [el('h3', { text: 'Technik für die Teilnahme' }), el('ul', { class: 'ticks' }, D.technik.map(function (t) { return el('li', {}, [icon('check'), t]); }))]),
      card('', [el('h3', { text: 'Ansprechpartner' }), el('ul', { class: 'list' }, D.hilfe.map(function (h) { return el('li', {}, [el('div', {}, [el('strong', { text: h[0] }), el('small', { text: h[1] })])]); })),
        el('div', { class: 'actions' }, [el('a', { class: 'p-btn p-btn--ghost', href: 'mailto:' + D.kontakt.mail }, [icon('mail'), D.kontakt.mail]), el('a', { class: 'p-btn p-btn--ghost', href: 'tel:' + D.kontakt.tel.replace(/\s/g, '') }, [icon('phone'), D.kontakt.tel])])]),
      card('card--full', [el('h3', { text: 'Ihr Konto' }), kv([['Angemeldet als', s.mail || ''], ['Kurs', D.kurs.titel], ['Passwort ändern', 'verfügbar, sobald die Benutzerkonten angeschlossen sind']])])
    ])];
  }
  var RENDER = { uebersicht: vUebersicht, kursplan: vKursplan, unterlagen: vUnterlagen, pruefungen: vPruefungen, zugang: vZugang };

  // ---------- Steuerung ----------
  var login = $('login'), app = $('app'), view = $('ansicht'), form = $('anmeldung');
  function route(focus) {
    var parts = location.hash.replace(/^#\/?/, '').split('/'), name = RENDER[parts[0]] ? parts[0] : 'uebersicht';
    view.textContent = '';
    RENDER[name](parts[1]).forEach(function (n) { view.appendChild(n); });
    $('titel').textContent = VIEWS[name];
    document.title = VIEWS[name] + ' | Teilnehmerbereich Devunox';
    document.querySelectorAll('[data-nav]').forEach(function (a) { if (a.dataset.nav === name) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (focus) { window.scrollTo(0, 0); var h = view.querySelector('h2'); if (h) h.focus({ preventScroll: true }); }
  }
  function show(entering) {
    var s = load();
    login.hidden = !!s; app.hidden = !s;
    if (!s) { document.title = 'Teilnehmerbereich: Login für SAP-Schulungen | Devunox'; return; }
    $('wer').textContent = s.mail;
    if (entering) { app.classList.add('is-entering'); setTimeout(function () { app.classList.remove('is-entering'); }, 500); }
    route(entering);
  }
  window.addEventListener('hashchange', function () { if (load()) route(true); });

  function fail(input, msg) {
    var e = $(input.id + '-fehler');
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    e.textContent = msg || ''; e.hidden = !msg;
    return !msg;
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var mail = $('p-mail'), pw = $('p-pw');
    var okMail = fail(mail, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail.value.trim()) ? '' : 'Bitte geben Sie Ihre E-Mail-Adresse ein, zum Beispiel name@firma.de.');
    var okPw = fail(pw, pw.value ? '' : 'Bitte geben Sie Ihr Passwort ein.');
    if (!okMail) { mail.focus(); return; }
    if (!okPw) { pw.focus(); return; }
    save({ mail: mail.value.trim() });
    pw.value = '';
    show(true);
  });
  $('pw-zeigen').addEventListener('click', function () {
    var pw = $('p-pw'), on = pw.type === 'password';
    pw.type = on ? 'text' : 'password';
    this.setAttribute('aria-pressed', on ? 'true' : 'false');
    this.textContent = on ? 'Verbergen' : 'Anzeigen';
  });
  $('abmelden').addEventListener('click', function () {
    save(null);
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    show(false);
    $('p-mail').focus();
  });
  show(false);
})();
