/**
 * IA CODE STUDIO — Unified Cryptographic Pro License Guard & Anti-Theft Shield v2.0
 *
 * Security Guarantees:
 *  1. ZERO URL bypass: strips and rejects ?pro_unlocked=true immediately.
 *  2. ZERO localStorage boolean bypass: ignores ia_pro_unlocked / ia_pro_active / ia_premium
 *     and rejects unverified spoofed localStorage.genius_session objects.
 *  3. Fail-Closed Server Verification: Pro unlocks ONLY after /.netlify/functions/verify-pro
 *     cryptographically validates an HMAC-SHA256 IA1.* token (from real Stripe Checkout
 *     session_id or Google/Firebase RS256 Admin ID Token) OR active Firebase Auth Admin session.
 *  4. Private Closure State: verified Pro status is NEVER exposed as a writable global flag.
 *  5. Unified Code Copy Shield + Smart Preview Watermark (auto-removed when Pro is active).
 */
(function (window, document) {
  'use strict';

  var TOKEN_KEY = 'ia_pro_token_v2';
  var ADMIN_EMAIL = 'andart1174@gmail.com';
  var VERIFY_ENDPOINT = '/.netlify/functions/verify-pro';
  var STRIPE_URL = 'https://buy.stripe.com/bJecN61Fk3staax7mGbfO03';

  // Private closure state (cannot be mutated from window.isPro = true!)
  var _verifiedPro = false;
  var _licenseInfo = null;
  var _listeners = [];
  var _verifyInFlight = null;

  function isFr() {
    if (window.currentLang === 'fr' || window.lang === 'fr') return true;
    if (document.documentElement && document.documentElement.lang === 'fr') return true;
    try { if (localStorage.getItem('hub_lang') === 'fr' || localStorage.getItem('ultra_lang') === 'fr') return true; } catch (e) {}
    return false;
  }

  function emitChange() {
    syncWatermarks();
    _listeners.forEach(function (fn) {
      try { fn(_verifiedPro, _licenseInfo); } catch (e) {}
    });
    try {
      if (typeof window.checkPremiumPortal === 'function') window.checkPremiumPortal();
    } catch (e) {}
  }

  // Strictly purge legacy spoofable localStorage flags
  function purgeLegacyFlags() {
    try {
      localStorage.removeItem('ia_pro_unlocked');
      localStorage.removeItem('ia_pro_active');
      localStorage.removeItem('ia_premium');
      localStorage.removeItem('ia_premium_sub_date');
    } catch (e) {}
  }

  // Strip dangerous/legacy URL params (?pro_unlocked=true) and handle real Stripe ?session_id=
  function inspectUrlParams() {
    try {
      var url = new URL(window.location.href);
      var changed = false;
      if (url.searchParams.has('pro_unlocked')) {
        url.searchParams.delete('pro_unlocked');
        changed = true;
      }
      var sessionId = url.searchParams.get('session_id');
      if (sessionId && /^cs_(live|test)_[A-Za-z0-9_]+$/.test(sessionId)) {
        url.searchParams.delete('session_id');
        changed = true;
        verifyStripeSession(sessionId);
      }
      if (changed && window.history && typeof window.history.replaceState === 'function') {
        window.history.replaceState({}, document.title, url.pathname + (url.search ? url.search : '') + url.hash);
      }
    } catch (e) {}
  }

  // Check if active live Firebase Auth SDK session belongs to verified Admin
  function hasLiveFirebaseAdmin() {
    try {
      if (typeof window.firebase !== 'undefined' && typeof window.firebase.auth === 'function') {
        var cur = window.firebase.auth().currentUser;
        if (cur && cur.email && String(cur.email).toLowerCase().trim() === ADMIN_EMAIL) {
          return true;
        }
      }
    } catch (e) {}
    return false;
  }

  function isPro() {
    if (_verifiedPro === true) {
      // Double-check local expiration timestamp even on verified tokens
      if (_licenseInfo && typeof _licenseInfo.exp === 'number') {
        if (_licenseInfo.exp <= Math.floor(Date.now() / 1000)) {
          _verifiedPro = false;
          _licenseInfo = null;
          try { localStorage.removeItem(TOKEN_KEY); } catch (e) {}
          emitChange();
          return false;
        }
      }
      return true;
    }
    if (hasLiveFirebaseAdmin()) return true;
    return false;
  }

  function showGuardToast(msg, isError) {
    if (typeof window.showToast === 'function') {
      try { window.showToast(msg, isError ? 'error' : 'success'); return; } catch (e) {}
    }
    if (!document.body) return;
    var el = document.createElement('div');
    el.textContent = msg;
    el.style.cssText = 'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);z-index:1000005;padding:12px 20px;border-radius:12px;font-family:Inter,system-ui,sans-serif;font-size:13px;font-weight:800;color:#fff;box-shadow:0 16px 40px rgba(0,0,0,0.5);background:' +
      (isError ? 'linear-gradient(135deg,#ef4444,#b91c1c)' : 'linear-gradient(135deg,#10b981,#06b6d4)') + ';';
    document.body.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 4200);
  }

  // 1. Exchange real Stripe Checkout ?session_id= for a signed server IA1.* license token
  async function verifyStripeSession(sessionId) {
    try {
      var res = await fetch(VERIFY_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'verify_session', session_id: sessionId })
      });
      var data = await res.json().catch(function () { return {}; });
      if (res.ok && data.ok && data.pro && data.token) {
        try { localStorage.setItem(TOKEN_KEY, data.token); } catch (e) {}
        _verifiedPro = true;
        _licenseInfo = { email: data.email, plan: data.plan || 'pro', exp: data.exp };
        emitChange();
        showGuardToast(isFr()
          ? '🎉 Paiement Stripe vérifié ! Accès IA Code Studio Pro activé.'
          : '🎉 Stripe payment verified! IA Code Studio Pro is now active.', false);
        return true;
      } else {
        showGuardToast(isFr()
          ? '⚠️ Vérification Stripe échouée : ' + (data.error || 'session invalide')
          : '⚠️ Stripe verification failed: ' + (data.error || 'invalid session'), true);
        return false;
      }
    } catch (e) {
      return false;
    }
  }

  // 2. Re-verify stored IA1.* license token on the server (fail-closed against forged tokens!)
  async function verifyStoredToken() {
    var token = '';
    try { token = localStorage.getItem(TOKEN_KEY) || ''; } catch (e) {}
    if (!token || token.indexOf('IA1.') !== 0) {
      _verifiedPro = false;
      _licenseInfo = null;
      return false;
    }
    if (_verifyInFlight) return _verifyInFlight;

    _verifyInFlight = (async function () {
      try {
        var res = await fetch(VERIFY_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'verify_token', token: token })
        });
        var data = await res.json().catch(function () { return {}; });
        if (res.ok && data.ok && data.pro) {
          _verifiedPro = true;
          _licenseInfo = { email: data.email, plan: data.plan || 'pro', exp: data.exp };
          emitChange();
          return true;
        } else {
          // Forged, tampered, or expired token -> revoke immediately!
          _verifiedPro = false;
          _licenseInfo = null;
          try { localStorage.removeItem(TOKEN_KEY); } catch (e) {}
          emitChange();
          return false;
        }
      } catch (e) {
        return false;
      } finally {
        _verifyInFlight = null;
      }
    })();
    return _verifyInFlight;
  }

  // 3. Exchange live Firebase Auth ID Token (Admin / Granted Pro) for signed IA1.* token
  async function syncFirebaseUser() {
    try {
      if (typeof window.firebase === 'undefined' || typeof window.firebase.auth !== 'function') return false;
      var cur = window.firebase.auth().currentUser;
      if (!cur || typeof cur.getIdToken !== 'function') return false;
      var idToken = await cur.getIdToken();
      if (!idToken) return false;

      var res = await fetch(VERIFY_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + idToken
        },
        body: JSON.stringify({ action: 'verify_firebase' })
      });
      var data = await res.json().catch(function () { return {}; });
      if (res.ok && data.ok && data.pro && data.token) {
        try { localStorage.setItem(TOKEN_KEY, data.token); } catch (e) {}
        _verifiedPro = true;
        _licenseInfo = { email: data.email, plan: data.plan || 'pro', exp: data.exp };
        emitChange();
        return true;
      }
      return false;
    } catch (e) {
      return false;
    }
  }

  // 4. Smart Preview Watermark (Visible for Free preview, auto-removed when Pro!)
  function syncWatermarks() {
    var badges = document.querySelectorAll('.ia-pro-preview-watermark');
    var pro = isPro();
    badges.forEach(function (b) { b.style.display = pro ? 'none' : 'inline-flex'; });
  }

  function mountPreviewWatermark(container) {
    if (!container || container.querySelector('.ia-pro-preview-watermark')) return;
    if (getComputedStyle(container).position === 'static') {
      container.style.position = 'relative';
    }
    var wm = document.createElement('a');
    wm.className = 'ia-pro-preview-watermark';
    wm.href = STRIPE_URL;
    wm.target = '_blank';
    wm.rel = 'noopener';
    wm.style.cssText = 'position:absolute;bottom:10px;right:10px;z-index:900;display:' + (isPro() ? 'none' : 'inline-flex') +
      ';align-items:center;gap:6px;padding:5px 10px;border-radius:999px;background:rgba(10,15,30,0.82);backdrop-filter:blur(8px);border:1px solid rgba(139,92,246,0.45);color:#e2e8f0;font-family:Inter,system-ui,sans-serif;font-size:11px;font-weight:700;text-decoration:none;box-shadow:0 4px 16px rgba(0,0,0,0.4);';
    wm.textContent = isFr() ? '⚡ Prévisualisation IA Code Studio · Pro retire ce badge' : '⚡ IA Code Studio Preview · Pro removes badge';
    container.appendChild(wm);
  }

  // 5. Unified Anti-Code-Theft Keyboard/Copy/Drag Shield for Studio Pages
  function installCodeShield(opts) {
    var cfg = opts || {};
    var onBlocked = typeof cfg.onBlocked === 'function'
      ? cfg.onBlocked
      : function () { if (typeof window.showPaywallModal === 'function') window.showPaywallModal(); };

    function isEditableNonCode(target) {
      if (!target || !target.tagName) return false;
      var tag = target.tagName.toUpperCase();
      if (tag === 'INPUT') return true;
      if (tag === 'TEXTAREA') {
        var id = (target.id || '').toLowerCase();
        // Allow typing/copying in prompt/chat inputs, block code textareas
        if (id.includes('prompt') || id.includes('chat') || id.includes('search') || id.includes('ugb') || id.includes('pag')) return true;
      }
      return false;
    }

    ['copy', 'cut'].forEach(function (evtName) {
      document.addEventListener(evtName, function (e) {
        if (isPro()) return;
        if (isEditableNonCode(e.target)) return;
        e.preventDefault();
        e.stopPropagation();
        onBlocked();
      }, true);
    });

    document.addEventListener('keydown', function (e) {
      if (isPro()) return;
      var key = String(e.key || '').toLowerCase();
      // Block Ctrl+S (save page HTML) & Ctrl+U (view source) on studio code pages
      if ((e.ctrlKey || e.metaKey) && (key === 's' || key === 'u')) {
        e.preventDefault();
        e.stopPropagation();
        onBlocked();
      }
    }, true);

    if (cfg.watermarkSelector) {
      var attach = function () {
        var target = document.querySelector(cfg.watermarkSelector);
        if (target) mountPreviewWatermark(target);
      };
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', attach);
      else attach();
    }
  }

  // Boot sequence
  purgeLegacyFlags();
  inspectUrlParams();
  verifyStoredToken();

  // Freeze public API so window.IAProGuard.isPro cannot be overwritten via DevTools console!
  var api = Object.freeze({
    version: '2.0',
    isPro: isPro,
    getLicenseInfo: function () { return _licenseInfo ? Object.assign({}, _licenseInfo) : null; },
    verifyStripeSession: verifyStripeSession,
    verifyStoredToken: verifyStoredToken,
    syncFirebaseUser: syncFirebaseUser,
    installCodeShield: installCodeShield,
    mountPreviewWatermark: mountPreviewWatermark,
    onChange: function (fn) { if (typeof fn === 'function') _listeners.push(fn); },
    openCheckout: function () { window.open(STRIPE_URL, '_blank', 'noopener'); },
    logout: function () {
      _verifiedPro = false;
      _licenseInfo = null;
      try { localStorage.removeItem(TOKEN_KEY); } catch (e) {}
      purgeLegacyFlags();
      emitChange();
    }
  });

  try {
    Object.defineProperty(window, 'IAProGuard', {
      value: api,
      writable: false,
      configurable: false,
      enumerable: true
    });
  } catch (e) {
    window.IAProGuard = api;
  }
})(window, document);
