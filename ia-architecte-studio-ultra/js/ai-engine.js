// IA Architecte Studio ULTRA — AI Engine
// Handles Gemini API calls + intelligent Demo Mode fallback

const AIEngine = (() => {
  const GEMINI_ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

  // ─── SYSTEM PROMPT ──────────────────────────────────────────────────────────
  const SYSTEM_PROMPT = `You are an expert senior web developer specializing in beautiful, functional web applications.
Your task is to generate a COMPLETE, WORKING web application from the user's description.

CRITICAL RULES:
1. Return ONLY a valid JSON object. No markdown, no code fences, no explanation whatsoever.
2. The JSON must have EXACTLY these three fields: {"html": "...", "css": "...", "js": "..."}
3. HTML field: body content only (NO <html>, <head>, <body> tags — just the inner body content)
4. CSS field: complete, beautiful modern styles for the entire app
5. JS field: complete, fully functional JavaScript (every button and feature must work)
6. Make it VISUALLY STUNNING — use gradients, shadows, animations, modern dark/light themes
7. Make it FULLY FUNCTIONAL — not just a mockup, every interactive element must work
8. Use only vanilla HTML/CSS/JS (you may include CDN scripts as <script> tags in the HTML field)
9. Include responsive design (mobile-friendly)
10. Write production-quality, clean code`;

  const MODIFY_PROMPT = (request, html, css, js) => `You are an expert web developer. Modify the existing web application based on this request: "${request}"

Current HTML: ${html.substring(0, 2000)}
Current CSS: ${css.substring(0, 2000)}
Current JS: ${js.substring(0, 2000)}

RULES:
1. Return ONLY valid JSON: {"html": "...", "css": "...", "js": "..."}
2. Include ALL three fields with the complete updated code
3. Preserve all existing functionality unless the request says to remove something
4. Only add/change what was requested
5. No markdown, no explanation — ONLY the JSON object`;

  // ─── DEMO MODE: Keyword Scoring ──────────────────────────────────────────────
  const KEYWORDS_MAP = {
    snake:       ['snake', 'serpent', 'snake game', 'jeu serpent'],
    breaker:     ['breaker', 'brick', 'casse-brique', 'brique', 'breakout', 'paddle', 'ball'],
    memory:      ['memory', 'memoire', 'card', 'flip', 'match', 'matching', 'mémoire', 'emoji match'],
    tictactoe:   ['tictactoe', 'tic-tac-toe', 'morpion', 'xo', 'tic tac toe'],
    space:       ['space', 'galaxy', 'invader', 'shooter', 'laser', 'alien', 'vaisseau', 'spatial'],
    pong:        ['pong', 'tennis', 'table tennis', 'paddle ball', 'ping pong'],
    todo:        ['todo', 'task', 'tasks', 'tâche', 'taches', 'list', 'liste', 'to-do', 'task manager', 'planner', 'gestionnaire'],
    kanban:      ['kanban', 'trello', 'board', 'tableau', 'drag', 'project', 'projet', 'workflow'],
    pomodoro:    ['pomodoro', 'timer', 'minuteur', 'focus', 'countdown', 'compte à rebours', 'chime'],
    dashboard:   ['dashboard', 'tableau de bord', 'analytics', 'chart', 'graphique', 'statistics', 'stats', 'kpi', 'saas', 'growth'],
    crypto:      ['crypto', 'bitcoin', 'btc', 'ethereum', 'solana', 'ticker', 'market', 'coin', 'monnaie'],
    budget:      ['budget', 'expense', 'dépense', 'finance', 'money', 'argent', 'tracker', 'spending'],
    ecommerce:   ['shop', 'store', 'boutique', 'product', 'produit', 'cart', 'panier', 'ecommerce', 'e-commerce', 'bag', 'leather'],
    sneaker:     ['sneaker', 'shoe', 'chaussure', 'basket', 'streetwear', 'drop', 'edition', 'boost'],
    restaurant:  ['restaurant', 'bistro', 'menu', 'food', 'pizza', 'burger', 'dîner', 'meal', 'order'],
    music:       ['music', 'musique', 'player', 'lecteur', 'audio', 'song', 'chanson', 'playlist', 'synth', 'beatmaker', 'drum'],
    gallery:     ['gallery', 'galerie', 'photo', 'image', 'lightbox', 'masonry', 'showcase', 'photography'],
    paint:       ['paint', 'draw', 'dessin', 'peinture', 'sketch', 'canvas studio', 'brush'],
    regex:       ['regex', 'regexp', 'regular expression', 'pattern', 'matcher', 'text transform'],
    json:        ['json', 'formatter', 'validator', 'beautify', 'minify', 'structure'],
    hash:        ['hash', 'base64', 'encode', 'decode', 'cryptography', 'encoder', 'btoa'],
    quiz:        ['quiz', 'qcm', 'question', 'trivia', 'questionnaire', 'test knowledge'],
    typing:      ['typing', 'type', 'keyboard', 'clavier', 'wpm', 'words per minute', 'frappe', 'speed test'],
    flashcards:  ['flashcard', 'flashcards', 'carte mémoire', 'study', 'revision', 'repetition'],
    calculator:  ['calculator', 'calculatrice', 'calc', 'math', 'calcul', 'scientific', 'trig'],
    password:    ['password', 'mot de passe', 'mdp', 'generator', 'générateur', 'secure', 'security', 'keyforge', 'entropy'],
    weather:     ['weather', 'météo', 'meteo', 'temperature', 'climat', 'forecast', 'radar'],
  };

  function scoreTemplate(templateId, prompt) {
    const p = prompt.toLowerCase();
    const keywords = KEYWORDS_MAP[templateId] || [];
    let score = 0;
    keywords.forEach(kw => {
      if (p.includes(kw.toLowerCase())) score += kw.length * 2;
    });
    return score;
  }

  function findBestTemplate(prompt) {
    if (!window.ULTRA_TEMPLATES || !window.ULTRA_TEMPLATES.length) return null;
    let best = null, bestScore = 0;
    window.ULTRA_TEMPLATES.forEach(tpl => {
      const score = scoreTemplate(tpl.id, prompt);
      if (score > bestScore) { bestScore = score; best = tpl; }
    });
    // If no keyword match, return a random template
    return best || window.ULTRA_TEMPLATES[Math.floor(Math.random() * window.ULTRA_TEMPLATES.length)];
  }

  // ─── SIMULATE GENERATION PROGRESS ────────────────────────────────────────────
  async function simulateProgress(onProgress) {
    const steps = [
      [10, 350, '🔍 Analyzing your request...'],
      [25, 550, '🏗️ Designing architecture...'],
      [45, 800, '✏️ Writing HTML structure...'],
      [62, 650, '🎨 Styling with CSS...'],
      [80, 700, '⚡ Adding JavaScript logic...'],
      [93, 400, '🔧 Optimizing code...'],
      [100, 200, '✅ Done!'],
    ];
    for (const [pct, delay, msg] of steps) {
      onProgress(pct, msg);
      await new Promise(r => setTimeout(r, delay));
    }
  }

  // ─── GEMINI API CALL ──────────────────────────────────────────────────────────
  async function callGemini(apiKey, prompt) {
    const response = await fetch(`${GEMINI_ENDPOINT}?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.85,
          maxOutputTokens: 8192,
          topP: 0.95,
        }
      })
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err.error?.message || `API Error HTTP ${response.status}`);
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

    // Try direct JSON parse first
    try {
      const parsed = JSON.parse(text);
      if (parsed.html !== undefined || parsed.css !== undefined || parsed.js !== undefined) {
        return {
          html: parsed.html || '',
          css: parsed.css || '',
          js: parsed.js || ''
        };
      }
    } catch (e) { /* Try extraction */ }

    // Try to extract JSON from text (if wrapped in markdown)
    const jsonMatch = text.match(/\{[\s\S]*?"html"[\s\S]*?\}/);
    if (jsonMatch) {
      try {
        const parsed = JSON.parse(jsonMatch[0]);
        return { html: parsed.html || '', css: parsed.css || '', js: parsed.js || '' };
      } catch (e) { /* Continue */ }
    }

    throw new Error('Could not parse AI response as JSON. Try again.');
  }

  // ─── GEMINI MULTIMODAL API CALL ──────────────────────────────────────────
  async function callGeminiMultimodal(apiKey, base64Data, mimeType, prompt) {
    const cleanBase64 = base64Data.includes(',') ? base64Data.split(',')[1] : base64Data;
    const response = await fetch(`${GEMINI_ENDPOINT}?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType: mimeType || 'image/png',
                data: cleanBase64
              }
            }
          ]
        }],
        generationConfig: {
          temperature: 0.85,
          maxOutputTokens: 8192,
          topP: 0.95,
        }
      })
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err.error?.message || `API Error HTTP ${response.status}`);
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

    try {
      const parsed = JSON.parse(text);
      if (parsed.html !== undefined || parsed.css !== undefined || parsed.js !== undefined) {
        return { html: parsed.html || '', css: parsed.css || '', js: parsed.js || '' };
      }
    } catch (e) { /* Try extraction */ }

    const jsonMatch = text.match(/\{[\s\S]*?"html"[\s\S]*?\}/);
    if (jsonMatch) {
      try {
        const parsed = JSON.parse(jsonMatch[0]);
        return { html: parsed.html || '', css: parsed.css || '', js: parsed.js || '' };
      } catch (e) { /* Continue */ }
    }

    throw new Error('Could not parse AI response as JSON. Try again.');
  }

  // ─── PUBLIC API ───────────────────────────────────────────────────────────────

  async function generate(prompt, onProgress) {
    const apiKey = localStorage.getItem('ultra_api_key');

    if (apiKey && apiKey.trim()) {
      // Real AI generation via Gemini
      onProgress(5, t('msgGenStart'));

      // Animate progress bar while waiting
      let fakeProgress = 5;
      const fakeInterval = setInterval(() => {
        if (fakeProgress < 85) {
          fakeProgress += Math.random() * 8;
          onProgress(Math.min(fakeProgress, 85), '✦ AI is thinking...');
        }
      }, 800);

      try {
        const fullPrompt = `${SYSTEM_PROMPT}\n\nUser request: ${prompt}`;
        const result = await callGemini(apiKey.trim(), fullPrompt);
        clearInterval(fakeInterval);
        onProgress(100, t('msgGenDone'));
        return result;
      } catch (err) {
        clearInterval(fakeInterval);
        throw err;
      }
    } else {
      // Demo mode: smart template matching with animated progress
      await simulateProgress(onProgress);
      const tpl = findBestTemplate(prompt);
      if (!tpl) throw new Error('No templates available');
      return { html: tpl.html, css: tpl.css, js: tpl.js };
    }
  }

  async function generateWithVision(base64Data, mimeType, prompt, onProgress) {
    const apiKey = localStorage.getItem('ultra_api_key');

    if (apiKey && apiKey.trim()) {
      onProgress(10, '📸 Analyzing image layout and elements with Gemini Vision...');
      let fakeProgress = 10;
      const fakeInterval = setInterval(() => {
        if (fakeProgress < 85) {
          fakeProgress += Math.random() * 7;
          onProgress(Math.min(fakeProgress, 85), '✦ Converting wireframe/sketch to live code...');
        }
      }, 800);

      try {
        const fullPrompt = `${SYSTEM_PROMPT}\n\nTASK: Analyze the provided UI screenshot / wireframe sketch carefully. Recreate it as a COMPLETE, BEAUTIFUL, PRODUCTION-GRADE, RESPONSIVE, WORKING web application. User instructions: ${prompt || 'Clone and make fully functional'}`;
        const result = await callGeminiMultimodal(apiKey.trim(), base64Data, mimeType, fullPrompt);
        clearInterval(fakeInterval);
        onProgress(100, t('msgGenDone'));
        return result;
      } catch (err) {
        clearInterval(fakeInterval);
        throw err;
      }
    } else {
      // Demo Vision Mode: smart matching
      await simulateProgress(onProgress);
      const tpl = findBestTemplate(prompt || 'dashboard');
      return { html: tpl.html, css: tpl.css, js: tpl.js };
    }
  }

  // ─── REAL OFFLINE LOCAL CODE COPILOT (Works 100% without API Key!) ──────────
  function applyLocalModification(rawRequest, codeObj) {
    const req = String(rawRequest || '').trim();
    const low = req.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const isFr = (typeof window.currentLang === 'string' && window.currentLang.startsWith('fr')) ||
      (localStorage.getItem('ultra_lang') || '').startsWith('fr');

    let html = String(codeObj.html || '');
    let css = String(codeObj.css || '');
    let js = String(codeObj.js || '');
    const changes = [];

    // Ensure starter scaffold if editor is completely empty
    if (!html.trim() && !css.trim() && !js.trim()) {
      html = '<main class="ultra-app-shell" style="max-width:900px;margin:40px auto;padding:28px;font-family:Inter,system-ui,sans-serif;">\n  <h1>Studio ULTRA App</h1>\n  <p>Built live with IA Architecte Studio ULTRA v3.0.</p>\n</main>';
      css = 'body { margin:0; background:#0b1121; color:#f1f5f9; font-family:Inter,system-ui,sans-serif; }';
    }

    // 1. Dark / Light Mode Toggle
    if (/(dark\s*mode|light\s*mode|mode\s*sombre|mode\s*clair|theme\s*toggle|bouton\s*theme)/.test(low)) {
      if (!html.includes('id="ultra-dm-toggle"')) {
        html = '<button id="ultra-dm-toggle" type="button" aria-label="Toggle theme" style="position:fixed;top:14px;right:14px;z-index:9999;padding:8px 14px;border-radius:999px;border:1px solid rgba(139,92,246,0.45);background:rgba(15,23,42,0.9);color:#f8fafc;font-weight:700;font-size:12px;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,0.35);">🌓 Theme</button>\n' + html;
      }
      if (!css.includes('body.ultra-light-mode')) {
        css += '\n/* Live Copilot: Dark / Light Theme Toggle */\nbody.ultra-light-mode { background:#f8fafc !important; color:#0f172a !important; }\nbody.ultra-light-mode .card, body.ultra-light-mode section, body.ultra-light-mode main { background:#ffffff !important; color:#0f172a !important; border-color:rgba(15,23,42,0.12) !important; }\nbody.ultra-light-mode #ultra-dm-toggle { background:#ffffff !important; color:#0f172a !important; }\n';
      }
      if (!js.includes('ultra-dm-toggle')) {
        js += '\n// Live Copilot: Persistent Dark/Light Mode Toggle\n(function(){\n  var btn=document.getElementById("ultra-dm-toggle");\n  if(!btn) return;\n  if(localStorage.getItem("ultra_app_theme")==="light") document.body.classList.add("ultra-light-mode");\n  btn.addEventListener("click",function(){\n    var light=document.body.classList.toggle("ultra-light-mode");\n    localStorage.setItem("ultra_app_theme", light?"light":"dark");\n    btn.textContent = light ? "🌙 Dark" : "☀️ Light";\n  });\n})();\n';
      }
      changes.push(isFr ? 'Bouton Mode Sombre/Clair persistant ajouté' : 'Added persistent Dark/Light Mode toggle');
    }

    // 2. LocalStorage Auto-Save
    if (/(local\s*storage|localstorage|sauvegarde|auto[\s-]*save|persist|save\s*state)/.test(low)) {
      if (!js.includes('ultra_autosave_inputs_v1')) {
        js += '\n// Live Copilot: Automatic localStorage Form & Input Persistence\n(function(){\n  var KEY="ultra_autosave_inputs_v1";\n  function saveAll(){\n    var data={};\n    document.querySelectorAll("input,textarea,select").forEach(function(el,i){\n      var k=el.id||el.name||("field_"+i);\n      data[k]=(el.type==="checkbox"||el.type==="radio")?el.checked:el.value;\n    });\n    try{ localStorage.setItem(KEY,JSON.stringify(data)); }catch(e){}\n  }\n  function restoreAll(){\n    try{\n      var data=JSON.parse(localStorage.getItem(KEY)||"{}");\n      document.querySelectorAll("input,textarea,select").forEach(function(el,i){\n        var k=el.id||el.name||("field_"+i);\n        if(!(k in data)) return;\n        if(el.type==="checkbox"||el.type==="radio") el.checked=!!data[k];\n        else el.value=data[k];\n      });\n    }catch(e){}\n  }\n  restoreAll();\n  document.addEventListener("input",saveAll);\n  document.addEventListener("change",saveAll);\n})();\n';
      }
      changes.push(isFr ? 'Sauvegarde automatique localStorage injectée' : 'Injected automatic localStorage persistence');
    }

    // 3. Responsive Mobile Layout
    if (/(responsive|mobile|phone|tablet|smartphone|ecran)/.test(low)) {
      if (!css.includes('/* Live Copilot: Responsive Mobile Rules */')) {
        css += '\n/* Live Copilot: Responsive Mobile Rules */\n*, *::before, *::after { box-sizing: border-box; }\nimg, canvas, svg, video { max-width: 100%; height: auto; }\n@media (max-width: 768px) {\n  body { padding: 12px !important; }\n  .grid, [class*="grid"], [style*="grid-template-columns"] { grid-template-columns: 1fr !important; }\n  .row, [class*="flex"], nav, header { flex-wrap: wrap !important; }\n  button, input, select, textarea { min-height: 42px; font-size: 16px; }\n}\n';
      }
      changes.push(isFr ? 'Règles CSS Responsive Mobile ajoutées' : 'Added responsive mobile CSS media queries');
    }

    // 4. Live Search Filter
    if (/(search\s*filter|search\s*bar|live\s*search|filtre|recherche)/.test(low)) {
      if (!html.includes('id="ultra-live-search"')) {
        html = '<div style="max-width:480px;margin:14px auto;padding:0 12px;"><input id="ultra-live-search" type="search" placeholder="' + (isFr ? '🔍 Filtrer les éléments...' : '🔍 Filter items live...') + '" style="width:100%;padding:10px 14px;border-radius:10px;border:1px solid rgba(139,92,246,0.4);background:rgba(15,23,42,0.85);color:#f8fafc;font-size:14px;outline:none;" /></div>\n' + html;
      }
      if (!js.includes('ultra-live-search')) {
        js += '\n// Live Copilot: Instant DOM Search Filter\n(function(){\n  var inp=document.getElementById("ultra-live-search");\n  if(!inp) return;\n  inp.addEventListener("input",function(){\n    var q=this.value.toLowerCase().trim();\n    document.querySelectorAll(".card, li, tr, article, [data-item]").forEach(function(el){\n      if(el.querySelector("th")) return;\n      el.style.display = (!q || el.textContent.toLowerCase().includes(q)) ? "" : "none";\n    });\n  });\n})();\n';
      }
      changes.push(isFr ? 'Barre de recherche/filtre en direct ajoutée' : 'Added live instant search filter bar');
    }

    // 5. Smooth Animations & Glow Hover
    if (/(animat|smooth|fade|glow|hover|transition|motion)/.test(low)) {
      if (!css.includes('@keyframes ultraFadeInUp')) {
        css += '\n/* Live Copilot: Smooth Entrance & Glow Hover Animations */\n@keyframes ultraFadeInUp { from { opacity:0; transform:translateY(14px); } to { opacity:1; transform:translateY(0); } }\nmain, section, .card, article { animation: ultraFadeInUp 0.45s cubic-bezier(0.16,1,0.3,1) both; }\nbutton, .btn, .card { transition: transform 0.2s ease, box-shadow 0.2s ease !important; }\nbutton:hover, .btn:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(139,92,246,0.35); }\n';
      }
      changes.push(isFr ? 'Animations fluides & effets de survol ajoutés' : 'Added smooth entrance & glow hover animations');
    }

    // 6. Toast Notification Helper
    if (/(toast|notification|notif|alert\s*box)/.test(low)) {
      if (!js.includes('window.appToast')) {
        js += '\n// Live Copilot: Toast Notification Helper\nwindow.appToast = function(msg){\n  var d=document.createElement("div");\n  d.textContent=msg;\n  d.style.cssText="position:fixed;bottom:20px;right:20px;z-index:99999;background:#0f172a;color:#6ee7b7;border:1px solid #10b981;padding:10px 16px;border-radius:10px;font-weight:700;font-size:13px;box-shadow:0 12px 30px rgba(0,0,0,0.45);";\n  document.body.appendChild(d);\n  setTimeout(function(){ d.remove(); }, 2800);\n};\nsetTimeout(function(){ window.appToast("🔔 Notifications ready!"); }, 300);\n';
      }
      changes.push(isFr ? 'Système de notifications Toast ajouté' : 'Added floating Toast notification system');
    }

    // 7. Color / Brand Theme Restyle
    const colorThemes = [
      { re: /\b(gold|or|luxe|luxury|amber)\b/, bg: '#0d0a04', accent: '#f59e0b', name: 'Luxury Gold' },
      { re: /\b(ocean|blue|bleu|sky|aqua|cyan)\b/, bg: '#041224', accent: '#38bdf8', name: 'Ocean Blue' },
      { re: /\b(matrix|emerald|green|vert|hacker)\b/, bg: '#031209', accent: '#10b981', name: 'Emerald Matrix' },
      { re: /\b(cyberpunk|neon|purple|violet|pink|rose)\b/, bg: '#090418', accent: '#c084fc', name: 'Cyberpunk Neon' },
      { re: /\b(red|rouge|crimson|fire)\b/, bg: '#180507', accent: '#ef4444', name: 'Crimson Pro' }
    ];
    for (const ct of colorThemes) {
      if (ct.re.test(low)) {
        css += `\n/* Live Copilot: ${ct.name} Palette */\n:root { --accent: ${ct.accent}; }\nbody { background: ${ct.bg} !important; }\nbutton, .btn { border-color: ${ct.accent}66; }\nh1, h2 { color: ${ct.accent}; }\n`;
        changes.push((isFr ? 'Palette appliquée : ' : 'Applied color palette: ') + ct.name);
        break;
      }
    }

    // 8. Export CSV / Print Button
    if (/(csv|export\s*data|print|imprim)/.test(low)) {
      if (!html.includes('id="ultra-print-btn"')) {
        html += '\n<button id="ultra-print-btn" type="button" onclick="window.print()" style="position:fixed;bottom:14px;left:14px;z-index:9999;padding:8px 14px;border-radius:10px;border:1px solid rgba(56,189,248,0.5);background:rgba(15,23,42,0.9);color:#7dd3fc;font-weight:700;font-size:12px;cursor:pointer;">🖨️ Export / Print</button>\n';
      }
      changes.push(isFr ? 'Bouton Export / Impression ajouté' : 'Added Export / Print action button');
    }

    if (changes.length > 0) {
      return {
        html, css, js,
        applied: true,
        summary: '✅ ' + changes.join(' · ')
      };
    }

    return {
      html: codeObj.html,
      css: codeObj.css,
      js: codeObj.js,
      applied: false,
      summary: isFr
        ? 'ℹ️ En mode local (sans clé API), je peux appliquer directement : « mode sombre », « sauvegarde locale », « responsive mobile », « filtre recherche », « animations », « toast », « thème or/bleu/vert/néon » ou « imprimer ». Pour toute modification sur mesure, ajoutez une clé gratuite Gemini 2.5 Flash dans ⚙️ Paramètres.'
        : 'ℹ️ In offline mode (no API key), I can apply live edits for: "dark mode toggle", "local storage saving", "responsive mobile", "search filter", "smooth animations", "toast notifications", "gold/blue/green/neon theme", or "print/export". For arbitrary custom edits, add a free Gemini 2.5 Flash key in ⚙️ Settings.'
    };
  }

  async function modify(chatRequest, existingCode, onProgress) {
    const reqText = typeof chatRequest === 'string'
      ? chatRequest
      : (chatRequest && (chatRequest.request || chatRequest.prompt) ? String(chatRequest.request || chatRequest.prompt) : String(chatRequest || ''));

    const codeObj = (existingCode && typeof existingCode === 'object')
      ? { html: existingCode.html || '', css: existingCode.css || '', js: existingCode.js || '' }
      : { html: String(existingCode || ''), css: '', js: '' };

    const apiKey = localStorage.getItem('ultra_api_key');
    const prog = typeof onProgress === 'function' ? onProgress : function () {};

    if (apiKey && apiKey.trim()) {
      prog(15, '🤖 Gemini 2.5 Flash is modifying your app...');

      let fakeProgress = 15;
      const fakeInterval = setInterval(() => {
        if (fakeProgress < 80) {
          fakeProgress += 10;
          prog(fakeProgress, '✦ Applying changes...');
        }
      }, 600);

      try {
        const prompt = MODIFY_PROMPT(reqText, codeObj.html, codeObj.css, codeObj.js);
        const result = await callGemini(apiKey.trim(), prompt);
        clearInterval(fakeInterval);
        prog(100, '✅ Changes applied via Gemini 2.5 Flash!');
        return { html: result.html, css: result.css, js: result.js, applied: true, summary: '✅ Modifications applied via Gemini 2.5 Flash!' };
      } catch (err) {
        clearInterval(fakeInterval);
        throw err;
      }
    } else {
      prog(40, '⚡ Applying local Live Copilot transform...');
      await new Promise(r => setTimeout(r, 280));
      const localRes = applyLocalModification(reqText, codeObj);
      prog(100, localRes.summary);
      return localRes;
    }
  }

  async function modifyComponent(targetOuterHtml, userPrompt, contextCode, onProgress) {
    const apiKey = localStorage.getItem('ultra_api_key');

    if (apiKey && apiKey.trim()) {
      onProgress(20, '🎯 Refactoring targeted component...');
      const surgicalPrompt = `You are an expert frontend engineer performing SURGICAL COMPONENT REFACTORING.
Modify the following HTML component based strictly on this request: "${userPrompt}".
Current component HTML:
${targetOuterHtml}

RULES:
1. Return ONLY valid JSON: {"replacementHtml": "...", "additionalCss": "...", "additionalJs": "..."}
2. replacementHtml must be the complete replacement for the component.
3. additionalCss / additionalJs can be empty string if not needed.
4. No markdown, no commentary.`;

      const response = await fetch(`${GEMINI_ENDPOINT}?key=${apiKey.trim()}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: surgicalPrompt }] }],
          generationConfig: { temperature: 0.7, maxOutputTokens: 4096 }
        })
      });

      if (!response.ok) throw new Error('Surgical AI request failed');
      const data = await response.json();
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
      try {
        const parsed = JSON.parse(text);
        onProgress(100, '✅ Component updated!');
        return parsed;
      } catch(e) {
        const match = text.match(/\{[\s\S]*?"replacementHtml"[\s\S]*?\}/);
        if (match) return JSON.parse(match[0]);
      }
      throw new Error('Could not parse surgical component response.');
    } else {
      // Demo mode surgical fallback: smart client-side enhancement
      await new Promise(r => setTimeout(r, 600));
      onProgress(100, '✅ Enhanced locally (Demo)');
      return {
        replacementHtml: targetOuterHtml.replace(/class="/, 'class="ultra-enhanced-component ')
      };
    }
  }

  return { generate, generateWithVision, modify, modifyComponent };
})();

window.AIEngine = AIEngine;

