/* ==========================================================================
   AI Engineering Roadmap — Study Tracker
   Plain JS, no build step, works from file://
   ========================================================================== */

(function () {
  'use strict';

  var RM = window.ROADMAP;
  if (!RM) {
    console.error('Roadmap data (data.js) failed to load.');
    return;
  }

  var STORAGE_KEY = 'ai-roadmap-tracker-v1';

  /* ------------------------------------------------------------------------
     Derived data
     ------------------------------------------------------------------------ */

  var levels = RM.levels.map(function (lv) {
    var modules = lv.modules.map(function (m, mi) {
      var key = 'L' + lv.n + '-' + m.id;
      return {
        type: 'module',
        key: key,
        idx: mi + 1,
        id: m.id,
        anchor: m.anchor || '',
        name: m.name,
        sessions: m.sessions,
        topics: m.topics,
        ids: m.topics.map(function (t) { return t.id; }),
        level: lv.n
      };
    });
    var caps = lv.capstones.map(function (c, ci) {
      return {
        type: 'cap',
        key: c.id,
        idx: ci + 1,
        id: c.id,
        anchor: c.anchor || '',
        title: c.title,
        topics: c.topics,
        ids: c.topics.map(function (t) { return t.id; }),
        result: c.result || '',
        level: lv.n
      };
    });
    var groups = modules.concat(caps);
    var ids = groups.reduce(function (acc, g) { return acc.concat(g.ids); }, []);
    var phase = RM.phases.filter(function (p) { return p.id === lv.phase; })[0];
    return {
      n: lv.n,
      phase: lv.phase,
      phaseName: phase ? phase.name : '',
      title: lv.title,
      summary: lv.summary,
      prereq: lv.prereq,
      weights: lv.weights || {},
      modules: modules,
      caps: caps,
      groups: groups,
      ids: ids,
      topicCount: ids.length
    };
  });

  var levelByN = new Map(levels.map(function (l) { return [l.n, l]; }));
  var groupByKey = new Map();
  var topicMeta = new Map();
  levels.forEach(function (lv) {
    lv.groups.forEach(function (g) {
      groupByKey.set(g.key, g);
      g.ids.forEach(function (id) { topicMeta.set(id, { level: lv.n, group: g.key }); });
    });
  });
  var ALL_IDS = levels.reduce(function (acc, l) { return acc.concat(l.ids); }, []);
  var TOTAL = ALL_IDS.length;

  var TOTAL_MODULES = levels.reduce(function (n, l) { return n + l.modules.length; }, 0);
  var TOTAL_LEVELS = levels.length;
  var TOTAL_CAPS = levels.reduce(function (n, l) { return n + l.caps.length; }, 0);

  /* ------------------------------------------------------------------------
     State
     ------------------------------------------------------------------------ */

  var state = { checked: new Set() };
  var storageOk = true;
  var filter = { text: '', hideDone: false };
  var openState = {};
  var wasComplete = false;

  function load() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var parsed = JSON.parse(raw);
      var arr = Array.isArray(parsed) ? parsed : (parsed && Array.isArray(parsed.checked) ? parsed.checked : (parsed && Array.isArray(parsed.completed) ? parsed.completed : []));
      arr.forEach(function (id) {
        if (typeof id === 'string' && topicMeta.has(id)) state.checked.add(id);
      });
    } catch (e) {
      storageOk = false;
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        v: 1,
        checked: Array.from(state.checked),
        updatedAt: new Date().toISOString()
      }));
      storageOk = true;
    } catch (e) {
      storageOk = false;
    }
    updateSaveStatus();
  }

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function countDone(ids) {
    var n = 0;
    for (var i = 0; i < ids.length; i++) if (state.checked.has(ids[i])) n++;
    return n;
  }

  function isComplete(g) {
    return g.ids.length > 0 && countDone(g.ids) === g.ids.length;
  }

  function pctWidth(done, total) {
    return total ? (done / total) * 100 : 0;
  }

  function pctLabel(done, total) {
    if (!total) return '0%';
    if (done >= total) return '100%';
    var p = Math.floor((done / total) * 100);
    return (p === 0 && done > 0) ? '<1%' : p + '%';
  }

  function plural(n, word) {
    return n + ' ' + word + (n === 1 ? '' : 's');
  }

  function getOpen(id, def) {
    return Object.prototype.hasOwnProperty.call(openState, id) ? openState[id] : def;
  }

  function sourceUrl(levelN, anchor) {
    return RM.meta.source + 'level/' + levelN + '/' + (anchor ? '#' + encodeURIComponent(anchor) : '');
  }

  function filterActive() {
    return filter.text.trim() !== '' || filter.hideDone;
  }

  /* ------------------------------------------------------------------------
     DOM references
     ------------------------------------------------------------------------ */

  var roadmapEl = document.getElementById('roadmap');
  var levelMapEl = document.getElementById('levelMap');
  var phaseNavEl = document.getElementById('phaseNav');
  var searchInput = document.getElementById('searchInput');
  var searchClear = document.getElementById('searchClear');
  var hideDoneInput = document.getElementById('hideDone');
  var btnClearFilters = document.getElementById('btnClearFilters');
  var filterStatusEl = document.getElementById('filterStatus');
  var toastEl = document.getElementById('toast');
  var confettiEl = document.getElementById('confetti');
  var heroCompleteEl = document.getElementById('heroComplete');
  var saveStatusEl = document.getElementById('saveStatus');
  var toTopEl = document.getElementById('toTop');
  var importFileEl = document.getElementById('importFile');

  var notesOverlay = document.getElementById('notesOverlay');
  var notesTitle = document.getElementById('notesTitle');
  var notesExternal = document.getElementById('notesExternal');
  var notesClose = document.getElementById('notesClose');
  var notesFrame = document.getElementById('notesFrame');
  var notesLoading = document.getElementById('notesLoading');
  var notesLoadingText = document.getElementById('notesLoadingText');

  var topFill = document.getElementById('topFill');
  var topBar = document.getElementById('topBar');
  var topPercent = document.getElementById('topPercent');
  var topCounts = document.getElementById('topCounts');
  var heroFill = document.getElementById('heroFill');
  var heroBar = document.getElementById('heroBar');
  var heroPercent = document.getElementById('heroPercent');
  var heroCounts = document.getElementById('heroCounts');

  var CHEV_SVG = '<svg class="%s" viewBox="0 0 24 24" width="%d" height="%d" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ------------------------------------------------------------------------
     Static navigation (level map + phase cards)
     ------------------------------------------------------------------------ */

  function buildNav() {
    levelMapEl.innerHTML = levels.map(function (lv) {
      var done = countDone(lv.ids);
      var total = lv.ids.length;
      var w = pctWidth(done, total);
      var complete = total > 0 && done === total;
      return '<button type="button" class="level-tile phase-' + lv.phase + (complete ? ' is-complete' : '') + '" data-level-tile="' + lv.n + '" title="Open Level ' + lv.n + ': ' + esc(lv.title) + '">' +
        '<span class="level-tile__top"><span class="level-tile__num">L' + lv.n + ' · ' + esc(lv.phaseName) + '</span><span class="level-tile__pct" data-pct>' + pctLabel(done, total) + '</span></span>' +
        '<span class="level-tile__title">' + esc(lv.title) + '</span>' +
        '<span class="level-tile__meta" data-count>' + done + '/' + total + ' topics</span>' +
        '<span class="bar bar--sm"><span class="bar__fill" data-fill style="width:' + w.toFixed(2) + '%"></span></span>' +
      '</button>';
    }).join('');

    phaseNavEl.innerHTML = RM.phases.map(function (ph) {
      var lvls = levels.filter(function (l) { return l.phase === ph.id; });
      var ids = lvls.reduce(function (acc, l) { return acc.concat(l.ids); }, []);
      var done = countDone(ids);
      var total = ids.length;
      var w = pctWidth(done, total);
      var range = lvls.length === 1 ? 'Level ' + lvls[0].n : 'Levels ' + lvls[0].n + '–' + lvls[lvls.length - 1].n;
      return '<button type="button" class="phase-card phase-' + ph.id + '" data-phase-card="' + ph.id + '" title="Jump to ' + esc(ph.name) + '">' +
        '<span class="phase-card__top"><span class="phase-card__dot"></span>Phase ' + ph.id + '</span>' +
        '<span class="phase-card__name">' + esc(ph.name) + '</span>' +
        '<span class="phase-card__levels">' + range + ' · ' + plural(lvls.length, 'level') + '</span>' +
        '<span class="phase-card__bar"><span class="bar"><span class="bar__fill" data-fill style="width:' + w.toFixed(2) + '%"></span></span></span>' +
        '<span class="phase-card__foot"><span data-count>' + done + ' / ' + total + ' topics</span><span class="phase-card__pct" data-pct>' + pctLabel(done, total) + '</span></span>' +
      '</button>';
    }).join('');
  }

  /* ------------------------------------------------------------------------
     Roadmap rendering
     ------------------------------------------------------------------------ */

  function renderTopic(t) {
    var checked = state.checked.has(t.id);
    return '<li class="topic' + (checked ? ' is-done' : '') + '" data-topic="' + t.id + '">' +
      '<label class="topic__label">' +
        '<input type="checkbox" class="topic__check" data-topic="' + t.id + '"' + (checked ? ' checked' : '') + '>' +
        '<span class="topic__text">' + esc(t.title) + '</span>' +
      '</label>' +
      (t.note ? '<p class="topic__note">' + esc(t.note) + '</p>' : '') +
    '</li>';
  }

  function renderModule(lv, g, visibleTopics, filtering) {
    var open = filtering ? true : getOpen('mod-' + g.key, true);
    var done = countDone(g.ids);
    var total = g.ids.length;
    var complete = total > 0 && done === total;
    var w = pctWidth(done, total);
    var isProject = lv.n === 14;
    var meta = isProject
      ? g.id + ' · Project'
      : g.id + (g.sessions != null ? ' · ' + plural(g.sessions, 'session') : '') + ' · ' + plural(total, 'topic');

    return '<details class="module' + (complete ? ' is-complete' : '') + '" id="mod-' + g.key + '" data-group="' + g.key + '" data-details-id="mod-' + g.key + '"' + (open ? ' open' : '') + '>' +
      '<summary class="module__summary">' +
        '<span class="module__idx">' + String(g.idx).padStart(2, '0') + '</span>' +
        '<span class="module__main">' +
          '<span class="module__name">' + esc(g.name) + '</span>' +
          '<span class="module__meta">' + esc(meta) + '</span>' +
        '</span>' +
        '<span class="module__progress">' +
          '<span class="bar bar--sm" role="progressbar" aria-label="' + esc(g.name) + ' progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(w) + '"><span class="bar__fill" data-fill style="width:' + w.toFixed(2) + '%"></span></span>' +
          '<span class="module__count" data-count>' + done + '/' + total + '</span>' +
        '</span>' +
        CHEV_SVG.replace('%s', 'module__chev').replace('%d', '17').replace('%d', '17') +
      '</summary>' +
      '<div class="module__body">' +
        '<div class="module__tools">' +
          '<a class="src-link" href="' + esc(sourceUrl(lv.n, g.anchor)) + '" target="_blank" rel="noopener noreferrer" aria-haspopup="dialog" data-notes-title="' + esc('L' + lv.n + ' · ' + g.name) + '" title="Read the official notes for this module">Official notes ↗</a>' +
          '<label class="check-all"><input type="checkbox" data-checkall="module" data-group="' + g.key + '"' + (complete ? ' checked' : '') + '><span>Mark all topics</span></label>' +
        '</div>' +
        '<ul class="topics">' + visibleTopics.map(renderTopic).join('') + '</ul>' +
      '</div>' +
    '</details>';
  }

  function renderCapstone(lv, g, visibleTopics) {
    var done = countDone(g.ids);
    var total = g.ids.length;
    var complete = total > 0 && done === total;
    var w = pctWidth(done, total);

    return '<article class="capstone' + (complete ? ' is-complete' : '') + '" data-group="' + g.key + '">' +
      '<header class="capstone__head">' +
        '<div class="capstone__headings">' +
          '<span class="capstone__badge">★ Ship it · Level ' + lv.n + ' capstone</span>' +
          '<h4 class="capstone__title">' + esc(g.title) + '</h4>' +
        '</div>' +
        '<div class="capstone__progress">' +
          '<span class="bar bar--sm" role="progressbar" aria-label="' + esc(g.title) + ' progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(w) + '"><span class="bar__fill" data-fill style="width:' + w.toFixed(2) + '%"></span></span>' +
          '<span class="capstone__count" data-count>' + done + '/' + total + '</span>' +
        '</div>' +
      '</header>' +
      '<div class="capstone__tools">' +
        '<a class="src-link" href="' + esc(sourceUrl(lv.n, g.anchor)) + '" target="_blank" rel="noopener noreferrer" aria-haspopup="dialog" data-notes-title="' + esc('L' + lv.n + ' · ' + g.title) + '" title="Read the official notes for this capstone">Official notes ↗</a>' +
        '<label class="check-all"><input type="checkbox" data-checkall="cap" data-group="' + g.key + '"' + (complete ? ' checked' : '') + '><span>Mark all capstone items</span></label>' +
      '</div>' +
      '<ul class="topics">' + visibleTopics.map(renderTopic).join('') + '</ul>' +
      (g.result ? '<p class="capstone__result"><strong>Outcome</strong>' + esc(g.result) + '</p>' : '') +
    '</article>';
  }

  function renderLevel(lv, modHtml, capHtml, filtering) {
    var open = filtering ? true : getOpen('level-' + lv.n, lv.n === 0);
    var done = countDone(lv.ids);
    var total = lv.ids.length;
    var w = pctWidth(done, total);
    var complete = total > 0 && done === total;

    var metaBits = [];
    if (lv.n === 14) metaBits.push(plural(lv.modules.length, 'project'));
    else metaBits.push(plural(lv.modules.length, 'module'));
    if (lv.caps.length) metaBits.push(plural(lv.caps.length, 'capstone'));
    metaBits.push(plural(total, 'topic'));

    var facts = '';
    if (lv.prereq) {
      facts += '<span class="fact fact--accent">Prereq <b>' + esc(lv.prereq) + '</b></span>';
    }
    if (lv.weights && lv.weights.interview != null) {
      facts += '<span class="fact">Interview weight <b>' + lv.weights.interview + '/10</b></span>';
    }
    if (lv.weights && lv.weights.job != null) {
      facts += '<span class="fact">On-the-job weight <b>' + lv.weights.job + '/10</b></span>';
    }

    var moduleHeading = lv.n === 14 ? 'Projects' : 'Modules';

    return '<details class="level phase-' + lv.phase + (complete ? ' is-complete' : '') + '" id="level-' + lv.n + '" data-level="' + lv.n + '" data-details-id="level-' + lv.n + '"' + (open ? ' open' : '') + '>' +
      '<summary class="level__summary">' +
        '<span class="level__num">L' + lv.n + '</span>' +
        '<span class="level__main">' +
          '<span class="level__title">' + esc(lv.title) + ' <span class="level__done" data-done' + (complete ? '' : ' hidden') + '>✓ Complete</span></span>' +
          '<span class="level__meta">' + esc(metaBits.join(' · ')) + '</span>' +
        '</span>' +
        '<span class="level__progress">' +
          '<span class="level__progress-row"><span data-count>' + done + '/' + total + '</span><span class="level__pct" data-pct>' + pctLabel(done, total) + '</span></span>' +
          '<span class="bar bar--md" role="progressbar" aria-label="Level ' + lv.n + ' progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(w) + '"><span class="bar__fill" data-fill style="width:' + w.toFixed(2) + '%"></span></span>' +
        '</span>' +
        CHEV_SVG.replace('%s', 'level__chev').replace('%d', '20').replace('%d', '20') +
      '</summary>' +
      '<div class="level__body">' +
        '<div class="level__intro">' +
          '<p class="level__desc">' + esc(lv.summary) + '</p>' +
          '<div class="level__facts">' + facts + '</div>' +
        '</div>' +
        '<h4 class="subhead">' + moduleHeading + ' <span class="subhead__count">' + lv.modules.length + '</span></h4>' +
        '<div class="modules">' + modHtml + '</div>' +
        (capHtml ? '<h4 class="subhead">Capstone' + (lv.caps.length > 1 ? 's' : '') + ' <span class="subhead__count">' + lv.caps.length + '</span></h4><div class="capstones">' + capHtml + '</div>' : '') +
      '</div>' +
    '</details>';
  }

  function renderPhase(ph, levelHtml) {
    var lvls = levels.filter(function (l) { return l.phase === ph.id; });
    var ids = lvls.reduce(function (acc, l) { return acc.concat(l.ids); }, []);
    var done = countDone(ids);
    var total = ids.length;
    var w = pctWidth(done, total);
    var range = lvls.length === 1 ? 'Level ' + lvls[0].n : 'Levels ' + lvls[0].n + '–' + lvls[lvls.length - 1].n;

    return '<section class="phase-section phase-' + ph.id + '" id="phase-' + ph.id + '" data-phase-section="' + ph.id + '" aria-labelledby="phase-' + ph.id + '-title">' +
      '<header class="phase-head">' +
        '<div class="phase-head__main">' +
          '<p class="phase-head__eyebrow">Phase ' + ph.id + ' · ' + range + '</p>' +
          '<h3 class="phase-head__title" id="phase-' + ph.id + '-title">' + esc(ph.name) + '</h3>' +
          '<p class="phase-head__meta">' + esc(ph.short) + '</p>' +
        '</div>' +
        '<div class="phase-head__progress">' +
          '<div class="phase-head__row"><span data-count>' + done + ' / ' + total + ' topics</span><span class="phase-head__pct" data-pct>' + pctLabel(done, total) + '</span></div>' +
          '<span class="bar" role="progressbar" aria-label="' + esc(ph.name) + ' phase progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(w) + '"><span class="bar__fill" data-fill style="width:' + w.toFixed(2) + '%"></span></span>' +
        '</div>' +
      '</header>' +
      '<div class="levels">' + levelHtml + '</div>' +
    '</section>';
  }

  function renderEmpty() {
    return '<div class="empty">' +
      '<p class="empty__title">No topics match your filters</p>' +
      '<p class="empty__text">Try a different search term, or clear the filters to see all ' + TOTAL + ' topics again.</p>' +
      '<button type="button" class="btn btn--soft" data-empty-clear>Clear filters</button>' +
    '</div>';
  }

  function render() {
    var q = filter.text.trim().toLowerCase();
    var filtering = filterActive();
    var hideDone = filter.hideDone;
    var parts = [];
    var visibleTopics = 0;
    var shownLevels = 0;

    RM.phases.forEach(function (ph) {
      var lvls = levels.filter(function (l) { return l.phase === ph.id; });
      var levelHtml = [];

      lvls.forEach(function (lv) {
        var lvNameHit = !!q && lv.title.toLowerCase().includes(q);
        var modHtml = [];
        var capHtml = [];
        var lvVisible = 0;

        lv.groups.forEach(function (g) {
          var gNameHit = !!q && (g.name || g.title || '').toLowerCase().includes(q);
          var visible = [];
          g.topics.forEach(function (t) {
            if (hideDone && state.checked.has(t.id)) return;
            if (q && !lvNameHit && !gNameHit && !t.title.toLowerCase().includes(q)) return;
            visible.push(t);
          });
          if (!visible.length) return;
          lvVisible += visible.length;
          if (g.type === 'module') modHtml.push(renderModule(lv, g, visible, filtering));
          else capHtml.push(renderCapstone(lv, g, visible));
        });

        if (filtering && lvVisible === 0) return;
        visibleTopics += lvVisible;
        shownLevels++;
        levelHtml.push(renderLevel(lv, modHtml.join(''), capHtml.join(''), filtering));
      });

      if (!levelHtml.length) return;
      parts.push(renderPhase(ph, levelHtml.join('')));
    });

    if (!parts.length) {
      roadmapEl.innerHTML = renderEmpty();
      var emptyBtn = roadmapEl.querySelector('[data-empty-clear]');
      if (emptyBtn) emptyBtn.addEventListener('click', function () { clearFilters(); });
    } else {
      roadmapEl.innerHTML = parts.join('');
    }

    updateFilterStatus(filtering, visibleTopics, shownLevels);
  }

  function updateFilterStatus(filtering, visible, shownLevels) {
    var q = filter.text.trim();
    if (!filtering) {
      filterStatusEl.hidden = true;
      filterStatusEl.innerHTML = '';
      return;
    }
    var msg;
    if (q && filter.hideDone) {
      msg = 'Showing <b>' + visible + '</b> of <b>' + TOTAL + '</b> unfinished topics matching “' + esc(q) + '” in ' + plural(shownLevels, 'level');
    } else if (q) {
      msg = 'Showing <b>' + visible + '</b> of <b>' + TOTAL + '</b> topics matching “' + esc(q) + '” in ' + plural(shownLevels, 'level');
    } else {
      msg = 'Showing <b>' + visible + '</b> unfinished of <b>' + TOTAL + '</b> topics';
    }
    filterStatusEl.innerHTML = msg;
    filterStatusEl.hidden = false;
    btnClearFilters.hidden = false;
  }

  /* ------------------------------------------------------------------------
     Progress updates
     ------------------------------------------------------------------------ */

  function setStat(numEl, totalEl, fillEl, done, total) {
    if (numEl) numEl.textContent = String(done);
    if (totalEl) totalEl.textContent = '/ ' + total;
    if (fillEl) fillEl.style.width = pctWidth(done, total).toFixed(2) + '%';
  }

  function updateSaveStatus() {
    if (!saveStatusEl) return;
    saveStatusEl.textContent = storageOk
      ? 'Progress is saved automatically in this browser.'
      : 'Browser storage is unavailable — use Export progress to keep your ticks.';
  }

  function updateProgress() {
    var overallDone = countDone(ALL_IDS);
    var w = pctWidth(overallDone, TOTAL);
    var label = pctLabel(overallDone, TOTAL);

    if (topFill) topFill.style.width = w.toFixed(2) + '%';
    if (topBar) topBar.setAttribute('aria-valuenow', String(Math.round(w)));
    if (topPercent) topPercent.textContent = label;
    if (topCounts) topCounts.textContent = overallDone + ' of ' + TOTAL + ' topics complete';

    if (heroFill) heroFill.style.width = w.toFixed(2) + '%';
    if (heroBar) heroBar.setAttribute('aria-valuenow', String(Math.round(w)));
    if (heroPercent) heroPercent.textContent = label;
    if (heroCounts) heroCounts.textContent = overallDone + ' of ' + TOTAL + ' topics complete';

    var modulesDone = 0;
    var capsDone = 0;
    var levelsDone = 0;
    levels.forEach(function (lv) {
      lv.modules.forEach(function (g) { if (isComplete(g)) modulesDone++; });
      lv.caps.forEach(function (g) { if (isComplete(g)) capsDone++; });
      if (lv.ids.length > 0 && countDone(lv.ids) === lv.ids.length) levelsDone++;
    });

    setStat(document.getElementById('statTopics'), document.getElementById('statTopicsTotal'), document.getElementById('statTopicsFill'), overallDone, TOTAL);
    setStat(document.getElementById('statModules'), document.getElementById('statModulesTotal'), document.getElementById('statModulesFill'), modulesDone, TOTAL_MODULES);
    setStat(document.getElementById('statLevels'), document.getElementById('statLevelsTotal'), document.getElementById('statLevelsFill'), levelsDone, TOTAL_LEVELS);
    setStat(document.getElementById('statCaps'), document.getElementById('statCapsTotal'), document.getElementById('statCapsFill'), capsDone, TOTAL_CAPS);

    // Phase cards (top navigation)
    RM.phases.forEach(function (ph) {
      var lvls = levels.filter(function (l) { return l.phase === ph.id; });
      var ids = lvls.reduce(function (acc, l) { return acc.concat(l.ids); }, []);
      var d = countDone(ids);
      var t = ids.length;
      var pw = pctWidth(d, t);
      var pl = pctLabel(d, t);

      var card = phaseNavEl.querySelector('[data-phase-card="' + ph.id + '"]');
      if (card) {
        card.querySelector('[data-fill]').style.width = pw.toFixed(2) + '%';
        card.querySelector('[data-pct]').textContent = pl;
        card.querySelector('[data-count]').textContent = d + ' / ' + t + ' topics';
      }

      var sec = roadmapEl.querySelector('[data-phase-section="' + ph.id + '"]');
      if (sec) {
        var sFill = sec.querySelector('.phase-head [data-fill]');
        var sPct = sec.querySelector('.phase-head [data-pct]');
        var sCount = sec.querySelector('.phase-head [data-count]');
        var sBar = sec.querySelector('.phase-head .bar');
        if (sFill) sFill.style.width = pw.toFixed(2) + '%';
        if (sPct) sPct.textContent = pl;
        if (sCount) sCount.textContent = d + ' / ' + t + ' topics';
        if (sBar) sBar.setAttribute('aria-valuenow', String(Math.round(pw)));
      }
    });

    // Level map tiles
    levelMapEl.querySelectorAll('[data-level-tile]').forEach(function (tile) {
      var lv = levelByN.get(Number(tile.dataset.levelTile));
      if (!lv) return;
      var d = countDone(lv.ids);
      var t = lv.ids.length;
      var pw = pctWidth(d, t);
      var fill = tile.querySelector('[data-fill]');
      var pct = tile.querySelector('[data-pct]');
      var cnt = tile.querySelector('[data-count]');
      if (fill) fill.style.width = pw.toFixed(2) + '%';
      if (pct) pct.textContent = pctLabel(d, t);
      if (cnt) cnt.textContent = d + '/' + t + ' topics';
      tile.classList.toggle('is-complete', t > 0 && d === t);
    });

    // Level cards
    roadmapEl.querySelectorAll('.level[data-level]').forEach(function (el) {
      var lv = levelByN.get(Number(el.dataset.level));
      if (!lv) return;
      var d = countDone(lv.ids);
      var t = lv.ids.length;
      var complete = t > 0 && d === t;
      var pw = pctWidth(d, t);
      el.classList.toggle('is-complete', complete);
      var badge = el.querySelector(':scope > .level__summary .level__done');
      if (badge) badge.hidden = !complete;
      var fill = el.querySelector(':scope > .level__summary [data-fill]');
      var pct = el.querySelector(':scope > .level__summary [data-pct]');
      var cnt = el.querySelector(':scope > .level__summary [data-count]');
      var bar = el.querySelector(':scope > .level__summary .bar');
      if (fill) fill.style.width = pw.toFixed(2) + '%';
      if (pct) pct.textContent = pctLabel(d, t);
      if (cnt) cnt.textContent = d + '/' + t;
      if (bar) bar.setAttribute('aria-valuenow', String(Math.round(pw)));
    });

    // Modules and capstones
    roadmapEl.querySelectorAll('.module[data-group], .capstone[data-group]').forEach(function (el) {
      var g = groupByKey.get(el.dataset.group);
      if (!g) return;
      var d = countDone(g.ids);
      var t = g.ids.length;
      var complete = t > 0 && d === t;
      var pw = pctWidth(d, t);
      el.classList.toggle('is-complete', complete);
      var fill = el.querySelector('[data-fill]');
      var cnt = el.querySelector('[data-count]');
      var bar = el.querySelector('.bar');
      var ca = el.querySelector('[data-checkall]');
      if (fill) fill.style.width = pw.toFixed(2) + '%';
      if (cnt) cnt.textContent = d + '/' + t;
      if (bar) bar.setAttribute('aria-valuenow', String(Math.round(pw)));
      if (ca) {
        ca.checked = complete;
        ca.indeterminate = d > 0 && d < t;
      }
    });

    // Completion celebration
    var nowComplete = TOTAL > 0 && overallDone === TOTAL;
    if (heroCompleteEl) heroCompleteEl.hidden = !nowComplete;
    if (nowComplete && !wasComplete) launchConfetti();
    wasComplete = nowComplete;
  }

  /* ------------------------------------------------------------------------
     Confetti + toast
     ------------------------------------------------------------------------ */

  var confettiTimer = null;
  function launchConfetti() {
    if (!confettiEl) return;
    var colors = ['#8b7cff', '#22d3ee', '#34d399', '#fbbf24', '#fb7185', '#d08bff', '#60a5fa'];
    var frag = document.createDocumentFragment();
    for (var i = 0; i < 150; i++) {
      var p = document.createElement('span');
      p.className = 'confetti__piece';
      p.style.left = (Math.random() * 100) + 'vw';
      p.style.background = colors[i % colors.length];
      p.style.animationDelay = (Math.random() * 0.9) + 's';
      p.style.animationDuration = (2.2 + Math.random() * 1.9) + 's';
      p.style.width = (6 + Math.random() * 6) + 'px';
      p.style.height = (10 + Math.random() * 8) + 'px';
      p.style.setProperty('--drift', (Math.random() * 260 - 130) + 'px');
      p.style.setProperty('--spin', (Math.random() * 1080 - 540) + 'deg');
      frag.appendChild(p);
    }
    confettiEl.innerHTML = '';
    confettiEl.appendChild(frag);
    clearTimeout(confettiTimer);
    confettiTimer = setTimeout(function () { confettiEl.innerHTML = ''; }, 5400);
  }

  var toastTimer = null;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-visible'); }, 3000);
  }

  /* ------------------------------------------------------------------------
     Navigation actions
     ------------------------------------------------------------------------ */

  function clearFilters() {
    filter.text = '';
    filter.hideDone = false;
    if (searchInput) searchInput.value = '';
    if (searchClear) searchClear.hidden = true;
    if (hideDoneInput) hideDoneInput.checked = false;
    if (btnClearFilters) btnClearFilters.hidden = true;
    render();
  }

  function openLevel(n) {
    if (filterActive() && !document.getElementById('level-' + n)) {
      clearFilters();
    }
    var el = document.getElementById('level-' + n);
    if (!el) return;
    el.open = true;
    openState['level-' + n] = true;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    el.classList.remove('is-flash');
    void el.offsetWidth;
    el.classList.add('is-flash');
    setTimeout(function () { el.classList.remove('is-flash'); }, 1500);
  }

  function jumpToPhase(phaseId) {
    if (filterActive() && !document.getElementById('phase-' + phaseId)) {
      clearFilters();
    }
    var el = document.getElementById('phase-' + phaseId);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function setAllOpen(open) {
    levels.forEach(function (lv) {
      openState['level-' + lv.n] = open;
      lv.modules.forEach(function (m) { openState['mod-' + m.key] = open; });
    });
    roadmapEl.querySelectorAll('details').forEach(function (d) { d.open = open; });
  }

  /* ------------------------------------------------------------------------
     Official notes viewer (in-page iframe so taps always work)
     ------------------------------------------------------------------------ */

  var notesLastFocus = null;
  var notesLoadTimer = null;

  function useNotesViewer() {
    // On phones/tablets (and narrow windows) mobile browsers scale a framed page
    // incorrectly, so open the official page in the same tab instead — that
    // always works on tap. Wide desktop windows get the in-page panel.
    return window.innerWidth > 900;
  }

  function openNotes(url, title, trigger) {
    if (!useNotesViewer() || !notesOverlay || !notesFrame) {
      window.location.href = url;
      return;
    }
    notesLastFocus = trigger || document.activeElement;
    if (notesTitle) notesTitle.textContent = title || 'Official roadmap';
    if (notesExternal) notesExternal.href = url;
    notesFrame.classList.remove('is-loaded');
    if (notesLoading) notesLoading.hidden = false;
    if (notesLoadingText) notesLoadingText.textContent = 'Loading official notes…';
    notesFrame.src = url;
    notesOverlay.hidden = false;
    document.documentElement.classList.add('notes-open');
    clearTimeout(notesLoadTimer);
    notesLoadTimer = setTimeout(function () {
      if (notesLoading && !notesLoading.hidden && notesLoadingText) {
        notesLoadingText.textContent = 'Still loading… you can use “Open in new tab” if this page is slow.';
      }
    }, 9000);
    if (notesClose) {
      try { notesClose.focus({ preventScroll: true }); } catch (e) { notesClose.focus(); }
    }
  }

  function closeNotes() {
    if (!notesOverlay || notesOverlay.hidden) return;
    notesOverlay.hidden = true;
    document.documentElement.classList.remove('notes-open');
    clearTimeout(notesLoadTimer);
    if (notesFrame) {
      notesFrame.src = 'about:blank';
      notesFrame.classList.remove('is-loaded');
    }
    if (notesLastFocus && typeof notesLastFocus.focus === 'function') {
      try { notesLastFocus.focus({ preventScroll: true }); } catch (e) { notesLastFocus.focus(); }
    }
    notesLastFocus = null;
  }

  if (notesFrame) {
    notesFrame.addEventListener('load', function () {
      if (!notesOverlay || notesOverlay.hidden) return;
      var src = notesFrame.getAttribute('src') || '';
      if (!src || src === 'about:blank') return;
      notesFrame.classList.add('is-loaded');
      if (notesLoading) notesLoading.hidden = true;
      clearTimeout(notesLoadTimer);
    });
  }

  if (notesClose) notesClose.addEventListener('click', closeNotes);
  if (notesOverlay) {
    notesOverlay.addEventListener('click', function (e) {
      if (e.target === notesOverlay) closeNotes();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (!notesOverlay || notesOverlay.hidden) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeNotes();
      return;
    }
    if (e.key === 'Tab') {
      var focusables = [notesExternal, notesFrame, notesClose].filter(Boolean);
      var idx = focusables.indexOf(document.activeElement);
      if (idx === -1) return;
      if (e.shiftKey && idx === 0) {
        e.preventDefault();
        focusables[focusables.length - 1].focus();
      } else if (!e.shiftKey && idx === focusables.length - 1) {
        e.preventDefault();
        focusables[0].focus();
      }
    }
  });

  /* ------------------------------------------------------------------------
     Export / import / reset
     ------------------------------------------------------------------------ */

  function exportProgress() {
    var payload = {
      app: 'ai-roadmap-tracker',
      version: 1,
      exportedAt: new Date().toISOString(),
      totalTopics: TOTAL,
      completed: Array.from(state.checked)
    };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'ai-roadmap-progress.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1200);
    toast('Exported ' + state.checked.size + ' completed topic' + (state.checked.size === 1 ? '' : 's') + '.');
  }

  function importProgress(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JSON.parse(String(reader.result));
        var arr = Array.isArray(data)
          ? data
          : (data && Array.isArray(data.completed) ? data.completed : (data && Array.isArray(data.checked) ? data.checked : null));
        if (!arr) throw new Error('Unrecognised format');
        var valid = [];
        var seen = new Set();
        arr.forEach(function (id) {
          if (typeof id === 'string' && topicMeta.has(id) && !seen.has(id)) {
            seen.add(id);
            valid.push(id);
          }
        });
        if (!valid.length && arr.length > 0) throw new Error('No known topic IDs');
        state.checked = new Set(valid);
        save();
        render();
        updateProgress();
        toast('Imported ' + valid.length + ' completed topic' + (valid.length === 1 ? '' : 's') + '.');
      } catch (err) {
        toast('Could not import that file. Choose a JSON file exported from this tracker.');
      }
    };
    reader.onerror = function () {
      toast('Could not read that file.');
    };
    reader.readAsText(file);
  }

  function resetProgress() {
    if (state.checked.size === 0) {
      toast('Nothing to reset — every topic is already unchecked.');
      return;
    }
    var msg = 'Reset all progress?\n\nThis will uncheck ' + state.checked.size + ' completed topic' + (state.checked.size === 1 ? '' : 's') + '. This cannot be undone.';
    if (!window.confirm(msg)) return;
    state.checked.clear();
    save();
    openState = {};
    render();
    updateProgress();
    toast('Progress reset. Every topic is unchecked.');
  }

  /* ------------------------------------------------------------------------
     Event wiring
     ------------------------------------------------------------------------ */

  roadmapEl.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a.src-link') : null;
    if (!a) return;
    // Let modified clicks (new tab / new window) behave like normal links.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (typeof e.button === 'number' && e.button !== 0)) return;
    e.preventDefault();
    openNotes(a.href, a.dataset.notesTitle || a.textContent, a);
  });

  roadmapEl.addEventListener('change', function (e) {
    var t = e.target;
    if (!t || !t.matches) return;

    if (t.matches('.topic__check')) {
      var id = t.dataset.topic;
      if (!topicMeta.has(id)) return;
      if (t.checked) state.checked.add(id);
      else state.checked.delete(id);
      save();
      if (filter.hideDone) {
        render();
        updateProgress();
      } else {
        var row = t.closest('.topic');
        if (row) row.classList.toggle('is-done', t.checked);
        updateProgress();
      }
      return;
    }

    if (t.matches('[data-checkall]')) {
      var key = t.dataset.group;
      var g = groupByKey.get(key);
      if (!g) return;
      var shouldCheck = t.checked;
      g.ids.forEach(function (tid) {
        if (shouldCheck) state.checked.add(tid);
        else state.checked.delete(tid);
      });
      save();
      if (filter.hideDone) {
        render();
        updateProgress();
      } else {
        var scope = t.closest('.module, .capstone');
        if (scope) {
          scope.querySelectorAll('.topic__check').forEach(function (cb) {
            var checked = state.checked.has(cb.dataset.topic);
            cb.checked = checked;
            var r = cb.closest('.topic');
            if (r) r.classList.toggle('is-done', checked);
          });
        }
        updateProgress();
      }
    }
  });

  roadmapEl.addEventListener('toggle', function (e) {
    var el = e.target;
    if (el && el.matches && el.matches('details[data-details-id]')) {
      openState[el.dataset.detailsId] = el.open;
    }
  }, true);

  // Search (small debounce)
  var searchTimer = null;
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      if (searchClear) searchClear.hidden = searchInput.value === '';
      clearTimeout(searchTimer);
      searchTimer = setTimeout(function () {
        filter.text = searchInput.value;
        render();
      }, 90);
    });
    searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && searchInput.value) {
        searchInput.value = '';
        filter.text = '';
        if (searchClear) searchClear.hidden = true;
        render();
      }
    });
  }

  if (searchClear) {
    searchClear.addEventListener('click', function () {
      searchInput.value = '';
      filter.text = '';
      searchClear.hidden = true;
      searchInput.focus();
      render();
    });
  }

  if (hideDoneInput) {
    hideDoneInput.addEventListener('change', function () {
      filter.hideDone = hideDoneInput.checked;
      render();
    });
  }

  if (btnClearFilters) btnClearFilters.addEventListener('click', clearFilters);

  // Expand / collapse
  var btnExpand = document.getElementById('btnExpand');
  var btnCollapse = document.getElementById('btnCollapse');
  if (btnExpand) btnExpand.addEventListener('click', function () { setAllOpen(true); });
  if (btnCollapse) btnCollapse.addEventListener('click', function () { setAllOpen(false); });

  // Reset / export / import
  var btnReset = document.getElementById('btnReset');
  var btnExport = document.getElementById('btnExport');
  var btnImport = document.getElementById('btnImport');
  if (btnReset) btnReset.addEventListener('click', resetProgress);
  if (btnExport) btnExport.addEventListener('click', exportProgress);
  if (btnImport) btnImport.addEventListener('click', function () { if (importFileEl) importFileEl.click(); });
  if (importFileEl) {
    importFileEl.addEventListener('change', function () {
      var file = importFileEl.files && importFileEl.files[0];
      importFileEl.value = '';
      importProgress(file);
    });
  }

  // Level map + phase cards
  levelMapEl.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-level-tile]');
    if (btn) openLevel(Number(btn.dataset.levelTile));
  });
  phaseNavEl.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-phase-card]');
    if (btn) jumpToPhase(Number(btn.dataset.phaseCard));
  });

  // Back to top
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      if (toTopEl) toTopEl.classList.toggle('is-visible', window.scrollY > 700);
      ticking = false;
    });
  }, { passive: true });
  if (toTopEl) {
    toTopEl.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */

  load();
  wasComplete = TOTAL > 0 && countDone(ALL_IDS) === TOTAL;
  buildNav();
  render();
  updateProgress();
  updateSaveStatus();
})();
