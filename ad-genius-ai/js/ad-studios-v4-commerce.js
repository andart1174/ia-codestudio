/**
 * AD-GENIUS AI PRO — V4 Pack 2: 5 High-ROI "SaaS Killer" Commerce & Agency Studios (40–44)
 * 100% Client-Side · $0 API · Strictly Bilingual EN/FR · Real HTML5 / PNG ZIP / Email-Safe Export · Free Edit in IDE
 *   40. video-bubble-widget — Interactive Floating Video Bubble & Choice Widget (VideoAsk / Tolstoy Alternative)
 *   41. bundle-upsell-ad    — Tiered Bundle & Free-Shipping Progress Cart Upsell Bar (Kaching Bundles Alternative)
 *   42. live-sales-toast    — Live Sales & Geo-Visitor Social Proof Toast Engine (Fomo.com Alternative)
 *   43. email-promo-studio  — Email-Safe Promo Banner & Executive Interactive Signature Studio (Gmail / Outlook / Klaviyo)
 *   44. social-carousel-ad  — LinkedIn & Instagram 6-Slide Carousel Ad Maker (HD PNG ZIP + Print-to-PDF HTML)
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
    if (window.IAProGuard && !window.IAProGuard.isPro()) {
      if (typeof window.showPremiumModal === 'function') window.showPremiumModal();
      return;
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  function copyCodeGated(text, okMsg) {
    if (window.GeniusUtils && typeof window.GeniusUtils.copyText === 'function') {
      window.GeniusUtils.copyText(text).then((ok) => {
        if (ok && window.GeniusUtils.showToast) {
          window.GeniusUtils.showToast(okMsg || (isFr() ? '✅ Code copié !' : '✅ Code copied!'), 'success');
        }
      });
      return;
    }
    if (window.IAProGuard && !window.IAProGuard.isPro()) {
      if (typeof window.showPremiumModal === 'function') window.showPremiumModal();
      return;
    }
    if (navigator.clipboard) navigator.clipboard.writeText(text);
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
        if (lines.length >= (maxLines || 4)) break;
      } else {
        line = test;
      }
    }
    if (line && lines.length < (maxLines || 4)) lines.push(line);
    return lines;
  }

  // =========================================================================
  // 40. INTERACTIVE FLOATING VIDEO BUBBLE & CHOICE WIDGET (VideoAsk Killer)
  // =========================================================================
  function initVideoBubble() {
    if (window.vbubStudioInitialized) return;
    window.vbubStudioInitialized = true;
    const center = document.getElementById('vbub-center');
    const right = document.getElementById('vbub-right');
    if (!center || !right) return;
    const fr = isFr();

    const st = {
      hostName: fr ? 'Camille · Fondatrice' : 'Alex · Founder',
      bubbleTag: fr ? '👋 Salut ! 15s' : '👋 Hi! 15s',
      caption: fr ? 'Bienvenue ! Dites-moi ce que vous cherchez aujourd’hui 👇' : 'Hey there! Tap what you need below and I’ll guide you 👇',
      opt1: fr ? '🔥 Voir l’offre -30% du jour' : '🔥 See Today’s 30% Off Deal',
      opt1Url: 'https://ia-codestudio.com',
      opt2: fr ? '💬 Parler sur WhatsApp maintenant' : '💬 Chat on WhatsApp Now',
      phone: '33600000000',
      opt3: fr ? '🎁 Débloquer mon Code VIP' : '🎁 Reveal Secret VIP Code',
      code: 'WELCOME25',
      position: 'right',
      accent: '#8b5cf6',
      videoUrl: '',
      avatarImg: ''
    };

    center.innerHTML = `<iframe id="vbub-frame" sandbox="allow-scripts allow-popups" style="width:100%;height:100%;min-height:540px;border:none;background:#020617;"></iframe>`;

    let mediaRecorder = null;
    let camStream = null;

    async function recordLocalWebcam() {
      const btn = document.getElementById('vbub-rec');
      if (mediaRecorder && mediaRecorder.state === 'recording') {
        mediaRecorder.stop();
        return;
      }
      try {
        camStream = await navigator.mediaDevices.getUserMedia({ video: { width: 360, height: 480 }, audio: true });
        const chunks = [];
        mediaRecorder = new MediaRecorder(camStream);
        mediaRecorder.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
        mediaRecorder.onstop = () => {
          if (camStream) camStream.getTracks().forEach(t => t.stop());
          camStream = null;
          const blob = new Blob(chunks, { type: 'video/webm' });
          const rd = new FileReader();
          rd.onload = () => { st.videoUrl = rd.result; render(); };
          rd.readAsDataURL(blob);
          if (btn) btn.textContent = fr ? '📹 Enregistrer 5s Webcam (Local)' : '📹 Record 5s Webcam (Local)';
        };
        mediaRecorder.start();
        if (btn) btn.textContent = fr ? '🔴 Enregistrement... (Cliquer pour Stop)' : '🔴 Recording... (Click to Stop)';
        setTimeout(() => { if (mediaRecorder && mediaRecorder.state === 'recording') mediaRecorder.stop(); }, 5000);
      } catch (e) {
        if (window.GeniusUtils && window.GeniusUtils.showToast) {
          window.GeniusUtils.showToast(fr ? 'Webcam non autorisée — mode Avatar animé actif.' : 'Webcam permission denied — animated Host mode active.', 'info');
        }
      }
    }

    const buildHtml = () => {
      const waDigits = String(st.phone || '').replace(/[^0-9]/g, '') || '33600000000';
      const posCss = st.position === 'left' ? 'left:22px;' : 'right:22px;';
      const mediaHtml = st.videoUrl
        ? `<video src="${st.videoUrl}" autoplay loop muted playsinline style="width:100%;height:100%;object-fit:cover;"></video>`
        : (st.avatarImg
          ? `<img src="${st.avatarImg}" alt="Host" style="width:100%;height:100%;object-fit:cover;">`
          : `<div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(circle at 30% 20%,${st.accent},#0f172a 75%);"><div style="font-size:66px;animation:bob 2s ease-in-out infinite alternate">👋</div><div style="margin-top:8px;padding:4px 12px;border-radius:99px;background:rgba(0,0,0,.45);font-size:11px;font-weight:800;color:#fde047">● LIVE GREETING</div></div>`);
      const bubbleThumb = st.videoUrl
        ? `<video src="${st.videoUrl}" autoplay loop muted playsinline style="width:100%;height:100%;object-fit:cover;"></video>`
        : (st.avatarImg
          ? `<img src="${st.avatarImg}" alt="Host" style="width:100%;height:100%;object-fit:cover;">`
          : `<span style="font-size:32px">🎥</span>`);

      return `<!DOCTYPE html>
<html lang="${fr ? 'fr' : 'en'}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>${esc(st.hostName)} — Interactive Video Bubble</title>
<style>*{box-sizing:border-box;margin:0;padding:0;font-family:Inter,system-ui,sans-serif}body{background:#020617;color:#fff;min-height:100vh;padding:24px;background-image:radial-gradient(circle at 20% 20%,rgba(139,92,246,.12),transparent 45%)}
.demo-bg{max-width:600px;margin:28px auto;opacity:.45;pointer-events:none}.demo-bg div{height:16px;background:rgba(255,255,255,.1);border-radius:8px;margin-bottom:12px}
@keyframes bob{from{transform:translateY(-6px)}to{transform:translateY(6px)}}
@keyframes ring{0%{box-shadow:0 0 0 0 ${st.accent}99}70%{box-shadow:0 0 0 18px ${st.accent}00}100%{box-shadow:0 0 0 0 ${st.accent}00}}
.vb-fab{position:fixed;bottom:22px;${posCss}width:78px;height:78px;border-radius:50%;border:3px solid ${st.accent};overflow:hidden;cursor:pointer;background:#0f172a;display:flex;align-items:center;justify-content:center;animation:ring 2.2s infinite;z-index:9998;transition:.2s}
.vb-fab:hover{transform:scale(1.07)}
.vb-tag{position:fixed;bottom:106px;${posCss}background:#0f172a;border:1px solid ${st.accent}77;color:#fff;padding:6px 12px;border-radius:99px;font-size:12px;font-weight:800;box-shadow:0 10px 28px rgba(0,0,0,.5);z-index:9998;cursor:pointer}
.vb-card{position:fixed;bottom:22px;${posCss}width:320px;max-width:calc(100vw - 32px);border-radius:24px;overflow:hidden;background:#0f172a;border:2px solid ${st.accent}88;box-shadow:0 28px 80px rgba(0,0,0,.85);z-index:9999;display:flex;flex-direction:column}
.vb-vid{position:relative;height:210px;background:#020617}.vb-close{position:absolute;top:10px;right:10px;width:30px;height:30px;border-radius:50%;border:none;background:rgba(0,0,0,.6);color:#fff;font-weight:900;cursor:pointer}
.vb-name{position:absolute;bottom:10px;left:12px;background:rgba(2,6,23,.78);backdrop-filter:blur(8px);padding:5px 11px;border-radius:99px;font-size:11px;font-weight:800}
.vb-body{padding:16px;display:flex;flex-direction:column;gap:9px}
.vb-cap{font-size:13px;line-height:1.45;color:#e2e8f0;background:rgba(255,255,255,.06);padding:10px 12px;border-radius:14px}
.vb-opt{display:block;width:100%;text-align:left;padding:11px 13px;border-radius:12px;border:1px solid ${st.accent}66;background:${st.accent}22;color:#fff;text-decoration:none;font-weight:800;font-size:12.5px;cursor:pointer;transition:.18s}
.vb-opt:hover{background:${st.accent};transform:translateX(3px)}
.vb-code{display:none;padding:10px;border-radius:12px;border:2px dashed #fde047;background:rgba(253,224,71,.08);color:#fde047;font-weight:900;text-align:center;cursor:pointer}
</style></head><body>
<div class="demo-bg"><div style="width:45%;height:26px"></div><div style="width:90%"></div><div style="width:76%"></div><div style="width:84%"></div></div>
<button class="vb-tag" id="vbTag" style="display:none">${esc(st.bubbleTag)}</button>
<button class="vb-fab" id="vbFab" style="display:none" aria-label="Open Video Greeting">${bubbleThumb}</button>
<div class="vb-card" id="vbCard">
  <div class="vb-vid">${mediaHtml}<span class="vb-name">● ${esc(st.hostName)}</span><button class="vb-close" id="vbClose">✕</button></div>
  <div class="vb-body">
    <div class="vb-cap">${esc(st.caption)}</div>
    <a class="vb-opt" href="${esc(st.opt1Url)}" target="_blank" rel="noopener">${esc(st.opt1)}</a>
    <a class="vb-opt" href="https://wa.me/${waDigits}?text=${encodeURIComponent(st.hostName + ' — ' + st.opt2)}" target="_blank" rel="noopener">${esc(st.opt2)}</a>
    <button class="vb-opt" id="vbRevealBtn">${esc(st.opt3)}</button>
    <div class="vb-code" id="vbCodeBox">🏷️ CODE: ${esc(st.code)}</div>
  </div>
</div>
<script>(function(){var card=document.getElementById('vbCard'),fab=document.getElementById('vbFab'),tag=document.getElementById('vbTag');
function hide(){card.style.display='none';fab.style.display='flex';tag.style.display='block';}
function show(){card.style.display='flex';fab.style.display='none';tag.style.display='none';}
document.getElementById('vbClose').onclick=hide;fab.onclick=show;tag.onclick=show;
document.getElementById('vbRevealBtn').onclick=function(){var b=document.getElementById('vbCodeBox');b.style.display='block';if(navigator.clipboard)navigator.clipboard.writeText(${JSON.stringify(st.code)});};
document.getElementById('vbCodeBox').onclick=function(){if(navigator.clipboard)navigator.clipboard.writeText(${JSON.stringify(st.code)});this.textContent='✓ COPIED: '+${JSON.stringify(st.code)};};})();<\/script></body></html>`;
    };

    registerExp('video-bubble-widget', buildHtml);
    function render() { const f = document.getElementById('vbub-frame'); if (f) f.srcdoc = buildHtml(); }

    right.innerHTML = `<div style="font-weight:900;font-size:14px;color:#c084fc;margin-bottom:4px;">🎥 ${fr ? 'Bulle Vidéo Interactive (VideoAsk)' : 'Floating Video Bubble Widget'}</div>
      ${ctl(fr ? 'Nom Présentateur' : 'Host / Founder Name', `<input id="vb-hn" style="${INP_S}" value="${esc(st.hostName)}">`)}
      ${ctl(fr ? 'Badge Bulle Fermée' : 'Collapsed Bubble Tag', `<input id="vb-tg" style="${INP_S}" value="${esc(st.bubbleTag)}">`)}
      ${ctl(fr ? 'Message d’Accueil' : 'Greeting Caption', `<textarea id="vb-cp" rows="2" style="${INP_S}">${esc(st.caption)}</textarea>`)}
      ${ctl(fr ? 'Choix 1 (Lien Offre)' : 'Branch 1 (Offer CTA)', `<input id="vb-o1" style="${INP_S}" value="${esc(st.opt1)}">`)}
      ${ctl('Branch 1 URL', `<input id="vb-u1" style="${INP_S}" value="${esc(st.opt1Url)}">`)}
      ${ctl(fr ? 'Choix 2 (WhatsApp)' : 'Branch 2 (WhatsApp)', `<input id="vb-o2" style="${INP_S}" value="${esc(st.opt2)}">`)}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        ${ctl('WhatsApp #', `<input id="vb-ph" style="${INP_S}" value="${esc(st.phone)}">`)}
        ${ctl(fr ? 'Code VIP (Choix 3)' : 'VIP Code (Branch 3)', `<input id="vb-cd" style="${INP_S}" value="${esc(st.code)}">`)}
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        ${ctl(fr ? 'Position' : 'Corner', `<select id="vb-pos" style="${INP_S}"><option value="right">Bottom Right</option><option value="left">Bottom Left</option></select>`)}
        ${ctl(fr ? 'Couleur' : 'Accent', `<input id="vb-col" type="color" value="${st.accent}" style="width:100%;height:34px;border:none;border-radius:8px;">`)}
      </div>
      ${ctl(fr ? 'Charger Vidéo MP4/WebM ou Photo (opt.)' : 'Upload Short Video or Photo (opt.)', `<input id="vb-file" type="file" accept="video/*,image/*" style="color:#cbd5e1;font-size:11px;">`)}
      <button id="vbub-rec" style="${BTN_SEC}">📹 ${fr ? 'Enregistrer 5s Webcam (Local)' : 'Record 5s Webcam (Local)'}</button>
      <button id="vbub-btn-ide" style="${BTN_IDE}">💻 ${fr ? 'Éditer le Code dans IDE' : 'Edit Code in Studio Pro IDE'}</button>
      <button id="vbub-btn-html" data-pro-export="1" style="${BTN_PRI}">📥 ${fr ? 'Exporter Widget HTML5' : 'Export Embeddable HTML5'}</button>`;

    [['vb-hn', 'hostName'], ['vb-tg', 'bubbleTag'], ['vb-cp', 'caption'], ['vb-o1', 'opt1'], ['vb-u1', 'opt1Url'], ['vb-o2', 'opt2'], ['vb-ph', 'phone'], ['vb-cd', 'code'], ['vb-pos', 'position'], ['vb-col', 'accent']].forEach(([id, k]) => {
      document.getElementById(id).oninput = (e) => { st[k] = e.target.value; render(); };
    });
    document.getElementById('vb-file').onchange = (e) => {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      const rd = new FileReader();
      rd.onload = () => {
        if (f.type.startsWith('video/')) { st.videoUrl = rd.result; st.avatarImg = ''; }
        else { st.avatarImg = rd.result; st.videoUrl = ''; }
        render();
      };
      rd.readAsDataURL(f);
    };
    document.getElementById('vbub-rec').onclick = recordLocalWebcam;
    document.getElementById('vbub-btn-ide').onclick = () => sendToIde('Floating Video Bubble Widget', buildHtml());
    document.getElementById('vbub-btn-html').onclick = () => dlFile(buildHtml(), 'video-bubble-choice-widget.html');

    if (window.GeniusUtils && window.GeniusUtils.registerCleanup) {
      window.GeniusUtils.registerCleanup('video-bubble-widget', () => {
        if (camStream) { try { camStream.getTracks().forEach(t => t.stop()); } catch (e) {} camStream = null; }
        window.vbubStudioInitialized = false;
      });
    }
    render();
  }

  // =========================================================================
  // 41. TIERED BUNDLE & FREE-SHIPPING PROGRESS UPSELL BAR
  // =========================================================================
  function initBundleUpsell() {
    if (window.bndlStudioInitialized) return;
    window.bndlStudioInitialized = true;
    const center = document.getElementById('bndl-center');
    const right = document.getElementById('bndl-right');
    if (!center || !right) return;
    const fr = isFr();

    const st = {
      brand: 'VELA LABS',
      product: fr ? 'Sérum Collagène Pro' : 'Collagen Glow Serum',
      unitPrice: 49,
      currency: fr ? '€' : '$',
      freeShipThreshold: 75,
      giftLabel: fr ? '🎁 + Mini Trousse Offerte' : '🎁 + Free Travel Gift',
      cta: fr ? 'COMMANDER MON PACK →' : 'ADD BUNDLE TO CART →',
      url: 'https://ia-codestudio.com',
      phone: '33600000000',
      accent: '#10b981'
    };

    center.innerHTML = `<iframe id="bndl-frame" sandbox="allow-scripts allow-popups" style="width:100%;height:100%;min-height:540px;border:none;background:#020617;"></iframe>`;

    const buildHtml = () => {
      const waDigits = String(st.phone || '').replace(/[^0-9]/g, '') || '33600000000';
      return `<!DOCTYPE html>
<html lang="${fr ? 'fr' : 'en'}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>${esc(st.brand)} — Bundle & Upsell Selector</title>
<style>*{box-sizing:border-box;margin:0;padding:0;font-family:Inter,system-ui,sans-serif}body{background:#020617;color:#fff;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:18px}
.box{width:100%;max-width:460px;background:#0f172a;border:1px solid ${st.accent}55;border-radius:24px;padding:24px;box-shadow:0 28px 70px rgba(0,0,0,.7)}
.ship{background:rgba(255,255,255,.05);border-radius:14px;padding:12px 14px;margin-bottom:18px}
.ship-t{font-size:12px;font-weight:800;margin-bottom:8px;display:flex;justify-content:space-between}.bar{height:8px;border-radius:99px;background:rgba(255,255,255,.12);overflow:hidden}
.fill{height:100%;background:linear-gradient(90deg,${st.accent},#06b6d4);transition:width .35s ease}
h1{font-size:1.15rem;font-weight:900;margin-bottom:14px;text-align:center}
.tiers{display:flex;flex-direction:column;gap:10px;margin-bottom:18px}
.tier{position:relative;padding:15px;border-radius:16px;border:2px solid rgba(255,255,255,.12);background:rgba(255,255,255,.03);cursor:pointer;display:flex;justify-content:space-between;align-items:center;transition:.2s}
.tier.act{border-color:${st.accent};background:${st.accent}1f;box-shadow:0 0 24px ${st.accent}33}
.tag{position:absolute;top:-10px;right:14px;padding:3px 10px;border-radius:99px;font-size:10px;font-weight:900;background:${st.accent};color:#022c22}
.tl strong{font-size:.96rem;display:block}.tl small{color:#94a3b8;font-size:.78rem}
.tr{text-align:right}.tr b{font-size:1.25rem;color:#34d399;display:block}.tr s{font-size:.78rem;color:#64748b}
.cta{display:block;width:100%;text-align:center;padding:14px;border-radius:14px;background:linear-gradient(135deg,${st.accent},#06b6d4);color:#022c22;text-decoration:none;font-weight:900;font-size:.95rem;margin-bottom:10px}
.wa{display:block;width:100%;text-align:center;padding:11px;border-radius:12px;background:rgba(16,185,129,.14);border:1px solid #10b98166;color:#6ee7b7;text-decoration:none;font-weight:800;font-size:.82rem}
</style></head><body>
<div class="box">
  <div class="ship"><div class="ship-t"><span id="stxt"></span><span id="spct"></span></div><div class="bar"><div class="fill" id="sfill"></div></div></div>
  <h1>📦 ${esc(st.brand)} — ${esc(st.product)}</h1>
  <div class="tiers" id="tiers"></div>
  <a class="cta" id="ctaBtn" href="${esc(st.url)}" target="_blank" rel="noopener">${esc(st.cta)}</a>
  <a class="wa" id="waBtn" href="#" target="_blank" rel="noopener">💬 ${fr ? 'Commander ce Pack sur WhatsApp' : 'Order Selected Bundle via WhatsApp'}</a>
</div>
<script>(function(){var unit=${Number(st.unitPrice) || 49},cur=${JSON.stringify(st.currency)},thr=${Number(st.freeShipThreshold) || 75},gift=${JSON.stringify(st.giftLabel)},prod=${JSON.stringify(st.product)},wa=${JSON.stringify(waDigits)},fr=${fr ? 'true' : 'false'};
var list=[
  {qty:1,disc:0,label:fr?'1× Pack Découverte':'Buy 1 — Starter',sub:fr?'Prix standard':'Standard price',badge:''},
  {qty:2,disc:0.20,label:fr?'2× Pack Duo (-20%)':'Buy 2 — Save 20%',sub:fr?'Livraison Offerte incluse':'Free Express Shipping',badge:fr?'🔥 LE PLUS POPULAIRE':'🔥 MOST POPULAR'},
  {qty:3,disc:0.35,label:fr?'3× Pack VIP (-35%)':'Buy 3 — Save 35%',sub:gift,badge:fr?'👑 MEILLEURE VALEUR':'👑 BEST VALUE'}
];
var sel=1;
function fmt(n){return cur==='€'?n.toFixed(0)+'€':cur+n.toFixed(0);}
function draw(){
  var tEl=document.getElementById('tiers');tEl.innerHTML='';
  list.forEach(function(it,i){
    var orig=unit*it.qty,tot=orig*(1-it.disc),save=orig-tot;
    var d=document.createElement('div');d.className='tier'+(i===sel?' act':'');
    d.innerHTML=(it.badge?'<span class="tag">'+it.badge+'</span>':'')+'<div class="tl"><strong>'+it.label+'</strong><small>'+it.sub+(save>0?(fr?' · Économie ':' · Save ')+fmt(save):'')+'</small></div><div class="tr"><b>'+fmt(tot)+'</b>'+(save>0?'<s>'+fmt(orig)+'</s>':'')+'</div>';
    d.onclick=function(){sel=i;draw();};tEl.appendChild(d);
  });
  var curItem=list[sel],curTot=unit*curItem.qty*(1-curItem.disc),pct=Math.min(100,Math.round((curTot/thr)*100));
  document.getElementById('sfill').style.width=pct+'%';
  document.getElementById('spct').textContent=pct+'%';
  document.getElementById('stxt').textContent=curTot>=thr?(fr?'🎉 Livraison Gratuite + Bonus Débloqués !':'🎉 Free Shipping + VIP Perks Unlocked!'):(fr?'Ajoutez '+fmt(thr-curTot)+' pour la Livraison Gratuite':'Add '+fmt(thr-curTot)+' more for Free Shipping');
  document.getElementById('waBtn').href='https://wa.me/'+wa+'?text='+encodeURIComponent(prod+' — '+curItem.label+' ('+fmt(curTot)+')');
}
draw();})();<\/script></body></html>`;
    };

    registerExp('bundle-upsell-ad', buildHtml);
    function render() { const f = document.getElementById('bndl-frame'); if (f) f.srcdoc = buildHtml(); }

    right.innerHTML = `<div style="font-weight:900;font-size:14px;color:#34d399;margin-bottom:4px;">📦 ${fr ? 'Pack Bundle & Livraison Gratuite' : 'Bundle & Free-Shipping Upsell'}</div>
      ${ctl(fr ? 'Marque' : 'Brand', `<input id="bn-br" style="${INP_S}" value="${esc(st.brand)}">`)}
      ${ctl(fr ? 'Nom du Produit' : 'Product Name', `<input id="bn-pr" style="${INP_S}" value="${esc(st.product)}">`)}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        ${ctl(fr ? 'Prix Unitaire' : 'Unit Price', `<input id="bn-up" type="number" style="${INP_S}" value="${st.unitPrice}">`)}
        ${ctl(fr ? 'Devise' : 'Currency', `<select id="bn-cu" style="${INP_S}"><option value="$">$ USD</option><option value="€" ${fr ? 'selected' : ''}>€ EUR</option></select>`)}
      </div>
      ${ctl(fr ? 'Seuil Livraison Gratuite' : 'Free Shipping Threshold', `<input id="bn-th" type="number" style="${INP_S}" value="${st.freeShipThreshold}">`)}
      ${ctl(fr ? 'Cadeau Pack 3×' : 'Tier 3 Bonus Gift', `<input id="bn-gf" style="${INP_S}" value="${esc(st.giftLabel)}">`)}
      ${ctl('CTA Text', `<input id="bn-ct" style="${INP_S}" value="${esc(st.cta)}">`)}
      ${ctl('Checkout URL', `<input id="bn-ur" style="${INP_S}" value="${esc(st.url)}">`)}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        ${ctl('WhatsApp #', `<input id="bn-ph" style="${INP_S}" value="${esc(st.phone)}">`)}
        ${ctl(fr ? 'Couleur' : 'Accent', `<input id="bn-co" type="color" value="${st.accent}" style="width:100%;height:34px;border:none;border-radius:8px;">`)}
      </div>
      <button id="bndl-btn-ide" style="${BTN_IDE}">💻 ${fr ? 'Éditer le Code dans IDE' : 'Edit Code in Studio Pro IDE'}</button>
      <button id="bndl-btn-html" data-pro-export="1" style="${BTN_PRI}">📥 ${fr ? 'Exporter Widget HTML5' : 'Export Embeddable HTML5'}</button>`;

    [['bn-br', 'brand'], ['bn-pr', 'product'], ['bn-up', 'unitPrice'], ['bn-cu', 'currency'], ['bn-th', 'freeShipThreshold'], ['bn-gf', 'giftLabel'], ['bn-ct', 'cta'], ['bn-ur', 'url'], ['bn-ph', 'phone'], ['bn-co', 'accent']].forEach(([id, k]) => {
      document.getElementById(id).oninput = (e) => { st[k] = e.target.value; render(); };
    });
    document.getElementById('bndl-btn-ide').onclick = () => sendToIde('Tiered Bundle Upsell Widget', buildHtml());
    document.getElementById('bndl-btn-html').onclick = () => dlFile(buildHtml(), 'tiered-bundle-upsell-widget.html');

    if (window.GeniusUtils && window.GeniusUtils.registerCleanup) {
      window.GeniusUtils.registerCleanup('bundle-upsell-ad', () => { window.bndlStudioInitialized = false; });
    }
    render();
  }

  // =========================================================================
  // 42. LIVE SALES & GEO SOCIAL PROOF TOAST ENGINE (Fomo.com Killer)
  // =========================================================================
  function initLiveSalesToast() {
    if (window.toastStudioInitialized) return;
    window.toastStudioInitialized = true;
    const center = document.getElementById('toast-center');
    const right = document.getElementById('toast-right');
    if (!center || !right) return;
    const fr = isFr();

    const st = {
      theme: 'glass',
      position: 'left',
      intervalSec: 4,
      viewers: 19,
      entries: fr
        ? 'Camille · Paris · Pack Pro VIP · il y a 2 min\nLucas · Lyon · Coffret Duo -20% · il y a 4 min\nSophie · Montréal · Formule Starter · il y a 6 min\nKarim · Bruxelles · Pack Pro VIP · il y a 9 min'
        : 'Emma · New York · VIP Pro Bundle · 2 min ago\nLiam · London · Starter Kit -30% · 4 min ago\nChloe · Toronto · Duo Pack · 6 min ago\nNoah · Austin · VIP Pro Bundle · 9 min ago',
      accent: '#f59e0b'
    };

    center.innerHTML = `<iframe id="toast-frame" sandbox="allow-scripts" style="width:100%;height:100%;min-height:540px;border:none;background:#020617;"></iframe>`;

    function parseEntries() {
      return String(st.entries || '').split('\n').map(l => {
        const p = l.split('·').map(x => x.trim());
        return { name: p[0] || 'Alex', city: p[1] || 'Paris', item: p[2] || 'Pro Pack', ago: p[3] || '2m ago' };
      }).filter(x => x.name);
    }

    function buildEmbedScript() {
      const items = JSON.stringify(parseEntries());
      const side = st.position === 'right' ? 'right:18px;' : 'left:18px;';
      const bgMap = {
        glass: 'rgba(15,23,42,0.88);backdrop-filter:blur(14px);color:#fff;border:1px solid rgba(255,255,255,0.16);',
        cyber: '#050816;color:#fff;border:1px solid #00f0ff;box-shadow:0 0 24px rgba(0,240,255,0.28);',
        gold: 'linear-gradient(135deg,#1c1917,#0c0a09);color:#fef3c7;border:1px solid #f59e0b;',
        light: '#ffffff;color:#0f172a;border:1px solid #e2e8f0;',
        slate: '#1e293b;color:#f8fafc;border:1px solid #334155;'
      };
      const boxCss = bgMap[st.theme] || bgMap.glass;
      return `<script>(function(){var d=${items},i=0,ms=${Math.max(2, Number(st.intervalSec) || 4) * 1000};
var el=document.createElement('div');el.style.cssText='position:fixed;bottom:18px;${side}z-index:99999;max-width:320px;padding:12px 15px;border-radius:16px;font-family:Inter,system-ui,sans-serif;font-size:12.5px;display:flex;align-items:center;gap:11px;box-shadow:0 18px 45px rgba(0,0,0,.45);transition:all .38s ease;transform:translateY(24px);opacity:0;background:${boxCss}';
document.body.appendChild(el);
function show(){var x=d[i++%d.length];el.innerHTML='<div style="width:38px;height:38px;border-radius:12px;background:${st.accent}28;border:1px solid ${st.accent};display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0">🔥</div><div><div style="font-weight:800">'+x.name+' <span style="opacity:.7;font-weight:600">('+x.city+')</span></div><div style="opacity:.92;margin-top:2px">'+(${fr ? '"A commandé "' : '"Just ordered "'})+'<strong>'+x.item+'</strong></div><div style="font-size:10.5px;opacity:.7;margin-top:3px">✅ Verified · '+x.ago+'</div></div>';el.style.opacity='1';el.style.transform='translateY(0)';setTimeout(function(){el.style.opacity='0';el.style.transform='translateY(24px)';},Math.max(1800,ms-900));}
setTimeout(function(){show();setInterval(show,ms);},600);})();<\/script>`;
    }

    const buildHtml = () => `<!DOCTYPE html>
<html lang="${fr ? 'fr' : 'en'}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>Live Social Proof Toast Preview</title>
<style>*{box-sizing:border-box;margin:0;padding:0;font-family:Inter,system-ui,sans-serif}body{background:#020617;color:#fff;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;gap:16px}
.pill{padding:9px 18px;border-radius:99px;background:rgba(16,185,129,.14);border:1px solid #10b98166;color:#6ee7b7;font-size:13px;font-weight:800}
.mock{width:100%;max-width:480px;background:rgba(255,255,255,.03);border:1px dashed rgba(255,255,255,.14);border-radius:20px;padding:28px;text-align:center;color:#94a3b8;font-size:13px}</style></head><body>
<div class="pill">👀 ${Number(st.viewers) || 18} ${fr ? 'personnes consultent cette offre en direct' : 'people are viewing this offer right now'}</div>
<div class="mock">${fr ? 'Aperçu Live — Les notifications sociales apparaissent automatiquement en bas de page 👇' : 'Live Preview — Social proof toasts trigger automatically in the corner below 👇'}</div>
${buildEmbedScript()}</body></html>`;

    registerExp('live-sales-toast', buildHtml);
    function render() { const f = document.getElementById('toast-frame'); if (f) f.srcdoc = buildHtml(); }

    right.innerHTML = `<div style="font-weight:900;font-size:14px;color:#fbbf24;margin-bottom:4px;">🔔 ${fr ? 'Notifications Ventes Live (Fomo)' : 'Live Sales Proof Toast Engine'}</div>
      ${ctl(fr ? 'Style de Notification' : 'Toast Style Theme', `<select id="ts-th" style="${INP_S}">
        <option value="glass">💎 Apple Glassmorphism</option>
        <option value="cyber">⚡ Cyber Neon Dark</option>
        <option value="gold">👑 Luxury Gold</option>
        <option value="light">☀️ Clean Light E-Commerce</option>
        <option value="slate">🌑 Minimal Dark Slate</option>
      </select>`)}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        ${ctl(fr ? 'Position' : 'Corner', `<select id="ts-pos" style="${INP_S}"><option value="left">Bottom Left</option><option value="right">Bottom Right</option></select>`)}
        ${ctl(fr ? 'Intervalle (sec)' : 'Interval (sec)', `<input id="ts-int" type="number" min="2" max="20" style="${INP_S}" value="${st.intervalSec}">`)}
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        ${ctl(fr ? 'Visiteurs Actifs' : 'Live Viewers', `<input id="ts-vw" type="number" style="${INP_S}" value="${st.viewers}">`)}
        ${ctl(fr ? 'Accent' : 'Accent', `<input id="ts-col" type="color" value="${st.accent}" style="width:100%;height:34px;border:none;border-radius:8px;">`)}
      </div>
      ${ctl(fr ? 'Ventes (Nom · Ville · Produit · Temps)' : 'Sales Feed (Name · City · Item · Time)', `<textarea id="ts-en" rows="5" style="${INP_S}">${esc(st.entries)}</textarea>`)}
      <button id="toast-btn-copy" data-pro-export="1" style="${BTN_PRI}">📋 ${fr ? 'Copier le <script> Ultra-Léger' : 'Copy 1-Line <script> Snippet'}</button>
      <button id="toast-btn-ide" style="${BTN_IDE}">💻 ${fr ? 'Éditer le Code dans IDE' : 'Edit Code in Studio Pro IDE'}</button>
      <button id="toast-btn-html" data-pro-export="1" style="${BTN_SEC}">📥 ${fr ? 'Exporter Page Démo HTML5' : 'Export Full HTML5 Demo'}</button>`;

    [['ts-th', 'theme'], ['ts-pos', 'position'], ['ts-int', 'intervalSec'], ['ts-vw', 'viewers'], ['ts-col', 'accent'], ['ts-en', 'entries']].forEach(([id, k]) => {
      document.getElementById(id).oninput = (e) => { st[k] = e.target.value; render(); };
    });
    document.getElementById('toast-btn-copy').onclick = () => copyCodeGated(buildEmbedScript(), fr ? '✅ Script Fomo copié !' : '✅ Embed <script> copied!');
    document.getElementById('toast-btn-ide').onclick = () => sendToIde('Live Social Proof Toast Engine', buildHtml());
    document.getElementById('toast-btn-html').onclick = () => dlFile(buildHtml(), 'live-sales-social-proof-toast.html');

    if (window.GeniusUtils && window.GeniusUtils.registerCleanup) {
      window.GeniusUtils.registerCleanup('live-sales-toast', () => { window.toastStudioInitialized = false; });
    }
    render();
  }

  // =========================================================================
  // 43. EMAIL-SAFE PROMO BANNER & EXECUTIVE SIGNATURE STUDIO
  // =========================================================================
  function initEmailPromo() {
    if (window.emlStudioInitialized) return;
    window.emlStudioInitialized = true;
    const center = document.getElementById('eml-center');
    const right = document.getElementById('eml-right');
    if (!center || !right) return;
    const fr = isFr();

    const st = {
      mode: 'promo',
      brand: 'IA CODE STUDIO',
      headline: fr ? 'VENTES PRIVÉES : -30% CE WEEK-END' : 'PRIVATE VIP SALE: 30% OFF THIS WEEKEND',
      body: fr ? 'Profitez de notre offre exclusive avant dimanche minuit. Compatible Gmail, Outlook & Apple Mail.' : 'Unlock our exclusive subscriber drop before Sunday midnight. 100% Gmail, Outlook & Apple Mail safe.',
      code: 'MAIL30',
      cta: fr ? 'ACTIVER MON CODE -30% →' : 'CLAIM MY 30% OFF →',
      url: 'https://ia-codestudio.com',
      personName: fr ? 'Alex Laurent' : 'Alex Carter',
      personRole: fr ? 'Fondateur & Directeur Créatif' : 'Founder & Creative Director',
      personEmail: 'hello@ia-codestudio.com',
      personPhone: '+1 (555) 234-5678',
      accent: '#7c3aed'
    };

    center.innerHTML = `<iframe id="eml-frame" sandbox="allow-popups" style="width:100%;height:100%;min-height:540px;border:none;background:#0f172a;"></iframe>`;

    const buildEmailSnippet = () => {
      if (st.mode === 'signature') {
        return `<table cellpadding="0" cellspacing="0" border="0" style="font-family:Arial,Helvetica,sans-serif;max-width:520px;width:100%;border:1px solid #e2e8f0;border-radius:14px;background:#ffffff;color:#0f172a;overflow:hidden;">
  <tr>
    <td style="padding:18px 20px;">
      <table cellpadding="0" cellspacing="0" border="0" width="100%">
        <tr>
          <td width="64" valign="top" style="padding-right:14px;">
            <div style="width:56px;height:56px;border-radius:50%;background:${st.accent};color:#ffffff;font-size:22px;font-weight:900;text-align:center;line-height:56px;">${esc(st.personName.slice(0, 2).toUpperCase())}</div>
          </td>
          <td valign="top">
            <div style="font-size:17px;font-weight:800;color:#0f172a;">${esc(st.personName)}</div>
            <div style="font-size:12px;font-weight:700;color:${st.accent};margin-top:2px;">${esc(st.personRole)} · ${esc(st.brand)}</div>
            <div style="font-size:12px;color:#475569;margin-top:8px;">✉️ ${esc(st.personEmail)} &nbsp;|&nbsp; 📞 ${esc(st.personPhone)}</div>
          </td>
        </tr>
      </table>
    </td>
  </tr>
  <tr>
    <td style="background:${st.accent};padding:12px 20px;color:#ffffff;">
      <table cellpadding="0" cellspacing="0" border="0" width="100%">
        <tr>
          <td style="font-size:12px;font-weight:700;">⚡ ${esc(st.headline)}</td>
          <td align="right"><a href="${esc(st.url)}" target="_blank" rel="noopener" style="display:inline-block;padding:7px 14px;border-radius:8px;background:#ffffff;color:${st.accent};font-size:11px;font-weight:800;text-decoration:none;">${esc(st.cta)}</a></td>
        </tr>
      </table>
    </td>
  </tr>
</table>`;
      }
      return `<table cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:580px;margin:0 auto;font-family:Arial,Helvetica,sans-serif;background:#0f172a;color:#ffffff;border-radius:18px;border:2px solid ${st.accent};overflow:hidden;">
  <tr>
    <td align="center" style="padding:28px 26px 14px 26px;">
      <div style="display:inline-block;padding:5px 14px;border-radius:99px;background:${st.accent};color:#ffffff;font-size:11px;font-weight:800;letter-spacing:1px;">⚡ ${esc(st.brand.toUpperCase())}</div>
      <h1 style="margin:16px 0 10px 0;font-size:24px;line-height:1.25;color:#ffffff;">${esc(st.headline)}</h1>
      <p style="margin:0 0 18px 0;font-size:14px;line-height:1.55;color:#cbd5e1;">${esc(st.body)}</p>
      <table cellpadding="0" cellspacing="0" border="0" style="margin:0 auto 20px auto;">
        <tr>
          <td style="padding:11px 24px;border:2px dashed #fde047;border-radius:10px;background:#1e293b;color:#fde047;font-size:18px;font-weight:900;letter-spacing:2px;">${esc(st.code.toUpperCase())}</td>
        </tr>
      </table>
      <a href="${esc(st.url)}" target="_blank" rel="noopener" style="display:inline-block;padding:14px 32px;border-radius:10px;background:${st.accent};color:#ffffff;font-size:15px;font-weight:800;text-decoration:none;">${esc(st.cta)}</a>
    </td>
  </tr>
  <tr>
    <td align="center" style="padding:12px 20px 22px 20px;font-size:11px;color:#64748b;">100% Email-Safe Table HTML · Gmail · Outlook · Apple Mail · Klaviyo</td>
  </tr>
</table>`;
    };

    const buildHtml = () => `<!DOCTYPE html><html lang="${fr ? 'fr' : 'en'}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>${esc(st.brand)} — Email Promo HTML</title></head><body style="margin:0;padding:28px 16px;background:#e2e8f0;">${buildEmailSnippet()}</body></html>`;

    registerExp('email-promo-studio', buildHtml);
    function render() { const f = document.getElementById('eml-frame'); if (f) f.srcdoc = buildHtml(); }

    right.innerHTML = `<div style="font-weight:900;font-size:14px;color:#a78bfa;margin-bottom:4px;">📧 ${fr ? 'Promo Email & Signature Pro' : 'Email-Safe Promo & Signature'}</div>
      ${ctl(fr ? 'Type d’Email' : 'Email Mode', `<select id="em-mode" style="${INP_S}">
        <option value="promo">🏷️ Newsletter Promo Banner + Coupon</option>
        <option value="signature">🪪 Executive Email Signature + CTA</option>
      </select>`)}
      ${ctl(fr ? 'Marque / Société' : 'Brand / Company', `<input id="em-br" style="${INP_S}" value="${esc(st.brand)}">`)}
      ${ctl(fr ? 'Titre Promo' : 'Promo Headline', `<input id="em-hl" style="${INP_S}" value="${esc(st.headline)}">`)}
      ${ctl(fr ? 'Texte Email' : 'Email Body Copy', `<textarea id="em-bd" rows="2" style="${INP_S}">${esc(st.body)}</textarea>`)}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        ${ctl(fr ? 'Code Promo' : 'Coupon Code', `<input id="em-cd" style="${INP_S}" value="${esc(st.code)}">`)}
        ${ctl('CTA Text', `<input id="em-ct" style="${INP_S}" value="${esc(st.cta)}">`)}
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        ${ctl(fr ? 'Nom (Signature)' : 'Name (Signature)', `<input id="em-pn" style="${INP_S}" value="${esc(st.personName)}">`)}
        ${ctl(fr ? 'Poste' : 'Role', `<input id="em-pr" style="${INP_S}" value="${esc(st.personRole)}">`)}
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        ${ctl('Email', `<input id="em-pe" style="${INP_S}" value="${esc(st.personEmail)}">`)}
        ${ctl('Phone', `<input id="em-pp" style="${INP_S}" value="${esc(st.personPhone)}">`)}
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        ${ctl('Target URL', `<input id="em-ur" style="${INP_S}" value="${esc(st.url)}">`)}
        ${ctl(fr ? 'Couleur' : 'Brand Color', `<input id="em-co" type="color" value="${st.accent}" style="width:100%;height:34px;border:none;border-radius:8px;">`)}
      </div>
      <button id="eml-btn-copy" data-pro-export="1" style="${BTN_PRI}">📋 ${fr ? 'Copier HTML Email-Safe (Gmail/Klaviyo)' : 'Copy Email-Safe HTML Table'}</button>
      <button id="eml-btn-ide" style="${BTN_IDE}">💻 ${fr ? 'Éditer le Code dans IDE' : 'Edit Code in Studio Pro IDE'}</button>
      <button id="eml-btn-html" data-pro-export="1" style="${BTN_SEC}">📥 ${fr ? 'Télécharger Fichier .HTML' : 'Download Email .HTML'}</button>`;

    [['em-mode', 'mode'], ['em-br', 'brand'], ['em-hl', 'headline'], ['em-bd', 'body'], ['em-cd', 'code'], ['em-ct', 'cta'], ['em-pn', 'personName'], ['em-pr', 'personRole'], ['em-pe', 'personEmail'], ['em-pp', 'personPhone'], ['em-ur', 'url'], ['em-co', 'accent']].forEach(([id, k]) => {
      document.getElementById(id).oninput = (e) => { st[k] = e.target.value; render(); };
    });
    document.getElementById('eml-btn-copy').onclick = () => copyCodeGated(buildEmailSnippet(), fr ? '✅ HTML Email-Safe copié !' : '✅ Email-Safe HTML copied!');
    document.getElementById('eml-btn-ide').onclick = () => sendToIde('Email-Safe Promo & Signature', buildHtml());
    document.getElementById('eml-btn-html').onclick = () => dlFile(buildHtml(), 'email-safe-promo-template.html');

    if (window.GeniusUtils && window.GeniusUtils.registerCleanup) {
      window.GeniusUtils.registerCleanup('email-promo-studio', () => { window.emlStudioInitialized = false; });
    }
    render();
  }

  // =========================================================================
  // 44. LINKEDIN & INSTAGRAM 6-SLIDE CAROUSEL AD STUDIO (PNG ZIP + PDF HTML)
  // =========================================================================
  function initSocialCarousel() {
    if (window.carStudioInitialized) return;
    window.carStudioInitialized = true;
    const center = document.getElementById('car-center');
    const right = document.getElementById('car-right');
    if (!center || !right) return;
    const fr = isFr();

    const st = {
      theme: 'cyber',
      handle: '@iacodestudio',
      topic: fr ? 'Comment tripler vos ventes avec des pubs interactives' : '5 Interactive Ad Tricks That 3x Your ROAS',
      accent: '#38bdf8',
      curSlide: 0,
      slides: fr ? [
        { tag: 'HOOK · SWIPE →', title: '5 Secrets de Pubs Interactives qui Triplent vos Ventes', body: 'Arrêtez les bannières ignorées. Voici la méthode exacte utilisée par les top marques en 2026.' },
        { tag: '01 · LE PROBLÈME', title: '92% des internautes ignorent les pubs statiques', body: 'La cécité publicitaire tue votre ROAS. Il faut créer une micro-action dans les 2 premières secondes.' },
        { tag: '02 · FORMAT VIRAL', title: 'Utilisez des conversations Fake Chat & Preuve 1★', body: 'Les formats natifs type iMessage ou réponse commentaire doublent le temps de visionnage.' },
        { tag: '03 · GAMIFICATION', title: 'Transformez votre promo en jeu (Peel / Wheel)', body: 'Décoller un sticker 3D ou tourner une roue augmente le taux de capture de leads de +240%.' },
        { tag: '04 · PREUVE SOCIALE', title: 'Ajoutez des avis 5★ et notifications live', body: 'La transparence immédiate élimine les doutes au moment exact du passage en caisse.' },
        { tag: '05 · ACTION', title: 'Créez ces 44 formats en 60 secondes ⚡', body: 'Essayez gratuitement sur IA-CODESTUDIO.COM — Sauvegardez ce carrousel pour plus tard !' }
      ] : [
        { tag: 'HOOK · SWIPE →', title: '5 Interactive Ad Formats That 3x Your Conversion Rate', body: 'Stop burning budget on static banners people scroll past. Use this 2026 playbook instead.' },
        { tag: '01 · THE PROBLEM', title: '92% of scrollers suffer from banner blindness', body: 'Passive ads lose attention in 0.8 seconds. High-ROAS brands trigger a micro-interaction immediately.' },
        { tag: '02 · NATIVE UGC', title: 'Lead with Fake Chat & 1-Star Review Hooks', body: 'Native iMessage threads and bold comment-reply stickers double thumb-stop rate on Reels & TikTok.' },
        { tag: '03 · GAMIFY IT', title: 'Turn discounts into a 3D Peel or Spin moment', body: 'Interactive reveal mechanics lift email & WhatsApp lead capture by up to +240%.' },
        { tag: '04 · SOCIAL PROOF', title: 'Stack 5-Star Walls & Live Order Toasts', body: 'Verified social proof near your checkout button eliminates last-second buyer hesitation.' },
        { tag: '05 · YOUR TURN', title: 'Build all 44 ad formats in 60 seconds ⚡', body: 'Try live at IA-CODESTUDIO.COM — Bookmark & share this carousel with your marketing team!' }
      ]
    };

    center.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;gap:12px;width:100%;">
      <canvas id="car-canvas" width="540" height="675" style="max-height:74vh;max-width:95%;border-radius:20px;border:2px solid rgba(56,189,248,0.35);box-shadow:0 28px 75px rgba(0,0,0,0.8);"></canvas>
      <div style="display:flex;align-items:center;gap:12px;">
        <button id="car-prev" style="padding:7px 14px;border-radius:8px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.08);color:#fff;font-weight:800;cursor:pointer;">← Prev</button>
        <span id="car-ind" style="font-size:13px;font-weight:800;color:#fde047;">1 / 6</span>
        <button id="car-next" style="padding:7px 14px;border-radius:8px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.08);color:#fff;font-weight:800;cursor:pointer;">Next →</button>
      </div>
    </div>`;

    const canvas = document.getElementById('car-canvas');
    const ctx = canvas.getContext('2d');

    function drawSlideOn(targetCtx, W, H, slideIdx) {
      const sl = st.slides[slideIdx] || st.slides[0];
      const total = st.slides.length;
      const themes = {
        cyber: { bg1: '#020617', bg2: '#1e1b4b', fg: '#ffffff', sub: '#cbd5e1', pillBg: st.accent + '28', pillTx: st.accent },
        swiss: { bg1: '#f8fafc', bg2: '#e2e8f0', fg: '#0f172a', sub: '#334155', pillBg: '#0f172a', pillTx: '#ffffff' },
        gold: { bg1: '#0c0a09', bg2: '#292524', fg: '#fef3c7', sub: '#d6d3d1', pillBg: 'rgba(245,158,11,0.2)', pillTx: '#fbbf24' },
        saas: { bg1: '#0b1120', bg2: '#064e3b', fg: '#ffffff', sub: '#a7f3d0', pillBg: 'rgba(16,185,129,0.22)', pillTx: '#34d399' }
      };
      const th = themes[st.theme] || themes.cyber;
      const bg = targetCtx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, th.bg1);
      bg.addColorStop(1, th.bg2);
      targetCtx.fillStyle = bg;
      targetCtx.fillRect(0, 0, W, H);

      // Decorative accent corner circle
      targetCtx.fillStyle = st.accent + '24';
      targetCtx.beginPath(); targetCtx.arc(W * 0.88, H * 0.14, W * 0.28, 0, Math.PI * 2); targetCtx.fill();

      // Top bar: Tag pill + Slide counter
      targetCtx.fillStyle = th.pillBg;
      targetCtx.beginPath(); targetCtx.roundRect(W * 0.08, H * 0.08, W * 0.48, H * 0.055, 99); targetCtx.fill();
      targetCtx.fillStyle = th.pillTx;
      targetCtx.font = `900 ${Math.round(W * 0.026)}px Inter,sans-serif`;
      targetCtx.textAlign = 'left';
      targetCtx.fillText(sl.tag.toUpperCase().slice(0, 24), W * 0.115, H * 0.115);

      targetCtx.textAlign = 'right';
      targetCtx.fillStyle = th.sub;
      targetCtx.font = `800 ${Math.round(W * 0.03)}px Inter,sans-serif`;
      targetCtx.fillText(`0${slideIdx + 1} / 0${total}`, W * 0.92, H * 0.115);

      // Progress bar
      targetCtx.fillStyle = 'rgba(148,163,184,0.22)';
      targetCtx.fillRect(W * 0.08, H * 0.16, W * 0.84, H * 0.008);
      targetCtx.fillStyle = st.accent;
      targetCtx.fillRect(W * 0.08, H * 0.16, W * 0.84 * ((slideIdx + 1) / total), H * 0.008);

      // Title
      targetCtx.textAlign = 'left';
      targetCtx.fillStyle = th.fg;
      targetCtx.font = `900 ${Math.round(W * 0.072)}px Outfit,Inter,sans-serif`;
      const tLines = wrapLines(targetCtx, sl.title, W * 0.84, 4);
      tLines.forEach((ln, i) => targetCtx.fillText(ln, W * 0.08, H * 0.31 + i * (W * 0.092)));

      // Body
      targetCtx.fillStyle = th.sub;
      targetCtx.font = `500 ${Math.round(W * 0.04)}px Inter,sans-serif`;
      const bStart = H * 0.34 + tLines.length * (W * 0.092) + H * 0.03;
      const bLines = wrapLines(targetCtx, sl.body, W * 0.84, 5);
      bLines.forEach((ln, i) => targetCtx.fillText(ln, W * 0.08, bStart + i * (W * 0.056)));

      // Footer bar
      targetCtx.fillStyle = st.accent;
      targetCtx.fillRect(W * 0.08, H * 0.87, W * 0.14, 4);
      targetCtx.fillStyle = th.fg;
      targetCtx.font = `800 ${Math.round(W * 0.03)}px Inter,sans-serif`;
      targetCtx.fillText(st.handle, W * 0.08, H * 0.925);

      targetCtx.textAlign = 'right';
      targetCtx.fillStyle = st.accent;
      targetCtx.font = `900 ${Math.round(W * 0.028)}px Inter,sans-serif`;
      targetCtx.fillText(slideIdx < total - 1 ? 'SWIPE →' : 'SAVE & SHARE ★', W * 0.92, H * 0.925);
    }

    function render() {
      drawSlideOn(ctx, canvas.width, canvas.height, st.curSlide);
      const ind = document.getElementById('car-ind');
      if (ind) ind.textContent = `${st.curSlide + 1} / ${st.slides.length}`;
      const sl = st.slides[st.curSlide];
      const tagIn = document.getElementById('car-stag');
      const ttlIn = document.getElementById('car-sttl');
      const bdyIn = document.getElementById('car-sbdy');
      if (tagIn && document.activeElement !== tagIn) tagIn.value = sl.tag;
      if (ttlIn && document.activeElement !== ttlIn) ttlIn.value = sl.title;
      if (bdyIn && document.activeElement !== bdyIn) bdyIn.value = sl.body;
    }

    function autoGenerateFromTopic() {
      const t = st.topic.trim() || (fr ? 'Votre Offre' : 'Your Offer');
      st.slides = fr ? [
        { tag: 'HOOK · SWIPE →', title: t, body: 'Le guide visuel rapide en 5 étapes à sauvegarder dès maintenant.' },
        { tag: '01 · LE CONSTAT', title: 'Pourquoi la méthode classique bloque vos résultats', body: 'La plupart perdent du temps sur des outils lents au lieu de tester vite.' },
        { tag: '02 · LA SOLUTION', title: 'Passez à une exécution rapide et mesurable', body: `Appliquez "${t}" avec des visuels clairs et un appel à l'action direct.` },
        { tag: '03 · L’ASTUCE PRO', title: 'Ajoutez urgence + preuve sociale vérifiée', body: 'Associez un chiffre concret, une garantie simple et un bouton sans friction.' },
        { tag: '04 · RÉSULTAT', title: 'Plus de clics, moins de budget gaspillé', body: 'Testez 2 variantes cette semaine et gardez la gagnante.' },
        { tag: '05 · PASSER À L’ACTION', title: 'Prêt à lancer votre campagne ? 🚀', body: `Suivez ${st.handle} et cliquez le lien en bio pour démarrer aujourd’hui !` }
      ] : [
        { tag: 'HOOK · SWIPE →', title: t, body: 'The quick 5-step visual playbook worth saving for your next campaign.' },
        { tag: '01 · THE MISTAKE', title: 'Why old playbooks stall your growth', body: 'Most teams spend weeks polishing static assets instead of launching interactive tests.' },
        { tag: '02 · THE SHIFT', title: 'Focus on high-intent visual hooks first', body: `Apply "${t}" with punchy headlines and zero-friction calls to action.` },
        { tag: '03 · PRO TIP', title: 'Stack urgency with instant social proof', body: 'Combine real numbers, clear savings, and a 1-tap offer claim.' },
        { tag: '04 · THE PAYOFF', title: 'Higher CTR & lower acquisition cost', body: 'Launch 2 variants this week and scale the winner automatically.' },
        { tag: '05 · NEXT STEP', title: 'Ready to launch yours today? 🚀', body: `Follow ${st.handle} and tap the link in bio to start right now!` }
      ];
      st.curSlide = 0;
      render();
    }

    async function exportPngZip() {
      if (window.IAProGuard && !window.IAProGuard.isPro()) {
        if (typeof window.showPremiumModal === 'function') window.showPremiumModal();
        return;
      }
      if (typeof JSZip === 'undefined') {
        if (window.GeniusUtils && window.GeniusUtils.showToast) window.GeniusUtils.showToast('JSZip unavailable', 'error');
        return;
      }
      const zip = new JSZip();
      const off = document.createElement('canvas');
      off.width = 1080; off.height = 1350;
      const octx = off.getContext('2d');
      for (let i = 0; i < st.slides.length; i++) {
        drawSlideOn(octx, 1080, 1350, i);
        const dataUrl = off.toDataURL('image/png');
        zip.file(`slide-0${i + 1}-1080x1350.png`, dataUrl.split(',')[1], { base64: true });
      }
      const blob = await zip.generateAsync({ type: 'blob' });
      if (window.GeniusUtils && window.GeniusUtils.safeDownloadBlob) {
        window.GeniusUtils.safeDownloadBlob(blob, 'social-carousel-1080x1350-hd.zip');
      }
    }

    const buildHtml = () => {
      const cards = st.slides.map((sl, i) => `<section class="slide"><div class="top"><span class="pill">${esc(sl.tag)}</span><span>0${i + 1} / 0${st.slides.length}</span></div><h2>${esc(sl.title)}</h2><p>${esc(sl.body)}</p><div class="ft"><span>${esc(st.handle)}</span><strong>${i < st.slides.length - 1 ? 'SWIPE →' : 'SAVE ★'}</strong></div></section>`).join('');
      return `<!DOCTYPE html><html lang="${fr ? 'fr' : 'en'}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>${esc(st.topic)} — Carousel Deck</title>
<style>*{box-sizing:border-box;margin:0;padding:0;font-family:Inter,system-ui,sans-serif}body{background:#020617;color:#fff;padding:24px;display:flex;flex-direction:column;align-items:center;gap:20px}
.bar{display:flex;gap:10px}.btn{padding:10px 18px;border-radius:10px;border:none;background:${st.accent};color:#020617;font-weight:900;cursor:pointer}
.deck{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:18px;width:100%;max-width:1080px}
.slide{aspect-ratio:4/5;border-radius:20px;padding:28px;background:linear-gradient(150deg,#0f172a,#1e1b4b);border:2px solid ${st.accent}55;display:flex;flex-direction:column;justify-content:space-between;page-break-after:always}
.top,.ft{display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:800;color:#94a3b8}
.pill{padding:5px 12px;border-radius:99px;background:${st.accent}28;color:${st.accent}}.slide h2{font-size:1.55rem;line-height:1.2}.slide p{font-size:.95rem;line-height:1.55;color:#cbd5e1}
@media print{body{background:#fff;padding:0}.bar{display:none}.deck{display:block}.slide{width:100vw;height:100vh;border-radius:0;border:none}}</style></head><body>
<div class="bar"><button class="btn" onclick="window.print()">🖨️ ${fr ? 'Exporter PDF LinkedIn (Print to PDF)' : 'Save as LinkedIn PDF (Print to PDF)'}</button></div>
<div class="deck">${cards}</div></body></html>`;
    };

    registerExp('social-carousel-ad', buildHtml);

    right.innerHTML = `<div style="font-weight:900;font-size:14px;color:#38bdf8;margin-bottom:4px;">🎠 ${fr ? 'Carrousel LinkedIn & Instagram' : 'LinkedIn & IG Carousel Maker'}</div>
      ${ctl(fr ? 'Sujet du Carrousel (Générateur 6 Slides)' : 'Carousel Topic (Auto 6-Slide Gen)', `<input id="car-top" style="${INP_S}" value="${esc(st.topic)}">`)}
      <button id="car-autogen" style="${BTN_SEC}">✨ ${fr ? 'Auto-Générer les 6 Slides' : 'Auto-Generate 6-Slide Funnel'}</button>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        ${ctl(fr ? 'Thème Design' : 'Design Theme', `<select id="car-th" style="${INP_S}">
          <option value="cyber">⚡ Cyber Neon</option>
          <option value="swiss">📰 Editorial Swiss Light</option>
          <option value="gold">👑 Luxury Gold</option>
          <option value="saas">💎 Clean Emerald SaaS</option>
        </select>`)}
        ${ctl(fr ? 'Couleur Accent' : 'Accent', `<input id="car-col" type="color" value="${st.accent}" style="width:100%;height:34px;border:none;border-radius:8px;">`)}
      </div>
      ${ctl(fr ? 'Signature / Handle' : 'Brand Handle', `<input id="car-hnd" style="${INP_S}" value="${esc(st.handle)}">`)}
      <div style="padding:10px;border-radius:12px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);display:flex;flex-direction:column;gap:7px;">
        <div style="font-size:11px;font-weight:900;color:#fde047;">✏️ ${fr ? 'Éditer la Slide Active' : 'Edit Active Slide'}</div>
        <input id="car-stag" style="${INP_S}" placeholder="Slide Badge">
        <input id="car-sttl" style="${INP_S}" placeholder="Slide Headline">
        <textarea id="car-sbdy" rows="3" style="${INP_S}" placeholder="Slide Body"></textarea>
      </div>
      <button id="car-btn-zip" data-pro-export="1" style="${BTN_PRI}">📦 ${fr ? 'Exporter 6 Slides PNG HD (ZIP)' : 'Export 6 HD PNGs (1080×1350 ZIP)'}</button>
      <button id="car-btn-ide" style="${BTN_IDE}">💻 ${fr ? 'Éditer le Code dans IDE' : 'Edit Code in Studio Pro IDE'}</button>
      <button id="car-btn-html" data-pro-export="1" style="${BTN_SEC}">📥 ${fr ? 'Exporter HTML / PDF LinkedIn' : 'Export Interactive HTML / PDF Deck'}</button>`;

    document.getElementById('car-prev').onclick = () => { st.curSlide = (st.curSlide + st.slides.length - 1) % st.slides.length; render(); };
    document.getElementById('car-next').onclick = () => { st.curSlide = (st.curSlide + 1) % st.slides.length; render(); };
    document.getElementById('car-top').oninput = (e) => { st.topic = e.target.value; };
    document.getElementById('car-autogen').onclick = autoGenerateFromTopic;
    document.getElementById('car-th').onchange = (e) => { st.theme = e.target.value; render(); };
    document.getElementById('car-col').oninput = (e) => { st.accent = e.target.value; render(); };
    document.getElementById('car-hnd').oninput = (e) => { st.handle = e.target.value; render(); };
    document.getElementById('car-stag').oninput = (e) => { st.slides[st.curSlide].tag = e.target.value; render(); };
    document.getElementById('car-sttl').oninput = (e) => { st.slides[st.curSlide].title = e.target.value; render(); };
    document.getElementById('car-sbdy').oninput = (e) => { st.slides[st.curSlide].body = e.target.value; render(); };
    document.getElementById('car-btn-zip').onclick = exportPngZip;
    document.getElementById('car-btn-ide').onclick = () => sendToIde('Social Carousel Ad Deck', buildHtml());
    document.getElementById('car-btn-html').onclick = () => dlFile(buildHtml(), 'linkedin-instagram-carousel-deck.html');

    if (window.GeniusUtils && window.GeniusUtils.registerCleanup) {
      window.GeniusUtils.registerCleanup('social-carousel-ad', () => { window.carStudioInitialized = false; });
    }
    render();
  }

  // Chain cleanly onto window.renderTab
  const prevRenderTab = window.renderTab;
  window.renderTab = function (id) {
    if (typeof prevRenderTab === 'function') prevRenderTab(id);
    if (id === 'video-bubble-widget') initVideoBubble();
    else if (id === 'bundle-upsell-ad') initBundleUpsell();
    else if (id === 'live-sales-toast') initLiveSalesToast();
    else if (id === 'email-promo-studio') initEmailPromo();
    else if (id === 'social-carousel-ad') initSocialCarousel();
  };
})();
