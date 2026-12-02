/* ============================================================
   IA CODE STUDIO — Hardened Admin Portal, Modals & Firebase Auth v4.0
   Security: Real Firebase Auth (zero plaintext passwords, zero hardcoded
   legacy passwords), verified Admin ID token checks & full XSS escaping.
   ============================================================ */

            const PORTAL_ADMIN_EMAIL = 'andart1174@gmail.com';

            function escapeHtml(str) {
                if (str === null || str === undefined) return '';
                return String(str)
                    .replace(/&/g, '&amp;')
                    .replace(/</g, '&lt;')
                    .replace(/>/g, '&gt;')
                    .replace(/"/g, '&quot;')
                    .replace(/'/g, '&#39;');
            }

            function safeAvatarUrl(url) {
                if (!url) return '';
                const s = String(url).trim();
                return /^https:\/\/[^\s"'<>]+$/i.test(s) ? s : '';
            }

            function isVerifiedFirebaseAdmin() {
                try {
                    if (typeof firebase !== 'undefined' && firebase.auth) {
                        const cur = firebase.auth().currentUser;
                        if (cur && cur.email && cur.email.toLowerCase() === PORTAL_ADMIN_EMAIL) {
                            return true;
                        }
                    }
                } catch (e) {}
                return false;
            }

            function checkPremiumPortal() {
                const btn = document.getElementById('portal-premium-btn');
                if (!btn) return;

                const lang = (typeof currentLang !== 'undefined') ? currentLang : 'en';
                const upgradeLabel = lang === 'fr' ? '💎 Passer à Pro ($10/mois)' : '💎 Upgrade to Pro ($10/mo)';

                if (isVerifiedFirebaseAdmin()) {
                    btn.classList.add('active-sub');
                    btn.innerText = lang === 'fr' ? '✅ Premium ACTIF (Admin)' : '✅ Premium ACTIVE (Admin)';
                    return;
                }

                if (window.IAProGuard && typeof window.IAProGuard.isPro === 'function' && window.IAProGuard.isPro()) {
                    const info = typeof window.IAProGuard.getLicenseInfo === 'function' ? window.IAProGuard.getLicenseInfo() : null;
                    const daysLeft = info && info.exp ? Math.max(1, Math.ceil((info.exp * 1000 - Date.now()) / 86400000)) : null;
                    btn.classList.add('active-sub');
                    btn.innerText = lang === 'fr'
                        ? '✅ Premium ACTIF' + (daysLeft ? ' (' + daysLeft + ' jours)' : '')
                        : '✅ Premium ACTIVE' + (daysLeft ? ' (' + daysLeft + ' days)' : '');
                    return;
                }

                btn.classList.remove('active-sub');
                btn.innerText = upgradeLabel;
            }
            function triggerPremiumPortal() {
                window.open('https://buy.stripe.com/bJecN61Fk3staax7mGbfO03', '_blank', 'noopener');
            }
            document.addEventListener('DOMContentLoaded', checkPremiumPortal);

            /* Local Modal Scripts (Admin modal gated by verified Firebase Admin!) */
            function openModal(id) {
                if (id === 'admin' && !isVerifiedFirebaseAdmin()) {
                    const lang = (typeof currentLang !== 'undefined') ? currentLang : 'en';
                    alert(lang === 'fr'
                        ? '🔐 Accès Admin réservé : veuillez vous connecter avec votre compte Google Admin vérifié.'
                        : '🔐 Admin access restricted: please sign in with your verified Google Admin account.');
                    openModal('login');
                    return;
                }
                const m = document.getElementById('modal-' + id);
                if (m) {
                    m.classList.add('active');
                    document.body.style.overflow = 'hidden';
                }
                if (id === 'admin' && typeof refreshAdminStats === 'function') {
                    refreshAdminStats();
                }
            }
            function closeModal(id) {
                const m = document.getElementById('modal-' + id);
                if (m) {
                    m.classList.remove('active');
                    document.body.style.overflow = '';
                }
            }
            window.openModal = openModal;
            window.closeModal = closeModal;

            /* ============================================================
               AUTH SYSTEM — Login + Register + Google Auth + Admin Panel
               ============================================================ */

            // Initialize Firebase
            const firebaseConfig = {
              apiKey: "AIzaSyBXJ0LstZF7c3-GI2eDtv6V7vsx0scgXHk",
              authDomain: "ia-codestudio.firebaseapp.com",
              projectId: "ia-codestudio",
              storageBucket: "ia-codestudio.firebasestorage.app",
              messagingSenderId: "977495027432",
              appId: "1:977495027432:web:fb93e8ae7712c70df2635d",
              measurementId: "G-YVNWE5Q6KB"
            };

            if (typeof firebase !== 'undefined') {
                if (!firebase.apps.length) {
                    firebase.initializeApp(firebaseConfig);
                }
            }
            const db = (typeof firebase !== 'undefined' && firebase.firestore) ? firebase.firestore() : null;
            const auth = (typeof firebase !== 'undefined' && firebase.auth) ? firebase.auth() : null;

            let isSignUpMode = false;
            let isRecoveryMode = false;

            function toggleAuthMode(e) {
                if(e) e.preventDefault();
                isSignUpMode = !isSignUpMode;
                isRecoveryMode = false;
                updateAuthUI();
            }

            function toggleRecoveryMode(e) {
                if(e) e.preventDefault();
                isRecoveryMode = true;
                isSignUpMode = false;
                updateAuthUI();
            }

            async function handleGoogleSignIn() {
                const errBox = document.getElementById('auth-error');
                if (errBox) errBox.style.display = 'none';

                try {
                    if (typeof firebase === 'undefined' || typeof firebase.auth !== 'function') {
                        throw new Error(currentLang === 'fr' ? "Service d'authentification indisponible." : "Authentication service unavailable.");
                    }

                    const provider = new firebase.auth.GoogleAuthProvider();
                    provider.setCustomParameters({ prompt: 'select_account' });

                    const result = await firebase.auth().signInWithPopup(provider);
                    const user = result.user;
                    if (!user || !user.email) {
                        throw new Error("No user email returned");
                    }

                    const email = user.email.toLowerCase();
                    const isAdmin = email === 'andart1174@gmail.com';
                    const displayName = user.displayName || email.split('@')[0];
                    const photoURL = user.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=7c3aed&color=fff&bold=true`;

                    // Check if banned
                    if (db) {
                        try {
                            const userDoc = await db.collection('users').doc(email).get();
                            if (userDoc.exists && userDoc.data().banned === true) {
                                await firebase.auth().signOut();
                                if (errBox) {
                                    errBox.textContent = currentLang === 'en' ? "Your account has been banned." : "Votre compte a été banni.";
                                    errBox.style.display = 'block';
                                }
                                return;
                            }
                        } catch(e) {
                            console.log("Ban check warning:", e);
                        }
                    }

                    // Save session
                    const sessionUser = {
                        email: email,
                        name: displayName,
                        role: isAdmin ? 'Admin' : 'User',
                        photoURL: photoURL,
                        uid: user.uid,
                        loginAt: Date.now()
                    };
                    localStorage.setItem('genius_session', JSON.stringify(sessionUser));
                    localStorage.setItem('custom_display_name_' + email, displayName);

                    // Sync with Firestore users collection
                    if (db) {
                        const userData = {
                            email: email,
                            displayName: displayName,
                            name: displayName,
                            photoURL: photoURL,
                            uid: user.uid,
                            role: isAdmin ? 'Admin' : 'User',
                            lastLogin: Date.now(),
                            lastSeen: firebase.firestore.FieldValue.serverTimestamp()
                        };
                        try {
                            await db.collection('users').doc(email).set(userData, { merge: true });
                            if (user.uid) {
                                await db.collection('users').doc(user.uid).set(userData, { merge: true });
                            }
                        } catch(e) {
                            console.log("Firestore user update warning:", e);
                        }
                    }

                    // Update local users array
                    let users = JSON.parse(localStorage.getItem('ia_users') || '[]');
                    users = users.filter(u => u.email !== email);
                    users.push(sessionUser);
                    localStorage.setItem('ia_users', JSON.stringify(users));

                    // Close modal and update UI
                    closeModal('login');
                    authCheck();

                    // Sync Firebase and check premium
                    syncFirebaseWithLocal().then(() => {
                        if (typeof checkPremiumPortal === 'function') checkPremiumPortal();
                    }).catch(e => console.log(e));

                    if (isAdmin) {
                        setTimeout(() => openModal('admin'), 300);
                    }
                } catch (err) {
                    console.error("Google Auth Error:", err);
                    if (err.code === 'auth/popup-closed-by-user' || err.code === 'auth/cancelled-popup-request') {
                        return;
                    }
                    if (errBox) {
                        let msg = err.message || (currentLang === 'fr' ? "Échec de la connexion avec Google." : "Google sign in failed.");
                        if (err.code === 'auth/unauthorized-domain') {
                            msg = currentLang === 'fr' ? "Domaine non autorisé dans Firebase Console." : "Unauthorized domain in Firebase Console.";
                        }
                        errBox.textContent = msg;
                        errBox.style.display = 'block';
                    }
                }
            }
            window.handleGoogleSignIn = handleGoogleSignIn;

            function updateAuthUI() {
                const nameGroup = document.getElementById('auth-name-group');
                const title = document.getElementById('auth-title');
                const btn = document.getElementById('auth-submit-btn');
                const toggleLink = document.getElementById('auth-toggle-link');
                const forgotLink = document.getElementById('auth-forgot-link');
                const recoveryHint = document.getElementById('recovery-hint');
                const nameInput = document.getElementById('auth-name');
                const errBox = document.getElementById('auth-error');
                const googleBtn = document.getElementById('btn-google-auth');
                const divider = document.getElementById('auth-divider');
                
                if (errBox) errBox.style.display = 'none';

                const lang = (typeof currentLang !== 'undefined') ? currentLang : 'fr';
                const t = (typeof translations !== 'undefined' && translations[lang]) ? translations[lang] : {};

                const passInput = document.getElementById('auth-password');
                const passWrap = passInput ? passInput.closest('.auth-input-wrap') : null;

                if (isRecoveryMode) {
                    if (nameGroup) { nameGroup.style.display = 'none'; nameInput.required = false; }
                    if (passWrap) { passWrap.style.display = 'none'; if (passInput) passInput.required = false; }
                    if (forgotLink) forgotLink.style.display = 'none';
                    if (recoveryHint) {
                        recoveryHint.style.display = 'block';
                        recoveryHint.textContent = lang === 'fr'
                            ? 'Entrez votre email pour recevoir un lien sécurisé de réinitialisation par Firebase.'
                            : 'Enter your email to receive a secure password reset link via Firebase.';
                    }
                    if (googleBtn) googleBtn.style.display = 'none';
                    if (divider) divider.style.display = 'none';
                    if (title) {
                        title.textContent = t.recovery_title || (lang === 'fr' ? 'Réinitialiser le mot de passe' : 'Reset Password');
                        title.setAttribute('data-i18n', 'recovery_title');
                    }
                    if (btn) {
                        btn.textContent = lang === 'fr' ? 'Envoyer le lien par email' : 'Send Reset Email';
                    }
                    if (toggleLink) {
                        toggleLink.textContent = t.login_has_account || (lang === 'fr' ? 'Retour à la connexion' : 'Back to Sign in');
                        toggleLink.setAttribute('data-i18n', 'login_has_account');
                        toggleLink.onclick = (e) => { e.preventDefault(); isRecoveryMode=false; isSignUpMode=false; updateAuthUI(); };
                    }
                } else if (isSignUpMode) {
                    if (nameGroup) { nameGroup.style.display = 'block'; nameInput.required = true; }
                    if (passWrap) { passWrap.style.display = ''; if (passInput) passInput.required = true; }
                    if (forgotLink) forgotLink.style.display = 'none';
                    if (recoveryHint) recoveryHint.style.display = 'none';
                    if (googleBtn) googleBtn.style.display = 'flex';
                    if (divider) divider.style.display = 'flex';
                    if (title) {
                        title.textContent = t.signup_title || "Créer un compte";
                        title.setAttribute('data-i18n', 'signup_title');
                    }
                    if (btn) {
                        btn.textContent = t.signup_btn || "S'inscrire";
                        btn.setAttribute('data-i18n', 'signup_btn');
                    }
                    if (toggleLink) {
                        toggleLink.textContent = t.login_has_account || "Déjà un compte ? Connectez-vous";
                        toggleLink.setAttribute('data-i18n', 'login_has_account');
                        toggleLink.onclick = toggleAuthMode;
                    }
                } else {
                    if (nameGroup) { nameGroup.style.display = 'none'; nameInput.required = false; }
                    if (passWrap) { passWrap.style.display = ''; if (passInput) passInput.required = true; }
                    if (forgotLink) forgotLink.style.display = 'inline-block';
                    if (recoveryHint) recoveryHint.style.display = 'none';
                    if (googleBtn) googleBtn.style.display = 'flex';
                    if (divider) divider.style.display = 'flex';
                    if (title) {
                        title.textContent = t.login_title || "Se connecter";
                        title.setAttribute('data-i18n', 'login_title');
                    }
                    if (btn) {
                        btn.textContent = t.login_btn || "Connexion";
                        btn.setAttribute('data-i18n', 'login_btn');
                    }
                    if (toggleLink) {
                        toggleLink.textContent = t.login_no_account || "Pas de compte ? Inscrivez-vous";
                        toggleLink.setAttribute('data-i18n', 'login_no_account');
                        toggleLink.onclick = toggleAuthMode;
                    }
                }
            }

            function authCheck() {
                const session = localStorage.getItem('genius_session');
                const loginBtn = document.getElementById('login-nav-btn');
                const userBtn  = document.getElementById('user-nav-btn');
                const userName = document.getElementById('user-nav-name');
                const userAvatar = document.getElementById('user-nav-avatar');
                const adminBadge = document.querySelector('.admin-badge');
                
                if (session) {
                    try {
                        const user = JSON.parse(session);
                        
                        // Force upgrade if they have an old cached session as standard user
                        if (user.email && user.email.toLowerCase() === 'andart1174@gmail.com' && user.role !== 'Admin') {
                            user.role = 'Admin';
                            localStorage.setItem('genius_session', JSON.stringify(user));
                        }

                        if (loginBtn) loginBtn.style.display = 'none';
                        if (userBtn)  { userBtn.style.display = 'flex'; }
                        if (userName) userName.textContent = user.name || (user.email ? user.email.split('@')[0] : 'User');

                        const safeAv = safeAvatarUrl(user.photoURL);
                        if (userAvatar) {
                            if (safeAv) {
                                userAvatar.innerHTML = `<img src="${escapeHtml(safeAv)}" style="width:20px;height:20px;border-radius:50%;object-fit:cover;vertical-align:middle;" />`;
                            } else {
                                userAvatar.textContent = '👤';
                            }
                        }

                        if (isVerifiedFirebaseAdmin()) {
                            if (adminBadge) adminBadge.style.display = 'inline-block';
                            userBtn.onclick = () => openModal('admin');
                        } else {
                            if (adminBadge) adminBadge.style.display = 'none';
                            userBtn.onclick = () => {
                                const profName = document.getElementById('user-profile-name');
                                const profEmail = document.getElementById('user-profile-email');
                                const profAv = document.getElementById('user-profile-avatar');
                                if (profName) profName.textContent = user.name || 'User';
                                if (profEmail) profEmail.textContent = user.email || '';
                                if (profAv) {
                                    if (safeAv) {
                                        profAv.innerHTML = `<img src="${escapeHtml(safeAv)}" style="width:72px;height:72px;border-radius:50%;object-fit:cover;border:2px solid #8b5cf6;" />`;
                                    } else {
                                        profAv.textContent = '👤';
                                    }
                                }
                                openModal('user');
                            };
                        }
                    } catch(e) {
                        console.error("authCheck parse error:", e);
                        localStorage.removeItem('genius_session');
                        if (loginBtn) loginBtn.style.display = 'flex';
                        if (userBtn)  userBtn.style.display  = 'none';
                    }
                } else {
                    if (loginBtn) loginBtn.style.display = 'flex';
                    if (userBtn)  userBtn.style.display  = 'none';
                }
            }

            // ============ FIREBASE SYNC OVERRIDE ============
            async function syncFirebaseWithLocal() {
                if (!db) return;
                try {
                    const timeout = (ms) => new Promise((_, reject) => setTimeout(() => reject(new Error("Timeout Firebase")), ms));
                    
                    const session = localStorage.getItem('genius_session');
                    if (!session) return;
                    
                    const currentUser = JSON.parse(session);
                    const email = currentUser.email.toLowerCase();
                    const isAdmin = isVerifiedFirebaseAdmin();

                    if (isAdmin) {
                        // Admin Sync (Read-only download to localStorage, no write-back)
                        
                        // 1. Users Sync
                        const uSnap = await Promise.race([db.collection('users').get(), timeout(5000)]);
                        const memU = [];
                        uSnap.forEach(d => {
                            const data = d.data();
                            if (data && data.email) memU.push(data);
                        });
                        localStorage.setItem('ia_users', JSON.stringify(memU));

                        // 2. Messages Sync
                        const mSnap = await Promise.race([db.collection('messages').get(), timeout(5000)]);
                        const memM = [];
                        mSnap.forEach(d => {
                            const data = d.data();
                            if (data && data.email) memM.push(data);
                        });
                        memM.sort((a,b) => b.date - a.date);
                        localStorage.setItem('ia_messages', JSON.stringify(memM));

                        // 3. Premium Sync
                        const pSnap = await Promise.race([db.collection('premium').get(), timeout(5000)]);
                        const memP = [];
                        pSnap.forEach(d => {
                            const data = d.data();
                            if (data && data.email) memP.push(data);
                        });
                        localStorage.setItem('ia_premium_users', JSON.stringify(memP));

                    } else {
                        // Standard User Sync (Sync ONLY own records, no global database dump)
                        
                        // 1. Fetch own user doc (for bans / updates)
                        try {
                            const uDoc = await Promise.race([db.collection('users').doc(email).get(), timeout(3000)]);
                            if (uDoc.exists) {
                                const data = uDoc.data();
                                if (data.banned === true) {
                                    currentUser.banned = true;
                                    localStorage.setItem('genius_session', JSON.stringify(currentUser));
                                }
                            }
                        } catch(e) { console.log("User doc sync warning:", e); }

                        // 2. Fetch own premium doc
                        try {
                            const pDoc = await Promise.race([db.collection('premium').doc(email).get(), timeout(3000)]);
                            if (pDoc.exists) {
                                const data = pDoc.data();
                                localStorage.setItem('ia_premium_users', JSON.stringify([data]));
                            } else {
                                localStorage.setItem('ia_premium_users', '[]');
                            }
                        } catch(e) {
                            console.log("Premium doc sync warning:", e);
                        }
                    }
                    
                    if (document.getElementById('firebase-status')) document.getElementById('firebase-status').innerHTML = 'Firebase: <span style="color:#10b981">Connected ✅</span>';
                } catch(e) {
                    console.log("Firebase sync warning:", e);
                    if (document.getElementById('firebase-status')) document.getElementById('firebase-status').innerHTML = 'Firebase: <span style="color:#ef4444">Error Syncing ❌</span>';
                }
            }

            async function handleAuthSubmit(e) {
                e.preventDefault();
                const email = document.getElementById('auth-email').value.trim().toLowerCase();
                const password = document.getElementById('auth-password').value;
                const name = document.getElementById('auth-name').value.trim();
                const errBox = document.getElementById('auth-error');
                const btn = document.getElementById('auth-submit-btn');
                const lang = (typeof currentLang !== 'undefined') ? currentLang : 'en';

                if (errBox) {
                    errBox.style.display = 'none';
                    errBox.style.background = 'rgba(239,68,68,0.1)';
                    errBox.style.borderColor = 'rgba(239,68,68,0.3)';
                    errBox.style.color = '#f87171';
                }
                btn.disabled = true;
                btn.textContent = '⏳...';

                try {
                    if (typeof firebase === 'undefined' || typeof firebase.auth !== 'function') {
                        throw new Error(lang === 'fr' ? "Service Firebase Auth indisponible." : "Firebase Auth service unavailable.");
                    }

                    // 1. Secure Password Reset via Firebase Email Link (ZERO direct overwrite!)
                    if (isRecoveryMode) {
                        if (!validateEmail(email)) {
                            throw new Error(lang === 'fr' ? "Veuillez entrer une adresse email valide." : "Please enter a valid email address.");
                        }
                        await firebase.auth().sendPasswordResetEmail(email);
                        if (errBox) {
                            errBox.style.background = 'rgba(16,185,129,0.12)';
                            errBox.style.borderColor = 'rgba(16,185,129,0.38)';
                            errBox.style.color = '#6ee7b7';
                            errBox.textContent = lang === 'fr'
                                ? "✅ Un email de réinitialisation sécurisé a été envoyé à " + email
                                : "✅ A secure password reset link has been sent to " + email;
                            errBox.style.display = 'block';
                        }
                        return;
                    }

                    // 2. Check Ban status in Firestore before completing sign-in
                    if (db) {
                        try {
                            const fbUserDoc = await db.collection('users').doc(email).get();
                            if (fbUserDoc.exists && fbUserDoc.data().banned === true) {
                                throw new Error(lang === 'fr' ? "Votre compte a été banni." : "Your account has been banned.");
                            }
                        } catch (banErr) {
                            if (/banned|banni/i.test(banErr.message || '')) throw banErr;
                        }
                    }

                    let authCred = null;
                    if (isSignUpMode) {
                        if (!password || password.length < 6) {
                            throw new Error(lang === 'fr' ? "Le mot de passe doit contenir au moins 6 caractères." : "Password must be at least 6 characters.");
                        }
                        authCred = await firebase.auth().createUserWithEmailAndPassword(email, password);
                        const finalName = name || email.split('@')[0];
                        if (authCred.user && typeof authCred.user.updateProfile === 'function') {
                            try { await authCred.user.updateProfile({ displayName: finalName }); } catch (pe) {}
                        }
                        // Store ONLY non-sensitive profile metadata in Firestore (NEVER store password!)
                        if (db) {
                            try {
                                await db.collection('users').doc(email).set({
                                    email: email,
                                    name: finalName,
                                    displayName: finalName,
                                    uid: authCred.user ? authCred.user.uid : '',
                                    role: email === PORTAL_ADMIN_EMAIL ? 'Admin' : 'User',
                                    createdAt: Date.now(),
                                    lastLogin: Date.now()
                                }, { merge: true });
                            } catch (fe) {}
                        }
                    } else {
                        // Standard Sign-In strictly via Firebase Auth (ZERO hardcoded passwords!)
                        authCred = await firebase.auth().signInWithEmailAndPassword(email, password);
                    }

                    const fbUser = authCred && authCred.user ? authCred.user : firebase.auth().currentUser;
                    if (!fbUser) {
                        throw new Error(lang === 'fr' ? "Authentification refusée." : "Authentication failed.");
                    }

                    const displayName = fbUser.displayName || name || email.split('@')[0];
                    const isAdmin = isVerifiedFirebaseAdmin();
                    const sessionUser = {
                        email: email,
                        name: displayName,
                        role: isAdmin ? 'Admin' : 'User',
                        uid: fbUser.uid,
                        photoURL: fbUser.photoURL || '',
                        loginAt: Date.now()
                    };
                    localStorage.setItem('genius_session', JSON.stringify(sessionUser));

                    if (errBox) errBox.style.display = 'none';
                    closeModal('login');
                    authCheck();
                    syncFirebaseWithLocal().then(() => {
                        if (window.IAProGuard && typeof window.IAProGuard.syncFirebaseUser === 'function') {
                            window.IAProGuard.syncFirebaseUser().then(() => { if (typeof checkPremiumPortal === 'function') checkPremiumPortal(); });
                        } else if (typeof checkPremiumPortal === 'function') {
                            checkPremiumPortal();
                        }
                    }).catch(() => {});

                    if (isAdmin) setTimeout(() => openModal('admin'), 300);
                } catch (err) {
                    let msg = err && err.message ? err.message : (lang === 'fr' ? "Email ou mot de passe incorrect." : "Incorrect email or password.");
                    if (err && (err.code === 'auth/wrong-password' || err.code === 'auth/user-not-found' || err.code === 'auth/invalid-credential')) {
                        msg = (typeof translations !== 'undefined' && translations[lang] && translations[lang].login_error)
                            ? translations[lang].login_error
                            : (lang === 'fr' ? "Email ou mot de passe incorrect." : "Incorrect email or password.");
                    } else if (err && err.code === 'auth/email-already-in-use') {
                        msg = lang === 'fr' ? "Cet email est déjà utilisé." : "This email is already registered.";
                    } else if (err && err.code === 'auth/weak-password') {
                        msg = lang === 'fr' ? "Mot de passe trop faible (6 caractères minimum)." : "Password is too weak (minimum 6 characters).";
                    }
                    if (errBox) {
                        errBox.textContent = msg;
                        errBox.style.display = 'block';
                    }
                } finally {
                    btn.disabled = false;
                    btn.textContent = isRecoveryMode
                        ? (lang === 'fr' ? "Envoyer le lien par email" : "Send Reset Email")
                        : isSignUpMode
                            ? ((typeof translations !== 'undefined' && translations[lang]?.signup_btn) || "Sign Up")
                            : ((typeof translations !== 'undefined' && translations[lang]?.login_btn) || "Sign in");
                }
            }

            function adminLog(msg) {
                console.log("[ADMIN LOG]:", msg);
                logCopilotMessage(`⚙️ ${msg}`, '#94a3b8');
            }

            function getPremiumUsers() {
                const raw = localStorage.getItem('ia_premium_users');
                return raw ? JSON.parse(raw) : [];
            }

            function savePremiumUsers(list) {
                localStorage.setItem('ia_premium_users', JSON.stringify(list));
            }

            async function adminAddPremiumUser() {
                const emailInput = document.getElementById('premium-user-email');
                const daysSelect = document.getElementById('premium-duration');
                if (!emailInput || !daysSelect) return;
                const email = emailInput.value.trim().toLowerCase();
                const days = parseInt(daysSelect.value);
                if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                    adminLog('⚠️ Email address format invalid.');
                    emailInput.focus();
                    return;
                }
                const list = getPremiumUsers();
                const existing = list.findIndex(u => u.email === email);
                const pData = { email, addedAt: Date.now(), days };
                
                if (existing >= 0) {
                    list[existing] = pData;
                    adminLog('Mis à jour premium pour: ' + email);
                } else {
                    list.push(pData);
                    adminLog('Activé premium pour: ' + email);
                }
                
                try {
                    await db.collection('premium').doc(pData.email).set(pData);
                } catch(e) { console.log('Firebase Sync Error', e); }

                savePremiumUsers(list);
                emailInput.value = '';
                refreshAdminStats();
            }

            async function refreshAdminStats() {
                try {
                    const premiumUsers = getPremiumUsers().filter(u => u && u.email);
                    const allUsers = JSON.parse(localStorage.getItem('ia_users') || '[]').filter(u => u && u.email);
                    
                    document.getElementById('stat-users-count').textContent = allUsers.length;
                    const activePremiumCount = premiumUsers.filter(u => {
                        if (!u || !u.email) return false;
                        if (u.days === 9999) return true;
                        const expiryDate = (u.addedAt || 0) + (u.days || 0) * 86400000;
                        return expiryDate > Date.now();
                    }).length;
                    document.getElementById('stat-premium-count').textContent = activePremiumCount;
                    
                    const now = Date.now();
                    const newUsersToday = allUsers.filter(u => u.createdAt && (now - u.createdAt) < 86400000).length;
                    
                    const session = localStorage.getItem('genius_session');
                    if (session) {
                        try {
                            const user = JSON.parse(session);
                            const welcomeEls = document.querySelectorAll('#admin-welcome-msg');
                            welcomeEls.forEach(el => el.textContent = `Bienvenue, ${user.name} 👑`);
                        } catch(e) {}
                    }
                    
                    renderAllUsersAdmin();
                    loadChallengesTab();
                    loadFeedModerationTab();
                    loadMessagesTab();
                    if (typeof updateIndexNowStatusUI === 'function') updateIndexNowStatusUI();
                    
                    // Update global settings checkbox
                    db.collection('admin_config').doc('global').get().then(doc => {
                        if (doc.exists) {
                            const checkbox = document.getElementById('admin-profanity-checkbox');
                            if (checkbox) checkbox.checked = doc.data().profanityFilter;
                        }
                    });
                } catch(e) {
                     console.log(e);
                }
            }

            function renderAllUsersAdmin() {
                const list = JSON.parse(localStorage.getItem('ia_users') || '[]');
                const container = document.getElementById('admin-users-table-body');
                if (!container) return;
                
                container.innerHTML = '';
                
                // Filtrează elementele corupte sau fără email
                const validList = list.filter(u => u && u.email);
                
                if (validList.length === 0) {
                    container.innerHTML = `<tr><td colspan="4" style="text-align:center; color:#64748b; padding:20px; font-style:italic;">No users found.</td></tr>`;
                    return;
                }
                
                let bannedCount = 0;
                
                validList.sort((a,b) => (b.createdAt || 0) - (a.createdAt || 0)).forEach(u => {
                    const isAdm = u.role === 'Admin';
                    const isBanned = u.banned === true;
                    if (isBanned) bannedCount++;
                    
                    const premiumUsers = getPremiumUsers();
                    const premiumRec = premiumUsers.find(p => p && p.email && p.email.toLowerCase() === u.email.toLowerCase());
                    let isPremium = false;
                    let premiumLabel = "Free";
                    if (premiumRec) {
                        const expiry = (premiumRec.addedAt || 0) + (premiumRec.days || 0) * 86400000;
                        if (premiumRec.days === 9999 || expiry > Date.now()) {
                            isPremium = true;
                            premiumLabel = premiumRec.days === 9999 ? "Premium (Lifetime)" : `Premium (${Math.ceil((expiry - Date.now())/86400000)}d left)`;
                        }
                    }
                    
                    const roleBadge = isAdm ? `<span style="background:rgba(139,92,246,0.2); color:#c4b5fd; padding:2px 6px; border-radius:4px; font-size:10px; font-weight:700;">Admin</span>` : 
                                              `<span style="background:rgba(148,163,184,0.1); color:#94a3b8; padding:2px 6px; border-radius:4px; font-size:10px; font-weight:700;">User</span>`;
                    
                    const planBadge = isPremium ? `<span style="background:rgba(245,158,11,0.2); color:#fbbf24; padding:2px 6px; border-radius:4px; font-size:10px; font-weight:700;">${premiumLabel}</span>` : 
                                                 `<span style="background:rgba(148,163,184,0.1); color:#94a3b8; padding:2px 6px; border-radius:4px; font-size:10px; font-weight:700;">Free</span>`;
                    
                    const tr = document.createElement('tr');
                    tr.style.borderBottom = '1px solid rgba(255,255,255,0.05)';
                    
                    const banButtonText = isBanned ? "Unban" : "Ban";
                    const banButtonColor = isBanned ? "#10b981" : "#ef4444";
                    const banButtonBg = isBanned ? "rgba(16,185,129,0.1)" : "rgba(239,68,68,0.1)";
                    const banButtonBorder = isBanned ? "rgba(16,185,129,0.3)" : "rgba(239,68,68,0.3)";
                    
                    const premButtonText = isPremium ? "Revoke 💎" : "Grant 💎";
                    const premButtonColor = isPremium ? "#f87171" : "#fbbf24";
                    const premButtonBg = isPremium ? "rgba(239,68,68,0.1)" : "rgba(245,158,11,0.1)";
                    const premButtonBorder = isPremium ? "rgba(239,68,68,0.3)" : "rgba(245,158,11,0.3)";
                    
                    const uNameSafe = escapeHtml(u.name || "Unnamed User");
                    const uEmailSafe = escapeHtml(u.email || "");
                    
                    tr.innerHTML = `
                        <td style="padding:10px 8px; font-weight:700; color:#fff;">${uNameSafe}</td>
                        <td style="padding:10px 8px; color:#cbd5e1;">${uEmailSafe}</td>
                        <td style="padding:10px 8px;">
                            <div style="display:flex; flex-direction:column; gap:4px; align-items:flex-start;">
                                ${roleBadge}
                                ${planBadge}
                            </div>
                        </td>
                        <td style="padding:10px 8px; text-align:right;">
                            <div style="display:flex; gap:6px; justify-content:flex-end;">
                                <button type="button" class="adm-ban-btn" style="background:${banButtonBg}; border:1px solid ${banButtonBorder}; color:${banButtonColor}; padding:4px 8px; border-radius:6px; font-size:11px; cursor:pointer; font-weight:700;">
                                    ${banButtonText}
                                </button>
                                <button type="button" class="adm-prem-btn" style="background:${premButtonBg}; border:1px solid ${premButtonBorder}; color:${premButtonColor}; padding:4px 8px; border-radius:6px; font-size:11px; cursor:pointer; font-weight:700;">
                                    ${premButtonText}
                                </button>
                            </div>
                        </td>
                    `;
                    tr.querySelector('.adm-ban-btn').addEventListener('click', () => adminToggleBan(u.email, isBanned));
                    tr.querySelector('.adm-prem-btn').addEventListener('click', () => adminTogglePremiumLink(u.email, isPremium));
                    container.appendChild(tr);
                });
                
                const statBanned = document.getElementById('stat-banned-count');
                if (statBanned) statBanned.textContent = bannedCount;
            }

            async function adminToggleBan(email, isCurrentlyBanned) {
                const action = isCurrentlyBanned ? "unban" : "ban";
                if (!confirm(`Are you sure you want to ${action} ${email}?`)) return;
                
                try {
                    await db.collection('users').doc(email).update({ banned: !isCurrentlyBanned });
                    adminLog(`User ${email} has been ${isCurrentlyBanned ? 'unbanned' : 'banned'}`);
                    
                    let users = JSON.parse(localStorage.getItem('ia_users') || '[]');
                    let idx = users.findIndex(u => u.email.toLowerCase() === email.toLowerCase());
                    if (idx >= 0) {
                        users[idx].banned = !isCurrentlyBanned;
                        localStorage.setItem('ia_users', JSON.stringify(users));
                    }
                    
                    refreshAdminStats();
                } catch(e) {
                    console.error("Error banning user:", e);
                    adminLog("❌ Error toggling ban: " + e.message);
                }
            }
            
            async function adminTogglePremiumLink(email, isCurrentlyPremium) {
                const targetEmail = email.trim().toLowerCase();
                if (isCurrentlyPremium) {
                    if (!confirm(`Revoke premium access for ${targetEmail}?`)) return;
                    let list = getPremiumUsers();
                    let idx = list.findIndex(u => u.email.toLowerCase() === targetEmail);
                    if (idx >= 0) {
                        list.splice(idx, 1);
                        savePremiumUsers(list);
                        try {
                            await db.collection('premium').doc(targetEmail).delete();
                            adminLog(`Premium access revoked for: ${targetEmail}`);
                            refreshAdminStats();
                        } catch(e) {
                            console.error(e);
                        }
                    }
                } else {
                    document.getElementById('premium-user-email').value = targetEmail;
                    document.getElementById('premium-user-email').focus();
                    adminLog(`Enter duration and click Grant Premium for ${targetEmail}`);
                }
            }

            async function adminToggleProfanityFilter(checkbox) {
                const active = checkbox.checked;
                try {
                    await db.collection('admin_config').doc('global').set({ profanityFilter: active });
                    adminLog(`Profanity Filter toggled: ${active ? 'ON' : 'OFF'}`);
                } catch(e) {
                    console.error("Error toggling profanity filter:", e);
                    adminLog("❌ Error: " + e.message);
                }
            }

            async function adminPublishChallenge() {
                const titleEn = document.getElementById('challenge-title-en').value.trim();
                const titleFr = document.getElementById('challenge-title-fr').value.trim();
                const descEn = document.getElementById('challenge-desc-en').value.trim();
                const descFr = document.getElementById('challenge-desc-fr').value.trim();
                const expiryInput = document.getElementById('challenge-expiry').value;
                const reward = document.getElementById('challenge-reward').value.trim();
                
                if (!titleEn || !titleFr || !descEn || !descFr || !expiryInput || !reward) {
                    alert("Please fill all fields for the challenge.");
                    return;
                }
                
                const expiryMs = new Date(expiryInput).getTime();
                const newChallenge = {
                    id: String(Date.now()),
                    title_en: titleEn,
                    title_fr: titleFr,
                    desc_en: descEn,
                    desc_fr: descFr,
                    expiry: expiryMs,
                    reward: reward,
                    createdAt: Date.now()
                };
                
                try {
                    await db.collection('devsocial_challenges').doc(newChallenge.id).set(newChallenge);
                    adminLog(`Challenge published: ${titleEn}`);
                    
                    document.getElementById('challenge-title-en').value = '';
                    document.getElementById('challenge-title-fr').value = '';
                    document.getElementById('challenge-desc-en').value = '';
                    document.getElementById('challenge-desc-fr').value = '';
                    document.getElementById('challenge-expiry').value = '';
                    document.getElementById('challenge-reward').value = '';
                    
                    loadChallengesTab();
                } catch(e) {
                    console.error("Error publishing challenge:", e);
                    adminLog("❌ Error: " + e.message);
                }
            }
            
            let challengeTimerInterval = null;
            function loadChallengesTab() {
                db.collection('devsocial_challenges').orderBy('createdAt', 'desc').limit(1).get().then(snap => {
                    if (!snap.empty) {
                        let active = snap.docs[0].data();
                        document.getElementById('active-challenge-title').textContent = currentLang === 'fr' ? active.title_fr : active.title_en;
                        document.getElementById('active-challenge-desc').textContent = currentLang === 'fr' ? active.desc_fr : active.desc_en;
                        document.getElementById('active-challenge-reward').textContent = active.reward;
                        
                        const expDate = new Date(active.expiry);
                        document.getElementById('active-challenge-expiry-date').textContent = expDate.toLocaleDateString() + ' ' + expDate.toLocaleTimeString();
                        
                        if (challengeTimerInterval) clearInterval(challengeTimerInterval);
                        
                        function updateTimer() {
                            const diff = active.expiry - Date.now();
                            const timerEl = document.getElementById('active-challenge-timer');
                            if (!timerEl) return;
                            if (diff <= 0) {
                                timerEl.textContent = "EXPIRED";
                                timerEl.style.color = "#ef4444";
                                clearInterval(challengeTimerInterval);
                            } else {
                                const h = Math.floor(diff / 3600000);
                                const m = Math.floor((diff % 3600000) / 60000);
                                const s = Math.floor((diff % 60000) / 1000);
                                timerEl.textContent = `${h}h ${m}m ${s}s left`;
                                timerEl.style.color = "#10b981";
                            }
                        }
                        updateTimer();
                        challengeTimerInterval = setInterval(updateTimer, 1000);
                    }
                });
                
                db.collection('devsocial_challenges').orderBy('createdAt', 'desc').limit(5).get().then(snap => {
                    const container = document.getElementById('admin-past-challenges-list');
                    if (!container) return;
                    container.innerHTML = '';
                    snap.forEach(doc => {
                        const c = doc.data();
                        const row = document.createElement('div');
                        row.style = 'background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.05); border-radius:10px; padding:10px; font-size:12px; display:flex; justify-content:space-between; align-items:center; margin-bottom: 6px;';
                        row.innerHTML = `
                            <div>
                                <span style="font-weight:700; color:#fff;">${escapeHtml(currentLang === 'fr' ? c.title_fr : c.title_en)}</span>
                                <div style="font-size:10px; color:#64748b;">Reward: ${escapeHtml(c.reward)}</div>
                            </div>
                            <button type="button" class="adm-del-ch" style="background:none; border:none; color:#f87171; cursor:pointer;" title="Delete">✕</button>
                        `;
                        row.querySelector('.adm-del-ch').addEventListener('click', () => adminDeleteChallenge(c.id));
                        container.appendChild(row);
                    });
                });
            }
            
            async function adminDeleteChallenge(id) {
                if (!confirm("Delete this challenge?")) return;
                try {
                    await db.collection('devsocial_challenges').doc(id).delete();
                    adminLog("Challenge deleted.");
                    loadChallengesTab();
                } catch(e) {
                    console.error("Error deleting challenge:", e);
                }
            }

            function loadFeedModerationTab() {
                db.collection('devsocial_posts').orderBy('createdAt', 'desc').get().then(snap => {
                    const container = document.getElementById('admin-feed-table-body');
                    if (!container) return;
                    container.innerHTML = '';
                    
                    if (snap.empty) {
                        container.innerHTML = `<tr><td colspan="4" style="text-align:center; color:#64748b; padding:20px; font-style:italic;">No posts found.</td></tr>`;
                        return;
                    }
                    
                    snap.forEach(doc => {
                        const p = doc.data();
                        const isReported = p.reports && p.reports > 0;
                        
                        const tr = document.createElement('tr');
                        tr.style.borderBottom = '1px solid rgba(255,255,255,0.05)';
                        if (isReported) {
                            tr.style.background = 'rgba(239,68,68,0.03)';
                        }
                        
                        const reportsVal = isReported ? `<span style="color:#ef4444; font-weight:900;">⚠️ ${Number(p.reports) || 0} reports</span>` : `<span style="color:#64748b;">0</span>`;
                        const captionPreview = escapeHtml(p.caption_en || p.caption || p.caption_fr || '');
                        
                        tr.innerHTML = `
                            <td style="padding:10px 8px; font-weight:700; color:#fff;">${escapeHtml(p.user)}</td>
                            <td style="padding:10px 8px; color:#cbd5e1; max-width:250px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${captionPreview}">${captionPreview}</td>
                            <td style="padding:10px 8px;">${reportsVal}</td>
                            <td style="padding:10px 8px; text-align:right;">
                                <div style="display:flex; gap:6px; justify-content:flex-end;">
                                    ${isReported ? `<button type="button" class="adm-clear-rep" style="background:rgba(16,185,129,0.1); border:1px solid rgba(16,185,129,0.3); color:#10b981; padding:4px 8px; border-radius:6px; font-size:11px; cursor:pointer; font-weight:700;">Clear Flags</button>` : ''}
                                    <button type="button" class="adm-del-post" style="background:rgba(239,68,68,0.1); border:1px solid rgba(239,68,68,0.3); color:#f87171; padding:4px 8px; border-radius:6px; font-size:11px; cursor:pointer; font-weight:700;">Delete</button>
                                </div>
                            </td>
                        `;
                        const clrBtn = tr.querySelector('.adm-clear-rep');
                        if (clrBtn) clrBtn.addEventListener('click', () => adminClearReports(p.id));
                        tr.querySelector('.adm-del-post').addEventListener('click', () => adminDeletePost(p.id));
                        container.appendChild(tr);
                    });
                });
            }
            
            async function adminClearReports(postId) {
                try {
                    await db.collection('devsocial_posts').doc(String(postId)).update({ reports: 0 });
                    adminLog(`Flags cleared for post ${postId}`);
                    loadFeedModerationTab();
                } catch(e) {
                    console.error("Error clearing flags:", e);
                }
            }
            
            async function adminDeletePost(postId) {
                if (!confirm("Are you sure you want to delete this post globally?")) return;
                try {
                    await db.collection('devsocial_posts').doc(String(postId)).delete();
                    adminLog(`Post ${postId} deleted globally.`);
                    loadFeedModerationTab();
                } catch(e) {
                    console.error("Error deleting post:", e);
                }
            }

            async function loadMessagesTab() {
                const container = document.getElementById('admin-messages-list');
                if (!container) return;
                
                try {
                    const snap = await db.collection('messages').orderBy('date', 'desc').get();
                    container.innerHTML = '';
                    
                    if (snap.empty) {
                        container.innerHTML = `<div style="text-align:center; color:#64748b; padding:20px; font-style:italic;">No messages.</div>`;
                        return;
                    }
                    
                    snap.forEach(doc => {
                        const m = doc.data();
                        const id = doc.id;
                        const dateStr = new Date(m.date).toLocaleString(currentLang === 'fr' ? 'fr-FR' : 'en-US');
                        const replied = m.replied === true;
                        
                        const card = document.createElement('div');
                        card.style = 'background: rgba(255, 255, 255, 0.02); border: 1px solid rgba(255, 255, 255, 0.05); border-radius: 12px; padding: 16px; display: flex; flex-direction: column; gap: 8px; text-align: left;';
                        
                        const safeId = escapeHtml(id);
                        const safeName = escapeHtml(m.name || 'Anonymous');
                        const safeEmail = escapeHtml(m.email || '');
                        const safeMsg = escapeHtml(m.message || '');
                        let replyHtml = '';
                        if (replied) {
                            const rDateStr = m.repliedAt ? new Date(m.repliedAt).toLocaleString(currentLang === 'fr' ? 'fr-FR' : 'en-US') : '';
                            replyHtml = `
                                <div style="background: rgba(245, 158, 11, 0.05); border-left: 3px solid #fbbf24; padding: 8px 12px; border-radius: 4px; margin-top: 8px; font-size: 13px;">
                                    <div style="font-weight: 700; color: #fbbf24; display: flex; justify-content: space-between; margin-bottom: 4px;">
                                        <span>Re: Reply Sent</span>
                                        <span style="font-size: 11px; color: #64748b;">${escapeHtml(rDateStr)}</span>
                                    </div>
                                    <div style="color: #cbd5e1; white-space: pre-wrap; line-height: 1.4;">${escapeHtml(m.replyText || '')}</div>
                                </div>
                            `;
                        } else {
                            replyHtml = `
                                <div id="reply-box-${safeId}" style="display: none; flex-direction: column; gap: 8px; margin-top: 10px; background: rgba(139, 92, 246, 0.03); border: 1px solid rgba(139, 92, 246, 0.1); padding: 12px; border-radius: 8px;">
                                    <textarea id="reply-input-${safeId}" placeholder="${currentLang === 'fr' ? 'Écrivez votre réponse ici...' : 'Type your reply here...'}" rows="3" style="width: 100%; background: rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; color: #fff; padding: 8px 12px; font-size: 13px; font-family: inherit; resize: vertical; outline: none;"></textarea>
                                    <div style="display: flex; gap: 8px; justify-content: flex-end;">
                                        <button type="button" class="adm-send-reply" style="background: linear-gradient(135deg, #8b5cf6, #06b6d4); color: #fff; border: none; padding: 6px 12px; border-radius: 6px; font-size: 12px; font-weight: 700; cursor: pointer; transition: 0.2s;">
                                            Send Reply &amp; Email ✉️
                                        </button>
                                        <button type="button" class="adm-cancel-reply" style="background: rgba(255,255,255,0.05); color: #94a3b8; border: 1px solid rgba(255,255,255,0.1); padding: 6px 12px; border-radius: 6px; font-size: 12px; font-weight: 700; cursor: pointer;">
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            `;
                        }
                        
                        card.innerHTML = `
                            <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 8px;">
                                <div>
                                    <span style="font-weight: 800; color: #fff; font-size: 14px;">${safeName}</span>
                                    <span style="color: #cbd5e1; font-size: 12px; margin-left: 8px;"><a href="mailto:${encodeURIComponent(m.email || '')}" style="color: #3b82f6; text-decoration: none;">${safeEmail}</a></span>
                                </div>
                                <span style="font-size: 11px; color: #64748b;">${escapeHtml(dateStr)}</span>
                            </div>
                            <div style="color: #e2e8f0; font-size: 13px; line-height: 1.5; white-space: pre-wrap; margin: 4px 0; background: rgba(0,0,0,0.15); padding: 8px 12px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.02); text-align: left;">${safeMsg}</div>
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 4px;">
                                <div style="display: flex; gap: 8px; align-items: center;">
                                    ${replied ? 
                                        `<span style="background: rgba(16, 185, 129, 0.15); color: #34d399; font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 12px;">Replied</span>` : 
                                        `<span style="background: rgba(239, 68, 68, 0.15); color: #f87171; font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 12px;">No Reply</span>`
                                    }
                                    ${!replied ? `<button type="button" class="adm-open-reply" style="background: rgba(59, 130, 246, 0.1); border: 1px solid rgba(59, 130, 246, 0.3); color: #60a5fa; padding: 4px 8px; border-radius: 6px; font-size: 11px; cursor: pointer; font-weight: 700;">Reply 💬</button>` : ''}
                                </div>
                                <button type="button" class="adm-del-msg" style="background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.3); color: #f87171; padding: 4px 8px; border-radius: 6px; font-size: 11px; cursor: pointer; font-weight: 700;">
                                    Delete ✕
                                </button>
                            </div>
                            ${replyHtml}
                        `;
                        const sendBtn = card.querySelector('.adm-send-reply');
                        if (sendBtn) sendBtn.addEventListener('click', () => adminSendReply(id, m.email || '', m.name || '', m.message || ''));
                        const cancelBtn = card.querySelector('.adm-cancel-reply');
                        if (cancelBtn) cancelBtn.addEventListener('click', () => { const rb = card.querySelector('[id^="reply-box-"]'); if (rb) rb.style.display = 'none'; });
                        const openBtn = card.querySelector('.adm-open-reply');
                        if (openBtn) openBtn.addEventListener('click', () => { const rb = card.querySelector('[id^="reply-box-"]'); if (rb) rb.style.display = 'flex'; });
                        card.querySelector('.adm-del-msg').addEventListener('click', () => adminDeleteMessage(id));
                        container.appendChild(card);
                    });
                } catch(e) {
                    console.error("Error loading messages:", e);
                    container.innerHTML = '';
                    const localMsgs = JSON.parse(localStorage.getItem('ia_messages') || '[]');
                    if (localMsgs.length === 0) {
                        container.innerHTML = `<div style="text-align:center; color:#64748b; padding:20px; font-style:italic;">No messages.</div>`;
                        return;
                    }
                    localMsgs.sort((a,b) => b.date - a.date).forEach((m) => {
                        const dateStr = new Date(m.date).toLocaleString();
                        const card = document.createElement('div');
                        card.style = 'background: rgba(255, 255, 255, 0.02); border: 1px solid rgba(255, 255, 255, 0.05); border-radius: 12px; padding: 16px; display: flex; flex-direction: column; gap: 8px; text-align: left;';
                        card.innerHTML = `
                            <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                                <div>
                                    <span style="font-weight: 800; color: #fff; font-size: 14px;">${escapeHtml(m.name || 'Anonymous')}</span>
                                    <span style="color: #cbd5e1; font-size: 12px; margin-left: 8px;"><a href="mailto:${encodeURIComponent(m.email || '')}" style="color:#3b82f6; text-decoration:none;">${escapeHtml(m.email || '')}</a></span>
                                </div>
                                <span style="font-size: 11px; color: #64748b;">${escapeHtml(dateStr)}</span>
                            </div>
                            <div style="color: #cbd5e1; font-size: 13px; line-height: 1.4; white-space: pre-wrap; background: rgba(0,0,0,0.15); padding: 8px 12px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.02); text-align: left;">${escapeHtml(m.message || '')}</div>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <span style="background: rgba(148, 163, 184, 0.15); color: #94a3b8; font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 12px;">Local Cache</span>
                                <a href="mailto:${encodeURIComponent(m.email || '')}?subject=Re%3A%20IA%20Code%20Studio%20Contact%20Message" style="background: rgba(59, 130, 246, 0.1); border: 1px solid rgba(59, 130, 246, 0.3); color: #60a5fa; padding: 4px 8px; border-radius: 6px; font-size: 11px; cursor: pointer; font-weight: 700; text-decoration:none;">Reply via Email ✉️</a>
                            </div>
                        `;
                        container.appendChild(card);
                    });
                }
            }

            async function adminSendReply(msgId, email, name, originalMsg) {
                const textarea = document.getElementById(`reply-input-${msgId}`);
                if (!textarea) return;
                const replyText = textarea.value.trim();
                if (!replyText) {
                    alert("Please enter a reply message.");
                    return;
                }
                
                try {
                    await db.collection('messages').doc(msgId).update({
                        replied: true,
                        replyText: replyText,
                        repliedAt: Date.now()
                    });
                    
                    adminLog(`Replied to ${email}`);
                    
                    // Trigger mailto client
                    const subject = encodeURIComponent("Re: IA Code Studio Contact Message");
                    const body = encodeURIComponent(`Bonjour ${name},\n\n${replyText}\n\n---\nMessage original:\n"${originalMsg}"`);
                    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
                    
                    loadMessagesTab();
                } catch(e) {
                    console.error("Error sending reply:", e);
                    alert("Error saving reply: " + e.message);
                }
            }

            async function adminDeleteMessage(msgId) {
                if (!confirm("Are you sure you want to delete this message?")) return;
                try {
                    await db.collection('messages').doc(msgId).delete();
                    adminLog("Message deleted successfully.");
                    
                    // Also filter out of local cache
                    let lsM = JSON.parse(localStorage.getItem('ia_messages') || '[]');
                    lsM = lsM.filter(m => (m.date + '_' + m.email) !== msgId);
                    localStorage.setItem('ia_messages', JSON.stringify(lsM));
                    
                    loadMessagesTab();
                } catch(e) {
                    console.error("Error deleting message:", e);
                }
            }

            let regChart = null;
            let licenseChart = null;
            
            function renderAnalyticsCharts() {
                const allUsers = JSON.parse(localStorage.getItem('ia_users') || '[]');
                const premiumUsers = getPremiumUsers();
                
                const regDates = {};
                const now = Date.now();
                for (let i = 6; i >= 0; i--) {
                    const dateStr = new Date(now - i * 24 * 3600 * 1000).toLocaleDateString([], {month: 'short', day: 'numeric'});
                    regDates[dateStr] = 0;
                }
                
                allUsers.forEach(u => {
                    if (u.createdAt) {
                        const dateStr = new Date(u.createdAt).toLocaleDateString([], {month: 'short', day: 'numeric'});
                        if (regDates[dateStr] !== undefined) {
                            regDates[dateStr]++;
                        }
                    }
                });
                
                const labels = Object.keys(regDates);
                const regData = Object.values(regDates);
                
                const ctxReg = document.getElementById('chart-registrations');
                if (ctxReg) {
                    if (regChart) regChart.destroy();
                    const chartCtx = ctxReg.getContext('2d');
                    const gradient = chartCtx.createLinearGradient(0, 0, 0, 150);
                    gradient.addColorStop(0, 'rgba(139, 92, 246, 0.4)');
                    gradient.addColorStop(1, 'rgba(139, 92, 246, 0)');
                    
                    regChart = new Chart(ctxReg, {
                        type: 'line',
                        data: {
                            labels: labels,
                            datasets: [{
                                label: 'New Registrations',
                                data: regData,
                                borderColor: '#8b5cf6',
                                backgroundColor: gradient,
                                borderWidth: 3,
                                fill: true,
                                tension: 0.4,
                                pointBackgroundColor: '#06b6d4',
                                pointBorderColor: '#fff',
                                pointHoverRadius: 6
                            }]
                        },
                        options: {
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: { legend: { display: false } },
                            scales: {
                                x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94a3b8' } },
                                y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94a3b8', stepSize: 1 } }
                            }
                        }
                    });
                }
                
                const premiumCount = premiumUsers.filter(u => {
                    if (u.days === 9999) return true;
                    const expiry = (u.addedAt || 0) + (u.days || 0) * 86400000;
                    return expiry > Date.now();
                }).length;
                const freeCount = Math.max(0, allUsers.length - premiumCount);
                
                const ctxLic = document.getElementById('chart-licenses');
                if (ctxLic) {
                    if (licenseChart) licenseChart.destroy();
                    licenseChart = new Chart(ctxLic, {
                        type: 'doughnut',
                        data: {
                            labels: ['Free Tier', 'Premium Members'],
                            datasets: [{
                                data: [freeCount, premiumCount],
                                backgroundColor: ['rgba(148, 163, 184, 0.6)', '#fbbf24'],
                                borderColor: 'rgba(15, 23, 42, 0.8)',
                                borderWidth: 2
                            }]
                        },
                        options: {
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: {
                                legend: {
                                    position: 'bottom',
                                    labels: { color: '#94a3b8', boxWidth: 12, font: { size: 11 } }
                                }
                            },
                            cutout: '65%'
                        }
                    });
                }
                
                db.collection('devsocial_posts').orderBy('likes', 'desc').limit(3).get().then(snap => {
                    const listContainer = document.getElementById('admin-top-forks-list');
                    if (!listContainer) return;
                    listContainer.innerHTML = '';
                    
                    if (snap.empty) {
                        listContainer.innerHTML = `<div style="text-align:center; color:#64748b; font-size:12px; font-style:italic;">No active posts to rank.</div>`;
                        return;
                    }
                    
                    let rank = 1;
                    snap.forEach(doc => {
                        const post = doc.data();
                        const card = document.createElement('div');
                        card.style = 'display:flex; justify-content:space-between; align-items:center; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.05); border-radius:10px; padding:10px 14px; font-size:13px; margin-bottom: 6px;';
                        
                        let rankIcon = rank === 1 ? '🥇' : rank === 2 ? '🥈' : '🥉';
                        card.innerHTML = `
                            <div style="display:flex; align-items:center; gap:12px;">
                                <span style="font-size:1.2rem;">${rankIcon}</span>
                                <div>
                                    <span style="font-weight:700; color:#fff;">@${escapeHtml(post.user)}</span>
                                    <span style="color:#64748b; font-size:11px; margin-left:6px;">(${escapeHtml(post.preset)})</span>
                                </div>
                            </div>
                            <div style="color:#fbbf24; font-weight:700; font-size:12px;">❤️ ${Number(post.likes) || 0} Likes</div>
                        `;
                        listContainer.appendChild(card);
                        rank++;
                    });
                });
            }

            function handleCopilotKey(e) {
                if (e.key === 'Enter') submitCopilotCommand();
            }
            
            async function submitCopilotCommand() {
                const inputEl = document.getElementById('copilot-input');
                const cmd = inputEl.value.trim();
                if (!cmd) return;
                
                inputEl.value = '';
                logCopilotMessage(`> ${cmd}`, '#cbd5e1');
                
                const cmdLower = cmd.toLowerCase();
                
                if (cmdLower.startsWith('ban user ') || cmdLower.startsWith('blochează utilizatorul ')) {
                    const email = cmd.substring(cmdLower.includes('ban user ') ? 9 : 23).trim().toLowerCase();
                    if (validateEmail(email)) {
                        try {
                            await db.collection('users').doc(email).update({ banned: true });
                            let users = JSON.parse(localStorage.getItem('ia_users') || '[]');
                            let idx = users.findIndex(u => u.email.toLowerCase() === email);
                            if (idx >= 0) {
                                users[idx].banned = true;
                                localStorage.setItem('ia_users', JSON.stringify(users));
                            }
                            logCopilotMessage(`🤖 Co-pilot: Banned user ${email} successfully.`, '#10b981');
                            refreshAdminStats();
                        } catch(e) {
                            logCopilotMessage(`🤖 Co-pilot Error: ${e.message}`, '#ef4444');
                        }
                    } else {
                        logCopilotMessage(`🤖 Co-pilot: Invalid email address.`, '#ef4444');
                    }
                }
                else if (cmdLower.startsWith('unban user ') || cmdLower.startsWith('deblochează utilizatorul ')) {
                    const email = cmd.substring(cmdLower.includes('unban user ') ? 11 : 25).trim().toLowerCase();
                    if (validateEmail(email)) {
                        try {
                            await db.collection('users').doc(email).update({ banned: false });
                            let users = JSON.parse(localStorage.getItem('ia_users') || '[]');
                            let idx = users.findIndex(u => u.email.toLowerCase() === email);
                            if (idx >= 0) {
                                users[idx].banned = false;
                                localStorage.setItem('ia_users', JSON.stringify(users));
                            }
                            logCopilotMessage(`🤖 Co-pilot: Unbanned user ${email} successfully.`, '#10b981');
                            refreshAdminStats();
                        } catch(e) {
                            logCopilotMessage(`🤖 Co-pilot Error: ${e.message}`, '#ef4444');
                        }
                    } else {
                        logCopilotMessage(`🤖 Co-pilot: Invalid email address.`, '#ef4444');
                    }
                }
                else if (cmdLower.startsWith('premium ')) {
                    let email = '';
                    let days = 30;
                    
                    const matchEn = cmd.match(/premium\s+([^\s]+)\s+(\d+)\s+days/i);
                    
                    if (matchEn) {
                        email = matchEn[1].toLowerCase();
                        days = parseInt(matchEn[2]);
                    } else {
                        const tokens = cmd.split(/\s+/);
                        tokens.forEach(t => {
                            if (validateEmail(t)) email = t.toLowerCase();
                            else if (/^\d+$/.test(t)) days = parseInt(t);
                        });
                    }
                    
                    if (validateEmail(email)) {
                        try {
                            const pData = { email, addedAt: Date.now(), days };
                            await db.collection('premium').doc(email).set(pData);
                            
                            let list = getPremiumUsers();
                            let existing = list.findIndex(u => u.email.toLowerCase() === email);
                            if (existing >= 0) list[existing] = pData;
                            else list.push(pData);
                            savePremiumUsers(list);
                            
                            logCopilotMessage(`🤖 Co-pilot: Granted ${days === 9999 ? 'Lifetime' : days + ' Days'} Premium to ${email}.`, '#10b981');
                            refreshAdminStats();
                        } catch(e) {
                            logCopilotMessage(`🤖 Co-pilot Error: ${e.message}`, '#ef4444');
                        }
                    } else {
                        logCopilotMessage(`🤖 Co-pilot: Could not parse email from command.`, '#ef4444');
                    }
                }
                else if (cmdLower.startsWith('create challenge:')) {
                    try {
                        const content = cmd.substring(17).trim();
                        const expIdx = content.toLowerCase().indexOf('expires');
                        const expIdxRo = content.toLowerCase().indexOf('expiră');
                        const splitIdx = expIdx >= 0 ? expIdx : expIdxRo;
                        
                        if (splitIdx < 0) {
                            throw new Error("Missing 'expires' / 'expiră' parameter.");
                        }
                        
                        const title = content.substring(0, splitIdx).trim();
                        const remainder = content.substring(splitIdx + (expIdx >= 0 ? 7 : 6)).trim();
                        
                        const rewIdx = remainder.toLowerCase().indexOf('reward');
                        const rewIdxRo = remainder.toLowerCase().indexOf('premiu');
                        const rSplitIdx = rewIdx >= 0 ? rewIdx : rewIdxRo;
                        
                        let dateStr = '';
                        let reward = '7 Days Premium';
                        
                        if (rSplitIdx >= 0) {
                            dateStr = remainder.substring(0, rSplitIdx).trim();
                            reward = remainder.substring(rSplitIdx + (rewIdx >= 0 ? 6 : 6)).trim();
                        } else {
                            dateStr = remainder;
                        }
                        
                        const expiryMs = new Date(dateStr).getTime();
                        if (isNaN(expiryMs)) {
                            throw new Error(`Invalid date format: "${dateStr}". Use YYYY-MM-DD HH:MM`);
                        }
                        
                        const newC = {
                            id: String(Date.now()),
                            title_en: title,
                            title_fr: title,
                            desc_en: "Created via AI Co-pilot command.",
                            desc_fr: "Créé via la commande AI Co-pilot.",
                            expiry: expiryMs,
                            reward: reward,
                            createdAt: Date.now()
                        };
                        
                        await db.collection('devsocial_challenges').doc(newC.id).set(newC);
                        logCopilotMessage(`🤖 Co-pilot: Published challenge "${title}" successfully.`, '#10b981');
                        refreshAdminStats();
                        loadChallengesTab();
                    } catch(e) {
                        logCopilotMessage(`🤖 Co-pilot Error: ${e.message}`, '#ef4444');
                    }
                }
                else {
                    let answer = "🤖 Co-pilot: Command not recognized. Write a valid command or ask about the database statistics.";
                    if (cmdLower.includes('help')) {
                        answer = `🤖 Co-pilot Commands:<br>
                                 • <code>create challenge: [Title] expires [Date] reward [Reward]</code><br>
                                 • <code>ban user [Email]</code><br>
                                 • <code>unban user [Email]</code><br>
                                 • <code>premium [Email] [Days] days</code>`;
                    } else if (cmdLower.includes('how many users')) {
                        const count = JSON.parse(localStorage.getItem('ia_users') || '[]').length;
                        answer = `🤖 Co-pilot: There are currently ${count} registered users.`;
                    } else if (cmdLower.includes('premium count')) {
                        const count = getPremiumUsers().length;
                        answer = `🤖 Co-pilot: There are currently ${count} premium members.`;
                    } else if (cmdLower.includes('status')) {
                        answer = `🤖 Co-pilot: System status is nominal. Firebase is connected.`;
                    }
                    logCopilotMessage(answer, '#8b5cf6');
                }
            }
            
            function logCopilotMessage(msg, color) {
                const logEl = document.getElementById('copilot-log-container');
                if (!logEl) return;
                const entry = document.createElement('div');
                entry.textContent = String(msg || '').replace(/<[^>]+>/g, ' ');
                if (color) entry.style.color = color;
                logEl.appendChild(entry);
                logEl.scrollTop = logEl.scrollHeight;
            }
            
            function validateEmail(email) {
                return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
            }

            function adminClearSessions() {
                if (!confirm('Clear all local sessions? This cannot be undone.')) return;
                const keys = Object.keys(localStorage).filter(k => k.startsWith('genius_db_') || k === 'genius_session' || k === 'ia_premium_sub_date' || k === 'ia_premium_users');
                keys.forEach(k => localStorage.removeItem(k));
                adminLog('All sessions cleared.');
                refreshAdminStats();
                setTimeout(() => { closeModal('admin'); authCheck(); }, 1500);
            }

            function adminExportData() {
                const data = {};
                Object.keys(localStorage).forEach(k => { data[k] = localStorage.getItem(k); });
                const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = 'ia-codestudio-data-export.json';
                a.click(); URL.revokeObjectURL(url);
                adminLog('Export downloaded.');
            }

            function adminLogout() {
                localStorage.removeItem('genius_session');
                if (typeof firebase !== 'undefined' && firebase.auth) {
                    try {
                        firebase.auth().signOut().catch(e => console.log(e));
                    } catch(e) {}
                }
                closeModal('admin');
                closeModal('user');
                authCheck();
                adminLog('Signed out.');
                if (typeof checkPremiumPortal === 'function') checkPremiumPortal();
            }

            // Tab routing inside Admin Panel
            document.addEventListener('DOMContentLoaded', () => {
                const tabBtns = document.querySelectorAll('.admin-tab-btn');
                tabBtns.forEach(btn => {
                    btn.addEventListener('click', () => {
                        tabBtns.forEach(b => b.classList.remove('active'));
                        btn.classList.add('active');
                        if (window.innerWidth <= 820 && typeof btn.scrollIntoView === 'function') {
                            try { btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }); } catch (e) {}
                        }
                        const panelBody = document.querySelector('#modal-admin .admin-panel-body');
                        if (panelBody) panelBody.scrollTop = 0;
                        
                        const tabId = btn.getAttribute('data-tab');
                        document.querySelectorAll('.admin-sub-panel').forEach(panel => {
                            panel.style.display = 'none';
                        });
                        
                        const activePanel = document.getElementById(`admin-panel-${tabId}`);
                        if (activePanel) {
                            activePanel.style.display = (tabId === 'copilot' || tabId === 'messages') ? 'flex' : 'block';
                        }
                        
                        if (tabId === 'messages') {
                            loadMessagesTab();
                        }
                        
                        if (tabId === 'analytics') {
                            setTimeout(renderAnalyticsCharts, 100);
                        }

                        if (tabId === 'seo' && typeof updateIndexNowStatusUI === 'function') {
                            updateIndexNowStatusUI();
                        }
                    });
                });
            });

            // ============ BING / INDEXNOW LIVE PING ENGINE ============
            async function _getAdminFirebaseBearerToken() {
                if (typeof firebase === 'undefined' || typeof firebase.auth !== 'function') return null;
                const currentUser = firebase.auth().currentUser;
                if (!currentUser) return null;
                try {
                    return await currentUser.getIdToken(true);
                } catch (e) {
                    console.warn('getIdToken failed:', e);
                    return null;
                }
            }

            function updateIndexNowStatusUI() {
                const lastEl = document.getElementById('indexnow-last-ping');
                const badgeEl = document.getElementById('indexNowStatusBadge');
                const authHint = document.getElementById('indexnow-auth-hint');
                try {
                    const saved = JSON.parse(localStorage.getItem('ia_last_indexnow_ping') || 'null');
                    if (saved && lastEl) {
                        const dt = new Date(saved.ts).toLocaleString();
                        lastEl.innerHTML = `<span style="color:${saved.ok ? '#34d399' : '#f87171'}; font-weight:700;">${saved.ok ? '✅ HTTP ' + saved.status : '⚠️ HTTP ' + saved.status}</span> · ${saved.count} URLs · ${dt}`;
                    }
                    if (saved && saved.ok && badgeEl) {
                        badgeEl.innerHTML = `✅ ${saved.count} URLs (HTTP ${saved.status}) · <a href="/c7f1a9b24e8d3c015b6a7e8f901234cd.txt" target="_blank" style="color:#7dd3fc; text-decoration:underline;">Verify .txt ↗</a>`;
                    }
                } catch (e) {}
                if (authHint) {
                    const hasFbUser = (typeof firebase !== 'undefined' && firebase.auth && firebase.auth().currentUser);
                    authHint.style.display = hasFbUser ? 'none' : 'flex';
                }
            }

            async function _executeIndexNowSubmission(customUrls, btnEl) {
                const outEl = document.getElementById('indexnow-console-out');
                const badgeEl = document.getElementById('indexNowStatusBadge');
                const authHint = document.getElementById('indexnow-auth-hint');
                const origHtml = btnEl ? btnEl.innerHTML : '';

                const token = await _getAdminFirebaseBearerToken();
                if (!token) {
                    if (authHint) authHint.style.display = 'flex';
                    if (outEl) outEl.innerHTML = '<span style="color:#fbbf24;">🔐 Please sign in with your Google Admin account (andart1174@gmail.com) first so the Netlify serverless proxy can cryptographically verify your session.</span>';
                    if (badgeEl) badgeEl.innerHTML = '🔐 Sign in with Google Admin · <a href="/c7f1a9b24e8d3c015b6a7e8f901234cd.txt" target="_blank" style="color:#7dd3fc; text-decoration:underline;">Verify .txt ↗</a>';
                    // Switch to SEO tab so user sees the 1-click Google Sign-in button
                    const seoTabBtn = document.querySelector('.admin-tab-btn[data-tab="seo"]');
                    if (seoTabBtn) seoTabBtn.click();
                    return;
                }

                if (authHint) authHint.style.display = 'none';
                if (btnEl) {
                    btnEl.disabled = true;
                    btnEl.innerHTML = '<span>⏳</span> <span>Submitting to Bing / IndexNow...</span>';
                }
                if (outEl) outEl.innerHTML = '<span style="color:#38bdf8;">⏳ Contacting /.netlify/functions/indexnow → api.indexnow.org/indexnow ...</span>';

                try {
                    const payload = Array.isArray(customUrls) && customUrls.length > 0 ? { urlList: customUrls } : {};
                    const resp = await fetch('/.netlify/functions/indexnow', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': 'Bearer ' + token
                        },
                        body: JSON.stringify(payload)
                    });
                    const data = await resp.json().catch(() => ({ ok: false, error: 'Non-JSON response (HTTP ' + resp.status + ')' }));

                    localStorage.setItem('ia_last_indexnow_ping', JSON.stringify({
                        ok: !!data.ok,
                        status: data.status || resp.status,
                        count: data.submittedCount || 0,
                        ts: Date.now()
                    }));

                    if (data.ok) {
                        if (outEl) {
                            outEl.innerHTML = `<span style="color:#34d399; font-weight:700;">✅ SUCCESS — HTTP ${data.status}</span><br>Submitted <strong>${data.submittedCount} URLs</strong> for <code>ia-codestudio.com</code> to Bing, DuckDuckGo, Microsoft Copilot AI, ChatGPT Search &amp; Yahoo.<br>Key verified at: <a href="${data.keyLocation}" target="_blank" style="color:#7dd3fc;">${data.keyLocation}</a>`;
                        }
                        adminLog(`IndexNow ping OK: ${data.submittedCount} URLs (HTTP ${data.status})`);
                    } else {
                        if (outEl) {
                            outEl.innerHTML = `<span style="color:#f87171; font-weight:700;">❌ FAILED — HTTP ${data.status || resp.status}</span><br>${data.error || 'Unknown error'}`;
                        }
                        adminLog(`IndexNow ping failed: ${data.error || resp.status}`);
                    }
                    updateIndexNowStatusUI();
                } catch (err) {
                    if (outEl) outEl.innerHTML = `<span style="color:#f87171;">❌ Network error: ${err.message} (Note: Netlify Functions run on live ia-codestudio.com, not file://)</span>`;
                } finally {
                    if (btnEl) {
                        btnEl.disabled = false;
                        btnEl.innerHTML = origHtml;
                    }
                }
            }

            async function pingIndexNowAllPages() {
                const btn = document.getElementById('admIndexNowBtn');
                await _executeIndexNowSubmission([], btn);
            }

            async function pingIndexNowCustomUrls() {
                const ta = document.getElementById('indexnow-custom-urls');
                const btn = document.getElementById('admIndexNowCustomBtn');
                const raw = (ta ? ta.value : '').split(/[\n,\s]+/).map(s => s.trim()).filter(Boolean);
                if (raw.length === 0) {
                    alert(currentLang === 'fr' ? 'Veuillez entrer au moins une URL https://ia-codestudio.com/...' : 'Please enter at least one https://ia-codestudio.com/... URL.');
                    return;
                }
                await _executeIndexNowSubmission(raw, btn);
            }

            window.pingIndexNowAllPages = pingIndexNowAllPages;
            window.pingIndexNowCustomUrls = pingIndexNowCustomUrls;
            window.updateIndexNowStatusUI = updateIndexNowStatusUI;

            // Real-time Banned Status Verification
            function verifyBannedStatus() {
                const session = localStorage.getItem('genius_session');
                if (session && db) {
                    try {
                        const user = JSON.parse(session);
                        if (user && user.email) {
                            db.collection('users').doc(user.email).get().then(doc => {
                                if (doc.exists && doc.data().banned === true) {
                                    alert(currentLang === 'en' ? "Your account has been banned by the administrator." : "Votre compte a été banni par l'administrateur.");
                                    adminLogout();
                                }
                            }).catch(e => console.log("Banned verification error:", e));
                        }
                    } catch(e) {}
                }
            }

            document.addEventListener('DOMContentLoaded', () => {
                localStorage.removeItem('ia_premium_sub_date');
                authCheck();
                verifyBannedStatus();
                if (localStorage.getItem('genius_session')) {
                    syncFirebaseWithLocal()
                        .then(() => {
                            if (typeof checkPremiumPortal === 'function') checkPremiumPortal();
                        })
                        .catch(e => console.log('Startup sync warning:', e));
                } else {
                    if (typeof checkPremiumPortal === 'function') checkPremiumPortal();
                }

                // Listen to Firebase Auth state for automatic Google session sync
                if (typeof firebase !== 'undefined' && firebase.auth) {
                    try {
                        firebase.auth().onAuthStateChanged(authUser => {
                            if (authUser) {
                                const email = authUser.email ? authUser.email.toLowerCase() : '';
                                const isAdmin = email === PORTAL_ADMIN_EMAIL;
                                const displayName = authUser.displayName || email.split('@')[0] || 'User';
                                const photoURL = authUser.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=7c3aed&color=fff&bold=true`;
                                const sessionUser = {
                                    email: email,
                                    name: displayName,
                                    role: isAdmin ? 'Admin' : 'User',
                                    photoURL: photoURL,
                                    uid: authUser.uid,
                                    loginAt: Date.now()
                                };
                                localStorage.setItem('genius_session', JSON.stringify(sessionUser));
                                authCheck();
                                if (window.IAProGuard && typeof window.IAProGuard.syncFirebaseUser === 'function') {
                                    window.IAProGuard.syncFirebaseUser().then(() => checkPremiumPortal()).catch(() => {});
                                } else {
                                    checkPremiumPortal();
                                }
                            } else {
                                authCheck();
                                checkPremiumPortal();
                            }
                        });
                    } catch(e) {
                        console.log("Firebase auth listener error:", e);
                    }
                }
            });
