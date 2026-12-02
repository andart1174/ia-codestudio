/**
 * AD-GENIUS AI PRO — Phase 3: 3 High-Ticket Niche Advertising Studios
 * 100% Client-Side · $0 API · Bilingual EN/FR · Real HTML5 & WebM Video Export · Free Edit in IDE
 *   32. quiz-funnel-ad  — Interactive 3-Step Product Quiz Funnel Ad (Personalized Offer + WhatsApp)
 *   33. hormozi-video-ad — Hormozi Split-Screen Hook & Word-by-Word Captions 9:16 Video Ad
 *   34. realty-auto-card — Real Estate & Auto Showcase + Live Monthly Payment Calculator & QR
 */
(function () {
  'use strict';

  const isFr = () => window.lang === 'fr';
  const esc = (s) => String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  function dlFile(content, filename, mime) {
    const blob = new Blob([content], { type: mime || 'text/html;charset=utf-8' });
    if (window.GeniusUtils && typeof window.GeniusUtils.safeDownloadBlob === 'function') {
      window.GeniusUtils.safeDownloadBlob(blob, filename);
      return;
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  function sendToIde(title, htmlCode) {
    try {
      localStorage.setItem('ia_forge_handoff', JSON.stringify({
        title, html: htmlCode, css: '', js: '', combinedHtml: htmlCode, ts: Date.now()
      }));
    } catch (e) {}
    window.location.href = '/ia-architecte-app/index.html?from=forge&lang=' + (isFr() ? 'fr' : 'en');
  }

  function registerExp(studioId, fn) {
    if (window.GeniusUtils && typeof window.GeniusUtils.registerStudioExporter === 'function') {
      window.GeniusUtils.registerStudioExporter(studioId, fn);
    }
  }

  function ctl(label, inner) {
    return `<div style="display:flex;flex-direction:column;gap:5px;"><label style="font-size:11px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:.05em;">${label}</label>${inner}</div>`;
  }

  const INP_S = 'width:100%;padding:8px 10px;border-radius:8px;border:1px solid rgba(255,255,255,0.14);background:#0f172a;color:#fff;font-size:13px;outline:none;';
  const BTN_PRI = 'width:100%;padding:10px;border-radius:10px;border:none;background:linear-gradient(135deg,#f59e0b,#ec4899);color:#fff;font-weight:800;font-size:12.5px;cursor:pointer;';
  const BTN_SEC = 'width:100%;padding:10px;border-radius:10px;border:1px solid rgba(255,255,255,0.16);background:rgba(255,255,255,0.08);color:#fff;font-weight:800;font-size:12.5px;cursor:pointer;';
  const BTN_IDE = 'width:100%;padding:10px;border-radius:10px;border:none;background:linear-gradient(135deg,#8b5cf6,#06b6d4);color:#fff;font-weight:800;font-size:12.5px;cursor:pointer;';

  function wrapLines(ctx, text, maxW, maxLines) {
    const words = String(text || '').split(/\s+/);
    const lines = [];
    let line = '';
    for (let i = 0; i < words.length; i++) {
      const test = line ? line + ' ' + words[i] : words[i];
      if (ctx.measureText(test).width > maxW && line) {
        lines.push(line);
        line = words[i];
        if (lines.length >= (maxLines || 3)) break;
      } else {
        line = test;
      }
    }
    if (line && lines.length < (maxLines || 3)) lines.push(line);
    return lines;
  }

  // =========================================================================
  // 32. INTERACTIVE 3-STEP PRODUCT QUIZ FUNNEL AD
  // =========================================================================
  function initQuizFunnel() {
    if (window.quizStudioInitialized) return;
    window.quizStudioInitialized = true;
    const center = document.getElementById('quiz-center');
    const right = document.getElementById('quiz-right');
    if (!center || !right) return;
    const fr = isFr();

    const st = {
      brand: 'VELVET LAB',
      title: fr ? 'Trouvez votre Formule Idéale en 15s' : 'Find Your Perfect Match in 15s',
      q1: fr ? '1. Quel est votre objectif principal ?' : '1. What is your #1 goal right now?',
      q1Opts: fr ? '🚀 Booster mes ventes, 🎯 Attirer des leads, ✨ Refonte image' : '🚀 Boost sales fast, 🎯 Capture hot leads, ✨ Elevate brand look',
      q2: fr ? '2. Quel est votre budget mensuel ?' : '2. What is your target budget?',
      q2Opts: fr ? '💎 Starter (< 500€), 🔥 Growth (500€-2k€), 👑 Scale (2k€+)' : '💎 Starter (< $500), 🔥 Growth ($500-$2k), 👑 Scale ($2k+)',
      q3: fr ? '3. Quand souhaitez-vous démarrer ?' : '3. When do you want results?',
      q3Opts: fr ? '⚡ Aujourd’hui, 📅 Cette semaine, 🧭 Ce mois-ci' : '⚡ Right today, 📅 This week, 🧭 This month',
      resultTitle: fr ? '🎯 Pack Recommandé : Formule VIP Pro' : '🎯 Best Match: VIP Growth Bundle',
      resultDesc: fr ? 'Basé sur votre profil, profitez de -25% immédiat + audit personnalisé offert.' : 'Matched to your profile — unlock 25% OFF instantly plus a complimentary setup bonus.',
      code: 'QUIZ25',
      cta: fr ? 'Débloquer mon Offre -25% →' : 'Unlock My 25% Off Offer →',
      url: 'https://ia-codestudio.com',
      phone: '33600000000',
      accent: '#8b5cf6'
    };

    const parseOpts = (s) => String(s || '').split(',').map(x => x.trim()).filter(Boolean).slice(0, 4);

    const buildHtml = () => {
      const stepsData = [
        { q: st.q1, opts: parseOpts(st.q1Opts) },
        { q: st.q2, opts: parseOpts(st.q2Opts) },
        { q: st.q3, opts: parseOpts(st.q3Opts) }
      ];
      const waDigits = String(st.phone || '').replace(/[^0-9]/g, '');
      return `<!DOCTYPE html>
<html lang="${fr ? 'fr' : 'en'}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>${esc(st.brand)} — Interactive Quiz Funnel</title>
<style>*{box-sizing:border-box;margin:0;padding:0;font-family:Inter,system-ui,sans-serif}body{background:#020617;color:#fff;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:18px}
.card{width:100%;max-width:520px;background:linear-gradient(150deg,#0f172a,#1e1b4b);border:1px solid ${st.accent}66;border-radius:24px;padding:28px;box-shadow:0 28px 70px rgba(0,0,0,.65)}
.top{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}
.pill{padding:5px 12px;border-radius:99px;background:${st.accent}28;color:#e9d5ff;font-size:.72rem;font-weight:800;letter-spacing:.08em}
.step-txt{font-size:.76rem;color:#94a3b8;font-weight:700}
.bar{height:7px;background:rgba(255,255,255,.1);border-radius:99px;overflow:hidden;margin-bottom:22px}
.fill{height:100%;width:33%;background:linear-gradient(90deg,${st.accent},#06b6d4);transition:width .35s ease}
h1{font-size:1.22rem;font-weight:900;margin-bottom:6px}.sub{font-size:.82rem;color:#94a3b8;margin-bottom:18px}
.q{font-size:1.05rem;font-weight:800;margin-bottom:14px}
.opts{display:flex;flex-direction:column;gap:10px}
.opt{width:100%;text-align:left;padding:14px 16px;border-radius:14px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);color:#fff;font-weight:700;font-size:.9rem;cursor:pointer;transition:.2s;display:flex;justify-content:space-between;align-items:center}
.opt:hover{border-color:${st.accent};background:${st.accent}25;transform:translateX(4px)}
.res{display:none;flex-direction:column;gap:14px;animation:fade .35s ease}.res.on{display:flex}
@keyframes fade{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
.tags{display:flex;flex-wrap:wrap;gap:6px}.tag{font-size:.72rem;padding:5px 10px;border-radius:99px;background:rgba(16,185,129,.16);border:1px solid rgba(16,185,129,.35);color:#6ee7b7;font-weight:700}
.code{padding:12px;border-radius:12px;border:2px dashed ${st.accent};background:rgba(255,255,255,.05);color:#fde047;font-weight:900;font-size:1.15rem;letter-spacing:.08em;cursor:pointer;text-align:center}
.cta{display:block;text-align:center;padding:13px;border-radius:12px;background:linear-gradient(135deg,${st.accent},#ec4899);color:#fff;text-decoration:none;font-weight:900;font-size:.92rem}
.wa{display:block;text-align:center;padding:11px;border-radius:12px;background:#10b981;color:#022c22;text-decoration:none;font-weight:900;font-size:.84rem}
.rst{background:none;border:none;color:#94a3b8;font-size:.76rem;cursor:pointer;text-decoration:underline;align-self:center}
</style></head><body>
<div class="card">
  <div class="top"><span class="pill">🧠 ${esc(st.brand.toUpperCase())}</span><span class="step-txt" id="stxt">1 / 3</span></div>
  <div class="bar"><div class="fill" id="bfill"></div></div>
  <h1>${esc(st.title)}</h1>
  <div id="qbox">
    <div class="q" id="qtitle"></div>
    <div class="opts" id="qopts"></div>
  </div>
  <div class="res" id="rbox">
    <h2 style="font-size:1.25rem;color:#6ee7b7;font-weight:900">${esc(st.resultTitle)}</h2>
    <p style="font-size:.86rem;color:#cbd5e1;line-height:1.5">${esc(st.resultDesc)}</p>
    <div class="tags" id="rtags"></div>
    <button class="code" id="rcp">🏷️ ${esc(st.code)} (${fr ? 'Cliquer pour copier' : 'Click to Copy'})</button>
    <a class="cta" href="${esc(st.url)}" target="_blank" rel="noopener">${esc(st.cta)}</a>
    ${waDigits ? `<a class="wa" id="rwa" href="#" target="_blank" rel="noopener">💬 ${fr ? 'Envoyer mon profil sur WhatsApp' : 'Send My Quiz Match on WhatsApp'}</a>` : ''}
    <button class="rst" id="rrst">↺ ${fr ? 'Recommencer le Quiz' : 'Retake Quiz'}</button>
  </div>
</div>
<script>(function(){var steps=${JSON.stringify(stepsData)},idx=0,ans=[];
var qbox=document.getElementById('qbox'),rbox=document.getElementById('rbox'),qt=document.getElementById('qtitle'),qo=document.getElementById('qopts'),bf=document.getElementById('bfill'),stxt=document.getElementById('stxt');
function showStep(){qbox.style.display='block';rbox.classList.remove('on');stxt.textContent=(idx+1)+' / '+steps.length;bf.style.width=((idx+1)/steps.length*100)+'%';qt.textContent=steps[idx].q;qo.innerHTML='';
steps[idx].opts.forEach(function(o){var b=document.createElement('button');b.className='opt';b.innerHTML='<span>'+o+'</span><span>→</span>';
b.onclick=function(){ans.push(o);idx++;if(idx<steps.length)showStep();else showResult();};qo.appendChild(b);});}
function showResult(){qbox.style.display='none';rbox.classList.add('on');stxt.textContent='✓ 100%';bf.style.width='100%';
document.getElementById('rtags').innerHTML=ans.map(function(a){return '<span class="tag">'+a+'</span>';}).join('');
var wa=document.getElementById('rwa');if(wa){var msg='${esc(st.brand)} Quiz Match: '+ans.join(' | ')+' — Promo: ${esc(st.code)}';wa.href='https://wa.me/${waDigits}?text='+encodeURIComponent(msg);}}
document.getElementById('rcp').onclick=function(){if(navigator.clipboard)navigator.clipboard.writeText('${esc(st.code)}');this.textContent='✓ ${fr ? 'Copié :' : 'Copied:'} ${esc(st.code)}';};
document.getElementById('rrst').onclick=function(){idx=0;ans=[];showStep();};
showStep();})();<\/script></body></html>`;
    };

    registerExp('quiz-funnel-ad', buildHtml);
    const render = () => {
      center.innerHTML = `<iframe style="width:100%;height:100%;border:none;" srcdoc="${buildHtml().replace(/"/g, '&quot;')}"></iframe>`;
    };

    right.innerHTML = `
      <h3 style="margin:0;font-size:15px;color:#c4b5fd;">🧠 ${fr ? 'Quiz Produit 3 Étapes (Funnel)' : '3-Step Quiz Funnel Ad'}</h3>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        ${ctl(fr ? 'Marque' : 'Brand', `<input id="qz-br" style="${INP_S}" value="${esc(st.brand)}">`)}
        ${ctl('Code Promo', `<input id="qz-cd" style="${INP_S}" value="${esc(st.code)}">`)}
      </div>
      ${ctl(fr ? 'Titre du Quiz' : 'Quiz Headline', `<input id="qz-t" style="${INP_S}" value="${esc(st.title)}">`)}
      ${ctl('Question 1 + Choices (,)', `<input id="qz-q1" style="${INP_S};margin-bottom:4px;" value="${esc(st.q1)}"><input id="qz-o1" style="${INP_S}" value="${esc(st.q1Opts)}">`)}
      ${ctl('Question 2 + Choices (,)', `<input id="qz-q2" style="${INP_S};margin-bottom:4px;" value="${esc(st.q2)}"><input id="qz-o2" style="${INP_S}" value="${esc(st.q2Opts)}">`)}
      ${ctl('Question 3 + Choices (,)', `<input id="qz-q3" style="${INP_S};margin-bottom:4px;" value="${esc(st.q3)}"><input id="qz-o3" style="${INP_S}" value="${esc(st.q3Opts)}">`)}
      ${ctl(fr ? 'Titre Résultat' : 'Result Recommendation', `<input id="qz-rt" style="${INP_S}" value="${esc(st.resultTitle)}">`)}
      ${ctl(fr ? 'WhatsApp (chiffres)' : 'WhatsApp # (digits)', `<input id="qz-ph" style="${INP_S}" value="${esc(st.phone)}">`)}
      ${ctl('CTA Text & URL', `<input id="qz-cta" style="${INP_S};margin-bottom:4px;" value="${esc(st.cta)}"><input id="qz-url" style="${INP_S}" value="${esc(st.url)}">`)}
      ${ctl('Accent Color', `<input id="qz-col" type="color" value="${st.accent}" style="width:100%;height:34px;border:none;border-radius:6px;">`)}
      <button id="quiz-btn-ide" style="${BTN_IDE}">💻 ${fr ? 'Éditer le Code dans IDE' : 'Edit Code in Studio Pro IDE'}</button>
      <button id="quiz-btn-html" data-pro-export="1" style="${BTN_PRI}">📥 ${fr ? 'Exporter HTML5 Interactif' : 'Export Interactive HTML5'}</button>`;

    [
      ['qz-br', 'brand'], ['qz-cd', 'code'], ['qz-t', 'title'],
      ['qz-q1', 'q1'], ['qz-o1', 'q1Opts'], ['qz-q2', 'q2'], ['qz-o2', 'q2Opts'],
      ['qz-q3', 'q3'], ['qz-o3', 'q3Opts'], ['qz-rt', 'resultTitle'],
      ['qz-ph', 'phone'], ['qz-cta', 'cta'], ['qz-url', 'url'], ['qz-col', 'accent']
    ].forEach(([id, k]) => {
      document.getElementById(id).oninput = (e) => { st[k] = e.target.value; render(); };
    });

    document.getElementById('quiz-btn-ide').onclick = () => sendToIde('3-Step Quiz Funnel Ad', buildHtml());
    document.getElementById('quiz-btn-html').onclick = () => dlFile(buildHtml(), 'quiz-funnel-ad.html');

    if (window.GeniusUtils && window.GeniusUtils.registerCleanup) {
      window.GeniusUtils.registerCleanup('quiz-funnel-ad', () => {
        window.quizStudioInitialized = false;
      });
    }

    render();
  }

  // =========================================================================
  // 33. HORMOZI SPLIT-SCREEN HOOK & ANIMATED CAPTIONS 9:16 VIDEO AD
  // =========================================================================
  function initHormoziVideo() {
    if (window.hormStudioInitialized) return;
    window.hormStudioInitialized = true;
    const center = document.getElementById('horm-center');
    const right = document.getElementById('horm-right');
    if (!center || !right) return;
    const fr = isFr();

    const st = {
      template: 'split',
      brand: 'IA CODE STUDIO',
      problem: fr ? 'PUBS LENTES & SANS CLICS' : 'BORING ADS THAT BURN BUDGET',
      solution: fr ? 'PUBS INTERACTIVES ×3 ROI' : 'SCROLL-STOPPING 3× ROI ADS',
      script: fr
        ? 'ARRETE DE PERDRE TON BUDGET PUB UTILISE CE FORMAT VIRAL POUR TRIPLER TES CLICS AUJOURDHUI'
        : 'STOP WASTING MONEY ON BORING ADS USE THIS VIRAL FORMAT TO TRIPLE YOUR CLICKS TODAY',
      cta: fr ? 'ESSAYER GRATUITEMENT' : 'TRY IT FREE NOW',
      url: 'https://ia-codestudio.com',
      highlight: '#fde047',
      imgObj: null,
      imgData: ''
    };

    center.innerHTML = `<canvas id="horm-canvas" width="450" height="800" style="max-height:82vh;max-width:100%;border-radius:24px;border:2px solid rgba(255,255,255,0.18);box-shadow:0 28px 70px rgba(0,0,0,0.75);"></canvas>`;
    const canvas = document.getElementById('horm-canvas');
    const ctx = canvas.getContext('2d');
    let animId = null;
    let startTs = performance.now();

    function drawFrame(now) {
      const W = canvas.width, H = canvas.height;
      const t = ((now - startTs) / 1000) % 6.0;

      if (st.template === 'split') {
        // TOP HALF: PROBLEM (Red moody dark)
        const tg = ctx.createLinearGradient(0, 0, 0, H / 2);
        tg.addColorStop(0, '#3b0712'); tg.addColorStop(1, '#110408');
        ctx.fillStyle = tg; ctx.fillRect(0, 0, W, H / 2);

        // BOTTOM HALF: SOLUTION (Emerald / Cyber vivid)
        const bg = ctx.createLinearGradient(0, H / 2, 0, H);
        bg.addColorStop(0, '#022c22'); bg.addColorStop(1, '#0f172a');
        ctx.fillStyle = bg; ctx.fillRect(0, H / 2, W, H / 2);

        // Animated neon divider bar
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, H / 2 - 2, W, 4);

        // Problem pill & text
        ctx.fillStyle = '#ef4444';
        ctx.beginPath(); ctx.roundRect(W / 2 - 86, 48, 172, 34, 17); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.font = '900 14px Inter,sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(fr ? '❌ AVANT / PROBLÈME' : '❌ THE OLD WAY', W / 2, 70);

        ctx.fillStyle = 'rgba(255,255,255,0.88)'; ctx.font = '900 26px Outfit,Inter,sans-serif';
        const pLines = wrapLines(ctx, st.problem, W - 70, 2);
        pLines.forEach((l, i) => ctx.fillText(l, W / 2, 134 + i * 34));

        // Subtle falling red bars visual
        for (let i = 0; i < 6; i++) {
          const bh = 25 + ((5 - i) * 14) + Math.sin(t * 3 + i) * 6;
          ctx.fillStyle = 'rgba(239,68,68,0.28)';
          ctx.beginPath(); ctx.roundRect(75 + i * 52, 300 - bh, 34, bh, 8); ctx.fill();
        }

        // Solution pill & visual
        ctx.fillStyle = '#10b981';
        ctx.beginPath(); ctx.roundRect(W / 2 - 86, H / 2 + 28, 172, 34, 17); ctx.fill();
        ctx.fillStyle = '#022c22'; ctx.font = '900 14px Inter,sans-serif';
        ctx.fillText(fr ? '✅ LA SOLUTION' : '✅ THE NEW WAY', W / 2, H / 2 + 50);

        if (st.imgObj) {
          ctx.save();
          ctx.beginPath(); ctx.roundRect(W / 2 - 82, H / 2 + 80, 164, 140, 18); ctx.clip();
          ctx.drawImage(st.imgObj, W / 2 - 82, H / 2 + 80, 164, 140);
          ctx.restore();
        } else {
          for (let i = 0; i < 6; i++) {
            const bh = 30 + i * 20 + Math.sin(t * 5 - i) * 8;
            ctx.fillStyle = 'rgba(16,185,129,0.5)';
            ctx.beginPath(); ctx.roundRect(75 + i * 52, H - 155 - bh, 34, bh, 8); ctx.fill();
          }
        }
        ctx.fillStyle = '#ffffff'; ctx.font = '900 24px Outfit,Inter,sans-serif';
        const sLines = wrapLines(ctx, st.solution, W - 70, 2);
        sLines.forEach((l, i) => ctx.fillText(l, W / 2, H - 122 + i * 30));
      } else if (st.template === 'reasons') {
        const g = ctx.createLinearGradient(0, 0, W, H);
        g.addColorStop(0, '#090d16'); g.addColorStop(1, '#1e1b4b');
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

        ctx.fillStyle = st.highlight; ctx.font = '900 26px Outfit,Inter,sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(fr ? '3 RAISONS D’ESSAYER :' : '3 REASONS IT CONVERTS:', W / 2, 110);

        const items = [
          fr ? '1. Capte l’attention en 0.8s' : '1. Hooks attention in 0.8s',
          fr ? '2. Sous-titres dynamiques viraux' : '2. Dynamic Hormozi captions',
          fr ? '3. Export 9:16 + HTML5 immédiat' : '3. 1-Click 9:16 WebM & HTML5'
        ];
        items.forEach((txt, idx) => {
          const vis = Math.min(1, Math.max(0, (t - idx * 0.7) * 3.5));
          ctx.save();
          ctx.globalAlpha = vis;
          ctx.translate((1 - vis) * -40, 0);
          ctx.fillStyle = 'rgba(255,255,255,0.08)';
          ctx.strokeStyle = 'rgba(255,255,255,0.18)';
          ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.roundRect(34, 150 + idx * 78, W - 68, 60, 16); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#ffffff'; ctx.font = '800 18px Inter,sans-serif'; ctx.textAlign = 'left';
          ctx.fillText('✅ ' + txt, 54, 187 + idx * 78);
          ctx.restore();
        });
      } else {
        // Big Hook + Product reveal
        const g = ctx.createLinearGradient(0, 0, W, H);
        g.addColorStop(0, '#020617'); g.addColorStop(0.5, '#2e1065'); g.addColorStop(1, '#020617');
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

        ctx.fillStyle = 'rgba(255,255,255,0.12)';
        ctx.beginPath(); ctx.roundRect(W / 2 - 110, 48, 220, 34, 17); ctx.fill();
        ctx.fillStyle = st.highlight; ctx.font = '800 13px Inter,sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('⚡ ' + st.brand.toUpperCase(), W / 2, 70);

        const floatY = Math.sin(t * 3.5) * 10;
        ctx.save();
        ctx.translate(W / 2, 235 + floatY);
        if (st.imgObj) {
          ctx.beginPath(); ctx.roundRect(-110, -110, 220, 220, 28); ctx.clip();
          ctx.drawImage(st.imgObj, -110, -110, 220, 220);
        } else {
          const ig = ctx.createLinearGradient(-95, -95, 95, 95);
          ig.addColorStop(0, '#f59e0b'); ig.addColorStop(1, '#ec4899');
          ctx.fillStyle = ig;
          ctx.beginPath(); ctx.roundRect(-95, -95, 190, 190, 34); ctx.fill();
          ctx.fillStyle = '#fff'; ctx.font = '900 64px Inter,sans-serif'; ctx.textAlign = 'center';
          ctx.fillText('🚀', 0, 24);
        }
        ctx.restore();
      }

      // HORMOZI WORD-BY-WORD ANIMATED CAPTIONS OVERLAY (CENTER)
      const words = String(st.script || 'VIRAL HOOK AD').trim().split(/\s+/).filter(Boolean);
      const totalWords = Math.max(1, words.length);
      const curWordIdx = Math.min(totalWords - 1, Math.floor((t / 5.7) * totalWords));
      const chunkStart = Math.floor(curWordIdx / 3) * 3;
      const chunk = words.slice(chunkStart, chunkStart + 3);
      const activeLocal = curWordIdx - chunkStart;

      const capY = st.template === 'split' ? H / 2 + 8 : H * 0.62;
      ctx.save();
      ctx.translate(W / 2, capY);
      const popScale = 1 + Math.sin((t * 10) % Math.PI) * 0.05;
      ctx.scale(popScale, popScale);

      // Dark backing pill for ultra-legibility
      ctx.fillStyle = 'rgba(0,0,0,0.72)';
      ctx.beginPath(); ctx.roundRect(-204, -46, 408, 92, 18); ctx.fill();

      ctx.font = '900 32px Outfit,Impact,Inter,sans-serif';
      ctx.textAlign = 'center';
      ctx.lineJoin = 'round';
      ctx.lineWidth = 7;

      const spaced = chunk.map(w => w.toUpperCase());
      const widths = spaced.map(w => ctx.measureText(w + ' ').width);
      const totalW = widths.reduce((a, b) => a + b, 0);
      let cursorX = -totalW / 2;
      spaced.forEach((w, idx) => {
        const ww = widths[idx];
        const cx = cursorX + ww / 2;
        ctx.save();
        if (idx === activeLocal) {
          ctx.translate(cx, 6);
          ctx.scale(1.18, 1.18);
          ctx.strokeStyle = '#000000';
          ctx.strokeText(w, 0, 0);
          ctx.fillStyle = st.highlight;
          ctx.fillText(w, 0, 0);
        } else {
          ctx.strokeStyle = '#000000';
          ctx.strokeText(w, cx, 8);
          ctx.fillStyle = '#ffffff';
          ctx.fillText(w, cx, 8);
        }
        ctx.restore();
        cursorX += ww;
      });
      ctx.restore();

      // Bottom pulsing CTA bar
      const pulse = 1 + Math.sin(t * 7) * 0.03;
      ctx.save();
      ctx.translate(W / 2, H - 56);
      ctx.scale(pulse, pulse);
      const bgBtn = ctx.createLinearGradient(-160, 0, 160, 0);
      bgBtn.addColorStop(0, '#f59e0b'); bgBtn.addColorStop(1, '#ec4899');
      ctx.fillStyle = bgBtn;
      ctx.beginPath(); ctx.roundRect(-165, -25, 330, 50, 25); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.font = '900 17px Inter,sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(st.cta.toUpperCase() + ' →', 0, 6);
      ctx.restore();
    }

    function loop(now) {
      if (window.activeTab === 'hormozi-video-ad') drawFrame(now);
      animId = requestAnimationFrame(loop);
    }
    animId = requestAnimationFrame(loop);

    if (window.GeniusUtils && window.GeniusUtils.registerCleanup) {
      window.GeniusUtils.registerCleanup('hormozi-video-ad', () => {
        if (animId) cancelAnimationFrame(animId);
        animId = null;
        window.hormStudioInitialized = false;
      });
    }

    const buildHtml = () => {
      const wordsArr = String(st.script || 'VIRAL HOOK').trim().split(/\s+/).filter(Boolean);
      const imgTag = st.imgData ? `<img src="${st.imgData}" alt="" style="width:128px;height:128px;border-radius:20px;object-fit:cover;box-shadow:0 12px 30px rgba(0,0,0,.5)">` : '';
      return `<!DOCTYPE html>
<html lang="${fr ? 'fr' : 'en'}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>${esc(st.brand)} — Hormozi 9:16 Video Ad</title>
<style>*{box-sizing:border-box;margin:0;padding:0;font-family:Inter,system-ui,sans-serif}body{background:#020617;color:#fff;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:16px}
.reel{position:relative;width:360px;height:640px;border-radius:28px;overflow:hidden;border:2px solid rgba(255,255,255,.18);box-shadow:0 28px 70px rgba(0,0,0,.75);display:flex;flex-direction:column}
.half{flex:1;padding:24px 20px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:12px}
.top{background:linear-gradient(180deg,#3b0712,#110408);border-bottom:3px solid #fff}
.bot{background:linear-gradient(180deg,#022c22,#0f172a);justify-content:space-between;padding-top:46px}
.pill{padding:5px 14px;border-radius:99px;font-size:.74rem;font-weight:900}
.pill.bad{background:#ef4444;color:#fff}.pill.good{background:#10b981;color:#022c22}
.cap-wrap{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:92%;background:rgba(0,0,0,.8);border-radius:16px;padding:14px 10px;text-align:center;z-index:5;font-size:1.35rem;font-weight:900;text-transform:uppercase;letter-spacing:.02em;text-shadow:0 3px 0 #000}
.cap-wrap span{display:inline-block;margin:0 4px;transition:transform .12s}.cap-wrap span.hi{color:${st.highlight};transform:scale(1.16)}
.cta{display:block;width:100%;padding:14px;border-radius:99px;background:linear-gradient(135deg,#f59e0b,#ec4899);color:#fff;text-decoration:none;font-weight:900;font-size:.92rem}
</style></head><body>
<div class="reel">
  <div class="half top"><span class="pill bad">${fr ? '❌ AVANT' : '❌ OLD WAY'}</span><h2 style="font-size:1.25rem;font-weight:900">${esc(st.problem)}</h2></div>
  <div class="cap-wrap" id="cap"></div>
  <div class="half bot"><span class="pill good">${fr ? '✅ SOLUTION' : '✅ NEW WAY'}</span>${imgTag}<h2 style="font-size:1.2rem;font-weight:900">${esc(st.solution)}</h2><a class="cta" href="${esc(st.url)}" target="_blank" rel="noopener">${esc(st.cta)} →</a></div>
</div>
<script>(function(){var w=${JSON.stringify(wordsArr)},i=0,el=document.getElementById('cap');
function tick(){var s=Math.floor(i/3)*3,ch=w.slice(s,s+3),loc=i-s;
el.innerHTML=ch.map(function(x,k){return '<span class="'+(k===loc?'hi':'')+'">'+x+'</span>';}).join('');
i=(i+1)%w.length;}tick();setInterval(tick,340);})();<\/script></body></html>`;
    };

    registerExp('hormozi-video-ad', buildHtml);

    right.innerHTML = `
      <h3 style="margin:0;font-size:15px;color:#fde047;">🎬 ${fr ? 'Pub Vidéo Hormozi 9:16' : 'Hormozi 9:16 Video Ad'}</h3>
      ${ctl(fr ? 'Modèle Vidéo' : 'Viral Template', `<select id="hm-tpl" style="${INP_S}">
        <option value="split">⚡ Split-Screen (Problem vs Solution)</option>
        <option value="reasons">✅ 3 Reasons Why</option>
        <option value="hook">🚀 Big Hook + Product Reveal</option>
      </select>`)}
      ${ctl(fr ? 'Marque' : 'Brand', `<input id="hm-br" style="${INP_S}" value="${esc(st.brand)}">`)}
      ${ctl(fr ? 'Haut : Problème ❌' : 'Top: Problem ❌', `<input id="hm-pr" style="${INP_S}" value="${esc(st.problem)}">`)}
      ${ctl(fr ? 'Bas : Solution ✅' : 'Bottom: Solution ✅', `<input id="hm-so" style="${INP_S}" value="${esc(st.solution)}">`)}
      ${ctl(fr ? 'Script Sous-titres Hormozi (Mot par Mot)' : 'Hormozi Word-by-Word Script', `<textarea id="hm-sc" rows="3" style="${INP_S};resize:vertical;">${esc(st.script)}</textarea>`)}
      ${ctl('CTA Text', `<input id="hm-cta" style="${INP_S}" value="${esc(st.cta)}">`)}
      ${ctl('Target URL', `<input id="hm-url" style="${INP_S}" value="${esc(st.url)}">`)}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        ${ctl(fr ? 'Couleur Surbrillance' : 'Caption Highlight', `<input id="hm-hi" type="color" value="${st.highlight}" style="width:100%;height:34px;border:none;border-radius:6px;">`)}
        ${ctl(fr ? 'Photo Produit' : 'Product Photo', `<input id="hm-img" type="file" accept="image/*" style="color:#cbd5e1;font-size:10px;margin-top:4px;">`)}
      </div>
      <button id="horm-btn-webm" data-pro-export="1" style="${BTN_PRI}">🎬 ${fr ? 'Exporter Vidéo WebM (6s)' : 'Export 6s Hormozi WebM'}</button>
      <button id="horm-btn-ide" style="${BTN_IDE}">💻 ${fr ? 'Éditer le Code dans IDE' : 'Edit Code in Studio Pro IDE'}</button>
      <button id="horm-btn-html" data-pro-export="1" style="${BTN_SEC}">📥 ${fr ? 'Exporter HTML5 Animé' : 'Export Animated HTML5'}</button>`;

    [
      ['hm-tpl', 'template'], ['hm-br', 'brand'], ['hm-pr', 'problem'], ['hm-so', 'solution'],
      ['hm-sc', 'script'], ['hm-cta', 'cta'], ['hm-url', 'url'], ['hm-hi', 'highlight']
    ].forEach(([id, k]) => {
      document.getElementById(id).oninput = (e) => { st[k] = e.target.value; };
    });
    document.getElementById('hm-img').onchange = (e) => {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      const rd = new FileReader();
      rd.onload = () => {
        st.imgData = rd.result;
        const im = new Image(); im.onload = () => { st.imgObj = im; }; im.src = rd.result;
      };
      rd.readAsDataURL(f);
    };
    document.getElementById('horm-btn-ide').onclick = () => sendToIde('Hormozi 9:16 Video Ad', buildHtml());
    document.getElementById('horm-btn-html').onclick = () => dlFile(buildHtml(), 'hormozi-9x16-video-ad.html');
    document.getElementById('horm-btn-webm').onclick = () => {
      const btn = document.getElementById('horm-btn-webm');
      startTs = performance.now();
      if (window.GeniusUtils && window.GeniusUtils.recordCanvasWebM) {
        const orig = btn.textContent;
        btn.disabled = true;
        window.GeniusUtils.recordCanvasWebM(canvas, 6000, 'ia-codestudio-hormozi-9x16.webm', (s) => { btn.textContent = '🔴 REC ' + s + 's'; })
          .finally(() => { btn.disabled = false; btn.textContent = orig; });
      }
    };
  }

  // =========================================================================
  // 34. REAL ESTATE & AUTO SHOWCASE + MONTHLY PAYMENT CALCULATOR & QR
  // =========================================================================
  function initRealtyAutoCard() {
    if (window.realStudioInitialized) return;
    window.realStudioInitialized = true;
    const center = document.getElementById('real-center');
    const right = document.getElementById('real-right');
    if (!center || !right) return;
    const fr = isFr();

    function makeListingSVG(mode) {
      const art = mode === 'auto'
        ? `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#1e1b4b"/></linearGradient></defs>
           <rect width="800" height="420" fill="url(#g)"/>
           <ellipse cx="400" cy="315" rx="280" ry="34" fill="rgba(56,189,248,0.22)"/>
           <path d="M160 270 L240 190 L530 185 L650 250 L670 295 L140 295 Z" fill="#1e293b" stroke="#38bdf8" stroke-width="4"/>
           <circle cx="245" cy="298" r="40" fill="#020617" stroke="#f59e0b" stroke-width="6"/>
           <circle cx="565" cy="298" r="40" fill="#020617" stroke="#f59e0b" stroke-width="6"/>
           <text x="400" y="110" text-anchor="middle" fill="#e2e8f0" font-size="28" font-family="Inter,sans-serif" font-weight="900">PERFORMANCE SHOWROOM</text>`
        : `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#064e3b"/></linearGradient></defs>
           <rect width="800" height="420" fill="url(#g)"/>
           <rect x="150" y="160" width="500" height="200" rx="14" fill="#1e293b" stroke="#34d399" stroke-width="3"/>
           <rect x="200" y="210" width="150" height="110" rx="8" fill="rgba(52,211,153,0.24)" stroke="#6ee7b7" stroke-width="2"/>
           <rect x="390" y="210" width="210" height="110" rx="8" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="2"/>
           <rect x="130" y="145" width="540" height="22" rx="6" fill="#34d399"/>
           <text x="400" y="96" text-anchor="middle" fill="#ecfdf5" font-size="28" font-family="Inter,sans-serif" font-weight="900">ARCHITECTURAL VILLA</text>`;
      return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 420">${art}</svg>`);
    }

    const st = {
      mode: 'realty',
      badge: fr ? 'EXCLUSIVITÉ · DISPONIBLE' : 'EXCLUSIVE · AVAILABLE',
      title: fr ? 'Villa Moderne Panoramique — Piscine' : 'Modern Glass Villa — Ocean View',
      location: fr ? 'Nice · Côte d’Azur' : 'Miami Beach, FL',
      price: 450000,
      currency: fr ? '€' : '$',
      spec1: fr ? '185 m²' : '2,450 sq ft',
      spec2: fr ? '4 Chambres' : '4 Beds',
      spec3: fr ? '3 SDB · DPE A' : '3 Baths · Pool',
      rate: 4.5,
      phone: '33600000000',
      url: 'https://ia-codestudio.com',
      accent: '#10b981',
      photo: ''
    };

    const buildHtml = () => {
      const imgSrc = st.photo || makeListingSVG(st.mode);
      const waDigits = String(st.phone || '').replace(/[^0-9]/g, '');
      const qrUri = (window.GeniusUtils && window.GeniusUtils.generateQRSVGDataURI)
        ? window.GeniusUtils.generateQRSVGDataURI(st.url || 'https://ia-codestudio.com', 96)
        : '';
      const maxYears = st.mode === 'auto' ? 7 : 30;
      const defYears = st.mode === 'auto' ? 5 : 20;
      return `<!DOCTYPE html>
<html lang="${fr ? 'fr' : 'en'}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>${esc(st.title)}</title>
<style>*{box-sizing:border-box;margin:0;padding:0;font-family:Inter,system-ui,sans-serif}body{background:#020617;color:#fff;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:18px}
.card{width:100%;max-width:640px;background:#0f172a;border:1px solid rgba(255,255,255,.14);border-radius:24px;overflow:hidden;box-shadow:0 28px 70px rgba(0,0,0,.65)}
.hero{position:relative;height:250px;background:#020617}.hero img{width:100%;height:100%;object-fit:cover;display:block}
.bdg{position:absolute;top:14px;left:14px;padding:6px 12px;border-radius:99px;background:${st.accent};color:#022c22;font-weight:900;font-size:.72rem;letter-spacing:.05em}
.price-tag{position:absolute;bottom:14px;right:14px;padding:8px 16px;border-radius:14px;background:rgba(2,6,23,.88);backdrop-filter:blur(8px);border:1px solid ${st.accent}88;font-size:1.35rem;font-weight:900;color:#fff}
.body{padding:22px}.title{font-size:1.25rem;font-weight:900;margin-bottom:4px}.loc{font-size:.82rem;color:#94a3b8;margin-bottom:14px}
.specs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:18px}
.sp{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);border-radius:12px;padding:10px;text-align:center;font-size:.82rem;font-weight:800;color:#e2e8f0}
.calc{background:rgba(2,6,23,.65);border:1px solid ${st.accent}44;border-radius:16px;padding:16px;margin-bottom:18px}
.calc-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}.calc-top span{font-size:.78rem;color:#94a3b8;font-weight:700;text-transform:uppercase}
.calc-top strong{font-size:1.55rem;color:${st.accent};font-weight:900}
.sl{margin-bottom:10px}.sl-lbl{display:flex;justify-content:space-between;font-size:.78rem;color:#cbd5e1;font-weight:700;margin-bottom:4px}
input[type=range]{width:100%;accent-color:${st.accent};cursor:pointer}
.foot{display:flex;gap:14px;align-items:center;flex-wrap:wrap}.btns{flex:1;display:flex;flex-direction:column;gap:8px;min-width:210px}
.wa{display:block;text-align:center;padding:13px;border-radius:12px;background:${st.accent};color:#022c22;text-decoration:none;font-weight:900;font-size:.88rem}
.lnk{display:block;text-align:center;padding:10px;border-radius:12px;background:rgba(255,255,255,.08);color:#fff;text-decoration:none;font-weight:700;font-size:.8rem}
.qr{background:#fff;padding:6px;border-radius:12px;text-align:center;flex-shrink:0}.qr img{width:76px;height:76px;display:block}.qr span{display:block;font-size:9px;color:#0f172a;font-weight:800;margin-top:2px}
</style></head><body>
<div class="card">
  <div class="hero"><img src="${imgSrc}" alt="${esc(st.title)}"><span class="bdg">${esc(st.badge)}</span><div class="price-tag">${esc(st.currency)}${Number(st.price || 0).toLocaleString()}</div></div>
  <div class="body">
    <div class="title">${esc(st.title)}</div>
    <div class="loc">📍 ${esc(st.location)}</div>
    <div class="specs"><div class="sp">${esc(st.spec1)}</div><div class="sp">${esc(st.spec2)}</div><div class="sp">${esc(st.spec3)}</div></div>
    <div class="calc">
      <div class="calc-top"><span>${fr ? 'Mensualité Estimée' : 'Est. Monthly Payment'}</span><strong id="mp">—</strong></div>
      <div class="sl"><div class="sl-lbl"><span>${fr ? 'Apport Personnel' : 'Down Payment'}</span><b id="dpv">20%</b></div><input id="dp" type="range" min="0" max="50" value="20"></div>
      <div class="sl"><div class="sl-lbl"><span>${fr ? 'Durée du Crédit' : 'Loan Term'}</span><b id="yrv">${defYears} ${fr ? 'ans' : 'yrs'}</b></div><input id="yr" type="range" min="1" max="${maxYears}" value="${defYears}"></div>
    </div>
    <div class="foot">
      <div class="btns">
        <a class="wa" id="wabtn" href="#" target="_blank" rel="noopener">💬 ${st.mode === 'auto' ? (fr ? 'Réserver un Essai sur WhatsApp' : 'Book Test Drive on WhatsApp') : (fr ? 'Planifier une Visite sur WhatsApp' : 'Book Viewing on WhatsApp')}</a>
        <a class="lnk" href="${esc(st.url)}" target="_blank" rel="noopener">🔗 ${fr ? 'Voir la Fiche Complète' : 'View Full Listing Details'}</a>
      </div>
      ${qrUri ? `<div class="qr"><img src="${qrUri}" alt="QR"><span>SCAN ME</span></div>` : ''}
    </div>
  </div>
</div>
<script>(function(){var price=${Number(st.price) || 0},rate=${Number(st.rate) || 4.5}/100/12;
var dp=document.getElementById('dp'),yr=document.getElementById('yr'),mp=document.getElementById('mp'),wa=document.getElementById('wabtn');
function calc(){var d=+dp.value,y=+yr.value,loan=price*(1-d/100),n=y*12;
var pay=rate>0?loan*(rate*Math.pow(1+rate,n))/(Math.pow(1+rate,n)-1):loan/n;
var fmt='${esc(st.currency)}'+Math.round(pay).toLocaleString()+'/${fr ? 'mois' : 'mo'}';
document.getElementById('dpv').textContent=d+'%';document.getElementById('yrv').textContent=y+' ${fr ? 'ans' : 'yrs'}';mp.textContent=fmt;
var txt='${esc(st.title)} (${esc(st.currency)}${Number(st.price || 0).toLocaleString()}) — Est. '+fmt+' ('+d+'% down, '+y+'y). ${fr ? 'Je souhaite réserver une visite !' : 'I would like to book an appointment!'}';
wa.href='https://wa.me/${waDigits || '33600000000'}?text='+encodeURIComponent(txt);}
dp.oninput=calc;yr.oninput=calc;calc();})();<\/script></body></html>`;
    };

    registerExp('realty-auto-card', buildHtml);
    const render = () => {
      center.innerHTML = `<iframe style="width:100%;height:100%;border:none;" srcdoc="${buildHtml().replace(/"/g, '&quot;')}"></iframe>`;
    };

    right.innerHTML = `
      <h3 style="margin:0;font-size:15px;color:#34d399;">🏠 ${fr ? 'Vitrine Immo & Auto + Mensualité' : 'Real Estate & Auto Showcase'}</h3>
      ${ctl(fr ? 'Secteur' : 'Showcase Mode', `<select id="rl-md" style="${INP_S}">
        <option value="realty">🏠 Real Estate / Immobilier</option>
        <option value="auto">🚗 Auto Dealer / Concession</option>
      </select>`)}
      ${ctl('Badge', `<input id="rl-bg" style="${INP_S}" value="${esc(st.badge)}">`)}
      ${ctl(fr ? 'Titre Annonce' : 'Listing Title', `<input id="rl-t" style="${INP_S}" value="${esc(st.title)}">`)}
      ${ctl(fr ? 'Ville / Localisation' : 'Location / Dealer', `<input id="rl-loc" style="${INP_S}" value="${esc(st.location)}">`)}
      <div style="display:grid;grid-template-columns:2fr 1fr 1fr;gap:6px;">
        ${ctl(fr ? 'Prix' : 'Price', `<input id="rl-pr" type="number" style="${INP_S}" value="${st.price}">`)}
        ${ctl('Devise', `<input id="rl-cu" style="${INP_S}" value="${esc(st.currency)}">`)}
        ${ctl('APR %', `<input id="rl-rt" type="number" step="0.1" style="${INP_S}" value="${st.rate}">`)}
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;">
        ${ctl('Spec 1', `<input id="rl-s1" style="${INP_S}" value="${esc(st.spec1)}">`)}
        ${ctl('Spec 2', `<input id="rl-s2" style="${INP_S}" value="${esc(st.spec2)}">`)}
        ${ctl('Spec 3', `<input id="rl-s3" style="${INP_S}" value="${esc(st.spec3)}">`)}
      </div>
      ${ctl(fr ? 'WhatsApp Agent (chiffres)' : 'Agent WhatsApp #', `<input id="rl-ph" style="${INP_S}" value="${esc(st.phone)}">`)}
      ${ctl(fr ? 'URL Annonce (QR Code)' : 'Listing URL (for QR)', `<input id="rl-url" style="${INP_S}" value="${esc(st.url)}">`)}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        ${ctl('Accent Color', `<input id="rl-col" type="color" value="${st.accent}" style="width:100%;height:34px;border:none;border-radius:6px;">`)}
        ${ctl(fr ? 'Photo Bien/Auto' : 'Upload Photo', `<input id="rl-img" type="file" accept="image/*" style="color:#cbd5e1;font-size:10px;margin-top:4px;">`)}
      </div>
      <button id="real-btn-ide" style="${BTN_IDE}">💻 ${fr ? 'Éditer le Code dans IDE' : 'Edit Code in Studio Pro IDE'}</button>
      <button id="real-btn-html" data-pro-export="1" style="${BTN_PRI}">📥 ${fr ? 'Exporter HTML5 + QR Code' : 'Export HTML5 + QR Code'}</button>`;

    document.getElementById('rl-md').onchange = (e) => {
      st.mode = e.target.value;
      if (st.mode === 'auto') {
        st.title = fr ? 'Porsche Taycan 4S — Pack Sport' : '2025 Electric GT Coupe — Sport';
        st.price = 68900;
        st.spec1 = '2025';
        st.spec2 = '12,400 km';
        st.spec3 = '530 HP · EV';
        st.accent = '#38bdf8';
      } else {
        st.title = fr ? 'Villa Moderne Panoramique — Piscine' : 'Modern Glass Villa — Ocean View';
        st.price = 450000;
        st.spec1 = fr ? '185 m²' : '2,450 sq ft';
        st.spec2 = fr ? '4 Chambres' : '4 Beds';
        st.spec3 = fr ? '3 SDB · DPE A' : '3 Baths · Pool';
        st.accent = '#10b981';
      }
      document.getElementById('rl-t').value = st.title;
      document.getElementById('rl-pr').value = st.price;
      document.getElementById('rl-s1').value = st.spec1;
      document.getElementById('rl-s2').value = st.spec2;
      document.getElementById('rl-s3').value = st.spec3;
      document.getElementById('rl-col').value = st.accent;
      render();
    };

    [
      ['rl-bg', 'badge'], ['rl-t', 'title'], ['rl-loc', 'location'], ['rl-pr', 'price', 1],
      ['rl-cu', 'currency'], ['rl-rt', 'rate', 1], ['rl-s1', 'spec1'], ['rl-s2', 'spec2'],
      ['rl-s3', 'spec3'], ['rl-ph', 'phone'], ['rl-url', 'url'], ['rl-col', 'accent']
    ].forEach(([id, k, isNum]) => {
      document.getElementById(id).oninput = (e) => { st[k] = isNum ? Number(e.target.value) : e.target.value; render(); };
    });

    document.getElementById('rl-img').onchange = (e) => {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      const rd = new FileReader(); rd.onload = () => { st.photo = rd.result; render(); }; rd.readAsDataURL(f);
    };

    document.getElementById('real-btn-ide').onclick = () => sendToIde('Real Estate & Auto Showcase', buildHtml());
    document.getElementById('real-btn-html').onclick = () => dlFile(buildHtml(), 'realty-auto-showcase-ad.html');

    if (window.GeniusUtils && window.GeniusUtils.registerCleanup) {
      window.GeniusUtils.registerCleanup('realty-auto-card', () => {
        window.realStudioInitialized = false;
      });
    }

    render();
  }

  // Chain cleanly onto window.renderTab
  const prevRenderTab = window.renderTab;
  window.renderTab = function (id) {
    if (typeof prevRenderTab === 'function') prevRenderTab(id);
    if (id === 'quiz-funnel-ad') initQuizFunnel();
    else if (id === 'hormozi-video-ad') initHormoziVideo();
    else if (id === 'realty-auto-card') initRealtyAutoCard();
  };
})();
