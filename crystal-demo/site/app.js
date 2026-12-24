/* ESCAPE clickable demo. All of Crystal's data lives in data.json. */
(function () {
  'use strict';

  var D = null;
  var state = {
    option: 1,
    screen: 'home',
    selectedCat: 'taxes',
    added: {},
    partsOpen: false
  };

  var STATUS_FILL = { onTrack: 80, partly: 60, needsWork: 20 };
  var GAP_STATUS = { onPlan: 'onTrack', bitOff: 'partly', farOff: 'needsWork' };

  var app = document.getElementById('app');
  var guide = document.getElementById('guide');
  var strip = document.getElementById('menu-strip');
  var toast = document.getElementById('toast');

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function icon(name, cls) {
    return '<svg class="ic ' + (cls || '') + '" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
  }
  function sIcon(status, cls) {
    return '<svg class="sic s-' + status + ' ' + (cls || '') + '" aria-hidden="true"><use href="#s-' + status + '"/></svg>';
  }
  function cat(id) { return D.categories[id]; }

  // Fading bar + icon + words
  function statusBar(status) {
    return '<span class="status st-' + status + '">' +
      '<span class="sbar" style="--p:' + STATUS_FILL[status] + '%" aria-hidden="true"></span>' +
      '<span class="sword">' + sIcon(status) + esc(D.statusLabels[status]) + '</span>' +
      '</span>';
  }
  // Pill: icon + words
  function statusPill(status, text) {
    return '<span class="pill pill-' + status + '">' + sIcon(status) + esc(text || D.statusLabels[status]) + '</span>';
  }
  function gapPill(gap) {
    return statusPill(GAP_STATUS[gap], D.gapLabels[gap]);
  }

  /* ---------- shared pieces ---------- */
  function topBar() {
    return '<header class="topbar">' +
      '<button class="wordmark" data-action="home" aria-label="ESCAPE, home"><span class="dot"></span>ESCAPE</button>' +
      '<div class="topbar-right">' +
        '<button class="btn btn-primary buying" data-action="guide">' + icon('card') + 'Buying something?</button>' +
        '<button class="avatar" data-action="later" aria-label="Profile">' + esc(D.person.initials) + '</button>' +
      '</div>' +
    '</header>';
  }

  function reminder() {
    return '<div class="reminder">' + icon('bell', 'bell') +
      '<div><span class="eyebrow">Reminder</span><p>' + esc(D.reminder) + '</p></div></div>';
  }

  function itemCard(it) {
    var isTask = it.type === 'task';
    return '<button class="item ' + (isTask ? 'item-task' : 'item-decision') + '" data-action="later">' +
      '<span class="item-icon">' + icon(isTask ? 'task' : 'question') + '</span>' +
      '<span class="item-body">' +
        '<span class="eyebrow">' + (isTask ? 'Task' : 'Decision') + '</span>' +
        '<span class="item-title">' + esc(it.title) + '</span>' +
        '<span class="item-reason">' + esc(it.reason) + '</span>' +
      '</span>' + icon('chev-r', 'chev') +
    '</button>';
  }

  function catRow(id, opts) {
    var c = cat(id);
    var action = id === 'saveInvest' ? 'data-action="go" data-to="saveInvest"' : 'data-action="later"';
    return '<button class="cat-row' + (opts && opts.cls ? ' ' + opts.cls : '') + '" ' + action + '>' +
      '<span class="cat-icon">' + icon(c.icon) + '</span>' +
      '<span class="cat-main"><span class="cat-name">' + esc(c.name) + '</span>' + statusBar(c.status) + '</span>' +
      icon('chev-r', 'chev') +
    '</button>';
  }

  function nextStepCard(key, ns) {
    var added = !!state.added[key];
    return '<section class="card todo-card">' +
      '<span class="todo-icon">' + icon('swap') + '</span>' +
      '<div class="todo-text"><span class="eyebrow">What to do next</span>' +
        '<p class="todo-title">' + esc(ns.title) + '</p>' +
        '<p class="todo-detail">' + esc(ns.detail) + '</p></div>' +
      '<button class="btn ' + (added ? 'btn-added' : 'btn-primary') + ' todo-btn" data-action="add" data-key="' + key + '"' +
        (added ? ' aria-disabled="true"' : '') + '>' +
        (added ? icon('check') + 'Added' : icon('plus') + 'Add to my to-dos') +
      '</button>' +
    '</section>';
  }

  function pageHeader(title, status) {
    return '<div class="page-head">' +
      '<button class="back" data-action="back" aria-label="Back">' + icon('arrow-l') + '</button>' +
      '<h1>' + esc(title) + '</h1>' + (status ? statusPill(status) : '') +
    '</div>';
  }

  /* ---------- option 1 ---------- */
  function home1() {
    var o = D.option1;
    var jobs = o.jobs.map(function (j) {
      var action = j.id === 'make' ? 'data-action="go" data-to="makeMoney"' : 'data-action="later"';
      return '<section class="card job">' +
        '<span class="job-icon">' + icon(j.icon) + '</span>' +
        '<h3 class="job-title">' + esc(j.title) + '</h3>' +
        '<p class="job-sentence">' + esc(j.sentence) + '</p>' +
        '<div class="cat-box">' + j.categories.map(function (id) { return catRow(id); }).join('') + '</div>' +
        '<ul class="checks">' +
          j.working.map(function (w) {
            return '<li>' + sIcon('onTrack') + '<span><span class="sr-only">Working: </span>' + esc(w) + '</span></li>';
          }).join('') +
          j.notYet.map(function (w) {
            return '<li>' + sIcon('open') + '<span><span class="sr-only">Not there yet: </span>' + esc(w) + '</span></li>';
          }).join('') +
        '</ul>' +
        '<div class="job-bottom">' +
          '<div class="next-step"><span class="eyebrow">Top next step</span>' +
            '<p class="ns-title">' + esc(j.nextStep) + '</p><p class="ns-reason">' + esc(j.reason) + '</p></div>' +
          '<button class="btn btn-outline" ' + action + '>' + esc(j.button) + icon('arrow-r') + '</button>' +
        '</div>' +
      '</section>';
    }).join('');

    return topBar() +
      '<div class="grid-top">' +
        '<section class="card ready">' +
          '<h2 class="card-title">' + esc(o.readyTitle) + '</h2>' +
          '<div class="items">' + o.decisions.map(function (d) { return itemCard({ type: 'decision', title: d.title, reason: d.reason }); }).join('') + '</div>' +
        '</section>' +
        '<div class="right-col">' +
          '<section class="navy">' +
            '<span class="eyebrow">' + esc(o.strategyTitle) + '</span>' +
            '<p class="navy-strategy">' + esc(D.strategy) + '</p>' +
            '<div class="navy-labels">' + o.strategyLabels.map(function (l) {
              return '<span class="navy-label">' + icon(l.icon) + esc(l.label) + '</span>';
            }).join('') + '</div>' +
          '</section>' +
          reminder() +
        '</div>' +
      '</div>' +
      '<h2 class="section-title">' + esc(o.jobsTitle) + '</h2>' +
      '<div class="jobs">' + jobs + '</div>';
  }

  /* ---------- option 2 ---------- */
  function home2() {
    var o = D.option2;
    var sel = state.selectedCat;
    var c = cat(sel);
    var det = o.details[sel];
    var stateIcon = { done: 'onTrack', partial: 'partly', notStarted: 'open' };

    var list = D.categoryOrder.map(function (id) {
      var cc = cat(id);
      var on = id === sel;
      return '<button class="cat-pick' + (on ? ' on' : '') + '" data-action="selectCat" data-cat="' + id + '" aria-pressed="' + on + '">' +
        '<span class="cat-icon">' + icon(cc.icon) + '</span>' +
        '<span class="cat-main"><span class="cat-name">' + esc(cc.name) + '</span>' + statusBar(cc.status) + '</span>' +
        icon('chev-r', 'chev') +
      '</button>';
    }).join('');

    var openAction = sel === 'saveInvest' ? 'data-action="go" data-to="saveInvest"' : 'data-action="later"';
    var detail =
      '<div class="detail-head">' +
        '<span class="cat-icon lg">' + icon(c.icon) + '</span>' +
        '<div class="detail-name"><h3>' + esc(c.name) + '</h3>' + statusPill(c.status) + '</div>' +
        '<button class="btn btn-primary detail-open" ' + openAction + '>Open ' + esc(c.name) + icon('arrow-r') + '</button>' +
      '</div>' +
      '<span class="label">Strategy</span>' +
      '<p class="detail-strategy">' + esc(det.strategy) + '</p>' +
      '<span class="label">2027 plan</span>' +
      '<ul class="plan-items">' + det.plan.map(function (p) {
        return '<li class="plan-item">' + sIcon(stateIcon[p.state]) +
          '<span class="pi-text">' + esc(p.text) + '</span>' +
          '<span class="pi-state">' + esc(p.stateLabel) + '</span></li>';
      }).join('') + '</ul>';

    var opp = cat(o.opportunity);
    return topBar() +
      '<div class="grid-top">' +
        '<section class="card ready">' +
          '<h2 class="card-title">' + esc(o.nextTitle) + '</h2>' +
          '<div class="items">' + o.items.map(itemCard).join('') + '</div>' +
        '</section>' +
        '<div class="right-col">' +
          '<section class="navy navy-plan">' +
            '<h2 class="navy-title">' + esc(o.planTitle) + '</h2>' +
            '<div class="navy-opp">' +
              '<span class="navy-opp-icon">' + icon(opp.icon) + '</span>' +
              '<div><span class="eyebrow">' + esc(o.opportunityLabel) + '</span>' +
              '<p class="navy-opp-name">' + esc(opp.name) + '</p></div>' +
            '</div>' +
          '</section>' +
          reminder() +
        '</div>' +
      '</div>' +
      '<section class="card wide">' +
        '<div class="wide-head"><span class="eyebrow eb-blue">' + esc(o.strategyLabel) + '</span>' +
          '<p class="wide-strategy">' + esc(D.strategy) + '</p></div>' +
        '<div class="wide-body">' +
          '<div class="cat-list">' + list + '</div>' +
          '<div class="cat-detail">' + detail + '</div>' +
        '</div>' +
      '</section>';
  }

  /* ---------- Save & Invest ---------- */
  function mixBar(key) {
    return '<div class="mix-bar">' + D.saveInvest.mix.map(function (m) {
      var v = m[key];
      var dark = ['#1A6A9F', '#002252', '#5B4E9B'].indexOf(m.color.toUpperCase()) > -1;
      return '<span class="seg' + (dark ? ' seg-dark' : '') + '" style="flex:' + v + ' 1 0;background:' + m.color + '" title="' + esc(m.name) + ' ' + v + '%">' +
        '<span class="seg-label">' + v + '%</span></span>';
    }).join('') + '</div>';
  }

  function saveInvest() {
    var s = D.saveInvest;
    var boxes = s.boxes.map(function (b) {
      return '<div class="inner box">' +
        '<span class="box-label">' + esc(b.label) + '</span>' +
        '<p class="box-value"><strong>' + esc(b.today) + '</strong> today</p>' +
        '<p class="box-plan">Plan ' + esc(b.plan) + '</p>' +
        gapPill(b.gap) +
      '</div>';
    }).join('');

    var legend = s.mix.map(function (m) {
      return '<span class="legend-item"><span class="swatch" style="background:' + m.color + '"></span>' + esc(m.name) + '</span>';
    }).join('');

    var parts = '<table class="parts-table"><thead><tr>' +
      s.partsColumns.map(function (c, i) { return '<th scope="col"' + (i === 3 ? ' class="sr-col"><span class="sr-only">How close</span>' : '>' + esc(c)) + '</th>'; }).join('') +
      '</tr></thead><tbody>' +
      s.parts.map(function (p) {
        return '<tr><td class="pt-name">' + esc(p.name) + '</td><td>' + esc(p.today) + '</td><td>' + esc(p.plan) + '</td><td>' + gapPill(p.gap) + '</td></tr>';
      }).join('') + '</tbody></table>';

    return topBar() + pageHeader(s.title, cat(s.category).status) +
      '<section class="card plan-card">' +
        '<span class="eyebrow eb-purple">' + esc(s.planLabel) + '</span>' +
        '<p class="plan-sentence">' + esc(s.planSentence) + '</p>' +
        '<div class="boxes">' + boxes + '</div>' +
        '<h3 class="mix-title">' + esc(s.mixTitle) + '</h3>' +
        '<div class="mix">' +
          '<span class="mix-label">' + esc(s.mixTodayLabel) + '</span>' + mixBar('today') +
          '<span class="mix-label">' + esc(s.mixPlanLabel) + '</span>' + mixBar('plan') +
        '</div>' +
        '<div class="legend">' + legend + '</div>' +
      '</section>' +
      nextStepCard('saveInvest', s.nextStep) +
      '<section class="card parts' + (state.partsOpen ? ' open' : '') + '">' +
        '<button class="parts-toggle" data-action="toggleParts" aria-expanded="' + state.partsOpen + '" aria-controls="parts-body">' +
          '<span class="parts-icon">' + icon('list') + '</span><span class="parts-title">' + esc(s.partsTitle) + '</span>' + icon('chev-d', 'chev') +
        '</button>' +
        '<div id="parts-body" class="parts-body"' + (state.partsOpen ? '' : ' hidden') + '>' + parts + '</div>' +
      '</section>';
  }

  /* ---------- Make Money ---------- */
  function makeMoney() {
    var m = D.makeMoney;
    var labelCls = { good: 'pill-onTrack', empty: 'pill-neutral', idea: 'pill-idea' };
    var labelIcon = { good: sIcon('onTrack'), empty: sIcon('open'), idea: icon('bulb') };
    var rows = m.accounts.map(function (a, i) {
      return '<div class="acct' + (a.monthly === 0 ? ' acct-empty' : '') + '" data-i="' + i + '">' +
        '<div class="acct-main"><span class="acct-name">' + esc(a.name) + '</span>' +
          '<p class="acct-amt"><strong>' + esc(a.today) + '</strong>/mo</p>' +
          '<p class="acct-plan">Plan ' + esc(a.plan) + '</p></div>' +
        '<div class="acct-inside">' + (a.inside ? '<span class="muted">Inside:</span> ' + esc(a.inside) : '') + '</div>' +
        '<div class="acct-label"><span class="pill ' + labelCls[a.labelType] + '">' + labelIcon[a.labelType] + esc(a.label) + '</span></div>' +
      '</div>';
    }).join('');

    var links = m.links.map(function (id) { return catRow(id, { cls: 'link-row' }); }).join('');

    return topBar() + pageHeader(m.title) +
      '<p class="lead">' + esc(m.sentence) + '</p>' +
      '<section class="card flow-card">' +
        '<div class="flow-head"><h3>' + esc(m.flowTitle) + '</h3>' +
          '<div class="flow-key">' +
            '<span><span class="key-thick"></span>' + esc(m.keyThick) + '</span>' +
            '<span><span class="key-dot"></span>' + esc(m.keyDotted) + '</span>' +
          '</div></div>' +
        '<div class="flow" id="flow">' +
          '<svg class="flow-lines" id="flow-lines" aria-hidden="true"></svg>' +
          '<div class="flow-src" id="flow-src">' +
            '<span class="src-icon">' + icon('in') + '</span>' +
            '<p class="src-amt">' + esc(m.sourceAmount) + '</p>' +
            '<p class="src-label">' + esc(m.sourceLabel) + '</p>' +
          '</div>' +
          '<div class="flow-gap"></div>' +
          '<div class="flow-rows" id="flow-rows">' + rows + '</div>' +
        '</div>' +
      '</section>' +
      nextStepCard('makeMoney', m.nextStep) +
      '<section class="card links-card">' + links + '</section>';
  }

  function drawFlow() {
    var flow = document.getElementById('flow');
    var svg = document.getElementById('flow-lines');
    var src = document.getElementById('flow-src');
    if (!flow || !svg || !src) return;
    var fr = flow.getBoundingClientRect();
    var sr = src.getBoundingClientRect();
    var accts = D.makeMoney.accounts;
    var rows = flow.querySelectorAll('.acct');
    var MAX = 40;
    var widths = accts.map(function (a) { return a.monthly > 0 ? Math.max(4, a.monthly / D.makeMoney.sourceMonthly * MAX) : 3; });
    var gap = 6;
    var total = widths.reduce(function (s, w) { return s + w; }, 0) + gap * (widths.length - 1);
    var y = (sr.top + sr.height / 2) - fr.top - total / 2;
    var x0 = sr.right - fr.left - 2;

    var paths = '';
    rows.forEach(function (row, i) {
      var rr = row.getBoundingClientRect();
      var w = widths[i];
      var ys = y + w / 2;
      y += w + gap;
      var x1 = rr.left - fr.left + 1;
      var y1 = rr.top - fr.top + rr.height / 2;
      var cx = (x1 - x0) * 0.55;
      var d = 'M' + x0 + ' ' + ys + ' C' + (x0 + cx) + ' ' + ys + ' ' + (x1 - cx) + ' ' + y1 + ' ' + x1 + ' ' + y1;
      if (accts[i].monthly > 0) {
        paths += '<path d="' + d + '" stroke="#5A93C0" stroke-width="' + w + '" fill="none" stroke-linecap="butt"/>';
      } else {
        paths += '<path d="' + d + '" stroke="#7E746A" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="0.1 8"/>';
      }
    });
    svg.setAttribute('width', fr.width);
    svg.setAttribute('height', fr.height);
    svg.setAttribute('viewBox', '0 0 ' + fr.width + ' ' + fr.height);
    svg.innerHTML = paths;
  }

  // Hide % labels on bar segments too narrow to hold them
  function fitSegLabels() {
    document.querySelectorAll('.seg').forEach(function (seg) {
      var label = seg.querySelector('.seg-label');
      label.style.visibility = 'visible';
      if (label.scrollWidth + 10 > seg.clientWidth) label.style.visibility = 'hidden';
    });
  }

  /* ---------- rendering & navigation ---------- */
  var SCREENS = {
    home: function () { return state.option === 1 ? home1() : home2(); },
    saveInvest: saveInvest,
    makeMoney: makeMoney
  };

  function render(keepScroll) {
    app.innerHTML = '<main class="page page-' + state.screen + (state.screen === 'home' ? '-' + state.option : '') + '">' + SCREENS[state.screen]() + '</main>';
    document.querySelectorAll('.switch button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(+b.getAttribute('data-option') === state.option));
    });
    afterLayout();
    if (!keepScroll) window.scrollTo(0, 0);
  }

  function afterLayout() {
    if (state.screen === 'saveInvest') fitSegLabels();
    if (state.screen === 'makeMoney') drawFlow();
  }

  function show(screen) {
    state.screen = SCREENS[screen] ? screen : 'home';
    closeMenu();
    closeGuide();
    render();
  }

  function go(screen) {
    if (screen === state.screen) {
      if (screen === 'home') render();
      else { closeMenu(); window.scrollTo(0, 0); }
      return;
    }
    history.pushState({ screen: screen }, '', screen === 'home' ? location.pathname + location.search : '#' + screen);
    show(screen);
  }

  window.addEventListener('popstate', function (e) {
    show((e.state && e.state.screen) || 'home');
  });

  /* ---------- overlays ---------- */
  var lastFocus = null;
  function openGuide() {
    closeMenu();
    lastFocus = document.activeElement;
    guide.hidden = false;
    document.body.classList.add('no-scroll');
    guide.querySelector('.btn-close').focus({ preventScroll: true });
  }
  function closeGuide() {
    if (guide.hidden) return;
    guide.hidden = true;
    document.body.classList.remove('no-scroll');
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  guide.addEventListener('click', function (e) { if (e.target === guide) closeGuide(); });

  function setMenuButtons(open) {
    document.querySelectorAll('.menu-btn').forEach(function (b) {
      b.setAttribute('aria-expanded', String(open));
      b.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
      b.querySelector('use').setAttribute('href', open ? '#i-x' : '#i-menu');
    });
  }
  function toggleMenu() {
    var open = strip.hidden;
    strip.hidden = !open;
    document.body.classList.toggle('menu-open', open);
    setMenuButtons(open);
  }
  function closeMenu() {
    if (strip.hidden) return;
    strip.hidden = true;
    document.body.classList.remove('menu-open');
    setMenuButtons(false);
  }

  var toastTimer = null;
  function showToast() {
    toast.hidden = false;
    toast.classList.remove('show');
    void toast.offsetWidth;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); toast.hidden = true; }, 1600);
  }

  /* ---------- taps ---------- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-action]');
    if (!el) return;
    var a = el.getAttribute('data-action');
    switch (a) {
      case 'go': go(el.getAttribute('data-to')); break;
      case 'home': go('home'); break;
      case 'back': history.back(); break;
      case 'guide': openGuide(); break;
      case 'closeGuide': closeGuide(); break;
      case 'menu': toggleMenu(); break;
      case 'later': closeMenu(); showToast(); break;
      case 'option':
        state.option = +el.getAttribute('data-option');
        if (state.screen === 'home') render(); else go('home');
        break;
      case 'selectCat':
        state.selectedCat = el.getAttribute('data-cat');
        render(true);
        var picked = app.querySelector('.cat-pick.on');
        if (picked) picked.focus({ preventScroll: true });
        break;
      case 'toggleParts':
        state.partsOpen = !state.partsOpen;
        var card = el.closest('.parts');
        card.classList.toggle('open', state.partsOpen);
        el.setAttribute('aria-expanded', String(state.partsOpen));
        document.getElementById('parts-body').hidden = !state.partsOpen;
        break;
      case 'add':
        var key = el.getAttribute('data-key');
        if (state.added[key]) break;
        state.added[key] = true;
        el.className = 'btn btn-added todo-btn';
        el.setAttribute('aria-disabled', 'true');
        el.innerHTML = icon('check') + 'Added';
        break;
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeGuide(); closeMenu(); }
  });

  var resizeTimer = null;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(afterLayout, 60);
  });

  /* ---------- start ---------- */
  function init(data) {
    D = data;
    state.selectedCat = D.option2.startCategory;
    state.option = new URLSearchParams(location.search).get('option') === '2' ? 2 : 1;
    document.getElementById('guide-rows').innerHTML = D.cardGuide.map(function (r) {
      return '<tr><td class="g-cat">' + esc(r.category) + '</td><td class="g-card">' + esc(r.card) + '</td><td class="g-earn">' + esc(r.earn) + '</td></tr>';
    }).join('');
    // Reloading always starts fresh on the home page
    history.replaceState({ screen: 'home' }, '', location.pathname + location.search);
    render();
    // Redraw once the web font has loaded, since text width changes
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(afterLayout);
  }

  fetch('data.json', { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(init)
    .catch(function () {
      app.innerHTML = '<p class="load-error">The demo could not load its data. Open it through a local server (see the README), not by double-clicking the file.</p>';
    });
})();
