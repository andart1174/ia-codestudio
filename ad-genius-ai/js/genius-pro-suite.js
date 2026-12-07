/**
 * AD-GENIUS AI PRO — Unified Pro Suite Engine
 * Implements:
 * 1. Dashboard Smart Search (Ctrl+K), Category Filters, Favorites & Recent
 * 2. Global Brand Kit Sync ("Set Once, Apply Everywhere")
 * 3. AI Campaign Director (Cross-Studio Copy & Palette Generator)
 * 4. Universal Studio Pro Toolbar (Mobile Preview/Controls Switcher for all 22 studios)
 * 5. IAB Display & Social Safe-Zone + Mockup Frame Switcher
 * 6. Real-Time WCAG 2.1 Contrast Auditor Pill
 * 7. Universal 60fps WebM Video Capture (Pro)
 * 8. Campaign Bundle ZIP Exporter + UTM & GA4/Meta Pixel Injector (Pro)
 * 9. Multi-Language Bulk Ad Export ZIP (EN/FR/ES/DE/RO) (Pro)
 * 10. ROI / ROAS Live Funnel Calculator
 * 11. Preset Vault + #cfg= Shareable Config Link
 * 12. Dynamic EN/FR Panel Translation Observer
 */
(function () {
    'use strict';

    var STORAGE_FAVS = 'ad_genius_favs_v1';
    var STORAGE_RECENT = 'ad_genius_recent_v1';
    var STORAGE_BRAND = 'ad_genius_brand_kit_v1';
    var STORAGE_VAULT = 'ad_genius_vault_v1';

    function isFr() { return window.lang === 'fr'; }
    function U() { return window.GeniusUtils || {}; }
    function esc(s) { return U().escapeHtml ? U().escapeHtml(s) : String(s || ''); }

    function loadJSON(key, fallback) {
        try {
            var v = localStorage.getItem(key);
            return v ? JSON.parse(v) : fallback;
        } catch (e) { return fallback; }
    }
    function saveJSON(key, val) {
        try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
    }

    var defaultBrand = {
        name: 'IA Code Studio',
        tagline: 'Next-Gen AI Marketing Experiences',
        cta: 'Claim Offer Now',
        url: 'https://ia-codestudio.com',
        primary: '#3b82f6',
        accent: '#8b5cf6',
        text: '#ffffff',
        bg: '#0f172a',
        logo: ''
    };

    /* ================================================================
       1. DASHBOARD SEARCH, CATEGORY FILTERS, FAVORITES & RECENT
       ================================================================ */
    var dashState = { query: '', cat: 'all' };

    function initDashboardFilters() {
        var searchInput = document.getElementById('dash-search-input');
        var pills = document.querySelectorAll('.dash-cat-pill');
        var grid = document.getElementById('dashboard-grid-view');
        if (!grid) return;

        function refreshFavButtons() {
            var favs = loadJSON(STORAGE_FAVS, []);
            grid.querySelectorAll('.dash-fav-btn').forEach(function (btn) {
                var id = btn.getAttribute('data-fav');
                var active = favs.indexOf(id) !== -1;
                btn.textContent = active ? '★' : '☆';
                btn.classList.toggle('is-fav', active);
            });
        }

        var VIDEO_STUDIOS = ['fooh-3d-billboard', 'us-vs-them-ad', 'podcast-reaction-ad', 'peel-reveal-ad', 'chat-ugc-ad', 'hormozi-video-ad', 'reels-animator', 'mystery-box-3d', 'kinetic-typography', 'brand-ad'];
        var ECOM_STUDIOS = ['us-vs-them-ad', 'swipe-stories-ad', 'video-bubble-widget', 'bundle-upsell-ad', 'live-sales-toast', 'email-promo-studio', 'peel-reveal-ad', 'flash-sale', 'before-after', 'shoppable-hotspot', 'review-proof-wall', 'quiz-funnel-ad', 'spin-wheel', 'scratch-card', 'pricing-table', 'showroom-3d'];

        function applyFilter() {
            var cards = grid.querySelectorAll('.dash-card-item');
            var favs = loadJSON(STORAGE_FAVS, []);
            var recent = loadJSON(STORAGE_RECENT, []);
            var q = dashState.query.trim().toLowerCase();
            var shown = 0;

            cards.forEach(function (card) {
                var id = card.getAttribute('data-studio') || '';
                var cat = card.getAttribute('data-cat') || '';
                var text = (card.textContent || '').toLowerCase() + ' ' + id;
                var matchQ = !q || text.indexOf(q) !== -1;
                var matchCat = true;
                if (dashState.cat === 'favorites') matchCat = favs.indexOf(id) !== -1;
                else if (dashState.cat === 'recent') matchCat = recent.indexOf(id) !== -1;
                else if (dashState.cat === 'video') matchCat = VIDEO_STUDIOS.indexOf(id) !== -1;
                else if (dashState.cat === 'ecom') matchCat = ECOM_STUDIOS.indexOf(id) !== -1;
                else if (dashState.cat !== 'all') matchCat = cat === dashState.cat;

                var visible = matchQ && matchCat;
                card.style.display = visible ? '' : 'none';
                if (visible) shown++;
            });

            var badge = document.getElementById('dash-count-badge');
            if (badge) badge.textContent = shown + ' / ' + cards.length;
        }

        // Favorite star button click (stop propagation so card doesn't open)
        grid.addEventListener('click', function (e) {
            var favBtn = e.target.closest('.dash-fav-btn');
            if (!favBtn) return;
            e.preventDefault();
            e.stopPropagation();
            var id = favBtn.getAttribute('data-fav');
            var favs = loadJSON(STORAGE_FAVS, []);
            var idx = favs.indexOf(id);
            if (idx === -1) {
                favs.push(id);
                if (U().showToast) U().showToast(isFr() ? '⭐ Ajouté aux favoris' : '⭐ Added to favorites', 'success');
            } else {
                favs.splice(idx, 1);
            }
            saveJSON(STORAGE_FAVS, favs);
            refreshFavButtons();
            if (dashState.cat === 'favorites') applyFilter();
        });

        if (searchInput) {
            searchInput.addEventListener('input', function (e) {
                dashState.query = e.target.value || '';
                applyFilter();
            });
        }

        pills.forEach(function (pill) {
            pill.addEventListener('click', function () {
                pills.forEach(function (p) { p.classList.remove('active'); });
                pill.classList.add('active');
                dashState.cat = pill.getAttribute('data-cat') || 'all';
                applyFilter();
            });
        });

        // Ctrl+K / Cmd+K quick focus on dashboard search
        document.addEventListener('keydown', function (e) {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                var tb = document.getElementById('dashboard-toolbar');
                if (tb && tb.style.display !== 'none' && searchInput) {
                    e.preventDefault();
                    searchInput.focus();
                    searchInput.select();
                }
            }
        });

        refreshFavButtons();
        applyFilter();
        window._refreshDashboardFilters = applyFilter;
    }

    function recordRecentStudio(id) {
        if (!id) return;
        var recent = loadJSON(STORAGE_RECENT, []).filter(function (x) { return x !== id; });
        recent.unshift(id);
        saveJSON(STORAGE_RECENT, recent.slice(0, 8));
    }

    /* ================================================================
       2. GLOBAL BRAND KIT SYNC ("SET ONCE, APPLY EVERYWHERE")
       ================================================================ */
    function getBrandKit() {
        return Object.assign({}, defaultBrand, loadJSON(STORAGE_BRAND, {}));
    }

    function applyBrandKitToActiveStudio(customBrand) {
        var kit = customBrand || getBrandKit();
        var activeWs = document.querySelector('.workspace.active-workspace');
        if (!activeWs) {
            if (U().showToast) U().showToast(isFr() ? 'Ouvrez un studio pour appliquer votre Brand Kit !' : 'Open any studio first to apply your Brand Kit!', 'warn');
            return;
        }
        var applied = 0;

        // Special clean path for Core Ad Genius
        if (window.activeTab === 'core-ad-genius') {
            var mapCore = [
                ['input-title', kit.name],
                ['input-desc', kit.tagline],
                ['input-btn-text', kit.cta],
                ['input-btn-url', kit.url],
                ['color-primary', kit.primary],
                ['color-accent', kit.accent]
            ];
            mapCore.forEach(function (pair) {
                var el = document.getElementById(pair[0]);
                if (el && pair[1]) {
                    el.value = pair[1];
                    el.dispatchEvent(new Event('input', { bubbles: true }));
                    applied++;
                }
            });
        } else {
            // Smart generic heuristic across all 22 studios
            var inputs = activeWs.querySelectorAll('input, textarea');
            var colorIndex = 0;
            inputs.forEach(function (inp) {
                if (inp.disabled || inp.readOnly) return;
                var id = (inp.id || '').toLowerCase();
                var ph = (inp.placeholder || '').toLowerCase();
                var type = (inp.type || 'text').toLowerCase();

                if (type === 'color') {
                    if (/bg|back/.test(id)) inp.value = kit.bg;
                    else if (/text|txt|fg|head/.test(id)) inp.value = kit.text;
                    else if (/acc|glow|sec|ring|btn/.test(id)) inp.value = kit.accent;
                    else if (colorIndex === 0) inp.value = kit.primary;
                    else if (colorIndex === 1) inp.value = kit.accent;
                    else return;
                    colorIndex++;
                    inp.dispatchEvent(new Event('input', { bubbles: true }));
                    inp.dispatchEvent(new Event('change', { bubbles: true }));
                    applied++;
                } else if (type === 'url' || /url|link|site|web|qr/.test(id) || /https?:/.test(ph)) {
                    if (kit.url) {
                        inp.value = kit.url;
                        inp.dispatchEvent(new Event('input', { bubbles: true }));
                        applied++;
                    }
                } else if (type === 'text' || inp.tagName === 'TEXTAREA') {
                    if (/title|head|name|brand|text|company|shop|rest/.test(id) && !/sub|btn|code|url/.test(id)) {
                        inp.value = kit.name;
                        inp.dispatchEvent(new Event('input', { bubbles: true }));
                        applied++;
                    } else if (/sub|desc|tag|bio|motto|details/.test(id)) {
                        inp.value = kit.tagline;
                        inp.dispatchEvent(new Event('input', { bubbles: true }));
                        applied++;
                    } else if (/cta|btn/.test(id)) {
                        inp.value = kit.cta;
                        inp.dispatchEvent(new Event('input', { bubbles: true }));
                        applied++;
                    }
                }
            });
        }

        updateContrastBadge();
        if (U().showToast) {
            U().showToast(
                (isFr() ? '🎨 Brand Kit appliqué (' : '🎨 Brand Kit applied (') + applied + (isFr() ? ' champs synchronisés)' : ' fields synced)'),
                'success'
            );
        }
    }

    function openBrandKitModal() {
        var kit = getBrandKit();
        var fr = isFr();
        var html =
            '<div class="gs-modal-grid">' +
            '<div><label>' + (fr ? 'Nom de la marque / Titre' : 'Brand Name / Headline') + '</label><input id="bk-name" type="text" value="' + esc(kit.name) + '"></div>' +
            '<div><label>' + (fr ? 'Slogan / Accroche' : 'Tagline / Subheadline') + '</label><input id="bk-tag" type="text" value="' + esc(kit.tagline) + '"></div>' +
            '<div><label>' + (fr ? 'Texte CTA par défaut' : 'Default CTA Text') + '</label><input id="bk-cta" type="text" value="' + esc(kit.cta) + '"></div>' +
            '<div><label>' + (fr ? 'URL du site web' : 'Target Website URL') + '</label><input id="bk-url" type="url" value="' + esc(kit.url) + '"></div>' +
            '</div>' +
            '<div class="gs-color-row">' +
            '<div><label>' + (fr ? 'Principale' : 'Primary') + '</label><input id="bk-primary" type="color" value="' + esc(kit.primary) + '"></div>' +
            '<div><label>' + (fr ? 'Accent' : 'Accent') + '</label><input id="bk-accent" type="color" value="' + esc(kit.accent) + '"></div>' +
            '<div><label>' + (fr ? 'Fond' : 'Background') + '</label><input id="bk-bg" type="color" value="' + esc(kit.bg) + '"></div>' +
            '<div><label>' + (fr ? 'Texte' : 'Text') + '</label><input id="bk-text" type="color" value="' + esc(kit.text) + '"></div>' +
            '</div>' +
            '<div id="bk-wcag-preview" class="gs-wcag-bar"></div>' +
            '<div class="gs-modal-actions">' +
            '<button type="button" id="bk-save" class="gs-btn-sec">💾 ' + (fr ? 'Sauvegarder' : 'Save Kit') + '</button>' +
            '<button type="button" id="bk-apply" class="gs-btn-pri">⚡ ' + (fr ? 'Sauver & Appliquer au Studio' : 'Save & Apply to Studio') + '</button>' +
            '</div>';

        var modal = openSuiteModal('🎨 ' + (fr ? 'Brand Kit Global' : 'Global Brand Kit Sync'), html);
        function refreshWcag() {
            var bg = modal.querySelector('#bk-bg').value;
            var tx = modal.querySelector('#bk-text').value;
            var pr = modal.querySelector('#bk-primary').value;
            var b1 = U().formatContrastBadge ? U().formatContrastBadge(bg, tx, window.lang) : { text: '' };
            var b2 = U().formatContrastBadge ? U().formatContrastBadge(bg, pr, window.lang) : { text: '' };
            modal.querySelector('#bk-wcag-preview').innerHTML =
                '<span>' + (fr ? 'Texte/Fond :' : 'Text/Bg:') + ' <strong style="color:' + b1.color + '">' + b1.text + '</strong></span>' +
                '<span>' + (fr ? 'Accent/Fond :' : 'Primary/Bg:') + ' <strong style="color:' + b2.color + '">' + b2.text + '</strong></span>';
        }
        ['#bk-bg', '#bk-text', '#bk-primary'].forEach(function (sel) {
            modal.querySelector(sel).addEventListener('input', refreshWcag);
        });
        refreshWcag();

        function readForm() {
            return {
                name: modal.querySelector('#bk-name').value.trim() || defaultBrand.name,
                tagline: modal.querySelector('#bk-tag').value.trim() || defaultBrand.tagline,
                cta: modal.querySelector('#bk-cta').value.trim() || defaultBrand.cta,
                url: modal.querySelector('#bk-url').value.trim() || defaultBrand.url,
                primary: modal.querySelector('#bk-primary').value,
                accent: modal.querySelector('#bk-accent').value,
                bg: modal.querySelector('#bk-bg').value,
                text: modal.querySelector('#bk-text').value,
                logo: kit.logo || ''
            };
        }
        modal.querySelector('#bk-save').onclick = function () {
            saveJSON(STORAGE_BRAND, readForm());
            if (U().showToast) U().showToast(fr ? '💾 Brand Kit sauvegardé !' : '💾 Brand Kit saved!', 'success');
            modal.remove();
        };
        modal.querySelector('#bk-apply').onclick = function () {
            var next = readForm();
            saveJSON(STORAGE_BRAND, next);
            modal.remove();
            applyBrandKitToActiveStudio(next);
        };
    }

    /* ================================================================
       3. AI CAMPAIGN DIRECTOR (CROSS-STUDIO GENERATOR)
       ================================================================ */
    function generateDirectorVariants(product, audience, tone, fr) {
        var prod = product || (fr ? 'Votre Produit Star' : 'Your Hero Product');
        var aud = audience || (fr ? 'clients exigeants' : 'smart buyers');
        var palettes = {
            urgency: [
                { p: '#ef4444', a: '#f59e0b', bg: '#09090b' },
                { p: '#f97316', a: '#ec4899', bg: '#0f172a' }
            ],
            luxury: [
                { p: '#d4af37', a: '#fef08a', bg: '#050507' },
                { p: '#a855f7', a: '#ec4899', bg: '#090414' }
            ],
            playful: [
                { p: '#06b6d4', a: '#84cc16', bg: '#0b1120' },
                { p: '#ec4899', a: '#3b82f6', bg: '#0f172a' }
            ],
            b2b: [
                { p: '#3b82f6', a: '#06b6d4', bg: '#020617' },
                { p: '#10b981', a: '#3b82f6', bg: '#06131a' }
            ]
        };
        var pal = palettes[tone] || palettes.urgency;
        if (fr) {
            return [
                { title: 'FLASH -30% : ' + prod.toUpperCase(), sub: 'Offre réservée aux ' + aud + ' — Expire ce soir !', cta: 'Profiter de -30%', code: 'FLASH30', ctr: '5.8%', p: pal[0].p, a: pal[0].a, bg: pal[0].bg },
                { title: 'NOUVEAU : ' + prod, sub: 'Conçu sur mesure pour les ' + aud + '. Résultats dès le 1er jour.', cta: 'Découvrir Maintenant', code: 'VIP20', ctr: '4.9%', p: pal[1].p, a: pal[1].a, bg: pal[1].bg },
                { title: 'DERNIÈRE CHANCE ⚡ ' + prod, sub: 'Stock limité ! Rejoignez déjà +4 200 ' + aud + ' satisfaits.', cta: 'Réserver mon Accès', code: 'LAST25', ctr: '6.2%', p: pal[0].p, a: pal[1].a, bg: pal[0].bg },
                { title: 'ÉDITION EXCLUSIVE ' + prod, sub: 'Livraison offerte + bonus VIP inclus aujourd\'hui uniquement.', cta: 'Débloquer le Bonus', code: 'GOLD15', ctr: '5.1%', p: pal[1].p, a: pal[0].a, bg: pal[1].bg },
                { title: 'BOOSTEZ VOS RÉSULTATS AVEC ' + prod, sub: 'Essayez sans risque pendant 14 jours. Pour ' + aud + '.', cta: 'Essai Gratuit →', code: 'TRYFREE', ctr: '5.4%', p: pal[0].p, a: pal[0].a, bg: pal[1].bg }
            ];
        }
        return [
            { title: 'FLASH 30% OFF: ' + prod.toUpperCase(), sub: 'Exclusive deal for ' + aud + ' — Ends tonight!', cta: 'Claim 30% Off', code: 'FLASH30', ctr: '5.8%', p: pal[0].p, a: pal[0].a, bg: pal[0].bg },
            { title: 'MEET THE NEW ' + prod.toUpperCase(), sub: 'Built specifically for ' + aud + '. Upgrade in seconds.', cta: 'Explore Now →', code: 'VIP20', ctr: '4.9%', p: pal[1].p, a: pal[1].a, bg: pal[1].bg },
            { title: 'FINAL HOURS ⚡ ' + prod, sub: 'Selling fast! Trusted by 4,200+ ' + aud + ' worldwide.', cta: 'Unlock Instant Access', code: 'LAST25', ctr: '6.2%', p: pal[0].p, a: pal[1].a, bg: pal[0].bg },
            { title: 'VIP EDITION: ' + prod, sub: 'Free shipping + exclusive bonus gift included today only.', cta: 'Get My VIP Offer', code: 'GOLD15', ctr: '5.1%', p: pal[1].p, a: pal[0].a, bg: pal[1].bg },
            { title: '10X YOUR RESULTS WITH ' + prod, sub: 'Risk-free 14-day trial crafted for ' + aud + '.', cta: 'Start Free Trial →', code: 'TRYFREE', ctr: '5.4%', p: pal[0].p, a: pal[0].a, bg: pal[1].bg }
        ];
    }

    function buildSixFormatCampaignFiles(cfg, fr) {
        var brand = esc(cfg.brand || 'IA CODE STUDIO');
        var headline = esc(cfg.headline || (fr ? 'OFFRE FLASH -30% !' : 'FLASH SALE — 30% OFF!'));
        var sub = esc(cfg.sub || (fr ? 'Offre limitée — Profitez-en dès maintenant.' : 'Limited-time offer — Claim yours today.'));
        var code = esc(cfg.code || 'FLASH30');
        var oldP = esc(cfg.oldPrice || (fr ? '99€' : '$99'));
        var newP = esc(cfg.newPrice || (fr ? '69€' : '$69'));
        var cta = esc(cfg.cta || (fr ? 'Profiter de l\'offre →' : 'Claim Offer Now →'));
        var url = esc(cfg.url || 'https://ia-codestudio.com');
        var waDigits = String(cfg.phone || '33600000000').replace(/[^0-9]/g, '') || '33600000000';
        var p = cfg.primary || '#8b5cf6';
        var a = cfg.accent || '#ec4899';
        var lang = fr ? 'fr' : 'en';
        var baseHead = '<!DOCTYPE html><html lang="' + lang + '"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">';

        var f1 = baseHead + '<title>' + brand + ' — 728×90 Leaderboard</title><style>*{box-sizing:border-box;margin:0;padding:0;font-family:Inter,system-ui,sans-serif}body{background:#020617;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:12px}.ad{width:728px;max-width:100%;height:90px;border-radius:14px;background:linear-gradient(115deg,#0f172a,' + p + '33,' + a + '33);border:1px solid ' + p + '88;padding:0 22px;display:flex;align-items:center;justify-content:space-between;gap:14px;color:#fff;box-shadow:0 16px 40px rgba(0,0,0,.5)}.b{font-size:10px;font-weight:900;letter-spacing:.1em;color:' + a + ';text-transform:uppercase}.t{font-size:17px;font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.s{font-size:12px;color:#cbd5e1}.pr{text-align:right}.old{font-size:11px;color:#94a3b8;text-decoration:line-through;display:block}.new{font-size:22px;font-weight:900;color:#34d399}.cta{padding:11px 18px;border-radius:10px;background:linear-gradient(135deg,' + p + ',' + a + ');color:#fff;text-decoration:none;font-weight:900;font-size:12px;white-space:nowrap}</style></head><body><div class="ad"><div style="min-width:0;flex:1"><div class="b">⚡ ' + brand + ' · CODE ' + code + '</div><div class="t">' + headline + '</div><div class="s">' + sub + '</div></div><div class="pr"><span class="old">' + oldP + '</span><span class="new">' + newP + '</span></div><a class="cta" href="' + url + '" target="_blank" rel="noopener">' + cta + '</a></div></body></html>';

        var f2 = baseHead + '<title>' + brand + ' — 300×250 Display</title><style>*{box-sizing:border-box;margin:0;padding:0;font-family:Inter,system-ui,sans-serif}body{background:#020617;min-height:100vh;display:flex;align-items:center;justify-content:center}.ad{width:300px;height:250px;border-radius:18px;background:radial-gradient(circle at 20% 20%,' + p + '55,#0f172a 70%);border:1px solid ' + a + '66;padding:20px;color:#fff;display:flex;flex-direction:column;justify-content:space-between;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.6)}.tag{align-self:center;padding:4px 10px;border-radius:99px;background:rgba(255,255,255,.1);font-size:10px;font-weight:800;color:#fde047}h2{font-size:18px;font-weight:900;line-height:1.2}.pr{display:flex;justify-content:center;align-items:baseline;gap:10px}.old{color:#94a3b8;text-decoration:line-through;font-size:14px}.new{color:#34d399;font-size:28px;font-weight:900}.cta{display:block;padding:11px;border-radius:10px;background:linear-gradient(135deg,' + p + ',' + a + ');color:#fff;text-decoration:none;font-weight:900;font-size:13px}</style></head><body><div class="ad"><span class="tag">⚡ ' + brand + ' · ' + code + '</span><div><h2>' + headline + '</h2><p style="font-size:11px;color:#cbd5e1;margin-top:6px">' + sub + '</p></div><div class="pr"><span class="old">' + oldP + '</span><span class="new">' + newP + '</span></div><a class="cta" href="' + url + '" target="_blank" rel="noopener">' + cta + '</a></div></body></html>';

        var f3 = baseHead + '<title>' + brand + ' — 1:1 Social Post</title><style>*{box-sizing:border-box;margin:0;padding:0;font-family:Inter,system-ui,sans-serif}body{background:#020617;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:16px}.sq{width:540px;max-width:100%;aspect-ratio:1/1;border-radius:26px;background:linear-gradient(145deg,#0f172a,' + p + '38,' + a + '30);border:2px solid ' + p + '77;padding:38px;color:#fff;display:flex;flex-direction:column;justify-content:space-between;text-align:center;box-shadow:0 28px 70px rgba(0,0,0,.65)}.pill{align-self:center;padding:7px 18px;border-radius:99px;background:rgba(255,255,255,.1);font-weight:800;font-size:12px;letter-spacing:.1em;color:#fde047}h1{font-size:2.1rem;font-weight:900;line-height:1.12}.sub{font-size:1rem;color:#cbd5e1;margin-top:10px}.code{align-self:center;padding:10px 22px;border-radius:12px;border:2px dashed ' + a + ';background:rgba(255,255,255,.06);color:#fff;font-weight:900;letter-spacing:.1em;cursor:pointer}.pr{display:flex;justify-content:center;align-items:baseline;gap:14px}.old{color:#94a3b8;text-decoration:line-through;font-size:1.3rem}.new{color:#34d399;font-size:2.8rem;font-weight:900}.cta{display:block;padding:16px;border-radius:14px;background:linear-gradient(135deg,' + p + ',' + a + ');color:#fff;text-decoration:none;font-weight:900;font-size:1.05rem}</style></head><body><div class="sq"><span class="pill">★ ' + brand + '</span><div><h1>' + headline + '</h1><p class="sub">' + sub + '</p></div><div class="pr"><span class="old">' + oldP + '</span><span class="new">' + newP + '</span></div><button class="code" onclick="if(navigator.clipboard)navigator.clipboard.writeText(\'' + code + '\');this.textContent=\'✓ COPIED: ' + code + '\'">🏷️ CODE: ' + code + '</button><a class="cta" href="' + url + '" target="_blank" rel="noopener">' + cta + '</a></div></body></html>';

        var f4 = baseHead + '<title>' + brand + ' — 9:16 Reels / Story</title><style>*{box-sizing:border-box;margin:0;padding:0;font-family:Inter,system-ui,sans-serif}body{background:#020617;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:16px}.reel{width:360px;height:640px;border-radius:30px;background:linear-gradient(165deg,#090d16,' + p + '55,' + a + '40);border:2px solid rgba(255,255,255,.18);padding:42px 24px;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:space-between;text-align:center;box-shadow:0 28px 70px rgba(0,0,0,.75)}.pill{padding:7px 16px;border-radius:99px;background:rgba(255,255,255,.12);font-weight:800;font-size:12px;color:#fde047}.orb{width:150px;height:150px;border-radius:34px;background:linear-gradient(135deg,' + p + ',' + a + ');display:flex;align-items:center;justify-content:center;font-size:4rem;box-shadow:0 18px 50px ' + p + '66;animation:fl 2.2s ease-in-out infinite alternate}@keyframes fl{from{transform:translateY(-9px)}to{transform:translateY(9px)}}h1{font-size:1.7rem;font-weight:900;line-height:1.15}.pr{display:flex;gap:14px;align-items:baseline;justify-content:center;margin-top:10px}.old{color:#94a3b8;text-decoration:line-through;font-size:1.1rem}.new{color:#34d399;font-size:2.3rem;font-weight:900}.cta{display:block;width:100%;padding:16px;border-radius:99px;background:linear-gradient(135deg,' + p + ',' + a + ');color:#fff;text-decoration:none;font-weight:900;font-size:1rem}</style></head><body><div class="reel"><span class="pill">🔥 ' + brand + ' · ' + code + '</span><div class="orb">⚡</div><div><h1>' + headline + '</h1><p style="font-size:.86rem;color:#cbd5e1;margin-top:8px">' + sub + '</p><div class="pr"><span class="old">' + oldP + '</span><span class="new">' + newP + '</span></div></div><a class="cta" href="' + url + '" target="_blank" rel="noopener">' + cta + '</a></div></body></html>';

        var f5 = baseHead + '<title>' + brand + ' — Flash Sale FOMO Bar</title><style>*{box-sizing:border-box;margin:0;padding:0;font-family:Inter,system-ui,sans-serif}body{background:#020617;color:#fff;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:18px}.bar{width:100%;max-width:780px;background:linear-gradient(135deg,' + p + '28,' + a + '22,#0f172a);border:1px solid ' + p + '77;border-radius:20px;padding:24px;box-shadow:0 24px 60px rgba(0,0,0,.6)}.top{display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:16px}.tm{display:flex;gap:8px}.tb{background:#020617;border:1px solid rgba(255,255,255,.15);padding:7px 12px;border-radius:10px;text-align:center}.tb b{display:block;font-size:1.1rem;color:' + a + '}.tb span{font-size:10px;color:#94a3b8}.act{display:flex;gap:10px;flex-wrap:wrap}.cp{background:rgba(255,255,255,.07);border:1px dashed ' + a + ';color:#fff;padding:11px 16px;border-radius:12px;font-weight:800;cursor:pointer}.cta{flex:1;text-align:center;background:linear-gradient(135deg,' + p + ',' + a + ');color:#fff;text-decoration:none;padding:12px 20px;border-radius:12px;font-weight:900}</style></head><body><div class="bar"><div class="top"><div><div style="font-size:11px;font-weight:800;color:#fde047;margin-bottom:4px">' + brand + ' · ' + oldP + ' → ' + newP + '</div><h2 style="font-size:1.25rem;font-weight:900">' + headline + '</h2></div><div class="tm"><div class="tb"><b id="h">03</b><span>HRS</span></div><div class="tb"><b id="m">45</b><span>MIN</span></div><div class="tb"><b id="s">00</b><span>SEC</span></div></div></div><div class="act"><button class="cp" onclick="if(navigator.clipboard)navigator.clipboard.writeText(\'' + code + '\');this.textContent=\'✓ ' + code + '\'">🏷️ ' + code + '</button><a class="cta" href="' + url + '" target="_blank" rel="noopener">' + cta + '</a></div></div><script>(function(){var k="ag_kit_' + code + '",e=0;try{e=parseInt(localStorage.getItem(k)||"0",10);if(!e||e<=Date.now()){e=Date.now()+13500000;localStorage.setItem(k,String(e));}}catch(x){e=Date.now()+13500000;}function t(){var d=Math.max(0,Math.floor((e-Date.now())/1000));document.getElementById("h").textContent=String(Math.floor(d/3600)).padStart(2,"0");document.getElementById("m").textContent=String(Math.floor((d%3600)/60)).padStart(2,"0");document.getElementById("s").textContent=String(d%60).padStart(2,"0");}t();setInterval(t,1000);})();<\/script></body></html>';

        var f6 = baseHead + '<title>' + brand + ' — WhatsApp Lead Widget</title><style>*{box-sizing:border-box;margin:0;padding:0;font-family:Inter,system-ui,sans-serif}body{background:#020617;color:#fff;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:18px}.box{width:340px;max-width:100%;background:#0f172a;border:1px solid rgba(255,255,255,.14);border-radius:22px;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,.6)}.hd{background:linear-gradient(135deg,#10b981,' + p + ');padding:18px;display:flex;align-items:center;gap:12px}.av{width:42px;height:42px;border-radius:50%;background:rgba(255,255,255,.22);display:flex;align-items:center;justify-content:center;font-size:1.3rem}.bd{padding:18px;display:flex;flex-direction:column;gap:10px}.bbl{background:rgba(255,255,255,.07);border-radius:14px 14px 14px 4px;padding:12px;font-size:.86rem;line-height:1.45;color:#e2e8f0}.qb{display:block;padding:11px 14px;border-radius:11px;background:#10b98122;border:1px solid #10b98166;color:#fff;text-decoration:none;font-weight:800;font-size:.82rem}.qb:hover{background:#10b981;color:#022c22}</style></head><body><div class="box"><div class="hd"><div class="av">💬</div><div><h3 style="font-size:1rem;font-weight:900">' + brand + '</h3><p style="font-size:.75rem;opacity:.92">● Online · ' + code + '</p></div></div><div class="bd"><div class="bbl">👋 ' + headline + ' (' + newP + ') — ' + sub + '</div><a class="qb" target="_blank" rel="noopener" href="https://wa.me/' + waDigits + '?text=' + encodeURIComponent(brand + ' — ' + headline + ' (' + code + ')') + '">🔥 ' + cta + '</a><a class="qb" target="_blank" rel="noopener" href="https://wa.me/' + waDigits + '?text=' + encodeURIComponent((fr ? 'Bonjour, je souhaite un devis pour ' : 'Hi, I want more info about ') + brand) + '">💬 ' + (fr ? 'Poser une question' : 'Ask a Quick Question') + '</a></div></div></body></html>';

        return {
            '01-leaderboard-728x90.html': f1,
            '02-display-rectangle-300x250.html': f2,
            '03-social-post-1080x1080.html': f3,
            '04-reels-story-1080x1920.html': f4,
            '05-flash-sale-fomo-bar.html': f5,
            '06-whatsapp-lead-widget.html': f6
        };
    }

    function downloadSixFormatKitZip(cfg, fr) {
        if (typeof window.requirePremium === 'function' && !window.checkIsPremium()) {
            window.showPremiumModal();
            return;
        }
        if (typeof JSZip === 'undefined') {
            if (U().showToast) U().showToast(fr ? 'JSZip indisponible hors ligne.' : 'JSZip is not loaded.', 'error');
            return;
        }
        var zip = new JSZip();
        var files = buildSixFormatCampaignFiles(cfg, fr);
        Object.keys(files).forEach(function (fname) { zip.file(fname, files[fname]); });
        zip.file('README.txt',
            'AD-GENIUS AI PRO — 1-CLICK 6-FORMAT FULL CAMPAIGN KIT\n' +
            '====================================================\n' +
            'Brand / Offer : ' + (cfg.brand || '') + ' — ' + (cfg.headline || '') + '\n' +
            'Promo Code    : ' + (cfg.code || '') + '\n' +
            'Pricing       : ' + (cfg.oldPrice || '') + ' -> ' + (cfg.newPrice || '') + '\n' +
            'Target URL    : ' + (cfg.url || '') + '\n\n' +
            'Included Ready-to-Publish HTML5 Creatives:\n' +
            '  1. 01-leaderboard-728x90.html       (Google Display Leaderboard)\n' +
            '  2. 02-display-rectangle-300x250.html (Display Medium Rectangle)\n' +
            '  3. 03-social-post-1080x1080.html     (Instagram / Facebook 1:1 Post)\n' +
            '  4. 04-reels-story-1080x1920.html     (TikTok / Reels / Shorts 9:16)\n' +
            '  5. 05-flash-sale-fomo-bar.html       (Persistent FOMO Countdown Bar)\n' +
            '  6. 06-whatsapp-lead-widget.html      (Branded WhatsApp Quick-Lead)\n'
        );
        zip.generateAsync({ type: 'blob' }).then(function (blob) {
            U().safeDownloadBlob(blob, 'ad-genius-6format-campaign-kit.zip');
            if (U().showToast) U().showToast(fr ? '🚀 Pack Campagne 6 Formats ZIP téléchargé !' : '🚀 6-Format Full Campaign Kit ZIP downloaded!', 'success');
        });
    }

    function openAIDirectorModal() {
        var fr = isFr();
        var kit = getBrandKit();
        var html =
            '<div style="background:linear-gradient(135deg,rgba(16,185,129,0.12),rgba(56,189,248,0.1));border:1px solid rgba(56,189,248,0.36);border-radius:14px;padding:14px;margin-bottom:14px;">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;">' +
            '<strong style="font-size:13px;color:#38bdf8;">🎯 ' + (fr ? 'Recommandation IA par Activité (Top 3 / 44 Studios)' : 'Smart Studio Picker by Business Niche (Top 3 / 44)') + '</strong>' +
            '</div>' +
            '<div id="aid-niche-pills" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">' +
            '<button type="button" class="gs-btn-mini" data-niche="ecom">🛒 ' + (fr ? 'E-Commerce' : 'E-Commerce') + '</button>' +
            '<button type="button" class="gs-btn-mini" data-niche="restaurant">🍽️ ' + (fr ? 'Restaurant / Café' : 'Restaurant / Café') + '</button>' +
            '<button type="button" class="gs-btn-mini" data-niche="clinic">✨ ' + (fr ? 'Clinique / Salon' : 'Clinic / Salon') + '</button>' +
            '<button type="button" class="gs-btn-mini" data-niche="realty">🏠 ' + (fr ? 'Immobilier / Auto' : 'Real Estate / Auto') + '</button>' +
            '<button type="button" class="gs-btn-mini" data-niche="saas">💻 ' + (fr ? 'SaaS / Agence' : 'SaaS / Agency') + '</button>' +
            '<button type="button" class="gs-btn-mini" data-niche="creator">🎬 ' + (fr ? 'Créateur / Coach' : 'Creator / Coach') + '</button>' +
            '</div><div id="aid-niche-out" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;"></div></div>' +
            '<div style="background:linear-gradient(135deg,rgba(245,158,11,0.14),rgba(236,72,153,0.12));border:1px solid rgba(245,158,11,0.38);border-radius:14px;padding:14px;margin-bottom:16px;">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">' +
            '<strong style="font-size:13.5px;color:#fde047;">🚀 ' + (fr ? '1-Click Kit Campagne Complet (6 Formats ZIP)' : '1-Click Full 6-Format Campaign Kit (ZIP)') + '</strong>' +
            '<span style="font-size:11px;color:#cbd5e1;">728×90 · 300×250 · 1:1 · 9:16 · FOMO · WhatsApp</span>' +
            '</div>' +
            '<div class="gs-modal-grid" style="margin-bottom:10px;">' +
            '<div><label>' + (fr ? 'Code Promo' : 'Promo Code') + '</label><input id="aid-kit-code" type="text" value="LAUNCH30"></div>' +
            '<div><label>' + (fr ? 'Ancien → Nouveau Prix' : 'Old → Promo Price') + '</label><div style="display:flex;gap:6px;"><input id="aid-kit-old" type="text" value="' + (fr ? '99€' : '$99') + '" style="width:50%;"><input id="aid-kit-new" type="text" value="' + (fr ? '69€' : '$69') + '" style="width:50%;"></div></div>' +
            '<div><label>' + (fr ? 'WhatsApp (chiffres)' : 'WhatsApp # (digits)') + '</label><input id="aid-kit-wa" type="text" value="33600000000"></div>' +
            '<div style="display:flex;align-items:flex-end;"><button type="button" id="aid-dl-6kit" class="gs-btn-pri" style="width:100%;background:linear-gradient(135deg,#f59e0b,#ec4899);">📦 ' + (fr ? 'Générer Pack 6 Formats ZIP' : 'Export 6-Format Kit ZIP') + '</button></div>' +
            '</div></div>' +
            '<div class="gs-modal-grid">' +
            '<div><label>' + (fr ? 'Produit / Offre' : 'Product / Offer') + '</label><input id="aid-prod" type="text" value="' + esc(kit.name) + '" placeholder="' + (fr ? 'Ex: Sneakers Aero X, Formation IA...' : 'e.g., Aero X Sneakers, SaaS Suite...') + '"></div>' +
            '<div><label>' + (fr ? 'Audience cible' : 'Target Audience') + '</label><input id="aid-aud" type="text" placeholder="' + (fr ? 'Ex: créateurs, entrepreneurs' : 'e.g., founders, gamers, shoppers') + '"></div>' +
            '<div><label>' + (fr ? 'Ton & Style' : 'Tone & Mood') + '</label><select id="aid-tone">' +
            '<option value="urgency">' + (fr ? '🔥 Urgence & Flash Sale' : '🔥 Urgency & Flash Sale') + '</option>' +
            '<option value="luxury">' + (fr ? '👑 Luxe & Premium' : '👑 Luxury & High-Ticket') + '</option>' +
            '<option value="playful">' + (fr ? '🎉 Ludique & Viral' : '🎉 Playful & Viral') + '</option>' +
            '<option value="b2b">' + (fr ? '💼 B2B & SaaS Pro' : '💼 B2B & SaaS Authority') + '</option>' +
            '</select></div>' +
            '<div style="display:flex;align-items:flex-end;"><button type="button" id="aid-gen" class="gs-btn-sec" style="width:100%;">✨ ' + (fr ? 'Générer 5 Variantes IA' : 'Generate 5 AI Variants') + '</button></div>' +
            '</div>' +
            '<div id="aid-results" class="aid-results"></div>';

        var modal = openSuiteModal('🧠 ' + (fr ? 'Directeur de Campagne IA & Kit 6 Formats' : 'AI Campaign Director & 6-Format Kit'), html);

        function readKitBase() {
            var prod = modal.querySelector('#aid-prod').value.trim() || kit.name;
            var aud = modal.querySelector('#aid-aud').value.trim();
            return {
                brand: prod,
                headline: (fr ? 'OFFRE FLASH : ' : 'FLASH DEAL: ') + prod.toUpperCase(),
                sub: aud ? ((fr ? 'Offre exclusive pour ' : 'Exclusive offer for ') + aud) : kit.tagline,
                code: modal.querySelector('#aid-kit-code').value.trim() || 'LAUNCH30',
                oldPrice: modal.querySelector('#aid-kit-old').value.trim() || (fr ? '99€' : '$99'),
                newPrice: modal.querySelector('#aid-kit-new').value.trim() || (fr ? '69€' : '$69'),
                cta: kit.cta,
                url: kit.url,
                phone: modal.querySelector('#aid-kit-wa').value.trim(),
                primary: kit.primary,
                accent: kit.accent
            };
        }

        modal.querySelector('#aid-dl-6kit').onclick = function () {
            downloadSixFormatKitZip(readKitBase(), fr);
        };

        // Smart Niche Studio Recommender (Top 3 tailored from all 44 studios)
        var NICHE_RECS = {
            ecom: [
                { id: 'us-vs-them-ad', icon: '⚔️', en: 'Us vs. Them Battle Ad', fr: 'Comparatif Us vs. Them' },
                { id: 'bundle-upsell-ad', icon: '📦', en: 'Tiered Bundle Upsell', fr: 'Pack Bundle + Livraison' },
                { id: 'swipe-stories-ad', icon: '📱', en: 'Shoppable Stories Bar', fr: 'Barre Stories Shoppable' }
            ],
            restaurant: [
                { id: 'digital-menu', icon: '🍽️', en: 'QR Digital Menu Pro', fr: 'Menu Digital QR Pro' },
                { id: 'fooh-3d-billboard', icon: '🏙️', en: '3D FOOH Street Billboard', fr: 'Billboard 3D FOOH Rue' },
                { id: 'whatsapp-lead', icon: '💬', en: 'WhatsApp Table Booking', fr: 'Réservation WhatsApp' }
            ],
            clinic: [
                { id: 'before-after', icon: '⚖️', en: 'Before / After Slider', fr: 'Curseur Avant / Après' },
                { id: 'video-bubble-widget', icon: '🎥', en: 'Floating Video Greeting', fr: 'Bulle Vidéo Fondateur' },
                { id: 'review-proof-wall', icon: '⭐', en: '5-Star Review Proof Wall', fr: 'Mur d\'Avis 5★ SEO' }
            ],
            realty: [
                { id: 'realty-auto-card', icon: '🏠', en: 'Realty & Auto Payment Card', fr: 'Fiche Immo / Auto + Crédit' },
                { id: 'video-bubble-widget', icon: '🎥', en: 'Agent Video Bubble', fr: 'Bulle Vidéo Agent' },
                { id: 'quote-calc', icon: '🧾', en: 'Interactive Quote Calc', fr: 'Calculateur Devis Live' }
            ],
            saas: [
                { id: 'us-vs-them-ad', icon: '⚔️', en: 'Us vs. Competitors Table', fr: 'Tableau Us vs. Concurrents' },
                { id: 'social-carousel-ad', icon: '🎠', en: 'LinkedIn 6-Slide Carousel', fr: 'Carrousel LinkedIn 6 Slides' },
                { id: 'live-sales-toast', icon: '🔔', en: 'Live Signup Proof Toasts', fr: 'Notifications Inscriptions Live' }
            ],
            creator: [
                { id: 'fooh-3d-billboard', icon: '🏙️', en: '3D Times Square FOOH', fr: '3D Times Square FOOH' },
                { id: 'podcast-reaction-ad', icon: '🎙️', en: '1★ Review & Podcast Wave', fr: 'Avis 1★ & Podcast Wave' },
                { id: 'email-promo-studio', icon: '📧', en: 'Email Promo & Signature', fr: 'Promo Email & Signature' }
            ]
        };
        function renderNicheRecs(nicheKey) {
            var list = NICHE_RECS[nicheKey] || NICHE_RECS.ecom;
            var out = modal.querySelector('#aid-niche-out');
            if (!out) return;
            out.innerHTML = list.map(function (r) {
                return '<button type="button" class="gs-btn-sec" data-launch-rec="' + r.id + '" style="text-align:left;padding:9px 11px;font-size:12px;display:flex;align-items:center;gap:7px;">' +
                    '<span style="font-size:16px;">' + r.icon + '</span><span><strong>' + esc(fr ? r.fr : r.en) + '</strong></span></button>';
            }).join('');
            out.querySelectorAll('[data-launch-rec]').forEach(function (b) {
                b.onclick = function () {
                    var sid = b.getAttribute('data-launch-rec');
                    modal.remove();
                    if (typeof window.activateWorkspace === 'function') window.activateWorkspace(sid);
                };
            });
        }
        modal.querySelectorAll('#aid-niche-pills [data-niche]').forEach(function (p) {
            p.onclick = function () { renderNicheRecs(p.getAttribute('data-niche')); };
        });
        renderNicheRecs('ecom');

        function renderVariants() {
            var prod = modal.querySelector('#aid-prod').value.trim();
            var aud = modal.querySelector('#aid-aud').value.trim();
            var tone = modal.querySelector('#aid-tone').value;
            var variants = generateDirectorVariants(prod, aud, tone, fr);
            var box = modal.querySelector('#aid-results');
            box.innerHTML = variants.map(function (v, idx) {
                return '<div class="aid-card">' +
                    '<div class="aid-card-top">' +
                    '<span class="aid-swatch" style="background:linear-gradient(135deg,' + v.p + ',' + v.a + ');"></span>' +
                    '<strong>' + esc(v.title) + '</strong>' +
                    '<span class="aid-ctr">CTR ~' + v.ctr + '</span>' +
                    '</div>' +
                    '<p>' + esc(v.sub) + '</p>' +
                    '<div class="aid-card-foot">' +
                    '<span class="aid-chip">CTA: ' + esc(v.cta) + '</span>' +
                    '<span class="aid-chip">CODE: ' + esc(v.code) + '</span>' +
                    '<button type="button" class="gs-btn-mini" data-vzip="' + idx + '" style="background:linear-gradient(135deg,#f59e0b,#ec4899);color:#fff;border:none;">📦 6-Format ZIP</button>' +
                    '<button type="button" class="gs-btn-mini" data-vidx="' + idx + '">⚡ ' + (fr ? 'Injecter Studio' : 'Apply Studio') + '</button>' +
                    '</div></div>';
            }).join('');

            box.querySelectorAll('[data-vzip]').forEach(function (btn) {
                btn.onclick = function () {
                    var v = variants[parseInt(btn.getAttribute('data-vzip'), 10)];
                    var base = readKitBase();
                    base.headline = v.title;
                    base.sub = v.sub;
                    base.cta = v.cta;
                    base.code = v.code;
                    base.primary = v.p;
                    base.accent = v.a;
                    downloadSixFormatKitZip(base, fr);
                };
            });

            box.querySelectorAll('[data-vidx]').forEach(function (btn) {
                btn.onclick = function () {
                    var v = variants[parseInt(btn.getAttribute('data-vidx'), 10)];
                    modal.remove();
                    if (!window.activeTab) {
                        window.activateWorkspace('core-ad-genius');
                    }
                    setTimeout(function () {
                        applyBrandKitToActiveStudio({
                            name: v.title,
                            tagline: v.sub,
                            cta: v.cta,
                            url: getBrandKit().url,
                            primary: v.p,
                            accent: v.a,
                            bg: v.bg,
                            text: '#ffffff'
                        });
                    }, 120);
                };
            });
        }
        modal.querySelector('#aid-gen').onclick = renderVariants;
        renderVariants();
    }

    /* ================================================================
       4. ROI / ROAS LIVE FUNNEL CALCULATOR
       ================================================================ */
    function openROICalculatorModal() {
        var fr = isFr();
        var html =
            '<div class="gs-modal-grid">' +
            '<div><label>' + (fr ? 'Budget Quotidien ($)' : 'Daily Ad Spend ($)') + '</label><input id="roi-budget" type="number" min="10" value="150"></div>' +
            '<div><label>CPC ($)</label><input id="roi-cpc" type="number" min="0.05" step="0.05" value="0.65"></div>' +
            '<div><label>' + (fr ? 'Taux de Conversion (%)' : 'Landing Conv. Rate (%)') + '</label><input id="roi-cvr" type="number" min="0.2" step="0.2" value="3.8"></div>' +
            '<div><label>' + (fr ? 'Panier Moyen / AOV ($)' : 'Avg Order Value ($)') + '</label><input id="roi-aov" type="number" min="5" value="79"></div>' +
            '</div>' +
            '<div id="roi-kpis" class="roi-kpis"></div>' +
            '<div id="roi-bar-wrap" class="roi-bar-wrap"></div>';

        var modal = openSuiteModal('📈 ' + (fr ? 'Simulateur ROI & ROAS Publicitaire' : 'Live Ad Funnel ROI & ROAS Calculator'), html);

        function recalc() {
            var budget = Math.max(1, parseFloat(modal.querySelector('#roi-budget').value) || 100);
            var cpc = Math.max(0.05, parseFloat(modal.querySelector('#roi-cpc').value) || 0.5);
            var cvr = Math.max(0.1, parseFloat(modal.querySelector('#roi-cvr').value) || 3.0) / 100;
            var aov = Math.max(1, parseFloat(modal.querySelector('#roi-aov').value) || 50);

            var clicks = Math.round(budget / cpc);
            var convs = clicks * cvr;
            var rev = convs * aov;
            var profit = rev - budget;
            var roas = rev / budget;
            var cpa = convs > 0 ? budget / convs : 0;

            modal.querySelector('#roi-kpis').innerHTML =
                '<div class="roi-kpi"><span>' + (fr ? 'Clics / jour' : 'Clicks / day') + '</span><strong>' + clicks.toLocaleString() + '</strong></div>' +
                '<div class="roi-kpi"><span>' + (fr ? 'Ventes / jour' : 'Sales / day') + '</span><strong>' + convs.toFixed(1) + '</strong></div>' +
                '<div class="roi-kpi"><span>CPA</span><strong>$' + cpa.toFixed(2) + '</strong></div>' +
                '<div class="roi-kpi"><span>ROAS</span><strong style="color:' + (roas >= 2 ? '#10b981' : roas >= 1 ? '#f59e0b' : '#ef4444') + '">' + roas.toFixed(2) + 'x</strong></div>' +
                '<div class="roi-kpi"><span>' + (fr ? 'Revenu 30j' : '30d Revenue') + '</span><strong style="color:#38bdf8">$' + Math.round(rev * 30).toLocaleString() + '</strong></div>' +
                '<div class="roi-kpi"><span>' + (fr ? 'Profit Net 30j' : '30d Net Profit') + '</span><strong style="color:' + (profit >= 0 ? '#10b981' : '#ef4444') + '">$' + Math.round(profit * 30).toLocaleString() + '</strong></div>';

            var revPct = Math.min(100, Math.round((rev / Math.max(rev, budget * 1.2)) * 100));
            var costPct = Math.min(100, Math.round((budget / Math.max(rev, budget * 1.2)) * 100));
            modal.querySelector('#roi-bar-wrap').innerHTML =
                '<div class="roi-bar-row"><span>' + (fr ? 'Dépense' : 'Ad Spend') + ' ($' + budget.toFixed(0) + ')</span><div class="roi-track"><div style="width:' + costPct + '%;background:#f43f5e;"></div></div></div>' +
                '<div class="roi-bar-row"><span>' + (fr ? 'Revenu Estimé' : 'Est. Revenue') + ' ($' + rev.toFixed(0) + ')</span><div class="roi-track"><div style="width:' + revPct + '%;background:linear-gradient(90deg,#10b981,#38bdf8);"></div></div></div>';
        }
        ['#roi-budget', '#roi-cpc', '#roi-cvr', '#roi-aov'].forEach(function (id) {
            modal.querySelector(id).addEventListener('input', recalc);
        });
        recalc();
    }

    /* ================================================================
       5. UNIVERSAL REAL HTML CAPTURE (ALL 34 STUDIOS) + BUNDLE ZIP
       ================================================================ */
    var STUDIO_HTML_BTN_MAP = {
        'showroom-3d': 'sr-btn-html',
        'ar-business-card': 'abc-exp-html',
        'biolink-hub': 'bhp-btn-html',
        'brand-ad': 'ba-exp-html',
        'certificate-studio': 'cert-btn-html',
        'digital-book': 'dbs-btn-export',
        'digital-menu': 'dmp-btn-html',
        'gravity-sandbox-pro': 'gsp-exp-html',
        'greeting-card': 'gcs-btn-export-html',
        'infinite-zoom': 'iz-exp-zip',
        'kinetic-typography': 'kt-exp-html',
        'localized-ad': 'la-export',
        'magazine-cover': 'mcs-btn-html',
        'mockup-box': 'mbs-btn-html',
        'mockup-master': 'mm-exp-html',
        'playable-ad-builder': 'pab-exp-html',
        'pricing-table': 'pt-btn-export',
        'scratch-card': 'sc-btn-html',
        'smart-signage': 'ssp-btn-html',
        'smart-vcard': 'svc-btn-html',
        'spin-wheel': 'sw-export'
    };

    function decorateAdHTML(htmlCode, studioId, utmQuery, gaId, fbId) {
        if (!htmlCode) return '';
        if (utmQuery) {
            htmlCode = htmlCode.replace(/href="(https?:\/\/[^"]+)"/g, function (m, url) {
                if (url.indexOf('ia-codestudio.com') !== -1 && url.indexOf('utm_') === -1 && htmlCode.indexOf('Made with IA Code Studio') !== -1 && m.indexOf('ia-codestudio.com"') !== -1) {
                    return m;
                }
                var sep = url.indexOf('?') === -1 ? '?' : '&';
                return 'href="' + url + sep + utmQuery.replace(/^\?/, '') + '"';
            });
        }

        var pixelSnippets = '';
        if (gaId) {
            pixelSnippets += '\n<script async src="https://www.googletagmanager.com/gtag/js?id=' + esc(gaId) + '"></script>' +
                '<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config","' + esc(gaId) + '");document.addEventListener("click",function(e){if(e.target.closest("a,button"))gtag("event","ad_cta_click",{studio:"' + esc(studioId) + '"});});</script>';
        }
        if (fbId) {
            pixelSnippets += '\n<script>!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");fbq("init","' + esc(fbId) + '");fbq("track","PageView");document.addEventListener("click",function(e){if(e.target.closest("a,button"))fbq("track","Lead");});</script>';
        }
        if (pixelSnippets && htmlCode.indexOf('</head>') !== -1) {
            htmlCode = htmlCode.replace('</head>', pixelSnippets + '\n</head>');
        }
        return htmlCode;
    }

    function buildActiveAdHTMLSnapshot(utmQuery, gaId, fbId, langOverride) {
        var activeWs = document.querySelector('.workspace.active-workspace');
        var studioId = window.activeTab || 'core-ad-genius';
        var htmlCode = '';

        if (U().getRegisteredStudioHTML) {
            var regCode = U().getRegisteredStudioHTML(studioId);
            if (regCode) htmlCode = regCode;
        }
        if (!htmlCode && typeof window.__getExpandedStudioHTML === 'function') {
            var expandedCode = window.__getExpandedStudioHTML(studioId);
            if (expandedCode) htmlCode = expandedCode;
        }

        if (!htmlCode && studioId === 'core-ad-genius') {
            var ta = document.getElementById('code-output');
            htmlCode = ta ? ta.value : '';
        } else if (!htmlCode && activeWs) {
            var iframe = activeWs.querySelector('iframe');
            var cvs = activeWs.querySelector('canvas');
            if (iframe && iframe.srcdoc) {
                htmlCode = iframe.srcdoc;
            } else {
                var kit = getBrandKit();
                var snapImg = '';
                try { if (cvs) snapImg = cvs.toDataURL('image/png'); } catch (e) {}
                var ctaUrl = (U().sanitizeUrl ? U().sanitizeUrl(kit.url) : kit.url) + (utmQuery || '');
                htmlCode = '<!DOCTYPE html><html lang="' + (langOverride || window.lang || 'en') + '"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>' + esc(kit.name) + ' — AD-GENIUS AI PRO</title><style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#020617;font-family:Inter,system-ui,sans-serif;color:#fff;padding:20px;box-sizing:border-box}.card{max-width:640px;width:100%;background:#0f172a;border:1px solid rgba(255,255,255,.12);border-radius:18px;overflow:hidden;text-align:center;box-shadow:0 24px 60px rgba(0,0,0,.6)}.card img{width:100%;display:block;max-height:420px;object-fit:contain;background:#020617}.card-body{padding:24px}.btn{display:inline-block;margin-top:14px;padding:12px 28px;border-radius:10px;background:linear-gradient(135deg,' + kit.primary + ',' + kit.accent + ');color:#fff;font-weight:800;text-decoration:none}</style></head><body><div class="card">' +
                    (snapImg ? '<img src="' + snapImg + '" alt="Ad Creative">' : '') +
                    '<div class="card-body"><h2>' + esc(kit.name) + '</h2><p style="color:#94a3b8">' + esc(kit.tagline) + '</p><a class="btn" href="' + esc(ctaUrl) + '" target="_blank" rel="noopener">' + esc(kit.cta) + '</a></div></div></body></html>';
            }
        }
        return decorateAdHTML(htmlCode, studioId, utmQuery, gaId, fbId);
    }

    function captureActiveStudioHTMLAsync(utmQuery, gaId, fbId, langOverride) {
        var studioId = window.activeTab || 'core-ad-genius';
        // 1. Direct registered exporter (12 modern studios)
        var direct = (U().getRegisteredStudioHTML && U().getRegisteredStudioHTML(studioId)) ||
                     (typeof window.__getExpandedStudioHTML === 'function' ? window.__getExpandedStudioHTML(studioId) : '');
        if (direct) return Promise.resolve(decorateAdHTML(direct, studioId, utmQuery, gaId, fbId));

        // 2. Core Ad-Genius Builder
        if (studioId === 'core-ad-genius') {
            var ta = document.getElementById('code-output');
            return Promise.resolve(decorateAdHTML(ta ? ta.value : '', studioId, utmQuery, gaId, fbId));
        }

        // 3. Iframe srcdoc studios (instant real HTML)
        var activeWs = document.querySelector('.workspace.active-workspace');
        var iframe = activeWs ? activeWs.querySelector('iframe') : null;
        if (iframe && iframe.srcdoc && iframe.srcdoc.length > 80) {
            return Promise.resolve(decorateAdHTML(iframe.srcdoc, studioId, utmQuery, gaId, fbId));
        }

        // 4. Silent real export capture for all 21 classic canvas/WebGL/Matter.js studios!
        var btnId = STUDIO_HTML_BTN_MAP[studioId];
        var btn = btnId ? document.getElementById(btnId) : null;
        if (!btn) {
            return Promise.resolve(buildActiveAdHTMLSnapshot(utmQuery, gaId, fbId, langOverride));
        }

        return new Promise(function (resolve) {
            var capturedBlob = null;
            var capturedName = '';
            var origCreateObj = URL.createObjectURL;
            var origAnchorClick = HTMLAnchorElement.prototype.click;

            function cleanupHooks() {
                window.__geniusInternalCapture = false;
                try { delete window.__geniusSilentCapture; } catch (e) { window.__geniusSilentCapture = null; }
                URL.createObjectURL = origCreateObj;
                HTMLAnchorElement.prototype.click = origAnchorClick;
            }

            window.__geniusInternalCapture = true;
            window.__geniusSilentCapture = function (blob, filename) {
                if (!capturedBlob && blob) {
                    capturedBlob = blob;
                    capturedName = filename || '';
                }
            };
            URL.createObjectURL = function (obj) {
                if (!capturedBlob && obj && typeof Blob !== 'undefined' && obj instanceof Blob) {
                    capturedBlob = obj;
                    return 'blob:genius-silent-capture';
                }
                return origCreateObj.apply(URL, arguments);
            };
            HTMLAnchorElement.prototype.click = function () {
                if (this && this.hasAttribute && this.hasAttribute('download')) {
                    if (!capturedName && this.download) capturedName = this.download;
                    return;
                }
                return origAnchorClick.apply(this, arguments);
            };

            try { btn.click(); } catch (e) {}

            var waited = 0;
            var timer = setInterval(function () {
                waited += 40;
                if (!capturedBlob && waited < 900) return;
                clearInterval(timer);
                cleanupHooks();

                if (!capturedBlob) {
                    resolve(buildActiveAdHTMLSnapshot(utmQuery, gaId, fbId, langOverride));
                    return;
                }

                var isZip = /\.zip$/i.test(capturedName) || (capturedBlob.type && capturedBlob.type.indexOf('zip') !== -1);
                if (isZip && typeof JSZip !== 'undefined') {
                    JSZip.loadAsync(capturedBlob).then(function (zipObj) {
                        var htmlEntry = zipObj.file('index.html') || Object.keys(zipObj.files).map(function (k) { return zipObj.files[k]; }).find(function (f) { return !f.dir && /\.html?$/i.test(f.name); });
                        if (htmlEntry) return htmlEntry.async('string');
                        return '';
                    }).then(function (txt) {
                        resolve(txt ? decorateAdHTML(txt, studioId, utmQuery, gaId, fbId) : buildActiveAdHTMLSnapshot(utmQuery, gaId, fbId, langOverride));
                    }).catch(function () {
                        resolve(buildActiveAdHTMLSnapshot(utmQuery, gaId, fbId, langOverride));
                    });
                } else {
                    var readPromise = typeof capturedBlob.text === 'function'
                        ? capturedBlob.text()
                        : new Promise(function (res) {
                            var r = new FileReader();
                            r.onload = function () { res(String(r.result || '')); };
                            r.onerror = function () { res(''); };
                            r.readAsText(capturedBlob);
                        });
                    readPromise.then(function (txt) {
                        var validHtml = txt && (txt.indexOf('<html') !== -1 || txt.indexOf('<!DOCTYPE') !== -1 || txt.indexOf('<body') !== -1);
                        resolve(validHtml ? decorateAdHTML(txt, studioId, utmQuery, gaId, fbId) : buildActiveAdHTMLSnapshot(utmQuery, gaId, fbId, langOverride));
                    }).catch(function () {
                        resolve(buildActiveAdHTMLSnapshot(utmQuery, gaId, fbId, langOverride));
                    });
                }
            }, 40);
        });
    }

    function openBundleExportModal() {
        if (typeof window.requirePremium === 'function' && !window.checkIsPremium()) {
            window.showPremiumModal();
            return;
        }
        var fr = isFr();
        var html =
            '<div class="gs-modal-grid">' +
            '<div><label>utm_source</label><input id="utm-src" type="text" value="google_display"></div>' +
            '<div><label>utm_medium</label><input id="utm-med" type="text" value="cpc"></div>' +
            '<div><label>utm_campaign</label><input id="utm-cmp" type="text" value="ad_genius_launch"></div>' +
            '<div><label>GA4 Measurement ID (opt.)</label><input id="utm-ga" type="text" placeholder="G-XXXXXXXXXX"></div>' +
            '<div><label>Meta Pixel ID (opt.)</label><input id="utm-fb" type="text" placeholder="123456789012345"></div>' +
            '<div><label>' + (fr ? 'Format IAB cible' : 'Target IAB Slot') + '</label><select id="utm-slot"><option value="responsive">Responsive 100%</option><option value="300x250">300×250 Medium Rectangle</option><option value="728x90">728×90 Leaderboard</option><option value="160x600">160×600 Skyscraper</option><option value="1080x1920">1080×1920 Reels / TikTok</option></select></div>' +
            '</div>' +
            '<div class="gs-modal-actions" style="margin-top:16px;">' +
            '<button type="button" id="btn-dl-bundle-zip" class="gs-btn-pri">📦 ' + (fr ? 'Télécharger Campaign Bundle ZIP' : 'Download Campaign Bundle ZIP') + '</button>' +
            '<button type="button" id="btn-dl-multilang-zip" class="gs-btn-sec">🌍 ' + (fr ? 'Export Multi-Langues (EN/FR/ES/DE/RO)' : 'Multi-Lang Bulk ZIP (EN/FR/ES/DE/RO)') + '</button>' +
            '</div>';

        var modal = openSuiteModal('📦 ' + (fr ? 'Export Campagne Pro + UTM & Pixels' : 'Pro Campaign Bundle + UTM & Pixel Builder'), html);

        function readTracking() {
            var src = encodeURIComponent(modal.querySelector('#utm-src').value.trim());
            var med = encodeURIComponent(modal.querySelector('#utm-med').value.trim());
            var cmp = encodeURIComponent(modal.querySelector('#utm-cmp').value.trim());
            var q = [];
            if (src) q.push('utm_source=' + src);
            if (med) q.push('utm_medium=' + med);
            if (cmp) q.push('utm_campaign=' + cmp);
            return {
                utm: q.length ? '?' + q.join('&') : '',
                ga: modal.querySelector('#utm-ga').value.trim(),
                fb: modal.querySelector('#utm-fb').value.trim(),
                slot: modal.querySelector('#utm-slot').value
            };
        }

        modal.querySelector('#btn-dl-bundle-zip').onclick = function () {
            if (typeof JSZip === 'undefined') {
                U().showToast(fr ? 'JSZip indisponible hors ligne.' : 'JSZip is not loaded.', 'error');
                return;
            }
            var tr = readTracking();
            captureActiveStudioHTMLAsync(tr.utm, tr.ga, tr.fb).then(function (adHtml) {
                var zip = new JSZip();
                zip.file('index.html', adHtml);
                var dims = tr.slot === 'responsive' ? 'width="100%" height="420"' : ('width="' + tr.slot.split('x')[0] + '" height="' + tr.slot.split('x')[1] + '"');
                zip.file('embed-snippet.txt', '<iframe src="index.html" ' + dims + ' style="border:0;overflow:hidden;border-radius:12px;" loading="lazy"></iframe>');
                zip.file('README.txt', 'AD-GENIUS AI PRO Campaign Bundle\nStudio: ' + (window.activeTab || 'core') + '\nSlot: ' + tr.slot + '\nUTM: ' + (tr.utm || 'none') + '\nGA4: ' + (tr.ga || 'none') + '\nMeta Pixel: ' + (tr.fb || 'none') + '\n\nUpload this ZIP directly to Google Display Network, Meta Ads, or your web server.');

                var activeWs = document.querySelector('.workspace.active-workspace');
                var cvs = activeWs ? activeWs.querySelector('canvas') : null;
                if (cvs) {
                    try {
                        var png = cvs.toDataURL('image/png').split(',')[1];
                        if (png) zip.file('backup-fallback.png', png, { base64: true });
                    } catch (e) {}
                }

                return zip.generateAsync({ type: 'blob' }).then(function (blob) {
                    U().safeDownloadBlob(blob, 'ad-genius-campaign-' + (window.activeTab || 'bundle') + '.zip');
                    U().showToast(fr ? '📦 Pack Campagne ZIP téléchargé !' : '📦 Campaign Bundle ZIP downloaded!', 'success');
                    modal.remove();
                });
            });
        };

        modal.querySelector('#btn-dl-multilang-zip').onclick = function () {
            if (typeof JSZip === 'undefined') {
                U().showToast(fr ? 'JSZip indisponible.' : 'JSZip not loaded.', 'error');
                return;
            }
            var tr = readTracking();
            var locales = [
                { code: 'en', cta: 'Claim Offer Now', badge: 'LIMITED OFFER' },
                { code: 'fr', cta: 'Profiter de l\'Offre', badge: 'OFFRE LIMITÉE' },
                { code: 'es', cta: 'Reclamar Oferta', badge: 'OFERTA LIMITADA' },
                { code: 'de', cta: 'Angebot Sichern', badge: 'LIMITIERTES ANGEBOT' },
                { code: 'ro', cta: 'Revendică Oferta', badge: 'OFERTĂ LIMITATĂ' }
            ];
            captureActiveStudioHTMLAsync(tr.utm, tr.ga, tr.fb).then(function (baseHtml) {
                var zip = new JSZip();
                locales.forEach(function (loc) {
                    var localized = baseHtml
                        .replace(/<html lang="[^"]*"/i, '<html lang="' + loc.code + '"')
                        .replace(/Claim Offer|Profiter de l'Offre/gi, loc.cta);
                    zip.file('ad-' + loc.code + '.html', localized);
                });
                return zip.generateAsync({ type: 'blob' }).then(function (blob) {
                    U().safeDownloadBlob(blob, 'ad-genius-multilang-5x.zip');
                    U().showToast(fr ? '🌍 Pack 5 langues exporté !' : '🌍 5-Language Bulk ZIP exported!', 'success');
                    modal.remove();
                });
            });
        };
    }

    /* ================================================================
       6. PRESET VAULT + #cfg= SHAREABLE URL STATE
       ================================================================ */
    function snapshotActiveWorkspace() {
        var activeWs = document.querySelector('.workspace.active-workspace');
        if (!activeWs || !window.activeTab) return null;
        var fields = {};
        activeWs.querySelectorAll('input[id], select[id], textarea[id]').forEach(function (el) {
            if (el.type === 'file' || el.readOnly) return;
            fields[el.id] = el.type === 'checkbox' ? el.checked : el.value;
        });
        return { studio: window.activeTab, ts: Date.now(), fields: fields };
    }

    function restoreWorkspaceSnapshot(snap) {
        if (!snap || !snap.studio) return;
        window.activateWorkspace(snap.studio);
        setTimeout(function () {
            var fields = snap.fields || {};
            Object.keys(fields).forEach(function (id) {
                var el = document.getElementById(id);
                if (!el || el.type === 'file') return;
                if (el.type === 'checkbox') el.checked = !!fields[id];
                else el.value = fields[id];
                el.dispatchEvent(new Event('input', { bubbles: true }));
                el.dispatchEvent(new Event('change', { bubbles: true }));
            });
            updateContrastBadge();
            if (U().showToast) U().showToast(isFr() ? '💾 Projet restauré !' : '💾 Campaign preset restored!', 'success');
        }, 320);
    }

    function openVaultModal() {
        var fr = isFr();
        var items = loadJSON(STORAGE_VAULT, []);
        var canSave = !!window.activeTab;

        var listHtml = items.length ? items.map(function (it, idx) {
            return '<div class="vault-row">' +
                '<div><strong>' + esc(it.name) + '</strong><small>' + esc(it.studio) + ' · ' + new Date(it.ts).toLocaleDateString() + '</small></div>' +
                '<div style="display:flex;gap:6px;">' +
                '<button type="button" class="gs-btn-mini" data-vload="' + idx + '">' + (fr ? 'Ouvrir' : 'Load') + '</button>' +
                '<button type="button" class="gs-btn-mini gs-btn-danger" data-vdel="' + idx + '">✕</button>' +
                '</div></div>';
        }).join('') : '<p style="color:#94a3b8;font-size:13px;text-align:center;padding:18px 0;">' + (fr ? 'Aucune campagne enregistrée. Ouvrez un studio puis sauvegardez.' : 'No saved campaigns yet. Open any studio to save presets.') + '</p>';

        var html =
            (canSave ? (
                '<div style="display:flex;gap:8px;margin-bottom:14px;">' +
                '<input id="vault-name" type="text" placeholder="' + (fr ? 'Nom de la campagne (ex: Promo Été)' : 'Campaign name (e.g. Summer Launch)') + '" style="flex:1;">' +
                '<button type="button" id="vault-save-btn" class="gs-btn-pri">💾 ' + (fr ? 'Sauvegarder' : 'Save Current') + '</button>' +
                '</div>' +
                '<button type="button" id="vault-share-url" class="gs-btn-sec" style="width:100%;margin-bottom:16px;">🔗 ' + (fr ? 'Copier le lien partageable #cfg=' : 'Copy Shareable #cfg= Link') + '</button>'
            ) : '') +
            '<div class="vault-list">' + listHtml + '</div>';

        var modal = openSuiteModal('💾 ' + (fr ? 'Coffre de Campagnes & Partage #cfg=' : 'Campaign Vault & #cfg= Share Link'), html);

        var saveBtn = modal.querySelector('#vault-save-btn');
        if (saveBtn) {
            saveBtn.onclick = function () {
                var snap = snapshotActiveWorkspace();
                if (!snap) return;
                snap.name = modal.querySelector('#vault-name').value.trim() || (snap.studio + ' #' + (items.length + 1));
                items.unshift(snap);
                saveJSON(STORAGE_VAULT, items.slice(0, 30));
                modal.remove();
                if (U().showToast) U().showToast(fr ? '💾 Campagne enregistrée dans le coffre !' : '💾 Saved to Campaign Vault!', 'success');
            };
        }

        var shareBtn = modal.querySelector('#vault-share-url');
        if (shareBtn) {
            shareBtn.onclick = function () {
                var snap = snapshotActiveWorkspace();
                if (!snap) return;
                try {
                    var encoded = btoa(unescape(encodeURIComponent(JSON.stringify(snap))));
                    var shareUrl = window.location.origin + window.location.pathname + '#cfg=' + encoded;
                    U().copyText(shareUrl).then(function () {
                        U().showToast(fr ? '🔗 Lien #cfg= copié dans le presse-papiers !' : '🔗 Shareable #cfg= link copied!', 'success');
                    });
                } catch (e) {
                    U().showToast(fr ? 'Configuration trop lourde pour URL.' : 'Config too large for URL hash.', 'warn');
                }
            };
        }

        modal.querySelectorAll('[data-vload]').forEach(function (b) {
            b.onclick = function () {
                var it = items[parseInt(b.getAttribute('data-vload'), 10)];
                modal.remove();
                restoreWorkspaceSnapshot(it);
            };
        });
        modal.querySelectorAll('[data-vdel]').forEach(function (b) {
            b.onclick = function () {
                items.splice(parseInt(b.getAttribute('data-vdel'), 10), 1);
                saveJSON(STORAGE_VAULT, items);
                modal.remove();
                openVaultModal();
            };
        });
    }

    function checkHashConfigOnLoad() {
        var h = window.location.hash || '';
        if (h.indexOf('#cfg=') === 0) {
            try {
                var raw = h.slice(5);
                var snap = JSON.parse(decodeURIComponent(escape(atob(raw))));
                if (snap && snap.studio) {
                    setTimeout(function () { restoreWorkspaceSnapshot(snap); }, 450);
                }
            } catch (e) {}
        }
    }

    /* ================================================================
       7. UNIVERSAL STUDIO PRO BAR (SAFE-ZONES, MOBILE SWITCHER,
          WEBM 60FPS RECORDER, WCAG CONTRAST, BUNDLE, ROI)
       ================================================================ */
    function ensureStudioProBar() {
        var bar = document.getElementById('studio-pro-bar');
        if (!bar) {
            bar = document.createElement('div');
            bar.id = 'studio-pro-bar';
            bar.className = 'studio-pro-bar';
            bar.style.display = 'none';
            var appContainer = document.querySelector('.app-container');
            if (appContainer) appContainer.insertBefore(bar, appContainer.firstChild);
        }
        renderStudioProBar(bar);
        return bar;
    }

    function renderStudioProBar(bar) {
        var fr = isFr();
        var isCore = window.activeTab === 'core-ad-genius';
        bar.innerHTML =
            '<div class="spb-group spb-mobile-toggle" style="' + (isCore ? 'display:none;' : '') + '">' +
            '<button type="button" class="spb-mob-btn active" data-mob-view="preview">👁️ ' + (fr ? 'Aperçu' : 'Preview') + '</button>' +
            '<button type="button" class="spb-mob-btn" data-mob-view="controls">⚙️ ' + (fr ? 'Contrôles' : 'Controls') + '</button>' +
            '</div>' +
            '<div class="spb-group">' +
            '<select id="spb-frame-select" class="spb-select" title="IAB & Social Format">' +
            '<option value="free">📐 ' + (fr ? 'Format Libre' : 'Free Canvas') + '</option>' +
            '<option value="300x250">Display 300×250</option>' +
            '<option value="728x90">Leaderboard 728×90</option>' +
            '<option value="160x600">Skyscraper 160×600</option>' +
            '<option value="reels">Reels / TikTok 9:16</option>' +
            '<option value="square">Feed Social 1:1</option>' +
            '<option value="iphone">📱 iPhone Story Frame</option>' +
            '<option value="billboard">🏙️ Metro Billboard</option>' +
            '</select>' +
            '<button type="button" id="spb-safezone-btn" class="spb-btn" title="Safe-Zone Guides">🎯 ' + (fr ? 'Zones Sûres' : 'Safe Zones') + '</button>' +
            '<span id="spb-wcag-pill" class="spb-wcag-pill" title="WCAG 2.1 Readability Contrast">♿ --</span>' +
            '</div>' +
            '<div class="spb-group">' +
            '<button type="button" id="spb-edit-ide-btn" class="spb-btn" style="background:linear-gradient(135deg,#8b5cf6,#06b6d4);color:#fff;border:none;font-weight:800;">💻 ' + (fr ? 'Éditer le Code (IDE)' : 'Edit Code in IDE') + '</button>' +
            '<button type="button" id="spb-apply-brand" class="spb-btn">🎨 ' + (fr ? 'Appliquer Brand' : 'Apply Brand') + '</button>' +
            '<button type="button" id="spb-roi-btn" class="spb-btn">📈 ROI</button>' +
            '<button type="button" id="spb-webm-btn" class="spb-btn spb-pro" data-pro-export="1">🎬 ' + (fr ? 'Vidéo 60fps' : '60fps WebM') + '</button>' +
            '<button type="button" id="spb-bundle-btn" class="spb-btn spb-pro" data-pro-export="1">📦 ' + (fr ? 'Pack ZIP + UTM' : 'Bundle ZIP + UTM') + '</button>' +
            '</div>';

        // Mobile Preview/Controls switcher for all 22 modules
        bar.querySelectorAll('.spb-mob-btn').forEach(function (b) {
            b.onclick = function () {
                var mode = b.getAttribute('data-mob-view');
                bar.querySelectorAll('.spb-mob-btn').forEach(function (x) { x.classList.toggle('active', x === b); });
                var ws = document.querySelector('.workspace.active-workspace');
                if (ws) ws.setAttribute('data-studio-mobile', mode);
                setTimeout(function () { window.dispatchEvent(new Event('resize')); }, 80);
            };
        });

        // IAB / Device Frame switcher
        var frameSel = bar.querySelector('#spb-frame-select');
        frameSel.onchange = function () { applyPreviewFrame(frameSel.value); };

        // Safe-Zone overlay toggle
        var szBtn = bar.querySelector('#spb-safezone-btn');
        szBtn.onclick = function () {
            var activeWs = document.querySelector('.workspace.active-workspace');
            if (!activeWs) return;
            var center = activeWs.querySelector('.center-panel, .preview-area');
            if (!center) return;
            var ov = center.querySelector('.iab-safezone-overlay');
            if (ov) {
                ov.remove();
                szBtn.classList.remove('active');
            } else {
                ov = document.createElement('div');
                ov.className = 'iab-safezone-overlay';
                ov.innerHTML =
                    '<div class="sz-top"><span>' + (fr ? 'Zone UI Haute (Reels/TikTok Header)' : 'Top UI Safe Margin (Reels/TikTok)') + '</span></div>' +
                    '<div class="sz-safe-box"><span>' + (fr ? 'ZONE SÛRE CTA / TEXTE' : 'TEXT & CTA SAFE ZONE') + '</span></div>' +
                    '<div class="sz-right"><span>❤️ 💬 ↗️</span></div>' +
                    '<div class="sz-bottom"><span>' + (fr ? 'Zone Légende & Bouton Sponsorisé' : 'Caption & Sponsored CTA Margin') + '</span></div>';
                center.style.position = 'relative';
                center.appendChild(ov);
                szBtn.classList.add('active');
            }
        };

        var editIdeBtn = bar.querySelector('#spb-edit-ide-btn');
        if (editIdeBtn) {
            editIdeBtn.onclick = function () {
                var origLabel = editIdeBtn.textContent;
                editIdeBtn.disabled = true;
                editIdeBtn.textContent = fr ? '⏳ Préparation...' : '⏳ Capturing HTML...';
                captureActiveStudioHTMLAsync('', '', '', window.lang || 'en').then(function (htmlSnap) {
                    editIdeBtn.disabled = false;
                    editIdeBtn.textContent = origLabel;
                    if (!htmlSnap) {
                        if (U().showToast) U().showToast(fr ? 'Générez d’abord un aperçu dans ce studio.' : 'Configure the studio first before sending to IDE.', 'warn');
                        return;
                    }
                    try {
                        localStorage.setItem('ia_forge_handoff', JSON.stringify({
                            title: 'Ad-Genius — ' + (window.activeTab || 'Ad'),
                            html: htmlSnap,
                            css: '',
                            js: '',
                            combinedHtml: htmlSnap,
                            ts: Date.now()
                        }));
                    } catch (e) {}
                    window.location.href = '/ia-architecte-app/index.html?from=forge&lang=' + (fr ? 'fr' : 'en');
                });
            };
        }
        bar.querySelector('#spb-apply-brand').onclick = function () { applyBrandKitToActiveStudio(); };
        bar.querySelector('#spb-roi-btn').onclick = openROICalculatorModal;
        bar.querySelector('#spb-bundle-btn').onclick = openBundleExportModal;

        // Universal 60fps WebM Capture (Pro)
        var webmBtn = bar.querySelector('#spb-webm-btn');
        webmBtn.onclick = function () {
            if (typeof window.requirePremium === 'function' && !window.checkIsPremium()) {
                window.showPremiumModal();
                return;
            }
            var activeWs = document.querySelector('.workspace.active-workspace');
            var canvas = activeWs ? activeWs.querySelector('canvas') : null;
            if (!canvas) {
                U().showToast(fr ? 'Ce studio n\'utilise pas de canvas animé. Utilisez Pack ZIP ou PNG !' : 'No live <canvas> detected in this studio — use Bundle ZIP or HTML export!', 'warn');
                return;
            }
            var origText = webmBtn.textContent;
            webmBtn.disabled = true;
            U().recordCanvasWebM(canvas, 5000, 'ad-genius-' + (window.activeTab || 'studio') + '-60fps.webm', function (sec) {
                webmBtn.textContent = '🔴 REC ' + sec + 's';
            }).finally(function () {
                webmBtn.disabled = false;
                webmBtn.textContent = origText;
            });
        };

        updateContrastBadge();
    }

    function applyPreviewFrame(mode) {
        var activeWs = document.querySelector('.workspace.active-workspace');
        if (!activeWs) return;
        var center = activeWs.querySelector('.center-panel, .iframe-container');
        if (!center) return;
        center.classList.remove('frame-300x250', 'frame-728x90', 'frame-160x600', 'frame-reels', 'frame-square', 'frame-iphone', 'frame-billboard');
        if (mode && mode !== 'free') {
            center.classList.add('frame-' + mode);
        }
        setTimeout(function () { window.dispatchEvent(new Event('resize')); }, 80);
    }

    function updateContrastBadge() {
        var pill = document.getElementById('spb-wcag-pill');
        var activeWs = document.querySelector('.workspace.active-workspace');
        if (!pill || !activeWs || !U().formatContrastBadge) return;
        var colors = Array.from(activeWs.querySelectorAll('input[type="color"]')).map(function (c) { return c.value; });
        var bg = '#0f172a', fg = '#ffffff';
        if (colors.length >= 2) { bg = colors[0]; fg = colors[1]; }
        else if (colors.length === 1) { bg = '#0f172a'; fg = colors[0]; }
        var info = U().formatContrastBadge(bg, fg, window.lang);
        pill.textContent = info.text;
        pill.style.borderColor = info.color;
        pill.style.color = info.color;
    }

    /* ================================================================
       8. GENERIC GLASSMORPHIC MODAL HELPER
       ================================================================ */
    function openSuiteModal(title, bodyHtml) {
        var old = document.getElementById('genius-suite-modal');
        if (old) old.remove();
        var overlay = document.createElement('div');
        overlay.id = 'genius-suite-modal';
        overlay.className = 'gs-modal-overlay';
        overlay.innerHTML =
            '<div class="gs-modal-card">' +
            '<div class="gs-modal-head"><h3>' + title + '</h3><button type="button" class="gs-modal-close" aria-label="Close">✕</button></div>' +
            '<div class="gs-modal-body">' + bodyHtml + '</div>' +
            '</div>';
        document.body.appendChild(overlay);
        overlay.querySelector('.gs-modal-close').onclick = function () { overlay.remove(); };
        overlay.onclick = function (e) { if (e.target === overlay) overlay.remove(); };
        return overlay;
    }

    /* ================================================================
       9. HOOK INTO WORKSPACE ACTIVATION, DASHBOARD RETURN & I18N
       ================================================================ */
    function installSuiteHooks() {
        var origActivate = window.activateWorkspace;
        if (typeof origActivate === 'function') {
            window.activateWorkspace = function (id) {
                var tb = document.getElementById('dashboard-toolbar');
                if (tb) tb.style.display = 'none';
                recordRecentStudio(id);
                origActivate.apply(this, arguments);

                var bar = ensureStudioProBar();
                bar.style.display = 'flex';
                var ws = document.querySelector('.workspace.active-workspace');
                if (ws && !ws.getAttribute('data-studio-mobile')) {
                    ws.setAttribute('data-studio-mobile', 'preview');
                }
                setTimeout(function () {
                    if (ws && U().translateStudioTree) U().translateStudioTree(ws, window.lang);
                    updateContrastBadge();
                }, 180);
            };
        }

        var origBack = window.goBackToDashboard;
        if (typeof origBack === 'function') {
            window.goBackToDashboard = function () {
                origBack.apply(this, arguments);
                var tb = document.getElementById('dashboard-toolbar');
                if (tb) tb.style.display = 'flex';
                var bar = document.getElementById('studio-pro-bar');
                if (bar) bar.style.display = 'none';
                if (typeof window._refreshDashboardFilters === 'function') window._refreshDashboardFilters();
            };
        }

        // Update contrast pill live when user edits any color picker
        document.addEventListener('input', function (e) {
            if (e.target && e.target.type === 'color') updateContrastBadge();
        });

        // Re-translate active studio & Pro Bar when language toggles
        document.querySelectorAll('.lang-btn').forEach(function (btn) {
            btn.addEventListener('click', function () {
                setTimeout(function () {
                    var bar = document.getElementById('studio-pro-bar');
                    if (bar && bar.style.display !== 'none') renderStudioProBar(bar);
                    var ws = document.querySelector('.workspace.active-workspace');
                    if (ws && U().translateStudioTree) U().translateStudioTree(ws, window.lang);
                }, 140);
            });
        });

        // Navbar Suite buttons
        var bKit = document.getElementById('btn-open-brand-kit');
        if (bKit) bKit.addEventListener('click', openBrandKitModal);
        var bAi = document.getElementById('btn-open-ai-director');
        if (bAi) bAi.addEventListener('click', openAIDirectorModal);
        var bVault = document.getElementById('btn-open-vault');
        if (bVault) bVault.addEventListener('click', openVaultModal);
    }

    document.addEventListener('DOMContentLoaded', function () {
        initDashboardFilters();
        installSuiteHooks();
        checkHashConfigOnLoad();
    });
})();
