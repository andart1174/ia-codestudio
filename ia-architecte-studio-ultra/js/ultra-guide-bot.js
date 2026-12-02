/**
 * IA ARCHITECTE STUDIO ULTRA v3.0 — Omniscient ULTRA AI Guide Bot (Strict EN / FR)
 * Powered by window.ULTRA_CATALOG + ULTRA_TEMPLATES (28 apps) + AGENCY_REAL_APPS (50 apps).
 * • Knows ALL 84 Studio ULTRA tools, ALL 8 compartments, ALL 6 Build-by-Goal recipes,
 *   ALL 78 ready-made apps, and ALL 14 interface controls.
 * • Never auto-opens on startup; positioned cleanly above Live Chat (never blocks ▶ Send).
 * • 1-click Open Tool, Highlight Button on Screen, Open Compartment, or Load App.
 */
(function () {
  'use strict';

  var BOT_OPEN = false;
  var CHAT_HISTORY = [];

  var STOP_WORDS = {
    the:1, a:1, an:1, is:1, are:1, what:1, does:1, do:1, for:1, how:1, to:1, where:1, can:1, i:1, my:1, me:1,
    of:1, in:1, on:1, with:1, this:1, that:1, it:1, tool:1, tools:1, module:1, modules:1, feature:1, button:1,
    le:1, la:1, les:1, un:1, une:1, des:1, du:1, de:1, en:1, au:1, aux:1, est:1, sont:1, quoi:1, sert:1, pour:1, ou:1, comment:1,
    je:1, mon:1, ma:1, mes:1, dans:1, sur:1, avec:1, ce:1, cette:1, outil:1, outils:1, fonction:1, bouton:1,
    want:1, need:1, veux:1, besoin:1, faire:1, creer:1, build:1, make:1, use:1, utiliser:1, find:1, trouver:1
  };

  var SYNONYMS = {
    jeu: ['game', 'games', 'arcade', 'cosmic'],
    jeux: ['game', 'games', 'arcade', 'cosmic', 'spatial3d'],
    game: ['games', 'arcade', 'spatial3d', 'cosmic'],
    games: ['game', 'arcade', 'spatial3d', 'cosmic'],
    securite: ['security', 'owasp', 'shield', 'vault', 'gdpr', 'cookie'],
    security: ['securite', 'owasp', 'shield', 'vault', 'gdpr', 'cookie'],
    rgpd: ['gdpr', 'cookie', 'privacy', 'security'],
    boutique: ['store', 'ecommerce', 'shop', 'checkout', 'stripe', 'recipe-store'],
    store: ['ecommerce', 'shop', 'checkout', 'stripe', 'recipe-store'],
    shop: ['ecommerce', 'store', 'checkout', 'recipe-store'],
    paiement: ['payment', 'stripe', 'checkout', 'paywall', 'fintech'],
    stripe: ['paywall', 'checkout', 'payment', 'saas'],
    exporter: ['export', 'download', 'zip', 'html', 'pwa', 'react'],
    export: ['download', 'zip', 'html', 'pwa', 'react', 'deploy'],
    telecharger: ['export', 'download', 'zip', 'html'],
    deployer: ['deploy', 'cloud', 'netlify', 'publish'],
    video: ['screenflow', 'record', '60fps', 'webm'],
    son: ['audio', 'sound', 'sonic', 'synth'],
    audio: ['sound', 'sonic', 'synth', 'music'],
    voix: ['voice', 'speech', 'vocal', 'mic'],
    cloner: ['clone', 'cloner', 'url', 'website'],
    capture: ['vision', 'screenshot', 'image', 'photo'],
    sombre: ['dark', 'theme', 'mode'],
    donnees: ['data', 'database', 'crud', 'localstorage', 'backend'],
    base: ['database', 'data', 'crud', 'backend'],
    traduire: ['translate', 'polyglot', 'i18n', 'language'],
    langue: ['language', 'lang', 'polyglot', 'i18n', 'en', 'fr'],
    facture: ['invoice', 'pdf', 'report'],
    pdf: ['invoice', 'report', 'document'],
    espace: ['space', 'cosmic', 'odyssey', 'satellite'],
    spatial: ['3d', 'ar', 'xr', 'spatial3d', 'holo'],
    recette: ['recipe', 'recipes', 'goal', 'workflow'],
    guide: ['tour', 'help', 'compartments', 'recipes']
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
      .replace(/[^a-z0-9\s\-\+]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function tokenize(raw) {
    var m = norm(raw);
    var words = m.split(' ').filter(function (w) { return w.length >= 2; });
    var core = words.filter(function (w) { return !STOP_WORDS[w]; });
    if (!core.length) core = words;
    var expanded = core.slice();
    core.forEach(function (w) {
      if (SYNONYMS[w]) {
        SYNONYMS[w].forEach(function (syn) {
          if (expanded.indexOf(syn) === -1) expanded.push(syn);
        });
      }
    });
    return { norm: m, core: core, expanded: expanded };
  }

  function cat() {
    return window.ULTRA_CATALOG || null;
  }

  // ─── Omniscient Query Resolver (84 Tools + 8 Compartments + 6 Recipes + 78 Apps + 14 UI Controls) ───
  function resolveQuery(raw) {
    var tk = tokenize(raw);
    var m = tk.norm;
    var c = cat();

    if (!m) return { type: 'greeting' };
    if (/^(hi|hello|hey|bonjour|salut|coucou|bonsoir)$/.test(m)) return { type: 'greeting' };

    if (/\b(all tools|all 84|tous les outils|compartments|compartiments|8 compartments|8 compartiments|help|aide|menu|categories|list|liste)\b/.test(m)) {
      return { type: 'categories' };
    }

    if (/\b(recipe|recipes|recette|recettes|goal|objectif|workflow|parcours)\b/.test(m)) {
      return { type: 'recipes' };
    }

    if (!c) return { type: 'none' };

    var isWhereQ = /\b(where|ou|trouver|find|section|folder|dossier|category|categorie|compartment|compartiment|all|tous)\b/.test(m);
    var isHowActionQ = /\b(how|comment|what is|quoi sert|pourquoi|bouton|button|bar|barre|shortcut|raccourci)\b/.test(m);

    // 1. Score 8 Compartments
    var bestCat = null, bestCatScore = 0;
    c.categories.forEach(function (cg) {
      var score = 0;
      var cEn = norm(cg.en);
      var cFr = norm(cg.fr);
      var cKw = norm(cg.keywords + ' ' + cg.descEn + ' ' + cg.descFr);
      if (m === cg.id || m === cEn || m === cFr) score += 28;
      if (m.indexOf(cEn) !== -1 || m.indexOf(cFr) !== -1) score += 20;
      tk.core.forEach(function (w) {
        if (w === cg.id) score += 14;
        if (cEn.indexOf(w) !== -1 || cFr.indexOf(w) !== -1) score += 10;
        else if (cKw.indexOf(w) !== -1) score += 3.5;
      });
      tk.expanded.forEach(function (w) {
        if (tk.core.indexOf(w) !== -1) return;
        if (w === cg.id) score += 7;
        if (cEn.indexOf(w) !== -1 || cFr.indexOf(w) !== -1) score += 5;
      });
      if (isWhereQ && score >= 6) score += 6;
      if (score > bestCatScore) { bestCatScore = score; bestCat = cg; }
    });

    // 2. Score 6 Goal Recipes
    var bestRecipe = null, bestRecipeScore = 0;
    (c.recipes || []).forEach(function (rec) {
      var score = 0;
      var rAll = norm(rec.en + ' ' + rec.fr + ' ' + rec.descEn + ' ' + rec.descFr);
      if (m.indexOf(norm(rec.en)) !== -1 || m.indexOf(norm(rec.fr)) !== -1) score += 26;
      tk.core.forEach(function (w) {
        if (w.length < 3) return;
        if (rAll.indexOf(w) !== -1) score += 6;
      });
      if (/\b(online store|boutique en ligne|saas startup|launch kit|audit|harden|ship)\b/.test(m) && score >= 6) score += 10;
      if (score > bestRecipeScore) { bestRecipeScore = score; bestRecipe = rec; }
    });

    // 3. Score 14 UI Controls
    var bestCtrl = null, bestCtrlScore = 0;
    (c.uiControls || []).forEach(function (u) {
      var score = 0;
      var uEn = norm(u.en);
      var uFr = norm(u.fr);
      var uKw = norm(u.keywords);
      var uDesc = norm((u.descEn || '') + ' ' + (u.descFr || ''));
      if (m.indexOf(uEn) !== -1 || m.indexOf(uFr) !== -1) score += 26;
      if (m === norm(u.id)) score += 24;
      tk.core.forEach(function (w) {
        if (w.length < 2) return;
        if (uEn.split(' ').indexOf(w) !== -1 || uFr.split(' ').indexOf(w) !== -1) score += 11;
        else if (uKw.split(' ').indexOf(w) !== -1) score += 8;
        else if (uEn.indexOf(w) !== -1 || uFr.indexOf(w) !== -1) score += 5;
        else if (uDesc.indexOf(w) !== -1) score += 3;
      });
      tk.expanded.forEach(function (w) {
        if (tk.core.indexOf(w) !== -1 || w.length < 3) return;
        if (uEn.split(' ').indexOf(w) !== -1 || uFr.split(' ').indexOf(w) !== -1 || uKw.split(' ').indexOf(w) !== -1) score += 5;
      });
      if (isHowActionQ && score >= 11) score += 5;
      if (score > bestCtrlScore) { bestCtrlScore = score; bestCtrl = u; }
    });

    // 4. Score ALL 84 Studio Tools
    var toolScores = [];
    c.tools.forEach(function (t) {
      var score = 0;
      var tid = norm(t.id);
      var tidSp = tid.replace(/-/g, ' ');
      var nEn = norm(t.en);
      var nFr = norm(t.fr);
      var dAll = norm(t.descEn + ' ' + t.descFr + ' ' + (t.tags || ''));
      if (m === tid || m === tidSp || m === nEn || m === nFr) score += 42;
      if (tidSp.length >= 4 && m.indexOf(tidSp) !== -1) score += 28;
      if (nEn.length >= 4 && m.indexOf(nEn) !== -1) score += 28;
      if (nFr.length >= 4 && m.indexOf(nFr) !== -1) score += 28;

      var nameWords = (nEn + ' ' + nFr + ' ' + tidSp).split(/\s+/).filter(Boolean);
      var nameHits = 0;
      tk.core.forEach(function (w) {
        if (nameWords.indexOf(w) !== -1) { score += 12; nameHits++; }
        else if (w.length >= 3 && (nEn.indexOf(w) !== -1 || nFr.indexOf(w) !== -1)) { score += 7; nameHits++; }
        else if (w.length >= 3 && dAll.indexOf(w) !== -1) score += 3.5;
      });
      if (nameHits >= 2) score += 12;
      tk.expanded.forEach(function (w) {
        if (tk.core.indexOf(w) !== -1) return;
        if (nameWords.indexOf(w) !== -1) score += 5;
        else if (dAll.indexOf(w) !== -1) score += 1.8;
      });

      if (score >= 4) {
        if (t.essential) score += 1.2;
        toolScores.push({ tool: t, score: score });
      }
    });
    toolScores.sort(function (a, b) { return b.score - a.score; });

    // 5. Score Ready-Made Apps (28 App Hub + 50 AI Agency)
    var appMatches = [];
    var hubApps = Array.isArray(window.ULTRA_TEMPLATES) ? window.ULTRA_TEMPLATES : [];
    hubApps.forEach(function (a) {
      var nm = norm(a.name || a.id);
      var ds = norm((a.description || '') + ' ' + (a.category || '') + ' ' + (a.id || ''));
      var sc = 0;
      if (m === norm(a.id) || m === nm || (nm.length >= 4 && m.indexOf(nm) !== -1)) sc += 32;
      tk.core.forEach(function (w) {
        if (nm.indexOf(w) !== -1) sc += 11;
        else if (ds.indexOf(w) !== -1) sc += 3;
      });
      if (sc >= 11) appMatches.push({ source: 'hub', app: a, score: sc });
    });
    var agApps = Array.isArray(window.AGENCY_REAL_APPS) ? window.AGENCY_REAL_APPS : [];
    agApps.forEach(function (a) {
      var nm = norm(a.name || a.id);
      var ds = norm((a.desc || a.description || '') + ' ' + (a.cat || a.category || '') + ' ' + (a.id || ''));
      var sc = 0;
      if (m === norm(a.id) || m === nm || (nm.length >= 4 && m.indexOf(nm) !== -1)) sc += 30;
      tk.core.forEach(function (w) {
        if (nm.indexOf(w) !== -1) sc += 10;
        else if (ds.indexOf(w) !== -1) sc += 2.5;
      });
      if (sc >= 10) appMatches.push({ source: 'agency', app: a, score: sc });
    });
    appMatches.sort(function (a, b) { return b.score - a.score; });

    var topTool = toolScores[0] || null;
    var topApp = appMatches[0] || null;

    // Prioritize strongest clear answer
    if (bestCtrl && bestCtrlScore >= 13 && (!topTool || bestCtrlScore >= topTool.score)) {
      return { type: 'uicontrol', ctrl: bestCtrl, related: toolScores.slice(0, 3).map(function (x) { return x.tool; }) };
    }

    if (bestRecipe && bestRecipeScore >= 16 && (!topTool || topTool.score < 24)) {
      return { type: 'recipe_detail', recipe: bestRecipe };
    }

    if (bestCat && bestCatScore >= 13 && (!topTool || (topTool.score < 32 && (isWhereQ || bestCatScore >= topTool.score)))) {
      var catTools = c.getByCategory(bestCat.id, false);
      catTools.sort(function (a, b) { return (b.essential ? 1 : 0) - (a.essential ? 1 : 0); });
      return { type: 'category_detail', category: bestCat, tools: catTools };
    }

    if (topApp && topApp.score >= 20 && (!topTool || topApp.score > topTool.score + 4)) {
      return { type: 'app_match', apps: appMatches.slice(0, 4), related: toolScores.slice(0, 2).map(function (x) { return x.tool; }) };
    }

    if (topTool && topTool.score >= 11) {
      return {
        type: 'tool',
        tool: topTool.tool,
        related: toolScores.slice(1, 4).map(function (x) { return x.tool; })
      };
    }

    if (topApp) {
      return { type: 'app_match', apps: appMatches.slice(0, 4), related: [] };
    }

    if (toolScores.length > 0) {
      return { type: 'multi_match', results: toolScores.slice(0, 6).map(function (x) { return x.tool; }) };
    }

    if (bestCat && bestCatScore >= 6) {
      var cm = c.getByCategory(bestCat.id, false);
      return { type: 'category_detail', category: bestCat, tools: cm };
    }

    return { type: 'none' };
  }

  function mdToHtml(text) {
    return String(text || '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/\*\*(.*?)\*\*/g, '<strong style="color:#fff;">$1</strong>')
      .replace(/\*(.*?)\*/g, '<em style="color:#cbd5e1;">$1</em>')
      .replace(/\n/g, '<br>');
  }

  function launchAppMatch(entry) {
    if (!entry || !entry.app) return;
    if (entry.source === 'hub' && typeof window.runHubApp === 'function') {
      window.runHubApp(entry.app.id);
      toggleBot(false);
    } else if (entry.source === 'agency' && window.UltraAgency && typeof window.UltraAgency.open === 'function') {
      window.UltraAgency.open();
      if (typeof window.UltraAgency.selectApp === 'function') {
        try { window.UltraAgency.selectApp(entry.app.id); } catch (e) {}
      }
      toggleBot(false);
    }
  }

  function addMessage(msgObj) {
    CHAT_HISTORY.push(msgObj);
    refreshChat();
  }

  function refreshChat() {
    var body = document.getElementById('ugb-body');
    if (!body) return;
    body.innerHTML = '';
    var fr = isFr();
    var c = cat();

    if (!CHAT_HISTORY.length) {
      CHAT_HISTORY.push({
        role: 'bot',
        text: fr
          ? '👋 Bonjour ! Je suis **ULTRA AI Guide v3.0**.\n\nJe connais les **84 outils** (8 compartiments), les **78 apps prêtes** et chaque bouton.\n\nDemandez-moi : *« À quoi sert Chaos Monkey ? »*, *« Où sont les outils 3D ? »*, *« Comment exporter ? »* ou *« Boutique en ligne »*.'
          : '👋 Hi! I\'m **ULTRA AI Guide v3.0**.\n\nI know all **84 tools** (8 compartments), **78 ready-made apps**, and every button.\n\nAsk me: *"What is Chaos Monkey for?"*, *"Where are the 3D tools?"*, *"How do I export?"*, or *"Online store"*.',
        quick: fr
          ? ['📋 8 Compartiments', '🎯 Recettes par Objectif', '🌌 Outils 3D & Jeux', '🛡️ Sécurité']
          : ['📋 8 Compartments', '🎯 Build by Goal', '🌌 3D & Games', '🛡️ Security']
      });
    }

    CHAT_HISTORY.forEach(function (msg) {
      if (msg.role === 'categories') {
        renderCategoriesGrid(body, c, fr);
        return;
      }
      if (msg.role === 'recipes') {
        renderRecipesCards(body, c, fr);
        return;
      }

      var row = document.createElement('div');
      row.style.cssText = 'display:flex;gap:8px;align-items:flex-start;' + (msg.role === 'user' ? 'flex-direction:row-reverse;' : '');

      var av = document.createElement('div');
      av.style.cssText = 'width:26px;height:26px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:13px;' +
        (msg.role === 'user' ? 'background:#334155;' : 'background:linear-gradient(135deg,#8b5cf6,#06b6d4);');
      av.textContent = msg.role === 'user' ? '👤' : '🤖';

      var bubble = document.createElement('div');
      bubble.style.cssText = 'max-width:85%;padding:10px 12px;border-radius:12px;font-size:11.5px;line-height:1.5;color:#e2e8f0;' +
        (msg.role === 'user'
          ? 'background:linear-gradient(135deg,#6366f1,#4f46e5);color:#fff;border-radius:12px 4px 12px 12px;'
          : 'background:#131c31;border:1px solid rgba(139,92,246,0.28);border-radius:4px 12px 12px 12px;');

      var txt = document.createElement('div');
      txt.innerHTML = mdToHtml(msg.text);
      bubble.appendChild(txt);

      // Action buttons (Open Tool, Open Compartment, Highlight UI Control)
      var actRow = document.createElement('div');
      actRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;';
      var hasAct = false;

      if (msg.openToolId) {
        hasAct = true;
        var ob = document.createElement('button');
        ob.type = 'button';
        ob.style.cssText = 'background:linear-gradient(135deg,#8b5cf6,#06b6d4);color:#fff;border:none;padding:5px 11px;border-radius:8px;font-size:10.5px;font-weight:800;cursor:pointer;';
        ob.textContent = fr ? '🚀 Ouvrir l\'outil' : '🚀 Open Tool';
        ob.onclick = function () {
          toggleBot(false);
          if (c) c.launchTool(msg.openToolId);
        };
        actRow.appendChild(ob);
      }

      if (msg.openCatId) {
        hasAct = true;
        var cb = document.createElement('button');
        cb.type = 'button';
        cb.style.cssText = 'background:rgba(56,189,248,0.16);border:1px solid rgba(56,189,248,0.5);color:#7dd3fc;padding:5px 11px;border-radius:8px;font-size:10.5px;font-weight:800;cursor:pointer;';
        cb.textContent = fr ? '📂 Ouvrir dans Studios Hub' : '📂 Open in Studios Hub';
        cb.onclick = function () {
          toggleBot(false);
          if (window.UltraStudiosHub) window.UltraStudiosHub.openCategory(msg.openCatId);
        };
        actRow.appendChild(cb);
      }

      if (msg.spotlightId) {
        hasAct = true;
        var sb = document.createElement('button');
        sb.type = 'button';
        sb.style.cssText = 'background:rgba(245,158,11,0.18);border:1px solid rgba(245,158,11,0.5);color:#fcd34d;padding:5px 11px;border-radius:8px;font-size:10.5px;font-weight:800;cursor:pointer;';
        sb.textContent = fr ? '🎯 Montrer sur l\'écran' : '🎯 Highlight on Screen';
        sb.onclick = function () {
          if (window.UltraStudiosHub) window.UltraStudiosHub.spotlightElement(msg.spotlightId);
        };
        actRow.appendChild(sb);

        var ab = document.createElement('button');
        ab.type = 'button';
        ab.style.cssText = 'background:rgba(16,185,129,0.2);border:1px solid rgba(16,185,129,0.5);color:#6ee7b7;padding:5px 11px;border-radius:8px;font-size:10.5px;font-weight:800;cursor:pointer;';
        ab.textContent = fr ? '▶ Activer' : '▶ Activate';
        ab.onclick = function () {
          var el = document.getElementById(msg.spotlightId);
          if (el) { toggleBot(false); el.click(); }
        };
        actRow.appendChild(ab);
      }

      if (hasAct) bubble.appendChild(actRow);

      // Tool cards list
      if (msg.toolCards && msg.toolCards.length) {
        var list = document.createElement('div');
        list.style.cssText = 'display:flex;flex-direction:column;gap:5px;margin-top:8px;';
        msg.toolCards.forEach(function (t) {
          var item = document.createElement('button');
          item.type = 'button';
          item.style.cssText = 'display:flex;align-items:center;gap:8px;padding:7px 9px;border-radius:9px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.09);color:#f1f5f9;cursor:pointer;text-align:left;width:100%;';
          item.innerHTML =
            '<span style="font-size:15px;">' + t.icon + '</span>' +
            '<div style="flex:1;min-width:0;">' +
              '<div style="font-size:11px;font-weight:800;color:#fff;">' + (fr ? t.fr : t.en) + '</div>' +
              '<div style="font-size:9.5px;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + (fr ? t.descFr : t.descEn) + '</div>' +
            '</div>' +
            '<span style="font-size:10px;color:#a78bfa;font-weight:800;">→</span>';
          item.onclick = function () {
            toggleBot(false);
            if (c) c.launchTool(t.id);
          };
          list.appendChild(item);
        });
        bubble.appendChild(list);
      }

      // App matches (App Hub / AI Agency)
      if (msg.appMatches && msg.appMatches.length) {
        var alist = document.createElement('div');
        alist.style.cssText = 'display:flex;flex-direction:column;gap:5px;margin-top:8px;';
        msg.appMatches.forEach(function (entry) {
          var a = entry.app;
          var item = document.createElement('button');
          item.type = 'button';
          item.style.cssText = 'display:flex;align-items:center;gap:8px;padding:7px 9px;border-radius:9px;background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.35);color:#f1f5f9;cursor:pointer;text-align:left;width:100%;';
          item.innerHTML =
            '<span style="font-size:15px;">' + (a.icon || '🚀') + '</span>' +
            '<div style="flex:1;min-width:0;">' +
              '<div style="font-size:11px;font-weight:800;color:#fff;">' + (a.name || a.id) + '</div>' +
              '<div style="font-size:9.5px;color:#6ee7b7;">' + (entry.source === 'hub' ? 'App Hub' : 'AI Agency (50)') + '</div>' +
            '</div>' +
            '<span style="font-size:10px;color:#34d399;font-weight:800;">▶</span>';
          item.onclick = function () { launchAppMatch(entry); };
          alist.appendChild(item);
        });
        bubble.appendChild(alist);
      }

      // Quick replies
      if (msg.quick && msg.quick.length) {
        var qr = document.createElement('div');
        qr.style.cssText = 'display:flex;flex-wrap:wrap;gap:5px;margin-top:8px;';
        msg.quick.forEach(function (qLabel) {
          var qb = document.createElement('button');
          qb.type = 'button';
          qb.style.cssText = 'background:rgba(139,92,246,0.14);border:1px solid rgba(139,92,246,0.35);color:#ddd6fe;padding:4px 9px;border-radius:999px;font-size:10px;font-weight:700;cursor:pointer;';
          qb.textContent = qLabel;
          qb.onclick = function () { processInput(qLabel); };
          qr.appendChild(qb);
        });
        bubble.appendChild(qr);
      }

      row.appendChild(av);
      row.appendChild(bubble);
      body.appendChild(row);
    });

    body.scrollTop = body.scrollHeight;
  }

  function renderCategoriesGrid(body, c, fr) {
    if (!c) return;
    var wrap = document.createElement('div');
    wrap.style.cssText = 'background:#131c31;border:1px solid rgba(139,92,246,0.3);border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px;';
    var hdr = document.createElement('div');
    hdr.style.cssText = 'font-size:11px;font-weight:800;color:#fff;';
    hdr.textContent = fr ? '📚 Les 8 Compartiments (' + c.tools.length + ' outils) :' : '📚 All 8 Compartments (' + c.tools.length + ' tools):';
    wrap.appendChild(hdr);

    var grid = document.createElement('div');
    grid.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:6px;';
    c.categories.forEach(function (cg) {
      var cnt = c.getByCategory(cg.id, false).length;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.style.cssText = 'background:' + cg.color + '1c;border:1px solid ' + cg.color + '55;color:#fff;padding:7px 8px;border-radius:8px;font-size:10px;font-weight:800;cursor:pointer;display:flex;justify-content:space-between;align-items:center;text-align:left;gap:4px;';
      btn.innerHTML = '<span>' + cg.icon + ' ' + (fr ? cg.fr : cg.en) + '</span><span style="color:' + cg.color + ';">' + cnt + '</span>';
      btn.onclick = function () {
        var tools = c.getByCategory(cg.id, false);
        addMessage({
          role: 'bot',
          text: cg.icon + ' **' + (fr ? cg.fr : cg.en) + '** (' + tools.length + ')\n' + (fr ? cg.descFr : cg.descEn),
          openCatId: cg.id,
          toolCards: tools.slice(0, 5)
        });
      };
      grid.appendChild(btn);
    });
    wrap.appendChild(grid);
    body.appendChild(wrap);
  }

  function renderRecipesCards(body, c, fr) {
    if (!c) return;
    var wrap = document.createElement('div');
    wrap.style.cssText = 'background:#131c31;border:1px solid rgba(16,185,129,0.35);border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:7px;';
    var hdr = document.createElement('div');
    hdr.style.cssText = 'font-size:11px;font-weight:800;color:#6ee7b7;';
    hdr.textContent = fr ? '🎯 6 Recettes par Objectif :' : '🎯 6 Build-by-Goal Recipes:';
    wrap.appendChild(hdr);

    c.recipes.forEach(function (r) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.style.cssText = 'background:rgba(255,255,255,0.04);border:1px solid ' + r.color + '55;color:#fff;padding:8px 10px;border-radius:9px;text-align:left;cursor:pointer;';
      btn.innerHTML =
        '<div style="font-size:11px;font-weight:800;">' + r.icon + ' ' + (fr ? r.fr : r.en) + '</div>' +
        '<div style="font-size:9.5px;color:#94a3b8;margin-top:2px;">' + (fr ? r.descFr : r.descEn) + '</div>';
      btn.onclick = function () {
        var stepTools = r.steps.map(function (id) { return c.getTool(id); }).filter(Boolean);
        addMessage({
          role: 'bot',
          text: r.icon + ' **' + (fr ? r.fr : r.en) + '**\n' + (fr ? 'Suivez ces 4 outils dans l\'ordre :' : 'Follow these 4 tools in order:'),
          toolCards: stepTools
        });
      };
      wrap.appendChild(btn);
    });
    body.appendChild(wrap);
  }

  function processInput(val) {
    var text = String(val || '').trim();
    if (!text) return;
    var fr = isFr();
    var c = cat();

    addMessage({ role: 'user', text: text });

    setTimeout(function () {
      var res = resolveQuery(text);

      if (res.type === 'greeting') {
        addMessage({
          role: 'bot',
          text: fr
            ? '👋 Bonjour ! Posez-moi une question sur n\'importe lequel des **84 outils** ou **78 applications**.'
            : '👋 Hello! Ask me about any of the **84 tools** or **78 ready-made apps**.',
          quick: fr ? ['📋 8 Compartiments', '🎯 Recettes', '🌌 3D & Jeux', '🛡️ Sécurité'] : ['📋 8 Compartments', '🎯 Recipes', '🌌 3D & Games', '🛡️ Security']
        });
        return;
      }

      if (res.type === 'categories') { addMessage({ role: 'categories' }); return; }
      if (res.type === 'recipes') { addMessage({ role: 'recipes' }); return; }

      if (res.type === 'recipe_detail') {
        var r = res.recipe;
        var stTools = r.steps.map(function (id) { return c.getTool(id); }).filter(Boolean);
        addMessage({
          role: 'bot',
          text: r.icon + ' **' + (fr ? r.fr : r.en) + '**\n' + (fr ? r.descFr : r.descEn) + '\n\n' + (fr ? 'Voici le parcours recommandé :' : 'Recommended step-by-step tools:'),
          toolCards: stTools
        });
        return;
      }

      if (res.type === 'uicontrol') {
        var u = res.ctrl;
        addMessage({
          role: 'bot',
          text: u.icon + ' **' + (fr ? u.fr : u.en) + '**\n\n' + (fr ? u.descFr : u.descEn) + '\n\n**' + (fr ? 'Comment l\'utiliser :' : 'How to use:') + '**\n' + (fr ? u.howFr : u.howEn),
          spotlightId: u.id,
          toolCards: res.related && res.related.length ? res.related : null
        });
        return;
      }

      if (res.type === 'category_detail') {
        var cg = res.category;
        addMessage({
          role: 'bot',
          text: cg.icon + ' **' + (fr ? cg.fr : cg.en) + '** (' + res.tools.length + (fr ? ' outils' : ' tools') + ')\n' + (fr ? cg.descFr : cg.descEn),
          openCatId: cg.id,
          toolCards: res.tools.slice(0, 5)
        });
        return;
      }

      if (res.type === 'tool') {
        var t = res.tool;
        var cObj = c ? c.getCategory(t.cat) : null;
        var where = cObj ? ('📁 **' + (fr ? 'Compartiment :' : 'Compartment:') + '** ' + cObj.icon + ' ' + (fr ? cObj.fr : cObj.en) + '\n\n') : '';
        addMessage({
          role: 'bot',
          text: t.icon + ' **' + (fr ? t.fr : t.en) + '**\n' + where + (fr ? t.descFr : t.descEn) + '\n\n**' + (fr ? 'Mode d\'emploi :' : 'How to use:') + '**\n' + (fr ? t.howFr : t.howEn),
          openToolId: t.id,
          openCatId: cObj ? cObj.id : null,
          quick: (res.related || []).map(function (x) { return x.icon + ' ' + (fr ? x.fr : x.en); })
        });
        return;
      }

      if (res.type === 'app_match') {
        addMessage({
          role: 'bot',
          text: fr ? '🚀 Applications prêtes correspondantes (cliquez pour lancer) :' : '🚀 Matching ready-to-use apps (click to launch):',
          appMatches: res.apps,
          toolCards: res.related && res.related.length ? res.related : null
        });
        return;
      }

      if (res.type === 'multi_match') {
        addMessage({
          role: 'bot',
          text: fr ? '🔍 Meilleurs outils trouvés (' + res.results.length + ') :' : '🔍 Top matching tools (' + res.results.length + '):',
          toolCards: res.results
        });
        return;
      }

      addMessage({
        role: 'bot',
        text: fr
          ? 'Je n\'ai pas trouvé de correspondance exacte pour **« ' + text + ' »**.\nEssayez un mot-clé (*3D, jeux, sécurité, Stripe, SEO, PDF, export*) ou parcourez les **8 compartiments** :'
          : 'No exact match for **"' + text + '"**.\nTry a keyword (*3D, games, security, Stripe, SEO, PDF, export*) or browse the **8 compartments**:',
        quick: fr ? ['📋 8 Compartiments', '🎯 Recettes', '🌌 3D & Jeux', '🛡️ Sécurité'] : ['📋 8 Compartments', '🎯 Recipes', '🌌 3D & Games', '🛡️ Security']
      });
    }, 100);
  }

  function updateChromeLang() {
    var fr = isFr();
    var sub = document.getElementById('ugb-sub');
    if (sub) sub.textContent = fr ? '84 outils · 78 apps · 8 compartiments' : '84 tools · 78 apps · 8 compartments';
    var inp = document.getElementById('ugb-input');
    if (inp) inp.placeholder = fr ? 'Ex: À quoi sert X ? Où est la 3D ?' : 'e.g. What is X for? Where is 3D?';
    var fab = document.getElementById('ugb-fab-lbl');
    if (fab) fab.textContent = fr ? 'Guide IA' : 'AI Guide';
  }

  function toggleBot(force) {
    BOT_OPEN = typeof force === 'boolean' ? force : !BOT_OPEN;
    var panel = document.getElementById('ugb-panel');
    if (panel) panel.style.display = BOT_OPEN ? 'flex' : 'none';
    if (BOT_OPEN) {
      updateChromeLang();
      refreshChat();
      var inp = document.getElementById('ugb-input');
      if (inp) setTimeout(function () { inp.focus(); }, 40);
    }
  }

  function buildUI() {
    if (document.getElementById('ugb-panel')) return;

    // Floating sleek pill positioned cleanly ABOVE Live Chat (never blocks ▶ Send button!)
    var fab = document.createElement('button');
    fab.id = 'ugb-fab';
    fab.type = 'button';
    fab.title = 'ULTRA AI Guide Bot — Ask anything about all 84 tools & 78 apps';
    fab.style.cssText = 'position:fixed;bottom:232px;right:16px;z-index:99800;display:flex;align-items:center;gap:6px;padding:8px 13px;border-radius:999px;border:1px solid rgba(168,85,247,0.65);background:linear-gradient(135deg,#7c3aed,#0ea5e9);color:#fff;font-family:Inter,system-ui,sans-serif;font-size:12px;font-weight:800;cursor:pointer;box-shadow:0 8px 26px rgba(124,58,237,0.48);transition:transform .18s,box-shadow .18s;';
    fab.innerHTML = '<span style="font-size:15px;">🤖</span><span id="ugb-fab-lbl">AI Guide</span>';
    fab.onmouseenter = function () { this.style.transform = 'translateY(-2px) scale(1.03)'; };
    fab.onmouseleave = function () { this.style.transform = 'none'; };
    fab.onclick = function () { toggleBot(); };

    var panel = document.createElement('div');
    panel.id = 'ugb-panel';
    panel.style.cssText = 'position:fixed;bottom:64px;right:16px;width:370px;max-width:94vw;height:510px;max-height:76vh;background:#0b1121;border:1px solid rgba(139,92,246,0.52);border-radius:16px;box-shadow:0 28px 80px rgba(0,0,0,0.85);z-index:99950;display:none;flex-direction:column;overflow:hidden;font-family:Inter,system-ui,sans-serif;';

    var hdr = document.createElement('div');
    hdr.style.cssText = 'padding:12px 14px;background:linear-gradient(135deg,#5b21b6,#0369a1);display:flex;align-items:center;gap:10px;flex-shrink:0;';
    hdr.innerHTML =
      '<div style="width:32px;height:32px;border-radius:10px;background:rgba(255,255,255,0.16);display:flex;align-items:center;justify-content:center;font-size:18px;">🤖</div>' +
      '<div style="flex:1;min-width:0;">' +
        '<div style="font-size:13px;font-weight:900;color:#fff;">ULTRA AI Guide v3.0</div>' +
        '<div id="ugb-sub" style="font-size:10px;color:rgba(255,255,255,0.82);">84 tools · 78 apps · 8 compartments</div>' +
      '</div>' +
      '<button id="ugb-hub-btn" type="button" style="background:rgba(255,255,255,0.16);border:none;color:#fff;padding:5px 8px;border-radius:7px;font-size:10px;font-weight:800;cursor:pointer;">🗂️ Hub</button>' +
      '<button id="ugb-close-btn" type="button" style="background:rgba(255,255,255,0.16);border:none;color:#fff;width:26px;height:26px;border-radius:7px;font-size:13px;cursor:pointer;">✕</button>';

    var body = document.createElement('div');
    body.id = 'ugb-body';
    body.style.cssText = 'flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:10px;';

    var inpRow = document.createElement('div');
    inpRow.style.cssText = 'padding:10px;border-top:1px solid rgba(255,255,255,0.08);background:#080d1a;display:flex;gap:7px;flex-shrink:0;';

    var inp = document.createElement('input');
    inp.id = 'ugb-input';
    inp.type = 'text';
    inp.autocomplete = 'off';
    inp.style.cssText = 'flex:1;background:#131c31;border:1px solid rgba(139,92,246,0.35);border-radius:10px;padding:9px 11px;color:#f8fafc;font-size:12px;outline:none;';
    inp.onkeydown = function (e) {
      if (e.key === 'Enter') {
        processInput(this.value);
        this.value = '';
      } else if (e.key === 'Escape') {
        toggleBot(false);
      }
    };

    var sendBtn = document.createElement('button');
    sendBtn.type = 'button';
    sendBtn.textContent = '➤';
    sendBtn.style.cssText = 'background:linear-gradient(135deg,#8b5cf6,#0ea5e9);border:none;color:#fff;width:38px;height:38px;border-radius:10px;font-size:15px;cursor:pointer;flex-shrink:0;';
    sendBtn.onclick = function () { processInput(inp.value); inp.value = ''; };

    inpRow.appendChild(inp);
    inpRow.appendChild(sendBtn);
    panel.appendChild(hdr);
    panel.appendChild(body);
    panel.appendChild(inpRow);

    document.body.appendChild(fab);
    document.body.appendChild(panel);

    var closeBtn = document.getElementById('ugb-close-btn');
    if (closeBtn) closeBtn.onclick = function () { toggleBot(false); };
    var hubBtn = document.getElementById('ugb-hub-btn');
    if (hubBtn) hubBtn.onclick = function () { toggleBot(false); if (window.UltraStudiosHub) window.UltraStudiosHub.open('essential'); };

    updateChromeLang();

    if (typeof window.toggleLangUI === 'function' && !window.toggleLangUI.__ugbWrapped) {
      var orig = window.toggleLangUI;
      var wrapped = function () {
        var r = orig.apply(this, arguments);
        updateChromeLang();
        if (BOT_OPEN) refreshChat();
        return r;
      };
      wrapped.__ugbWrapped = true;
      window.toggleLangUI = wrapped;
    }
  }

  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    setTimeout(buildUI, 120);
  } else {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(buildUI, 120); });
  }

  window.UltraGuideBot = {
    version: '3.0',
    open: function () { toggleBot(true); },
    close: function () { toggleBot(false); },
    toggle: toggleBot,
    isOpen: function () { return BOT_OPEN; },
    ask: processInput,
    resolve: resolveQuery
  };
})();
