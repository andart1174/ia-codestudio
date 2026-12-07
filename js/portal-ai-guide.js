/**
 * IA CODE STUDIO — Omniscient IA Portal Concierge & 10-Second Studio Recommender
 * Strict Bilingual EN / FR · 100% Local · 0ms · $0 API Cost
 * Loaded EXCLUSIVELY on the main portal homepage (/index.html & /fr/index.html).
 * Powered by window.IASmartFinder (150+ verified studios, apps, tools & games) + Intent KB.
 */
(function (window, document) {
  'use strict';

  var BOT_OPEN = false;
  var HISTORY = [];
  var WIZARD_STATE = { step: 0, goal: null };

  function isFr() {
    if (window.currentLang === 'fr') return true;
    if (document.documentElement && document.documentElement.lang === 'fr') return true;
    try {
      var saved = localStorage.getItem('hub_lang');
      if (saved === 'fr') return true;
    } catch (e) {}
    return false;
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

  function getCatMap() {
    var list = (window.IASmartFinder && typeof window.IASmartFinder.getCatalog === 'function')
      ? window.IASmartFinder.getCatalog()
      : [];
    var map = Object.create(null);
    list.forEach(function (it) { map[it.id] = it; });
    return { list: list, map: map };
  }

  function pickItems(ids) {
    var cm = getCatMap();
    return ids.map(function (id) { return cm.map[id]; }).filter(Boolean);
  }

  // ── 12 Curated Starter Packs for the 2-Step 10-Second Recommender ────────
  var RECOMMENDER_MATRIX = {
    'app:nocode': {
      en: 'Best No-Code App Builder Starter Pack (Ready Templates & Visual Editing):',
      fr: 'Meilleur Pack Création d’App No-Code (Modèles Prêts & Édition Visuelle) :',
      ids: ['ide-studio-ultra', 'ultra-wizard', 'ultra-agency']
    },
    'app:code': {
      en: 'Best Full-Code Developer IDE Starter Pack (Monaco, 323 Modules & Clean Export):',
      fr: 'Meilleur Pack Développeur Full-Code (Monaco, 323 Modules & Export Propre) :',
      ids: ['ide-studio-pro', 'ide-studio-ultra', 'tool-playground']
    },
    'ads:nocode': {
      en: 'Best Commercial Advertising Starter Pack (No-Code Visual + 6-Format ZIP):',
      fr: 'Meilleur Pack Publicité Commerciale (Visuel No-Code + Kit 6 Formats) :',
      ids: ['ad-hub-main', 'ad-clock-ultra', 'ad-hormozi-video']
    },
    'ads:code': {
      en: 'Best Customizable Ads + Free IDE Code Editing Starter Pack:',
      fr: 'Meilleur Pack Pubs Personnalisables + Édition Code IDE Gratuite :',
      ids: ['ad-hub-main', 'ad-flash-sale', 'ad-widget-studio']
    },
    '3d:nocode': {
      en: 'Best Visual 3D, Shaders & Brand Logo Starter Pack:',
      fr: 'Meilleur Pack 3D Visuel, Shaders & Logos Animés :',
      ids: ['studio-3d-creative', 'studio-liquid-chrome', 'lab-svg-3d']
    },
    '3d:code': {
      en: 'Best 3D WebGL & Three.js Code Export Starter Pack (React / Vue / GLB / 3MF):',
      fr: 'Meilleur Pack Export Code 3D WebGL & Three.js (React / Vue / GLB / 3MF) :',
      ids: ['studio-3d-4d-pro', 'studio-3d-creative', 'studio-hyperstudio']
    },
    'media:nocode': {
      en: 'Best Music, Beat Maker & 3D Video Intro Starter Pack:',
      fr: 'Meilleur Pack Musique, Beat Maker & Intros Vidéo 3D :',
      ids: ['media-cyber-music', 'media-cyber-video', 'ad-reels-animator']
    },
    'media:code': {
      en: 'Best Editable Web Audio & 3D Motion Code Starter Pack:',
      fr: 'Meilleur Pack Audio Web & Vidéo 3D Modifiable en Code :',
      ids: ['media-cyber-music', 'game-cyberbeats-hub', 'app-music']
    },
    'tools:nocode': {
      en: 'Best 100% Free Offline Converters & Everyday Utilities Pack:',
      fr: 'Meilleur Pack Convertisseurs & Utilitaires 100% Gratuits Hors-Ligne :',
      ids: ['tool-omniconvert', 'tool-hub-main', 'hub-starter-apps']
    },
    'tools:code': {
      en: 'Best Offline Frontend Developer Toolkit (Zero Uploads):',
      fr: 'Meilleure Boîte à Outils Développeur Frontend Hors-Ligne :',
      ids: ['tool-playground', 'tool-tailwind', 'tool-swiss-kit']
    },
    'games:nocode': {
      en: 'Best Free Browser Games & 60 FPS WebGL Showcase Pack:',
      fr: 'Meilleur Pack Jeux Navigateur Gratuits & Démos 60 FPS :',
      ids: ['media-arcade-hub', 'media-cyber-arcade', 'media-retro-arcade']
    },
    'games:code': {
      en: 'Best Playable & Editable Game Dev Starter Pack:',
      fr: 'Meilleur Pack Création & Modification de Jeux en Code :',
      ids: ['pro-comp-games', 'app-snake', 'game-cosmic-flight']
    }
  };

  function recommend(goal, style) {
    var key = (goal || 'app') + ':' + (style || 'nocode');
    var pack = RECOMMENDER_MATRIX[key] || RECOMMENDER_MATRIX['app:nocode'];
    return {
      key: key,
      en: pack.en,
      fr: pack.fr,
      items: pickItems(pack.ids)
    };
  }

  // ── Smart Intent & Omniscient Site Query Resolver ────────────────────────
  function resolveQuery(rawQuery) {
    var m = norm(rawQuery);
    var fr = isFr();
    if (!m) return { type: 'welcome' };

    // 1. Pro vs ULTRA comparison (Top #1 user confusion!)
    if (/(pro\s*(vs|or|ou|et|and)\s*ultra|ultra\s*(vs|or|ou|et|and)\s*pro|difference.*(pro|ultra)|which\s*(ide|studio)|quel\s*(ide|studio)\s*choisir)/.test(m)) {
      return {
        type: 'compare_ide',
        items: pickItems(['ide-studio-pro', 'ide-studio-ultra'])
      };
    }

    // 2. Guided 10-second recommender trigger
    if (/(help me choose|choose for me|recommend|where do i start|where to start|what should i|beginner|first time|lost|aide moi|aider a choisir|par ou commencer|debutant|perdu|nouveau|je ne sais pas)/.test(m)) {
      return { type: 'wizard' };
    }

    // 3. Starter Apps / Daily Free ZIP (checked BEFORE generic "free" pricing!)
    if (/\b(starter|zip|daily|quotidien|download|telecharger|template|templates|modele|modeles)\b/.test(m) && !/\b(pricing|cost|price|tarif|prix|abonnement|10)\b/.test(m)) {
      return {
        type: 'topic',
        topic: 'starters',
        titleEn: '📦 Free Starter Apps (1 Free ZIP / Day) & 78 Ready Apps',
        titleFr: '📦 Apps de Départ (1 ZIP Gratuit / Jour) & 78 Apps Prêtes',
        textEn: 'Download 1 standalone starter app ZIP free every day right below on this page, or open **Studio ULTRA v3.0** for 28 App Hub apps + 50 AI Agency production apps!',
        textFr: 'Téléchargez 1 app autonome en ZIP gratuitement chaque jour sur cette page, ou ouvrez **Studio ULTRA v3.0** pour 28 apps Hub + 50 apps Agence IA !',
        spotlight: '#app-hub-showcase',
        spotlightLabelEn: '📍 Show 10 Free Starter Apps',
        spotlightLabelFr: '📍 Voir les 10 Apps de Départ',
        items: pickItems(['hub-starter-apps', 'ide-studio-ultra'])
      };
    }

    // 4. Pricing, Free vs Pro, Stripe
    if (/\b(price|pricing|cost|tarif|prix|abonnement|subscription|upgrade|pay|payer|pro plan|10|free vs pro|gratuit vs pro)\b/.test(m) && !/(pricing table|tableau de prix|quote|devis)/.test(m)) {
      return {
        type: 'topic',
        topic: 'pricing',
        titleEn: '💎 Free Starter vs Pro Creator ($10/month)',
        titleFr: '💎 Gratuit vs Créateur Pro (10 $/mois)',
        textEn: '**Free Starter ($0):** Full Studio Pro & ULTRA live previews, Free Edit Code in IDE, all 10+ Offline Dev Tools & OmniConvert, 1 Starter App ZIP/day, and all 21 Arcade games.\n\n**Pro Creator ($10/mo via Stripe, cancel anytime):** Unlimited HTML/CSS/JS/ZIP, React/Vue/GLB/3MF exports, and all 44 Ad-Genius commercial studios + 6-Format Campaign ZIPs.',
        textFr: '**Gratuit (0 $) :** Aperçus live complets dans Studio Pro & ULTRA, Édition Code IDE gratuite, tous les 10+ Outils Dev & OmniConvert, 1 App ZIP/jour et les 21 jeux Arcade.\n\n**Créateur Pro (10 $/mois via Stripe, sans engagement) :** Exports HTML/CSS/JS/ZIP, React/Vue/GLB/3MF illimités et les 44 studios commerciaux Ad-Genius.',
        spotlight: '#pricing',
        spotlightLabelEn: '📍 Show Pricing Section',
        spotlightLabelFr: '📍 Voir la Section Tarifs',
        items: pickItems(['ide-studio-pro', 'ad-hub-main'])
      };
    }

    // 4. Sign in / Account / Login
    if (/\b(login|log in|sign in|sign up|signup|account|compte|connexion|connecter|inscrire)\b/.test(m)) {
      return {
        type: 'topic',
        topic: 'auth',
        titleEn: '🔐 Account & Sign In',
        titleFr: '🔐 Compte & Connexion',
        textEn: 'You can try almost every studio without an account! Sign in with Google or Email anytime to sync your Pro membership or profile.',
        textFr: 'Vous pouvez tester presque tous les studios sans compte ! Connectez-vous avec Google ou Email à tout moment pour synchroniser votre accès Pro.',
        actionBtn: {
          en: '🔐 Open Sign In',
          fr: '🔐 Ouvrir Connexion',
          fn: function () { if (typeof window.openModal === 'function') window.openModal('login'); }
        },
        items: []
      };
    }

    // 5. Restaurant / Pizzeria / Cafe / Bar / Food business intent
    if (/\b(restaurant|restaurante|pizzeria|pizza|cafe|bistro|bar|burger|bakery|boulangerie|menu|food|happy hour)\b/.test(m)) {
      return {
        type: 'topic',
        topic: 'restaurant',
        titleEn: '🍽️ Restaurant & Café Growth Pack',
        titleFr: '🍽️ Pack Complet Restaurant & Café',
        textEn: 'Everything a restaurant or café needs in minutes: scannable **QR Digital Menu**, **Clock Ultra 3D Happy Hour TV Billboard**, a full **Restaurant Ordering Website**, and a **Spin Wheel promo**!',
        textFr: 'Tout ce dont un restaurant ou café a besoin en quelques minutes : **Menu Digital QR**, **Panneau TV Happy Hour 3D**, un **Site Restaurant avec commandes** et une **Roue Promo** !',
        items: pickItems(['ad-digital-menu', 'ad-clock-ultra', 'app-restaurant', 'ad-spin-wheel'])
      };
    }

    // 6. Music / Beat Maker / Vocal / Audio / DAW intent
    if (/\b(music|musique|beat|beatmaker|daw|song|chanson|synth|drum|drums|vocal|vocals|chante|audio|lofi|lo-fi|son|rythme)\b/.test(m)) {
      return {
        type: 'topic',
        topic: 'music',
        titleEn: '🎵 Music, Beat Maker & Audio Studios',
        titleFr: '🎵 Studios Musique, Beat Maker & Audio',
        textEn: 'Create beats, synth melodies, record local vocals via mic and export WAV right in your browser with **Cyber Music & Beat Maker Studio**, or try **CyberBeats 16-Step**!',
        textFr: 'Créez des beats, mélodies synthé, enregistrez votre voix au micro et exportez en WAV avec **Cyber Music & Beat Maker Studio**, ou testez **CyberBeats 16 Pas** !',
        items: pickItems(['media-cyber-music', 'game-cyberbeats-hub', 'game-lofi-rain', 'app-music'])
      };
    }

    // 7. Video / Reels / TikTok / Shorts / YouTube Intro / Talking Robot
    if (/\b(video|reels|tiktok|shorts|youtube|intro|hormozi|ugc|imessage|captions|robot|host|webm)\b/.test(m)) {
      return {
        type: 'topic',
        topic: 'video',
        titleEn: '🎬 9:16 Social Video, UGC Ads & 3D Intros',
        titleFr: '🎬 Vidéos Sociales 9:16, Pubs UGC & Intros 3D',
        textEn: 'Export 60 FPS WebM vertical videos for TikTok/Reels/Shorts, animated Fake Chat UGC ads, or cinematic 3D YouTube intros with talking AI robot hosts:',
        textFr: 'Exportez des vidéos verticales 9:16 60 FPS pour TikTok/Reels, des pubs Fake Chat UGC ou des intros YouTube 3D avec robots IA parlants :',
        items: pickItems(['ad-hormozi-video', 'ad-reels-animator', 'ad-chat-ugc', 'media-cyber-video'])
      };
    }

    // 8. E-commerce / Online Store / Shopify / Boutique
    if (/\b(ecommerce|e-commerce|shop|store|boutique|shopify|product|produit|vente|sell|vendre|dropship)\b/.test(m)) {
      return {
        type: 'topic',
        topic: 'ecommerce',
        titleEn: '🛒 E-Commerce & Online Store Pack',
        titleFr: '🛒 Pack Boutique en Ligne & E-Commerce',
        textEn: 'Build a full editable online store or supercharge an existing Shopify/WordPress shop with 3D Showrooms, Shoppable Hotspots, Flash Sale FOMO & 3D Mystery Boxes:',
        textFr: 'Créez une boutique complète modifiable ou boostez votre Shopify/WordPress avec nos Showrooms 3D, Hotspots Shoppables, Promo Flash FOMO et Boîtes Mystères 3D :',
        items: pickItems(['app-ecommerce', 'ad-3d-showroom', 'ad-shoppable-hotspot', 'ad-flash-sale'])
      };
    }

    // 9. SaaS / Startup / Stripe / Website / App builder
    if (/\b(saas|startup|stripe|crm|dashboard|web app|website|site web|application|landing page)\b/.test(m)) {
      return {
        type: 'topic',
        topic: 'saas',
        titleEn: '🚀 Build a Web App or SaaS Fast',
        titleFr: '🚀 Créer une App Web ou un SaaS Rapidement',
        textEn: 'Use **Studio ULTRA v3.0** for rapid visual multi-screen apps (84 tools, 78 ready apps, Stripe Paywall Sim & 4-Agent AI Agency) or **Studio Pro v4.0** for deep Monaco code control:',
        textFr: 'Utilisez **Studio ULTRA v3.0** pour bâtir vite en visuel (84 outils, 78 apps prêtes, Paywall Stripe & Agence IA) ou **Studio Pro v4.0** pour un contrôle total dans Monaco :',
        items: pickItems(['ide-studio-ultra', 'ide-studio-pro', 'app-dashboard', 'ultra-paywall'])
      };
    }

    // 10. 3D, Shaders, Logos, Chrome, React/Vue 3D, GLB/3MF (checked BEFORE generic SVG optimizer!)
    if (/\b(3d|4d|webgl|three|threejs|shader|chrome|liquid|extrude|dxf|stl|glb|3mf|hologram|neon|hud|ar|vr|xr)\b/.test(m)) {
      return {
        type: 'topic',
        topic: '3d',
        titleEn: '✨ 3D WebGL, 4D Shaders & Interactive Logos',
        titleFr: '✨ Studios 3D WebGL, Shaders 4D & Logos',
        textEn: 'Export 72 interactive 3D UI components to React/Vue/HTML, sculpt 4D Liquid Chrome shaders (GLB/3MF), or extrude any 2D SVG logo into 3D:',
        textFr: 'Exportez 72 composants UI 3D en React/Vue/HTML, créez des shaders Chrome Liquide 4D (GLB/3MF) ou extrudez un logo SVG en 3D :',
        items: pickItems(['hub-3d-studios', 'studio-3d-creative', 'studio-liquid-chrome', 'lab-svg-3d'])
      };
    }

    // 11. Offline File Converter / PDF / WebP / Privacy / Dev Tools
    if (/\b(convert|convertir|converter|pdf|webp|png|jpg|json|yaml|csv|tailwind|svg|offline|hors ligne|privacy|confidentiel|jwt|uuid|regex|base64|sandbox|codepen|dev tools|outils dev)\b/.test(m)) {
      return {
        type: 'topic',
        topic: 'tools',
        titleEn: '🛠️ 100% Free Offline Developer Tools & Converters',
        titleFr: '🛠️ Outils Dev & Convertisseurs 100% Gratuits Hors-Ligne',
        textEn: 'Every tool in our Free Dev Tools Hub runs **100% locally in your browser** — your files and code never touch external servers:',
        textFr: 'Tous les outils de notre Hub Dev Gratuit s’exécutent **100% localement dans votre navigateur** — vos fichiers ne quittent jamais votre appareil :',
        items: pickItems(['tool-omniconvert', 'tool-hub-main', 'tool-playground', 'tool-svg-opt'])
      };
    }

    // 12. Games / Arcade / Play
    if (/\b(game|games|jeu|jeux|arcade|play|jouer|retro|80s|racer|mech|space|cosmic|snake|tetris|pong)\b/.test(m)) {
      return {
        type: 'topic',
        topic: 'games',
        titleEn: '🎮 21 Free Browser Games & Game Dev Tools',
        titleFr: '🎮 21 Jeux Navigateur Gratuits & Création de Jeux',
        textEn: 'Play 9 3D/AR WebGL games in **Cyber Arcade**, 12 classics in **Retro 80s Arcade**, or build/edit your own games in **Studio Pro v4.0** & **Studio ULTRA v3.0**:',
        textFr: 'Jouez à 9 jeux 3D/RA dans **Cyber Arcade**, 12 classiques dans **Arcade Rétro 80s**, ou créez vos propres jeux dans **Studio Pro v4.0** :',
        items: pickItems(['media-arcade-hub', 'media-cyber-arcade', 'media-retro-arcade', 'pro-comp-games'])
      };
    }

    // 13. Generic "free / gratuit" fallback -> Pricing overview
    if (/\b(free|gratuit)\b/.test(m)) {
      return {
        type: 'topic',
        topic: 'pricing',
        titleEn: '💎 What Is Free on IA Code Studio?',
        titleFr: '💎 Ce Qui Est Gratuit sur IA Code Studio',
        textEn: 'Designing & live previewing in Studio Pro v4.0 & ULTRA v3.0, Free Edit Code in IDE, all 10+ Offline Dev Tools & OmniConvert, 1 Starter App ZIP/day, and all 21 Arcade games are 100% free!',
        textFr: 'La création et l’aperçu live dans Studio Pro v4.0 & ULTRA v3.0, l’Édition IDE gratuite, tous les 10+ Outils Dev & OmniConvert, 1 App ZIP/jour et les 21 jeux Arcade sont 100% gratuits !',
        spotlight: '#pricing',
        spotlightLabelEn: '📍 Compare Free vs Pro',
        spotlightLabelFr: '📍 Comparer Gratuit vs Pro',
        items: pickItems(['tool-hub-main', 'ide-studio-pro'])
      };
    }

    // 14. Dynamic Search across ALL 150+ real verified items in IASmartFinder
    if (window.IASmartFinder && typeof window.IASmartFinder.filter === 'function') {
      var hits = window.IASmartFinder.filter(rawQuery, 'all');
      if (hits && hits.length > 0) {
        return {
          type: 'catalog_matches',
          query: rawQuery,
          items: hits.slice(0, 4)
        };
      }
    }

    // 15. Graceful fallback -> offer 10-second interactive recommender!
    return { type: 'fallback', query: rawQuery };
  }

  // ── Page Spotlight Scroll ────────────────────────────────────────────────
  function spotlight(selector) {
    var el = null;
    try { el = document.querySelector(selector); } catch (e) {}
    if (!el) return false;
    try { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
    el.classList.remove('portal-spotlight-ring');
    void el.offsetWidth;
    el.classList.add('portal-spotlight-ring');
    setTimeout(function () { el.classList.remove('portal-spotlight-ring'); }, 3000);
    return true;
  }

  // ── Render Chat UI ───────────────────────────────────────────────────────
  function mdToHtml(text) {
    return String(text || '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/\*\*(.*?)\*\*/g, '<strong style="color:#fff;">$1</strong>')
      .replace(/\n/g, '<br>');
  }

  function renderStudioCard(item, fr) {
    var wrap = document.createElement('div');
    wrap.style.cssText = 'background:rgba(15,23,42,0.92);border:1px solid rgba(139,92,246,0.3);border-radius:12px;padding:10px 11px;display:flex;flex-direction:column;gap:6px;';
    wrap.innerHTML =
      '<div style="display:flex;align-items:center;gap:8px;">' +
        '<span style="font-size:16px;flex-shrink:0;">' + item.icon + '</span>' +
        '<span style="font-size:12px;font-weight:800;color:#fff;line-height:1.25;">' + (fr ? item.fr : item.en) + '</span>' +
      '</div>' +
      '<div style="font-size:11px;color:#94a3b8;line-height:1.45;">' + (fr ? item.descFr : item.descEn) + '</div>' +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:2px;">' +
        '<a href="' + item.url + '" style="flex:1;min-width:95px;text-align:center;text-decoration:none;background:linear-gradient(135deg,#8b5cf6,#06b6d4);color:#fff;padding:6px 10px;border-radius:8px;font-size:11px;font-weight:800;">🚀 ' + (fr ? 'Ouvrir' : 'Launch') + '</a>' +
        (item.ideUrl && item.ideUrl !== item.url
          ? '<a href="' + item.ideUrl + '" style="text-decoration:none;background:rgba(16,185,129,0.16);border:1px solid rgba(16,185,129,0.4);color:#6ee7b7;padding:6px 9px;border-radius:8px;font-size:11px;font-weight:700;">💻 IDE</a>'
          : '') +
      '</div>';
    return wrap;
  }

  function renderWizardStep(container) {
    var fr = isFr();
    var box = document.createElement('div');
    box.style.cssText = 'background:linear-gradient(155deg,rgba(16,185,129,0.12),rgba(15,23,42,0.95));border:1px solid rgba(16,185,129,0.42);border-radius:13px;padding:12px;display:flex;flex-direction:column;gap:9px;';

    if (WIZARD_STATE.step === 1) {
      box.innerHTML =
        '<div style="font-size:12px;font-weight:900;color:#6ee7b7;">🧭 ' + (fr ? 'Étape 1 / 2 — Que voulez-vous créer ?' : 'Step 1 / 2 — What do you want to create?') + '</div>' +
        '<div style="font-size:11px;color:#94a3b8;">' + (fr ? 'Choisissez un objectif pour recevoir vos 3 meilleurs studios :' : 'Pick one goal to get your tailored Top 3 Starter Pack:') + '</div>';
      var grid = document.createElement('div');
      grid.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:6px;';
      var goals = [
        { id: 'app',   en: '🚀 Web App / SaaS',   fr: '🚀 App Web / SaaS' },
        { id: 'ads',   en: '📣 Ads & Business',   fr: '📣 Pubs & Business' },
        { id: '3d',    en: '✨ 3D & Logos',       fr: '✨ 3D & Logos' },
        { id: 'media', en: '🎵 Music & 3D Video', fr: '🎵 Musique & Vidéo' },
        { id: 'tools', en: '🛠️ Free Dev Tools',   fr: '🛠️ Outils Gratuits' },
        { id: 'games', en: '🎮 Games & Arcade',   fr: '🎮 Jeux & Arcade' }
      ];
      goals.forEach(function (g) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = fr ? g.fr : g.en;
        btn.style.cssText = 'padding:8px 9px;border-radius:9px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.14);color:#f8fafc;font-size:11.5px;font-weight:700;cursor:pointer;text-align:left;transition:all .15s;';
        btn.onclick = function () {
          WIZARD_STATE.goal = g.id;
          WIZARD_STATE.step = 2;
          HISTORY.push({ role: 'user', text: fr ? g.fr : g.en });
          HISTORY.push({ role: 'wizard_step2' });
          renderMessages();
        };
        grid.appendChild(btn);
      });
      box.appendChild(grid);
    } else if (WIZARD_STATE.step === 2) {
      box.innerHTML =
        '<div style="font-size:12px;font-weight:900;color:#6ee7b7;">🧭 ' + (fr ? 'Étape 2 / 2 — Comment préférez-vous travailler ?' : 'Step 2 / 2 — How do you prefer to work?') + '</div>';
      var row = document.createElement('div');
      row.style.cssText = 'display:flex;flex-direction:column;gap:7px;';
      [
        { id: 'nocode', en: '✨ Visual No-Code & Ready Templates (Fastest)', fr: '✨ Visuel No-Code & Modèles Prêts (Plus rapide)' },
        { id: 'code',   en: '💻 Full Code Control & Exports (Developer)',     fr: '💻 Contrôle Total du Code & Exports (Développeur)' }
      ].forEach(function (st) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = fr ? st.fr : st.en;
        btn.style.cssText = 'padding:9px 11px;border-radius:10px;background:rgba(139,92,246,0.18);border:1px solid rgba(139,92,246,0.45);color:#fff;font-size:11.5px;font-weight:800;cursor:pointer;text-align:left;';
        btn.onclick = function () {
          var pack = recommend(WIZARD_STATE.goal, st.id);
          WIZARD_STATE.step = 0;
          HISTORY.push({ role: 'user', text: fr ? st.fr : st.en });
          HISTORY.push({
            role: 'bot',
            text: '🎯 **' + (fr ? 'Votre Pack Recommandé :' : 'Your Personalized Starter Pack:') + '**\n' + (fr ? pack.fr : pack.en),
            items: pack.items,
            quick: fr ? ['🧭 Recommencer', '⚖️ Pro vs ULTRA ?', '💎 Voir Tarifs'] : ['🧭 Start Over', '⚖️ Pro vs ULTRA?', '💎 Show Pricing']
          });
          renderMessages();
        };
        row.appendChild(btn);
      });
      box.appendChild(row);
    }

    container.appendChild(box);
  }

  function renderMessages() {
    var body = document.getElementById('pag-body');
    if (!body) return;
    var fr = isFr();
    body.innerHTML = '';

    if (HISTORY.length === 0) {
      var welcome = document.createElement('div');
      welcome.style.cssText = 'background:rgba(30,41,59,0.72);border:1px solid rgba(139,92,246,0.3);border-radius:13px;padding:12px;color:#e2e8f0;font-size:12px;line-height:1.55;';
      welcome.innerHTML = mdToHtml(fr
        ? '👋 Bonjour ! Je suis le **Guide IA d’IA Code Studio**.\nJe connais tous nos **150+ studios, apps, outils 3D, musique et jeux**.\n\nDites-moi simplement ce que vous voulez créer, ou lancez le guide en **10 secondes** :'
        : '👋 Hi! I’m the **IA Code Studio Site Guide**.\nI know all **150+ studios, apps, 3D labs, music & games** on this site.\n\nTell me what you want to create, or run our **10-second recommender**:');

      var chips = document.createElement('div');
      chips.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;';
      var starters = fr
        ? ['🧭 Aider à choisir (10s)', '⚖️ Pro vs ULTRA ?', '🍽️ Menu & Pub Resto', '🎵 Faire de la Musique', '🛠️ Convertir PDF/WebP', '💎 Gratuit vs Pro']
        : ['🧭 Help me choose (10s)', '⚖️ Pro vs ULTRA?', '🍽️ Restaurant Ads', '🎵 Music & Beats', '🛠️ Offline Converter', '💎 Free vs Pro'];
      starters.forEach(function (label) {
        var b = document.createElement('button');
        b.type = 'button';
        b.textContent = label;
        b.style.cssText = 'background:rgba(139,92,246,0.16);border:1px solid rgba(139,92,246,0.42);color:#e2e8f0;padding:5px 9px;border-radius:999px;font-size:11px;font-weight:700;cursor:pointer;';
        b.onclick = function () { ask(label); };
        chips.appendChild(b);
      });
      welcome.appendChild(chips);
      body.appendChild(welcome);
      return;
    }

    HISTORY.forEach(function (msg) {
      if (msg.role === 'user') {
        var u = document.createElement('div');
        u.style.cssText = 'align-self:flex-end;max-width:85%;background:linear-gradient(135deg,#7c3aed,#0ea5e9);color:#fff;padding:8px 12px;border-radius:13px 13px 4px 13px;font-size:12px;font-weight:600;line-height:1.45;';
        u.textContent = msg.text;
        body.appendChild(u);
        return;
      }
      if (msg.role === 'wizard_step1') {
        WIZARD_STATE.step = 1;
        renderWizardStep(body);
        return;
      }
      if (msg.role === 'wizard_step2') {
        WIZARD_STATE.step = 2;
        renderWizardStep(body);
        return;
      }

      var b = document.createElement('div');
      b.style.cssText = 'align-self:flex-start;width:100%;background:rgba(30,41,59,0.78);border:1px solid rgba(255,255,255,0.09);border-radius:13px 13px 13px 4px;padding:11px 12px;color:#e2e8f0;font-size:12px;line-height:1.5;display:flex;flex-direction:column;gap:8px;';
      if (msg.text) {
        var txt = document.createElement('div');
        txt.innerHTML = mdToHtml(msg.text);
        b.appendChild(txt);
      }
      if (msg.spotlight) {
        var sp = document.createElement('button');
        sp.type = 'button';
        sp.textContent = fr ? (msg.spotlightLabelFr || '📍 Voir sur la page') : (msg.spotlightLabelEn || '📍 Show on Page');
        sp.style.cssText = 'align-self:flex-start;background:rgba(56,189,248,0.16);border:1px solid rgba(56,189,248,0.45);color:#7dd3fc;padding:6px 11px;border-radius:8px;font-size:11px;font-weight:800;cursor:pointer;';
        sp.onclick = function () { spotlight(msg.spotlight); };
        b.appendChild(sp);
      }
      if (msg.actionBtn) {
        var ab = document.createElement('button');
        ab.type = 'button';
        ab.textContent = fr ? msg.actionBtn.fr : msg.actionBtn.en;
        ab.style.cssText = 'align-self:flex-start;background:linear-gradient(135deg,#8b5cf6,#06b6d4);border:none;color:#fff;padding:7px 12px;border-radius:8px;font-size:11.5px;font-weight:800;cursor:pointer;';
        ab.onclick = function () { msg.actionBtn.fn(); };
        b.appendChild(ab);
      }
      if (msg.items && msg.items.length) {
        var cards = document.createElement('div');
        cards.style.cssText = 'display:flex;flex-direction:column;gap:7px;';
        msg.items.forEach(function (it) { cards.appendChild(renderStudioCard(it, fr)); });
        b.appendChild(cards);
      }
      if (msg.quick && msg.quick.length) {
        var qr = document.createElement('div');
        qr.style.cssText = 'display:flex;flex-wrap:wrap;gap:5px;margin-top:2px;';
        msg.quick.forEach(function (qLabel) {
          var qb = document.createElement('button');
          qb.type = 'button';
          qb.textContent = qLabel;
          qb.style.cssText = 'background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.14);color:#cbd5e1;padding:4px 9px;border-radius:999px;font-size:10.5px;font-weight:700;cursor:pointer;';
          qb.onclick = function () { ask(qLabel); };
          qr.appendChild(qb);
        });
        b.appendChild(qr);
      }
      body.appendChild(b);
    });

    body.scrollTop = body.scrollHeight;
  }

  function ask(rawInput) {
    var q = String(rawInput || '').trim();
    if (!q) return;
    var fr = isFr();
    HISTORY.push({ role: 'user', text: q });
    var res = resolveQuery(q);

    if (res.type === 'wizard') {
      WIZARD_STATE = { step: 1, goal: null };
      HISTORY.push({ role: 'wizard_step1' });
    } else if (res.type === 'compare_ide') {
      HISTORY.push({
        role: 'bot',
        text: fr
          ? '⚖️ **Studio Pro v4.0 vs Studio ULTRA v3.0 — Lequel choisir ?**\n\n• **🏛️ Studio Pro v4.0** → Idéal si vous aimez **coder avec Monaco Editor**, explorer **323 modules** (Jeux, Shaders, Sécurité, API) et exporter un code pur.\n• **⚡ Studio ULTRA v3.0** → Idéal pour créer **visuellement très vite** : **84 outils en 8 compartiments**, **78 applications prêtes**, Assistant 4 étapes, Agence IA et Paywall Stripe.'
          : '⚖️ **Studio Pro v4.0 vs Studio ULTRA v3.0 — Which should you pick?**\n\n• **🏛️ Studio Pro v4.0** → Best if you love **coding in Monaco Editor**, exploring **323 dev/game/FX modules**, and exporting pure code.\n• **⚡ Studio ULTRA v3.0** → Best for **fast visual building**: **84 tools in 8 compartments**, **78 ready apps**, 4-Step Wizard, 4-Agent AI Agency & Stripe Paywall.',
        items: res.items,
        spotlight: '#ecosystem',
        spotlightLabelEn: '📍 Compare on Page',
        spotlightLabelFr: '📍 Comparer sur la Page',
        quick: fr ? ['🧭 Aider à choisir (10s)', '💎 Gratuit vs Pro'] : ['🧭 Help me choose (10s)', '💎 Free vs Pro']
      });
    } else if (res.type === 'topic') {
      HISTORY.push({
        role: 'bot',
        text: '**' + (fr ? res.titleFr : res.titleEn) + '**\n\n' + (fr ? res.textFr : res.textEn),
        items: res.items || [],
        spotlight: res.spotlight || null,
        spotlightLabelEn: res.spotlightLabelEn,
        spotlightLabelFr: res.spotlightLabelFr,
        actionBtn: res.actionBtn || null,
        quick: fr ? ['🧭 Aider à choisir (10s)', '⚖️ Pro vs ULTRA ?'] : ['🧭 Help me choose (10s)', '⚖️ Pro vs ULTRA?']
      });
    } else if (res.type === 'catalog_matches') {
      HISTORY.push({
        role: 'bot',
        text: fr
          ? '✨ Voici les meilleurs studios correspondants à **« ' + q + ' »** :'
          : '✨ Here are the best matching studios for **“' + q + '”**:',
        items: res.items,
        quick: fr ? ['🧭 Aider à choisir (10s)', '🔍 Palette Ctrl+K'] : ['🧭 Help me choose (10s)', '🔍 Ctrl+K Palette']
      });
    } else {
      HISTORY.push({
        role: 'bot',
        text: fr
          ? '🤔 Je n’ai pas trouvé de correspondance exacte pour **« ' + q + ' »**, mais laissez-moi vous recommander le studio idéal en **2 clics** :'
          : '🤔 I didn’t spot an exact preset for **“' + q + '”** — let me recommend your ideal studio in **2 clicks**:',
        quick: fr ? ['🧭 Aider à choisir (10s)', '⚖️ Pro vs ULTRA ?', '📣 Studios Pub (44)', '🛠️ Outils Gratuits'] : ['🧭 Help me choose (10s)', '⚖️ Pro vs ULTRA?', '📣 Ad Studios (44)', '🛠️ Free Tools']
      });
    }

    renderMessages();
  }

  function updateChromeLang() {
    var fr = isFr();
    var fabLbl = document.getElementById('pag-fab-lbl');
    if (fabLbl) fabLbl.textContent = fr ? 'Guide IA du Site' : 'AI Site Guide';
    var sub = document.getElementById('pag-sub');
    if (sub) sub.textContent = fr ? '150+ studios · Guide instantané EN/FR' : '150+ studios · Instant Site Concierge';
    var inp = document.getElementById('pag-input');
    if (inp) inp.placeholder = fr ? 'Ex: Je veux un menu resto, de la musique, Pro vs ULTRA...' : 'e.g. Restaurant menu, music beats, Pro vs ULTRA...';
    var wizBtn = document.getElementById('pag-wiz-btn');
    if (wizBtn) wizBtn.textContent = fr ? '🧭 10s' : '🧭 10s';
  }

  function toggleBot(force) {
    buildUI();
    BOT_OPEN = typeof force === 'boolean' ? force : !BOT_OPEN;
    var panel = document.getElementById('pag-panel');
    if (panel) panel.style.display = BOT_OPEN ? 'flex' : 'none';
    if (BOT_OPEN) {
      updateChromeLang();
      renderMessages();
      var inp = document.getElementById('pag-input');
      if (inp) setTimeout(function () { inp.focus(); }, 40);
    }
  }

  function buildUI() {
    if (document.getElementById('pag-panel')) return;

    var fab = document.createElement('button');
    fab.id = 'pag-fab';
    fab.type = 'button';
    fab.title = 'IA Code Studio — AI Site Guide';
    fab.style.cssText = 'position:fixed;bottom:22px;right:20px;z-index:99750;display:flex;align-items:center;gap:8px;padding:11px 16px;border-radius:999px;border:1px solid rgba(168,85,247,0.65);background:linear-gradient(135deg,#7c3aed,#06b6d4);color:#fff;font-family:Inter,system-ui,sans-serif;font-size:13px;font-weight:800;cursor:pointer;box-shadow:0 10px 30px rgba(124,58,237,0.48);transition:transform .18s,box-shadow .18s;';
    fab.innerHTML = '<span style="font-size:16px;">🤖</span><span id="pag-fab-lbl">AI Site Guide</span>';
    fab.onmouseenter = function () { this.style.transform = 'translateY(-2px) scale(1.03)'; };
    fab.onmouseleave = function () { this.style.transform = 'none'; };
    fab.onclick = function () { toggleBot(); };

    var panel = document.createElement('div');
    panel.id = 'pag-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'IA Code Studio AI Site Guide');
    panel.style.cssText = 'position:fixed;bottom:76px;right:20px;width:390px;max-width:93vw;height:540px;max-height:76vh;background:#0b1121;border:1px solid rgba(139,92,246,0.52);border-radius:18px;box-shadow:0 28px 80px rgba(0,0,0,0.85);z-index:99850;display:none;flex-direction:column;overflow:hidden;font-family:Inter,system-ui,sans-serif;';

    var hdr = document.createElement('div');
    hdr.style.cssText = 'padding:12px 14px;background:linear-gradient(135deg,#5b21b6,#0369a1);display:flex;align-items:center;gap:10px;flex-shrink:0;';
    hdr.innerHTML =
      '<div style="width:34px;height:34px;border-radius:10px;background:rgba(255,255,255,0.16);display:flex;align-items:center;justify-content:center;font-size:19px;">🤖</div>' +
      '<div style="flex:1;min-width:0;">' +
        '<div style="font-size:13.5px;font-weight:900;color:#fff;">IA Portal Concierge</div>' +
        '<div id="pag-sub" style="font-size:10.5px;color:rgba(255,255,255,0.84);">150+ studios · Instant Site Concierge</div>' +
      '</div>' +
      '<button id="pag-wiz-btn" type="button" title="10-Second Recommender" style="background:rgba(16,185,129,0.28);border:1px solid rgba(110,231,183,0.5);color:#fff;padding:5px 9px;border-radius:8px;font-size:11px;font-weight:800;cursor:pointer;">🧭 10s</button>' +
      '<button id="pag-clear-btn" type="button" title="Reset" style="background:rgba(255,255,255,0.15);border:none;color:#fff;width:27px;height:27px;border-radius:8px;font-size:12px;cursor:pointer;">↺</button>' +
      '<button id="pag-close-btn" type="button" title="Close" style="background:rgba(255,255,255,0.15);border:none;color:#fff;width:27px;height:27px;border-radius:8px;font-size:13px;cursor:pointer;">✕</button>';

    var body = document.createElement('div');
    body.id = 'pag-body';
    body.style.cssText = 'flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:10px;';

    var inpRow = document.createElement('div');
    inpRow.style.cssText = 'padding:10px;border-top:1px solid rgba(255,255,255,0.08);background:#080d1a;display:flex;gap:7px;flex-shrink:0;';

    var inp = document.createElement('input');
    inp.id = 'pag-input';
    inp.type = 'text';
    inp.autocomplete = 'off';
    inp.style.cssText = 'flex:1;background:#131c31;border:1px solid rgba(139,92,246,0.38);border-radius:10px;padding:9px 11px;color:#f8fafc;font-size:12px;outline:none;';
    inp.onkeydown = function (e) {
      if (e.key === 'Enter') {
        ask(this.value);
        this.value = '';
      } else if (e.key === 'Escape') {
        toggleBot(false);
      }
    };

    var sendBtn = document.createElement('button');
    sendBtn.type = 'button';
    sendBtn.textContent = '➤';
    sendBtn.style.cssText = 'background:linear-gradient(135deg,#8b5cf6,#06b6d4);border:none;color:#fff;width:38px;height:38px;border-radius:10px;font-size:15px;cursor:pointer;flex-shrink:0;';
    sendBtn.onclick = function () { ask(inp.value); inp.value = ''; };

    inpRow.appendChild(inp);
    inpRow.appendChild(sendBtn);
    panel.appendChild(hdr);
    panel.appendChild(body);
    panel.appendChild(inpRow);

    document.body.appendChild(fab);
    document.body.appendChild(panel);

    document.getElementById('pag-close-btn').onclick = function () { toggleBot(false); };
    document.getElementById('pag-clear-btn').onclick = function () { HISTORY = []; WIZARD_STATE = { step: 0, goal: null }; renderMessages(); };
    document.getElementById('pag-wiz-btn').onclick = function () { openWizard(); };

    updateChromeLang();

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setTimeout(function () {
          updateChromeLang();
          if (BOT_OPEN) renderMessages();
        }, 50);
      });
    });
  }

  function openWizard() {
    toggleBot(true);
    WIZARD_STATE = { step: 1, goal: null };
    HISTORY.push({ role: 'wizard_step1' });
    renderMessages();
  }

  function compareIDEs() {
    toggleBot(true);
    ask(isFr() ? 'Pro vs ULTRA ?' : 'Pro vs ULTRA?');
  }

  function openWithQuery(q) {
    toggleBot(true);
    if (q) ask(q);
  }

  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    setTimeout(buildUI, 100);
  } else {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(buildUI, 100); });
  }

  window.PortalAIGuide = {
    version: '1.0',
    open: function () { toggleBot(true); },
    close: function () { toggleBot(false); },
    toggle: toggleBot,
    isOpen: function () { return BOT_OPEN; },
    openWizard: openWizard,
    compareIDEs: compareIDEs,
    openWithQuery: openWithQuery,
    ask: ask,
    resolve: resolveQuery,
    recommend: recommend,
    spotlight: spotlight
  };
})(window, document);
