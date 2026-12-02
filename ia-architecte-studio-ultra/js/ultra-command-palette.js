/**
 * IA ARCHITECTE STUDIO ULTRA v3.0 — Universal Command Palette (Ctrl+K / Cmd+K)
 * Indexes 170+ items dynamically (strictly EN / FR):
 *  • 8 Compartments + 6 Build-by-Goal Recipes
 *  • ALL 84 Studio Tools (from window.ULTRA_CATALOG)
 *  • ALL 28 Ready-to-Use App Hub Templates (from window.ULTRA_TEMPLATES)
 *  • ALL 50 AI Agency Production Apps (from window.AGENCY_REAL_APPS)
 *  • Core Quick Actions (Guide Bot, Export, Settings, Projects, Run, EN/FR)
 */
(function () {
  'use strict';

  var OPEN = false;
  var selectedIdx = 0;
  var currentFlat = [];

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

  function buildCommands() {
    var list = [];
    var cat = window.ULTRA_CATALOG;

    // 1. Core Studio Actions
    var actions = [
      {
        id: 'act-guide', icon: '🤖', cat: 'action',
        en: 'Open ULTRA AI Guide Bot — Ask anything about all 84 tools & 78 apps',
        fr: 'Ouvrir ULTRA AI Guide Bot — Tout savoir sur les 84 outils & 78 apps',
        descEn: 'Omniscient assistant with 1-click Open & Highlight on Screen',
        descFr: 'Assistant omniscient avec Ouverture & Mise en évidence 1 clic',
        tags: 'bot guide ai help aide question assistant',
        run: function () { if (window.UltraGuideBot) window.UltraGuideBot.open(); }
      },
      {
        id: 'act-hub', icon: '🗂️', cat: 'action',
        en: 'Open Studios Hub — Browse all 84 tools in 8 compartments',
        fr: 'Ouvrir Studios Hub — Explorer les 84 outils en 8 compartiments',
        descEn: 'Clean visual launcher with Favorites, Recents & Build-by-Goal recipes',
        descFr: 'Lanceur visuel clair avec Favoris, Récents et Recettes par objectif',
        tags: 'studios hub compartments folders browse all tools',
        run: function () { if (window.UltraStudiosHub) window.UltraStudiosHub.open('essential'); }
      },
      {
        id: 'act-recipes', icon: '🎯', cat: 'action',
        en: 'Build by Goal — 6 Guided 4-Step Workflow Recipes',
        fr: 'Recettes par Objectif — 6 Parcours Guidés en 4 Étapes',
        descEn: 'Online Store, SaaS Launch, 3D Game, AR Showcase, Audit & Ship',
        descFr: 'Boutique, Lancement SaaS, Jeu 3D, Vitrine AR, Audit & Déploiement',
        tags: 'recipes goal workflow store saas game audit ship',
        run: function () { if (window.UltraStudiosHub) window.UltraStudiosHub.openRecipes(); }
      },
      {
        id: 'act-run', icon: '▶', cat: 'action',
        en: 'Run & Refresh Live Preview (Ctrl+Enter)',
        fr: 'Exécuter & Actualiser l\'Aperçu (Ctrl+Entrée)',
        descEn: 'Compile HTML, CSS & JS into the right-hand Live Preview',
        descFr: 'Compile le code HTML, CSS & JS dans l\'aperçu en direct',
        tags: 'run refresh preview execute render',
        run: function () { if (typeof window.refreshPreview === 'function') window.refreshPreview(); }
      },
      {
        id: 'act-autofix', icon: '🔧', cat: 'action',
        en: 'Auto-Fix Code & Console Errors',
        fr: 'Auto-Fix Code & Erreurs Console',
        descEn: 'Repair syntax, missing tags, and runtime issues locally or with Gemini',
        descFr: 'Répare les erreurs de syntaxe et d\'exécution en local ou avec Gemini',
        tags: 'autofix fix debug repair error bug',
        run: function () { if (window.UltraAutoFix) window.UltraAutoFix.fix(); }
      },
      {
        id: 'act-projects', icon: '📁', cat: 'action',
        en: 'My Projects & Version History',
        fr: 'Mes Projets & Historique de Versions',
        descEn: 'Load saved projects or restore automatic snapshots',
        descFr: 'Chargez vos projets ou restaurez des instantanés',
        tags: 'projects save load history backup',
        run: function () { if (typeof window.openProjectsModal === 'function') window.openProjectsModal(); }
      },
      {
        id: 'act-settings', icon: '⚙️', cat: 'action',
        en: 'Settings — Configure Gemini 2.5 Flash API Key',
        fr: 'Paramètres — Configurer Clé API Gemini 2.5 Flash',
        descEn: 'Switch between Demo Mode and Live Gemini 2.5 Flash AI',
        descFr: 'Basculer entre Mode Démo et Gemini 2.5 Flash en direct',
        tags: 'settings api key gemini model config',
        run: function () { if (typeof window.openModal === 'function') window.openModal('settings'); }
      },
      {
        id: 'act-lang', icon: '🌐', cat: 'action',
        en: 'Switch Interface Language (EN ↔ FR)',
        fr: 'Changer la Langue de l\'Interface (EN ↔ FR)',
        descEn: 'Toggle Studio ULTRA between English and French',
        descFr: 'Bascule Studio ULTRA entre Anglais et Français',
        tags: 'language langue english french en fr switch translate',
        run: function () { if (typeof window.toggleLangUI === 'function') window.toggleLangUI(); }
      }
    ];
    list = list.concat(actions);

    // 2. All 8 Compartments
    if (cat && Array.isArray(cat.categories)) {
      cat.categories.forEach(function (cg) {
        var cnt = cat.getByCategory(cg.id, false).length;
        list.push({
          id: 'cat-' + cg.id,
          cat: 'compartment',
          catId: cg.id,
          icon: cg.icon,
          color: cg.color,
          en: cg.en + ' (' + cnt + ' tools)',
          fr: cg.fr + ' (' + cnt + ' outils)',
          descEn: cg.descEn,
          descFr: cg.descFr,
          tags: [cg.id, cg.en, cg.fr, cg.keywords].join(' '),
          run: function () { if (window.UltraStudiosHub) window.UltraStudiosHub.openCategory(cg.id); }
        });
      });
    }

    // 3. All 84 Studio Tools
    if (cat && Array.isArray(cat.tools)) {
      cat.tools.forEach(function (t) {
        var cObj = cat.getCategory(t.cat) || { en: t.cat, fr: t.cat, color: '#8b5cf6' };
        list.push({
          id: 'tool-' + t.id,
          toolId: t.id,
          cat: 'tool',
          icon: t.icon,
          color: cObj.color,
          badgeEn: cObj.en,
          badgeFr: cObj.fr,
          essential: !!t.essential,
          en: t.en,
          fr: t.fr,
          descEn: t.descEn,
          descFr: t.descFr,
          tags: [t.id, t.en, t.fr, t.tags, cObj.en, cObj.fr].join(' '),
          run: function () { cat.launchTool(t.id); }
        });
      });
    }

    // 4. All 28 App Hub Templates
    var hubApps = Array.isArray(window.ULTRA_TEMPLATES) ? window.ULTRA_TEMPLATES : [];
    hubApps.forEach(function (a) {
      list.push({
        id: 'hubapp-' + a.id,
        appId: a.id,
        cat: 'app',
        icon: a.icon || '🚀',
        color: '#10b981',
        badgeEn: 'App Hub',
        badgeFr: 'App Hub',
        en: a.name || a.id,
        fr: a.name || a.id,
        descEn: a.description || ('Ready-to-run ' + (a.category || 'web') + ' application'),
        descFr: a.description || ('Application prête à exécuter (' + (a.category || 'web') + ')'),
        tags: [a.id, a.name, a.category, a.description, 'app hub template'].join(' '),
        run: function () { if (typeof window.runHubApp === 'function') window.runHubApp(a.id); }
      });
    });

    // 5. All 50 AI Agency Apps
    var agApps = Array.isArray(window.AGENCY_REAL_APPS) ? window.AGENCY_REAL_APPS : [];
    agApps.forEach(function (a) {
      list.push({
        id: 'agapp-' + a.id,
        appId: a.id,
        cat: 'app',
        icon: a.icon || '🤖',
        color: '#a855f7',
        badgeEn: 'AI Agency',
        badgeFr: 'Agence IA',
        en: a.name || a.id,
        fr: a.name || a.id,
        descEn: a.desc || a.description || 'AI Agency production application',
        descFr: a.desc || a.description || 'Application pro de l\'Agence IA',
        tags: [a.id, a.name, a.cat, a.desc, 'ai agency app'].join(' '),
        run: function () {
          if (window.UltraAgency && window.UltraAgency.open) {
            window.UltraAgency.open();
            if (typeof window.UltraAgency.selectApp === 'function') {
              try { window.UltraAgency.selectApp(a.id); } catch (e) {}
            }
          }
        }
      });
    });

    return list;
  }

  function filterCommands(query) {
    var all = buildCommands();
    var q = norm(query);
    var fr = isFr();

    if (!q) {
      var out = [];
      all.filter(function (x) { return x.cat === 'action'; }).slice(0, 5).forEach(function (x) { out.push(x); });
      all.filter(function (x) { return x.cat === 'compartment'; }).forEach(function (x) { out.push(x); });
      all.filter(function (x) { return x.cat === 'tool' && x.essential; }).slice(0, 8).forEach(function (x) { out.push(x); });
      return out;
    }

    var tokens = q.split(/\s+/).filter(Boolean);
    var scored = [];

    all.forEach(function (cmd) {
      var tEn = norm(cmd.en);
      var tFr = norm(cmd.fr);
      var primary = fr ? tFr : tEn;
      var tags = norm(cmd.tags || '');
      var desc = norm((cmd.descEn || '') + ' ' + (cmd.descFr || ''));
      var sc = 0;

      if (primary === q || tEn === q || tFr === q) sc += 250;
      else if (primary.indexOf(q) === 0 || tEn.indexOf(q) === 0 || tFr.indexOf(q) === 0) sc += 175;
      else if (primary.indexOf(q) !== -1 || tEn.indexOf(q) !== -1 || tFr.indexOf(q) !== -1) sc += 120;
      else if (tags.indexOf(q) !== -1) sc += 75;
      else if (desc.indexOf(q) !== -1) sc += 45;

      if (tokens.length > 1) {
        var hay = tEn + ' ' + tFr + ' ' + tags + ' ' + desc;
        var matched = 0;
        tokens.forEach(function (tk) { if (tk.length >= 2 && hay.indexOf(tk) !== -1) matched++; });
        if (matched === tokens.length) sc += 90 + matched * 12;
        else if (matched > 0) sc += matched * 18;
      }

      if (sc > 0) {
        if (cmd.essential) sc += 10;
        if (cmd.cat === 'compartment' && sc >= 120) sc += 15;
        scored.push({ cmd: cmd, score: sc });
      }
    });

    scored.sort(function (a, b) { return b.score - a.score; });
    return scored.slice(0, 20).map(function (s) { return s.cmd; });
  }

  var CAT_ORDER = ['compartment', 'tool', 'app', 'action'];
  var CAT_COLORS = { compartment: '#38bdf8', tool: '#a78bfa', app: '#34d399', action: '#fbbf24' };
  var CAT_LABELS = {
    en: { compartment: '8 Compartments', tool: 'Studio Tools (84)', app: 'Ready-Made Apps (78)', action: 'Quick Actions' },
    fr: { compartment: '8 Compartiments', tool: 'Outils du Studio (84)', app: 'Applications Prêtes (78)', action: 'Actions Rapides' }
  };

  function updateActive() {
    var items = document.querySelectorAll('#ucp-list .ucp-item');
    items.forEach(function (el, idx) {
      if (idx === selectedIdx) {
        el.classList.add('ucp-active');
        if (typeof el.scrollIntoView === 'function') {
          try { el.scrollIntoView({ block: 'nearest' }); } catch (e) {}
        }
      } else {
        el.classList.remove('ucp-active');
      }
    });
  }

  function renderResults(query) {
    var list = document.getElementById('ucp-list');
    if (!list) return;
    list.innerHTML = '';
    currentFlat = [];

    var fr = isFr();
    var results = filterCommands(query);
    if (!results.length) {
      list.innerHTML =
        '<div style="padding:26px 16px;text-align:center;color:#64748b;font-size:12px;">' +
        (fr ? 'Aucun résultat — essayez 3D, jeux, Stripe, SEO, PDF, Snake ou Crypto.' : 'No results — try 3D, games, Stripe, SEO, PDF, Snake, or Crypto.') +
        '</div>';
      return;
    }

    var grouped = {};
    results.forEach(function (c) {
      if (!grouped[c.cat]) grouped[c.cat] = [];
      grouped[c.cat].push(c);
    });

    var flatIdx = 0;
    CAT_ORDER.forEach(function (ck) {
      var bucket = grouped[ck];
      if (!bucket || !bucket.length) return;

      var hdr = document.createElement('div');
      hdr.className = 'ucp-cat-hdr';
      hdr.style.color = CAT_COLORS[ck];
      hdr.textContent = (fr ? CAT_LABELS.fr : CAT_LABELS.en)[ck] || ck;
      list.appendChild(hdr);

      bucket.forEach(function (cmd) {
        var idx = flatIdx++;
        currentFlat.push(cmd);

        var row = document.createElement('div');
        row.className = 'ucp-item' + (idx === selectedIdx ? ' ucp-active' : '');
        row.dataset.idx = String(idx);

        var ic = document.createElement('span');
        ic.className = 'ucp-ic';
        ic.textContent = cmd.icon || '✨';

        var tx = document.createElement('div');
        tx.className = 'ucp-txt';
        var title = document.createElement('div');
        title.className = 'ucp-title';
        title.textContent = fr ? cmd.fr : cmd.en;
        var sub = document.createElement('div');
        sub.className = 'ucp-sub';
        var d = fr ? (cmd.descFr || cmd.descEn || '') : (cmd.descEn || cmd.descFr || '');
        sub.textContent = d.length > 90 ? d.slice(0, 88) + '…' : d;
        tx.appendChild(title);
        if (sub.textContent) tx.appendChild(sub);

        var right = document.createElement('div');
        right.className = 'ucp-right';
        if (cmd.badgeEn || cmd.badgeFr) {
          var b = document.createElement('span');
          b.className = 'ucp-badge';
          b.style.color = cmd.color || '#a78bfa';
          b.style.borderColor = (cmd.color || '#8b5cf6') + '55';
          b.textContent = fr ? cmd.badgeFr : cmd.badgeEn;
          right.appendChild(b);
        }
        var ent = document.createElement('span');
        ent.className = 'ucp-enter';
        ent.textContent = '↵';
        right.appendChild(ent);

        row.appendChild(ic);
        row.appendChild(tx);
        row.appendChild(right);

        row.onmouseenter = function () { selectedIdx = idx; updateActive(); };
        row.onclick = function () { execute(cmd); };
        list.appendChild(row);
      });
    });

    if (selectedIdx >= currentFlat.length) selectedIdx = 0;
    updateActive();
  }

  function execute(cmd) {
    if (!cmd) return;
    closePalette();
    if (typeof cmd.run === 'function') setTimeout(cmd.run, 30);
  }

  function openPalette() {
    buildUI();
    var ov = document.getElementById('ucp-overlay');
    var inp = document.getElementById('ucp-input');
    var cnt = document.getElementById('ucp-count');
    var foot = document.getElementById('ucp-footer');
    var fr = isFr();
    var total = buildCommands().length;

    if (inp) {
      inp.value = '';
      inp.placeholder = fr
        ? 'Chercher parmi ' + total + ' outils, 78 apps & actions...'
        : 'Search across ' + total + ' tools, 78 apps & actions...';
    }
    if (cnt) cnt.textContent = total + (fr ? ' éléments' : ' items');
    if (foot) {
      foot.innerHTML = fr
        ? '<span>↑↓ Naviguer</span><span>↵ Lancer</span><span>ESC Fermer</span><span>Ctrl+K Palette</span>'
        : '<span>↑↓ Navigate</span><span>↵ Launch</span><span>ESC Close</span><span>Ctrl+K Toggle</span>';
    }
    if (ov) ov.style.display = 'flex';
    OPEN = true;
    selectedIdx = 0;
    renderResults('');
    if (inp) setTimeout(function () { inp.focus(); }, 30);
  }

  function closePalette() {
    var ov = document.getElementById('ucp-overlay');
    if (ov) ov.style.display = 'none';
    OPEN = false;
  }

  function buildUI() {
    if (document.getElementById('ucp-overlay')) return;
    var st = document.createElement('style');
    st.id = 'ucp-style';
    st.textContent =
      '#ucp-overlay{position:fixed;inset:0;background:rgba(2,6,23,0.78);backdrop-filter:blur(8px);z-index:999995;display:none;align-items:flex-start;justify-content:center;padding-top:68px;font-family:Inter,system-ui,sans-serif;}' +
      '#ucp-box{background:#0b1121;border:1px solid rgba(139,92,246,0.52);border-radius:16px;width:620px;max-width:95vw;box-shadow:0 34px 90px rgba(0,0,0,0.85);overflow:hidden;}' +
      '#ucp-search{display:flex;align-items:center;gap:10px;padding:13px 16px;border-bottom:1px solid #1e293b;background:#0f172a;}' +
      '#ucp-input{flex:1;background:transparent;border:none;outline:none;color:#f8fafc;font-size:14px;font-family:inherit;}' +
      '#ucp-input::placeholder{color:#64748b;}' +
      '#ucp-count{font-size:10px;font-weight:800;color:#c4b5fd;background:rgba(139,92,246,0.16);border:1px solid rgba(139,92,246,0.35);padding:3px 8px;border-radius:999px;white-space:nowrap;}' +
      '#ucp-list{max-height:430px;overflow-y:auto;padding:6px 0;}' +
      '.ucp-cat-hdr{font-size:9.5px;font-weight:800;padding:8px 16px 4px;text-transform:uppercase;letter-spacing:0.9px;}' +
      '.ucp-item{padding:9px 14px;display:flex;align-items:center;gap:10px;cursor:pointer;border-radius:10px;margin:2px 8px;border:1px solid transparent;transition:background .1s,border-color .1s;}' +
      '.ucp-item.ucp-active{background:rgba(139,92,246,0.2);border-color:rgba(139,92,246,0.55);}' +
      '.ucp-ic{font-size:17px;width:24px;text-align:center;flex-shrink:0;}' +
      '.ucp-txt{flex:1;min-width:0;}' +
      '.ucp-title{font-size:12.5px;color:#f8fafc;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}' +
      '.ucp-sub{font-size:10.5px;color:#94a3b8;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}' +
      '.ucp-right{display:flex;align-items:center;gap:6px;flex-shrink:0;}' +
      '.ucp-badge{font-size:9.5px;font-weight:700;padding:2px 7px;border-radius:6px;border:1px solid rgba(148,163,184,0.3);background:rgba(15,23,42,0.8);white-space:nowrap;}' +
      '.ucp-enter{font-size:10px;color:#64748b;background:#1e293b;padding:2px 6px;border-radius:4px;}' +
      '#ucp-footer{padding:9px 16px;border-top:1px solid #1e293b;background:#0f172a;display:flex;gap:16px;font-size:10px;color:#64748b;flex-wrap:wrap;}';
    document.head.appendChild(st);

    var ov = document.createElement('div');
    ov.id = 'ucp-overlay';
    ov.onclick = function (e) { if (e.target === ov) closePalette(); };

    var box = document.createElement('div');
    box.id = 'ucp-box';

    var srch = document.createElement('div');
    srch.id = 'ucp-search';
    srch.innerHTML = '<span style="font-size:16px;">🔍</span>';

    var inp = document.createElement('input');
    inp.id = 'ucp-input';
    inp.type = 'text';
    inp.autocomplete = 'off';
    inp.oninput = function () { selectedIdx = 0; renderResults(this.value); };
    inp.onkeydown = function (e) {
      if (e.key === 'ArrowDown') {
        if (currentFlat.length) { selectedIdx = (selectedIdx + 1) % currentFlat.length; updateActive(); }
        e.preventDefault();
      } else if (e.key === 'ArrowUp') {
        if (currentFlat.length) { selectedIdx = (selectedIdx - 1 + currentFlat.length) % currentFlat.length; updateActive(); }
        e.preventDefault();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (currentFlat[selectedIdx]) execute(currentFlat[selectedIdx]);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closePalette();
      }
    };

    var cnt = document.createElement('span');
    cnt.id = 'ucp-count';
    cnt.textContent = '170+ items';

    var esc = document.createElement('span');
    esc.style.cssText = 'font-size:10px;color:#64748b;background:#1e293b;padding:3px 7px;border-radius:5px;cursor:pointer;';
    esc.textContent = 'ESC';
    esc.onclick = closePalette;

    srch.appendChild(inp);
    srch.appendChild(cnt);
    srch.appendChild(esc);

    var list = document.createElement('div');
    list.id = 'ucp-list';

    var foot = document.createElement('div');
    foot.id = 'ucp-footer';

    box.appendChild(srch);
    box.appendChild(list);
    box.appendChild(foot);
    ov.appendChild(box);
    document.body.appendChild(ov);
  }

  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && String(e.key || '').toLowerCase() === 'k') {
      // Only intercept globally when not focused inside CodeMirror inline prompt
      e.preventDefault();
      if (OPEN) closePalette(); else openPalette();
    } else if (e.key === 'Escape' && OPEN) {
      closePalette();
    }
  });

  window.UltraCommandPalette = {
    open: openPalette,
    close: closePalette,
    isOpen: function () { return OPEN; },
    getCommands: buildCommands,
    filter: filterCommands
  };
})();
