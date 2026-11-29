/**
 * IA Code Studio — Free 9:16 Viral Reel Recorder (Watermarked Organic Growth Loop)
 * Captures the live 3D/WebGL/Canvas scene onto a 1080x1920 vertical frame with
 * "ia-codestudio.com" branding and downloads a TikTok / IG Reels / YouTube Shorts clip.
 */
(function () {
  'use strict';

  const RW = 1080;
  const RH = 1920;
  const DURATION_SEC = 10;
  let isRecording = false;

  function detectLang() {
    try {
      const active = document.querySelector('.lang-btn.active');
      if (active && active.getAttribute('data-lang') === 'fr') return 'fr';
      if (document.documentElement.lang && document.documentElement.lang.toLowerCase().startsWith('fr')) return 'fr';
    } catch (_) {}
    return 'en';
  }

  function findSourceCanvas() {
    const preferred = [
      document.getElementById('three-canvas'),
      document.querySelector('#viewport-canvas-stage canvas'),
      document.querySelector('#webgl-container canvas'),
      document.querySelector('canvas')
    ];
    for (const c of preferred) {
      if (c && c.width > 100 && c.height > 100) return c;
    }
    return null;
  }

  function showStatusToast(msg, isErr) {
    let el = document.getElementById('ia-viral-reel-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'ia-viral-reel-toast';
      el.style.cssText = 'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);z-index:99999;padding:12px 22px;border-radius:999px;font:700 13px/1.3 "Segoe UI",system-ui,sans-serif;color:#fff;box-shadow:0 10px 30px rgba(0,0,0,.55);transition:opacity .25s;pointer-events:none;text-align:center;max-width:90vw;';
      document.body.appendChild(el);
    }
    el.style.background = isErr ? 'rgba(225,29,72,0.94)' : 'rgba(6,182,212,0.94)';
    el.style.border = isErr ? '1px solid #fb7185' : '1px solid #67e8f9';
    el.textContent = msg;
    el.style.opacity = '1';
    clearTimeout(el._t);
    el._t = setTimeout(() => { el.style.opacity = '0'; }, 3800);
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function pickMimeType() {
    const candidates = [
      'video/webm;codecs=vp9',
      'video/webm;codecs=vp8',
      'video/webm',
      'video/mp4'
    ];
    for (const m of candidates) {
      if (typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(m)) return m;
    }
    return '';
  }

  async function startViralReel(triggerBtn) {
    const lang = detectLang();
    if (isRecording) return;

    const srcCanvas = findSourceCanvas();
    if (!srcCanvas) {
      showStatusToast(lang === 'fr' ? 'Scène 3D introuvable pour l’enregistrement.' : '3D scene canvas not found.', true);
      return;
    }
    if (typeof MediaRecorder === 'undefined') {
      showStatusToast(lang === 'fr' ? 'Navigateur incompatible MediaRecorder.' : 'Browser does not support MediaRecorder.', true);
      return;
    }

    isRecording = true;
    const origHTML = triggerBtn ? triggerBtn.innerHTML : '';
    if (triggerBtn) triggerBtn.disabled = true;

    // Mirror WebGL canvas into an offscreen <video> via captureStream so preserveDrawingBuffer=false never yields blank frames
    let feedVideo = null;
    let srcStream = null;
    try {
      if (srcCanvas.captureStream) {
        srcStream = srcCanvas.captureStream(30);
        feedVideo = document.createElement('video');
        feedVideo.muted = true;
        feedVideo.playsInline = true;
        feedVideo.srcObject = srcStream;
        await feedVideo.play().catch(() => {});
      }
    } catch (_) {
      feedVideo = null;
    }

    const comp = document.createElement('canvas');
    comp.width = RW;
    comp.height = RH;
    const ctx = comp.getContext('2d');

    const compStream = comp.captureStream(30);
    const mimeType = pickMimeType();
    const recOpts = mimeType ? { mimeType, videoBitsPerSecond: 4500000 } : { videoBitsPerSecond: 4500000 };
    const recorder = new MediaRecorder(compStream, recOpts);
    const chunks = [];

    recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) chunks.push(ev.data);
    };

    const sceneTitle = (document.title || 'IA Code Studio 3D').split('|')[0].split('—')[0].trim().slice(0, 42);
    const topTag = lang === 'fr' ? 'CRÉÉ EN DIRECT AU NAVIGATEUR • 60 FPS' : 'BUILT LIVE IN BROWSER • 60 FPS';
    const ctaTag = lang === 'fr' ? 'CRÉE TON PROPRE MODÈLE 3D GRATUIT' : 'CREATE YOUR OWN 3D SCENE FREE';

    let rafId = 0;
    const startMs = performance.now();

    function renderCompositeFrame() {
      const elapsed = (performance.now() - startMs) / 1000;
      const pct = Math.min(1, elapsed / DURATION_SEC);

      // 1. Cyber background
      const grad = ctx.createLinearGradient(0, 0, 0, RH);
      grad.addColorStop(0, '#090d24');
      grad.addColorStop(0.5, '#050814');
      grad.addColorStop(1, '#071426');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, RW, RH);

      // Subtle glow halos
      const g1 = ctx.createRadialGradient(180, 320, 10, 180, 320, 520);
      g1.addColorStop(0, 'rgba(168,85,247,0.22)');
      g1.addColorStop(1, 'rgba(168,85,247,0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, RW, RH);

      const g2 = ctx.createRadialGradient(900, 1480, 10, 900, 1480, 560);
      g2.addColorStop(0, 'rgba(34,211,238,0.22)');
      g2.addColorStop(1, 'rgba(34,211,238,0)');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, RW, RH);

      // 2. Top Safe-Zone Header Pill + Title
      ctx.textAlign = 'center';
      drawRoundedRect(ctx, 220, 155, 640, 52, 26);
      ctx.fillStyle = 'rgba(15,23,42,0.9)';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#a855f7';
      ctx.stroke();

      ctx.fillStyle = '#22d3ee';
      ctx.font = 'bold 22px "Segoe UI", system-ui, sans-serif';
      ctx.fillText(topTag, RW / 2, 189);

      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 46px "Segoe UI", system-ui, sans-serif';
      ctx.fillText(sceneTitle.toUpperCase(), RW / 2, 272);

      // 3. Cropped Live WebGL Viewport (940x980)
      const vx = 70, vy = 340, vw = 940, vh = 980;
      ctx.save();
      drawRoundedRect(ctx, vx, vy, vw, vh, 30);
      ctx.clip();
      ctx.fillStyle = '#020617';
      ctx.fillRect(vx, vy, vw, vh);

      const frameSource = (feedVideo && feedVideo.readyState >= 2) ? feedVideo : srcCanvas;
      const sw = (frameSource.videoWidth || frameSource.width || vw);
      const sh = (frameSource.videoHeight || frameSource.height || vh);
      if (sw > 0 && sh > 0) {
        const scale = Math.max(vw / sw, vh / sh);
        const dw = sw * scale;
        const dh = sh * scale;
        ctx.drawImage(frameSource, vx + (vw - dw) / 2, vy + (vh - dh) / 2, dw, dh);
      }
      ctx.restore();

      // Viewport neon border
      drawRoundedRect(ctx, vx, vy, vw, vh, 30);
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#22d3ee';
      ctx.stroke();

      // Recording progress bar inside viewport bottom
      ctx.fillStyle = 'rgba(15,23,42,0.75)';
      ctx.fillRect(vx + 40, vy + vh - 24, vw - 80, 8);
      ctx.fillStyle = '#22d3ee';
      ctx.fillRect(vx + 40, vy + vh - 24, (vw - 80) * pct, 8);

      // 4. Viral Watermark Footer Card (safe above TikTok/Reels bottom UI)
      drawRoundedRect(ctx, 110, 1370, 860, 148, 26);
      ctx.fillStyle = 'rgba(12,18,38,0.94)';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#facc15';
      ctx.stroke();

      ctx.fillStyle = '#facc15';
      ctx.font = 'bold 24px "Segoe UI", system-ui, sans-serif';
      ctx.fillText(ctaTag, RW / 2, 1418);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 42px "Segoe UI", system-ui, sans-serif';
      ctx.fillText('ia-codestudio.com', RW / 2, 1474);

      if (triggerBtn) {
        const leftSec = Math.max(1, Math.ceil(DURATION_SEC - elapsed));
        triggerBtn.textContent = (lang === 'fr' ? `⏺ Enregistrement Reel... ${leftSec}s` : `⏺ Recording Reel... ${leftSec}s`);
      }

      if (elapsed < DURATION_SEC && isRecording) {
        rafId = requestAnimationFrame(renderCompositeFrame);
      }
    }

    recorder.onstop = () => {
      cancelAnimationFrame(rafId);
      if (srcStream) srcStream.getTracks().forEach(t => t.stop());
      if (compStream) compStream.getTracks().forEach(t => t.stop());

      const ext = mimeType.includes('mp4') ? 'mp4' : 'webm';
      const blob = new Blob(chunks, { type: mimeType || 'video/webm' });
      const dlUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = dlUrl;
      a.download = `ia-codestudio-viral-reel-9x16.${ext}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(dlUrl), 1500);

      const shareText = lang === 'fr'
        ? `Créé en direct dans mon navigateur sur IA Code Studio ⚡ https://ia-codestudio.com #ThreeJS #WebGL #3D #IACodeStudio`
        : `Built this live in my browser on IA Code Studio ⚡ https://ia-codestudio.com #ThreeJS #WebGL #CreativeCoding #IACodeStudio`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareText).catch(() => {});
      }

      isRecording = false;
      if (triggerBtn) {
        triggerBtn.disabled = false;
        triggerBtn.innerHTML = origHTML;
      }
      showStatusToast(lang === 'fr'
        ? 'Reel 9:16 téléchargé + description copiée ! Prêt pour TikTok/Reels.'
        : '9:16 Viral Reel downloaded + social caption copied! Ready to post.');
    };

    recorder.start(150);
    renderCompositeFrame();
    setTimeout(() => {
      if (recorder.state !== 'inactive') recorder.stop();
    }, DURATION_SEC * 1000);
  }

  function autoMount() {
    // 1. Bind explicit studio button if present
    const explicitBtn = document.getElementById('btn-share-viral-reel');
    if (explicitBtn && !explicitBtn._iaReelBound) {
      explicitBtn._iaReelBound = true;
      explicitBtn.addEventListener('click', () => startViralReel(explicitBtn));
    }

    // 2. Auto-inject sleek button inside .ia-badge on standalone WebGL demos
    const badge = document.querySelector('.ia-badge');
    if (badge && !document.getElementById('btn-share-viral-reel')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'btn-share-viral-reel';
      btn.textContent = detectLang() === 'fr' ? '🎬 Exporter Reel 10s (9:16)' : '🎬 Share 10s Viral Reel (9:16)';
      btn.style.cssText = 'display:flex;width:100%;align-items:center;justify-content:center;gap:6px;margin-top:8px;padding:9px 14px;border-radius:8px;border:1px solid rgba(34,211,238,0.55);background:rgba(15,23,42,0.85);color:#22d3ee;font:700 11px/1 system-ui,sans-serif;cursor:pointer;transition:all .2s ease;';
      btn.addEventListener('mouseenter', () => { btn.style.background = 'rgba(34,211,238,0.18)'; });
      btn.addEventListener('mouseleave', () => { btn.style.background = 'rgba(15,23,42,0.85)'; });
      btn.addEventListener('click', () => startViralReel(btn));
      badge.appendChild(btn);
    }
  }

  window.IACodeViralReel = { record: startViralReel, mount: autoMount };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', autoMount);
  } else {
    autoMount();
  }
})();
