(function () {
  'use strict';

  /* ═══════════════════════════════════════════════════════════════════════════
     COMMAND PALETTE v4.0 — Ctrl+K Universal Launcher (EN / FR)
     • Dynamically indexes ALL 323 studio modules + 10 compartments + UI actions
       directly from window.STUDIO_CATALOG (zero broken tab IDs!).
     • Instant ranked bilingual search, smooth keyboard navigation (↑↓ ↵ ESC),
       recent-modules recall, and 1-click sidebar reveal + tab launch.
     ═══════════════════════════════════════════════════════════════════════════ */

  var CP_OPEN = false;
  var selectedIdx = 0;
  var currentFlat = [];

  function gl() {
    return window.lang === 'fr' ? 'fr' : 'en';
  }

  function norm(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  function getRecentTabs() {
    try {
      var arr = JSON.parse(localStorage.getItem('ia_arch_recent_tabs_v4') || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function openModuleTab(tabId) {
    if (window.StudioSidebar && typeof window.StudioSidebar.revealTab === 'function') {
      window.StudioSidebar.revealTab(tabId, true);
      return;
    }
    if (typeof window.renderTab === 'function') {
      window.renderTab(tabId);
      return;
    }
    var btn = document.getElementById('tab-' + tabId);
    if (btn) btn.click();
  }

  function clickSelector(selector, fallbackFn) {
    var el = selector ? document.querySelector(selector) : null;
    if (el) {
      el.click();
    } else if (typeof fallbackFn === 'function') {
      fallbackFn();
    }
  }

  // ─── Build Full Dynamic Command Registry (All 323 Modules + Compartments + Actions) ───
  function buildCommands() {
    var cat = window.STUDIO_CATALOG;
    var list = [];

    // 1. Core Studio Actions (always available)
    var coreActions = [
      {
        id: 'act-guide-bot', icon: '🤖', cat: 'action',
        en: 'Open IA Guide Bot — Ask anything about all 323 modules',
        fr: 'Ouvrir IA Guide Bot — Tout savoir sur les 323 modules',
        desc_en: 'Interactive omniscient assistant with 1-click Locate & Open',
        desc_fr: 'Assistant omniscient interactif avec Localiser & Ouvrir en 1 clic',
        tags: 'bot guide help assistant aide question tour chat',
        action: function () { if (window.IAGuideBot && window.IAGuideBot.open) window.IAGuideBot.open(); else if (window.IAGuideBot) window.IAGuideBot.toggle(); }
      },
      {
        id: 'act-toggle-mode', icon: '✨', cat: 'settings',
        en: 'Toggle Sidebar: Essential Top 82 ↔ All 323 Modules',
        fr: 'Basculer Barre : Top 82 Essentiel ↔ Tous les 323 Modules',
        desc_en: 'Switch between curated flagship tools and full 323-module catalog',
        desc_fr: 'Passer entre les outils phares et le catalogue complet de 323 modules',
        tags: 'essential all 323 top 82 sidebar mode filter toggle montrer tous',
        action: function () {
          if (window.StudioSidebar && window.StudioSidebar.getMode && window.StudioSidebar.setMode) {
            window.StudioSidebar.setMode(window.StudioSidebar.getMode() === 'essential' ? 'all' : 'essential');
          }
        }
      },
      {
        id: 'act-enhance', icon: '⚡', cat: 'action',
        en: 'Enhance Code — 1-Click Smart Code Enhancer',
        fr: 'Enhance Code — Améliorateur Rapide en 1 Clic',
        desc_en: 'Inject GA4/Meta Pixel, Urgency Bar, Lead Modal, Sticky CTA or SEO fixes',
        desc_fr: 'Injecte Pixel Meta/GA4, barre urgence, modale leads, CTA mobile ou SEO',
        tags: 'enhance improve upgrade optimize polish pixel ga4 countdown amelio',
        action: function () { clickSelector('#topbar-smart-enhancer'); }
      },
      {
        id: 'act-beautify', icon: '✨', cat: 'action',
        en: 'Beautify Code — Auto-format indentation',
        fr: 'Embellir le Code — Formater l\'indentation',
        desc_en: 'Clean and format HTML, CSS and JavaScript in the editor',
        desc_fr: 'Nettoie et formate le HTML, CSS et JavaScript',
        tags: 'beautify format pretty indent clean code',
        action: function () { clickSelector('#mbtn-beautify', function () { clickSelector('#btn-format'); }); }
      },
      {
        id: 'act-mobile', icon: '📱', cat: 'action',
        en: 'Auto Mobile — Inject responsive layout rules',
        fr: 'Mobile Auto — Rendre la page responsive',
        desc_en: 'Adds viewport and responsive CSS media queries automatically',
        desc_fr: 'Ajoute automatiquement viewport et media queries responsive',
        tags: 'mobile responsive phone smartphone auto',
        action: function () { clickSelector('#mbtn-mobile'); }
      },
      {
        id: 'act-dark', icon: '🌙', cat: 'action',
        en: 'Dark Mode — Inject modern dark theme',
        fr: 'Mode Sombre — Appliquer un thème sombre',
        desc_en: 'Converts current page colors to sleek dark UI',
        desc_fr: 'Convertit les couleurs actuelles en interface sombre',
        tags: 'dark mode night theme sombre nuit',
        action: function () { clickSelector('#mbtn-dark', function () { clickSelector('#mbtn-darkmode'); }); }
      },
      {
        id: 'act-seo', icon: '🔍', cat: 'action',
        en: 'Smart SEO — Inject meta & OpenGraph tags',
        fr: 'SEO Intelligent — Injecter balises meta & OG',
        desc_en: 'Optimizes search engine & social sharing metadata',
        desc_fr: 'Optimise les métadonnées moteurs de recherche et réseaux sociaux',
        tags: 'seo meta opengraph google tags',
        action: function () { clickSelector('#mbtn-seo'); }
      },
      {
        id: 'act-real', icon: '⚡', cat: 'action',
        en: 'REAL MODE — Convert mock UI into interactive JS',
        fr: 'REAL MODE — Convertir l\'UI en app interactive',
        desc_en: 'Upgrades static forms & placeholders to working client-side logic',
        desc_fr: 'Transforme les maquettes statiques en logique JS fonctionnelle',
        tags: 'real mode interactive prototype convert live logic',
        action: function () { clickSelector('#mbtn-real'); }
      },
      {
        id: 'act-ready', icon: '✅', cat: 'action',
        en: 'CHECK READY — Pre-launch quality & readiness audit',
        fr: 'CHECK READY — Audit de préparation avant mise en ligne',
        desc_en: 'Checks SEO, responsiveness, scripts & deploy readiness',
        desc_fr: 'Vérifie SEO, responsive, scripts et conformité avant déploiement',
        tags: 'check ready audit verify launch production',
        action: function () { clickSelector('#mbtn-check-ready'); }
      },
      {
        id: 'act-explain', icon: '💡', cat: 'action',
        en: 'EXPLAIN — Explain current code step by step',
        fr: 'EXPLAIN — Expliquer le code actuel étape par étape',
        desc_en: 'Breaks down structure, CSS rules and JS logic',
        desc_fr: 'Analyse la structure HTML, le CSS et la logique JS',
        tags: 'explain analyze understand code expliquer',
        action: function () { clickSelector('#mbtn-explain'); }
      },
      {
        id: 'act-export-all', icon: '📦', cat: 'action',
        en: 'Export All — Download standalone HTML / ZIP package',
        fr: 'Exporter Tout — Télécharger l\'application complète',
        desc_en: 'Bundle HTML, CSS & JS ready to host anywhere',
        desc_fr: 'Pack complet HTML, CSS & JS prêt à héberger',
        tags: 'export download zip html save package',
        action: function () { clickSelector('#btn-export-all'); }
      },
      {
        id: 'act-deploy', icon: '🚀', cat: 'action',
        en: 'Deploy — Publish & generate shareable live link',
        fr: 'Déployer — Publier & générer un lien partageable',
        desc_en: 'One-click deployment & hosting workflow',
        desc_fr: 'Déploiement et mise en ligne en 1 clic',
        tags: 'deploy publish host live link share site',
        action: function () { clickSelector('#btn-deploy'); }
      },
      {
        id: 'act-run', icon: '▶️', cat: 'action',
        en: 'Run Preview — Execute & refresh live preview',
        fr: 'Lancer Aperçu — Exécuter & rafraîchir le rendu',
        desc_en: 'Re-renders the right-hand preview iframe immediately',
        desc_fr: 'Rafraîchit immédiatement l\'aperçu en direct à droite',
        tags: 'run preview execute refresh render apercu',
        action: function () { if (typeof window.runPreview === 'function') window.runPreview(); else clickSelector('#btn-run'); }
      },
      {
        id: 'act-save', icon: '💾', cat: 'action',
        en: 'Save Project — Store current workspace locally',
        fr: 'Sauvegarder — Enregistrer le projet actuel',
        desc_en: 'Saves editor code into browser storage',
        desc_fr: 'Enregistre le code de l\'éditeur dans le navigateur',
        tags: 'save store workspace sauvegarder',
        action: function () { clickSelector('#btn-save'); }
      },
      {
        id: 'act-health', icon: '📊', cat: 'action',
        en: 'Toggle Code Health — Live SEO, Perf & Complexity metrics',
        fr: 'Code Health — Métriques SEO, Perf & Complexité en direct',
        desc_en: 'Opens or hides the live code quality dashboard',
        desc_fr: 'Affiche ou masque le panneau qualité en direct',
        tags: 'code health metrics score seo perf dashboard',
        action: function () { if (window.CodeHealthDashboard && window.CodeHealthDashboard.toggle) window.CodeHealthDashboard.toggle(); else clickSelector('#chd-toggle'); }
      },
      {
        id: 'act-dvr', icon: '🎬', cat: 'action',
        en: 'DVR Time-Travel — Replay & restore code edits',
        fr: 'DVR Time-Travel — Rejouer & restaurer vos éditions',
        desc_en: 'Scrub backwards and forwards through editing snapshots',
        desc_fr: 'Naviguez dans l\'historique instantané de vos modifications',
        tags: 'dvr time travel undo replay history snapshot',
        action: function () { clickSelector('#btn-tt-panel-toggle'); }
      },
      {
        id: 'act-lang-en', icon: '🇬🇧', cat: 'settings',
        en: 'Switch Interface to English',
        fr: 'Passer l\'interface en Anglais',
        desc_en: 'Change all menus, compartments and AI responses to English',
        desc_fr: 'Passe tous les menus, compartiments et l\'IA en anglais',
        tags: 'english language en langue switch anglais',
        action: function () {
          var b = document.getElementById('lang-en') || document.querySelector('[data-lang="en"]');
          if (b) b.click(); else { window.lang = 'en'; if (window.applyLang) window.applyLang(); }
        }
      },
      {
        id: 'act-lang-fr', icon: '🇫🇷', cat: 'settings',
        en: 'Switch Interface to French',
        fr: 'Passer l\'interface en Français',
        desc_en: 'Change all menus, compartments and AI responses to French',
        desc_fr: 'Passe tous les menus, compartiments et l\'IA en français',
        tags: 'french francais fr langue switch language',
        action: function () {
          var b = document.getElementById('lang-fr') || document.querySelector('[data-lang="fr"]');
          if (b) b.click(); else { window.lang = 'fr'; if (window.applyLang) window.applyLang(); }
        }
      }
    ];
    list = list.concat(coreActions);

    // 2. All 10 Compartments from STUDIO_CATALOG
    var cats = cat && (cat.categories || cat.CATEGORIES);
    if (Array.isArray(cats)) {
      cats.forEach(function (c) {
        var count = cat.getByCategory ? cat.getByCategory(c.id).length : 0;
        list.push({
          id: 'cat-' + c.id,
          icon: c.icon,
          cat: 'compartment',
          catId: c.id,
          color: c.color,
          en: c.en + ' (' + count + ' tools)',
          fr: c.fr + ' (' + count + ' outils)',
          desc_en: c.descEn || c.desc_en || '',
          desc_fr: c.descFr || c.desc_fr || '',
          tags: [c.id, c.en, c.fr, c.keywords || '', c.descEn || '', c.descFr || ''].join(' '),
          action: function () {
            if (window.StudioSidebar && window.StudioSidebar.openCategory) {
              window.StudioSidebar.openCategory(c.id);
            }
          }
        });
      });
    }

    // 3. ALL 323 Modules from STUDIO_CATALOG
    var mods = cat && (cat.modules || cat.MODULES);
    if (mods) {
      var catMap = (cat && cat.catById) || {};
      if (!Object.keys(catMap).length && Array.isArray(cats)) {
        cats.forEach(function (c) { catMap[c.id] = c; });
      }

      Object.keys(mods).forEach(function (tabId) {
        var m = mods[tabId];
        var cObj = catMap[m.cat] || { icon: '🔧', en: m.cat, fr: m.cat, color: '#8b5cf6' };
        list.push({
          id: 'mod-' + tabId,
          tab: tabId,
          icon: m.icon || cObj.icon || '✨',
          cat: 'module',
          catId: m.cat,
          catEn: cObj.en,
          catFr: cObj.fr,
          color: cObj.color || '#8b5cf6',
          essential: !!m.essential,
          en: m.en,
          fr: m.fr,
          desc_en: m.descEn || m.desc_en || '',
          desc_fr: m.descFr || m.desc_fr || '',
          tags: [tabId, m.en, m.fr, m.tags || '', m.howEn || '', m.howFr || '', cObj.en, cObj.fr, cObj.keywords || ''].join(' ')
        });
      });
    }

    return list;
  }

  // ─── Ranked Bilingual Search across ALL 323 Modules + Compartments + Actions ───
  function filterCommands(query) {
    var all = buildCommands();
    var q = norm(query);
    var lang = gl();

    if (!q) {
      // Empty query: show Recent modules (up to 4) + Top Essential Modules (up to 8) + Top Quick Actions (up to 6)
      var recentIds = getRecentTabs();
      var byTab = {};
      all.forEach(function (cmd) { if (cmd.tab) byTab[cmd.tab] = cmd; });

      var out = [];
      var used = {};
      recentIds.slice(0, 4).forEach(function (tid) {
        if (byTab[tid] && !used[tid]) {
          out.push(byTab[tid]);
          used[tid] = true;
        }
      });

      var flagships = ['nexusforge', 'ai', 'iaultra', 'onemin', 'gameengine', 'security', 'dbarch', '3d', 'ui', 'promo', 'quantumlab', 'voice'];
      flagships.forEach(function (tid) {
        if (out.length < 10 && byTab[tid] && !used[tid]) {
          out.push(byTab[tid]);
          used[tid] = true;
        }
      });

      all.forEach(function (cmd) {
        if (cmd.cat === 'action' && out.length < 15) out.push(cmd);
      });
      all.forEach(function (cmd) {
        if (cmd.cat === 'compartment' && out.length < 20) out.push(cmd);
      });

      return out;
    }

    var tokens = q.split(/\s+/).filter(Boolean);
    var scored = [];

    all.forEach(function (cmd) {
      var titleEn = norm(cmd.en);
      var titleFr = norm(cmd.fr);
      var primaryTitle = lang === 'fr' ? titleFr : titleEn;
      var desc = norm((cmd.desc_en || '') + ' ' + (cmd.desc_fr || ''));
      var tags = norm(cmd.tags || '');
      var tabId = norm(cmd.tab || '');

      var score = 0;
      if (tabId && tabId === q) score += 260;
      else if (primaryTitle === q || titleEn === q || titleFr === q) score += 240;
      else if (primaryTitle.indexOf(q) === 0 || titleEn.indexOf(q) === 0 || titleFr.indexOf(q) === 0) score += 170;
      else if (primaryTitle.indexOf(q) !== -1 || titleEn.indexOf(q) !== -1 || titleFr.indexOf(q) !== -1) score += 115;
      else if (tabId && tabId.indexOf(q) !== -1) score += 95;
      else if (tags.indexOf(q) !== -1) score += 70;
      else if (desc.indexOf(q) !== -1) score += 45;

      // Multi-token AND match boost
      if (tokens.length > 1) {
        var matched = 0;
        var haystack = titleEn + ' ' + titleFr + ' ' + tabId + ' ' + tags + ' ' + desc;
        tokens.forEach(function (tk) {
          if (tk.length >= 2 && haystack.indexOf(tk) !== -1) matched++;
        });
        if (matched === tokens.length) score += 85 + matched * 12;
        else if (matched > 0) score += matched * 18;
      }

      if (score > 0) {
        if (cmd.essential) score += 10;
        if (cmd.cat === 'compartment' && score >= 115) score += 18;
        scored.push({ cmd: cmd, score: score });
      }
    });

    scored.sort(function (a, b) {
      return b.score - a.score;
    });

    return scored.slice(0, 18).map(function (s) { return s.cmd; });
  }

  // ─── Execute Command ───────────────────────────────────────────────────
  function executeCommand(cmd) {
    if (!cmd) return;
    closePalette();
    if (cmd.tab) {
      openModuleTab(cmd.tab);
    } else if (typeof cmd.action === 'function') {
      setTimeout(cmd.action, 40);
    }
  }

  var CAT_ORDER = ['compartment', 'module', 'action', 'settings'];
  var CAT_COLORS = {
    compartment: '#38bdf8',
    module: '#a78bfa',
    action: '#34d399',
    settings: '#fbbf24'
  };
  var CAT_LABELS = {
    en: { compartment: 'Compartments', module: 'Studio Modules (323)', action: 'Quick Actions', settings: 'Preferences' },
    fr: { compartment: 'Compartiments', module: 'Modules du Studio (323)', action: 'Actions Rapides', settings: 'Préférences' }
  };

  function updateActiveHighlight() {
    var items = document.querySelectorAll('#cp-list .cp-item');
    items.forEach(function (el, idx) {
      if (idx === selectedIdx) {
        el.classList.add('cp-active');
        if (typeof el.scrollIntoView === 'function') {
          try { el.scrollIntoView({ block: 'nearest' }); } catch (e) {}
        }
      } else {
        el.classList.remove('cp-active');
      }
    });
  }

  // ─── Render Results ────────────────────────────────────────────────────
  function renderResults(query) {
    var list = document.getElementById('cp-list');
    if (!list) return;
    list.innerHTML = '';
    currentFlat = [];

    var lang = gl();
    var results = filterCommands(query);
    if (results.length === 0) {
      list.innerHTML =
        '<div style="padding:26px 16px;text-align:center;color:#64748b;font-size:12px;">' +
        (lang === 'fr'
          ? 'Aucun résultat — essayez un mot-clé (ex: jeux, sécurité, 3D, SQL, export) ou demandez à IA Guide Bot.'
          : 'No results — try a keyword (e.g. games, security, 3D, SQL, export) or ask IA Guide Bot.') +
        '</div>';
      return;
    }

    var grouped = {};
    results.forEach(function (cmd) {
      if (!grouped[cmd.cat]) grouped[cmd.cat] = [];
      grouped[cmd.cat].push(cmd);
    });

    var flatIdx = 0;
    CAT_ORDER.forEach(function (catKey) {
      var bucket = grouped[catKey];
      if (!bucket || !bucket.length) return;

      var catLabel = document.createElement('div');
      catLabel.className = 'cp-cat-hdr';
      catLabel.style.color = CAT_COLORS[catKey] || '#94a3b8';
      catLabel.textContent = (CAT_LABELS[lang] || CAT_LABELS.en)[catKey] || catKey;
      list.appendChild(catLabel);

      bucket.forEach(function (cmd) {
        var idx = flatIdx++;
        currentFlat.push(cmd);

        var item = document.createElement('div');
        item.className = 'cp-item' + (idx === selectedIdx ? ' cp-active' : '');
        item.dataset.idx = String(idx);

        var iconEl = document.createElement('span');
        iconEl.className = 'cp-item-ic';
        iconEl.textContent = cmd.icon || '✨';

        var textEl = document.createElement('div');
        textEl.className = 'cp-item-txt';

        var titleRow = document.createElement('div');
        titleRow.className = 'cp-item-title';
        titleRow.textContent = lang === 'fr' ? (cmd.fr || cmd.en) : (cmd.en || cmd.fr);

        var subRow = document.createElement('div');
        subRow.className = 'cp-item-sub';
        var descTxt = lang === 'fr' ? (cmd.desc_fr || cmd.desc_en || '') : (cmd.desc_en || cmd.desc_fr || '');
        if (descTxt.length > 88) descTxt = descTxt.slice(0, 86) + '…';
        subRow.textContent = descTxt || (cmd.tab ? ('#' + cmd.tab) : '');

        textEl.appendChild(titleRow);
        if (subRow.textContent) textEl.appendChild(subRow);

        var rightWrap = document.createElement('div');
        rightWrap.className = 'cp-item-right';

        if (cmd.cat === 'module' && (cmd.catEn || cmd.catFr)) {
          var badge = document.createElement('span');
          badge.className = 'cp-badge';
          badge.style.borderColor = (cmd.color || '#8b5cf6') + '55';
          badge.style.color = cmd.color || '#c4b5fd';
          badge.textContent = lang === 'fr' ? cmd.catFr : cmd.catEn;
          rightWrap.appendChild(badge);
        } else if (cmd.cat === 'compartment') {
          var cBadge = document.createElement('span');
          cBadge.className = 'cp-badge';
          cBadge.style.borderColor = (cmd.color || '#38bdf8') + '66';
          cBadge.style.color = cmd.color || '#38bdf8';
          cBadge.textContent = lang === 'fr' ? 'Ouvrir dossier' : 'Open folder';
          rightWrap.appendChild(cBadge);
        }

        var kbEl = document.createElement('span');
        kbEl.className = 'cp-enter';
        kbEl.textContent = '↵';
        rightWrap.appendChild(kbEl);

        item.appendChild(iconEl);
        item.appendChild(textEl);
        item.appendChild(rightWrap);

        item.onmouseenter = function () {
          selectedIdx = idx;
          updateActiveHighlight();
        };
        item.onclick = function () {
          executeCommand(cmd);
        };

        list.appendChild(item);
      });
    });

    if (selectedIdx >= currentFlat.length) selectedIdx = 0;
    updateActiveHighlight();
  }

  // ─── Open / Close Palette ──────────────────────────────────────────────
  function openPalette() {
    var overlay = document.getElementById('cp-overlay');
    if (!overlay) {
      buildPalette();
      overlay = document.getElementById('cp-overlay');
    }
    var lang = gl();
    var inp = document.getElementById('cp-input');
    var countEl = document.getElementById('cp-count');
    var footer = document.getElementById('cp-footer');
    var modsMap = window.STUDIO_CATALOG && (window.STUDIO_CATALOG.modules || window.STUDIO_CATALOG.MODULES);
    var totalMods = modsMap ? Object.keys(modsMap).length : 323;

    if (inp) {
      inp.placeholder = lang === 'fr'
        ? 'Rechercher parmi ' + totalMods + ' modules, 10 compartiments ou actions...'
        : 'Search across ' + totalMods + ' modules, 10 compartments or actions...';
      inp.value = '';
    }
    if (countEl) {
      countEl.textContent = totalMods + ' ' + (lang === 'fr' ? 'modules' : 'modules');
    }
    if (footer) {
      footer.innerHTML = lang === 'fr'
        ? '<span>↑↓ Naviguer</span><span>↵ Ouvrir</span><span>ESC Fermer</span><span>Ctrl+K Palette</span>'
        : '<span>↑↓ Navigate</span><span>↵ Open</span><span>ESC Close</span><span>Ctrl+K Toggle</span>';
    }

    overlay.style.display = 'flex';
    CP_OPEN = true;
    selectedIdx = 0;
    renderResults('');
    if (inp) inp.focus();
  }

  function closePalette() {
    var overlay = document.getElementById('cp-overlay');
    if (overlay) overlay.style.display = 'none';
    CP_OPEN = false;
  }

  // ─── Build Palette UI ──────────────────────────────────────────────────
  function buildPalette() {
    if (document.getElementById('cp-overlay')) return;

    var style = document.createElement('style');
    style.id = 'cp-v4-style';
    style.textContent =
      '#cp-overlay{position:fixed;inset:0;background:rgba(2,6,23,0.74);backdrop-filter:blur(7px);z-index:9999999;display:none;align-items:flex-start;justify-content:center;padding-top:72px;font-family:Inter,system-ui,-apple-system,sans-serif;}' +
      '#cp-box{background:#0b1121;border:1px solid rgba(139,92,246,0.48);border-radius:16px;width:600px;max-width:95vw;box-shadow:0 32px 90px rgba(0,0,0,0.82),0 0 0 1px rgba(255,255,255,0.04);overflow:hidden;}' +
      '#cp-search{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid #1e293b;background:#0f172a;}' +
      '#cp-input{flex:1;background:transparent;border:none;outline:none;color:#f1f5f9;font-size:14px;font-family:inherit;}' +
      '#cp-input::placeholder{color:#64748b;}' +
      '#cp-count{font-size:10px;font-weight:700;color:#a78bfa;background:rgba(139,92,246,0.14);border:1px solid rgba(139,92,246,0.3);padding:3px 8px;border-radius:999px;white-space:nowrap;}' +
      '#cp-list{max-height:420px;overflow-y:auto;padding:6px 0;}' +
      '#cp-list::-webkit-scrollbar{width:6px;}' +
      '#cp-list::-webkit-scrollbar-thumb{background:#334155;border-radius:3px;}' +
      '.cp-cat-hdr{font-size:9px;font-weight:800;padding:8px 16px 4px;text-transform:uppercase;letter-spacing:0.9px;}' +
      '.cp-item{padding:9px 14px;display:flex;align-items:center;gap:11px;cursor:pointer;border-radius:10px;margin:2px 8px;border:1px solid transparent;transition:background 0.1s,border-color 0.1s;}' +
      '.cp-item.cp-active{background:rgba(139,92,246,0.18);border-color:rgba(139,92,246,0.55);}' +
      '.cp-item-ic{font-size:17px;width:24px;text-align:center;flex-shrink:0;}' +
      '.cp-item-txt{flex:1;min-width:0;}' +
      '.cp-item-title{font-size:12.5px;color:#f1f5f9;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}' +
      '.cp-item-sub{font-size:10.5px;color:#94a3b8;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}' +
      '.cp-item-right{display:flex;align-items:center;gap:6px;flex-shrink:0;}' +
      '.cp-badge{font-size:9.5px;font-weight:700;padding:2px 7px;border-radius:6px;border:1px solid rgba(148,163,184,0.3);background:rgba(15,23,42,0.8);white-space:nowrap;}' +
      '.cp-enter{font-size:10px;color:#64748b;background:#1e293b;padding:2px 6px;border-radius:4px;}' +
      '#cp-footer{padding:9px 16px;border-top:1px solid #1e293b;background:#0f172a;display:flex;gap:16px;font-size:10px;color:#64748b;flex-wrap:wrap;}';
    document.head.appendChild(style);

    var overlay = document.createElement('div');
    overlay.id = 'cp-overlay';
    overlay.onclick = function (e) { if (e.target === overlay) closePalette(); };

    var box = document.createElement('div');
    box.id = 'cp-box';

    var search = document.createElement('div');
    search.id = 'cp-search';

    var searchIcon = document.createElement('span');
    searchIcon.style.cssText = 'font-size:16px;color:#8b5cf6;';
    searchIcon.textContent = '🔍';

    var searchInp = document.createElement('input');
    searchInp.id = 'cp-input';
    searchInp.type = 'text';
    searchInp.autocomplete = 'off';
    searchInp.spellcheck = false;
    searchInp.oninput = function () {
      selectedIdx = 0;
      renderResults(this.value);
    };
    searchInp.onkeydown = function (e) {
      if (e.key === 'ArrowDown') {
        if (currentFlat.length) {
          selectedIdx = (selectedIdx + 1) % currentFlat.length;
          updateActiveHighlight();
        }
        e.preventDefault();
      } else if (e.key === 'ArrowUp') {
        if (currentFlat.length) {
          selectedIdx = (selectedIdx - 1 + currentFlat.length) % currentFlat.length;
          updateActiveHighlight();
        }
        e.preventDefault();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (currentFlat[selectedIdx]) executeCommand(currentFlat[selectedIdx]);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closePalette();
      }
    };

    var countBadge = document.createElement('span');
    countBadge.id = 'cp-count';
    countBadge.textContent = '323 modules';

    var kbHint = document.createElement('span');
    kbHint.style.cssText = 'font-size:10px;color:#64748b;background:#1e293b;padding:3px 7px;border-radius:5px;white-space:nowrap;cursor:pointer;';
    kbHint.textContent = 'ESC';
    kbHint.onclick = closePalette;

    search.appendChild(searchIcon);
    search.appendChild(searchInp);
    search.appendChild(countBadge);
    search.appendChild(kbHint);

    var list = document.createElement('div');
    list.id = 'cp-list';

    var footer = document.createElement('div');
    footer.id = 'cp-footer';
    footer.innerHTML = '<span>↑↓ Navigate</span><span>↵ Open</span><span>ESC Close</span><span>Ctrl+K Toggle</span>';

    box.appendChild(search);
    box.appendChild(list);
    box.appendChild(footer);
    overlay.appendChild(box);
    document.body.appendChild(overlay);
  }

  // ─── Keyboard Shortcut ─────────────────────────────────────────────────
  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && String(e.key || '').toLowerCase() === 'k') {
      e.preventDefault();
      if (CP_OPEN) closePalette(); else openPalette();
    } else if (e.key === 'Escape' && CP_OPEN) {
      closePalette();
    }
  });

  function init() {
    setTimeout(buildPalette, 400);
  }
  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    init();
  } else {
    document.addEventListener('DOMContentLoaded', init);
  }

  window.CommandPalette = {
    open: openPalette,
    close: closePalette,
    getCommands: buildCommands,
    filter: filterCommands
  };
})();
