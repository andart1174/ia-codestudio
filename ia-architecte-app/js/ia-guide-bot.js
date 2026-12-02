/**
 * IA ARCHITECTE STUDIO PRO — IA GUIDE BOT v4.0 (Omniscient Edition)
 * Strictly Bilingual EN / FR · Powered by window.STUDIO_CATALOG (Single Source of Truth)
 * • Knows ALL 323 modules across the 10 clean compartments (0 missing, 0 placeholders)
 * • Knows EVERY Topbar, Magic Bar, Editor Bar & Preview UI button
 * • Natural-language intent & synonym search ("What is X for?", "Where is Y?", "How do I...?")
 * • 1-Click Open + Spotlight Locator (highlights exact module or UI button on screen!)
 */
(function () {
  'use strict';

  var BOT_OPEN = false;
  var CHAT_HISTORY = [];
  var TOUR_ACTIVE = false;
  var TOUR_STEP = 0;

  function gl() { return ((window.lang || window.appLang) === 'fr') ? 'fr' : 'en'; }
  function isFr() { return gl() === 'fr'; }
  function cat() { return window.STUDIO_CATALOG || null; }

  // Normalize accents & punctuation for smart EN/FR matching
  function norm(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9+\-#\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // Stop words in EN & FR stripped from natural questions ("what is X for?", "où trouver Y?")
  var STOP_WORDS = new Set([
    'what', 'is', 'are', 'does', 'do', 'for', 'the', 'a', 'an', 'to', 'of', 'in', 'on', 'with',
    'where', 'can', 'i', 'find', 'how', 'use', 'open', 'show', 'me', 'tell', 'about', 'explain',
    'button', 'function', 'feature', 'tool', 'module', 'tab', 'want', 'need', 'make', 'create', 'build',
    'est', 'ce', 'que', 'qui', 'quoi', 'sert', 'pour', 'le', 'la', 'les', 'un', 'une', 'des', 'du', 'de',
    'ou', 'trouver', 'trouve', 'sont', 'comment', 'utiliser', 'ouvrir', 'ouvre', 'montre', 'moi',
    'explique', 'fonction', 'bouton', 'outil', 'creer', 'faire', 'veux', 'besoin', 'dans', 'sur', 'avec', 'cest'
  ]);

  // Bilingual synonym expansion so FR/EN queries always hit the right tools
  var SYNONYMS = {
    jeu: ['game', 'games', 'gamedev', 'arcade', 'rpg', 'sprite'],
    jeux: ['game', 'games', 'gamedev', 'arcade', 'rpg', 'sprite'],
    game: ['games', 'gamedev', 'arcade', 'rpg', 'physics'],
    games: ['game', 'gamedev', 'arcade', 'playable'],
    securite: ['security', 'cyber', 'protect', 'shield', 'password', 'audit', 'headers', 'jwt'],
    security: ['cyber', 'protect', 'shield', 'password', 'audit', 'exploit', 'privacy'],
    hack: ['cyber', 'security', 'exploit', 'shield'],
    proteger: ['protect', 'security', 'codeprotector', 'shield'],
    pub: ['ad', 'ads', 'banner', 'marketing', 'promo', 'video', 'billboard'],
    publicite: ['ad', 'ads', 'banner', 'marketing', 'promo'],
    ads: ['ad', 'banner', 'marketing', 'promo', 'iab'],
    ia: ['ai', 'ultra', 'prompt', 'chat', 'chatbot', 'llm', 'voice', 'vision'],
    ai: ['ia', 'ultra', 'prompt', 'chat', 'chatbot', 'llm', 'voice', 'vision', 'neural'],
    app: ['apps', 'template', 'templates', 'store', 'saas', 'sites', 'onemin'],
    apps: ['app', 'templates', 'store', 'saas', 'ready', 'sites'],
    application: ['apps', 'templates', 'appstore', 'saas', 'sites', 'onemin'],
    applications: ['apps', 'templates', 'appstore', 'saas', 'sites', 'onemin'],
    modele: ['template', 'templates', 'sites', 'apps'],
    modeles: ['template', 'templates', 'sites', 'apps'],
    pretes: ['apps', 'templates', 'ready', 'appstore', 'sites'],
    bdd: ['db', 'database', 'sql', 'crud', 'indexeddb'],
    database: ['db', 'sql', 'crud', 'indexeddb', 'backend'],
    couleur: ['color', 'colors', 'palette', 'gradient', 'theme'],
    couleurs: ['color', 'colors', 'palette', 'gradient', 'theme'],
    degrade: ['gradient', 'mesh', 'color'],
    police: ['font', 'typography', 'fluidtype'],
    polices: ['font', 'typography', 'fluidtype'],
    son: ['audio', 'sound', 'synth', 'music', 'voice'],
    musique: ['music', 'audio', 'synth', 'sound'],
    exporter: ['export', 'zip', 'download', 'deploy', 'html'],
    telecharger: ['export', 'zip', 'download', 'html'],
    heberger: ['hosting', 'deploy', 'netlify', 'publish'],
    vitesse: ['lighthouse', 'speed', 'performance', 'vitals', 'profiler'],
    bug: ['bugfix', 'error', 'debug', 'predict', 'audit'],
    erreur: ['bugfix', 'error', 'errordoctor', 'debug'],
    historique: ['history', 'tm', 'timetravel', 'dvr', 'snapshot'],
    traduire: ['translate', 'i18n'],
    facture: ['invoice', 'pricing', 'contract', 'proposal'],
    tarif: ['pricing', 'pricingpage', 'invoice', 'ratecalc'],
    carte: ['card', 'digicard', 'flipcard', 'map', 'proceduralmap', 'holographic']
  };

  function extractTokens(rawQuery) {
    var cleaned = norm(rawQuery);
    var rawWords = cleaned.split(/\s+/).filter(Boolean);
    var meaningful = rawWords.filter(function (w) { return w.length > 1 && !STOP_WORDS.has(w); });
    if (!meaningful.length) meaningful = rawWords;
    var expanded = [];
    meaningful.forEach(function (w) {
      if (expanded.indexOf(w) === -1) expanded.push(w);
      if (SYNONYMS[w]) {
        SYNONYMS[w].forEach(function (s) {
          if (expanded.indexOf(s) === -1) expanded.push(s);
        });
      }
    });
    return { cleaned: cleaned, core: meaningful, expanded: expanded };
  }

  // Guided Tour Steps (strict EN / FR, aligned with the 10 new compartments!)
  var TOUR_STEPS = {
    en: [
      {
        title: 'Welcome to IA Architecte Studio Pro!',
        msg: 'All **323 tools** are now cleanly organized into **10 compartments** so you can find anything in seconds.\n\nUse the **✨ Top 82 / 🔥 All 323** toggle or the **🔍 Search bar** at the top of the left sidebar anytime!',
        quick: ['⏭️ Next Step →', '📋 10 Compartments', 'Skip Tour']
      },
      {
        title: '1. 🤖 AI Studio Hub',
        msg: 'All AI tools live together in **🤖 AI Studio Hub**:\n• **AI Code Assistant** & **IA ULTRA** — generate full sites from prompts\n• **Voice AI** & **Vision (Img→Code)** — speak or upload mockups\n• **AI Bug Fixer**, **Code Explainer** & **RAG Chatbot Studio**',
        openTab: 'iaultra',
        quick: ['⏭️ Next Step →', '🤖 Open AI Hub', 'Skip Tour']
      },
      {
        title: '2. 📦 Ready-Made Apps & 🎮 Games',
        msg: '• **📦 Ready-Made Apps** gathers all templates, App Store mini-apps, SaaS kits & complete websites.\n• **🎮 Games & Game Dev** brings ALL games, Game Dev Studio Pro/Ultra, Physics, Maps, Sprites & Pathfinding AI into one place!',
        openCat: 'apps',
        quick: ['⏭️ Next Step →', '🎮 Open Games', 'Skip Tour']
      },
      {
        title: '3. 🛡️ Security, 💻 Coding & ✨ 3D/Design',
        msg: '• **🛡️ Security & Audit**: Cybersecurity Lab, Exploit Scanner, Code Protector, Lighthouse & A11y.\n• **💻 Coding & DevOps**: Multi-File, Refactor, Error Doctor, Regex, Tailwind & GitHub.\n• **🎨 Design & ✨ Visual FX/3D**: Gradients, SVG, Grids, 3D WebGL & WebXR.',
        openCat: 'security',
        quick: ['⏭️ Next Step →', '🛡️ Security Tools', 'Skip Tour']
      },
      {
        title: '4. Ask Me Anything Anytime!',
        msg: 'Try asking me:\n• *"What is REAL MODE for?"*\n• *"Where are the game tools?"*\n• *"How do I check security?"*\n• *"What does Nexus Forge do?"*\n\nClick **🎯 Locate** on any answer and I will highlight the exact button on your screen!',
        quick: ['📋 10 Compartments', '⚡ Enhance Code', '📦 Export Help']
      }
    ],
    fr: [
      {
        title: 'Bienvenue dans IA Architecte Studio Pro !',
        msg: 'Tous les **323 outils** sont désormais rangés dans **10 compartiments clairs** pour tout retrouver en quelques secondes.\n\nUtilisez le bouton **✨ Top 82 / 🔥 Tous 323** ou la barre **🔍 Chercher** en haut à gauche à tout moment !',
        quick: ['⏭️ Étape suivante →', '📋 10 Compartiments', 'Passer le tour']
      },
      {
        title: '1. 🤖 Studio IA',
        msg: 'Toutes les fonctions IA sont réunies dans **🤖 Studio IA** :\n• **Assistant Code IA** & **IA ULTRA** — générez des sites complets par prompt\n• **Voice AI** & **Vision (Img→Code)** — parlez ou importez une maquette\n• **AI Bug Fixer**, **Code Explainer** & **Studio Chatbot RAG**',
        openTab: 'iaultra',
        quick: ['⏭️ Étape suivante →', '🤖 Ouvrir Studio IA', 'Passer le tour']
      },
      {
        title: '2. 📦 Apps Prêtes & 🎮 Jeux',
        msg: '• **📦 Apps Prêtes** rassemble tous les modèles, l\'App Store, les kits SaaS et sites complets.\n• **🎮 Jeux & Game Dev** réunit TOUS les jeux, Game Dev Pro/Ultra, Physique, Cartes, Sprites et IA de jeu !',
        openCat: 'apps',
        quick: ['⏭️ Étape suivante →', '🎮 Ouvrir Jeux', 'Passer le tour']
      },
      {
        title: '3. 🛡️ Sécurité, 💻 Code & ✨ Design/3D',
        msg: '• **🛡️ Sécurité & Audit** : Lab Cybersécurité, Scanner de Failles, Code Protector, Lighthouse & A11y.\n• **💻 Code & DevOps** : Multi-Fichiers, Refactor, Error Doctor, Regex, Tailwind & GitHub.\n• **🎨 Design & ✨ Effets 3D** : Dégradés, SVG, Grilles, 3D WebGL & WebXR.',
        openCat: 'security',
        quick: ['⏭️ Étape suivante →', '🛡️ Outils Sécurité', 'Passer le tour']
      },
      {
        title: '4. Posez-moi n\'importe quelle question !',
        msg: 'Essayez par exemple :\n• *« À quoi sert MODE RÉEL ? »*\n• *« Où trouver les jeux ? »*\n• *« Comment vérifier la sécurité ? »*\n• *« À quoi sert Nexus Forge ? »*\n\nCliquez **🎯 Localiser** sur une réponse et j\'illuminerai le bouton exact sur votre écran !',
        quick: ['📋 10 Compartiments', '⚡ Enhance Code', '📦 Aide Export']
      }
    ]
  };

  // Smart intent & search engine across 10 compartments + 18 UI controls + all 323 modules
  function resolveQuery(raw) {
    var fr = isFr();
    var c = cat();
    var tk = extractTokens(raw);
    var m = tk.cleaned;

    if (!m) return { type: 'help' };

    // Tour controls
    if (/^(skip|passer|stop tour|arreter tour)/.test(m)) return { type: 'tour_end' };
    if (TOUR_ACTIVE && /(next step|etape suivante|next|suivant)/.test(m)) return { type: 'tour_next' };
    if (/\b(tour|visite guidee|guided tour|take tour|take a tour)\b/.test(m)) return { type: 'tour' };

    // Greetings
    if (/^(hi|hello|hey|bonjour|salut|coucou|bonsoir)[\s!?.]*$/.test(m)) return { type: 'greeting' };

    // All compartments / help overview
    if (/\b(help|aide|all modules|tous les modules|tous modules|10 compartments|10 compartiments|categories|compartments|compartiments|list|liste|menu)\b/.test(m)) {
      return { type: 'categories' };
    }

    if (!c) return { type: 'none' };

    var isWhereQuestion = /\b(where|ou|trouver|find|section|folder|dossier|category|categorie|compartment|compartiment|all|tous|liste)\b/.test(m);

    // 1. Score Categories (compartments)
    var bestCat = null, bestCatScore = 0;
    c.categories.forEach(function (cg) {
      var score = 0;
      var cEn = norm(cg.en);
      var cFr = norm(cg.fr);
      var cKw = norm(cg.keywords + ' ' + cg.descEn + ' ' + cg.descFr);
      if (m === cg.id || m === cEn || m === cFr) score += 25;
      if (m.indexOf(cEn) !== -1 || m.indexOf(cFr) !== -1) score += 18;
      tk.core.forEach(function (w) {
        if (w === cg.id) score += 12;
        if (cEn.indexOf(w) !== -1 || cFr.indexOf(w) !== -1) score += 9;
        else if (cKw.indexOf(w) !== -1) score += 3;
      });
      tk.expanded.forEach(function (w) {
        if (w === cg.id) score += 6;
        if (cEn.indexOf(w) !== -1 || cFr.indexOf(w) !== -1) score += 4;
      });
      if (isWhereQuestion && score >= 6) score += 5;
      if (score > bestCatScore) { bestCatScore = score; bestCat = cg; }
    });

    // 2. Score UI Controls (Topbar / Magic Bar / Editor Bar / Preview Bar)
    var isActionHowQuestion = /\b(how|comment|what is|quoi sert|pourquoi|bouton|button|bar|barre)\b/.test(m);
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
        else if (uEn.indexOf(w) !== -1 || uFr.indexOf(w) !== -1) score += 6;
        else if (uDesc.indexOf(w) !== -1) score += 3;
      });
      tk.expanded.forEach(function (w) {
        if (tk.core.indexOf(w) !== -1 || w.length < 3) return;
        if (uEn.split(' ').indexOf(w) !== -1 || uFr.split(' ').indexOf(w) !== -1 || uKw.split(' ').indexOf(w) !== -1) score += 5;
      });
      if (isActionHowQuestion && score >= 11) score += 4;
      if (score > bestCtrlScore) { bestCtrlScore = score; bestCtrl = u; }
    });

    // 3. Score ALL 323 Modules
    var modScores = [];
    c.moduleList.forEach(function (mod) {
      var score = 0;
      var tId = norm(mod.tab);
      var nEn = norm(mod.en);
      var nFr = norm(mod.fr);
      var dAll = norm(mod.descEn + ' ' + mod.descFr);
      var catObj = c.getCategory(mod.cat);
      var catStr = catObj ? norm(catObj.en + ' ' + catObj.fr + ' ' + catObj.keywords) : '';

      if (m === tId || m === nEn || m === nFr) score += 40;
      else if (tId.length >= 3 && m.indexOf(tId) !== -1) score += 22;
      if (nEn.length >= 3 && m.indexOf(nEn) !== -1) score += 26;
      if (nFr.length >= 3 && m.indexOf(nFr) !== -1) score += 26;

      var nameWords = (nEn + ' ' + nFr).split(/\s+/).filter(Boolean);
      tk.core.forEach(function (w) {
        if (nameWords.indexOf(w) !== -1) score += 11;
        else if (nEn.indexOf(w) !== -1 || nFr.indexOf(w) !== -1) score += 6;
        else if (dAll.indexOf(w) !== -1) score += 3;
        else if (catStr.indexOf(w) !== -1) score += 1;
      });
      tk.expanded.forEach(function (w) {
        if (tk.core.indexOf(w) !== -1) return;
        if (nameWords.indexOf(w) !== -1) score += 5;
        else if (dAll.indexOf(w) !== -1) score += 1.5;
      });

      if (score >= 4) {
        if (mod.essential) score += 1.2; // slight tiebreaker toward flagship tools
        modScores.push({ mod: mod, score: score });
      }
    });

    modScores.sort(function (a, b) { return b.score - a.score; });

    // Decide best answer type cleanly
    var topMod = modScores[0] || null;

    // Strong UI control match (e.g. "REAL MODE", "DVR", "Enhance Code", "CHECK READY", "Code Health", "Deploy")
    if (bestCtrl && bestCtrlScore >= 11 && (!topMod || bestCtrlScore >= topMod.score)) {
      return { type: 'uicontrol', ctrl: bestCtrl, related: modScores.slice(0, 3).map(function (x) { return x.mod; }) };
    }

    // Explicit category browsing ("where are games?", "security tools", "ready-made apps", "ai studio")
    if (bestCat && bestCatScore >= 13 && (isWhereQuestion || !topMod || topMod.score < 22)) {
      var catMods = c.getByCategory(bestCat.id, false);
      // Prioritize essential ones first
      catMods.sort(function (a, b) { return (b.essential ? 1 : 0) - (a.essential ? 1 : 0); });
      return { type: 'category_detail', category: bestCat, modules: catMods };
    }

    // Direct module match
    if (topMod && topMod.score >= 11) {
      return {
        type: 'module',
        mod: topMod.mod,
        related: modScores.slice(1, 4).map(function (x) { return x.mod; })
      };
    }

    // Broad multi-match list
    if (modScores.length > 0) {
      return { type: 'multi_match', results: modScores.slice(0, 6).map(function (x) { return x.mod; }) };
    }

    if (bestCat && bestCatScore >= 6) {
      var cm = c.getByCategory(bestCat.id, false);
      cm.sort(function (a, b) { return (b.essential ? 1 : 0) - (a.essential ? 1 : 0); });
      return { type: 'category_detail', category: bestCat, modules: cm };
    }

    return { type: 'none' };
  }

  function mdToHtml(text) {
    return String(text || '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/\*\*(.*?)\*\*/g, '<strong style="color:#fff;">$1</strong>')
      .replace(/\*(.*?)\*/g, '<em style="color:#cbd5e1;">$1</em>')
      .replace(/`(.*?)`/g, '<code style="background:#334155;padding:1px 5px;border-radius:4px;font-size:10px;color:#f472b6;">$1</code>')
      .replace(/\n/g, '<br>');
  }

  function openAndLocateTab(tabId, closeBotAfter) {
    if (window.StudioSidebar && window.StudioSidebar.revealTab) {
      window.StudioSidebar.revealTab(tabId, true);
    } else if (typeof window.renderTab === 'function') {
      window.renderTab(tabId);
    }
    if (closeBotAfter) toggleBot(false);
  }

  function locateOnlyTab(tabId) {
    if (window.StudioSidebar && window.StudioSidebar.revealTab) {
      window.StudioSidebar.revealTab(tabId, false);
    }
  }

  function addMessage(msgObj) {
    CHAT_HISTORY.push(msgObj);
    refreshChat();
  }

  function refreshChat() {
    var chatBody = document.getElementById('iagb-body');
    if (!chatBody) return;
    chatBody.innerHTML = '';
    var c = cat();
    var fr = isFr();

    CHAT_HISTORY.forEach(function (msg) {
      if (msg.role === 'categories') {
        renderCategoriesGrid(chatBody);
        return;
      }

      var row = document.createElement('div');
      row.style.cssText = 'display:flex;gap:8px;align-items:flex-start;' + (msg.role === 'user' ? 'flex-direction:row-reverse;' : '');

      var av = document.createElement('div');
      av.style.cssText = 'width:26px;height:26px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:12px;background:' +
        (msg.role === 'user' ? 'linear-gradient(135deg,#3b82f6,#1d4ed8)' : 'linear-gradient(135deg,#8b5cf6,#6d28d9)') + ';';
      av.textContent = msg.role === 'user' ? '👤' : '🤖';

      var bubble = document.createElement('div');
      bubble.style.cssText = 'max-width:87%;padding:10px 12px;border-radius:' +
        (msg.role === 'user' ? '12px 2px 12px 12px' : '2px 12px 12px 12px') +
        ';font-size:11.5px;line-height:1.55;background:' +
        (msg.role === 'user' ? 'linear-gradient(135deg,#1d4ed8,#1e40af)' : '#162033') +
        ';color:#e2e8f0;border:1px solid ' +
        (msg.role === 'user' ? '#3b82f644' : '#334155') + ';';

      bubble.innerHTML = mdToHtml(msg.text || '');

      // Action buttons row (Open Module / Locate on Screen / Open Compartment / Highlight UI Button)
      var actRow = document.createElement('div');
      actRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;';
      var hasActs = false;

      if (msg.openTab) {
        hasActs = true;
        var mod = c ? c.getModule(msg.openTab) : null;
        var bOpen = document.createElement('button');
        bOpen.type = 'button';
        bOpen.style.cssText = 'background:linear-gradient(135deg,#7c3aed,#3b82f6);color:#fff;border:none;padding:5px 10px;border-radius:7px;font-size:10px;font-weight:800;cursor:pointer;';
        bOpen.textContent = '🚀 ' + (fr ? 'Ouvrir ' : 'Open ') + (mod ? (fr ? mod.fr : mod.en) : msg.openTab);
        bOpen.onclick = function () { openAndLocateTab(msg.openTab, true); };
        actRow.appendChild(bOpen);

        var bLoc = document.createElement('button');
        bLoc.type = 'button';
        bLoc.style.cssText = 'background:rgba(251,191,36,0.14);color:#fde047;border:1px solid rgba(251,191,36,0.4);padding:5px 9px;border-radius:7px;font-size:10px;font-weight:800;cursor:pointer;';
        bLoc.textContent = fr ? '🎯 Localiser' : '🎯 Locate';
        bLoc.onclick = function () { locateOnlyTab(msg.openTab); };
        actRow.appendChild(bLoc);
      }

      if (msg.openCat && c && c.getCategory(msg.openCat)) {
        hasActs = true;
        var cgObj = c.getCategory(msg.openCat);
        var bCat = document.createElement('button');
        bCat.type = 'button';
        bCat.style.cssText = 'background:' + cgObj.color + '28;color:#fff;border:1px solid ' + cgObj.color + ';padding:5px 10px;border-radius:7px;font-size:10px;font-weight:800;cursor:pointer;';
        bCat.textContent = '📂 ' + (fr ? 'Ouvrir ' : 'Open ') + cgObj.icon + ' ' + (fr ? cgObj.fr : cgObj.en);
        bCat.onclick = function () {
          if (window.StudioSidebar && window.StudioSidebar.openCategory) {
            window.StudioSidebar.openCategory(msg.openCat);
          }
        };
        actRow.appendChild(bCat);
      }

      if (msg.spotlightId) {
        hasActs = true;
        var bSpot = document.createElement('button');
        bSpot.type = 'button';
        bSpot.style.cssText = 'background:rgba(251,191,36,0.18);color:#fde047;border:1px solid rgba(251,191,36,0.55);padding:5px 10px;border-radius:7px;font-size:10px;font-weight:800;cursor:pointer;';
        bSpot.textContent = fr ? '🎯 Montrer sur l\'écran' : '🎯 Highlight on Screen';
        bSpot.onclick = function () {
          if (window.StudioSidebar && window.StudioSidebar.spotlightElement) {
            window.StudioSidebar.spotlightElement(msg.spotlightId);
          }
        };
        actRow.appendChild(bSpot);

        var bRun = document.createElement('button');
        bRun.type = 'button';
        bRun.style.cssText = 'background:linear-gradient(135deg,#10b981,#06b6d4);color:#fff;border:none;padding:5px 10px;border-radius:7px;font-size:10px;font-weight:800;cursor:pointer;';
        bRun.textContent = fr ? '▶ Lancer' : '▶ Activate';
        bRun.onclick = function () {
          var target = document.getElementById(msg.spotlightId);
          if (target) target.click();
          toggleBot(false);
        };
        actRow.appendChild(bRun);
      }

      if (hasActs) bubble.appendChild(actRow);

      // Clickable module list cards (for category results or multi-matches)
      if (msg.moduleCards && msg.moduleCards.length) {
        var listBox = document.createElement('div');
        listBox.style.cssText = 'display:flex;flex-direction:column;gap:5px;margin-top:8px;';
        msg.moduleCards.forEach(function (m) {
          var item = document.createElement('button');
          item.type = 'button';
          item.style.cssText = 'width:100%;text-align:left;background:rgba(15,23,42,0.85);border:1px solid rgba(255,255,255,0.1);border-radius:8px;padding:7px 9px;color:#e2e8f0;cursor:pointer;display:flex;flex-direction:column;gap:2px;transition:border-color .15s;';
          item.onmouseover = function () { this.style.borderColor = '#8b5cf6'; };
          item.onmouseout = function () { this.style.borderColor = 'rgba(255,255,255,0.1)'; };
          var cInfo = c ? c.getCategory(m.cat) : null;
          item.innerHTML =
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">' +
              '<strong style="font-size:11px;color:#fff;">' + m.icon + ' ' + (fr ? m.fr : m.en) + '</strong>' +
              (cInfo ? '<span style="font-size:8.5px;color:' + cInfo.color + ';font-weight:700;">' + (fr ? cInfo.fr : cInfo.en) + '</span>' : '') +
            '</div>' +
            '<span style="font-size:9.5px;color:#94a3b8;line-height:1.35;">' + (fr ? m.descFr : m.descEn).slice(0, 110) + '</span>';
          item.onclick = function () { openAndLocateTab(m.tab, true); };
          listBox.appendChild(item);
        });
        bubble.appendChild(listBox);
      }

      // Quick replies
      if (msg.quick && msg.quick.length) {
        var qrDiv = document.createElement('div');
        qrDiv.style.cssText = 'display:flex;flex-wrap:wrap;gap:5px;margin-top:8px;';
        msg.quick.forEach(function (qr) {
          var qb = document.createElement('button');
          qb.type = 'button';
          qb.textContent = qr;
          qb.style.cssText = 'background:#0f172a;border:1px solid #4c1d95;color:#c4b5fd;padding:4px 8px;border-radius:20px;font-size:9.5px;cursor:pointer;';
          qb.onclick = function () { processInput(qr); };
          qrDiv.appendChild(qb);
        });
        bubble.appendChild(qrDiv);
      }

      row.appendChild(av);
      row.appendChild(bubble);
      chatBody.appendChild(row);
    });

    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function renderCategoriesGrid(chatBody) {
    var c = cat();
    if (!c) return;
    var fr = isFr();

    var wrap = document.createElement('div');
    wrap.style.cssText = 'display:flex;flex-direction:column;gap:8px;background:#162033;border:1px solid #334155;border-radius:12px;padding:10px;';

    var hdr = document.createElement('div');
    hdr.style.cssText = 'font-size:11px;color:#e2e8f0;font-weight:800;';
    hdr.textContent = fr
      ? '📚 Les 10 Compartiments (323 outils) — Cliquez pour explorer :'
      : '📚 All 10 Compartments (323 tools) — Click to explore:';
    wrap.appendChild(hdr);

    var grid = document.createElement('div');
    grid.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:6px;';

    c.categories.forEach(function (cg) {
      var cnt = c.getByCategory(cg.id, false).length;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.style.cssText = 'background:' + cg.color + '18;border:1px solid ' + cg.color + '55;color:#fff;padding:7px 8px;border-radius:8px;font-size:9.5px;font-weight:800;cursor:pointer;text-align:left;display:flex;justify-content:space-between;align-items:center;gap:4px;';
      btn.innerHTML = '<span>' + cg.icon + ' ' + (fr ? cg.fr : cg.en) + '</span><span style="font-size:8.5px;color:' + cg.color + ';">' + cnt + '</span>';
      btn.onclick = function () {
        var mods = c.getByCategory(cg.id, false);
        mods.sort(function (a, b) { return (b.essential ? 1 : 0) - (a.essential ? 1 : 0); });
        addMessage({
          role: 'bot',
          text: cg.icon + ' **' + (fr ? cg.fr : cg.en) + '** (' + mods.length + (fr ? ' outils' : ' tools') + ')\n' + (fr ? cg.descFr : cg.descEn) + '\n\n' + (fr ? 'Principaux modules :' : 'Top modules:'),
          openCat: cg.id,
          moduleCards: mods.slice(0, 6)
        });
      };
      grid.appendChild(btn);
    });

    wrap.appendChild(grid);
    chatBody.appendChild(wrap);
  }

  function showTourStep() {
    var fr = isFr();
    var steps = TOUR_STEPS[gl()];
    if (TOUR_STEP >= steps.length) {
      TOUR_ACTIVE = false;
      addMessage({
        role: 'bot',
        text: fr
          ? '🎉 **Visite terminée !** Posez-moi n\'importe quelle question sur les 323 modules ou sur un bouton de l\'écran.'
          : '🎉 **Tour complete!** Ask me anything about any of the 323 modules or any button on screen.',
        quick: fr ? ['📋 10 Compartiments', '⚡ IA ULTRA', '🎮 Jeux'] : ['📋 10 Compartments', '⚡ IA ULTRA', '🎮 Games']
      });
      return;
    }
    var st = steps[TOUR_STEP];
    addMessage({
      role: 'bot',
      text: '**' + st.title + '**\n\n' + st.msg,
      openTab: st.openTab || null,
      openCat: st.openCat || null,
      quick: st.quick || []
    });
  }

  function processInput(val) {
    var text = String(val || '').trim();
    if (!text) return;
    var fr = isFr();
    var c = cat();

    addMessage({ role: 'user', text: text });

    setTimeout(function () {
      var res = resolveQuery(text);

      if (res.type === 'tour') {
        TOUR_ACTIVE = true;
        TOUR_STEP = 0;
        showTourStep();
        return;
      }
      if (res.type === 'tour_next') {
        TOUR_STEP++;
        showTourStep();
        return;
      }
      if (res.type === 'tour_end') {
        TOUR_ACTIVE = false;
        addMessage({
          role: 'bot',
          text: fr ? '✅ Visite fermée. Demandez-moi n\'importe quel outil à tout moment !' : '✅ Tour ended. Ask me about any tool anytime!',
          quick: fr ? ['📋 10 Compartiments', '🤖 Studio IA', '🎮 Jeux'] : ['📋 10 Compartments', '🤖 AI Studio', '🎮 Games']
        });
        return;
      }
      if (res.type === 'greeting') {
        addMessage({
          role: 'bot',
          text: fr
            ? '👋 Bonjour ! Je suis **IA Guide Bot v4.0**.\n\nJe connais **tous les 323 modules** (10 compartiments) et **chaque bouton de l\'interface**.\n\nExemples : *« À quoi sert REAL MODE ? »*, *« Où sont les jeux ? »*, *« Sécurité »*, *« Apps prêtes »*.'
            : '👋 Hello! I\'m **IA Guide Bot v4.0**.\n\nI know **all 323 modules** (across 10 compartments) and **every UI button** on screen.\n\nTry: *"What is REAL MODE for?"*, *"Where are the games?"*, *"Security"*, or *"Ready-made apps"*.',
          quick: fr ? ['📋 10 Compartiments', '🎓 Visite guidée', '🤖 Studio IA', '📦 Apps Prêtes'] : ['📋 10 Compartments', '🎓 Take Tour', '🤖 AI Studio', '📦 Ready-Made Apps']
        });
        return;
      }
      if (res.type === 'categories') {
        addMessage({ role: 'categories' });
        return;
      }
      if (res.type === 'uicontrol') {
        var u = res.ctrl;
        addMessage({
          role: 'bot',
          text: u.icon + ' **' + (fr ? u.fr : u.en) + '**\n\n' + (fr ? u.descFr : u.descEn) + '\n\n**' + (fr ? 'Comment l\'utiliser :' : 'How to use:') + '**\n' + (fr ? u.howFr : u.howEn),
          spotlightId: u.id,
          moduleCards: res.related && res.related.length ? res.related : null
        });
        return;
      }
      if (res.type === 'category_detail') {
        var cg = res.category;
        addMessage({
          role: 'bot',
          text: cg.icon + ' **' + (fr ? cg.fr : cg.en) + '** (' + res.modules.length + (fr ? ' outils' : ' tools') + ')\n' + (fr ? cg.descFr : cg.descEn) + '\n\n' + (fr ? 'Cliquez un outil pour l\'ouvrir et le localiser dans la barre gauche :' : 'Click any tool below to open & locate it in the left sidebar:'),
          openCat: cg.id,
          moduleCards: res.modules.slice(0, 6)
        });
        return;
      }
      if (res.type === 'module') {
        var mod = res.mod;
        var cg2 = c ? c.getCategory(mod.cat) : null;
        var whereLine = cg2
          ? ('📁 **' + (fr ? 'Compartiment :' : 'Compartment:') + '** ' + cg2.icon + ' ' + (fr ? cg2.fr : cg2.en) + '\n\n')
          : '';
        addMessage({
          role: 'bot',
          text: mod.icon + ' **' + (fr ? mod.fr : mod.en) + '**\n' + whereLine + (fr ? mod.descFr : mod.descEn) + '\n\n**' + (fr ? 'Comment l\'utiliser :' : 'How to use:') + '**\n' + (fr ? mod.howFr : mod.howEn),
          openTab: mod.tab,
          quick: (res.related || []).map(function (r) { return r.icon + ' ' + (fr ? r.fr : r.en); })
        });
        return;
      }
      if (res.type === 'multi_match') {
        addMessage({
          role: 'bot',
          text: fr
            ? '🔍 Voici les meilleurs outils correspondants (' + res.results.length + ') — cliquez pour ouvrir :'
            : '🔍 Here are the best matching tools (' + res.results.length + ') — click to open:',
          moduleCards: res.results
        });
        return;
      }

      addMessage({
        role: 'bot',
        text: fr
          ? 'Je n\'ai pas trouvé de correspondance exacte pour **« ' + text + ' »**.\n\nEssayez un mot-clé (*jeux, sécurité, IA, apps, API, 3D, export, REAL MODE*) ou explorez les **10 compartiments** :'
          : 'I didn\'t find an exact match for **"' + text + '"**.\n\nTry a keyword (*games, security, AI, apps, API, 3D, export, REAL MODE*) or browse the **10 compartments**:',
        quick: fr ? ['📋 10 Compartiments', '🤖 Studio IA', '📦 Apps Prêtes', '🎮 Jeux', '🛡️ Sécurité'] : ['📋 10 Compartments', '🤖 AI Studio', '📦 Ready-Made Apps', '🎮 Games', '🛡️ Security']
      });
    }, 140);
  }

  function updateChromeLang() {
    var fr = isFr();
    var sub = document.getElementById('iagb-sub');
    if (sub) sub.textContent = fr ? '323 modules · 10 compartiments · EN/FR' : '323 modules · 10 compartments · EN/FR';
    var inp = document.getElementById('iagb-input');
    if (inp) inp.placeholder = fr ? 'Ex: À quoi sert X ? Où sont les jeux ?' : 'e.g. What is X for? Where are games?';
    var clr = document.getElementById('iagb-clear-btn');
    if (clr) clr.textContent = fr ? 'Effacer' : 'Clear';
    var fab = document.getElementById('iagb-fab');
    if (fab) fab.title = fr ? 'IA Guide Bot — Posez-moi n\'importe quelle question !' : 'IA Guide Bot — Ask me anything about all 323 modules!';
    renderQuickRow();
  }

  function renderQuickRow() {
    var qr = document.getElementById('iagb-quick-row');
    if (!qr) return;
    var fr = isFr();
    var btns = fr ? [
      { l: '📋 10 Compartiments', v: '10 compartiments' },
      { l: '🤖 Studio IA', v: 'studio ia' },
      { l: '📦 Apps Prêtes', v: 'apps pretes' },
      { l: '🎮 Jeux', v: 'jeux' },
      { l: '🛡️ Sécurité', v: 'securite' },
      { l: '🚀 MODE RÉEL', v: 'real mode' },
      { l: '📦 Export', v: 'export' }
    ] : [
      { l: '📋 10 Compartments', v: '10 compartments' },
      { l: '🤖 AI Studio', v: 'ai studio' },
      { l: '📦 Ready Apps', v: 'ready-made apps' },
      { l: '🎮 Games', v: 'games' },
      { l: '🛡️ Security', v: 'security' },
      { l: '🚀 REAL MODE', v: 'real mode' },
      { l: '📦 Export', v: 'export' }
    ];
    qr.innerHTML = '';
    btns.forEach(function (b) {
      var el = document.createElement('button');
      el.type = 'button';
      el.textContent = b.l;
      el.style.cssText = 'background:#1e293b;border:1px solid #334155;color:#cbd5e1;padding:4px 8px;border-radius:20px;font-size:9px;font-weight:700;cursor:pointer;white-space:nowrap;';
      el.onmouseover = function () { this.style.borderColor = '#8b5cf6'; this.style.color = '#fff'; };
      el.onmouseout = function () { this.style.borderColor = '#334155'; this.style.color = '#cbd5e1'; };
      el.onclick = function () { processInput(b.v); };
      qr.appendChild(el);
    });
  }

  function toggleBot(forceState) {
    BOT_OPEN = (forceState !== undefined) ? forceState : !BOT_OPEN;
    var panel = document.getElementById('iagb-panel');
    var fab = document.getElementById('iagb-fab');
    if (panel) panel.style.display = BOT_OPEN ? 'flex' : 'none';
    if (fab) {
      fab.style.background = BOT_OPEN ? 'linear-gradient(135deg,#ef4444,#b91c1c)' : 'linear-gradient(135deg,#8b5cf6,#6d28d9)';
      fab.textContent = BOT_OPEN ? '✕' : '🤖';
    }
    if (BOT_OPEN && CHAT_HISTORY.length === 0) {
      var fr = isFr();
      addMessage({
        role: 'bot',
        text: fr
          ? '👋 Bonjour ! Je suis **IA Guide Bot v4.0**.\n\nJe connais **tous les 323 modules** (10 compartiments) + chaque bouton de l\'écran.\n\n💡 Demandez *« À quoi sert [outil] ? »*, *« Où trouver les jeux / la sécurité / l\'IA ? »*, ou cliquez **🎓 Tour** !'
          : '👋 Hi! I\'m **IA Guide Bot v4.0**.\n\nI know **all 323 modules** (10 compartments) + every button on screen.\n\n💡 Ask *"What is [tool] for?"*, *"Where are games / security / AI?"*, or click **🎓 Tour**!',
        quick: fr ? ['🎓 Tour', '📋 10 Compartiments', '🤖 Studio IA', '📦 Apps Prêtes'] : ['🎓 Tour', '📋 10 Compartments', '🤖 AI Studio', '📦 Ready Apps']
      });
    }
    if (BOT_OPEN) {
      setTimeout(function () {
        var inp = document.getElementById('iagb-input');
        if (inp) inp.focus();
      }, 80);
    }
  }

  function buildBot() {
    if (document.getElementById('iagb-fab')) return;

    var fab = document.createElement('button');
    fab.id = 'iagb-fab';
    fab.type = 'button';
    fab.textContent = '🤖';
    fab.style.cssText = 'position:fixed;bottom:18px;right:18px;width:52px;height:52px;border-radius:50%;border:none;cursor:pointer;font-size:23px;background:linear-gradient(135deg,#8b5cf6,#6d28d9);color:#fff;box-shadow:0 8px 28px rgba(139,92,246,0.55);z-index:999999;display:flex;align-items:center;justify-content:center;transition:transform .2s,background .2s;';

    var panel = document.createElement('div');
    panel.id = 'iagb-panel';
    panel.style.cssText = 'position:fixed;bottom:80px;right:18px;width:368px;max-width:calc(100vw - 24px);height:520px;max-height:calc(100vh - 110px);background:linear-gradient(180deg,#0f172a 0%,#0b1120 100%);border:1px solid rgba(139,92,246,0.5);border-radius:18px;display:none;flex-direction:column;box-shadow:0 30px 70px rgba(0,0,0,0.75);z-index:999998;overflow:hidden;font-family:"Inter",sans-serif;';

    var hdr = document.createElement('div');
    hdr.style.cssText = 'background:linear-gradient(135deg,#7c3aed,#4c1d95);padding:13px 15px;display:flex;align-items:center;gap:10px;flex-shrink:0;';
    hdr.innerHTML =
      '<div style="font-size:22px;">🤖</div>' +
      '<div>' +
        '<div style="font-size:13.5px;font-weight:900;color:#fff;">IA Guide Bot <span style="font-size:9px;background:rgba(255,255,255,0.2);padding:1px 6px;border-radius:99px;vertical-align:middle;">v4.0</span></div>' +
        '<div id="iagb-sub" style="font-size:9.5px;color:#ddd8fe;">323 modules · 10 compartments · EN/FR</div>' +
      '</div>' +
      '<div style="margin-left:auto;display:flex;gap:5px;">' +
        '<button type="button" id="iagb-tour-btn" style="background:rgba(255,255,255,0.16);border:1px solid rgba(255,255,255,0.3);color:#fff;padding:4px 8px;border-radius:6px;font-size:9.5px;cursor:pointer;font-weight:800;">🎓 Tour</button>' +
        '<button type="button" id="iagb-clear-btn" style="background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.2);color:#ddd8fe;padding:4px 8px;border-radius:6px;font-size:9.5px;cursor:pointer;font-weight:700;">Clear</button>' +
      '</div>';

    var body = document.createElement('div');
    body.id = 'iagb-body';
    body.style.cssText = 'flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:10px;scrollbar-width:thin;scrollbar-color:#4c1d95 #0f172a;';

    var quickRow = document.createElement('div');
    quickRow.id = 'iagb-quick-row';
    quickRow.style.cssText = 'padding:8px 10px;border-top:1px solid #1e293b;display:flex;gap:5px;flex-wrap:wrap;flex-shrink:0;background:#090e18;';

    var inpRow = document.createElement('div');
    inpRow.style.cssText = 'padding:10px 12px;border-top:1px solid #1e293b;display:flex;gap:8px;flex-shrink:0;background:#090e18;';

    var inp = document.createElement('input');
    inp.id = 'iagb-input';
    inp.type = 'text';
    inp.style.cssText = 'flex:1;background:#1e293b;color:#f1f5f9;border:1px solid #334155;padding:9px 12px;border-radius:10px;font-size:11.5px;outline:none;font-family:inherit;';
    inp.onfocus = function () { this.style.borderColor = '#8b5cf6'; };
    inp.onblur = function () { this.style.borderColor = '#334155'; };
    inp.onkeydown = function (e) { if (e.key === 'Enter') { processInput(this.value); this.value = ''; } };

    var sendBtn = document.createElement('button');
    sendBtn.type = 'button';
    sendBtn.textContent = '➤';
    sendBtn.style.cssText = 'background:linear-gradient(135deg,#8b5cf6,#6d28d9);color:#fff;border:none;width:38px;height:38px;border-radius:10px;cursor:pointer;font-size:15px;flex-shrink:0;';
    sendBtn.onclick = function () { processInput(inp.value); inp.value = ''; };

    inpRow.appendChild(inp);
    inpRow.appendChild(sendBtn);

    panel.appendChild(hdr);
    panel.appendChild(body);
    panel.appendChild(quickRow);
    panel.appendChild(inpRow);

    document.body.appendChild(fab);
    document.body.appendChild(panel);

    fab.onclick = function () { toggleBot(); };
    hdr.querySelector('#iagb-tour-btn').onclick = function () { processInput('tour'); };
    hdr.querySelector('#iagb-clear-btn').onclick = function () { CHAT_HISTORY = []; TOUR_ACTIVE = false; TOUR_STEP = 0; refreshChat(); };

    updateChromeLang();

    // Hook language toggle so bot chrome stays strictly synced EN / FR
    var prevAL = window.applyLang;
    window.applyLang = function () {
      if (typeof prevAL === 'function') prevAL();
      updateChromeLang();
    };
  }

  document.addEventListener('DOMContentLoaded', function () { setTimeout(buildBot, 250); });
  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    setTimeout(buildBot, 250);
  }

  window.IAGuideBot = {
    version: '4.0',
    open: function () { if (!BOT_OPEN) toggleBot(); },
    close: function () { if (BOT_OPEN) toggleBot(); },
    isOpen: function () { return BOT_OPEN; },
    toggle: toggleBot,
    ask: processInput,
    resolve: resolveQuery,
    resetTour: function () { TOUR_ACTIVE = false; TOUR_STEP = 0; }
  };
})();
