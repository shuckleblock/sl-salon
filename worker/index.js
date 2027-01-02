/* ==========================================================================
   SL Salon — Cloudflare Worker for Square Appointments Bookings API
   Uses Square OAuth (buyer-level scopes, NO APPOINTMENTS_ALL_WRITE) with
   Cloudflare KV auto-refresh so CreateBooking works on Square Free ($0/mo).

   Endpoints:
     GET  /api/health
     GET  /api/services
     GET  /api/availability?variationId=...&date=YYYY-MM-DD&days=14
     POST /api/bookings
     GET  /oauth/start
     GET  /oauth/callback

   Bindings:
     KV:     SQUARE_KV
     Vars:   SQUARE_LOCATION_ID, SQUARE_APP_ID
     Secret: SQUARE_APP_SECRET (and optional fallback SQUARE_ACCESS_TOKEN)
   ========================================================================== */

const SQUARE_API_BASE = 'https://connect.squareup.com';
const SQUARE_VERSION = '2025-10-16';
const DEFAULT_LOCATION_ID = 'LFPT19E920Q14';
const KV_TOKEN_KEY = 'square_oauth_tokens';

// Buyer-level scopes for Square Free ($0/mo) — intentionally excludes APPOINTMENTS_ALL_WRITE
const OAUTH_SCOPES = [
  'APPOINTMENTS_READ',
  'APPOINTMENTS_WRITE',
  'APPOINTMENTS_ALL_READ',
  'APPOINTMENTS_BUSINESS_SETTINGS_READ',
  'CUSTOMERS_READ',
  'CUSTOMERS_WRITE',
  'ITEMS_READ',
  'MERCHANT_PROFILE_READ'
].join(' ');

const ALLOWED_ORIGINS = new Set([
  'https://shuckleblock.github.io',
  'http://localhost:8080',
  'http://127.0.0.1:8080',
  'http://localhost:3000',
  'http://127.0.0.1:3000'
]);

function corsHeaders(request) {
  const origin = request.headers.get('Origin') || '';
  const allowOrigin = ALLOWED_ORIGINS.has(origin) ? origin : 'https://shuckleblock.github.io';
  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin'
  };
}

function jsonResponse(request, data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...corsHeaders(request),
      ...extraHeaders
    }
  });
}

function htmlResponse(html, status = 200) {
  return new Response(html, {
    status,
    headers: { 'Content-Type': 'text/html; charset=utf-8' }
  });
}

async function refreshOAuthToken(env, refreshToken) {
  const res = await fetch(`${SQUARE_API_BASE}/oauth2/token`, {
    method: 'POST',
    headers: {
      'Square-Version': SQUARE_VERSION,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      client_id: env.SQUARE_APP_ID,
      client_secret: env.SQUARE_APP_SECRET,
      grant_type: 'refresh_token',
      refresh_token: refreshToken
    })
  });
  const payload = await res.json().catch(() => ({}));
  if (!res.ok || !payload.access_token) {
    throw new Error(payload.message || payload.errors?.[0]?.detail || 'Failed to refresh Square OAuth token.');
  }

  const record = {
    access_token: payload.access_token,
    refresh_token: payload.refresh_token || refreshToken,
    expires_at: payload.expires_at,
    merchant_id: payload.merchant_id || '',
    updated_at: new Date().toISOString()
  };

  if (env.SQUARE_KV) {
    await env.SQUARE_KV.put(KV_TOKEN_KEY, JSON.stringify(record));
  }
  return record;
}

async function getSquareToken(env) {
  if (env.SQUARE_KV) {
    const raw = await env.SQUARE_KV.get(KV_TOKEN_KEY);
    if (raw) {
      const stored = JSON.parse(raw);
      const expiresMs = stored.expires_at ? Date.parse(stored.expires_at) : 0;
      const refreshThresholdMs = 24 * 60 * 60 * 1000; // Refresh if within 24h of expiry
      if (stored.access_token && (!expiresMs || expiresMs - Date.now() > refreshThresholdMs)) {
        return { token: stored.access_token, mode: 'oauth', expiresAt: stored.expires_at || null };
      }
      if (stored.refresh_token && env.SQUARE_APP_ID && env.SQUARE_APP_SECRET) {
        const refreshed = await refreshOAuthToken(env, stored.refresh_token);
        return { token: refreshed.access_token, mode: 'oauth', expiresAt: refreshed.expires_at || null };
      }
      if (stored.access_token) {
        return { token: stored.access_token, mode: 'oauth', expiresAt: stored.expires_at || null };
      }
    }
  }

  if (env.SQUARE_ACCESS_TOKEN) {
    return { token: env.SQUARE_ACCESS_TOKEN, mode: 'pat', expiresAt: null };
  }

  throw new Error('Square is not connected yet. Visit /oauth/start to authorize Square.');
}

async function squareFetch(env, path, options = {}) {
  const { token } = await getSquareToken(env);

  const res = await fetch(`${SQUARE_API_BASE}${path}`, {
    method: options.method || 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
      'Square-Version': SQUARE_VERSION,
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    body: options.body ? JSON.stringify(options.body) : undefined
  });

  const payload = await res.json().catch(() => ({}));
  if (!res.ok) {
    const firstErr = payload?.errors?.[0];
    const message = firstErr?.detail || firstErr?.code || `Square API error (${res.status})`;
    const err = new Error(message);
    err.status = res.status;
    err.squareErrors = payload?.errors || [];
    throw err;
  }
  return payload;
}

function normalizePhone(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  if (digits.length === 10) return `+1${digits}`;
  if (digits.length === 11 && digits.startsWith('1')) return `+${digits}`;
  if (digits.length >= 10) return `+${digits}`;
  return '';
}

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

async function handleOAuthStart(request, env, url) {
  if (!env.SQUARE_APP_ID || !env.SQUARE_APP_SECRET || !env.SQUARE_KV) {
    return htmlResponse(
      '<h1>Square OAuth not configured</h1><p>Missing SQUARE_APP_ID, SQUARE_APP_SECRET, or SQUARE_KV binding.</p>',
      500
    );
  }

  const state = crypto.randomUUID();
  await env.SQUARE_KV.put(`oauth_state:${state}`, '1', { expirationTtl: 600 });

  const redirectUri = `${url.origin}/oauth/callback`;
  const authUrl = new URL(`${SQUARE_API_BASE}/oauth2/authorize`);
  authUrl.searchParams.set('client_id', env.SQUARE_APP_ID);
  authUrl.searchParams.set('scope', OAUTH_SCOPES);
  authUrl.searchParams.set('session', 'false');
  authUrl.searchParams.set('state', state);
  authUrl.searchParams.set('redirect_uri', redirectUri);

  return Response.redirect(authUrl.toString(), 302);
}

async function handleOAuthCallback(request, env, url) {
  const error = url.searchParams.get('error');
  if (error) {
    const desc = url.searchParams.get('error_description') || error;
    return htmlResponse(
      `<h1>Square authorization cancelled</h1><p>${desc}</p><p><a href="/oauth/start">Try again</a></p>`,
      400
    );
  }

  const code = (url.searchParams.get('code') || '').trim();
  const state = (url.searchParams.get('state') || '').trim();
  if (!code || !state) {
    return htmlResponse('<h1>Missing code or state</h1><p><a href="/oauth/start">Start over</a></p>', 400);
  }

  const validState = await env.SQUARE_KV.get(`oauth_state:${state}`);
  if (!validState) {
    return htmlResponse(
      '<h1>Expired or invalid authorization state</h1><p><a href="/oauth/start">Try connecting again</a></p>',
      400
    );
  }
  await env.SQUARE_KV.delete(`oauth_state:${state}`);

  const redirectUri = `${url.origin}/oauth/callback`;
  const tokenRes = await fetch(`${SQUARE_API_BASE}/oauth2/token`, {
    method: 'POST',
    headers: {
      'Square-Version': SQUARE_VERSION,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      client_id: env.SQUARE_APP_ID,
      client_secret: env.SQUARE_APP_SECRET,
      code,
      grant_type: 'authorization_code',
      redirect_uri: redirectUri
    })
  });

  const payload = await tokenRes.json().catch(() => ({}));
  if (!tokenRes.ok || !payload.access_token) {
    const detail = payload.message || payload.errors?.[0]?.detail || `HTTP ${tokenRes.status}`;
    return htmlResponse(
      `<h1>Square token exchange failed</h1><p>${detail}</p><p><a href="/oauth/start">Try again</a></p>`,
      500
    );
  }

  await env.SQUARE_KV.put(
    KV_TOKEN_KEY,
    JSON.stringify({
      access_token: payload.access_token,
      refresh_token: payload.refresh_token || '',
      expires_at: payload.expires_at || '',
      merchant_id: payload.merchant_id || '',
      updated_at: new Date().toISOString()
    })
  );

  return htmlResponse(`<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8" /><title>Square Connected — SL Salon</title></head>
<body style="font-family:system-ui,sans-serif;max-width:520px;margin:64px auto;padding:0 24px;color:#1f1a17;">
  <h1>Square Connected</h1>
  <p>SL Salon is now authorized with buyer-level Square Appointments permissions (works on Square Free, auto-refreshes automatically).</p>
  <p><a href="https://shuckleblock.github.io/sl-salon/book.html" style="color:#8b5e3c;font-weight:600;">Open SL Salon Booking Page &rarr;</a></p>
</body>
</html>`);
}

async function fetchTeamMemberId(env, locationId) {
  try {
    const data = await squareFetch(
      env,
      `/v2/bookings/team-member-booking-profiles?bookable_only=true&location_id=${encodeURIComponent(locationId)}`
    );
    const profiles = data.team_member_booking_profiles || [];
    return profiles[0]?.team_member_id || '';
  } catch {
    return '';
  }
}

async function handleGetServices(request, env, locationId) {
  const [defaultTeamMemberId, catalogRes] = await Promise.all([
    fetchTeamMemberId(env, locationId),
    squareFetch(env, '/v2/catalog/search-catalog-items', {
      method: 'POST',
      body: {
        product_types: ['APPOINTMENTS_SERVICE'],
        enabled_location_ids: [locationId],
        limit: 100
      }
    })
  ]);

  const items = catalogRes.items || [];
  const services = [];

  for (const item of items) {
    if (item.is_deleted || !item.item_data) continue;
    const itemName = (item.item_data.name || '').trim();
    const itemDesc = (item.item_data.description_plaintext || item.item_data.description || '').trim();
    const variations = item.item_data.variations || [];

    for (const v of variations) {
      if (v.is_deleted || !v.item_variation_data) continue;
      const vd = v.item_variation_data;
      if (vd.available_for_booking === false) continue;

      const varName = (vd.name || '').trim();
      const fullName =
        varName && varName.toLowerCase() !== 'regular' && varName.toLowerCase() !== itemName.toLowerCase()
          ? `${itemName} — ${varName}`
          : itemName;

      const durationMs = Number(vd.service_duration || 0);
      const durationMinutes = durationMs > 0 ? Math.round(durationMs / 60000) : 60;
      const priceCents =
        vd.price_money && typeof vd.price_money.amount === 'number' ? vd.price_money.amount : null;

      services.push({
        itemId: item.id,
        variationId: v.id,
        variationVersion: v.version,
        name: fullName,
        baseName: itemName,
        slug: slugify(itemName),
        description: itemDesc,
        durationMinutes,
        priceCents,
        currency: vd.price_money?.currency || 'USD',
        pricingType: vd.pricing_type || 'FIXED_PRICING',
        teamMemberIds:
          Array.isArray(vd.team_member_ids) && vd.team_member_ids.length > 0
            ? vd.team_member_ids
            : defaultTeamMemberId
              ? [defaultTeamMemberId]
              : [],
        hasNoShowFee: Boolean(vd.no_show_fee && vd.no_show_fee.amount > 0)
      });
    }
  }

  return jsonResponse(
    request,
    {
      locationId,
      defaultTeamMemberId,
      count: services.length,
      services
    },
    200,
    { 'Cache-Control': 'public, max-age=60' }
  );
}

async function handleGetAvailability(request, env, locationId, url) {
  const variationId = (url.searchParams.get('variationId') || '').trim();
  if (!variationId) {
    return jsonResponse(request, { error: 'Missing required query parameter: variationId' }, 400);
  }

  const daysRaw = Number(url.searchParams.get('days') || '14');
  const days = Math.max(1, Math.min(28, Number.isFinite(daysRaw) ? Math.floor(daysRaw) : 14));

  const dateParam = (url.searchParams.get('date') || '').trim();
  const now = new Date();

  let startDate;
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateParam)) {
    const parsed = new Date(`${dateParam}T05:00:00Z`);
    startDate = parsed.getTime() > now.getTime() ? parsed : new Date(now.getTime() + 5 * 60 * 1000);
  } else {
    startDate = new Date(now.getTime() + 5 * 60 * 1000);
  }

  const endDate = new Date(startDate.getTime() + days * 24 * 60 * 60 * 1000);

  const segmentFilter = {
    service_variation_id: variationId
  };

  const teamMemberId = (url.searchParams.get('teamMemberId') || '').trim();
  if (teamMemberId) {
    segmentFilter.team_member_id_filter = { any: [teamMemberId] };
  }

  const availRes = await squareFetch(env, '/v2/bookings/availability/search', {
    method: 'POST',
    body: {
      query: {
        filter: {
          start_at_range: {
            start_at: startDate.toISOString(),
            end_at: endDate.toISOString()
          },
          location_id: locationId,
          segment_filters: [segmentFilter]
        }
      }
    }
  });

  const rawSlots = availRes.availabilities || [];
  const slots = rawSlots
    .map((a) => {
      const seg = a.appointment_segments?.[0];
      if (!seg) return null;
      return {
        startAt: a.start_at,
        locationId: a.location_id || locationId,
        durationMinutes: seg.duration_minutes,
        serviceVariationId: seg.service_variation_id,
        serviceVariationVersion: seg.service_variation_version,
        teamMemberId: seg.team_member_id
      };
    })
    .filter(Boolean);

  return jsonResponse(request, {
    locationId,
    variationId,
    startAt: startDate.toISOString(),
    endAt: endDate.toISOString(),
    count: slots.length,
    slots
  });
}

async function findOrCreateCustomer(env, { firstName, lastName, email, phone }) {
  const cleanEmail = (email || '').trim().toLowerCase();
  const cleanPhone = normalizePhone(phone);

  if (cleanEmail) {
    const searchRes = await squareFetch(env, '/v2/customers/search', {
      method: 'POST',
      body: {
        limit: 1,
        query: {
          filter: {
            email_address: { exact: cleanEmail }
          }
        }
      }
    });
    if (searchRes.customers?.[0]?.id) {
      return searchRes.customers[0].id;
    }
  }

  if (cleanPhone) {
    const searchRes = await squareFetch(env, '/v2/customers/search', {
      method: 'POST',
      body: {
        limit: 1,
        query: {
          filter: {
            phone_number: { exact: cleanPhone }
          }
        }
      }
    });
    if (searchRes.customers?.[0]?.id) {
      return searchRes.customers[0].id;
    }
  }

  const createBody = {
    idempotency_key: crypto.randomUUID(),
    given_name: firstName.trim(),
    family_name: (lastName || '').trim()
  };
  if (cleanEmail) createBody.email_address = cleanEmail;
  if (cleanPhone) createBody.phone_number = cleanPhone;

  const created = await squareFetch(env, '/v2/customers', {
    method: 'POST',
    body: createBody
  });
  return created.customer?.id;
}

async function handleCreateBooking(request, env, locationId) {
  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse(request, { error: 'Invalid JSON request body.' }, 400);
  }

  const {
    variationId,
    variationVersion,
    startAt,
    durationMinutes,
    teamMemberId,
    firstName,
    lastName,
    email,
    phone,
    note
  } = body || {};

  if (!variationId || !startAt) {
    return jsonResponse(request, { error: 'Please select a service and appointment time.' }, 400);
  }
  if (!firstName || !String(firstName).trim()) {
    return jsonResponse(request, { error: 'Please enter your first name.' }, 400);
  }
  if ((!email || !String(email).trim()) && (!phone || !String(phone).trim())) {
    return jsonResponse(request, { error: 'Please enter your email address or phone number.' }, 400);
  }

  const resolvedTeamMemberId = teamMemberId || (await fetchTeamMemberId(env, locationId));
  if (!resolvedTeamMemberId) {
    return jsonResponse(
      request,
      { error: 'Unable to resolve stylist profile. Please call (734) 355-6205 to book.' },
      500
    );
  }

  const customerId = await findOrCreateCustomer(env, {
    firstName: String(firstName),
    lastName: String(lastName || ''),
    email: String(email || ''),
    phone: String(phone || '')
  });

  if (!customerId) {
    return jsonResponse(request, { error: 'Could not create customer profile in Square.' }, 500);
  }

  const segment = {
    service_variation_id: String(variationId),
    team_member_id: String(resolvedTeamMemberId)
  };
  if (durationMinutes && Number(durationMinutes) > 0) {
    segment.duration_minutes = Number(durationMinutes);
  }
  if (variationVersion !== undefined && variationVersion !== null && variationVersion !== '') {
    segment.service_variation_version = Number(variationVersion);
  }

  const bookingPayload = {
    idempotency_key: crypto.randomUUID(),
    booking: {
      location_id: locationId,
      start_at: String(startAt),
      customer_id: customerId,
      location_type: 'BUSINESS_LOCATION',
      appointment_segments: [segment]
    }
  };

  if (note && String(note).trim()) {
    bookingPayload.booking.customer_note = String(note).trim().slice(0, 500);
  }

  const created = await squareFetch(env, '/v2/bookings', {
    method: 'POST',
    body: bookingPayload
  });

  const b = created.booking || {};
  return jsonResponse(
    request,
    {
      ok: true,
      booking: {
        id: b.id,
        status: b.status,
        startAt: b.start_at,
        locationId: b.location_id,
        durationMinutes: b.appointment_segments?.[0]?.duration_minutes || durationMinutes || 60
      }
    },
    201
  );
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(request) });
    }

    const url = new URL(request.url);
    const locationId = env.SQUARE_LOCATION_ID || DEFAULT_LOCATION_ID;

    try {
      if (url.pathname === '/oauth/start' && request.method === 'GET') {
        return await handleOAuthStart(request, env, url);
      }

      if (url.pathname === '/oauth/callback' && request.method === 'GET') {
        return await handleOAuthCallback(request, env, url);
      }

      if (url.pathname === '/api/health' && request.method === 'GET') {
        let authMode = 'none';
        let tokenExpiresAt = null;
        try {
          const info = await getSquareToken(env);
          authMode = info.mode;
          tokenExpiresAt = info.expiresAt;
        } catch {
          authMode = 'none';
        }
        return jsonResponse(request, {
          ok: true,
          locationId,
          authMode,
          oauthConfigured: Boolean(env.SQUARE_APP_ID && env.SQUARE_APP_SECRET && env.SQUARE_KV),
          tokenExpiresAt
        });
      }

      if (url.pathname === '/api/services' && request.method === 'GET') {
        return await handleGetServices(request, env, locationId);
      }

      if (url.pathname === '/api/availability' && request.method === 'GET') {
        return await handleGetAvailability(request, env, locationId, url);
      }

      if (url.pathname === '/api/bookings' && request.method === 'POST') {
        return await handleCreateBooking(request, env, locationId);
      }

      return jsonResponse(request, { error: 'Not found' }, 404);
    } catch (err) {
      const status = err.status && err.status >= 400 && err.status < 600 ? err.status : 500;
      return jsonResponse(
        request,
        {
          error: err.message || 'Unexpected error communicating with Square.'
        },
        status
      );
    }
  }
};
