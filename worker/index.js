/* ==========================================================================
   SL Salon — Cloudflare Worker for Square Appointments Bookings API
   Handles:
     GET  /api/health
     GET  /api/services
     GET  /api/availability?variationId=...&date=YYYY-MM-DD&days=14
     POST /api/bookings
   Secrets (set in Cloudflare, never committed):
     SQUARE_ACCESS_TOKEN
   Vars:
     SQUARE_LOCATION_ID (defaults to LFPT19E920Q14)
   ========================================================================== */

const SQUARE_API_BASE = 'https://connect.squareup.com';
const SQUARE_VERSION = '2025-10-16';
const DEFAULT_LOCATION_ID = 'LFPT19E920Q14';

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

async function squareFetch(env, path, options = {}) {
  if (!env.SQUARE_ACCESS_TOKEN) {
    throw new Error('Square API token is not configured on this worker.');
  }

  const res = await fetch(`${SQUARE_API_BASE}${path}`, {
    method: options.method || 'GET',
    headers: {
      Authorization: `Bearer ${env.SQUARE_ACCESS_TOKEN}`,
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
    // Anchor at 06:00 UTC (~midnight America/Chicago) and clamp to now + 5m if in the past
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

  // 1. Search by email first, then phone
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

  // 2. Create a new Square customer profile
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
      if (url.pathname === '/api/health' && request.method === 'GET') {
        return jsonResponse(request, {
          ok: true,
          locationId,
          tokenConfigured: Boolean(env.SQUARE_ACCESS_TOKEN)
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
