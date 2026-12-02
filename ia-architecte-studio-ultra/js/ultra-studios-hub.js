/**
 * IA ARCHITECTE STUDIO ULTRA v3.0 — Studios Hub (8 Compartments Visual Launcher)
 * Replaces the 92-button scrolling topbar carousel with a crystal-clear, searchable,
 * bilingual EN / FR launcher featuring:
 *  • 8 logical compartments covering ALL 84 tools (zero deletions)
 *  • ✨ Essential (Top 25) vs 🔥 All 84 views, ⭐ Favorites, 🕒 Recent
 *  • 🎯 6 "Build by Goal" Guided Workflow Recipes
 *  • Spotlight helper for ULTRA AI Guide Bot v3.0
 */
(function () {
  'use strict';

  var FAV_KEY = 'ultra_fav_tools_v3';
  var REC_KEY = 'ultra_recent_tools_v3';

  var state = {
    open: false,
    activeView: 'essential', // 'essential' | 'all' | 'favorites' | 'recent' | 'recipes' | categoryId
    query: '',
    activeRecipe: null
  };

  function isFr() {
    var l = (typeof window.currentLang === 'string' && window.currentLang) ||
      localStorage.getItem('ultra_lang') ||
      window.lang || 'en';
    return String(l).toLowerCase().startsWith('fr');
  }

  function norm(s) {
    return String(s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  function getFavs() {
    try {
      var a = JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
      return Array.isArray(a) ? a : [];
    } catch (e) { return []; }
  }

  function toggleFav(toolId) {
    var favs = getFavs();
    var idx = favs.indexOf(toolId);
    if (idx >= 0) favs.splice(idx, 1);
    else favs.unshift(toolId);
    try { localStorage.setItem(FAV_KEY, JSON.stringify(favs)); } catch (e) {}
    renderHubContent();
  }

  function getRecents() {
    try {
      var a = JSON.parse(localStorage.getItem(REC_KEY) || '[]');
      return Array.isArray(a) ? a : [];
    } catch (e) { return []; }
  }

  function injectStyles() {
    if (document.getElementById('ultra-studios-hub-css')) return;
    var st = document.createElement('style');
    st.id = 'ultra-studios-hub-css';
    st.textContent =
      '#ultra-studios-hub-modal{position:fixed;inset:0;z-index:99900;background:rgba(2,6,23,0.82);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);display:none;align-items:center;justify-content:center;padding:18px;font-family:Inter,system-ui,-apple-system,sans-serif;}' +
      '#ultra-studios-hub-modal.open{display:flex;}' +
      '.ush-shell{width:1080px;max-width:96vw;height:84vh;max-height:760px;background:linear-gradient(155deg,#0b1121 0%,#050914 100%);border:1px solid rgba(139,92,246,0.42);border-radius:20px;box-shadow:0 34px 90px rgba(0,0,0,0.85),0 0 0 1px rgba(255,255,255,0.04);display:flex;flex-direction:column;overflow:hidden;color:#f1f5f9;}' +
      '.ush-header{display:flex;align-items:center;gap:12px;padding:14px 18px;border-bottom:1px solid rgba(255,255,255,0.08);background:rgba(15,23,42,0.88);flex-shrink:0;flex-wrap:wrap;}' +
      '.ush-title-wrap{display:flex;align-items:center;gap:10px;}' +
      '.ush-title{font-size:15px;font-weight:900;letter-spacing:-0.2px;color:#fff;}' +
      '.ush-badge{font-size:10px;font-weight:800;padding:3px 9px;border-radius:999px;background:rgba(139,92,246,0.2);border:1px solid rgba(139,92,246,0.45);color:#c4b5fd;}' +
      '.ush-search-wrap{flex:1;min-width:220px;max-width:420px;position:relative;margin-left:auto;}' +
      '.ush-search{width:100%;background:rgba(2,6,23,0.75);border:1px solid rgba(139,92,246,0.35);border-radius:10px;padding:8px 12px 8px 34px;color:#f8fafc;font-size:12.5px;outline:none;transition:border-color .18s;}' +
      '.ush-search:focus{border-color:#8b5cf6;box-shadow:0 0 0 3px rgba(139,92,246,0.18);}' +
      '.ush-search-ic{position:absolute;left:11px;top:50%;transform:translateY(-50%);font-size:13px;opacity:0.7;pointer-events:none;}' +
      '.ush-close{background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);color:#cbd5e1;width:32px;height:32px;border-radius:9px;font-size:15px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .15s;}' +
      '.ush-close:hover{background:rgba(239,68,68,0.2);border-color:rgba(239,68,68,0.5);color:#fca5a5;}' +
      '.ush-body{flex:1;min-height:0;display:flex;overflow:hidden;}' +
      '.ush-sidebar{width:242px;flex-shrink:0;border-right:1px solid rgba(255,255,255,0.07);background:rgba(8,13,26,0.85);padding:12px 10px;overflow-y:auto;display:flex;flex-direction:column;gap:4px;}' +
      '.ush-nav-section{font-size:9.5px;font-weight:800;text-transform:uppercase;letter-spacing:0.9px;color:#64748b;padding:8px 10px 4px;}' +
      '.ush-nav-btn{width:100%;display:flex;align-items:center;gap:9px;padding:8px 10px;border-radius:10px;border:1px solid transparent;background:transparent;color:#cbd5e1;font-size:12px;font-weight:600;cursor:pointer;text-align:left;transition:all .15s;}' +
      '.ush-nav-btn:hover{background:rgba(255,255,255,0.05);color:#fff;}' +
      '.ush-nav-btn.active{background:rgba(139,92,246,0.18);border-color:rgba(139,92,246,0.48);color:#fff;font-weight:700;}' +
      '.ush-nav-ic{font-size:15px;width:20px;text-align:center;flex-shrink:0;}' +
      '.ush-nav-lbl{flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}' +
      '.ush-nav-cnt{font-size:10px;font-weight:800;padding:2px 6px;border-radius:999px;background:rgba(255,255,255,0.07);color:#94a3b8;}' +
      '.ush-nav-btn.active .ush-nav-cnt{background:rgba(139,92,246,0.35);color:#e9d5ff;}' +
      '.ush-main{flex:1;min-width:0;overflow-y:auto;padding:16px 20px 24px;display:flex;flex-direction:column;gap:14px;}' +
      '.ush-view-hdr{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap;}' +
      '.ush-view-title{font-size:17px;font-weight:900;color:#fff;display:flex;align-items:center;gap:8px;}' +
      '.ush-view-desc{font-size:12px;color:#94a3b8;margin-top:3px;line-height:1.45;}' +
      '.ush-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(248px,1fr));gap:11px;}' +
      '.ush-card{background:rgba(15,23,42,0.82);border:1px solid rgba(255,255,255,0.08);border-radius:13px;padding:13px 14px;display:flex;flex-direction:column;gap:8px;cursor:pointer;transition:all .18s;position:relative;}' +
      '.ush-card:hover{border-color:rgba(139,92,246,0.6);transform:translateY(-2px);background:rgba(24,34,58,0.92);box-shadow:0 12px 26px rgba(0,0,0,0.45);}' +
      '.ush-card-top{display:flex;align-items:center;gap:9px;}' +
      '.ush-card-ic{width:34px;height:34px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:17px;flex-shrink:0;background:rgba(139,92,246,0.14);border:1px solid rgba(139,92,246,0.28);}' +
      '.ush-card-name{font-size:12.5px;font-weight:800;color:#f8fafc;line-height:1.25;flex:1;min-width:0;}' +
      '.ush-fav-btn{background:transparent;border:none;font-size:14px;cursor:pointer;color:#64748b;padding:2px 4px;border-radius:6px;transition:transform .15s,color .15s;}' +
      '.ush-fav-btn:hover{transform:scale(1.2);color:#fbbf24;}' +
      '.ush-fav-btn.on{color:#fbbf24;}' +
      '.ush-card-desc{font-size:11.5px;color:#94a3b8;line-height:1.45;flex:1;}' +
      '.ush-card-foot{display:flex;align-items:center;justify-content:space-between;gap:6px;padding-top:4px;border-top:1px solid rgba(255,255,255,0.05);}' +
      '.ush-cat-pill{font-size:9.5px;font-weight:700;padding:2px 7px;border-radius:999px;border:1px solid rgba(255,255,255,0.14);}' +
      '.ush-open-lbl{font-size:11px;font-weight:800;color:#a78bfa;}' +
      '.ush-recipes-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:12px;}' +
      '.ush-recipe-card{background:rgba(15,23,42,0.88);border:1px solid rgba(255,255,255,0.1);border-radius:14px;padding:15px;display:flex;flex-direction:column;gap:10px;}' +
      '.ush-recipe-steps{display:flex;flex-direction:column;gap:6px;}' +
      '.ush-recipe-step-btn{display:flex;align-items:center;gap:8px;padding:7px 10px;border-radius:9px;border:1px solid rgba(255,255,255,0.08);background:rgba(255,255,255,0.03);color:#e2e8f0;font-size:11.5px;font-weight:700;cursor:pointer;text-align:left;transition:all .15s;}' +
      '.ush-recipe-step-btn:hover{background:rgba(139,92,246,0.2);border-color:rgba(139,92,246,0.55);color:#fff;}' +
      '.ush-step-num{width:19px;height:19px;border-radius:50%;background:rgba(139,92,246,0.28);color:#ddd6fe;font-size:10px;font-weight:900;display:flex;align-items:center;justify-content:center;flex-shrink:0;}' +
      '.ultra-spotlight-ring{outline:3px solid #a855f7 !important;outline-offset:2px !important;box-shadow:0 0 0 6px rgba(168,85,247,0.35),0 0 28px rgba(56,189,248,0.65) !important;transition:box-shadow .2s ease !important;position:relative;z-index:50 !important;}' +
      '@media(max-width:760px){.ush-body{flex-direction:column;}.ush-sidebar{width:100%;max-height:140px;flex-direction:row;overflow-x:auto;border-right:none;border-bottom:1px solid rgba(255,255,255,0.08);}.ush-nav-section{display:none;}.ush-nav-btn{width:auto;flex-shrink:0;}}';
    document.head.appendChild(st);
  }

  function buildModal() {
    if (document.getElementById('ultra-studios-hub-modal')) return;
    injectStyles();

    var overlay = document.createElement('div');
    overlay.id = 'ultra-studios-hub-modal';
    overlay.onclick = function (e) { if (e.target === overlay) closeHub(); };

    var shell = document.createElement('div');
    shell.className = 'ush-shell';

    var hdr = document.createElement('div');
    hdr.className = 'ush-header';
    hdr.innerHTML =
      '<div class="ush-title-wrap">' +
        '<span style="font-size:20px;">🗂️</span>' +
        '<span class="ush-title" id="ush-title-txt">Studios Hub</span>' +
        '<span class="ush-badge" id="ush-count-badge">84 tools · 8 compartments</span>' +
      '</div>' +
      '<div class="ush-search-wrap">' +
        '<span class="ush-search-ic">🔍</span>' +
        '<input type="text" id="ush-search-inp" class="ush-search" autocomplete="off" spellcheck="false" />' +
      '</div>' +
      '<button type="button" class="ush-close" id="ush-close-btn" aria-label="Close">✕</button>';

    var body = document.createElement('div');
    body.className = 'ush-body';

    var sidebar = document.createElement('div');
    sidebar.className = 'ush-sidebar';
    sidebar.id = 'ush-sidebar';

    var main = document.createElement('div');
    main.className = 'ush-main';
    main.id = 'ush-main';

    body.appendChild(sidebar);
    body.appendChild(main);
    shell.appendChild(hdr);
    shell.appendChild(body);
    overlay.appendChild(shell);
    document.body.appendChild(overlay);

    var closeBtn = document.getElementById('ush-close-btn');
    if (closeBtn) closeBtn.onclick = closeHub;

    var searchInp = document.getElementById('ush-search-inp');
    if (searchInp) {
      searchInp.oninput = function () {
        state.query = this.value;
        renderHubContent();
      };
      searchInp.onkeydown = function (e) {
        if (e.key === 'Escape') closeHub();
      };
    }
  }

  function renderSidebar() {
    var sb = document.getElementById('ush-sidebar');
    var cat = window.ULTRA_CATALOG;
    if (!sb || !cat) return;
    var fr = isFr();
    var favCount = getFavs().length;
    var recCount = getRecents().length;
    var essCount = cat.getEssential().length;
    var allCount = cat.tools.length;

    sb.innerHTML = '';

    function addSection(txt) {
      var d = document.createElement('div');
      d.className = 'ush-nav-section';
      d.textContent = txt;
      sb.appendChild(d);
    }

    function addBtn(viewId, icon, label, count, color) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'ush-nav-btn' + (state.activeView === viewId && !state.query.trim() ? ' active' : '');
      b.dataset.view = viewId;
      if (color && state.activeView === viewId && !state.query.trim()) {
        b.style.borderColor = color + '88';
        b.style.background = color + '22';
      }
      b.innerHTML =
        '<span class="ush-nav-ic">' + icon + '</span>' +
        '<span class="ush-nav-lbl">' + label + '</span>' +
        '<span class="ush-nav-cnt">' + count + '</span>';
      b.onclick = function () {
        state.activeView = viewId;
        state.query = '';
        var inp = document.getElementById('ush-search-inp');
        if (inp) inp.value = '';
        renderHubContent();
      };
      sb.appendChild(b);
    }

    addSection(fr ? 'Vues Rapides' : 'Quick Views');
    addBtn('essential', '✨', fr ? 'Essentiels (Top)' : 'Essential (Top)', essCount, '#8b5cf6');
    addBtn('recipes', '🎯', fr ? 'Recettes par Objectif' : 'Build by Goal', cat.recipes.length, '#10b981');
    addBtn('all', '🔥', fr ? 'Tous les Outils' : 'All Studio Tools', allCount, '#38bdf8');
    if (favCount > 0) addBtn('favorites', '⭐', fr ? 'Favoris' : 'Favorites', favCount, '#f59e0b');
    if (recCount > 0) addBtn('recent', '🕒', fr ? 'Récents' : 'Recent', recCount, '#a78bfa');

    addSection(fr ? '8 Compartiments' : '8 Compartments');
    cat.categories.forEach(function (c) {
      var cnt = cat.getByCategory(c.id, false).length;
      addBtn(c.id, c.icon, fr ? c.fr : c.en, cnt, c.color);
    });
  }

  function renderToolCard(tool, cat, favs, fr) {
    var cObj = cat.getCategory(tool.cat) || { color: '#8b5cf6', en: tool.cat, fr: tool.cat, icon: '✨' };
    var isFav = favs.indexOf(tool.id) !== -1;

    var card = document.createElement('div');
    card.className = 'ush-card';
    card.dataset.toolId = tool.id;
    card.onclick = function () {
      closeHub();
      cat.launchTool(tool.id);
    };

    var top = document.createElement('div');
    top.className = 'ush-card-top';

    var ic = document.createElement('div');
    ic.className = 'ush-card-ic';
    ic.style.background = cObj.color + '20';
    ic.style.borderColor = cObj.color + '55';
    ic.textContent = tool.icon;

    var name = document.createElement('div');
    name.className = 'ush-card-name';
    name.textContent = fr ? tool.fr : tool.en;

    var favBtn = document.createElement('button');
    favBtn.type = 'button';
    favBtn.className = 'ush-fav-btn' + (isFav ? ' on' : '');
    favBtn.title = fr ? 'Ajouter aux favoris' : 'Toggle favorite';
    favBtn.textContent = isFav ? '★' : '☆';
    favBtn.onclick = function (e) {
      e.stopPropagation();
      toggleFav(tool.id);
    };

    top.appendChild(ic);
    top.appendChild(name);
    top.appendChild(favBtn);

    var desc = document.createElement('div');
    desc.className = 'ush-card-desc';
    desc.textContent = fr ? tool.descFr : tool.descEn;

    var foot = document.createElement('div');
    foot.className = 'ush-card-foot';

    var pill = document.createElement('span');
    pill.className = 'ush-cat-pill';
    pill.style.color = cObj.color;
    pill.style.borderColor = cObj.color + '55';
    pill.style.background = cObj.color + '14';
    pill.textContent = cObj.icon + ' ' + (fr ? cObj.fr : cObj.en);

    var openLbl = document.createElement('span');
    openLbl.className = 'ush-open-lbl';
    openLbl.textContent = fr ? 'Ouvrir →' : 'Open →';

    foot.appendChild(pill);
    foot.appendChild(openLbl);

    card.appendChild(top);
    card.appendChild(desc);
    card.appendChild(foot);
    return card;
  }

  function renderRecipesView(main, cat, fr) {
    var hdr = document.createElement('div');
    hdr.className = 'ush-view-hdr';
    hdr.innerHTML =
      '<div>' +
        '<div class="ush-view-title">🎯 ' + (fr ? 'Recettes par Objectif (Flux Guidés)' : 'Build by Goal (Guided Workflows)') + '</div>' +
        '<div class="ush-view-desc">' + (fr ? 'Vous ne savez pas quels outils combiner ? Suivez un parcours en 4 étapes conçu pour votre objectif :' : 'Not sure which tools to combine? Follow a curated 4-step workflow tailored to your goal:') + '</div>' +
      '</div>';
    main.appendChild(hdr);

    var grid = document.createElement('div');
    grid.className = 'ush-recipes-grid';

    cat.recipes.forEach(function (rec) {
      var card = document.createElement('div');
      card.className = 'ush-recipe-card';
      card.style.borderColor = rec.color + '44';

      var head = document.createElement('div');
      head.innerHTML =
        '<div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;">' +
          '<span style="font-size:20px;">' + rec.icon + '</span>' +
          '<strong style="font-size:14px;color:#fff;">' + (fr ? rec.fr : rec.en) + '</strong>' +
        '</div>' +
        '<div style="font-size:11.5px;color:#94a3b8;line-height:1.4;">' + (fr ? rec.descFr : rec.descEn) + '</div>';
      card.appendChild(head);

      var stepsWrap = document.createElement('div');
      stepsWrap.className = 'ush-recipe-steps';
      rec.steps.forEach(function (tid, idx) {
        var tool = cat.getTool(tid);
        if (!tool) return;
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'ush-recipe-step-btn';
        b.innerHTML =
          '<span class="ush-step-num" style="background:' + rec.color + '30;color:' + rec.color + ';">' + (idx + 1) + '</span>' +
          '<span>' + tool.icon + '</span>' +
          '<span style="flex:1;">' + (fr ? tool.fr : tool.en) + '</span>' +
          '<span style="font-size:10px;color:#94a3b8;">→</span>';
        b.onclick = function () {
          closeHub();
          cat.launchTool(tool.id);
        };
        stepsWrap.appendChild(b);
      });

      card.appendChild(stepsWrap);
      grid.appendChild(card);
    });

    main.appendChild(grid);
  }

  function renderHubContent() {
    var cat = window.ULTRA_CATALOG;
    var main = document.getElementById('ush-main');
    if (!cat || !main) return;
    var fr = isFr();

    var titleEl = document.getElementById('ush-title-txt');
    var badgeEl = document.getElementById('ush-count-badge');
    var searchInp = document.getElementById('ush-search-inp');
    if (titleEl) titleEl.textContent = fr ? 'Studios Hub ULTRA' : 'ULTRA Studios Hub';
    if (badgeEl) badgeEl.textContent = cat.tools.length + (fr ? ' outils · 8 compartiments' : ' tools · 8 compartments');
    if (searchInp) searchInp.placeholder = fr ? 'Chercher un outil (ex: 3D, jeux, sécurité, Stripe, SEO, PDF)...' : 'Search any tool (e.g. 3D, games, security, Stripe, SEO, PDF)...';

    renderSidebar();
    main.innerHTML = '';

    var q = norm(state.query);
    var favs = getFavs();

    // Live Search Mode
    if (q) {
      var tokens = q.split(/\s+/).filter(Boolean);
      var matches = cat.tools.filter(function (t) {
        var cObj = cat.getCategory(t.cat);
        var hay = norm([t.id, t.en, t.fr, t.descEn, t.descFr, t.tags, cObj ? (cObj.en + ' ' + cObj.fr + ' ' + cObj.keywords) : ''].join(' '));
        return tokens.every(function (tk) { return hay.indexOf(tk) !== -1; });
      });

      var sh = document.createElement('div');
      sh.className = 'ush-view-hdr';
      sh.innerHTML =
        '<div>' +
          '<div class="ush-view-title">🔍 ' + (fr ? 'Résultats pour « ' + state.query + ' »' : 'Results for "' + state.query + '"') + ' (' + matches.length + ')</div>' +
        '</div>';
      main.appendChild(sh);

      if (!matches.length) {
        var empty = document.createElement('div');
        empty.style.cssText = 'padding:36px 20px;text-align:center;color:#64748b;font-size:13px;';
        empty.textContent = fr
          ? 'Aucun outil trouvé. Essayez un autre mot-clé ou demandez à ULTRA AI Guide Bot.'
          : 'No matching tools found. Try another keyword or ask ULTRA AI Guide Bot.';
        main.appendChild(empty);
        return;
      }

      var sgrid = document.createElement('div');
      sgrid.className = 'ush-grid';
      matches.forEach(function (t) { sgrid.appendChild(renderToolCard(t, cat, favs, fr)); });
      main.appendChild(sgrid);
      return;
    }

    // Build by Goal Recipes View
    if (state.activeView === 'recipes') {
      renderRecipesView(main, cat, fr);
      return;
    }

    // Tool Grid Views
    var tools = [];
    var vTitle = '';
    var vDesc = '';

    if (state.activeView === 'essential') {
      tools = cat.getEssential();
      vTitle = '✨ ' + (fr ? 'Outils Essentiels du Studio (' + tools.length + ')' : 'Essential Flagship Tools (' + tools.length + ')');
      vDesc = fr
        ? 'Les outils les plus puissants pour créer, styliser, auditer et publier rapidement. Choisissez un compartiment à gauche pour voir les ' + cat.tools.length + ' outils.'
        : 'The fastest flagship tools to build, style, audit, and ship. Pick any of the 8 compartments on the left to browse all ' + cat.tools.length + ' tools.';
    } else if (state.activeView === 'all') {
      tools = cat.tools;
      vTitle = '🔥 ' + (fr ? 'Catalogue Complet (' + tools.length + ' Outils)' : 'Complete Studio Catalog (' + tools.length + ' Tools)');
      vDesc = fr
        ? 'Tous les studios et générateurs de IA Architecte Studio ULTRA, sans aucune suppression.'
        : 'Every single studio, engine, and generator inside IA Architecte Studio ULTRA.';
    } else if (state.activeView === 'favorites') {
      tools = favs.map(function (id) { return cat.getTool(id); }).filter(Boolean);
      vTitle = '⭐ ' + (fr ? 'Mes Outils Favoris (' + tools.length + ')' : 'My Favorite Tools (' + tools.length + ')');
      vDesc = fr ? 'Cliquez sur ☆ sur n\'importe quelle carte pour l\'épingler ici.' : 'Click ☆ on any tool card to pin it here.';
    } else if (state.activeView === 'recent') {
      tools = getRecents().map(function (id) { return cat.getTool(id); }).filter(Boolean);
      vTitle = '🕒 ' + (fr ? 'Utilisés Récemment (' + tools.length + ')' : 'Recently Used (' + tools.length + ')');
      vDesc = fr ? 'Accès rapide à vos derniers studios ouverts.' : 'Quick return to your recently launched studios.';
    } else {
      var cObj = cat.getCategory(state.activeView);
      if (cObj) {
        tools = cat.getByCategory(cObj.id, false);
        vTitle = cObj.icon + ' ' + (fr ? cObj.fr : cObj.en) + ' (' + tools.length + ')';
        vDesc = fr ? cObj.descFr : cObj.descEn;
      }
    }

    var hdr = document.createElement('div');
    hdr.className = 'ush-view-hdr';
    hdr.innerHTML =
      '<div>' +
        '<div class="ush-view-title">' + vTitle + '</div>' +
        '<div class="ush-view-desc">' + vDesc + '</div>' +
      '</div>';
    main.appendChild(hdr);

    var grid = document.createElement('div');
    grid.className = 'ush-grid';
    tools.forEach(function (t) { grid.appendChild(renderToolCard(t, cat, favs, fr)); });
    main.appendChild(grid);
  }

  function openHub(viewOrCatId) {
    buildModal();
    if (viewOrCatId) {
      state.activeView = viewOrCatId;
    }
    state.query = '';
    var inp = document.getElementById('ush-search-inp');
    if (inp) inp.value = '';
    renderHubContent();
    var overlay = document.getElementById('ultra-studios-hub-modal');
    if (overlay) overlay.classList.add('open');
    state.open = true;
    if (inp) setTimeout(function () { inp.focus(); }, 40);
  }

  function closeHub() {
    var overlay = document.getElementById('ultra-studios-hub-modal');
    if (overlay) overlay.classList.remove('open');
    state.open = false;
  }

  function spotlightElement(elId) {
    var el = document.getElementById(elId);
    if (!el) return false;
    try { el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' }); } catch (e) {}
    el.classList.remove('ultra-spotlight-ring');
    void el.offsetWidth;
    el.classList.add('ultra-spotlight-ring');
    setTimeout(function () { el.classList.remove('ultra-spotlight-ring'); }, 3200);
    return true;
  }

  function updateTopbarLabels() {
    var fr = isFr();
    var hubLbl = document.getElementById('tb-studios-hub-lbl');
    if (hubLbl) hubLbl.textContent = fr ? 'Studios (84)' : 'Studios (84)';
    var appLbl = document.getElementById('tb-app-hub-lbl');
    if (appLbl) appLbl.textContent = fr ? 'Apps (28+)' : 'App Hub (28+)';
    var agLbl = document.getElementById('tb-agency-lbl');
    if (agLbl) agLbl.textContent = fr ? 'Agence IA (50)' : 'AI Agency (50)';
    var wizLbl = document.getElementById('tb-wizard-lbl');
    if (wizLbl) wizLbl.textContent = fr ? 'Assistant' : 'Wizard';
    var copLbl = document.getElementById('btn-toggle-copilot-lbl');
    if (copLbl) copLbl.textContent = fr ? 'Copilote & Blocs' : 'Copilot & Snippets';
    var qsTitle = document.getElementById('qs-empty-title');
    if (qsTitle) qsTitle.textContent = fr ? 'Prêt à créer avec Studio ULTRA v3.0' : 'Ready to Build with Studio ULTRA v3.0';
    var qsSub = document.getElementById('qs-empty-sub');
    if (qsSub) qsSub.textContent = fr
      ? 'Décrivez votre idée à gauche ou démarrez en 1 clic ci-dessous :'
      : 'Describe your idea on the left or jump straight in with 1 click below:';
    if (state.open) renderHubContent();
  }

  function init() {
    buildModal();
    updateTopbarLabels();
    // Hook toggleLangUI so EN <-> FR always syncs Hub & clean Topbar labels
    if (typeof window.toggleLangUI === 'function' && !window.toggleLangUI.__ushWrapped) {
      var orig = window.toggleLangUI;
      var wrapped = function () {
        var r = orig.apply(this, arguments);
        updateTopbarLabels();
        return r;
      };
      wrapped.__ushWrapped = true;
      window.toggleLangUI = wrapped;
    }
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && state.open) closeHub();
  });

  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    setTimeout(init, 80);
  } else {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 80); });
  }

  window.UltraStudiosHub = {
    open: openHub,
    close: closeHub,
    openCategory: function (catId) { openHub(catId); },
    openRecipes: function () { openHub('recipes'); },
    isOpen: function () { return state.open; },
    spotlightElement: spotlightElement,
    refreshLabels: updateTopbarLabels
  };
})();
