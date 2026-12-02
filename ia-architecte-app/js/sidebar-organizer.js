/**
 * IA ARCHITECTE STUDIO PRO — Sidebar Organizer v4.0
 * 10 Crystal-Clear Bilingual Compartments (EN / FR) · Powered by window.STUDIO_CATALOG
 * Features: Live Search (all 323), Essential / All 323 Toggle, Favorites & Recent,
 *           Hover Explanation Card, Spotlight Locator API for IA Guide Bot & Ctrl+K
 */
(function () {
  'use strict';

  var FAV_KEY = 'ia_arch_fav_tabs_v4';
  var REC_KEY = 'ia_arch_recent_tabs_v4';
  var MODE_KEY = 'ia_arch_sidebar_mode_v4'; // 'essential' | 'all'

  var state = {
    mode: 'essential', // default clean Essential Mode (~82 flagship tools); 1-click to All 323
    filter: 'all',     // 'all' | 'fav' | 'recent'
    query: '',
    expandedFullCats: Object.create(null),
    openCat: 'ai'
  };

  try {
    var savedMode = localStorage.getItem(MODE_KEY);
    if (savedMode === 'all' || savedMode === 'essential') state.mode = savedMode;
  } catch (e) {}

  function isFr() {
    return (window.lang || window.appLang) === 'fr';
  }

  function loadList(key) {
    try {
      var v = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(v) ? v : [];
    } catch (e) { return []; }
  }

  function saveList(key, arr) {
    try { localStorage.setItem(key, JSON.stringify(arr)); } catch (e) {}
  }

  function recordRecent(tabId) {
    if (!tabId) return;
    var rec = loadList(REC_KEY).filter(function (x) { return x !== tabId; });
    rec.unshift(tabId);
    saveList(REC_KEY, rec.slice(0, 18));
  }

  function toggleFav(tabId) {
    var favs = loadList(FAV_KEY);
    var idx = favs.indexOf(tabId);
    if (idx === -1) favs.unshift(tabId);
    else favs.splice(idx, 1);
    saveList(FAV_KEY, favs);
    return idx === -1;
  }

  function injectStyles() {
    if (document.getElementById('so-v4-styles')) return;
    var s = document.createElement('style');
    s.id = 'so-v4-styles';
    s.textContent = [
      ':root { --sidebar-w: 396px !important; }',
      '.left-tabs { width: 162px !important; padding: 6px 6px 18px 6px !important; gap: 4px; background: rgba(7, 11, 20, 0.94) !important; border-right: 1px solid rgba(255,255,255,0.08) !important; scrollbar-width: thin; scrollbar-color: rgba(139,92,246,0.35) transparent; }',
      '.left-tabs::-webkit-scrollbar { display: block !important; width: 4px; }',
      '.left-tabs::-webkit-scrollbar-thumb { background: rgba(139,92,246,0.35); border-radius: 4px; }',
      '.so-dock { position: sticky; top: -6px; z-index: 25; background: rgba(7, 11, 20, 0.98); padding: 6px 0 8px 0; margin-bottom: 4px; border-bottom: 1px solid rgba(255,255,255,0.08); display: flex; flex-direction: column; gap: 6px; }',
      '.so-search-wrap { position: relative; display: flex; align-items: center; }',
      '.so-search { width: 100%; background: #0f172a; border: 1px solid rgba(148,163,184,0.22); border-radius: 8px; padding: 6px 22px 6px 24px; color: #f1f5f9; font-size: 10.5px; font-family: inherit; outline: none; transition: border-color .2s; }',
      '.so-search:focus { border-color: #8b5cf6; box-shadow: 0 0 0 2px rgba(139,92,246,0.2); }',
      '.so-search-ico { position: absolute; left: 7px; font-size: 10px; opacity: 0.65; pointer-events: none; }',
      '.so-search-clr { position: absolute; right: 5px; background: none; border: none; color: #94a3b8; font-size: 11px; cursor: pointer; display: none; padding: 0 3px; }',
      '.so-mode-row { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; background: rgba(15,23,42,0.85); padding: 2px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.08); }',
      '.so-mode-btn { border: none; border-radius: 6px; padding: 4px 3px; font-size: 9.5px; font-weight: 800; cursor: pointer; background: transparent; color: #94a3b8; transition: all .2s; white-space: nowrap; font-family: inherit; }',
      '.so-mode-btn.active { background: linear-gradient(135deg,#7c3aed,#3b82f6); color: #fff; box-shadow: 0 2px 8px rgba(124,58,237,0.35); }',
      '.so-pill-row { display: flex; gap: 3px; }',
      '.so-pill { flex: 1; border: 1px solid rgba(255,255,255,0.08); background: rgba(255,255,255,0.03); color: #94a3b8; border-radius: 6px; padding: 3px 2px; font-size: 9px; font-weight: 700; cursor: pointer; font-family: inherit; transition: all .15s; white-space: nowrap; }',
      '.so-pill:hover { color: #e2e8f0; border-color: rgba(255,255,255,0.18); }',
      '.so-pill.active { background: rgba(59,130,246,0.18); color: #93c5fd; border-color: rgba(59,130,246,0.45); }',
      '.cat-folder { width: 100%; padding: 8px 8px; background: rgba(15,23,42,0.88); color: #e2e8f0; border: 1px solid rgba(255,255,255,0.06); border-left: 3px solid var(--cat-col, #8b5cf6); border-radius: 8px; text-align: left; font-weight: 800; cursor: pointer; margin-bottom: 3px; display: flex; align-items: center; gap: 6px; font-size: 10.5px; line-height: 1.25; transition: all .2s; font-family: inherit; flex-shrink: 0; }',
      '.cat-folder:hover { background: rgba(30,41,59,0.95); color: #fff; border-color: rgba(255,255,255,0.16); border-left-color: var(--cat-col, #8b5cf6); }',
      '.cat-folder.active { background: linear-gradient(135deg, rgba(99,102,241,0.28), rgba(15,23,42,0.95)); color: #fff; border-color: var(--cat-col, #8b5cf6); box-shadow: 0 4px 14px rgba(0,0,0,0.35); }',
      '.cat-folder-ico { font-size: 13px; flex-shrink: 0; }',
      '.cat-folder-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }',
      '.cat-folder-cnt { font-size: 8.5px; font-weight: 800; padding: 1px 5px; border-radius: 99px; background: rgba(255,255,255,0.08); color: #94a3b8; flex-shrink: 0; }',
      '.cat-folder.active .cat-folder-cnt { background: var(--cat-col, #8b5cf6); color: #fff; }',
      '.cat-arrow { font-size: 8px; color: #64748b; transition: transform .2s; flex-shrink: 0; }',
      '.cat-folder.active .cat-arrow { color: #fff; transform: rotate(180deg); }',
      '.cat-content { display: none; flex-direction: column; gap: 3px; padding: 2px 0 8px 6px; border-left: 2px solid rgba(255,255,255,0.07); margin: 0 0 4px 6px; }',
      '.cat-content.open { display: flex; }',
      '.left-tabs .ltab { width: 100% !important; height: auto !important; min-height: 30px !important; padding: 6px 22px 6px 8px !important; border-radius: 7px !important; flex-direction: row !important; justify-content: flex-start !important; align-items: center !important; gap: 6px !important; font-size: 13px !important; position: relative !important; background: rgba(15,23,42,0.55) !important; border: 1px solid rgba(255,255,255,0.05) !important; border-left: 2px solid transparent !important; color: #cbd5e1 !important; text-align: left !important; animation: none !important; }',
      '.left-tabs .ltab:hover { background: rgba(51,65,85,0.75) !important; color: #fff !important; border-color: rgba(148,163,184,0.22) !important; }',
      '.left-tabs .ltab.active { background: rgba(59,130,246,0.22) !important; color: #fff !important; border-color: rgba(96,165,250,0.5) !important; border-left: 3px solid #38bdf8 !important; }',
      '.left-tabs .ltab .ltab-lbl { font-size: 10px !important; font-weight: 700 !important; text-transform: none !important; letter-spacing: 0 !important; white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important; opacity: 1 !important; color: inherit !important; text-shadow: none !important; flex: 1 !important; }',
      '.so-fav-star { position: absolute; right: 4px; top: 50%; transform: translateY(-50%); background: none; border: none; color: #475569; font-size: 11px; cursor: pointer; padding: 2px; line-height: 1; opacity: 0.45; transition: opacity .15s, color .15s; }',
      '.left-tabs .ltab:hover .so-fav-star, .so-fav-star.is-fav { opacity: 1; }',
      '.so-fav-star.is-fav { color: #fbbf24; }',
      '.so-more-btn { width: 100%; padding: 5px 8px; margin-top: 2px; border-radius: 6px; border: 1px dashed rgba(139,92,246,0.4); background: rgba(139,92,246,0.08); color: #c4b5fd; font-size: 9.5px; font-weight: 800; cursor: pointer; text-align: center; font-family: inherit; transition: all .15s; }',
      '.so-more-btn:hover { background: rgba(139,92,246,0.22); color: #fff; }',
      '.so-flat-list { display: flex; flex-direction: column; gap: 4px; }',
      '.so-flat-empty { padding: 14px 8px; text-align: center; font-size: 10px; color: #64748b; line-height: 1.5; }',
      '@keyframes soSpotPulse { 0%,100% { box-shadow: 0 0 0 2px #fbbf24, 0 0 18px rgba(251,191,36,0.85); } 50% { box-shadow: 0 0 0 5px #ec4899, 0 0 28px rgba(236,72,153,0.95); } }',
      '.so-spotlight-ring { animation: soSpotPulse 0.75s ease-in-out 4 !important; border-color: #fbbf24 !important; background: rgba(251,191,36,0.2) !important; }',
      '#so-hover-tip { position: fixed; z-index: 999995; width: 256px; pointer-events: none; background: rgba(10,15,28,0.97); backdrop-filter: blur(14px); border: 1px solid rgba(139,92,246,0.45); border-radius: 12px; padding: 10px 12px; color: #e2e8f0; font-family: "Inter",sans-serif; box-shadow: 0 18px 42px rgba(0,0,0,0.68); display: none; }',
      '@media (max-width: 900px) { :root { --sidebar-w: 100% !important; } .left-tabs { width: 132px !important; } }'
    ].join('\n');
    document.head.appendChild(s);
  }

  function ensureHoverTooltip() {
    var tip = document.getElementById('so-hover-tip');
    if (tip) return tip;
    tip = document.createElement('div');
    tip.id = 'so-hover-tip';
    document.body.appendChild(tip);
    return tip;
  }

  function showHoverTip(anchorEl, title, badge, badgeColor, desc) {
    if (!anchorEl || window.innerWidth < 768) return;
    var tip = ensureHoverTooltip();
    var rect = anchorEl.getBoundingClientRect();
    tip.innerHTML =
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:5px;">' +
        '<strong style="font-size:11.5px;color:#fff;">' + title + '</strong>' +
        '<span style="font-size:8.5px;font-weight:800;padding:2px 6px;border-radius:99px;background:' + badgeColor + '28;color:' + badgeColor + ';white-space:nowrap;">' + badge + '</span>' +
      '</div>' +
      '<div style="font-size:10.5px;color:#cbd5e1;line-height:1.45;">' + desc + '</div>';
    tip.style.display = 'block';
    var top = Math.max(58, Math.min(window.innerHeight - 130, rect.top));
    var left = Math.min(window.innerWidth - 270, rect.right + 10);
    tip.style.top = top + 'px';
    tip.style.left = left + 'px';
  }

  function hideHoverTip() {
    var tip = document.getElementById('so-hover-tip');
    if (tip) tip.style.display = 'none';
  }

  function initSidebarOrganizer() {
    var leftTabs = document.getElementById('left-tabs');
    var catalog = window.STUDIO_CATALOG;
    if (!leftTabs || !catalog) return;

    var origButtons = Array.from(leftTabs.querySelectorAll('.ltab'));
    if (!origButtons.length) return;

    injectStyles();

    var btnByTab = Object.create(null);
    origButtons.forEach(function (btn) {
      var tid = btn.getAttribute('data-tab');
      if (!tid) return;
      btnByTab[tid] = btn;
      // Preserve clean single-click handler & add favorite star
      var mod = catalog.getModule(tid);
      if (mod) {
        var lbl = btn.querySelector('.ltab-lbl');
        if (lbl) lbl.textContent = isFr() ? mod.fr : mod.en;
        btn.setAttribute('data-parent-folder-cat', mod.cat);
        btn.removeAttribute('title');
      }
      if (!btn.querySelector('.so-fav-star')) {
        var star = document.createElement('button');
        star.type = 'button';
        star.className = 'so-fav-star';
        star.setAttribute('aria-label', 'Favorite');
        star.textContent = '☆';
        star.onclick = function (e) {
          e.preventDefault();
          e.stopPropagation();
          toggleFav(tid);
          refreshSidebar();
        };
        btn.appendChild(star);
      }
      btn.addEventListener('mouseenter', function () {
        var m = catalog.getModule(tid);
        if (!m) return;
        var c = catalog.getCategory(m.cat);
        showHoverTip(
          btn,
          m.icon + ' ' + (isFr() ? m.fr : m.en),
          c ? (isFr() ? c.fr : c.en) : m.cat,
          c ? c.color : '#8b5cf6',
          isFr() ? m.descFr : m.descEn
        );
      });
      btn.addEventListener('mouseleave', hideHoverTip);
    });

    // Clear container & build sticky control dock + tree container
    leftTabs.innerHTML = '';

    var dock = document.createElement('div');
    dock.className = 'so-dock';
    dock.innerHTML =
      '<div class="so-search-wrap">' +
        '<span class="so-search-ico">🔍</span>' +
        '<input type="search" id="so-search-inp" class="so-search" autocomplete="off">' +
        '<button type="button" id="so-search-clr" class="so-search-clr" aria-label="Clear">✕</button>' +
      '</div>' +
      '<div class="so-mode-row">' +
        '<button type="button" id="so-mode-ess" class="so-mode-btn"></button>' +
        '<button type="button" id="so-mode-all" class="so-mode-btn"></button>' +
      '</div>' +
      '<div class="so-pill-row">' +
        '<button type="button" class="so-pill" data-so-flt="all"></button>' +
        '<button type="button" class="so-pill" data-so-flt="fav"></button>' +
        '<button type="button" class="so-pill" data-so-flt="recent"></button>' +
      '</div>';

    var treeWrap = document.createElement('div');
    treeWrap.id = 'so-tree-wrap';
    treeWrap.style.cssText = 'display:flex;flex-direction:column;gap:2px;';

    // Hidden parking slot so non-displayed .ltab buttons remain in DOM for getElementById / querySelector
    var hiddenPark = document.createElement('div');
    hiddenPark.id = 'so-hidden-park';
    hiddenPark.style.display = 'none';

    leftTabs.appendChild(dock);
    leftTabs.appendChild(treeWrap);
    leftTabs.appendChild(hiddenPark);

    var searchInp = dock.querySelector('#so-search-inp');
    var searchClr = dock.querySelector('#so-search-clr');
    var btnEss = dock.querySelector('#so-mode-ess');
    var btnAll = dock.querySelector('#so-mode-all');
    var fltBtns = dock.querySelectorAll('[data-so-flt]');

    function updateDockLabels() {
      var fr = isFr();
      var total = catalog.moduleList.length;
      var essCount = catalog.moduleList.filter(function (m) { return m.essential; }).length;
      searchInp.placeholder = fr ? ('Chercher ' + total + ' outils...') : ('Search ' + total + ' tools...');
      btnEss.textContent = (fr ? '✨ Top ' : '✨ Top ') + essCount;
      btnAll.textContent = (fr ? '🔥 Tous ' : '🔥 All ') + total;
      btnEss.classList.toggle('active', state.mode === 'essential');
      btnAll.classList.toggle('active', state.mode === 'all');
      fltBtns.forEach(function (b) {
        var f = b.getAttribute('data-so-flt');
        if (f === 'all') b.textContent = fr ? '10 Dossiers' : '10 Folders';
        else if (f === 'fav') b.textContent = fr ? '⭐ Favs' : '⭐ Favs';
        else if (f === 'recent') b.textContent = fr ? '🕒 Récents' : '🕒 Recent';
        b.classList.toggle('active', state.filter === f);
      });
    }

    function updateTabLabelsAndStars() {
      var fr = isFr();
      var favs = loadList(FAV_KEY);
      Object.keys(btnByTab).forEach(function (tid) {
        var btn = btnByTab[tid];
        var mod = catalog.getModule(tid);
        if (mod) {
          var lbl = btn.querySelector('.ltab-lbl');
          if (lbl) lbl.textContent = fr ? mod.fr : mod.en;
        }
        var star = btn.querySelector('.so-fav-star');
        if (star) {
          var isF = favs.indexOf(tid) !== -1;
          star.textContent = isF ? '★' : '☆';
          star.classList.toggle('is-fav', isF);
        }
      });
    }

    function parkAllButtons() {
      Object.keys(btnByTab).forEach(function (tid) {
        hiddenPark.appendChild(btnByTab[tid]);
      });
    }

    function refreshSidebar() {
      var fr = isFr();
      updateDockLabels();
      updateTabLabelsAndStars();
      parkAllButtons();
      treeWrap.innerHTML = '';
      hideHoverTip();

      var q = state.query.trim().toLowerCase();
      searchClr.style.display = q ? 'block' : 'none';

      // Flat search OR Favorites OR Recent view
      if (q || state.filter === 'fav' || state.filter === 'recent') {
        var list = [];
        if (q) {
          var terms = q.split(/\s+/).filter(Boolean);
          list = catalog.moduleList.filter(function (m) {
            var c = catalog.getCategory(m.cat);
            var hay = (
              m.tab + ' ' + m.en + ' ' + m.fr + ' ' +
              m.descEn + ' ' + m.descFr + ' ' +
              (c ? (c.en + ' ' + c.fr + ' ' + c.keywords) : '')
            ).toLowerCase();
            return terms.every(function (t) { return hay.indexOf(t) !== -1; });
          });
        } else if (state.filter === 'fav') {
          var favs = loadList(FAV_KEY);
          list = favs.map(function (id) { return catalog.getModule(id); }).filter(Boolean);
        } else {
          var rec = loadList(REC_KEY);
          list = rec.map(function (id) { return catalog.getModule(id); }).filter(Boolean);
        }

        var flat = document.createElement('div');
        flat.className = 'so-flat-list';
        if (!list.length) {
          var empty = document.createElement('div');
          empty.className = 'so-flat-empty';
          empty.textContent = q
            ? (fr ? 'Aucun module trouvé.' : 'No matching modules.')
            : (state.filter === 'fav'
              ? (fr ? 'Cliquez ☆ sur un module pour l\'ajouter aux favoris.' : 'Click ☆ on any tool to pin favorites.')
              : (fr ? 'Vos modules ouverts récemment apparaîtront ici.' : 'Recently opened tools will appear here.'));
          flat.appendChild(empty);
        } else {
          list.forEach(function (m) {
            if (btnByTab[m.tab]) flat.appendChild(btnByTab[m.tab]);
          });
        }
        treeWrap.appendChild(flat);
        return;
      }

      // Standard 10-Compartment Accordion View
      catalog.categories.forEach(function (cat) {
        var allInCat = catalog.getByCategory(cat.id, false).filter(function (m) { return !!btnByTab[m.tab]; });
        if (!allInCat.length) return;

        var showFull = state.mode === 'all' || !!state.expandedFullCats[cat.id];
        var visibleInCat = showFull ? allInCat : allInCat.filter(function (m) { return m.essential; });
        if (!visibleInCat.length) visibleInCat = allInCat.slice(0, 5);

        // Always keep the currently active tab visible inside its compartment!
        if (window.activeTab && catalog.getModule(window.activeTab) && catalog.getModule(window.activeTab).cat === cat.id) {
          if (!visibleInCat.some(function (m) { return m.tab === window.activeTab; })) {
            visibleInCat = [catalog.getModule(window.activeTab)].concat(visibleInCat);
          }
        }

        var isOpen = state.openCat === cat.id;

        var folder = document.createElement('button');
        folder.type = 'button';
        folder.className = 'cat-folder' + (isOpen ? ' active' : '');
        folder.setAttribute('data-cat', cat.id);
        folder.style.setProperty('--cat-col', cat.color);
        folder.innerHTML =
          '<span class="cat-folder-ico">' + cat.icon + '</span>' +
          '<span class="cat-folder-name">' + (fr ? cat.fr : cat.en) + '</span>' +
          '<span class="cat-folder-cnt">' + (showFull ? allInCat.length : (visibleInCat.length + '/' + allInCat.length)) + '</span>' +
          '<span class="cat-arrow">▼</span>';

        folder.addEventListener('mouseenter', function () {
          showHoverTip(
            folder,
            cat.icon + ' ' + (fr ? cat.fr : cat.en),
            allInCat.length + (fr ? ' outils' : ' tools'),
            cat.color,
            fr ? cat.descFr : cat.descEn
          );
        });
        folder.addEventListener('mouseleave', hideHoverTip);

        var content = document.createElement('div');
        content.className = 'cat-content' + (isOpen ? ' open' : '');
        content.setAttribute('data-cat-content', cat.id);
        content.style.borderLeftColor = cat.color + '44';

        visibleInCat.forEach(function (m) {
          var b = btnByTab[m.tab];
          if (b) content.appendChild(b);
        });

        if (!showFull && allInCat.length > visibleInCat.length) {
          var moreBtn = document.createElement('button');
          moreBtn.type = 'button';
          moreBtn.className = 'so-more-btn';
          moreBtn.textContent = fr
            ? ('+ Voir les ' + allInCat.length + ' outils ▾')
            : ('+ Show all ' + allInCat.length + ' tools ▾');
          moreBtn.onclick = function (e) {
            e.stopPropagation();
            state.expandedFullCats[cat.id] = true;
            state.openCat = cat.id;
            refreshSidebar();
          };
          content.appendChild(moreBtn);
        }

        folder.onclick = function () {
          state.openCat = (state.openCat === cat.id) ? null : cat.id;
          refreshSidebar();
        };

        treeWrap.appendChild(folder);
        treeWrap.appendChild(content);
      });
    }

    // Bind dock controls
    searchInp.addEventListener('input', function () {
      state.query = searchInp.value || '';
      refreshSidebar();
    });
    searchClr.addEventListener('click', function () {
      state.query = '';
      searchInp.value = '';
      refreshSidebar();
      searchInp.focus();
    });
    btnEss.addEventListener('click', function () {
      state.mode = 'essential';
      state.expandedFullCats = Object.create(null);
      try { localStorage.setItem(MODE_KEY, 'essential'); } catch (e) {}
      refreshSidebar();
    });
    btnAll.addEventListener('click', function () {
      state.mode = 'all';
      try { localStorage.setItem(MODE_KEY, 'all'); } catch (e) {}
      refreshSidebar();
    });
    fltBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        state.filter = b.getAttribute('data-so-flt');
        state.query = '';
        searchInp.value = '';
        refreshSidebar();
      });
    });

    // Public Spotlight Locator API for IA Guide Bot & Ctrl+K!
    function revealTab(tabId, shouldOpen) {
      var mod = catalog.getModule(tabId);
      if (!mod) return false;

      // Ensure left panel is visible
      var leftPanel = document.getElementById('left-panel');
      if (leftPanel && leftPanel.classList.contains('collapsed')) {
        leftPanel.classList.remove('collapsed');
      }

      state.filter = 'all';
      state.query = '';
      searchInp.value = '';
      state.openCat = mod.cat;
      if (!mod.essential && state.mode === 'essential') {
        state.expandedFullCats[mod.cat] = true;
      }
      refreshSidebar();

      if (shouldOpen !== false && typeof window.renderTab === 'function') {
        window.renderTab(tabId);
      }

      var targetBtn = btnByTab[tabId];
      if (targetBtn) {
        setTimeout(function () {
          try { targetBtn.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
          targetBtn.classList.remove('so-spotlight-ring');
          void targetBtn.offsetWidth;
          targetBtn.classList.add('so-spotlight-ring');
          setTimeout(function () { targetBtn.classList.remove('so-spotlight-ring'); }, 3200);
        }, 60);
      }
      return true;
    }

    function openCategory(catId) {
      var leftPanel = document.getElementById('left-panel');
      if (leftPanel && leftPanel.classList.contains('collapsed')) {
        leftPanel.classList.remove('collapsed');
      }
      state.filter = 'all';
      state.query = '';
      searchInp.value = '';
      state.openCat = catId;
      refreshSidebar();
      var folder = treeWrap.querySelector('.cat-folder[data-cat="' + catId + '"]');
      if (folder) {
        setTimeout(function () {
          try { folder.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {}
          folder.classList.add('so-spotlight-ring');
          setTimeout(function () { folder.classList.remove('so-spotlight-ring'); }, 2500);
        }, 50);
      }
    }

    // Highlight any Topbar / Magic Bar / Preview UI button
    function spotlightElement(elId) {
      var el = document.getElementById(elId);
      if (!el) return false;
      try { el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' }); } catch (e) {}
      el.classList.remove('so-spotlight-ring');
      void el.offsetWidth;
      el.classList.add('so-spotlight-ring');
      setTimeout(function () { el.classList.remove('so-spotlight-ring'); }, 3200);
      return true;
    }

    window.StudioSidebar = {
      refresh: refreshSidebar,
      revealTab: revealTab,
      openCategory: openCategory,
      spotlightElement: spotlightElement,
      getMode: function () { return state.mode; },
      setMode: function (m) {
        state.mode = m === 'all' ? 'all' : 'essential';
        try { localStorage.setItem(STORE_MODE, state.mode); } catch (e) {}
        refreshSidebar();
      }
    };

    // Hook window.renderTab cleanly to keep active folder & recents in sync
    var origRenderTab = window.renderTab;
    window.renderTab = function (tabId) {
      recordRecent(tabId);
      Object.keys(btnByTab).forEach(function (k) {
        btnByTab[k].classList.toggle('active', k === tabId);
      });
      var mod = catalog.getModule(tabId);
      if (mod) {
        state.openCat = mod.cat;
        if (!mod.essential && state.mode === 'essential') {
          state.expandedFullCats[mod.cat] = true;
        }
      }
      var res = typeof origRenderTab === 'function' ? origRenderTab(tabId) : undefined;
      refreshSidebar();
      return res;
    };

    // Hook window.applyLang so EN <-> FR updates all 10 compartments + labels immediately
    var origApplyLang = window.applyLang;
    window.applyLang = function () {
      if (typeof origApplyLang === 'function') origApplyLang();
      refreshSidebar();
    };

    // Initial render
    if (window.activeTab && catalog.getModule(window.activeTab)) {
      state.openCat = catalog.getModule(window.activeTab).cat;
    }
    refreshSidebar();
  }

  var __soBooted = false;
  function bootSidebar() {
    if (__soBooted) return;
    __soBooted = true;
    initSidebarOrganizer();
  }
  document.addEventListener('DOMContentLoaded', function () {
    setTimeout(bootSidebar, 120);
  });
  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    setTimeout(bootSidebar, 120);
  }
})();
