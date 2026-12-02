/**
 * AD-GENIUS AI PRO — Phase 2: 4 High-Demand Viral Advertising Studios
 * 100% Client-Side · $0 API · Bilingual EN/FR · Real HTML5 & WebM Video Export · Free Edit in IDE
 *   28. chat-ugc-ad       — Fake Chat / iMessage, WhatsApp & iOS Lockscreen UGC Video Ad
 *   29. mystery-box-3d    — Interactive 3D Mystery Box / Tap-to-Unbox Promo Ad
 *   30. shoppable-hotspot — Interactive Shoppable Hotspot Image Ad (Click-to-Pin Editor)
 *   31. review-proof-wall — 5-Star Google / Trustpilot Social Proof Wall + JSON-LD SEO Schema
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
        if (lines.length >= (maxLines || 4)) break;
      } else {
        line = test;
      }
    }
    if (line && lines.length < (maxLines || 4)) lines.push(line);
    return lines;
  }

  function playPopTone(freq) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!window.__agPopCtx) window.__agPopCtx = new AC();
      const ctx = window.__agPopCtx;
      if (ctx.state === 'suspended') ctx.resume();
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq || 660, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime((freq || 660) * 1.45, ctx.currentTime + 0.06);
      g.gain.setValueAtTime(0.08, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.11);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(); osc.stop(ctx.currentTime + 0.12);
    } catch (e) {}
  }

  // =========================================================================
  // 28. FAKE CHAT / IMESSAGE, WHATSAPP & IOS NOTIFICATION UGC AD
  // =========================================================================
  function initChatUgc() {
    if (window.chatUgcInitialized) return;
    window.chatUgcInitialized = true;
    const center = document.getElementById('chat-center');
    const right = document.getElementById('chat-right');
    if (!center || !right) return;
    const fr = isFr();

    const st = {
      theme: 'imessage',
      contact: fr ? 'Léa ✨' : 'Maya ✨',
      brand: 'NOVA SKIN',
      msg1: fr ? 'Attends, où as-tu trouvé ce produit viral ?? 😍' : 'Wait where did you get that viral glow serum?? 😍',
      msg2: fr ? 'Je viens de le commander sur Nova Skin, -40% aujourd’hui !' : 'Just grabbed it on Nova Skin — 40% OFF today only!',
      msg3: fr ? 'Sérieux ? Envoie-moi le lien avant la rupture !! 🔥' : 'No way!! Send me the link before it sells out 🔥',
      msg4: fr ? 'Tiens le code VIP40 👇 Livraison express 24h' : 'Here you go! Use VIP40 👇 Express shipping included',
      productName: fr ? 'Sérum Éclat Ultra 50ml' : 'Ultra Glow Serum 50ml',
      oldPrice: fr ? '69€' : '$69',
      newPrice: fr ? '39€' : '$39',
      cta: fr ? 'PROFITER DE -40%' : 'CLAIM 40% OFF',
      url: 'https://ia-codestudio.com',
      sound: false,
      imgObj: null,
      imgData: ''
    };

    center.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;gap:10px;width:100%;">
      <canvas id="chat-canvas" width="450" height="800" style="max-height:80vh;max-width:100%;border-radius:34px;border:3px solid rgba(255,255,255,0.18);box-shadow:0 28px 70px rgba(0,0,0,0.75);"></canvas>
    </div>`;

    const canvas = document.getElementById('chat-canvas');
    const ctx = canvas.getContext('2d');
    let animId = null;
    let startTs = performance.now();
    let lastSoundStep = -1;

    function drawFrame(now) {
      const W = canvas.width, H = canvas.height;
      const elapsed = ((now - startTs) / 1000) % 7.2;

      // Trigger subtle pop sound if enabled
      const step = elapsed < 0.7 ? 0 : elapsed < 1.8 ? 1 : elapsed < 2.9 ? 2 : elapsed < 4.0 ? 3 : elapsed < 5.0 ? 4 : 5;
      if (st.sound && step !== lastSoundStep && step >= 1 && step <= 5) {
        playPopTone(step % 2 ? 580 : 760);
      }
      lastSoundStep = step;

      // Background by theme
      if (st.theme === 'whatsapp') {
        ctx.fillStyle = '#0b141a';
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = 'rgba(255,255,255,0.02)';
        for (let y = 90; y < H; y += 36) {
          for (let x = 20; x < W; x += 36) {
            ctx.beginPath(); ctx.arc(x + (y % 72 ? 12 : 0), y, 2, 0, Math.PI * 2); ctx.fill();
          }
        }
      } else if (st.theme === 'lockscreen') {
        const lg = ctx.createLinearGradient(0, 0, W, H);
        lg.addColorStop(0, '#0f172a');
        lg.addColorStop(0.45, '#3b0764');
        lg.addColorStop(1, '#082f49');
        ctx.fillStyle = lg;
        ctx.fillRect(0, 0, W, H);
        // Ambient orbs
        const rg = ctx.createRadialGradient(W * 0.25, H * 0.28, 10, W * 0.25, H * 0.28, 180);
        rg.addColorStop(0, 'rgba(236,72,153,0.35)'); rg.addColorStop(1, 'transparent');
        ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
      } else {
        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, W, H);
      }

      // Status bar + Dynamic Island
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 14px Inter,sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('9:41', 28, 34);
      ctx.textAlign = 'right';
      ctx.fillText('5G  100%', W - 26, 34);
      ctx.fillStyle = '#111827';
      ctx.beginPath(); ctx.roundRect(W / 2 - 58, 14, 116, 28, 14); ctx.fill();

      const msgs = [
        { from: 'in', text: st.msg1, at: 0.65 },
        { from: 'out', text: st.msg2, at: 1.75 },
        { from: 'in', text: st.msg3, at: 2.85 },
        { from: 'out', text: st.msg4, at: 3.95 }
      ];

      if (st.theme === 'lockscreen') {
        // Lockscreen clock
        ctx.fillStyle = 'rgba(255,255,255,0.75)';
        ctx.font = '600 15px Inter,sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(fr ? 'Mardi 14 Mai' : 'Tuesday, May 14', W / 2, 82);
        ctx.fillStyle = '#ffffff';
        ctx.font = '800 72px Outfit,Inter,sans-serif';
        ctx.fillText('09:41', W / 2, 152);

        let curY = 186;
        msgs.forEach((m, idx) => {
          if (elapsed < m.at) return;
          const pop = Math.min(1, (elapsed - m.at) * 5.5);
          ctx.save();
          ctx.globalAlpha = pop;
          ctx.translate(0, (1 - pop) * 18);
          ctx.fillStyle = 'rgba(255,255,255,0.14)';
          ctx.strokeStyle = 'rgba(255,255,255,0.22)';
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.roundRect(22, curY, W - 44, 76, 20); ctx.fill(); ctx.stroke();

          ctx.fillStyle = idx % 2 === 0 ? '#10b981' : '#3b82f6';
          ctx.beginPath(); ctx.roundRect(34, curY + 16, 40, 40, 10); ctx.fill();
          ctx.fillStyle = '#fff'; ctx.font = '800 18px Inter,sans-serif'; ctx.textAlign = 'center';
          ctx.fillText(idx % 2 === 0 ? '💬' : '🛍️', 54, curY + 42);

          ctx.textAlign = 'left';
          ctx.fillStyle = '#fff'; ctx.font = '800 14px Inter,sans-serif';
          ctx.fillText(m.from === 'in' ? st.contact : st.brand, 86, curY + 28);
          ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.font = '600 11px Inter,sans-serif'; ctx.textAlign = 'right';
          ctx.fillText(fr ? 'maintenant' : 'now', W - 36, curY + 28);

          ctx.textAlign = 'left'; ctx.fillStyle = '#e2e8f0'; ctx.font = '500 13px Inter,sans-serif';
          const lines = wrapLines(ctx, m.text, W - 132, 2);
          lines.forEach((ln, li) => ctx.fillText(ln, 86, curY + 48 + li * 16));
          ctx.restore();
          curY += 86;
        });
      } else {
        // Chat Header (iMessage / WhatsApp)
        ctx.fillStyle = st.theme === 'whatsapp' ? '#1f2c34' : '#121216';
        ctx.fillRect(0, 50, W, 68);
        ctx.strokeStyle = 'rgba(255,255,255,0.08)';
        ctx.beginPath(); ctx.moveTo(0, 118); ctx.lineTo(W, 118); ctx.stroke();

        // Avatar circle
        const avGrad = ctx.createLinearGradient(24, 62, 64, 102);
        avGrad.addColorStop(0, '#ec4899'); avGrad.addColorStop(1, '#8b5cf6');
        ctx.fillStyle = avGrad;
        ctx.beginPath(); ctx.arc(46, 84, 21, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.font = '800 17px Inter,sans-serif'; ctx.textAlign = 'center';
        ctx.fillText((st.contact || 'M').trim().charAt(0).toUpperCase(), 46, 90);

        ctx.textAlign = 'left';
        ctx.fillStyle = '#fff'; ctx.font = '800 16px Inter,sans-serif';
        ctx.fillText(st.contact, 78, 80);
        ctx.fillStyle = '#34d399'; ctx.font = '600 12px Inter,sans-serif';
        ctx.fillText(st.theme === 'whatsapp' ? (fr ? 'en ligne' : 'online') : 'iMessage · Active', 78, 99);

        let curY = 140;
        msgs.forEach((m) => {
          if (elapsed < m.at) return;
          const pop = Math.min(1, (elapsed - m.at) * 6);
          ctx.font = '500 15px Inter,sans-serif';
          const lines = wrapLines(ctx, m.text, 275, 3);
          const textW = Math.min(285, Math.max(84, ...lines.map(l => ctx.measureText(l).width)));
          const bw = textW + 30;
          const bh = lines.length * 21 + 22;
          const bx = m.from === 'out' ? W - bw - 18 : 18;

          ctx.save();
          ctx.globalAlpha = pop;
          ctx.translate(0, (1 - pop) * 14);
          if (m.from === 'out') {
            ctx.fillStyle = st.theme === 'whatsapp' ? '#005c4b' : '#0a84ff';
          } else {
            ctx.fillStyle = st.theme === 'whatsapp' ? '#202c33' : '#26262a';
          }
          ctx.beginPath(); ctx.roundRect(bx, curY, bw, bh, 18); ctx.fill();

          ctx.fillStyle = '#ffffff';
          ctx.textAlign = 'left';
          lines.forEach((ln, li) => ctx.fillText(ln, bx + 15, curY + 24 + li * 21));
          if (st.theme === 'whatsapp' && m.from === 'out') {
            ctx.fillStyle = '#53bdeb'; ctx.font = '700 10px Inter,sans-serif'; ctx.textAlign = 'right';
            ctx.fillText('✓✓', bx + bw - 10, curY + bh - 6);
          }
          ctx.restore();
          curY += bh + 12;
        });

        // Typing dots indicator right before next message
        const nextMsg = msgs.find(m => elapsed >= m.at - 0.55 && elapsed < m.at);
        if (nextMsg) {
          const tx = nextMsg.from === 'out' ? W - 92 : 18;
          ctx.fillStyle = '#26262a';
          ctx.beginPath(); ctx.roundRect(tx, curY, 74, 34, 17); ctx.fill();
          for (let d = 0; d < 3; d++) {
            const dy = Math.sin(elapsed * 12 + d * 1.1) * 3.5;
            ctx.fillStyle = '#94a3b8';
            ctx.beginPath(); ctx.arc(tx + 21 + d * 16, curY + 17 + dy, 4, 0, Math.PI * 2); ctx.fill();
          }
        }
      }

      // Product Offer Reveal Card (from t = 4.6s)
      if (elapsed >= 4.55) {
        const rp = Math.min(1, (elapsed - 4.55) * 4.5);
        const cardY = H - 224 + (1 - rp) * 40;
        ctx.save();
        ctx.globalAlpha = rp;
        const cg = ctx.createLinearGradient(20, cardY, W - 20, cardY + 198);
        cg.addColorStop(0, 'rgba(15,23,42,0.96)');
        cg.addColorStop(1, 'rgba(30,27,75,0.96)');
        ctx.fillStyle = cg;
        ctx.strokeStyle = 'rgba(139,92,246,0.65)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(20, cardY, W - 40, 198, 24); ctx.fill(); ctx.stroke();

        // Product thumbnail
        if (st.imgObj) {
          ctx.save();
          ctx.beginPath(); ctx.roundRect(36, cardY + 20, 88, 88, 16); ctx.clip();
          ctx.drawImage(st.imgObj, 36, cardY + 20, 88, 88);
          ctx.restore();
        } else {
          const ig = ctx.createLinearGradient(36, cardY + 20, 124, cardY + 108);
          ig.addColorStop(0, '#ec4899'); ig.addColorStop(1, '#8b5cf6');
          ctx.fillStyle = ig;
          ctx.beginPath(); ctx.roundRect(36, cardY + 20, 88, 88, 16); ctx.fill();
          ctx.fillStyle = '#fff'; ctx.font = '800 34px Inter,sans-serif'; ctx.textAlign = 'center';
          ctx.fillText('✨', 80, cardY + 75);
        }

        ctx.textAlign = 'left';
        ctx.fillStyle = '#c4b5fd'; ctx.font = '800 11px Inter,sans-serif';
        ctx.fillText(st.brand.toUpperCase() + ' · VERIFIED DROP', 138, cardY + 38);
        ctx.fillStyle = '#ffffff'; ctx.font = '800 18px Outfit,Inter,sans-serif';
        ctx.fillText(st.productName.slice(0, 22), 138, cardY + 64);
        ctx.fillStyle = '#94a3b8'; ctx.font = '700 16px Inter,sans-serif';
        ctx.fillText(st.oldPrice, 138, cardY + 94);
        const ow = ctx.measureText(st.oldPrice).width;
        ctx.strokeStyle = '#f43f5e'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(136, cardY + 89); ctx.lineTo(140 + ow, cardY + 89); ctx.stroke();
        ctx.fillStyle = '#34d399'; ctx.font = '900 28px Outfit,Inter,sans-serif';
        ctx.fillText(st.newPrice, 152 + ow, cardY + 98);

        // Pulsing CTA button
        const pulse = 1 + Math.sin(elapsed * 8) * 0.025;
        ctx.save();
        ctx.translate(W / 2, cardY + 154);
        ctx.scale(pulse, pulse);
        const bg = ctx.createLinearGradient(-175, 0, 175, 0);
        bg.addColorStop(0, '#f59e0b'); bg.addColorStop(1, '#ec4899');
        ctx.fillStyle = bg;
        ctx.beginPath(); ctx.roundRect(-175, -24, 350, 48, 24); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.font = '900 16px Inter,sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(st.cta + ' →', 0, 6);
        ctx.restore();

        ctx.restore();
      }
    }

    function loop(now) {
      if (window.activeTab === 'chat-ugc-ad') drawFrame(now);
      animId = requestAnimationFrame(loop);
    }
    animId = requestAnimationFrame(loop);

    if (window.GeniusUtils && window.GeniusUtils.registerCleanup) {
      window.GeniusUtils.registerCleanup('chat-ugc-ad', () => {
        if (animId) cancelAnimationFrame(animId);
        animId = null;
        window.chatUgcInitialized = false;
      });
    }

    const buildHtml = () => {
      const bgCss = st.theme === 'whatsapp'
        ? 'background:#0b141a'
        : st.theme === 'lockscreen'
          ? 'background:linear-gradient(155deg,#0f172a,#3b0764 50%,#082f49)'
          : 'background:#000';
      const outBg = st.theme === 'whatsapp' ? '#005c4b' : '#0a84ff';
      const inBg = st.theme === 'whatsapp' ? '#202c33' : '#26262a';
      const thumb = st.imgData
        ? `<img src="${st.imgData}" alt="${esc(st.productName)}" style="width:74px;height:74px;border-radius:14px;object-fit:cover;flex-shrink:0">`
        : `<div style="width:74px;height:74px;border-radius:14px;background:linear-gradient(135deg,#ec4899,#8b5cf6);display:flex;align-items:center;justify-content:center;font-size:2rem;flex-shrink:0">✨</div>`;
      return `<!DOCTYPE html>
<html lang="${fr ? 'fr' : 'en'}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>${esc(st.brand)} — UGC Chat Ad</title>
<style>*{box-sizing:border-box;margin:0;padding:0;font-family:Inter,system-ui,sans-serif}body{background:#020617;color:#fff;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:18px}
.phone{width:375px;max-width:100%;min-height:660px;${bgCss};border-radius:34px;border:2px solid rgba(255,255,255,.18);overflow:hidden;box-shadow:0 28px 70px rgba(0,0,0,.7);display:flex;flex-direction:column}
.hdr{padding:16px 18px;background:rgba(255,255,255,.06);border-bottom:1px solid rgba(255,255,255,.08);display:flex;align-items:center;gap:12px}
.av{width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,#ec4899,#8b5cf6);display:flex;align-items:center;justify-content:center;font-weight:900}
.hdr b{display:block;font-size:.95rem}.hdr span{font-size:.72rem;color:#34d399}
.feed{flex:1;padding:16px;display:flex;flex-direction:column;gap:10px}
.b{max-width:82%;padding:11px 14px;border-radius:18px;font-size:.86rem;line-height:1.45;opacity:0;transform:translateY(12px);animation:pop .4s forwards}
.b.in{align-self:flex-start;background:${inBg};border-bottom-left-radius:5px}
.b.out{align-self:flex-end;background:${outBg};border-bottom-right-radius:5px}
.b:nth-child(1){animation-delay:.3s}.b:nth-child(2){animation-delay:1.2s}.b:nth-child(3){animation-delay:2.2s}.b:nth-child(4){animation-delay:3.2s}
.offer{margin:14px;padding:16px;border-radius:20px;background:linear-gradient(145deg,#0f172a,#1e1b4b);border:1px solid rgba(139,92,246,.55);opacity:0;transform:translateY(18px);animation:pop .5s 4.1s forwards}
.row{display:flex;gap:12px;align-items:center;margin-bottom:14px}.brand{font-size:.68rem;font-weight:800;color:#c4b5fd;letter-spacing:.08em}
.pname{font-size:1rem;font-weight:800;margin:3px 0}.old{color:#94a3b8;text-decoration:line-through;font-size:.9rem;margin-right:8px}.new{color:#34d399;font-size:1.35rem;font-weight:900}
.cta{display:block;text-align:center;padding:13px;border-radius:99px;background:linear-gradient(135deg,#f59e0b,#ec4899);color:#fff;text-decoration:none;font-weight:900;font-size:.9rem}
@keyframes pop{to{opacity:1;transform:translateY(0)}}</style></head><body>
<div class="phone">
  <div class="hdr"><div class="av">${esc((st.contact || 'M').trim().charAt(0).toUpperCase())}</div><div><b>${esc(st.contact)}</b><span>● ${st.theme === 'lockscreen' ? 'iOS Notification' : 'Online'}</span></div></div>
  <div class="feed">
    <div class="b in">${esc(st.msg1)}</div>
    <div class="b out">${esc(st.msg2)}</div>
    <div class="b in">${esc(st.msg3)}</div>
    <div class="b out">${esc(st.msg4)}</div>
  </div>
  <div class="offer">
    <div class="row">${thumb}<div><div class="brand">${esc(st.brand.toUpperCase())}</div><div class="pname">${esc(st.productName)}</div><div><span class="old">${esc(st.oldPrice)}</span><span class="new">${esc(st.newPrice)}</span></div></div></div>
    <a class="cta" href="${esc(st.url)}" target="_blank" rel="noopener">${esc(st.cta)} →</a>
  </div>
</div></body></html>`;
    };

    registerExp('chat-ugc-ad', buildHtml);

    right.innerHTML = `
      <h3 style="margin:0;font-size:15px;color:#38bdf8;">📱 ${fr ? 'Pub UGC Fake Chat / iMessage' : 'Fake Chat / iMessage UGC Ad'}</h3>
      ${ctl(fr ? 'Style de téléphone' : 'Phone UI Theme', `<select id="chat-th" style="${INP_S}">
        <option value="imessage">iMessage Dark (iOS)</option>
        <option value="whatsapp">WhatsApp Dark</option>
        <option value="lockscreen">iOS Lockscreen Notifications</option>
      </select>`)}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        ${ctl(fr ? 'Contact' : 'Contact Name', `<input id="chat-ct" style="${INP_S}" value="${esc(st.contact)}">`)}
        ${ctl(fr ? 'Marque' : 'Brand', `<input id="chat-br" style="${INP_S}" value="${esc(st.brand)}">`)}
      </div>
      ${ctl('Msg 1 (Incoming)', `<input id="chat-m1" style="${INP_S}" value="${esc(st.msg1)}">`)}
      ${ctl('Msg 2 (Reply)', `<input id="chat-m2" style="${INP_S}" value="${esc(st.msg2)}">`)}
      ${ctl('Msg 3 (Incoming)', `<input id="chat-m3" style="${INP_S}" value="${esc(st.msg3)}">`)}
      ${ctl('Msg 4 (Offer)', `<input id="chat-m4" style="${INP_S}" value="${esc(st.msg4)}">`)}
      ${ctl(fr ? 'Nom du Produit' : 'Product Title', `<input id="chat-pn" style="${INP_S}" value="${esc(st.productName)}">`)}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        ${ctl(fr ? 'Ancien Prix' : 'Old Price', `<input id="chat-op" style="${INP_S}" value="${esc(st.oldPrice)}">`)}
        ${ctl(fr ? 'Prix Promo' : 'Promo Price', `<input id="chat-np" style="${INP_S}" value="${esc(st.newPrice)}">`)}
      </div>
      ${ctl('CTA Text', `<input id="chat-cta" style="${INP_S}" value="${esc(st.cta)}">`)}
      ${ctl('Target URL', `<input id="chat-url" style="${INP_S}" value="${esc(st.url)}">`)}
      ${ctl(fr ? 'Photo Produit (opt.)' : 'Product Photo (opt.)', `<input id="chat-img" type="file" accept="image/*" style="color:#cbd5e1;font-size:11px;">`)}
      <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:#cbd5e1;"><input id="chat-snd" type="checkbox"> 🔔 ${fr ? 'Son Pop notification (Aperçu)' : 'Notification Pop SFX (Preview)'}</label>
      <button id="chat-replay" style="${BTN_SEC}">🔄 ${fr ? 'Rejouer l’animation' : 'Replay Animation'}</button>
      <button id="chat-btn-webm" data-pro-export="1" style="${BTN_PRI}">🎬 ${fr ? 'Exporter Vidéo WebM (6s)' : 'Export 6s WebM Video'}</button>
      <button id="chat-btn-ide" style="${BTN_IDE}">💻 ${fr ? 'Éditer le Code dans IDE' : 'Edit Code in Studio Pro IDE'}</button>
      <button id="chat-btn-html" data-pro-export="1" style="${BTN_SEC}">📥 ${fr ? 'Exporter HTML5 Interactif' : 'Export Standalone HTML5'}</button>`;

    [
      ['chat-th', 'theme'], ['chat-ct', 'contact'], ['chat-br', 'brand'],
      ['chat-m1', 'msg1'], ['chat-m2', 'msg2'], ['chat-m3', 'msg3'], ['chat-m4', 'msg4'],
      ['chat-pn', 'productName'], ['chat-op', 'oldPrice'], ['chat-np', 'newPrice'],
      ['chat-cta', 'cta'], ['chat-url', 'url']
    ].forEach(([id, k]) => {
      const el = document.getElementById(id);
      if (el) el.oninput = (e) => { st[k] = e.target.value; };
    });

    document.getElementById('chat-snd').onchange = (e) => { st.sound = e.target.checked; };
    document.getElementById('chat-replay').onclick = () => { startTs = performance.now(); lastSoundStep = -1; };
    document.getElementById('chat-img').onchange = (e) => {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      const rd = new FileReader();
      rd.onload = () => {
        st.imgData = rd.result;
        const im = new Image(); im.onload = () => { st.imgObj = im; }; im.src = rd.result;
      };
      rd.readAsDataURL(f);
    };
    document.getElementById('chat-btn-ide').onclick = () => sendToIde('Fake Chat UGC Ad', buildHtml());
    document.getElementById('chat-btn-html').onclick = () => dlFile(buildHtml(), 'fake-chat-ugc-ad.html');
    document.getElementById('chat-btn-webm').onclick = () => {
      const btn = document.getElementById('chat-btn-webm');
      startTs = performance.now();
      lastSoundStep = -1;
      if (window.GeniusUtils && window.GeniusUtils.recordCanvasWebM) {
        const orig = btn.textContent;
        btn.disabled = true;
        window.GeniusUtils.recordCanvasWebM(canvas, 6500, 'ia-codestudio-chat-ugc.webm', (s) => { btn.textContent = '🔴 REC ' + s + 's'; })
          .finally(() => { btn.disabled = false; btn.textContent = orig; });
      }
    };
  }

  // =========================================================================
  // 29. 3D MYSTERY BOX / TAP-TO-UNBOX GAMIFIED PROMO AD
  // =========================================================================
  function initMysteryBox() {
    if (window.mboxStudioInitialized) return;
    window.mboxStudioInitialized = true;
    const center = document.getElementById('mbox-center');
    const right = document.getElementById('mbox-right');
    if (!center || !right) return;
    const fr = isFr();

    const st = {
      brand: 'CYBER DROP',
      prompt: fr ? 'TOUCHE 3× POUR OUVRIR !' : 'TAP 3× TO UNBOX YOUR PRIZE!',
      reward: fr ? '-35% DÉBLOQUÉ !' : '35% OFF UNLOCKED!',
      subReward: fr ? 'OFFRE SECRÈTE VIP · 10 MIN' : 'VIP MYSTERY REWARD · 10 MIN',
      code: 'MYSTERY35',
      cta: fr ? 'UTILISER MON CODE →' : 'CLAIM MY REWARD →',
      url: 'https://ia-codestudio.com',
      primary: '#8b5cf6',
      accent: '#f59e0b'
    };

    center.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;gap:10px;width:100%;">
      <canvas id="mbox-canvas" width="460" height="640" style="max-height:78vh;max-width:100%;border-radius:26px;border:2px solid rgba(255,255,255,0.16);box-shadow:0 28px 70px rgba(0,0,0,0.75);cursor:pointer;"></canvas>
      <div style="font-size:12px;color:#94a3b8;font-weight:700;">👆 ${fr ? 'Cliquez 3 fois sur la boîte 3D pour tester le déballage !' : 'Click the 3D box 3 times to test the unboxing explosion!'}</div>
    </div>`;

    const canvas = document.getElementById('mbox-canvas');
    const ctx = canvas.getContext('2d');
    let animId = null;
    let taps = 0;
    let shake = 0;
    let openedAt = 0;
    let particles = [];
    let autoSequenceStart = 0;

    function spawnConfetti() {
      particles = [];
      const colors = [st.primary, st.accent, '#ec4899', '#06b6d4', '#34d399', '#fde047', '#ffffff'];
      for (let i = 0; i < 95; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 2.5 + Math.random() * 9.5;
        particles.push({
          x: canvas.width / 2,
          y: canvas.height * 0.48,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 4.5,
          size: 4 + Math.random() * 6,
          rot: Math.random() * Math.PI,
          vr: (Math.random() - 0.5) * 0.28,
          col: colors[i % colors.length],
          life: 1
        });
      }
    }

    function triggerTap() {
      if (taps >= 3) {
        taps = 0; openedAt = 0; particles = []; shake = 0;
        return;
      }
      taps++;
      shake = taps === 1 ? 12 : taps === 2 ? 22 : 30;
      playPopTone(440 + taps * 160);
      if (taps === 3) {
        openedAt = performance.now();
        spawnConfetti();
      }
    }

    canvas.onclick = () => { autoSequenceStart = 0; triggerTap(); };

    function drawIsoBox(cx, cy, s, liftLid, t) {
      const topY = cy - s * 0.5;
      // Left face
      ctx.fillStyle = st.primary;
      ctx.beginPath();
      ctx.moveTo(cx, cy + s * 0.55);
      ctx.lineTo(cx - s * 0.88, cy + s * 0.08);
      ctx.lineTo(cx - s * 0.88, topY + s * 0.08);
      ctx.lineTo(cx, topY + s * 0.55);
      ctx.closePath(); ctx.fill();

      // Right face (darker shade)
      ctx.fillStyle = '#1e1b4b';
      ctx.beginPath();
      ctx.moveTo(cx, cy + s * 0.55);
      ctx.lineTo(cx + s * 0.88, cy + s * 0.08);
      ctx.lineTo(cx + s * 0.88, topY + s * 0.08);
      ctx.lineTo(cx, topY + s * 0.55);
      ctx.closePath(); ctx.fill();

      // Gold vertical ribbons on side faces
      ctx.fillStyle = st.accent;
      ctx.beginPath();
      ctx.moveTo(cx - s * 0.52, cy + s * 0.27);
      ctx.lineTo(cx - s * 0.34, cy + s * 0.37);
      ctx.lineTo(cx - s * 0.34, topY + s * 0.37);
      ctx.lineTo(cx - s * 0.52, topY + s * 0.27);
      ctx.closePath(); ctx.fill();

      ctx.beginPath();
      ctx.moveTo(cx + s * 0.52, cy + s * 0.27);
      ctx.lineTo(cx + s * 0.34, cy + s * 0.37);
      ctx.lineTo(cx + s * 0.34, topY + s * 0.37);
      ctx.lineTo(cx + s * 0.52, topY + s * 0.27);
      ctx.closePath(); ctx.fill();

      // Glowing interior when cracked/opened
      if (taps >= 1) {
        ctx.fillStyle = `rgba(253,224,71,${taps >= 3 ? 0.95 : 0.35 + taps * 0.2})`;
        ctx.beginPath();
        ctx.moveTo(cx, topY - s * 0.32);
        ctx.lineTo(cx + s * 0.84, topY + s * 0.08);
        ctx.lineTo(cx, topY + s * 0.5);
        ctx.lineTo(cx - s * 0.84, topY + s * 0.08);
        ctx.closePath(); ctx.fill();
      }

      // Lid (flies upward when liftLid > 0)
      const ly = topY - liftLid;
      ctx.save();
      ctx.translate(cx, ly);
      ctx.rotate(liftLid > 0 ? Math.min(0.45, liftLid * 0.003) : 0);
      ctx.fillStyle = st.primary;
      ctx.strokeStyle = 'rgba(255,255,255,0.35)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.42);
      ctx.lineTo(s * 0.95, s * 0.06);
      ctx.lineTo(0, s * 0.54);
      ctx.lineTo(-s * 0.95, s * 0.06);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      // Cross ribbon on lid
      ctx.strokeStyle = st.accent;
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.moveTo(-s * 0.48, -s * 0.18); ctx.lineTo(s * 0.48, s * 0.30);
      ctx.moveTo(s * 0.48, -s * 0.18); ctx.lineTo(-s * 0.48, s * 0.30);
      ctx.stroke();

      // Glowing bow
      ctx.fillStyle = st.accent;
      ctx.beginPath(); ctx.ellipse(-18, -4, 22, 11, -0.35, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(18, -4, 22, 11, 0.35, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(0, 0, 8 + Math.sin(t * 6) * 1.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    function drawFrame(now) {
      const W = canvas.width, H = canvas.height;
      const t = now * 0.001;

      // Handle Auto-Unbox Demo sequence (for preview & WebM recording)
      if (autoSequenceStart > 0) {
        const dt = (now - autoSequenceStart) / 1000;
        if (dt > 0.9 && taps === 0) triggerTap();
        else if (dt > 1.75 && taps === 1) triggerTap();
        else if (dt > 2.55 && taps === 2) triggerTap();
        else if (dt > 5.4) autoSequenceStart = 0;
      }

      const bg = ctx.createRadialGradient(W / 2, H * 0.45, 20, W / 2, H * 0.45, 420);
      bg.addColorStop(0, '#1e1b4b');
      bg.addColorStop(1, '#020617');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

      // Rotating sunbeams
      ctx.save();
      ctx.translate(W / 2, H * 0.48);
      ctx.rotate(t * 0.35);
      for (let i = 0; i < 12; i++) {
        ctx.rotate((Math.PI * 2) / 12);
        ctx.fillStyle = i % 2 ? st.primary + '16' : st.accent + '12';
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-28, -420); ctx.lineTo(28, -420); ctx.closePath(); ctx.fill();
      }
      ctx.restore();

      // Brand pill
      ctx.fillStyle = 'rgba(255,255,255,0.1)';
      ctx.beginPath(); ctx.roundRect(W / 2 - 110, 34, 220, 34, 17); ctx.fill();
      ctx.fillStyle = st.accent; ctx.font = '800 13px Inter,sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('🎁 ' + st.brand.toUpperCase(), W / 2, 56);

      if (shake > 0.2) shake *= 0.88; else shake = 0;
      const sx = (Math.random() - 0.5) * shake;
      const sy = (Math.random() - 0.5) * shake;

      if (taps < 3) {
        const hoverY = Math.sin(t * 3.2) * 10;
        // Shadow
        ctx.fillStyle = 'rgba(0,0,0,0.45)';
        ctx.beginPath(); ctx.ellipse(W / 2, H * 0.64, 96, 22, 0, 0, Math.PI * 2); ctx.fill();

        drawIsoBox(W / 2 + sx, H * 0.48 + hoverY + sy, 96, taps * 8, t);

        // Prompt & Tap Progress Pills
        ctx.fillStyle = '#ffffff'; ctx.font = '900 22px Outfit,Inter,sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(st.prompt.slice(0, 28), W / 2, H * 0.76);

        for (let i = 0; i < 3; i++) {
          ctx.fillStyle = i < taps ? st.accent : 'rgba(255,255,255,0.16)';
          ctx.beginPath(); ctx.roundRect(W / 2 - 64 + i * 46, H * 0.81, 36, 10, 5); ctx.fill();
        }
        ctx.fillStyle = '#94a3b8'; ctx.font = '700 13px Inter,sans-serif';
        ctx.fillText(`${taps} / 3 ${fr ? 'CLICS' : 'TAPS'}`, W / 2, H * 0.88);
      } else {
        const openDt = Math.min(1, (now - openedAt) / 480);
        if (openDt < 1) {
          drawIsoBox(W / 2, H * 0.54 + openDt * 110, 90, openDt * 240, t);
        }

        // Prize reveal glass card
        const sc = 0.7 + openDt * 0.3;
        ctx.save();
        ctx.translate(W / 2, H * 0.50);
        ctx.scale(sc, sc);
        ctx.globalAlpha = openDt;

        const cg = ctx.createLinearGradient(-180, -180, 180, 180);
        cg.addColorStop(0, '#0f172a'); cg.addColorStop(1, '#1e1b4b');
        ctx.fillStyle = cg;
        ctx.strokeStyle = st.accent;
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(-185, -175, 370, 350, 28); ctx.fill(); ctx.stroke();

        ctx.fillStyle = st.accent; ctx.font = '800 13px Inter,sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(st.subReward.slice(0, 32), 0, -125);

        ctx.fillStyle = '#ffffff'; ctx.font = '900 34px Outfit,Inter,sans-serif';
        ctx.fillText(st.reward.slice(0, 20), 0, -68);

        // Dashed Promo Code Box
        ctx.fillStyle = 'rgba(255,255,255,0.08)';
        ctx.strokeStyle = st.accent;
        ctx.setLineDash([7, 5]); ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(-130, -32, 260, 62, 14); ctx.fill(); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#fde047'; ctx.font = '900 26px monospace';
        ctx.fillText(st.code, 0, 8);

        // CTA Button
        const pulse = 1 + Math.sin(t * 6) * 0.03;
        ctx.save(); ctx.translate(0, 96); ctx.scale(pulse, pulse);
        const bgBtn = ctx.createLinearGradient(-140, 0, 140, 0);
        bgBtn.addColorStop(0, st.primary); bgBtn.addColorStop(1, st.accent);
        ctx.fillStyle = bgBtn;
        ctx.beginPath(); ctx.roundRect(-145, -26, 290, 52, 26); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.font = '900 17px Inter,sans-serif';
        ctx.fillText(st.cta.slice(0, 24), 0, 6);
        ctx.restore();

        ctx.fillStyle = '#94a3b8'; ctx.font = '600 11px Inter,sans-serif';
        ctx.fillText(fr ? 'Cliquez pour réinitialiser la boîte' : 'Click anywhere to replay unboxing', 0, 154);
        ctx.restore();
      }

      // Confetti update
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx; p.y += p.vy; p.vy += 0.22; p.rot += p.vr; p.life -= 0.011;
        if (p.life <= 0) { particles.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.fillStyle = p.col;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      }
    }

    function loop(now) {
      if (window.activeTab === 'mystery-box-3d') drawFrame(now);
      animId = requestAnimationFrame(loop);
    }
    animId = requestAnimationFrame(loop);

    if (window.GeniusUtils && window.GeniusUtils.registerCleanup) {
      window.GeniusUtils.registerCleanup('mystery-box-3d', () => {
        if (animId) cancelAnimationFrame(animId);
        animId = null;
        window.mboxStudioInitialized = false;
      });
    }

    const buildHtml = () => `<!DOCTYPE html>
<html lang="${fr ? 'fr' : 'en'}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>${esc(st.brand)} — 3D Mystery Box Ad</title>
<style>*{box-sizing:border-box;margin:0;padding:0;font-family:Inter,system-ui,sans-serif}body{background:#020617;color:#fff;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px}
.wrap{position:relative;width:390px;max-width:100%;min-height:540px;border-radius:28px;background:radial-gradient(circle at 50% 42%,#1e1b4b,#020617);border:1px solid ${st.primary}66;box-shadow:0 28px 70px rgba(0,0,0,.7);padding:28px 22px;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:space-between;overflow:hidden}
.pill{padding:6px 16px;border-radius:99px;background:rgba(255,255,255,.1);color:${st.accent};font-weight:800;font-size:.76rem;letter-spacing:.08em}
.box-btn{background:none;border:none;cursor:pointer;position:relative;padding:12px;transition:transform .15s}
.cube{width:155px;height:155px;border-radius:26px;background:linear-gradient(135deg,${st.primary},#31105f);border:2px solid ${st.accent};display:flex;align-items:center;justify-content:center;font-size:4.6rem;box-shadow:0 20px 50px ${st.primary}66;animation:flt 2.2s ease-in-out infinite alternate}
.cube.shk{animation:shk .32s ease}
@keyframes flt{from{transform:translateY(-8px) rotate(-2deg)}to{transform:translateY(8px) rotate(2deg)}}
@keyframes shk{0%,100%{transform:translateX(0) scale(1)}25%{transform:translateX(-12px) rotate(-6deg) scale(1.06)}75%{transform:translateX(12px) rotate(6deg) scale(1.06)}}
.dots{display:flex;gap:10px;justify-content:center;margin-top:12px}.dot{width:34px;height:9px;border-radius:99px;background:rgba(255,255,255,.18);transition:.25s}.dot.on{background:${st.accent};box-shadow:0 0 12px ${st.accent}}
.prize{display:none;flex-direction:column;align-items:center;gap:14px;width:100%;animation:pop .45s ease}
.prize.show{display:flex}@keyframes pop{from{opacity:0;transform:scale(.78)}to{opacity:1;transform:scale(1)}}
.code{width:100%;padding:14px;border-radius:14px;border:2px dashed ${st.accent};background:rgba(255,255,255,.07);color:#fde047;font-size:1.45rem;font-weight:900;letter-spacing:.1em;cursor:pointer}
.cta{display:block;width:100%;padding:14px;border-radius:99px;background:linear-gradient(135deg,${st.primary},${st.accent});color:#fff;text-decoration:none;font-weight:900}
.tm{font-size:.8rem;color:#94a3b8;font-weight:700}canvas#cf{position:absolute;inset:0;pointer-events:none}
</style></head><body>
<div class="wrap"><canvas id="cf" width="390" height="540"></canvas>
  <span class="pill">🎁 ${esc(st.brand.toUpperCase())}</span>
  <div id="stage">
    <button class="box-btn" id="tapBtn"><div class="cube" id="cube">🎁</div></button>
    <h2 style="margin-top:14px;font-size:1.2rem;font-weight:900">${esc(st.prompt)}</h2>
    <div class="dots"><div class="dot" id="d1"></div><div class="dot" id="d2"></div><div class="dot" id="d3"></div></div>
  </div>
  <div class="prize" id="prize">
    <span style="font-size:.76rem;font-weight:800;color:${st.accent}">${esc(st.subReward)}</span>
    <h1 style="font-size:1.95rem;font-weight:900">${esc(st.reward)}</h1>
    <button class="code" id="copyCode">${esc(st.code)} 📋</button>
    <div class="tm">⏳ <span id="cd">10:00</span></div>
    <a class="cta" href="${esc(st.url)}" target="_blank" rel="noopener">${esc(st.cta)}</a>
  </div>
  <div style="font-size:.72rem;color:#64748b">⚡ Interactive 3D Mystery Promo</div>
</div>
<script>(function(){var n=0,cube=document.getElementById('cube'),stage=document.getElementById('stage'),prize=document.getElementById('prize');
document.getElementById('tapBtn').onclick=function(){n++;cube.classList.remove('shk');void cube.offsetWidth;cube.classList.add('shk');
var d=document.getElementById('d'+n);if(d)d.classList.add('on');
if(n>=3){stage.style.display='none';prize.classList.add('show');boom();startTimer();}};
document.getElementById('copyCode').onclick=function(){if(navigator.clipboard)navigator.clipboard.writeText('${esc(st.code)}');this.textContent='✓ ${fr ? 'COPIÉ :' : 'COPIED:'} ${esc(st.code)}';};
function startTimer(){var s=600;setInterval(function(){if(s>0)s--;document.getElementById('cd').textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');},1000);}
function boom(){var c=document.getElementById('cf'),x=c.getContext('2d'),ps=[];for(var i=0;i<70;i++){var a=Math.random()*6.28,sp=2+Math.random()*7;ps.push({x:195,y:250,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-4,c:['${st.primary}','${st.accent}','#ec4899','#34d399','#fff'][i%5],l:1});}
(function tick(){x.clearRect(0,0,390,540);var alive=0;ps.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.vy+=0.18;p.l-=0.015;if(p.l>0){alive++;x.globalAlpha=p.l;x.fillStyle=p.c;x.fillRect(p.x,p.y,7,5);}});if(alive)requestAnimationFrame(tick);})();}
})();<\/script></body></html>`;

    registerExp('mystery-box-3d', buildHtml);

    right.innerHTML = `
      <h3 style="margin:0;font-size:15px;color:#fbbf24;">🎁 ${fr ? 'Boîte Mystère 3D (Tap-to-Unbox)' : '3D Mystery Box Promo Ad'}</h3>
      ${ctl(fr ? 'Marque' : 'Brand Pill', `<input id="mb-br" style="${INP_S}" value="${esc(st.brand)}">`)}
      ${ctl(fr ? 'Message Avant Clic' : 'Tap Prompt', `<input id="mb-pr" style="${INP_S}" value="${esc(st.prompt)}">`)}
      ${ctl(fr ? 'Récompense Révélée' : 'Unlocked Prize Headline', `<input id="mb-rw" style="${INP_S}" value="${esc(st.reward)}">`)}
      ${ctl(fr ? 'Sous-titre Urgence' : 'Urgency Subtitle', `<input id="mb-sr" style="${INP_S}" value="${esc(st.subReward)}">`)}
      ${ctl(fr ? 'Code Promo Secret' : 'Secret Promo Code', `<input id="mb-cd" style="${INP_S}" value="${esc(st.code)}">`)}
      ${ctl('CTA Text', `<input id="mb-cta" style="${INP_S}" value="${esc(st.cta)}">`)}
      ${ctl('Target URL', `<input id="mb-url" style="${INP_S}" value="${esc(st.url)}">`)}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        ${ctl('Box Color', `<input id="mb-c1" type="color" value="${st.primary}" style="width:100%;height:34px;border:none;border-radius:6px;">`)}
        ${ctl('Ribbon / Gold', `<input id="mb-c2" type="color" value="${st.accent}" style="width:100%;height:34px;border:none;border-radius:6px;">`)}
      </div>
      <button id="mb-demo" style="${BTN_SEC}">▶ ${fr ? 'Démo Auto-Ouverture 3D' : 'Play Auto-Unbox Demo'}</button>
      <button id="mbox-btn-webm" data-pro-export="1" style="${BTN_PRI}">🎬 ${fr ? 'Exporter Vidéo WebM (5s)' : 'Export 5s Auto-Unbox WebM'}</button>
      <button id="mbox-btn-ide" style="${BTN_IDE}">💻 ${fr ? 'Éditer le Code dans IDE' : 'Edit Code in Studio Pro IDE'}</button>
      <button id="mbox-btn-html" data-pro-export="1" style="${BTN_SEC}">📥 ${fr ? 'Exporter HTML5 Interactif' : 'Export Interactive HTML5'}</button>`;

    [
      ['mb-br', 'brand'], ['mb-pr', 'prompt'], ['mb-rw', 'reward'], ['mb-sr', 'subReward'],
      ['mb-cd', 'code'], ['mb-cta', 'cta'], ['mb-url', 'url'], ['mb-c1', 'primary'], ['mb-c2', 'accent']
    ].forEach(([id, k]) => {
      const el = document.getElementById(id);
      if (el) el.oninput = (e) => { st[k] = e.target.value; };
    });

    document.getElementById('mb-demo').onclick = () => {
      taps = 0; openedAt = 0; particles = []; shake = 0;
      autoSequenceStart = performance.now();
    };
    document.getElementById('mbox-btn-ide').onclick = () => sendToIde('3D Mystery Box Ad', buildHtml());
    document.getElementById('mbox-btn-html').onclick = () => dlFile(buildHtml(), 'mystery-box-3d-ad.html');
    document.getElementById('mbox-btn-webm').onclick = () => {
      const btn = document.getElementById('mbox-btn-webm');
      taps = 0; openedAt = 0; particles = []; shake = 0;
      autoSequenceStart = performance.now();
      if (window.GeniusUtils && window.GeniusUtils.recordCanvasWebM) {
        const orig = btn.textContent;
        btn.disabled = true;
        window.GeniusUtils.recordCanvasWebM(canvas, 5000, 'ia-codestudio-mystery-box.webm', (s) => { btn.textContent = '🔴 REC ' + s + 's'; })
          .finally(() => { btn.disabled = false; btn.textContent = orig; });
      }
    };
  }

  // =========================================================================
  // 30. SHOPPABLE HOTSPOT IMAGE AD (CLICK-TO-PIN EDITOR)
  // =========================================================================
  function initShoppableHotspot() {
    if (window.hotStudioInitialized) return;
    window.hotStudioInitialized = true;
    const center = document.getElementById('hot-center');
    const right = document.getElementById('hot-right');
    if (!center || !right) return;
    const fr = isFr();

    function makeSceneSVG(kind) {
      let body = '';
      if (kind === 'streetwear') {
        body = `<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e1b4b"/><stop offset="100%" stop-color="#0f172a"/></linearGradient></defs>
          <rect width="800" height="520" fill="url(#bg)"/>
          <circle cx="400" cy="240" r="190" fill="rgba(236,72,153,0.16)"/>
          <rect x="290" y="95" width="220" height="205" rx="28" fill="#312e81" stroke="#8b5cf6" stroke-width="3"/>
          <text x="400" y="205" text-anchor="middle" fill="#e2e8f0" font-size="22" font-family="Inter,sans-serif" font-weight="800">CYBER JACKET</text>
          <rect x="145" y="320" width="180" height="120" rx="22" fill="#0f172a" stroke="#06b6d4" stroke-width="3"/>
          <text x="235" y="388" text-anchor="middle" fill="#67e8f9" font-size="18" font-family="Inter,sans-serif" font-weight="800">TECH SNEAKERS</text>
          <circle cx="620" cy="240" r="68" fill="#0f172a" stroke="#f59e0b" stroke-width="3"/>
          <text x="620" y="246" text-anchor="middle" fill="#fde047" font-size="16" font-family="Inter,sans-serif" font-weight="800">WATCH PRO</text>`;
      } else if (kind === 'desk') {
        body = `<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#020617"/><stop offset="100%" stop-color="#1e293b"/></linearGradient></defs>
          <rect width="800" height="520" fill="url(#bg)"/>
          <rect x="60" y="340" width="680" height="36" rx="10" fill="#334155"/>
          <rect x="200" y="100" width="400" height="200" rx="18" fill="#0f172a" stroke="#38bdf8" stroke-width="4"/>
          <text x="400" y="210" text-anchor="middle" fill="#38bdf8" font-size="24" font-family="Inter,sans-serif" font-weight="800">ULTRAWIDE 5K DISPLAY</text>
          <rect x="255" y="316" width="290" height="26" rx="8" fill="#8b5cf6"/>
          <rect x="615" y="235" width="70" height="105" rx="16" fill="#0f172a" stroke="#ec4899" stroke-width="3"/>
          <text x="650" y="294" text-anchor="middle" fill="#f9a8d4" font-size="14" font-family="Inter,sans-serif" font-weight="800">MIC</text>`;
      } else {
        body = `<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#1f2937"/></linearGradient></defs>
          <rect width="800" height="520" fill="url(#bg)"/>
          <rect x="135" y="230" width="370" height="150" rx="28" fill="#334155" stroke="#94a3b8" stroke-width="2"/>
          <text x="320" y="314" text-anchor="middle" fill="#f8fafc" font-size="22" font-family="Inter,sans-serif" font-weight="800">NORDIC VELVET SOFA</text>
          <rect x="570" y="100" width="120" height="280" rx="20" fill="#1e293b" stroke="#f59e0b" stroke-width="3"/>
          <circle cx="630" cy="145" r="36" fill="rgba(251,191,36,0.35)" stroke="#fbbf24" stroke-width="3"/>
          <text x="630" y="260" text-anchor="middle" fill="#fde047" font-size="16" font-family="Inter,sans-serif" font-weight="800">ARC LAMP</text>
          <rect x="240" y="405" width="260" height="62" rx="14" fill="#0f172a" stroke="#06b6d4" stroke-width="2"/>
          <text x="370" y="443" text-anchor="middle" fill="#67e8f9" font-size="16" font-family="Inter,sans-serif" font-weight="800">MARBLE COFFEE TABLE</text>`;
      }
      return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 520">${body}</svg>`);
    }

    const st = {
      title: fr ? 'Cliquez sur les points pour shopper le look' : 'Tap Any Hotspot to Shop the Look',
      scene: 'living',
      customImg: '',
      accent: '#ec4899',
      selected: 0,
      pins: [
        { x: 38, y: 56, name: fr ? 'Canapé Velours Nordique' : 'Nordic Velvet Sofa', price: fr ? '890€' : '$890', badge: 'BESTSELLER', url: 'https://ia-codestudio.com' },
        { x: 78, y: 32, name: fr ? 'Lampe Arc Dorée' : 'Golden Arc Lamp', price: fr ? '189€' : '$189', badge: '-20%', url: 'https://ia-codestudio.com' },
        { x: 46, y: 82, name: fr ? 'Table Basse Marbre' : 'Marble Coffee Table', price: fr ? '340€' : '$340', badge: 'NEW', url: 'https://ia-codestudio.com' }
      ]
    };

    const getBgImg = () => st.customImg || makeSceneSVG(st.scene);

    const buildHtml = () => {
      const imgSrc = getBgImg();
      const pinsJson = JSON.stringify(st.pins);
      return `<!DOCTYPE html>
<html lang="${fr ? 'fr' : 'en'}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>${esc(st.title)}</title>
<style>*{box-sizing:border-box;margin:0;padding:0;font-family:Inter,system-ui,sans-serif}body{background:#020617;color:#fff;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:18px}
.card{max-width:780px;width:100%;background:#0f172a;border:1px solid rgba(255,255,255,.14);border-radius:22px;overflow:hidden;box-shadow:0 26px 70px rgba(0,0,0,.65)}
.head{padding:16px 22px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(255,255,255,.08)}
.head h2{font-size:1.05rem;font-weight:800}.cnt{font-size:.76rem;padding:4px 10px;border-radius:99px;background:${st.accent}25;color:${st.accent};font-weight:800}
.stage{position:relative;width:100%;aspect-ratio:800/520;background:#020617;overflow:hidden}
.stage img{width:100%;height:100%;object-fit:cover;display:block}
.pin{position:absolute;transform:translate(-50%,-50%);width:30px;height:30px;border-radius:50%;background:${st.accent};border:3px solid #fff;color:#fff;font-weight:900;font-size:14px;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 0 ${st.accent};animation:pls 2s infinite;z-index:4}
@keyframes pls{0%{box-shadow:0 0 0 0 ${st.accent}aa}70%{box-shadow:0 0 0 16px transparent}100%{box-shadow:0 0 0 0 transparent}}
.pop{position:absolute;width:210px;background:rgba(15,23,42,.95);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.18);border-radius:16px;padding:14px;box-shadow:0 16px 40px rgba(0,0,0,.65);z-index:10;display:none}
.pop.on{display:block}.bdg{display:inline-block;font-size:.62rem;font-weight:800;padding:3px 7px;border-radius:6px;background:${st.accent}33;color:#fbcfe8;margin-bottom:6px}
.pop h3{font-size:.92rem;font-weight:800;margin-bottom:4px}.pr{font-size:1.2rem;font-weight:900;color:#34d399;margin-bottom:10px}
.buy{display:block;text-align:center;padding:8px 12px;border-radius:9px;background:linear-gradient(135deg,${st.accent},#8b5cf6);color:#fff;text-decoration:none;font-weight:800;font-size:.78rem}
</style></head><body>
<div class="card">
  <div class="head"><h2>🛍️ ${esc(st.title)}</h2><span class="cnt">${st.pins.length} ${fr ? 'Produits Taggués' : 'Tagged Items'}</span></div>
  <div class="stage" id="st"><img src="${imgSrc}" alt="${esc(st.title)}"><div class="pop" id="pop"></div></div>
</div>
<script>(function(){var pins=${pinsJson},st=document.getElementById('st'),pop=document.getElementById('pop');
function show(p){pop.innerHTML=(p.badge?'<span class="bdg">'+p.badge+'</span>':'')+'<h3>'+p.name+'</h3><div class="pr">'+p.price+'</div><a class="buy" href="'+p.url+'" target="_blank" rel="noopener">${fr ? 'Acheter →' : 'Shop Now →'}</a>';
pop.style.left=p.x>62?'auto':Math.min(72,Math.max(4,p.x+3))+'%';
pop.style.right=p.x>62?Math.max(4,100-p.x+3)+'%':'auto';
pop.style.top=p.y>62?'auto':Math.min(70,Math.max(5,p.y+4))+'%';
pop.style.bottom=p.y>62?Math.max(5,100-p.y+4)+'%':'auto';
pop.classList.add('on');}
pins.forEach(function(p,i){var b=document.createElement('button');b.className='pin';b.textContent='+';b.style.left=p.x+'%';b.style.top=p.y+'%';
b.onclick=function(e){e.stopPropagation();show(p);};st.appendChild(b);if(i===0)show(p);});
st.onclick=function(){pop.classList.remove('on');};})();<\/script></body></html>`;
    };

    registerExp('shoppable-hotspot', buildHtml);

    function renderStage() {
      const p = st.pins[st.selected];
      const pinsHtml = st.pins.map((pin, idx) => {
        const active = idx === st.selected;
        return `<button class="hot-pin-dot" data-i="${idx}" style="position:absolute;left:${pin.x}%;top:${pin.y}%;transform:translate(-50%,-50%);width:${active ? 34 : 28}px;height:${active ? 34 : 28}px;border-radius:50%;background:${st.accent};border:3px solid ${active ? '#fde047' : '#fff'};color:#fff;font-weight:900;font-size:13px;cursor:pointer;box-shadow:0 0 20px ${st.accent};z-index:5;">${idx + 1}</button>`;
      }).join('');

      const tooltipHtml = p ? `<div style="position:absolute;${p.x > 60 ? 'right:' + Math.max(4, 100 - p.x + 4) + '%' : 'left:' + Math.min(68, p.x + 4) + '%'};${p.y > 60 ? 'bottom:' + Math.max(4, 100 - p.y + 5) + '%' : 'top:' + Math.min(66, p.y + 5) + '%'};width:205px;background:rgba(15,23,42,0.95);border:1px solid rgba(255,255,255,0.2);border-radius:14px;padding:12px;box-shadow:0 16px 36px rgba(0,0,0,0.65);z-index:8;pointer-events:none;">
        <span style="display:inline-block;font-size:10px;font-weight:800;padding:2px 7px;border-radius:6px;background:${st.accent}33;color:#fbcfe8;margin-bottom:4px;">${esc(p.badge)}</span>
        <div style="font-size:13px;font-weight:800;color:#fff;">${esc(p.name)}</div>
        <div style="font-size:18px;font-weight:900;color:#34d399;margin:4px 0 8px;">${esc(p.price)}</div>
        <div style="text-align:center;padding:7px;border-radius:8px;background:linear-gradient(135deg,${st.accent},#8b5cf6);color:#fff;font-size:11px;font-weight:800;">${fr ? 'Acheter →' : 'Shop Now →'}</div>
      </div>` : '';

      center.innerHTML = `<div style="width:100%;max-width:760px;display:flex;flex-direction:column;gap:10px;">
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#cbd5e1;">
          <span>🎯 <b>${fr ? 'Cliquez n’importe où sur l’image' : 'Click anywhere on the image'}</b> ${fr ? 'pour ajouter un point produit' : 'to drop a new shoppable pin'}</span>
          <span style="color:#f9a8d4;font-weight:800;">${st.pins.length} pins</span>
        </div>
        <div id="hot-stage-box" style="position:relative;width:100%;aspect-ratio:800/520;border-radius:20px;overflow:hidden;border:2px solid rgba(255,255,255,0.16);cursor:crosshair;box-shadow:0 24px 60px rgba(0,0,0,0.65);user-select:none;">
          <img src="${getBgImg()}" style="width:100%;height:100%;object-fit:cover;display:block;pointer-events:none;">
          ${pinsHtml}
          ${tooltipHtml}
        </div>
      </div>`;

      const stageBox = document.getElementById('hot-stage-box');
      stageBox.onclick = (e) => {
        if (e.target.closest('.hot-pin-dot')) return;
        const rect = stageBox.getBoundingClientRect();
        const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
        const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
        st.pins.push({
          x: Math.max(5, Math.min(95, x)),
          y: Math.max(5, Math.min(95, y)),
          name: (fr ? 'Produit #' : 'Product #') + (st.pins.length + 1),
          price: fr ? '49€' : '$49',
          badge: 'HOT',
          url: 'https://ia-codestudio.com'
        });
        st.selected = st.pins.length - 1;
        renderControls();
        renderStage();
      };
      stageBox.querySelectorAll('.hot-pin-dot').forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          st.selected = Number(btn.dataset.i);
          renderControls();
          renderStage();
        };
      });
    }

    function renderControls() {
      const p = st.pins[st.selected] || null;
      const pinEditor = p ? `
        <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.12);border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:12px;font-weight:800;color:#fde047;">📍 Pin #${st.selected + 1} (${p.x}%, ${p.y}%)</span>
            <button id="hot-del-pin" style="background:#ef4444;color:#fff;border:none;border-radius:6px;padding:4px 8px;font-size:11px;font-weight:700;cursor:pointer;">🗑 ${fr ? 'Suppr.' : 'Delete'}</button>
          </div>
          ${ctl(fr ? 'Nom du Produit' : 'Product Name', `<input id="hot-pn" style="${INP_S}" value="${esc(p.name)}">`)}
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            ${ctl(fr ? 'Prix' : 'Price', `<input id="hot-pp" style="${INP_S}" value="${esc(p.price)}">`)}
            ${ctl('Badge', `<input id="hot-pb" style="${INP_S}" value="${esc(p.badge)}">`)}
          </div>
          ${ctl(fr ? 'Lien d’achat' : 'Buy URL', `<input id="hot-pu" style="${INP_S}" value="${esc(p.url)}">`)}
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            ${ctl('X %', `<input id="hot-px" type="range" min="5" max="95" value="${p.x}">`)}
            ${ctl('Y %', `<input id="hot-py" type="range" min="5" max="95" value="${p.y}">`)}
          </div>
        </div>` : `<div style="font-size:12px;color:#94a3b8;">${fr ? 'Cliquez sur l’image pour créer un pin.' : 'Click on the image to place a hotspot pin.'}</div>`;

      right.innerHTML = `
        <h3 style="margin:0;font-size:15px;color:#f472b6;">🛍️ ${fr ? 'Image Shoppable Hotspots' : 'Shoppable Hotspot Ad'}</h3>
        ${ctl(fr ? 'Titre Galerie' : 'Header Title', `<input id="hot-t" style="${INP_S}" value="${esc(st.title)}">`)}
        ${ctl(fr ? 'Scène Démo' : 'Built-in Demo Scene', `<select id="hot-sc" style="${INP_S}">
          <option value="living"${st.scene === 'living' ? ' selected' : ''}>🛋️ Modern Living Room</option>
          <option value="streetwear"${st.scene === 'streetwear' ? ' selected' : ''}>👟 Streetwear Lookbook</option>
          <option value="desk"${st.scene === 'desk' ? ' selected' : ''}>🖥️ Pro Creator Desk</option>
        </select>`)}
        ${ctl(fr ? 'Ou Importer votre Photo' : 'Or Upload Custom Photo', `<input id="hot-img" type="file" accept="image/*" style="color:#cbd5e1;font-size:11px;">`)}
        ${ctl(fr ? 'Couleur des Points' : 'Hotspot Accent Color', `<input id="hot-col" type="color" value="${st.accent}" style="width:100%;height:34px;border:none;border-radius:6px;">`)}
        ${pinEditor}
        <button id="hot-btn-ide" style="${BTN_IDE}">💻 ${fr ? 'Éditer le Code dans IDE' : 'Edit Code in Studio Pro IDE'}</button>
        <button id="hot-btn-html" data-pro-export="1" style="${BTN_PRI}">📥 ${fr ? 'Exporter HTML5 Interactif' : 'Export Interactive HTML5'}</button>`;

      document.getElementById('hot-t').oninput = (e) => { st.title = e.target.value; };
      document.getElementById('hot-sc').onchange = (e) => { st.scene = e.target.value; st.customImg = ''; renderStage(); };
      document.getElementById('hot-col').oninput = (e) => { st.accent = e.target.value; renderStage(); };
      document.getElementById('hot-img').onchange = (e) => {
        const f = e.target.files && e.target.files[0]; if (!f) return;
        const rd = new FileReader(); rd.onload = () => { st.customImg = rd.result; renderStage(); }; rd.readAsDataURL(f);
      };
      if (p) {
        document.getElementById('hot-pn').oninput = (e) => { p.name = e.target.value; renderStage(); };
        document.getElementById('hot-pp').oninput = (e) => { p.price = e.target.value; renderStage(); };
        document.getElementById('hot-pb').oninput = (e) => { p.badge = e.target.value; renderStage(); };
        document.getElementById('hot-pu').oninput = (e) => { p.url = e.target.value; };
        document.getElementById('hot-px').oninput = (e) => { p.x = Number(e.target.value); renderStage(); };
        document.getElementById('hot-py').oninput = (e) => { p.y = Number(e.target.value); renderStage(); };
        document.getElementById('hot-del-pin').onclick = () => {
          st.pins.splice(st.selected, 1);
          st.selected = Math.max(0, st.pins.length - 1);
          renderControls();
          renderStage();
        };
      }
      document.getElementById('hot-btn-ide').onclick = () => sendToIde('Shoppable Hotspot Ad', buildHtml());
      document.getElementById('hot-btn-html').onclick = () => dlFile(buildHtml(), 'shoppable-hotspot-ad.html');
    }

    if (window.GeniusUtils && window.GeniusUtils.registerCleanup) {
      window.GeniusUtils.registerCleanup('shoppable-hotspot', () => {
        window.hotStudioInitialized = false;
      });
    }

    renderControls();
    renderStage();
  }

  // =========================================================================
  // 31. 5-STAR GOOGLE / TRUSTPILOT SOCIAL PROOF WALL (+ JSON-LD SEO SCHEMA)
  // =========================================================================
  function initReviewProofWall() {
    if (window.revStudioInitialized) return;
    window.revStudioInitialized = true;
    const center = document.getElementById('rev-center');
    const right = document.getElementById('rev-right');
    if (!center || !right) return;
    const fr = isFr();

    const st = {
      business: 'IA Code Studio',
      platform: 'google',
      layout: 'marquee',
      rating: '4.9',
      count: '428',
      cta: fr ? 'Voir tous les avis →' : 'Read All Reviews →',
      url: 'https://ia-codestudio.com',
      accent: '#f59e0b',
      reviews: [
        { author: 'Claire M.', role: fr ? 'Fondatrice · Paris' : 'Founder · London', text: fr ? 'Nos conversions publicitaires ont doublé dès la première semaine. Outil incroyable !' : 'Our ad conversion rate literally doubled in week one. Worth every penny!' },
        { author: 'David K.', role: fr ? 'Agence E-commerce' : 'E-commerce Agency', text: fr ? 'On livre 5× plus vite nos campagnes clients avec un rendu ultra premium.' : 'We ship client ad campaigns 5× faster with agency-grade animations.' },
        { author: 'Sofia R.', role: fr ? 'Boutique Mode' : 'DTC Fashion Brand', text: fr ? 'Zéro abonnement caché, export HTML5 propre et immédiat sur Shopify.' : 'Zero bloated scripts, clean HTML5 exports that drop straight into Shopify.' },
        { author: 'Marc D.', role: fr ? 'Directeur Marketing' : 'Growth Lead', text: fr ? 'Le meilleur ROI de toute notre stack marketing cette année. 5 étoiles méritées !' : 'Hands-down the highest ROI creative suite in our marketing stack this year.' }
      ]
    };

    const buildHtml = () => {
      const starCol = st.platform === 'trustpilot' ? '#00b67a' : st.accent;
      const platLabel = st.platform === 'trustpilot' ? 'Trustpilot Verified' : st.platform === 'google' ? 'Google Reviews' : 'Verified Buyers';
      const platIcon = st.platform === 'trustpilot' ? '★' : st.platform === 'google' ? 'G' : '✓';

      const jsonLd = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: st.business,
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: st.rating,
          reviewCount: st.count,
          bestRating: '5'
        },
        review: st.reviews.map(r => ({
          '@type': 'Review',
          author: { '@type': 'Person', name: r.author },
          reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
          reviewBody: r.text
        }))
      });

      const cardsHtml = st.reviews.map(r => `
        <article class="rcard">
          <div class="stars">★★★★★</div>
          <p class="qt">“${esc(r.text)}”</p>
          <div class="au"><div class="av">${esc(r.author.charAt(0).toUpperCase())}</div><div><b>${esc(r.author)}</b><span>${esc(r.role)}</span></div></div>
        </article>`).join('');

      const bodyBlock = st.layout === 'badge'
        ? `<div class="pill-widget">
             <div class="p-icon">${platIcon}</div>
             <div class="p-info">
               <div class="p-top"><span class="stars">★★★★★</span><b>${esc(st.rating)}/5</b><span>(${esc(st.count)} ${esc(platLabel)})</span></div>
               <div class="p-quote" id="pq">“${esc(st.reviews[0].text)}” — <b>${esc(st.reviews[0].author)}</b></div>
             </div>
             <a class="p-cta" href="${esc(st.url)}" target="_blank" rel="noopener">${esc(st.cta)}</a>
           </div>
           <script>var rs=${JSON.stringify(st.reviews)};var i=0;setInterval(function(){i=(i+1)%rs.length;var e=document.getElementById('pq');if(e)e.innerHTML='“'+rs[i].text+'” — <b>'+rs[i].author+'</b>';},3800);<\/script>`
        : st.layout === 'grid'
          ? `<div class="grid">${cardsHtml}</div>`
          : `<div class="mq-wrap"><div class="mq-track">${cardsHtml}${cardsHtml}</div></div>`;

      return `<!DOCTYPE html>
<html lang="${fr ? 'fr' : 'en'}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>${esc(st.business)} — ${esc(st.rating)}★ ${esc(platLabel)}</title>
<script type="application/ld+json">${jsonLd}<\/script>
<style>*{box-sizing:border-box;margin:0;padding:0;font-family:Inter,system-ui,sans-serif}body{background:#020617;color:#fff;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px}
.wall{width:100%;max-width:920px}.top{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;margin-bottom:22px}
.badge{display:inline-flex;align-items:center;gap:10px;padding:10px 16px;border-radius:14px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12)}
.p-icon{width:34px;height:34px;border-radius:10px;background:${starCol};color:#020617;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:1.1rem;flex-shrink:0}
.stars{color:${starCol};letter-spacing:2px;font-size:1rem}.top h2{font-size:1.2rem;font-weight:900}.sub{font-size:.78rem;color:#94a3b8}
.cta{padding:10px 18px;border-radius:11px;background:${starCol};color:#020617;text-decoration:none;font-weight:900;font-size:.82rem}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px}
.mq-wrap{overflow:hidden;mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
.mq-track{display:flex;gap:16px;width:max-content;animation:scroll 22s linear infinite}.mq-track:hover{animation-play-state:paused}
@keyframes scroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.rcard{width:280px;flex-shrink:0;background:rgba(15,23,42,.9);border:1px solid rgba(255,255,255,.12);border-radius:18px;padding:18px;display:flex;flex-direction:column;justify-content:space-between;gap:14px}
.grid .rcard{width:auto}.qt{font-size:.86rem;line-height:1.55;color:#e2e8f0}.au{display:flex;align-items:center;gap:10px}
.av{width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,${starCol},#8b5cf6);color:#fff;font-weight:900;display:flex;align-items:center;justify-content:center}
.au b{display:block;font-size:.84rem}.au span{font-size:.72rem;color:#94a3b8}
.pill-widget{background:rgba(15,23,42,.95);border:1px solid ${starCol}66;border-radius:18px;padding:16px 20px;display:flex;align-items:center;gap:14px;flex-wrap:wrap;box-shadow:0 20px 50px rgba(0,0,0,.6)}
.p-info{flex:1;min-width:220px}.p-top{display:flex;align-items:center;gap:8px;font-size:.84rem;margin-bottom:5px}.p-top span:last-child{color:#94a3b8;font-size:.76rem}
.p-quote{font-size:.82rem;color:#cbd5e1}.p-cta{padding:9px 14px;border-radius:10px;background:${starCol};color:#020617;text-decoration:none;font-weight:800;font-size:.78rem}
</style></head><body>
<div class="wall">
  ${st.layout !== 'badge' ? `<div class="top"><div class="badge"><div class="p-icon">${platIcon}</div><div><h2>${esc(st.business)} · ${esc(st.rating)} ★</h2><div class="sub">${esc(st.count)} ${esc(platLabel)} · SEO JSON-LD Ready</div></div></div><a class="cta" href="${esc(st.url)}" target="_blank" rel="noopener">${esc(st.cta)}</a></div>` : ''}
  ${bodyBlock}
</div></body></html>`;
    };

    registerExp('review-proof-wall', buildHtml);
    const render = () => {
      center.innerHTML = `<iframe style="width:100%;height:100%;border:none;" srcdoc="${buildHtml().replace(/"/g, '&quot;')}"></iframe>`;
    };

    right.innerHTML = `
      <h3 style="margin:0;font-size:15px;color:#fcd34d;">⭐ ${fr ? 'Mur d’Avis 5★ (SEO JSON-LD)' : '5-Star Review Proof Wall'}</h3>
      ${ctl(fr ? 'Nom de l’entreprise' : 'Business Name', `<input id="rev-b" style="${INP_S}" value="${esc(st.business)}">`)}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        ${ctl(fr ? 'Plateforme' : 'Platform Style', `<select id="rev-pl" style="${INP_S}">
          <option value="google">Google Reviews</option>
          <option value="trustpilot">Trustpilot Green</option>
          <option value="verified">Verified Buyers</option>
        </select>`)}
        ${ctl(fr ? 'Mise en page' : 'Layout', `<select id="rev-ly" style="${INP_S}">
          <option value="marquee">Infinite Marquee</option>
          <option value="grid">Bento Grid Wall</option>
          <option value="badge">Floating Trust Pill</option>
        </select>`)}
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        ${ctl(fr ? 'Note Moyenne' : 'Avg Rating', `<input id="rev-rt" style="${INP_S}" value="${esc(st.rating)}">`)}
        ${ctl(fr ? 'Nb Avis' : 'Review Count', `<input id="rev-cnt" style="${INP_S}" value="${esc(st.count)}">`)}
      </div>
      ${ctl('Review 1 Author & Quote', `<input id="rev-a0" style="${INP_S};margin-bottom:4px;" value="${esc(st.reviews[0].author)}"><input id="rev-q0" style="${INP_S}" value="${esc(st.reviews[0].text)}">`)}
      ${ctl('Review 2 Author & Quote', `<input id="rev-a1" style="${INP_S};margin-bottom:4px;" value="${esc(st.reviews[1].author)}"><input id="rev-q1" style="${INP_S}" value="${esc(st.reviews[1].text)}">`)}
      ${ctl('CTA Text', `<input id="rev-cta" style="${INP_S}" value="${esc(st.cta)}">`)}
      ${ctl('Target URL', `<input id="rev-url" style="${INP_S}" value="${esc(st.url)}">`)}
      ${ctl('Accent Star Color', `<input id="rev-col" type="color" value="${st.accent}" style="width:100%;height:34px;border:none;border-radius:6px;">`)}
      <button id="rev-btn-ide" style="${BTN_IDE}">💻 ${fr ? 'Éditer le Code dans IDE' : 'Edit Code in Studio Pro IDE'}</button>
      <button id="rev-btn-html" data-pro-export="1" style="${BTN_PRI}">📥 ${fr ? 'Exporter HTML5 + Schema SEO' : 'Export HTML5 + SEO Schema'}</button>`;

    [
      ['rev-b', 'business'], ['rev-pl', 'platform'], ['rev-ly', 'layout'],
      ['rev-rt', 'rating'], ['rev-cnt', 'count'], ['rev-cta', 'cta'], ['rev-url', 'url'], ['rev-col', 'accent']
    ].forEach(([id, k]) => {
      document.getElementById(id).oninput = (e) => { st[k] = e.target.value; render(); };
    });
    document.getElementById('rev-a0').oninput = (e) => { st.reviews[0].author = e.target.value; render(); };
    document.getElementById('rev-q0').oninput = (e) => { st.reviews[0].text = e.target.value; render(); };
    document.getElementById('rev-a1').oninput = (e) => { st.reviews[1].author = e.target.value; render(); };
    document.getElementById('rev-q1').oninput = (e) => { st.reviews[1].text = e.target.value; render(); };
    document.getElementById('rev-btn-ide').onclick = () => sendToIde('5-Star Review Proof Wall', buildHtml());
    document.getElementById('rev-btn-html').onclick = () => dlFile(buildHtml(), 'review-proof-wall-seo.html');

    if (window.GeniusUtils && window.GeniusUtils.registerCleanup) {
      window.GeniusUtils.registerCleanup('review-proof-wall', () => {
        window.revStudioInitialized = false;
      });
    }

    render();
  }

  // Chain cleanly onto window.renderTab
  const prevRenderTab = window.renderTab;
  window.renderTab = function (id) {
    if (typeof prevRenderTab === 'function') prevRenderTab(id);
    if (id === 'chat-ugc-ad') initChatUgc();
    else if (id === 'mystery-box-3d') initMysteryBox();
    else if (id === 'shoppable-hotspot') initShoppableHotspot();
    else if (id === 'review-proof-wall') initReviewProofWall();
  };
})();
