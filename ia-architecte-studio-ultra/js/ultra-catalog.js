/**
 * IA ARCHITECTE STUDIO ULTRA v3.0 — Unified Studio Catalog (Single Source of Truth)
 * 82+ Studio Tools organized into 8 Crystal-Clear Compartments + 6 Goal Recipes + UI Controls KB
 * Strict Bilingual EN / FR · Shared by Studios Hub, ULTRA AI Guide Bot v3.0 & Ctrl+K Palette
 */
(function (window) {
  'use strict';

  function safeCall(fn) {
    try {
      return fn();
    } catch (err) {
      if (typeof window.showToast === 'function') {
        window.showToast('⚠️ ' + (err && err.message ? err.message : 'Unable to launch tool'), 'error');
      }
      if (window.console && console.warn) console.warn('[ULTRA_CATALOG]', err);
    }
  }

  var CATEGORIES = [
    {
      id: 'apps',
      icon: '🚀',
      color: '#8b5cf6',
      en: 'Apps & Generators',
      fr: 'Apps & Générateurs',
      descEn: 'Ready-to-use functional apps, 4-agent AI Agency, 4-step Visual Wizard, Screenshot Vision & Web Cloner.',
      descFr: 'Applications prêtes à l\'emploi, Agence IA 4 agents, Assistant 4 étapes, Vision Capture & Cloneur Web.',
      keywords: 'app apps hub template templates wizard agency 50 28 clone cloner vision screenshot variant generator build'
    },
    {
      id: 'ai',
      icon: '🤖',
      color: '#a855f7',
      en: 'AI Agents & Smart Edit',
      fr: 'IA & Édition Intelligente',
      descEn: 'Surgical component refactoring, Agent Swarm code reviews, Autonomous QA Bot, Voice Architect & HTML Copilot.',
      descFr: 'Refactorisation chirurgicale, revue de code Agent Swarm, QA Bot autonome, Architecte Vocal & Copilote HTML.',
      keywords: 'ai ia agent surgical swarm qa voice architect explain copilot html prompt enhance evolution refactor'
    },
    {
      id: 'design',
      icon: '🎨',
      color: '#ec4899',
      en: 'Design, Themes & UI FX',
      fr: 'Design, Thèmes & Effets UI',
      descEn: 'WYSIWYG Visual Edit, 1-click Magic Styler, Design & Theme Morphers, Component Blocks, Micro-FX & Typography.',
      descFr: 'Édition visuelle WYSIWYG, Magic Styler 1 clic, Morphing de thèmes, Blocs UI, Micro-FX & Typographie.',
      keywords: 'design theme themes style styler visual edit morph blocks lego welcome micro cursor kinetic before after adaptive'
    },
    {
      id: 'spatial3d',
      icon: '🌌',
      color: '#06b6d4',
      en: '3D, Shaders, XR & Games',
      fr: '3D, Shaders, XR & Jeux',
      descEn: '3D/4D Sculptor, Raymarching Shaders, Spatial AR/XR, Holo Avatar, Global Satellite 3D, Web Game Engine & Cosmic Odyssey.',
      descFr: 'Sculpteur 3D/4D, Shaders Raymarching, AR/XR Spatial, Avatar Holo, Satellite 3D, Moteur de Jeu & Cosmic Odyssey.',
      keywords: '3d 4d webgl three shader raymarching ar vr xr spatial holo avatar satellite multiverse game games jeu jeux cosmic odyssey xp gamification'
    },
    {
      id: 'logic',
      icon: '🧩',
      color: '#10b981',
      en: 'Layout, Logic & Data',
      fr: 'Structure, Logique & Données',
      descEn: 'Multi-Screen Pages, SPA Router, Visual FlowNodes, Automations, LocalStorage Data Engine, Mock Cloud & Forms.',
      descFr: 'Multi-écrans, Routeur SPA, FlowNodes visuel, Automations, Moteur de Données CRUD, Mock Cloud & Formulaires.',
      keywords: 'screen screens page router flownodes automation logic data database crud mock cloud backend form capture catalog filter mind graph tour'
    },
    {
      id: 'marketing',
      icon: '📢',
      color: '#f59e0b',
      en: 'Marketing, SaaS & Growth',
      fr: 'Marketing, SaaS & Ventes',
      descEn: 'Startup Pitch, Micro-SaaS, Stripe Paywall & 3D Checkout, ROI Pricing, Scarcity Clock, FOMO, SEO, Heatmaps & A/B Tests.',
      descFr: 'Pitch Startup, Micro-SaaS, Paywall Stripe & Checkout 3D, Calculateur ROI, Compte à rebours, FOMO, SEO, Heatmap & Tests A/B.',
      keywords: 'marketing saas pitch stripe paywall checkout card roi pricing scarcity countdown fomo social proof seo heatmap funnel rage ab split live chat concierge'
    },
    {
      id: 'security',
      icon: '🛡️',
      color: '#ef4444',
      en: 'Security, QA & Audit',
      fr: 'Sécurité, Audit & Qualité',
      descEn: 'OWASP Security Shield, Biometric Vault, GDPR Cookie Consent, Lighthouse Audit, WCAG Accessibility, Chaos Monkey & Time-Travel.',
      descFr: 'Bouclier OWASP, Coffre Biométrique, Consentement RGPD, Audit Lighthouse, Accessibilité WCAG, Chaos Monkey & Time-Travel.',
      keywords: 'security securite owasp shield vault biometric gdpr rgpd cookie lighthouse perf accessibility wcag a11y chaos stress time travel diff offline'
    },
    {
      id: 'export',
      icon: '📦',
      color: '#3b82f6',
      en: 'Media, Export & DevOps',
      fr: 'Média, Export & Déploiement',
      descEn: '1-Click Cloud Deploy, HTML/ZIP/PWA/React Export, DevOps Docker, Multiplayer WebRTC, Webhooks, PDF, 60FPS Video & Audio Lab.',
      descFr: 'Déploiement Cloud 1 clic, Export HTML/ZIP/PWA/React, Docker DevOps, Multijoueur WebRTC, Webhooks, PDF, Vidéo 60FPS & Lab Audio.',
      keywords: 'export deploy deployement cloud zip html pwa react bundler devops docker multiplayer webrtc webhook telemetry pdf video screenflow audio sonic sound polyglot i18n translate voice command'
    }
  ];

  var TOOLS = [
    // ═══════════════════════════════════════════════════════════════
    // 1. APPS & GENERATORS (6 tools)
    // ═══════════════════════════════════════════════════════════════
    {
      id: 'app-hub', cat: 'apps', icon: '🚀', essential: true,
      en: 'Ultra App Hub (28+ Apps)', fr: 'Hub d\'Apps Ultra (28+ Apps)',
      descEn: 'Browse, run live, or edit 28+ complete ready-to-use web applications (games, dashboards, e-shops, dev tools).',
      descFr: 'Explorez, testez en direct ou modifiez 28+ applications web complètes prêtes à l\'emploi (jeux, dashboards, boutiques, outils).',
      howEn: 'Open App Hub → Filter by category → Click Run App or Edit Code.',
      howFr: 'Ouvrez le Hub d\'Apps → Filtrez par catégorie → Cliquez Exécuter ou Modifier le Code.',
      tags: 'hub templates ready apps gallery store examples',
      run: function () { safeCall(function () { window.openModal('hub'); }); }
    },
    {
      id: 'ai-agency', cat: 'apps', icon: '🤖', essential: true,
      en: 'AI Virtual Software Agency (50 Apps)', fr: 'Agence Logicielle IA (50 Apps)',
      descEn: '4-agent autonomous team (Architect, UX, Engineer, QA) with a catalog of 50 production apps and Architecture Blueprint.',
      descFr: 'Équipe autonome de 4 agents IA (Architecte, UX, Ingénieur, QA) avec un catalogue de 50 apps pro et Plan d\'Architecture.',
      howEn: 'Open AI Agency → Pick any of the 50 apps → Preview Blueprint or click Launch Autonomous Agency.',
      howFr: 'Ouvrez l\'Agence IA → Choisissez une des 50 apps → Consultez le Blueprint ou lancez l\'Agence.',
      tags: 'agency team 4 agents 50 apps catalog blueprint autonomous',
      run: function () { safeCall(function () { window.UltraAgency.open(); }); }
    },
    {
      id: 'app-wizard', cat: 'apps', icon: '🧙‍♂️', essential: true,
      en: 'Visual App Wizard (No-Code)', fr: 'Assistant App Visuel (No-Code)',
      descEn: '4-step guided builder: pick an archetype (CRM, E-Commerce, SaaS, Kanban, Booking, Finance), toggle features, pick a theme & generate.',
      descFr: 'Constructeur guidé en 4 étapes : choisissez un archétype (CRM, E-Commerce, SaaS, Kanban, Réservation, Finance), cochez vos options et générez.',
      howEn: 'Open Wizard → Step 1 Archetype → Step 2 Features → Step 3 Theme → Launch.',
      howFr: 'Ouvrez l\'Assistant → Étape 1 Archétype → Étape 2 Options → Étape 3 Thème → Lancer.',
      tags: 'wizard guided no-code builder crm ecommerce saas booking kanban',
      run: function () { safeCall(function () { window.UltraWizard.open(); }); }
    },
    {
      id: 'vision-to-app', cat: 'apps', icon: '📸', essential: true,
      en: 'Vision to App (Screenshot → Code)', fr: 'Vision vers App (Capture → Code)',
      descEn: 'Upload a UI screenshot, wireframe, or paper sketch photo and turn it into clean, responsive HTML/CSS/JS code.',
      descFr: 'Importez une capture d\'écran UI, une maquette ou un croquis papier pour le convertir en code HTML/CSS/JS responsive.',
      howEn: 'Drop a PNG/JPG screenshot → Add optional instructions → Click Convert to Live App.',
      howFr: 'Déposez une image PNG/JPG → Ajoutez vos consignes → Cliquez Convertir en App.',
      tags: 'vision image photo screenshot sketch wireframe to code multimodal',
      run: function () { safeCall(function () { window.UltraVision.open(); }); }
    },
    {
      id: 'web-cloner', cat: 'apps', icon: '🌐', essential: true,
      en: 'Ultra Web Cloner & Ingestor', fr: 'Cloneur Web & Importateur HTML',
      descEn: 'Clone any website layout or paste raw HTML/URL to ingest, clean, and remix it inside Studio ULTRA.',
      descFr: 'Clonez la mise en page d\'un site web ou collez du HTML/URL pour l\'importer et le remixer dans Studio ULTRA.',
      howEn: 'Enter a URL or paste HTML markup → Click Ingest into Studio.',
      howFr: 'Saisissez une URL ou collez du code HTML → Cliquez Importer dans le Studio.',
      tags: 'cloner clone url website import ingest scraper html remix',
      run: function () { safeCall(function () { window.UltraWebCloner.open(); }); }
    },
    {
      id: 'variants-3', cat: 'apps', icon: '⟳', essential: false,
      en: '3 App Variants Picker', fr: '3 Variantes d\'Application',
      descEn: 'Instantly compares the top 3 matching ready-made applications for your prompt so you can pick your favorite.',
      descFr: 'Compare instantanément les 3 meilleures applications correspondant à votre idée pour choisir votre préférée.',
      howEn: 'Type your idea in the prompt box → Open 3 Variants → Click any card to load.',
      howFr: 'Décrivez votre idée → Ouvrez 3 Variantes → Cliquez sur une carte pour la charger.',
      tags: 'variants compare options alternatives templates',
      run: function () { safeCall(function () { window.UltraVariants.show(); }); }
    },

    // ═══════════════════════════════════════════════════════════════
    // 2. AI AGENTS & SMART EDIT (8 tools)
    // ═══════════════════════════════════════════════════════════════
    {
      id: 'surgical-ai', cat: 'ai', icon: '🎯', essential: true,
      en: 'Surgical AI (Point & Refactor)', fr: 'IA Chirurgicale (Pointer & Modifier)',
      descEn: 'Click any single element inside the Live Preview to refactor just that button, card, or section with AI.',
      descFr: 'Cliquez sur n\'importe quel élément de l\'aperçu pour modifier uniquement ce bouton, cette carte ou cette section avec l\'IA.',
      howEn: 'Enable Surgical AI → Click any element in Live Preview → Describe the edit & click Refactor.',
      howFr: 'Activez l\'IA Chirurgicale → Cliquez un élément dans l\'aperçu → Décrivez la modification.',
      tags: 'surgical point click element refactor edit preview ai',
      run: function () { safeCall(function () { window.UltraSurgicalAI.toggle(); }); }
    },
    {
      id: 'qa-bot', cat: 'ai', icon: '🧪', essential: true,
      en: 'Autonomous AI QA Bot', fr: 'Bot QA Autonome & Auto-Réparation',
      descEn: 'Runs an automated quality, console error, responsiveness, and DOM health audit with 1-click self-healing fixes.',
      descFr: 'Lance un audit automatique qualité, erreurs console, responsive et DOM avec correction automatique en 1 clic.',
      howEn: 'Load an app → Click Run AI QA Bot → Review score & apply auto-fixes.',
      howFr: 'Chargez une app → Lancez le Bot QA → Consultez le score et appliquez les correctifs.',
      tags: 'qa bot test audit bugs heal self healing quality',
      run: function () { safeCall(function () { window.UltraAutonomousQA.runAudit(); }); }
    },
    {
      id: 'agent-swarm', cat: 'ai', icon: '🕵️', essential: true,
      en: 'Agent Swarm Code Reviewer', fr: 'Essaim d\'Agents Revue de Code',
      descEn: 'Multi-agent review placing interactive sticky feedback pins (UX, Security, Performance, Conversion) directly on your app.',
      descFr: 'Revue multi-agents posant des notes interactives (UX, Sécurité, Performance, Conversion) directement sur votre aperçu.',
      howEn: 'Open Agent Swarm → Run multi-agent critique → Click Apply Fix on any suggestion.',
      howFr: 'Ouvrez Agent Swarm → Lancez l\'analyse → Cliquez Appliquer sur chaque recommandation.',
      tags: 'swarm review agents critique sticky pins feedback ux',
      run: function () { safeCall(function () { window.UltraAgentSwarm.open(); }); }
    },
    {
      id: 'voice-architect', cat: 'ai', icon: '🎙️', essential: true,
      en: 'Voice Architect (Hands-Free)', fr: 'Architecte Vocal (Mains Libres)',
      descEn: 'Speak commands in English or French to dictate prompts, switch themes, or trigger studio tools hands-free.',
      descFr: 'Dictez vos commandes en français ou anglais pour générer, changer de thème ou piloter le studio à la voix.',
      howEn: 'Activate Voice Architect → Allow microphone → Speak your command.',
      howFr: 'Activez l\'Architecte Vocal → Autorisez le micro → Dictez votre commande.',
      tags: 'voice speech mic microphone dictate hands free vocal',
      run: function () { safeCall(function () { window.UltraVoiceDirector.toggle(); }); }
    },
    {
      id: 'html-copilot', cat: 'ai', icon: '✨', essential: true,
      en: 'HTML Smart Copilot & Library (50+)', fr: 'Copilote HTML & Bibliothèque (50+)',
      descEn: '50+ production HTML/CSS UI snippets, WCAG Doctor audit, Auto-Rename tags, Beautifier, and live preview inspector.',
      descFr: '50+ composants HTML/CSS prêts à l\'emploi, Docteur WCAG, renommage auto des balises et formateur de code.',
      howEn: 'Open HTML Copilot → Browse 50+ components → Click Insert at cursor.',
      howFr: 'Ouvrez le Copilote HTML → Parcourez les 50+ composants → Cliquez Insérer.',
      tags: 'html copilot snippets library components doctor beautify tags',
      run: function () { safeCall(function () { window.UltraHtmlAssistant.openStudio(); }); }
    },
    {
      id: 'code-explainer', cat: 'ai', icon: '🧠', essential: false,
      en: 'AI Code Explainer Companion', fr: 'Compagnon Explicatif de Code IA',
      descEn: 'Interactive learning companion that breaks down your app\'s HTML structure, CSS architecture, and JavaScript logic.',
      descFr: 'Compagnon pédagogique qui décortique la structure HTML, le design CSS et la logique JavaScript de votre app.',
      howEn: 'Load any app → Open Code Explainer to inspect architecture & learning notes.',
      howFr: 'Chargez une app → Ouvrez le Compagnon pour comprendre chaque bloc de code.',
      tags: 'explain learning companion tutor understand architecture code',
      run: function () { safeCall(function () { window.UltraLearningCompanion.open(); }); }
    },
    {
      id: 'code-evolution', cat: 'ai', icon: '🧬', essential: false,
      en: 'Design & Code Evolution Lab', fr: 'Labo d\'Évolution Génétique UI',
      descEn: 'Mutates and cross-breeds UI layout & styling generations so you can evolve your app design genetically.',
      descFr: 'Fait muter et croiser plusieurs générations de design UI pour faire évoluer visuellement votre interface.',
      howEn: 'Open Evolution Lab → Mutate or crossover variants → Inject the winning generation.',
      howFr: 'Ouvrez le Labo d\'Évolution → Faites muter des variantes → Injectez la meilleure.',
      tags: 'evolution genetic mutate design lab ai crossover',
      run: function () { safeCall(function () { window.UltraCodeEvolutionLab.open(); }); }
    },
    {
      id: 'prompt-enhancer', cat: 'ai', icon: '🪄', essential: false,
      en: 'AI Prompt Enhancer', fr: 'Améliorateur de Prompt IA',
      descEn: 'Expands a short 5-word idea into a rich, detailed technical specification before generating your app.',
      descFr: 'Transforme une courte idée en spécification technique complète avant de générer votre application.',
      howEn: 'Type a brief idea in the prompt box → Click Enhance Prompt → Accept & Generate.',
      howFr: 'Écrivez une idée courte → Cliquez Améliorer le Prompt → Acceptez et Générez.',
      tags: 'prompt enhance rewrite specification improve idea',
      run: function () { safeCall(function () { window.UltraEnhancer.enhance(); }); }
    },

    // ═══════════════════════════════════════════════════════════════
    // 3. DESIGN, THEMES & UI FX (12 tools)
    // ═══════════════════════════════════════════════════════════════
    {
      id: 'visual-edit', cat: 'design', icon: '🖱️', essential: true,
      en: 'Visual Edit (WYSIWYG Inspector)', fr: 'Édition Visuelle (WYSIWYG)',
      descEn: 'Click any text, color, or background right inside the Live Preview to edit, duplicate, or delete it visually without coding.',
      descFr: 'Cliquez sur n\'importe quel texte, couleur ou bloc dans l\'aperçu pour le modifier, dupliquer ou supprimer sans coder.',
      howEn: 'Toggle Visual Edit → Click an element in Preview → Adjust text/colors → Apply.',
      howFr: 'Activez l\'Édition Visuelle → Cliquez un élément → Modifiez texte/couleurs → Appliquer.',
      tags: 'visual edit wysiwyg click inspector text color no-code',
      run: function () { safeCall(function () { window.UltraVisualInspector.toggle(); }); }
    },
    {
      id: 'magic-styler', cat: 'design', icon: '🪄', essential: true,
      en: 'AI Magic Styler (1-Click Overhaul)', fr: 'Magic Styler IA (Relooking 1 Clic)',
      descEn: 'Restyles your entire web app in one click (Cyberpunk Neon, Apple Glass, Luxury Gold, Swiss Minimal, Brutalist, etc.).',
      descFr: 'Transforme instantanément tout le style de votre app en 1 clic (Néon Cyberpunk, Verre Apple, Or Luxe, Minimal, Brutaliste).',
      howEn: 'Open Magic Styler → Click any visual preset to apply instantly.',
      howFr: 'Ouvrez Magic Styler → Cliquez sur un style visuel pour l\'appliquer aussitôt.',
      tags: 'magic styler aesthetic redesign overhaul preset style',
      run: function () { safeCall(function () { window.UltraMagicStyler.open(); }); }
    },
    {
      id: 'design-morph', cat: 'design', icon: '🧬', essential: true,
      en: 'Design Morph Engine', fr: 'Moteur Design Morph',
      descEn: 'Morphs brand tokens, typography, borders, and surface elevation across 6 curated design systems.',
      descFr: 'Transforme les tokens de marque, la typographie, les bordures et les surfaces parmi 6 systèmes de design.',
      howEn: 'Open Design Morph → Select a brand system → Apply to active app.',
      howFr: 'Ouvrez Design Morph → Choisissez un système de marque → Appliquez-le.',
      tags: 'design morph brand system tokens transform ui',
      run: function () { safeCall(function () { window.UltraDesignMorph.open(); }); }
    },
    {
      id: 'theme-morpher', cat: 'design', icon: '🎨', essential: false,
      en: 'Universal Theme Morpher', fr: 'Morpher de Thèmes Universel',
      descEn: '8 world-class design systems with live palette, radius, and shadow preview before injecting into your app.',
      descFr: '8 systèmes de design pro avec aperçu des palettes, rayons et ombres avant injection.',
      howEn: 'Open Theme Morpher → Preview themes → Click Apply Theme.',
      howFr: 'Ouvrez Theme Morpher → Prévisualisez les thèmes → Cliquez Appliquer.',
      tags: 'theme morpher design system palette css variables',
      run: function () { safeCall(function () { window.UltraThemeMorpher.open(); }); }
    },
    {
      id: 'blocks-library', cat: 'design', icon: '🧩', essential: true,
      en: 'No-Code Component Blocks', fr: 'Blocs Composants No-Code',
      descEn: 'Ready-made Hero sections, Pricing tables, KPI grids, Navbars, Testimonials, and CTAs you can insert in 1 click.',
      descFr: 'Sections Hero, tableaux de prix, grilles KPI, barres de navigation et témoignages prêts à insérer en 1 clic.',
      howEn: 'Open Blocks → Click any UI section to inject directly into your page.',
      howFr: 'Ouvrez Blocs → Cliquez sur une section UI pour l\'injecter dans votre page.',
      tags: 'blocks component library sections hero pricing navbar cta',
      run: function () { safeCall(function () { window.UltraBlockLibrary.open(); }); }
    },
    {
      id: 'lego-palette', cat: 'design', icon: '🧱', essential: false,
      en: 'Lego Micro-Components Palette', fr: 'Palette Lego (20+ Micro-Composants)',
      descEn: 'Slide-out drawer of 20+ drop-in UI micro-components (badges, toggles, accordions, glass cards, loaders).',
      descFr: 'Tiroir de 20+ micro-composants prêts à glisser (badges, toggles, accordéons, cartes verre, loaders).',
      howEn: 'Open Lego Palette → Pick any micro-component to append to your HTML.',
      howFr: 'Ouvrez la Palette Lego → Choisissez un composant à ajouter au HTML.',
      tags: 'lego palette micro components ui drawer widgets',
      run: function () { safeCall(function () { window.UltraLegoPalette.open(); }); }
    },
    {
      id: 'welcome-fx', cat: 'design', icon: '🌟', essential: false,
      en: 'Welcome FX & Intro Studio', fr: 'Studio Welcome FX & Intros',
      descEn: 'Adds animated welcome splash screens, confetti bursts, spotlight intros, and announcement banners to your app.',
      descFr: 'Ajoute des écrans de bienvenue animés, confettis, intros lumineuses et bannières d\'annonce à votre app.',
      howEn: 'Configure headline & animation → Click 1-Click Inject into Active App.',
      howFr: 'Configurez le titre et l\'animation → Cliquez Injecter en 1 clic.',
      tags: 'welcome intro splash banner confetti animation engagement',
      run: function () { safeCall(function () { window.UltraWelcomeStudio.open(); }); }
    },
    {
      id: 'micro-interactions', cat: 'design', icon: '🧲', essential: false,
      en: 'Micro-Interactions & Cursor FX', fr: 'Micro-Interactions & Effets Curseur',
      descEn: 'Inject magnetic buttons, custom glowing cursors, 3D tilt cards, and tactile click ripples into any app.',
      descFr: 'Injectez des boutons magnétiques, curseurs lumineux, cartes 3D inclinables et ondes au clic.',
      howEn: 'Pick cursor/hover effects → Tune strength → Click Inject FX.',
      howFr: 'Choisissez les effets curseur/survol → Ajustez l\'intensité → Injectez.',
      tags: 'micro interactions cursor magnetic tilt ripple hover fx',
      run: function () { safeCall(function () { window.UltraMicroInteractions.open(); }); }
    },
    {
      id: 'kinetic-typo', cat: 'design', icon: '✨', essential: false,
      en: 'Kinetic Typography Studio', fr: 'Studio Typographie Cinétique',
      descEn: 'Builds animated kinetic headlines (glitch, wave, typewriter, neon split, scroll-reveal) ready to embed.',
      descFr: 'Crée des titres animés cinétiques (glitch, vague, machine à écrire, néon) prêts à intégrer.',
      howEn: 'Enter your headline → Pick motion preset → Inject into your app.',
      howFr: 'Saisissez votre titre → Choisissez l\'animation → Injectez dans l\'app.',
      tags: 'kinetic typography text animation headline glitch motion',
      run: function () { safeCall(function () { window.UltraKineticStudio.open(); }); }
    },
    {
      id: 'before-after', cat: 'design', icon: '🪟', essential: false,
      en: 'Before / After Comparison Lens', fr: 'Lentille Comparaison Avant / Après',
      descEn: 'Injects an interactive draggable Before/After image or UI comparison slider widget into your site.',
      descFr: 'Injecte un curseur interactif de comparaison Avant/Après glissable dans votre site.',
      howEn: 'Customize labels & visuals → Click Inject Comparison Lens.',
      howFr: 'Personnalisez les titres et visuels → Cliquez Injecter.',
      tags: 'before after slider comparison lens image ui',
      run: function () { safeCall(function () { window.UltraBeforeAfter.open(); }); }
    },
    {
      id: 'adaptive-context', cat: 'design', icon: '🎭', essential: false,
      en: 'Adaptive Context Engine', fr: 'Moteur de Contexte Adaptatif',
      descEn: 'Adapts your app\'s greeting, theme, and CTA dynamically by time of day, device, or returning visitor.',
      descFr: 'Adapte dynamiquement le message d\'accueil, le thème et les CTA selon l\'heure, l\'appareil ou le visiteur.',
      howEn: 'Enable context rules → Preview scenarios → Inject adaptive script.',
      howFr: 'Activez les règles de contexte → Prévisualisez → Injectez le script.',
      tags: 'adaptive context personalization dynamic time device',
      run: function () { safeCall(function () { window.UltraContextAdapter.open(); }); }
    },
    {
      id: 'studio-themes', cat: 'design', icon: '🎨', essential: false,
      en: 'Studio Color Themes', fr: 'Thèmes Couleur du Studio',
      descEn: 'Switch the Studio ULTRA IDE skin between Cyberpunk Neon, Matrix Emerald, Ocean Frost, Dracula Purple, and Gold Luxury.',
      descFr: 'Changez l\'apparence du Studio ULTRA entre Cyberpunk Néon, Matrix Émeraude, Océan, Dracula et Or Luxe.',
      howEn: 'Open Studio Themes → Click any theme card to switch instantly.',
      howFr: 'Ouvrez les Thèmes du Studio → Cliquez un thème pour l\'appliquer.',
      tags: 'studio themes skin color ide matrix ocean dracula gold',
      run: function () { safeCall(function () { window.openModal('themes'); }); }
    },

    // ═══════════════════════════════════════════════════════════════
    // 4. 3D, SHADERS, XR & GAMES (13 tools — incl. Cosmic Odyssey!)
    // ═══════════════════════════════════════════════════════════════
    {
      id: 'hyper3d-studio', cat: 'spatial3d', icon: '🌌', essential: true,
      en: '3D/4D Hyper-Model Sculptor', fr: 'Sculpteur Hyper-Modèles 3D/4D',
      descEn: 'Interactive Three.js 3D/4D geometry sculptor (Klein Bottle, Calabi-Yau, Lorenz Attractor) with audio-reactive FX & code export.',
      descFr: 'Sculpteur 3D/4D Three.js interactif (Bouteille de Klein, Calabi-Yau, Lorenz) avec effets audio-réactifs et export code.',
      howEn: 'Pick a 3D/4D model → Customize camera, stardust & FX → Inject or export HTML.',
      howFr: 'Choisissez un modèle 3D/4D → Réglez caméra & effets → Injectez ou exportez.',
      tags: '3d 4d hyper sculptor threejs webgl klein geometry model',
      run: function () { safeCall(function () { window.UltraHyper3DStudio.open(); }); }
    },
    {
      id: 'spatial-3d', cat: 'spatial3d', icon: '🧊', essential: true,
      en: '3D Spatial Scene Injector', fr: 'Injecteur de Scènes 3D WebGL',
      descEn: '1-click WebGL & Three.js interactive 3D hero backgrounds and floating spatial scenes injected directly into your page.',
      descFr: 'Injecte en 1 clic des arrière-plans Hero 3D WebGL / Three.js et scènes spatiales interactives dans votre page.',
      howEn: 'Open 3D Spatial → Pick a scene template → Click Inject into App.',
      howFr: 'Ouvrez 3D Spatial → Choisissez une scène → Cliquez Injecter.',
      tags: '3d spatial scene background webgl threejs hero',
      run: function () { safeCall(function () { window.UltraSpatial3D.open(); }); }
    },
    {
      id: 'web-game-engine', cat: 'spatial3d', icon: '🎮', essential: true,
      en: 'Web Game Engine & Playground', fr: 'Moteur de Jeu Web & Playground',
      descEn: 'Build, customize, and inject playable HTML5 Canvas mini-games (arcade, physics, runner, shooter) into any page.',
      descFr: 'Créez, personnalisez et injectez des mini-jeux HTML5 Canvas jouables (arcade, physique, runner, shooter).',
      howEn: 'Open Web Game Engine → Select genre & difficulty → Test & Inject.',
      howFr: 'Ouvrez le Moteur de Jeu → Choisissez un genre → Testez et Injectez.',
      tags: 'game games engine canvas arcade playable mini-game jeu',
      run: function () { safeCall(function () { window.UltraGameEngineStudio.open(); }); }
    },
    {
      id: 'cosmic-odyssey', cat: 'spatial3d', icon: '🛸', essential: true,
      en: 'Cosmic Odyssey (3D Space Game)', fr: 'Cosmic Odyssey (Jeu Spatial 3D)',
      descEn: 'Full 3D WebGL space exploration & combat simulator with weapons, warp jumps, upgrades, codex, and leaderboard.',
      descFr: 'Simulateur spatial 3D WebGL complet avec armes, saut hyperespace, améliorations, codex et classement.',
      howEn: 'Launch Cosmic Odyssey → Steer with keyboard or touch controls → Fire & warp!',
      howFr: 'Lancez Cosmic Odyssey → Pilotez au clavier ou tactile → Tirez et explorez !',
      tags: 'cosmic odyssey space game 3d shooter spaceship jeu spatial',
      run: function () { safeCall(function () { window.CosmicOdyssey.open(); }); }
    },
    {
      id: 'gamification-xp', cat: 'spatial3d', icon: '🏆', essential: false,
      en: 'Level & XP Gamification Engine', fr: 'Moteur Gamification Niveaux & XP',
      descEn: 'Adds XP bars, levels 1–100, daily streaks, badges, and mystery reward boxes to boost user engagement.',
      descFr: 'Ajoute des barres d\'XP, niveaux 1–100, séries quotidiennes, badges et coffres récompenses à votre app.',
      howEn: 'Configure XP rules & badges → Click Inject Gamification Engine.',
      howFr: 'Configurez vos paliers XP & badges → Cliquez Injecter.',
      tags: 'gamification xp level badge streak reward engagement',
      run: function () { safeCall(function () { window.UltraGamificationStudio.open(); }); }
    },
    {
      id: 'shader-fx', cat: 'spatial3d', icon: '🌈', essential: false,
      en: 'Raymarching & Shader FX Studio', fr: 'Studio Shaders & Raymarching',
      descEn: 'GPU fragment shader studio with live GLSL procedural effects (plasma, liquid chrome, fractals, aurora) ready to embed.',
      descFr: 'Studio de shaders GLSL temps réel (plasma, chrome liquide, fractales, aurore) prêts à intégrer.',
      howEn: 'Select a shader preset → Tweak speed & colors → Inject GPU background.',
      howFr: 'Sélectionnez un shader → Ajustez vitesse & couleurs → Injectez.',
      tags: 'shader glsl raymarching gpu fragment visual fx',
      run: function () { safeCall(function () { window.UltraShaderStudio.open(); }); }
    },
    {
      id: 'canvas-shaders', cat: 'spatial3d', icon: '🎆', essential: false,
      en: '60FPS Dynamic Canvas Shaders', fr: 'Shaders Canvas 60FPS Dynamiques',
      descEn: '6 lightweight 60FPS interactive particle, matrix, starfield, and aurora canvas backgrounds for any landing page.',
      descFr: '6 fonds Canvas 60FPS interactifs (particules, matrice, étoiles, aurores) prêts pour toute page.',
      howEn: 'Preview the 6 dynamic canvases → Click Inject Dynamic Shader.',
      howFr: 'Prévisualisez les 6 fonds dynamiques → Cliquez Injecter.',
      tags: 'canvas 60fps shader particles background matrix stars',
      run: function () { safeCall(function () { window.UltraCanvasShaderStudio.open(); }); }
    },
    {
      id: 'ar-studio', cat: 'spatial3d', icon: '🪞', essential: false,
      en: 'Spatial AR Device Showcase', fr: 'Vitrine AR & Hologramme Spatial',
      descEn: 'Interactive 3D AR device & hologram viewer to showcase your web app floating in an augmented-reality room.',
      descFr: 'Visionneuse 3D AR et hologramme pour présenter votre application en réalité augmentée.',
      howEn: 'Open Spatial AR → Pick device/model → Orbit or export AR showcase.',
      howFr: 'Ouvrez Spatial AR → Choisissez un modèle → Pivotez ou exportez.',
      tags: 'ar augmented reality hologram showcase 3d device',
      run: function () { safeCall(function () { window.UltraARStudio.open(); }); }
    },
    {
      id: 'spatial-screen', cat: 'spatial3d', icon: '🖥️', essential: false,
      en: 'Spatial Screen Holographic Lab', fr: 'Labo Écran Spatial Holographique',
      descEn: 'Next-gen VisionOS-style floating 3D multi-screen cockpit with spatial radio, environments, and app projection.',
      descFr: 'Cockpit 3D multi-écrans flottant style VisionOS avec environnements immersifs et projection d\'apps.',
      howEn: 'Launch Spatial Screen Lab → Switch environments & project your live app.',
      howFr: 'Lancez le Labo Spatial → Changez d\'environnement et projetez votre app.',
      tags: 'spatial screen visionos vr cockpit 3d environment',
      run: function () { safeCall(function () { window.UltraSpatialScreenStudio.open(); }); }
    },
    {
      id: 'spatial-xr', cat: 'spatial3d', icon: '✋', essential: false,
      en: 'Spatial XR & Webcam Gestures', fr: 'Spatial XR & Gestes Caméra',
      descEn: 'Touchless hand-gesture and pinch-control WebXR playground for futuristic spatial navigation.',
      descFr: 'Espace WebXR contrôlé par gestes sans contact et pincement via webcam.',
      howEn: 'Open Spatial XR → Test pinch triggers or enable webcam gestures.',
      howFr: 'Ouvrez Spatial XR → Testez les gestes ou activez la webcam.',
      tags: 'xr webxr gestures webcam hand pinch spatial',
      run: function () { safeCall(function () { window.UltraSpatialXRStudio.open(); }); }
    },
    {
      id: 'holo-avatar', cat: 'spatial3d', icon: '🤖', essential: false,
      en: 'Holo Avatar 3D Voice Co-Pilot', fr: 'Avatar Holo 3D & Voix IA',
      descEn: 'Animated 3D holographic AI robot host that speaks custom scripts and embeds as an interactive assistant.',
      descFr: 'Avatar robot 3D holographique animé avec synthèse vocale, intégrable comme hôte interactif.',
      howEn: 'Pick avatar model → Type phrase to speak → Inject into your page.',
      howFr: 'Choisissez un avatar → Écrivez un texte → Injectez dans votre page.',
      tags: 'holo avatar 3d robot voice speak assistant',
      run: function () { safeCall(function () { window.UltraHoloAvatarStudio.open(); }); }
    },
    {
      id: 'global-satellite', cat: 'spatial3d', icon: '🛰️', essential: false,
      en: 'Global Satellite 3D Telemetry', fr: 'Deck Satellite 3D & Télémétrie',
      descEn: 'Interactive 3D Earth globe with live orbital satellites, datacenter nodes, and Atlantic cable failover simulation.',
      descFr: 'Globe terrestre 3D interactif avec satellites en orbite, datacenters et simulation de bascule réseau.',
      howEn: 'Drag Earth to rotate → Test cable failover → Inject 3D Globe Deck.',
      howFr: 'Faites tourner le globe → Testez la bascule réseau → Injectez le deck 3D.',
      tags: 'satellite globe earth 3d map telemetry datacenter',
      run: function () { safeCall(function () { window.UltraGlobalSatelliteDeck.open(); }); }
    },
    {
      id: 'multiverse-studio', cat: 'spatial3d', icon: '🔮', essential: false,
      en: 'Quantum Multiverse Simulator', fr: 'Simulateur Multivers Quantique',
      descEn: 'Simulates parallel synthetic user personas interacting with your UI in a 3D quantum particle visualization.',
      descFr: 'Simule des personas utilisateurs synthétiques en parallèle dans une visualisation quantique 3D.',
      howEn: 'Open Quantum Multiverse → Run synthetic swarm → Inspect insights.',
      howFr: 'Ouvrez Multivers Quantique → Lancez la simulation → Observez les résultats.',
      tags: 'quantum multiverse simulator synthetic users swarm 3d',
      run: function () { safeCall(function () { window.UltraMultiverseStudio.open(); }); }
    },

    // ═══════════════════════════════════════════════════════════════
    // 5. LAYOUT, LOGIC & DATA (10 tools)
    // ═══════════════════════════════════════════════════════════════
    {
      id: 'screens-bar', cat: 'logic', icon: '📱', essential: true,
      en: 'Multi-Screen Pages Bar', fr: 'Barre Multi-Écrans & Pages',
      descEn: 'Toggle the multi-screen switcher (Home, Dashboard, Settings + Add Screen) to build multi-view apps visually.',
      descFr: 'Affiche la barre multi-écrans (Accueil, Dashboard, Paramètres + Ajouter) pour créer des apps multi-vues.',
      howEn: 'Toggle Screens Bar → Switch pages or click + Add Screen above Live Preview.',
      howFr: 'Affichez la barre Écrans → Basculez entre vues ou cliquez + Ajouter.',
      tags: 'screens pages multi-screen views navigation bar',
      run: function () { safeCall(function () { window.UltraScreenManager.toggleBar(); }); }
    },
    {
      id: 'data-engine', cat: 'logic', icon: '📊', essential: true,
      en: 'Visual Data Engine (CRUD)', fr: 'Moteur de Données Visuel (CRUD)',
      descEn: 'Inspect, edit, seed, and import/export (CSV, JSON, SQL) your app\'s LocalStorage database collections visually.',
      descFr: 'Consultez, éditez, remplissez et importez/exportez (CSV, JSON, SQL) les tables LocalStorage de votre app.',
      howEn: 'Open Data Engine → Pick collection → Add rows, Seed Data, or export CSV/JSON/SQL.',
      howFr: 'Ouvrez le Moteur de Données → Choisissez une table → Ajoutez ou exportez CSV/JSON/SQL.',
      tags: 'data engine database localstorage crud table csv json sql',
      run: function () { safeCall(function () { window.UltraDataEngine.open(); }); }
    },
    {
      id: 'automations', cat: 'logic', icon: '⚡', essential: true,
      en: 'No-Code Logic & Automations', fr: 'Logique & Automations No-Code',
      descEn: 'Connect triggers (clicks, form submits) to actions (confetti, sounds, data saves, screen switches) in List or Node Graph view.',
      descFr: 'Reliez des déclencheurs (clics, formulaires) à des actions (confettis, sons, sauvegarde, navigation) en liste ou graphe.',
      howEn: 'Open Automations → Add Rule → Test Flow Live.',
      howFr: 'Ouvrez Automations → Ajoutez une règle → Testez le flux en direct.',
      tags: 'automations logic rules triggers workflow no-code',
      run: function () { safeCall(function () { window.UltraAutomations.open(); }); }
    },
    {
      id: 'flownodes', cat: 'logic', icon: '🧭', essential: false,
      en: 'Visual FlowNodes Canvas', fr: 'Canevas Visuel FlowNodes',
      descEn: 'Interactive drag-and-connect node graph canvas to wire visual application flows and compile them to JavaScript.',
      descFr: 'Canevas de nœuds interactifs à relier visuellement pour compiler automatiquement la logique JavaScript.',
      howEn: 'Open FlowNodes → Connect nodes → Compile & inject logic into your app.',
      howFr: 'Ouvrez FlowNodes → Reliez les nœuds → Compilez vers JavaScript.',
      tags: 'flownodes node graph visual programming logic canvas',
      run: function () { safeCall(function () { window.UltraFlowNodes.open(); }); }
    },
    {
      id: 'page-router', cat: 'logic', icon: '🗺️', essential: false,
      en: 'Multi-Page SPA Router', fr: 'Routeur SPA Multi-Pages',
      descEn: 'Visual sitemap & hash/history SPA router generator to add smooth multi-page routing to single-file apps.',
      descFr: 'Plan de site visuel et générateur de routeur SPA pour ajouter une navigation multi-pages fluide.',
      howEn: 'Add routes (Home, Pricing, About, Contact) → Click Inject SPA Router.',
      howFr: 'Ajoutez vos routes → Cliquez Injecter le Routeur SPA.',
      tags: 'router spa pages sitemap navigation routes',
      run: function () { safeCall(function () { window.UltraPageRouter.open(); }); }
    },
    {
      id: 'zero-backend', cat: 'logic', icon: '🗄️', essential: false,
      en: 'Mock Cloud & Zero-Backend', fr: 'Mock Cloud & Zéro-Backend',
      descEn: 'Creates mock REST endpoints, simulated user auth, and persistent in-browser tables with zero server setup.',
      descFr: 'Crée des endpoints REST simulés, une authentification et des tables persistantes sans aucun serveur.',
      howEn: 'Open Mock Cloud → Define tables/endpoints → Inject Zero-Backend runtime.',
      howFr: 'Ouvrez Mock Cloud → Définissez vos tables → Injectez le runtime.',
      tags: 'mock cloud zero backend api rest auth database',
      run: function () { safeCall(function () { window.UltraZeroBackend.open(); }); }
    },
    {
      id: 'data-capture', cat: 'logic', icon: '📥', essential: false,
      en: 'Form Interceptor & Lead Hub', fr: 'Capture de Formulaires & Leads',
      descEn: 'Automatically intercepts form submissions in your app, saves leads locally, and lets you export them as CSV.',
      descFr: 'Intercepte automatiquement les formulaires de votre app, stocke les leads localement et exporte en CSV.',
      howEn: 'Open Data Capture → Enable interceptor → Test any form & export leads.',
      howFr: 'Ouvrez Data Capture → Activez l\'intercepteur → Exportez vos leads.',
      tags: 'form capture leads interceptor crm csv submissions',
      run: function () { safeCall(function () { window.UltraDataCapture.open(); }); }
    },
    {
      id: 'catalog-filter', cat: 'logic', icon: '🔀', essential: false,
      en: 'Dynamic Catalog Search & Filter', fr: 'Recherche, Filtres & Tri Catalogue',
      descEn: 'Injects instant live search, category pills, and price/rating sorters into product or card grids.',
      descFr: 'Injecte recherche en direct, filtres par catégorie et tri par prix/note dans vos grilles de produits.',
      howEn: 'Choose filter style → Click Inject Catalog Filter Engine.',
      howFr: 'Choisissez le style de filtres → Cliquez Injecter.',
      tags: 'catalog filter search sort ecommerce grid',
      run: function () { safeCall(function () { window.UltraCatalogFilter.open(); }); }
    },
    {
      id: 'neural-graph', cat: 'logic', icon: '🕸️', essential: false,
      en: '3D Neural Architecture Graph', fr: 'Graphe d\'Architecture Neuronal 3D',
      descEn: 'Visualizes your application components, scripts, and data flows as an interactive 3D neural mind-graph.',
      descFr: 'Visualise les composants, scripts et flux de données de votre app en graphe neuronal 3D interactif.',
      howEn: 'Open Neural Graph → Switch presets or trigger signal pulse.',
      howFr: 'Ouvrez le Graphe Neuronal → Changez de preset ou lancez une impulsion.',
      tags: 'neural graph architecture mind map 3d visualization',
      run: function () { safeCall(function () { window.UltraNeuralGraphStudio.open(); }); }
    },
    {
      id: 'product-tour', cat: 'logic', icon: '🚩', essential: false,
      en: 'Guided Product Tour Engine', fr: 'Moteur de Visite Guidée Produit',
      descEn: 'Creates interactive step-by-step spotlight onboarding tours inside your generated web app.',
      descFr: 'Crée des visites guidées interactives étape par étape avec projecteur pour vos utilisateurs.',
      howEn: 'Define tour steps → Preview spotlight → Click Inject Product Tour.',
      howFr: 'Définissez vos étapes → Prévisualisez → Cliquez Injecter la Visite.',
      tags: 'product tour onboarding spotlight steps guide tooltip',
      run: function () { safeCall(function () { window.UltraProductTour.open(); }); }
    },

    // ═══════════════════════════════════════════════════════════════
    // 6. MARKETING, SAAS & GROWTH (12 tools)
    // ═══════════════════════════════════════════════════════════════
    {
      id: 'micro-saas', cat: 'marketing', icon: '☁️', essential: true,
      en: 'Micro-SaaS Engine', fr: 'Moteur Micro-SaaS',
      descEn: 'Turns any tool into a monetizable Micro-SaaS with login gate, usage limits, pricing tiers, and Supabase/Stripe hooks.',
      descFr: 'Transforme n\'importe quel outil en Micro-SaaS monétisable avec accès membre, quotas, tarifs et hooks Stripe.',
      howEn: 'Open Micro-SaaS Engine → Configure plans & gating → Inject SaaS shell.',
      howFr: 'Ouvrez Micro-SaaS → Configurez vos plans → Injectez la couche SaaS.',
      tags: 'micro saas monetization auth plans tiers supabase stripe',
      run: function () { safeCall(function () { window.UltraMicroSaaS.open(); }); }
    },
    {
      id: 'seo-studio', cat: 'marketing', icon: '🔍', essential: true,
      en: 'AI SEO & Social Card Preview', fr: 'Studio SEO & Aperçu Réseaux Sociaux',
      descEn: 'Live Google SERP, Twitter/X, and OpenGraph social card previewer with 1-click SEO meta tag injection.',
      descFr: 'Aperçu en direct Google SERP, Twitter/X et cartes OpenGraph avec injection SEO en 1 clic.',
      howEn: 'Enter title, description & OG image → Preview cards → Click Inject SEO Tags.',
      howFr: 'Saisissez titre, description & image → Prévisualisez → Injectez les balises SEO.',
      tags: 'seo meta opengraph google twitter social card preview',
      run: function () { safeCall(function () { window.UltraSeoStudio.open(); }); }
    },
    {
      id: 'startup-pitch', cat: 'marketing', icon: '🚀', essential: false,
      en: 'Startup Pitch & Landing Sync', fr: 'Pitch Startup & Page de Vente',
      descEn: 'Generates an investor pitch deck & synced high-converting SaaS landing page around your current app.',
      descFr: 'Génère un pitch deck investisseur et une landing page SaaS synchronisée avec votre application.',
      howEn: 'Enter product pitch → Generate slides & landing page → Load in Studio.',
      howFr: 'Saisissez votre pitch → Générez les slides & la landing page.',
      tags: 'startup pitch deck landing page saas investor launch',
      run: function () { safeCall(function () { window.UltraStartupPitch.open(); }); }
    },
    {
      id: 'paywall-sim', cat: 'marketing', icon: '💳', essential: true,
      en: 'Stripe Paywall & Checkout Sim', fr: 'Simulateur Paywall & Checkout Stripe',
      descEn: 'Injects a 3-tier pricing table and interactive Stripe Elements checkout simulation into your app.',
      descFr: 'Injecte un tableau de 3 tarifs et une simulation interactive de paiement Stripe Elements.',
      howEn: 'Customize plans & prices → Test checkout flow → Inject Paywall.',
      howFr: 'Personnalisez plans & tarifs → Testez le paiement → Injectez.',
      tags: 'paywall stripe checkout payment pricing monetization',
      run: function () { safeCall(function () { window.UltraPaywallSimulator.open(); }); }
    },
    {
      id: 'fintech-checkout', cat: 'marketing', icon: '💎', essential: false,
      en: '3D Flipping Card & Checkout', fr: 'Carte 3D & Checkout Fintech',
      descEn: 'Luxury animated 3D flipping credit card widget with live card number formatting and micro-fintech checkout.',
      descFr: 'Widget carte bancaire 3D pivotante animée avec formatage en direct et tunnel de paiement fintech.',
      howEn: 'Choose card skin → Test live flip → Click Inject 3D Checkout.',
      howFr: 'Choisissez le design de carte → Testez la rotation → Injectez.',
      tags: '3d card credit card fintech checkout payment flip',
      run: function () { safeCall(function () { window.UltraFintechCheckout.open(); }); }
    },
    {
      id: 'roi-calculator', cat: 'marketing', icon: '💰', essential: false,
      en: 'ROI & Dynamic Pricing Calculator', fr: 'Calculateur ROI & Tarifs Dynamiques',
      descEn: 'Interactive slider calculator that shows prospects their savings/ROI and recommends the right pricing tier.',
      descFr: 'Calculateur interactif à curseurs montrant le ROI et les économies pour convertir vos visiteurs.',
      howEn: 'Set metrics & formula → Preview sliders → Inject ROI Calculator.',
      howFr: 'Définissez vos métriques → Prévisualisez → Injectez le calculateur.',
      tags: 'roi calculator pricing savings slider conversion b2b',
      run: function () { safeCall(function () { window.UltraRoiCalculator.open(); }); }
    },
    {
      id: 'scarcity-countdown', cat: 'marketing', icon: '⏳', essential: false,
      en: 'Scarcity & 3D Flip-Clock Ticker', fr: 'Urgence & Horloge Flip 3D',
      descEn: 'High-converting urgency countdown bar, limited stock ticker, and 3D flip-clock for flash sales & launches.',
      descFr: 'Barre d\'urgence compte à rebours, stock limité et horloge Flip 3D pour ventes flash et lancements.',
      howEn: 'Set offer text & timer → Pick style → Click Inject Urgency Ticker.',
      howFr: 'Réglez l\'offre et le chrono → Choisissez le style → Injectez.',
      tags: 'scarcity countdown timer flip clock flash sale urgency promo',
      run: function () { safeCall(function () { window.UltraScarcityCountdown.open(); }); }
    },
    {
      id: 'social-proof', cat: 'marketing', icon: '🔔', essential: false,
      en: 'Social Proof & Live FOMO Popups', fr: 'Preuve Sociale & Popups FOMO',
      descEn: 'Injects sleek live-purchase / signup notification toasts ("Alex in Paris just upgraded") to lift conversions.',
      descFr: 'Injecte des notifications temps réel d\'achats/inscriptions pour augmenter le taux de conversion.',
      howEn: 'Customize events & interval → Click Inject Social Proof.',
      howFr: 'Personnalisez les messages & la fréquence → Cliquez Injecter.',
      tags: 'social proof fomo popup notifications sales conversion',
      run: function () { safeCall(function () { window.UltraSocialProof.open(); }); }
    },
    {
      id: 'live-heatmap', cat: 'marketing', icon: '🔥', essential: false,
      en: 'Live User Heatmap Analytics', fr: 'Carte de Chaleur (Heatmap Live)',
      descEn: 'Simulates and tracks click density directly on top of your Live Preview to spot UX dead zones.',
      descFr: 'Simule et mesure la densité des clics directement sur votre aperçu pour détecter les zones mortes UX.',
      howEn: 'Open Live Heatmap → Toggle overlay → Click around Preview to record heat.',
      howFr: 'Ouvrez Heatmap → Activez la couche → Cliquez dans l\'aperçu.',
      tags: 'heatmap clicks analytics ux tracking overlay',
      run: function () { safeCall(function () { window.UltraUserHeatmap.open(); }); }
    },
    {
      id: 'funnel-analytics', cat: 'marketing', icon: '📈', essential: false,
      en: 'Rage Clicks & Funnel Analytics', fr: 'Tunnel de Conversion & Rage Clicks',
      descEn: 'Zero-backend conversion funnel tracker and rage-click detector embedded directly into your web app.',
      descFr: 'Suivi de tunnel de conversion et détecteur de rage-clicks sans serveur intégré à votre app.',
      howEn: 'Configure funnel steps → Click Inject Analytics & Rage Engine.',
      howFr: 'Configurez vos étapes → Cliquez Injecter le moteur Analytics.',
      tags: 'funnel analytics rage click conversion tracking metrics',
      run: function () { safeCall(function () { window.UltraFunnelAnalyticsStudio.open(); }); }
    },
    {
      id: 'split-testing', cat: 'marketing', icon: '⚔️', essential: false,
      en: 'A/B Split-Testing Arena', fr: 'Arène de Tests A/B (Monte Carlo)',
      descEn: 'Compare Variant A vs Variant B headlines/CTAs with a 100-user Monte Carlo conversion simulation and 1-click adopt.',
      descFr: 'Comparez Variante A et B avec une simulation Monte Carlo de 100 utilisateurs et adoptez la gagnante en 1 clic.',
      howEn: 'Configure Variant A & B → Run simulation → Click Adopt Winner.',
      howFr: 'Configurez Variantes A & B → Lancez la simulation → Adoptez la gagnante.',
      tags: 'ab split test arena conversion monte carlo experiment',
      run: function () { safeCall(function () { window.UltraSplitTesting.open(); }); }
    },
    {
      id: 'livechat-studio', cat: 'marketing', icon: '💬', essential: false,
      en: 'Live AI Concierge & FAQ Widget', fr: 'Widget Chat Concierge IA & FAQ',
      descEn: 'Embeds a customizable floating AI customer support & FAQ chat bubble into your generated website.',
      descFr: 'Intègre une bulle de chat support client IA & FAQ personnalisable directement dans votre site.',
      howEn: 'Edit bot name, colors & FAQ answers → Click 1-Click Inject Live Chat.',
      howFr: 'Personnalisez le bot et vos FAQ → Cliquez Injecter le Chat en 1 clic.',
      tags: 'live chat concierge chatbot faq support widget customer',
      run: function () { safeCall(function () { window.UltraLiveChatStudio.open(); }); }
    },

    // ═══════════════════════════════════════════════════════════════
    // 7. SECURITY, QA & AUDIT (8 tools)
    // ═══════════════════════════════════════════════════════════════
    {
      id: 'security-shield', cat: 'security', icon: '🛡️', essential: true,
      en: 'AI Security Shield & Pentest', fr: 'Bouclier Sécurité IA & Pentest',
      descEn: 'Scans your HTML/JS for OWASP Top 10 risks (XSS, eval, unsafe innerHTML, exposed keys) and injects CSP & sanitization.',
      descFr: 'Scanne votre HTML/JS contre les failles OWASP (XSS, eval, clés exposées) et injecte CSP et protections.',
      howEn: 'Open Security Shield → Run Pentest Scan → Apply 1-click Auto-Shield.',
      howFr: 'Ouvrez le Bouclier Sécurité → Lancez le scan → Appliquez les correctifs.',
      tags: 'security shield owasp xss pentest audit csp vulnerability',
      run: function () { safeCall(function () { window.UltraSecurityShield.open(); }); }
    },
    {
      id: 'security-vault', cat: 'security', icon: '🔒', essential: false,
      en: 'Biometric & PIN Security Vault', fr: 'Coffre Biométrique & Clavier PIN',
      descEn: 'Injects a WebAuthn biometric lock screen, PIN keypad, and stealth blur mode into sensitive apps.',
      descFr: 'Injecte un écran de verrouillage biométrique WebAuthn, clavier PIN et mode discret dans vos apps.',
      howEn: 'Set PIN & lock trigger → Click Inject Security Shield into App.',
      howFr: 'Définissez le PIN et options → Cliquez Injecter le Coffre.',
      tags: 'vault biometric pin lock webauthn privacy stealth',
      run: function () { safeCall(function () { window.UltraSecurityVault.open(); }); }
    },
    {
      id: 'cookie-consent', cat: 'security', icon: '🍪', essential: true,
      en: 'GDPR & Cookie Consent Shield', fr: 'Bouclier RGPD & Consentement Cookies',
      descEn: 'Adds a compliant, customizable GDPR/CCPA cookie consent banner with granular preference toggles.',
      descFr: 'Ajoute une bannière de consentement cookies conforme RGPD/CCPA avec préférences détaillées.',
      howEn: 'Choose banner position & legal text → Click Inject GDPR Shield.',
      howFr: 'Choisissez le style et le texte légal → Cliquez Injecter RGPD.',
      tags: 'gdpr rgpd cookie consent privacy legal banner compliance',
      run: function () { safeCall(function () { window.UltraCookieConsent.open(); }); }
    },
    {
      id: 'lighthouse-auditor', cat: 'security', icon: '⚡', essential: true,
      en: 'Lighthouse Performance Auditor', fr: 'Auditeur Performance Lighthouse',
      descEn: 'In-browser Lighthouse-style audit grading Performance, SEO, Accessibility, and Best Practices out of 100.',
      descFr: 'Audit façon Lighthouse dans le navigateur notant Performance, SEO, Accessibilité et Bonnes Pratiques sur 100.',
      howEn: 'Open Lighthouse Auditor → Click Run Audit → Fix flagged items.',
      howFr: 'Ouvrez Lighthouse → Lancez l\'audit → Corrigez les points signalés.',
      tags: 'lighthouse performance speed score seo best practices audit',
      run: function () { safeCall(function () { window.UltraLighthouseAuditor.open(); }); }
    },
    {
      id: 'accessibility-studio', cat: 'security', icon: '♿', essential: false,
      en: 'WCAG 2.2 Accessibility Studio', fr: 'Studio Accessibilité WCAG 2.2',
      descEn: 'Tests color contrast, keyboard navigation, color-blind vision simulations, and injects an assistive accessibility toolbar.',
      descFr: 'Teste les contrastes, la navigation clavier, la vision daltonienne et injecte une barre d\'accessibilité.',
      howEn: 'Open Accessibility Studio → Run WCAG scan → Inject Assistive Widget.',
      howFr: 'Ouvrez Accessibilité → Lancez le scan WCAG → Injectez la barre.',
      tags: 'accessibility a11y wcag contrast screen reader vision disability',
      run: function () { safeCall(function () { window.UltraAccessibilityStudio.open(); }); }
    },
    {
      id: 'chaos-monkey', cat: 'security', icon: '🐒', essential: false,
      en: 'Chaos Monkey Stress Tester', fr: 'Testeur de Stress Chaos Monkey',
      descEn: 'Fires randomized clicks, inputs, and edge-case events against your app to prove it won\'t crash in production.',
      descFr: 'Envoie des clics et saisies aléatoires sur votre app pour vérifier sa robustesse avant mise en ligne.',
      howEn: 'Open Chaos Monkey → Start Auto-Pilot Stress Test → Collect resilience grade.',
      howFr: 'Ouvrez Chaos Monkey → Lancez le stress test → Obtenez le certificat.',
      tags: 'chaos monkey stress test fuzzing crash stability qa',
      run: function () { safeCall(function () { window.UltraChaosMonkey.open(); }); }
    },
    {
      id: 'time-travel', cat: 'security', icon: '⏱️', essential: false,
      en: 'Time-Travel Matrix & Diff Slider', fr: 'Time-Travel & Comparateur Visuel',
      descEn: 'Save visual checkpoints and drag a live Before/After split slider across previous versions of your app.',
      descFr: 'Enregistrez des points de sauvegarde et comparez vos anciennes versions avec un curseur Avant/Après.',
      howEn: 'Open Time-Travel → Save snapshot → Preview Diff Slider or Restore.',
      howFr: 'Ouvrez Time-Travel → Prenez un instantané → Comparez ou restaurez.',
      tags: 'time travel history snapshot version diff slider rollback',
      run: function () { safeCall(function () { window.UltraTimeTravel.open(); }); }
    },
    {
      id: 'offline-guardian', cat: 'security', icon: '📴', essential: false,
      en: 'Smart Offline Guardian Ribbon', fr: 'Gardien Hors-Ligne & Statut Réseau',
      descEn: 'Injects an automatic network-status ribbon and offline queue fallback whenever a user loses Wi-Fi.',
      descFr: 'Injecte un bandeau automatique de statut réseau et une gestion hors-ligne en cas de coupure Wi-Fi.',
      howEn: 'Configure offline banner style → Click Inject Offline Guardian.',
      howFr: 'Configurez le bandeau hors-ligne → Cliquez Injecter.',
      tags: 'offline network connection wifi guardian status ribbon',
      run: function () { safeCall(function () { window.UltraOfflineGuardian.open(); }); }
    },

    // ═══════════════════════════════════════════════════════════════
    // 8. MEDIA, EXPORT & DEVOPS (14 tools)
    // ═══════════════════════════════════════════════════════════════
    {
      id: 'cloud-deploy', cat: 'export', icon: '🚀', essential: true,
      en: '1-Click Cloud Deploy & Store', fr: 'Déploiement Cloud 1 Clic',
      descEn: 'Prepare and deploy your app to Netlify Drop, GitHub Pages, or package it as an installable web/mobile app.',
      descFr: 'Préparez et déployez votre app sur Netlify Drop, GitHub Pages ou en package installable.',
      howEn: 'Open 1-Click Deploy → Pick hosting target → Download or publish.',
      howFr: 'Ouvrez Déploiement 1 Clic → Choisissez l\'hébergeur → Publiez.',
      tags: 'deploy cloud netlify host publish live production',
      run: function () { safeCall(function () { window.UltraDeployer.open(); }); }
    },
    {
      id: 'export-center', cat: 'export', icon: '💾', essential: true,
      en: 'Export Center (HTML/ZIP/PWA/React)', fr: 'Centre d\'Export (HTML/ZIP/PWA/React)',
      descEn: 'Download standalone HTML, separated HTML/CSS/JS ZIP, PWA package, React JSX component, Share URL, or GitHub Gist.',
      descFr: 'Téléchargez HTML autonome, ZIP séparé, package PWA, composant React JSX, lien de partage ou GitHub Gist.',
      howEn: 'Open Export Center → Pick your format (HTML, ZIP, PWA, React, Gist).',
      howFr: 'Ouvrez Export → Choisissez votre format (HTML, ZIP, PWA, React, Gist).',
      tags: 'export download html zip pwa react jsx gist share',
      run: function () { safeCall(function () { window.openModal('export'); }); }
    },
    {
      id: 'screenflow-video', cat: 'export', icon: '🎬', essential: true,
      en: 'Screenflow 60 FPS Video Recorder', fr: 'Enregistreur Vidéo 60 FPS Screenflow',
      descEn: 'Records crisp 60 FPS HD demo videos of your app inside studio device frames for social media & Product Hunt.',
      descFr: 'Enregistre des vidéos démo HD 60 FPS de votre app dans des cadres élégants pour les réseaux sociaux.',
      howEn: 'Open Screenflow → Pick frame & background → Record & export WebM.',
      howFr: 'Ouvrez Screenflow → Choisissez cadre & fond → Enregistrez en WebM.',
      tags: 'video record screenflow demo 60fps webm capture showcase',
      run: function () { safeCall(function () { window.UltraScreenflow.open(); }); }
    },
    {
      id: 'pwa-launcher', cat: 'export', icon: '📱', essential: false,
      en: 'PWA Offline & Mobile Launcher', fr: 'Lanceur PWA Hors-Ligne & Mobile',
      descEn: 'Injects manifest.json, Service Worker offline caching, and custom "Add to Home Screen" install prompts.',
      descFr: 'Injecte manifest.json, cache hors-ligne Service Worker et bouton d\'installation mobile.',
      howEn: 'Configure app name & icon → Inject PWA or download PWA ZIP.',
      howFr: 'Configurez nom & icône → Injectez ou téléchargez le ZIP PWA.',
      tags: 'pwa progressive web app offline mobile install manifest',
      run: function () { safeCall(function () { window.UltraPwaStudio.open(); }); }
    },
    {
      id: 'native-bundler', cat: 'export', icon: '📦', essential: false,
      en: 'Instant Native App Bundler', fr: 'Assembleur d\'App Autonome',
      descEn: 'Bundles your app with Capacitor/Electron configs and standalone offline HTML packaging for desktop & mobile.',
      descFr: 'Empaquette votre app avec configuration Capacitor/Electron et HTML autonome pour desktop et mobile.',
      howEn: 'Select target (Web, PWA, Desktop, Mobile) → Click Build Bundle.',
      howFr: 'Sélectionnez la cible → Cliquez Générer le Package.',
      tags: 'bundler native mobile desktop electron capacitor package',
      run: function () { safeCall(function () { window.UltraNativeBundler.open(); }); }
    },
    {
      id: 'devops-packager', cat: 'export', icon: '🐳', essential: false,
      en: 'DevOps & Edge Packager', fr: 'Packager DevOps & Docker',
      descEn: 'Generates production-ready Dockerfile, nginx.conf, Cloudflare Worker, and CI/CD YAML configs for your app.',
      descFr: 'Génère Dockerfile, nginx.conf, Cloudflare Worker et pipelines CI/CD prêts pour la production.',
      howEn: 'Open DevOps Packager → Choose stack (Docker/Nginx/Edge) → Download config.',
      howFr: 'Ouvrez DevOps → Choisissez Docker/Nginx/Edge → Téléchargez.',
      tags: 'devops docker nginx cloudflare edge ci cd container',
      run: function () { safeCall(function () { window.UltraDevOpsPackager.open(); }); }
    },
    {
      id: 'multiplayer-p2p', cat: 'export', icon: '👥', essential: false,
      en: 'Serverless Multiplayer P2P (WebRTC)', fr: 'Multijoueur P2P Temps Réel (WebRTC)',
      descEn: 'Adds real-time peer-to-peer sync and a dual-user split sandbox (Host A + Client B) to test collaborative apps.',
      descFr: 'Ajoute la synchro temps réel P2P et un double bac à sable (Hôte A + Client B) pour tester la collab.',
      howEn: 'Open Multiplayer → Launch Dual Sandbox or inject WebRTC sync layer.',
      howFr: 'Ouvrez Multijoueur → Lancez le Double Sandbox ou injectez WebRTC.',
      tags: 'multiplayer p2p webrtc realtime collab sync sandbox',
      run: function () { safeCall(function () { window.UltraMultiplayer.open(); }); }
    },
    {
      id: 'webhooks', cat: 'export', icon: '🔌', essential: false,
      en: 'Live Webhook Dispatcher', fr: 'Connecteur Webhooks (Discord/Zapier)',
      descEn: 'Send real JSON webhooks from your app to Discord, Telegram, Slack, Zapier, or Make.com on user events.',
      descFr: 'Envoie de vrais webhooks JSON depuis votre app vers Discord, Telegram, Slack, Zapier ou Make.',
      howEn: 'Paste webhook URL → Test payload → Inject dispatcher into your app.',
      howFr: 'Collez votre URL webhook → Testez → Injectez dans votre app.',
      tags: 'webhook discord telegram zapier make slack automation api',
      run: function () { safeCall(function () { window.UltraWebhookDispatcher.open(); }); }
    },
    {
      id: 'telemetry-stream', cat: 'export', icon: '📡', essential: false,
      en: 'Real-Time Telemetry Streamer', fr: 'Flux Télémétrie & WebSockets',
      descEn: 'Streams live simulated IoT, stock, or WebSocket sensor feeds into charts and dashboards.',
      descFr: 'Diffuse des flux temps réel simulés (IoT, bourse, capteurs WebSocket) dans vos graphiques.',
      howEn: 'Pick telemetry channel → Preview live stream → Inject client listener.',
      howFr: 'Choisissez un flux → Prévisualisez → Injectez dans votre app.',
      tags: 'telemetry websocket sensor iot stream realtime live data',
      run: function () { safeCall(function () { window.UltraTelemetryStreamer.open(); }); }
    },
    {
      id: 'pdf-engine', cat: 'export', icon: '📄', essential: false,
      en: 'Vector PDF & Invoice Engine', fr: 'Moteur PDF Vectoriel & Factures',
      descEn: 'Injects crisp print-to-PDF invoice, receipt, and official report generation straight into your app.',
      descFr: 'Ajoute la génération de factures, reçus et rapports officiels en PDF propre dans votre app.',
      howEn: 'Pick document template (Invoice/Report) → Customize brand → Inject PDF Engine.',
      howFr: 'Choisissez un modèle (Facture/Rapport) → Personnalisez → Injectez.',
      tags: 'pdf invoice report print receipt export document',
      run: function () { safeCall(function () { window.UltraPdfEngine.open(); }); }
    },
    {
      id: 'audio-lab', cat: 'export', icon: '🎛️', essential: false,
      en: 'Procedural Audio & Sound FX Lab', fr: 'Labo Audio Procédural & Effets',
      descEn: 'Zero-dependency Web Audio API synthesizer to design UI clicks, sci-fi lasers, chimes, and ambient loops.',
      descFr: 'Synthétiseur Web Audio API sans dépendance pour créer des sons UI, lasers, carillons et ambiances.',
      howEn: 'Audition presets → Tune waveform & pitch → Inject sound FX code.',
      howFr: 'Écoutez les presets → Réglez l\'onde → Injectez le code audio.',
      tags: 'audio sound fx synth synthesizer web audio sfx music',
      run: function () { safeCall(function () { window.UltraAudioLab.open(); }); }
    },
    {
      id: 'sonic-branding', cat: 'export', icon: '🎵', essential: false,
      en: 'Sonic Branding & UI Audio', fr: 'Identité Sonore & Audio UI',
      descEn: 'Adds branded musical chimes, hover audio feedback, and voice greetings to make your app feel alive.',
      descFr: 'Ajoute des jingles musicaux, retours audio au survol et salutations vocales à votre app.',
      howEn: 'Pick sonic profile → Preview chime → Inject Sonic Audio Engine.',
      howFr: 'Choisissez un profil sonore → Testez → Injectez dans l\'app.',
      tags: 'sonic branding audio chime sound voice ui feedback',
      run: function () { safeCall(function () { window.UltraSonicLab.open(); }); }
    },
    {
      id: 'polyglot-i18n', cat: 'export', icon: '🌍', essential: false,
      en: 'Universal Polyglot Localizer (i18n)', fr: 'Traducteur Polyglotte Multi-Langues',
      descEn: 'Automatically extracts visible text from your app and adds a multi-language switcher (EN, FR, ES, DE, etc.).',
      descFr: 'Extrait automatiquement les textes de votre app et ajoute un sélecteur multi-langues en 1 clic.',
      howEn: 'Select target languages → Preview translations → Inject i18n Switcher.',
      howFr: 'Sélectionnez les langues → Prévisualisez → Injectez le sélecteur.',
      tags: 'polyglot i18n translate language multilingual switcher',
      run: function () { safeCall(function () { window.UltraPolyglotLocalizer.open(); }); }
    },
    {
      id: 'in-app-voice', cat: 'export', icon: '🗣️', essential: false,
      en: 'In-App Voice AI Navigation', fr: 'Navigation Vocale IA Intégrée',
      descEn: 'Embeds a speech-to-action voice navigation widget directly inside your generated website.',
      descFr: 'Intègre un assistant de navigation vocale directement dans le site web que vous créez.',
      howEn: 'Define voice commands → Test speech → Inject In-App Voice Widget.',
      howFr: 'Définissez vos commandes vocales → Testez → Injectez.',
      tags: 'in-app voice assistant speech navigation widget',
      run: function () { safeCall(function () { window.UltraVoiceAssistant.open(); }); }
    },
    {
      id: 'omni-command-bar', cat: 'export', icon: '⌨️', essential: false,
      en: 'In-App Omni-Search Bar (Cmd+K)', fr: 'Barre Omni-Search (Cmd+K) Intégrée',
      descEn: 'Injects a Spotlight / Cmd+K quick-command search modal directly into your generated web app.',
      descFr: 'Injecte une palette de recherche rapide type Spotlight (Cmd+K) dans votre application.',
      howEn: 'Configure shortcuts & actions → Click Inject Omni-Search Bar.',
      howFr: 'Configurez vos raccourcis → Cliquez Injecter Omni-Search.',
      tags: 'omni search command bar cmd k spotlight modal widget',
      run: function () { safeCall(function () { window.UltraCommandBarStudio.open(); }); }
    }
  ];

  // ─── 6 "Build by Goal" Guided Workflow Recipes (EN / FR) ────────────────
  var RECIPES = [
    {
      id: 'recipe-store',
      icon: '🛒',
      color: '#f59e0b',
      en: 'Launch an Online Store',
      fr: 'Lancer une Boutique en Ligne',
      descEn: 'Generate store → Add 3D Checkout → Add Scarcity Clock → Optimize SEO',
      descFr: 'Générer boutique → Checkout 3D → Chrono Urgence → Optimiser SEO',
      steps: ['app-wizard', 'fintech-checkout', 'scarcity-countdown', 'seo-studio']
    },
    {
      id: 'recipe-saas',
      icon: '🚀',
      color: '#8b5cf6',
      en: 'SaaS Startup Launch Kit',
      fr: 'Kit Lancement SaaS Startup',
      descEn: 'Build via AI Agency → Add Stripe Paywall → Pitch Deck → Lighthouse Audit',
      descFr: 'Créer via Agence IA → Paywall Stripe → Pitch Deck → Audit Lighthouse',
      steps: ['ai-agency', 'paywall-sim', 'startup-pitch', 'lighthouse-auditor']
    },
    {
      id: 'recipe-game',
      icon: '🎮',
      color: '#10b981',
      en: 'Build a 3D / Web Game',
      fr: 'Créer un Jeu Web / 3D',
      descEn: 'Web Game Engine → Procedural Sound FX → Level & XP Rewards → Arcade Test',
      descFr: 'Moteur de Jeu → Effets Audio → Niveaux & XP → Test Arcade',
      steps: ['web-game-engine', 'audio-lab', 'gamification-xp', 'cosmic-odyssey']
    },
    {
      id: 'recipe-3d',
      icon: '🌌',
      color: '#06b6d4',
      en: '3D, Shaders & AR Showcase',
      fr: 'Vitrine 3D, Shaders & AR',
      descEn: '3D/4D Sculptor → Raymarching Shaders → Kinetic Headlines → 60FPS Video',
      descFr: 'Sculpteur 3D/4D → Shaders GPU → Titres Cinétiques → Vidéo 60FPS',
      steps: ['hyper3d-studio', 'shader-fx', 'kinetic-typo', 'screenflow-video']
    },
    {
      id: 'recipe-ship',
      icon: '🛡️',
      color: '#ef4444',
      en: 'Audit, Secure & Ship',
      fr: 'Auditer, Sécuriser & Déployer',
      descEn: 'Security Pentest → GDPR Cookies → WCAG Accessibility → 1-Click Cloud Deploy',
      descFr: 'Pentest Sécurité → Cookies RGPD → Accessibilité WCAG → Déploiement 1 Clic',
      steps: ['security-shield', 'cookie-consent', 'accessibility-studio', 'cloud-deploy']
    },
    {
      id: 'recipe-clone',
      icon: '✨',
      color: '#ec4899',
      en: 'Clone, Restyle & Remix',
      fr: 'Cloner, Relooker & Remixer',
      descEn: 'Web Cloner or Vision → Magic Styler → Visual Edit → Export ZIP / React',
      descFr: 'Cloneur Web ou Vision → Magic Styler → Édition Visuelle → Export ZIP / React',
      steps: ['web-cloner', 'magic-styler', 'visual-edit', 'export-center']
    }
  ];

  // ─── UI Controls KB (Every Topbar / Prompt / Editor / Preview / Chat Button) ───
  var UI_CONTROLS = [
    {
      id: 'tb-studios-hub', icon: '🗂️', area: 'topbar',
      en: 'Studios Hub (All 82 Tools in 8 Compartments)',
      fr: 'Studios Hub (Les 82 Outils en 8 Compartiments)',
      keywords: 'studios hub menu folders compartments all tools browse catalog',
      descEn: 'Opens the clean 8-compartment visual launcher with Essential/All toggle, search, Favorites, Recents, and 6 Build-by-Goal recipes.',
      descFr: 'Ouvre le lanceur visuel en 8 compartiments avec filtre Essentiel/Tous, recherche, Favoris, Récents et 6 recettes par objectif.',
      howEn: 'Click "🗂️ Studios Hub" in the top bar (or press Ctrl+K to search instantly).',
      howFr: 'Cliquez sur « 🗂️ Studios Hub » dans la barre du haut (ou Ctrl+K pour chercher).'
    },
    {
      id: 'tb-cmd-palette', icon: '🔍', area: 'topbar',
      en: 'Universal Command Palette (Ctrl+K)',
      fr: 'Palette de Commandes Universelle (Ctrl+K)',
      keywords: 'ctrl k search palette command find quick jump shortcut',
      descEn: 'Search across all 82 studio tools, 28 App Hub templates, 50 AI Agency apps (160+ items), and actions in milliseconds.',
      descFr: 'Recherche instantanée parmi les 82 outils, 28 apps du Hub, 50 apps de l\'Agence IA (160+ éléments) et actions rapides.',
      howEn: 'Press Ctrl+K (or Cmd+K on Mac) or click "🔍 Ctrl+K" in the top bar.',
      howFr: 'Appuyez sur Ctrl+K (ou Cmd+K) ou cliquez sur « 🔍 Ctrl+K » en haut.'
    },
    {
      id: 'btn-generate', icon: '✦', area: 'prompt',
      en: 'Generate App (AI / Smart Builder)',
      fr: 'Générer l\'Application (IA)',
      keywords: 'generate create build app prompt start',
      descEn: 'Generates a complete working HTML/CSS/JS app from your text description (works offline via smart templates or live via Gemini 2.5 Flash).',
      descFr: 'Génère une application HTML/CSS/JS complète depuis votre description (fonctionne hors-ligne ou avec Gemini 2.5 Flash).',
      howEn: 'Describe your app in the prompt box → Click "✦ Generate App".',
      howFr: 'Décrivez votre app dans le champ prompt → Cliquez « ✦ Générer l\'App ».'
    },
    {
      id: 'btn-quick-run', icon: '▶', area: 'prompt',
      en: 'Run & Update Preview (Ctrl+Enter)',
      fr: 'Exécuter & Actualiser l\'Aperçu (Ctrl+Entrée)',
      keywords: 'run update refresh preview execute render',
      descEn: 'Compiles your current HTML, CSS, and JavaScript code and refreshes the Live Preview immediately.',
      descFr: 'Compile votre code HTML, CSS et JavaScript actuel et rafraîchit immédiatement l\'aperçu en direct.',
      howEn: 'Click "▶ Run" or press Ctrl+Enter anytime.',
      howFr: 'Cliquez « ▶ Exécuter » ou appuyez sur Ctrl+Entrée.'
    },
    {
      id: 'btn-spark', icon: '💡', area: 'prompt',
      en: 'Spark Ideas (16 Instant Prompts)',
      fr: 'Idées d\'Apps (16 Prompts Instantanés)',
      keywords: 'spark ideas inspiration prompts examples starter',
      descEn: 'Dropdown with 16 curated app prompts (Space Shooter, Crypto Chart, Beatmaker, SaaS Dashboard, Kanban, Weather, etc.).',
      descFr: 'Menu de 16 idées prêtes à lancer (Jeu spatial, Crypto, Beatmaker, Dashboard SaaS, Kanban, Météo, etc.).',
      howEn: 'Click "💡 Spark Ideas" above the prompt box and pick any idea.',
      howFr: 'Cliquez « 💡 Idées » au-dessus du prompt et choisissez une idée.'
    },
    {
      id: 'btn-autofix', icon: '🔧', area: 'editor',
      en: 'Auto-Fix Code & Console Errors',
      fr: 'Auto-Fix Erreurs & Code',
      keywords: 'auto fix repair debug error console bug',
      descEn: 'Automatically detects and repairs HTML/CSS/JS syntax & runtime issues (works locally offline AND with Gemini 2.5 Flash when connected).',
      descFr: 'Détecte et répare automatiquement les erreurs HTML/CSS/JS (fonctionne en local hors-ligne ET avec Gemini 2.5 Flash).',
      howEn: 'Click "🔧 Auto-Fix" in the More menu or Console header.',
      howFr: 'Cliquez « 🔧 Auto-Fix » dans le menu Plus ou l\'en-tête Console.'
    },
    {
      id: 'btn-find-toggle', icon: '🔍', area: 'editor',
      en: 'Find & Replace Bar (Ctrl+F)',
      fr: 'Rechercher & Remplacer (Ctrl+F)',
      keywords: 'find replace search text code editor',
      descEn: 'Opens a sleek dark Find & Replace bar above the code editor to search and replace text across the active file.',
      descFr: 'Ouvre une barre sombre Rechercher & Remplacer au-dessus de l\'éditeur de code.',
      howEn: 'Click "🔍 Find" in the editor tab bar.',
      howFr: 'Cliquez « 🔍 » dans la barre d\'onglets de l\'éditeur.'
    },
    {
      id: 'btn-style-toggle', icon: '🎨', area: 'editor',
      en: 'Quick Theme & Color Switcher',
      fr: 'Sélecteur Rapide de Couleurs',
      descEn: 'Opens quick background & accent color swatches to tint the active preview live.',
      descFr: 'Ouvre des palettes rapides de couleur de fond et d\'accent pour teinter l\'aperçu en direct.',
      keywords: 'quick theme color swatch accent background picker style',
      howEn: 'Click "🎨 Style" in the editor tab bar.',
      howFr: 'Cliquez « 🎨 Style » dans la barre d\'onglets de l\'éditeur.'
    },
    {
      id: 'btn-sim-iphone', icon: '📱', area: 'preview',
      en: 'Device Simulator (iPhone 16 / MacBook / 100%)',
      fr: 'Simulateur d\'Appareils (iPhone 16 / MacBook / 100%)',
      keywords: 'iphone macbook desktop device simulator mobile responsive preview',
      descEn: 'Switches the Live Preview between iPhone 16 Pro hardware frame, MacBook Pro window, fluid 100% desktop, or Dual split preview.',
      descFr: 'Bascule l\'aperçu entre cadre iPhone 16 Pro, MacBook Pro, écran 100% ou double aperçu Mobile+Desktop.',
      howEn: 'Click 📱 iPhone 16, 💻 MacBook, 🖥️ 100%, or ⊞ Dual above the preview.',
      howFr: 'Cliquez 📱 iPhone 16, 💻 MacBook, 🖥️ 100% ou ⊞ Dual au-dessus de l\'aperçu.'
    },
    {
      id: 'chat-section', icon: '💬', area: 'chat',
      en: 'AI Code Copilot (Live Chat)',
      fr: 'Copilote Code IA (Chat en Direct)',
      keywords: 'live chat copilot modify code dark mode responsive localstorage',
      descEn: 'Live code modification chat below the preview — now works offline too (try "Add dark mode toggle", "Make it responsive", "Add local storage saving", "Add search filter", "Add animations")!',
      descFr: 'Chat de modification de code sous l\'aperçu — fonctionne désormais aussi hors-ligne (ex: « Ajouter mode sombre », « Rendre responsive », « Sauvegarde locale », « Ajouter filtre ») !',
      howEn: 'Type a modification request in the bottom-right chat box and press Enter.',
      howFr: 'Tapez une demande de modification dans le chat en bas à droite puis Entrée.'
    },
    {
      id: 'tb-export-btn', icon: '💾', area: 'topbar',
      en: 'Export App (HTML / ZIP / PWA / React / Gist)',
      fr: 'Exporter l\'App (HTML / ZIP / PWA / React / Gist)',
      keywords: 'export download save html zip pwa react gist',
      descEn: 'Opens the Export modal to download your app as standalone HTML, multi-file ZIP, installable PWA, React JSX, or shareable URL.',
      descFr: 'Ouvre la fenêtre d\'Export pour télécharger en HTML, ZIP, PWA installable, React JSX ou lien de partage.',
      howEn: 'Click "💾 Export" in the top bar.',
      howFr: 'Cliquez « 💾 Export » dans la barre supérieure.'
    },
    {
      id: 'tb-projects-btn', icon: '📁', area: 'topbar',
      en: 'My Projects & Version History',
      fr: 'Mes Projets & Historique',
      keywords: 'projects save load history versions backup',
      descEn: 'Manage saved local projects and restore previous versions from automatic history snapshots.',
      descFr: 'Gérez vos projets sauvegardés localement et restaurez vos versions précédentes.',
      howEn: 'Click "📁 Projects" in the top bar.',
      howFr: 'Cliquez « 📁 Projets » dans la barre supérieure.'
    },
    {
      id: 'tb-settings-btn', icon: '⚙️', area: 'topbar',
      en: 'Settings & Gemini 2.5 Flash API Key',
      fr: 'Paramètres & Clé API Gemini 2.5 Flash',
      keywords: 'settings api key gemini model demo mode config',
      descEn: 'Configure your optional free Gemini 2.5 Flash API key or switch between Demo Mode and Live Gemini API.',
      descFr: 'Configurez votre clé API Gemini 2.5 Flash (gratuite) ou basculez entre Mode Démo et API Live.',
      howEn: 'Click "⚙️" in the top bar.',
      howFr: 'Cliquez « ⚙️ » dans la barre supérieure.'
    },
    {
      id: 'btn-lang', icon: '🌐', area: 'topbar',
      en: 'Language Switcher (EN / FR)',
      fr: 'Sélecteur de Langue (EN / FR)',
      keywords: 'language langue english french en fr switch translate',
      descEn: 'Instantly switches the entire Studio ULTRA interface, Studios Hub, Guide Bot, and Palette between English and French.',
      descFr: 'Bascule instantanément toute l\'interface Studio ULTRA, le Hub, le Guide IA et la Palette entre Anglais et Français.',
      howEn: 'Click "🌐 EN / FR" on the far right of the top bar.',
      howFr: 'Cliquez « 🌐 EN / FR » tout à droite de la barre supérieure.'
    }
  ];

  var CAT_BY_ID = Object.create(null);
  CATEGORIES.forEach(function (c) { CAT_BY_ID[c.id] = c; });

  var TOOL_BY_ID = Object.create(null);
  TOOLS.forEach(function (t) { TOOL_BY_ID[t.id] = t; });

  window.ULTRA_CATALOG = {
    version: '3.0',
    categories: CATEGORIES,
    catById: CAT_BY_ID,
    tools: TOOLS,
    toolById: TOOL_BY_ID,
    recipes: RECIPES,
    uiControls: UI_CONTROLS,
    getCategory: function (id) { return CAT_BY_ID[id] || null; },
    getTool: function (id) { return TOOL_BY_ID[id] || null; },
    getByCategory: function (catId, onlyEssential) {
      return TOOLS.filter(function (t) {
        return t.cat === catId && (!onlyEssential || t.essential);
      });
    },
    getEssential: function () {
      return TOOLS.filter(function (t) { return t.essential; });
    },
    launchTool: function (toolId) {
      var tool = TOOL_BY_ID[toolId];
      if (!tool || typeof tool.run !== 'function') return false;
      // Record in recents
      try {
        var rec = JSON.parse(localStorage.getItem('ultra_recent_tools_v3') || '[]');
        if (!Array.isArray(rec)) rec = [];
        rec = [toolId].concat(rec.filter(function (x) { return x !== toolId; })).slice(0, 12);
        localStorage.setItem('ultra_recent_tools_v3', JSON.stringify(rec));
      } catch (e) {}
      tool.run();
      return true;
    }
  };
})(window);
