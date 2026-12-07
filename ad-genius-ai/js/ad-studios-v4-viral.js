/**
 * AD-GENIUS AI PRO — V4 Pack 1: 5 Viral & Unique Commercial Advertising Studios (35–39)
 * 100% Client-Side · $0 API · Strictly Bilingual EN/FR · Real HTML5 & 9:16 WebM Export · Free Edit in IDE
 *   35. fooh-3d-billboard   — 3D FOOH Times Square / Anamorphic Billboard Studio (Three.js + Handheld Cam)
 *   36. us-vs-them-ad       — "Us vs. Them" Animated Comparison Battle Ad (9:16/4:5 WebM + HTML5)
 *   37. podcast-reaction-ad — "1-Star Review Challenger" & Viral Podcast Audio-Wave UGC Studio
 *   38. peel-reveal-ad      — 3D Interactive Page-Peel Sticker & Coupon Reveal Ad
 *   39. swipe-stories-ad    — Shoppable Instagram Stories Bar & Tinder Swipe-to-Shop Card Deck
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

  function recordCanvas(canvas, btn, filename, ms, onRestart) {
    if (window.IAProGuard && !window.IAProGuard.isPro()) {
      if (typeof window.showPremiumModal === 'function') window.showPremiumModal();
      return;
    }
    if (typeof onRestart === 'function') onRestart();
    if (window.GeniusUtils && typeof window.GeniusUtils.recordCanvasWebM === 'function') {
      window.GeniusUtils.recordCanvasWebM(canvas, {
        durationMs: ms || 6000,
        filename: filename || 'ad-genius-video.webm',
        button: btn
      });
      return;
    }
    if (window.GeniusUtils && window.GeniusUtils.showToast) {
      window.GeniusUtils.showToast(isFr() ? 'Enregistreur WebM non disponible sur ce navigateur.' : 'WebM recorder unavailable in this browser.', 'error');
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

  function playTone(freq, type, dur) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!window.__agV4AudioCtx) window.__agV4AudioCtx = new AC();
      const ctx = window.__agV4AudioCtx;
      if (ctx.state === 'suspended') ctx.resume();
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq || 680, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime((freq || 680) * 1.25, ctx.currentTime + (dur || 0.09));
      g.gain.setValueAtTime(0.07, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + (dur || 0.12));
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + (dur || 0.13));
    } catch (e) {}
  }

  // =========================================================================
  // 35. 3D FOOH "TIMES SQUARE / ANAMORPHIC BILLBOARD" STUDIO
  // =========================================================================
  function initFoohBillboard() {
    if (window.foohStudioInitialized) return;
    window.foohStudioInitialized = true;
    const center = document.getElementById('fooh-center');
    const right = document.getElementById('fooh-right');
    if (!center || !right) return;
    const fr = isFr();

    const st = {
      scene: 'times-square',
      brand: 'AERO X LAB',
      headline: fr ? 'LE FUTUR ARRIVE EN 3D' : 'THE FUTURE DROPS NOW',
      tagline: fr ? 'ÉDITION LIMITÉE · -30% CE SOIR' : 'LIMITED DROP · 30% OFF TONIGHT',
      cta: 'IA-CODESTUDIO.COM',
      accent: '#00f0ff',
      secondary: '#ec4899',
      shake: true,
      imgObj: null,
      imgData: ''
    };

    center.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;gap:10px;width:100%;">
      <canvas id="fooh-canvas" width="450" height="800" style="max-height:80vh;max-width:100%;border-radius:28px;border:3px solid rgba(0,240,255,0.28);box-shadow:0 28px 75px rgba(0,0,0,0.8);background:#020617;"></canvas>
      <div style="font-size:11px;color:#94a3b8;">🏙️ ${fr ? 'Caméra 3D FOOH temps réel · Export 9:16 WebM & Three.js HTML5' : 'Real-Time 3D FOOH Camera · 9:16 WebM & Standalone Three.js HTML5'}</div>
    </div>`;

    const canvas = document.getElementById('fooh-canvas');
    let animId = null;
    let renderer = null;
    let scene3 = null;
    let camera = null;
    let screenTex = null;
    let screenCanvas = document.createElement('canvas');
    screenCanvas.width = 1024;
    screenCanvas.height = 512;
    let sctx = screenCanvas.getContext('2d');
    let startTs = performance.now();
    let useWebGL = typeof window.THREE !== 'undefined';

    let floatingMesh = null;
    let particles = null;
    let billboardGroup = null;
    let rainMesh = null;

    function paintBillboardTexture(t) {
      const W = screenCanvas.width, H = screenCanvas.height;
      const g = sctx.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, '#050816');
      g.addColorStop(0.5, st.accent + '44');
      g.addColorStop(1, st.secondary + '55');
      sctx.fillStyle = g;
      sctx.fillRect(0, 0, W, H);

      // LED scanline grid effect
      sctx.strokeStyle = 'rgba(255,255,255,0.06)';
      sctx.lineWidth = 1;
      for (let x = 0; x < W; x += 24) {
        sctx.beginPath(); sctx.moveTo(x, 0); sctx.lineTo(x, H); sctx.stroke();
      }
      for (let y = 0; y < H; y += 24) {
        sctx.beginPath(); sctx.moveTo(0, y); sctx.lineTo(W, y); sctx.stroke();
      }

      // Animated neon sweep bar
      const sweepX = ((t * 280) % (W + 300)) - 150;
      const sg = sctx.createLinearGradient(sweepX - 80, 0, sweepX + 80, 0);
      sg.addColorStop(0, 'rgba(255,255,255,0)');
      sg.addColorStop(0.5, 'rgba(255,255,255,0.18)');
      sg.addColorStop(1, 'rgba(255,255,255,0)');
      sctx.fillStyle = sg;
      sctx.fillRect(sweepX - 80, 0, 160, H);

      // Glowing frame
      sctx.strokeStyle = st.accent;
      sctx.lineWidth = 10;
      sctx.strokeRect(18, 18, W - 36, H - 36);

      // Brand pill
      sctx.fillStyle = st.secondary;
      sctx.beginPath();
      sctx.roundRect(54, 48, 300, 50, 25);
      sctx.fill();
      sctx.fillStyle = '#ffffff';
      sctx.font = '900 24px Outfit,Inter,sans-serif';
      sctx.textAlign = 'center';
      sctx.fillText('⚡ ' + st.brand.toUpperCase().slice(0, 16), 204, 82);

      // Product image on right if uploaded
      if (st.imgObj) {
        sctx.save();
        sctx.beginPath();
        sctx.roundRect(W - 320, 66, 260, 260, 28);
        sctx.clip();
        sctx.drawImage(st.imgObj, W - 320, 66, 260, 260);
        sctx.restore();
        sctx.strokeStyle = '#ffffff';
        sctx.lineWidth = 5;
        sctx.beginPath();
        sctx.roundRect(W - 320, 66, 260, 260, 28);
        sctx.stroke();
      }

      // Main headline
      sctx.textAlign = 'left';
      sctx.fillStyle = '#ffffff';
      sctx.font = '900 66px Outfit,Inter,sans-serif';
      const maxTW = st.imgObj ? W - 400 : W - 110;
      const lines = wrapLines(sctx, st.headline.toUpperCase(), maxTW, 2);
      lines.forEach((ln, idx) => {
        sctx.shadowColor = st.accent;
        sctx.shadowBlur = 22;
        sctx.fillText(ln, 54, 210 + idx * 78);
      });
      sctx.shadowBlur = 0;

      // Tagline & CTA strip
      sctx.fillStyle = '#fde047';
      sctx.font = '800 30px Inter,sans-serif';
      sctx.fillText(st.tagline.slice(0, 40), 54, 385);

      sctx.fillStyle = 'rgba(2,6,23,0.85)';
      sctx.beginPath();
      sctx.roundRect(54, 412, 460, 58, 14);
      sctx.fill();
      sctx.strokeStyle = st.accent;
      sctx.lineWidth = 3;
      sctx.stroke();
      sctx.fillStyle = '#ffffff';
      sctx.font = '800 24px Inter,sans-serif';
      sctx.fillText('🔗 ' + st.cta.toUpperCase().slice(0, 28), 78, 450);

      if (screenTex) screenTex.needsUpdate = true;
    }

    function buildThreeScene() {
      if (!useWebGL) return;
      try {
        const THREE = window.THREE;
        if (!renderer) {
          renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
          renderer.setSize(450, 800, false);
          renderer.setPixelRatio(1);
        }
        scene3 = new THREE.Scene();
        const bgColors = {
          'times-square': 0x040712,
          'cyber-tokyo': 0x090416,
          'metro-lightbox': 0x060a14,
          'sky-balloon': 0x0b1126
        };
        scene3.background = new THREE.Color(bgColors[st.scene] || 0x040712);
        scene3.fog = new THREE.FogExp2(bgColors[st.scene] || 0x040712, 0.042);

        camera = new THREE.PerspectiveCamera(52, 450 / 800, 0.1, 120);
        camera.position.set(0, 1.8, 11.5);

        const amb = new THREE.AmbientLight(0xffffff, 0.75);
        scene3.add(amb);
        const pt1 = new THREE.PointLight(new THREE.Color(st.accent), 3.2, 40);
        pt1.position.set(-4, 6, 8);
        scene3.add(pt1);
        const pt2 = new THREE.PointLight(new THREE.Color(st.secondary), 2.8, 40);
        pt2.position.set(5, 3, 7);
        scene3.add(pt2);

        screenTex = new THREE.CanvasTexture(screenCanvas);
        const screenMat = new THREE.MeshBasicMaterial({ map: screenTex });
        const darkBldgMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.45, metalness: 0.6 });
        const winGlowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(st.accent), transparent: true, opacity: 0.35 });

        billboardGroup = new THREE.Group();
        scene3.add(billboardGroup);

        // Wet reflective city street floor
        const floorGeo = new THREE.PlaneGeometry(60, 60);
        const floorMat = new THREE.MeshStandardMaterial({ color: 0x050814, roughness: 0.18, metalness: 0.85 });
        const floor = new THREE.Mesh(floorGeo, floorMat);
        floor.rotation.x = -Math.PI / 2;
        floor.position.y = -4.2;
        scene3.add(floor);

        // Background city skyscraper silhouettes
        const bldgPositions = [
          [-7.5, 2, -6, 3.6, 16, 4],
          [7.8, 1.5, -5.5, 3.8, 15, 4],
          [-4.5, 3, -12, 4.2, 19, 4],
          [4.8, 2.5, -11, 4.5, 18, 4],
          [0, 1, -15, 5.5, 20, 4]
        ];
        bldgPositions.forEach(([x, y, z, w, h, d]) => {
          const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), darkBldgMat);
          m.position.set(x, y, z);
          scene3.add(m);
          const strip = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.8, 0.14), winGlowMat);
          strip.position.set(x, y + h * 0.25, z + d / 2 + 0.05);
          scene3.add(strip);
        });

        if (st.scene === 'times-square') {
          // Curved L-shaped Anamorphic Corner Billboard!
          const mainTower = new THREE.Mesh(new THREE.BoxGeometry(5.6, 15, 5.6), darkBldgMat);
          mainTower.position.set(0, 2.8, -1.6);
          billboardGroup.add(mainTower);

          const curveGeo = new THREE.CylinderGeometry(3.85, 3.85, 3.3, 36, 1, true, -Math.PI * 0.34, Math.PI * 0.68);
          const curvedScreen = new THREE.Mesh(curveGeo, screenMat);
          curvedScreen.position.set(0, 2.1, -1.5);
          billboardGroup.add(curvedScreen);

          // 3D Anamorphic Pop-Out Object bursting out of the LED corner!
          const popMat = new THREE.MeshStandardMaterial({
            color: new THREE.Color(st.accent),
            emissive: new THREE.Color(st.secondary),
            emissiveIntensity: 0.45,
            metalness: 0.7,
            roughness: 0.2
          });
          floatingMesh = new THREE.Mesh(new THREE.OctahedronGeometry(1.05, 0), popMat);
          floatingMesh.position.set(0, 2.1, 3.2);
          billboardGroup.add(floatingMesh);
        } else if (st.scene === 'cyber-tokyo') {
          const frame = new THREE.Mesh(new THREE.BoxGeometry(7.2, 3.9, 0.5), darkBldgMat);
          frame.position.set(0, 2.3, 0);
          billboardGroup.add(frame);
          const scr = new THREE.Mesh(new THREE.PlaneGeometry(6.8, 3.45), screenMat);
          scr.position.set(0, 2.3, 0.28);
          billboardGroup.add(scr);
          floatingMesh = new THREE.Mesh(
            new THREE.TorusGeometry(1.1, 0.12, 16, 48),
            new THREE.MeshBasicMaterial({ color: new THREE.Color(st.accent) })
          );
          floatingMesh.position.set(0, 2.3, 1.8);
          billboardGroup.add(floatingMesh);
        } else if (st.scene === 'metro-lightbox') {
          for (let i = 0; i < 3; i++) {
            const box = new THREE.Mesh(new THREE.BoxGeometry(6.2, 3.3, 0.35), darkBldgMat);
            box.position.set(0, 1.8, -i * 5.2);
            billboardGroup.add(box);
            const scr = new THREE.Mesh(new THREE.PlaneGeometry(5.9, 3.0), screenMat);
            scr.position.set(0, 1.8, -i * 5.2 + 0.2);
            billboardGroup.add(scr);
          }
          floatingMesh = new THREE.Mesh(
            new THREE.IcosahedronGeometry(0.75, 0),
            new THREE.MeshStandardMaterial({ color: new THREE.Color(st.secondary), metalness: 0.8, roughness: 0.15 })
          );
          floatingMesh.position.set(0, -1.2, 3.1);
          billboardGroup.add(floatingMesh);
        } else {
          // Giant Floating 3D Blimp / Orb Billboard over City Skyline
          const orb = new THREE.Mesh(new THREE.SphereGeometry(2.65, 36, 28), screenMat);
          orb.position.set(0, 2.5, 0);
          billboardGroup.add(orb);
          floatingMesh = orb;
          const halo = new THREE.Mesh(
            new THREE.TorusGeometry(3.25, 0.08, 12, 64),
            new THREE.MeshBasicMaterial({ color: new THREE.Color(st.accent) })
          );
          halo.rotation.x = Math.PI * 0.42;
          halo.position.set(0, 2.5, 0);
          billboardGroup.add(halo);
        }

        // City atmosphere / neon rain particles
        const pCount = 260;
        const pos = new Float32Array(pCount * 3);
        for (let i = 0; i < pCount; i++) {
          pos[i * 3] = (Math.random() - 0.5) * 18;
          pos[i * 3 + 1] = Math.random() * 14 - 4;
          pos[i * 3 + 2] = (Math.random() - 0.5) * 16 + 2;
        }
        const pGeo = new THREE.BufferGeometry();
        pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        const pMat = new THREE.PointsMaterial({
          color: new THREE.Color(st.scene === 'cyber-tokyo' ? st.accent : '#ffffff'),
          size: st.scene === 'cyber-tokyo' ? 0.12 : 0.09,
          transparent: true,
          opacity: 0.72
        });
        particles = new THREE.Points(pGeo, pMat);
        scene3.add(particles);
        rainMesh = particles;
      } catch (e) {
        useWebGL = false;
      }
    }

    function animate(now) {
      const t = (now - startTs) / 1000;
      paintBillboardTexture(t);

      if (useWebGL && renderer && scene3 && camera) {
        // Handheld smartphone FOOH realism
        const sh = st.shake ? 1 : 0;
        camera.position.x = Math.sin(t * 0.85) * 1.15 + Math.sin(t * 5.2) * 0.04 * sh;
        camera.position.y = 1.65 + Math.cos(t * 0.65) * 0.35 + Math.cos(t * 6.4) * 0.035 * sh;
        camera.position.z = 11.2 + Math.sin(t * 0.5) * 0.8;
        camera.lookAt(0, 2.0, 0);

        if (floatingMesh) {
          floatingMesh.rotation.y = t * 0.9;
          if (st.scene !== 'sky-balloon') {
            floatingMesh.rotation.x = t * 0.55;
            floatingMesh.position.y = (st.scene === 'metro-lightbox' ? -1.1 : 2.1) + Math.sin(t * 2.4) * 0.25;
          } else {
            floatingMesh.position.y = 2.5 + Math.sin(t * 1.6) * 0.35;
          }
        }
        if (rainMesh) {
          const arr = rainMesh.geometry.attributes.position.array;
          const speed = st.scene === 'cyber-tokyo' ? 0.16 : 0.03;
          for (let i = 1; i < arr.length; i += 3) {
            arr[i] -= speed;
            if (arr[i] < -4.2) arr[i] = 10;
          }
          rainMesh.geometry.attributes.position.needsUpdate = true;
        }
        renderer.render(scene3, camera);
      } else {
        // Graceful 2D fallback if WebGL context unavailable
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.fillStyle = '#040712';
          ctx.fillRect(0, 0, 450, 800);
          ctx.drawImage(screenCanvas, 20, 180, 410, 220);
        }
      }
      animId = requestAnimationFrame(animate);
    }

    const buildHtml = () => `<!DOCTYPE html>
<html lang="${fr ? 'fr' : 'en'}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>${esc(st.brand)} — 3D FOOH Billboard Ad</title>
<style>*{box-sizing:border-box;margin:0;padding:0;font-family:Inter,system-ui,sans-serif}body{background:#020617;color:#fff;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:16px}
.stage{position:relative;width:100%;max-width:430px;aspect-ratio:9/16;border-radius:28px;overflow:hidden;border:2px solid ${st.accent}66;box-shadow:0 28px 75px rgba(0,0,0,.85);background:#040712}
canvas{width:100%;height:100%;display:block}.hud{position:absolute;left:16px;right:16px;bottom:18px;background:rgba(2,6,23,.82);backdrop-filter:blur(10px);border:1px solid ${st.accent}66;border-radius:18px;padding:14px;display:flex;justify-content:space-between;align-items:center;gap:10px}
.cta{padding:10px 16px;border-radius:12px;background:linear-gradient(135deg,${st.accent},${st.secondary});color:#020617;text-decoration:none;font-weight:900;font-size:12px;white-space:nowrap}</style>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"><\/script></head><body>
<div class="stage"><canvas id="c"></canvas><div class="hud"><div><div style="font-size:10px;font-weight:900;color:${st.accent}">🏙️ FOOH 3D · ${esc(st.brand)}</div><div style="font-size:13px;font-weight:800">${esc(st.headline)}</div></div><a class="cta" href="https://${esc(st.cta.replace(/^https?:\/\//i, ''))}" target="_blank" rel="noopener">${fr ? 'VOIR →' : 'SHOP →'}</a></div></div>
<script>(function(){var c=document.getElementById('c'),r=new THREE.WebGLRenderer({canvas:c,antialias:true});r.setSize(450,800,false);var s=new THREE.Scene();s.background=new THREE.Color(0x040712);var cam=new THREE.PerspectiveCamera(52,450/800,0.1,100);cam.position.set(0,1.8,11);s.add(new THREE.AmbientLight(0xffffff,0.8));var p1=new THREE.PointLight('${st.accent}',3,40);p1.position.set(-4,5,8);s.add(p1);var sc=document.createElement('canvas');sc.width=1024;sc.height=512;var x=sc.getContext('2d');var g=x.createLinearGradient(0,0,1024,512);g.addColorStop(0,'#050816');g.addColorStop(0.5,'${st.accent}55');g.addColorStop(1,'${st.secondary}66');x.fillStyle=g;x.fillRect(0,0,1024,512);x.strokeStyle='${st.accent}';x.lineWidth=10;x.strokeRect(18,18,988,476);x.fillStyle='#fff';x.font='900 62px Inter,sans-serif';x.fillText(${JSON.stringify(st.headline.toUpperCase())},50,230);x.fillStyle='#fde047';x.font='800 32px Inter,sans-serif';x.fillText(${JSON.stringify(st.tagline)},50,330);var tex=new THREE.CanvasTexture(sc);var scr=new THREE.Mesh(new THREE.CylinderGeometry(3.8,3.8,3.3,36,1,true,-1.05,2.1),new THREE.MeshBasicMaterial({map:tex}));scr.position.set(0,1.9,-1.4);s.add(scr);var orb=new THREE.Mesh(new THREE.OctahedronGeometry(1,0),new THREE.MeshStandardMaterial({color:'${st.accent}',emissive:'${st.secondary}',emissiveIntensity:0.4,metalness:0.7,roughness:0.2}));orb.position.set(0,1.9,3);s.add(orb);var t0=performance.now();function loop(n){var t=(n-t0)/1000;cam.position.x=Math.sin(t*0.8)*1.1;cam.lookAt(0,1.9,0);orb.rotation.y=t;orb.rotation.x=t*0.6;r.render(s,cam);requestAnimationFrame(loop);}requestAnimationFrame(loop);})();<\/script></body></html>`;

    registerExp('fooh-3d-billboard', buildHtml);

    right.innerHTML = `<div style="font-weight:900;font-size:14px;color:#00f0ff;margin-bottom:4px;">🏙️ ${fr ? 'Studio Billboard 3D FOOH' : '3D FOOH Billboard Studio'}</div>
      ${ctl(fr ? 'Scène Urbaine 3D' : '3D City Scene', `<select id="fooh-sc" style="${INP_S}">
        <option value="times-square">🗽 Times Square Curved Anamorphic</option>
        <option value="cyber-tokyo">🌧️ Cyber Tokyo Rainy Neon</option>
        <option value="metro-lightbox">🚇 Metro / Airport Lightbox</option>
        <option value="sky-balloon">🎈 Giant 3D Sky Orb over City</option>
      </select>`)}
      ${ctl(fr ? 'Nom de la Marque' : 'Brand Name', `<input id="fooh-br" style="${INP_S}" value="${esc(st.brand)}">`)}
      ${ctl(fr ? 'Titre Géant LED' : 'Giant LED Headline', `<input id="fooh-hl" style="${INP_S}" value="${esc(st.headline)}">`)}
      ${ctl(fr ? 'Accroche / Promo' : 'Promo Tagline', `<input id="fooh-tg" style="${INP_S}" value="${esc(st.tagline)}">`)}
      ${ctl(fr ? 'Site Web affiché' : 'Displayed URL', `<input id="fooh-url" style="${INP_S}" value="${esc(st.cta)}">`)}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        ${ctl(fr ? 'Néon Principal' : 'Primary Neon', `<input id="fooh-c1" type="color" value="${st.accent}" style="width:100%;height:34px;border:none;border-radius:8px;">`)}
        ${ctl(fr ? 'Néon Secondaire' : 'Secondary Neon', `<input id="fooh-c2" type="color" value="${st.secondary}" style="width:100%;height:34px;border:none;border-radius:8px;">`)}
      </div>
      ${ctl(fr ? 'Logo / Photo Produit (opt.)' : 'Logo / Product Photo (opt.)', `<input id="fooh-img" type="file" accept="image/*" style="color:#cbd5e1;font-size:11px;">`)}
      <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:#cbd5e1;"><input id="fooh-sh" type="checkbox" checked> 🎥 ${fr ? 'Caméra réaliste filmée à la main' : 'Realistic Handheld FOOH Camera'}</label>
      <button id="fooh-btn-webm" data-pro-export="1" style="${BTN_PRI}">🎬 ${fr ? 'Exporter Vidéo 9:16 WebM (6s)' : 'Export 9:16 WebM Video (6s)'}</button>
      <button id="fooh-btn-ide" style="${BTN_IDE}">💻 ${fr ? 'Éditer le Code 3D dans IDE' : 'Edit 3D Code in Studio Pro IDE'}</button>
      <button id="fooh-btn-html" data-pro-export="1" style="${BTN_SEC}">📥 ${fr ? 'Exporter HTML5 Three.js' : 'Export Standalone 3D HTML5'}</button>`;

    document.getElementById('fooh-sc').onchange = (e) => { st.scene = e.target.value; buildThreeScene(); };
    [['fooh-br', 'brand'], ['fooh-hl', 'headline'], ['fooh-tg', 'tagline'], ['fooh-url', 'cta']].forEach(([id, k]) => {
      document.getElementById(id).oninput = (e) => { st[k] = e.target.value; };
    });
    document.getElementById('fooh-c1').oninput = (e) => { st.accent = e.target.value; buildThreeScene(); };
    document.getElementById('fooh-c2').oninput = (e) => { st.secondary = e.target.value; buildThreeScene(); };
    document.getElementById('fooh-sh').onchange = (e) => { st.shake = e.target.checked; };
    document.getElementById('fooh-img').onchange = (e) => {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      const rd = new FileReader();
      rd.onload = () => {
        st.imgData = rd.result;
        const im = new Image(); im.onload = () => { st.imgObj = im; }; im.src = rd.result;
      };
      rd.readAsDataURL(f);
    };
    document.getElementById('fooh-btn-ide').onclick = () => sendToIde('3D FOOH Billboard Ad', buildHtml());
    document.getElementById('fooh-btn-html').onclick = () => dlFile(buildHtml(), 'fooh-3d-billboard-ad.html');
    document.getElementById('fooh-btn-webm').onclick = () => {
      recordCanvas(canvas, document.getElementById('fooh-btn-webm'), 'fooh-times-square-9x16.webm', 6000, () => { startTs = performance.now(); });
    };

    if (window.GeniusUtils && window.GeniusUtils.registerCleanup) {
      window.GeniusUtils.registerCleanup('fooh-3d-billboard', () => {
        if (animId) cancelAnimationFrame(animId);
        if (renderer) { try { renderer.dispose(); } catch (e) {} renderer = null; }
        window.foohStudioInitialized = false;
      });
    }

    buildThreeScene();
    animId = requestAnimationFrame(animate);
  }

  // =========================================================================
  // 36. "US VS. THEM" ANIMATED COMPARISON BATTLE AD
  // =========================================================================
  function initUsVsThem() {
    if (window.uvtStudioInitialized) return;
    window.uvtStudioInitialized = true;
    const center = document.getElementById('uvt-center');
    const right = document.getElementById('uvt-right');
    if (!center || !right) return;
    const fr = isFr();

    const st = {
      ratio: '9:16',
      headline: fr ? 'POURQUOI 12 000+ CLIENTS NOUS CHOISISSENT' : 'WHY 12,000+ BUYERS SWITCHED TO US',
      usName: 'NOVA PRO',
      themName: fr ? 'AUTRES MARQUES' : 'GENERIC BRANDS',
      usPrice: fr ? '39€' : '$39',
      themPrice: fr ? '89€+' : '$89+',
      rows: fr
        ? 'Résultats visibles en 48h\nZéro abonnement caché\nGarantie satisfait 60 jours\nLivraison express 24h incluse\nSupport VIP humain 7j/7'
        : 'Visible results in 48 hours\nZero recurring hidden fees\n60-Day Money-Back Guarantee\nFree 24h Express Shipping\n24/7 Priority VIP Support',
      cta: fr ? 'PASSER CHEZ NOVA PRO (-40%) →' : 'SWITCH TO NOVA PRO (40% OFF) →',
      url: 'https://ia-codestudio.com',
      accent: '#10b981',
      sound: false
    };

    center.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;gap:10px;width:100%;">
      <canvas id="uvt-canvas" width="450" height="800" style="max-height:80vh;max-width:100%;border-radius:26px;border:2px solid rgba(16,185,129,0.35);box-shadow:0 28px 70px rgba(0,0,0,0.75);"></canvas>
    </div>`;

    const canvas = document.getElementById('uvt-canvas');
    const ctx = canvas.getContext('2d');
    let animId = null;
    let startTs = performance.now();
    let lastDing = -1;

    function getRows() {
      return String(st.rows || '').split('\n').map(x => x.trim()).filter(Boolean).slice(0, 6);
    }

    function applyRatio() {
      if (st.ratio === '4:5') { canvas.width = 480; canvas.height = 600; }
      else { canvas.width = 450; canvas.height = 800; }
    }

    function drawFrame(now) {
      const W = canvas.width, H = canvas.height;
      const elapsed = ((now - startTs) / 1000) % 7.0;
      const rows = getRows();

      // Background
      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, '#020617');
      bg.addColorStop(0.55, '#0f172a');
      bg.addColorStop(1, '#042f2e');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Top VS pill
      ctx.fillStyle = st.accent + '28';
      ctx.strokeStyle = st.accent;
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(W / 2 - 96, 26, 192, 30, 15); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#6ee7b7';
      ctx.font = '900 11px Inter,sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('⚔️ US VS. THEM BATTLE', W / 2, 45);

      // Headline
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 ' + (st.ratio === '4:5' ? '22px' : '24px') + ' Outfit,Inter,sans-serif';
      const hLines = wrapLines(ctx, st.headline.toUpperCase(), W - 44, 2);
      hLines.forEach((ln, i) => ctx.fillText(ln, W / 2, 86 + i * 28));

      const tableTop = hLines.length > 1 ? 136 : 114;
      const colW = (W - 44) / 2;
      const leftX = 18;
      const rightX = 26 + colW;
      const cardH = H - tableTop - 98;

      // US Column (Winning Glow)
      const ug = ctx.createLinearGradient(leftX, tableTop, leftX, tableTop + cardH);
      ug.addColorStop(0, st.accent + '35');
      ug.addColorStop(1, 'rgba(6,78,59,0.45)');
      ctx.fillStyle = ug;
      ctx.strokeStyle = st.accent;
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.roundRect(leftX, tableTop, colW, cardH, 20); ctx.fill(); ctx.stroke();

      // Winner ribbon
      ctx.fillStyle = st.accent;
      ctx.beginPath(); ctx.roundRect(leftX + colW / 2 - 58, tableTop - 13, 116, 24, 12); ctx.fill();
      ctx.fillStyle = '#022c22';
      ctx.font = '900 10px Inter,sans-serif';
      ctx.fillText('🏆 ' + (fr ? 'MEILLEUR CHOIX' : 'BEST CHOICE'), leftX + colW / 2, tableTop + 3);

      // THEM Column (Muted Red)
      ctx.fillStyle = 'rgba(255,255,255,0.035)';
      ctx.strokeStyle = 'rgba(244,63,94,0.38)';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(rightX, tableTop, colW, cardH, 20); ctx.fill(); ctx.stroke();

      // Column headers & prices
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 17px Outfit,Inter,sans-serif';
      ctx.fillText(st.usName.toUpperCase().slice(0, 14), leftX + colW / 2, tableTop + 38);
      ctx.fillStyle = '#34d399';
      ctx.font = '900 26px Outfit,Inter,sans-serif';
      ctx.fillText(st.usPrice, leftX + colW / 2, tableTop + 68);

      ctx.fillStyle = '#94a3b8';
      ctx.font = '800 15px Outfit,Inter,sans-serif';
      ctx.fillText(st.themName.toUpperCase().slice(0, 15), rightX + colW / 2, tableTop + 38);
      ctx.fillStyle = '#fb7185';
      ctx.font = '800 22px Outfit,Inter,sans-serif';
      ctx.fillText(st.themPrice, rightX + colW / 2, tableTop + 68);

      // Animated rows
      const rowStartY = tableTop + 94;
      const rowStep = Math.min(72, (cardH - 104) / Math.max(1, rows.length));
      rows.forEach((txt, idx) => {
        const appearAt = 0.45 + idx * 0.65;
        if (elapsed < appearAt) return;
        if (st.sound && lastDing < idx) {
          lastDing = idx;
          playTone(620 + idx * 75, 'triangle', 0.1);
        }
        const pop = Math.min(1, (elapsed - appearAt) * 5);
        const y = rowStartY + idx * rowStep;

        ctx.save();
        ctx.globalAlpha = pop;
        ctx.translate(0, (1 - pop) * 10);

        // US row card
        ctx.fillStyle = 'rgba(16,185,129,0.16)';
        ctx.beginPath(); ctx.roundRect(leftX + 10, y, colW - 20, rowStep - 10, 12); ctx.fill();
        ctx.fillStyle = '#34d399';
        ctx.font = '900 16px Inter,sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('✅', leftX + 18, y + (rowStep - 10) / 2 + 6);
        ctx.fillStyle = '#f8fafc';
        ctx.font = '700 12px Inter,sans-serif';
        const rLines = wrapLines(ctx, txt, colW - 56, 2);
        rLines.forEach((rl, ri) => ctx.fillText(rl, leftX + 44, y + 20 + ri * 15));

        // THEM row card
        ctx.fillStyle = 'rgba(244,63,94,0.09)';
        ctx.beginPath(); ctx.roundRect(rightX + 10, y, colW - 20, rowStep - 10, 12); ctx.fill();
        ctx.fillStyle = '#f43f5e';
        ctx.font = '900 15px Inter,sans-serif';
        ctx.fillText('❌', rightX + 18, y + (rowStep - 10) / 2 + 6);
        ctx.fillStyle = '#64748b';
        ctx.font = '600 11.5px Inter,sans-serif';
        rLines.forEach((rl, ri) => ctx.fillText(rl, rightX + 44, y + 20 + ri * 15));

        ctx.restore();
      });
      if (elapsed < 0.3) lastDing = -1;

      // Pulsing bottom CTA
      const pulse = 1 + Math.sin(elapsed * 7) * 0.024;
      ctx.save();
      ctx.translate(W / 2, H - 46);
      ctx.scale(pulse, pulse);
      const cg = ctx.createLinearGradient(-185, 0, 185, 0);
      cg.addColorStop(0, st.accent);
      cg.addColorStop(1, '#06b6d4');
      ctx.fillStyle = cg;
      ctx.beginPath(); ctx.roundRect(-190, -25, 380, 50, 25); ctx.fill();
      ctx.fillStyle = '#022c22';
      ctx.font = '900 14px Inter,sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(st.cta.slice(0, 34), 0, 5);
      ctx.restore();

      animId = requestAnimationFrame(drawFrame);
    }

    const buildHtml = () => {
      const rows = getRows();
      const rowsHtml = rows.map(r => `<tr><td class="us">✅ ${esc(r)}</td><td class="th">❌ ${esc(r)}</td></tr>`).join('');
      return `<!DOCTYPE html>
<html lang="${fr ? 'fr' : 'en'}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>${esc(st.usName)} vs ${esc(st.themName)}</title>
<style>*{box-sizing:border-box;margin:0;padding:0;font-family:Inter,system-ui,sans-serif}body{background:#020617;color:#fff;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px}
.wrap{width:100%;max-width:680px;background:linear-gradient(155deg,#0f172a,#042f2e);border:1px solid ${st.accent}66;border-radius:24px;padding:28px;box-shadow:0 28px 70px rgba(0,0,0,.65);text-align:center}
.pill{display:inline-block;padding:5px 14px;border-radius:99px;background:${st.accent}25;color:#6ee7b7;font-size:11px;font-weight:900;letter-spacing:.08em;margin-bottom:10px}
h1{font-size:1.45rem;font-weight:900;margin-bottom:18px}
table{width:100%;border-collapse:separate;border-spacing:10px 8px;margin-bottom:20px}
th{padding:16px 12px;border-radius:16px;font-size:1rem;font-weight:900}
th.us-h{background:${st.accent}33;border:2px solid ${st.accent};color:#fff}th.us-h b{display:block;font-size:1.6rem;color:#34d399;margin-top:4px}
th.th-h{background:rgba(255,255,255,.04);border:1px solid rgba(244,63,94,.35);color:#94a3b8}th.th-h b{display:block;font-size:1.3rem;color:#fb7185;margin-top:4px}
td{padding:12px 14px;border-radius:12px;font-size:.86rem;font-weight:700;text-align:left}
td.us{background:rgba(16,185,129,.14);border:1px solid rgba(16,185,129,.3);color:#f8fafc}
td.th{background:rgba(244,63,94,.08);border:1px solid rgba(244,63,94,.2);color:#94a3b8;text-decoration:line-through}
.cta{display:inline-block;width:100%;padding:15px;border-radius:14px;background:linear-gradient(135deg,${st.accent},#06b6d4);color:#022c22;text-decoration:none;font-weight:900;font-size:1rem}</style></head><body>
<div class="wrap"><span class="pill">⚔️ US VS. THEM</span><h1>${esc(st.headline)}</h1>
<table><thead><tr><th class="us-h">🏆 ${esc(st.usName)}<b>${esc(st.usPrice)}</b></th><th class="th-h">${esc(st.themName)}<b>${esc(st.themPrice)}</b></th></tr></thead><tbody>${rowsHtml}</tbody></table>
<a class="cta" href="${esc(st.url)}" target="_blank" rel="noopener">${esc(st.cta)}</a></div></body></html>`;
    };

    registerExp('us-vs-them-ad', buildHtml);

    right.innerHTML = `<div style="font-weight:900;font-size:14px;color:#34d399;margin-bottom:4px;">⚔️ ${fr ? 'Comparatif "Us vs. Them" Viral' : '"Us vs. Them" Battle Ad'}</div>
      ${ctl(fr ? 'Format Vidéo' : 'Aspect Ratio', `<select id="uvt-rat" style="${INP_S}">
        <option value="9:16">📱 9:16 TikTok / Reels / Shorts</option>
        <option value="4:5">🟦 4:5 Meta / Instagram Feed</option>
      </select>`)}
      ${ctl(fr ? 'Titre Principal' : 'Headline', `<input id="uvt-hl" style="${INP_S}" value="${esc(st.headline)}">`)}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        ${ctl(fr ? 'Notre Marque' : 'Our Brand', `<input id="uvt-us" style="${INP_S}" value="${esc(st.usName)}">`)}
        ${ctl(fr ? 'Concurrents' : 'Competitors', `<input id="uvt-th" style="${INP_S}" value="${esc(st.themName)}">`)}
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        ${ctl(fr ? 'Notre Prix' : 'Our Price', `<input id="uvt-up" style="${INP_S}" value="${esc(st.usPrice)}">`)}
        ${ctl(fr ? 'Leur Prix' : 'Their Price', `<input id="uvt-tp" style="${INP_S}" value="${esc(st.themPrice)}">`)}
      </div>
      ${ctl(fr ? 'Points Clés (1 par ligne)' : 'Comparison Rows (1 per line)', `<textarea id="uvt-rows" rows="5" style="${INP_S}">${esc(st.rows)}</textarea>`)}
      ${ctl('CTA Text', `<input id="uvt-cta" style="${INP_S}" value="${esc(st.cta)}">`)}
      ${ctl('Target URL', `<input id="uvt-url" style="${INP_S}" value="${esc(st.url)}">`)}
      ${ctl(fr ? 'Couleur Gagnante' : 'Winner Accent', `<input id="uvt-col" type="color" value="${st.accent}" style="width:100%;height:34px;border:none;border-radius:8px;">`)}
      <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:#cbd5e1;"><input id="uvt-snd" type="checkbox"> 🔔 ${fr ? 'Son Ding par avantage (Aperçu)' : 'Checkmark Ding SFX (Preview)'}</label>
      <button id="uvt-replay" style="${BTN_SEC}">🔄 ${fr ? 'Rejouer l’animation' : 'Replay Animation'}</button>
      <button id="uvt-btn-webm" data-pro-export="1" style="${BTN_PRI}">🎬 ${fr ? 'Exporter Vidéo WebM (6s)' : 'Export 6s WebM Video'}</button>
      <button id="uvt-btn-ide" style="${BTN_IDE}">💻 ${fr ? 'Éditer le Code dans IDE' : 'Edit Code in Studio Pro IDE'}</button>
      <button id="uvt-btn-html" data-pro-export="1" style="${BTN_SEC}">📥 ${fr ? 'Exporter Widget HTML5' : 'Export Interactive HTML5'}</button>`;

    document.getElementById('uvt-rat').onchange = (e) => { st.ratio = e.target.value; applyRatio(); };
    [['uvt-hl', 'headline'], ['uvt-us', 'usName'], ['uvt-th', 'themName'], ['uvt-up', 'usPrice'], ['uvt-tp', 'themPrice'], ['uvt-rows', 'rows'], ['uvt-cta', 'cta'], ['uvt-url', 'url'], ['uvt-col', 'accent']].forEach(([id, k]) => {
      document.getElementById(id).oninput = (e) => { st[k] = e.target.value; };
    });
    document.getElementById('uvt-snd').onchange = (e) => { st.sound = e.target.checked; };
    document.getElementById('uvt-replay').onclick = () => { startTs = performance.now(); lastDing = -1; };
    document.getElementById('uvt-btn-ide').onclick = () => sendToIde('Us vs. Them Battle Ad', buildHtml());
    document.getElementById('uvt-btn-html').onclick = () => dlFile(buildHtml(), 'us-vs-them-battle-ad.html');
    document.getElementById('uvt-btn-webm').onclick = () => {
      recordCanvas(canvas, document.getElementById('uvt-btn-webm'), 'us-vs-them-battle-ad.webm', 6500, () => { startTs = performance.now(); lastDing = -1; });
    };

    if (window.GeniusUtils && window.GeniusUtils.registerCleanup) {
      window.GeniusUtils.registerCleanup('us-vs-them-ad', () => {
        if (animId) cancelAnimationFrame(animId);
        window.uvtStudioInitialized = false;
      });
    }

    applyRatio();
    animId = requestAnimationFrame(drawFrame);
  }

  // =========================================================================
  // 37. "1-STAR REVIEW CHALLENGER" & VIRAL PODCAST AUDIO-WAVE UGC STUDIO
  // =========================================================================
  function initPodcastReaction() {
    if (window.podStudioInitialized) return;
    window.podStudioInitialized = true;
    const center = document.getElementById('pod-center');
    const right = document.getElementById('pod-right');
    if (!center || !right) return;
    const fr = isFr();

    const st = {
      mode: 'review-1star',
      badge: fr ? '🎙️ EXTRAIT VIRAL · RÉPONSE OFFICIELLE' : '🎙️ VIRAL CLIP · HONEST RESPONSE',
      criticUser: '@skeptic_buyer',
      criticText: fr ? '⭐☆☆☆☆ "Trop beau pour être vrai ! Impossible que ça marche en 5 minutes..."' : '⭐☆☆☆☆ "No way this actually works in 5 minutes — total hype?!"',
      replyHook: fr ? 'ON A TESTÉ EN DIRECT : 4.9★ SUR 2 480 AVIS VÉRIFIÉS' : 'WE TESTED IT LIVE: 4.9★ ACROSS 2,480 VERIFIED ORDERS',
      captions: fr
        ? 'VOICI POURQUOI TOUT LE MONDE EN PARLE CE MOIS-CI — ESSAI SANS RISQUE 60 JOURS'
        : 'HERE IS WHY EVERYONE IS SWITCHING THIS MONTH — 60-DAY RISK-FREE GUARANTEE',
      rating: '4.9',
      reviews: '2,480+',
      cta: fr ? 'TESTER SANS RISQUE (-30%) →' : 'TRY RISK-FREE (30% OFF) →',
      url: 'https://ia-codestudio.com',
      accent: '#f43f5e',
      imgObj: null,
      micActive: false
    };

    center.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;gap:10px;width:100%;">
      <canvas id="pod-canvas" width="450" height="800" style="max-height:80vh;max-width:100%;border-radius:30px;border:3px solid rgba(244,63,94,0.35);box-shadow:0 28px 75px rgba(0,0,0,0.8);"></canvas>
    </div>`;

    const canvas = document.getElementById('pod-canvas');
    const ctx = canvas.getContext('2d');
    let animId = null;
    let startTs = performance.now();
    let micStream = null;
    let analyser = null;
    let freqData = null;

    async function toggleMic() {
      const btn = document.getElementById('pod-mic');
      if (st.micActive) {
        if (micStream) micStream.getTracks().forEach(t => t.stop());
        micStream = null; analyser = null; st.micActive = false;
        if (btn) btn.textContent = fr ? '🎙️ Activer Micro Live (100% Local)' : '🎙️ Live Mic Waveform (100% Local)';
        return;
      }
      try {
        micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const AC = window.AudioContext || window.webkitAudioContext;
        const ac = new AC();
        const src = ac.createMediaStreamSource(micStream);
        analyser = ac.createAnalyser();
        analyser.fftSize = 64;
        src.connect(analyser);
        freqData = new Uint8Array(analyser.frequencyBinCount);
        st.micActive = true;
        if (btn) btn.textContent = fr ? '⏹️ Couper Micro Live' : '⏹️ Stop Live Mic';
      } catch (e) {
        if (window.GeniusUtils && window.GeniusUtils.showToast) {
          window.GeniusUtils.showToast(fr ? 'Micro refusé — onde studio simulée active.' : 'Mic denied — simulated studio waveform active.', 'info');
        }
      }
    }

    function drawFrame(now) {
      const W = canvas.width, H = canvas.height;
      const t = (now - startTs) / 1000;

      // Studio dark gradient background
      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, st.mode === 'podcast-wave' ? '#090414' : '#0b0f19');
      bg.addColorStop(0.5, '#111827');
      bg.addColorStop(1, '#020617');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Ambient studio glow
      const glow = ctx.createRadialGradient(W / 2, 340, 20, W / 2, 340, 260);
      glow.addColorStop(0, st.accent + '44');
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      // Top red REC / Viral pill
      ctx.fillStyle = 'rgba(244,63,94,0.22)';
      ctx.strokeStyle = st.accent;
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(45, 28, W - 90, 34, 17); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fda4af';
      ctx.font = '900 11px Inter,sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(st.badge.slice(0, 38), W / 2, 49);

      if (st.mode === 'review-1star') {
        // Authentic white TikTok / Trustpilot 1-Star Comment Reply Sticker!
        ctx.save();
        ctx.translate(W / 2, 134);
        ctx.rotate(-0.025);
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = 'rgba(0,0,0,0.45)';
        ctx.shadowBlur = 24;
        ctx.beginPath(); ctx.roundRect(-195, -52, 390, 106, 18); ctx.fill();
        ctx.shadowBlur = 0;

        ctx.textAlign = 'left';
        ctx.fillStyle = '#64748b';
        ctx.font = '700 12px Inter,sans-serif';
        ctx.fillText((fr ? 'Répondre au commentaire de ' : 'Reply to ') + st.criticUser, -176, -28);

        ctx.fillStyle = '#0f172a';
        ctx.font = '800 15px Inter,sans-serif';
        const cLines = wrapLines(ctx, st.criticText, 350, 3);
        cLines.forEach((ln, idx) => ctx.fillText(ln, -176, -4 + idx * 21));
        ctx.restore();
      } else {
        // Viral Podcast Mic Badge
        ctx.fillStyle = 'rgba(255,255,255,0.06)';
        ctx.strokeStyle = 'rgba(255,255,255,0.16)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(W / 2, 136, 48, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.font = '44px Inter,sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('🎙️', W / 2, 152);
      }

      // Product photo or studio emblem
      const boxY = 216;
      if (st.imgObj) {
        ctx.save();
        ctx.beginPath(); ctx.roundRect(75, boxY, 300, 175, 22); ctx.clip();
        ctx.drawImage(st.imgObj, 75, boxY, 300, 175);
        ctx.restore();
        ctx.strokeStyle = st.accent;
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.roundRect(75, boxY, 300, 175, 22); ctx.stroke();
      } else {
        const pg = ctx.createLinearGradient(75, boxY, 375, boxY + 175);
        pg.addColorStop(0, '#1e293b'); pg.addColorStop(1, '#0f172a');
        ctx.fillStyle = pg;
        ctx.strokeStyle = 'rgba(255,255,255,0.14)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(75, boxY, 300, 175, 22); ctx.fill(); ctx.stroke();

        // Live 4.9-Star Proof Meter inside box
        ctx.fillStyle = '#fbbf24';
        ctx.font = '900 36px Outfit,Inter,sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('★★★★★ ' + st.rating, W / 2, boxY + 72);
        ctx.fillStyle = '#e2e8f0';
        ctx.font = '700 14px Inter,sans-serif';
        ctx.fillText(st.reviews + (fr ? ' Avis Clients Vérifiés' : ' Verified Customer Reviews'), W / 2, boxY + 104);

        // Animated rating fill bar
        ctx.fillStyle = 'rgba(255,255,255,0.1)';
        ctx.beginPath(); ctx.roundRect(105, boxY + 126, 240, 14, 7); ctx.fill();
        const fillW = Math.min(234, 234 * Math.min(1, (t % 5) / 1.4));
        ctx.fillStyle = '#10b981';
        ctx.beginPath(); ctx.roundRect(105, boxY + 126, fillW, 14, 7); ctx.fill();
      }

      // Real-Time Reactive Audio Waveform (Mic OR Studio Synth Wave)
      const bars = 28;
      const barBaseY = 468;
      if (analyser && freqData) analyser.getByteFrequencyData(freqData);
      for (let i = 0; i < bars; i++) {
        let amp = 0;
        if (analyser && freqData) {
          amp = (freqData[i % freqData.length] / 255) * 68 + 8;
        } else {
          amp = (Math.abs(Math.sin(t * 7.5 + i * 0.45)) * 0.65 + Math.abs(Math.cos(t * 11 - i * 0.3)) * 0.35) * 62 + 8;
        }
        const bx = 42 + i * 13.4;
        const bgBar = ctx.createLinearGradient(0, barBaseY - amp, 0, barBaseY + amp);
        bgBar.addColorStop(0, st.accent);
        bgBar.addColorStop(1, '#fbbf24');
        ctx.fillStyle = bgBar;
        ctx.beginPath(); ctx.roundRect(bx, barBaseY - amp / 2, 8, amp, 4); ctx.fill();
      }

      // Hook headline
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 19px Outfit,Inter,sans-serif';
      ctx.textAlign = 'center';
      wrapLines(ctx, st.replyHook.toUpperCase(), W - 44, 2).forEach((ln, idx) => {
        ctx.fillText(ln, W / 2, 540 + idx * 25);
      });

      // Word-by-word kinetic yellow captions
      const words = String(st.captions || '').trim().split(/\s+/).filter(Boolean);
      const activeIdx = words.length ? Math.floor(t * 2.8) % words.length : 0;
      const chunkStart = Math.floor(activeIdx / 3) * 3;
      const chunk = words.slice(chunkStart, chunkStart + 3);
      ctx.fillStyle = 'rgba(2,6,23,0.88)';
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(26, 598, W - 52, 74, 16); ctx.fill(); ctx.stroke();

      let curX = W / 2 - (chunk.join(' ').length * 7.2);
      curX = Math.max(40, curX);
      ctx.font = '900 22px Outfit,Inter,sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#fde047';
      ctx.fillText(chunk.join(' ').toUpperCase(), W / 2, 644);

      // Pulsing CTA
      const pulse = 1 + Math.sin(t * 7.5) * 0.025;
      ctx.save();
      ctx.translate(W / 2, H - 58);
      ctx.scale(pulse, pulse);
      const cg = ctx.createLinearGradient(-185, 0, 185, 0);
      cg.addColorStop(0, st.accent); cg.addColorStop(1, '#f59e0b');
      ctx.fillStyle = cg;
      ctx.beginPath(); ctx.roundRect(-190, -26, 380, 52, 26); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 15px Inter,sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(st.cta.slice(0, 34), 0, 5);
      ctx.restore();

      animId = requestAnimationFrame(drawFrame);
    }

    const buildHtml = () => `<!DOCTYPE html>
<html lang="${fr ? 'fr' : 'en'}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>${esc(st.badge)}</title>
<style>*{box-sizing:border-box;margin:0;padding:0;font-family:Inter,system-ui,sans-serif}body{background:#020617;color:#fff;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:18px}
.card{width:380px;max-width:100%;background:linear-gradient(165deg,#0f172a,#020617);border:2px solid ${st.accent}77;border-radius:28px;padding:24px;text-align:center;box-shadow:0 28px 75px rgba(0,0,0,.75)}
.badge{display:inline-block;padding:6px 14px;border-radius:99px;background:${st.accent}25;color:#fda4af;font-size:11px;font-weight:900;margin-bottom:16px}
.sticker{background:#fff;color:#0f172a;border-radius:16px;padding:14px;text-align:left;transform:rotate(-1.5deg);margin-bottom:18px;box-shadow:0 14px 35px rgba(0,0,0,.45)}
.sticker small{color:#64748b;font-weight:700;display:block;margin-bottom:4px}.sticker p{font-weight:800;font-size:.9rem}
.stars{font-size:1.6rem;color:#fbbf24;font-weight:900;margin:10px 0 4px}
.bars{display:flex;align-items:center;justify-content:center;gap:4px;height:46px;margin:14px 0}
.bars span{width:5px;border-radius:4px;background:linear-gradient(${st.accent},#fbbf24);animation:wv 1s ease-in-out infinite alternate}
@keyframes wv{from{height:10px}to{height:44px}}
.cap{background:#020617;border:2px solid #fde047;color:#fde047;border-radius:14px;padding:12px;font-weight:900;font-size:.92rem;margin:14px 0}
.cta{display:block;padding:15px;border-radius:99px;background:linear-gradient(135deg,${st.accent},#f59e0b);color:#fff;text-decoration:none;font-weight:900}</style></head><body>
<div class="card"><span class="badge">${esc(st.badge)}</span>
${st.mode === 'review-1star' ? `<div class="sticker"><small>${esc(st.criticUser)}</small><p>${esc(st.criticText)}</p></div>` : '<div style="font-size:48px;margin-bottom:10px;">🎙️</div>'}
<div class="stars">★★★★★ ${esc(st.rating)}</div><div style="font-size:.8rem;color:#94a3b8;margin-bottom:8px;">${esc(st.reviews)} Verified Orders</div>
<div class="bars">${Array.from({ length: 18 }).map((_, i) => `<span style="animation-delay:${(i * 0.08).toFixed(2)}s"></span>`).join('')}</div>
<h2 style="font-size:1.05rem;font-weight:900">${esc(st.replyHook)}</h2>
<div class="cap">${esc(st.captions)}</div>
<a class="cta" href="${esc(st.url)}" target="_blank" rel="noopener">${esc(st.cta)}</a></div></body></html>`;

    registerExp('podcast-reaction-ad', buildHtml);

    right.innerHTML = `<div style="font-weight:900;font-size:14px;color:#fb7185;margin-bottom:4px;">🎙️ ${fr ? '1-Star Review & Podcast Wave UGC' : '1-Star Review & Podcast Wave UGC'}</div>
      ${ctl(fr ? 'Format Viral' : 'Viral Format', `<select id="pod-mode" style="${INP_S}">
        <option value="review-1star">⭐ 1-Star Review Challenger Sticker</option>
        <option value="podcast-wave">🎙️ Viral Podcast Audio Waveform</option>
      </select>`)}
      ${ctl(fr ? 'Bandeau Haut' : 'Top Badge', `<input id="pod-bg" style="${INP_S}" value="${esc(st.badge)}">`)}
      ${ctl(fr ? 'Pseudo Critique' : 'Commenter Handle', `<input id="pod-cu" style="${INP_S}" value="${esc(st.criticUser)}">`)}
      ${ctl(fr ? 'Commentaire / Avis 1★' : 'Skeptical Comment / 1★ Review', `<textarea id="pod-ct" rows="2" style="${INP_S}">${esc(st.criticText)}</textarea>`)}
      ${ctl(fr ? 'Titre Réponse / Preuve' : 'Counter-Proof Headline', `<input id="pod-hk" style="${INP_S}" value="${esc(st.replyHook)}">`)}
      ${ctl(fr ? 'Sous-titres Animés' : 'Kinetic Captions', `<textarea id="pod-cap" rows="2" style="${INP_S}">${esc(st.captions)}</textarea>`)}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        ${ctl(fr ? 'Note Globale' : 'Rating', `<input id="pod-rt" style="${INP_S}" value="${esc(st.rating)}">`)}
        ${ctl(fr ? 'Nb Avis' : 'Reviews', `<input id="pod-rv" style="${INP_S}" value="${esc(st.reviews)}">`)}
      </div>
      ${ctl('CTA Text', `<input id="pod-cta" style="${INP_S}" value="${esc(st.cta)}">`)}
      ${ctl('Target URL', `<input id="pod-url" style="${INP_S}" value="${esc(st.url)}">`)}
      ${ctl(fr ? 'Photo Preuve (opt.)' : 'Product / Proof Photo (opt.)', `<input id="pod-img" type="file" accept="image/*" style="color:#cbd5e1;font-size:11px;">`)}
      ${ctl(fr ? 'Couleur Accent' : 'Accent Color', `<input id="pod-col" type="color" value="${st.accent}" style="width:100%;height:34px;border:none;border-radius:8px;">`)}
      <button id="pod-mic" style="${BTN_SEC}">🎙️ ${fr ? 'Activer Micro Live (100% Local)' : 'Live Mic Waveform (100% Local)'}</button>
      <button id="pod-btn-webm" data-pro-export="1" style="${BTN_PRI}">🎬 ${fr ? 'Exporter Vidéo 9:16 WebM (6s)' : 'Export 9:16 WebM Video (6s)'}</button>
      <button id="pod-btn-ide" style="${BTN_IDE}">💻 ${fr ? 'Éditer le Code dans IDE' : 'Edit Code in Studio Pro IDE'}</button>
      <button id="pod-btn-html" data-pro-export="1" style="${BTN_SEC}">📥 ${fr ? 'Exporter HTML5 Interactif' : 'Export Standalone HTML5'}</button>`;

    document.getElementById('pod-mode').onchange = (e) => { st.mode = e.target.value; };
    [['pod-bg', 'badge'], ['pod-cu', 'criticUser'], ['pod-ct', 'criticText'], ['pod-hk', 'replyHook'], ['pod-cap', 'captions'], ['pod-rt', 'rating'], ['pod-rv', 'reviews'], ['pod-cta', 'cta'], ['pod-url', 'url'], ['pod-col', 'accent']].forEach(([id, k]) => {
      document.getElementById(id).oninput = (e) => { st[k] = e.target.value; };
    });
    document.getElementById('pod-img').onchange = (e) => {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      const rd = new FileReader();
      rd.onload = () => { const im = new Image(); im.onload = () => { st.imgObj = im; }; im.src = rd.result; };
      rd.readAsDataURL(f);
    };
    document.getElementById('pod-mic').onclick = toggleMic;
    document.getElementById('pod-btn-ide').onclick = () => sendToIde('1-Star Review & Podcast UGC Ad', buildHtml());
    document.getElementById('pod-btn-html').onclick = () => dlFile(buildHtml(), 'podcast-review-ugc-ad.html');
    document.getElementById('pod-btn-webm').onclick = () => {
      recordCanvas(canvas, document.getElementById('pod-btn-webm'), 'viral-podcast-review-9x16.webm', 6000, () => { startTs = performance.now(); });
    };

    if (window.GeniusUtils && window.GeniusUtils.registerCleanup) {
      window.GeniusUtils.registerCleanup('podcast-reaction-ad', () => {
        if (animId) cancelAnimationFrame(animId);
        if (micStream) { try { micStream.getTracks().forEach(t => t.stop()); } catch (e) {} micStream = null; }
        window.podStudioInitialized = false;
      });
    }

    animId = requestAnimationFrame(drawFrame);
  }

  // =========================================================================
  // 38. 3D INTERACTIVE "PAGE-PEEL" STICKER & COUPON REVEAL AD
  // =========================================================================
  function initPeelReveal() {
    if (window.peelStudioInitialized) return;
    window.peelStudioInitialized = true;
    const center = document.getElementById('peel-center');
    const right = document.getElementById('peel-right');
    if (!center || !right) return;
    const fr = isFr();

    const st = {
      coverTitle: fr ? 'DÉCOLLEZ CE COIN 👆' : 'PEEL THIS CORNER 👆',
      coverSub: fr ? 'Une récompense VIP secrète est cachée dessous...' : 'A secret VIP reward is hiding underneath...',
      secretTitle: fr ? '🎉 FÉLICITATIONS : -35% DÉBLOQUÉ !' : '🎉 UNLOCKED: 35% OFF VIP DROP!',
      secretSub: fr ? 'Valable 15 minutes sur toute la boutique.' : 'Valid for the next 15 minutes storewide.',
      code: 'PEEL35',
      cta: fr ? 'APPLIQUER MON CODE -35% →' : 'CLAIM 35% OFF NOW →',
      url: 'https://ia-codestudio.com',
      coverColor: '#6366f1',
      revealColor: '#f59e0b',
      autoPeel: false
    };

    center.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;gap:12px;width:100%;">
      <canvas id="peel-canvas" width="520" height="520" style="max-width:94%;max-height:76vh;border-radius:26px;cursor:grab;box-shadow:0 28px 75px rgba(0,0,0,0.75);touch-action:none;"></canvas>
      <div style="font-size:12px;color:#fde047;font-weight:700;">👆 ${fr ? 'Glissez le coin supérieur droit vers le bas-gauche pour décoller le sticker 3D !' : 'Drag the top-right corner down-left to peel off the 3D sticker!'}</div>
    </div>`;

    const canvas = document.getElementById('peel-canvas');
    const ctx = canvas.getContext('2d');
    let animId = null;
    let peel = 0.22; // 0.14 = resting curled corner, 1.0 = fully peeled
    let targetPeel = 0.22;
    let dragging = false;
    let startTs = performance.now();

    function setPeelFromPointer(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      const nx = (clientX - rect.left) / rect.width;
      const ny = (clientY - rect.top) / rect.height;
      const dist = ((1 - nx) + ny) * 0.72;
      targetPeel = Math.max(0.16, Math.min(1.15, dist));
    }

    canvas.addEventListener('pointerdown', (e) => {
      dragging = true;
      st.autoPeel = false;
      const cb = document.getElementById('peel-auto'); if (cb) cb.checked = false;
      setPeelFromPointer(e.clientX, e.clientY);
      canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (dragging) setPeelFromPointer(e.clientX, e.clientY);
    });
    canvas.addEventListener('pointerup', () => {
      dragging = false;
      if (targetPeel > 0.62) {
        targetPeel = 1.15;
        playTone(820, 'sine', 0.14);
      } else {
        targetPeel = 0.22;
      }
    });

    function drawFrame(now) {
      const W = canvas.width, H = canvas.height;
      const t = (now - startTs) / 1000;

      if (st.autoPeel) {
        const cyc = (t % 4.6) / 4.6;
        targetPeel = cyc < 0.2 ? 0.22 : cyc < 0.65 ? 0.22 + ((cyc - 0.2) / 0.45) * 0.93 : cyc < 0.88 ? 1.15 : 0.22;
      }
      peel += (targetPeel - peel) * 0.14;
      const p = peel;
      const cut = Math.min(W * 1.95, p * W * 1.48);

      // 1. UNDERNEATH SECRET REWARD LAYER
      const rg = ctx.createLinearGradient(0, 0, W, H);
      rg.addColorStop(0, '#090d16');
      rg.addColorStop(0.55, st.revealColor + '38');
      rg.addColorStop(1, '#1e1b4b');
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, W, H);

      // Subtle celebration sparkles
      for (let i = 0; i < 16; i++) {
        const sx = (Math.sin(i * 4.1 + t) * 0.44 + 0.5) * W;
        const sy = (Math.cos(i * 2.7 + t * 0.8) * 0.44 + 0.5) * H;
        ctx.fillStyle = i % 2 ? '#fde047' : st.revealColor;
        ctx.globalAlpha = 0.55;
        ctx.beginPath(); ctx.arc(sx, sy, 3.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;

      ctx.textAlign = 'center';
      ctx.fillStyle = '#fde047';
      ctx.font = '900 13px Inter,sans-serif';
      ctx.fillText('✨ ' + (fr ? 'OFFRE SECRÈTE RÉVÉLÉE' : 'SECRET VIP OFFER REVEALED'), W / 2, 118);

      ctx.fillStyle = '#ffffff';
      ctx.font = '900 26px Outfit,Inter,sans-serif';
      wrapLines(ctx, st.secretTitle, W - 70, 2).forEach((ln, idx) => ctx.fillText(ln, W / 2, 170 + idx * 34));

      ctx.fillStyle = '#cbd5e1';
      ctx.font = '600 15px Inter,sans-serif';
      ctx.fillText(st.secretSub.slice(0, 48), W / 2, 248);

      // Dashed Secret Promo Code Box
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.strokeStyle = st.revealColor;
      ctx.lineWidth = 3;
      ctx.setLineDash([8, 6]);
      ctx.beginPath(); ctx.roundRect(W / 2 - 130, 286, 260, 66, 16); ctx.fill(); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#fde047';
      ctx.font = '900 30px Outfit,Inter,sans-serif';
      ctx.fillText(st.code.toUpperCase(), W / 2, 330);

      // Claim CTA Button
      const bgBtn = ctx.createLinearGradient(90, 0, W - 90, 0);
      bgBtn.addColorStop(0, st.revealColor); bgBtn.addColorStop(1, '#ec4899');
      ctx.fillStyle = bgBtn;
      ctx.beginPath(); ctx.roundRect(75, 396, W - 150, 56, 28); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 16px Inter,sans-serif';
      ctx.fillText(st.cta.slice(0, 30), W / 2, 430);

      // 2. TOP PEELABLE STICKER LAYER (clipped along diagonal fold line x + (H - y) <= ...)
      // Fold passes through top edge at (W - cut, 0) and right edge at (W, cut)
      if (cut < W * 1.92) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(W - cut, 0);
        ctx.lineTo(W, cut);
        ctx.lineTo(W, H);
        ctx.lineTo(0, H);
        ctx.closePath();
        ctx.clip();

        const cg = ctx.createLinearGradient(0, 0, W, H);
        cg.addColorStop(0, st.coverColor);
        cg.addColorStop(1, '#1e1b4b');
        ctx.fillStyle = cg;
        ctx.fillRect(0, 0, W, H);

        // Diagonal sticker gloss pattern
        ctx.strokeStyle = 'rgba(255,255,255,0.08)';
        ctx.lineWidth = 22;
        for (let d = -H; d < W + H; d += 70) {
          ctx.beginPath(); ctx.moveTo(d, 0); ctx.lineTo(d + H, H); ctx.stroke();
        }

        ctx.fillStyle = 'rgba(255,255,255,0.16)';
        ctx.beginPath(); ctx.roundRect(W / 2 - 110, 148, 220, 34, 17); ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = '900 12px Inter,sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('🎟️ VIP MYSTERY STICKER', W / 2, 170);

        ctx.font = '900 32px Outfit,Inter,sans-serif';
        wrapLines(ctx, st.coverTitle, W - 90, 2).forEach((ln, idx) => ctx.fillText(ln, W / 2, 246 + idx * 42));
        ctx.fillStyle = '#e2e8f0';
        ctx.font = '600 16px Inter,sans-serif';
        wrapLines(ctx, st.coverSub, W - 100, 2).forEach((ln, idx) => ctx.fillText(ln, W / 2, 336 + idx * 24));
        ctx.restore();

        // 3. 3D CURLED FLAP BACKSIDE + REALISTIC DROP SHADOW
        const ax = W - cut, ay = 0;
        const bx = W, by = cut;
        // Reflection of top-right corner (W, 0) across fold line is (W - cut, cut)!
        const fx = W - cut, fy = cut;

        // Soft cast shadow under curled flap
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.65)';
        ctx.shadowBlur = 28;
        ctx.shadowOffsetX = -8;
        ctx.shadowOffsetY = 12;
        const fg = ctx.createLinearGradient(fx, fy, (ax + bx) / 2, (ay + by) / 2);
        fg.addColorStop(0, '#f8fafc');
        fg.addColorStop(0.55, '#cbd5e1');
        fg.addColorStop(1, '#64748b');
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.lineTo(fx, fy);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // Glowing hint pulse on resting flap tip
        if (!dragging && p < 0.35) {
          ctx.fillStyle = '#fde047';
          ctx.beginPath();
          ctx.arc(fx + 10, fy - 10, 6 + Math.sin(t * 6) * 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(drawFrame);
    }

    const buildHtml = () => `<!DOCTYPE html>
<html lang="${fr ? 'fr' : 'en'}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>${esc(st.coverTitle)}</title>
<style>*{box-sizing:border-box;margin:0;padding:0;font-family:Inter,system-ui,sans-serif}body{background:#020617;color:#fff;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:18px}
canvas{max-width:100%;border-radius:26px;cursor:grab;box-shadow:0 28px 75px rgba(0,0,0,.75);touch-action:none}
.bar{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}.cp{padding:10px 18px;border-radius:12px;border:2px dashed ${st.revealColor};background:rgba(255,255,255,.06);color:#fde047;font-weight:900;cursor:pointer}
.cta{padding:11px 22px;border-radius:12px;background:linear-gradient(135deg,${st.revealColor},#ec4899);color:#fff;text-decoration:none;font-weight:900}</style></head><body>
<canvas id="c" width="520" height="520"></canvas>
<div class="bar"><button class="cp" onclick="if(navigator.clipboard)navigator.clipboard.writeText(${JSON.stringify(st.code)});this.textContent='✓ COPIED: '+${JSON.stringify(st.code)}">🏷️ ${esc(st.code)}</button><a class="cta" href="${esc(st.url)}" target="_blank" rel="noopener">${esc(st.cta)}</a></div>
<script>(function(){var c=document.getElementById('c'),x=c.getContext('2d'),p=0.22,tp=0.22,dr=false;function sp(cx,cy){var r=c.getBoundingClientRect();tp=Math.max(0.16,Math.min(1.15,((1-(cx-r.left)/r.width)+((cy-r.top)/r.height))*0.72));}
c.addEventListener('pointerdown',function(e){dr=true;sp(e.clientX,e.clientY);});c.addEventListener('pointermove',function(e){if(dr)sp(e.clientX,e.clientY);});c.addEventListener('pointerup',function(){dr=false;tp=tp>0.62?1.15:0.22;});
function draw(){var W=520,H=520;p+=(tp-p)*0.15;var cut=Math.min(W*1.95,p*W*1.48);var rg=x.createLinearGradient(0,0,W,H);rg.addColorStop(0,'#090d16');rg.addColorStop(1,'#1e1b4b');x.fillStyle=rg;x.fillRect(0,0,W,H);x.textAlign='center';x.fillStyle='#fde047';x.font='900 24px Inter,sans-serif';x.fillText(${JSON.stringify(st.secretTitle)},W/2,180);x.fillStyle='#cbd5e1';x.font='600 15px Inter,sans-serif';x.fillText(${JSON.stringify(st.secretSub)},W/2,230);x.fillStyle='#fde047';x.font='900 34px Inter,sans-serif';x.fillText(${JSON.stringify(st.code.toUpperCase())},W/2,320);if(cut<W*1.92){x.save();x.beginPath();x.moveTo(0,0);x.lineTo(W-cut,0);x.lineTo(W,cut);x.lineTo(W,H);x.lineTo(0,H);x.closePath();x.clip();var cg=x.createLinearGradient(0,0,W,H);cg.addColorStop(0,'${st.coverColor}');cg.addColorStop(1,'#1e1b4b');x.fillStyle=cg;x.fillRect(0,0,W,H);x.fillStyle='#fff';x.font='900 30px Inter,sans-serif';x.fillText(${JSON.stringify(st.coverTitle)},W/2,250);x.font='600 15px Inter,sans-serif';x.fillText(${JSON.stringify(st.coverSub)},W/2,300);x.restore();x.save();x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=24;var fg=x.createLinearGradient(W-cut,cut,W-cut/2,cut/2);fg.addColorStop(0,'#f8fafc');fg.addColorStop(1,'#64748b');x.fillStyle=fg;x.beginPath();x.moveTo(W-cut,0);x.lineTo(W,cut);x.lineTo(W-cut,cut);x.closePath();x.fill();x.restore();}requestAnimationFrame(draw);}draw();})();<\/script></body></html>`;

    registerExp('peel-reveal-ad', buildHtml);

    right.innerHTML = `<div style="font-weight:900;font-size:14px;color:#a5b4fc;margin-bottom:4px;">📄 ${fr ? 'Sticker 3D "Page-Peel" Reveal' : '3D Page-Peel Sticker Reveal'}</div>
      ${ctl(fr ? 'Texte du Sticker (Dessus)' : 'Sticker Cover Title', `<input id="pl-ct" style="${INP_S}" value="${esc(st.coverTitle)}">`)}
      ${ctl(fr ? 'Sous-titre (Dessus)' : 'Sticker Subtitle', `<input id="pl-cs" style="${INP_S}" value="${esc(st.coverSub)}">`)}
      ${ctl(fr ? 'Offre Révélée (Dessous)' : 'Revealed Offer Title', `<input id="pl-st" style="${INP_S}" value="${esc(st.secretTitle)}">`)}
      ${ctl(fr ? 'Détail Offre' : 'Offer Details', `<input id="pl-ss" style="${INP_S}" value="${esc(st.secretSub)}">`)}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        ${ctl(fr ? 'Code Promo' : 'Promo Code', `<input id="pl-cd" style="${INP_S}" value="${esc(st.code)}">`)}
        ${ctl('CTA Text', `<input id="pl-cta" style="${INP_S}" value="${esc(st.cta)}">`)}
      </div>
      ${ctl('Target URL', `<input id="pl-url" style="${INP_S}" value="${esc(st.url)}">`)}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        ${ctl(fr ? 'Couleur Sticker' : 'Sticker Color', `<input id="pl-c1" type="color" value="${st.coverColor}" style="width:100%;height:34px;border:none;border-radius:8px;">`)}
        ${ctl(fr ? 'Couleur Révélée' : 'Reveal Glow', `<input id="pl-c2" type="color" value="${st.revealColor}" style="width:100%;height:34px;border:none;border-radius:8px;">`)}
      </div>
      <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:#cbd5e1;"><input id="peel-auto" type="checkbox"> 🎬 ${fr ? 'Auto-Décollage (Démo Vidéo)' : 'Auto-Peel Demo Loop (For Video)'}</label>
      <button id="peel-reset" style="${BTN_SEC}">🔄 ${fr ? 'Recoller le Sticker' : 'Reset Sticker'}</button>
      <button id="peel-btn-webm" data-pro-export="1" style="${BTN_PRI}">🎬 ${fr ? 'Exporter Vidéo Auto-Peel (5s)' : 'Export Auto-Peel WebM (5s)'}</button>
      <button id="peel-btn-ide" style="${BTN_IDE}">💻 ${fr ? 'Éditer le Code dans IDE' : 'Edit Code in Studio Pro IDE'}</button>
      <button id="peel-btn-html" data-pro-export="1" style="${BTN_SEC}">📥 ${fr ? 'Exporter Widget HTML5' : 'Export Interactive HTML5'}</button>`;

    [['pl-ct', 'coverTitle'], ['pl-cs', 'coverSub'], ['pl-st', 'secretTitle'], ['pl-ss', 'secretSub'], ['pl-cd', 'code'], ['pl-cta', 'cta'], ['pl-url', 'url'], ['pl-c1', 'coverColor'], ['pl-c2', 'revealColor']].forEach(([id, k]) => {
      document.getElementById(id).oninput = (e) => { st[k] = e.target.value; };
    });
    document.getElementById('peel-auto').onchange = (e) => { st.autoPeel = e.target.checked; startTs = performance.now(); };
    document.getElementById('peel-reset').onclick = () => { st.autoPeel = false; document.getElementById('peel-auto').checked = false; targetPeel = 0.22; };
    document.getElementById('peel-btn-ide').onclick = () => sendToIde('3D Page-Peel Sticker Ad', buildHtml());
    document.getElementById('peel-btn-html').onclick = () => dlFile(buildHtml(), '3d-page-peel-reveal-ad.html');
    document.getElementById('peel-btn-webm').onclick = () => {
      st.autoPeel = true;
      document.getElementById('peel-auto').checked = true;
      recordCanvas(canvas, document.getElementById('peel-btn-webm'), '3d-page-peel-reveal.webm', 5000, () => { startTs = performance.now(); });
    };

    if (window.GeniusUtils && window.GeniusUtils.registerCleanup) {
      window.GeniusUtils.registerCleanup('peel-reveal-ad', () => {
        if (animId) cancelAnimationFrame(animId);
        window.peelStudioInitialized = false;
      });
    }

    animId = requestAnimationFrame(drawFrame);
  }

  // =========================================================================
  // 39. SHOPPABLE STORIES BAR & TINDER SWIPE-TO-SHOP DECK
  // =========================================================================
  function initSwipeStories() {
    if (window.swpStudioInitialized) return;
    window.swpStudioInitialized = true;
    const center = document.getElementById('swp-center');
    const right = document.getElementById('swp-right');
    if (!center || !right) return;
    const fr = isFr();

    const st = {
      mode: 'stories',
      brand: 'AURA STORE',
      accent: '#ec4899',
      code: 'SWIPE20',
      url: 'https://ia-codestudio.com',
      items: [
        { emoji: '🔥', label: fr ? 'Flash -40%' : 'Flash 40%', title: fr ? 'Sneakers Aero Pulse' : 'Aero Pulse Sneakers', price: fr ? '79€' : '$79', old: fr ? '129€' : '$129', bg: '#7c3aed' },
        { emoji: '✨', label: fr ? 'Best-Seller' : 'Bestseller', title: fr ? 'Sérum Éclat Or 24K' : '24K Glow Serum', price: fr ? '34€' : '$34', old: fr ? '58€' : '$58', bg: '#ec4899' },
        { emoji: '🎧', label: fr ? 'Nouveauté' : 'New Drop', title: fr ? 'Casque Studio ANC' : 'Studio ANC Headphones', price: fr ? '119€' : '$119', old: fr ? '189€' : '$189', bg: '#06b6d4' },
        { emoji: '🎁', label: fr ? 'Pack VIP' : 'VIP Bundle', title: fr ? 'Coffret Cadeau Deluxe' : 'Deluxe Gift Set', price: fr ? '59€' : '$59', old: fr ? '99€' : '$99', bg: '#f59e0b' }
      ]
    };

    center.innerHTML = `<iframe id="swp-frame" sandbox="allow-scripts allow-popups" style="width:100%;height:100%;min-height:540px;border:none;background:#020617;"></iframe>`;

    const buildHtml = () => {
      const itemsJson = JSON.stringify(st.items);
      return `<!DOCTYPE html>
<html lang="${fr ? 'fr' : 'en'}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>${esc(st.brand)} — Shoppable Stories & Swipe Deck</title>
<style>*{box-sizing:border-box;margin:0;padding:0;font-family:Inter,system-ui,sans-serif}body{background:#020617;color:#fff;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;gap:18px}
.head{text-align:center}.head small{color:${st.accent};font-weight:900;letter-spacing:.1em;font-size:11px;text-transform:uppercase}.head h1{font-size:1.25rem;font-weight:900;margin-top:4px}
.rings{display:flex;gap:14px;flex-wrap:wrap;justify-content:center;padding:12px 16px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);border-radius:22px}
.ring{display:flex;flex-direction:column;align-items:center;gap:6px;background:none;border:none;color:#fff;cursor:pointer;transition:.2s}
.ring:hover{transform:translateY(-3px)}
.ring-c{width:68px;height:68px;border-radius:50%;padding:3px;background:linear-gradient(135deg,#f59e0b,${st.accent},#8b5cf6);display:flex;align-items:center;justify-content:center}
.ring-in{width:100%;height:100%;border-radius:50%;background:#0f172a;display:flex;align-items:center;justify-content:center;font-size:28px;border:2px solid #020617}
.ring span{font-size:11px;font-weight:800;color:#cbd5e1}
.story-modal{position:fixed;inset:0;background:rgba(2,6,23,.92);display:none;align-items:center;justify-content:center;padding:16px;z-index:99}
.story-modal.on{display:flex}
.story-box{width:340px;max-width:100%;height:560px;border-radius:28px;padding:18px;display:flex;flex-direction:column;justify-content:space-between;position:relative;box-shadow:0 28px 80px rgba(0,0,0,.85);border:2px solid rgba(255,255,255,.2)}
.prog-row{display:flex;gap:5px}.prog{flex:1;height:4px;background:rgba(255,255,255,.25);border-radius:99px;overflow:hidden}.prog i{display:block;height:100%;width:0;background:#fff;transition:width .25s}
.prog.done i{width:100%}.prog.act i{width:100%}
.s-close{position:absolute;top:28px;right:16px;background:rgba(0,0,0,.45);border:none;color:#fff;width:30px;height:30px;border-radius:50%;cursor:pointer;font-weight:900}
.s-card{background:rgba(2,6,23,.78);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.16);border-radius:20px;padding:18px;text-align:center}
.price{display:flex;justify-content:center;gap:10px;align-items:baseline;margin:8px 0 12px}.old{color:#94a3b8;text-decoration:line-through;font-size:.9rem}.new{color:#34d399;font-size:1.7rem;font-weight:900}
.cta{display:block;width:100%;padding:13px;border-radius:14px;background:linear-gradient(135deg,${st.accent},#f59e0b);color:#fff;text-decoration:none;font-weight:900;text-align:center}
.deck-wrap{width:330px;max-width:100%;display:flex;flex-direction:column;align-items:center;gap:14px}
.deck-card{width:100%;min-height:330px;border-radius:26px;padding:24px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;text-align:center;border:2px solid rgba(255,255,255,.18);box-shadow:0 24px 60px rgba(0,0,0,.65);transition:transform .28s ease,opacity .28s ease}
.deck-btns{display:flex;gap:18px}.dbtn{width:62px;height:62px;border-radius:50%;border:none;font-size:26px;cursor:pointer;box-shadow:0 12px 30px rgba(0,0,0,.4);transition:.15s}.dbtn:hover{transform:scale(1.1)}
.dbtn.no{background:#1e293b;color:#f43f5e;border:2px solid #f43f5e66}.dbtn.yes{background:linear-gradient(135deg,#10b981,#06b6d4);color:#022c22}
.done-box{background:rgba(16,185,129,.12);border:1px solid #10b98166;border-radius:22px;padding:24px;text-align:center;width:100%}
</style></head><body>
<div class="head"><small>🛍️ ${esc(st.brand)}</small><h1>${st.mode === 'stories' ? (fr ? 'Cliquez sur une Story pour Shopper' : 'Tap Any Story Ring to Shop') : (fr ? 'Swipez ❤️ vos Produits Préférés' : 'Swipe ❤️ to Unlock Your VIP Deal')}</h1></div>
${st.mode === 'stories'
  ? `<div class="rings" id="rings"></div>
     <div class="story-modal" id="smod"><div class="story-box" id="sbox">
       <div><div class="prog-row" id="progs"></div><button class="s-close" id="sclose">✕</button></div>
       <div style="text-align:center;font-size:90px" id="semoji">🔥</div>
       <div class="s-card"><div style="font-size:11px;font-weight:900;color:#fde047" id="sbadge"></div><h2 style="font-size:1.25rem;margin-top:4px" id="stitle"></h2>
         <div class="price"><span class="old" id="sold"></span><span class="new" id="snew"></span></div>
         <a class="cta" href="${esc(st.url)}" target="_blank" rel="noopener">${fr ? 'ACHETER · CODE ' : 'BUY NOW · CODE '}${esc(st.code)} →</a>
         <div style="display:flex;justify-content:space-between;margin-top:10px"><button id="sprev" style="background:none;border:none;color:#cbd5e1;cursor:pointer;font-weight:800">← Prev</button><button id="snext" style="background:none;border:none;color:#cbd5e1;cursor:pointer;font-weight:800">Next →</button></div>
       </div>
     </div></div>`
  : `<div class="deck-wrap"><div id="dstage" style="width:100%"></div><div class="deck-btns" id="dbtns"><button class="dbtn no" id="dno">✕</button><button class="dbtn yes" id="dyes">❤️</button></div></div>`
}
<script>(function(){var items=${itemsJson};var mode=${JSON.stringify(st.mode)};var code=${JSON.stringify(st.code)};var url=${JSON.stringify(st.url)};
if(mode==='stories'){
  var rEl=document.getElementById('rings'),mod=document.getElementById('smod'),idx=0;
  items.forEach(function(it,i){var b=document.createElement('button');b.className='ring';b.innerHTML='<div class="ring-c"><div class="ring-in">'+it.emoji+'</div></div><span>'+it.label+'</span>';b.onclick=function(){openS(i);};rEl.appendChild(b);});
  function openS(i){idx=(i+items.length)%items.length;var it=items[idx];mod.classList.add('on');document.getElementById('sbox').style.background='linear-gradient(155deg,'+it.bg+',#020617)';document.getElementById('semoji').textContent=it.emoji;document.getElementById('sbadge').textContent=it.label.toUpperCase();document.getElementById('stitle').textContent=it.title;document.getElementById('sold').textContent=it.old;document.getElementById('snew').textContent=it.price;document.getElementById('progs').innerHTML=items.map(function(_,k){return '<div class="prog '+(k<idx?'done':k===idx?'act':'')+'"><i></i></div>';}).join('');}
  document.getElementById('sclose').onclick=function(){mod.classList.remove('on');};
  document.getElementById('sprev').onclick=function(){openS(idx-1);};
  document.getElementById('snext').onclick=function(){openS(idx+1);};
  openS(0);
}else{
  var cur=0,liked=[];
  function renderCard(){var stg=document.getElementById('dstage'),btns=document.getElementById('dbtns');
    if(cur>=items.length){btns.style.display='none';stg.innerHTML='<div class="done-box"><div style="font-size:44px">🎉</div><h2 style="margin:8px 0">'+liked.length+' Match(es) ❤️</h2><p style="font-size:.85rem;color:#cbd5e1;margin-bottom:14px">'+(liked.length?liked.map(function(x){return x.emoji+' '+x.title;}).join(' · '):'Discover our bestsellers!')+'</p><div style="padding:10px;border:2px dashed #fde047;border-radius:12px;color:#fde047;font-weight:900;margin-bottom:14px">CODE: '+code+'</div><a class="cta" href="'+url+'" target="_blank" rel="noopener">CLAIM VIP CART →</a></div>';return;}
    var it=items[cur];
    stg.innerHTML='<div class="deck-card" id="acard" style="background:linear-gradient(155deg,'+it.bg+'55,#0f172a)"><span style="padding:5px 12px;border-radius:99px;background:rgba(255,255,255,.12);font-size:11px;font-weight:900">'+it.label+'</span><div style="font-size:86px">'+it.emoji+'</div><div><h2 style="font-size:1.3rem;font-weight:900">'+it.title+'</h2><div class="price"><span class="old">'+it.old+'</span><span class="new">'+it.price+'</span></div></div></div>';
  }
  function act(like){var c=document.getElementById('acard');if(c){c.style.transform=like?'translateX(120px) rotate(14deg)':'translateX(-120px) rotate(-14deg)';c.style.opacity='0';}if(like)liked.push(items[cur]);setTimeout(function(){cur++;renderCard();},220);}
  document.getElementById('dno').onclick=function(){act(false);};
  document.getElementById('dyes').onclick=function(){act(true);};
  renderCard();
}})();<\/script></body></html>`;
    };

    registerExp('swipe-stories-ad', buildHtml);

    function render() {
      const f = document.getElementById('swp-frame');
      if (f) f.srcdoc = buildHtml();
    }

    right.innerHTML = `<div style="font-weight:900;font-size:14px;color:#f472b6;margin-bottom:4px;">📱 ${fr ? 'Stories Shoppable & Swipe Deck' : 'Shoppable Stories & Swipe Deck'}</div>
      ${ctl(fr ? 'Mode Interactif' : 'Interactive Mode', `<select id="swp-mode" style="${INP_S}">
        <option value="stories">⭕ Shoppable Instagram Stories Bar</option>
        <option value="swipe">❤️ Tinder-Style Swipe-to-Shop Deck</option>
      </select>`)}
      ${ctl(fr ? 'Nom Boutique' : 'Store Name', `<input id="swp-br" style="${INP_S}" value="${esc(st.brand)}">`)}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        ${ctl(fr ? 'Code Promo' : 'Promo Code', `<input id="swp-cd" style="${INP_S}" value="${esc(st.code)}">`)}
        ${ctl(fr ? 'Couleur Accent' : 'Accent', `<input id="swp-col" type="color" value="${st.accent}" style="width:100%;height:34px;border:none;border-radius:8px;">`)}
      </div>
      ${ctl('Checkout URL', `<input id="swp-url" style="${INP_S}" value="${esc(st.url)}">`)}
      ${st.items.map((it, i) => `
        <div style="padding:8px;border-radius:10px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);display:flex;flex-direction:column;gap:5px;">
          <div style="font-size:11px;font-weight:800;color:#cbd5e1;">${it.emoji} Card #${i + 1}</div>
          <input data-si="${i}" data-sf="title" style="${INP_S}" value="${esc(it.title)}" placeholder="Title">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
            <input data-si="${i}" data-sf="label" style="${INP_S}" value="${esc(it.label)}" placeholder="Badge">
            <input data-si="${i}" data-sf="price" style="${INP_S}" value="${esc(it.price)}" placeholder="Price">
          </div>
        </div>`).join('')}
      <button id="swp-btn-ide" style="${BTN_IDE}">💻 ${fr ? 'Éditer le Code dans IDE' : 'Edit Code in Studio Pro IDE'}</button>
      <button id="swp-btn-html" data-pro-export="1" style="${BTN_PRI}">📥 ${fr ? 'Exporter Widget HTML5' : 'Export Embeddable HTML5'}</button>`;

    document.getElementById('swp-mode').onchange = (e) => { st.mode = e.target.value; render(); };
    [['swp-br', 'brand'], ['swp-cd', 'code'], ['swp-col', 'accent'], ['swp-url', 'url']].forEach(([id, k]) => {
      document.getElementById(id).oninput = (e) => { st[k] = e.target.value; render(); };
    });
    right.querySelectorAll('[data-si]').forEach(inp => {
      inp.oninput = (e) => {
        const idx = Number(inp.getAttribute('data-si'));
        const fld = inp.getAttribute('data-sf');
        if (st.items[idx]) st.items[idx][fld] = e.target.value;
        render();
      };
    });
    document.getElementById('swp-btn-ide').onclick = () => sendToIde('Shoppable Stories & Swipe Deck', buildHtml());
    document.getElementById('swp-btn-html').onclick = () => dlFile(buildHtml(), 'shoppable-stories-swipe-widget.html');

    if (window.GeniusUtils && window.GeniusUtils.registerCleanup) {
      window.GeniusUtils.registerCleanup('swipe-stories-ad', () => {
        window.swpStudioInitialized = false;
      });
    }

    render();
  }

  // Chain cleanly onto window.renderTab
  const prevRenderTab = window.renderTab;
  window.renderTab = function (id) {
    if (typeof prevRenderTab === 'function') prevRenderTab(id);
    if (id === 'fooh-3d-billboard') initFoohBillboard();
    else if (id === 'us-vs-them-ad') initUsVsThem();
    else if (id === 'podcast-reaction-ad') initPodcastReaction();
    else if (id === 'peel-reveal-ad') initPeelReveal();
    else if (id === 'swipe-stories-ad') initSwipeStories();
  };
})();
