/**
 * Netlify Serverless Function: Cryptographic Pro License Verifier for ia-codestudio.com
 * Zero npm dependencies (Node https + crypto only).
 *
 * Actions (POST JSON):
 *  1. { action: "verify_session", session_id: "cs_..." }
 *     -> Queries Stripe Checkout API server-side using process.env.STRIPE_SECRET_KEY.
 *     -> Issues an HMAC-SHA256 signed license token (IA1.<payload>.<sig>) valid 35 days.
 *  2. { action: "verify_token", token: "IA1...." }
 *     -> Re-validates signature & expiration server-side (prevents localStorage spoofing!).
 *  3. { action: "verify_firebase" } with header "Authorization: Bearer <Firebase ID Token>"
 *     -> Verifies Google RS256 x509 Firebase ID token & issues a signed Pro token for
 *        verified Admin (andart1174@gmail.com) or PRO_GRANTED_EMAILS env list.
 */
const https = require('https');
const crypto = require('crypto');

const FIREBASE_PROJECT_ID = 'ia-codestudio';
const ADMIN_EMAIL = String(process.env.IA_ADMIN_EMAIL || 'andart1174@gmail.com').toLowerCase().trim();
const GOOGLE_CERTS_URL = 'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';
const TOKEN_PREFIX = 'IA1';

let _cachedCerts = null;
let _cachedCertsExp = 0;

function getSigningSecret(overrideSecret) {
  const raw = overrideSecret || process.env.PRO_TOKEN_SECRET || process.env.STRIPE_SECRET_KEY || '';
  if (!raw || raw.length < 12) return '';
  return crypto.createHash('sha256').update('ia-codestudio-pro-v2:' + raw).digest('hex');
}

function signLicenseToken(payloadObj, secretOverride) {
  const key = getSigningSecret(secretOverride);
  if (!key) return null;
  const payloadB64 = Buffer.from(JSON.stringify(payloadObj), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', key).update(TOKEN_PREFIX + '.' + payloadB64).digest('base64url');
  return `${TOKEN_PREFIX}.${payloadB64}.${sig}`;
}

function verifyLicenseToken(token, secretOverride) {
  if (typeof token !== 'string' || !token) return { ok: false, error: 'Missing license token.' };
  const parts = token.trim().split('.');
  if (parts.length !== 3 || parts[0] !== TOKEN_PREFIX) {
    return { ok: false, error: 'Malformed license token.' };
  }
  const key = getSigningSecret(secretOverride);
  if (!key) return { ok: false, error: 'Server signing secret not configured.' };

  const expectedSig = crypto.createHmac('sha256', key).update(parts[0] + '.' + parts[1]).digest('base64url');
  const a = Buffer.from(parts[2], 'utf8');
  const b = Buffer.from(expectedSig, 'utf8');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return { ok: false, error: 'Invalid license signature.' };
  }

  try {
    const payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
    const nowSec = Math.floor(Date.now() / 1000);
    if (!payload || typeof payload.exp !== 'number' || payload.exp <= nowSec) {
      return { ok: false, error: 'License token expired.' };
    }
    return { ok: true, payload };
  } catch (e) {
    return { ok: false, error: 'Corrupted license payload.' };
  }
}

function httpsGetJson(url, headers = {}) {
  return new Promise((resolve, reject) => {
    const req = https.request(url, { method: 'GET', headers, timeout: 10000 }, (res) => {
      let body = '';
      res.setEncoding('utf8');
      res.on('data', (c) => { body += c; });
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode || 500, json: JSON.parse(body || '{}') });
        } catch (e) {
          resolve({ status: res.statusCode || 500, json: {} });
        }
      });
    });
    req.on('error', reject);
    req.on('timeout', () => req.destroy(new Error('Upstream timeout')));
    req.end();
  });
}

async function fetchGoogleCerts(getImpl = httpsGetJson) {
  if (_cachedCerts && Date.now() < _cachedCertsExp) return _cachedCerts;
  const res = await getImpl(GOOGLE_CERTS_URL);
  if (res.status !== 200 || !res.json) throw new Error('Failed to load Google signing certs');
  _cachedCerts = res.json;
  _cachedCertsExp = Date.now() + 3600000;
  return _cachedCerts;
}

async function verifyFirebaseIdToken(bearerHeader, getImpl = httpsGetJson) {
  const authHeader = String(bearerHeader || '');
  if (!authHeader.startsWith('Bearer ')) return { ok: false, error: 'Missing Bearer token.' };
  const token = authHeader.slice(7).trim();
  const parts = token.split('.');
  if (parts.length !== 3) return { ok: false, error: 'Malformed Firebase token.' };

  try {
    const hdr = JSON.parse(Buffer.from(parts[0], 'base64url').toString('utf8'));
    const pay = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
    if (hdr.alg !== 'RS256' || !hdr.kid) return { ok: false, error: 'Unsupported JWT alg.' };
    const certs = await fetchGoogleCerts(getImpl);
    const certPem = certs[hdr.kid];
    if (!certPem) return { ok: false, error: 'Unknown signing key.' };

    const verifier = crypto.createVerify('RSA-SHA256');
    verifier.update(`${parts[0]}.${parts[1]}`);
    verifier.end();
    if (!verifier.verify(certPem, Buffer.from(parts[2], 'base64url'))) {
      return { ok: false, error: 'Invalid Firebase signature.' };
    }
    const nowSec = Math.floor(Date.now() / 1000);
    if (pay.aud !== FIREBASE_PROJECT_ID || pay.iss !== `https://securetoken.google.com/${FIREBASE_PROJECT_ID}`) {
      return { ok: false, error: 'Wrong Firebase project.' };
    }
    if (!pay.exp || Number(pay.exp) <= nowSec || !pay.sub) {
      return { ok: false, error: 'Expired Firebase token.' };
    }
    return {
      ok: true,
      email: String(pay.email || '').toLowerCase().trim(),
      emailVerified: pay.email_verified === true,
      uid: String(pay.sub)
    };
  } catch (e) {
    return { ok: false, error: 'Firebase verification failed.' };
  }
}

function jsonResp(statusCode, obj) {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    },
    body: JSON.stringify(obj)
  };
}

exports.signLicenseToken = signLicenseToken;
exports.verifyLicenseToken = verifyLicenseToken;

exports.handler = async (event, _context, deps = {}) => {
  const getImpl = deps.httpsGetJson || httpsGetJson;
  const secretOverride = deps.secretOverride || '';
  const stripeKey = deps.stripeKey !== undefined ? deps.stripeKey : (process.env.STRIPE_SECRET_KEY || '');
  const method = String((event && event.httpMethod) || 'GET').toUpperCase();

  if (method === 'OPTIONS') {
    return { statusCode: 204, headers: { 'Allow': 'POST, OPTIONS' }, body: '' };
  }
  if (method !== 'POST') {
    return jsonResp(405, { ok: false, error: 'Use POST.' });
  }

  let body = {};
  try {
    const raw = event && event.body
      ? (event.isBase64Encoded ? Buffer.from(event.body, 'base64').toString('utf8') : String(event.body))
      : '{}';
    body = JSON.parse(raw || '{}');
  } catch (e) {
    return jsonResp(400, { ok: false, error: 'Invalid JSON body.' });
  }

  const action = String(body.action || (body.session_id ? 'verify_session' : (body.token ? 'verify_token' : 'verify_firebase')));

  // 1. Verify Stripe Checkout Session ID server-side
  if (action === 'verify_session') {
    const sessionId = String(body.session_id || '').trim();
    if (!/^cs_(live|test)_[A-Za-z0-9_]+$/.test(sessionId)) {
      return jsonResp(400, { ok: false, error: 'Invalid Stripe Checkout session_id format.' });
    }
    if (!stripeKey) {
      return jsonResp(503, { ok: false, error: 'STRIPE_SECRET_KEY is not configured in Netlify Environment Variables yet.' });
    }

    try {
      const stripeRes = await getImpl(`https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}`, {
        'Authorization': 'Bearer ' + stripeKey
      });
      if (stripeRes.status !== 200 || !stripeRes.json || !stripeRes.json.id) {
        return jsonResp(402, { ok: false, error: 'Stripe Checkout session not found or unpaid.' });
      }
      const sess = stripeRes.json;
      const isPaid = sess.payment_status === 'paid' || sess.status === 'complete';
      if (!isPaid) {
        return jsonResp(402, { ok: false, error: 'Payment not completed yet.' });
      }

      const email = String((sess.customer_details && sess.customer_details.email) || sess.customer_email || 'pro@ia-codestudio.com').toLowerCase().trim();
      const nowSec = Math.floor(Date.now() / 1000);
      const payload = {
        sub: email,
        plan: 'pro',
        src: 'stripe',
        sid: sess.id.slice(0, 24),
        iat: nowSec,
        exp: nowSec + 35 * 86400
      };
      const signed = signLicenseToken(payload, secretOverride || stripeKey);
      return jsonResp(200, { ok: true, pro: true, token: signed, email, exp: payload.exp, plan: 'pro' });
    } catch (err) {
      return jsonResp(502, { ok: false, error: 'Stripe API verification error.' });
    }
  }

  // 2. Re-verify existing IA1.* License Token
  if (action === 'verify_token') {
    const res = verifyLicenseToken(body.token, secretOverride);
    if (!res.ok) {
      return jsonResp(401, { ok: false, pro: false, error: res.error });
    }
    return jsonResp(200, {
      ok: true,
      pro: true,
      email: res.payload.sub,
      plan: res.payload.plan || 'pro',
      exp: res.payload.exp
    });
  }

  // 3. Verify Firebase ID Token (Admin or Granted Pro list)
  if (action === 'verify_firebase') {
    const headers = (event && event.headers) || {};
    const fb = await verifyFirebaseIdToken(headers.authorization || headers.Authorization, getImpl);
    if (!fb.ok) {
      return jsonResp(401, { ok: false, pro: false, error: fb.error });
    }
    const grantedList = String(process.env.PRO_GRANTED_EMAILS || '')
      .split(',')
      .map(s => s.toLowerCase().trim())
      .filter(Boolean);
    const isAdmin = fb.email === ADMIN_EMAIL && fb.emailVerified;
    const isGranted = fb.emailVerified && grantedList.includes(fb.email);

    if (!isAdmin && !isGranted) {
      return jsonResp(200, { ok: true, pro: false, email: fb.email });
    }

    const nowSec = Math.floor(Date.now() / 1000);
    const payload = {
      sub: fb.email,
      plan: isAdmin ? 'admin' : 'pro',
      src: 'firebase',
      iat: nowSec,
      exp: nowSec + 30 * 86400
    };
    const signed = signLicenseToken(payload, secretOverride);
    return jsonResp(200, { ok: true, pro: true, token: signed, email: fb.email, plan: payload.plan, exp: payload.exp });
  }

  return jsonResp(400, { ok: false, error: 'Unknown action.' });
};
