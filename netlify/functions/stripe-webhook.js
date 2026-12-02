/**
 * Netlify Serverless Function: Official Stripe Webhook Receiver for ia-codestudio.com
 * Verifies Stripe-Signature header using HMAC-SHA256 + timingSafeEqual (5-min replay guard).
 * Set STRIPE_WEBHOOK_SECRET in Netlify Environment Variables (whsec_...).
 */
const crypto = require('crypto');

function verifyStripeSignature(rawBody, sigHeader, secret) {
  if (!rawBody || !sigHeader || !secret) return false;
  const parts = String(sigHeader).split(',').reduce((acc, kv) => {
    const idx = kv.indexOf('=');
    if (idx > 0) acc[kv.slice(0, idx).trim()] = kv.slice(idx + 1).trim();
    return acc;
  }, {});
  const timestamp = parseInt(parts.t, 10);
  const v1 = parts.v1;
  if (!timestamp || !v1) return false;

  // Reject replay timestamps older than 5 minutes
  const nowSec = Math.floor(Date.now() / 1000);
  if (Math.abs(nowSec - timestamp) > 300) return false;

  const expected = crypto
    .createHmac('sha256', secret)
    .update(`${timestamp}.${rawBody}`, 'utf8')
    .digest('hex');

  const a = Buffer.from(v1, 'utf8');
  const b = Buffer.from(expected, 'utf8');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

exports.verifyStripeSignature = verifyStripeSignature;

exports.handler = async (event, _context, deps = {}) => {
  const method = String((event && event.httpMethod) || 'GET').toUpperCase();
  if (method !== 'POST') {
    return { statusCode: 405, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ok: false, error: 'Method Not Allowed' }) };
  }

  const secret = deps.webhookSecret !== undefined ? deps.webhookSecret : (process.env.STRIPE_WEBHOOK_SECRET || '');
  if (!secret) {
    return { statusCode: 503, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ok: false, error: 'STRIPE_WEBHOOK_SECRET not configured.' }) };
  }

  const rawBody = event && event.body
    ? (event.isBase64Encoded ? Buffer.from(event.body, 'base64').toString('utf8') : String(event.body))
    : '';
  const headers = (event && event.headers) || {};
  const sigHeader = headers['stripe-signature'] || headers['Stripe-Signature'] || '';

  if (!verifyStripeSignature(rawBody, sigHeader, secret)) {
    return { statusCode: 400, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ok: false, error: 'Invalid Stripe-Signature.' }) };
  }

  let stripeEvent = {};
  try {
    stripeEvent = JSON.parse(rawBody);
  } catch (e) {
    return { statusCode: 400, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ok: false, error: 'Malformed JSON.' }) };
  }

  const evtType = String(stripeEvent.type || '');
  const obj = (stripeEvent.data && stripeEvent.data.object) || {};
  const customerEmail = String((obj.customer_details && obj.customer_details.email) || obj.customer_email || '').toLowerCase().trim();

  if (evtType === 'checkout.session.completed' || evtType === 'invoice.payment_succeeded') {
    console.log('[STRIPE WEBHOOK] Pro subscription active:', evtType, customerEmail || obj.id);
  } else if (evtType === 'customer.subscription.deleted' || evtType === 'invoice.payment_failed') {
    console.log('[STRIPE WEBHOOK] Pro subscription ended/failed:', evtType, customerEmail || obj.id);
  }

  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ok: true, received: evtType })
  };
};
