/**
 * Clock Ultra Engine v2.0 (EN/FR)
 * High-fidelity 3D luxury clocks, Storefront Billboard Ads with QR, Happy Hour Dynamic Offers,
 * 3D Link-in-Bio, Data Dials, Live FM Radio, 60fps WebM Promo Video & 1-Click IDE Code Editing.
 */
window.ClockUltra3D = (() => {
    let panel = null, isOpen = false, clockGroup = null, clockGroupAdded = false;
    let activePanelTab = 'presets'; // presets | design | promo | modules | export
    let isRecordingPromo = false;

    // ── Core Watch & 3D Case Parameters (Instant-WOW Luxury Defaults) ──────
    let customLogoStr = null;
    let customOutlinePoints = null;
    let customSilhouettePoints = null;
    let dxfDataStr = null;
    let dxfTextStr = null;
    let dxfFileName = '';
    let pivotX = 0;
    let pivotY = 0;
    let handStyle = 'arrow'; // modern, classic, diamond, neon, arrow, none
    let markerStyle = 'lines'; // none, lines, dots, roman, arabic
    let markerColor = '#facc15';
    let markerSize = 1.0;
    let markerRadius = 30.5; // Inside the 36-radius bezel so all 60 markers are crisp & visible!
    let glassCover = true;
    let watchCase3D = true;
    let soundEnabled = false;
    let alarmTime = '12:00';
    let alarmEnabled = false;
    let modelColor = '#06b6d4';
    let chronoEnabled = false;
    let chronoRunning = false;
    let chronoTime = 0;
    let chronoColor = '#06b6d4';
    let chronoNeedleColor = '#ff2a5f';

    // Hand colors, lengths & widths
    let handHColor = '#ffd700';
    let handMColor = '#ffffff';
    let handSColor = '#ff2a5f';
    let handHLength = 18;
    let handMLength = 26;
    let handSLength = 31;
    let handHWidth = 1.6;
    let handMWidth = 1.1;
    let handSWidth = 0.45;

    // Face & lighting aesthetics
    let faceShape = 'circle'; // circle, square, none, custom, silhouette
    let faceColor = '#0a1228';
    let metalStyle = 'gold'; // none, gold, brass, steel, copper
    let glowEnabled = true;
    let glowColor = '#6366f1';
    let parallaxEnabled = true;
    let glareSweepEnabled = true;
    let gearsEnabled = false;
    let neonBorderEnabled = false;
    let neonBorderColor = '#06b6d4';
    let tourbillonEnabled = false;
    let moonPhaseEnabled = false;
    let liquidNeonEnabled = false;
    let steamPipesEnabled = false;
    let holoHudEnabled = false;

    // Custom Dial Texts (3 independent slots)
    let dialTexts = [
        { text: 'IA CODE STUDIO', color: '#ffd700', size: 10, font: 'Montserrat', x: 0, y: 12, rotation: 0, orientation: 'horizontal', preset: 'metallic', warp: false, warpRadius: 22, pulseWithTick: false },
        { text: 'CHRONOGRAPH 3D', color: '#94a3b8', size: 7, font: 'Inter', x: 0, y: -12, rotation: 0, orientation: 'horizontal', preset: 'flat', warp: false, warpRadius: 22, pulseWithTick: false },
        { text: '', color: '#38bdf8', size: 12, font: 'Inter', x: 0, y: 0, rotation: 0, orientation: 'horizontal', preset: 'glow', warp: false, warpRadius: 24, pulseWithTick: false }
    ];
    let activeTextTab = 0;

    // Advanced Dial Themes & Sub-dials
    let dialTexturePreset = 'sunburst'; // none, carbon, sunburst, marble, wood, sidef
    let weatherOverlay = 'none'; // none, rain, snow, mist
    let dynamicTimeColor = false;
    let audioReactive = false;
    let subDialMode = 'chrono'; // chrono, battery, gmt, performance, countdown

    // Interactive & Commercial Feature Flags
    let timeTravelEnabled = false;
    let timeTravelAutoReturn = true;
    let cursorMagnetismEnabled = false;
    let ambientTickEnabled = false;
    let hourlyChimeEnabled = false;
    let countdownTarget = '';
    let themePreset = 'custom';
    let historyTimelineEnabled = false;
    let teamPresenceRingEnabled = false;
    let kpiDashboardEnabled = false;
    let securityRadarEnabled = false;
    let audioVisualizerEnabled = false;
    let futureRoadmapEnabled = false;
    let exportWhiteLabel = false;

    // Happy Hour & Dynamic Time-Slot Advertising (NEW!)
    let happyHourEnabled = false;
    let happyHourSlots = [
        { startHour: 8, endHour: 12, title: 'Morning Coffee Deal', promo: '-25% Espresso & Pastry', ctaUrl: 'https://ia-codestudio.com', color: '#f59e0b' },
        { startHour: 12, endHour: 16, title: 'Express Lunch Menu', promo: 'Starter + Main €14.90', ctaUrl: 'https://ia-codestudio.com', color: '#10b981' },
        { startHour: 16, endHour: 23, title: 'Happy Hour 1+1 Free', promo: 'Scan QR for VIP Table', ctaUrl: 'https://ia-codestudio.com', color: '#ec4899' }
    ];
    let happyHourEditIdx = 0;

    // Financial & Billboard Campaigns
    let financialTickerEnabled = false;
    let financialAsset = 'BTC';
    let financialCurrency = 'USD';
    let billboardCampaignEnabled = false;
    let billboardClockDuration = 12;
    let billboardVisualPreview = false;
    let billboardTestLoopTimers = [];
    let billboardSlides = [
        {
            mediaType: 'text-only',
            mediaData: null,
            mediaName: '',
            title: 'FLASH PROMO — 40% OFF',
            titleColor: '#38bdf8',
            titleSize: 34,
            titleX: 50,
            titleY: 28,
            desc: 'Scan the QR code or tap below to claim your exclusive limited-time offer.',
            descColor: '#e2e8f0',
            descSize: 16,
            descX: 50,
            descY: 45,
            ctaText: 'Claim Offer Now →',
            ctaUrl: 'https://ia-codestudio.com',
            ctaColor: '#0ea5e9',
            bgType: 'gradient',
            bgColor1: '#090d1a',
            bgColor2: '#1e1b4b',
            duration: 7,
            showQr: true,
            layoutStyle: 'glass-card',
            mediaFit: 'cover',
            mediaScale: 100,
            mediaX: 50,
            mediaY: 50
        }
    ];
    let billboardActiveEditIndex = 0;

    // Focus, Booking, Navigation & ASMR
    let navigatorMenuEnabled = false;
    let clockToBookEnabled = false;
    let businessHoursRingEnabled = false;
    let businessHoursStart = 9;
    let businessHoursEnd = 18;
    let analyticsDisplayEnabled = false;
    let pomodoroTimerEnabled = false;
    let weatherWeatherSyncEnabled = false;
    let blueLightFilterEnabled = false;
    let soundscapeMixerEnabled = false;
    let soundscapeRainVol = 25;
    let soundscapeWindVol = 15;
    let soundscapeBinauralVol = 10;
    let pomodoroDuration = 25;
    let pomodoroRunning = false;
    let pomodoroTimeRemaining = 0;

    // Interactive Data Dial States
    let teamMembersEnabled = false;
    let celestialTrackerEnabled = false;
    let celestialLocation = 'Auto';
    let celestialShowStars = true;
    let astrologicalBiorhythmEnabled = false;
    let birthdateInput = '1995-01-01';
    let worldGlobeEnabled = false;
    let retroArcadeEnabled = false;
    let campaignRoiEnabled = false;
    let brandCarouselEnabled = false;
    let sentimentRadarEnabled = false;
    let weatherDialEnabled = false;
    let socialContactEnabled = false;
    let aiAgentEnabled = false;

    // ── Hour Datasets for Interactive Data Dials ───────────────────────────
    let financialHourTexts = [
        { hour: 12, label: 'Current Price', title: 'Bitcoin Live', desc: 'Bullish momentum with strong institutional volume support.' },
        { hour: 11, label: '-1 Hour', title: 'Hourly Retracement', desc: 'Healthy pullback (-0.5%) absorbed at key intraday support.' },
        { hour: 10, label: '-2 Hours', title: 'Consolidation Phase', desc: 'Range-bound trading between major liquidity clusters.' },
        { hour: 9, label: '-3 Hours', title: 'Breakout Attempt', desc: 'Volume spike detected across major spot exchanges.' },
        { hour: 8, label: '-4 Hours', title: 'Liquidity Sweep', desc: 'Local stop-loss sweep cleared before upward continuation.' },
        { hour: 7, label: '-5 Hours', title: 'Support Retest', desc: 'Clean bounce off 200 EMA on 4-hour timeframe.' },
        { hour: 6, label: '-6 Hours', title: 'Momentum Shift', desc: 'RSI crossed 50 neutral line with MACD bullish cross.' },
        { hour: 5, label: '-7 Hours', title: 'Accumulation', desc: 'Steady spot buying and positive net exchange outflows.' },
        { hour: 4, label: '-8 Hours', title: 'Resistance Test', desc: 'Tested upper resistance channel with mild rejection.' },
        { hour: 3, label: '-9 Hours', title: 'Whale Activity', desc: 'Large institutional block fills improved order-book depth.' },
        { hour: 2, label: '-10 Hours', title: 'Asian Session', desc: 'Tight low-volatility range ahead of European open.' },
        { hour: 1, label: '-11 Hours', title: 'Daily Open', desc: 'Opened above weekly pivot with constructive market bias.' }
    ];

    let astrologyHourTexts = [
        { hour: 12, label: 'Pisces / Poissons', title: 'Water / Eau', desc: 'Intuitive, empathetic, creative and visionary. / Intuitif, empathique, créatif et visionnaire.' },
        { hour: 11, label: 'Aquarius / Verseau', title: 'Air / Air', desc: 'Innovative, independent, original and forward-thinking. / Innovant, indépendant et original.' },
        { hour: 10, label: 'Capricorn / Capricorne', title: 'Earth / Terre', desc: 'Disciplined, ambitious, patient and strategic. / Discipliné, ambitieux, patient et stratégique.' },
        { hour: 9, label: 'Sagittarius / Sagittaire', title: 'Fire / Feu', desc: 'Optimistic, adventurous, generous and bold. / Optimiste, aventureux, généreux et audacieux.' },
        { hour: 8, label: 'Scorpio / Scorpion', title: 'Water / Eau', desc: 'Passionate, resourceful, focused and resilient. / Passionné, ingénieux, concentré et résilient.' },
        { hour: 7, label: 'Libra / Balance', title: 'Air / Air', desc: 'Diplomatic, fair, artistic and balanced. / Diplomate, juste, artistique et équilibré.' },
        { hour: 6, label: 'Virgo / Vierge', title: 'Earth / Terre', desc: 'Analytical, meticulous, reliable and practical. / Analytique, méticuleux, fiable et pratique.' },
        { hour: 5, label: 'Leo / Lion', title: 'Fire / Feu', desc: 'Creative, charismatic, generous and warm. / Créatif, charismatique, généreux et chaleureux.' },
        { hour: 4, label: 'Cancer / Cancer', title: 'Water / Eau', desc: 'Imaginative, loyal, protective and intuitive. / Imaginatif, loyal, protecteur et intuitif.' },
        { hour: 3, label: 'Gemini / Gémeaux', title: 'Air / Air', desc: 'Curious, agile, expressive and adaptable. / Curieux, agile, expressif et adaptable.' },
        { hour: 2, label: 'Taurus / Taureau', title: 'Earth / Terre', desc: 'Reliable, patient, grounded and devoted. / Fiable, patient, posé et dévoué.' },
        { hour: 1, label: 'Aries / Bélier', title: 'Fire / Feu', desc: 'Dynamic, pioneering, energetic and bold. / Dynamique, pionnier, énergique et audacieux.' }
    ];

    let worldGlobeHourTexts = [
        { hour: 12, label: 'GMT+0 (London)', title: 'Prime Meridian', desc: 'UTC / Greenwich Mean Time — global timezone reference.' },
        { hour: 1, label: 'GMT+1 (Paris)', title: 'Central European Time', desc: 'European business & design capital.' },
        { hour: 2, label: 'GMT+2 (Athens)', title: 'Eastern European Time', desc: 'Mediterranean & Southeastern Europe hub.' },
        { hour: 3, label: 'GMT+3 (Dubai)', title: 'Gulf Standard Time', desc: 'Global luxury commerce & innovation hub.' },
        { hour: 4, label: 'GMT+4 (Baku)', title: 'Caucasus Time', desc: 'Eurasian crossroads and tech corridor.' },
        { hour: 5, label: 'GMT+5 (Karachi)', title: 'Pakistan Standard Time', desc: 'Regional maritime and enterprise center.' },
        { hour: 6, label: 'GMT+6 (Dhaka)', title: 'Bangladesh Standard Time', desc: 'Fast-growing digital & industrial export hub.' },
        { hour: 7, label: 'GMT+7 (Bangkok)', title: 'Indochina Time', desc: 'Southeast Asian tourism & commerce center.' },
        { hour: 8, label: 'GMT+8 (Singapore)', title: 'Singapore Standard Time', desc: 'Global fintech & maritime powerhouse.' },
        { hour: 9, label: 'GMT+9 (Tokyo)', title: 'Japan Standard Time', desc: 'High-tech robotics & creative metropolis.' },
        { hour: 10, label: 'GMT+10 (Sydney)', title: 'Australian Eastern Time', desc: 'Pacific financial anchor & coastal hub.' },
        { hour: 11, label: 'GMT+11 (Noumea)', title: 'New Caledonia Time', desc: 'South Pacific island timezone.' }
    ];

    let retroArcadeHourTexts = [
        { hour: 12, label: 'LEVEL 12 (BOSS)', title: 'Hyperion Strike', desc: 'Boss wave! Score multiplier x12.' },
        { hour: 11, label: 'LEVEL 11', title: 'Cosmic Invaders', desc: 'Deploy shields — mothership detected on grid.' },
        { hour: 10, label: 'LEVEL 10', title: 'Glitch Valley', desc: 'Rapid cellular replication wave active.' },
        { hour: 9, label: 'LEVEL 9', title: 'Pixel Storm', desc: 'High-energy cell clusters spawning randomly.' },
        { hour: 8, label: 'LEVEL 8', title: 'Neon Grid Runner', desc: 'Speed boost enabled across the matrix.' },
        { hour: 7, label: 'LEVEL 7', title: 'Cyber Protocol', desc: 'Cellular automata sweep sequence active.' },
        { hour: 6, label: 'LEVEL 6', title: 'Vector Matrix', desc: 'Symmetric glider wave moving diagonally.' },
        { hour: 5, label: 'LEVEL 5', title: 'Quantum Pulse', desc: 'Every second tick energizes the dot matrix.' },
        { hour: 4, label: 'LEVEL 4', title: 'Pulse Shifter', desc: 'Grid density balanced at 40%.' },
        { hour: 3, label: 'LEVEL 3', title: 'Analog Grid', desc: 'Retro synth wave synced with evolution.' },
        { hour: 2, label: 'LEVEL 2', title: 'Startup Grid', desc: 'Classic glider seeds deployed.' },
        { hour: 1, label: 'LEVEL 1 (START)', title: 'Insert Coin', desc: 'Press Start to launch Conway Game of Life.' }
    ];

    let roiHourTexts = [
        { hour: 12, label: 'Social Video Ads', title: 'Reels & TikTok', desc: 'ROI: 340% | CTR: 4.5% | Conversions: 12.4k.' },
        { hour: 1, label: 'Search Ads', title: 'High-Intent PPC', desc: 'ROI: 280% | CTR: 3.8% | Conversions: 8.5k.' },
        { hour: 2, label: 'Organic SEO', title: 'Evergreen Traffic', desc: 'ROI: 460% | CTR: 5.2% | Conversions: 15.2k.' },
        { hour: 3, label: 'Email Flows', title: 'Retention Engine', desc: 'ROI: 520% | CTR: 6.8% | Conversions: 22.0k.' },
        { hour: 4, label: 'Creators', title: 'Influencer Seeding', desc: 'ROI: 210% | CTR: 2.4% | Conversions: 4.4k.' },
        { hour: 5, label: 'Affiliates', title: 'Partner Network', desc: 'ROI: 250% | CTR: 3.1% | Conversions: 6.2k.' },
        { hour: 6, label: 'YouTube Ads', title: '15s Bumper Spots', desc: 'ROI: 310% | CTR: 4.5% | Conversions: 11.0k.' },
        { hour: 7, label: 'PR & Press', title: 'Brand Authority', desc: 'ROI: 165% | CTR: 1.9% | Conversions: 2.8k.' },
        { hour: 8, label: 'Referrals', title: 'Viral Loop', desc: 'ROI: 390% | CTR: 4.9% | Conversions: 14.1k.' },
        { hour: 9, label: 'Storefront TV', title: '3D Billboard QR', desc: 'ROI: 410% | Scans: 9.6k | Walk-in lift +38%.' },
        { hour: 10, label: 'Retargeting', title: 'Display Banners', desc: 'ROI: 185% | CTR: 2.1% | Conversions: 4.1k.' },
        { hour: 11, label: 'Podcasts', title: 'Audio Sponsors', desc: 'ROI: 145% | CTR: 1.6% | Conversions: 2.9k.' }
    ];

    let brandHourTexts = [
        { hour: 12, label: 'Luxury Watch Launch', title: 'Swiss Chrono 3D', desc: 'Interactive WebGL dial & AR storefront display campaign.' },
        { hour: 1, label: 'Beverage Drop', title: 'Pulse Edition', desc: 'Live interactive QR bottle reveal & instant coupon.' },
        { hour: 2, label: 'Tech Flagship', title: 'Infinite Horizon', desc: '360° interactive product configurator & packaging.' },
        { hour: 3, label: 'EV Showcase', title: 'Volt Storm', desc: 'Real-time WebGL aerodynamics & charging visualizer.' },
        { hour: 4, label: 'Cinema Premiere', title: 'Neon Matrix', desc: 'Digital signage billboard loop with countdown timer.' },
        { hour: 5, label: 'Resort & Spa', title: 'Golden Escape', desc: 'Happy-hour dynamic offers & instant booking clock.' },
        { hour: 6, label: 'Supercar Pitch', title: 'Aero Glow', desc: 'Interactive 3D showcase for dealership showrooms.' },
        { hour: 7, label: 'Coffee Chain', title: 'Morning Brew', desc: 'Time-based menu promotions synchronized to local hour.' },
        { hour: 8, label: 'Streetwear Drop', title: 'Limited Capsule', desc: 'Countdown drop widget with playable scratch reward.' },
        { hour: 9, label: 'VR Studio', title: 'Spatial Vision', desc: 'Holographic 3D brand hub for agency pitches.' },
        { hour: 10, label: 'Mobile Launch', title: 'Flex Universe', desc: 'Interactive 3D hero banner with glassmorphism CTA.' },
        { hour: 11, label: 'Audio Brand', title: 'Pure Acoustics', desc: 'Real-time audio visualizer & live FM radio showcase.' }
    ];

    let sentimentHourTexts = [
        { hour: 12, label: 'Variant A CTR', title: 'Cyan Neon CTA', desc: 'CTR: 5.4% | Conv: 8.2% | Winning A/B creative.' },
        { hour: 1, label: 'Variant B CTR', title: 'Classic Control', desc: 'CTR: 4.1% | Conv: 6.4% | Baseline creative.' },
        { hour: 2, label: 'US Audience', title: 'Sentiment Score', desc: 'Positive: 84% | Neutral: 11% | Negative: 5%.' },
        { hour: 3, label: 'EU Audience', title: 'Sentiment Score', desc: 'Positive: 81% | Neutral: 13% | Negative: 6%.' },
        { hour: 4, label: 'Brand Lift', title: 'Ad Recall', desc: 'Ad recall rose +24% across 30-day 3D display run.' },
        { hour: 5, label: 'Social Buzz', title: '#3DAdCampaign', desc: 'Mentions +450% post-launch with strong shares.' },
        { hour: 6, label: 'Variant A ROI', title: 'CPA Efficiency', desc: 'ROI: 325% | CPA: $1.15 — exceeding target.' },
        { hour: 7, label: 'Variant B ROI', title: 'CPA Efficiency', desc: 'ROI: 255% | CPA: $1.48.' },
        { hour: 8, label: 'Creator Buzz', title: 'Influencer Lift', desc: 'Positive: 89% | Engagement rate: 11.2%.' },
        { hour: 9, label: 'Viral Index', title: 'Short Video Ads', desc: 'Views: 5.2M | Shares: 240k | High retention.' },
        { hour: 10, label: 'Audience Match', title: 'Target Affinity', desc: 'Match rate: 94% in core buyer segment.' },
        { hour: 11, label: 'CPC Control', title: 'Bid Efficiency', desc: 'CPC: $0.18 vs $0.22 ceiling.' }
    ];

    let weatherHourTexts = [
        { hour: 12, label: 'Current Weather / Temps Actuel', title: 'Live Forecast', desc: 'Real-time local weather via Open-Meteo.' },
        { hour: 1, label: '+1 Hour', title: 'Forecast', desc: 'Hourly update...' },
        { hour: 2, label: '+2 Hours', title: 'Forecast', desc: 'Hourly update...' },
        { hour: 3, label: '+3 Hours', title: 'Forecast', desc: 'Hourly update...' },
        { hour: 4, label: '+4 Hours', title: 'Forecast', desc: 'Hourly update...' },
        { hour: 5, label: '+5 Hours', title: 'Forecast', desc: 'Hourly update...' },
        { hour: 6, label: '+6 Hours', title: 'Forecast', desc: 'Hourly update...' },
        { hour: 7, label: '+7 Hours', title: 'Forecast', desc: 'Hourly update...' },
        { hour: 8, label: '+8 Hours', title: 'Forecast', desc: 'Hourly update...' },
        { hour: 9, label: '+9 Hours', title: 'Forecast', desc: 'Hourly update...' },
        { hour: 10, label: '+10 Hours', title: 'Forecast', desc: 'Hourly update...' },
        { hour: 11, label: '+11 Hours', title: 'Forecast', desc: 'Hourly update...' }
    ];

    let socialContactHours = [
        { hour: 12, type: 'website', label: 'Official Website', value: 'ia-codestudio.com', url: 'https://ia-codestudio.com' },
        { hour: 1, type: 'phone', label: 'Call Us', value: '+1 (555) 010-3D4D', url: 'tel:+15550103343' },
        { hour: 2, type: 'telegram', label: 'Telegram Chat', value: '@iacodestudio', url: 'https://ia-codestudio.com' },
        { hour: 3, type: 'facebook', label: 'Facebook Page', value: 'IA Code Studio', url: 'https://ia-codestudio.com' },
        { hour: 4, type: 'youtube', label: 'YouTube Channel', value: 'IA Code Studio', url: 'https://ia-codestudio.com' },
        { hour: 5, type: 'whatsapp', label: 'WhatsApp Direct', value: 'Chat Now', url: 'https://wa.me/15550103343' },
        { hour: 6, type: 'instagram', label: 'Instagram', value: '@yourbrand', url: 'https://instagram.com' },
        { hour: 7, type: 'linkedin', label: 'LinkedIn', value: 'Your Company', url: 'https://linkedin.com' },
        { hour: 8, type: 'x', label: 'Twitter / X', value: '@yourbrand', url: 'https://x.com' },
        { hour: 9, type: 'tiktok', label: 'TikTok', value: '@yourbrand', url: 'https://tiktok.com' },
        { hour: 10, type: 'pinterest', label: 'Pinterest', value: '@yourbrand', url: 'https://pinterest.com' },
        { hour: 11, type: 'email', label: 'Send Email', value: 'contact@ia-codestudio.com', url: 'mailto:contact@ia-codestudio.com' }
    ];

    let celestialHourTexts = [
        { hour: 12, label: 'The Sun / Le Soleil', title: 'Solar Zenith', desc: 'Light takes 8m 20s to travel from the Sun to Earth.' },
        { hour: 11, label: 'Mercury / Mercure', title: 'Fastest Orbit', desc: 'Closest planet to the Sun; orbits in 88 Earth days.' },
        { hour: 10, label: 'Venus / Vénus', title: 'Brightest Planet', desc: 'Surface temperatures exceed 460°C due to dense clouds.' },
        { hour: 9, label: 'Earth / La Terre', title: 'Blue Marble', desc: 'Home world with liquid oceans and life.' },
        { hour: 8, label: 'Mars / Mars', title: 'Red Planet', desc: 'Home to Olympus Mons, the tallest volcano in the solar system.' },
        { hour: 7, label: 'Jupiter / Jupiter', title: 'Gas Giant', desc: '318x Earth mass with the Great Red Spot storm.' },
        { hour: 6, label: 'Saturn / Saturne', title: 'Ringed Jewel', desc: 'Famous for its vast icy ring system.' },
        { hour: 5, label: 'Uranus / Uranus', title: 'Ice Giant', desc: 'Tilted 98° on its axis, rolling around the Sun.' },
        { hour: 4, label: 'Neptune / Neptune', title: 'Wind Giant', desc: 'Supersonic winds reaching 2,100 km/h.' },
        { hour: 3, label: 'The Moon / La Lune', title: 'Lunar Cycle', desc: 'Stabilizes Earth tilt and drives ocean tides.' },
        { hour: 2, label: 'Milky Way / Voie Lactée', title: 'Our Galaxy', desc: 'Contains over 100 billion stars.' },
        { hour: 1, label: 'Cosmic Time / Temps Cosmique', title: '13.8B Years', desc: 'Age of the observable universe.' }
    ];

    let kpiHourTexts = [
        { hour: 12, label: 'January', title: 'Launch Quarter', desc: 'Revenue $1.2M (+15% MoM).' },
        { hour: 2, label: 'February', title: 'Optimization', desc: 'Revenue $1.5M (+25% MoM).' },
        { hour: 4, label: 'March', title: 'Ad Scale-Up', desc: 'Revenue $1.8M · 50k new users.' },
        { hour: 6, label: 'April', title: 'Enterprise Wins', desc: 'Revenue $2.1M · 5 major deals.' },
        { hour: 8, label: 'May', title: 'Partnerships', desc: 'Revenue $2.4M · SaaS integrations.' },
        { hour: 10, label: 'June', title: 'Record Month', desc: 'Revenue $3.0M (+30% growth).' }
    ];

    let radarHourTexts = [
        { hour: 12, label: 'us-east', title: 'N. Virginia', desc: 'Uptime: 99.99% | Latency: 12ms — Nominal.' },
        { hour: 2, label: 'us-west', title: 'Oregon', desc: 'Uptime: 99.95% | Latency: 28ms — Synced.' },
        { hour: 4, label: 'eu-central', title: 'Frankfurt', desc: 'Uptime: 99.98% | Latency: 15ms — Healthy.' },
        { hour: 6, label: 'ap-northeast', title: 'Tokyo', desc: 'Uptime: 99.90% | Latency: 85ms — Optimal.' },
        { hour: 8, label: 'sa-east', title: 'São Paulo', desc: 'Uptime: 99.85% | Latency: 110ms — Protected.' },
        { hour: 10, label: 'af-south', title: 'Cape Town', desc: 'Uptime: 99.75% | Shield active.' }
    ];

    let roadmapHourTexts = [
        { hour: 12, label: '2027', title: '3D Spatial Web Ads', desc: 'Interactive WebGL & WebAR retail displays.' },
        { hour: 6, label: '2028', title: 'Zero-Carbon Studio', desc: 'Green global cloud rendering & edge CDN.' },
        { hour: 10, label: '2029', title: 'Global Mesh', desc: 'Ultra-low latency interactive brand network.' }
    ];

    let historyHourTexts = [
        { hour: 12, label: '2016', title: 'Studio Founded', desc: 'Started with a small visionary creative team.' },
        { hour: 2, label: '2018', title: '3D Engine v1.0', desc: 'Launched browser-based WebGL showcase engine.' },
        { hour: 4, label: '2020', title: 'Global Reach', desc: 'Expanded to clients across Europe & North America.' },
        { hour: 6, label: '2022', title: 'Ad Suite Launch', desc: 'Introduced interactive HTML5 display ad studios.' },
        { hour: 8, label: '2024', title: 'Studio Pro IDE', desc: 'Unified Monaco IDE + 3D visual builders.' },
        { hour: 10, label: '2026', title: 'Clock Ultra v2.0', desc: 'Launched 3D Luxury Billboard & Brand Clock Engine.' }
    ];

    let teamHourTexts = [
        { hour: 12, name: 'Alice Martin', role: 'Chief Executive Officer', email: 'alice@clockultra.com', bio: 'Leading global vision and product innovation.' },
        { hour: 1, name: 'Bob Laurent', role: 'Technical Director', email: 'bob@clockultra.com', bio: 'Architecting high-performance 3D web engines.' },
        { hour: 2, name: 'Claire Dubois', role: 'Lead Product Designer', email: 'claire@clockultra.com', bio: 'Crafting luxury interactive interfaces.' },
        { hour: 3, name: 'David Ross', role: 'Project Director', email: 'david@clockultra.com', bio: 'Delivering turnkey client campaigns.' },
        { hour: 4, name: 'Elena Vance', role: 'Security Lead', email: 'elena@clockultra.com', bio: 'Zero-trust protection & uptime engineering.' },
        { hour: 5, name: 'Fiona Morel', role: 'Frontend WebGL Lead', email: 'fiona@clockultra.com', bio: 'Turning 3D concepts into 60fps realities.' },
        { hour: 6, name: 'George Clark', role: 'Cloud & DevOps', email: 'george@clockultra.com', bio: 'Scaling edge deployments worldwide.' },
        { hour: 7, name: 'Hannah Meyer', role: 'QA Lead Engineer', email: 'hannah@clockultra.com', bio: 'Testing every interaction to perfection.' },
        { hour: 8, name: 'Ian Brooks', role: 'Analytics Director', email: 'ian@clockultra.com', bio: 'Turning live metrics into higher ROI.' },
        { hour: 9, name: 'Julia Bernard', role: 'Marketing Director', email: 'julia@clockultra.com', bio: 'Scaling interactive advertising campaigns.' },
        { hour: 10, name: 'Kevin Chen', role: 'Customer Success', email: 'kevin@clockultra.com', bio: 'Dedicated onboarding & client growth.' },
        { hour: 11, name: 'Laura Silva', role: 'Mobile & AR Lead', email: 'laura@clockultra.com', bio: 'Optimizing 3D widgets for every smartphone.' }
    ];

    let worldHourTexts = [
        { hour: 12, name: 'London', country: 'United Kingdom', zone: 'Europe/London' },
        { hour: 1, name: 'Paris', country: 'France', zone: 'Europe/Paris' },
        { hour: 2, name: 'Athens', country: 'Greece', zone: 'Europe/Athens' },
        { hour: 3, name: 'Dubai', country: 'UAE', zone: 'Asia/Dubai' },
        { hour: 4, name: 'Mumbai', country: 'India', zone: 'Asia/Kolkata' },
        { hour: 5, name: 'Bangkok', country: 'Thailand', zone: 'Asia/Bangkok' },
        { hour: 6, name: 'Tokyo', country: 'Japan', zone: 'Asia/Tokyo' },
        { hour: 7, name: 'Sydney', country: 'Australia', zone: 'Australia/Sydney' },
        { hour: 8, name: 'Auckland', country: 'New Zealand', zone: 'Pacific/Auckland' },
        { hour: 9, name: 'New York', country: 'USA', zone: 'America/New_York' },
        { hour: 10, name: 'Chicago', country: 'USA', zone: 'America/Chicago' },
        { hour: 11, name: 'Los Angeles', country: 'USA', zone: 'America/Los_Angeles' }
    ];

    let teamMembers = teamHourTexts.map(t => ({ hour: t.hour, name: t.name, role: t.role, email: t.email, photo: '' }));

    // ── Audio, Radio FM & ASMR Synthesizers ────────────────────────────────
    let lastTickedSecond = -1;
    let alarmInterval = null;
    let playbackAudioCtx = null;
    let soundscapeRainGain = null, soundscapeWindGain = null, soundscapeBinauralGain = null;
    let soundscapeRainSource = null, soundscapeWindSource = null, soundscapeBinauralSourceL = null, soundscapeBinauralSourceR = null;
    let soundscapeWindFilter = null, soundscapeWindLFO = null;

    let radioEnabled = false;
    let radioFrequency = 90.2;
    let radioVolume = 0.5;
    let radioAudio = null;
    let radioStaticNode = null;
    let radioStaticGain = null;

    const radioStations = [
        { freq: 90.2, name: 'Lofi Cafe', url: 'https://ice1.somafm.com/groovesalad-128-mp3' },
        { freq: 94.5, name: 'Jazz Classics', url: 'https://jazz.streamr.ru/jazz-128.mp3' },
        { freq: 98.8, name: 'Cyber Synth', url: 'https://ice1.somafm.com/defcon-128-mp3' },
        { freq: 102.4, name: 'Deep Chill', url: 'https://ice1.somafm.com/lush-128-mp3' },
        { freq: 106.8, name: 'Electro Dance', url: 'https://ice1.somafm.com/beatblender-128-mp3' }
    ];

    function getPlaybackAudioContext() {
        if (!playbackAudioCtx) {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextClass) return null;
            playbackAudioCtx = new AudioContextClass();
        }
        if (playbackAudioCtx && playbackAudioCtx.state === 'suspended') {
            playbackAudioCtx.resume().catch(() => {});
        }
        return playbackAudioCtx;
    }

    function ensureRadioStatic() {
        try {
            const ctx = getPlaybackAudioContext();
            if (!ctx) return;
            if (!radioStaticGain) {
                radioStaticGain = ctx.createGain();
                radioStaticGain.gain.setValueAtTime(0, ctx.currentTime);
                radioStaticGain.connect(ctx.destination);
            }
            if (!radioStaticNode) {
                const bufferSize = 2 * ctx.sampleRate;
                const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
                const output = noiseBuffer.getChannelData(0);
                for (let i = 0; i < bufferSize; i++) output[i] = Math.random() * 2 - 1;
                radioStaticNode = ctx.createBufferSource();
                radioStaticNode.buffer = noiseBuffer;
                radioStaticNode.loop = true;
                radioStaticNode.connect(radioStaticGain);
                radioStaticNode.start(0);
            }
        } catch (e) {}
    }

    function playRadioStation(url) {
        if (!radioAudio) radioAudio = new Audio();
        if (radioAudio.src !== url) {
            radioAudio.src = url;
            radioAudio.load();
        }
        if (radioAudio.paused) radioAudio.play().catch(() => {});
    }

    function pauseRadioStation() {
        if (radioAudio && !radioAudio.paused) radioAudio.pause();
    }

    function stopRadioAudio() {
        pauseRadioStation();
        if (radioStaticNode) { try { radioStaticNode.stop(); } catch (e) {} radioStaticNode = null; }
        if (radioStaticGain) { try { radioStaticGain.disconnect(); } catch (e) {} radioStaticGain = null; }
    }

    function tuneRadio() {
        if (!radioEnabled) { stopRadioAudio(); return; }
        let nearest = null, minDist = 999;
        for (const st of radioStations) {
            const dist = Math.abs(radioFrequency - st.freq);
            if (dist < minDist) { minDist = dist; nearest = st; }
        }
        ensureRadioStatic();
        let staticVol = 0, stationVol = 0;
        if (minDist <= 0.201 && nearest) {
            const strength = 1.0 - (minDist / 0.2);
            stationVol = Math.max(0, Math.min(1, strength * radioVolume));
            staticVol = (1.0 - strength) * 0.35 * radioVolume;
            playRadioStation(nearest.url);
        } else {
            staticVol = 0.35 * radioVolume;
            pauseRadioStation();
        }
        if (radioStaticGain && playbackAudioCtx) {
            radioStaticGain.gain.setValueAtTime(staticVol, playbackAudioCtx.currentTime);
        }
        if (radioAudio) radioAudio.volume = stationVol;
    }

    function playTickSound() {
        try {
            const ctx = getPlaybackAudioContext();
            if (!ctx) return;
            const now = ctx.currentTime;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.frequency.setValueAtTime(lastTickedSecond % 2 === 0 ? 850 : 650, now);
            osc.type = 'triangle';
            gain.gain.setValueAtTime(0, now);
            gain.gain.linearRampToValueAtTime(0.11, now + 0.002);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now);
            osc.stop(now + 0.05);
        } catch (e) {}
    }

    function playAlarmBeep() {
        try {
            const ctx = getPlaybackAudioContext();
            if (!ctx) return;
            const now = ctx.currentTime;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(1000, now);
            gain.gain.setValueAtTime(0, now);
            gain.gain.linearRampToValueAtTime(0.22, now + 0.03);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now);
            osc.stop(now + 0.35);
        } catch (e) {}
    }

    function playTone(freq, startTime, duration) {
        try {
            const ctx = getPlaybackAudioContext();
            if (!ctx) return;
            const osc1 = ctx.createOscillator(), gain1 = ctx.createGain();
            osc1.type = 'sine'; osc1.frequency.setValueAtTime(freq, startTime);
            gain1.gain.setValueAtTime(0, startTime);
            gain1.gain.linearRampToValueAtTime(0.18, startTime + 0.04);
            gain1.gain.exponentialRampToValueAtTime(0.0001, startTime + duration - 0.01);
            osc1.connect(gain1); gain1.connect(ctx.destination);
            osc1.start(startTime); osc1.stop(startTime + duration);

            const osc2 = ctx.createOscillator(), gain2 = ctx.createGain();
            osc2.type = 'sine'; osc2.frequency.setValueAtTime(freq * 2, startTime);
            gain2.gain.setValueAtTime(0, startTime);
            gain2.gain.linearRampToValueAtTime(0.07, startTime + 0.03);
            gain2.gain.exponentialRampToValueAtTime(0.0001, startTime + duration - 0.01);
            osc2.connect(gain2); gain2.connect(ctx.destination);
            osc2.start(startTime); osc2.stop(startTime + duration);
        } catch (e) {}
    }

    function playWestminsterChime(hours) {
        try {
            const ctx = getPlaybackAudioContext();
            if (!ctx) return;
            const notes = { G3: 196.0, C4: 261.63, D4: 293.66, E4: 329.63 };
            const melody = ['E4', 'C4', 'D4', 'G3', 'C4', 'E4', 'D4', 'G3'];
            let t = ctx.currentTime + 0.05;
            melody.forEach(n => { playTone(notes[n], t, 0.45); t += 0.52; });
            t += 0.5;
            const strikes = Math.min(4, (hours % 12 === 0 ? 12 : hours % 12));
            for (let i = 0; i < strikes; i++) { playTone(notes.C4, t, 0.9); t += 1.05; }
        } catch (e) {}
    }

    function triggerAlarm() {
        if (alarmInterval) return;
        let count = 0;
        window._cuAlarmActive = true;
        alarmInterval = setInterval(() => {
            if (count > 12) {
                stopAlarm();
                const btn = document.getElementById('cu3-alarm-test');
                if (btn) btn.textContent = L().alarmTest;
                return;
            }
            playAlarmBeep();
            count++;
        }, 400);
    }

    function stopAlarm() {
        if (alarmInterval) { clearInterval(alarmInterval); alarmInterval = null; }
        window._cuAlarmActive = false;
    }

    function initSoundscapeSynth() {
        if (!soundscapeMixerEnabled) { stopSoundscapeSynth(); return; }
        try {
            const ctx = getPlaybackAudioContext();
            if (!ctx) return;
            const bufferSize = 2 * ctx.sampleRate;
            const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
            const output = noiseBuffer.getChannelData(0);
            for (let i = 0; i < bufferSize; i++) output[i] = Math.random() * 2 - 1;

            if (!soundscapeRainGain) {
                soundscapeRainGain = ctx.createGain();
                soundscapeRainGain.gain.setValueAtTime(soundscapeRainVol / 100, ctx.currentTime);
                soundscapeRainGain.connect(ctx.destination);
                const rainFilter = ctx.createBiquadFilter();
                rainFilter.type = 'bandpass'; rainFilter.frequency.setValueAtTime(1000, ctx.currentTime);
                rainFilter.connect(soundscapeRainGain);
                soundscapeRainSource = ctx.createBufferSource();
                soundscapeRainSource.buffer = noiseBuffer; soundscapeRainSource.loop = true;
                soundscapeRainSource.connect(rainFilter); soundscapeRainSource.start(0);
            }
            if (!soundscapeWindGain) {
                soundscapeWindGain = ctx.createGain();
                soundscapeWindGain.gain.setValueAtTime(soundscapeWindVol / 100, ctx.currentTime);
                soundscapeWindGain.connect(ctx.destination);
                soundscapeWindFilter = ctx.createBiquadFilter();
                soundscapeWindFilter.type = 'lowpass'; soundscapeWindFilter.frequency.setValueAtTime(400, ctx.currentTime);
                soundscapeWindFilter.Q.setValueAtTime(2.5, ctx.currentTime);
                soundscapeWindFilter.connect(soundscapeWindGain);
                soundscapeWindLFO = ctx.createOscillator();
                soundscapeWindLFO.frequency.setValueAtTime(0.1, ctx.currentTime);
                const windLFOGain = ctx.createGain(); windLFOGain.gain.setValueAtTime(200, ctx.currentTime);
                soundscapeWindLFO.connect(windLFOGain); windLFOGain.connect(soundscapeWindFilter.frequency);
                soundscapeWindLFO.start(0);
                soundscapeWindSource = ctx.createBufferSource();
                soundscapeWindSource.buffer = noiseBuffer; soundscapeWindSource.loop = true;
                soundscapeWindSource.connect(soundscapeWindFilter); soundscapeWindSource.start(0);
            }
            if (!soundscapeBinauralGain) {
                soundscapeBinauralGain = ctx.createGain();
                soundscapeBinauralGain.gain.setValueAtTime(soundscapeBinauralVol / 100, ctx.currentTime);
                soundscapeBinauralGain.connect(ctx.destination);
                const merger = ctx.createChannelMerger(2); merger.connect(soundscapeBinauralGain);
                soundscapeBinauralSourceL = ctx.createOscillator(); soundscapeBinauralSourceL.type = 'sine';
                soundscapeBinauralSourceL.frequency.setValueAtTime(100, ctx.currentTime);
                soundscapeBinauralSourceL.connect(merger, 0, 0); soundscapeBinauralSourceL.start(0);
                soundscapeBinauralSourceR = ctx.createOscillator(); soundscapeBinauralSourceR.type = 'sine';
                soundscapeBinauralSourceR.frequency.setValueAtTime(104, ctx.currentTime);
                soundscapeBinauralSourceR.connect(merger, 0, 1); soundscapeBinauralSourceR.start(0);
            }
        } catch (e) {}
    }

    function updateSoundscapeVolumes() {
        try {
            const ctx = getPlaybackAudioContext();
            if (!ctx) return;
            const now = ctx.currentTime;
            if (soundscapeRainGain) soundscapeRainGain.gain.setValueAtTime(soundscapeRainVol / 100, now);
            if (soundscapeWindGain) soundscapeWindGain.gain.setValueAtTime(soundscapeWindVol / 100, now);
            if (soundscapeBinauralGain) soundscapeBinauralGain.gain.setValueAtTime(soundscapeBinauralVol / 100, now);
        } catch (e) {}
    }

    function stopSoundscapeSynth() {
        [soundscapeRainSource, soundscapeWindSource, soundscapeWindLFO, soundscapeBinauralSourceL, soundscapeBinauralSourceR].forEach(n => {
            if (n) { try { n.stop(); } catch (e) {} }
        });
        [soundscapeRainGain, soundscapeWindGain, soundscapeBinauralGain].forEach(g => {
            if (g) { try { g.disconnect(); } catch (e) {} }
        });
        soundscapeRainSource = soundscapeWindSource = soundscapeWindLFO = soundscapeBinauralSourceL = soundscapeBinauralSourceR = null;
        soundscapeRainGain = soundscapeWindGain = soundscapeBinauralGain = null;
    }

    // Live Editor Audio Bridge called from sketch-extruder.js addClockUltraAnimCb
    window._cuEditorAudioTick = function (now, sec, p0) {
        if (!p0) return;
        const curSec = Math.floor(sec);
        if ((p0.soundEnabled || p0.ambientTickEnabled || (p0.pomodoroTimerEnabled && p0.pomodoroRunning)) && curSec !== lastTickedSecond) {
            lastTickedSecond = curSec;
            playTickSound();
        }
        if (p0.hourlyChimeEnabled && now.getMinutes() === 0 && curSec === 0 && window._cuLastChimeHr !== now.getHours()) {
            window._cuLastChimeHr = now.getHours();
            playWestminsterChime(now.getHours());
        }
        if (p0.alarmEnabled && p0.alarmTime) {
            const parts = p0.alarmTime.split(':');
            const alH = parseInt(parts[0] || 12, 10);
            const alM = parseInt(parts[1] || 0, 10);
            if (now.getHours() === alH && now.getMinutes() === alM && curSec === 0 && !alarmInterval) {
                triggerAlarm();
            }
        }
    };

    // ── Image Silhouette & Hull Geometry Helpers ───────────────────────────
    function crossProduct(o, a, b) {
        return (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
    }

    function getConvexHull(points) {
        if (points.length <= 3) return points.slice();
        points.sort((a, b) => a.x !== b.x ? a.x - b.x : a.y - b.y);
        const lower = [], upper = [];
        for (let i = 0; i < points.length; i++) {
            while (lower.length >= 2 && crossProduct(lower[lower.length - 2], lower[lower.length - 1], points[i]) <= 0) lower.pop();
            lower.push(points[i]);
        }
        for (let i = points.length - 1; i >= 0; i--) {
            while (upper.length >= 2 && crossProduct(upper[upper.length - 2], upper[upper.length - 1], points[i]) <= 0) upper.pop();
            upper.push(points[i]);
        }
        upper.pop(); lower.pop();
        return lower.concat(upper);
    }

    function getSilhouetteContour(alphaGrid, w, h) {
        let startX = -1, startY = -1;
        for (let y = 0; y < h && startX === -1; y++) {
            for (let x = 0; x < w; x++) {
                if (alphaGrid[y][x] && (x === 0 || !alphaGrid[y][x - 1])) { startX = x; startY = y; break; }
            }
        }
        if (startX === -1) return [];
        const path = [];
        const dirs = [
            { dx: -1, dy: 0 }, { dx: -1, dy: -1 }, { dx: 0, dy: -1 }, { dx: 1, dy: -1 },
            { dx: 1, dy: 0 }, { dx: 1, dy: 1 }, { dx: 0, dy: 1 }, { dx: -1, dy: 1 }
        ];
        let backtrackDir = 0, currX = startX, currY = startY, step = 0;
        const maxSteps = w * h * 2;
        while (step < maxSteps) {
            path.push({ x: currX, y: currY });
            let found = false;
            for (let i = 0; i < 8; i++) {
                const dIdx = (backtrackDir + i) % 8;
                const nx = currX + dirs[dIdx].dx, ny = currY + dirs[dIdx].dy;
                if (nx >= 0 && nx < w && ny >= 0 && ny < h && alphaGrid[ny][nx]) {
                    currX = nx; currY = ny; backtrackDir = (dIdx + 5) % 8; found = true; break;
                }
            }
            if (!found || (currX === startX && currY === startY)) break;
            step++;
        }
        return path;
    }

    function analyzeImageOutline(dataUrl, callback) {
        const img = new Image();
        img.onload = () => {
            const canvas = document.createElement('canvas');
            const maxDim = 64;
            let w = img.width, h = img.height;
            if (w > h) { h = Math.round((h * maxDim) / w); w = maxDim; }
            else { w = Math.round((w * maxDim) / h); h = maxDim; }
            canvas.width = w; canvas.height = h;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, w, h);
            let imgData;
            try { imgData = ctx.getImageData(0, 0, w, h); } catch (e) { callback(null, null); return; }
            const data = imgData.data;
            let minX = w, maxX = 0, minY = h, maxY = 0, hasOpaque = false;
            for (let y = 0; y < h; y++) {
                for (let x = 0; x < w; x++) {
                    if (data[(y * w + x) * 4 + 3] > 50) {
                        hasOpaque = true;
                        if (x < minX) minX = x; if (x > maxX) maxX = x;
                        if (y < minY) minY = y; if (y > maxY) maxY = y;
                    }
                }
            }
            if (!hasOpaque) { callback(null, null); return; }
            const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
            const scaleFactor = 60 / (Math.max(maxX - minX, maxY - minY) || 1);
            const alphaGrid = Array.from({ length: h }, () => new Array(w).fill(false));
            const pts = [];
            for (let y = 0; y < h; y++) {
                for (let x = 0; x < w; x++) {
                    if (data[(y * w + x) * 4 + 3] > 50) {
                        alphaGrid[y][x] = true;
                        pts.push({ x: (x - cx) * scaleFactor, y: (cy - y) * scaleFactor });
                    }
                }
            }
            const hull = getConvexHull(pts);
            const silhouette = getSilhouetteContour(alphaGrid, w, h).map(p => ({ x: (p.x - cx) * scaleFactor, y: (cy - p.y) * scaleFactor }));
            callback(hull, silhouette);
        };
        img.onerror = () => callback(null, null);
        img.src = dataUrl;
    }

    // ── Strictly Bilingual EN / FR Dictionary (0 Romanian Leaks!) ──────────
    const T = {
        en: {
            title: '🕒💎 Clock Ultra 3D Pro',
            tabPresets: '✨ Presets',
            tabDesign: '🎨 3D',
            tabPromo: '📢 Promo',
            tabModules: '⚡ Mods',
            tabExport: '📦 IDE',
            commercialPresetsTitle: '🚀 1-Click Commercial Promo Presets',
            classicPresetsTitle: '💎 Signature Watch Themes',
            syncBrandBtn: '🎨 Sync Brand Kit (Ad-Genius)',
            brandSyncedToast: '✅ Brand Kit synced onto Clock Ultra 3D & Billboard!',
            brandMissingToast: 'ℹ️ No Brand Kit saved yet — customize your brand in Ad-Genius AI Pro or edit texts below.',
            uploadLabel: 'Upload Dial Logo / DXF Blueprint',
            uploadHint: 'Supports PNG, JPG, or CAD .DXF',
            dxfLoaded: 'DXF Loaded:',
            imgLoaded: 'Image loaded successfully.',
            noFile: 'No custom file selected',
            watchCase3dLabel: '3D Luxury Case, Crown & Lugs',
            faceGroup: '🎨 Case, Dial & Crystal',
            shapeLabel: 'Dial Shape',
            metalLabel: 'Bezel & Case Metal',
            metalNone: 'None (Frameless)',
            shapeCircle: 'Circle',
            shapeSquare: 'Square',
            shapeNone: 'Frameless',
            shapeCustom: 'Hull',
            shapeSilhouette: 'Silhouette',
            faceColorLabel: 'Dial Background Color',
            modelColorLabel: 'Logo / DXF Tint',
            dialTextureLabel: 'Dial Surface Texture',
            textureNone: 'Smooth Matte',
            textureCarbon: 'Forged Carbon',
            textureSunburst: 'Sunburst Brushed',
            textureMarble: 'White Marble',
            textureWood: 'Luxury Wood',
            textureSidef: 'Mother of Pearl',
            glassLabel: 'Sapphire Crystal Glass',
            glareSweepLabel: 'Sapphire Glare Sweep',
            parallaxLabel: '3D Mouse Parallax Tilt',
            neonBorderLabel: 'Glowing Neon Ring',
            neonBorderColorLabel: 'Neon Color',
            glowLabel: 'Ambient Backlight Halo',
            glowColorLabel: 'Halo Color',
            pivotGroup: '📐 Center Pivot Offset',
            pivotXLabel: 'Pivot X',
            pivotYLabel: 'Pivot Y',
            handsGroup: '⚔️ Hands Configuration',
            styleLabel: 'Hand Style',
            handNone: 'Hidden (None)',
            handHColorLabel: 'Hour Hand',
            handMColorLabel: 'Minute Hand',
            handSColorLabel: 'Second Hand',
            lenLabel: 'Length',
            widLabel: 'Width',
            markerGroup: '🔢 Markers & Numerals',
            markerStyleLabel: 'Marker Style',
            markerNone: 'None',
            markerLines: 'Lines (60)',
            markerDots: 'Dots (12)',
            markerRoman: 'Roman (I–XII)',
            markerArabic: 'Arabic (1–12)',
            markerColorLabel: 'Marker Color',
            markerRadiusLabel: 'Marker Radius',
            markerSizeLabel: 'Marker Scale',
            textGroup: '✍️ Custom Brand Text (3 Slots)',
            textLabel: 'Text Content',
            textColorLabel: 'Color',
            textSizeLabel: 'Size',
            textFontLabel: 'Font',
            textXLabel: 'Offset X',
            textYLabel: 'Offset Y',
            textRotLabel: 'Rotation',
            textOrientLabel: 'Flow',
            textPresetLabel: 'Style FX',
            textWarpLabel: 'Curve along Dial',
            textWarpRadLabel: 'Curve Radius',
            textPulseLabel: 'Pulse with Tick',
            textPresetTop: 'Top Arc',
            textPresetBottom: 'Bottom Arc',
            textPresetCenter: 'Center',
            happyHourTitle: '⏰ Happy Hour & Dynamic Time-Slot Offers',
            happyHourEnable: 'Enable Live Happy Hour Arcs & Offer Banner',
            happyHourSlot: 'Offer Slot',
            happyHourStart: 'Start Hr',
            happyHourEnd: 'End Hr',
            happyHourOfferTitle: 'Offer Title',
            happyHourOfferPromo: 'Promo / Price',
            happyHourOfferUrl: 'CTA / QR Link',
            happyHourOfferColor: 'Arc Color',
            billboardTitle: '📢 3D Billboard TV & QR Ad Campaign',
            billboardEnable: 'Enable Billboard Campaign Loop',
            billboardClockDur: 'Clock Display (sec):',
            billboardPreview: '👁️ Preview Ad Slide Over Clock',
            billboardBackToClock: '🕒 Back to 3D Clock View',
            billboardTestLoop: '▶️ Test Live Loop (Clock → Ad)',
            billboardLoopRunning: '⏳ Testing Clock → Ad Loop...',
            billboardHint: '💡 Your 3D Clock stays visible while editing. Click Preview or Test Loop to see the QR Ad Slide transition.',
            billboardLayoutTitle: 'Layout & QR Code',
            billboardLayoutLabel: 'Layout:',
            billboardLayoutGlassCard: 'Centered Card',
            billboardLayoutSplitHalf: 'Left Split',
            billboardLayoutMinimalBanner: 'Bottom Banner',
            billboardShowQrLabel: 'Show Scannable QR Code (CTA)',
            billboardMediaFitLabel: 'Media Fit:',
            billboardMediaScaleLabel: 'Media Scale (%):',
            billboardMediaXLabel: 'Media Pos X (%):',
            billboardMediaYLabel: 'Media Pos Y (%):',
            socialContactEnabledLabel: '🔗 3D Link-in-Bio Social Dial (12 Icons)',
            businessHoursRingEnabledLabel: '🟢 Business Hours Open/Closed Ring',
            clockToBookEnabledLabel: '📅 Clock-to-Book Appointment Scheduling',
            navigatorMenuEnabledLabel: '🧭 3D Website Menu Navigation',
            hourEditorTitle: '📝 Edit Interactive Hour Content',
            hourSelectLabel: 'Hour Slot:',
            chronoGroup: '⏱️ Chronograph & Sub-Dials',
            chronoEnabledLabel: 'Enable 3D Chronograph & Pushers',
            chronoStart: 'Start',
            chronoReset: 'Reset',
            chronoColorLabel: 'Sub-Dial Ring',
            chronoNeedleColorLabel: 'Chrono Needles',
            subDialModeLabel: 'Sub-Dial Function',
            subDialChrono: 'Chronograph',
            subDialBattery: 'Battery Gauge',
            subDialGMT: 'GMT Dual Time',
            subDialPerformance: 'Live FPS Gauge',
            subDialCountdown: 'Event Countdown',
            countdownTargetLabel: 'Countdown Target Date/Time',
            horologyGroup: '⚙️ Mechanical & Sci-Fi Complications',
            gearsLabel: 'Skeleton Mechanical Gears',
            tourbillonLabel: 'Tourbillon Escapement',
            moonPhaseLabel: 'Astrolabe Moon Phase',
            liquidNeonLabel: 'Liquid Neon Orbit Tracks',
            steamPipesLabel: 'Steampunk Exhaust Pipes',
            holoHudLabel: 'Cyber Holographic HUD',
            dataDialsGroup: '📊 Interactive 3D Data & Promo Dials',
            campaignRoiEnabledLabel: '📈 Campaign ROI 3D Heatmap',
            brandCarouselEnabledLabel: '💡 Creative Brand Showcase 3D',
            sentimentRadarEnabledLabel: '🎭 A/B Sentiment Radar',
            kpiDashboardEnabledLabel: '📊 KPI & Revenue Bars 3D',
            securityRadarEnabledLabel: '🛡️ Security & Server Radar',
            futureRoadmapEnabledLabel: '🚀 3D Future Roadmap',
            financialTickerEnabledLabel: '🪙 Live Crypto & Market Ticker',
            financialAssetLabel: 'Asset:',
            financialCurrencyLabel: 'Currency:',
            weatherDialEnabledLabel: '🌦️ Live Local Weather & Forecast Dial',
            celestialTrackerEnabledLabel: '🌌 Celestial Orbit Tracker',
            celestialShowStarsLabel: 'Show Starfield',
            astrologicalBiorhythmEnabledLabel: '🧭 Astrology & Biorhythm Dial',
            birthdateInputLabel: 'Birthdate:',
            worldGlobeEnabledLabel: '🌍 World Globe Timezones',
            retroArcadeEnabledLabel: '🎮 Retro Game of Life Dial',
            teamMembersEnabledLabel: '👥 Team Members per Hour',
            historyTimelineEnabledLabel: '📜 Company History Milestones',
            teamPresenceRingEnabledLabel: '🟢 Remote Team Presence Ring',
            audioVisualizerEnabledLabel: '🎙️ 3D Audio Visualizer Bars',
            aiAgentEnabledLabel: '🤖 Pulsing AI Core Orb',
            envGroup: '🌦️ Atmosphere & Interactions',
            weatherOverlayLabel: 'Weather Particles',
            weatherNone: 'None',
            weatherRain: 'Rain',
            weatherSnow: 'Snow',
            weatherMist: 'Mist',
            weatherWeatherSyncEnabledLabel: 'Auto-Cycle Weather Particles',
            dynamicTimeColorLabel: 'Day/Night Dynamic Dial Tint',
            audioReactiveLabel: 'EKG Heartbeat Telemetry',
            timeTravelLabel: 'Interactive Time-Travel Scrub',
            timeTravelAutoReturnLabel: 'Auto-Return to Real Time',
            cursorMagnetismLabel: 'Cursor Gravity on Seconds Hand',
            blueLightFilterEnabledLabel: 'Night Blue-Light Filter',
            analyticsDisplayEnabledLabel: 'Live Analytics Sub-Dial Sim',
            pomodoroTimerEnabledLabel: '🍅 Pomodoro Focus Timer',
            pomodoroFocusTimeLabel: 'Focus (min)',
            pomodoroStartBtn: 'Start Focus',
            pomodoroStopBtn: 'Stop Focus',
            audioGroup: '🔊 Audio, Chimes & Live FM Radio',
            soundLabel: 'Mechanical Tick-Tock Audio',
            ambientTickLabel: 'Ambient Soft Tick',
            hourlyChimeLabel: 'Hourly Westminster Chime',
            testChimeLabel: '🎵 Test Chime',
            alarmLabel: 'Alarm (HH:MM)',
            alarmTest: '🔔 Test Alarm',
            alarmStop: '🔕 Silence Alarm',
            radioLabel: '📻 Live FM Internet Radio Tuner',
            radioFreqLabel: 'Frequency',
            radioVolLabel: 'Volume',
            soundscapeMixerEnabledLabel: '🌧️ ASMR Ambient Soundscape',
            soundscapeRainLabel: 'Rain',
            soundscapeWindLabel: 'Wind',
            soundscapeBinauralLabel: 'Binaural',
            exportGroup: '📦 Standalone Export, Video & IDE Bridge',
            exportWhiteLabelLabel: '⚪ White-Label (Hide Settings Drawer in Export)',
            fuseBtn: '⚡ Compile & Live Preview HTML',
            editIdeBtn: '💻 Edit Clock Code in Studio Pro IDE',
            downloadHtmlBtn: '⬇️ Download Standalone .HTML Widget',
            videoGroup: '🎬 60 FPS Promo Video Recorder ($0 Local)',
            videoFormatLabel: 'Video Aspect Ratio',
            recordVideoBtn: '🎬 Record 6s 3D Promo Video (.webm)',
            recordingBtn: '⏺️ Recording 3D Turntable...',
            errNoScene: '⚠️ 3D scene is initializing — please retry in a moment.',
            successFused: '✅ Clock Ultra compiled! Live Preview & standalone HTML ready.',
            clickHint: '💡 Tip: Click directly on any hour on the 3D dial to preview interactive popups!'
        },
        fr: {
            title: '🕒💎 Clock Ultra 3D Pro',
            tabPresets: '✨ Presets',
            tabDesign: '🎨 3D',
            tabPromo: '📢 Pub',
            tabModules: '⚡ Mods',
            tabExport: '📦 IDE',
            commercialPresetsTitle: '🚀 Presets Publicitaires 1-Clic',
            classicPresetsTitle: '💎 Thèmes Horlogers Signature',
            syncBrandBtn: '🎨 Synchro Brand Kit (Ad-Genius)',
            brandSyncedToast: '✅ Brand Kit appliqué sur Clock Ultra 3D & Billboard !',
            brandMissingToast: 'ℹ️ Aucun Brand Kit trouvé — configurez-le dans Ad-Genius AI Pro ou éditez ci-dessous.',
            uploadLabel: 'Importer Logo Cadran / Plan DXF',
            uploadHint: 'Formats PNG, JPG ou CAO .DXF',
            dxfLoaded: 'DXF chargé :',
            imgLoaded: 'Image chargée avec succès.',
            noFile: 'Aucun fichier sélectionné',
            watchCase3dLabel: 'Boîtier 3D Luxe, Couronne & Cornes',
            faceGroup: '🎨 Boîtier, Cadran & Verre Saphir',
            shapeLabel: 'Forme du Cadran',
            metalLabel: 'Métal Boîtier & Lunette',
            metalNone: 'Aucun (Sans Bordure)',
            shapeCircle: 'Cercle',
            shapeSquare: 'Carré',
            shapeNone: 'Sans Fond',
            shapeCustom: 'Contour',
            shapeSilhouette: 'Silhouette',
            faceColorLabel: 'Couleur du Cadran',
            modelColorLabel: 'Teinte Logo / DXF',
            dialTextureLabel: 'Texture de Surface',
            textureNone: 'Mat Lisse',
            textureCarbon: 'Carbone Forgé',
            textureSunburst: 'Métal Brossé Soleil',
            textureMarble: 'Marbre Blanc',
            textureWood: 'Bois Précieux',
            textureSidef: 'Nacre (Perle)',
            glassLabel: 'Verre Saphir Cristallin',
            glareSweepLabel: 'Balayage Reflet Saphir',
            parallaxLabel: 'Parallaxe Souris 3D',
            neonBorderLabel: 'Anneau Néon Lumineux',
            neonBorderColorLabel: 'Couleur Néon',
            glowLabel: 'Halo Ambiant Arrière',
            glowColorLabel: 'Couleur Halo',
            pivotGroup: '📐 Décalage du Pivot Central',
            pivotXLabel: 'Pivot X',
            pivotYLabel: 'Pivot Y',
            handsGroup: '⚔️ Configuration des Aiguilles',
            styleLabel: 'Style des Aiguilles',
            handNone: 'Masquées (Aucune)',
            handHColorLabel: 'Heures',
            handMColorLabel: 'Minutes',
            handSColorLabel: 'Secondes',
            lenLabel: 'Longueur',
            widLabel: 'Largeur',
            markerGroup: '🔢 Index & Chiffres',
            markerStyleLabel: 'Style des Repères',
            markerNone: 'Aucun',
            markerLines: 'Lignes (60)',
            markerDots: 'Points (12)',
            markerRoman: 'Romains (I–XII)',
            markerArabic: 'Arabes (1–12)',
            markerColorLabel: 'Couleur Repères',
            markerRadiusLabel: 'Rayon Repères',
            markerSizeLabel: 'Échelle Repères',
            textGroup: '✍️ Textes de Marque (3 Emplacements)',
            textLabel: 'Texte',
            textColorLabel: 'Couleur',
            textSizeLabel: 'Taille',
            textFontLabel: 'Police',
            textXLabel: 'Décalage X',
            textYLabel: 'Décalage Y',
            textRotLabel: 'Rotation',
            textOrientLabel: 'Sens',
            textPresetLabel: 'Effet Style',
            textWarpLabel: 'Courber en Cercle',
            textWarpRadLabel: 'Rayon Courbe',
            textPulseLabel: 'Pulsation Tic-Tac',
            textPresetTop: 'Arc Haut',
            textPresetBottom: 'Arc Bas',
            textPresetCenter: 'Centré',
            happyHourTitle: '⏰ Happy Hour & Offres Dynamiques par Heure',
            happyHourEnable: 'Activer Arcs 3D & Bannière Offre Live',
            happyHourSlot: 'Créneau Offre',
            happyHourStart: 'Heure Début',
            happyHourEnd: 'Heure Fin',
            happyHourOfferTitle: 'Titre de l’Offre',
            happyHourOfferPromo: 'Promo / Prix',
            happyHourOfferUrl: 'Lien CTA / QR',
            happyHourOfferColor: 'Couleur Arc',
            billboardTitle: '📢 Campagne Pub Billboard TV 3D & QR',
            billboardEnable: 'Activer Boucle Pub Billboard',
            billboardClockDur: 'Durée Horloge (s) :',
            billboardPreview: '👁️ Aperçu Slide Pub Plein Écran',
            billboardBackToClock: '🕒 Retour à l’Horloge 3D',
            billboardTestLoop: '▶️ Tester Boucle (Horloge → Pub)',
            billboardLoopRunning: '⏳ Test Boucle Horloge → Pub...',
            billboardHint: '💡 L’horloge 3D reste visible pendant l’édition. Cliquez Aperçu ou Tester Boucle pour voir la transition Pub + QR.',
            billboardLayoutTitle: 'Mise en Page & Code QR',
            billboardLayoutLabel: 'Layout :',
            billboardLayoutGlassCard: 'Carte Centrée',
            billboardLayoutSplitHalf: 'Split Gauche',
            billboardLayoutMinimalBanner: 'Bannière Bas',
            billboardShowQrLabel: 'Afficher Code QR Scannable (CTA)',
            billboardMediaFitLabel: 'Ajustement Média :',
            billboardMediaScaleLabel: 'Échelle Média (%) :',
            billboardMediaXLabel: 'Pos Média X (%) :',
            billboardMediaYLabel: 'Pos Média Y (%) :',
            socialContactEnabledLabel: '🔗 Cadran Réseaux Sociaux 3D (Link-in-Bio)',
            businessHoursRingEnabledLabel: '🟢 Anneau Horaires Ouvert/Fermé',
            clockToBookEnabledLabel: '📅 Réservation par l’Horloge (Booking)',
            navigatorMenuEnabledLabel: '🧭 Navigation Menu Site 3D',
            hourEditorTitle: '📝 Éditer le Contenu des Heures',
            hourSelectLabel: 'Heure :',
            chronoGroup: '⏱️ Chronographe & Sous-Cadrans',
            chronoEnabledLabel: 'Activer Chronographe & Poussoirs 3D',
            chronoStart: 'Démarrer',
            chronoReset: 'Réinit.',
            chronoColorLabel: 'Cercle Sous-Cadran',
            chronoNeedleColorLabel: 'Aiguilles Chrono',
            subDialModeLabel: 'Mode Sous-Cadrans',
            subDialChrono: 'Chronographe',
            subDialBattery: 'Jauge Batterie',
            subDialGMT: 'Double Fuseau GMT',
            subDialPerformance: 'Jauge FPS Live',
            subDialCountdown: 'Compte à Rebours',
            countdownTargetLabel: 'Date/Heure Cible du Compte à Rebours',
            horologyGroup: '⚙️ Complications Horlogères & Sci-Fi',
            gearsLabel: 'Engrenages Squelette 3D',
            tourbillonLabel: 'Échappement Tourbillon',
            moonPhaseLabel: 'Phase de Lune Astrolabe',
            liquidNeonLabel: 'Pistes Néon Liquide',
            steamPipesLabel: 'Tuyaux & Vapeur Steampunk',
            holoHudLabel: 'HUD Holographique Cyber',
            dataDialsGroup: '📊 Cadrans Data & Marketing 3D Interactifs',
            campaignRoiEnabledLabel: '📈 Heatmap ROI Campagnes 3D',
            brandCarouselEnabledLabel: '💡 Carrousel Marques 3D',
            sentimentRadarEnabledLabel: '🎭 Radar Sentiment A/B',
            kpiDashboardEnabledLabel: '📊 Barres KPI & Revenus 3D',
            securityRadarEnabledLabel: '🛡️ Radar Sécurité & Serveurs',
            futureRoadmapEnabledLabel: '🚀 Feuille de Route 3D',
            financialTickerEnabledLabel: '🪙 Ticker Crypto & Marchés Live',
            financialAssetLabel: 'Actif :',
            financialCurrencyLabel: 'Devise :',
            weatherDialEnabledLabel: '🌦️ Cadran Météo Locale Live',
            celestialTrackerEnabledLabel: '🌌 Orbites Célestes 3D',
            celestialShowStarsLabel: 'Afficher les Étoiles',
            astrologicalBiorhythmEnabledLabel: '🧭 Astrologie & Biorythme',
            birthdateInputLabel: 'Naissance :',
            worldGlobeEnabledLabel: '🌍 Globe Fuseaux Horaires 3D',
            retroArcadeEnabledLabel: '🎮 Jeu de la Vie Rétro Arcade',
            teamMembersEnabledLabel: '👥 Membres d’Équipe par Heure',
            historyTimelineEnabledLabel: '📜 Historique & Jalons Entreprise',
            teamPresenceRingEnabledLabel: '🟢 Anneau Présence Équipe',
            audioVisualizerEnabledLabel: '🎙️ Visualiseur Audio 3D',
            aiAgentEnabledLabel: '🤖 Orbe IA Pulsant',
            envGroup: '🌦️ Ambiance & Interactions',
            weatherOverlayLabel: 'Particules Météo',
            weatherNone: 'Aucune',
            weatherRain: 'Pluie',
            weatherSnow: 'Neige',
            weatherMist: 'Brume',
            weatherWeatherSyncEnabledLabel: 'Cycle Météo Automatique',
            dynamicTimeColorLabel: 'Teinte Cadran Jour/Nuit Auto',
            audioReactiveLabel: 'Onde Télémétrie EKG',
            timeTravelLabel: 'Voyage dans le Temps (Glisser)',
            timeTravelAutoReturnLabel: 'Retour Auto Temps Réel',
            cursorMagnetismLabel: 'Magnétisme Curseur (Secondes)',
            blueLightFilterEnabledLabel: 'Filtre Lumière Bleue Nocturne',
            analyticsDisplayEnabledLabel: 'Simulation Analytics Live',
            pomodoroTimerEnabledLabel: '🍅 Minuteur Pomodoro Focus',
            pomodoroFocusTimeLabel: 'Focus (min)',
            pomodoroStartBtn: 'Lancer Focus',
            pomodoroStopBtn: 'Arrêter',
            audioGroup: '🔊 Audio, Carillons & Radio FM Live',
            soundLabel: 'Tic-Tac Mécanique Audio',
            ambientTickLabel: 'Tic-Tac Ambiant Doux',
            hourlyChimeLabel: 'Carillon Horaire Westminster',
            testChimeLabel: '🎵 Tester Carillon',
            alarmLabel: 'Alarme (HH:MM)',
            alarmTest: '🔔 Tester Alarme',
            alarmStop: '🔕 Couper Alarme',
            radioLabel: '📻 Tuner Radio FM Internet Live',
            radioFreqLabel: 'Fréquence',
            radioVolLabel: 'Volume',
            soundscapeMixerEnabledLabel: '🌧️ Mixeur Ambiance ASMR',
            soundscapeRainLabel: 'Pluie',
            soundscapeWindLabel: 'Vent',
            soundscapeBinauralLabel: 'Binaural',
            exportGroup: '📦 Export Autonome, Vidéo & Pont IDE',
            exportWhiteLabelLabel: '⚪ Marque Blanche (Masquer Panneau en Export)',
            fuseBtn: '⚡ Compiler & Aperçu Live HTML',
            editIdeBtn: '💻 Modifier le Code dans Studio Pro IDE',
            downloadHtmlBtn: '⬇️ Télécharger Widget .HTML Autonome',
            videoGroup: '🎬 Enregistreur Vidéo Promo 60 FPS (0€ Local)',
            videoFormatLabel: 'Format Vidéo',
            recordVideoBtn: '🎬 Enregistrer Vidéo Promo 6s (.webm)',
            recordingBtn: '⏺️ Enregistrement 3D en cours...',
            errNoScene: '⚠️ La scène 3D s’initialise — réessayez dans un instant.',
            successFused: '✅ Clock Ultra compilé ! Aperçu Live & HTML autonome prêts.',
            clickHint: '💡 Astuce : Cliquez sur une heure du cadran 3D pour tester les popups interactifs !'
        }
    };

    const L = () => T[window.currentLang === 'fr' ? 'fr' : 'en'];

    // ── Single Source of Truth State Snapshot (Fixes ALL 49 Missing Props!) ─
    function getClockStateSnapshot() {
        return {
            format: 'clock-ultra',
            customLogo: customLogoStr,
            dxfData: dxfDataStr,
            dxfText: dxfTextStr,
            dxfFileName: dxfFileName,
            customOutlinePoints: customOutlinePoints,
            customSilhouettePoints: customSilhouettePoints,
            pivotX, pivotY,
            handStyle, markerStyle, markerColor, markerSize, markerRadius,
            glassCover, watchCase3D, soundEnabled, alarmTime, alarmEnabled,
            handHColor, handMColor, handSColor,
            handHLength, handMLength, handSLength,
            handHWidth, handMWidth, handSWidth,
            faceShape, faceColor, modelColor,
            chronoEnabled, chronoColor, chronoNeedleColor,
            metalStyle, glowEnabled, glowColor, parallaxEnabled, glareSweepEnabled,
            gearsEnabled, neonBorderEnabled, neonBorderColor,
            tourbillonEnabled, moonPhaseEnabled, liquidNeonEnabled, steamPipesEnabled, holoHudEnabled,
            dialText: dialTexts[0].text,
            dialTextColor: dialTexts[0].color,
            dialTextSize: dialTexts[0].size,
            dialTextFont: dialTexts[0].font,
            dialTextX: dialTexts[0].x,
            dialTextY: dialTexts[0].y,
            dialTextRotation: dialTexts[0].rotation,
            dialTextOrientation: dialTexts[0].orientation,
            dialTextPreset: dialTexts[0].preset,
            dialTextWarp: dialTexts[0].warp,
            dialTextWarpRadius: dialTexts[0].warpRadius,
            dialTexts: JSON.parse(JSON.stringify(dialTexts)),
            dialTexturePreset, weatherOverlay, dynamicTimeColor, audioReactive, subDialMode,
            radioEnabled, radioFrequency, radioVolume,
            timeTravelEnabled, timeTravelAutoReturn, cursorMagnetismEnabled,
            ambientTickEnabled, hourlyChimeEnabled, countdownTarget, themePreset,
            navigatorMenuEnabled, clockToBookEnabled,
            businessHoursRingEnabled, businessHoursStart, businessHoursEnd,
            happyHourEnabled, happyHourSlots: JSON.parse(JSON.stringify(happyHourSlots)),
            analyticsDisplayEnabled, pomodoroTimerEnabled, weatherWeatherSyncEnabled,
            blueLightFilterEnabled, soundscapeMixerEnabled,
            soundscapeRainVol, soundscapeWindVol, soundscapeBinauralVol,
            pomodoroDuration, pomodoroRunning, pomodoroTimeRemaining,
            teamMembersEnabled, teamMembers: JSON.parse(JSON.stringify(teamMembers)),
            historyTimelineEnabled, teamPresenceRingEnabled, kpiDashboardEnabled,
            securityRadarEnabled, audioVisualizerEnabled, futureRoadmapEnabled,
            exportWhiteLabel,
            financialTickerEnabled, financialAsset, financialCurrency,
            kpiHourTexts: JSON.parse(JSON.stringify(kpiHourTexts)),
            radarHourTexts: JSON.parse(JSON.stringify(radarHourTexts)),
            roadmapHourTexts: JSON.parse(JSON.stringify(roadmapHourTexts)),
            historyHourTexts: JSON.parse(JSON.stringify(historyHourTexts)),
            teamHourTexts: JSON.parse(JSON.stringify(teamHourTexts)),
            worldHourTexts: JSON.parse(JSON.stringify(worldHourTexts)),
            financialHourTexts: JSON.parse(JSON.stringify(financialHourTexts)),
            celestialTrackerEnabled, celestialLocation, celestialShowStars,
            celestialHourTexts: JSON.parse(JSON.stringify(celestialHourTexts)),
            astrologicalBiorhythmEnabled, birthdateInput,
            astrologyHourTexts: JSON.parse(JSON.stringify(astrologyHourTexts)),
            worldGlobeEnabled, worldGlobeHourTexts: JSON.parse(JSON.stringify(worldGlobeHourTexts)),
            retroArcadeEnabled, retroArcadeHourTexts: JSON.parse(JSON.stringify(retroArcadeHourTexts)),
            campaignRoiEnabled, roiHourTexts: JSON.parse(JSON.stringify(roiHourTexts)),
            brandCarouselEnabled, brandHourTexts: JSON.parse(JSON.stringify(brandHourTexts)),
            sentimentRadarEnabled, sentimentHourTexts: JSON.parse(JSON.stringify(sentimentHourTexts)),
            weatherDialEnabled, weatherHourTexts: JSON.parse(JSON.stringify(weatherHourTexts)),
            socialContactEnabled, socialContactHours: JSON.parse(JSON.stringify(socialContactHours)),
            billboardCampaignEnabled, billboardClockDuration, billboardVisualPreview,
            billboardSlides: JSON.parse(JSON.stringify(billboardSlides)),
            aiAgentEnabled
        };
    }

    function getScene() {
        return window.SketchExtruder ? window.SketchExtruder.getScene() : null;
    }

    function ensureGroup() {
        if (!clockGroup) {
            clockGroup = new THREE.Group();
            clockGroup.name = 'ClockUltraGroup';
        }
        return !!(window.SketchExtruder && typeof window.SketchExtruder.addExtraModule === 'function');
    }

    function hideStarterDemoAndFrameCamera() {
        if (!window.SketchExtruder) return;
        try {
            const list = window.SketchExtruder.getModels ? window.SketchExtruder.getModels() : [];
            list.forEach(m => {
                if (m.name && m.name.includes('Holo-Prism') && !m.hidden) {
                    m.hidden = true;
                    if (m.meshGroup) m.meshGroup.visible = false;
                }
            });
            const cam = window.SketchExtruder.getCamera && window.SketchExtruder.getCamera();
            const ctrl = window.SketchExtruder.getControls && window.SketchExtruder.getControls();
            if (cam) cam.position.set(0, 8, 128);
            if (ctrl) { ctrl.target.set(0, 0, 0); ctrl.update(); }
        } catch (e) {}
    }

    function build3DClockwork() {
        if (!clockGroup) return;
        while (clockGroup.children.length > 0) clockGroup.remove(clockGroup.children[0]);
        if (window.SketchExtruder && typeof window.SketchExtruder.buildClockUltraGeo === 'function') {
            const dummyModel = { clockParts: [getClockStateSnapshot()], clockStyle: metalStyle };
            const builtGeo = window.SketchExtruder.buildClockUltraGeo(dummyModel);
            const children = builtGeo.children.slice();
            children.forEach(c => { builtGeo.remove(c); clockGroup.add(c); });
        }
    }

    function syncProModel() {
        if (!ensureGroup()) return;
        const clockParts = [getClockStateSnapshot()];
        let id = window._clockUltraModelId || null;
        const existing = id && window.SketchExtruder.getModels ? window.SketchExtruder.getModels().find(m => m.id === id) : null;
        if (!existing) {
            id = window.SketchExtruder.addExtraModule('clock-ultra', { clockParts, clockStyle: metalStyle, importedMesh: clockGroup });
            window._clockUltraModelId = id;
            const model = window.SketchExtruder.getModels().find(m => m.id === id);
            if (model) { model.chronoRunning = chronoRunning; model.chronoTime = chronoTime; }
            clockGroupAdded = true;
        } else if (window._hf3UpdateModel) {
            window._hf3UpdateModel(id, clockParts, metalStyle, clockGroup, 'idle');
        }
    }

    function resetAllExclusiveDials() {
        teamMembersEnabled = false;
        historyTimelineEnabled = false;
        kpiDashboardEnabled = false;
        securityRadarEnabled = false;
        audioVisualizerEnabled = false;
        futureRoadmapEnabled = false;
        financialTickerEnabled = false;
        celestialTrackerEnabled = false;
        astrologicalBiorhythmEnabled = false;
        worldGlobeEnabled = false;
        retroArcadeEnabled = false;
        campaignRoiEnabled = false;
        brandCarouselEnabled = false;
        sentimentRadarEnabled = false;
        weatherDialEnabled = false;
        socialContactEnabled = false;
        billboardCampaignEnabled = false;
        billboardVisualPreview = false;
        happyHourEnabled = false;
        clearBillboardTestLoop();
        window._billboardForcePreviewIdx = null;
        window._billboardPreviewActive = false;
    }

    function clearBillboardTestLoop() {
        if (billboardTestLoopTimers.length) {
            billboardTestLoopTimers.forEach(id => clearTimeout(id));
            billboardTestLoopTimers = [];
        }
    }

    function setBillboardPreviewState(active, reRender) {
        clearBillboardTestLoop();
        billboardVisualPreview = !!active;
        window._billboardPreviewActive = !!(billboardCampaignEnabled && billboardVisualPreview);
        window._billboardForcePreviewIdx = billboardCampaignEnabled ? billboardActiveEditIndex : null;
        syncProModel();
        if (reRender && isOpen && panel && panel.style.display !== 'none') renderPanel();
    }

    window._cuExitBillboardPreview = function () {
        setBillboardPreviewState(false, true);
    };

    function runBillboardTestLoop() {
        clearBillboardTestLoop();
        if (!billboardCampaignEnabled) {
            billboardCampaignEnabled = true;
        }
        const isFr = window.currentLang === 'fr';
        billboardVisualPreview = false;
        window._billboardPreviewActive = false;
        window._billboardForcePreviewIdx = billboardActiveEditIndex;
        syncProModel();
        renderPanel();
        if (window.toast) window.toast(isFr ? '🕒 Phase Horloge 3D (2s) → Transition vers Slide Pub...' : '🕒 3D Clock phase (2s) → Transitioning to QR Ad Slide...');

        const t1 = setTimeout(() => {
            billboardVisualPreview = true;
            window._billboardPreviewActive = true;
            window._billboardForcePreviewIdx = billboardActiveEditIndex;
            syncProModel();
            if (isOpen && panel && panel.style.display !== 'none') renderPanel();
            if (window.toast) window.toast(isFr ? '📢 Phase Slide Pub + QR (4.5s) → Retour auto à l’Horloge 3D...' : '📢 Ad Slide + QR phase (4.5s) → Auto-returning to 3D Clock...');
        }, 2000);

        const t2 = setTimeout(() => {
            setBillboardPreviewState(false, true);
            if (window.toast) window.toast(isFr ? '✅ Retour à l’Horloge 3D !' : '✅ Returned to 3D Clock!');
        }, 6500);

        billboardTestLoopTimers.push(t1, t2);
    }

    // ── 6 1-Click Commercial Promo Presets + 3 Classic Horology Presets ────
    function applyCommercialPreset(key) {
        resetAllExclusiveDials();
        watchCase3D = true;
        faceShape = 'circle';
        glassCover = true;
        glareSweepEnabled = true;
        parallaxEnabled = true;
        gearsEnabled = false;
        tourbillonEnabled = false;
        moonPhaseEnabled = false;
        liquidNeonEnabled = false;
        steamPipesEnabled = false;
        holoHudEnabled = false;
        chronoEnabled = false;
        businessHoursRingEnabled = false;
        neonBorderEnabled = false;
        subDialMode = 'chrono';
        weatherOverlay = 'none';
        markerRadius = 30.5;
        markerSize = 1.0;

        if (key === 'billboard') {
            metalStyle = 'steel';
            faceColor = '#081024';
            dialTexturePreset = 'carbon';
            handStyle = 'modern';
            handHColor = '#38bdf8'; handMColor = '#ffffff'; handSColor = '#ec4899';
            markerStyle = 'lines'; markerColor = '#38bdf8';
            neonBorderEnabled = true; neonBorderColor = '#38bdf8';
            glowEnabled = true; glowColor = '#0ea5e9';
            billboardCampaignEnabled = true;
            billboardVisualPreview = false;
            billboardClockDuration = 10;
            dialTexts[0].text = 'LIVE AD BILLBOARD'; dialTexts[0].color = '#38bdf8'; dialTexts[0].y = 12;
            dialTexts[1].text = 'SCAN QR TO CLAIM'; dialTexts[1].color = '#f8fafc'; dialTexts[1].y = -12;
            window._billboardForcePreviewIdx = 0;
            window._billboardPreviewActive = false;
            activePanelTab = 'promo';
        } else if (key === 'luxury') {
            metalStyle = 'gold';
            faceColor = '#0b1b36';
            dialTexturePreset = 'sunburst';
            handStyle = 'arrow';
            handHColor = '#ffd700'; handMColor = '#ffd700'; handSColor = '#ef4444';
            markerStyle = 'roman'; markerColor = '#ffd700'; markerRadius = 29;
            tourbillonEnabled = true;
            moonPhaseEnabled = true;
            glowEnabled = true; glowColor = '#f59e0b';
            dialTexts[0].text = 'GENÈVE EDITION'; dialTexts[0].color = '#ffd700'; dialTexts[0].y = 11;
            dialTexts[1].text = 'SWISS 3D CHRONO'; dialTexts[1].color = '#cbd5e1'; dialTexts[1].y = -11;
            activePanelTab = 'presets';
        } else if (key === 'happy-hour') {
            metalStyle = 'copper';
            faceColor = '#160c08';
            dialTexturePreset = 'wood';
            handStyle = 'classic';
            handHColor = '#fbbf24'; handMColor = '#fef3c7'; handSColor = '#ef4444';
            markerStyle = 'arabic'; markerColor = '#fbbf24'; markerRadius = 29;
            happyHourEnabled = true;
            businessHoursRingEnabled = true;
            businessHoursStart = 8; businessHoursEnd = 23;
            glowEnabled = true; glowColor = '#f59e0b';
            dialTexts[0].text = 'HAPPY HOUR LIVE'; dialTexts[0].color = '#fbbf24'; dialTexts[0].y = 12;
            dialTexts[1].text = 'TAP OR SCAN QR'; dialTexts[1].color = '#fde68a'; dialTexts[1].y = -12;
            activePanelTab = 'promo';
        } else if (key === 'social') {
            metalStyle = 'steel';
            faceColor = '#090d1f';
            dialTexturePreset = 'sunburst';
            handStyle = 'neon';
            handHColor = '#a855f7'; handMColor = '#38bdf8'; handSColor = '#ec4899';
            markerStyle = 'dots'; markerColor = '#818cf8'; markerRadius = 31;
            socialContactEnabled = true;
            neonBorderEnabled = true; neonBorderColor = '#8b5cf6';
            glowEnabled = true; glowColor = '#8b5cf6';
            dialTexts[0].text = '3D LINK-IN-BIO'; dialTexts[0].color = '#c084fc'; dialTexts[0].y = 12;
            dialTexts[1].text = 'CLICK ANY ICON'; dialTexts[1].color = '#38bdf8'; dialTexts[1].y = -12;
            activePanelTab = 'promo';
        } else if (key === 'countdown') {
            metalStyle = 'steel';
            faceColor = '#050816';
            dialTexturePreset = 'carbon';
            handStyle = 'neon';
            handHColor = '#f43f5e'; handMColor = '#38bdf8'; handSColor = '#facc15';
            markerStyle = 'lines'; markerColor = '#f43f5e';
            chronoEnabled = true;
            subDialMode = 'countdown';
            const target = new Date(Date.now() + 48 * 3600 * 1000);
            countdownTarget = new Date(target.getTime() - target.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
            neonBorderEnabled = true; neonBorderColor = '#f43f5e';
            holoHudEnabled = true;
            glowEnabled = true; glowColor = '#f43f5e';
            dialTexts[0].text = 'FLASH DROP LIVE'; dialTexts[0].color = '#fb7185'; dialTexts[0].y = 13;
            dialTexts[1].text = '48H COUNTDOWN'; dialTexts[1].color = '#38bdf8'; dialTexts[1].y = -13;
        } else if (key === 'roi') {
            metalStyle = 'steel';
            faceColor = '#061224';
            dialTexturePreset = 'carbon';
            handStyle = 'modern';
            handHColor = '#10b981'; handMColor = '#38bdf8'; handSColor = '#f59e0b';
            markerStyle = 'lines'; markerColor = '#10b981';
            campaignRoiEnabled = true;
            neonBorderEnabled = true; neonBorderColor = '#10b981';
            glowEnabled = true; glowColor = '#10b981';
            dialTexts[0].text = 'LIVE CAMPAIGN ROI'; dialTexts[0].color = '#34d399'; dialTexts[0].y = 13;
            dialTexts[1].text = 'CLICK ANY CHANNEL'; dialTexts[1].color = '#94a3b8'; dialTexts[1].y = -13;
        }

        build3DClockwork();
        syncProModel();
        renderPanel();
        if (window.toast) window.toast(`✨ Preset "${key.toUpperCase()}" activated!`);
    }

    function applyThemePreset(presetName) {
        themePreset = presetName;
        if (presetName === 'rolex_ocean') {
            faceShape = 'circle'; faceColor = '#0d2240'; metalStyle = 'gold'; handStyle = 'arrow';
            handHColor = '#ffd700'; handMColor = '#ffd700'; handSColor = '#ff4500';
            markerStyle = 'roman'; markerColor = '#ffd700'; markerRadius = 29.5;
            moonPhaseEnabled = true; subDialMode = 'battery'; glassCover = true;
            gearsEnabled = false; neonBorderEnabled = false; liquidNeonEnabled = false;
            steamPipesEnabled = false; holoHudEnabled = false; weatherOverlay = 'none';
            dialTexturePreset = 'sidef'; glowEnabled = false;
        } else if (presetName === 'steampunk_oracle') {
            faceShape = 'none'; metalStyle = 'copper'; handStyle = 'classic';
            handHColor = '#ffb380'; handMColor = '#ffb380'; handSColor = '#ffb380';
            markerStyle = 'lines'; markerColor = '#ffb380'; markerRadius = 31;
            gearsEnabled = true; tourbillonEnabled = true; steamPipesEnabled = true;
            faceColor = '#000000'; glassCover = false; neonBorderEnabled = false;
            liquidNeonEnabled = false; moonPhaseEnabled = false; holoHudEnabled = false;
            weatherOverlay = 'none'; dialTexturePreset = 'none'; glowEnabled = false;
        } else if (presetName === 'zen_liquid') {
            faceShape = 'circle'; faceColor = '#020205'; metalStyle = 'brass'; handStyle = 'none';
            liquidNeonEnabled = true; gearsEnabled = false; neonBorderEnabled = true;
            neonBorderColor = '#39ff14'; glowEnabled = true; glowColor = '#39ff14';
            markerStyle = 'none'; tourbillonEnabled = false; moonPhaseEnabled = false;
            holoHudEnabled = false; steamPipesEnabled = false; weatherOverlay = 'none';
            dialTexturePreset = 'none';
        }
        build3DClockwork();
        syncProModel();
        renderPanel();
    }

    // ── Sync Brand Kit from Ad-Genius AI Pro (localStorage) ────────────────
    function syncBrandKit() {
        try {
            const raw = localStorage.getItem('ad_genius_brand_kit_v1');
            if (!raw) {
                if (window.toast) window.toast(L().brandMissingToast);
                return false;
            }
            const kit = JSON.parse(raw);
            if (kit.name) {
                dialTexts[0].text = String(kit.name).toUpperCase().slice(0, 26);
                if (billboardSlides[0]) billboardSlides[0].title = String(kit.name).toUpperCase();
            }
            if (kit.tagline) {
                dialTexts[1].text = String(kit.tagline).slice(0, 32);
                if (billboardSlides[0]) billboardSlides[0].desc = String(kit.tagline);
            }
            if (kit.primary) {
                markerColor = kit.primary;
                neonBorderColor = kit.primary;
                glowColor = kit.primary;
                dialTexts[0].color = kit.primary;
                if (billboardSlides[0]) {
                    billboardSlides[0].titleColor = kit.primary;
                    billboardSlides[0].ctaColor = kit.primary;
                }
                if (happyHourSlots[0]) happyHourSlots[0].color = kit.primary;
            }
            if (kit.accent) {
                handSColor = kit.accent;
                if (billboardSlides[0]) billboardSlides[0].bgColor2 = kit.accent;
            }
            if (kit.url) {
                if (billboardSlides[0]) billboardSlides[0].ctaUrl = kit.url;
                happyHourSlots.forEach(s => { s.ctaUrl = kit.url; });
                const webSlot = socialContactHours.find(s => s.type === 'website');
                if (webSlot) { webSlot.url = kit.url; webSlot.value = kit.url.replace(/^https?:\/\//, ''); }
            }
            if (kit.logo && String(kit.logo).startsWith('data:image')) {
                customLogoStr = kit.logo;
            }
            build3DClockwork();
            syncProModel();
            renderPanel();
            if (window.toast) window.toast(L().brandSyncedToast);
            return true;
        } catch (e) {
            if (window.toast) window.toast(L().brandMissingToast);
            return false;
        }
    }

    // ── Compile Standalone HTML, Edit in Studio Pro IDE, Download & Video ──
    function compileStandaloneHTML(silent) {
        build3DClockwork();
        syncProModel();
        let exported = '';
        if (window.SketchExtruder && typeof window.SketchExtruder.exportScene === 'function') {
            exported = window.SketchExtruder.exportScene({ silent: !!silent }) || '';
        }
        const ed = document.getElementById('code-editor');
        return (exported && exported.trim()) || (ed && ed.value ? ed.value.trim() : '');
    }

    function editInStudioIDE(useSameTab) {
        const html = compileStandaloneHTML(true);
        if (!html) {
            if (window.toast) window.toast(L().errNoScene);
            return;
        }
        try {
            const payload = JSON.stringify({
                title: 'Clock Ultra 3D Billboard',
                html: html,
                css: '',
                js: '',
                combinedHtml: html,
                source: 'clock-ultra-3d',
                ts: Date.now()
            });
            localStorage.setItem('ia_forge_handoff', payload);
            const lang = window.currentLang === 'fr' ? 'fr' : 'en';
            const targetUrl = '../ia-architecte-app/index.html?from=forge&lang=' + lang;
            if (useSameTab === true) {
                window.location.href = targetUrl;
                return;
            }
            const win = window.open(targetUrl, '_blank');
            if (!win) {
                window.location.href = targetUrl;
                return;
            }
            if (window.toast) window.toast(lang === 'fr' ? '💻 Ouverture dans IA Architecte Studio Pro...' : '💻 Opening in IA Architecte Studio Pro IDE...');
        } catch (e) {
            if (window.toast) window.toast('⚠️ Could not open IDE handoff: ' + e.message);
        }
    }

    function downloadStandaloneHTML() {
        const html = compileStandaloneHTML(true);
        if (!html) return;
        const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'clock-ultra-3d-billboard.html';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1500);
        if (window.toast) window.toast('⬇️ Downloaded clock-ultra-3d-billboard.html');
    }

    function recordPromoVideo(aspectRatio) {
        if (isRecordingPromo) return;
        const renderer = window.SketchExtruder && window.SketchExtruder.getRenderer && window.SketchExtruder.getRenderer();
        const camera = window.SketchExtruder && window.SketchExtruder.getCamera && window.SketchExtruder.getCamera();
        if (!renderer || !renderer.domElement || typeof MediaRecorder === 'undefined') {
            if (window.toast) window.toast('⚠️ WebM MediaRecorder not supported in this browser.');
            return;
        }
        isRecordingPromo = true;
        const btn = document.getElementById('cu3-btn-record-video');
        if (btn) btn.textContent = L().recordingBtn;

        const isVertical = aspectRatio === '9:16';
        const outW = isVertical ? 720 : 1280;
        const outH = isVertical ? 1280 : 720;
        const recCanvas = document.createElement('canvas');
        recCanvas.width = outW;
        recCanvas.height = outH;
        const rCtx = recCanvas.getContext('2d');

        const mime = MediaRecorder.isTypeSupported('video/webm;codecs=vp9') ? 'video/webm;codecs=vp9' : 'video/webm';
        const stream = recCanvas.captureStream(30);
        const recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 4500000 });
        const chunks = [];
        recorder.ondataavailable = (ev) => { if (ev.data && ev.data.size > 0) chunks.push(ev.data); };
        recorder.onstop = () => {
            isRecordingPromo = false;
            if (btn) btn.textContent = L().recordVideoBtn;
            const blob = new Blob(chunks, { type: 'video/webm' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = isVertical ? 'clock-ultra-reels-9x16.webm' : 'clock-ultra-promo-16x9.webm';
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 2000);
            if (window.toast) window.toast('🎬 Promo Video downloaded (.webm)!');
        };

        const origCamPos = camera ? camera.position.clone() : null;
        const startT = performance.now();
        const durationMs = 6000;
        recorder.start();

        function drawFrame() {
            const elapsed = performance.now() - startT;
            const p = Math.min(1, elapsed / durationMs);
            if (camera) {
                const ang = Math.sin(p * Math.PI * 2) * 0.48;
                const dist = 122 - Math.sin(p * Math.PI) * 14;
                camera.position.set(Math.sin(ang) * dist, 6 + Math.sin(p * Math.PI * 2) * 8, Math.cos(ang) * dist);
                camera.lookAt(0, 0, 0);
            }
            // Center-crop WebGL canvas cleanly onto 16:9 or 9:16 promo canvas
            const src = renderer.domElement;
            rCtx.fillStyle = '#050815';
            rCtx.fillRect(0, 0, outW, outH);
            const srcRatio = src.width / src.height;
            const dstRatio = outW / outH;
            let sx = 0, sy = 0, sw = src.width, sh = src.height;
            if (srcRatio > dstRatio) { sw = src.height * dstRatio; sx = (src.width - sw) / 2; }
            else { sh = src.width / dstRatio; sy = (src.height - sh) / 2; }
            rCtx.drawImage(src, sx, sy, sw, sh, 0, 0, outW, outH);

            // Overlay subtle promo top/bottom brand strip on 9:16 Reels export
            if (isVertical) {
                rCtx.fillStyle = 'rgba(5,8,21,0.55)';
                rCtx.fillRect(0, 0, outW, 130);
                rCtx.fillRect(0, outH - 140, outW, 140);
                rCtx.fillStyle = '#f8fafc';
                rCtx.font = '800 34px Inter, sans-serif';
                rCtx.textAlign = 'center';
                rCtx.fillText((dialTexts[0].text || 'CLOCK ULTRA 3D').slice(0, 24), outW / 2, 78);
                rCtx.fillStyle = '#38bdf8';
                rCtx.font = '700 22px Inter, sans-serif';
                rCtx.fillText(dialTexts[1].text || 'Interactive 3D Watch & Ad Widget', outW / 2, outH - 64);
            }

            if (elapsed < durationMs) {
                requestAnimationFrame(drawFrame);
            } else {
                if (camera && origCamPos) { camera.position.copy(origCamPos); camera.lookAt(0, 0, 0); }
                try { recorder.stop(); } catch (e) {}
            }
        }
        requestAnimationFrame(drawFrame);
    }

    // ── Live Interactive Hour-Click Preview Modal inside Studio Editor ─────
    function showEditorModal(badge, title, body, ctaText, ctaUrl, accent) {
        let ov = document.getElementById('cu3-editor-modal-ov');
        if (!ov) {
            ov = document.createElement('div');
            ov.id = 'cu3-editor-modal-ov';
            ov.style.cssText = 'position:fixed;inset:0;z-index:100001;background:rgba(5,8,21,0.72);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;font-family:Inter,sans-serif;';
            ov.onclick = (e) => { if (e.target === ov) ov.style.display = 'none'; };
            document.body.appendChild(ov);
        }
        const col = accent || '#38bdf8';
        const safe = s => String(s || '').replace(/</g, '&lt;');
        ov.style.display = 'flex';
        ov.innerHTML = `
            <div style="width:90%;max-width:400px;background:rgba(10,16,36,0.96);border:1px solid ${col};border-radius:18px;padding:24px;color:#e2e8f0;box-shadow:0 24px 60px rgba(0,0,0,0.8);position:relative;text-align:center;">
                <button id="cu3-ed-m-close" style="position:absolute;top:12px;right:12px;width:28px;height:28px;border-radius:50%;border:1px solid rgba(255,255,255,0.15);background:rgba(255,255,255,0.06);color:#cbd5e1;cursor:pointer;font-weight:800;">✕</button>
                <div style="display:inline-block;padding:4px 12px;border-radius:999px;background:rgba(56,189,248,0.14);color:${col};font-size:11px;font-weight:800;letter-spacing:0.8px;text-transform:uppercase;margin-bottom:10px;">${safe(badge)}</div>
                <h3 style="margin:0 0 10px;font-size:20px;color:#fff;font-weight:800;">${safe(title)}</h3>
                <p style="margin:0 0 16px;font-size:13px;line-height:1.6;color:#94a3b8;">${safe(body)}</p>
                ${ctaUrl ? `<div style="display:flex;flex-direction:column;align-items:center;gap:12px;"><a href="${ctaUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:10px 22px;border-radius:999px;background:${col};color:#050815;font-weight:800;font-size:13px;text-decoration:none;">${safe(ctaText || 'Open Link →')}</a><canvas id="cu3-ed-modal-qr" width="84" height="84" style="width:84px;height:84px;border-radius:8px;background:#fff;padding:4px;"></canvas></div>` : ''}
            </div>
        `;
        const closeBtn = document.getElementById('cu3-ed-m-close');
        if (closeBtn) closeBtn.onclick = () => { ov.style.display = 'none'; };
        if (ctaUrl && typeof QRious !== 'undefined') {
            const c = document.getElementById('cu3-ed-modal-qr');
            if (c) { try { new QRious({ element: c, value: ctaUrl, size: 168, background: '#ffffff', foreground: '#050815' }); } catch (e) {} }
        }
    }

    function handleHourClick(hour) {
        if (happyHourEnabled && happyHourSlots.length) {
            const slot = happyHourSlots.find(s => hour >= (s.startHour % 12) && hour <= (s.endHour % 12 || 12)) || happyHourSlots[0];
            showEditorModal(`⏰ ${slot.startHour}:00 – ${slot.endHour}:00`, slot.title, slot.promo, 'Claim Offer →', slot.ctaUrl, slot.color);
            return;
        }
        if (socialContactEnabled) {
            const s = socialContactHours.find(x => x.hour === hour) || socialContactHours[0];
            showEditorModal(`🔗 ${s.type.toUpperCase()} · Hour ${hour}`, s.label, s.value, 'Open ' + s.type + ' →', s.url, '#8b5cf6');
            return;
        }
        if (campaignRoiEnabled) {
            const d = roiHourTexts.find(x => x.hour === hour) || roiHourTexts[0];
            showEditorModal(`📈 ROI · ${d.label}`, d.title, d.desc, null, null, '#10b981');
            return;
        }
        if (brandCarouselEnabled) {
            const d = brandHourTexts.find(x => x.hour === hour) || brandHourTexts[0];
            showEditorModal(`💡 BRAND · ${d.label}`, d.title, d.desc, null, null, '#a855f7');
            return;
        }
        if (sentimentRadarEnabled) {
            const d = sentimentHourTexts.find(x => x.hour === hour) || sentimentHourTexts[0];
            showEditorModal(`🎭 SENTIMENT · ${d.label}`, d.title, d.desc, null, null, '#06b6d4');
            return;
        }
        if (weatherDialEnabled) {
            const d = weatherHourTexts.find(x => x.hour === hour) || weatherHourTexts[0];
            showEditorModal(`🌦️ ${d.label}`, d.title, d.desc, null, null, '#38bdf8');
            return;
        }
        if (kpiDashboardEnabled) {
            const d = kpiHourTexts.find(x => x.hour === hour) || kpiHourTexts[0];
            showEditorModal(`📊 KPI · ${d.label}`, d.title, d.desc, null, null, '#38bdf8');
            return;
        }
        if (securityRadarEnabled) {
            const d = radarHourTexts.find(x => x.hour === hour) || radarHourTexts[0];
            showEditorModal(`🛡️ NODE · ${d.label}`, d.title, d.desc, null, null, '#10b981');
            return;
        }
        if (futureRoadmapEnabled) {
            const d = roadmapHourTexts.find(x => x.hour === hour) || roadmapHourTexts[0];
            showEditorModal(`🚀 ROADMAP · ${d.label}`, d.title, d.desc, null, null, '#f59e0b');
            return;
        }
        if (financialTickerEnabled) {
            const d = financialHourTexts.find(x => x.hour === hour) || financialHourTexts[0];
            showEditorModal(`🪙 ${financialAsset}/${financialCurrency} · ${d.label}`, d.title, d.desc, null, null, '#10b981');
            return;
        }
        if (teamMembersEnabled) {
            const d = teamHourTexts.find(x => x.hour === hour) || teamHourTexts[0];
            showEditorModal(`👥 ${d.role}`, d.name, `${d.bio}\n✉️ ${d.email}`, 'Email ' + d.name, 'mailto:' + d.email, '#a855f7');
            return;
        }
        if (historyTimelineEnabled) {
            const d = historyHourTexts.find(x => x.hour === hour) || historyHourTexts[0];
            showEditorModal(`📜 ${d.label}`, d.title, d.desc, null, null, '#f59e0b');
            return;
        }
        if (celestialTrackerEnabled) {
            const d = celestialHourTexts.find(x => x.hour === hour) || celestialHourTexts[0];
            showEditorModal(`🌌 ${d.label}`, d.title, d.desc, null, null, '#22d3ee');
            return;
        }
        if (astrologicalBiorhythmEnabled) {
            const d = astrologyHourTexts.find(x => x.hour === hour) || astrologyHourTexts[0];
            showEditorModal(`🧭 ${d.label}`, d.title, d.desc, null, null, '#ec4899');
            return;
        }
        if (worldGlobeEnabled) {
            const d = worldGlobeHourTexts.find(x => x.hour === hour) || worldGlobeHourTexts[0];
            showEditorModal(`🌍 ${d.label}`, d.title, d.desc, null, null, '#6366f1');
            return;
        }
        if (retroArcadeEnabled) {
            const d = retroArcadeHourTexts.find(x => x.hour === hour) || retroArcadeHourTexts[0];
            showEditorModal(`🎮 ${d.label}`, d.title, d.desc, null, null, '#39ff14');
            return;
        }
        if (clockToBookEnabled) {
            showEditorModal(`📅 Appointment Slot`, `Book ${hour}:00 Session`, `Reserve your live consultation or table for ${hour}:00 directly from the 3D clock.`, 'Confirm Booking', 'https://ia-codestudio.com', '#10b981');
            return;
        }
        if (navigatorMenuEnabled) {
            const sections = { 12: 'HOME', 1: 'FEATURES', 2: 'ABOUT', 3: 'ABOUT', 4: 'SERVICES', 5: 'PRICING', 6: 'PORTFOLIO', 7: 'REVIEWS', 8: 'FAQ', 9: 'CONTACT', 10: 'CONTACT', 11: 'FOOTER' };
            showEditorModal(`🧭 3D Menu Trigger`, `Jump to #${sections[hour] || 'SECTION'}`, `In standalone export, clicking Hour ${hour} smoothly scrolls visitors to the ${sections[hour] || 'target'} section.`, null, null, '#38bdf8');
        }
    }

    // ── Styles & Draggable 5-Tab Panel ─────────────────────────────────────
    function injectCSS() {
        if (document.getElementById('cu3-css')) return;
        const s = document.createElement('style');
        s.id = 'cu3-css';
        s.textContent = `
        #cu3-panel{position:fixed;top:56px;right:12px;width:358px;max-height:calc(100vh - 70px);background:rgba(8,12,28,0.95);backdrop-filter:blur(18px);border:1px solid rgba(56,189,248,0.42);border-radius:14px;box-shadow:0 0 40px rgba(56,189,248,0.16),0 20px 60px rgba(0,0,0,0.88);z-index:99999;display:flex;flex-direction:column;overflow:hidden;font-family:'Inter',sans-serif;color:#f1f5f9;}
        #cu3-panel .hdr{padding:10px 12px;background:linear-gradient(135deg,rgba(99,102,241,0.22),rgba(6,182,212,0.16));border-bottom:1px solid rgba(139,92,246,0.3);display:flex;align-items:center;justify-content:space-between;flex-shrink:0;cursor:move;}
        #cu3-panel .hdr-title{font-size:13px;font-weight:800;color:#e0f2fe;letter-spacing:0.3px;}
        #cu3-panel .x{width:24px;height:24px;border:none;border-radius:6px;padding:0;background:rgba(239,68,68,0.22);color:#fca5a5;cursor:pointer;font-size:12px;font-weight:800;}
        #cu3-panel .x:hover{background:rgba(239,68,68,0.65);color:#fff;}
        #cu3-panel .cu-tabs{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;padding:7px 8px;background:rgba(5,8,21,0.9);border-bottom:1px solid rgba(255,255,255,0.08);flex-shrink:0;}
        #cu3-panel .cu-tab{padding:6px 2px;border-radius:7px;border:1px solid rgba(255,255,255,0.08);background:#0d1328;color:#94a3b8;font-size:10px;font-weight:800;cursor:pointer;transition:0.15s;text-align:center;white-space:nowrap;}
        #cu3-panel .cu-tab:hover{color:#fff;border-color:rgba(56,189,248,0.4);}
        #cu3-panel .cu-tab.active{background:linear-gradient(135deg,#6366f1,#0ea5e9);color:#fff;border-color:transparent;box-shadow:0 3px 10px rgba(14,165,233,0.35);}
        #cu3-panel .cu-body{overflow-y:auto;flex:1;scrollbar-width:thin;}
        #cu3-panel .cu-body::-webkit-scrollbar{width:5px;}
        #cu3-panel .cu-body::-webkit-scrollbar-thumb{background:rgba(139,92,246,0.45);border-radius:3px;}
        #cu3-panel .sec{padding:11px 13px;border-bottom:1px solid rgba(255,255,255,0.06);}
        #cu3-panel .sec-t{font-size:9.5px;font-weight:800;color:#38bdf8;text-transform:uppercase;letter-spacing:1.2px;margin-bottom:8px;display:flex;align-items:center;gap:5px;}
        #cu3-panel .preset-grid{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px;}
        #cu3-panel .preset-card{padding:9px 8px;border-radius:9px;border:1px solid rgba(255,255,255,0.1);background:linear-gradient(145deg,rgba(15,23,42,0.9),rgba(30,27,75,0.55));color:#f1f5f9;text-align:left;cursor:pointer;transition:0.16s;display:flex;flex-direction:column;gap:2px;}
        #cu3-panel .preset-card:hover{border-color:#38bdf8;transform:translateY(-1px);box-shadow:0 6px 16px rgba(56,189,248,0.2);}
        #cu3-panel .preset-card strong{font-size:11px;font-weight:800;color:#fff;}
        #cu3-panel .preset-card span{font-size:9.5px;color:#94a3b8;line-height:1.25;}
        #cu3-panel .btn-choice{padding:6px 6px;background:#0d1225;border:1px solid #1e293b;border-radius:6px;color:#94a3b8;font-size:10px;font-weight:700;cursor:pointer;transition:0.15s;text-align:center;}
        #cu3-panel .btn-choice.active{background:rgba(99,102,241,0.28);border-color:#6366f1;color:#e0e7ff;}
        #cu3-panel .btn-choice:hover{background:#1e2a45;color:#fff;}
        #cu3-panel .input-text{width:100%;padding:5px 7px;background:#070a13;border:1px solid #1e293b;border-radius:6px;color:#e2e8f0;font-size:11px;font-weight:600;outline:none;box-sizing:border-box;}
        #cu3-panel .input-text:focus{border-color:#38bdf8;}
        #cu3-panel .slider-row{display:flex;align-items:center;gap:8px;margin-bottom:6px;}
        #cu3-panel .slider-label{font-size:10px;color:#94a3b8;flex:1;}
        #cu3-panel .slider{width:110px;accent-color:#38bdf8;cursor:pointer;}
        #cu3-panel .slider-val{color:#38bdf8;font-size:10px;font-weight:700;min-width:28px;text-align:right;}
        #cu3-panel .action-btn{width:100%;padding:9px 10px;border:none;border-radius:8px;color:#fff;font-size:11px;font-weight:800;cursor:pointer;transition:0.18s;text-align:center;margin-top:5px;}
        #cu3-panel .action-btn.primary{background:linear-gradient(135deg,#6366f1,#0ea5e9);box-shadow:0 4px 14px rgba(14,165,233,0.3);}
        #cu3-panel .action-btn.primary:hover{transform:translateY(-1px);filter:brightness(1.08);}
        #cu3-panel .action-btn.ide{background:linear-gradient(135deg,#10b981,#06b6d4);color:#04121f;box-shadow:0 4px 14px rgba(16,185,129,0.28);}
        #cu3-panel .action-btn.ide:hover{transform:translateY(-1px);filter:brightness(1.06);}
        #cu3-panel .action-btn.promo{background:linear-gradient(135deg,#f59e0b,#ec4899);box-shadow:0 4px 14px rgba(236,72,153,0.3);}
        #cu3-panel .action-btn.secondary{background:#131b35;border:1px solid rgba(148,163,184,0.25);color:#e2e8f0;}
        #cu3-panel .action-btn.secondary:hover{background:#1e294d;border-color:#38bdf8;}
        #cu3-panel .cb-row{display:flex;align-items:center;gap:8px;margin-bottom:7px;cursor:pointer;user-select:none;}
        #cu3-panel .cb-row input{cursor:pointer;accent-color:#38bdf8;}
        #cu3-panel .cb-row span{font-size:11px;color:#cbd5e1;}
        #cu3-panel .file-info{font-size:10px;color:#10b981;margin-top:4px;word-break:break-all;}
        #cu3-panel .cu-footer{padding:8px 10px;background:rgba(5,8,21,0.96);border-top:1px solid rgba(255,255,255,0.08);display:flex;gap:6px;flex-shrink:0;}
        #cu3-panel .cu-footer .action-btn{margin-top:0;padding:8px 6px;font-size:10.5px;}
        @media (max-width: 640px){#cu3-panel{top:auto!important;bottom:10px!important;right:10px!important;left:10px!important;width:auto!important;max-height:56vh!important;}}
        `;
        document.head.appendChild(s);
    }

    function makeElementDraggable(elmnt, dragHandle) {
        let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
        dragHandle.onpointerdown = (e) => {
            if (e.target.closest('button') || e.target.closest('input') || e.target.closest('select')) return;
            e.preventDefault();
            pos3 = e.clientX; pos4 = e.clientY;
            const rect = elmnt.getBoundingClientRect();
            elmnt.style.left = rect.left + 'px'; elmnt.style.top = rect.top + 'px';
            elmnt.style.right = 'auto'; elmnt.style.bottom = 'auto';
            document.onpointermove = (ev) => {
                ev.preventDefault();
                pos1 = pos3 - ev.clientX; pos2 = pos4 - ev.clientY;
                pos3 = ev.clientX; pos4 = ev.clientY;
                const r = elmnt.getBoundingClientRect();
                elmnt.style.top = Math.max(0, Math.min(window.innerHeight - r.height, elmnt.offsetTop - pos2)) + 'px';
                elmnt.style.left = Math.max(0, Math.min(window.innerWidth - r.width, elmnt.offsetLeft - pos1)) + 'px';
            };
            document.onpointerup = () => { document.onpointermove = null; document.onpointerup = null; };
        };
    }

    // ── Render Clean 5-Tab Interface ───────────────────────────────────────
    function renderTabPresets(l) {
        const isFR = window.currentLang === 'fr';
        return `
            <div class="sec">
                <div class="sec-t">${l.commercialPresetsTitle}</div>
                <div class="preset-grid">
                    <button type="button" class="preset-card" data-cpreset="billboard">
                        <strong>📢 ${isFR ? 'Billboard TV + QR' : 'Billboard TV + QR'}</strong>
                        <span>${isFR ? 'Slides pub plein écran + QR scannable' : 'Full-screen promo slides + QR CTA'}</span>
                    </button>
                    <button type="button" class="preset-card" data-cpreset="happy-hour">
                        <strong>🍽️ ${isFR ? 'Happy Hour Live' : 'Happy Hour Live'}</strong>
                        <span>${isFR ? 'Offres auto par heure + arc 3D' : 'Auto time-slot deals + 3D bezel arc'}</span>
                    </button>
                    <button type="button" class="preset-card" data-cpreset="social">
                        <strong>🔗 ${isFR ? '3D Link-in-Bio' : '3D Link-in-Bio'}</strong>
                        <span>${isFR ? '12 icônes réseaux cliquables' : '12 clickable social & WhatsApp icons'}</span>
                    </button>
                    <button type="button" class="preset-card" data-cpreset="countdown">
                        <strong>⏳ ${isFR ? 'Drop Countdown' : 'Drop Countdown'}</strong>
                        <span>${isFR ? 'Compte à rebours 48h + néon' : '48h product launch timer + neon'}</span>
                    </button>
                    <button type="button" class="preset-card" data-cpreset="luxury">
                        <strong>👑 ${isFR ? 'Montre Luxe 3D' : 'Luxury Brand 3D'}</strong>
                        <span>${isFR ? 'Or + Tourbillon + Phase Lune' : 'Gold Case + Tourbillon + Moon'}</span>
                    </button>
                    <button type="button" class="preset-card" data-cpreset="roi">
                        <strong>📊 ${isFR ? 'Pitch Agence ROI' : 'Agency ROI Pitch'}</strong>
                        <span>${isFR ? 'Heatmap ROI 3D par canal pub' : '3D ROI heatmap per ad channel'}</span>
                    </button>
                </div>
                <button type="button" class="action-btn promo" id="cu3-sync-brand-kit">${l.syncBrandBtn}</button>
            </div>
            <div class="sec">
                <div class="sec-t">${l.classicPresetsTitle}</div>
                <div style="display:flex;gap:5px;">
                    <button type="button" class="btn-choice ${themePreset === 'rolex_ocean' ? 'active' : ''}" data-tpreset="rolex_ocean" style="flex:1;">🌊 Rolex Ocean</button>
                    <button type="button" class="btn-choice ${themePreset === 'steampunk_oracle' ? 'active' : ''}" data-tpreset="steampunk_oracle" style="flex:1;">⚙️ Steampunk</button>
                    <button type="button" class="btn-choice ${themePreset === 'zen_liquid' ? 'active' : ''}" data-tpreset="zen_liquid" style="flex:1;">🟢 Zen Liquid</button>
                </div>
            </div>
            <div class="sec">
                <div class="sec-t">🖼️ ${l.uploadLabel}</div>
                <div style="font-size:9.5px;color:#64748b;margin-bottom:6px;">${l.uploadHint}</div>
                <input type="file" id="cu3-file-input" accept="image/png, image/jpeg, .dxf" class="input-text" style="cursor:pointer;" />
                <div class="file-info" id="cu3-file-info">${dxfFileName ? l.dxfLoaded + ' ' + dxfFileName : (customLogoStr ? l.imgLoaded : l.noFile)}</div>
                ${customLogoStr || dxfFileName ? `<button type="button" class="action-btn secondary" id="cu3-clear-media" style="padding:5px;font-size:10px;margin-top:6px;">✕ Clear Uploaded Media</button>` : ''}
            </div>
            <div class="sec" style="border:none;">
                <div style="font-size:10px;color:#94a3b8;line-height:1.45;">${l.clickHint}</div>
            </div>
        `;
    }

    function renderTabDesign(l) {
        const at = dialTexts[activeTextTab];
        return `
            <div class="sec">
                <div class="sec-t">${l.faceGroup}</div>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-watchcase" ${watchCase3D ? 'checked' : ''} /><span>${l.watchCase3dLabel}</span></label>
                <div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:8px;">
                    ${['circle', 'square', 'none', 'custom', 'silhouette'].map(sh => {
                        const lbl = { circle: l.shapeCircle, square: l.shapeSquare, none: l.shapeNone, custom: l.shapeCustom, silhouette: l.shapeSilhouette }[sh];
                        return `<button type="button" class="btn-choice ${faceShape === sh ? 'active' : ''}" id="cu3-shape-${sh}" style="flex:1 1 auto;">${lbl}</button>`;
                    }).join('')}
                </div>
                <div class="slider-row">
                    <span class="slider-label">${l.metalLabel}</span>
                    <select id="cu3-metal-style" class="input-text" style="width:130px;">
                        <option value="none" ${metalStyle === 'none' ? 'selected' : ''}>${l.metalNone}</option>
                        <option value="gold" ${metalStyle === 'gold' ? 'selected' : ''}>Gold</option>
                        <option value="brass" ${metalStyle === 'brass' ? 'selected' : ''}>Brass</option>
                        <option value="copper" ${metalStyle === 'copper' ? 'selected' : ''}>Copper</option>
                        <option value="steel" ${metalStyle === 'steel' ? 'selected' : ''}>Steel</option>
                    </select>
                </div>
                <div class="slider-row">
                    <span class="slider-label">${l.dialTextureLabel}</span>
                    <select id="cu3-dial-texture-preset" class="input-text" style="width:130px;">
                        <option value="none" ${dialTexturePreset === 'none' ? 'selected' : ''}>${l.textureNone}</option>
                        <option value="sunburst" ${dialTexturePreset === 'sunburst' ? 'selected' : ''}>${l.textureSunburst}</option>
                        <option value="carbon" ${dialTexturePreset === 'carbon' ? 'selected' : ''}>${l.textureCarbon}</option>
                        <option value="marble" ${dialTexturePreset === 'marble' ? 'selected' : ''}>${l.textureMarble}</option>
                        <option value="wood" ${dialTexturePreset === 'wood' ? 'selected' : ''}>${l.textureWood}</option>
                        <option value="sidef" ${dialTexturePreset === 'sidef' ? 'selected' : ''}>${l.textureSidef}</option>
                    </select>
                </div>
                <div class="slider-row" style="display:${faceShape !== 'none' ? 'flex' : 'none'};">
                    <span class="slider-label">${l.faceColorLabel}</span>
                    <input type="color" id="cu3-face-color" value="${faceColor}" style="width:40px;height:22px;border:none;background:none;cursor:pointer;" />
                </div>
                <div class="slider-row" style="display:${(faceShape === 'custom' || faceShape === 'silhouette') ? 'flex' : 'none'};">
                    <span class="slider-label">${l.modelColorLabel}</span>
                    <input type="color" id="cu3-model-color" value="${modelColor}" style="width:40px;height:22px;border:none;background:none;cursor:pointer;" />
                </div>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-glass" ${glassCover ? 'checked' : ''} /><span>${l.glassLabel}</span></label>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-glare-sweep" ${glareSweepEnabled ? 'checked' : ''} /><span>${l.glareSweepLabel}</span></label>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-parallax" ${parallaxEnabled ? 'checked' : ''} /><span>${l.parallaxLabel}</span></label>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-neon" ${neonBorderEnabled ? 'checked' : ''} /><span>${l.neonBorderLabel}</span></label>
                <div id="cu3-neon-color-row" class="slider-row" style="display:${neonBorderEnabled ? 'flex' : 'none'};margin-left:18px;">
                    <span class="slider-label">${l.neonBorderColorLabel}</span>
                    <input type="color" id="cu3-neon-color" value="${neonBorderColor}" style="width:34px;height:20px;border:none;background:none;" />
                </div>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-glow" ${glowEnabled ? 'checked' : ''} /><span>${l.glowLabel}</span></label>
                <div id="cu3-glow-color-row" class="slider-row" style="display:${glowEnabled ? 'flex' : 'none'};margin-left:18px;">
                    <span class="slider-label">${l.glowColorLabel}</span>
                    <input type="color" id="cu3-glow-color" value="${glowColor}" style="width:34px;height:20px;border:none;background:none;" />
                </div>
            </div>

            <div class="sec">
                <div class="sec-t">${l.markerGroup}</div>
                <div class="slider-row">
                    <span class="slider-label">${l.markerStyleLabel}</span>
                    <select id="cu3-marker-style" class="input-text" style="width:130px;">
                        <option value="none" ${markerStyle === 'none' ? 'selected' : ''}>${l.markerNone}</option>
                        <option value="lines" ${markerStyle === 'lines' ? 'selected' : ''}>${l.markerLines}</option>
                        <option value="dots" ${markerStyle === 'dots' ? 'selected' : ''}>${l.markerDots}</option>
                        <option value="roman" ${markerStyle === 'roman' ? 'selected' : ''}>${l.markerRoman}</option>
                        <option value="arabic" ${markerStyle === 'arabic' ? 'selected' : ''}>${l.markerArabic}</option>
                    </select>
                </div>
                <div class="slider-row"><span class="slider-label">${l.markerColorLabel}</span><input type="color" id="cu3-marker-color" value="${markerColor}" style="width:34px;height:20px;border:none;background:none;" /></div>
                <div class="slider-row"><span class="slider-label">${l.markerRadiusLabel}</span><input type="range" id="cu3-marker-radius" class="slider" min="12" max="35" step="0.5" value="${markerRadius}" /><span class="slider-val" id="cu3-marker-radius-val">${markerRadius}</span></div>
                <div class="slider-row"><span class="slider-label">${l.markerSizeLabel}</span><input type="range" id="cu3-marker-size" class="slider" min="0.3" max="2.5" step="0.1" value="${markerSize}" /><span class="slider-val" id="cu3-marker-size-val">${markerSize}</span></div>
            </div>

            <div class="sec">
                <div class="sec-t">${l.handsGroup}</div>
                <div class="slider-row">
                    <span class="slider-label">${l.styleLabel}</span>
                    <select id="cu3-hand-style" class="input-text" style="width:130px;">
                        <option value="modern" ${handStyle === 'modern' ? 'selected' : ''}>Modern Baton</option>
                        <option value="classic" ${handStyle === 'classic' ? 'selected' : ''}>Classic Spade</option>
                        <option value="diamond" ${handStyle === 'diamond' ? 'selected' : ''}>Diamond Tip</option>
                        <option value="neon" ${handStyle === 'neon' ? 'selected' : ''}>Neon Glow</option>
                        <option value="arrow" ${handStyle === 'arrow' ? 'selected' : ''}>Luxury Arrow</option>
                        <option value="none" ${handStyle === 'none' ? 'selected' : ''}>${l.handNone}</option>
                    </select>
                </div>
                <div class="slider-row"><span class="slider-label">${l.handHColorLabel}</span><input type="color" id="cu3-hand-h-color" value="${handHColor}" style="width:28px;height:20px;border:none;background:none;" /><input type="range" id="cu3-hand-h-len" class="slider" min="6" max="32" value="${handHLength}" style="width:76px;" /><span class="slider-val" id="cu3-hand-h-len-val">${handHLength}</span></div>
                <div class="slider-row"><span class="slider-label">${l.handMColorLabel}</span><input type="color" id="cu3-hand-m-color" value="${handMColor}" style="width:28px;height:20px;border:none;background:none;" /><input type="range" id="cu3-hand-m-len" class="slider" min="10" max="36" value="${handMLength}" style="width:76px;" /><span class="slider-val" id="cu3-hand-m-len-val">${handMLength}</span></div>
                <div class="slider-row"><span class="slider-label">${l.handSColorLabel}</span><input type="color" id="cu3-hand-s-color" value="${handSColor}" style="width:28px;height:20px;border:none;background:none;" /><input type="range" id="cu3-hand-s-len" class="slider" min="12" max="36" value="${handSLength}" style="width:76px;" /><span class="slider-val" id="cu3-hand-s-len-val">${handSLength}</span></div>
                <div class="slider-row"><span class="slider-label">${l.pivotXLabel}</span><input type="range" id="cu3-pivot-x" class="slider" min="-25" max="25" step="0.5" value="${pivotX}" /><span class="slider-val" id="cu3-pivot-x-val">${pivotX}</span></div>
                <div class="slider-row"><span class="slider-label">${l.pivotYLabel}</span><input type="range" id="cu3-pivot-y" class="slider" min="-25" max="25" step="0.5" value="${pivotY}" /><span class="slider-val" id="cu3-pivot-y-val">${pivotY}</span></div>
            </div>

            <div class="sec" style="border:none;">
                <div class="sec-t">${l.textGroup}</div>
                <div style="display:flex;gap:4px;margin-bottom:7px;">
                    <button type="button" class="btn-choice ${activeTextTab === 0 ? 'active' : ''}" id="cu3-text-tab-0" style="flex:1;">Text 1</button>
                    <button type="button" class="btn-choice ${activeTextTab === 1 ? 'active' : ''}" id="cu3-text-tab-1" style="flex:1;">Text 2</button>
                    <button type="button" class="btn-choice ${activeTextTab === 2 ? 'active' : ''}" id="cu3-text-tab-2" style="flex:1;">Text 3</button>
                </div>
                <input type="text" id="cu3-dial-text" class="input-text" placeholder="Brand or Tagline" value="${String(at.text || '').replace(/"/g, '&quot;')}" style="margin-bottom:6px;" />
                <div style="display:flex;gap:4px;margin-bottom:7px;">
                    <button type="button" class="btn-choice" id="cu3-preset-top" style="flex:1;font-size:9.5px;">${l.textPresetTop}</button>
                    <button type="button" class="btn-choice" id="cu3-preset-bottom" style="flex:1;font-size:9.5px;">${l.textPresetBottom}</button>
                    <button type="button" class="btn-choice" id="cu3-preset-center" style="flex:1;font-size:9.5px;">${l.textPresetCenter}</button>
                </div>
                <div class="slider-row"><span class="slider-label">${l.textColorLabel}</span><input type="color" id="cu3-dial-text-color" value="${at.color}" style="width:32px;height:20px;border:none;background:none;" /><select id="cu3-dial-text-font" class="input-text" style="width:120px;"><option value="Inter" ${at.font === 'Inter' ? 'selected' : ''}>Inter</option><option value="Montserrat" ${at.font === 'Montserrat' ? 'selected' : ''}>Montserrat</option><option value="Playfair Display" ${at.font === 'Playfair Display' ? 'selected' : ''}>Playfair</option><option value="JetBrains Mono" ${at.font === 'JetBrains Mono' ? 'selected' : ''}>Mono</option></select></div>
                <div class="slider-row"><span class="slider-label">${l.textSizeLabel}</span><input type="range" id="cu3-dial-text-size" class="slider" min="5" max="36" value="${at.size}" /><span class="slider-val" id="cu3-dial-text-size-val">${at.size}</span></div>
                <div class="slider-row"><span class="slider-label">${l.textXLabel}</span><input type="range" id="cu3-dial-text-x" class="slider" min="-28" max="28" step="0.5" value="${at.x}" /><span class="slider-val" id="cu3-dial-text-x-val">${at.x}</span></div>
                <div class="slider-row"><span class="slider-label">${l.textYLabel}</span><input type="range" id="cu3-dial-text-y" class="slider" min="-28" max="28" step="0.5" value="${at.y}" /><span class="slider-val" id="cu3-dial-text-y-val">${at.y}</span></div>
                <div class="slider-row"><span class="slider-label">${l.textPresetLabel}</span><select id="cu3-dial-text-preset" class="input-text" style="width:130px;"><option value="flat" ${at.preset === 'flat' ? 'selected' : ''}>Flat</option><option value="glow" ${at.preset === 'glow' ? 'selected' : ''}>Neon Glow</option><option value="metallic" ${at.preset === 'metallic' ? 'selected' : ''}>Metallic</option><option value="holographic" ${at.preset === 'holographic' ? 'selected' : ''}>HUD</option></select></div>
                <label class="cb-row"><input type="checkbox" id="cu3-dial-text-warp" ${at.warp ? 'checked' : ''} /><span>${l.textWarpLabel}</span></label>
                <div id="cu3-dial-text-warp-row" class="slider-row" style="display:${at.warp ? 'flex' : 'none'};margin-left:18px;"><span class="slider-label">${l.textWarpRadLabel}</span><input type="range" id="cu3-dial-text-warp-rad" class="slider" min="10" max="34" value="${at.warpRadius}" /><span class="slider-val" id="cu3-dial-text-warp-rad-val">${at.warpRadius}</span></div>
                <label class="cb-row"><input type="checkbox" id="cu3-dial-text-pulse" ${at.pulseWithTick ? 'checked' : ''} /><span>${l.textPulseLabel}</span></label>
            </div>
        `;
    }

    function renderTabPromo(l) {
        const hhSlot = happyHourSlots[happyHourEditIdx] || happyHourSlots[0];
        return `
            <div class="sec">
                <div class="sec-t">${l.billboardTitle}</div>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-billboard" ${billboardCampaignEnabled ? 'checked' : ''} /><span style="font-weight:700;color:#38bdf8;">${l.billboardEnable}</span></label>
                <div id="cu3-billboard-sec" style="display:${billboardCampaignEnabled ? 'block' : 'none'};margin-top:6px;">
                    <p style="font-size:10px;line-height:1.45;color:#94a3b8;margin:0 0 8px;">${l.billboardHint}</p>
                    <div style="display:flex;gap:5px;margin-bottom:8px;">
                        <button type="button" class="action-btn ${billboardVisualPreview ? 'promo' : 'primary'}" id="cu3-billboard-preview-btn" style="flex:1;margin:0;padding:7px 6px;font-size:10px;">${billboardVisualPreview ? l.billboardBackToClock : l.billboardPreview}</button>
                        <button type="button" class="action-btn secondary" id="cu3-billboard-test-loop" style="flex:1;margin:0;padding:7px 6px;font-size:10px;">${l.billboardTestLoop}</button>
                    </div>
                    <div class="slider-row"><span class="slider-label">${l.billboardClockDur}</span><input type="number" id="cu3-billboard-clock-dur" class="input-text" style="width:62px;" min="3" max="300" value="${billboardClockDuration}" /></div>
                    <div style="display:flex;gap:4px;margin-bottom:7px;">
                        <select id="cu3-billboard-slide-select" class="input-text" style="flex:1;"></select>
                        <button type="button" class="btn-choice" id="cu3-billboard-add-slide">+ Add</button>
                        <button type="button" class="btn-choice" id="cu3-billboard-del-slide" style="color:#fca5a5;">Del</button>
                    </div>
                    <div id="cu3-billboard-slide-editor" style="display:flex;flex-direction:column;gap:6px;">
                        <div class="slider-row"><span class="slider-label">Slide Duration (s):</span><input type="range" id="cu3-billboard-slide-dur" class="slider" min="2" max="30" /><span id="cu3-billboard-slide-dur-val" class="slider-val"></span></div>
                        <div class="slider-row"><span class="slider-label">Media Type:</span><select id="cu3-billboard-media-type" class="input-text" style="width:120px;"><option value="text-only">Text Only</option><option value="image">Image</option><option value="video">Video</option></select></div>
                        <div id="cu3-billboard-media-upload-row" style="display:none;gap:5px;align-items:center;">
                            <input type="file" id="cu3-billboard-media-file" style="display:none;" accept="image/*,video/*" />
                            <button type="button" class="btn-choice" id="cu3-billboard-pick-file" style="flex:1;">📁 Choose Media</button>
                            <span id="cu3-billboard-media-name" style="font-size:9px;color:#94a3b8;max-width:110px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"></span>
                        </div>
                        <div id="cu3-billboard-media-style-options" style="display:none;flex-direction:column;gap:4px;">
                            <div class="slider-row"><span class="slider-label">${l.billboardMediaFitLabel}</span><select id="cu3-billboard-media-fit" class="input-text" style="width:110px;"><option value="cover">Cover</option><option value="contain">Contain</option><option value="custom">Custom</option></select></div>
                            <div id="cu3-billboard-media-custom-row" style="display:none;flex-direction:column;gap:4px;">
                                <div class="slider-row"><span class="slider-label">${l.billboardMediaScaleLabel}</span><input type="range" id="cu3-billboard-media-scale" class="slider" min="20" max="250" /><span id="cu3-billboard-media-scale-val" class="slider-val">100%</span></div>
                                <div class="slider-row"><span class="slider-label">${l.billboardMediaXLabel}</span><input type="range" id="cu3-billboard-media-x" class="slider" min="0" max="100" /></div>
                                <div class="slider-row"><span class="slider-label">${l.billboardMediaYLabel}</span><input type="range" id="cu3-billboard-media-y" class="slider" min="0" max="100" /></div>
                            </div>
                        </div>
                        <input type="text" id="cu3-billboard-title" class="input-text" placeholder="Headline" />
                        <div class="slider-row"><span class="slider-label">Headline Color / Size</span><input type="color" id="cu3-billboard-title-color" style="width:28px;height:20px;border:none;background:none;" /><input type="range" id="cu3-billboard-title-size" class="slider" min="14" max="72" style="width:90px;" /></div>
                        <textarea id="cu3-billboard-desc" class="input-text" style="height:42px;resize:none;" placeholder="Offer description"></textarea>
                        <div class="slider-row"><span class="slider-label">Desc Color / Size</span><input type="color" id="cu3-billboard-desc-color" style="width:28px;height:20px;border:none;background:none;" /><input type="range" id="cu3-billboard-desc-size" class="slider" min="10" max="36" style="width:90px;" /></div>
                        <input type="text" id="cu3-billboard-cta-text" class="input-text" placeholder="CTA Button Label" />
                        <input type="text" id="cu3-billboard-cta-url" class="input-text" placeholder="https://your-offer-link.com" />
                        <div class="slider-row"><span class="slider-label">CTA Color</span><input type="color" id="cu3-billboard-cta-color" style="width:32px;height:20px;border:none;background:none;" /><select id="cu3-billboard-layout-style" class="input-text" style="width:125px;"><option value="glass-card">${l.billboardLayoutGlassCard}</option><option value="split-half">${l.billboardLayoutSplitHalf}</option><option value="minimal-banner">${l.billboardLayoutMinimalBanner}</option></select></div>
                        <label class="cb-row"><input type="checkbox" id="cu3-billboard-show-qr" /><span style="color:#fbbf24;font-weight:700;">${l.billboardShowQrLabel}</span></label>
                        <div class="slider-row"><span class="slider-label">BG</span><select id="cu3-billboard-bg-type" class="input-text" style="width:100px;"><option value="gradient">Gradient</option><option value="solid">Solid</option><option value="glass">Glass</option></select><input type="color" id="cu3-billboard-bg-color1" style="width:26px;height:20px;border:none;background:none;" /><input type="color" id="cu3-billboard-bg-color2" style="width:26px;height:20px;border:none;background:none;" /></div>
                    </div>
                </div>
            </div>

            <div class="sec">
                <div class="sec-t">${l.happyHourTitle}</div>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-happyhour" ${happyHourEnabled ? 'checked' : ''} /><span style="font-weight:700;color:#fbbf24;">${l.happyHourEnable}</span></label>
                <div id="cu3-happyhour-sec" style="display:${happyHourEnabled ? 'block' : 'none'};margin-top:6px;">
                    <div style="display:flex;gap:4px;margin-bottom:7px;">
                        ${happyHourSlots.map((sl, i) => `<button type="button" class="btn-choice ${happyHourEditIdx === i ? 'active' : ''}" data-hhslot="${i}" style="flex:1;font-size:9.5px;">${sl.startHour}h–${sl.endHour}h</button>`).join('')}
                    </div>
                    <div class="slider-row"><span class="slider-label">${l.happyHourStart}</span><input type="number" id="cu3-hh-start" class="input-text" style="width:54px;" min="0" max="23" value="${hhSlot.startHour}" /><span class="slider-label" style="text-align:right;">${l.happyHourEnd}</span><input type="number" id="cu3-hh-end" class="input-text" style="width:54px;" min="1" max="24" value="${hhSlot.endHour}" /></div>
                    <input type="text" id="cu3-hh-title" class="input-text" value="${String(hhSlot.title || '').replace(/"/g, '&quot;')}" placeholder="${l.happyHourOfferTitle}" style="margin-bottom:5px;" />
                    <input type="text" id="cu3-hh-promo" class="input-text" value="${String(hhSlot.promo || '').replace(/"/g, '&quot;')}" placeholder="${l.happyHourOfferPromo}" style="margin-bottom:5px;" />
                    <div class="slider-row"><input type="text" id="cu3-hh-url" class="input-text" value="${String(hhSlot.ctaUrl || '').replace(/"/g, '&quot;')}" placeholder="${l.happyHourOfferUrl}" style="flex:1;" /><input type="color" id="cu3-hh-color" value="${hhSlot.color || '#f59e0b'}" style="width:32px;height:22px;border:none;background:none;" /></div>
                </div>
            </div>

            <div class="sec">
                <div class="sec-t">🔗 Link-in-Bio, Hours & Booking</div>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-socialcontact" ${socialContactEnabled ? 'checked' : ''} /><span>${l.socialContactEnabledLabel}</span></label>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-businesshours" ${businessHoursRingEnabled ? 'checked' : ''} /><span>${l.businessHoursRingEnabledLabel}</span></label>
                <div id="cu3-businesshours-controls" style="display:${businessHoursRingEnabled ? 'block' : 'none'};margin:0 0 8px 18px;">
                    <div class="slider-row"><span class="slider-label">Open: <b id="cu3-bh-start-val">${businessHoursStart}</b>:00</span><input type="range" id="cu3-businesshours-start" class="slider" min="0" max="23" value="${businessHoursStart}" /></div>
                    <div class="slider-row"><span class="slider-label">Close: <b id="cu3-bh-end-val">${businessHoursEnd}</b>:00</span><input type="range" id="cu3-businesshours-end" class="slider" min="0" max="23" value="${businessHoursEnd}" /></div>
                </div>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-clocktobook" ${clockToBookEnabled ? 'checked' : ''} /><span>${l.clockToBookEnabledLabel}</span></label>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-navmenu" ${navigatorMenuEnabled ? 'checked' : ''} /><span>${l.navigatorMenuEnabledLabel}</span></label>
            </div>

            <div class="sec" id="cu3-hour-content-sec" style="display:none;border:none;">
                <div class="sec-t">${l.hourEditorTitle}</div>
                <div class="slider-row"><span class="slider-label">${l.hourSelectLabel}</span><select id="cu3-hour-editor-select" class="input-text" style="width:120px;"></select></div>
                <div id="cu3-hour-editor-fields" style="display:flex;flex-direction:column;gap:6px;"></div>
            </div>
        `;
    }

    function renderTabModules(l) {
        return `
            <div class="sec">
                <div class="sec-t">${l.chronoGroup}</div>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-chrono" ${chronoEnabled ? 'checked' : ''} /><span>${l.chronoEnabledLabel}</span></label>
                <div id="cu3-chrono-controls" style="display:${chronoEnabled ? 'block' : 'none'};margin:0 0 8px 18px;">
                    <div style="display:flex;gap:5px;margin-bottom:6px;">
                        <button type="button" id="cu3-chrono-start" class="btn-choice" style="flex:1;">${chronoRunning ? '⏸️ Pause' : '▶️ ' + l.chronoStart}</button>
                        <button type="button" id="cu3-chrono-reset" class="btn-choice">🔁 ${l.chronoReset}</button>
                    </div>
                    <div class="slider-row"><span class="slider-label">${l.chronoColorLabel}</span><input type="color" id="cu3-chrono-color" value="${chronoColor}" style="width:28px;height:18px;border:none;background:none;" /><span class="slider-label" style="text-align:right;">${l.chronoNeedleColorLabel}</span><input type="color" id="cu3-chrono-needle-color" value="${chronoNeedleColor}" style="width:28px;height:18px;border:none;background:none;" /></div>
                </div>
                <div class="slider-row">
                    <span class="slider-label">${l.subDialModeLabel}</span>
                    <select id="cu3-subdial-mode" class="input-text" style="width:132px;">
                        <option value="chrono" ${subDialMode === 'chrono' ? 'selected' : ''}>${l.subDialChrono}</option>
                        <option value="battery" ${subDialMode === 'battery' ? 'selected' : ''}>${l.subDialBattery}</option>
                        <option value="gmt" ${subDialMode === 'gmt' ? 'selected' : ''}>${l.subDialGMT}</option>
                        <option value="performance" ${subDialMode === 'performance' ? 'selected' : ''}>${l.subDialPerformance}</option>
                        <option value="countdown" ${subDialMode === 'countdown' ? 'selected' : ''}>${l.subDialCountdown}</option>
                    </select>
                </div>
                <div id="cu3-countdown-config" style="display:${subDialMode === 'countdown' ? 'block' : 'none'};margin:4px 0 6px;">
                    <span class="slider-label" style="display:block;margin-bottom:3px;">${l.countdownTargetLabel}</span>
                    <input type="datetime-local" id="cu3-countdown-target" class="input-text" value="${countdownTarget || ''}" />
                </div>
            </div>

            <div class="sec">
                <div class="sec-t">${l.horologyGroup}</div>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-gears" ${gearsEnabled ? 'checked' : ''} /><span>${l.gearsLabel}</span></label>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-tourbillon" ${tourbillonEnabled ? 'checked' : ''} /><span>${l.tourbillonLabel}</span></label>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-moonphase" ${moonPhaseEnabled ? 'checked' : ''} /><span>${l.moonPhaseLabel}</span></label>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-liquidneon" ${liquidNeonEnabled ? 'checked' : ''} /><span>${l.liquidNeonLabel}</span></label>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-steampipes" ${steamPipesEnabled ? 'checked' : ''} /><span>${l.steamPipesLabel}</span></label>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-holohud" ${holoHudEnabled ? 'checked' : ''} /><span>${l.holoHudLabel}</span></label>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-aiagent" ${aiAgentEnabled ? 'checked' : ''} /><span>${l.aiAgentEnabledLabel}</span></label>
            </div>

            <div class="sec">
                <div class="sec-t">${l.dataDialsGroup}</div>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-campaignroi" ${campaignRoiEnabled ? 'checked' : ''} /><span>${l.campaignRoiEnabledLabel}</span></label>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-brandcarousel" ${brandCarouselEnabled ? 'checked' : ''} /><span>${l.brandCarouselEnabledLabel}</span></label>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-sentimentradar" ${sentimentRadarEnabled ? 'checked' : ''} /><span>${l.sentimentRadarEnabledLabel}</span></label>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-kpidashboard" ${kpiDashboardEnabled ? 'checked' : ''} /><span>${l.kpiDashboardEnabledLabel}</span></label>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-securityradar" ${securityRadarEnabled ? 'checked' : ''} /><span>${l.securityRadarEnabledLabel}</span></label>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-futureroadmap" ${futureRoadmapEnabled ? 'checked' : ''} /><span>${l.futureRoadmapEnabledLabel}</span></label>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-financialticker" ${financialTickerEnabled ? 'checked' : ''} /><span>${l.financialTickerEnabledLabel}</span></label>
                <div id="cu3-financial-controls" style="display:${financialTickerEnabled ? 'flex' : 'none'};gap:6px;margin:0 0 8px 18px;">
                    <select id="cu3-financial-asset" class="input-text" style="flex:1;"><option value="BTC" ${financialAsset === 'BTC' ? 'selected' : ''}>Bitcoin (BTC)</option><option value="ETH" ${financialAsset === 'ETH' ? 'selected' : ''}>Ethereum (ETH)</option><option value="SOL" ${financialAsset === 'SOL' ? 'selected' : ''}>Solana (SOL)</option><option value="MOCK" ${financialAsset === 'MOCK' ? 'selected' : ''}>Stock / Mock</option></select>
                    <select id="cu3-financial-currency" class="input-text" style="width:76px;"><option value="USD" ${financialCurrency === 'USD' ? 'selected' : ''}>USD</option><option value="EUR" ${financialCurrency === 'EUR' ? 'selected' : ''}>EUR</option></select>
                </div>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-weatherdial" ${weatherDialEnabled ? 'checked' : ''} /><span>${l.weatherDialEnabledLabel}</span></label>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-celestialtracker" ${celestialTrackerEnabled ? 'checked' : ''} /><span>${l.celestialTrackerEnabledLabel}</span></label>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-astrologicalbiorhythm" ${astrologicalBiorhythmEnabled ? 'checked' : ''} /><span>${l.astrologicalBiorhythmEnabledLabel}</span></label>
                <div id="cu3-astrological-controls" style="display:${astrologicalBiorhythmEnabled ? 'flex' : 'none'};margin:0 0 7px 18px;gap:6px;align-items:center;"><span class="slider-label">${l.birthdateInputLabel}</span><input type="date" id="cu3-birthdate-input" class="input-text" value="${birthdateInput}" style="width:130px;" /></div>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-worldglobe" ${worldGlobeEnabled ? 'checked' : ''} /><span>${l.worldGlobeEnabledLabel}</span></label>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-retroarcade" ${retroArcadeEnabled ? 'checked' : ''} /><span>${l.retroArcadeEnabledLabel}</span></label>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-teammembers" ${teamMembersEnabled ? 'checked' : ''} /><span>${l.teamMembersEnabledLabel}</span></label>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-historytimeline" ${historyTimelineEnabled ? 'checked' : ''} /><span>${l.historyTimelineEnabledLabel}</span></label>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-teampresence" ${teamPresenceRingEnabled ? 'checked' : ''} /><span>${l.teamPresenceRingEnabledLabel}</span></label>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-audiovisualizer" ${audioVisualizerEnabled ? 'checked' : ''} /><span>${l.audioVisualizerEnabledLabel}</span></label>
            </div>

            <div class="sec">
                <div class="sec-t">${l.envGroup}</div>
                <div class="slider-row"><span class="slider-label">${l.weatherOverlayLabel}</span><select id="cu3-weather-overlay" class="input-text" style="width:120px;"><option value="none" ${weatherOverlay === 'none' ? 'selected' : ''}>${l.weatherNone}</option><option value="rain" ${weatherOverlay === 'rain' ? 'selected' : ''}>${l.weatherRain}</option><option value="snow" ${weatherOverlay === 'snow' ? 'selected' : ''}>${l.weatherSnow}</option><option value="mist" ${weatherOverlay === 'mist' ? 'selected' : ''}>${l.weatherMist}</option></select></div>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-weathersync" ${weatherWeatherSyncEnabled ? 'checked' : ''} /><span>${l.weatherWeatherSyncEnabledLabel}</span></label>
                <label class="cb-row"><input type="checkbox" id="cu3-dynamic-time-color" ${dynamicTimeColor ? 'checked' : ''} /><span>${l.dynamicTimeColorLabel}</span></label>
                <label class="cb-row"><input type="checkbox" id="cu3-audio-reactive" ${audioReactive ? 'checked' : ''} /><span>${l.audioReactiveLabel}</span></label>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-timetravel" ${timeTravelEnabled ? 'checked' : ''} /><span>${l.timeTravelLabel}</span></label>
                <label class="cb-row" style="display:${timeTravelEnabled ? 'flex' : 'none'};margin-left:18px;"><input type="checkbox" id="cu3-opt-timetravel-autoreturn" ${timeTravelAutoReturn ? 'checked' : ''} /><span>${l.timeTravelAutoReturnLabel}</span></label>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-cursormagnetism" ${cursorMagnetismEnabled ? 'checked' : ''} /><span>${l.cursorMagnetismLabel}</span></label>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-bluelight" ${blueLightFilterEnabled ? 'checked' : ''} /><span>${l.blueLightFilterEnabledLabel}</span></label>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-analytics" ${analyticsDisplayEnabled ? 'checked' : ''} /><span>${l.analyticsDisplayEnabledLabel}</span></label>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-pomodoro" ${pomodoroTimerEnabled ? 'checked' : ''} /><span>${l.pomodoroTimerEnabledLabel}</span></label>
                <div id="cu3-pomodoro-controls" style="display:${pomodoroTimerEnabled ? 'flex' : 'none'};gap:6px;align-items:center;margin:0 0 8px 18px;">
                    <input type="number" id="cu3-pomodoro-dur" class="input-text" min="1" max="120" value="${pomodoroDuration}" style="width:52px;" />
                    <button type="button" class="btn-choice active" id="cu3-pomodoro-btn-start" style="flex:1;">${pomodoroRunning ? l.pomodoroStopBtn : l.pomodoroStartBtn}</button>
                    <span id="cu3-pomodoro-time-display" style="font-family:monospace;font-size:11px;color:#fb7185;min-width:38px;text-align:right;"></span>
                </div>
            </div>

            <div class="sec" style="border:none;">
                <div class="sec-t">${l.audioGroup}</div>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-sound" ${soundEnabled ? 'checked' : ''} /><span>${l.soundLabel}</span></label>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-ambienttick" ${ambientTickEnabled ? 'checked' : ''} /><span>${l.ambientTickLabel}</span></label>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-hourlychime" ${hourlyChimeEnabled ? 'checked' : ''} /><span>${l.hourlyChimeLabel}</span></label>
                <button type="button" class="btn-choice" id="cu3-chime-test" style="margin-bottom:8px;">${l.testChimeLabel}</button>

                <div style="display:flex;align-items:center;gap:6px;margin-bottom:8px;">
                    <input type="checkbox" id="cu3-alarm-enabled" ${alarmEnabled ? 'checked' : ''} />
                    <input type="time" class="input-text" id="cu3-alarm-time" value="${alarmTime}" style="width:94px;" />
                    <button type="button" class="btn-choice" id="cu3-alarm-test" style="flex:1;">${alarmInterval ? l.alarmStop : l.alarmTest}</button>
                </div>

                <label class="cb-row"><input type="checkbox" id="cu3-opt-radio" ${radioEnabled ? 'checked' : ''} /><span style="font-weight:700;color:#22d3ee;">${l.radioLabel}</span></label>
                <div id="cu3-radio-controls" style="display:${radioEnabled ? 'block' : 'none'};margin:0 0 8px 14px;padding:7px;background:rgba(6,182,212,0.08);border-radius:8px;">
                    <div class="slider-row"><span class="slider-label">${l.radioFreqLabel}</span><input type="range" id="cu3-radio-freq" class="slider" min="87.5" max="108.0" step="0.1" value="${radioFrequency}" /><span class="slider-val" id="cu3-radio-freq-val">${radioFrequency.toFixed(1)}</span></div>
                    <div style="display:flex;flex-wrap:wrap;gap:3px;margin-bottom:6px;">
                        ${radioStations.map(st => `<button type="button" class="btn-choice ${Math.abs(radioFrequency - st.freq) < 0.15 ? 'active' : ''}" data-rfreq="${st.freq}" style="font-size:9px;padding:3px 5px;">${st.name}</button>`).join('')}
                    </div>
                    <div class="slider-row"><span class="slider-label">${l.radioVolLabel}</span><input type="range" id="cu3-radio-vol" class="slider" min="0" max="1" step="0.05" value="${radioVolume}" /><span class="slider-val" id="cu3-radio-vol-val">${Math.round(radioVolume * 100)}%</span></div>
                </div>

                <label class="cb-row"><input type="checkbox" id="cu3-opt-soundscape" ${soundscapeMixerEnabled ? 'checked' : ''} /><span>${l.soundscapeMixerEnabledLabel}</span></label>
                <div id="cu3-soundscape-controls" style="display:${soundscapeMixerEnabled ? 'block' : 'none'};margin-left:14px;">
                    <div class="slider-row"><span class="slider-label">${l.soundscapeRainLabel}</span><input type="range" id="cu3-soundscape-rain" class="slider" min="0" max="100" value="${soundscapeRainVol}" /><span class="slider-val" id="cu3-soundscape-rain-val">${soundscapeRainVol}%</span></div>
                    <div class="slider-row"><span class="slider-label">${l.soundscapeWindLabel}</span><input type="range" id="cu3-soundscape-wind" class="slider" min="0" max="100" value="${soundscapeWindVol}" /><span class="slider-val" id="cu3-soundscape-wind-val">${soundscapeWindVol}%</span></div>
                    <div class="slider-row"><span class="slider-label">${l.soundscapeBinauralLabel}</span><input type="range" id="cu3-soundscape-binaural" class="slider" min="0" max="100" value="${soundscapeBinauralVol}" /><span class="slider-val" id="cu3-soundscape-binaural-val">${soundscapeBinauralVol}%</span></div>
                </div>
            </div>
        `;
    }

    function renderTabExport(l) {
        return `
            <div class="sec">
                <div class="sec-t">${l.exportGroup}</div>
                <label class="cb-row"><input type="checkbox" id="cu3-opt-exportwhitelabel" ${exportWhiteLabel ? 'checked' : ''} /><span>${l.exportWhiteLabelLabel}</span></label>
                <button type="button" class="action-btn primary" id="cu3-btn-compile">${l.fuseBtn}</button>
                <button type="button" class="action-btn ide" id="cu3-btn-edit-ide">${l.editIdeBtn}</button>
                <button type="button" class="action-btn secondary" id="cu3-btn-download-html">${l.downloadHtmlBtn}</button>
            </div>
            <div class="sec" style="border:none;">
                <div class="sec-t">${l.videoGroup}</div>
                <div class="slider-row">
                    <span class="slider-label">${l.videoFormatLabel}</span>
                    <select id="cu3-video-ratio" class="input-text" style="width:140px;">
                        <option value="9:16">9:16 Reels / TikTok</option>
                        <option value="16:9">16:9 TV / YouTube</option>
                    </select>
                </div>
                <button type="button" class="action-btn promo" id="cu3-btn-record-video">${isRecordingPromo ? l.recordingBtn : l.recordVideoBtn}</button>
            </div>
        `;
    }

    function renderPanel() {
        if (!panel) {
            panel = document.createElement('div');
            panel.id = 'cu3-panel';
            document.body.appendChild(panel);
        }
        injectCSS();
        const l = L();
        const tabHtml = activePanelTab === 'presets' ? renderTabPresets(l)
            : activePanelTab === 'design' ? renderTabDesign(l)
            : activePanelTab === 'promo' ? renderTabPromo(l)
            : activePanelTab === 'modules' ? renderTabModules(l)
            : renderTabExport(l);

        panel.innerHTML = `
            <div class="hdr">
                <span class="hdr-title">${l.title}</span>
                <button type="button" class="x" title="Close">✕</button>
            </div>
            <div class="cu-tabs">
                <button type="button" class="cu-tab ${activePanelTab === 'presets' ? 'active' : ''}" data-cutab="presets">${l.tabPresets}</button>
                <button type="button" class="cu-tab ${activePanelTab === 'design' ? 'active' : ''}" data-cutab="design">${l.tabDesign}</button>
                <button type="button" class="cu-tab ${activePanelTab === 'promo' ? 'active' : ''}" data-cutab="promo">${l.tabPromo}</button>
                <button type="button" class="cu-tab ${activePanelTab === 'modules' ? 'active' : ''}" data-cutab="modules">${l.tabModules}</button>
                <button type="button" class="cu-tab ${activePanelTab === 'export' ? 'active' : ''}" data-cutab="export">${l.tabExport}</button>
            </div>
            <div class="cu-body">${tabHtml}</div>
            <div class="cu-footer">
                <button type="button" class="action-btn primary" id="cu3-btn-fuse" style="flex:1;">⚡ Export</button>
                <button type="button" class="action-btn ide" id="cu3-footer-ide" style="flex:1.15;">💻 Edit in IDE</button>
            </div>
        `;

        if (activePanelTab === 'promo') {
            updateBillboardEditorUI();
            updateHourEditorUI();
        }
        setupPanelEvents();
    }

    function updateHourEditorUI() {
        const sec = document.getElementById('cu3-hour-content-sec');
        if (!sec) return;
        let mode = '', hours = [];
        if (socialContactEnabled) { mode = 'social'; hours = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]; }
        else if (campaignRoiEnabled) { mode = 'roi'; hours = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]; }
        else if (brandCarouselEnabled) { mode = 'brand'; hours = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]; }
        else if (teamMembersEnabled) { mode = 'team'; hours = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]; }
        if (!mode) { sec.style.display = 'none'; return; }
        sec.style.display = 'block';
        const sel = document.getElementById('cu3-hour-editor-select');
        if (!sel) return;
        const prev = sel.value;
        sel.innerHTML = hours.map(h => `<option value="${h}">Hour ${h}</option>`).join('');
        sel.value = (prev && hours.includes(parseInt(prev, 10))) ? prev : hours[0];
        renderHourFields(mode, parseInt(sel.value, 10));
        sel.onchange = () => renderHourFields(mode, parseInt(sel.value, 10));
    }

    function renderHourFields(mode, hour) {
        const container = document.getElementById('cu3-hour-editor-fields');
        if (!container) return;
        if (mode === 'social') {
            const TYPES = ['website', 'phone', 'telegram', 'facebook', 'youtube', 'whatsapp', 'instagram', 'linkedin', 'x', 'tiktok', 'pinterest', 'email'];
            const d = socialContactHours.find(x => x.hour === hour) || socialContactHours[0];
            container.innerHTML = `
                <select id="cu3-he-social-type" class="input-text">${TYPES.map(t => `<option value="${t}" ${d.type === t ? 'selected' : ''}>${t.toUpperCase()}</option>`).join('')}</select>
                <input type="text" id="cu3-he-social-label" class="input-text" value="${String(d.label || '').replace(/"/g, '&quot;')}" placeholder="Label" />
                <input type="text" id="cu3-he-social-value" class="input-text" value="${String(d.value || '').replace(/"/g, '&quot;')}" placeholder="Username / Value" />
                <input type="text" id="cu3-he-social-url" class="input-text" value="${String(d.url || '').replace(/"/g, '&quot;')}" placeholder="https://..." />
            `;
            const save = () => {
                d.type = document.getElementById('cu3-he-social-type').value;
                d.label = document.getElementById('cu3-he-social-label').value;
                d.value = document.getElementById('cu3-he-social-value').value;
                d.url = document.getElementById('cu3-he-social-url').value;
                build3DClockwork(); syncProModel();
            };
            ['cu3-he-social-type', 'cu3-he-social-label', 'cu3-he-social-value', 'cu3-he-social-url'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.oninput = el.onchange = save;
            });
        }
    }

    function updateBillboardEditorUI() {
        const sec = document.getElementById('cu3-billboard-sec');
        if (!sec) return;
        if (!billboardCampaignEnabled) {
            sec.style.display = 'none';
            window._billboardForcePreviewIdx = null;
            window._billboardPreviewActive = false;
            return;
        }
        sec.style.display = 'block';
        window._billboardPreviewActive = billboardVisualPreview;
        const sel = document.getElementById('cu3-billboard-slide-select');
        if (sel) {
            sel.innerHTML = billboardSlides.map((s, i) => `<option value="${i}">Slide ${i + 1}: ${(s.title || 'Untitled').slice(0, 18)}</option>`).join('');
            billboardActiveEditIndex = Math.min(billboardActiveEditIndex, billboardSlides.length - 1);
            sel.value = billboardActiveEditIndex;
        }
        window._billboardForcePreviewIdx = billboardActiveEditIndex;
        const sl = billboardSlides[billboardActiveEditIndex];
        if (!sl) return;
        const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
        setVal('cu3-billboard-slide-dur', sl.duration || 7);
        const dv = document.getElementById('cu3-billboard-slide-dur-val'); if (dv) dv.textContent = (sl.duration || 7) + 's';
        setVal('cu3-billboard-media-type', sl.mediaType || 'text-only');
        const mn = document.getElementById('cu3-billboard-media-name'); if (mn) mn.textContent = sl.mediaName || 'None';
        setVal('cu3-billboard-title', sl.title || '');
        setVal('cu3-billboard-title-color', sl.titleColor || '#38bdf8');
        setVal('cu3-billboard-title-size', sl.titleSize || 32);
        setVal('cu3-billboard-desc', sl.desc || '');
        setVal('cu3-billboard-desc-color', sl.descColor || '#e2e8f0');
        setVal('cu3-billboard-desc-size', sl.descSize || 16);
        setVal('cu3-billboard-cta-text', sl.ctaText || '');
        setVal('cu3-billboard-cta-url', sl.ctaUrl || '');
        setVal('cu3-billboard-cta-color', sl.ctaColor || '#0ea5e9');
        setVal('cu3-billboard-layout-style', sl.layoutStyle || 'glass-card');
        const qr = document.getElementById('cu3-billboard-show-qr'); if (qr) qr.checked = !!sl.showQr;
        setVal('cu3-billboard-bg-type', sl.bgType || 'gradient');
        setVal('cu3-billboard-bg-color1', sl.bgColor1 || '#090d1a');
        setVal('cu3-billboard-bg-color2', sl.bgColor2 || '#1e1b4b');
        const hasMedia = sl.mediaType === 'image' || sl.mediaType === 'video';
        const uRow = document.getElementById('cu3-billboard-media-upload-row'); if (uRow) uRow.style.display = hasMedia ? 'flex' : 'none';
        const sRow = document.getElementById('cu3-billboard-media-style-options'); if (sRow) sRow.style.display = hasMedia ? 'flex' : 'none';
        setVal('cu3-billboard-media-fit', sl.mediaFit || 'cover');
        setVal('cu3-billboard-media-scale', sl.mediaScale || 100);
        const scv = document.getElementById('cu3-billboard-media-scale-val'); if (scv) scv.textContent = (sl.mediaScale || 100) + '%';
        setVal('cu3-billboard-media-x', sl.mediaX !== undefined ? sl.mediaX : 50);
        setVal('cu3-billboard-media-y', sl.mediaY !== undefined ? sl.mediaY : 50);
        const cRow = document.getElementById('cu3-billboard-media-custom-row'); if (cRow) cRow.style.display = (sl.mediaFit === 'custom') ? 'flex' : 'none';
    }

    function setupPanelEvents() {
        const l = L();
        const closeBtn = panel.querySelector('.x');
        if (closeBtn) closeBtn.onclick = () => {
            setBillboardPreviewState(false, false);
            isOpen = false;
            panel.style.display = 'none';
            stopAlarm();
        };

        // Tab Switcher
        panel.querySelectorAll('.cu-tab').forEach(btn => {
            btn.onclick = () => { activePanelTab = btn.dataset.cutab; renderPanel(); };
        });

        // Footer quick actions (always visible)
        const fuseBtn = document.getElementById('cu3-btn-fuse');
        if (fuseBtn) fuseBtn.onclick = () => {
            compileStandaloneHTML(false);
            if (window.toast) window.toast(l.successFused);
        };
        const footerIde = document.getElementById('cu3-footer-ide');
        if (footerIde) footerIde.onclick = editInStudioIDE;

        // Preset cards
        panel.querySelectorAll('[data-cpreset]').forEach(btn => {
            btn.onclick = () => applyCommercialPreset(btn.dataset.cpreset);
        });
        panel.querySelectorAll('[data-tpreset]').forEach(btn => {
            btn.onclick = () => applyThemePreset(btn.dataset.tpreset);
        });
        const syncKitBtn = document.getElementById('cu3-sync-brand-kit');
        if (syncKitBtn) syncKitBtn.onclick = syncBrandKit;

        const clearMediaBtn = document.getElementById('cu3-clear-media');
        if (clearMediaBtn) clearMediaBtn.onclick = () => {
            customLogoStr = null; customOutlinePoints = null; customSilhouettePoints = null;
            dxfDataStr = null; dxfTextStr = null; dxfFileName = '';
            build3DClockwork(); syncProModel(); renderPanel();
        };

        // File upload
        const fileInput = document.getElementById('cu3-file-input');
        if (fileInput) {
            fileInput.onchange = (e) => {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                if (file.name.toLowerCase().endsWith('.dxf')) {
                    dxfFileName = file.name;
                    reader.onload = (ev) => {
                        dxfTextStr = ev.target.result;
                        dxfDataStr = btoa(unescape(encodeURIComponent(dxfTextStr)));
                        customLogoStr = null; modelColor = '#06b6d4';
                        build3DClockwork(); syncProModel(); renderPanel();
                    };
                    reader.readAsText(file);
                } else {
                    dxfFileName = ''; dxfDataStr = null; dxfTextStr = null;
                    reader.onload = (ev) => {
                        customLogoStr = ev.target.result; modelColor = '#ffffff';
                        analyzeImageOutline(customLogoStr, (hull, sil) => {
                            customOutlinePoints = hull; customSilhouettePoints = sil;
                            build3DClockwork(); syncProModel(); renderPanel();
                        });
                    };
                    reader.readAsDataURL(file);
                }
            };
        }

        // Helper binders
        const bindCheck = (id, fn, rebuild = true) => {
            const el = document.getElementById(id);
            if (el) el.onchange = (e) => { fn(e.target.checked); if (rebuild) build3DClockwork(); syncProModel(); };
        };
        const bindSel = (id, fn, rebuild = true) => {
            const el = document.getElementById(id);
            if (el) el.onchange = (e) => { fn(e.target.value); if (rebuild) build3DClockwork(); syncProModel(); };
        };
        const bindSlider = (id, valId, fn, suffix = '') => {
            const el = document.getElementById(id);
            if (el) el.oninput = (e) => {
                const v = parseFloat(e.target.value);
                const ve = valId ? document.getElementById(valId) : null;
                if (ve) ve.textContent = v + suffix;
                fn(v); build3DClockwork(); syncProModel();
            };
        };
        const bindColor = (id, fn) => {
            const el = document.getElementById(id);
            if (el) el.oninput = (e) => { fn(e.target.value); build3DClockwork(); syncProModel(); };
        };

        // Design tab bindings
        bindCheck('cu3-opt-watchcase', v => watchCase3D = v);
        ['circle', 'square', 'none', 'custom', 'silhouette'].forEach(sh => {
            const b = document.getElementById('cu3-shape-' + sh);
            if (b) b.onclick = () => { faceShape = sh; build3DClockwork(); syncProModel(); renderPanel(); };
        });
        bindSel('cu3-metal-style', v => metalStyle = v);
        bindSel('cu3-dial-texture-preset', v => dialTexturePreset = v);
        bindColor('cu3-face-color', v => faceColor = v);
        bindColor('cu3-model-color', v => modelColor = v);
        bindCheck('cu3-opt-glass', v => glassCover = v);
        bindCheck('cu3-opt-glare-sweep', v => glareSweepEnabled = v);
        bindCheck('cu3-opt-parallax', v => parallaxEnabled = v);
        bindCheck('cu3-opt-neon', v => { neonBorderEnabled = v; const r = document.getElementById('cu3-neon-color-row'); if (r) r.style.display = v ? 'flex' : 'none'; });
        bindColor('cu3-neon-color', v => neonBorderColor = v);
        bindCheck('cu3-opt-glow', v => { glowEnabled = v; const r = document.getElementById('cu3-glow-color-row'); if (r) r.style.display = v ? 'flex' : 'none'; });
        bindColor('cu3-glow-color', v => glowColor = v);
        bindSel('cu3-marker-style', v => markerStyle = v);
        bindColor('cu3-marker-color', v => markerColor = v);
        bindSlider('cu3-marker-radius', 'cu3-marker-radius-val', v => markerRadius = v);
        bindSlider('cu3-marker-size', 'cu3-marker-size-val', v => markerSize = v);
        bindSel('cu3-hand-style', v => handStyle = v);
        bindColor('cu3-hand-h-color', v => handHColor = v);
        bindSlider('cu3-hand-h-len', 'cu3-hand-h-len-val', v => handHLength = v);
        bindColor('cu3-hand-m-color', v => handMColor = v);
        bindSlider('cu3-hand-m-len', 'cu3-hand-m-len-val', v => handMLength = v);
        bindColor('cu3-hand-s-color', v => handSColor = v);
        bindSlider('cu3-hand-s-len', 'cu3-hand-s-len-val', v => handSLength = v);
        bindSlider('cu3-pivot-x', 'cu3-pivot-x-val', v => pivotX = v);
        bindSlider('cu3-pivot-y', 'cu3-pivot-y-val', v => pivotY = v);

        // Text slots
        [0, 1, 2].forEach(i => {
            const b = document.getElementById('cu3-text-tab-' + i);
            if (b) b.onclick = () => { activeTextTab = i; renderPanel(); };
        });
        const ti = document.getElementById('cu3-dial-text');
        if (ti) ti.oninput = (e) => { dialTexts[activeTextTab].text = e.target.value; build3DClockwork(); syncProModel(); };
        const ptTop = document.getElementById('cu3-preset-top');
        if (ptTop) ptTop.onclick = () => { Object.assign(dialTexts[activeTextTab], { x: 0, y: 0, rotation: 0, warp: true, warpRadius: 22 }); build3DClockwork(); syncProModel(); renderPanel(); };
        const ptBot = document.getElementById('cu3-preset-bottom');
        if (ptBot) ptBot.onclick = () => { Object.assign(dialTexts[activeTextTab], { x: 0, y: 0, rotation: 180, warp: true, warpRadius: 22 }); build3DClockwork(); syncProModel(); renderPanel(); };
        const ptCtr = document.getElementById('cu3-preset-center');
        if (ptCtr) ptCtr.onclick = () => { Object.assign(dialTexts[activeTextTab], { x: 0, y: 0, rotation: 0, warp: false }); build3DClockwork(); syncProModel(); renderPanel(); };
        bindColor('cu3-dial-text-color', v => dialTexts[activeTextTab].color = v);
        bindSel('cu3-dial-text-font', v => dialTexts[activeTextTab].font = v);
        bindSlider('cu3-dial-text-size', 'cu3-dial-text-size-val', v => dialTexts[activeTextTab].size = v);
        bindSlider('cu3-dial-text-x', 'cu3-dial-text-x-val', v => dialTexts[activeTextTab].x = v);
        bindSlider('cu3-dial-text-y', 'cu3-dial-text-y-val', v => dialTexts[activeTextTab].y = v);
        bindSel('cu3-dial-text-preset', v => dialTexts[activeTextTab].preset = v);
        bindCheck('cu3-dial-text-warp', v => { dialTexts[activeTextTab].warp = v; const r = document.getElementById('cu3-dial-text-warp-row'); if (r) r.style.display = v ? 'flex' : 'none'; });
        bindSlider('cu3-dial-text-warp-rad', 'cu3-dial-text-warp-rad-val', v => dialTexts[activeTextTab].warpRadius = v);
        bindCheck('cu3-dial-text-pulse', v => dialTexts[activeTextTab].pulseWithTick = v);

        // Promo Tab bindings (Billboard + Happy Hour + Social + Business Hours)
        const optBillboard = document.getElementById('cu3-opt-billboard');
        if (optBillboard) optBillboard.onchange = (e) => {
            const on = e.target.checked;
            if (on) resetAllExclusiveDials();
            billboardCampaignEnabled = on;
            billboardVisualPreview = false;
            window._billboardPreviewActive = false;
            window._billboardForcePreviewIdx = on ? billboardActiveEditIndex : null;
            build3DClockwork(); syncProModel(); renderPanel();
        };
        const btnPreviewBb = document.getElementById('cu3-billboard-preview-btn');
        if (btnPreviewBb) btnPreviewBb.onclick = () => setBillboardPreviewState(!billboardVisualPreview, true);
        const btnTestLoopBb = document.getElementById('cu3-billboard-test-loop');
        if (btnTestLoopBb) btnTestLoopBb.onclick = runBillboardTestLoop;
        const inClkDur = document.getElementById('cu3-billboard-clock-dur');
        if (inClkDur) inClkDur.oninput = (e) => { billboardClockDuration = parseInt(e.target.value, 10) || 12; syncProModel(); };
        const selSlide = document.getElementById('cu3-billboard-slide-select');
        if (selSlide) selSlide.onchange = (e) => { billboardActiveEditIndex = parseInt(e.target.value, 10) || 0; updateBillboardEditorUI(); };
        const addSlide = document.getElementById('cu3-billboard-add-slide');
        if (addSlide) addSlide.onclick = () => {
            billboardSlides.push({
                mediaType: 'text-only', mediaData: null, mediaName: '', title: 'LIMITED OFFER', titleColor: '#38bdf8', titleSize: 32, titleX: 50, titleY: 28,
                desc: 'Add your promo offer details here.', descColor: '#e2e8f0', descSize: 16, descX: 50, descY: 44,
                ctaText: 'Learn More →', ctaUrl: 'https://ia-codestudio.com', ctaColor: '#0ea5e9',
                bgType: 'gradient', bgColor1: '#090d1a', bgColor2: '#1e1b4b', duration: 7, showQr: true,
                layoutStyle: 'glass-card', mediaFit: 'cover', mediaScale: 100, mediaX: 50, mediaY: 50
            });
            billboardActiveEditIndex = billboardSlides.length - 1;
            updateBillboardEditorUI(); syncProModel();
        };
        const delSlide = document.getElementById('cu3-billboard-del-slide');
        if (delSlide) delSlide.onclick = () => {
            if (billboardSlides.length <= 1) return;
            billboardSlides.splice(billboardActiveEditIndex, 1);
            billboardActiveEditIndex = Math.max(0, billboardActiveEditIndex - 1);
            updateBillboardEditorUI(); syncProModel();
        };
        const pickFile = document.getElementById('cu3-billboard-pick-file');
        const mediaFile = document.getElementById('cu3-billboard-media-file');
        if (pickFile && mediaFile) {
            pickFile.onclick = () => mediaFile.click();
            mediaFile.onchange = (e) => {
                const f = e.target.files[0]; if (!f) return;
                const sl = billboardSlides[billboardActiveEditIndex]; if (!sl) return;
                sl.mediaName = f.name;
                const rd = new FileReader();
                rd.onload = (ev) => { sl.mediaData = ev.target.result; updateBillboardEditorUI(); syncProModel(); };
                rd.readAsDataURL(f);
            };
        }
        const saveSlide = () => {
            const sl = billboardSlides[billboardActiveEditIndex]; if (!sl) return;
            sl.duration = parseInt(document.getElementById('cu3-billboard-slide-dur').value, 10) || 7;
            const dv = document.getElementById('cu3-billboard-slide-dur-val'); if (dv) dv.textContent = sl.duration + 's';
            sl.mediaType = document.getElementById('cu3-billboard-media-type').value;
            sl.mediaFit = document.getElementById('cu3-billboard-media-fit').value;
            sl.mediaScale = parseInt(document.getElementById('cu3-billboard-media-scale').value, 10) || 100;
            sl.mediaX = parseInt(document.getElementById('cu3-billboard-media-x').value, 10) || 50;
            sl.mediaY = parseInt(document.getElementById('cu3-billboard-media-y').value, 10) || 50;
            sl.title = document.getElementById('cu3-billboard-title').value;
            sl.titleColor = document.getElementById('cu3-billboard-title-color').value;
            sl.titleSize = parseInt(document.getElementById('cu3-billboard-title-size').value, 10) || 32;
            sl.desc = document.getElementById('cu3-billboard-desc').value;
            sl.descColor = document.getElementById('cu3-billboard-desc-color').value;
            sl.descSize = parseInt(document.getElementById('cu3-billboard-desc-size').value, 10) || 16;
            sl.ctaText = document.getElementById('cu3-billboard-cta-text').value;
            sl.ctaUrl = document.getElementById('cu3-billboard-cta-url').value;
            sl.ctaColor = document.getElementById('cu3-billboard-cta-color').value;
            sl.layoutStyle = document.getElementById('cu3-billboard-layout-style').value;
            sl.showQr = document.getElementById('cu3-billboard-show-qr').checked;
            sl.bgType = document.getElementById('cu3-billboard-bg-type').value;
            sl.bgColor1 = document.getElementById('cu3-billboard-bg-color1').value;
            sl.bgColor2 = document.getElementById('cu3-billboard-bg-color2').value;
            const hasMedia = sl.mediaType === 'image' || sl.mediaType === 'video';
            const uRow = document.getElementById('cu3-billboard-media-upload-row'); if (uRow) uRow.style.display = hasMedia ? 'flex' : 'none';
            const sRow = document.getElementById('cu3-billboard-media-style-options'); if (sRow) sRow.style.display = hasMedia ? 'flex' : 'none';
            const cRow = document.getElementById('cu3-billboard-media-custom-row'); if (cRow) cRow.style.display = (sl.mediaFit === 'custom') ? 'flex' : 'none';
            syncProModel();
        };
        ['cu3-billboard-slide-dur', 'cu3-billboard-media-type', 'cu3-billboard-media-fit', 'cu3-billboard-media-scale',
            'cu3-billboard-media-x', 'cu3-billboard-media-y', 'cu3-billboard-title', 'cu3-billboard-title-color',
            'cu3-billboard-title-size', 'cu3-billboard-desc', 'cu3-billboard-desc-color', 'cu3-billboard-desc-size',
            'cu3-billboard-cta-text', 'cu3-billboard-cta-url', 'cu3-billboard-cta-color', 'cu3-billboard-layout-style',
            'cu3-billboard-show-qr', 'cu3-billboard-bg-type', 'cu3-billboard-bg-color1', 'cu3-billboard-bg-color2'
        ].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.oninput = el.onchange = saveSlide;
        });

        // Happy Hour bindings
        const optHH = document.getElementById('cu3-opt-happyhour');
        if (optHH) optHH.onchange = (e) => {
            happyHourEnabled = e.target.checked;
            build3DClockwork(); syncProModel(); renderPanel();
        };
        panel.querySelectorAll('[data-hhslot]').forEach(b => {
            b.onclick = () => { happyHourEditIdx = parseInt(b.dataset.hhslot, 10) || 0; renderPanel(); };
        });
        const saveHH = () => {
            const sl = happyHourSlots[happyHourEditIdx]; if (!sl) return;
            sl.startHour = Math.max(0, Math.min(23, parseInt(document.getElementById('cu3-hh-start').value, 10) || 0));
            sl.endHour = Math.max(1, Math.min(24, parseInt(document.getElementById('cu3-hh-end').value, 10) || 23));
            sl.title = document.getElementById('cu3-hh-title').value;
            sl.promo = document.getElementById('cu3-hh-promo').value;
            sl.ctaUrl = document.getElementById('cu3-hh-url').value;
            sl.color = document.getElementById('cu3-hh-color').value;
            build3DClockwork(); syncProModel();
        };
        ['cu3-hh-start', 'cu3-hh-end', 'cu3-hh-title', 'cu3-hh-promo', 'cu3-hh-url', 'cu3-hh-color'].forEach(id => {
            const el = document.getElementById(id); if (el) el.oninput = el.onchange = saveHH;
        });

        // Social, Business Hours, Booking, Nav
        const bindExclusiveDial = (id, setter, extraFn) => {
            const el = document.getElementById(id);
            if (el) el.onchange = (e) => {
                const on = e.target.checked;
                if (on) resetAllExclusiveDials();
                setter(on);
                if (extraFn) extraFn(on);
                build3DClockwork(); syncProModel(); renderPanel();
            };
        };
        bindExclusiveDial('cu3-opt-socialcontact', v => socialContactEnabled = v);
        bindCheck('cu3-opt-businesshours', v => { businessHoursRingEnabled = v; const d = document.getElementById('cu3-businesshours-controls'); if (d) d.style.display = v ? 'block' : 'none'; });
        bindSlider('cu3-businesshours-start', 'cu3-bh-start-val', v => businessHoursStart = v);
        bindSlider('cu3-businesshours-end', 'cu3-bh-end-val', v => businessHoursEnd = v);
        bindCheck('cu3-opt-clocktobook', v => { clockToBookEnabled = v; if (v) navigatorMenuEnabled = false; }, false);
        bindCheck('cu3-opt-navmenu', v => { navigatorMenuEnabled = v; if (v) clockToBookEnabled = false; }, false);

        // Modules tab bindings
        bindCheck('cu3-opt-chrono', v => { chronoEnabled = v; const c = document.getElementById('cu3-chrono-controls'); if (c) c.style.display = v ? 'block' : 'none'; });
        bindColor('cu3-chrono-color', v => chronoColor = v);
        bindColor('cu3-chrono-needle-color', v => chronoNeedleColor = v);
        const getModel = () => window.SketchExtruder && window.SketchExtruder.getModels ? window.SketchExtruder.getModels().find(m => m.format === 'clock-ultra') : null;
        const cs = document.getElementById('cu3-chrono-start');
        if (cs) cs.onclick = () => { const m = getModel(); if (m) { m.chronoRunning = !m.chronoRunning; m.pusherStartAnim = 1.0; updateChronoUI(m.chronoRunning); } };
        const cr = document.getElementById('cu3-chrono-reset');
        if (cr) cr.onclick = () => { const m = getModel(); if (m) { m.chronoRunning = false; m.chronoTime = 0; m.pusherResetAnim = 1.0; updateChronoUI(false); } };
        bindSel('cu3-subdial-mode', v => { subDialMode = v; const cc = document.getElementById('cu3-countdown-config'); if (cc) cc.style.display = v === 'countdown' ? 'block' : 'none'; });
        const ct = document.getElementById('cu3-countdown-target');
        if (ct) ct.onchange = (e) => { countdownTarget = e.target.value; syncProModel(); };

        bindCheck('cu3-opt-gears', v => gearsEnabled = v);
        bindCheck('cu3-opt-tourbillon', v => tourbillonEnabled = v);
        bindCheck('cu3-opt-moonphase', v => moonPhaseEnabled = v);
        bindCheck('cu3-opt-liquidneon', v => liquidNeonEnabled = v);
        bindCheck('cu3-opt-steampipes', v => steamPipesEnabled = v);
        bindCheck('cu3-opt-holohud', v => holoHudEnabled = v);
        bindCheck('cu3-opt-aiagent', v => aiAgentEnabled = v);

        bindExclusiveDial('cu3-opt-campaignroi', v => campaignRoiEnabled = v);
        bindExclusiveDial('cu3-opt-brandcarousel', v => brandCarouselEnabled = v);
        bindExclusiveDial('cu3-opt-sentimentradar', v => sentimentRadarEnabled = v);
        bindExclusiveDial('cu3-opt-kpidashboard', v => kpiDashboardEnabled = v);
        bindExclusiveDial('cu3-opt-securityradar', v => securityRadarEnabled = v);
        bindExclusiveDial('cu3-opt-futureroadmap', v => futureRoadmapEnabled = v);
        bindExclusiveDial('cu3-opt-financialticker', v => financialTickerEnabled = v);
        bindSel('cu3-financial-asset', v => financialAsset = v);
        bindSel('cu3-financial-currency', v => financialCurrency = v);
        bindExclusiveDial('cu3-opt-weatherdial', v => weatherDialEnabled = v, on => { if (on && window._fetchLiveWeatherData) window._fetchLiveWeatherData(); });
        bindExclusiveDial('cu3-opt-celestialtracker', v => celestialTrackerEnabled = v);
        bindExclusiveDial('cu3-opt-astrologicalbiorhythm', v => astrologicalBiorhythmEnabled = v);
        const bd = document.getElementById('cu3-birthdate-input'); if (bd) bd.onchange = (e) => { birthdateInput = e.target.value; syncProModel(); };
        bindExclusiveDial('cu3-opt-worldglobe', v => worldGlobeEnabled = v);
        bindExclusiveDial('cu3-opt-retroarcade', v => retroArcadeEnabled = v);
        bindExclusiveDial('cu3-opt-teammembers', v => teamMembersEnabled = v);
        bindExclusiveDial('cu3-opt-historytimeline', v => historyTimelineEnabled = v);
        bindCheck('cu3-opt-teampresence', v => teamPresenceRingEnabled = v);
        bindExclusiveDial('cu3-opt-audiovisualizer', v => audioVisualizerEnabled = v);

        bindSel('cu3-weather-overlay', v => weatherOverlay = v);
        bindCheck('cu3-opt-weathersync', v => weatherWeatherSyncEnabled = v);
        bindCheck('cu3-dynamic-time-color', v => dynamicTimeColor = v);
        bindCheck('cu3-audio-reactive', v => audioReactive = v);
        bindCheck('cu3-opt-timetravel', v => { timeTravelEnabled = v; renderPanel(); }, false);
        bindCheck('cu3-opt-timetravel-autoreturn', v => timeTravelAutoReturn = v, false);
        bindCheck('cu3-opt-cursormagnetism', v => cursorMagnetismEnabled = v, false);
        bindCheck('cu3-opt-bluelight', v => blueLightFilterEnabled = v, false);
        bindCheck('cu3-opt-analytics', v => analyticsDisplayEnabled = v);
        bindCheck('cu3-opt-pomodoro', v => { pomodoroTimerEnabled = v; if (!v) pomodoroRunning = false; renderPanel(); }, false);
        const pd = document.getElementById('cu3-pomodoro-dur'); if (pd) pd.onchange = (e) => { pomodoroDuration = Math.max(1, parseInt(e.target.value, 10) || 25); syncProModel(); };
        const pbtn = document.getElementById('cu3-pomodoro-btn-start');
        if (pbtn) pbtn.onclick = () => { pomodoroRunning = !pomodoroRunning; if (pomodoroRunning) pomodoroTimeRemaining = pomodoroDuration * 60; syncProModel(); renderPanel(); };

        // Audio, Alarm, Radio FM & ASMR
        bindCheck('cu3-opt-sound', v => soundEnabled = v, false);
        bindCheck('cu3-opt-ambienttick', v => ambientTickEnabled = v, false);
        bindCheck('cu3-opt-hourlychime', v => hourlyChimeEnabled = v, false);
        const ctBtn = document.getElementById('cu3-chime-test'); if (ctBtn) ctBtn.onclick = () => playWestminsterChime(new Date().getHours());
        bindCheck('cu3-alarm-enabled', v => alarmEnabled = v);
        const atIn = document.getElementById('cu3-alarm-time'); if (atIn) atIn.onchange = (e) => { alarmTime = e.target.value; build3DClockwork(); syncProModel(); };
        const alBtn = document.getElementById('cu3-alarm-test');
        if (alBtn) alBtn.onclick = () => { if (alarmInterval) { stopAlarm(); alBtn.textContent = l.alarmTest; } else { alBtn.textContent = l.alarmStop; triggerAlarm(); } };

        const optRadio = document.getElementById('cu3-opt-radio');
        if (optRadio) optRadio.onchange = (e) => {
            radioEnabled = e.target.checked;
            if (radioEnabled) tuneRadio(); else stopRadioAudio();
            build3DClockwork(); syncProModel(); renderPanel();
        };
        const rFreq = document.getElementById('cu3-radio-freq');
        if (rFreq) rFreq.oninput = (e) => {
            radioFrequency = parseFloat(e.target.value);
            const rv = document.getElementById('cu3-radio-freq-val'); if (rv) rv.textContent = radioFrequency.toFixed(1);
            tuneRadio(); syncProModel();
        };
        panel.querySelectorAll('[data-rfreq]').forEach(b => {
            b.onclick = () => { radioFrequency = parseFloat(b.dataset.rfreq); tuneRadio(); syncProModel(); renderPanel(); };
        });
        const rVol = document.getElementById('cu3-radio-vol');
        if (rVol) rVol.oninput = (e) => {
            radioVolume = parseFloat(e.target.value);
            const rv = document.getElementById('cu3-radio-vol-val'); if (rv) rv.textContent = Math.round(radioVolume * 100) + '%';
            tuneRadio(); syncProModel();
        };

        const optSc = document.getElementById('cu3-opt-soundscape');
        if (optSc) optSc.onchange = (e) => {
            soundscapeMixerEnabled = e.target.checked;
            if (soundscapeMixerEnabled) initSoundscapeSynth(); else stopSoundscapeSynth();
            syncProModel(); renderPanel();
        };
        bindSlider('cu3-soundscape-rain', 'cu3-soundscape-rain-val', v => { soundscapeRainVol = v; updateSoundscapeVolumes(); }, '%');
        bindSlider('cu3-soundscape-wind', 'cu3-soundscape-wind-val', v => { soundscapeWindVol = v; updateSoundscapeVolumes(); }, '%');
        bindSlider('cu3-soundscape-binaural', 'cu3-soundscape-binaural-val', v => { soundscapeBinauralVol = v; updateSoundscapeVolumes(); }, '%');

        // Export & IDE tab bindings
        bindCheck('cu3-opt-exportwhitelabel', v => exportWhiteLabel = v, false);
        const btnCompile = document.getElementById('cu3-btn-compile');
        if (btnCompile) btnCompile.onclick = () => { compileStandaloneHTML(false); if (window.toast) window.toast(l.successFused); };
        const btnIde = document.getElementById('cu3-btn-edit-ide');
        if (btnIde) btnIde.onclick = editInStudioIDE;
        const btnDl = document.getElementById('cu3-btn-download-html');
        if (btnDl) btnDl.onclick = downloadStandaloneHTML;
        const btnRec = document.getElementById('cu3-btn-record-video');
        if (btnRec) btnRec.onclick = () => {
            const ratioSel = document.getElementById('cu3-video-ratio');
            recordPromoVideo(ratioSel ? ratioSel.value : '9:16');
        };

        const hdr = panel.querySelector('.hdr');
        if (hdr) makeElementDraggable(panel, hdr);
    }

    function updateChronoUI(running) {
        chronoRunning = running;
        const btn = document.getElementById('cu3-chrono-start');
        if (btn) btn.innerHTML = running ? '⏸️ Pause' : `▶️ ${L().chronoStart}`;
    }

    function updateAlarmFromDrag(newTime) {
        alarmTime = newTime;
        const inp = document.getElementById('cu3-alarm-time');
        if (inp) inp.value = newTime;
        syncProModel();
    }

    function syncRadioFromModel(freq) {
        radioFrequency = freq;
        const sl = document.getElementById('cu3-radio-freq'); if (sl) sl.value = freq;
        const lbl = document.getElementById('cu3-radio-freq-val'); if (lbl) lbl.textContent = Number(freq).toFixed(1);
        tuneRadio();
    }

    function openClockUltraPanel(presetKey, autoOpenIde) {
        const scn = getScene();
        if (!scn) { alert(L().errNoScene); return; }
        isOpen = true;
        ensureGroup();
        hideStarterDemoAndFrameCamera();
        if (!clockGroupAdded) {
            clockGroup.position.set(0, 0, 0);
        }
        renderPanel();
        panel.style.display = 'flex';
        if (presetKey && ['billboard', 'luxury', 'happy-hour', 'social', 'countdown', 'roi'].includes(presetKey)) {
            applyCommercialPreset(presetKey);
        } else {
            build3DClockwork();
            syncProModel();
        }
        if (autoOpenIde) {
            setTimeout(() => editInStudioIDE(true), 450);
        }
    }

    return {
        updateChronoUI,
        updateAlarmFromDrag,
        syncRadioFromModel,
        updateHourEditorUI,
        handleHourClick,
        applyCommercialPreset,
        syncBrandKit,
        editInStudioIDE,
        recordPromoVideo,
        downloadStandaloneHTML,
        openWithPreset: openClockUltraPanel,
        refreshLang: () => { if (isOpen && panel && panel.style.display !== 'none') renderPanel(); },
        init: (sidebar, button) => {
            if (!button) return;
            button.onclick = () => {
                if (!isOpen) {
                    openClockUltraPanel();
                } else {
                    setBillboardPreviewState(false, false);
                    isOpen = false;
                    if (panel) panel.style.display = 'none';
                    stopAlarm();
                }
            };
        }
    };
})();
