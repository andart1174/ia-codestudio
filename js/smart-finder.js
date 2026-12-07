/**
 * IA Code Studio — Instant Smart Studio Finder + Universal Ctrl+K Palette + Resume Strip
 * 100% Local · 0ms · $0 API Cost · Strict Bilingual EN / FR
 * Indexes 150+ REAL verified destinations across the entire IA Code Studio ecosystem:
 *  - Studio Pro v4.0 (Flagship Monaco AI IDE + 10 compartments)
 *  - Studio ULTRA v3.0 (Visual App Builder + 8 compartments + 28 Ready-to-Edit Apps)
 *  - All 44 Ad-Genius AI Pro Commercial Ad Studios + Clock Ultra 3D + Widget Studio
 *  - All 6 3D & WebGL Visual Studios (incl. Cyber Creative Studio: 3D Video, AI Robots & Music Beat Maker)
 *  - All 9 3D Marketing Lab Generators + 3 Live 60FPS WebGL Demos
 *  - All 10+ Free Offline Developer Tools & OmniConvert Pro + 10 Starter App Hub ZIPs
 *  - All 21 Arcade Showcase Games (Cyber Arcade 9 3D/AR + Retro 80s 12 Classics)
 */
(function (window, document) {
  'use strict';

  const RECENTS_KEY = 'ia_portal_recents_v1';

  const CATALOG = [
    // =========================================================================
    // 1. FLAGSHIP AI IDEs & WORKSPACES (20 items)
    // =========================================================================
    {
      id: 'ide-studio-pro', cat: 'ide', alsoCat: 'apps', featured: true, icon: '🏛️',
      en: 'IA Architecte Studio Pro v4.0 (Monaco AI IDE · 323 Modules)',
      fr: 'IA Architecte Studio Pro v4.0 (IDE Monaco IA · 323 Modules)',
      descEn: 'Flagship Monaco browser IDE with 323 modules in 10 compartments, Live Preview, AI Guide Bot v4.0, Security & clean HTML/ZIP export.',
      descFr: 'IDE navigateur Monaco principal avec 323 modules en 10 compartiments, Aperçu Live, Guide IA v4.0 et export HTML/ZIP propre.',
      tags: 'ide studio pro v4 monaco code editor html css js 323 modules build web app developer flagship',
      url: '/ia-architecte-app/index.html',
      ideUrl: '/ia-architecte-app/index.html'
    },
    {
      id: 'ide-studio-ultra', cat: 'ide', alsoCat: 'apps', featured: true, isNew: true, icon: '⚡',
      en: 'IA Architecte Studio ULTRA v3.0 (84 Tools · 78 Ready Apps)',
      fr: 'IA Architecte Studio ULTRA v3.0 (84 Outils · 78 Apps Prêtes)',
      descEn: 'Visual multi-screen AI app builder with 8 compartments, 4-Agent AI Agency (50 apps), App Hub (28 apps), Gemini 2.5 Flash & AI Guide Bot.',
      descFr: 'Constructeur visuel multi-écrans avec 8 compartiments, Agence IA 4 agents (50 apps), Hub d’Apps (28 apps) et Guide IA.',
      tags: 'ide studio ultra v3 visual builder no code 84 tools 78 apps agency wizard multi screen gemini app builder',
      url: '/ia-architecte-studio-ultra/index.html',
      ideUrl: '/ia-architecte-studio-ultra/index.html'
    },
    {
      id: 'pro-comp-ai', cat: 'ide', icon: '🤖',
      en: 'Studio Pro — AI Agents & Code Generators',
      fr: 'Studio Pro — Agents IA & Générateurs de Code',
      descEn: 'Prompt-to-code generator, AI Debugger, Code Explainer, Refactoring & Smart Enhancer inside Studio Pro v4.0.',
      descFr: 'Générateur prompt-vers-code, débogueur IA, explicateur et refactorisation dans Studio Pro v4.0.',
      tags: 'studio pro ai agent code generator refactor debug explain prompt',
      url: '/ia-architecte-app/index.html'
    },
    {
      id: 'pro-comp-games', cat: 'ide', alsoCat: 'media', icon: '🎮',
      en: 'Studio Pro — Game Dev & Physics Engine Tools',
      fr: 'Studio Pro — Création de Jeux & Moteur Physique',
      descEn: '2D/3D browser game builders, canvas physics, sprite editors & game loops inside Studio Pro v4.0.',
      descFr: 'Outils de création de jeux 2D/3D, physique canvas et éditeurs de sprites dans Studio Pro v4.0.',
      tags: 'studio pro game dev create game physics canvas sprite 2d 3d',
      url: '/ia-architecte-app/index.html'
    },
    {
      id: 'pro-comp-security', cat: 'ide', icon: '🛡️',
      en: 'Studio Pro — Security, Audit & QA Tools',
      fr: 'Studio Pro — Sécurité, Audit & Qualité',
      descEn: 'Code Health monitor, XSS/OWASP scanner, accessibility & performance audits inside Studio Pro v4.0.',
      descFr: 'Moniteur Code Health, scanner OWASP/XSS et audits de performance dans Studio Pro v4.0.',
      tags: 'studio pro security audit qa health owasp xss wcag performance',
      url: '/ia-architecte-app/index.html'
    },
    {
      id: 'pro-comp-visualfx', cat: 'ide', alsoCat: '3d', icon: '✨',
      en: 'Studio Pro — Visual Effects, Shaders & 3D Lab',
      fr: 'Studio Pro — Effets Visuels, Shaders & Labo 3D',
      descEn: 'Particle systems, GLSL shaders, glassmorphism, animations and futuristic VFX modules in Studio Pro v4.0.',
      descFr: 'Particules, shaders GLSL, glassmorphisme et animations visuelles dans Studio Pro v4.0.',
      tags: 'studio pro visual fx shaders particles glsl animation neon glassmorphism',
      url: '/ia-architecte-app/index.html'
    },
    {
      id: 'pro-comp-design', cat: 'ide', icon: '🎨',
      en: 'Studio Pro — UI Design, Themes & Layout Builders',
      fr: 'Studio Pro — Design UI, Thèmes & Mises en Page',
      descEn: 'Gradient labs, CSS Flexbox/Grid architects, typography systems and design tokens inside Studio Pro v4.0.',
      descFr: 'Laboratoires de dégradés, grilles CSS, typographie et thèmes dans Studio Pro v4.0.',
      tags: 'studio pro design ui theme gradient css grid flexbox typography layout',
      url: '/ia-architecte-app/index.html'
    },
    {
      id: 'pro-comp-templates', cat: 'ide', alsoCat: 'apps', icon: '📦',
      en: 'Studio Pro — Ready-Made Components & SaaS UI',
      fr: 'Studio Pro — Composants Prêts & Interfaces SaaS',
      descEn: 'Instant hero sections, navbars, pricing tables, dashboards, modals and auth forms inside Studio Pro v4.0.',
      descFr: 'Sections héro, barres de navigation, grilles tarifaires et dashboards prêts à l’emploi.',
      tags: 'studio pro ready made components hero pricing navbar dashboard modal form saas',
      url: '/ia-architecte-app/index.html'
    },
    {
      id: 'pro-comp-backend', cat: 'ide', icon: '🔌',
      en: 'Studio Pro — API, Data & Backend Simulators',
      fr: 'Studio Pro — API, Données & Simulateurs Backend',
      descEn: 'REST/GraphQL mock designers, JSON schema builders and local database tools inside Studio Pro v4.0.',
      descFr: 'Concepteurs d’API REST/GraphQL, schémas JSON et outils de données locales.',
      tags: 'studio pro api rest graphql backend json schema database mock',
      url: '/ia-architecte-app/index.html'
    },
    {
      id: 'pro-comp-devops', cat: 'ide', icon: '🚀',
      en: 'Studio Pro — Export, Deploy & DevOps Suite',
      fr: 'Studio Pro — Export, Déploiement & DevOps',
      descEn: '1-click standalone HTML, clean ZIP bundles, PWA manifest and live deploy helpers in Studio Pro v4.0.',
      descFr: 'Export HTML autonome, archives ZIP propres, PWA et outils de déploiement.',
      tags: 'studio pro export deploy zip html pwa devops publish',
      url: '/ia-architecte-app/index.html'
    },
    {
      id: 'pro-overview', cat: 'ide', icon: '📘',
      en: 'IA Architecte Studio Pro — Feature Overview Page',
      fr: 'IA Architecte Studio Pro — Présentation Complète',
      descEn: 'Detailed tour of Studio Pro capabilities, live screenshots, benchmarks and workflow examples.',
      descFr: 'Présentation détaillée des capacités de Studio Pro, captures et exemples de workflows.',
      tags: 'studio pro overview features tour guide documentation',
      url: '/ia-architecte-studio-pro/index.html'
    },
    {
      id: 'ultra-agency', cat: 'ide', alsoCat: 'apps', isNew: true, icon: '🏢',
      en: 'AI Virtual Software Agency (4 Agents · 50 Production Apps)',
      fr: 'Agence Logicielle IA Virtuelle (4 Agents · 50 Apps Pro)',
      descEn: 'Autonomous 4-agent team (Architect, UX, Engineer, QA) with 50 real production web apps inside Studio ULTRA v3.0.',
      descFr: 'Équipe autonome de 4 agents IA (Architecte, UX, Ingénieur, QA) avec 50 applications pro dans Studio ULTRA v3.0.',
      tags: 'ai agency 4 agents 50 apps autonomous team architect studio ultra v3 blueprint',
      url: '/ia-architecte-studio-ultra/index.html'
    },
    {
      id: 'ultra-wizard', cat: 'ide', icon: '🧙‍♂️',
      en: 'No-Code Visual App Wizard (4-Step Builder)',
      fr: 'Assistant App Visuel No-Code (4 Étapes)',
      descEn: 'Build a CRM, E-Commerce store, SaaS Dashboard, Kanban, Booking or Finance app in 4 visual steps without coding.',
      descFr: 'Créez un CRM, e-commerce, SaaS, Kanban, réservation ou budget en 4 étapes sans coder.',
      tags: 'no code wizard visual builder crm saas booking ecommerce finance studio ultra',
      url: '/ia-architecte-studio-ultra/index.html'
    },
    {
      id: 'ultra-vision', cat: 'ide', icon: '📸',
      en: 'Vision-to-App (Screenshot & Sketch to Code)',
      fr: 'Vision-to-App (Capture & Croquis vers Code)',
      descEn: 'Upload a UI screenshot or paper wireframe sketch and convert it into clean editable HTML/CSS/JS in Studio ULTRA.',
      descFr: 'Importez une capture d’écran ou un croquis papier pour le convertir en application HTML/CSS/JS.',
      tags: 'vision screenshot image sketch wireframe to code ui convert studio ultra',
      url: '/ia-architecte-studio-ultra/index.html'
    },
    {
      id: 'ultra-cloner', cat: 'ide', icon: '🌐',
      en: 'Web Cloner & URL Ingestor (Remix Any Page)',
      fr: 'Cloneur Web & Ingesteur URL',
      descEn: 'Ingest any live URL or raw HTML snippet into a clean, 100% editable Studio ULTRA project.',
      descFr: 'Importez n’importe quelle URL ou code HTML brut dans un projet Studio ULTRA 100% modifiable.',
      tags: 'web cloner clone website url copy html remix studio ultra',
      url: '/ia-architecte-studio-ultra/index.html'
    },
    {
      id: 'ultra-surgical', cat: 'ide', icon: '🎯',
      en: 'Surgical AI Component Refactor & QA Bot',
      fr: 'Surgical AI & Robot QA Autonome',
      descEn: 'Click any component in the preview to refactor it with AI, then run autonomous QA & Chaos Monkey stress tests.',
      descFr: 'Cliquez sur un composant pour le refactoriser par IA et lancez le QA Bot + Chaos Monkey.',
      tags: 'surgical ai refactor qa bot chaos monkey test audit studio ultra',
      url: '/ia-architecte-studio-ultra/index.html'
    },
    {
      id: 'ultra-paywall', cat: 'ide', alsoCat: 'ads', icon: '💳',
      en: 'Micro-SaaS, Stripe Paywall & Zero-Backend Cloud',
      fr: 'Micro-SaaS, Paywall Stripe & Mock Cloud',
      descEn: 'Inject Stripe checkout simulation, Supabase auth templates, webhooks and LocalStorage CRUD tables in 1 click.',
      descFr: 'Injectez un paiement Stripe simulé, Supabase, webhooks et tables CRUD en 1 clic.',
      tags: 'stripe paywall micro saas supabase firebase backend crud webhook monetization studio ultra',
      url: '/ia-architecte-studio-ultra/index.html'
    },
    {
      id: 'ultra-security', cat: 'ide', icon: '🔐',
      en: 'OWASP Security Shield, GDPR Cookies & WCAG Audit',
      fr: 'Bouclier Sécurité OWASP, RGPD & Audit WCAG',
      descEn: 'Run client-side security scans, inject GDPR cookie banners, check Lighthouse scores & WCAG accessibility.',
      descFr: 'Lancez un audit sécurité OWASP, ajoutez une bannière cookies RGPD et vérifiez Lighthouse/WCAG.',
      tags: 'security owasp gdpr rgpd cookie banner wcag accessibility lighthouse audit studio ultra',
      url: '/ia-architecte-studio-ultra/index.html'
    },
    {
      id: 'ultra-spatial', cat: 'ide', alsoCat: '3d', icon: '🛰️',
      en: 'Studio ULTRA 3D Spatial, AR/XR & Global Satellite',
      fr: 'Studio ULTRA Spatial 3D, AR/XR & Satellite Globe',
      descEn: 'Inject Three.js 3D backgrounds, Holo AI Avatars, Webcam XR gestures & 3D Earth satellite decks into any app.',
      descFr: 'Injectez des fonds Three.js 3D, Avatars Holo, gestes XR et globe terrestre 3D dans vos apps.',
      tags: 'spatial 3d ar xr holo avatar satellite globe threejs studio ultra',
      url: '/ia-architecte-studio-ultra/index.html'
    },
    {
      id: 'ultra-devops', cat: 'ide', icon: '📦',
      en: '1-Click Cloud Deploy, PWA, Chrome Ext & React Export',
      fr: 'Déploiement Cloud, PWA, Extension Chrome & Export React',
      descEn: 'Bundle your app as standalone HTML, installable PWA ZIP, Chrome Manifest V3 extension, React or Android Capacitor.',
      descFr: 'Exportez votre app en HTML autonome, PWA, extension Chrome V3, React ou projet Android.',
      tags: 'deploy pwa chrome extension mobile android capacitor react zip export studio ultra',
      url: '/ia-architecte-studio-ultra/index.html'
    },

    // =========================================================================
    // 2. ALL 44 AD-GENIUS AI PRO COMMERCIAL AD STUDIOS + CLOCK ULTRA + WIDGETS (46 items)
    // =========================================================================
    {
      id: 'ad-hub-main', cat: 'ads', featured: true, isNew: true, icon: '📣',
      en: 'Ad-Genius AI Pro — All 44 Commercial Ad Studios',
      fr: 'Ad-Genius AI Pro — Les 44 Studios Pub Commerciaux',
      descEn: 'Complete interactive ad suite with 44 commercial builders, Free Edit Code in IDE & 1-Click 6-Format Campaign Kit ZIP.',
      descFr: 'Suite publicitaire complète avec 44 studios commerciaux, édition IDE gratuite et Kit Campagne 6 Formats ZIP.',
      tags: 'ad genius ai pro 44 studios advertising marketing pub publicite commercial banner reels ugc fooh',
      url: '/ad-genius-ai/index.html',
      ideUrl: '/ad-genius-ai/index.html'
    },
    {
      id: 'ad-clock-ultra', cat: 'ads', alsoCat: '3d', featured: true, isNew: true, icon: '🕒',
      en: 'Clock Ultra 3D — Billboard TV & QR Ad Engine',
      fr: 'Clock Ultra 3D — Pub Billboard TV & QR',
      descEn: 'Luxury 3D WebGL watch & digital signage billboard with QR CTAs, Happy Hour time-slot offers, 3D Link-in-Bio & 60 FPS video export.',
      descFr: 'Horloge 3D WebGL & panneau pub TV avec QR code, offres Happy Hour par heure, Link-in-Bio 3D et export vidéo WebM.',
      tags: 'clock horloge watch billboard tv signage pub promo qr happy hour restaurant countdown 3d luxury social link in bio video webm ad studio',
      url: '/studio-3d-4d-pro/index.html?tool=clock-ultra&preset=luxury',
      ideUrl: '/studio-3d-4d-pro/index.html?tool=clock-ultra&preset=luxury&edit=1'
    },
    {
      id: 'ad-chat-ugc', cat: 'ads', isNew: true, icon: '📱',
      en: 'Fake Chat / iMessage & iOS Notification UGC Ad',
      fr: 'Pub UGC Fake Chat / iMessage & Notif iOS',
      descEn: 'Animated iMessage, WhatsApp & iOS lockscreen notification video ads with WebM & HTML5 export.',
      descFr: 'Pubs vidéo UGC animées style iMessage, WhatsApp & écran verrouillé iOS (WebM + HTML5).',
      tags: 'imessage whatsapp fake chat sms notification ios lockscreen ugc tiktok reels video ad pub viral',
      url: '/ad-genius-ai/index.html?studio=chat-ugc-ad', ideUrl: '/ad-genius-ai/index.html?studio=chat-ugc-ad&edit=1'
    },
    {
      id: 'ad-mystery-box', cat: 'ads', isNew: true, icon: '🎁',
      en: '3D Mystery Box / Tap-to-Unbox Promo Ad',
      fr: 'Boîte Mystère 3D (Tap-to-Unbox Promo)',
      descEn: 'Interactive 3-tap glowing 3D gift box with confetti explosion, secret promo code & WebM video.',
      descFr: 'Boîte cadeau 3D interactive en 3 clics avec confettis, code promo secret et vidéo WebM.',
      tags: 'mystery box gift unbox gamified promo coupon confetti 3d ad pub ecommerce',
      url: '/ad-genius-ai/index.html?studio=mystery-box-3d', ideUrl: '/ad-genius-ai/index.html?studio=mystery-box-3d&edit=1'
    },
    {
      id: 'ad-shoppable-hotspot', cat: 'ads', isNew: true, icon: '🛍️',
      en: 'Shoppable Hotspot Image Ad',
      fr: 'Image Pub Shoppable Hotspots',
      descEn: 'Click anywhere on any lookbook or room photo to place pulsing shoppable product pins & cards.',
      descFr: 'Cliquez sur une photo pour poser des pastilles produits interactives avec prix et lien d’achat.',
      tags: 'shoppable hotspot tag pin lookbook fashion interior furniture ecommerce photo ad pub',
      url: '/ad-genius-ai/index.html?studio=shoppable-hotspot', ideUrl: '/ad-genius-ai/index.html?studio=shoppable-hotspot&edit=1'
    },
    {
      id: 'ad-review-wall', cat: 'ads', isNew: true, icon: '⭐',
      en: '5-Star Google / Trustpilot Review Proof Wall',
      fr: 'Mur d’Avis 5★ Google / Trustpilot (SEO)',
      descEn: 'Animated 5-star review carousel, grid & trust badge with automatic JSON-LD SEO schema.',
      descFr: 'Carrousel, grille et badge d’avis 5★ Google/Trustpilot avec schéma SEO JSON-LD automatique.',
      tags: 'review reviews google trustpilot 5 star testimonial social proof seo json-ld widget ad pub',
      url: '/ad-genius-ai/index.html?studio=review-proof-wall', ideUrl: '/ad-genius-ai/index.html?studio=review-proof-wall&edit=1'
    },
    {
      id: 'ad-quiz-funnel', cat: 'ads', isNew: true, icon: '🧠',
      en: 'Interactive 3-Step Product Quiz Funnel Ad',
      fr: 'Quiz Produit 3 Étapes (Funnel Leads)',
      descEn: '3-question interactive quiz funnel unlocking personalized promo codes & pre-filled WhatsApp leads.',
      descFr: 'Quiz interactif 3 questions avec offre sur mesure, code promo et profil envoyé sur WhatsApp.',
      tags: 'quiz funnel interactive lead magnet recommendation survey whatsapp ad pub marketing',
      url: '/ad-genius-ai/index.html?studio=quiz-funnel-ad', ideUrl: '/ad-genius-ai/index.html?studio=quiz-funnel-ad&edit=1'
    },
    {
      id: 'ad-hormozi-video', cat: 'ads', isNew: true, icon: '🔥',
      en: 'Hormozi Split-Screen Hook & Captions 9:16 Video',
      fr: 'Pub Vidéo Hormozi Split-Screen 9:16',
      descEn: 'Viral Problem vs Solution split-screen 9:16 video with word-by-word bold captions & WebM export.',
      descFr: 'Vidéo virale 9:16 Problème vs Solution avec sous-titres animés mot-à-mot et export WebM.',
      tags: 'hormozi captions subtitles split screen tiktok reels shorts video hook viral 9:16 ad pub',
      url: '/ad-genius-ai/index.html?studio=hormozi-video-ad', ideUrl: '/ad-genius-ai/index.html?studio=hormozi-video-ad&edit=1'
    },
    {
      id: 'ad-realty-auto', cat: 'ads', isNew: true, icon: '🏠',
      en: 'Real Estate & Auto Showcase + Monthly Payment Calc',
      fr: 'Vitrine Immo & Auto + Calculateur Mensualité',
      descEn: 'Interactive property & dealership listing card with live mortgage/loan calculator, WhatsApp & QR.',
      descFr: 'Fiche interactive immobilier ou auto avec simulateur de mensualité, visite WhatsApp et QR code.',
      tags: 'real estate immobilier auto car dealer mortgage loan monthly payment qr whatsapp listing ad pub',
      url: '/ad-genius-ai/index.html?studio=realty-auto-card', ideUrl: '/ad-genius-ai/index.html?studio=realty-auto-card&edit=1'
    },
    {
      id: 'ad-fooh-billboard', cat: 'ads', alsoCat: '3d', featured: true, isNew: true, icon: '🏙️',
      en: '3D FOOH Times Square & Anamorphic Billboard Studio',
      fr: 'Billboard 3D FOOH Times Square & Cyber Tokyo',
      descEn: 'Real-time Three.js Fake Out-Of-Home 3D city billboards with handheld camera shake & 9:16 WebM export.',
      descFr: 'Panneaux géants 3D WebGL FOOH Times Square, Cyber Tokyo & Sky Orb avec caméra réaliste et WebM 9:16.',
      tags: 'fooh 3d billboard times square tokyo anamorphic cgi viral tiktok reels webm threejs pub ad',
      url: '/ad-genius-ai/index.html?studio=fooh-3d-billboard', ideUrl: '/ad-genius-ai/index.html?studio=fooh-3d-billboard&edit=1'
    },
    {
      id: 'ad-us-vs-them', cat: 'ads', featured: true, isNew: true, icon: '⚔️',
      en: 'Us vs. Them Animated Comparison Battle Ad',
      fr: 'Pub Comparatif Animé "Us vs. Them"',
      descEn: 'Animated checkmarks vs crosses DTC & SaaS comparison ad — 9:16/4:5 WebM video + embeddable HTML5.',
      descFr: 'Tableau comparatif animé Nous vs Concurrents en vidéo 9:16/4:5 WebM et widget HTML5.',
      tags: 'us vs them comparison battle ad meta tiktok ecommerce dtc saas checkmark table webm html pub',
      url: '/ad-genius-ai/index.html?studio=us-vs-them-ad', ideUrl: '/ad-genius-ai/index.html?studio=us-vs-them-ad&edit=1'
    },
    {
      id: 'ad-podcast-reaction', cat: 'ads', alsoCat: 'media', isNew: true, icon: '🎙️',
      en: '1-Star Review Challenger & Viral Podcast Wave UGC',
      fr: 'Avis 1★ Challenger & Podcast Audio Wave UGC',
      descEn: 'Skeptical 1-star comment reply sticker & live mic audio-wave podcast clips with bold captions & WebM.',
      descFr: 'Sticker réponse avis 1★ et onde audio podcast (micro local) avec sous-titres animés et WebM 9:16.',
      tags: '1 star review reaction podcast waveform ugc viral tiktok comment sticker audio mic webm pub ad',
      url: '/ad-genius-ai/index.html?studio=podcast-reaction-ad', ideUrl: '/ad-genius-ai/index.html?studio=podcast-reaction-ad&edit=1'
    },
    {
      id: 'ad-peel-reveal', cat: 'ads', alsoCat: '3d', isNew: true, icon: '📄',
      en: '3D Interactive Page-Peel Sticker & Coupon Reveal Ad',
      fr: 'Sticker 3D "Page-Peel" à Décoller (Coupon Secret)',
      descEn: 'Drag-to-peel 3D curled corner sticker revealing secret promo codes — interactive HTML5 + auto-peel WebM.',
      descFr: 'Coin 3D à décoller au doigt ou à la souris pour révéler un code promo secret — HTML5 + WebM.',
      tags: 'page peel corner sticker reveal 3d coupon promo interactive gamification pub ad webm',
      url: '/ad-genius-ai/index.html?studio=peel-reveal-ad', ideUrl: '/ad-genius-ai/index.html?studio=peel-reveal-ad&edit=1'
    },
    {
      id: 'ad-swipe-stories', cat: 'ads', isNew: true, icon: '📱',
      en: 'Shoppable Instagram Stories Bar & Tinder Swipe Deck',
      fr: 'Barre Stories Shoppable & Swipe-to-Shop Tinder',
      descEn: 'Clickable Instagram Story circles bar + Tinder-style swipe card deck unlocking a VIP promo code.',
      descFr: 'Barre de Stories façon Instagram + deck de cartes produits à swiper façon Tinder avec code VIP.',
      tags: 'shoppable stories instagram bar tinder swipe deck shopify ecommerce widget pub ad',
      url: '/ad-genius-ai/index.html?studio=swipe-stories-ad', ideUrl: '/ad-genius-ai/index.html?studio=swipe-stories-ad&edit=1'
    },
    {
      id: 'ad-video-bubble', cat: 'ads', featured: true, isNew: true, icon: '🎥',
      en: 'Floating Video Bubble Widget (VideoAsk Alternative)',
      fr: 'Bulle Vidéo Flottante (Alternative VideoAsk)',
      descEn: 'Corner interactive founder video greeting with local 5s webcam capture & clickable offer/WhatsApp paths.',
      descFr: 'Bulle vidéo fondateur flottante avec webcam locale 5s et boutons interactifs offre / WhatsApp.',
      tags: 'video bubble videoask tolstoy floating video widget webcam greeting whatsapp lead html pub',
      url: '/ad-genius-ai/index.html?studio=video-bubble-widget', ideUrl: '/ad-genius-ai/index.html?studio=video-bubble-widget&edit=1'
    },
    {
      id: 'ad-bundle-upsell', cat: 'ads', isNew: true, icon: '📦',
      en: 'Tiered Bundle & Free-Shipping Progress Upsell Bar',
      fr: 'Sélecteur Pack Bundle & Barre Livraison Gratuite',
      descEn: 'Buy 1 / Buy 2 (-20%) / Buy 3 (-35% + Gift) selector with live Free Shipping bar & WhatsApp cart.',
      descFr: 'Sélecteur 1× / 2× (-20%) / 3× (-35% + Cadeau) avec barre livraison gratuite et commande WhatsApp.',
      tags: 'bundle upsell kaching free shipping progress bar aov cart ecommerce shopify pub widget',
      url: '/ad-genius-ai/index.html?studio=bundle-upsell-ad', ideUrl: '/ad-genius-ai/index.html?studio=bundle-upsell-ad&edit=1'
    },
    {
      id: 'ad-live-sales-toast', cat: 'ads', isNew: true, icon: '🔔',
      en: 'Live Sales & Geo Social Proof Toast Engine (Fomo)',
      fr: 'Notifications Ventes Live & Visiteurs (Fomo)',
      descEn: '5 luxury recent-order popup themes & live viewer pill packaged in a tiny zero-fee <script> tag.',
      descFr: '5 thèmes premium de notifications d’achats récents et compteur visiteurs en 1 script ultra-léger.',
      tags: 'fomo live sales toast social proof notification recent order popup script ecommerce widget',
      url: '/ad-genius-ai/index.html?studio=live-sales-toast', ideUrl: '/ad-genius-ai/index.html?studio=live-sales-toast&edit=1'
    },
    {
      id: 'ad-email-promo', cat: 'ads', isNew: true, icon: '📧',
      en: 'Email-Safe Promo Banner & Executive Signature Studio',
      fr: 'Bannière Email-Safe & Signature Pro (Gmail / Outlook)',
      descEn: 'Inline-CSS table HTML coupon banners & interactive email signatures compatible with Gmail, Outlook & Klaviyo.',
      descFr: 'Bannières promo avec coupon et signatures email 100% compatibles Gmail, Outlook, Apple Mail et Klaviyo.',
      tags: 'email newsletter banner promo coupon signature gmail outlook klaviyo mailchimp html table',
      url: '/ad-genius-ai/index.html?studio=email-promo-studio', ideUrl: '/ad-genius-ai/index.html?studio=email-promo-studio&edit=1'
    },
    {
      id: 'ad-social-carousel', cat: 'ads', isNew: true, icon: '🎠',
      en: 'LinkedIn & Instagram 6-Slide Carousel Ad Studio',
      fr: 'Studio Carrousel 6 Slides LinkedIn & Instagram',
      descEn: 'Auto-generate 6-slide viral carousels — export 1080×1350 HD PNG ZIP or Print-to-PDF deck.',
      descFr: 'Générez des carrousels viraux 6 slides — export ZIP PNG HD 1080×1350 et PDF LinkedIn.',
      tags: 'linkedin carousel instagram slides deck pdf png zip swipe social media ad pub generator',
      url: '/ad-genius-ai/index.html?studio=social-carousel-ad', ideUrl: '/ad-genius-ai/index.html?studio=social-carousel-ad&edit=1'
    },
    {
      id: 'ad-flash-sale', cat: 'ads', icon: '⏳',
      en: 'Flash Sale & FOMO Banner Studio',
      fr: 'Studio Promo Flash & FOMO',
      descEn: 'Countdown urgency bar, live stock meter, promo code copy button & social-proof popups.',
      descFr: 'Barre chrono d’urgence, jauge de stock, copie de code promo et preuves sociales live.',
      tags: 'flash sale fomo countdown timer promo discount coupon ecommerce pub ad banner urgency popup',
      url: '/ad-genius-ai/index.html?studio=flash-sale', ideUrl: '/ad-genius-ai/index.html?studio=flash-sale&edit=1'
    },
    {
      id: 'ad-before-after', cat: 'ads', icon: '⚖️',
      en: 'Before / After Interactive Slider Ad',
      fr: 'Pub Slider Avant / Après Interactif',
      descEn: 'Drag-to-reveal comparison ad for clinics, salons, fitness, detailing, real estate & SaaS.',
      descFr: 'Comparateur glissant Avant/Après pour cliniques, salons, immobilier, auto et fitness.',
      tags: 'before after slider comparison salon dentist clinic fitness real estate car pub ad interactive',
      url: '/ad-genius-ai/index.html?studio=before-after', ideUrl: '/ad-genius-ai/index.html?studio=before-after&edit=1'
    },
    {
      id: 'ad-whatsapp-lead', cat: 'ads', icon: '💬',
      en: 'Smart WhatsApp & Booking Lead Widget',
      fr: 'Widget WhatsApp & Rendez-vous',
      descEn: 'Floating multi-agent WhatsApp / Telegram / booking lead bubble with hours & quick replies.',
      descFr: 'Bulle flottante WhatsApp / réservation multi-agents avec horaires et messages rapides.',
      tags: 'whatsapp messenger chat lead booking widget floating business salon restaurant agency pub ad',
      url: '/ad-genius-ai/index.html?studio=whatsapp-lead', ideUrl: '/ad-genius-ai/index.html?studio=whatsapp-lead&edit=1'
    },
    {
      id: 'ad-quote-calc', cat: 'ads', icon: '🧾',
      en: 'Interactive Quote / ROI Calculator Ad',
      fr: 'Calculateur de Devis & ROI Interactif',
      descEn: 'Interactive slider price estimator that calculates instant quotes and captures qualified leads.',
      descFr: 'Estimateur de tarif interactif avec curseurs pour capturer des prospects qualifiés.',
      tags: 'quote calculator roi estimator price pricing lead magnet agency saas real estate pub ad',
      url: '/ad-genius-ai/index.html?studio=quote-calc', ideUrl: '/ad-genius-ai/index.html?studio=quote-calc&edit=1'
    },
    {
      id: 'ad-reels-animator', cat: 'ads', icon: '🎬',
      en: '9:16 Reels / TikTok / Shorts Ad Animator',
      fr: 'Animateur Pub 9:16 Reels / TikTok',
      descEn: 'Animated vertical 9:16 social video ad creator with kinetic headlines & WebM video export.',
      descFr: 'Créateur de pubs vidéo verticales 9:16 animées avec export vidéo WebM direct navigateur.',
      tags: 'video reels tiktok shorts vertical 9:16 social ad story animator webm export pub publicite',
      url: '/ad-genius-ai/index.html?studio=reels-animator', ideUrl: '/ad-genius-ai/index.html?studio=reels-animator&edit=1'
    },
    {
      id: 'ad-core-banner', cat: 'ads', icon: '⚡',
      en: 'AI Banner, Exit-Intent & Sticky Ad Builder',
      fr: 'Créateur Bannières & Popups Pub',
      descEn: 'Conversion popups, exit-intent offers, sticky header bars & slide-in cards with click heatmap.',
      descFr: 'Popups de sortie, barres collantes et cartes glissantes avec heatmap de clics.',
      tags: 'banner popup exit intent sticky bar slide in ad pub publicite marketing conversion',
      url: '/ad-genius-ai/index.html?studio=core-ad-genius', ideUrl: '/ad-genius-ai/index.html?studio=core-ad-genius&edit=1'
    },
    {
      id: 'ad-digital-menu', cat: 'ads', icon: '🍽️',
      en: 'Digital Menu Pro (Restaurants & Cafés QR)',
      fr: 'Menu Digital QR Pro (Restaurants & Cafés)',
      descEn: 'Interactive restaurant & café QR menu builder with categories, prices, specials & HTML export.',
      descFr: 'Menu QR interactif pour restaurants et cafés avec catégories, prix et export HTML.',
      tags: 'restaurant restaurante pizzeria cafe menu food pizza burger bistro bar qr digital menu pub',
      url: '/ad-genius-ai/index.html?studio=digital-menu', ideUrl: '/ad-genius-ai/index.html?studio=digital-menu&edit=1'
    },
    {
      id: 'ad-spin-wheel', cat: 'ads', icon: '🎡',
      en: 'Spin Wheel Fortune Lead Ad',
      fr: 'Roue de la Fortune Publicitaire',
      descEn: 'Gamified lucky spin wheel to distribute promo coupons and capture customer emails.',
      descFr: 'Roue de la fortune ludique pour offrir des coupons et capturer des emails clients.',
      tags: 'spin wheel fortune lucky promo coupon discount gamified lead ecommerce restaurant pub ad',
      url: '/ad-genius-ai/index.html?studio=spin-wheel', ideUrl: '/ad-genius-ai/index.html?studio=spin-wheel&edit=1'
    },
    {
      id: 'ad-scratch-card', cat: 'ads', icon: '🎫',
      en: 'Scratch Card Promo Studio',
      fr: 'Studio Carte à Gratter Promo',
      descEn: 'Interactive scratch-off coupon widget that reveals instant discounts on mobile & desktop.',
      descFr: 'Carte à gratter interactive qui révèle un code promo sur mobile et ordinateur.',
      tags: 'scratch card gratter promo coupon discount gamified pub ad marketing ecommerce',
      url: '/ad-genius-ai/index.html?studio=scratch-card', ideUrl: '/ad-genius-ai/index.html?studio=scratch-card&edit=1'
    },
    {
      id: 'ad-3d-showroom', cat: 'ads', alsoCat: '3d', icon: '🛍️',
      en: '3D Product Showroom Banner',
      fr: 'Showroom Produit 3D E-Commerce',
      descEn: 'Interactive 360° 3D product showcase ad with custom labels, lighting & buy buttons.',
      descFr: 'Vitrine produit 3D interactive 360° avec étiquettes, éclairage et bouton d’achat.',
      tags: '3d product showroom ecommerce shop store sneaker watch banner pub ad 360',
      url: '/ad-genius-ai/index.html?studio=showroom-3d', ideUrl: '/ad-genius-ai/index.html?studio=showroom-3d&edit=1'
    },
    {
      id: 'ad-pricing-table', cat: 'ads', icon: '💰',
      en: 'Pricing Table Ad Studio',
      fr: 'Studio Tableaux de Prix',
      descEn: 'High-converting interactive SaaS & service pricing tables with toggles and badges.',
      descFr: 'Tableaux de prix SaaS et services à forte conversion prêts à intégrer.',
      tags: 'pricing table price tarifs plan subscription saas pub ad conversion',
      url: '/ad-genius-ai/index.html?studio=pricing-table', ideUrl: '/ad-genius-ai/index.html?studio=pricing-table&edit=1'
    },
    {
      id: 'ad-playable', cat: 'ads', icon: '🎮',
      en: 'Playable Mini-Game Ad Builder',
      fr: 'Créateur Playable Ads (Mini-Jeu Pub)',
      descEn: 'Build playable HTML5 mini-game advertisements that skyrocket ad click-through rates.',
      descFr: 'Créez des mini-jeux publicitaires HTML5 interactifs à très fort taux de clic.',
      tags: 'playable ad mini game gamification html5 display ad pub publicite',
      url: '/ad-genius-ai/index.html?studio=playable-ad-builder', ideUrl: '/ad-genius-ai/index.html?studio=playable-ad-builder&edit=1'
    },
    {
      id: 'ad-ar-bizcard', cat: 'ads', icon: '🪪',
      en: 'AR 3D Business Card & Smart vCard',
      fr: 'Carte de Visite 3D RA & vCard',
      descEn: 'Interactive 3D tilting digital business card with offline QR code & one-tap contact save.',
      descFr: 'Carte de visite numérique 3D inclinable avec QR code hors-ligne et contact direct.',
      tags: 'business card vcard carte de visite ar qr contact networking pub',
      url: '/ad-genius-ai/index.html?studio=ar-business-card', ideUrl: '/ad-genius-ai/index.html?studio=ar-business-card&edit=1'
    },
    {
      id: 'ad-smart-vcard', cat: 'ads', icon: '📇',
      en: 'Smart Digital vCard Pro',
      fr: 'vCard Numérique Pro & QR',
      descEn: 'Mobile-first digital contact profile card with instant VCF download, links and QR badge.',
      descFr: 'Carte de contact numérique mobile avec téléchargement VCF, liens et QR code.',
      tags: 'smart vcard contact card qr networking profile mobile business',
      url: '/ad-genius-ai/index.html?studio=smart-vcard', ideUrl: '/ad-genius-ai/index.html?studio=smart-vcard&edit=1'
    },
    {
      id: 'ad-biolink', cat: 'ads', icon: '🔗',
      en: 'BioLink Hub Pro (Link-in-Bio)',
      fr: 'BioLink Hub Pro (Lien en Bio)',
      descEn: 'Custom link-in-bio micro-landing page for Instagram, TikTok, YouTube & creators.',
      descFr: 'Page lien-en-bio personnalisée pour Instagram, TikTok, YouTube et créateurs.',
      tags: 'biolink link in bio linktree social instagram tiktok creator profile',
      url: '/ad-genius-ai/index.html?studio=biolink-hub', ideUrl: '/ad-genius-ai/index.html?studio=biolink-hub&edit=1'
    },
    {
      id: 'ad-packaging', cat: 'ads', alsoCat: '3d', icon: '📦',
      en: '3D Packaging Box & Mockup Studio',
      fr: 'Studio Packaging 3D & Mockups',
      descEn: 'Custom 6-face WebGL 3D product boxes, bottles, cylinders & device mockups with lighting.',
      descFr: 'Boîtes packaging 3D 6 faces, cylindres et mockups produits WebGL personnalisables.',
      tags: '3d packaging box mockup product ecommerce bottle brand design pub',
      url: '/ad-genius-ai/index.html?studio=mockup-box', ideUrl: '/ad-genius-ai/index.html?studio=mockup-box&edit=1'
    },
    {
      id: 'ad-mockup-master', cat: 'ads', alsoCat: '3d', icon: '🖥️',
      en: '3D Device Mockup Master (iPhone / MacBook)',
      fr: 'Mockup Master 3D (iPhone / MacBook)',
      descEn: 'Place screenshots inside sleek tilting 3D iPhone, MacBook & tablet frames for landing pages.',
      descFr: 'Intégrez vos captures dans des iPhone, MacBook et tablettes 3D inclinables.',
      tags: 'mockup iphone macbook laptop device frame 3d screenshot landing ad',
      url: '/ad-genius-ai/index.html?studio=mockup-master', ideUrl: '/ad-genius-ai/index.html?studio=mockup-master&edit=1'
    },
    {
      id: 'ad-kinetic-typo', cat: 'ads', icon: '🔤',
      en: 'Kinetic Typography Motion Ads',
      fr: 'Typographie Cinétique Animée',
      descEn: '20+ physics-driven animated headline ads with HTML, PNG and WebM video export.',
      descFr: 'Plus de 20 effets de texte animé pour pubs sociales avec export HTML, PNG et vidéo.',
      tags: 'kinetic typography motion text animation headline social ad video pub',
      url: '/ad-genius-ai/index.html?studio=kinetic-typography', ideUrl: '/ad-genius-ai/index.html?studio=kinetic-typography&edit=1'
    },
    {
      id: 'ad-smart-signage', cat: 'ads', icon: '📺',
      en: 'Smart Signage Pro (Store Screens & QR)',
      fr: 'Affichage Dynamique & Affiches QR',
      descEn: 'Dynamic TV / storefront digital signage slideshows and printable QR promo posters.',
      descFr: 'Diaporamas d’affichage dynamique en magasin et affiches promo QR.',
      tags: 'signage screen tv store poster qr display shop restaurant pub',
      url: '/ad-genius-ai/index.html?studio=smart-signage', ideUrl: '/ad-genius-ai/index.html?studio=smart-signage&edit=1'
    },
    {
      id: 'ad-certificate', cat: 'ads', icon: '🏆',
      en: 'Certificate & Diploma Studio Pro',
      fr: 'Studio Certificats & Diplômes Pro',
      descEn: 'Design and export professional awards, training certificates and digital diplomas.',
      descFr: 'Créez et exportez des certificats professionnels, diplômes et récompenses.',
      tags: 'certificate diploma award badge course print editorial',
      url: '/ad-genius-ai/index.html?studio=certificate-studio', ideUrl: '/ad-genius-ai/index.html?studio=certificate-studio&edit=1'
    },
    {
      id: 'ad-greeting-card', cat: 'ads', icon: '💌',
      en: 'Interactive 3D Greeting & Invitation Card Studio',
      fr: 'Studio Cartes de Vœux & Invitations 3D',
      descEn: 'Animated fold-open digital greeting cards, event invites and holiday promos.',
      descFr: 'Cartes de vœux, invitations et cartes promotionnelles animées interactives.',
      tags: 'greeting card invitation event holiday promo card animated print',
      url: '/ad-genius-ai/index.html?studio=greeting-card', ideUrl: '/ad-genius-ai/index.html?studio=greeting-card&edit=1'
    },
    {
      id: 'ad-magazine-cover', cat: 'ads', icon: '📰',
      en: 'Luxury Magazine Cover & Editorial Poster Studio',
      fr: 'Studio Couverture de Magazine & Affiche',
      descEn: 'Create bold editorial magazine covers and social posters with custom photo framing.',
      descFr: 'Créez des couvertures de magazine haut de gamme et affiches éditoriales.',
      tags: 'magazine cover editorial poster fashion portrait print social',
      url: '/ad-genius-ai/index.html?studio=magazine-cover', ideUrl: '/ad-genius-ai/index.html?studio=magazine-cover&edit=1'
    },
    {
      id: 'ad-book', cat: 'ads', icon: '📖',
      en: '3D Flipping Digital Book & Catalog',
      fr: 'Catalogue & Livre 3D Interactif',
      descEn: 'Turn product catalogs, brochures and portfolios into 3D page-flipping digital books.',
      descFr: 'Transformez vos catalogues produits et brochures en livres 3D feuilletables.',
      tags: 'book catalog brochure magazine flipbook portfolio print',
      url: '/ad-genius-ai/index.html?studio=digital-book', ideUrl: '/ad-genius-ai/index.html?studio=digital-book&edit=1'
    },
    {
      id: 'ad-brand-v2', cat: 'ads', alsoCat: '3d', icon: '🔥',
      en: 'Brand Ad Studio V2 (3D VFX Ads)',
      fr: 'Brand Ad Studio V2 (Pubs VFX 3D)',
      descEn: 'High-impact 3D visual effects commercial brand banners with PNG, Video & HTML export.',
      descFr: 'Bannières de marque 3D VFX haut de gamme avec export PNG, Vidéo et HTML.',
      tags: 'brand vfx 3d commercial banner luxury ad pub publicite',
      url: '/ad-genius-ai/index.html?studio=brand-ad', ideUrl: '/ad-genius-ai/index.html?studio=brand-ad&edit=1'
    },
    {
      id: 'ad-infinite-zoom', cat: 'ads', icon: '🌀',
      en: 'Infinite Zoom Storytelling Ad Canvas',
      fr: 'Pub Storytelling Zoom Infini',
      descEn: 'Hypnotic multi-layer zoom canvas for brand storytelling and viral social reveals.',
      descFr: 'Toile interactive à zoom infini multi-couches pour storytelling et pubs virales.',
      tags: 'infinite zoom storytelling viral canvas interactive reveal ad pub',
      url: '/ad-genius-ai/index.html?studio=infinite-zoom', ideUrl: '/ad-genius-ai/index.html?studio=infinite-zoom&edit=1'
    },
    {
      id: 'ad-gravity-pro', cat: 'ads', icon: '🪐',
      en: 'Gravity Physics Pro Ad Sandbox (Matter.js)',
      fr: 'Pub Physique Gravité Pro (Matter.js)',
      descEn: 'Unified rigid-body physics ad banner where products bounce and collide on mouse drag.',
      descFr: 'Bannière publicitaire physique interactive où vos produits rebondissent au curseur.',
      tags: 'gravity physics matter js interactive banner playful pub ad',
      url: '/ad-genius-ai/index.html?studio=gravity-sandbox-pro', ideUrl: '/ad-genius-ai/index.html?studio=gravity-sandbox-pro&edit=1'
    },
    {
      id: 'ad-localized', cat: 'ads', icon: '🌦️',
      en: 'Dynamic Weather & Time Contextual Ads',
      fr: 'Pubs Dynamiques Météo & Horaire',
      descEn: 'Smart banners that automatically adapt headlines and offers based on local time & weather.',
      descFr: 'Bannières intelligentes qui adaptent le message selon l’heure et la météo locale.',
      tags: 'weather time contextual dynamic localized smart banner pub ad',
      url: '/ad-genius-ai/index.html?studio=localized-ad', ideUrl: '/ad-genius-ai/index.html?studio=localized-ad&edit=1'
    },
    {
      id: 'ad-widget-studio', cat: 'ads', alsoCat: '3d', icon: '🔮',
      en: 'AI Ad & Widget Studio (Embeddable HTML5/3D)',
      fr: 'Studio Widgets & Pubs IA Intégrables',
      descEn: 'Visual real-time builder for tilting hologram cards, particle banners & countdown widgets.',
      descFr: 'Constructeur visuel de cartes hologrammes, bannières particules et comptes à rebours.',
      tags: 'widget studio embeddable hologram card particle banner wordpress shopify webflow',
      url: '/widget-studio/index.html'
    },

    // =========================================================================
    // 3. 3D & WEBGL VISUAL STUDIOS + 9 3D MARKETING LAB + 3 LIVE DEMOS (18 items)
    // =========================================================================
    {
      id: 'hub-3d-studios', cat: '3d', featured: true, icon: '💎',
      en: 'All 6 3D & WebGL Visual Studios Hub',
      fr: 'Hub des 6 Studios 3D & WebGL',
      descEn: 'Central hub for 3D Creative UI, Liquid Chrome 4D, Studio 3D/4D Pro, HyperStudio, Quantum HUD & Cyber Creative.',
      descFr: 'Portail central des 6 studios 3D WebGL, shaders 4D, modélisation SVG/DXF et HUD sci-fi.',
      tags: '3d studios webgl threejs hub visual 4d shaders modeling',
      url: '/3d-studios/index.html'
    },
    {
      id: 'studio-3d-creative', cat: '3d', featured: true, icon: '✨',
      en: '3D Creative Studio (72 Interactive UI Components)',
      fr: '3D Creative Studio (72 Composants UI 3D)',
      descEn: 'Customize 72 interactive 3D buttons, cards, globes & Bento grids; export clean HTML, React JSX or Vue 3.',
      descFr: 'Personnalisez 72 composants UI 3D interactifs avec export HTML, React JSX et Vue 3.',
      tags: '3d ui components buttons cards globe bento react vue html studio',
      url: '/3d-creative-studio/index.html'
    },
    {
      id: 'studio-liquid-chrome', cat: '3d', featured: true, icon: '🪩',
      en: '3D Liquid Chrome & Neon Studio (18 4D Shaders)',
      fr: 'Studio Chrome Liquide 3D & Néon (18 Shaders 4D)',
      descEn: '18 procedural liquid chrome & neon 4D WebGL scenes (Hypercar, Mecha, Tourbillon) with 3MF/GLB & 4K export.',
      descFr: '18 scènes 4D chrome liquide et néon (Hypercar, Mecha, Tourbillon) avec export 3MF, GLB et 4K.',
      tags: 'liquid chrome 4d shader 3d metallic neon webgl 3mf glb studio',
      url: '/3d-liquid-chrome-studio/index.html'
    },
    {
      id: 'studio-3d-4d-pro', cat: '3d', icon: '🎨',
      en: 'Studio 3D/4D Pro (SVG/DXF → 3D & Clock Ultra)',
      fr: 'Studio 3D/4D Pro (SVG/DXF → 3D & Clock Ultra)',
      descEn: 'Extrude 2D SVG/DXF into 3D meshes, import STL/GLB/OBJ, build Clock Ultra 3D billboards & export Three.js.',
      descFr: 'Extrudez vos SVG/DXF en 3D, importez STL/GLB/OBJ et créez des panneaux Clock Ultra 3D.',
      tags: 'studio 3d 4d pro svg dxf extrude stl glb obj mesh 3d print clock ultra',
      url: '/studio-3d-4d-pro/index.html'
    },
    {
      id: 'studio-hyperstudio', cat: '3d', icon: '🚀',
      en: 'HyperStudio 3D/4D Engine & WebAR',
      fr: 'HyperStudio Moteur 3D/4D & WebAR',
      descEn: 'Real-time 4D morphing code engine, PBR environments, audio FFT visuals, WebAR & cosmic flight.',
      descFr: 'Moteur de morphing 4D temps réel, éclairage PBR, visuels FFT audio et export WebAR.',
      tags: 'hyperstudio 3d 4d morphing pbr webar threejs engine audio fft',
      url: '/hyperstudio-3d-4d/index.html'
    },
    {
      id: 'studio-hologram-hud', cat: '3d', icon: '🛸',
      en: 'Quantum 3D Sci-Fi Hologram HUD Builder',
      fr: 'Constructeur HUD Hologramme Sci-Fi 3D',
      descEn: 'Design interactive reactor cores, tactical radars, neural meshes & OBS-ready cyberpunk overlays.',
      descFr: 'Concevez des réacteurs, radars tactiques et overlays cyberpunk prêts pour OBS et vidéo.',
      tags: 'hologram hud sci fi cyberpunk radar obs overlay stream glsl 3d',
      url: '/hologram-hud-builder/index.html'
    },
    {
      id: 'lab-hub', cat: '3d', alsoCat: 'ads', icon: '🧪',
      en: '3D Marketing Lab (9 Free Viral Brand Generators)',
      fr: '3D Marketing Lab (9 Outils 3D Viraux Gratuits)',
      descEn: 'Free browser suite of 9 viral 3D brand assets: SVG logos, neon signs, particle clouds & portals.',
      descFr: 'Suite gratuite de 9 générateurs 3D viraux : logos SVG, néons, particules et portails.',
      tags: '3d marketing lab viral brand logo neon particles free generators',
      url: '/3d-marketing-lab/index.html'
    },
    {
      id: 'lab-svg-3d', cat: '3d', icon: '📐',
      en: 'SVG Logo to 3D WebGL Extruder',
      fr: 'Convertisseur Logo SVG vers 3D',
      descEn: 'Extrude any 2D SVG brand logo into a spinning metallic 3D WebGL widget in 1 click.',
      descFr: 'Extrudez n’importe quel logo SVG en modèle 3D WebGL rotatif prêt à intégrer.',
      tags: 'svg 3d logo converter extruder vector threejs webgl brand widget',
      url: '/3d-marketing-lab/svg-to-3d-converter.html'
    },
    {
      id: 'lab-hologram', cat: '3d', icon: '🕶️',
      en: '3D Holographic Hero Banner Maker',
      fr: 'Bannière Holographique 3D',
      descEn: 'Build interactive WebGL hero banners with 13 animated 3D objects & parallax depth.',
      descFr: 'Créez des bannières WebGL 3D interactives avec 13 objets animés et parallaxe.',
      tags: 'hologram banner 3d hero webgl landing parallax pub ad',
      url: '/3d-marketing-lab/3d-hologram-banner.html'
    },
    {
      id: 'lab-neon', cat: '3d', alsoCat: 'ads', icon: '✨',
      en: 'Animated Neon Sign Generator',
      fr: 'Générateur d’Enseigne Néon Animée',
      descEn: 'Create realistic glowing flickering neon signs for restaurants, clubs, bars & hero banners.',
      descFr: 'Créez des enseignes néon lumineuses clignotantes pour restaurants, bars et sites.',
      tags: 'neon sign glow restaurant bar club store css html banner pub',
      url: '/3d-marketing-lab/neon-sign-generator.html'
    },
    {
      id: 'lab-particles', cat: '3d', icon: '🌌',
      en: '3D Particle Logo Cloud',
      fr: 'Logo en Nuage de Particules 3D',
      descEn: 'Turn your brand mark into thousands of cursor-reactive 3D WebGL particles.',
      descFr: 'Transformez votre logo en milliers de particules 3D réactives à la souris.',
      tags: 'particle logo cloud 3d webgl interactive hero brand',
      url: '/3d-marketing-lab/particle-logo-cloud.html'
    },
    {
      id: 'lab-countdown', cat: '3d', alsoCat: 'ads', icon: '⏱️',
      en: '3D Holographic Launch Countdown',
      fr: 'Compte à Rebours 3D Lancement',
      descEn: 'Animated 3D WebGL launch timer for product drops, Black Friday sales & events.',
      descFr: 'Compte à rebours 3D holographique pour lancements produits et promotions.',
      tags: 'countdown timer launch drop sale black friday 3d widget pub',
      url: '/3d-marketing-lab/launch-countdown-3d.html'
    },
    {
      id: 'lab-portal', cat: '3d', icon: '🌀',
      en: '3D Holographic Stargate Portal',
      fr: 'Portail Holographique 3D',
      descEn: 'Suspend your logo inside concentric rotating sci-fi rings and volumetric rays.',
      descFr: 'Suspendez votre logo dans des anneaux holographiques 3D tournants.',
      tags: 'portal hologram 3d rings sci fi logo webgl hero',
      url: '/3d-marketing-lab/holographic-portal-generator.html'
    },
    {
      id: 'lab-logo-exploder', cat: '3d', icon: '💥',
      en: '3D Logo Shatter & Exploder VFX',
      fr: 'Effet Explosion de Logo 3D VFX',
      descEn: 'Shatter and reform any brand logo into dynamic 3D kinetic shards on click or scroll.',
      descFr: 'Faites exploser et reformer votre logo en éclats 3D dynamiques.',
      tags: 'logo exploder shatter vfx 3d animation brand intro',
      url: '/3d-marketing-lab/logo-exploder-3d.html'
    },
    {
      id: 'lab-wireframe', cat: '3d', icon: '🕸️',
      en: 'Neon Wireframe Matrix Background Generator',
      fr: 'Fond Matrice Wireframe Néon 3D',
      descEn: 'Generate infinite synthwave neon wireframe grids and retro-futuristic WebGL backgrounds.',
      descFr: 'Générez des grilles wireframe néon synthwave infinies en WebGL.',
      tags: 'wireframe matrix synthwave grid neon 3d background hero',
      url: '/3d-marketing-lab/neon-wireframe-matrix.html'
    },
    {
      id: 'lab-topo', cat: '3d', icon: '🏔️',
      en: 'Topographic 3D Deform Terrain Grid',
      fr: 'Terrain Topographique 3D Interactif',
      descEn: 'Interactive wave-deforming 3D topographic terrain mesh for tech landing pages.',
      descFr: 'Maillage topographique 3D ondulant interactif pour pages tech modernes.',
      tags: 'topographic terrain deform wave mesh 3d background webgl',
      url: '/3d-marketing-lab/topographic-grid-deform.html'
    },
    {
      id: 'demo-galaxy', cat: '3d', icon: '🌠',
      en: 'Live Demo: Procedural 3D Spiral Galaxy',
      fr: 'Démo Live : Galaxie Spirale 3D Procédurale',
      descEn: '60 FPS interactive Three.js spiral galaxy with thousands of glowing star particles.',
      descFr: 'Galaxie spirale Three.js interactive à 60 FPS avec des milliers d’étoiles.',
      tags: 'demo galaxy 3d stars space webgl threejs particles',
      url: '/demo-procedural-galaxy.html'
    },
    {
      id: 'demo-fluid', cat: '3d', icon: '🌊',
      en: 'Live Demo: Neon WebGL Fluid & Particle Explosion',
      fr: 'Démo Live : Fluide Néon WebGL & Particules',
      descEn: 'Interactive cursor-driven neon fluid simulation running at 60 FPS right in your browser.',
      descFr: 'Simulation interactive de fluide néon WebGL à 60 FPS directement dans le navigateur.',
      tags: 'demo fluid neon simulation shader particles explosion webgl',
      url: '/demo-neon-fluid-simulation.html'
    },

    // =========================================================================
    // 4. MUSIC STUDIO, 3D VIDEO INTROS & 21 ARCADE GAMES (24 items)
    // =========================================================================
    {
      id: 'media-cyber-music', cat: 'media', featured: true, isNew: true, icon: '🎵',
      en: 'Cyber Music & Beat Maker Studio (DAW + Vocal Recorder)',
      fr: 'Studio Musique & Beat Maker Cyber (Séquenceur + Voix)',
      descEn: 'Pro browser DAW with 12-track sequencer, chord/melody generator, local vocal mic recorder, stems & WAV export.',
      descFr: 'Studio musical navigateur avec séquenceur 12 pistes, générateur de mélodies, enregistreur vocal micro et export WAV.',
      tags: 'music musique beat maker beatmaker synth daw drum machine vocal record audio song wav cyber creative',
      url: '/cyber-creative-studio/index.html'
    },
    {
      id: 'media-cyber-video', cat: 'media', alsoCat: '3d', featured: true, icon: '🎬',
      en: 'Cyber Creative Studio — 3D Video Intros & Talking AI Robots',
      fr: 'Cyber Creative Studio — Intros Vidéo 3D & Robots IA Parlants',
      descEn: 'Create 60 FPS 3D YouTube/TikTok video intros with talking 3D AI robot hosts (Genius IA, Nexus-9, Titan Prime).',
      descFr: 'Créez des intros vidéo 3D 60 FPS avec présentateurs robots IA parlants et export WebM HD.',
      tags: 'video intro 3d youtube tiktok talking robot ai host speech 60fps webm cyber creative',
      url: '/cyber-creative-studio/index.html'
    },
    {
      id: 'media-arcade-hub', cat: 'media', featured: true, icon: '🎮',
      en: 'Arcade Showcase — All 21 Playable 3D, AR & Retro Games',
      fr: 'Vitrine Arcade — Les 21 Jeux 3D, RA & Rétro 80s',
      descEn: 'Play 21 free 60 FPS browser games (Cyber Arcade 9 3D/AR + Retro 80s 12 Classics) — zero downloads.',
      descFr: 'Jouez gratuitement à 21 jeux navigateur 60 FPS (Cyber Arcade 3D/RA + 12 classiques Rétro 80s).',
      tags: 'arcade games jeux play jouer 21 3d ar retro 80s free browser showcase',
      url: '/arcade/index.html'
    },
    {
      id: 'media-cyber-arcade', cat: 'media', icon: '🏎️',
      en: 'Cyber Arcade 3D Arena (9 WebGL 3D & AR Games)',
      fr: 'Cyber Arcade Arène 3D (9 Jeux WebGL 3D & RA)',
      descEn: 'Cyber Racer 2077, Titan Mech Arena, Beat Slicer, Cosmic Surfer, AR Alien Invasion + 3D Hangar & coins.',
      descFr: 'Cyber Racer 2077, Titan Mech Arena, Beat Slicer, Cosmic Surfer, AR Alien Invasion + Hangar 3D.',
      tags: 'cyber arcade 3d racer mech beat slicer surfer ar alien invasion hangar game jeu',
      url: '/cyber-arcade/index.html'
    },
    {
      id: 'media-retro-arcade', cat: 'media', icon: '🕹️',
      en: 'Retro 80s Arcade (12 Classic CRT Browser Games)',
      fr: 'Arcade Rétro 80s (12 Jeux Classiques CRT)',
      descEn: '12 classic 80s arcade hits with scanlines, chiptune audio and high-score leaderboards right in the browser.',
      descFr: '12 classiques arcade années 80 avec effets CRT, son chiptune et classements.',
      tags: 'retro 80s arcade classic games jeux crt chiptune pacman tetris invaders breakout',
      url: '/retro-arcade/index.html'
    },
    {
      id: 'game-cyber-racer', cat: 'media', icon: '🏁',
      en: 'Play: Cyber Racer 2077 (3D Neon Racing)',
      fr: 'Jouer : Cyber Racer 2077 (Course 3D Néon)',
      descEn: 'High-speed futuristic 3D WebGL racing game inside Cyber Arcade Arena.',
      descFr: 'Jeu de course futuriste 3D WebGL ultra-rapide dans Cyber Arcade.',
      tags: 'game jeu racing car cyber racer 2077 3d neon speed',
      url: '/cyber-arcade/index.html'
    },
    {
      id: 'game-titan-mech', cat: 'media', icon: '🤖',
      en: 'Play: Titan Mech Arena (3D Combat)',
      fr: 'Jouer : Titan Mech Arena (Combat 3D)',
      descEn: 'Pilot an armored combat mech in a 3D cyber arena with lasers and upgrades.',
      descFr: 'Pilotez un mécha de combat dans une arène cyber 3D avec armes et améliorations.',
      tags: 'game jeu mech robot combat arena shooter 3d titan',
      url: '/cyber-arcade/index.html'
    },
    {
      id: 'game-beat-slicer', cat: 'media', icon: '⚔️',
      en: 'Play: Beat Slicer VR/3D Rhythm Game',
      fr: 'Jouer : Beat Slicer (Jeu de Rythme 3D)',
      descEn: 'Slice glowing neon cubes to the beat in this fast-paced WebGL rhythm action game.',
      descFr: 'Tranchez des cubes néon en rythme dans ce jeu d’action musicale WebGL.',
      tags: 'game jeu rhythm music beat saber slicer 3d neon',
      url: '/cyber-arcade/index.html'
    },
    {
      id: 'game-cosmic-surfer', cat: 'media', icon: '🏄',
      en: 'Play: Cosmic Surfer 3D Endless Runner',
      fr: 'Jouer : Cosmic Surfer 3D (Runner Spatial)',
      descEn: 'Dodge laser barriers at hyperspeed on a glowing neon hoverboard.',
      descFr: 'Esquivez les obstacles laser à pleine vitesse sur un hoverboard spatial.',
      tags: 'game jeu surfer runner endless 3d space neon',
      url: '/cyber-arcade/index.html'
    },
    {
      id: 'game-ar-alien', cat: 'media', icon: '👾',
      en: 'Play: AR Alien Invasion (Mobile Camera AR)',
      fr: 'Jouer : Invasion Alien RA (Caméra Réalité Augmentée)',
      descEn: 'Defend your real room from 3D alien ships using your browser webcam / phone camera.',
      descFr: 'Défendez votre pièce contre des vaisseaux aliens 3D via la caméra de votre téléphone.',
      tags: 'game jeu ar augmented reality camera alien invasion shooter',
      url: '/cyber-arcade/index.html'
    },
    {
      id: 'game-cosmic-flight', cat: 'media', icon: '🚀',
      en: 'Play: Cosmic Odyssey 3D Space Flight Simulator',
      fr: 'Jouer : Cosmic Odyssey (Simulateur Vol Spatial 3D)',
      descEn: 'Fly through asteroid belts, nebula portals and planetary rings at 60 FPS WebGL.',
      descFr: 'Pilotez votre vaisseau à travers astéroïdes et nébuleuses en 3D 60 FPS.',
      tags: 'game jeu space flight simulator cosmic odyssey spaceship 3d',
      url: '/ia-architecte-studio-ultra/index.html?template=cosmic-odyssey'
    },
    {
      id: 'game-cyberbeats-hub', cat: 'media', alsoCat: 'tools', icon: '🥁',
      en: 'Starter App: CyberBeats 16-Step Drum Machine (Free ZIP)',
      fr: 'App Départ : CyberBeats Boîte à Rythmes 16 Pas (ZIP)',
      descEn: 'Playable 4-track Web Audio drum sequencer — test live or export clean ZIP source code.',
      descFr: 'Séquenceur batterie 4 pistes Web Audio testable en direct et exportable en ZIP.',
      tags: 'music drum machine beat sequencer cyberbeats audio starter zip free',
      url: '/index.html#app-hub-showcase'
    },
    {
      id: 'game-lofi-rain', cat: 'media', alsoCat: 'tools', icon: '🌧️',
      en: 'Starter App: Cyber Ambient Rain & Lo-Fi Generator (Free ZIP)',
      fr: 'App Départ : Générateur Pluie & Lo-Fi Ambient (ZIP)',
      descEn: 'Procedural Web Audio rain, thunder & lo-fi synth soundscape generator with ZIP source.',
      descFr: 'Générateur d’ambiance pluie, tonnerre et synthé lo-fi exportable en ZIP.',
      tags: 'music audio lofi rain ambient focus sound generator starter zip',
      url: '/index.html#app-hub-showcase'
    },
    {
      id: 'game-cyber-car-hub', cat: 'media', alsoCat: '3d', icon: '🚘',
      en: 'Starter App: Cyberpunk 3D Speed Car (Free ZIP)',
      fr: 'App Départ : Voiture Cyberpunk 3D (ZIP)',
      descEn: 'Interactive Three.js neon sports car scene — preview live & download clean ZIP code.',
      descFr: 'Scène voiture cyberpunk Three.js interactive exportable en ZIP.',
      tags: '3d car cyberpunk threejs starter app zip demo',
      url: '/index.html#app-hub-showcase'
    },
    {
      id: 'game-cyber-pong-hub', cat: 'media', icon: '🏓',
      en: 'Starter App: Neon Cyber Pong 3D Retro Game (Free ZIP)',
      fr: 'App Départ : Neon Cyber Pong 3D (ZIP)',
      descEn: 'Playable 3D neon Pong arcade game with AI opponent and clean HTML/JS ZIP export.',
      descFr: 'Jeu Pong 3D néon jouable contre IA avec code source ZIP téléchargeable.',
      tags: 'pong game jeu 3d neon retro starter app zip',
      url: '/index.html#app-hub-showcase'
    },
    {
      id: 'game-hyper-tunnel', cat: 'media', icon: '🕳️',
      en: 'Play: Hyper Tunnel 3D Warp Rush',
      fr: 'Jouer : Hyper Tunnel 3D Warp',
      descEn: 'High-velocity 3D neon wormhole dodger inside Cyber Arcade 3D Arena.',
      descFr: 'Course 3D ultra-rapide dans un tunnel néon (Cyber Arcade Arena).',
      tags: 'game jeu tunnel warp speed 3d arcade',
      url: '/cyber-arcade/index.html'
    },
    {
      id: 'game-star-defender', cat: 'media', icon: '🛸',
      en: 'Play: Star Defender 3D Orbital Shooter',
      fr: 'Jouer : Star Defender 3D (Tir Spatial)',
      descEn: 'Defend orbital stations against waves of neon drones in WebGL 3D.',
      descFr: 'Défendez la station orbitale contre des vagues de drones 3D.',
      tags: 'game jeu star defender orbital shooter 3d arcade',
      url: '/cyber-arcade/index.html'
    },
    {
      id: 'game-cyber-drift', cat: 'media', icon: '⚡',
      en: 'Play: Neon Drift Arena 3D',
      fr: 'Jouer : Neon Drift Arena 3D',
      descEn: 'Physics-powered neon drift arena with boost pads and high-score combos.',
      descFr: 'Arène de drift néon 3D avec turbos et combos de score.',
      tags: 'game jeu drift car arena 3d cyber arcade',
      url: '/cyber-arcade/index.html'
    },
    {
      id: 'game-retro-invaders', cat: 'media', icon: '👾',
      en: 'Play Retro 80s: Space Invaders CRT',
      fr: 'Jouer Rétro 80s : Space Invaders CRT',
      descEn: 'Classic 80s alien wave shooter with authentic CRT glow and chiptune sound.',
      descFr: 'Classique des années 80 avec écran CRT et son chiptune.',
      tags: 'retro 80s space invaders arcade classic game jeu',
      url: '/retro-arcade/index.html'
    },
    {
      id: 'game-retro-pac', cat: 'media', icon: '🟡',
      en: 'Play Retro 80s: Neon Maze Chomp',
      fr: 'Jouer Rétro 80s : Labyrinthe Néon',
      descEn: 'Classic maze-chaser arcade action with power pellets and ghost AI.',
      descFr: 'Action labyrinthe rétro classique avec fantômes IA.',
      tags: 'retro 80s pacman maze chomp classic arcade game jeu',
      url: '/retro-arcade/index.html'
    },
    {
      id: 'game-retro-tetris', cat: 'media', icon: '🟦',
      en: 'Play Retro 80s: Cyber Blocks (Tetris-Style)',
      fr: 'Jouer Rétro 80s : Blocs Cyber (Style Tetris)',
      descEn: 'Timeless falling-block puzzle with neon neon lines and speed levels.',
      descFr: 'Casse-tête de blocs classique avec niveaux de vitesse néon.',
      tags: 'retro 80s tetris blocks puzzle arcade game jeu',
      url: '/retro-arcade/index.html'
    },
    {
      id: 'game-retro-asteroids', cat: 'media', icon: '☄️',
      en: 'Play Retro 80s: Vector Asteroids',
      fr: 'Jouer Rétro 80s : Astéroïdes Vecteur',
      descEn: '360° zero-gravity vector spaceship shooter against splitting asteroids.',
      descFr: 'Tir spatial vectoriel 360° contre des champs d’astéroïdes.',
      tags: 'retro 80s asteroids vector spaceship arcade game jeu',
      url: '/retro-arcade/index.html'
    },
    {
      id: 'game-retro-breakout', cat: 'media', icon: '🧱',
      en: 'Play Retro 80s: Super Brick Blaster',
      fr: 'Jouer Rétro 80s : Super Casse-Briques',
      descEn: 'Multi-ball retro paddle action with power-ups and bonus stages.',
      descFr: 'Casse-briques rétro multi-balles avec bonus.',
      tags: 'retro 80s breakout arkanoid brick paddle arcade game jeu',
      url: '/retro-arcade/index.html'
    },
    {
      id: 'game-retro-frogger', cat: 'media', icon: '🐸',
      en: 'Play Retro 80s: Neon Highway Hopper',
      fr: 'Jouer Rétro 80s : Traversée Néon',
      descEn: 'Cross glowing cyber highways and rivers against the clock.',
      descFr: 'Traversez autoroutes cyber et rivières contre la montre.',
      tags: 'retro 80s frogger hopper crossing arcade game jeu',
      url: '/retro-arcade/index.html'
    },
    {
      id: 'game-retro-galaga', cat: 'media', icon: '🚀',
      en: 'Play Retro 80s: Galaxy Swarm Fighter',
      fr: 'Jouer Rétro 80s : Chasseur Galactique',
      descEn: 'Dive-bombing alien squadrons and boss ships in pure 80s arcade style.',
      descFr: 'Escadrons aliens et boss spatiaux style arcade 80s.',
      tags: 'retro 80s galaga shooter galaxy fighter arcade game jeu',
      url: '/retro-arcade/index.html'
    },
    {
      id: 'game-retro-snake', cat: 'media', icon: '🐍',
      en: 'Play Retro 80s: CRT Turbo Snake',
      fr: 'Jouer Rétro 80s : Snake Turbo CRT',
      descEn: 'Classic growing neon snake with turbo mode and high-score tracking.',
      descFr: 'Snake rétro classique avec mode turbo et meilleur score.',
      tags: 'retro 80s snake classic arcade game jeu',
      url: '/retro-arcade/index.html'
    },
    {
      id: 'game-retro-missile', cat: 'media', icon: '🛡️',
      en: 'Play Retro 80s: Cyber City Defense',
      fr: 'Jouer Rétro 80s : Défense de la Cité',
      descEn: 'Intercept incoming neon meteors before they strike your cyber towers.',
      descFr: 'Interceptez les météores néon avant qu’ils ne touchent vos tours.',
      tags: 'retro 80s missile defense command arcade game jeu',
      url: '/retro-arcade/index.html'
    },
    {
      id: 'game-retro-lander', cat: 'media', icon: '🌕',
      en: 'Play Retro 80s: Lunar Thruster Lander',
      fr: 'Jouer Rétro 80s : Alunisseur Spatial',
      descEn: 'Precision fuel & thrust landing challenge on rocky lunar pads.',
      descFr: 'Défi d’alunissage de précision avec gestion de carburant.',
      tags: 'retro 80s lunar lander thrust moon arcade game jeu',
      url: '/retro-arcade/index.html'
    },
    {
      id: 'hub-starter-pomodoro', cat: 'tools', icon: '⏱️',
      en: 'Starter App: Cyber Pomodoro Focus Timer (ZIP)',
      fr: 'App Départ : Minuteur Focus Pomodoro Cyber (ZIP)',
      descEn: 'Glassmorphic focus timer ready to preview and download as standalone ZIP.',
      descFr: 'Minuteur de concentration exportable en archive ZIP autonome.',
      tags: 'pomodoro focus timer productivity starter app zip',
      url: '/index.html#app-hub-showcase'
    },
    {
      id: 'hub-starter-vault', cat: 'tools', icon: '🔐',
      en: 'Starter App: Quantum Password Vault & Generator (ZIP)',
      fr: 'App Départ : Coffre & Générateur Mots de Passe (ZIP)',
      descEn: 'Offline password strength analyzer and generator with 1-click ZIP source.',
      descFr: 'Générateur de mots de passe sécurisés exportable en ZIP.',
      tags: 'password vault security generator starter app zip',
      url: '/index.html#app-hub-showcase'
    },

    // =========================================================================
    // 5. ALL 28 EDITABLE FULL WEB APPS IN STUDIO ULTRA v3.0 (28 items)
    // =========================================================================
    {
      id: 'app-restaurant', cat: 'apps', icon: '🍕',
      en: 'Full Restaurant Website & Ordering App',
      fr: 'Application Site Restaurant & Commandes',
      descEn: 'Complete editable HTML/CSS/JS restaurant website with menu filter, cart & reservation form.',
      descFr: 'Site complet de restaurant modifiable en code avec menu, panier et réservation.',
      tags: 'restaurant restaurante pizzeria food pizza menu order delivery website app html code',
      url: '/ia-architecte-studio-ultra/index.html?template=restaurant', ideUrl: '/ia-architecte-studio-ultra/index.html?template=restaurant'
    },
    {
      id: 'app-ecommerce', cat: 'apps', icon: '🛒',
      en: 'E-Commerce Store & Shopping Cart App',
      fr: 'Boutique E-Commerce & Panier Complet',
      descEn: 'Full working online store with product catalog, variant filters, cart drawer & checkout UI.',
      descFr: 'Boutique en ligne complète avec catalogue, filtres et panier interactif modifiable en code.',
      tags: 'ecommerce shop store boutique cart product online vente website app code',
      url: '/ia-architecte-studio-ultra/index.html?template=ecommerce', ideUrl: '/ia-architecte-studio-ultra/index.html?template=ecommerce'
    },
    {
      id: 'app-sneaker', cat: 'apps', icon: '👟',
      en: 'Sneaker Drop & Streetwear Landing App',
      fr: 'Boutique Drop Sneakers & Streetwear',
      descEn: 'High-impact product drop storefront with colorways, size selector & countdown.',
      descFr: 'Page de lancement produit streetwear avec sélecteur de tailles et couleurs.',
      tags: 'sneaker shoe streetwear drop ecommerce product landing shop app',
      url: '/ia-architecte-studio-ultra/index.html?template=sneaker', ideUrl: '/ia-architecte-studio-ultra/index.html?template=sneaker'
    },
    {
      id: 'app-dashboard', cat: 'apps', icon: '📊',
      en: 'SaaS Analytics KPI Dashboard App',
      fr: 'Tableau de Bord Analytique SaaS',
      descEn: 'Editable dark-mode SaaS dashboard with charts, KPIs, metrics & real JS state.',
      descFr: 'Dashboard SaaS sombre avec graphiques, KPIs et logique JS modifiable dans l’IDE.',
      tags: 'dashboard saas analytics kpi chart metrics admin tableau de bord app',
      url: '/ia-architecte-studio-ultra/index.html?template=dashboard', ideUrl: '/ia-architecte-studio-ultra/index.html?template=dashboard'
    },
    {
      id: 'app-crypto', cat: 'apps', icon: '🪙',
      en: 'Crypto Market & Portfolio Tracker',
      fr: 'Tracker Crypto & Portefeuille Live',
      descEn: 'Interactive cryptocurrency watchlist, simulated live prices & portfolio value calculator.',
      descFr: 'Suivi crypto interactif, prix simulés et calculateur de portefeuille.',
      tags: 'crypto bitcoin btc ethereum finance market tracker dashboard app',
      url: '/ia-architecte-studio-ultra/index.html?template=crypto', ideUrl: '/ia-architecte-studio-ultra/index.html?template=crypto'
    },
    {
      id: 'app-budget', cat: 'apps', icon: '💵',
      en: 'Personal Budget & Expense Tracker',
      fr: 'Gestionnaire de Budget & Dépenses',
      descEn: 'Track income, expenses, categories and savings goals with LocalStorage persistence.',
      descFr: 'Suivez revenus, dépenses et objectifs d’épargne avec sauvegarde locale.',
      tags: 'budget expense finance money accounting tracker calculator app',
      url: '/ia-architecte-studio-ultra/index.html?template=budget', ideUrl: '/ia-architecte-studio-ultra/index.html?template=budget'
    },
    {
      id: 'app-kanban', cat: 'apps', icon: '📋',
      en: 'Kanban Project Board (Trello-Style)',
      fr: 'Tableau Kanban & Gestion de Projets',
      descEn: 'Drag-and-drop task columns, custom labels, priority badges & local save.',
      descFr: 'Colonnes glisser-déposer, étiquettes de priorité et sauvegarde locale.',
      tags: 'kanban trello project task board workflow crm management app',
      url: '/ia-architecte-studio-ultra/index.html?template=kanban', ideUrl: '/ia-architecte-studio-ultra/index.html?template=kanban'
    },
    {
      id: 'app-todo', cat: 'apps', icon: '✅',
      en: 'Smart Task Manager & Todo Pro App',
      fr: 'Gestionnaire de Tâches & Todo Pro',
      descEn: 'Clean productivity checklist with filters, priorities and offline auto-save.',
      descFr: 'Liste de tâches productive avec filtres, priorités et sauvegarde automatique.',
      tags: 'todo tasks productivity checklist planner app',
      url: '/ia-architecte-studio-ultra/index.html?template=todo', ideUrl: '/ia-architecte-studio-ultra/index.html?template=todo'
    },
    {
      id: 'app-pomodoro', cat: 'apps', icon: '🍅',
      en: 'Pomodoro Deep Focus Timer App',
      fr: 'Minuteur Focus Pomodoro',
      descEn: 'Minimalist work/break interval timer with sound cues and session counter.',
      descFr: 'Minuteur de concentration travail/pause avec alertes sonores et compteur.',
      tags: 'pomodoro focus timer productivity clock study app',
      url: '/ia-architecte-studio-ultra/index.html?template=pomodoro', ideUrl: '/ia-architecte-studio-ultra/index.html?template=pomodoro'
    },
    {
      id: 'app-music', cat: 'apps', alsoCat: 'media', icon: '🎧',
      en: 'Web Audio Music Player & Synth App',
      fr: 'Lecteur Audio & Synthétiseur Web',
      descEn: 'Interactive editable music studio with procedural Web Audio synthesis and equalizer.',
      descFr: 'Studio musical Web Audio modifiable avec synthé et égaliseur visuel.',
      tags: 'music audio player synth beatmaker drum sound app',
      url: '/ia-architecte-studio-ultra/index.html?template=music', ideUrl: '/ia-architecte-studio-ultra/index.html?template=music'
    },
    {
      id: 'app-gallery', cat: 'apps', icon: '🖼️',
      en: 'Photography Portfolio & Lightbox Gallery',
      fr: 'Portfolio Photo & Galerie Lightbox',
      descEn: 'Masonry creative portfolio with category filtering and fullscreen lightbox viewer.',
      descFr: 'Portfolio créatif masonry avec filtres par catégorie et visionneuse plein écran.',
      tags: 'portfolio gallery photo agency showcase photography website app',
      url: '/ia-architecte-studio-ultra/index.html?template=gallery', ideUrl: '/ia-architecte-studio-ultra/index.html?template=gallery'
    },
    {
      id: 'app-paint', cat: 'apps', icon: '🖌️',
      en: 'HTML5 Digital Paint & Drawing Canvas App',
      fr: 'Application Dessin & Paint HTML5',
      descEn: 'Interactive browser drawing canvas with brushes, colors, undo & PNG download.',
      descFr: 'Toile de dessin navigateur avec pinceaux, couleurs, annulation et export PNG.',
      tags: 'paint draw sketch canvas art brush illustration app',
      url: '/ia-architecte-studio-ultra/index.html?template=paint', ideUrl: '/ia-architecte-studio-ultra/index.html?template=paint'
    },
    {
      id: 'app-quiz', cat: 'apps', icon: '🧠',
      en: 'Interactive Lead Quiz & Trivia App',
      fr: 'Quiz Interactif & Capture de Leads',
      descEn: 'Timed multi-choice quiz with instant scoring — great for lead generation & education.',
      descFr: 'Quiz chronométré à choix multiples avec score — idéal pour capter des leads.',
      tags: 'quiz trivia qcm lead education test interactive app',
      url: '/ia-architecte-studio-ultra/index.html?template=quiz', ideUrl: '/ia-architecte-studio-ultra/index.html?template=quiz'
    },
    {
      id: 'app-flashcards', cat: 'apps', icon: '🗂️',
      en: '3D Flipping Study Flashcards App',
      fr: 'Application Flashcards 3D Révision',
      descEn: 'Interactive flip cards for language learning, exams and spaced repetition.',
      descFr: 'Cartes de révision 3D interactives pour langues et examens.',
      tags: 'flashcards study learn education cards flip app',
      url: '/ia-architecte-studio-ultra/index.html?template=flashcards', ideUrl: '/ia-architecte-studio-ultra/index.html?template=flashcards'
    },
    {
      id: 'app-typing', cat: 'apps', icon: '⌨️',
      en: 'WPM Speed Typing Test App',
      fr: 'Test de Vitesse de Frappe (MPM)',
      descEn: 'Measure words-per-minute and accuracy with live highlighting and timer.',
      descFr: 'Mesurez votre vitesse de frappe et précision en temps réel.',
      tags: 'typing speed wpm keyboard test practice app',
      url: '/ia-architecte-studio-ultra/index.html?template=typing', ideUrl: '/ia-architecte-studio-ultra/index.html?template=typing'
    },
    {
      id: 'app-weather', cat: 'apps', icon: '⛅',
      en: 'Modern Weather Dashboard App',
      fr: 'Application Tableau de Bord Météo',
      descEn: 'Glassmorphic forecast dashboard with city switcher, hourly cards & icons.',
      descFr: 'Dashboard météo glassmorphique avec prévisions horaires et villes.',
      tags: 'weather meteo forecast climate dashboard app',
      url: '/ia-architecte-studio-ultra/index.html?template=weather', ideUrl: '/ia-architecte-studio-ultra/index.html?template=weather'
    },
    {
      id: 'app-calculator', cat: 'apps', icon: '🧮',
      en: 'Scientific Calculator Pro App',
      fr: 'Calculatrice Scientifique Pro',
      descEn: 'Sleek glassmorphic calculator with history tape and keyboard support.',
      descFr: 'Calculatrice scientifique élégante avec historique et support clavier.',
      tags: 'calculator math scientific compute app',
      url: '/ia-architecte-studio-ultra/index.html?template=calculator', ideUrl: '/ia-architecte-studio-ultra/index.html?template=calculator'
    },
    {
      id: 'app-password', cat: 'apps', icon: '🔑',
      en: 'Secure Password Generator App',
      fr: 'Générateur de Mots de Passe Sécurisés',
      descEn: 'Crypto-grade password creator with entropy strength meter & 1-click copy.',
      descFr: 'Créateur de mots de passe forts avec indicateur d’entropie et copie 1 clic.',
      tags: 'password security generator vault random crypto app',
      url: '/ia-architecte-studio-ultra/index.html?template=password', ideUrl: '/ia-architecte-studio-ultra/index.html?template=password'
    },
    {
      id: 'app-regex', cat: 'apps', alsoCat: 'tools', icon: '🔎',
      en: 'Live Regex Tester & Debugger App',
      fr: 'Testeur & Débogueur Regex en Direct',
      descEn: 'Test JavaScript regular expressions with instant match highlighting and flags.',
      descFr: 'Testez vos expressions régulières JS avec surlignage instantané.',
      tags: 'regex regexp pattern tester developer tool app',
      url: '/ia-architecte-studio-ultra/index.html?template=regex', ideUrl: '/ia-architecte-studio-ultra/index.html?template=regex'
    },
    {
      id: 'app-json', cat: 'apps', alsoCat: 'tools', icon: '{}',
      en: 'JSON Formatter & Tree Explorer App',
      fr: 'Formateur & Explorateur JSON',
      descEn: 'Validate, beautify, minify and inspect nested JSON payloads offline.',
      descFr: 'Validez, formatez et explorez vos données JSON hors-ligne.',
      tags: 'json formatter validator beautify minify developer app',
      url: '/ia-architecte-studio-ultra/index.html?template=json', ideUrl: '/ia-architecte-studio-ultra/index.html?template=json'
    },
    {
      id: 'app-hash', cat: 'apps', alsoCat: 'tools', icon: '#️⃣',
      en: 'SHA-256 / Hash & Crypto Encoder App',
      fr: 'Encodeur Hash SHA-256 & Crypto',
      descEn: 'Generate SHA-256, SHA-512 & Base64 hashes locally in the browser.',
      descFr: 'Générez des empreintes SHA-256, SHA-512 et Base64 localement.',
      tags: 'hash sha256 crypto encode security developer app',
      url: '/ia-architecte-studio-ultra/index.html?template=hash', ideUrl: '/ia-architecte-studio-ultra/index.html?template=hash'
    },
    {
      id: 'app-snake', cat: 'apps', alsoCat: 'media', icon: '🐍',
      en: 'Editable Game: Neon Snake Arcade',
      fr: 'Jeu Modifiable : Snake Néon Arcade',
      descEn: 'Full playable HTML5 Canvas Snake game — play or customize every rule in code.',
      descFr: 'Jeu Snake Canvas HTML5 complet — jouez ou modifiez le code source.',
      tags: 'snake game jeu arcade canvas editable code app',
      url: '/ia-architecte-studio-ultra/index.html?template=snake', ideUrl: '/ia-architecte-studio-ultra/index.html?template=snake'
    },
    {
      id: 'app-breaker', cat: 'apps', alsoCat: 'media', icon: '🧱',
      en: 'Editable Game: Neon Brick Breaker',
      fr: 'Jeu Modifiable : Casse-Briques Néon',
      descEn: 'Classic Arkanoid brick breaker with neon trails and customizable levels in code.',
      descFr: 'Casse-briques néon classique avec niveaux modifiables dans l’éditeur.',
      tags: 'breaker breakout arkanoid brick game jeu arcade editable app',
      url: '/ia-architecte-studio-ultra/index.html?template=breaker', ideUrl: '/ia-architecte-studio-ultra/index.html?template=breaker'
    },
    {
      id: 'app-space', cat: 'apps', alsoCat: 'media', icon: '👾',
      en: 'Editable Game: Neon Space Shooter',
      fr: 'Jeu Modifiable : Space Shooter Néon',
      descEn: 'Fast-paced 60 FPS galactic shooter with waves, explosions and editable JS.',
      descFr: 'Jeu de tir spatial 60 FPS avec vagues, explosions et JS modifiable.',
      tags: 'space shooter invaders arcade game jeu editable code app',
      url: '/ia-architecte-studio-ultra/index.html?template=space', ideUrl: '/ia-architecte-studio-ultra/index.html?template=space'
    },
    {
      id: 'app-pong', cat: 'apps', alsoCat: 'media', icon: '🏓',
      en: 'Editable Game: Cyber Pong vs AI',
      fr: 'Jeu Modifiable : Cyber Pong contre IA',
      descEn: 'Retro-modern Pong game with smart AI paddle and particle effects.',
      descFr: 'Jeu Pong rétro-moderne avec raquette IA et effets de particules.',
      tags: 'pong game jeu ai retro arcade editable app',
      url: '/ia-architecte-studio-ultra/index.html?template=pong', ideUrl: '/ia-architecte-studio-ultra/index.html?template=pong'
    },
    {
      id: 'app-memory', cat: 'apps', alsoCat: 'media', icon: '🃏',
      en: 'Editable Game: Memory Match Cards',
      fr: 'Jeu Modifiable : Jeu de Mémoire',
      descEn: '3D flipping card memory challenge with timer, move counter and custom icons.',
      descFr: 'Jeu de mémoire avec cartes 3D, chronomètre et compteur de coups.',
      tags: 'memory cards match puzzle game jeu editable app',
      url: '/ia-architecte-studio-ultra/index.html?template=memory', ideUrl: '/ia-architecte-studio-ultra/index.html?template=memory'
    },
    {
      id: 'app-tictactoe', cat: 'apps', alsoCat: 'media', icon: '❌',
      en: 'Editable Game: Unbeatable Tic-Tac-Toe AI',
      fr: 'Jeu Modifiable : Morpion IA Imbattable',
      descEn: 'Minimax AI Tic-Tac-Toe with scoreboard and glowing winning lines.',
      descFr: 'Morpion avec IA Minimax, tableau de score et effets lumineux.',
      tags: 'tictactoe morpion game jeu minimax puzzle editable app',
      url: '/ia-architecte-studio-ultra/index.html?template=tictactoe', ideUrl: '/ia-architecte-studio-ultra/index.html?template=tictactoe'
    },

    // =========================================================================
    // 6. ALL 10+ FREE OFFLINE DEV TOOLS & STARTER APPS + GUIDES (22 items)
    // =========================================================================
    {
      id: 'tool-hub-main', cat: 'tools', featured: true, icon: '🛠️',
      en: 'Free Developer Tools & Sandbox Hub (10+ Offline Tools)',
      fr: 'Hub Outils Développeurs Gratuits (10+ Hors-Ligne)',
      descEn: '100% free client-side developer utilities — zero uploads, zero tracking, instant offline speed.',
      descFr: '10+ outils développeurs 100% gratuits et hors-ligne — zéro envoi serveur.',
      tags: 'free tools developer hub offline converters sandbox utilities',
      url: '/free-tools/index.html'
    },
    {
      id: 'tool-omniconvert', cat: 'tools', featured: true, icon: '🔄',
      en: 'OmniConvert Pro 2.0 (Offline Image/PDF/JSON/Audio/QR)',
      fr: 'OmniConvert Pro 2.0 (Convertisseur Hors-Ligne Universel)',
      descEn: 'Convert WebP/PNG/JPG images, PDF, JSON/CSV/YAML, audio & QR codes 100% locally in browser.',
      descFr: 'Convertissez images WebP/PNG/JPG, PDF, JSON/CSV/YAML, audio et QR 100% hors-ligne.',
      tags: 'convert converter omniconvert webp png jpg pdf json csv yaml audio qr offline tool free',
      url: '/free-tools/omni-convert/index.html'
    },
    {
      id: 'tool-playground', cat: 'tools', icon: '💻',
      en: 'Live HTML / CSS / JS Code Sandbox v2.0',
      fr: 'Sandbox Code Live HTML / CSS / JS v2.0',
      descEn: 'Instant split-screen CodeMirror editor with live console, 8 presets & #code= URL sharing.',
      descFr: 'Éditeur CodeMirror temps réel avec console live, 8 presets et partage #code=.',
      tags: 'sandbox playground codepen html css js editor test live console tool free',
      url: '/free-tools/playground/index.html'
    },
    {
      id: 'tool-tailwind', cat: 'tools', icon: '🌬️',
      en: 'Tailwind CSS → Clean Vanilla CSS Converter',
      fr: 'Convertisseur Tailwind CSS → CSS Pur',
      descEn: 'Transpile Tailwind utility classes into clean standalone standard CSS rules offline.',
      descFr: 'Convertissez vos classes Tailwind en CSS standard propre hors-ligne.',
      tags: 'tailwind css converter vanilla transpile styles tool free',
      url: '/free-tools/converters/tailwind-to-vanilla/index.html'
    },
    {
      id: 'tool-svg-opt', cat: 'tools', icon: '✂️',
      en: 'SVG Optimizer & JSX Converter',
      fr: 'Optimiseur SVG & Convertisseur JSX',
      descEn: 'Shrink SVG icons and logos by up to 65% offline and convert directly to React JSX.',
      descFr: 'Allégez vos logos et icônes SVG jusqu’à 65% et convertissez-les en React JSX.',
      tags: 'svg optimizer minify compress jsx react icon vector tool free',
      url: '/free-tools/converters/svg-optimizer/index.html'
    },
    {
      id: 'tool-css-mesh', cat: 'tools', icon: '🌈',
      en: 'CSS Mesh Gradient & Smooth Shadow Lab',
      fr: 'Labo Dégradés Mesh CSS & Ombres Lisses',
      descEn: 'Build multi-orb mesh gradients, layered soft shadows & animated neon borders in pure CSS.',
      descFr: 'Créez des dégradés Mesh multi-orbes et ombres douces exportables en CSS ou Tailwind.',
      tags: 'css mesh gradient shadow border neon glow generator ui tool free',
      url: '/free-tools/converters/css-mesh-lab/index.html'
    },
    {
      id: 'tool-bento', cat: 'tools', icon: '🧱',
      en: 'CSS Grid Bento Layout Builder',
      fr: 'Constructeur Grille CSS Bento',
      descEn: 'Visually design responsive SaaS Bento grids and copy clean vanilla CSS.',
      descFr: 'Concevez visuellement des grilles Bento SaaS responsives en CSS pur.',
      tags: 'bento grid css layout builder responsive saas tool free',
      url: '/free-tools/converters/grid-bento-builder/index.html'
    },
    {
      id: 'tool-markdown', cat: 'tools', icon: '📝',
      en: 'Markdown GFM → Clean HTML Compiler',
      fr: 'Compilateur Markdown GFM → HTML Propre',
      descEn: 'Convert GitHub-Flavored Markdown documentation into styled HTML with live preview.',
      descFr: 'Convertissez vos documents Markdown en HTML propre avec aperçu temps réel.',
      tags: 'markdown md gfm html converter docs readme compiler tool free',
      url: '/free-tools/converters/markdown-to-html/index.html'
    },
    {
      id: 'tool-base64', cat: 'tools', icon: '🧬',
      en: 'Base64 Image & Data URI Toolkit',
      fr: 'Boîte à Outils Base64 & Data URI',
      descEn: 'Encode or decode text, images and assets to Base64 / Data URI 100% locally.',
      descFr: 'Encodez ou décodez texte et images en Base64 / Data URI localement.',
      tags: 'base64 encode decode data uri image string converter tool free',
      url: '/free-tools/converters/base64/index.html'
    },
    {
      id: 'tool-font-3d', cat: 'tools', alsoCat: '3d', icon: '🔠',
      en: '3D WebGL Text & Font Previewer',
      fr: 'Prévisualiseur Texte & Polices 3D WebGL',
      descEn: 'Extrude custom 3D headline typography with metallic shaders and export code.',
      descFr: 'Extrudez vos titres en 3D WebGL métallique et exportez le code.',
      tags: '3d text font typography webgl headline generator tool free',
      url: '/free-tools/converters/font-previewer-3d/index.html'
    },
    {
      id: 'tool-text-html', cat: 'tools', icon: '📄',
      en: 'Rich Text → Clean Semantic HTML Converter',
      fr: 'Convertisseur Texte → HTML Sémantique',
      descEn: 'Turn formatted articles or notes into clean semantic HTML paragraphs and lists.',
      descFr: 'Transformez vos textes formatés en HTML sémantique propre.',
      tags: 'text to html converter clean semantic paste tool free',
      url: '/free-tools/converters/text-to-html/index.html'
    },
    {
      id: 'tool-swiss-kit', cat: 'tools', icon: '🧰',
      en: 'Dev Swiss Kit (Regex, JWT Decoder, UUID & Colors)',
      fr: 'Kit Suisse Dev (Regex, Décodeur JWT, UUID)',
      descEn: 'All-in-one developer utility belt: JWT inspector, UUID v4 generator, Regex & timestamp converter.',
      descFr: 'Couteau suisse développeur : inspecteur JWT, générateur UUID, Regex et timestamps.',
      tags: 'dev swiss kit jwt uuid regex timestamp hash color utility tool free',
      url: '/free-tools/converters/dev-swiss-kit/index.html'
    },
    {
      id: 'hub-marketing', cat: 'ads', icon: '💼',
      en: 'Marketing & Interactive 3D Widgets Suite Hub',
      fr: 'Hub Suite Marketing & Widgets 3D',
      descEn: 'Explore Ad-Genius AI Pro (44), 3D Marketing Lab (9) & AI Widget Studio in one organized page.',
      descFr: 'Explorez Ad-Genius AI Pro (44), 3D Marketing Lab (9) et Widget Studio sur une page.',
      tags: 'marketing widgets hub suite ad genius lab embed shopify wordpress',
      url: '/marketing-widgets/index.html'
    },
    {
      id: 'hub-starter-apps', cat: 'tools', alsoCat: 'apps', icon: '🎁',
      en: '10 Free Starter Apps (1 Free ZIP Export / Day)',
      fr: '10 Apps de Départ (1 Export ZIP Gratuit / Jour)',
      descEn: 'Preview and export 10 standalone HTML/JS/Three.js starter apps (Globe 3D, Matrix Rain, Vault, Glass Cards).',
      descFr: 'Testez et exportez 10 apps autonomes (Globe 3D, Pluie Matrix, Coffre, Cartes 3D).',
      tags: 'starter apps free zip download daily matrix globe earth password vault glass cards',
      url: '/index.html#app-hub-showcase'
    },
    {
      id: 'hub-starter-matrix', cat: 'tools', icon: '🟩',
      en: 'Starter App: Matrix Digital Rain Streamer (ZIP)',
      fr: 'App Départ : Pluie Digitale Matrix (ZIP)',
      descEn: '60 FPS glowing Matrix code rain canvas ready to export as a standalone ZIP.',
      descFr: 'Effet pluie digitale Matrix 60 FPS exportable en archive ZIP.',
      tags: 'matrix rain digital canvas animation starter zip',
      url: '/index.html#app-hub-showcase'
    },
    {
      id: 'hub-starter-globe', cat: 'tools', alsoCat: '3d', icon: '🌍',
      en: 'Starter App: Quantum Neural AI Globe & 3D Earth (ZIP)',
      fr: 'App Départ : Globe Neural IA & Terre 3D (ZIP)',
      descEn: 'Interactive Three.js 3D neural globe with live orbital nodes & geolocation markers.',
      descFr: 'Globe 3D neural Three.js interactif avec nœuds orbitaux et marqueurs.',
      tags: 'globe earth 3d neural ai threejs geolocation starter zip',
      url: '/index.html#app-hub-showcase'
    },
    {
      id: 'hub-starter-glass', cat: 'tools', alsoCat: '3d', icon: '🪟',
      en: 'Starter App: 3D Glassmorphism Interactive Cards (ZIP)',
      fr: 'App Départ : Cartes 3D Glassmorphisme (ZIP)',
      descEn: 'Cursor-tilting holographic glass cards with light reflection & standalone CSS/JS.',
      descFr: 'Cartes glassmorphisme 3D inclinables au curseur avec reflets lumineux.',
      tags: 'glassmorphism 3d cards tilt ui component starter zip',
      url: '/index.html#app-hub-showcase'
    },
    {
      id: 'guide-compare', cat: 'tools', icon: '⚖️',
      en: 'Comparisons: IA Code Studio vs CodePen, Spline & Webflow',
      fr: 'Comparatifs : IA Code Studio vs CodePen, Spline & Webflow',
      descEn: 'Side-by-side comparison of features, offline privacy, exports and pricing.',
      descFr: 'Comparaison détaillée des fonctionnalités, confidentialité, exports et tarifs.',
      tags: 'compare comparison alternative codepen spline webflow bolt v0 lovable',
      url: '/compare/index.html'
    },
    {
      id: 'guide-ai-apps', cat: 'tools', icon: '📖',
      en: 'Guide: How to Build Web Apps with AI Prompts',
      fr: 'Guide : Créer des Apps Web avec des Prompts IA',
      descEn: 'Step-by-step tutorial on crafting prompts that generate production HTML, CSS & JS.',
      descFr: 'Tutoriel étape par étape pour rédiger des prompts générant du code propre.',
      tags: 'guide tutorial how to build web apps ai prompts learn',
      url: '/how-to-build-web-apps-with-ai-prompts.html'
    },
    {
      id: 'guide-embed-3d', cat: 'tools', alsoCat: '3d', icon: '📘',
      en: 'Guide: How to Embed 3D Models on Any Website',
      fr: 'Guide : Intégrer des Modèles 3D sur son Site',
      descEn: 'Learn how to embed fast 60 FPS WebGL & Three.js scenes into Shopify, WordPress or HTML.',
      descFr: 'Apprenez à intégrer des scènes 3D WebGL sur Shopify, WordPress ou HTML.',
      tags: 'guide tutorial embed 3d model website shopify wordpress webflow',
      url: '/how-to-embed-3d-model-website.html'
    },
    {
      id: 'guide-offline-convert', cat: 'tools', icon: '🔒',
      en: 'Guide: How to Convert Files 100% Offline in Browser',
      fr: 'Guide : Convertir des Fichiers 100% Hors-Ligne',
      descEn: 'Zero-upload local file conversion guide using WebAssembly and OmniConvert Pro.',
      descFr: 'Guide de conversion locale sans serveur avec OmniConvert Pro.',
      tags: 'guide offline convert files privacy pdf webp json local',
      url: '/how-to-convert-files-offline.html'
    }
  ];

  // Friendly URL -> Metadata map for automatic "Continue Where You Left Off" tracking
  const TRACKABLE_ROUTES = [
    { match: 'ia-architecte-app', id: 'ide-studio-pro', icon: '🏛️', en: 'Studio Pro v4.0', fr: 'Studio Pro v4.0', url: '/ia-architecte-app/index.html' },
    { match: 'ia-architecte-studio-ultra', id: 'ide-studio-ultra', icon: '⚡', en: 'Studio ULTRA v3.0', fr: 'Studio ULTRA v3.0', url: '/ia-architecte-studio-ultra/index.html' },
    { match: 'ad-genius-ai', id: 'ad-hub-main', icon: '📣', en: 'Ad-Genius AI (44)', fr: 'Ad-Genius AI (44)', url: '/ad-genius-ai/index.html' },
    { match: 'cyber-creative-studio', id: 'media-cyber-music', icon: '🎵', en: 'Music & 3D Video', fr: 'Musique & Vidéo 3D', url: '/cyber-creative-studio/index.html' },
    { match: '3d-creative-studio', id: 'studio-3d-creative', icon: '✨', en: '3D Creative UI', fr: '3D Creative UI', url: '/3d-creative-studio/index.html' },
    { match: '3d-liquid-chrome-studio', id: 'studio-liquid-chrome', icon: '🪩', en: 'Liquid Chrome 4D', fr: 'Chrome Liquide 4D', url: '/3d-liquid-chrome-studio/index.html' },
    { match: 'studio-3d-4d-pro', id: 'studio-3d-4d-pro', icon: '🕒', en: 'Studio 3D/4D & Clock', fr: 'Studio 3D/4D & Clock', url: '/studio-3d-4d-pro/index.html' },
    { match: 'free-tools/omni-convert', id: 'tool-omniconvert', icon: '🔄', en: 'OmniConvert Pro', fr: 'OmniConvert Pro', url: '/free-tools/omni-convert/index.html' },
    { match: 'free-tools/playground', id: 'tool-playground', icon: '💻', en: 'Live Sandbox', fr: 'Sandbox Live', url: '/free-tools/playground/index.html' },
    { match: 'free-tools', id: 'tool-hub-main', icon: '🛠️', en: 'Free Dev Tools', fr: 'Outils Dev Gratuits', url: '/free-tools/index.html' },
    { match: '3d-marketing-lab', id: 'lab-hub', icon: '🧪', en: '3D Marketing Lab', fr: '3D Marketing Lab', url: '/3d-marketing-lab/index.html' },
    { match: 'cyber-arcade', id: 'media-cyber-arcade', icon: '🎮', en: 'Cyber Arcade 3D', fr: 'Cyber Arcade 3D', url: '/cyber-arcade/index.html' },
    { match: 'retro-arcade', id: 'media-retro-arcade', icon: '🕹️', en: 'Retro 80s Arcade', fr: 'Arcade Rétro 80s', url: '/retro-arcade/index.html' },
    { match: 'arcade', id: 'media-arcade-hub', icon: '🎮', en: 'Arcade Showcase', fr: 'Vitrine Arcade', url: '/arcade/index.html' }
  ];

  let activeCat = 'all';
  let paletteOpen = false;
  let paletteIdx = 0;
  let paletteItems = [];

  function getLang() {
    if (window.currentLang === 'fr') return 'fr';
    if (document.documentElement && document.documentElement.lang === 'fr') return 'fr';
    return 'en';
  }
  function isFr() { return getLang() === 'fr'; }

  function normStr(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function mapCatFilter(cat) {
    // Support both legacy 'apps' and clean categories
    return cat || 'all';
  }

  function scoreItem(item, query) {
    if (!query) {
      let base = 5;
      if (item.featured) base += 14;
      if (item.isNew) base += 8;
      if (item.cat === 'ide') base += 6;
      return base;
    }
    const tokens = normStr(query).split(/\s+/).filter(Boolean);
    const titleHay = normStr(item.en + ' ' + item.fr);
    const fullHay = normStr(`${item.en} ${item.fr} ${item.descEn} ${item.descFr} ${item.tags} ${item.cat} ${item.alsoCat || ''}`);
    let score = 0;
    for (const tok of tokens) {
      if (titleHay.includes(tok)) {
        score += 22;
      } else if (fullHay.includes(tok)) {
        score += 11;
      } else if (tok.length >= 4 && fullHay.includes(tok.slice(0, -1))) {
        score += 6;
      }
    }
    if (score > 0 && item.featured) score += 4;
    if (score > 0 && item.isNew) score += 2;
    return score;
  }

  function filterCatalog(query, catOverride) {
    const cat = mapCatFilter(catOverride !== undefined ? catOverride : activeCat);
    const q = String(query || '').trim();
    return CATALOG
      .filter(it => {
        if (cat === 'all') return true;
        if (cat === 'ide') return it.cat === 'ide' || it.cat === 'apps';
        return it.cat === cat || it.alsoCat === cat;
      })
      .map(it => ({ it, s: scoreItem(it, q) }))
      .filter(x => !q || x.s > 0)
      .sort((a, b) => b.s - a.s)
      .map(x => x.it);
  }

  function ensureResultsPanel(form) {
    let panel = document.getElementById('sf-results-panel');
    if (!panel && form) {
      panel = document.createElement('div');
      panel.id = 'sf-results-panel';
      panel.className = 'sf-results-panel';
      form.appendChild(panel);
    }
    return panel;
  }

  function renderResults(query, catOverride, openAlways) {
    const form = document.querySelector('.prompt-launcher');
    const panel = ensureResultsPanel(form);
    if (!panel) return;

    const q = String(query || '').trim();
    if (!q && !openAlways) {
      panel.classList.remove('open');
      return;
    }

    const filtered = filterCatalog(q, catOverride);
    const fr = isFr();
    const catLabels = {
      ide: 'AI IDE',
      ads: fr ? 'PUB STUDIO' : 'AD STUDIO',
      '3d': '3D WEBGL',
      media: fr ? 'MUSIQUE / JEUX' : 'MUSIC / GAMES',
      apps: fr ? 'APP CODE' : 'EDITABLE APP',
      tools: fr ? 'OUTIL GRATUIT' : 'FREE TOOL'
    };

    const topItems = filtered.slice(0, 8);
    const safeQ = q.replace(/</g, '&lt;');
    const headText = q
      ? (fr ? `<strong>${filtered.length}</strong> résultats instantanés pour « ${safeQ} » (${CATALOG.length} indexés)` : `<strong>${filtered.length}</strong> instant matches for “${safeQ}” (${CATALOG.length} indexed)`)
      : (fr ? `<strong>${filtered.length}</strong> studios & applications prêts à lancer` : `<strong>${filtered.length}</strong> ready-to-launch studios & editable apps`);

    let cardsHtml = '';
    if (!topItems.length) {
      cardsHtml = `<div class="sf-empty">
        ${fr
          ? 'Aucun résultat exact — demandez à notre <strong>Guide IA du Site</strong> ou ouvrez <strong>Studio Pro v4.0</strong> / <strong>Studio ULTRA v3.0</strong> !'
          : 'No exact preset found — ask our <strong>AI Site Guide</strong> or jump into <strong>Studio Pro v4.0</strong> / <strong>Studio ULTRA v3.0</strong>!'}
        <div style="margin-top:12px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <button type="button" class="sf-btn-launch" style="flex:0 1 auto;padding:9px 16px;" onclick="if(window.PortalAIGuide)window.PortalAIGuide.openWithQuery('${safeQ.replace(/'/g, '')}')">🤖 ${fr ? 'Demander au Guide IA' : 'Ask AI Site Guide'}</button>
          <a href="/ia-architecte-app/index.html?lang=${getLang()}" class="sf-btn-ide" style="padding:9px 16px;">💻 ${fr ? 'Ouvrir Studio Pro v4.0' : 'Open Studio Pro v4.0'}</a>
        </div>
      </div>`;
    } else {
      cardsHtml = topItems.map(item => {
        const title = fr ? item.fr : item.en;
        const desc = fr ? item.descFr : item.descEn;
        const badgeCls = item.isNew ? 'sf-cat-new' : ('sf-cat-' + (item.cat === 'media' ? 'apps' : (item.cat === 'ide' ? 'apps' : item.cat)));
        const badgeTxt = item.isNew ? (fr ? '★ NOUVEAU' : '★ NEW') : (catLabels[item.cat] || 'STUDIO');
        const ideHref = item.ideUrl || '';
        const ideLabel = item.cat === 'apps'
          ? (fr ? '💻 Éditer le Code' : '💻 Edit Code')
          : (fr ? '💻 + Code IDE' : '💻 + IDE Code');
        return `<article class="sf-card">
          <div class="sf-card-top">
            <div class="sf-card-title-row">
              <span class="sf-card-icon">${item.icon}</span>
              <span class="sf-card-title">${title}</span>
            </div>
            <span class="sf-cat-pill ${badgeCls}">${badgeTxt}</span>
          </div>
          <p class="sf-card-desc">${desc}</p>
          <div class="sf-card-actions">
            <a href="${item.url}" class="sf-btn-launch" data-track-studio="${item.id}">⚡ ${fr ? 'Ouvrir' : 'Launch'}</a>
            ${ideHref && ideHref !== item.url ? `<a href="${ideHref}" class="sf-btn-ide" data-track-studio="${item.id}">${ideLabel}</a>` : ''}
          </div>
        </article>`;
      }).join('');
    }

    panel.innerHTML = `
      <div class="sf-results-head">
        <span>🔍 ${headText}</span>
        <div style="display:flex;align-items:center;gap:8px;">
          <button type="button" class="sf-close-btn" id="sf-ask-ai-btn">🤖 ${fr ? 'Demander à l’IA' : 'Ask AI Guide'}</button>
          <button type="button" class="sf-close-btn" id="sf-close-results">✕ ${fr ? 'Fermer' : 'Close'}</button>
        </div>
      </div>
      <div class="sf-results-grid">${cardsHtml}</div>`;
    panel.classList.add('open');

    const closeBtn = document.getElementById('sf-close-results');
    if (closeBtn) closeBtn.addEventListener('click', () => panel.classList.remove('open'));
    const aiBtn = document.getElementById('sf-ask-ai-btn');
    if (aiBtn) {
      aiBtn.addEventListener('click', () => {
        panel.classList.remove('open');
        if (window.PortalAIGuide) {
          if (q) window.PortalAIGuide.openWithQuery(q);
          else window.PortalAIGuide.open();
        }
      });
    }
  }

  // ── "Continue Where You Left Off" (Discreet Returning-User Resume Strip) ─
  function getRecents() {
    try {
      const raw = JSON.parse(localStorage.getItem(RECENTS_KEY) || '[]');
      return Array.isArray(raw) ? raw.slice(0, 4) : [];
    } catch (e) { return []; }
  }

  function recordVisit(entry) {
    if (!entry || !entry.url) return;
    try {
      const list = getRecents().filter(x => x.id !== entry.id);
      list.unshift({ id: entry.id, icon: entry.icon || '⚡', en: entry.en, fr: entry.fr || entry.en, url: entry.url, ts: Date.now() });
      localStorage.setItem(RECENTS_KEY, JSON.stringify(list.slice(0, 4)));
    } catch (e) {}
  }

  function renderResumeStrip() {
    const strip = document.getElementById('portal-resume-strip');
    if (!strip) return;
    const recents = getRecents();
    if (!recents.length) {
      strip.style.display = 'none';
      return;
    }
    const fr = isFr();
    strip.innerHTML = `
      <span class="resume-label">🕒 ${fr ? 'Reprendre :' : 'Continue:'}</span>
      <div class="resume-pills">
        ${recents.map(r => {
          const rawLabel = fr ? r.fr : r.en;
          const label = String(rawLabel || '').replace('Ad-Genius AI (34)', 'Ad-Genius AI (44)');
          return `<a href="${r.url}" class="resume-pill"><span>${r.icon}</span> <span>${label}</span></a>`;
        }).join('')}
      </div>
      <button type="button" class="resume-clear-btn" id="resume-clear-btn" title="${fr ? 'Effacer' : 'Clear'}" aria-label="${fr ? 'Effacer' : 'Clear'}">✕</button>`;
    strip.style.display = 'inline-flex';
    const clr = document.getElementById('resume-clear-btn');
    if (clr) {
      clr.addEventListener('click', () => {
        try { localStorage.removeItem(RECENTS_KEY); } catch (e) {}
        strip.style.display = 'none';
      });
    }
  }

  function bindClickTracking() {
    document.addEventListener('click', (e) => {
      const link = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!link) return;
      const href = link.getAttribute('href') || '';
      if (!href || href.startsWith('#') || href.startsWith('http')) return;
      for (const route of TRACKABLE_ROUTES) {
        if (href.includes(route.match)) {
          recordVisit(route);
          break;
        }
      }
    }, true);
  }

  // ── Universal Ctrl+K / Cmd+K Portal Command Palette ──────────────────────
  function buildPaletteDOM() {
    if (document.getElementById('sf-cmd-palette')) return;
    const ov = document.createElement('div');
    ov.id = 'sf-cmd-palette';
    ov.className = 'sf-cmd-overlay';
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    ov.innerHTML = `
      <div class="sf-cmd-box">
        <div class="sf-cmd-head">
          <span class="sf-cmd-ic">🔍</span>
          <input type="text" id="sf-cmd-input" class="sf-cmd-input" autocomplete="off" placeholder="Jump to any of ${CATALOG.length}+ studios, apps, 3D labs, music or tools..." />
          <span class="sf-cmd-count" id="sf-cmd-count">${CATALOG.length}</span>
          <button type="button" class="sf-cmd-esc" id="sf-cmd-close">ESC</button>
        </div>
        <div class="sf-cmd-list" id="sf-cmd-list"></div>
        <div class="sf-cmd-foot" id="sf-cmd-foot">
          <span>↑↓ Navigate · ↵ Open · ESC Close</span>
          <button type="button" class="sf-cmd-ai-link" id="sf-cmd-open-ai">🤖 Ask AI Site Guide</button>
        </div>
      </div>`;
    ov.addEventListener('click', (e) => { if (e.target === ov) closePalette(); });
    document.body.appendChild(ov);

    const inp = document.getElementById('sf-cmd-input');
    const closeBtn = document.getElementById('sf-cmd-close');
    const aiBtn = document.getElementById('sf-cmd-open-ai');
    if (closeBtn) closeBtn.addEventListener('click', closePalette);
    if (aiBtn) {
      aiBtn.addEventListener('click', () => {
        const q = inp ? inp.value.trim() : '';
        closePalette();
        if (window.PortalAIGuide) {
          if (q) window.PortalAIGuide.openWithQuery(q);
          else window.PortalAIGuide.open();
        }
      });
    }
    if (inp) {
      inp.addEventListener('input', () => { paletteIdx = 0; renderPaletteList(inp.value); });
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          paletteIdx = Math.min(paletteIdx + 1, Math.max(0, paletteItems.length - 1));
          highlightPaletteRow();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          paletteIdx = Math.max(paletteIdx - 1, 0);
          highlightPaletteRow();
        } else if (e.key === 'Enter' && paletteItems[paletteIdx]) {
          e.preventDefault();
          const chosen = paletteItems[paletteIdx];
          recordVisit({ id: chosen.id, icon: chosen.icon, en: chosen.en.slice(0, 26), fr: chosen.fr.slice(0, 26), url: chosen.url });
          closePalette();
          window.location.href = chosen.url;
        } else if (e.key === 'Escape') {
          e.preventDefault();
          closePalette();
        }
      });
    }
  }

  function highlightPaletteRow() {
    const list = document.getElementById('sf-cmd-list');
    if (!list) return;
    list.querySelectorAll('.sf-cmd-row').forEach((row, i) => {
      row.classList.toggle('active', i === paletteIdx);
      if (i === paletteIdx && row.scrollIntoView) {
        try { row.scrollIntoView({ block: 'nearest' }); } catch (e) {}
      }
    });
  }

  function renderPaletteList(query) {
    const list = document.getElementById('sf-cmd-list');
    const cnt = document.getElementById('sf-cmd-count');
    if (!list) return;
    const fr = isFr();
    const matches = filterCatalog(query, 'all');
    paletteItems = matches.slice(0, 18);
    if (cnt) cnt.textContent = `${matches.length} ${fr ? 'rés.' : 'items'}`;

    if (!paletteItems.length) {
      list.innerHTML = `<div class="sf-cmd-empty">${fr ? 'Aucun studio trouvé — essayez le Guide IA ci-dessous !' : 'No match found — ask the AI Site Guide below!'}</div>`;
      return;
    }

    list.innerHTML = paletteItems.map((it, idx) => `
      <a href="${it.url}" class="sf-cmd-row${idx === paletteIdx ? ' active' : ''}" data-idx="${idx}">
        <span class="sf-cmd-row-ic">${it.icon}</span>
        <div class="sf-cmd-row-body">
          <div class="sf-cmd-row-title">${fr ? it.fr : it.en}</div>
          <div class="sf-cmd-row-desc">${fr ? it.descFr : it.descEn}</div>
        </div>
        <span class="sf-cmd-row-go">↵</span>
      </a>`).join('');
  }

  function openPalette(prefill) {
    buildPaletteDOM();
    const ov = document.getElementById('sf-cmd-palette');
    const inp = document.getElementById('sf-cmd-input');
    const aiBtn = document.getElementById('sf-cmd-open-ai');
    const fr = isFr();
    if (inp) {
      inp.placeholder = fr
        ? `Rechercher parmi ${CATALOG.length}+ studios, apps, musique, 3D ou outils...`
        : `Jump to any of ${CATALOG.length}+ studios, apps, music, 3D or tools...`;
      inp.value = prefill || '';
    }
    if (aiBtn) aiBtn.textContent = fr ? '🤖 Demander au Guide IA' : '🤖 Ask AI Site Guide';
    paletteIdx = 0;
    renderPaletteList(prefill || '');
    if (ov) ov.classList.add('open');
    paletteOpen = true;
    if (inp) setTimeout(() => inp.focus(), 30);
  }

  function closePalette() {
    const ov = document.getElementById('sf-cmd-palette');
    if (ov) ov.classList.remove('open');
    paletteOpen = false;
  }

  function initSmartFinder() {
    const form = document.querySelector('.prompt-launcher');
    if (form && !form.dataset.sfInit) {
      form.dataset.sfInit = '1';
      const input = form.querySelector('.prompt-input');
      if (input) {
        input.addEventListener('input', () => {
          renderResults(input.value, activeCat, false);
        });
        input.addEventListener('focus', () => {
          if (input.value.trim()) renderResults(input.value, activeCat, true);
        });
      }

      document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          setTimeout(() => {
            renderResumeStrip();
            const panel = document.getElementById('sf-results-panel');
            if (panel && panel.classList.contains('open') && input) {
              renderResults(input.value, activeCat, true);
            }
          }, 60);
        });
      });
    }

    renderResumeStrip();
    bindClickTracking();

    // Global Ctrl+K / Cmd+K shortcut
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && String(e.key || '').toLowerCase() === 'k') {
        e.preventDefault();
        if (paletteOpen) closePalette(); else openPalette();
      } else if (e.key === 'Escape' && paletteOpen) {
        closePalette();
      }
    });
  }

  window.IASmartFinder = {
    version: '3.0',
    setCategory: function (cat, btn) {
      activeCat = cat || 'all';
      document.querySelectorAll('.prompt-mode-btn').forEach(b => b.classList.remove('active'));
      if (btn) btn.classList.add('active');
      const input = document.querySelector('.prompt-launcher .prompt-input');
      renderResults(input ? input.value : '', activeCat, true);
    },
    search: function (query, cat) {
      const input = document.querySelector('.prompt-launcher .prompt-input');
      if (input && query !== undefined) input.value = query;
      if (cat) activeCat = cat;
      renderResults(query !== undefined ? query : (input ? input.value : ''), activeCat, true);
    },
    submit: function (e) {
      if (e) e.preventDefault();
      const input = document.querySelector('.prompt-launcher .prompt-input');
      const q = input ? input.value.trim() : '';
      renderResults(q, activeCat, true);
    },
    filter: filterCatalog,
    openPalette: openPalette,
    closePalette: closePalette,
    isPaletteOpen: () => paletteOpen,
    recordVisit: recordVisit,
    getRecents: getRecents,
    refreshResume: renderResumeStrip,
    getCatalog: () => CATALOG
  };

  // ── Real-Time Synced Homepage Mini-Clock (.clock-mini-dial) ─────────────
  function initLiveHomepageClock() {
    const dials = document.querySelectorAll('.clock-mini-dial');
    if (!dials.length) return;

    dials.forEach(dial => {
      if (dial.dataset.ticksReady === '1') return;
      dial.dataset.ticksReady = '1';
      for (let i = 0; i < 12; i++) {
        const tick = document.createElement('span');
        tick.className = 'clock-mini-tick' + (i % 3 === 0 ? ' major' : '');
        tick.style.transform = 'rotate(' + (i * 30) + 'deg)';
        dial.insertBefore(tick, dial.firstChild);
      }
    });

    const pad2 = n => (n < 10 ? '0' + n : String(n));
    let lastTs = 0;

    function updateClocks(ts) {
      if (!document.hidden && (!ts || ts - lastTs >= 45)) {
        lastTs = ts || 0;
        const now = new Date();
        const ms = now.getMilliseconds();
        const sec = now.getSeconds();
        const min = now.getMinutes();
        const hr = now.getHours();

        const secDeg = (sec + ms / 1000) * 6;
        const minDeg = (min + sec / 60) * 6;
        const hrDeg = ((hr % 12) + min / 60 + sec / 3600) * 30;
        const timeStr = pad2(hr) + ':' + pad2(min) + ':' + pad2(sec);

        dials.forEach(dial => {
          const hrEl = dial.querySelector('.clock-mini-hand.hr');
          const minEl = dial.querySelector('.clock-mini-hand.min');
          const secEl = dial.querySelector('.clock-mini-hand.sec');
          if (hrEl) hrEl.style.transform = 'rotate(' + hrDeg.toFixed(2) + 'deg)';
          if (minEl) minEl.style.transform = 'rotate(' + minDeg.toFixed(2) + 'deg)';
          if (secEl) secEl.style.transform = 'rotate(' + secDeg.toFixed(2) + 'deg)';
        });

        document.querySelectorAll('.clock-live-digital').forEach(el => {
          if (el.textContent !== timeStr) el.textContent = timeStr;
        });
      }
      window.requestAnimationFrame(updateClocks);
    }

    updateClocks(0);
  }

  document.addEventListener('DOMContentLoaded', () => {
    initSmartFinder();
    initLiveHomepageClock();
  });
})(window, document);
