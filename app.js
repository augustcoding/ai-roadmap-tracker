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
  var SYNC_KEY = 'ai-roadmap-sync-v1';

  // The public Android app bundles this page with the flag set, so progress stays on-device
  // and the GitHub sync UI/network paths are disabled.
  var LOCAL_ONLY = window.AI_ROADMAP_LOCAL_ONLY === true;

  // GitHub sync target. Progress is stored on a separate "progress" branch so
  // that saving ticks does not trigger a GitHub Pages rebuild on every change.
  var SYNC = {
    owner: 'augustcoding',
    repo: 'ai-roadmap-tracker',
    branch: 'progress',
    path: 'progress.json',
    api: 'https://api.github.com'
  };
  // Private personal pages can point sync at a different repository by setting this before app.js.
  var syncOverride = window.AI_ROADMAP_SYNC_CONFIG;
  if (syncOverride) {
    ['owner', 'repo', 'branch', 'path'].forEach(function (key) {
      if (typeof syncOverride[key] === 'string' && syncOverride[key]) SYNC[key] = syncOverride[key];
    });
  }
  SYNC.repoUrl = 'https://github.com/' + SYNC.owner + '/' + SYNC.repo;
  SYNC.rawUrl = 'https://raw.githubusercontent.com/' + SYNC.owner + '/' + SYNC.repo + '/' + SYNC.branch + '/' + SYNC.path;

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

  var state = { checked: new Set(), marks: {} };
  var storageOk = true;
  var filter = { text: '', hideDone: false };
  var openState = {};
  var wasComplete = false;

  // Each topic has a signed timestamp ("mark"):
  //   +t  -> checked at time t
  //   -t  -> unchecked at time t (a tombstone, so unchecking syncs too)
  // Merging two devices takes the newer mark per topic, which makes syncing
  // order-independent: no device can overwrite another's newer changes.
  var lastTs = 0;

  function nextTs() {
    var t = Date.now();
    if (t <= lastTs) t = lastTs + 1;
    lastTs = t;
    return t;
  }

  function sanitizeMarks(obj) {
    var out = {};
    if (!obj || typeof obj !== 'object') return out;
    Object.keys(obj).forEach(function (id) {
      var v = obj[id];
      if (!topicMeta.has(id) || typeof v !== 'number' || !isFinite(v) || v === 0) return;
      v = v > 0 ? Math.floor(v) : -Math.floor(-v);
      out[id] = v;
      if (Math.abs(v) > lastTs) lastTs = Math.abs(v);
    });
    return out;
  }

  function applyMarks() {
    state.checked = new Set();
    Object.keys(state.marks).forEach(function (id) {
      if (state.marks[id] > 0) state.checked.add(id);
    });
  }

  function load() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var parsed = JSON.parse(raw);
      if (parsed && parsed.items && typeof parsed.items === 'object') {
        state.marks = sanitizeMarks(parsed.items);
      } else {
        // Older v1 format: { checked: [ids] } or { completed: [ids] }
        var arr = Array.isArray(parsed) ? parsed : (parsed && Array.isArray(parsed.checked) ? parsed.checked : (parsed && Array.isArray(parsed.completed) ? parsed.completed : []));
        var ts = nextTs();
        arr.forEach(function (id) {
          if (typeof id === 'string' && topicMeta.has(id)) state.marks[id] = ts;
        });
      }
      applyMarks();
    } catch (e) {
      storageOk = false;
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        v: 2,
        items: state.marks,
        updatedAt: new Date().toISOString()
      }));
      storageOk = true;
    } catch (e) {
      storageOk = false;
    }
    updateSaveStatus();
    reportProgressToHost();
  }

  // Inside the Android app: hand the marks to the native side on every change so the
  // home-screen widget and notification update immediately, even without GitHub sync.
  function reportProgressToHost() {
    var bridge = window.AndroidRoadmap;
    if (!bridge || typeof bridge.updateProgress !== 'function') return;
    var done = countDone(ALL_IDS);
    var payload = {
      total: TOTAL,
      done: done,
      percent: TOTAL ? Math.round((done / TOTAL) * 1000) / 10 : 0,
      updatedAt: new Date().toISOString(),
      items: state.marks
    };
    try { bridge.updateProgress(JSON.stringify(payload)); } catch (e) {}
  }

  function setMark(id, on) {
    if (!topicMeta.has(id)) return;
    if (on) {
      state.checked.add(id);
      state.marks[id] = nextTs();
    } else {
      if (!Object.prototype.hasOwnProperty.call(state.marks, id)) return;
      state.checked.delete(id);
      state.marks[id] = -nextTs();
    }
  }

  function setMarks(ids, on) {
    if (on) {
      var ts = nextTs();
      ids.forEach(function (id) {
        if (!topicMeta.has(id)) return;
        state.checked.add(id);
        state.marks[id] = ts;
      });
    } else {
      var ts2 = nextTs();
      ids.forEach(function (id) {
        if (!topicMeta.has(id) || !Object.prototype.hasOwnProperty.call(state.marks, id)) return;
        state.checked.delete(id);
        state.marks[id] = -ts2;
      });
    }
  }

  // Replace local progress with exactly the given set of checked topics
  // (used by Import), giving every mark a fresh timestamp so it wins on merge.
  function replaceChecked(ids) {
    var ts = nextTs();
    var keep = new Set(ids);
    Object.keys(state.marks).forEach(function (id) {
      if (!keep.has(id) && state.marks[id] > 0) state.marks[id] = -ts;
    });
    keep.forEach(function (id) {
      if (topicMeta.has(id)) state.marks[id] = ts;
    });
    applyMarks();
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

  var syncBtn = document.getElementById('btnSync');
  var syncLabel = document.getElementById('syncLabel');
  var syncOverlay = document.getElementById('syncOverlay');
  var syncClose = document.getElementById('syncClose');
  var syncConnectView = document.getElementById('syncConnectView');
  var syncConnectedView = document.getElementById('syncConnectedView');
  var syncForm = document.getElementById('syncForm');
  var syncTokenInput = document.getElementById('syncToken');
  var syncToggleToken = document.getElementById('syncToggleToken');
  var syncConnectBtn = document.getElementById('syncConnect');
  var syncError = document.getElementById('syncError');
  var syncConnectedTitle = document.getElementById('syncConnectedTitle');
  var syncConnectedMeta = document.getElementById('syncConnectedMeta');
  var syncError2 = document.getElementById('syncError2');
  var syncNowBtn = document.getElementById('syncNowBtn');
  var syncDisconnectBtn = document.getElementById('syncDisconnect');
  var syncLastSynced = document.getElementById('syncLastSynced');
  var syncRepoLink = document.getElementById('syncRepoLink');
  var syncTokenLink = document.getElementById('syncTokenLink');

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
    updateSyncUI();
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
     GitHub sync
     Progress lives in progress.json on the repo's "progress" branch. Every
     device merges by per-topic timestamp, so laptop and phone converge
     without overwriting each other's newer ticks.
     ------------------------------------------------------------------------ */

  var syncCfg = { token: '', login: '', lastSyncedAt: 0 };
  var syncState = {
    status: 'off',      // off | idle | syncing | error
    lastError: '',
    busy: false,
    queued: false,
    dirty: false,
    epoch: 0,
    lastAttempt: 0
  };
  var pushTimer = null;
  var syncLastFocus = null;

  function loadSyncCfg() {
    if (LOCAL_ONLY) return;
    try {
      var raw = localStorage.getItem(SYNC_KEY);
      if (!raw) return;
      var p = JSON.parse(raw);
      if (p && typeof p.token === 'string' && p.token) {
        syncCfg.token = p.token;
        syncCfg.login = typeof p.login === 'string' ? p.login : '';
        syncCfg.lastSyncedAt = typeof p.lastSyncedAt === 'number' ? p.lastSyncedAt : 0;
        syncState.status = 'idle';
      }
    } catch (e) {}
  }

  function persistSyncCfg() {
    try {
      if (syncCfg.token) {
        localStorage.setItem(SYNC_KEY, JSON.stringify({
          token: syncCfg.token,
          login: syncCfg.login,
          lastSyncedAt: syncCfg.lastSyncedAt
        }));
      } else {
        localStorage.removeItem(SYNC_KEY);
      }
    } catch (e) {}
    // Android personal app: let the native widget/notification fetch the private repo securely.
    var bridge = window.AndroidRoadmap;
    if (!bridge) return;
    try {
      if (syncCfg.token && typeof bridge.storeSyncToken === 'function') {
        bridge.storeSyncToken(syncCfg.token);
      } else if (!syncCfg.token && typeof bridge.clearSyncToken === 'function') {
        bridge.clearSyncToken();
      }
    } catch (e) {}
  }

  function ghHeaders(token, extra) {
    var h = { 'Accept': 'application/vnd.github+json' };
    if (token) h.Authorization = 'Bearer ' + token;
    if (extra) Object.keys(extra).forEach(function (k) { h[k] = extra[k]; });
    return h;
  }

  function b64encode(str) {
    var bytes = new TextEncoder().encode(str);
    var bin = '';
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }

  function b64decode(b64) {
    var bin = atob(String(b64 || '').replace(/\s+/g, ''));
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder('utf-8').decode(bytes);
  }

  function GhError(message, status) {
    this.name = 'GhError';
    this.message = message;
    this.status = status || 0;
  }
  GhError.prototype = Object.create(Error.prototype);

  function ghErrorFrom(res, action) {
    var status = res.status;
    var msg;
    if (status === 401) {
      msg = 'GitHub rejected the token (401). It may be wrong, expired, or revoked — create a new one and paste it here.';
    } else if (status === 403) {
      msg = 'GitHub refused the request (403). Check that the token has “Contents: Read and write” permission for ' + SYNC.repo + ', or try again later if you hit a rate limit.';
    } else if (status === 404) {
      msg = action === 'connect'
        ? 'That token cannot access ' + SYNC.owner + '/' + SYNC.repo + ' (404). When creating the token, choose “Only select repositories” and pick ' + SYNC.repo + '.'
        : 'GitHub could not find the repository or progress file (404). Check the token still has access to ' + SYNC.owner + '/' + SYNC.repo + '.';
    } else if (status === 422) {
      msg = 'GitHub could not save the progress file (422). If this keeps happening, check that the “' + SYNC.branch + '” branch exists.';
    } else if (status >= 500) {
      msg = 'GitHub is having trouble right now (' + status + '). Will retry automatically.';
    } else {
      msg = 'GitHub request failed (' + status + ').';
    }
    return new GhError(msg, status);
  }

  function marksEqual(a, b) {
    var ka = Object.keys(a);
    var kb = Object.keys(b);
    if (ka.length !== kb.length) return false;
    for (var i = 0; i < ka.length; i++) {
      if (a[ka[i]] !== b[ka[i]]) return false;
    }
    return true;
  }

  function mergeMarks(a, b) {
    var out = {};
    Object.keys(a).forEach(function (id) {
      if (topicMeta.has(id)) out[id] = a[id];
    });
    Object.keys(b).forEach(function (id) {
      var v = b[id];
      if (!topicMeta.has(id) || typeof v !== 'number' || !isFinite(v) || v === 0) return;
      if (!Object.prototype.hasOwnProperty.call(out, id)) { out[id] = v; return; }
      var cur = out[id];
      var av = Math.abs(v);
      var ac = Math.abs(cur);
      if (av > ac || (av === ac && v > 0 && cur < 0)) out[id] = v;
    });
    return out;
  }

  function buildRemotePayload(marks) {
    var done = 0;
    Object.keys(marks).forEach(function (id) { if (marks[id] > 0) done++; });
    return {
      app: 'ai-roadmap-tracker',
      version: 2,
      total: TOTAL,
      done: done,
      percent: TOTAL ? Math.round((done / TOTAL) * 1000) / 10 : 0,
      updatedAt: new Date().toISOString(),
      items: marks
    };
  }

  async function fetchRemote() {
    var url = SYNC.api + '/repos/' + SYNC.owner + '/' + SYNC.repo + '/contents/' + SYNC.path +
      '?ref=' + encodeURIComponent(SYNC.branch) + '&t=' + Date.now();
    var res;
    try {
      res = await fetch(url, { headers: ghHeaders(syncCfg.token), cache: 'no-store' });
    } catch (e) {
      throw new GhError('Could not reach GitHub. Check your internet connection.');
    }
    if (res.status === 404) return { exists: false, sha: null, items: {} };
    if (!res.ok) throw ghErrorFrom(res, 'read');
    var data = await res.json();
    var parsed = {};
    try { parsed = JSON.parse(b64decode(data.content)); } catch (e) {}
    return { exists: true, sha: data.sha, items: sanitizeMarks(parsed.items || {}) };
  }

  async function putRemote(marks, sha) {
    var payload = buildRemotePayload(marks);
    var body = {
      message: 'Update progress: ' + payload.done + '/' + payload.total + ' topics (' + payload.percent + '%)',
      content: b64encode(JSON.stringify(payload, null, 2)),
      branch: SYNC.branch
    };
    if (sha) body.sha = sha;
    var res;
    try {
      res = await fetch(SYNC.api + '/repos/' + SYNC.owner + '/' + SYNC.repo + '/contents/' + SYNC.path, {
        method: 'PUT',
        headers: ghHeaders(syncCfg.token, { 'Content-Type': 'application/json' }),
        body: JSON.stringify(body),
        cache: 'no-store'
      });
    } catch (e) {
      throw new GhError('Could not reach GitHub. Check your internet connection.');
    }
    if (res.ok) {
      var data = await res.json();
      return { ok: true, sha: data.content && data.content.sha };
    }
    // 409 = someone pushed between our read and write; 422 = stale/missing sha.
    // Both are retried by pulling again and merging.
    if (res.status === 409 || res.status === 422) return { ok: false, status: res.status };
    throw ghErrorFrom(res, 'write');
  }

  async function syncNow() {
    if (LOCAL_ONLY || !syncCfg.token) return false;
    if (syncState.busy) { syncState.queued = true; return false; }
    var epoch = syncState.epoch;
    syncState.busy = true;
    syncState.dirty = false;
    syncState.lastAttempt = Date.now();
    syncState.status = 'syncing';
    updateSyncUI();

    var ok = false;
    try {
      for (var attempt = 0; attempt < 3; attempt++) {
        var remote = await fetchRemote();
        if (epoch !== syncState.epoch) return false;

        var merged = mergeMarks(state.marks, remote.items);
        var localChanged = !marksEqual(merged, state.marks);
        var needsPush = !remote.exists || !marksEqual(merged, remote.items);

        if (localChanged) {
          state.marks = merged;
          applyMarks();
          save();
          render();
          updateProgress();
        }
        if (!needsPush) { ok = true; break; }

        var put = await putRemote(merged, remote.sha);
        if (epoch !== syncState.epoch) return false;
        if (put.ok) { ok = true; break; }
      }
      if (!ok) throw new GhError('GitHub kept rejecting the update (conflict). Will retry automatically.');

      syncState.lastSyncedAt = Date.now();
      syncCfg.lastSyncedAt = syncState.lastSyncedAt;
      syncState.lastError = '';
      syncState.status = 'idle';
      persistSyncCfg();
    } catch (err) {
      if (epoch !== syncState.epoch) return false;
      syncState.lastError = (err && err.message) ? err.message : 'Sync failed.';
      syncState.status = 'error';
      syncState.dirty = true;
    } finally {
      if (epoch === syncState.epoch) {
        syncState.busy = false;
        updateSyncUI();
        if (syncState.queued) {
          syncState.queued = false;
          schedulePush(300);
        }
      }
    }
    return ok;
  }

  function schedulePush(delay) {
    if (LOCAL_ONLY || !syncCfg.token) return;
    syncState.dirty = true;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(function () { syncNow(); }, delay == null ? 1400 : delay);
    updateSyncUI();
  }

  function timeAgo(ts) {
    if (!ts) return 'never';
    var s = Math.max(0, Math.round((Date.now() - ts) / 1000));
    if (s < 10) return 'just now';
    if (s < 60) return s + 's ago';
    var m = Math.round(s / 60);
    if (m < 60) return m + ' min ago';
    var h = Math.round(m / 60);
    if (h < 24) return h + ' h ago';
    return Math.round(h / 24) + ' d ago';
  }

  function syncStatusInfo() {
    if (LOCAL_ONLY) {
      return {
        key: 'local',
        label: 'On this device',
        title: 'Progress is saved on this device',
        hero: storageOk
          ? 'Progress is saved on this device.'
          : 'Browser storage is unavailable — use Export progress to keep your ticks.'
      };
    }
    if (!syncCfg.token) {
      return {
        key: 'off',
        label: 'Sync',
        title: 'Sync progress across devices with GitHub',
        hero: storageOk
          ? 'Progress is saved in this browser. Turn on GitHub sync to use it on all your devices.'
          : 'Browser storage is unavailable — use Export progress to keep your ticks.'
      };
    }
    if (syncState.status === 'syncing') {
      return { key: 'syncing', label: 'Syncing…', title: 'Syncing with GitHub…', hero: 'Syncing with GitHub…' };
    }
    if (syncState.status === 'error') {
      return {
        key: 'error',
        label: 'Retry sync',
        title: 'GitHub sync failed — click for details',
        hero: 'GitHub sync failed — will retry automatically.'
      };
    }
    if (syncState.dirty) {
      return { key: 'syncing', label: 'Saving…', title: 'Saving progress to GitHub…', hero: 'Saving progress to GitHub…' };
    }
    return {
      key: 'synced',
      label: 'Synced',
      title: 'Synced with GitHub · ' + timeAgo(syncCfg.lastSyncedAt) + ' — click for sync settings',
      hero: 'Synced with GitHub · ' + timeAgo(syncCfg.lastSyncedAt)
    };
  }

  function refreshSyncDialogDynamic() {
    if (!syncOverlay || syncOverlay.hidden || !syncCfg.token) return;
    if (syncConnectedTitle) syncConnectedTitle.textContent = syncCfg.login ? 'Connected as @' + syncCfg.login : 'Connected to GitHub';
    if (syncLastSynced) {
      syncLastSynced.textContent = syncCfg.lastSyncedAt
        ? new Date(syncCfg.lastSyncedAt).toLocaleString() + ' · ' + timeAgo(syncCfg.lastSyncedAt)
        : 'Not yet';
    }
    if (syncNowBtn) {
      syncNowBtn.disabled = syncState.busy;
      syncNowBtn.textContent = syncState.busy ? 'Syncing…' : 'Sync now';
    }
    if (syncError2) {
      if (syncState.status === 'error' && syncState.lastError) {
        syncError2.textContent = syncState.lastError;
        syncError2.hidden = false;
      } else {
        syncError2.hidden = true;
        syncError2.textContent = '';
      }
    }
  }

  function updateSyncUI() {
    var info = syncStatusInfo();
    if (syncBtn) {
      syncBtn.hidden = LOCAL_ONLY;
      syncBtn.classList.remove('is-synced', 'is-error', 'is-syncing');
      if (!LOCAL_ONLY) {
        if (info.key === 'synced') syncBtn.classList.add('is-synced');
        if (info.key === 'error') syncBtn.classList.add('is-error');
        if (info.key === 'syncing') syncBtn.classList.add('is-syncing');
      }
      syncBtn.title = info.title;
      syncBtn.setAttribute('aria-label', info.title);
    }
    if (syncLabel) syncLabel.textContent = info.label;
    if (saveStatusEl) saveStatusEl.textContent = info.hero;
    if (!LOCAL_ONLY) refreshSyncDialogDynamic();
  }

  function renderSyncDialog() {
    if (!syncOverlay) return;
    var connected = !!syncCfg.token;
    if (syncConnectView) syncConnectView.hidden = connected;
    if (syncConnectedView) syncConnectedView.hidden = !connected;
    if (syncRepoLink) syncRepoLink.href = SYNC.repoUrl + '/blob/' + SYNC.branch + '/' + SYNC.path;
    if (syncTokenLink) syncTokenLink.href = 'https://github.com/settings/personal-access-tokens/new';
    if (connected) {
      if (syncConnectedMeta) {
        syncConnectedMeta.textContent = 'Progress is saved to ' + SYNC.owner + '/' + SYNC.repo + ' (' + SYNC.path + ' on the “' + SYNC.branch + '” branch) and synced automatically on every device where you connect.';
      }
      refreshSyncDialogDynamic();
    } else {
      showSyncError('');
    }
  }

  function showSyncError(msg) {
    if (!syncError) return;
    syncError.textContent = msg || '';
    syncError.hidden = !msg;
  }

  function setConnectBusy(busy) {
    if (syncConnectBtn) {
      syncConnectBtn.disabled = busy;
      syncConnectBtn.textContent = busy ? 'Connecting…' : 'Connect & sync';
    }
    if (syncTokenInput) syncTokenInput.disabled = busy;
  }

  function openSyncDialog() {
    if (LOCAL_ONLY || !syncOverlay) return;
    syncLastFocus = document.activeElement;
    if (syncTokenInput) {
      syncTokenInput.value = '';
      syncTokenInput.type = 'password';
    }
    if (syncToggleToken) {
      syncToggleToken.textContent = 'Show';
      syncToggleToken.setAttribute('aria-label', 'Show token');
    }
    renderSyncDialog();
    syncOverlay.hidden = false;
    document.documentElement.classList.add('modal-open');
    var focusEl = syncCfg.token ? syncNowBtn : syncTokenInput;
    if (focusEl) {
      setTimeout(function () {
        try { focusEl.focus({ preventScroll: true }); } catch (e) { focusEl.focus(); }
      }, 30);
    }
  }

  function closeSyncDialog() {
    if (!syncOverlay || syncOverlay.hidden) return;
    syncOverlay.hidden = true;
    document.documentElement.classList.remove('modal-open');
    if (syncTokenInput) syncTokenInput.value = '';
    showSyncError('');
    if (syncLastFocus && typeof syncLastFocus.focus === 'function') {
      try { syncLastFocus.focus({ preventScroll: true }); } catch (e) { syncLastFocus.focus(); }
    }
    syncLastFocus = null;
  }

  async function connectSync(token) {
    if (LOCAL_ONLY) return;
    token = String(token || '').trim();
    if (!token) { showSyncError('Paste a GitHub token first.'); return; }
    if (!/^(github_pat_|ghp_|gho_|ghu_|ghs_|ghr_)/.test(token)) {
      showSyncError('That does not look like a GitHub token. It usually starts with github_pat_ or ghp_.');
      return;
    }
    setConnectBusy(true);
    showSyncError('');
    var prevToken = syncCfg.token;
    var prevLogin = syncCfg.login;
    try {
      var userRes;
      var repoRes;
      try {
        userRes = await fetch(SYNC.api + '/user', { headers: ghHeaders(token), cache: 'no-store' });
        if (!userRes.ok) throw ghErrorFrom(userRes, 'connect');
        repoRes = await fetch(SYNC.api + '/repos/' + SYNC.owner + '/' + SYNC.repo, { headers: ghHeaders(token), cache: 'no-store' });
        if (!repoRes.ok) throw ghErrorFrom(repoRes, 'connect');
      } catch (e) {
        if (e instanceof GhError) throw e;
        throw new GhError('Could not reach GitHub. Check your internet connection.');
      }
      var user = await userRes.json();
      var repo = await repoRes.json();
      if (!repo || !repo.permissions || repo.permissions.push !== true) {
        throw new GhError('That token can read ' + SYNC.owner + '/' + SYNC.repo + ' but cannot write to it. Edit the token and set Contents to “Read and write”, then try again.');
      }

      syncCfg.token = token;
      var ok = await syncNow();
      if (!ok) {
        var failMsg = syncState.lastError || 'Could not sync with that token.';
        syncCfg.token = prevToken;
        syncCfg.login = prevLogin;
        syncState.status = prevToken ? 'idle' : 'off';
        syncState.dirty = false;
        syncState.lastError = '';
        updateSyncUI();
        throw new GhError(failMsg);
      }
      syncCfg.login = user.login || '';
      syncState.status = 'idle';
      persistSyncCfg();
      setConnectBusy(false);
      if (syncTokenInput) syncTokenInput.value = '';
      renderSyncDialog();
      updateSyncUI();
      toast('Connected to GitHub — progress now syncs across your devices.');
    } catch (err) {
      setConnectBusy(false);
      showSyncError(err && err.message ? err.message : 'Could not connect.');
    }
  }

  function disconnectSync() {
    syncState.epoch++;
    syncState.busy = false;
    syncState.queued = false;
    clearTimeout(pushTimer);
    syncCfg.token = '';
    syncCfg.login = '';
    syncCfg.lastSyncedAt = 0;
    persistSyncCfg();
    syncState.status = 'off';
    syncState.dirty = false;
    syncState.lastError = '';
    renderSyncDialog();
    updateSyncUI();
    toast('Disconnected. Progress stays saved in this browser.');
  }

  function startSync() {
    if (LOCAL_ONLY) {
      syncCfg.token = '';
      if (syncOverlay) syncOverlay.hidden = true;
      var privacyNote = document.getElementById('footerPrivacy');
      if (privacyNote) privacyNote.textContent = 'Your progress is saved on this device only.';
      updateSyncUI();
      return;
    }
    loadSyncCfg();
    persistSyncCfg();
    if (syncTokenLink) syncTokenLink.href = 'https://github.com/settings/personal-access-tokens/new';
    updateSyncUI();
    if (!syncCfg.token) return;

    syncNow();
    setInterval(function () {
      if (syncCfg.token && document.visibilityState === 'visible' && !syncState.busy) syncNow();
    }, 45000);
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible' && syncCfg.token && !syncState.busy && Date.now() - syncState.lastAttempt > 4000) syncNow();
    });
    window.addEventListener('online', function () {
      if (syncCfg.token) syncNow();
    });
    window.addEventListener('focus', function () {
      if (syncCfg.token && !syncState.busy && Date.now() - syncState.lastAttempt > 8000) syncNow();
    });
  }

  /* ------------------------------------------------------------------------
     Export / import / reset
     ------------------------------------------------------------------------ */

  function exportProgress() {
    var payload = {
      app: 'ai-roadmap-tracker',
      version: 2,
      exportedAt: new Date().toISOString(),
      totalTopics: TOTAL,
      completed: Array.from(state.checked),
      items: state.marks
    };
    var text = JSON.stringify(payload, null, 2);
    // Inside the Android app, export is handed to the native bridge to save into Downloads.
    if (window.AndroidRoadmap && typeof window.AndroidRoadmap.saveFile === 'function') {
      var saved = false;
      try { saved = window.AndroidRoadmap.saveFile('ai-roadmap-progress.json', text); } catch (e) {}
      if (saved) {
        toast('Exported ' + state.checked.size + ' completed topic' + (state.checked.size === 1 ? '' : 's') + ' to Downloads.');
        return;
      }
    }
    var blob = new Blob([text], { type: 'application/json' });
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
        var arr = null;
        if (Array.isArray(data)) arr = data;
        else if (data && Array.isArray(data.completed)) arr = data.completed;
        else if (data && Array.isArray(data.checked)) arr = data.checked;
        else if (data && data.items && typeof data.items === 'object') {
          arr = Object.keys(data.items).filter(function (k) { return data.items[k] > 0; });
        }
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
        replaceChecked(valid);
        save();
        schedulePush(200);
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
    var ts = nextTs();
    Object.keys(state.marks).forEach(function (id) {
      if (state.marks[id] > 0) state.marks[id] = -ts;
    });
    applyMarks();
    save();
    schedulePush(200);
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
      setMark(id, t.checked);
      save();
      schedulePush();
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
      setMarks(g.ids, shouldCheck);
      save();
      schedulePush();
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

  // GitHub sync dialog
  if (syncBtn) syncBtn.addEventListener('click', openSyncDialog);
  if (syncClose) syncClose.addEventListener('click', closeSyncDialog);
  if (syncOverlay) {
    syncOverlay.addEventListener('click', function (e) {
      if (e.target === syncOverlay) closeSyncDialog();
    });
  }
  if (syncForm) {
    syncForm.addEventListener('submit', function (e) {
      e.preventDefault();
      connectSync(syncTokenInput ? syncTokenInput.value : '');
    });
  }
  if (syncConnectBtn) {
    syncConnectBtn.addEventListener('click', function () {
      connectSync(syncTokenInput ? syncTokenInput.value : '');
    });
  }
  if (syncTokenInput) {
    syncTokenInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        connectSync(syncTokenInput.value);
      }
    });
  }
  if (syncToggleToken) {
    syncToggleToken.addEventListener('click', function () {
      if (!syncTokenInput) return;
      var show = syncTokenInput.type === 'password';
      syncTokenInput.type = show ? 'text' : 'password';
      syncToggleToken.textContent = show ? 'Hide' : 'Show';
      syncToggleToken.setAttribute('aria-label', show ? 'Hide token' : 'Show token');
      syncTokenInput.focus();
    });
  }
  if (syncNowBtn) {
    syncNowBtn.addEventListener('click', function () {
      syncNow();
    });
  }
  if (syncDisconnectBtn) syncDisconnectBtn.addEventListener('click', disconnectSync);

  document.addEventListener('keydown', function (e) {
    if (!syncOverlay || syncOverlay.hidden) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeSyncDialog();
      return;
    }
    if (e.key === 'Tab') {
      var els = Array.prototype.slice.call(syncOverlay.querySelectorAll('a[href], button:not([disabled]), input:not([disabled])')).filter(function (el) {
        return el.offsetParent !== null;
      });
      if (!els.length) return;
      var first = els[0];
      var last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Level map + phase cards
  levelMapEl.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-level-tile]');
    if (btn) openLevel(Number(btn.dataset.levelTile));
  });
  phaseNavEl.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-phase-card]');
    if (btn) jumpToPhase(Number(btn.dataset.phaseCard));
  });

  // Keep anchor scroll offsets in sync with the real sticky header height
  // (it grows on narrow screens where the sync/reset buttons wrap).
  function syncTopbarHeight() {
    var tb = document.getElementById('topbar');
    if (!tb) return;
    var h = Math.round(tb.getBoundingClientRect().height);
    if (h > 0) document.documentElement.style.setProperty('--topbar-h', h + 'px');
  }
  syncTopbarHeight();
  window.addEventListener('resize', syncTopbarHeight);
  if (window.ResizeObserver) {
    new ResizeObserver(syncTopbarHeight).observe(document.getElementById('topbar'));
  }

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
  reportProgressToHost();
  startSync();
})();
