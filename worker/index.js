// BEGIN GENERATED PMG_YARD_PRICES:COLLECTED_CONCRETE
const COLLECTED_CONCRETE_RATES = {"Collected concrete - Quarried": 130, "Collected concrete - Recycled": 120};
const COLLECTED_CONCRETE_HALF_RATES = {"Collected concrete - Quarried": 90, "Collected concrete - Recycled": 80};
const COLLECTED_CONCRETE_MIN_M3 = 0.5;
function collectedConcreteQuote(material, quantity, unit) {
  const rate = COLLECTED_CONCRETE_RATES[String(material || '').trim()];
  if (rate === undefined) return null;
  const q = Number(quantity);
  if (!['m3', 'm³'].includes(String(unit || '').toLowerCase()) || !Number.isFinite(q) || q < COLLECTED_CONCRETE_MIN_M3) return {error:'Collected concrete minimum is 0.5 m³; enter quantity in m³.'};
  const half = COLLECTED_CONCRETE_HALF_RATES[String(material).trim()];
  const amount = q < 1 ? half + (q - 0.5) * 2 * (rate - half) : q * rate;
  return {amount:Math.round((amount + Number.EPSILON) * 100) / 100, rate, source:material.toLowerCase().endsWith('quarried') ? 'quarried' : 'recycled', quantity:q};
}
// END GENERATED PMG_YARD_PRICES:COLLECTED_CONCRETE
const API_KEY = 'pmg2026driver';
const WORKER_BUILD_ID = '20261202-simon-concrete-r1';
const WORKER_RUNTIME_PATCH_ID = '20261021-distinct-trip-pricing-r1';
const DRIVER_API_CONTRACT = 'pmg-driver-api-v2';
const HT_BASE = 'https://httms.azurewebsites.net';
const DEFAULT_TMS = 'd80fd468-e802-492d-b73c-e09ab51bee88';
const PLANT_SNAPSHOT_KEY = 'plant:snapshot:v1';
const PLANT_MANUAL_EVENTS_KEY = 'plant:manual-events:v1';
const PLANT_ASSET_OVERRIDES_KEY = 'plant:asset-overrides:v1';
const PLANT_FILTER_OVERRIDES_KEY = 'plant:filter-overrides:v1';
const PLANT_PUSH_SUBSCRIPTIONS_KEY = 'plant:push-subscriptions:v1';
const PLANT_PUSH_LAST_RUN_KEY = 'plant:push-last-run:v1';
const PLANT_ALERT_ACKNOWLEDGEMENTS_KEY = 'plant:alert-acknowledgements:v1';
const HAULTECH_REFRESH_HEALTH_KEY = 'haultech-refresh-health:v1';
const HAULTECH_AUTH_CACHE_MS = 5 * 60 * 1000;
const DEFAULT_PLANT_SERVICE_INTERVAL_HOURS = 500;
const PLANT_SERVICE_INTERVAL_HOURS = new Set([250, 500, 750, 1000]);
const DEFAULT_VEHICLE_SERVICE_INTERVAL_MILES = 10000;
const VEHICLE_SERVICE_INTERVAL_MILES = new Set([6000, 10000, 12000, 15000, 20000]);
const PLANT_SERVICE_INTERVAL_MONTHS = 12;
const PLANT_DATE_DUE_SOON_DAYS = 30;
const PLANT_HOURS_DUE_SOON = 50;
const VEHICLE_MILEAGE_DUE_SOON = 1000;
const DEFAULT_WHEEL_TORQUE_NM = 625;
const PLANT_PUSH_PUBLIC_KEY = 'BBrGpBo1MQlimftjiJvZMfQEf4UK78_fb0_As8BqmVeyCCubZOlcK1SxS18NEVGkCm4jnBzBdkfQ9dQ10d1pe4Y';
const PLANT_PUSH_SUBJECT = 'mailto:info@pm-groundworks.co.uk';
const PLANT_PUSH_CRON = '*/30 6-8 * * *';
const PLANT_PUSH_ALERT_DAYS = new Set([30, 15, 2, 0]);
const HAULTECH_CUSTOMERS_KEY = 'customers';
const HAULTECH_CUSTOMERS_HEALTH_KEY = 'haultech-customers-health:v1';
const ANDRE_OLD_CUSTOMER_ID = 'e7e107bf-3f3a-4596-83a6-caf3ea9995ac';
const ANDRE_BUSINESS_CUSTOMER_ID = '843a4757-786b-4d67-bc3c-c3b1e563c2fa';
const ANDRE_BUSINESS_NAME = 'Andrews Paving and Landscaping Limited';
const IAN_CARTER_CUSTOMER_ID = '39ba827d-b6da-4903-94c8-fdec4b76cced';
const IAN_CARTER_ALIASES = ["Carter's Landscapes", 'Carters Landscapes', 'Carter Landscapes'];
const W_ROBINSON_CUSTOMER_ID = '0424b2a9-2b2c-4ad3-86b5-c2fbcd84d915';
const W_ROBINSON_ALIASES = ['W Robinson', 'Robbies', 'Robbings'];
const GARSTANG_GROUND_CUSTOMER_ID = '529827d7-2caf-414e-8ced-101832aafdd7';
const GARSTANG_GROUND_ALIASES = ['GGSLTD', 'Garstang Grab', 'Garstang Ground Services'];
const P_BAKER_CUSTOMER_ID = 'f3504eff-30f2-48f8-a10b-87ffc9923cea';
const P_BAKER_ALIASES = ['PB Groundworks', 'P B Groundworks'];
const RESOURCE_RECYCLING_CUSTOMER_ID = 'a1d6a399-4dda-4205-9383-f459669c381c';
const RESOURCE_RECYCLING_ALIASES = ['RRS', 'Duncan', 'Duncan Clitheroe', 'Resource Recycling'];
const YARD_CUSTOMERS_PIN = '2312';
const JOB_TYPE_STD = '4cbd566c-7fd6-41e2-b11a-29a5116457e2';
const SERVICE_LEVEL_STD = '6c19efc0-0664-41df-a2f3-ad2375659a66';
const YARD_ADDRESS = {
  line1: 'PM Groundworks Yard, Sower Carr Lane, FY6 9DJ',
  line3: 'Hambleton',
  line4: 'Lancashire',
  postcode: 'FY6 9DJ',
  country: 'United Kingdom',
};

let haultechAuthCache = null;

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, PUT, POST, PATCH, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-PMG-Key, X-PMG-Admin-Key',
};

function corsResponse(body, status = 200, extra = {}) {
  return new Response([204, 205, 304].includes(status) ? null : body, {
    status,
    headers: { ...CORS_HEADERS, 'Content-Type': 'application/json', ...extra },
  });
}

function unauthorized() {
  return corsResponse(JSON.stringify({ error: 'Unauthorized' }), 401);
}

function hasAdminKey(request, env) {
  const expected = String(env.PMG_DRIVER_SYNC_ADMIN_KEY || '').trim();
  const supplied = String(request.headers.get('X-PMG-Admin-Key') || '').trim();
  return Boolean(expected) && supplied === expected;
}

function notFound() {
  return corsResponse(JSON.stringify({ error: 'Not found' }), 404);
}

function safeJsonParse(text, fallback = null) {
  try {
    return text ? JSON.parse(text) : fallback;
  } catch {
    return fallback;
  }
}

function badStoredData(name) {
  return corsResponse(JSON.stringify({ error: `bad_${name}_data` }), 500);
}

function isValidIsoDate(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value || '');
}

function safePathParam(value) {
  let decoded;
  try {
    decoded = decodeURIComponent(value || '');
  } catch {
    return null;
  }
  if (!decoded || decoded.length > 128) return null;
  if (!/^[A-Za-z0-9._:-]+$/.test(decoded)) return null;
  return decoded;
}

function queryPath(path, params) {
  const qs = new URLSearchParams(params);
  return `${path}?${qs.toString()}`;
}

function jobStatusIndexKey(date) {
  return `job-status-index:${date}`;
}

function cleanText(value, maxLen = 1000) {
  if (value === undefined || value === null) return '';
  return String(value).replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

function extractAddedByFromText(value) {
  const text = cleanText(value, 2000);
  if (!text) return '';
  const match = text.match(/\badded\s+by\s+([^|:/]+(?:\s+[^|:/]+)*?)(?:\s*\/\s*[^|:]*)?(?:\s*(?:\||:|$))/i);
  return match ? cleanText(match[1], 120) : '';
}

function extractVehicleFromText(value) {
  const text = cleanText(value, 2000).toUpperCase();
  if (!text) return '';
  const known = Object.keys(DRIVER_APP_VEHICLE_IDS_BY_REG || {}).find(reg => text.includes(reg));
  if (known) return known;
  const match = text.match(/\b[A-Z]{2}\d{2}[A-Z]{3}\b/);
  return match ? match[0] : '';
}

const DRIVER_APP_DRIVER_IDS_BY_NAME = {
  'john bowman': 'f5c31070-2945-408a-bc7a-0245159a191a',
  'richard whittaker': '201938f2-da93-4987-bd42-32342fcce78f',
  'andrew whittaker': 'd6795d54-a5f4-441b-b09a-df06558f7154',
  'neil antony': '42374caa-5cf2-446e-823e-a40e9d2a2d28',
  'neil anthony': '42374caa-5cf2-446e-823e-a40e9d2a2d28',
  'neil may': '42374caa-5cf2-446e-823e-a40e9d2a2d28',
  'ian slater': '0c472976-88ac-4610-bccb-e5b9ffde707c',
  'paul locket': '2b5eab8a-0602-47b8-b242-28ef37eb6c2d',
};

const DRIVER_APP_VEHICLE_IDS_BY_REG = {
  EY15BOV: '3acf3f0b-462d-4b75-9072-3f0890ea036a',
  BT66ZJO: 'b4db6d54-b090-4274-9799-7ac1812ba3a7',
  YJ13GRF: 'fdc27b69-6da3-41fc-8492-d349a2538191',
  PN25FLF: '695b915e-d817-476c-b3e1-a1768233edd9',
  PN25AMU: '31aa7aef-e40a-4095-b796-e8ed80639aa8',
  LL21HJJ: '112689c0-e2f4-4e32-9bfb-8e4fa24bb422',
};

const VOLUMETRIC_CONCRETE_VEHICLES = new Set(['LL21HJJ', 'PN25FLF']);
const INTERNAL_PMG_EIGHT_WHEELER_VEHICLES = new Set(['PN25AMU', 'YJ13GRF']);
const INTERNAL_PMG_ARTIC_VEHICLES = new Set(['BT66ZJO']);
const CONCRETE_RATES = {
  recycled: { over3: 135, under3: 155 },
  quarried: { over3: 145, under3: 165 },
};
const CONCRETE_SMALL_LOAD_THRESHOLD_M3 = 3.5;
const CONCRETE_SUB_HALF_M3_MULTIPLIER = 1.75;
const CONCRETE_SUB_POINT_EIGHT_M3_MULTIPLIER = 1.25;
const CONCRETE_PRICE_API = 'https://pmg-concrete-price.jimpmgr.workers.dev/api/quote';
const PM_GROUNDWORKS_CUSTOMER_ID = '6861767c-4418-45ec-ac56-a0673ecce127';
const WYRE_BUILDING_SUPPLIES_CUSTOMER_ID = '650fea1c-aa1d-47f5-891e-77300886eef4';
// Exact customer/material totals observed in the live Haultech diary, 1 June-30 July 2026.
// Concrete is deliberately excluded: Wyre concrete history is route/quantity dependent.
const WYRE_COMPLETION_MATERIAL_RATES = [
  { key: 'recycled_6f2', rate: 12, matches: material => ['6f2', '6f2 crush', '6f2 crushed concrete', 'crush', 'recycled 6f2', 'recycled crush'].includes(material) },
  { key: 'clean_stone', rate: 33.68, matches: material => ['20mm clean stone', '20mm s s', '10mm s s', '6mm s s'].includes(material) },
  { key: 'granite_dust', rate: 33.5, matches: material => material === 'granite dust' },
];
const GEOAPIFY_AUTOCOMPLETE_URL = 'https://api.geoapify.com/v1/geocode/autocomplete';
const ADDRESS_SEARCH_DAILY_LIMIT = 2500;

function compactToken(value) {
  return String(value || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
}

function normaliseUkPostcode(value) {
  const compact = cleanText(value, 16).toUpperCase().replace(/\s+/g, '');
  if (!/^[A-Z]{1,2}\d[A-Z\d]?\d[A-Z]{2}$/.test(compact)) return '';
  return `${compact.slice(0, -3)} ${compact.slice(-3)}`;
}

function normaliseStructuredAddress(body, kind, fallbackText = '') {
  const source = body?.[`${kind}Address`];
  const address = source && typeof source === 'object' && !Array.isArray(source) ? source : {};
  const prefix = kind === 'collection' ? 'collection' : 'delivery';
  const line1 = cleanText(address.line1 || body?.[`${prefix}AddressLine1`] || fallbackText, 240);
  const line2 = cleanText(address.line2 || body?.[`${prefix}AddressLine2`], 240);
  const line3 = cleanText(address.line3 || body?.[`${prefix}AddressLine3`], 120);
  const line4 = cleanText(address.line4 || body?.[`${prefix}AddressLine4`], 120);
  const postcode = normaliseUkPostcode(address.postcode || body?.[`${prefix}Postcode`]);
  const country = cleanText(address.country || body?.[`${prefix}Country`] || 'United Kingdom', 80);
  const formattedAddress = cleanText(address.formattedAddress || body?.[`${prefix}FormattedAddress`] || fallbackText, 500);
  const placeId = cleanText(address.placeId || body?.[`${prefix}PlaceId`], 220);
  return { line1, line2, line3, line4, postcode, country, formattedAddress, placeId };
}

function structuredAddressFromGeoapifyPlace(place) {
  const streetAddress = cleanText([place?.housenumber, place?.street].filter(Boolean).join(' '), 240);
  const line1 = cleanText(place?.name || place?.address_line1 || streetAddress, 240);
  const line2 = place?.name && streetAddress && line1.toLowerCase() !== streetAddress.toLowerCase()
    ? streetAddress
    : '';
  return {
    line1,
    line2,
    line3: cleanText(place?.town || place?.village || place?.city || place?.suburb, 120),
    line4: cleanText(place?.county || place?.state, 120),
    postcode: normaliseUkPostcode(place?.postcode),
    country: cleanText(place?.country || 'United Kingdom', 80),
    formattedAddress: cleanText(place?.formatted, 500),
    placeId: cleanText(place?.place_id || place?.datasource?.raw?.place_id || place?.datasource?.raw?.osm_id, 220),
    latitude: Number(place?.lat) || null,
    longitude: Number(place?.lon) || null,
  };
}

async function reserveAddressSearchUsage(env) {
  const day = new Date().toISOString().slice(0, 10);
  const key = `address-search-count:${day}`;
  const count = Number(await env.PMG_DATA.get(key)) || 0;
  if (count >= ADDRESS_SEARCH_DAILY_LIMIT) return false;
  await env.PMG_DATA.put(key, String(count + 1), { expirationTtl: 3 * 24 * 60 * 60 });
  return true;
}

async function geoapifyRequest(env, input) {
  const apiKey = cleanText(env.GEOAPIFY_API_KEY, 300);
  if (!apiKey) return { ok: false, status: 503, error: 'address_search_not_configured' };
  if (!await reserveAddressSearchUsage(env)) {
    return { ok: false, status: 429, error: 'address_search_daily_limit' };
  }
  const url = new URL(GEOAPIFY_AUTOCOMPLETE_URL);
  url.searchParams.set('text', input);
  url.searchParams.set('format', 'json');
  url.searchParams.set('filter', 'countrycode:gb');
  url.searchParams.set('bias', 'proximity:-2.94882,53.885484');
  url.searchParams.set('lang', 'en');
  url.searchParams.set('limit', '6');
  url.searchParams.set('apiKey', apiKey);
  const response = await fetch(url.toString(), { headers: { 'Accept': 'application/json' } });
  const payload = safeJsonParse(await response.text(), {});
  if (!response.ok) {
    return {
      ok: false,
      status: response.status === 429 ? 429 : 502,
      error: cleanText(payload?.message || payload?.error || `geoapify_http_${response.status}`, 300),
    };
  }
  return { ok: true, payload };
}

function normaliseAddressMatchText(value) {
  return cleanText(value, 500).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

async function resolveDeliveryPostcodeFromAddress(env, delivery) {
  const addressLine = normaliseAddressMatchText(delivery?.line1);
  const locality = normaliseAddressMatchText(delivery?.line3);
  const county = normaliseAddressMatchText(delivery?.line4);
  if (!env || !addressLine || (!locality && !county)) {
    return { ok: false, reason: 'address_not_specific_enough' };
  }
  const seenParts = new Set();
  const input = [delivery.line1, delivery.line2, delivery.line3, delivery.line4, delivery.country]
    .map(value => cleanText(value, 240))
    .filter(value => {
      const key = normaliseAddressMatchText(value);
      if (!key || seenParts.has(key)) return false;
      seenParts.add(key);
      return true;
    })
    .join(', ');
  const result = await geoapifyRequest(env, input);
  if (!result.ok) return { ok: false, reason: result.error || 'address_lookup_failed' };

  const exactMatches = safeArray(result.payload?.results).map((place, index) => {
    const address = structuredAddressFromGeoapifyPlace(place);
    const candidateLines = [place?.name, place?.address_line1, place?.street, address.line1, address.line2]
      .map(normaliseAddressMatchText)
      .filter(Boolean);
    const context = normaliseAddressMatchText([
      place?.address_line2,
      place?.suburb,
      place?.village,
      place?.town,
      place?.city,
      place?.county,
      place?.state,
      place?.formatted,
      address.formattedAddress,
    ].filter(Boolean).join(' '));
    const exactLine = candidateLines.includes(addressLine);
    const localityMatch = locality && context.includes(locality);
    const countyMatch = county && context.includes(county);
    return { address, index, exactLine, localityMatch: Boolean(localityMatch), countyMatch: Boolean(countyMatch) };
  }).filter(item => item.address.postcode && item.exactLine && (item.localityMatch || item.countyMatch));

  if (!exactMatches.length) return { ok: false, reason: 'no_exact_address_match' };
  exactMatches.sort((a, b) => Number(b.localityMatch) - Number(a.localityMatch) || a.index - b.index);
  const selected = exactMatches[0].address;
  return {
    ok: true,
    postcode: selected.postcode,
    formattedAddress: selected.formattedAddress,
    placeId: selected.placeId,
    source: 'geoapify_exact_address',
  };
}


// Total pour duration is distinct from legacy explicitly chargeable waiting.
function resolveConcretePourTime(body) {
  const raw = body.pourMinutes;
  if (raw !== undefined && raw !== null && String(raw).trim() !== '') {
    const minutes = Number(raw);
    if (!Number.isFinite(minutes) || minutes < 0 || minutes > 600) return { review: true, reason: 'invalid_pour_time' };
    return { minutes, source: 'driver_total_pour_minutes' };
  }
  const text = String(body.driverNotes || body.notes || '').toLowerCase();
  if (/\b(?:not|didn't|did not|estimate|estimated|expected|might|maybe|about|roughly)\b|-\d/.test(text) && /\bpour/.test(text)) return {review:true,reason:'pour_time_needs_total_minutes'};
  const duration = '(?:\\d+(?:\\.\\d+)?\\s*(?:hours?|hrs?|h)(?:\\s*(?:and\\s*)?\\d+\\s*(?:minutes?|mins?|m))?|\\d+(?:\\.\\d+)?\\s*(?:minutes?|mins?)|an?\\s+hour(?:\\s+and\\s+a\\s+half)?|one\\s+hour(?:\\s+and\\s+a\\s+half)?)';
  const patterns = [new RegExp('(?:pour(?:ing)?(?:\\s+time)?\\s*(?:took|was|:|=)?\\s*)('+duration+')','g'),new RegExp('('+duration+')\\s*(?:to\\s+pour|pour\\b)','g')];
  const values=[];
  for (const re of patterns) for (const match of text.matchAll(re)) {
    const value=match[1]; let minutes;
    if (/^(?:an?|one)\s+hour/.test(value)) minutes=/half/.test(value)?90:60;
    else {
      const h=value.match(/(\d+(?:\.\d+)?)\s*(?:hours?|hrs?|h)\b/);
      const m=value.match(/(\d+(?:\.\d+)?)\s*(?:minutes?|mins?|m)\b/);
      minutes=(h?Number(h[1])*60:0)+(m?Number(m[1]):0);
    }
    values.push(minutes);
  }
  const unique=[...new Set(values)];
  if (unique.length>1 || unique.some(n=>n<0||n>600)) return {review:true,reason:'ambiguous_pour_time'};
  if (unique.length===1) return {minutes:unique[0],source:'explicit_pour_duration_in_driver_note'};
  if (/\bpour(?:ing)?\b/.test(text) && /\b(?:hours?|hrs?|minutes?|mins?|half)\b/.test(text)) return {review:true,reason:'pour_time_needs_total_minutes'};
  return {minutes:null,source:'not_recorded'};
}

function concreteWaitingChargeNote(extraMinutes, amount) {
  if (!(Number(extraMinutes)>0) || !(Number(amount)>0)) return '';
  return `Waiting time: ${Number(extraMinutes)} minutes at £1/minute; £${Number(amount).toFixed(2)} ex VAT (included in job total).`;
}

function setConcreteWaitingChargeNote(notes, extraMinutes, amount) {
  const kept=String(notes||'').split('|').map(x=>x.trim()).filter(x=>x && !/^Waiting time: [\d.]+ minutes at £1\/minute; £[\d.]+ ex VAT \(included in job total\)\.$/.test(x));
  const line=concreteWaitingChargeNote(extraMinutes,amount);
  if(line) kept.push(line);
  return kept.join(' | ');
}

async function priceRecordedConcretePour(job, quantity, env, concreteType, timing) {
  if (AGREED_COMPLETION_POLICY.manual_job_holds?.[String(job.jobId)]) return {job,changed:false,reviewRequired:true,reason:'manual_job_hold'};
  const unchanged = reason => ({job,changed:false,reviewRequired:true,reason});
  if (timing.review) return unchanged(timing.reason);
  if (timing.minutes === null || !isDeliveredConcreteJob(job) || jobCustomerId(job)===PM_GROUNDWORKS_CUSTOMER_ID) return null;
  if (jobCustomerId(job)===WYRE_BUILDING_SUPPLIES_CUSTOMER_ID) return unchanged('pour_time_manual_agreement');
  const notes=String(job.accountNotes||'')+' '+String(job.trafficNotes||'');
  if (/\b(?:paid|cash|agreed|negotiated|fixed price)\b/i.test(notes.replace(/\bnot\s+paid\b/ig,''))) return unchanged('pour_time_paid_or_agreed_price');
  if (!env?.PMG_DATA || !job.id || !Array.isArray(job.consignments) || !job.consignments.length || job.consignments.some(c=>c.invoicedCount!==0||c.invoiceExportCount!==0)) return unchanged('pour_time_invoice_state_required');
  try {
    const response=await htFetch(env,`/api/Invoice/GetOldInvoices?jobId=${encodeURIComponent(job.id)}`);
    if(!response.ok) return unchanged('pour_time_invoice_history_unavailable');
    const history=await response.json();
    if(!Array.isArray(history)||history.length) return unchanged('pour_time_invoice_history_hold');
    const key=`concrete-pour-price:${job.id}`;
    const previous=await env.PMG_DATA.get(key,'json');
    const current=Number(job.quotedPrice||job.totalPrice||0);
    let baseAmount;
    const pricingVersion = jobCustomerId(job)===CUSTOMER_CONCRETE_AGREEMENT.customerId ? CUSTOMER_CONCRETE_AGREEMENT.version : '6 October 2026';
    if(previous && previous.totalExVat===current && previous.pricingVersion===pricingVersion && previous.quantity===Number(quantity) && previous.concreteType===concreteType) baseAmount=previous.baseAmount;
    else {
      const body=completionPricingBody(job);
      if(concreteType) body.concreteType=concreteType;
      const source=inferConcreteType(body);
      if(!source) return unchanged('concrete_type_missing');
      body.pourMinutes=0;
      const price=await concreteDeliveryPrice(body,quantity,source,{}, {requirePostcode:true,env});
      if(!price.useQuotedPrice) return unchanged('pour_time_base_price_unavailable');
      baseAmount=price.quotedPrice;
      // A different existing price may already include waiting or be negotiated.
      if(jobHasExistingPrice(job) && (job.useQuotedPrice!==true || current!==baseAmount || Number(job.totalPrice)!==baseAmount)) return unchanged('pour_time_existing_price_review');
    }
    const extraMinutes=Math.max(0,timing.minutes-45);
    const totalExVat=Math.round((baseAmount+extraMinutes)*100)/100;
    const receipt={schema:'pmg.concrete-pour-price.v1',jobId:job.id,pricingVersion,quantity:Number(quantity),concreteType,pourMinutes:timing.minutes,includedMinutes:45,extraMinutes,ratePerMinute:1,extraExVat:extraMinutes,baseAmount,totalExVat,source:timing.source,status:'write_pending',observedAt:new Date().toISOString()};
    await env.PMG_DATA.put(key,JSON.stringify(receipt));
    return {job:{...job,quotedPrice:totalExVat,totalPrice:totalExVat,useQuotedPrice:true,trafficNotes:setConcreteWaitingChargeNote(job.trafficNotes,extraMinutes,extraMinutes)},changed:current!==totalExVat,quotedPrice:totalExVat,basis:'concrete_pour_time',pourReceipt:receipt};
  } catch {return unchanged('pour_time_evidence_unavailable');}
}

// BEGIN CUSTOMER CONCRETE AGREEMENT (generated from the canonical agreed-rate.json)
const CUSTOMER_CONCRETE_AGREEMENT = {"customerId":"b4482d71-a8ac-4648-8ae1-ced8074f0972","ratePerM3":125,"effectiveFrom":"2026-12-01","version":"2026-12-01-simon-all-concrete","evidence":"/Users/bill/Documents/pricing work/haultech-rules-september-2026/simon-ward-pilling/agreed-rate.json","sourceSha256":"2468d7bad794b8d7c81370c3b524780f94d9de2e1b754d918afe66cf5be4195f"};
function customerConcreteAgreementPrice(body, quantity) {
  const rule = CUSTOMER_CONCRETE_AGREEMENT;
  if (body.customerId !== rule.customerId) return null;
  const material = String(body.material || body.goodsDescription || '');
  if (/aggregate|crush|6f2|lego|block|rubble|muck|spoil/i.test(material) || !/\b(?:concrete|ST\s*\d+|C\s*\d+|RC\s*\d+|GEN\s*\d+)\b/i.test(material)) return null;
  const hold = reason => ({quotedPrice:0,useQuotedPrice:false,note:reason,agreementReview:true});
  const date = String(body.date || body.deliveryDate || '').slice(0,10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < rule.effectiveFrom) return hold('customer_concrete_date_review');
  const q = Number(quantity);
  if (!Number.isFinite(q) || q <= 0 || !['m3','m³','cube','cubes'].includes(String(body.unit || '').toLowerCase())) return hold('customer_concrete_quantity_review');
  const notes = [body.notes,body.driverNotes,body.accountNotes,body.trafficNotes,body.paymentStatus].join(' ').replace(/\bnot[\s_]+paid\b|\bunpaid\b/ig,'');
  if (/\b(paid|cash|free|negotiated|agreed|fixed price|manual price|no charge)\b|ring for amount|priced by richard/i.test(notes)) return hold('customer_concrete_manual_or_paid_review');
  if (body.specialAccess === true) return hold('customer_concrete_access_review');
  if (!['recycled','quarried'].includes(inferConcreteType(body))) return hold('customer_concrete_source_required');
  const time = resolveConcretePourTime(body);
  if (time.review) return hold(time.reason);
  const legacy = Number(body.chargeableWaitingMinutes || 0);
  if (!Number.isFinite(legacy) || legacy < 0 || legacy > 600 || (time.minutes !== null && legacy > 0)) return hold('customer_concrete_waiting_review');
  const extra = time.minutes === null ? legacy : Math.max(0,time.minutes-45);
  // Fixed customer rate per actual m3; no generic band, route discount or small-load multiplier.
  const amount = Math.round((q*rule.ratePerM3+extra)*100)/100;
  return {quotedPrice:amount,useQuotedPrice:true,waitingChargeNote:concreteWaitingChargeNote(extra,extra),note:'Simon Ward concrete at £125/m³ ex VAT',agreementEvidence:{version:rule.version,ratePerM3:rule.ratePerM3,quantity:q,baseAmount:Math.round(q*rule.ratePerM3*100)/100,waiting:extra,source:rule.evidence,sha256:rule.sourceSha256}};
}
// END CUSTOMER CONCRETE AGREEMENT

async function concreteDeliveryPrice(body, quantity, concreteType, basePrice, { requirePostcode = false, env = null } = {}) {
  const agreement = customerConcreteAgreementPrice(body, quantity);
  if (agreement) return agreement;
  const pourTime = resolveConcretePourTime(body);
  if (pourTime.review) return {quotedPrice:0,useQuotedPrice:false,note:pourTime.reason};
  let delivery = normaliseStructuredAddress(body, 'delivery', body.to);
  let addressResolution = null;
  if (!delivery.postcode) {
    addressResolution = await resolveDeliveryPostcodeFromAddress(env, delivery);
    if (addressResolution.ok) {
      delivery = { ...delivery, postcode: addressResolution.postcode };
    } else {
      return requirePostcode
        ? { quotedPrice: 0, useQuotedPrice: false, note: `Concrete route price needs office review: valid delivery postcode missing and address lookup ${addressResolution.reason || 'failed'}` }
        : basePrice;
    }
  }
  try {
    const request = new Request(CONCRETE_PRICE_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        postcode: delivery.postcode,
        concreteSource: concreteType,
        quantityM3: quantity,
        wagonVisits: Math.max(1, Math.min(20, Math.round(Number(body.wagonVisits) || 1))),
        ...(pourTime.minutes !== null ? {pourMinutes:pourTime.minutes} : {chargeableWaitingMinutes:Math.max(0, Math.min(600, Number(body.chargeableWaitingMinutes) || 0))}),
        specialAccess: body.specialAccess === true,
      }),
    });
    const response = env?.CONCRETE_PRICE_SERVICE
      ? await env.CONCRETE_PRICE_SERVICE.fetch(request)
      : await fetch(request);
    const quote = safeJsonParse(await response.text(), {});
    if (!response.ok) {
      return { quotedPrice: 0, useQuotedPrice: false, note: `Concrete route price needs office review: ${cleanText(quote.error || `HTTP ${response.status}`, 180)}` };
    }
    const total = Number(quote?.calculation?.totalExVat);
    if (quote?.calculation?.officeReviewRequired || !Number.isFinite(total) || total <= 0) {
      return { quotedPrice: 0, useQuotedPrice: false, note: `Concrete route price needs office review: ${cleanText(quote?.calculation?.deliveryBand?.label || 'special access', 180)}` };
    }
    return {
      quotedPrice: Math.round(total * 100) / 100,
      useQuotedPrice: true,
      waitingChargeNote: concreteWaitingChargeNote(quote.calculation.chargeableWaitingMinutes, quote.calculation.waitingSubtotal),
      deliveryPostcode: delivery.postcode,
      addressResolution: addressResolution?.ok ? addressResolution : null,
      note: `${addressResolution?.ok ? `Address-derived postcode ${delivery.postcode} from exact address match | ` : ''}Auto-priced ${concreteType} concrete to ${delivery.postcode}: ${quote.route?.oneWayMinutes ?? '?'} minutes / ${quote.calculation.deliveryBand?.label || 'route checked'} = £${total.toFixed(2)} ex VAT (${cleanText(quote.pricingVersion, 80)})`,
    };
  } catch {
    return { quotedPrice: 0, useQuotedPrice: false, note: 'Concrete route price needs office review: pricing service unavailable' };
  }
}

function isVolumetricConcreteVehicle(value) {
  const token = compactToken(value);
  return VOLUMETRIC_CONCRETE_VEHICLES.has(token) || token.includes('LL21') || token.includes('FLF');
}

// This raw administrative route must not guess a missing price or coerce an
// explicit blank/boolean to zero. The restricted driver builder supplies its own
// explicit price and continues to use the normalizer below.
function validateRawUpsertBody(body) {
  let payload;
  try { payload = JSON.parse(body); }
  catch { return { error: 'invalid_upsert_json', status: 400 }; }
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return { error: 'invalid_upsert_object', status: 400 };
  }
  // JSON.parse alone silently keeps the last duplicate property. Tokenize only
  // after grammar validation; decode keys so escaped aliases cannot bypass it.
  const stack = [];
  const tokens = body.match(/"(?:\\.|[^"\\])*"|[{}\[\],:]|[^,\s:{}\[\]]+/g) || [];
  for (const token of tokens) {
    if (/^-?\d/.test(token) && Number(token) === 0 && /[1-9]/.test(token.split(/[eE]/)[0])) {
      return { error: 'invalid_upsert_numeric_value', status: 422 };
    }
    if (token === '{') stack.push({ object: true, keys: new Set(), key: true });
    else if (token === '[') stack.push({ object: false });
    else if (token === '}' || token === ']') stack.pop();
    else if (token === ',') { if (stack.at(-1)?.object) stack.at(-1).key = true; }
    else if (stack.at(-1)?.object && stack.at(-1).key && token.startsWith('"')) {
      const frame = stack.at(-1);
      const key = JSON.parse(token);
      if (frame.keys.has(key)) return { error: 'duplicate_upsert_key', status: 400 };
      frame.keys.add(key);
      frame.key = false;
    }
  }
  const hasNonfinite = value => typeof value === 'number' ? !Number.isFinite(value)
    : value && typeof value === 'object' ? Object.values(value).some(hasNonfinite) : false;
  if (hasNonfinite(payload)) return { error: 'nonfinite_upsert_value', status: 422 };
  if (Object.hasOwn(payload, 'useQuotedPrice') && typeof payload.useQuotedPrice !== 'boolean') {
    return { error: 'invalid_upsert_quote_flag', field: 'useQuotedPrice', status: 422 };
  }
  // Prevent case-variant aliases from reaching a supplier binder that may
  // interpret keys case-insensitively after our canonical fields were checked.
  const canonicalPriceFields = ['quotedPrice', 'totalPrice', 'price', 'useQuotedPrice'];
  for (const key of Object.keys(payload)) {
    if (canonicalPriceFields.some(field => field.toLowerCase() === key.toLowerCase()) && !canonicalPriceFields.includes(key)) {
      return { error: 'noncanonical_upsert_price_field', status: 422 };
    }
  }
  const amounts = [];
  for (const field of ['quotedPrice', 'totalPrice', 'price']) {
    const raw = payload[field];
    // Null is absent evidence, never a zero. At least one actual amount is
    // required, even for note-only updates, to avoid the old default-zero path.
    if (raw === undefined || raw === null) continue;
    const isDecimal = typeof raw === 'string' && /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(raw.trim());
    if (!(typeof raw === 'number' || isDecimal) || !Number.isFinite(Number(raw))) {
      return { error: 'invalid_upsert_price', field, status: 422 };
    }
    // Reject nonzero numeric strings which underflow to zero during conversion.
    if (typeof raw === 'string' && Number(raw) === 0 && /[1-9]/.test(raw.trim().split(/[eE]/)[0])) {
      return { error: 'invalid_upsert_price', field, status: 422 };
    }
    amounts.push({ field, value: Number(raw) });
  }
  if (!amounts.length) return { error: 'upsert_price_required', status: 422 };
  const selected = amounts[0].value;
  if (amounts.some(amount => amount.value !== 0 && amount.value !== selected)) {
    return { error: 'conflicting_upsert_prices', status: 422 };
  }
  // A positive/negative entered quote with a zero effective total is the known
  // suppression case: normalization deliberately enables that recorded quote.
  // A selected zero with a nonzero alternate was rejected above, not erased.
  return { payload };
}

function normaliseDriverAddedUpsertPayload(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return payload;
  const cleaned = { ...payload };
  // Haultech's diary and invoice screens are separate consumers. Persist the
  // same authoritative figure in both price fields and make the quoted-price
  // switch explicit so a priced app row cannot later invoice as zero.
  const invoicePrice = Number(cleaned.quotedPrice ?? cleaned.totalPrice ?? cleaned.price ?? 0);
  if (Number.isFinite(invoicePrice)) {
    cleaned.quotedPrice = invoicePrice;
    cleaned.totalPrice = invoicePrice;
    cleaned.useQuotedPrice = invoicePrice !== 0;
  }
  const addedBy = cleanText(
    cleaned.addedBy || cleaned.sourceDriverName || cleaned.driverName || extractAddedByFromText([cleaned.accountNotes, cleaned.trafficNotes, cleaned.specialInstructions].filter(Boolean).join(' | ')),
    120
  );
  const vehicle = cleanText(cleaned.addedByVehicle || cleaned.vehicle || cleaned.vehicleRegistration, 60);
  const inferredVehicle = vehicle || extractVehicleFromText([cleaned.accountNotes, cleaned.trafficNotes, cleaned.specialInstructions, cleaned.notes, cleaned.driverNotes].filter(Boolean).join(' | '));
  const addedByDriverId = cleanText(
    cleaned.addedByDriverId || cleaned.deliveryDriverId || DRIVER_APP_DRIVER_IDS_BY_NAME[addedBy.toLowerCase()],
    80
  );
  const addedByVehicleId = cleanText(
    cleaned.addedByVehicleId || cleaned.deliveryVehicleId || DRIVER_APP_VEHICLE_IDS_BY_REG[compactToken(inferredVehicle)],
    80
  );
  delete cleaned.addedBy;
  delete cleaned.addedByDriverId;
  delete cleaned.addedByVehicle;
  delete cleaned.addedByVehicleId;
  delete cleaned.sourceDriverName;
  if (!addedBy) return cleaned;

  if (addedByDriverId && !cleaned.deliveryDriverId) cleaned.deliveryDriverId = addedByDriverId;
  if (addedByVehicleId && !cleaned.deliveryVehicleId) cleaned.deliveryVehicleId = addedByVehicleId;

  const stamp = inferredVehicle ? `Added by ${addedBy} / ${inferredVehicle}` : `Added by ${addedBy}`;
  const lowerStampNeedle = `added by ${addedBy.toLowerCase()}`;
  const trafficNotes = cleanText(cleaned.trafficNotes, 2000);
  const accountNotes = cleanText(cleaned.accountNotes, 2000);
  if (!accountNotes.toLowerCase().includes(lowerStampNeedle)) {
    cleaned.accountNotes = accountNotes ? `${stamp} | ${accountNotes}` : stamp;
  }
  if (trafficNotes) cleaned.trafficNotes = trafficNotes;
  return cleaned;
}

function normalisedLookupText(value) {
  return cleanText(value, 240).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function normaliseDriverAddedMaterialLabel(value) {
  return cleanText(value, 240).replace(/\s+/g, ' ').trim();
}

function driverAddedSourceNote({ driverName, vehicle, weightText, fromText, toText }) {
  const parts = [driverName, vehicle, weightText, `${fromText} to ${toText}`].filter(Boolean);
  return parts.length ? `Driver app source: ${parts.join(' / ')}` : '';
}

function cleanDriverAddedReference(value) {
  const text = cleanText(value, 180);
  if (!text || /^(driver|local)-\d+$/i.test(text)) return '';
  return text;
}

function isLocalPhoneRowId(value) {
  return /^local-\d+$/i.test(cleanText(value, 180));
}

function titleReference(value) {
  return cleanText(value, 180).toUpperCase().replace(/\s+/g, ' ');
}

function driverAddedFallbackReference({ customerName, material, from, to, notes, sourceId }) {
  const rawSourceId = cleanText(sourceId, 40);
  const sourceSuffix = isLocalPhoneRowId(rawSourceId) ? '' : rawSourceId.replace(/^driver-/i, '');
  const base = [
    customerName,
    material,
    from && to ? `${from} to ${to}` : (from || to),
    notes,
  ]
    .map(titleReference)
    .find(part => part && part !== 'A1' && !/^DRIVER-\d+$/i.test(part));
  if (base) {
    return sourceSuffix ? cleanText(`${base} ${sourceSuffix.slice(-4)}`, 180) : base;
  }
  return sourceSuffix ? `DRIVER ROW ${sourceSuffix.slice(-6)}` : `DRIVER ROW ${Date.now()}`;
}

function driverAddedCustomerReference(rawRef, customerName, useA1Fallback) {
  const customer = cleanText(customerName, 120);
  const ref = cleanText(rawRef, 180);
  if (!useA1Fallback || !customer) return ref;
  if (!ref) return customer;
  const lowerRef = ref.toLowerCase();
  if (lowerRef.includes(customer.toLowerCase())) return ref;
  return cleanText(`${customer} - ${ref}`, 180);
}

function canDriverSetPrice(driverName) {
  return cleanText(driverName, 120).toLowerCase() === 'richard whittaker';
}

function internalPmgReferenceText(...values) {
  const text = values.map(value => String(value || '')).join(' ');
  return /\b(?:PM\s*GROUNDWORKS|PM\s*G|PMG)\b/i.test(text);
}

function driverAddedInternalPmgPrice(body, ref = '') {
  const vehicle = compactToken(body.vehicle || body.vehicleRegistration);
  let quotedPrice = 0;
  let vehicleType = '';
  if (INTERNAL_PMG_EIGHT_WHEELER_VEHICLES.has(vehicle)) {
    quotedPrice = 100;
    vehicleType = 'eight-wheeler';
  } else if (INTERNAL_PMG_ARTIC_VEHICLES.has(vehicle)) {
    quotedPrice = 150;
    vehicleType = 'artic';
  } else {
    return { quotedPrice: 0, useQuotedPrice: false, note: '' };
  }
  if (!internalPmgReferenceText(ref, body.customer, body.customerName, body.consignee)) {
    return { quotedPrice: 0, useQuotedPrice: false, note: '' };
  }
  return {
    quotedPrice,
    useQuotedPrice: true,
    note: `Auto-priced internal PM Groundworks ${vehicleType}: £${quotedPrice.toFixed(2)}`,
  };
}

function inferConcreteType(body) {
  const explicit = cleanText(body.concreteType || body.concrete_type, 40).toLowerCase();
  if (explicit.startsWith('q')) return 'quarried';
  if (explicit.startsWith('r')) return 'recycled';

  // A driver-confirmed source is stronger than old booking text or an earlier
  // calculation note. Conflicting confirmations require a fresh explicit choice.
  const confirmations = [...String(body.accountNotes || '').matchAll(/\bDriver confirmed (QUARRIED|RECYCLED) concrete source\b/gi)]
    .map(match => match[1].toLowerCase());
  const confirmedTypes = [...new Set(confirmations)];
  if (confirmedTypes.length === 1) return confirmedTypes[0];
  if (confirmedTypes.length > 1) return '';

  const material = compactToken([
    body.material,
    body.goodsDescription,
    body.notes,
    body.driverNotes,
    body.accountNotes,
    body.trafficNotes,
  ].filter(Boolean).join(' '));
  if (!material) return '';
  // Mixed unstructured source wording is not evidence for choosing quarried.
  if ((material.includes('QUARRIED') || material.includes('QUARRY'))
    && (material.includes('RECYCLED') || material.includes('RREC'))) return '';
  if (
    material.includes('QUARRIED')
    || material.includes('QUARRY')
    || /(?:^|[^A-Z])QU(?:[^A-Z]|$)/i.test(String(body.material || body.goodsDescription || ''))
    || /(?:C|RC)\d{2}Q\b/.test(material)
    || /^Q\d/.test(material)
  ) {
    return 'quarried';
  }
  if (material.includes('RREC') || material.includes('RECYCLED') || /\bREC\b/i.test(String(body.material || body.goodsDescription || ''))) {
    return 'recycled';
  }
  return '';
}

function concreteQuantityFromText(...values) {
  const text = values.map(value => String(value || '')).join(' ');
  const explicitMatch = text.match(/\b(\d+(?:\.\d+)?)\s*(?:m3|m³|cube|cubes)\b/i);
  if (explicitMatch) {
    const qty = Number(explicitMatch[1]);
    return Number.isFinite(qty) && qty > 0 ? qty : 0;
  }
  const splitMatch = text.match(/\b(\d+)\s+(\d)\s*m\b/i);
  if (splitMatch) {
    const qty = Number(`${splitMatch[1]}.${splitMatch[2]}`);
    return Number.isFinite(qty) && qty > 0 ? qty : 0;
  }
  const metreMatch = text.match(/\b(\d+(?:\.\d+)?)\s*m\b/i);
  if (!metreMatch) return 0;
  const qty = Number(metreMatch[1]);
  return Number.isFinite(qty) && qty > 0 ? qty : 0;
}

function isLegoBlockMaterial(material) {
  return /^lego block - (?:full|two-thirds|one-third)$/i.test(String(material || '').trim());
}

function driverAddedQuantityAndUnit(body, material = '') {
  const rawQuantity = Number(body.quantity || body.weight || 0) || 0;
  if (isLegoBlockMaterial(material || body.material || body.goodsDescription)) return { quantity: rawQuantity, unit: 'each' };
  // Never infer wet-concrete volume or pricing for a selected dry aggregate.
  if (/^(?:40mm Quarried MOT|20mm Quarried MOT|Type 3 MOT|Quarried (?:6mm|10mm|20mm) Clean Stone|Quarried Concrete Aggregate \(4\/20\))$/i.test(String(material || body.material || body.goodsDescription || '').trim())) return { quantity: rawQuantity, unit: 't' };
  const rawUnit = cleanText(body.unit, 20) || 't';
  if (rawQuantity > 0) return { quantity: rawQuantity, unit: rawUnit };
  const inferredQuantity = concreteQuantityFromText(body.notes, body.driverNotes, body.accountNotes, body.trafficNotes, material, body.goodsDescription);
  if (inferredQuantity > 0) return { quantity: inferredQuantity, unit: 'm3' };
  return { quantity: rawQuantity, unit: rawUnit };
}

async function driverAddedConcreteAutoPrice(body, quantity, env = null) {
  const agreement = customerConcreteAgreementPrice(body, quantity);
  if (agreement) return agreement;
  const collected = collectedConcreteQuote(body.material || body.goodsDescription, quantity, body.unit);
  if (collected) return collected.error ? {quotedPrice:0,useQuotedPrice:false,note:''} : {quotedPrice:collected.amount,useQuotedPrice:true,note:''};
  const material = cleanText(body.material || body.goodsDescription, 240).toLowerCase();
  const quantityInfo = driverAddedQuantityAndUnit(body, material);
  const unit = cleanText(quantityInfo.unit, 20).toLowerCase();
  const customer = cleanText(body.customer || body.customerName || body.consignee, 200).toLowerCase().replace(/\s+/g, ' ').trim();
  if (customer === 'wyre building supplies' || customer === 'wyre building supplies limited') {
    return { quotedPrice: 0, useQuotedPrice: false, note: '' };
  }
  if (!['m3', 'm³', 'cube', 'cubes'].includes(unit)) {
    return { quotedPrice: 0, useQuotedPrice: false, note: '' };
  }
  const qty = Number(quantityInfo.quantity || quantity) || 0;
  if (!Number.isFinite(qty) || qty <= 0) {
    return { quotedPrice: 0, useQuotedPrice: false, note: '' };
  }
  if (internalPmgReferenceText(
    body.reference,
    body.customerReference,
    body.customer,
    body.customerName,
    body.consignee,
    body.to,
    body.deliveryAddress?.formattedAddress
  )) {
    // Whole-job final volume is not proved at driver intake. Completion resolves it.
    return { quotedPrice: 0, useQuotedPrice: false, note: '' };
  }
  const concreteType = inferConcreteType(body);
  if (!concreteType || !CONCRETE_RATES[concreteType]) {
    return { quotedPrice: 0, useQuotedPrice: false, note: '' };
  }
  const rate = qty > CONCRETE_SMALL_LOAD_THRESHOLD_M3 ? CONCRETE_RATES[concreteType].over3 : CONCRETE_RATES[concreteType].under3;
  const smallLoadMultiplier = qty < 0.5
    ? CONCRETE_SUB_HALF_M3_MULTIPLIER
    : qty < 0.8
      ? CONCRETE_SUB_POINT_EIGHT_M3_MULTIPLIER
      : 1;
  const quotedPrice = Math.round(qty * rate * smallLoadMultiplier * 100) / 100;
  const basePrice = {
    quotedPrice,
    useQuotedPrice: true,
    note: smallLoadMultiplier > 1
      ? `Auto-priced PMG ${concreteType} concrete: ${qty}m3 @ £${rate.toFixed(2)}/m3 x ${smallLoadMultiplier.toFixed(2)} small-load multiplier = £${quotedPrice.toFixed(2)}`
      : `Auto-priced PMG ${concreteType} concrete: ${qty <= CONCRETE_SMALL_LOAD_THRESHOLD_M3 ? '3.5m3 or under' : 'over 3.5m3'} @ £${rate.toFixed(2)}/m3 = £${quotedPrice.toFixed(2)}`,
  };
  return concreteDeliveryPrice(body, qty, concreteType, basePrice, { requirePostcode: true, env });
}

async function driverAddedQuotedPrice(body, driverName, quantity, unit, ref = '', env = null) {
  const fixedInternalPrice = driverAddedInternalPmgPrice(body, ref);
  if (fixedInternalPrice.useQuotedPrice) return fixedInternalPrice;
  if (!canDriverSetPrice(driverName)) return driverAddedConcreteAutoPrice(body, quantity, env);
  const explicit = Number(body.quotedPrice || body.price || 0);
  const mode = cleanText(body.priceMode, 20).toLowerCase() === 'fixed' ? 'fixed' : 'rate';
  const input = Number(body.priceInput || body.rate || body.unitRate || 0);
  let quotedPrice = 0;
  let note = '';
  if (Number.isFinite(explicit) && explicit > 0) {
    quotedPrice = explicit;
    if (Number.isFinite(input) && input > 0 && mode === 'rate') {
      note = `Priced by Richard: £${input.toFixed(2)}/${unit || 'unit'} = £${quotedPrice.toFixed(2)}`;
    } else if (Number.isFinite(input) && input > 0 && mode === 'fixed') {
      note = `Priced by Richard: fixed £${quotedPrice.toFixed(2)}`;
    } else {
      note = `Priced by Richard: £${quotedPrice.toFixed(2)}`;
    }
  } else if (Number.isFinite(input) && input > 0) {
    quotedPrice = mode === 'fixed' ? input : input * (Number(quantity) || 0);
    note = mode === 'fixed'
      ? `Priced by Richard: fixed £${quotedPrice.toFixed(2)}`
      : `Priced by Richard: £${input.toFixed(2)}/${unit || 'unit'} = £${quotedPrice.toFixed(2)}`;
  }
  quotedPrice = Math.round((Number(quotedPrice) || 0) * 100) / 100;
  if (!Number.isFinite(quotedPrice) || quotedPrice <= 0) return driverAddedConcreteAutoPrice(body, quantity, env);
  return { quotedPrice, useQuotedPrice: true, note };
}

function findCustomerMatch(customers, customerName) {
  const target = normalisedLookupText(customerName);
  if (!target) return { customer: null, score: 0 };
  let best = { customer: null, score: 0 };
  for (const customer of safeArray(customers)) {
    const name = cleanText(customer?.name || customer?.companyName, 240);
    const id = cleanText(customer?.id, 80);
    if (!name || !id) continue;
    const lookupParts = [name, customer?.code, ...(Array.isArray(customer?.aliases) ? customer.aliases : [])]
      .map(part => normalisedLookupText(part))
      .filter(Boolean);
    let score = 0;
    for (const lookup of lookupParts) {
      if (lookup === target) score = Math.max(score, 1);
      else if (lookup.includes(target) || target.includes(lookup)) score = Math.max(score, 0.88);
    }
    if (score > best.score) best = { customer: { ...customer, name, id }, score };
  }
  return best;
}

function resolveDriverAddedCustomer(customers, body, customerName) {
  const selectedId = body.customerId;
  if (selectedId !== undefined && selectedId !== null && selectedId !== '') {
    if (typeof selectedId !== 'string' || !selectedId.trim() || selectedId.length > 80) {
      return { error: 'invalid_customer_selection', status: 400 };
    }
    const key = selectedId.trim().toLowerCase();
    const matches = safeArray(customers).filter(c =>
      typeof c?.id === 'string' && c.id.trim().toLowerCase() === key);
    if (matches.length !== 1 || matches[0].active !== true) {
      return { error: 'customer_selection_unavailable', message: 'Refresh customers and select the account again', status: 409 };
    }
    const customer = matches[0];
    const name = cleanText(customer.name || customer.companyName, 240);
    const labels = [name, customer.code, ...(Array.isArray(customer.aliases) ? customer.aliases : [])]
      .map(normalisedLookupText).filter(Boolean);
    if (!name || !labels.includes(normalisedLookupText(customerName))) {
      return { error: 'customer_selection_conflict', message: 'Customer name no longer matches the selected account; select it again', status: 409 };
    }
    return { customerLookup: { customer: { ...customer, name, id: customer.id.trim() }, score: 1 }, useA1Fallback: false };
  }
  // Unselected typed names retain the existing office-review/A1 policy.
  let customerLookup = findCustomerMatch(customers, customerName);
  let useA1Fallback = false;
  if (!customerLookup.customer || customerLookup.score < 0.75) {
    customerLookup = findCustomerMatch(customers, 'A1');
    if (!customerLookup.customer || customerLookup.score < 0.75) {
      return { error: 'customer_not_found', message: `Could not match customer ${customerName}`, status: 400 };
    }
    useA1Fallback = true;
  }
  return { customerLookup, useA1Fallback };
}

function firstConsignment(job) {
  return safeArray(job?.consignments || job?.Consignments)[0] || {};
}

function jobCustomerReference(job) {
  return cleanText(job?.customerReference || job?.customerreference || firstConsignment(job)?.consignmentReference, 200);
}

function jobGoodsDescription(job) {
  const consignment = firstConsignment(job);
  return cleanText(
    job?.goodsDescription || job?.goodsdescription || consignment?.goodsDescription || consignment?.goodsdescription,
    2000
  );
}

function jobQuantity(job) {
  const consignment = firstConsignment(job);
  const value = job?.quantity || job?.weight || consignment?.quantity || consignment?.weight || 0;
  const num = Number(value);
  return Number.isFinite(num) ? Math.round(num * 100) / 100 : 0;
}

function driverAddSignatureFromPayload(payload) {
  const consignment = safeArray(payload?.consignments)[0] || {};
  return [
    cleanText(payload?.customerReference, 200),
    normalisedLookupText(consignment.goodsDescription || payload?.goodsDescription),
    jobQuantity(payload),
  ].join('|');
}

function driverAddSignatureFromJob(job) {
  return [
    jobCustomerReference(job),
    normalisedLookupText(jobGoodsDescription(job)),
    jobQuantity(job),
  ].join('|');
}

function driverMovementIdFromJob(job) {
  const notes = [job?.accountNotes, job?.accountnotes, job?.trafficNotes, job?.trafficnotes]
    .filter(Boolean)
    .join(' | ');
  const match = notes.match(/driver movement\s*:\s*([^|\r\n]+)/i);
  return cleanText(match?.[1], 180);
}

function driverTripIdentity(job) {
  const parts = String(job?.accountNotes || job?.accountnotes || '').split('|').map(part => part.trim());
  const marker = label => normalisedLookupText(parts.find(part => part.startsWith(label))?.slice(label.length) || '');
  const source = marker('Driver app source:');
  return source ? JSON.stringify([job.customerId, source, marker('Typed customer/site:'), normalisedLookupText(jobGoodsDescription(job))]) : '';
}

function matchingDriverTrip(a, b) {
  const identity = driverTripIdentity(a);
  return !!identity && identity === driverTripIdentity(b);
}

function invoicePriceState(job) {
  const quotedPrice = Number(job?.quotedPrice ?? 0);
  const totalPrice = Number(job?.totalPrice ?? quotedPrice);
  const useQuotedPrice = job?.useQuotedPrice === true;
  const matching = Number.isFinite(quotedPrice) && Number.isFinite(totalPrice)
    && Math.abs(quotedPrice - totalPrice) < 0.005;
  return { quotedPrice, totalPrice, useQuotedPrice, ready: matching && useQuotedPrice };
}

function driverAddedInvoicePriceMatches(job, payload) {
  const expected = Number(payload?.quotedPrice ?? payload?.totalPrice ?? 0);
  const actual = invoicePriceState(job);
  if (!Number.isFinite(expected)) return false;
  if (expected === 0) {
    // Zero is an intentional office-review state. It must be held by the
    // completion gate below, but an older idempotent row must not be duplicated
    // merely because Haultech stored a different quoted-price switch value.
    return actual.quotedPrice === 0 && actual.totalPrice === 0;
  }
  return actual.ready && Math.abs(actual.quotedPrice - expected) < 0.005;
}

function cleanDriverNote(value) {
  return cleanText(value, 1200)
    .replace(/^(driver\s+note\s*:\s*)+/i, '')
    .replace(/^(note\s*:\s*)+/i, '')
    .replace(/^(reason\s*:\s*)+/i, '')
    .trim();
}

function isA1CustomerName(value) {
  return compactToken(value) === 'A1';
}

function normaliseA1PaymentStatus(body = {}) {
  if (typeof body.a1Paid === 'boolean') return body.a1Paid ? 'Paid' : 'Not paid';
  if (typeof body.customerPaid === 'boolean') return body.customerPaid ? 'Paid' : 'Not paid';
  if (typeof body.paid === 'boolean') return body.paid ? 'Paid' : 'Not paid';
  const raw = cleanText(body.a1PaymentStatus || body.paymentStatus || body.payment_status || body.paid, 40).toLowerCase();
  if (!raw) return '';
  if (['paid', 'yes', 'y', 'true', '1', 'cash paid'].includes(raw)) return 'Paid';
  if (['not_paid', 'not paid', 'unpaid', 'no', 'n', 'false', '0', 'cash not paid'].includes(raw)) return 'Not paid';
  return '';
}

async function buildDriverAddedHaultechPayload(env, body) {
  const driverName = cleanText(body.driver || body.driverName || body.addedBy || body.createdBy, 120);
  const retiredDriverId = DRIVER_APP_DRIVER_IDS_BY_NAME['paul locket'];
  if (DRIVER_APP_DRIVER_IDS_BY_NAME[driverName.toLowerCase()] === retiredDriverId ||
      [body.driverId, body.deliveryDriverId, body.addedByDriverId].some(value => cleanText(value, 80).toLowerCase() === retiredDriverId)) {
    return {error:'driver_access_ended',message:'This driver is inactive. The office can review any retained work.',status:403};
  }
  const date = maybeIsoDate(body.date) || new Date().toISOString().slice(0, 10);
  const customerName = cleanText(body.customer || body.customerName || body.consignee, 200);
  if (!customerName) return { error: 'customer_required', status: 400 };
  const material = cleanText(body.material || body.goodsDescription, 240);
  const quantityInfo = driverAddedQuantityAndUnit(body, material);
  const weight = quantityInfo.quantity;
  const unit = quantityInfo.unit;
  const collected = collectedConcreteQuote(material, weight, unit);
  if (collected?.error) return {error:'collected_concrete_minimum_or_unit',message:collected.error,status:400};
  if (collected && body.concreteType && body.concreteType !== collected.source) return {error:'collected_concrete_source_conflict',status:400};
  const from = cleanText(body.from || body.collectionAddressLine1, 240);
  const to = cleanText(body.to || body.deliveryAddressLine1, 240);
  const collectionAddress = normaliseStructuredAddress(body, 'collection', from);
  const deliveryAddress = normaliseStructuredAddress(body, 'delivery', to);
  const vehicle = cleanText(body.vehicle || body.vehicleRegistration, 60);
  const movementId = cleanText(body.movementId || body.sourceMovementId || body.id, 180);
  const sourceId = movementId || cleanText(body.ticketNo, 180);
  const rawRef = cleanDriverAddedReference(body.reference || body.customerReference || body.ticketNo);
  const notes = cleanDriverNote(body.notes || body.driverNotes);
  const exactA1Customer = isA1CustomerName(customerName);
  const a1PaymentStatus = exactA1Customer ? (normaliseA1PaymentStatus(body) || 'Not paid') : normaliseA1PaymentStatus(body);
  if (exactA1Customer && !rawRef) {
    return { error: 'a1_reference_required', message: 'A1 rows need a customer name/reference', status: 400 };
  }

  const customers = await getKvJson(env, HAULTECH_CUSTOMERS_KEY, []);
  const selection = resolveDriverAddedCustomer(customers, body, customerName);
  if (selection.error) return selection;
  const { customerLookup, useA1Fallback } = selection;

  const dt = new Date(date + 'T00:00:00Z');
  const epoch = Math.floor(dt.getTime() / 1000) + 43200;
  const iso = `${date}T00:00:00.0000000`;
  const baseRef = rawRef || driverAddedFallbackReference({ customerName, material, from, to, notes, sourceId });
  const ref = driverAddedCustomerReference(baseRef, customerName, useA1Fallback);
  const fromText = from || YARD_ADDRESS.line1;
  const toText = to || customerName;
  const weightText = weight ? `${weight}${unit}` : '';
  const goodsDescription = normaliseDriverAddedMaterialLabel(material);
  const pricing = await driverAddedQuotedPrice({...body, customerId:customerLookup.customer.id, date, unit, paymentStatus:a1PaymentStatus}, driverName, weight, unit, ref, env);
  const accountParts = [];
  const trafficParts = [];
  const sourceNote = driverAddedSourceNote({ driverName, vehicle, weightText, fromText, toText });
  if (sourceNote) accountParts.push(sourceNote);
  if (useA1Fallback) {
    accountParts.push(`Typed customer/site: ${customerName}`);
  }
  if (movementId) accountParts.push(`Driver movement: ${movementId}`);
  else if (sourceId && sourceId !== ref && !isLocalPhoneRowId(sourceId)) accountParts.push(`Phone source: ${sourceId}`);
  if (notes) accountParts.push(`Driver note: ${notes}`);
  const selectedConcreteType = normaliseConcreteType(body.concreteType) || collected?.source;
  if (selectedConcreteType) accountParts.push(`Driver confirmed ${selectedConcreteType.toUpperCase()} concrete source`);
  if (a1PaymentStatus) accountParts.push(`${exactA1Customer ? 'A1' : 'Customer'} payment: ${a1PaymentStatus}`);
  if (a1PaymentStatus) trafficParts.push(a1PaymentStatus);
  if (notes) trafficParts.push(notes);
  if (pricing.waitingChargeNote) trafficParts.push(pricing.waitingChargeNote);
  // Automatic calculation provenance stays private, never in customer notes.
  if (body.wtn || body.wasteTransferNote) accountParts.push('Waste transfer note saved in PMG driver app');

  const payload = normaliseDriverAddedUpsertPayload({
    active: true,
    customerId: customerLookup.customer.id,
    jobTypeId: JOB_TYPE_STD,
    serviceLevelId: customerLookup.customer.defaultServiceLevelId || SERVICE_LEVEL_STD,
    customerReference: ref,
    trafficNotes: trafficParts.join(' | '),
    accountNotes: accountParts.join(' | '),
    specialInstructions: '',
    quotedPrice: pricing.quotedPrice,
    useQuotedPrice: pricing.useQuotedPrice,
    collectionRequired: false,
    deliveryDateEpoch: epoch,
    collectionDateEpoch: epoch,
    deliveryDate: iso,
    collectionDate: iso,
    weight,
    quantity: weight,
    onOrBy: 'B',
    collectionStatus: 'None',
    deliveryStatus: 'Scheduled',
    addedBy: driverName,
    addedByVehicle: vehicle,
    consignments: [{
      active: true,
      collection: false,
      delivery: true,
      goodsDescription,
      consignmentReference: ref,
      weight,
      quantity: weight,
      collectionAddressLine1: collectionAddress.line1 || YARD_ADDRESS.line1,
      collectionAddressLine2: collectionAddress.line2,
      collectionAddressLine3: collectionAddress.line1 ? collectionAddress.line3 : YARD_ADDRESS.line3,
      collectionAddressLine4: collectionAddress.line1 ? collectionAddress.line4 : YARD_ADDRESS.line4,
      collectionPostcode: collectionAddress.line1 ? collectionAddress.postcode : YARD_ADDRESS.postcode,
      collectionCountry: collectionAddress.country || YARD_ADDRESS.country,
      deliveryAddressLine1: deliveryAddress.line1 || customerName,
      deliveryAddressLine2: deliveryAddress.line2,
      deliveryAddressLine3: deliveryAddress.line3,
      deliveryAddressLine4: deliveryAddress.line4,
      deliveryPostcode: deliveryAddress.postcode,
      deliveryCountry: deliveryAddress.country || 'United Kingdom',
    }],
  });

  return { date, ref, sourceId, movementId, payload, customerName, useA1Fallback, a1PaymentStatus };
}

function cleanMultiline(value, maxLen = 5000) {
  if (value === undefined || value === null) return '';
  return String(value).replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim().slice(0, maxLen);
}

function maybeIsoDate(value) {
  const text = cleanText(value, 20);
  return isValidIsoDate(text) ? text : '';
}

function addIsoDays(date, offsetDays) {
  const base = maybeIsoDate(date);
  if (!base) return '';
  const dt = new Date(base + 'T12:00:00Z');
  dt.setUTCDate(dt.getUTCDate() + offsetDays);
  return dt.toISOString().slice(0, 10);
}

function uniqueIsoDates(values) {
  const dates = [];
  for (const value of values || []) {
    const date = maybeIsoDate(value);
    if (date && !dates.includes(date)) dates.push(date);
  }
  return dates;
}

function maybeNumber(value) {
  if (value === undefined || value === null || value === '') return null;
  const num = Number(value);
  if (!Number.isFinite(num) || num < 0) return null;
  return Math.round(num);
}

function normaliseVehicleRef(value) {
  return cleanText(value, 80).toUpperCase().replace(/[^A-Z0-9]/g, '');
}

function assetVehicleRefs(asset) {
  const refs = [
    asset?.id,
    asset?.plantNumber,
    asset?.displayName,
    asset?.registration,
    asset?.regNo,
    asset?.vehicleRegistration,
    asset?.numberPlate,
  ].map(normaliseVehicleRef).filter(Boolean);
  return Array.from(new Set(refs));
}

function assetMatchesVehicle(asset, vehicleRef) {
  const target = normaliseVehicleRef(vehicleRef);
  if (!target) return false;
  return assetVehicleRefs(asset).some(ref => ref === target || ref.includes(target) || target.includes(ref));
}

function torqueEventText(event) {
  return [
    event?.serviceType,
    event?.description,
    event?.workDone,
    event?.anomalies,
    event?.category,
  ].map(value => cleanText(value, 1000)).filter(Boolean).join(' ').toLowerCase();
}

function isWheelTorqueRequiredEvent(event) {
  if (event?.torqueCheckRequired === true) return true;
  const text = torqueEventText(event);
  if (!text) return false;
  if (/\b(re-?torque|torque\s+re-?check|wheel\s+torque)\b/i.test(text)) return true;
  return /\bwheel(s)?\b/i.test(text) && /\b(off|removed|refit|refitted|changed|changed over)\b/i.test(text);
}

function torqueNmFromEvent(event) {
  const explicit = maybeNumber(event?.torqueNm || event?.torqueNM || event?.torque);
  if (explicit) return explicit;
  const match = torqueEventText(event).match(/\b(\d{3,4})\s*(?:n\s*m|nm|newton)/i);
  if (match) {
    const parsed = maybeNumber(match[1]);
    if (parsed) return parsed;
  }
  return DEFAULT_WHEEL_TORQUE_NM;
}

function maybePlantServiceIntervalHours(value) {
  const num = maybeNumber(value);
  return PLANT_SERVICE_INTERVAL_HOURS.has(num) ? num : null;
}

function maybeVehicleServiceIntervalMiles(value) {
  const num = maybeNumber(value);
  return VEHICLE_SERVICE_INTERVAL_MILES.has(num) ? num : null;
}

function looksLikeVehicleReg(value) {
  return /^[A-Z]{2}\d{2}[A-Z]{3}$/.test(normaliseVehicleRef(value));
}

function isVehicleAsset(asset) {
  const text = [
    asset?.assetType,
    asset?.category,
    asset?.vehicleType,
    asset?.displayName,
    asset?.machineType,
    asset?.plantNumber,
    asset?.registration,
    asset?.regNo,
    asset?.vehicleRegistration,
    asset?.numberPlate,
  ].filter(Boolean).join(' ').toLowerCase();
  if (looksLikeVehicleReg(asset?.registration || asset?.regNo || asset?.vehicleRegistration || asset?.numberPlate || asset?.plantNumber)) return true;
  return /\b(vehicle|van|car|hgv|lorry|wagon|truck|transit|sprinter|tipper|pickup|daf|scania|volvo|ford|trailer|low loader|kassbohrer|nooteboom)\b/.test(text);
}

function categoryFromPlantServiceType(value) {
  const lower = cleanText(value, 160).toLowerCase();
  if (lower.includes('torque') || lower.includes('wheel off')) return 'inspection';
  if (lower.includes('schedule review')) return 'inspection';
  if (lower.includes('hire check')) return 'inspection';
  if (lower.includes('inspection')) return 'inspection';
  if (lower.includes('repair')) return 'repair';
  if (lower.includes('parts')) return 'parts';
  return 'service';
}

function plantEventHasScheduleUpdate(event) {
  if (!event) return false;
  return Boolean(maybeIsoDate(event.nextDueDate))
    || (event.nextDueHours !== null && event.nextDueHours !== undefined && event.nextDueHours !== '')
    || (event.nextDueMileage !== null && event.nextDueMileage !== undefined && event.nextDueMileage !== '');
}

function applyPlantServiceSchedule(asset, event, options = {}) {
  if (event.nextDueDate) {
    asset.nextServiceDueDate = event.nextDueDate;
    const basis = event.category === 'service'
      ? cleanText(event.nextDueDateBasis || 'manual', 80)
      : cleanText(event.nextDueDateBasis || 'manual_schedule_review', 80);
    asset.nextServiceDueBasis = basis === '12_month_service_rule' && event.category !== 'service'
      ? 'manual_schedule_review'
      : basis;
  }
  if (event.nextDueHours !== null && event.nextDueHours !== undefined && event.nextDueHours !== '') {
    asset.nextServiceDueHours = event.nextDueHours;
  } else if (options.clearMissingHours) {
    delete asset.nextServiceDueHours;
  }
  if (event.nextDueMileage !== null && event.nextDueMileage !== undefined && event.nextDueMileage !== '') {
    asset.nextServiceDueMileage = event.nextDueMileage;
  } else if (options.clearMissingMileage) {
    delete asset.nextServiceDueMileage;
  }
}

function plantGroupForAsset(asset) {
  if (isVehicleAsset(asset)) {
    return { key: 'vehicles', label: 'Vehicles' };
  }
  const text = [
    asset?.displayName,
    asset?.machineType,
    asset?.plantNumber,
    asset?.serialNumber,
  ].filter(Boolean).join(' ').toLowerCase();

  if (/(dumper|thwaites|benford|pt3000|pt6000|pt9000|hd1000|hd1001)/.test(text)) {
    return { key: 'dumpers', label: 'Dumpers' };
  }
  if (/\b(breaker|saw|stihl|hilti|bosch|pecker|borer|auger|drill|laser|pump|generator|grinder|mixer|jib|bucket|attachment|tool)\b/.test(text)) {
    return { key: 'tools', label: 'Tools' };
  }
  if (/\b(roller|telehandler|loader|forklift|tractor|mower|barrow|wacker|plate|compactor|rammer|roller)\b/.test(text)) {
    return { key: 'small_plant', label: 'Small plant' };
  }
  if (/(excavator|digger|kubota|kx\d|kx-|k008|u10|cat\s*3\d{2}|hyundai|mecalac)/.test(text)) {
    return { key: 'diggers', label: 'Diggers' };
  }
  return { key: 'other', label: 'Other' };
}

function withPlantGroup(asset) {
  const group = plantGroupForAsset(asset);
  return { ...asset, plantGroup: group.key, plantGroupLabel: group.label };
}

function cloneValue(value) {
  return JSON.parse(JSON.stringify(value));
}

function safeArray(value) {
  return Array.isArray(value) ? value : [];
}

function safeObject(value) {
  return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
}

function utf8Bytes(value) {
  return new TextEncoder().encode(String(value));
}

function bytesToBase64Url(bytes) {
  let binary = '';
  const chunkSize = 0x8000;
  for (let index = 0; index < bytes.length; index += chunkSize) {
    binary += String.fromCharCode(...bytes.slice(index, index + chunkSize));
  }
  return btoa(binary).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
}

function base64UrlToBytes(value) {
  const padded = String(value || '').replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(String(value || '').length / 4) * 4, '=');
  const binary = atob(padded);
  return Uint8Array.from(binary, char => char.charCodeAt(0));
}

async function sha256Base64Url(value) {
  const digest = await crypto.subtle.digest('SHA-256', utf8Bytes(value));
  return bytesToBase64Url(new Uint8Array(digest));
}

function decodeJwtPayload(token) {
  const parts = String(token || '').split('.');
  if (parts.length < 2) return {};
  try {
    const body = parts[1].replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(parts[1].length / 4) * 4, '=');
    return JSON.parse(atob(body));
  } catch {
    return {};
  }
}

function authDiagnostics(auth) {
  if (!auth || auth === false) return { present: Boolean(auth), badData: auth === false };
  const claims = decodeJwtPayload(auth.token);
  return {
    present: true,
    hasToken: Boolean(auth.token),
    tokenLength: String(auth.token || '').length,
    hasRefreshToken: Boolean(auth.refreshToken),
    refreshTokenLength: String(auth.refreshToken || '').length,
    hasClientId: Boolean(auth.clientId),
    hasTenantId: Boolean(auth.tenantId),
    tmsId: cleanText(auth.tmsId || DEFAULT_TMS, 80),
    claims: {
      aud: cleanText(claims.aud, 160),
      azp: cleanText(claims.azp, 160),
      appid: cleanText(claims.appid, 160),
      tid: cleanText(claims.tid, 160),
      scp: cleanText(claims.scp, 300),
      exp: claims.exp || null,
      expIso: claims.exp ? new Date(claims.exp * 1000).toISOString() : '',
    },
  };
}

function plantIdFromValue(value) {
  const text = cleanText(value, 128);
  if (!text) return null;
  if (/^\d+$/.test(text)) return `plant-${Number(text)}`;
  if (/^[A-Za-z0-9._:-]+$/.test(text)) return text;
  return null;
}

function newPlantId(seed) {
  const base = cleanText(seed, 80).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  const suffix = (typeof crypto !== 'undefined' && crypto.randomUUID) ? crypto.randomUUID().slice(0, 8) : String(Date.now());
  return `plant-${base || 'manual'}-${suffix}`;
}

async function getKvJson(env, key, fallback) {
  const val = await env.PMG_DATA.get(key);
  if (!val) return cloneValue(fallback);
  const parsed = safeJsonParse(val);
  if (parsed === null || parsed === undefined) return cloneValue(fallback);
  return parsed;
}

async function putKvJson(env, key, value) {
  await env.PMG_DATA.put(key, JSON.stringify(value));
}

async function getHaultechAuth(env, options = {}) {
  const now = Date.now();
  if (
    !options.force &&
    haultechAuthCache?.auth &&
    now - haultechAuthCache.loadedAt < HAULTECH_AUTH_CACHE_MS
  ) {
    return haultechAuthCache.auth;
  }
  const authVal = await env.PMG_DATA.get('haultech-auth');
  if (!authVal) return null;
  const auth = safeJsonParse(authVal);
  if (!auth) return false;
  haultechAuthCache = { auth, loadedAt: now };
  return auth;
}

function setHaultechAuthCache(auth) {
  haultechAuthCache = auth ? { auth, loadedAt: Date.now() } : null;
}

function latestDate(a, b) {
  if (!a) return b || '';
  if (!b) return a || '';
  return a > b ? a : b;
}

function latestTimestamp(a, b) {
  if (!a) return b || '';
  if (!b) return a || '';
  return String(a) > String(b) ? String(a) : String(b);
}

function plantEventActivityAt(event) {
  return cleanText(event?.createdAt || event?.updatedAt || event?.date || '', 80);
}

function addCalendarMonths(value, months) {
  const match = String(value || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return '';
  const year = Number(match[1]);
  const monthIndex = Number(match[2]) - 1;
  const day = Number(match[3]);
  const targetMonthIndex = monthIndex + months;
  const targetYear = year + Math.floor(targetMonthIndex / 12);
  const targetMonth = ((targetMonthIndex % 12) + 12) % 12;
  const lastDay = new Date(Date.UTC(targetYear, targetMonth + 1, 0)).getUTCDate();
  const targetDay = Math.min(day, lastDay);
  return `${targetYear}-${String(targetMonth + 1).padStart(2, '0')}-${String(targetDay).padStart(2, '0')}`;
}

function serviceDueDateInfo(asset) {
  if (isValidIsoDate(asset.nextServiceDueDate)) {
    return {
      date: asset.nextServiceDueDate,
      basis: cleanText(asset.nextServiceDueBasis || 'manual', 80),
    };
  }
  const date = addCalendarMonths(asset.lastServiceDate, PLANT_SERVICE_INTERVAL_MONTHS);
  return date ? { date, basis: '12_month_service_rule' } : { date: '', basis: '' };
}

function plantDateDueStatus(asset, today) {
  const info = serviceDueDateInfo(asset);
  if (!info.date) return null;
  const dueTime = Date.parse(`${info.date}T00:00:00Z`);
  const todayTime = Date.parse(`${today}T00:00:00Z`);
  const days = Math.round((dueTime - todayTime) / 86400000);
  const labelPrefix = info.basis === '12_month_service_rule' ? '12-month' : 'Date';
  if (days < 0) return { state: 'overdue', label: `${labelPrefix} due`, days, dueDate: info.date, dueBasis: info.basis, dueType: 'date' };
  if (days <= PLANT_DATE_DUE_SOON_DAYS) return { state: 'due-soon', label: `${labelPrefix} soon`, days, dueDate: info.date, dueBasis: info.basis, dueType: 'date' };
  return { state: 'scheduled', label: `${labelPrefix} set`, days, dueDate: info.date, dueBasis: info.basis, dueType: 'date' };
}

function plantHoursDueStatus(asset) {
  if (asset.nextServiceDueHours && asset.lastKnownHours) {
    const remaining = asset.nextServiceDueHours - asset.lastKnownHours;
    if (remaining <= 0) return { state: 'overdue', label: 'Hours due', hoursRemaining: remaining, dueType: 'hours' };
    if (remaining <= PLANT_HOURS_DUE_SOON) return { state: 'due-soon', label: 'Hours soon', hoursRemaining: remaining, dueType: 'hours' };
    return { state: 'scheduled', label: 'Hours set', hoursRemaining: remaining, dueType: 'hours' };
  }
  return null;
}

function plantMileageDueStatus(asset) {
  if (asset.nextServiceDueMileage && asset.lastKnownMileage) {
    const remaining = asset.nextServiceDueMileage - asset.lastKnownMileage;
    if (remaining <= 0) return { state: 'overdue', label: 'Mileage due', mileageRemaining: remaining, dueType: 'mileage' };
    if (remaining <= VEHICLE_MILEAGE_DUE_SOON) return { state: 'due-soon', label: 'Mileage soon', mileageRemaining: remaining, dueType: 'mileage' };
    return { state: 'scheduled', label: 'Mileage set', mileageRemaining: remaining, dueType: 'mileage' };
  }
  return null;
}

function comparePlantDueCandidates(a, b) {
  const order = { overdue: 0, 'due-soon': 1, scheduled: 2 };
  const stateDiff = (order[a.state] ?? 9) - (order[b.state] ?? 9);
  if (stateDiff) return stateDiff;
  if (a.dueType === 'date' && b.dueType === 'date') return a.days - b.days;
  if (a.dueType === 'hours' && b.dueType === 'hours') return a.hoursRemaining - b.hoursRemaining;
  if (a.dueType === 'mileage' && b.dueType === 'mileage') return a.mileageRemaining - b.mileageRemaining;
  if (a.state === 'scheduled') return a.dueType === 'date' ? -1 : 1;
  return ['hours', 'mileage'].includes(a.dueType) ? -1 : 1;
}

function plantDueStatus(asset) {
  const today = new Date().toISOString().slice(0, 10);
  const candidates = [plantHoursDueStatus(asset), plantMileageDueStatus(asset), plantDateDueStatus(asset, today)].filter(Boolean);
  if (candidates.length) return candidates.sort(comparePlantDueCandidates)[0];
  if (asset.lastInspectionDate) return { state: 'watch', label: 'No service date' };
  return { state: 'unknown', label: 'Needs first setup' };
}

function plantPushAlertForAsset(asset) {
  const meta = asset.dueMeta || plantDueStatus(asset);
  if (!meta) return null;
  if (meta.dueType === 'hours') {
    if (meta.state === 'overdue') {
      return {
        plantNumber: asset.plantNumber || '',
        displayName: asset.displayName || asset.id,
        status: 'hours_overdue',
        label: 'Hours service overdue',
        detail: 'Service hours are overdue.',
        dueType: 'hours',
        hoursRemaining: meta.hoursRemaining,
      };
    }
    return null;
  }
  if (meta.dueType === 'mileage') {
    if (meta.state === 'overdue') {
      return {
        plantNumber: asset.plantNumber || '',
        displayName: asset.displayName || asset.id,
        status: 'mileage_overdue',
        label: 'Mileage service overdue',
        detail: 'Service mileage is overdue.',
        dueType: 'mileage',
        mileageRemaining: meta.mileageRemaining,
      };
    }
    return null;
  }
  if (meta.dueType !== 'date' || !Number.isFinite(Number(meta.days))) return null;
  const days = Number(meta.days);
  if (days < 0) {
    return {
      plantNumber: asset.plantNumber || '',
      displayName: asset.displayName || asset.id,
      status: 'overdue',
      label: 'Service overdue',
      detail: `Due date was ${meta.dueDate}.`,
      dueType: 'date',
      dueDate: meta.dueDate,
      days,
    };
  }
  if (!PLANT_PUSH_ALERT_DAYS.has(days)) return null;
  return {
    plantNumber: asset.plantNumber || '',
    displayName: asset.displayName || asset.id,
    status: days === 0 ? 'due_today' : `due_in_${days}_days`,
    label: days === 0 ? 'Service due today' : `Service due in ${days} days`,
    detail: `Due date ${meta.dueDate}.`,
    dueType: 'date',
    dueDate: meta.dueDate,
    days,
  };
}

function plantPushAlertsFromState(state) {
  return safeArray(state.assets)
    .map(asset => ({ assetId: asset.id, ...plantPushAlertForAsset(asset) }))
    .filter(alert => alert.label)
    .sort((a, b) => {
      const ad = Number.isFinite(Number(a.days)) ? Number(a.days) : -9999;
      const bd = Number.isFinite(Number(b.days)) ? Number(b.days) : -9999;
      if (ad !== bd) return ad - bd;
      return String(a.plantNumber || '').localeCompare(String(b.plantNumber || ''), undefined, { numeric: true });
    });
}

function plantAlertIdentity(asset) {
  const meta = asset?.dueMeta || plantDueStatus(asset || {});
  if (!meta) return null;
  const assetId = cleanText(asset?.id, 140);
  if (!assetId) return null;
  let band = '';
  let target = '';
  if (meta.dueType === 'hours' && ['overdue', 'due-soon'].includes(meta.state)) {
    band = meta.state === 'overdue' ? 'hours_overdue' : 'hours_due_soon';
    target = cleanText(asset?.nextServiceDueHours || meta.nextServiceDueHours || '', 40);
  } else if (meta.dueType === 'mileage' && ['overdue', 'due-soon'].includes(meta.state)) {
    band = meta.state === 'overdue' ? 'mileage_overdue' : 'mileage_due_soon';
    target = cleanText(asset?.nextServiceDueMileage || meta.nextServiceDueMileage || '', 40);
  } else if (meta.dueType === 'date' && Number.isFinite(Number(meta.days)) && Number(meta.days) <= PLANT_DATE_DUE_SOON_DAYS) {
    const days = Number(meta.days);
    band = days < 0 ? 'date_overdue' : days === 0 ? 'date_due_today' : days <= 2 ? 'date_due_2' : days <= 15 ? 'date_due_15' : 'date_due_30';
    target = cleanText(meta.dueDate || asset?.nextServiceDueDate || '', 40);
  }
  if (!band) return null;
  return {
    assetId,
    band,
    target,
    fingerprint: `${assetId}|${meta.dueType}|${target}|${band}`,
  };
}

function plantAssetWithAcknowledgement(asset, acknowledgements) {
  const identity = plantAlertIdentity(asset);
  if (!identity) return { ...asset, alertAcknowledgement: null };
  const stored = safeObject(acknowledgements?.[identity.assetId]);
  const current = Boolean(
    stored.acknowledgedAt
    && stored.acknowledgedBy === 'Tony'
    && stored.fingerprint === identity.fingerprint
  );
  return {
    ...asset,
    alertAcknowledgement: {
      current,
      acknowledgedAt: current ? stored.acknowledgedAt : '',
      acknowledgedBy: current ? stored.acknowledgedBy : '',
    },
  };
}

function normalisePushSubscription(body) {
  const endpoint = cleanText(body?.endpoint, 2000);
  if (!endpoint || !endpoint.startsWith('https://')) return null;
  const keys = safeObject(body?.keys);
  const p256dh = cleanText(keys.p256dh, 300);
  const auth = cleanText(keys.auth, 160);
  return {
    endpoint,
    expirationTime: body?.expirationTime || null,
    keys: { p256dh, auth },
    timezone: cleanText(body?.timezone, 80),
    userAgent: cleanText(body?.userAgent, 240),
    role: cleanText(body?.role || 'tony', 40),
    enabled: body?.enabled !== false,
  };
}

function ukDateParts(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/London',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(date).reduce((acc, part) => {
    if (part.type !== 'literal') acc[part.type] = part.value;
    return acc;
  }, {});
  return {
    date: `${parts.year}-${parts.month}-${parts.day}`,
    hour: Number(parts.hour),
    minute: Number(parts.minute),
  };
}

function isPlantPushWindow(now = new Date()) {
  const uk = ukDateParts(now);
  return uk.hour === 8 && uk.minute < 30;
}

function vapidPublicJwk() {
  const raw = base64UrlToBytes(PLANT_PUSH_PUBLIC_KEY);
  if (raw.length !== 65 || raw[0] !== 4) return null;
  return {
    kty: 'EC',
    crv: 'P-256',
    x: bytesToBase64Url(raw.slice(1, 33)),
    y: bytesToBase64Url(raw.slice(33, 65)),
  };
}

function derEcdsaToJose(signature) {
  const bytes = new Uint8Array(signature);
  if (bytes.length === 64) return bytesToBase64Url(bytes);
  if (bytes[0] !== 0x30) return bytesToBase64Url(bytes);
  let offset = 2;
  if (bytes[1] & 0x80) offset = 2 + (bytes[1] & 0x7f);
  if (bytes[offset] !== 0x02) return bytesToBase64Url(bytes);
  const rLength = bytes[offset + 1];
  let r = bytes.slice(offset + 2, offset + 2 + rLength);
  offset += 2 + rLength;
  if (bytes[offset] !== 0x02) return bytesToBase64Url(bytes);
  const sLength = bytes[offset + 1];
  let s = bytes.slice(offset + 2, offset + 2 + sLength);
  while (r.length > 32 && r[0] === 0) r = r.slice(1);
  while (s.length > 32 && s[0] === 0) s = s.slice(1);
  const out = new Uint8Array(64);
  out.set(r.slice(-32), 32 - Math.min(32, r.length));
  out.set(s.slice(-32), 64 - Math.min(32, s.length));
  return bytesToBase64Url(out);
}

async function vapidAuthHeader(env, endpoint) {
  const privateKey = cleanText(env.WEB_PUSH_PRIVATE_KEY, 120);
  const publicJwk = vapidPublicJwk();
  if (!privateKey || !publicJwk) return null;
  const audience = new URL(endpoint).origin;
  const header = bytesToBase64Url(utf8Bytes(JSON.stringify({ typ: 'JWT', alg: 'ES256' })));
  const body = bytesToBase64Url(utf8Bytes(JSON.stringify({
    aud: audience,
    exp: Math.floor(Date.now() / 1000) + 12 * 60 * 60,
    sub: PLANT_PUSH_SUBJECT,
  })));
  const signingInput = `${header}.${body}`;
  const key = await crypto.subtle.importKey(
    'jwk',
    { ...publicJwk, d: privateKey, ext: true },
    { name: 'ECDSA', namedCurve: 'P-256' },
    false,
    ['sign']
  );
  const signature = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, utf8Bytes(signingInput));
  return `vapid t=${signingInput}.${derEcdsaToJose(signature)}, k=${PLANT_PUSH_PUBLIC_KEY}`;
}

async function sendPlantPush(env, subscription) {
  try {
    const authHeader = await vapidAuthHeader(env, subscription.endpoint);
    if (!authHeader) return { ok: false, status: 0, error: 'web_push_secret_missing' };
    const response = await fetch(subscription.endpoint, {
      method: 'POST',
      headers: {
        TTL: '86400',
        Urgency: 'normal',
        Topic: 'pmg-plant-service-alert',
        Authorization: authHeader,
      },
    });
    return { ok: response.status >= 200 && response.status < 300, status: response.status, expired: [404, 410].includes(response.status) };
  } catch (error) {
    return { ok: false, status: 0, error: cleanText(error?.message || error, 300) };
  }
}

async function runScheduledPlantPushAlerts(env, event) {
  const uk = ukDateParts();
  const status = {
    checkedAt: new Date().toISOString(),
    ukDate: uk.date,
    ukHour: uk.hour,
    ukMinute: uk.minute,
    cron: event?.cron || '',
    status: 'skipped',
    alertCount: 0,
    subscriptionCount: 0,
    sent: 0,
    failed: 0,
  };
  if (!isPlantPushWindow()) {
    await putKvJson(env, PLANT_PUSH_LAST_RUN_KEY, status);
    return status;
  }
  const previous = await getKvJson(env, PLANT_PUSH_LAST_RUN_KEY, {});
  if (previous.ukDate === uk.date && ['sent', 'no_alerts', 'no_subscriptions', 'secret_missing'].includes(previous.status)) {
    return previous;
  }
  const state = await loadPlantData(env);
  const alerts = plantPushAlertsFromState(state);
  status.alertCount = alerts.length;
  status.alerts = alerts.slice(0, 10);
  if (!alerts.length) {
    status.status = 'no_alerts';
    await putKvJson(env, PLANT_PUSH_LAST_RUN_KEY, status);
    return status;
  }
  if (!cleanText(env.WEB_PUSH_PRIVATE_KEY, 120)) {
    status.status = 'secret_missing';
    await putKvJson(env, PLANT_PUSH_LAST_RUN_KEY, status);
    return status;
  }
  const subscriptions = safeObject(await getKvJson(env, PLANT_PUSH_SUBSCRIPTIONS_KEY, {}));
  const enabled = Object.entries(subscriptions).filter(([, subscription]) => subscription?.enabled && subscription?.endpoint);
  status.subscriptionCount = enabled.length;
  if (!enabled.length) {
    status.status = 'no_subscriptions';
    await putKvJson(env, PLANT_PUSH_LAST_RUN_KEY, status);
    return status;
  }
  const expiredIds = [];
  const results = [];
  for (const [id, subscription] of enabled) {
    const result = await sendPlantPush(env, subscription);
    results.push({ id, ...result });
    if (result.ok) status.sent += 1;
    else status.failed += 1;
    if (result.expired) expiredIds.push(id);
  }
  for (const id of expiredIds) delete subscriptions[id];
  if (expiredIds.length) await putKvJson(env, PLANT_PUSH_SUBSCRIPTIONS_KEY, subscriptions);
  status.status = status.sent ? 'sent' : 'failed';
  status.results = results.slice(0, 20);
  await putKvJson(env, PLANT_PUSH_LAST_RUN_KEY, status);
  return status;
}

function normaliseFilterPart(part, assetId, source) {
  const type = cleanText(part?.type || part?.label || 'Service/parts note', 120);
  const code = cleanText(part?.code || part?.partNumber || '', 160);
  const notes = cleanText(part?.notes || '', 600);
  const idSeed = `${assetId}|${type}|${code}|${notes}|${source?.row || ''}`;
  return {
    id: cleanText(part?.id, 140) || `part-${idSeed.split('').reduce((sum, ch) => ((sum * 31) + ch.charCodeAt(0)) >>> 0, 7).toString(16)}`,
    assetId,
    type,
    code,
    notes,
    source,
  };
}

function mergePlantData(snapshot, manualEvents, assetOverrides, filterOverrides) {
  const baseSnapshot = safeObject(snapshot);
  const assetMap = new Map();
  const history = safeArray(baseSnapshot.history).map(item => ({ ...item, origin: item.origin || 'workbook' }));
  const reviewItems = safeArray(baseSnapshot.reviewItems);
  const filterParts = {};

  for (const asset of safeArray(baseSnapshot.assets)) {
    if (asset && asset.id) assetMap.set(asset.id, { ...asset });
  }

  for (const [assetId, override] of Object.entries(safeObject(assetOverrides))) {
    const existing = assetMap.get(assetId) || {
      id: assetId,
      plantNumber: cleanText(override.plantNumber) || assetId.replace(/^plant-/, ''),
      displayName: cleanText(override.displayName) || cleanText(override.machineType) || assetId,
      machineType: '',
      serialNumber: '',
      year: '',
      site: '',
      scheduleNotes: [],
      sources: [],
    };
    assetMap.set(assetId, { ...existing, ...safeObject(override), id: assetId, origin: 'manual' });
  }

  for (const [assetId, parts] of Object.entries(safeObject(baseSnapshot.filterParts))) {
    filterParts[assetId] = safeArray(parts).map(part => normaliseFilterPart(part, assetId, part.source || { type: 'workbook' }));
  }
  for (const [assetId, parts] of Object.entries(safeObject(filterOverrides))) {
    filterParts[assetId] = [
      ...(filterParts[assetId] || []),
      ...safeArray(parts).map(part => normaliseFilterPart(part, assetId, part.source || { type: 'manual' })),
    ];
  }

  for (const event of safeArray(manualEvents)) {
    if (!event || !event.assetId) continue;
    history.push({ ...event, origin: 'mechanic_app' });
    const asset = assetMap.get(event.assetId) || {
      id: event.assetId,
      plantNumber: event.plantNumber || event.assetId.replace(/^plant-/, ''),
      displayName: event.plantNumber ? `Plant ${event.plantNumber}` : event.assetId,
      machineType: '',
      serialNumber: '',
      year: '',
      site: '',
      scheduleNotes: [],
      sources: [],
    };
    asset.lastKnownHours = Math.max(asset.lastKnownHours || 0, event.hours || 0) || asset.lastKnownHours || null;
    asset.lastKnownMileage = Math.max(asset.lastKnownMileage || 0, event.mileage || event.odometer || 0) || asset.lastKnownMileage || null;
    if (event.category === 'service') {
      asset.lastServiceDate = latestDate(asset.lastServiceDate, event.date);
      if (event.hours) asset.lastServiceHours = event.hours;
      if (event.mileage || event.odometer) asset.lastServiceMileage = event.mileage || event.odometer;
      applyPlantServiceSchedule(asset, event, { clearMissingHours: true, clearMissingMileage: true });
    } else if (plantEventHasScheduleUpdate(event)) {
      applyPlantServiceSchedule(asset, event);
      asset.lastServiceScheduleReviewDate = latestDate(asset.lastServiceScheduleReviewDate, event.date);
      asset.lastServiceScheduleReviewType = cleanText(event.serviceType || event.category, 120);
    }
    if (event.category === 'inspection') asset.lastInspectionDate = latestDate(asset.lastInspectionDate, event.date);
    asset.latestMechanicEntryAt = latestTimestamp(asset.latestMechanicEntryAt, plantEventActivityAt(event));
    asset.lastWorkedAt = latestTimestamp(asset.lastWorkedAt, plantEventActivityAt(event));
    assetMap.set(event.assetId, asset);

    if (event.filterParts?.length) {
      filterParts[event.assetId] = [
        ...(filterParts[event.assetId] || []),
        ...event.filterParts.map(part => normaliseFilterPart(part, event.assetId, { type: 'mechanic_app', eventId: event.id })),
      ];
    }
  }

  const historyByAsset = {};
  for (const event of history) {
    if (!event.assetId) continue;
    historyByAsset[event.assetId] = historyByAsset[event.assetId] || [];
    historyByAsset[event.assetId].push(event);
  }
  for (const events of Object.values(historyByAsset)) {
    events.sort((a, b) => String(b.date || b.createdAt || '').localeCompare(String(a.date || a.createdAt || '')));
  }

  const reviewByAsset = {};
  for (const item of reviewItems) {
    if (!item.assetId) continue;
    reviewByAsset[item.assetId] = reviewByAsset[item.assetId] || [];
    reviewByAsset[item.assetId].push(item);
  }

  const assets = Array.from(assetMap.values()).map(asset => {
    const status = plantDueStatus(asset);
    const latestHistoryAt = safeArray(historyByAsset[asset.id]).reduce((latest, event) => latestTimestamp(latest, plantEventActivityAt(event)), '');
    const lastWorkedAt = [
      asset.lastWorkedAt,
      asset.latestMechanicEntryAt,
      latestHistoryAt,
      asset.updatedAt,
      asset.lastServiceDate,
      asset.lastInspectionDate,
      asset.lastServiceScheduleReviewDate,
      asset.lastCostDate,
    ].reduce((latest, value) => latestTimestamp(latest, value), '');
    return withPlantGroup({
      ...asset,
      lastWorkedAt,
      latestHistoryAt,
      dueStatus: status.state,
      dueLabel: status.label,
      dueMeta: status,
      historyCount: (historyByAsset[asset.id] || []).length,
      filterPartCount: (filterParts[asset.id] || []).length,
      reviewCount: (reviewByAsset[asset.id] || []).length,
    });
  });

  assets.sort((a, b) => {
    const an = /^\d+$/.test(String(a.plantNumber || '')) ? Number(a.plantNumber) : Number.POSITIVE_INFINITY;
    const bn = /^\d+$/.test(String(b.plantNumber || '')) ? Number(b.plantNumber) : Number.POSITIVE_INFINITY;
    if (an !== bn) return an - bn;
    return String(a.displayName || a.id).localeCompare(String(b.displayName || b.id));
  });

  const baseStats = safeObject(baseSnapshot.stats);
  const stats = {
    assetCount: assets.length,
    historyEventCount: history.length,
    filterPartCount: Object.values(filterParts).reduce((sum, parts) => sum + parts.length, 0),
    reviewItemCount: reviewItems.length,
    unusedSchedulePlantNumberCount: baseStats.unusedSchedulePlantNumberCount || 0,
    serviceDateScheduleCount: assets.filter(asset => {
      const info = serviceDueDateInfo(asset);
      return info.date && info.basis === '12_month_service_rule';
    }).length,
    dueSoonCount: assets.filter(asset => asset.dueStatus === 'due-soon').length,
    overdueCount: assets.filter(asset => asset.dueStatus === 'overdue').length,
    manualEventCount: safeArray(manualEvents).length,
    plantGroupCounts: assets.reduce((counts, asset) => {
      const key = asset.plantGroup || 'other';
      counts[key] = (counts[key] || 0) + 1;
      return counts;
    }, {}),
    importedAt: baseSnapshot.importedAt || '',
    generatedAt: baseSnapshot.generatedAt || '',
  };

  return {
    schema: 'pmg-plant-state-v1',
    sharePointEvidenceRoot: baseSnapshot.sharePointEvidenceRoot || 'SHARED/Plant and Tool Service Records',
    sources: safeObject(baseSnapshot.sources),
    plantOnlyRules: safeObject(baseSnapshot.plantOnlyRules),
    assets,
    history,
    historyByAsset,
    filterParts,
    reviewItems,
    reviewByAsset,
    stats,
  };
}

async function loadPlantData(env) {
  const snapshot = await getKvJson(env, PLANT_SNAPSHOT_KEY, {});
  const manualEvents = await getKvJson(env, PLANT_MANUAL_EVENTS_KEY, []);
  const assetOverrides = await getKvJson(env, PLANT_ASSET_OVERRIDES_KEY, {});
  const filterOverrides = await getKvJson(env, PLANT_FILTER_OVERRIDES_KEY, {});
  const acknowledgements = safeObject(await getKvJson(env, PLANT_ALERT_ACKNOWLEDGEMENTS_KEY, {}));
  const state = mergePlantData(snapshot, manualEvents, assetOverrides, filterOverrides);
  state.assets = safeArray(state.assets).map(asset => plantAssetWithAcknowledgement(asset, acknowledgements));
  return state;
}

async function acknowledgePlantAlert(env, assetId) {
  const state = await loadPlantData(env);
  const asset = state.assets.find(item => item?.id === assetId);
  if (!asset) return { ok: false, error: 'plant_asset_not_found', status: 404 };
  const identity = plantAlertIdentity(asset);
  if (!identity) return { ok: false, error: 'plant_alert_not_current', status: 409 };
  const acknowledgements = safeObject(await getKvJson(env, PLANT_ALERT_ACKNOWLEDGEMENTS_KEY, {}));
  const existing = safeObject(acknowledgements[assetId]);
  const idempotent = Boolean(
    existing.acknowledgedAt
    && existing.acknowledgedBy === 'Tony'
    && existing.fingerprint === identity.fingerprint
  );
  if (!idempotent) {
    acknowledgements[assetId] = {
      assetId,
      fingerprint: identity.fingerprint,
      band: identity.band,
      target: identity.target,
      acknowledgedBy: 'Tony',
      acknowledgedAt: new Date().toISOString(),
    };
    await putKvJson(env, PLANT_ALERT_ACKNOWLEDGEMENTS_KEY, acknowledgements);
  }
  const updated = await loadPlantData(env);
  const updatedAsset = updated.assets.find(item => item?.id === assetId);
  return { ok: true, idempotent, asset: updatedAsset, status: 200 };
}

function torqueTaskFromEvent(event, asset, vehicleRef) {
  const eventId = cleanText(event?.id, 140);
  const activityAt = plantEventActivityAt(event);
  const taskId = cleanText(event?.torqueTaskId, 140) || `torque-${eventId || normaliseVehicleRef(asset?.id || vehicleRef)}-${cleanText(activityAt || event?.date || Date.now(), 40).replace(/[^A-Za-z0-9]/g, '')}`;
  return {
    taskId,
    eventId,
    assetId: cleanText(asset?.id, 140),
    vehicle: normaliseVehicleRef(vehicleRef || asset?.plantNumber || asset?.displayName),
    displayVehicle: cleanText(asset?.plantNumber || asset?.displayName || vehicleRef, 120),
    date: maybeIsoDate(event?.date),
    createdAt: cleanText(event?.createdAt || activityAt, 80),
    torqueNm: torqueNmFromEvent(event),
    sourceName: cleanText(event?.sourceName || event?.createdBy || 'Mechanic app', 120),
    createdBy: cleanText(event?.createdBy || event?.sourceName || 'Mechanic app', 120),
    note: cleanText(event?.description || event?.anomalies || event?.serviceType || 'Wheel torque re-check required', 500),
  };
}

function ticketTorqueConfirmations(ticket) {
  return [
    ...safeArray(ticket?.torqueChecks),
    ...safeArray(ticket?.torqueConfirmations),
    ...(ticket?.torqueCheck ? [ticket.torqueCheck] : []),
  ].filter(item => item && typeof item === 'object');
}

function ticketConfirmsTorqueTask(ticket, task) {
  if (ticket?.type !== 'driver_walkaround') return false;
  if (normaliseVehicleRef(ticket?.vehicle) !== normaliseVehicleRef(task.vehicle)) return false;
  const ticketAt = cleanText(ticket?.completedAt || ticket?.createdAt || '', 80);
  const taskAt = cleanText(task.createdAt || task.date || '', 80);
  if (ticketAt && taskAt && ticketAt < taskAt) return false;
  return ticketTorqueConfirmations(ticket).some(confirmation => {
    if (confirmation.confirmed !== true) return false;
    const confirmationTask = cleanText(confirmation.taskId, 140);
    const confirmationEvent = cleanText(confirmation.eventId, 140);
    return (confirmationTask && confirmationTask === task.taskId)
      || (confirmationEvent && confirmationEvent === task.eventId)
      || (!confirmationTask && !confirmationEvent);
  });
}

async function listStoredTickets(env) {
  const tickets = [];
  let cursor;
  do {
    const list = await env.PMG_DATA.list({ prefix: 'ticket:', cursor, limit: 1000 });
    tickets.push(...await bulkTicketRows(env, list.keys.map(({ name }) => name)));
    cursor = list.list_complete ? undefined : list.cursor;
    if (!list.list_complete && !cursor) throw new Error('ticket_page_incomplete');
  } while (cursor);
  return tickets;
}

async function openTorqueTasksForVehicle(env, vehicleRef) {
  const state = await loadPlantData(env);
  const assets = state.assets.filter(asset => assetMatchesVehicle(asset, vehicleRef));
  if (!assets.length) return { state, assets, tasks: [] };
  const tickets = await listStoredTickets(env);
  const tasks = [];
  for (const asset of assets) {
    for (const event of safeArray(state.historyByAsset[asset.id])) {
      if (!isWheelTorqueRequiredEvent(event)) continue;
      const task = torqueTaskFromEvent(event, asset, vehicleRef);
      if (!tickets.some(ticket => ticketConfirmsTorqueTask(ticket, task))) {
        tasks.push(task);
      }
    }
  }
  tasks.sort((a, b) => String(b.createdAt || b.date || '').localeCompare(String(a.createdAt || a.date || '')));
  return { state, assets, tasks };
}

function publicPlantEvent(event) {
  if (!event.repairSignOff) return event;
  const {strokes, deviceId, ...signOff} = event.repairSignOff;
  return {...event,repairSignOff:signOff};
}

function validPlantSignature(strokes) {
  if (!Array.isArray(strokes) || !strokes.length || strokes.length > 40) return false;
  let count = 0;
  for (const stroke of strokes) {
    if (!Array.isArray(stroke) || !stroke.length || (count += stroke.length) > 1200) return false;
    if (stroke.some(point => !Array.isArray(point) || point.length !== 2 ||
      !point.every(n => Number.isInteger(n) && n >= 0 && n <= 1000))) return false;
  }
  return strokes.some(stroke => stroke.length >= 3 && stroke.some(([x,y]) =>
    Math.abs(x-stroke[0][0]) >= 12 || Math.abs(y-stroke[0][1]) >= 12));
}

function signedPlantRepair(body) {
  const signOff = body.repairSignOff;
  const verification = cleanMultiline(signOff?.verification,1200);
  const defect = cleanMultiline(signOff?.defect,1200);
  if (signOff?.signer !== 'Tony' || signOff.confirmed !== true || !validPlantSignature(signOff.strokes) ||
      verification.length < 5 || defect.length < 5 || cleanMultiline(body.description || body.workDone,5000).length < 5) {
    return null;
  }
  return {signer:'Tony',method:'declared_name_drawn_signature',defect,verification,confirmed:true,strokes:signOff.strokes};
}

async function appendPlantEvent(env, event) {
  const events = safeArray(await getKvJson(env, PLANT_MANUAL_EVENTS_KEY, []));
  // A queued signature must survive until its evidence copy is filed.
  const firstRecentIndex = events.length - 1999;
  const retained = events.filter((entry,index) => index >= firstRecentIndex ||
    (entry?.repairSignOff && entry.sharePointWriteState !== 'linked'));
  await putKvJson(env, PLANT_MANUAL_EVENTS_KEY, [...retained,event]);
}

// ── Haultech token auto-refresh via Microsoft ROPC refresh_token flow ────────
async function refreshHaultechToken(env) {
  const auth = await getHaultechAuth(env, { force: true });
  if (!auth || auth === false) return null;
  if (!auth.refreshToken || !auth.clientId || !auth.tenantId) return null;

  const params = new URLSearchParams({
    grant_type: 'refresh_token',
    client_id: auth.clientId,
    refresh_token: auth.refreshToken,
    scope: `${auth.clientId}/access_as_user offline_access`,
  });

  try {
    const resp = await fetch(`https://login.microsoftonline.com/${auth.tenantId}/oauth2/v2.0/token`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Origin': 'https://app.httms.uk',
        'User-Agent': 'Mozilla/5.0',
      },
      body: params.toString(),
    });
    const result = await resp.json();
    if (result.access_token) {
      // Update stored auth with new tokens
      auth.token = result.access_token;
      if (result.refresh_token) auth.refreshToken = result.refresh_token;
      await env.PMG_DATA.put('haultech-auth', JSON.stringify(auth));
      setHaultechAuthCache(auth);
      return result.access_token;
    }
  } catch (e) {}
  return null;
}

async function recordHaultechRefreshHealth(env, status) {
  const payload = {
    checkedAt: new Date().toISOString(),
    ...status,
  };
  await putKvJson(env, HAULTECH_REFRESH_HEALTH_KEY, payload);
  return payload;
}

async function runScheduledHaultechRefresh(env, event) {
  const newToken = await refreshHaultechToken(env);
  const status = await recordHaultechRefreshHealth(env, {
    ok: Boolean(newToken),
    refreshed: Boolean(newToken),
    source: 'cloudflare-scheduled',
    cron: event?.cron || '',
    error: newToken ? '' : 'refresh_failed',
  });
  if (!newToken) throw new Error('haultech_refresh_failed');
  return status;
}

async function fetchHaultechCustomerPage(env, continuationToken = '') {
  const auth = await getHaultechAuth(env);
  if (!auth || auth === false) throw new Error('no_haultech_auth');
  const qs = { take: '1000' };
  if (continuationToken) qs.continuationToken = continuationToken;
  const url = `${HT_BASE}${queryPath('/api/Customer/GetCustomerPaginated', qs)}`;
  const headers = {
    'Authorization': `Bearer ${auth.token}`,
    'oauthTmsId': auth.tmsId || DEFAULT_TMS,
    'Accept': 'application/json',
  };
  let resp = await fetch(url, { headers });
  if (resp.status === 401 && auth.refreshToken) {
    const newToken = await refreshHaultechToken(env);
    if (newToken) resp = await fetch(url, { headers: { ...headers, 'Authorization': `Bearer ${newToken}` } });
  }
  if (!resp.ok) throw new Error(`haultech_customers_http_${resp.status}`);
  const rows = await resp.json();
  return {
    rows: Array.isArray(rows) ? rows : [],
    continuationToken: resp.headers.get('continuationtoken') || '',
  };
}

async function fetchLiveHaultechCustomers(env) {
  const customers = [];
  let continuationToken = '';
  do {
    const page = await fetchHaultechCustomerPage(env, continuationToken);
    customers.push(...page.rows);
    continuationToken = page.continuationToken;
  } while (continuationToken);

  const candidates = [];
  const hasAndreBusinessAccount = customers.some(customer => cleanText(customer?.id, 80) === ANDRE_BUSINESS_CUSTOMER_ID);
  for (const customer of customers) {
    if (customer?.active === false) continue;
    const id = cleanText(customer?.id, 80);
    if (hasAndreBusinessAccount && id === ANDRE_OLD_CUSTOMER_ID) continue;
    let name = cleanText(customer?.companyName, 200);
    if (!name || !id) continue;
    let code = cleanText(customer?.customerCode, 120);
    let aliases = [];
    if (id === ANDRE_BUSINESS_CUSTOMER_ID) {
      name = ANDRE_BUSINESS_NAME;
      code = 'Andre';
      aliases = ['Andre', 'Andrei', 'Andrews Paving', 'Andrews Paving and Landscaping'];
    } else if (id === IAN_CARTER_CUSTOMER_ID || name.toLowerCase() === 'ian carter') {
      aliases = IAN_CARTER_ALIASES.slice();
    } else if (id === W_ROBINSON_CUSTOMER_ID || name.toLowerCase() === 'w.robinson') {
      aliases = W_ROBINSON_ALIASES.slice();
    } else if (id === GARSTANG_GROUND_CUSTOMER_ID || name.toLowerCase() === 'garstang ground services ltd') {
      aliases = GARSTANG_GROUND_ALIASES.slice();
    } else if (id === P_BAKER_CUSTOMER_ID || name.toLowerCase() === 'p. baker groundworks') {
      aliases = P_BAKER_ALIASES.slice();
    } else if (id === RESOURCE_RECYCLING_CUSTOMER_ID || name.toLowerCase() === 'resource recycling solutions') {
      aliases = RESOURCE_RECYCLING_ALIASES.slice();
    }
    if (id === 'f5dca49e-cb8d-4d29-a65b-1f2879b87784') {
      // Keep the source account identity; match the canonical Python sync aliases.
      aliases = ['FI Agricultural', 'F I Agricultural'];
    }
    candidates.push({
      id,
      name,
      code,
      aliases,
      defaultServiceLevelId: cleanText(customer?.defaultServiceLevelId, 80),
      active: true,
    });
  }

  // HaulTech currently contains a small number of active duplicate display
  // names. Pick the same row deterministically on every refresh so Yard and
  // Driver apps never alternate between customer IDs.
  const customerPreferenceKey = (customer) => {
    const name = cleanText(customer?.name, 200);
    const code = cleanText(customer?.code, 120);
    const codeIsName = !code || code.toLowerCase() === name.toLowerCase();
    const allCapsName = name === name.toUpperCase() && /[A-Z]/.test(name);
    return [codeIsName ? 1 : 0, allCapsName ? 1 : 0, code.length, customer.id || ''];
  };
  const comparePreference = (left, right) => {
    const a = customerPreferenceKey(left);
    const b = customerPreferenceKey(right);
    for (let index = 0; index < a.length; index += 1) {
      if (a[index] < b[index]) return -1;
      if (a[index] > b[index]) return 1;
    }
    return 0;
  };
  const preferredByName = new Map();
  for (const customer of candidates) {
    const key = customer.name.toLowerCase();
    const existing = preferredByName.get(key);
    if (!existing || comparePreference(customer, existing) < 0) {
      preferredByName.set(key, customer);
    }
  }
  const out = Array.from(preferredByName.values());
  out.sort((a, b) => a.name.localeCompare(b.name));
  return out;
}

async function refreshHaultechCustomers(env, event) {
  const customers = await fetchLiveHaultechCustomers(env);
  if (customers.length < 100) throw new Error(`suspicious_customer_count_${customers.length}`);
  await putKvJson(env, HAULTECH_CUSTOMERS_KEY, customers);
  const status = {
    ok: true,
    refreshedAt: new Date().toISOString(),
    source: 'haultech-live',
    cron: event?.cron || '',
    count: customers.length,
  };
  await putKvJson(env, HAULTECH_CUSTOMERS_HEALTH_KEY, status);
  return status;
}

// ── Haultech proxy helper ────────────────────────────────────────────────────
async function htFetch(env, apiPath, opts = {}) {
  const auth = await getHaultechAuth(env);
  if (!auth) return corsResponse(JSON.stringify({ error: 'no_haultech_auth' }), 401);
  if (auth === false) return corsResponse(JSON.stringify({ error: 'bad_auth_data' }), 500);

  let token = auth.token;

  const headers = {
    'Authorization': `Bearer ${token}`,
    'oauthTmsId': auth.tmsId || DEFAULT_TMS,
    'Accept': 'application/json',
  };
  if (opts.body && typeof opts.body === 'string') {
    headers['Content-Type'] = 'application/json';
  }

  const pageHeaders = response => opts.checkPagination && response.headers.get('continuationtoken')
    ? {'X-PMG-Partial-Page':'true'} : {};
  const resp = await fetch(`${HT_BASE}${apiPath}`, {
    method: opts.method || 'GET',
    headers: { ...headers, ...(opts.headers || {}) },
    body: opts.body,
    ...(opts.timeoutMs ? { signal: AbortSignal.timeout(opts.timeoutMs) } : {}),
  });

  // If 401, try one token refresh and retry
  if (resp.status === 401 && auth.refreshToken) {
    const newToken = await refreshHaultechToken(env);
    if (newToken) {
      const retryResp = await fetch(`${HT_BASE}${apiPath}`, {
        method: opts.method || 'GET',
        headers: { ...headers, 'Authorization': `Bearer ${newToken}`, ...(opts.headers || {}) },
        body: opts.body,
        ...(opts.timeoutMs ? { signal: AbortSignal.timeout(opts.timeoutMs) } : {}),
      });
      return corsResponse(await retryResp.text(), retryResp.status, pageHeaders(retryResp));
    }
  }

  const data = await resp.text();
  return corsResponse(data, resp.status, pageHeaders(resp));
}

async function mergeJobStatusOverrides(env, date, jobs) {
  const statusResponse = await jobStoreRequest(env, date, 'GET', null, '/statuses');
  if (!statusResponse.ok) throw new Error('job_status_verification_unavailable');
  const statusIndex = safeObject(await statusResponse.json());
  return jobs.map((job) => {
    const c = (job.consignments || [])[0] || null;
    const ids = [job.id, job._id, c?.id, job.jobId, c?.consignmentId]
      .filter(Boolean)
      .map(String);
    for (const id of ids) {
      const statusData = safeObject(statusIndex[id]);
      if (statusData.status) {
        const status = cleanText(statusData.status, 60);
        const merged = { ...job, status };
        if (['scheduled', 'not_started', 'not-started'].includes(status.toLowerCase())) {
          merged.deliveryStatus = 'Scheduled';
          merged.collectionStatus = 'None';
        }
        return merged;
      }
    }
    return job;
  });
}

function haultechJobIds(job) {
  const consignments = safeArray(job?.consignments || job?.Consignments);
  const ids = [job?.id, job?._id, job?.jobId, job?.jobNumber];
  for (const consignment of consignments) {
    ids.push(
      consignment?.id,
      consignment?._id,
      consignment?.consignmentId,
      consignment?.jobId,
      consignment?.jobNumber
    );
  }
  return ids.filter(Boolean).map(String);
}

function findHaultechJobById(jobs, jobId) {
  const target = String(jobId || '');
  return safeArray(jobs).find(job => haultechJobIds(job).includes(target)) || null;
}

function mergeDriverNoteText(existing, driverNote) {
  const note = cleanDriverNote(driverNote);
  const base = cleanText(existing, 4000);
  if (!note) return base;
  const baseLower = base.toLowerCase();
  if (baseLower.includes(note.toLowerCase())) return base;
  return base ? `${base} | ${note}` : note;
}

function titleCaseTypedCustomerName(value) {
  return cleanText(value, 120)
    .split(/\s+/)
    .filter(Boolean)
    .map(part => part.length <= 2 ? part.toUpperCase() : part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(' ');
}

function mergePlainNoteText(existing, note) {
  const cleanNote = cleanText(note, 500);
  const base = cleanText(existing, 4000);
  if (!cleanNote) return base;
  if (base.toLowerCase().includes(cleanNote.toLowerCase())) return base;
  return base ? `${cleanNote} | ${base}` : cleanNote;
}

function driverAddedJobHasPhoneSource(job) {
  const notes = [job?.accountNotes, job?.accountnotes, job?.trafficNotes, job?.trafficnotes].filter(Boolean).join(' | ').toLowerCase();
  return notes.includes('phone source:') || notes.includes('driver app source:') || notes.includes('added by ');
}

function mergePaymentTrafficNotes(existing, paymentStatus) {
  const status = normaliseA1PaymentStatus({ paymentStatus });
  const parts = cleanText(existing, 4000)
    .split('|')
    .map(part => cleanText(part, 1200))
    .filter(Boolean)
    .filter(part => !/^(?:paid|not paid)$/i.test(part));
  return status ? [status, ...parts].join(' | ') : parts.join(' | ');
}

function mergePaymentAccountNotes(existing, paymentStatus) {
  const status = normaliseA1PaymentStatus({ paymentStatus });
  const parts = cleanText(existing, 4000)
    .split('|')
    .map(part => cleanText(part, 1200))
    .filter(Boolean);
  let replaced = false;
  const updated = parts.map(part => {
    const match = part.match(/^(A1|Customer)\s+payment\s*:/i);
    if (!match) return part;
    replaced = true;
    return `${match[1].toUpperCase() === 'A1' ? 'A1' : 'Customer'} payment: ${status}`;
  });
  if (status && !replaced) updated.push(`Customer payment: ${status}`);
  return updated.join(' | ');
}

function applyDriverPaymentStatusToHaultechJob(job, paymentStatus) {
  const status = normaliseA1PaymentStatus({ paymentStatus });
  if (!status) return { job, changed: false, error: 'bad_payment_status' };
  if (!driverAddedJobHasPhoneSource(job)) {
    return { job, changed: false, error: 'payment_update_not_driver_added' };
  }
  const trafficNotes = mergePaymentTrafficNotes(job.trafficNotes || job.trafficnotes || '', status);
  const accountNotes = mergePaymentAccountNotes(job.accountNotes || job.accountnotes || '', status);
  const changed = trafficNotes !== cleanText(job.trafficNotes || job.trafficnotes || '', 4000)
    || accountNotes !== cleanText(job.accountNotes || job.accountnotes || '', 4000);
  return {
    job: { ...job, trafficNotes, accountNotes },
    changed,
    paymentStatus: status,
  };
}

function yardTicketRefMatchesHaultechJob(job, ticketRef) {
  const target = cleanText(ticketRef, 160).toUpperCase();
  if (!target) return false;
  const notes = [job?.trafficNotes, job?.trafficnotes, job?.accountNotes, job?.accountnotes]
    .map(value => cleanText(value, 4000).toUpperCase())
    .filter(Boolean);
  return notes.some(value => value
    .split('|')
    .map(part => part.trim())
    .some(part => part === `INTERNAL YARD TICKET REF: ${target}`));
}

function mergeYardPaymentAccountNotes(existing, paymentStatus) {
  const status = normaliseA1PaymentStatus({ paymentStatus });
  const parts = cleanText(existing, 4000)
    .split('|')
    .map(part => cleanText(part, 1200))
    .filter(Boolean)
    .filter(part => !/^Yard payment\s*:/i.test(part));
  return status ? [...parts, `Yard payment: ${status}`].join(' | ') : parts.join(' | ');
}

function applyYardPaymentStatusToHaultechJob(job, paymentStatus) {
  const status = normaliseA1PaymentStatus({ paymentStatus });
  if (!status) return { job, changed: false, error: 'bad_payment_status' };
  const trafficNotes = mergePaymentTrafficNotes(job?.trafficNotes || job?.trafficnotes || '', status);
  const accountNotes = mergeYardPaymentAccountNotes(job?.accountNotes || job?.accountnotes || '', status);
  const changed = trafficNotes !== cleanText(job?.trafficNotes || job?.trafficnotes || '', 4000)
    || accountNotes !== cleanText(job?.accountNotes || job?.accountnotes || '', 4000);
  return {
    job: { ...job, trafficNotes, accountNotes },
    changed,
    paymentStatus: status,
  };
}

async function updateYardTicketPaymentInHaultech(env, { date, ticketRef, paymentStatus }) {
  const jobDate = maybeIsoDate(date);
  const ref = cleanText(ticketRef, 160);
  const status = normaliseA1PaymentStatus({ paymentStatus });
  if (!jobDate || !ref || !status) return { ok: false, error: 'bad_yard_payment_request' };
  const lookup = await fetchHaultechJobsByDate(env, jobDate);
  if (!lookup.ok) return { ok: false, error: lookup.error || 'haultech_lookup_failed' };
  const matches = safeArray(lookup.jobs).filter(job => yardTicketRefMatchesHaultechJob(job, ref));
  if (!matches.length) return { ok: false, error: 'yard_ticket_haultech_match_not_found' };
  const results = [];
  for (const job of matches) {
    const updated = applyYardPaymentStatusToHaultechJob(job, status);
    if (updated.error) return { ok: false, error: updated.error };
    const jobId = cleanText(job?.id || job?._id || job?.jobId, 120);
    if (!updated.changed) {
      results.push({ jobId, unchanged: true });
      continue;
    }
    const response = await htFetch(env, '/api/Job/UpsertJob?formId=', {
      method: 'POST',
      body: JSON.stringify(updated.job),
    });
    const responseText = await response.text();
    if (!response.ok) {
      return { ok: false, error: `yard_payment_update_failed:${jobId}:${responseText || response.status}`, partialResults: results };
    }
    results.push({ jobId, unchanged: false });
  }
  return { ok: true, paymentStatus: status, matches: matches.length, results };
}

function storedDriverJobIds(job) {
  return [job?.id, job?.jobId, job?.ticketNo, job?.jobNumber]
    .filter(Boolean)
    .map(String);
}

function updateStoredDriverJobPaymentPayload(payload, jobId, paymentStatus) {
  const target = String(jobId || '');
  const status = normaliseA1PaymentStatus({ paymentStatus });
  let found = false;
  const updateRow = row => {
    if (!row || typeof row !== 'object' || Array.isArray(row)) return row;
    if (!storedDriverJobIds(row).includes(target)) return row;
    found = true;
    const storedStatus = status === 'Paid' ? 'paid' : 'not_paid';
    const next = {
      ...row,
      paymentStatus: storedStatus,
      a1PaymentStatus: storedStatus,
    };
    if (Object.prototype.hasOwnProperty.call(row, 'notes')) {
      next.notes = mergePaymentTrafficNotes(row.notes, status);
    }
    if (Object.prototype.hasOwnProperty.call(row, '_notes')) {
      next._notes = mergePaymentTrafficNotes(row._notes, status);
    }
    return next;
  };
  let updated = payload;
  if (Array.isArray(payload)) {
    updated = payload.map(updateRow);
  } else if (payload && typeof payload === 'object') {
    updated = updateRow(payload);
    if (!found) {
      updated = { ...payload };
      for (const [key, value] of Object.entries(payload)) {
        if (Array.isArray(value)) updated[key] = value.map(updateRow);
      }
    }
  }
  return { payload: updated, found, paymentStatus: status };
}

async function updateStoredDriverJobPaymentStatus(env, date, jobId, paymentStatus) {
  if (!env.PMG_APP_STORE) return { found: false, updated: false, error: 'transactional_storage_unavailable' };
  const response = await jobStoreRequest(env, date, 'POST', { jobId, paymentStatus }, '/payment');
  const result = await response.json();
  return result;
}

function applyTypedCustomerToDriverAddedReference(job, typedCustomerName, originalReference) {
  const typedName = titleCaseTypedCustomerName(typedCustomerName);
  if (!typedName || !driverAddedJobHasPhoneSource(job)) return { job, changed: false, reference: '' };
  const existingRef = jobCustomerReference(job);
  if (!existingRef) return { job, changed: false, reference: '' };
  if (existingRef.toLowerCase().includes(typedName.toLowerCase())) return { job, changed: false, reference: existingRef };
  const baseRef = cleanText(originalReference, 120) || existingRef;
  if (!/^\d{2,8}$/.test(baseRef) && baseRef.toLowerCase() !== 'a1' && baseRef.toLowerCase() !== 'unknown') {
    return { job, changed: false, reference: existingRef };
  }
  const reference = cleanText(`${typedName} - ${baseRef}`, 180);
  const updatedJob = {
    ...job,
    customerReference: reference,
    accountNotes: mergePlainNoteText(
      mergePlainNoteText(job.accountNotes || job.accountnotes || '', `Typed customer/site: ${typedName}`),
      `Original driver app reference: ${baseRef}`
    ),
    trafficNotes: job.trafficNotes || job.trafficnotes || '',
  };
  if (Array.isArray(job?.consignments) && job.consignments.length) {
    updatedJob.consignments = job.consignments.map((consignment, index) => (
      index === 0 ? { ...consignment, consignmentReference: reference } : consignment
    ));
  }
  return { job: updatedJob, changed: true, reference };
}

function applyDriverQuantityToHaultechJob(job, quantity) {
  const numericQuantity = Number(quantity);
  if (!Number.isFinite(numericQuantity) || numericQuantity <= 0) return { job, changed: false };
  const updatedJob = { ...job, weight: numericQuantity, quantity: numericQuantity };
  if (Array.isArray(job?.consignments) && job.consignments.length) {
    updatedJob.consignments = job.consignments.map((consignment, index) => (
      index === 0
        ? { ...consignment, weight: numericQuantity, quantity: numericQuantity }
        : consignment
    ));
  }
  return { job: updatedJob, changed: true };
}

function jobCustomerId(job) {
  return cleanText(
    job?.customerId || job?.customerID || job?.customer?.id || firstConsignment(job)?.customerId,
    80
  );
}

function jobCustomerName(job) {
  return cleanText(
    job?.customerName || job?.customer?.companyName || job?.customer?.name || job?.consigneeName || job?.consignee,
    200
  );
}

function jobHasExistingPrice(job) {
  const consignments=job?.consignments||[];
  if(consignments.some(c=>Array.isArray(c.consignmentPrice)&&c.consignmentPrice.length))return true;
  const values=[job?.quotedPrice,job?.totalPrice,job?.price,job?.consignmentPrice,...consignments.flatMap(c=>[c.quotedPrice,c.totalPrice,c.price])];
  return values.some(value=>value!==undefined && value!==null && value!=='' && (!Number.isFinite(Number(value)) || Number(value)!==0));
}

function normalisedCompletionMaterial(job) {
  return normalisedLookupText(jobGoodsDescription(job));
}

function isDeliveredConcreteJob(job) {
  const goods = normalisedCompletionMaterial(job);
  if (/\b6f2\b|\bcrush(?:ed)?\b|\bhardcore\b|\bclean concrete brick\b|\bconcrete agg(?:regate)?\b/.test(goods)) return false;
  return /^10\s*mm no fines$/.test(goods)
    || /\b(?:c|rc)\s*\d{2}/.test(goods)
    || /\bst\s*\d+\b/.test(goods)
    || /\b(?:quarried|recycled) concrete\b/.test(goods)
    || /\bconcrete\b/.test(goods);
}

function requiresConcreteSourceForCompletion(job) {
  return isDeliveredConcreteJob(job) || /\b(?:no[ -]?fines|kerb[ -]?mix|gen\s*\d+)\b/.test(normalisedCompletionMaterial(job));
}

// A completed mixer job and its receiving wagon are different HaulTech jobs.
function batchRouteKey(job) {
  const c = firstConsignment(job);
  const date = haultechIsoDate(job.deliveryDate);
  if (!date || !job.customerId || job.customerId === AGREED_COMPLETION_POLICY.a1_customer_id ||
      job.consignments?.length !== 1 || !c.collectionAddressLine1 || !c.deliveryAddressLine1 || !c.deliveryPostcode) return '';
  const address = ['collection', 'delivery'].flatMap(side =>
    [1,2,3,4,5].map(n => normalisedLookupText(c[side+'AddressLine'+n])).concat(compactToken(c[side+'Postcode'])));
  return JSON.stringify([date, job.customerId, ...address]);
}

function linkedBatch(job, jobs) {
  if (!jobs || !job.id || job.cancelled || job.active === false || !requiresConcreteSourceForCompletion(job)) return null;
  const reg = Object.keys(DRIVER_APP_VEHICLE_IDS_BY_REG).find(r => DRIVER_APP_VEHICLE_IDS_BY_REG[r] === job.deliveryVehicleId);
  if (!reg || VOLUMETRIC_CONCRETE_VEHICLES.has(reg)) return null;
  const key = batchRouteKey(job);
  if (!key) return null;
  const group = jobs.filter(row => row.active !== false && !row.cancelled && batchRouteKey(row) === key);
  const deliveries = group.filter(row => row.deliveryVehicleId === job.deliveryVehicleId && requiresConcreteSourceForCompletion(row));
  if (deliveries.length !== 1 || deliveries[0].id !== job.id) return null;
  // Count even open/unconfirmed mixer jobs. Never choose between two possible pours.
  const mixers = group.filter(row => [...VOLUMETRIC_CONCRETE_VEHICLES].some(r => DRIVER_APP_VEHICLE_IDS_BY_REG[r] === row.deliveryVehicleId) && requiresConcreteSourceForCompletion(row));
  if (mixers.length !== 1) return null;
  const batch = mixers[0];
  if (!batch.jobId || normalisedStatus(batch.deliveryStatus) !== 'completed' || !(Number(batch.quantity) > 0)) return null;
  const notes = String(batch.trafficNotes || '');
  // Match a complete instruction and a positive report of which wagon was loaded.
  if (/\b(?:not|instead|cancelled|wrong|changed|swapped|split|part load)\b/i.test(notes)) return null;
  const bookings = [...notes.matchAll(/\bbatch(?:ed)?\s+(?:in(?:to)?|on(?:to)?)\s+([a-z]{2}\d{2}(?:\s?[a-z]{3})?)\b/gi)];
  if (bookings.length !== 1) return null;
  const token = compactToken(bookings[0][1]);
  const receivers = Object.keys(DRIVER_APP_VEHICLE_IDS_BY_REG).filter(r => r === token || (token.length === 4 && r.startsWith(token)));
  if (receivers.length !== 1 || receivers[0] !== reg) return null;
  const loaded = notes.split('|').map(part => part.trim()).filter(part => /^(?:driver note:\s*)?loaded\s+(?:on\s*to|in\s*to|on|in)\s+/i.test(part));
  if (loaded.length !== 1) return null;
  const wagon = loaded[0].replace(/^(?:driver note:\s*)?loaded\s+(?:on\s*to|in\s*to|on|in)\s+(?:the\s+)?/i, '').toUpperCase();
  const actualReg = wagon.match(/^([A-Z]{2}\d{2})(?:\s?([A-Z]{3}))?\b/);
  const actualToken = actualReg && compactToken(actualReg[0]);
  const matchesNamedWagon = actualToken && (actualToken === reg || (actualToken === token && token.length === 4));
  const explicitRegs = notes.toUpperCase().match(/\b[A-Z]{2}\d{2}(?:\s?[A-Z]{3})?\b/g) || [];
  if (explicitRegs.some(value => ![reg, token].includes(compactToken(value)))) return null;
  if (!matchesNamedWagon && !(reg === 'EY15BOV' && /^GRAB(?: TRUCK| WAGON| LORRY)?\b/.test(wagon))) return null;
  const sources = new Set([...String(batch.accountNotes || '').matchAll(/\bDriver confirmed (RECYCLED|QUARRIED) concrete source\b/gi)].map(m => m[1].toLowerCase()));
  if (sources.size !== 1) return null;
  const source = [...sources][0];
  const existing = inferConcreteType(completionPricingBody(job));
  if (existing && existing !== source) return null;
  if (!existing && /\b(?:quarried|recycled|quarry|rec|qu)\b/i.test([job.accountNotes, job.trafficNotes, jobGoodsDescription(job)].join(' '))) return null;
  const batchGrade = normalisedCompletionMaterial(batch).match(/\b(?:st|gen|rc|c)\s*\d+\b/);
  const deliveryGrade = normalisedCompletionMaterial(job).match(/\b(?:st|gen|rc|c)\s*\d+\b/);
  if (deliveryGrade && (!batchGrade || compactToken(deliveryGrade[0]) !== compactToken(batchGrade[0]))) return null;
  if (!deliveryGrade && !(/\bkerb mix\b/.test(normalisedCompletionMaterial(job)) && (compactToken(batchGrade?.[0]) === 'ST1' || /\bkerb mix\b/.test(normalisedCompletionMaterial(batch))))) return null;
  return { number:batch.jobId, source, quantity:Number(batch.quantity) };
}

function showLinkedBatchSources(jobs) {
  return jobs.map(job => {
    if (COMPLETED_DIARY_STATUSES.has(normalisedStatus(job.deliveryStatus)) || inferConcreteType(completionPricingBody(job))) return job;
    const batch = linkedBatch(job, jobs);
    return batch && (!Number(job.quantity) || Number(job.quantity) === batch.quantity) ? {...job, concreteType:batch.source} : job;
  });
}

function normaliseConcreteType(value) {
  const type = cleanText(value, 40).toLowerCase();
  if (type.startsWith('q')) return 'quarried';
  if (type.startsWith('r')) return 'recycled';
  return '';
}

function applyDriverConcreteTypeToHaultechJob(job, concreteType) {
  const type = normaliseConcreteType(concreteType);
  if (!type) return { job, changed: false, concreteType: '' };
  const existingNotes = job?.accountNotes || job?.accountnotes || '';
  const note = `Driver confirmed ${type.toUpperCase()} concrete source`;
  const accountNotes = mergePlainNoteText(existingNotes, note);
  return {
    job: accountNotes === cleanText(existingNotes, 4000) ? job : { ...job, accountNotes },
    changed: accountNotes !== cleanText(existingNotes, 4000),
    concreteType: type,
  };
}

function completionPricingReview(job, reason, detail) {
  return {job,changed:false,reviewRequired:true,reason,privateDetail:cleanText(detail||reason,300)};
}

function clearCompletionPricingReview(value) {
  return cleanText(value, 4000)
    .split('|')
    .map(part => cleanText(part, 1200))
    .filter(Boolean)
    .filter(part => !part.startsWith('OFFICE PRICE REVIEW REQUIRED:'))
    .join(' | ');
}

function completionPricingBody(job) {
  const consignment = firstConsignment(job);
  const deliveryPostcode = cleanText(
    consignment?.deliveryPostcode || consignment?.deliverypostcode || job?.deliveryPostcode || job?.deliverypostcode,
    20
  );
  const deliveryLine1 = cleanText(
    consignment?.deliveryAddressLine1 || consignment?.deliveryaddressline1 || job?.deliveryAddressLine1,
    240
  );
  const deliveryParts = [
    deliveryLine1,
    consignment?.deliveryAddressLine2,
    consignment?.deliveryAddressLine3,
    consignment?.deliveryAddressLine4,
    deliveryPostcode,
  ].map(value => cleanText(value, 240)).filter(Boolean);
  return {
    customerId: jobCustomerId(job),
    date: String(job.deliveryDate || job.collectionDate || "").slice(0,10),
    material: jobGoodsDescription(job),
    goodsDescription: jobGoodsDescription(job),
    notes: job?.trafficNotes || job?.trafficnotes || '',
    accountNotes: job?.accountNotes || job?.accountnotes || '',
    trafficNotes: job?.trafficNotes || job?.trafficnotes || '',
    reference: jobCustomerReference(job),
    customerReference: jobCustomerReference(job),
    customer: jobCustomerName(job),
    customerName: jobCustomerName(job),
    consignee: jobCustomerName(job),
    to: deliveryParts.join(', '),
    unit: 'm3',
    deliveryAddress: {
      line1: deliveryLine1,
      line2: cleanText(consignment?.deliveryAddressLine2, 240),
      line3: cleanText(consignment?.deliveryAddressLine3, 120),
      line4: cleanText(consignment?.deliveryAddressLine4, 120),
      postcode: deliveryPostcode,
      formattedAddress: deliveryParts.join(', '),
    },
  };
}

function applyResolvedDeliveryPostcode(job, pricing) {
  const postcode = normaliseUkPostcode(pricing?.deliveryPostcode);
  if (!postcode || !pricing?.addressResolution?.ok) return job;
  const field = Array.isArray(job?.consignments) ? 'consignments' : (Array.isArray(job?.Consignments) ? 'Consignments' : '');
  if (!field || !job[field].length) return job;
  const consignments = [...job[field]];
  consignments[0] = { ...consignments[0], deliveryPostcode: postcode };
  return { ...job, [field]: consignments };
}

// BEGIN GENERATED AGREED COMPLETION PRICING
const AGREED_COMPLETION_POLICY = {"version": "2026-10-07-stainforth-r6", "effective_from": "2026-10-02", "authority": "Jim voice 2 October 2026: Right, set all this up, please", "yard": {"postcode": "FY6 9DJ", "longitude": -2.9459325, "latitude": 53.8850189}, "road_bands_max_seconds": [1500, 2700], "mixed_spoil_away": {"rates": [220, 240, 260], "full_load_tonnes": 20, "vehicle": "eight_wheeler", "locality_override_rate": 220, "locality_names": ["Lytham", "St Annes"], "part_load_full_price": true}, "6f2_delivered": {"rates": [240, 250, 260], "full_load_tonnes": 20, "vehicle": "eight_wheeler", "delivery_inclusive": true}, "part_mixed_delivery": {"rates": [60, 75, 90], "once_per_load": true}, "grabbed_in": {"mapping_status": "confirmed_service", "material_id": null, "vat_classification": "retain_existing_job_tax_classification", "bands": [{"max_tonnes": 3, "rate": 10, "minimum": 0}, {"max_tonnes": 8, "rate": 7.5, "minimum": 30}, {"max_tonnes": null, "rate": 5, "minimum": 60}], "basis": "whole_load", "service_id": "grab_unload_truck_to_job", "operational_meaning": "Neil uses the grab lorry to lift delivered material out of the truck and into the job", "component": "handling_charge", "not_yard_tipping": true, "not_material_or_delivery_price": true, "authority": "Jim clarification in this chat, 2 October 2026"}, "internal_concrete_saving": {"boundary_m3": 8, "below_rate": 60, "at_or_above_rate": 30, "basis": "whole_job_per_mix", "customer_sell_price": false, "grouping": "Combine all wagons/tickets for the same job and same verified mix type; different mixes calculated separately.", "superseded_rate": 40, "sole_site_day_rule": "Jim2October2026: ifonlyconcreteentryforsite/day,treataswholepour;missinggradealoneisnotpriceblocker;explicitmulti-mix andduplicateevidencestillreview", "grouping_rule": "Completedpour/job,notwhole-site/day. Sameplotdeliveriesconfirmedonepourcombine;distinctkerbjobstaysseparate. Soleentryforsitedayiswholepour;actualqtysupersedesestimate."}, "protected_agreements": [{"customer": "Stainforth Construction", "site": "Thornton/Norcross Lane", "material": "6f2_delivered", "full_load_tonnes": 20, "rate": 235, "delivery_inclusive": true, "customer_id": "d04875d3-883b-48cd-97c7-02e210da0cd4", "exact_site_labels": ["norcross", "norcross lane", "m s norcross lane thornton cleveleys"], "evidence": "Jim 1/2 October; exact live account verified 2 October; current Thornton Norcross site only"}, {"customer": "Craig Anderson / Anderson & Sons Contracting", "site": "Blackpool Cricket Club", "material": "6f2_delivered", "full_load_tonnes": 20, "rate": 250, "delivery_inclusive": true, "customer_id": "37091c3c-5dfd-4010-b873-4a8699e0b908", "exact_site_labels": ["blackpool cricket club"], "evidence": "Jim 1 October Craig Anderson Blackpool Cricket Club agreement; live account verified 2 October"}], "other_negotiated_agreements": "Must be resolved before generic pricing, including Wyre, Lisca Farm and Joe Adamson. Exact IDs/site evidence required; names here are evidence labels, not fuzzy match aliases.", "supersedes": ["20/40 minute bands", "mixed spoil 260/275 general prices", "grabbed-in ten-tonne breakpoint", "internal concrete saving 40/m3"], "activation": "active_after_verified_release", "split_concrete": {"charging_origin": "PMG yard, FY6 9DJ", "authority_exact": "Split concrete jobs get charged as if everything was coming from the yard.", "internal_saving_basis": "Combine all wagons/tickets for the same job and same verified mix type; different mixes calculated separately.", "final_grouping_source": "Jim confirmed in implementation chat: one completed pour on that date, same mix, all wagons; missing identity or conflicts hold", "authority_same_mix": "Jim: if two wagons are on the same job, overall cubes, not each specific wagon, unless different mix type."}, "september_reconciliation": {"enabled": true, "authority_id": "jim-september-2026-20261002", "source_thread": "01a0fc9c-d12a-7e63-9352-80d8d33adf2b", "scope": "September 2026 uninvoiced supported jobs; retain paid cash zeros and negotiated agreements"}, "automatic_office_run": {"enabled": true, "authority_id": "jim-agreed-pricing-forward-20261002", "consumer": "scripts/haultech-driver-load-auto.py -> scripts/haultech-agreed-pricing-auto.py", "schedule": "existing19:20,20:20,21:20 Monday-Saturday; prior completed dates only", "first_eligible_run": "2026-10-03T19:20:00+01:00", "scope": "evidence-supported completed prior-day jobs; multiple concrete records require reviewed group; protected customer agreements and incomplete item lists held", "node": "/usr/local/bin/node", "preflight": "reports/codex-preflight/20261002-153525-haultech-agreed-office-pricing-20261002.md"}, "clay_away": {"rates": [270, 290, 310], "full_load_tonnes": 20, "vehicle": "eight_wheeler", "part_load_full_price": true}, "rubble_away": {"rates": [180, 200, 220], "full_load_tonnes": 20, "vehicle": "eight_wheeler", "part_load_full_price": true}, "paid_records": {"action": "preserve_unchanged", "basis": "Jim 2 October2026: if it says paid, just leave it alone; payment method irrelevant"}, "combined_delivery_away": {"basis": "material plus waste removal, no separate delivery for confirmed combined same-customer same-site work", "waive_delivery": true, "evidence": "/Users/bill/.openclaw/workspace/OPENCORE/state/pmg-shared-pricing-context/combined-material-grab-delivery-rule.json"}, "load_quantity_evidence": {"explicit_one_eight_wheeler_tonnes": 20, "basis": "Jim 2 October2026: one 8-wheeler means20tonnes; do not infer actual completion from vehicle alone"}, "clarification_r5": {"authority": "Jim in this chat 2 October2026", "part_loads": "full per-load price, reconcile afterwards", "clay": "270 plus same20 increments/bands as mixed spoil", "rubble": "180 plus same20 increments/bands as mixed spoil", "hardcore_alias": "not yet confirmed as rubble", "yard_items": "water pump hire and concrete Lego blocks are Yard transactions; use evidenced Yard rates and actual unit/size"}, "site_agreement_review": [{"customerId": "b6edf99f-aeb1-46f7-8560-1623b8f4036f", "site_text": "singleton avenue", "postcode": "FY83JU", "evidence": "/Users/bill/Documents/pricing work/haultech-rules-september-2026/wyre-whole-job/reconciliation.json", "action": "preserve_for_review", "latest_user_basis": "Jim confirms whole-job agreed total2630 in voice2October2026", "confirmed_total": 2630, "allocation_status": "Saved reconciliation for 14-21 September 2026: resolved_verified; GBP 2,630 recorded once on job 10851; seven linked entries at GBP 0; unallocated balance GBP 0. Reviewed 11 October 2026 against the saved source only; current live jobs were not revalidated. Existing preserve_for_review rule retained."}], "material_aliases": {"mot": "40mm Quarried MOT", "type 1 mot": "40mm Quarried MOT", "type 1": "40mm Quarried MOT", "20 to dust": "20mm Quarried MOT", "quarried 20 to dust mot": "20mm Quarried MOT", "crush": "6F2 Crushed Concrete", "6f2": "6F2 Crushed Concrete", "recycled crush": "6F2 Crushed Concrete", "6mm limestone": "Quarried 6mm Clean Stone"}, "away_aliases": {"hardcore": "rubble_away", "hardcore grab away": "rubble_away", "hardcore away": "rubble_away", "rubbish": "mixed_spoil_away", "rubbish grab away": "mixed_spoil_away"}, "job_clarifications": {"10914": {"material": "40mm Quarried MOT", "basis": "Jim confirms Type2 typo; Type1 40mm quarried"}, "11073": {"load_tonnes": [4.5, 4.5], "basis": "Jim confirms9tonnes over2trips as4.5each"}, "10704": {"route_locality": "Elswick, Lancashire"}, "10873": {"route_locality": "Elswick, Lancashire"}, "10882": {"route_locality": "St Michaels on Wyre, Lancashire"}, "10854": {"customerId": "2dfea998-fbf3-4500-8023-f168a85f15c7", "reference": "Patrick Hanley personal", "personal_job": true, "exclude_business_account": "Fylde Drives and Patios", "route_locality": "Morecambe", "route_evidence": "/Users/bill/Documents/pricing work/haultech-rules-september-2026/patrick-personal/route-rule.json", "authority": "Jim 2 October 2026"}, "11219": {"load_tonnes": [20, 20, 20, 20, 20, 20, 20], "job_date": "2026-10-05", "customerId": "d04875d3-883b-48cd-97c7-02e210da0cd4", "goods": "spoil away", "basis": "Seven 20t loads counted on Andrew original day sheet and reconciled to one140t job", "evidence": "/Users/bill/.openclaw/workspace/reports/pmg-haulage-sheet-review/20261006T190038Z/reconciliation.json"}, "11253": {"load_tonnes": [20, 20, 20, 20, 20, 20, 20], "job_date": "2026-10-06", "customerId": "d04875d3-883b-48cd-97c7-02e210da0cd4", "goods": "spoil away", "basis": "Seven 20t loads counted on Andrew original day sheet and reconciled to one140t job", "evidence": "/Users/bill/.openclaw/workspace/reports/pmg-haulage-sheet-review/20261006T190038Z/reconciliation.json"}}, "town_route_fallbacks": [{"match": "elswick", "query": "Elswick, Lancashire", "authority": "Jim use Elswick locality if no further detail", "longitude": -2.8784448, "latitude": 53.8391393, "evidence": "/Users/bill/Documents/pricing work/haultech-rules-september-2026/clarification-r6/localities.json", "matchedAddress": "Elswick, Fylde, Lancashire, ENG, United Kingdom"}, {"match": "catterall farm", "query": "St Michaels on Wyre, Lancashire", "authority": "Jim use St Michaels locality", "longitude": -2.8228455, "latitude": 53.8614943, "evidence": "/Users/bill/Documents/pricing work/haultech-rules-september-2026/clarification-r6/localities.json", "matchedAddress": "St Michaels Village Hall, Blackpool Road, St Michael's on Wyre, PR3 0UP, United Kingdom"}], "hardcore_pmg_site_preserve": {"jobs": [11036, 11042, 11043], "basis": "Jim: hardcore is rubble but Glasdon work is PMG job; preserve values/account and do not bill externally"}, "manual_customer_review": [{"name": "ASHPHALT PAVING SERVICES LTD", "owner": "Richard", "basis": "Jim assigns pricing to Richard; no outbound message", "customerId": "f490a636-2b42-4767-9907-6af71fc64378"}], "reviewed_route_points": {"7 catterall gates lane garstang": {"longitude": -2.7654154, "latitude": 53.8820022, "evidence": "/Users/bill/Documents/pricing work/haultech-rules-september-2026/reviewed-routes.json", "matchedAddress": "7 Catterall Gates Lane, Catterall, PR3 1YH, United Kingdom"}, "6 willowcroft drive hambleton": {"longitude": -2.9609863, "latitude": 53.8744113, "evidence": "/Users/bill/Documents/pricing work/haultech-rules-september-2026/reviewed-routes.json", "matchedAddress": "6 Willowcroft Drive, Hambleton, FY6 9EJ, United Kingdom"}, "princess avenue poulton": {"longitude": -2.9898718, "latitude": 53.844329, "evidence": "/Users/bill/Documents/pricing work/haultech-rules-september-2026/reviewed-routes.json", "matchedAddress": "Princess Avenue, Poulton-le-Fylde, FY6 8HG, United Kingdom"}, "133 west drive thornton": {"longitude": -3.0150572, "latitude": 53.8839179, "evidence": "/Users/bill/Documents/pricing work/haultech-rules-september-2026/reviewed-routes.json", "matchedAddress": "133 West Drive, Thornton, FY5 2RX, United Kingdom"}, "9 pine grove garstang": {"longitude": -2.7723262, "latitude": 53.9081844, "evidence": "/Users/bill/Documents/pricing work/haultech-rules-september-2026/reviewed-routes.json", "matchedAddress": "9 Pine Grove, Cabus, PR3 1JQ, United Kingdom, Garstang"}, "carr lane pilling": {"longitude": -2.9132294, "latitude": 53.9223939, "evidence": "/Users/bill/Documents/pricing work/haultech-rules-september-2026/reviewed-routes.json", "matchedAddress": "Carr Lane, Pilling, PR3 6HH, United Kingdom"}, "17 gleneagles drive fulwood pr2 7es": {"longitude": -2.7342268, "latitude": 53.791939, "evidence": "/Users/bill/Documents/pricing work/haultech-rules-september-2026/reviewed-routes.json", "matchedAddress": "17 Gleneagles Drive, Woodplumpton, PR2 7ES, United Kingdom"}, "50 singleton avenue lytham": {"longitude": -3.008407, "latitude": 53.7579724, "evidence": "/Users/bill/Documents/pricing work/haultech-rules-september-2026/reviewed-routes.json", "matchedAddress": "50 Singleton Avenue, Lytham St Annes, FY8 3JT, United Kingdom"}, "division lane blackpool": {"longitude": -3.0047176, "latitude": 53.7744318, "evidence": "/Users/bill/Documents/pricing work/haultech-rules-september-2026/reviewed-routes.json", "matchedAddress": "Division Lane, Fylde, FY4 5EA, United Kingdom"}, "12 fairfield avenue normoss blackpool": {"longitude": -3.0097955, "latitude": 53.8276741, "evidence": "/Users/bill/Documents/pricing work/haultech-rules-september-2026/reviewed-routes.json", "matchedAddress": "12 Fairfield Avenue, Hardhorn, FY3 7SE, United Kingdom, Normoss"}, "15 newton close freckleton": {"longitude": -2.8612149, "latitude": 53.7545643, "evidence": "/Users/bill/Documents/pricing work/haultech-rules-september-2026/reviewed-routes.json", "matchedAddress": "15 Newton Close, Freckleton, PR4 1PH, United Kingdom"}, "101 lytham road freckleton": {"longitude": -2.8727743, "latitude": 53.7528558, "evidence": "/Users/bill/Documents/pricing work/haultech-rules-september-2026/reviewed-routes.json", "matchedAddress": "101 Lytham Road, Freckleton, PR4 1AB, United Kingdom"}, "56 cartmell road lytham": {"longitude": -3.0199075, "latitude": 53.7440777, "evidence": "/Users/bill/Documents/pricing work/haultech-rules-september-2026/reviewed-routes.json", "matchedAddress": "56 Cartmell Road, Lytham St Annes, FY8 1DF, United Kingdom"}, "130 lancaster road cabus": {"longitude": -2.7760715, "latitude": 53.911518, "evidence": "/Users/bill/Documents/pricing work/haultech-rules-september-2026/address-candidates.json", "matchedAddress": "130 Lancaster Road, Cabus, PR3 1JD, United Kingdom"}, "120 beaufort blackpool": {"longitude": -3.0488034, "latitude": 53.8522557, "evidence": "/Users/bill/Documents/pricing work/haultech-rules-september-2026/clarification-r5/routes.json", "matchedAddress": "120 Beaufort Avenue, Bispham, FY2 9JE, United Kingdom"}, "18 sussex road blackpool": {"longitude": -3.0315603, "latitude": 53.8244174, "evidence": "/Users/bill/Documents/pricing work/haultech-rules-september-2026/clarification-r5/routes.json", "matchedAddress": "18 Sussex Road, Blackpool, FY3 8HW, United Kingdom"}, "mill lane goosnargh": {"longitude": -2.6729931, "latitude": 53.8451002, "evidence": "/Users/bill/Documents/pricing work/haultech-rules-september-2026/clarification-r5/routes.json", "matchedAddress": "Mill Lane, Goosnargh, PR3 2FL, United Kingdom"}, "163 mains lane poulton": {"longitude": -2.9691769, "latitude": 53.8552039, "evidence": "/Users/bill/Documents/pricing work/haultech-rules-september-2026/clarification-r5/more-routes.json", "matchedAddress": "Mains Lane, Fylde, Little Singleton, FY6 7LB, United Kingdom"}, "73 longhouse lane poulton": {"longitude": -2.9904409, "latitude": 53.8311544, "evidence": "/Users/bill/Documents/pricing work/haultech-rules-september-2026/clarification-r5/more-routes.json", "matchedAddress": "Longhouse Lane, Hardhorn, FY6 8DE, United Kingdom"}, "clay gap lane": {"longitude": -2.934258, "latitude": 53.8848548, "evidence": "/Users/bill/Documents/pricing work/haultech-rules-september-2026/address-candidates.json", "matchedAddress": "Clay Gap Lane, Hambleton, PR3 6SU, United Kingdom"}, "25 briar grove ingol": {"longitude": -2.7381149, "latitude": 53.7784293, "evidence": "/Users/bill/Documents/pricing work/haultech-rules-september-2026/address-candidates.json", "matchedAddress": "25 Briar Grove, Ingol, Preston, PR2 3UR, United Kingdom"}, "20 briar grove ingol": {"longitude": -2.7381149, "latitude": 53.7784293, "evidence": "/Users/bill/Documents/pricing work/haultech-rules-september-2026/address-candidates.json", "matchedAddress": "20 Briar Grove, Ingol, Preston, PR2 3UR, United Kingdom"}, "46 ribbleton avenue preston": {"longitude": -2.6738971, "latitude": 53.7693927, "evidence": "/Users/bill/Documents/pricing work/haultech-rules-september-2026/address-candidates.json", "matchedAddress": "46 Ribbleton Avenue, Preston, PR2 6YS, United Kingdom"}, "newton close freckleton": {"longitude": -2.8612149, "latitude": 53.7545643, "evidence": "/Users/bill/Documents/pricing work/haultech-rules-september-2026/address-candidates.json", "matchedAddress": "Newton Close, Freckleton, PR4 1PH, United Kingdom"}, "28 hermon avenue thornton": {"longitude": -3.030673, "latitude": 53.870715, "evidence": "https://www.rightmove.co.uk/house-prices/fy5-3bl.html ; https://docs.planning.org.uk/20250908/3/_BLCKP_DCAPR_68902/osvrkppwt1rljoff.pdf", "matchedAddress": "28 Hermon Avenue, FY5 3BL"}, "neds lane stalmine": {"longitude": -2.950051, "latitude": 53.891478, "evidence": "HaulTech10852 exact Neds Lane Stalmine FY60JL; same road references10702/10877", "matchedAddress": "Neds Lane, Stalmine, FY60JL"}, "neds lane": {"longitude": -2.950051, "latitude": 53.891478, "evidence": "HaulTech10852 exact Neds Lane Stalmine FY60JL; same road references10702/10877", "matchedAddress": "Neds Lane, Stalmine, FY60JL"}}, "road_boundary_margin_seconds": 0, "road_boundary_basis": "Apply original inclusive25/45minute tariff to unrounded road route; exact reviewed routes do not need arbitrary2minute hold. Multiple conflicting locality identities still held.", "edgings_default": {"material": "6 inch edgings", "size_mm": 150, "unless_size_stated": true, "authority": "Jim2October2026"}, "internal_concrete_transport": {"eight_wheeler_value": 100, "authority": "Jim1October2026 confirmed internal8wheeler100;2October10811/10813 confirmsoneproductionandtransport movement", "source": "/Users/bill/Documents/Codex/2026-10-01/new-realtime-voice-chat/evidence/user-authority.md", "principle": "Concrete transported by8wheeler ishaulage;donotcountasadditionalproducedconcrete"}, "confirmed_production_transport_pairs": [{"production_job": 10813, "transport_job": 10811, "produced_m3": 8, "saving": 240, "haulage": 100, "date": "2026-09-15", "source": "Jim voice2October2026"}], "confirmed_internal_pours": [{"date": "2026-09-25", "site": "Bispham plots42-45", "jobs": [11012, 11013], "total_m3": 19.25, "saving": 577.5, "authority": "Jim2Octoberconfirmsbothsamepour", "source": "/Users/bill/Documents/pricing work/haultech-rules-september-2026/concrete-one-by-one/bispham-pour/reviewed-plan.json"}, {"date": "2026-09-30", "site": "Bispham", "purpose": "kerbs", "jobs": [11089], "total_m3": 3, "saving": 180, "authority": "Jimvoice2October2026"}, {"date": "2026-09-30", "site": "Bisphamplots45-47", "purpose": "plot pour", "jobs": [11090], "total_m3": 17.41, "saving": 522.3, "authority": "Jimvoice2October2026"}], "confirmed_booking_actual_links": [{"booking_job": 10892, "actual_job": 10893, "planned_m3": 12, "actual_m3": 8.54, "authority": "Jim voice2October2026", "principle": "Price actual supplied quantity; booking estimate is not extra production", "source": "/Users/bill/Documents/pricing work/haultech-rules-september-2026/concrete-one-by-one/carnforth-21sep/reviewed-plan.json"}], "intentional_zero_jobs": [{"job": 10784, "customer": "Steve Dale", "date": "2026-09-14", "reason": "Jim confirmsbothloadsdelivered;retainGBP0 underarrangementfortippingatStevesyard", "source": "/Users/bill/Documents/pricing work/haultech-rules-september-2026/steve-dale-zero/reviewed-plan.json", "clarification": "User voice tail: we did this for tipping at his yard"}, {"job": 11516, "date": "2026-10-14", "reason": "Second drop included in100 whole-load internal haulage on11515", "source": "reports/pmg-haulage-sheet-review/20261014T190031Z/split-load-100/verified.json"}, {"job": 11755, "customer": "Josh Chard", "date": "2026-10-22", "reason": "Jim explicitly confirms no charge for oil. DO NOT INVOICE. Quantity and unit remain unconfirmed.", "source": "/Users/bill/Documents/Codex/2026-10-22/new-realtime-voice-chat-2/evidence/audit/josh-no-charge/verified.json"}], "manual_job_holds": {"10726": {"reason": "Jim2October:leavealone;notconfirmed", "payment_status": "unconfirmed", "action": "preserve unchanged", "source": "current voice conversation"}, "11099": {"reason": "Beach Sand rate requires discussion with Richard; Jim instructed leave unchanged", "owner": "Richard", "status": "Unresolved", "authority": "Jim voice 2 October 2026"}, "11264": {"reason": "Same driver movement as11263; no independent delivery evidence", "source": "/Users/bill/Documents/Codex/2026-10-01/files-mentioned-by-the-user-e00cce7a/outputs/nightly-review-2026-10-07.md", "action": "preserve pending source resolution"}, "11275": {"reason": "Same physical delivery candidate as11274; no independent delivery evidence", "source": "/Users/bill/Documents/Codex/2026-10-01/files-mentioned-by-the-user-e00cce7a/outputs/nightly-review-2026-10-07.md", "action": "preserve pending source resolution"}, "11179": {"reason": "JimhandlingIPHtreewaste personally;do notprice", "source": "currentCodexchat7October2026"}, "11516": {"reason": "Included second drop of ticket52323;100 whole-load haulage on11515, per Jim14October. Intentional zero.", "action": "preserve zero", "source": "reports/pmg-haulage-sheet-review/20261014T190031Z/split-load-100/verified.json"}, "11510": {"reason": "Jim14October: leave Simon Snowdon for Richard to correct", "owner": "Richard", "action": "preserve unchanged", "source": "current Codex voice confirmation"}}, "insufficient_information_rule": {"status": "Unresolved", "reason_required": true, "preserve_existing_values": true, "scope": "Missing or conflicting evidence preventing defensible pricing; use approved locality assumptions for minor address differences. Do not repeatedly ask about zero-quantity bookings without new evidence. Paid and intentional zero records remain preserved.", "authority": "Jim voice instruction 2026-10-02", "output": "office review register; no automatic replacement of original operational notes"}, "eight_wheeler_registrations": ["PN25AMU", "YJ13GRF", "EY15BOV"], "a1_customer_id": "2dfea998-fbf3-4500-8023-f168a85f15c7", "manual_agreement_customer_ids": ["2cbbb83b-ab82-40b4-89cb-04125d69b4a7", "066bd8e9-e35a-46e1-a1e5-b46eda26fcbf", "650fea1c-aa1d-47f5-891e-77300886eef4"], "automatic_delivered_load_agreements": [{"customerId": "b4482d71-a8ac-4648-8ae1-ced8074f0972", "customerName": "Simon Ward Groundworks Limited", "effective_from": "2026-10-05", "delivery_locality_pattern": "\\bpilling\\b(?!\\s+(?:lane|road|street|avenue|close)\\b)", "goods_aliases": ["crush", "6f2 crush", "6f2 crushed concrete", "recycled 6f2", "6f2", "recycled crush"], "amount_per_load": 235, "full_load_tonnes": 20, "delivery_inclusive": true, "evidence": "/Users/bill/Documents/pricing work/haultech-rules-september-2026/simon-ward-pilling/agreed-rate.json", "kind": "6f2_delivered", "authority": "Jim 5 October 2026: activate agreed prices for Pilling job across automatic HaulTech routes"}, {"customerId": "b4482d71-a8ac-4648-8ae1-ced8074f0972", "customerName": "Simon Ward Groundworks Limited", "effective_from": "2026-10-05", "delivery_locality_pattern": "\\bpilling\\b(?!\\s+(?:lane|road|street|avenue|close)\\b)", "goods_aliases": ["mot type 1", "type 1 mot", "quarried mot", "40mm quarried mot", "quarried mot type 1", "type 1 quarried mot"], "amount_per_load": 485, "full_load_tonnes": 20, "delivery_inclusive": true, "evidence": "/Users/bill/Documents/pricing work/haultech-rules-september-2026/simon-ward-pilling/2026-10-05-simon-ward-agreement-evidence.json", "kind": "quarried_mot_delivered", "authority": "Jim 5 October 2026: activate agreed prices for Pilling job across automatic HaulTech routes"}], "automatic_site_load_agreements": [{"customerId": "d04875d3-883b-48cd-97c7-02e210da0cd4", "customerName": "Stainforth Construction LLP", "effective_from": "2026-10-01", "site_side": "delivery", "site_labels": ["norcross", "norcross lane", "m s norcross", "m s norcross lane thornton cleveleys"], "goods_aliases": ["crush", "6f2", "6f2 crush", "6f2 crushed concrete", "recycled 6f2", "recycled crush"], "kind": "6f2_delivered", "amount_per_load": 235, "full_load_tonnes": 20, "evidence": "/Users/bill/Documents/Codex/2026-10-07/is-the-decisions-api-an-automatic/outputs/october-pricing-review.md", "authority": "Jim explicit Codex instruction 7 October 2026, October catch-up and future automatic pricing", "vat_basis": "existing ex-VAT convention and tax classification retained", "delivery_inclusive": true}, {"customerId": "d04875d3-883b-48cd-97c7-02e210da0cd4", "customerName": "Stainforth Construction LLP", "effective_from": "2026-10-01", "site_side": "collection", "site_labels": ["norcross", "norcross lane", "m s norcross", "m s norcross lane thornton cleveleys"], "goods_aliases": ["spoil away", "clay mix", "clay", "clay spoil", "clay away"], "kind": "clay_away", "amount_per_load": 270, "full_load_tonnes": 20, "evidence": "/Users/bill/Documents/Codex/2026-10-07/is-the-decisions-api-an-automatic/outputs/october-pricing-review.md", "authority": "Jim explicit Codex instruction 7 October 2026, October catch-up and future automatic pricing", "vat_basis": "existing ex-VAT convention and tax classification retained", "delivery_inclusive": true}], "eight_wheeler_vehicle_ids": ["fdc27b69-6da3-41fc-8492-d349a2538191", "3acf3f0b-462d-4b75-9072-3f0890ea036a", "31aa7aef-e40a-4095-b796-e8ed80639aa8"], "october_reconciliation": {"enabled": true, "authority_id": "jim-october-catchup-20261007", "from": "2026-10-01", "through": "2026-10-07", "source": "Jim explicit instruction in this chat7October2026"}, "catchup_lookback_days": 31, "stainforth_direction_confirmation": {"date": "2026-10-07", "authority": "Jim direct correction in this Codex chat", "crush": "PMG yard to Norcross;235per full20tload", "spoil": "Norcross to Scrivens;270per full20tload", "resolved_jobs": [11217, 11250], "source_error": "Driver sheets call inbound material spoil; Jim confirms only crush goes PMG toNorcross", "evidence": "/Users/bill/Documents/Codex/2026-10-07/is-the-decisions-api-an-automatic/outputs/october-pricing-review.md"}, "outgoing_topsoil_rule": {"enabled": true, "aliases": ["topsoil", "top soil"], "material": "Grade 1 Topsoil", "authority": "Jim7October: anytopsoil leavingyard isGrade1", "requires_yard_origin": true}, "reviewed_day_sheet_pricing": {"enabled": true, "ledger": "OPENCORE/state/pmg-haulage-sheet-review/ledger.jsonl", "requires_source_hash": true, "requires_exact_job_binding": true, "authority": "Jim7October2026 integrate day-sheet quantities, site, timings, materials and distinct trips into automatic pricing"}};
const AGREED_CATALOGUE = {"materials": [{"group": "TIPPING", "name": "Mixed Spoil Tip", "label": "Mixed Spoil Tip", "type": "flat", "rate": 10, "unit": "tonnes", "tonnage": true}, {"group": "TIPPING", "name": "Grab Away", "label": "Grab Away", "type": "flat", "rate": 0, "unit": "tonnes", "tonnage": true}, {"group": "TIPPING", "name": "Spoil Grab Away", "label": "Spoil Grab Away", "type": "flat", "rate": 0, "unit": "tonnes", "tonnage": true}, {"group": "TIPPING", "name": "Clay Tip", "label": "Clay Tip", "type": "flat", "rate": 15, "unit": "tonnes", "tonnage": true}, {"group": "TIPPING", "name": "Topsoil Tip", "label": "Topsoil Tip", "type": "banded", "bands": [{"min": 15, "rate": 15}, {"min": 10, "rate": 19}, {"min": 0, "rate": 20}], "unit": "tonnes", "tonnage": true}, {"group": "TIPPING", "name": "Clean Concrete/Brick", "label": "Clean Concrete/Brick (Free)", "type": "flat", "rate": 0, "unit": "tonnes", "tonnage": true}, {"group": "TIPPING", "name": "Rubble Tip", "label": "Rubble Tip (Free)", "type": "flat", "rate": 0, "unit": "tonnes", "tonnage": true}, {"group": "TIPPING", "name": "Rubble Grab Away", "label": "Rubble Grab Away", "type": "flat", "rate": 0, "unit": "tonnes", "tonnage": true}, {"group": "TIPPING", "name": "Tree Stump Disposal", "label": "Tree Stump Disposal", "type": "job", "rate": 40, "unit": "each", "tonnage": true}, {"group": "RECYCLED AGGREGATES", "name": "6F2 Crushed Concrete", "label": "6F2 Crushed Concrete", "type": "tiered", "over10": 10, "under10": 11.5, "unit": "tonnes", "tonnage": true}, {"group": "RECYCLED AGGREGATES", "name": "40mm Recycled MOT", "label": "40mm Recycled MOT", "type": "tiered", "over10": 19.5, "under10": 21.5, "unit": "tonnes", "tonnage": true, "note": "Jim confirmed6October2026: increase both yard collection rates byGBP1.50/t, superseding initialGBP2proposal;10.0t or less GBP21.50/t, strictly over10.0t GBP19.50/t, exVAT. Future sales; historical jobs/invoices unchanged."}, {"group": "RECYCLED AGGREGATES", "name": "Large Clean Crush", "label": "Large Clean Crush", "type": "tiered", "over10": 17.5, "under10": 19.5, "unit": "tonnes", "tonnage": true}, {"group": "RECYCLED AGGREGATES", "name": "Road Plainings", "label": "Road Plainings", "type": "tiered", "over10": 16, "under10": 18, "unit": "tonnes", "tonnage": true, "note": "Road planings sold out of PMG Yard: over 10.0t GBP16/t; 10.0t or less GBP18/t. Rate confirmed by Jim 15/07/2026; boundary corrected 08/08/2026."}, {"group": "RECYCLED AGGREGATES", "name": "20-5mm Concrete Agg", "label": "20-5mm Concrete Agg", "type": "flat", "rate": 37.5, "unit": "tonnes", "tonnage": true}, {"group": "WASHED RECYCLED", "name": "Recycled 20mm Clean Washed", "label": "Recycled 20mm Clean Washed", "type": "tiered", "over10": 23.5, "under10": 26.5, "unit": "tonnes", "tonnage": true}, {"group": "WASHED RECYCLED", "name": "Recycled 20-40mm Clean Washed", "label": "Recycled 20-40mm Clean Washed", "type": "tiered", "over10": 23.5, "under10": 26.5, "unit": "tonnes", "tonnage": true, "provenance": {"supplier": "JNC Materials Ltd / JN Civils", "supplier_product": "Recycled 20/40mm Washed", "purchase_rate_ex_vat_per_tonne": 12.1, "comparison_product": "Recycled 20mm Washed Pipe Bedding", "comparison_purchase_rate_ex_vat_per_tonne": 12.1, "invoice": "OUT-3318", "invoice_date": "2026-09-26", "evidence": "/Users/bill/.openclaw/workspace/shared-docs/unknown/email-attachments/2026-09/OUT-3318.pdf", "authorised_by": "Jim 6 October 2026: add missing 20 to 40 / 40 to 20 clean recycled at same Yard sale price as 20mm if purchase prices match", "scope": "Yard collection; ex VAT; customer delivery additional", "status": "approved_current"}}, {"group": "WASHED RECYCLED", "name": "Recycled 10mm Clean Washed", "label": "Recycled 10mm Clean Washed", "type": "tiered", "over10": 26.5, "under10": 28.5, "unit": "tonnes", "tonnage": true}, {"group": "QUARRIED AGGREGATES", "name": "40mm Quarried MOT", "label": "40mm Quarried MOT", "type": "tiered", "over10": 29, "under10": 31, "unit": "tonnes", "tonnage": true, "provenance": {"basis": "Proposed 5 October 2026 Holcim increase + approved 40%-fuel collection reset, 20t collection loads, 25%/30% minimum margin, upward 50p rounding. Type 3 larger price retained at existing GBP33 above GBP32.50 calculated floor. Prices applied now by Jim request; supplier uplift starts 5 October.", "supplier_product": "Type 1 Sub-Base", "supplier_product_code": "EN3243502", "evidence": "/Users/bill/Documents/Codex/2026-09-30/new-realtime-voice-chat/yard-margin-fix/all-holcim-review.json", "status": "approved_current", "margin_exception": null, "authorised_by": "Jim voice 30 September: update all prices in Yard app, driver apps and connected surfaces; 6mm-only margin exception confirmed"}}, {"group": "QUARRIED AGGREGATES", "name": "20mm Quarried MOT", "label": "20mm Quarried MOT", "type": "tiered", "over10": 31.5, "under10": 33.5, "unit": "tonnes", "tonnage": true, "provenance": {"basis": "Proposed 5 October 2026 Holcim increase + approved 40%-fuel collection reset, 20t collection loads, 25%/30% minimum margin, upward 50p rounding. Type 3 larger price retained at existing GBP33 above GBP32.50 calculated floor. Prices applied now by Jim request; supplier uplift starts 5 October.", "supplier_product": "20mm Down Aggregate", "supplier_product_code": "4173502", "evidence": "/Users/bill/Documents/Codex/2026-09-30/new-realtime-voice-chat/yard-margin-fix/all-holcim-review.json", "status": "approved_current", "margin_exception": null, "authorised_by": "Jim voice 30 September: update all prices in Yard app, driver apps and connected surfaces; 6mm-only margin exception confirmed"}}, {"group": "QUARRIED AGGREGATES", "name": "40mm Scalpings Blue", "label": "40mm Scalpings Blue", "type": "tiered", "over10": 27.5, "under10": 27.5, "unit": "tonnes", "tonnage": true, "note": "Jim approved 02/10/2026: GBP27.50/t ex VAT, yard collection both tiers; GBP9.50/t material plus GBP11/t inward haulage gives GBP20.50/t landed cost and 25.45% gross margin. Customer delivery extra."}, {"group": "QUARRIED AGGREGATES", "name": "Type 3 MOT", "label": "Type 3 MOT", "type": "tiered", "unit": "tonnes", "tonnage": true, "over10": 33, "under10": 35, "provenance": {"basis": "Proposed 5 October 2026 Holcim increase + approved 40%-fuel collection reset, 20t collection loads, 25%/30% minimum margin, upward 50p rounding. Type 3 larger price retained at existing GBP33 above GBP32.50 calculated floor. Prices applied now by Jim request; supplier uplift starts 5 October.", "supplier_product": "Type 3 Sub-Base", "supplier_product_code": "EN3243702", "evidence": "/Users/bill/Documents/Codex/2026-09-30/new-realtime-voice-chat/yard-margin-fix/all-holcim-review.json", "status": "approved_current", "margin_exception": null, "authorised_by": "Jim voice 30 September: update all prices in Yard app, driver apps and connected surfaces; 6mm-only margin exception confirmed"}}, {"group": "QUARRIED WASHED STONE", "name": "Quarried 20mm Clean Stone", "label": "Quarried 20mm Clean Stone", "type": "tiered", "over10": 41.5, "under10": 44, "unit": "tonnes", "tonnage": true, "provenance": {"basis": "Proposed 5 October 2026 Holcim increase + approved 40%-fuel collection reset, 20t collection loads, 25%/30% minimum margin, upward 50p rounding. Type 3 larger price retained at existing GBP33 above GBP32.50 calculated floor. Prices applied now by Jim request; supplier uplift starts 5 October.", "supplier_product": "10/20 Pipe Bedding Limestone", "supplier_product_code": "EN4290702", "evidence": "/Users/bill/Documents/Codex/2026-09-30/new-realtime-voice-chat/yard-margin-fix/all-holcim-review.json", "status": "approved_current", "margin_exception": null, "authorised_by": "Jim voice 30 September: update all prices in Yard app, driver apps and connected surfaces; 6mm-only margin exception confirmed"}}, {"group": "QUARRIED WASHED STONE", "name": "Quarried 6mm Clean Stone", "label": "Quarried 6mm Clean Stone", "type": "tiered", "over10": 38.5, "under10": 41.5, "unit": "tonnes", "tonnage": true, "provenance": {"basis": "Proposed 5 October 2026 Holcim increase + approved 40%-fuel collection reset, 20t collection loads, 25%/30% minimum margin, upward 50p rounding. Type 3 larger price retained at existing GBP33 above GBP32.50 calculated floor. Prices applied now by Jim request; supplier uplift starts 5 October.", "supplier_product": "6mm Single Size Aggregate", "supplier_product_code": "4233702", "evidence": "/Users/bill/Documents/Codex/2026-09-30/new-realtime-voice-chat/yard-margin-fix/all-holcim-review.json", "status": "approved_current", "margin_exception": "6mm clean: 20% larger, 25% smaller", "authorised_by": "Jim voice 30 September: update all prices in Yard app, driver apps and connected surfaces; 6mm-only margin exception confirmed"}}, {"group": "SOILS", "name": "Grade 1 Topsoil", "label": "Grade 1 Topsoil", "type": "banded", "bands": [{"min": 10, "rate": 20}, {"min": 0, "rate": 22}], "unit": "tonnes", "tonnage": true, "note": "Jim14November2026:GBP15/t is customer-specific, not a general quantity band. Preserve normal22/t up to10t and20/t above10t. Named customer agreements remain separately scoped."}, {"group": "SOILS", "name": "Blended Topsoil/Compost", "label": "Blended Topsoil/Compost", "type": "tiered", "over10": 30, "under10": 32, "unit": "tonnes", "tonnage": true}, {"group": "SOILS", "name": "Fill", "label": "Fill (soil & stone mix)", "type": "flat", "rate": 5, "unit": "tonnes", "tonnage": true}, {"group": "SANDS", "name": "Recycled Grit Sand", "label": "Recycled Grit Sand", "type": "tiered", "over10": 29, "under10": 31, "unit": "tonnes", "tonnage": true}, {"group": "SANDS", "name": "Quarried Grit Sand", "label": "Quarried Grit Sand", "type": "tiered", "over10": 35.5, "under10": 37.5, "unit": "tonnes", "tonnage": true}, {"group": "SANDS", "name": "Building Sand loose", "label": "Building Sand loose", "type": "flat", "rate": 37, "unit": "tonnes", "tonnage": true}, {"group": "SANDS", "name": "Building Sand tonne bag", "label": "Building Sand tonne bag", "type": "bag", "rate": 54, "unit": "bags", "tonnage": false}, {"group": "SANDS", "name": "Ballast", "label": "Ballast", "type": "tiered", "over10": 39.5, "under10": 39.5, "unit": "tonnes", "tonnage": true}, {"group": "SANDS", "name": "Fill Sand", "label": "Fill Sand", "type": "tiered", "over10": 14.5, "under10": 15, "unit": "tonnes", "tonnage": true}, {"group": "SANDS", "name": "Grano Dust", "label": "Grano Dust", "type": "tiered", "over10": 35.5, "under10": 37.5, "unit": "tonnes", "tonnage": true}, {"group": "SANDS", "name": "Blended Sand", "label": "Blended Sand", "type": "flat", "rate": 37.5, "unit": "tonnes", "tonnage": true}, {"group": "DECORATIVE", "name": "Black Ice", "label": "Black Ice", "type": "tiered", "over10": 127, "under10": 132, "unit": "tonnes", "tonnage": true}, {"group": "DECORATIVE", "name": "Purple Slate", "label": "Purple Slate", "type": "tiered", "over10": 77, "under10": 80, "unit": "tonnes", "tonnage": true}, {"group": "DECORATIVE", "name": "20mm Blue Slate", "label": "20mm Blue Slate", "type": "tiered", "over10": 69, "under10": 71, "unit": "tonnes", "tonnage": true}, {"group": "DECORATIVE", "name": "Golden Gravel", "label": "Golden Gravel", "type": "tiered", "over10": 76, "under10": 76, "unit": "tonnes", "tonnage": true}, {"group": "DECORATIVE", "name": "40mm Blue Slate", "label": "40mm Blue Slate", "type": "tiered", "over10": 68, "under10": 77, "unit": "tonnes", "tonnage": true}, {"group": "DECORATIVE", "name": "Cotswold Buff", "label": "Cotswold Buff", "type": "tiered", "over10": 69, "under10": 71, "unit": "tonnes", "tonnage": true}, {"group": "DECORATIVE", "name": "Cobbles", "label": "Cobbles", "type": "flat", "rate": 75, "unit": "tonnes", "tonnage": true}, {"group": "BAGS & SMALL ITEMS", "name": "Post Mix/Post Crete", "label": "Post Mix/Post Crete", "type": "bag", "rate": 5.75, "unit": "bags", "tonnage": false}, {"group": "BAGS & SMALL ITEMS", "name": "Plastic Cement Bags", "label": "Plastic Cement Bags", "type": "bag", "rate": 7.05, "unit": "bags", "tonnage": false}, {"group": "BAGS & SMALL ITEMS", "name": "Paper Cement Bags", "label": "Paper Cement Bags", "type": "bag", "rate": 6.65, "unit": "bags", "tonnage": false}, {"group": "BAGS & SMALL ITEMS", "name": "Cold Lay Tar Bags", "label": "Cold Lay Tar Bags", "type": "bag", "rate": 9.75, "unit": "bags", "tonnage": false}, {"group": "BAGS & SMALL ITEMS", "name": "Kiln Dried Sand", "label": "Kiln Dried Sand", "type": "bag", "rate": 5.36, "unit": "bags", "tonnage": false}, {"group": "BAGS & SMALL ITEMS", "name": "Tonne Bags (empty)", "label": "Tonne Bags (empty)", "type": "bag", "rate": 4.5, "unit": "bags", "tonnage": false}, {"group": "BAGS & SMALL ITEMS", "name": "Path Edges 150mm", "label": "Path Edges 150mm", "type": "job", "rate": 4.5, "unit": "each", "tonnage": false}, {"group": "BAGS & SMALL ITEMS", "name": "Bullnose Kerb", "label": "Bullnose Kerb", "type": "job", "rate": 8.05, "unit": "each", "tonnage": false}, {"group": "BAGS & SMALL ITEMS", "name": "Bullnose Kerb External Radius", "label": "Bullnose Kerb External Radius", "type": "job", "rate": 12.45, "unit": "each", "tonnage": false}, {"group": "BAGS & SMALL ITEMS", "name": "Steel Shovel", "label": "Steel Shovel", "type": "job", "rate": 20.25, "unit": "each", "tonnage": false}, {"group": "PLANT HIRE (per day)", "name": "Forst ST6 6 inch Chipper", "label": "Forst ST6 6 inch Chipper", "type": "day", "rate": 145, "unit": "days", "tonnage": false}, {"group": "PLANT HIRE (per day)", "name": "Forst ST6 6 inch Chipper (weekly)", "label": "Forst ST6 6 inch Chipper (weekly)", "type": "week", "rate": 500, "unit": "weeks", "tonnage": false}, {"group": "PLANT HIRE (per day)", "name": "Micro Digger", "label": "Micro Digger", "type": "day", "rate": 50, "unit": "days", "tonnage": false}, {"group": "PLANT HIRE (per day)", "name": "1.5t Digger", "label": "1.5t Digger", "type": "day", "rate": 60, "unit": "days", "tonnage": false}, {"group": "PLANT HIRE (per day)", "name": "3t Digger", "label": "3t Digger", "type": "day", "rate": 65, "unit": "days", "tonnage": false}, {"group": "PLANT HIRE (per day)", "name": "5t Digger", "label": "5t Digger", "type": "day", "rate": 75, "unit": "days", "tonnage": false}, {"group": "PLANT HIRE (per day)", "name": "Telehandler", "label": "Telehandler", "type": "day", "rate": 80, "unit": "days", "tonnage": false}, {"group": "PLANT HIRE (per day)", "name": "Scissor Lift", "label": "Scissor Lift", "type": "day", "rate": 60, "unit": "days", "tonnage": false}, {"group": "PLANT HIRE (per day)", "name": "1t High Tip Dumper", "label": "1t High Tip Dumper", "type": "day", "rate": 50, "unit": "days", "tonnage": false}, {"group": "PLANT HIRE (per day)", "name": "3t Dumper", "label": "3t Dumper", "type": "day", "rate": 60, "unit": "days", "tonnage": false}, {"group": "PLANT HIRE (per day)", "name": "800 Roller", "label": "800 Roller", "type": "day", "rate": 50, "unit": "days", "tonnage": false}, {"group": "PLANT HIRE (per day)", "name": "1200 Roller", "label": "1200 Roller", "type": "day", "rate": 60, "unit": "days", "tonnage": false}, {"group": "PLANT HIRE (per day)", "name": "Wacker (small)", "label": "Wacker (small)", "type": "day", "rate": 30, "unit": "days", "tonnage": false}, {"group": "PLANT HIRE (per day)", "name": "Wacker (medium)", "label": "Wacker (medium)", "type": "day", "rate": 35, "unit": "days", "tonnage": false}, {"group": "PLANT HIRE (per day)", "name": "Wacker (forward/reverse)", "label": "Wacker (forward/reverse)", "type": "day", "rate": 45, "unit": "days", "tonnage": false}, {"group": "PLANT HIRE (per day)", "name": "Hilti Breaker", "label": "Hilti Breaker", "type": "day", "rate": 25, "unit": "days", "tonnage": false}, {"group": "PLANT HIRE (per day)", "name": "Bosch Hand Breaker", "label": "Bosch Hand Breaker", "type": "day", "rate": 40, "unit": "days", "tonnage": false}, {"group": "PLANT HIRE (per day)", "name": "Stihl Saw", "label": "Stihl Saw", "type": "day", "rate": 20, "unit": "days", "tonnage": false}, {"group": "PLANT HIRE (per day)", "name": "Ifor Tipper", "label": "Ifor Tipper", "type": "day", "rate": 45, "unit": "days", "tonnage": false}, {"group": "PLANT HIRE (per day)", "name": "Ifor Plant Trailer", "label": "Ifor Plant Trailer", "type": "day", "rate": 45, "unit": "days", "tonnage": false}, {"group": "PLANT HIRE (per day)", "name": "Ifor Box", "label": "Ifor Box", "type": "day", "rate": 50, "unit": "days", "tonnage": false}, {"group": "PLANT HIRE (per day)", "name": "Borer", "label": "Borer", "type": "day", "rate": 45, "unit": "days", "tonnage": false}, {"group": "PLANT HIRE (per day)", "name": "Pecker", "label": "Pecker", "type": "day", "rate": 70, "unit": "days", "tonnage": false}, {"group": "PLANT HIRE (per day)", "name": "Truss Jib", "label": "Truss Jib", "type": "day", "rate": 65, "unit": "days", "tonnage": false}, {"group": "PLANT HIRE (per day)", "name": "Muck Barrow", "label": "Muck Barrow", "type": "day", "rate": 50, "unit": "days", "tonnage": false}, {"group": "SUNDRY", "name": "110V Transformer", "label": "110V Transformer", "type": "day", "rate": 7, "unit": "days", "tonnage": false}, {"group": "SUNDRY", "name": "Tip Skip", "label": "Tip Skip (per week)", "type": "fixed", "rate": 50, "unit": "weeks", "tonnage": false}, {"group": "DRAINAGE", "name": "Drainage pipe 6m", "label": "Drainage pipe 6m", "type": "flat", "rate": 40, "unit": "each", "tonnage": false, "provenance": {"manufacturer": "Polypipe", "product_code": "UG460", "specification": "110mm plain end underground drainage pipe, 6m", "supplier": "Keyline", "invoice": "1052943316", "invoice_date": "2026-10-09", "unit_cost_ex_vat": 32.23, "authorised_by": "Jim voice 10 October 2026: Change this price please, referring to GBP40 plus VAT per length", "scope": "per 6m length, ex VAT; existing delivery terms unchanged", "gross_margin_percent_on_invoice_cost": 19.425, "status": "approved_current", "evidence": "/Users/bill/.openclaw/workspace/memory/codex-email-review/attachments/8580ae6b28b6c5d694736654e882e3ca3a495b911f317f045adc3c0973d75a8f/1052943316_1.pdf"}}, {"group": "DRAINAGE", "name": "Drainage collar", "label": "Drainage collar", "type": "flat", "rate": 4.1, "unit": "each", "tonnage": false}, {"group": "DRAINAGE", "name": "4 inch triple socket T junction", "label": "4 inch (110mm) triple socket T junction - 87.5 deg", "type": "flat", "rate": 20.57, "unit": "each", "tonnage": false, "provenance": {"supplier": "Huws Gray / Civils & Lintels", "manufacturer": "Polypipe", "product_code": "UG423", "invoice": "IN583664", "invoice_date": "2026-06-16", "invoice_quantity": 40, "invoice_line_net": "658.14", "unit_cost_net_exact": "16.4535", "markup_percent": 25, "sell_net_unrounded": "20.566875", "rounding": "ROUND_HALF_UP to 2 decimal places per each", "authorised_by": "Jim, Telegram, 2026-09-08", "evidence": "reports/110mm-junction-prices-20260908/EVIDENCE.md"}}, {"group": "DRAINAGE", "name": "4 inch triple socket Y junction", "label": "4 inch (110mm) triple socket Y junction - 45 deg", "type": "flat", "rate": 20.57, "unit": "each", "tonnage": false, "provenance": {"supplier": "Huws Gray / Civils & Lintels", "manufacturer": "Polypipe", "product_code": "UG405", "invoice": "IN583664", "invoice_date": "2026-06-16", "invoice_quantity": 40, "invoice_line_net": "658.14", "unit_cost_net_exact": "16.4535", "markup_percent": 25, "sell_net_unrounded": "20.566875", "rounding": "ROUND_HALF_UP to 2 decimal places per each", "authorised_by": "Jim, Telegram, 2026-09-08", "evidence": "reports/110mm-junction-prices-20260908/EVIDENCE.md"}}, {"group": "DRAINAGE", "name": "Drainage s/s 15", "label": "Drainage s/s 15", "type": "flat", "rate": 9.2, "unit": "each", "tonnage": false}, {"group": "DRAINAGE", "name": "Drainage s/s 30", "label": "Drainage s/s 30", "type": "flat", "rate": 9.2, "unit": "each", "tonnage": false}, {"group": "DRAINAGE", "name": "Drainage s/s 45", "label": "Drainage s/s 45", "type": "flat", "rate": 8.85, "unit": "each", "tonnage": false}, {"group": "DRAINAGE", "name": "Drainage d/s 15", "label": "Drainage d/s 15", "type": "flat", "rate": 11.05, "unit": "each", "tonnage": false}, {"group": "DRAINAGE", "name": "Drainage d/s 30", "label": "Drainage d/s 30", "type": "flat", "rate": 10.6, "unit": "each", "tonnage": false}, {"group": "DRAINAGE", "name": "Drainage d/s 45", "label": "Drainage d/s 45", "type": "flat", "rate": 11.15, "unit": "each", "tonnage": false}, {"group": "DRAINAGE", "name": "Drainage d/s short 90", "label": "Drainage d/s short 90", "type": "flat", "rate": 11.1, "unit": "each", "tonnage": false}, {"group": "DRAINAGE", "name": "Drainage s/s rest bend", "label": "Drainage s/s rest bend", "type": "flat", "rate": 14.5, "unit": "each", "tonnage": false}, {"group": "DRAINAGE", "name": "Drainage trap", "label": "Drainage trap", "type": "flat", "rate": 14.7, "unit": "each", "tonnage": false}, {"group": "DRAINAGE", "name": "Concrete square top gulley", "label": "Concrete square top gulley", "type": "flat", "rate": 47.5, "unit": "each", "tonnage": false, "active": false}, {"group": "DRAINAGE", "name": "Bottle gulley", "label": "Bottle gulley", "type": "flat", "rate": 30.75, "unit": "each", "tonnage": false}, {"group": "DRAINAGE", "name": "Gulley squaring off kit", "label": "Gulley squaring off kit", "type": "flat", "rate": 6.3, "unit": "each", "tonnage": false}, {"group": "DRAINAGE", "name": "Slip collar", "label": "Slip collar", "type": "flat", "rate": 5.2, "unit": "each", "tonnage": false}, {"group": "DRAINAGE", "name": "300 manhole base 3 inlet", "label": "300 manhole base 3 inlet", "type": "flat", "rate": 26.05, "unit": "each", "tonnage": false}, {"group": "DRAINAGE", "name": "300 manhole base 5 inlet", "label": "300 manhole base 5 inlet", "type": "flat", "rate": 42.5, "unit": "each", "tonnage": false}, {"group": "DRAINAGE", "name": "300 riser", "label": "300 riser", "type": "flat", "rate": 20.9, "unit": "each", "tonnage": false}, {"group": "DRAINAGE", "name": "300 lid", "label": "300 plastic lid / round cover & frame", "type": "flat", "rate": 47.2, "unit": "each", "tonnage": false}, {"group": "DRAINAGE", "name": "300 square lid", "label": "300 plastic square lid / square cover & frame", "type": "flat", "rate": 43.8, "unit": "each", "tonnage": false}, {"group": "DRAINAGE", "name": "450 manhole base", "label": "450 plastic manhole base", "type": "flat", "rate": 26.36, "unit": "each", "tonnage": false}, {"group": "DRAINAGE", "name": "450 riser", "label": "450 riser", "type": "flat", "rate": 31.4, "unit": "each", "tonnage": false}, {"group": "DRAINAGE", "name": "450 seal", "label": "450 seal", "type": "flat", "rate": 3.8, "unit": "each", "tonnage": false}, {"group": "DRAINAGE", "name": "450 lid", "label": "450 lid", "type": "flat", "rate": 50.85, "unit": "each", "tonnage": false}, {"group": "DRAINAGE", "name": "Recessed lid", "label": "Recessed lid 675x900mm 75mm deep", "type": "flat", "rate": 65, "unit": "each", "tonnage": false}, {"group": "DRAINAGE", "name": "4 inch clay to plastic band seal", "label": "4 inch clay to plastic band seal", "type": "flat", "rate": 8, "unit": "each", "tonnage": false}, {"group": "DRAINAGE", "name": "6 inch clay to plastic band seal", "label": "6 inch clay to plastic band seal", "type": "flat", "rate": 16, "unit": "each", "tonnage": false}, {"group": "DRAINAGE", "name": "80mm land drainage roll 100m", "label": "80mm land drainage roll 100m", "type": "flat", "rate": 104.82, "unit": "each", "tonnage": false}, {"group": "DRAINAGE", "name": "100mm land drainage roll 100m", "label": "100mm land drainage roll 100m", "type": "flat", "rate": 157.43, "unit": "each", "tonnage": false}, {"group": "DRAINAGE", "name": "Yard gulley", "label": "Yard gulley 300x600mm", "type": "flat", "rate": 34.75, "unit": "each", "tonnage": false}, {"group": "DRAINAGE", "name": "Yard gulley grate B125", "label": "Metal B125 yard gulley grate", "type": "flat", "rate": 51.65, "unit": "each", "tonnage": false}, {"group": "MEMBRANES", "name": "Geotextile black", "label": "Geotextile black", "type": "flat", "rate": 125, "unit": "each", "tonnage": false}, {"group": "MEMBRANES", "name": "Non woven white", "label": "Non woven white", "type": "flat", "rate": 225, "unit": "each", "tonnage": false, "provenance": {"authorised_by": "Jim, this conversation 29 September 2026", "source_date": "2026-09-29", "basis": "Ronnie white membrane buy GBP180; Jim approved 20% gross margin, 180 / 0.80 = GBP225 selling. Existing catalogue VAT/unit convention retained. Black stays GBP125.", "evidence": "/Users/bill/Documents/Codex/2026-09-29/new-realtime-voice-chat/membrane-update/scope.md"}}, {"group": "MEMBRANES", "name": "1200 gauge visqueen", "label": "1200 gauge visqueen", "type": "flat", "rate": 32, "unit": "each", "tonnage": false}, {"group": "MEMBRANES", "name": "500 gauge visqueen", "label": "500 gauge visqueen", "type": "flat", "rate": 28, "unit": "each", "tonnage": false}, {"group": "HARD LANDSCAPING", "name": "8 inch edgings", "label": "8 inch edgings", "type": "flat", "rate": 5.8, "unit": "each", "tonnage": false}, {"group": "HARD LANDSCAPING", "name": "6 inch edgings", "label": "6 inch edgings", "type": "flat", "rate": 4.5, "unit": "each", "tonnage": false}, {"group": "HARD LANDSCAPING", "name": "6 inch bullnose kerb", "label": "6 inch bullnose kerb", "type": "flat", "rate": 8.05, "unit": "each", "tonnage": false}, {"group": "HARD LANDSCAPING", "name": "ACO", "label": "B125 ACO channel", "type": "flat", "rate": 29.05, "unit": "each", "tonnage": false}, {"group": "HARD LANDSCAPING", "name": "A15 ACO", "label": "A15 ACO channel", "type": "flat", "rate": 12.5, "unit": "each", "tonnage": false}, {"group": "FUEL", "name": "Petrol", "label": "Petrol", "type": "flat", "rate": 2, "unit": "litres", "tonnage": false, "note": "Yard materials list rate confirmed by Jim 30/07/2026: GBP2.00 per litre."}, {"group": "FUEL", "name": "Diesel", "label": "Diesel", "type": "flat", "rate": 2, "unit": "litres", "tonnage": false, "note": "Yard and truck materials list rate confirmed by Jim 22/07/2026: GBP2.00 per litre."}, {"group": "MISC", "name": "Duct tape", "label": "Duct tape", "type": "flat", "rate": 5.2, "unit": "each", "tonnage": false}, {"group": "MISC", "name": "Gloves (per pair)", "label": "Gloves (per pair)", "type": "flat", "rate": 2.2, "unit": "each", "tonnage": false}, {"group": "MISC", "name": "Goggles", "label": "Goggles", "type": "flat", "rate": 4.75, "unit": "each", "tonnage": false}, {"group": "MISC", "name": "4 damp", "label": "4 damp", "type": "flat", "rate": 0, "unit": "each", "tonnage": false, "active": false}, {"group": "MISC", "name": "9 damp", "label": "9 damp", "type": "flat", "rate": 0, "unit": "each", "tonnage": false, "active": false}, {"group": "MISC", "name": "225 ties", "label": "225 ties", "type": "flat", "rate": 3.8, "unit": "each", "tonnage": false}, {"group": "MISC", "name": "Linemarker", "label": "Linemarker", "type": "flat", "rate": 3.8, "unit": "each", "tonnage": false}, {"group": "MISC", "name": "Warning tape", "label": "Warning tape", "type": "flat", "rate": 12.5, "unit": "each", "tonnage": false}, {"group": "WATER", "name": "25mm pipe 100m", "label": "25mm MDPE water pipe 100m", "type": "flat", "rate": 101.93, "unit": "each", "tonnage": false}, {"group": "WATER", "name": "25mm pipe 50m", "label": "25mm MDPE water pipe 50m", "type": "flat", "rate": 49.4, "unit": "each", "tonnage": false}, {"group": "WATER", "name": "25mm pipe 25m", "label": "25mm MDPE water pipe 25m", "type": "flat", "rate": 24.7, "unit": "each", "tonnage": false}, {"group": "WATER", "name": "25mm straight connector", "label": "25mm straight connector", "type": "flat", "rate": 5.27, "unit": "each", "tonnage": false}, {"group": "WATER", "name": "25mm insert", "label": "25mm insert", "type": "flat", "rate": 0.48, "unit": "each", "tonnage": false}, {"group": "WATER", "name": "25mm end cap", "label": "25mm end cap", "type": "flat", "rate": 6.75, "unit": "each", "tonnage": false}, {"group": "CONCRETE", "name": "Concrete", "label": "Concrete", "type": "flat", "rate": 0, "unit": "each", "tonnage": false}, {"group": "OTHER", "name": "Road Plate", "label": "Road Plate", "type": "flat", "rate": 0, "unit": "each", "tonnage": false}, {"group": "CONCRETE BLOCKS", "name": "Lego block - Full", "label": "Lego block - Full", "type": "flat", "rate": 120, "unit": "each", "tonnage": false, "provenance": {"authorised_by": "Jim, Telegram message 14000", "source_date": "2026-09-24", "basis": "Explicit selling rate per block; existing ex-VAT catalogue convention retained. No dimensions, weight, buy cost or delivery charge supplied.", "evidence": "OPENCORE/state/tom-job-packets/evidence/TJP-20260924-210657-add-lego-block-sizes-and-prices-to-yard-and-wago-55d4495bbbe2458f96451fa62f587cf3/decision.md"}}, {"group": "CONCRETE BLOCKS", "name": "Lego block - Two-thirds", "label": "Lego block - Two-thirds", "type": "flat", "rate": 100, "unit": "each", "tonnage": false, "provenance": {"authorised_by": "Jim, Telegram message 14000", "source_date": "2026-09-24", "basis": "Explicit selling rate per block; existing ex-VAT catalogue convention retained. No dimensions, weight, buy cost or delivery charge supplied.", "evidence": "OPENCORE/state/tom-job-packets/evidence/TJP-20260924-210657-add-lego-block-sizes-and-prices-to-yard-and-wago-55d4495bbbe2458f96451fa62f587cf3/decision.md"}}, {"group": "CONCRETE BLOCKS", "name": "Lego block - One-third", "label": "Lego block - One-third", "type": "flat", "rate": 80, "unit": "each", "tonnage": false, "provenance": {"authorised_by": "Jim, Telegram message 14000", "source_date": "2026-09-24", "basis": "Explicit selling rate per block; existing ex-VAT catalogue convention retained. No dimensions, weight, buy cost or delivery charge supplied.", "evidence": "OPENCORE/state/tom-job-packets/evidence/TJP-20260924-210657-add-lego-block-sizes-and-prices-to-yard-and-wago-55d4495bbbe2458f96451fa62f587cf3/decision.md"}}, {"group": "QUARRIED WASHED STONE", "name": "Quarried 10mm Clean Stone", "label": "Quarried 10mm Clean Stone", "unit": "tonnes", "tonnage": true, "type": "tiered", "over10": 41.5, "under10": 44, "provenance": {"basis": "Proposed 5 October 2026 Holcim increase + approved 40%-fuel collection reset, 20t collection loads, 25%/30% minimum margin, upward 50p rounding. Type 3 larger price retained at existing GBP33 above GBP32.50 calculated floor. Prices applied now by Jim request; supplier uplift starts 5 October.", "supplier_product": "4/10 Conc SS Limestone", "supplier_product_code": "EN4231402", "evidence": "/Users/bill/Documents/Codex/2026-09-30/new-realtime-voice-chat/yard-margin-fix/all-holcim-review.json", "status": "approved_current", "margin_exception": null, "authorised_by": "Jim voice 30 September: update all prices in Yard app, driver apps and connected surfaces; 6mm-only margin exception confirmed"}}, {"group": "QUARRIED WASHED STONE", "name": "Quarried Concrete Aggregate (4/20)", "label": "Quarried Concrete Aggregate (4/20)", "unit": "tonnes", "tonnage": true, "type": "tiered", "over10": 38, "under10": 40.5, "provenance": {"basis": "Proposed 5 October 2026 Holcim increase + approved 40%-fuel collection reset, 20t collection loads, 25%/30% minimum margin, upward 50p rounding. Type 3 larger price retained at existing GBP33 above GBP32.50 calculated floor. Prices applied now by Jim request; supplier uplift starts 5 October.", "supplier_product": "4/20 Conc. Graded Limestone", "supplier_product_code": "EN4173102", "evidence": "/Users/bill/Documents/Codex/2026-09-30/new-realtime-voice-chat/yard-margin-fix/all-holcim-review.json", "status": "approved_current", "margin_exception": null, "authorised_by": "Jim voice 30 September: update all prices in Yard app, driver apps and connected surfaces; 6mm-only margin exception confirmed"}}, {"group": "PLANT HIRE", "name": "Water pump", "label": "Water pump \u2014 per day", "type": "flat", "rate": 15, "unit": "days", "tonnage": false, "provenance": {"authorised_by": "Jim, current Codex chat", "source_date": "2026-10-02", "basis": "Pump is GBP15 per day; explicit one-day September hire authorised. Existing ex-VAT catalogue convention.", "evidence": "/Users/bill/Documents/pricing work/haultech-rules-september-2026/clarification-r5/authority.md"}}], "customer_overrides": {"Grant Parker": {"Grade 1 Topsoil": {"over10": 15, "under10": 17.5, "thresholdOverTonnes": 15, "note": "Temporary soil-out rule confirmed Jim 30/06/2026: anything over 15t is \u00a315/t; 15t or less keeps the existing agreed \u00a317.50/t.", "below_special_threshold": "agreed_under_rate"}}, "Garstang Ground Services Ltd": {"Grade 1 Topsoil": {"over10": 15, "under10": 22, "thresholdOverTonnes": 15, "note": "Temporary soil-out rule confirmed Jim 30/06/2026: anything over 15t is \u00a315/t; 15t or less uses normal price. Spoken shorthand: Gas and Ground Services.", "below_special_threshold": "normal_catalogue"}}}, "tier_threshold_tonnes": 10};

// Pure evaluator. Facts must come from the server-side reviewed evidence adapter,
// never from caller-supplied driver fields. No writes, notes, tax or aliases inferred.
function evaluateAgreedPrice(policy, facts, catalogue) {
  const hold = reason => ({status:'review', reason, policyVersion:policy.version});
  const positive = n => typeof n === 'number' && Number.isFinite(n) && n > 0;
  const money = n => Math.round((n + Number.EPSILON) * 100) / 100;
  const price = (amount, basis, extra={}) => ({status:'priced', amount:money(amount), basis, policyVersion:policy.version, ...extra});
  if (!facts || facts.evidenceVerified !== true) return hold('evidence_required');
  if (facts.paid === true) return hold('paid_record_preserved');
  const octoberCatchup = policy.october_reconciliation?.enabled === true && facts.reconciliationAuthority === policy.october_reconciliation.authority_id && facts.jobDate >= policy.october_reconciliation.from && facts.jobDate <= policy.october_reconciliation.through;
  const retrospective = facts.reconciliationAuthority === policy.september_reconciliation?.authority_id && policy.september_reconciliation?.enabled === true && facts.jobDate >= '2026-09-01' && facts.jobDate <= '2026-09-30';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(facts.jobDate || '') || facts.jobDate < policy.effective_from && !retrospective && !octoberCatchup) return hold('outside_forward_scope');
  const legacyInternal = facts.kind === 'internal_concrete' && facts.legacyInternal40Verified === true && policy.internal_concrete_saving.superseded_rate === 40 && positive(facts.quantity) && facts.existingPrices?.every(v => v === money(facts.quantity*40));
  if (facts.existingPrices?.some(v => typeof v !== 'number' || !Number.isFinite(v) || v !== 0) && !legacyInternal) return hold('existing_or_invalid_price');
  if (!Array.isArray(facts.existingPrices) || facts.existingPrices.length === 0) return hold('price_state_required');
  if (facts.invoiceHistoryClear !== true || facts.exportStateClear !== true) return hold('invoice_or_export_hold');
  if (!positive(facts.quantity)) return hold('positive_final_quantity_required');
  if (!facts.customerId || !facts.siteId || !facts.loadId) return hold('exact_identity_required');
  if (facts.grabUnloading) {
    const baseFacts={...facts};delete baseFacts.grabUnloading;
    const base=evaluateAgreedPrice(policy,baseFacts,catalogue);
    if(base.status!=='priced')return base;
    const handlingFacts={...baseFacts,...facts.grabUnloading,kind:'grabbed_in',handlingOnlyConfirmed:true};delete handlingFacts.agreement;
    const handling=evaluateAgreedPrice(policy,handlingFacts,catalogue);
    if(handling.status!=='priced')return handling;
    return price(base.amount+handling.amount,'material_delivery_and_grab_unloading',{base,handling});
  }
  if (facts.kind === 'internal_concrete') {
    if (facts.internalCustomerVerified !== true || facts.unit !== 'm3') return hold('internal_identity_or_unit_required');
    const g = facts.wholeJob;
    if (!g || !g.id || !g.evidence || g.final !== true || !Array.isArray(g.tickets) || !g.tickets.length) return hold('final_whole_job_required');
    if (facts.ticketComponents) {
      const parts=facts.ticketComponents;
      if (!Array.isArray(parts) || !parts.length || parts.some(t=>!t.id || !t.mixType || !positive(t.quantity)) || new Set(parts.map(t=>t.id)).size!==parts.length || Math.abs(parts.reduce((n,t)=>n+t.quantity,0)-facts.quantity)>0.000001) return hold('invalid_mix_components');
      const calculated=parts.map(t=>evaluateAgreedPrice(policy,{...facts,ticketComponents:undefined,ticketId:t.id,mixType:t.mixType,quantity:t.quantity,existingPrices:[0,0],legacyInternal40Verified:false},catalogue));
      if(calculated.some(r=>r.status!=='priced'))return hold('mix_component_group_mismatch');
      return price(calculated.reduce((n,r)=>n+r.amount,0),'internal_concrete_saving',{components:calculated,wholeJobId:g.id,customerSellPrice:false});
    }
    if (g.tickets.some(t => !t.id || !positive(t.quantity)) || new Set(g.tickets.map(t=>t.id)).size !== g.tickets.length) return hold('invalid_or_duplicate_group_tickets');
    const mine = g.tickets.find(t=>t.id === facts.ticketId);
    if (!mine || mine.quantity !== facts.quantity) return hold('ticket_group_mismatch');
    const jobTotal = g.tickets.reduce((n,t)=>n+t.quantity,0);
    if (!positive(g.totalM3) || Math.abs(jobTotal-g.totalM3)>0.000001) return hold('whole_job_total_mismatch');
    if (!facts.mixType || g.tickets.some(t=>!t.mixType) || mine.mixType!==facts.mixType) return hold('verified_mix_group_required');
    const mixTickets = g.tickets.filter(t=>t.mixType===facts.mixType);
    const total = mixTickets.reduce((n,t)=>n+t.quantity,0);
    const r = policy.internal_concrete_saving;
    const rate = total < r.boundary_m3 ? r.below_rate : r.at_or_above_rate;
    // Allocate rounded whole-job total deterministically; last ticket receives penny remainder.
    const sorted = [...mixTickets].sort((a,b)=>a.id.localeCompare(b.id));
    const last = sorted[sorted.length-1].id;
    const amount = facts.ticketId === last ? money(total*rate)-sorted.slice(0,-1).reduce((n,t)=>n+money(t.quantity*rate),0) : money(facts.quantity*rate);
    return price(amount,'internal_concrete_saving',{rate,mixGroupTotal:money(total*rate),mixGroupM3:total,mixType:facts.mixType,wholeJobId:g.id,customerSellPrice:false});
  }
  if (facts.agreementsChecked !== true) return hold('negotiated_agreements_unresolved');
  if (facts.agreement) {
    const a=facts.agreement;
    if (!a.evidence || a.customerId!==facts.customerId || a.siteId!==facts.siteId || a.kind!==facts.kind || a.quantity!==facts.quantity || a.unit!==facts.unit || !positive(a.amount) || a.validOn!==facts.jobDate) return hold('agreement_scope_mismatch');
    return price(a.amount,'negotiated_agreement',{deliveryInclusive:a.deliveryInclusive === true});
  }
  if (facts.kind === 'grabbed_in') {
    const r=policy.grabbed_in;
    if(facts.handlingOnlyConfirmed!==true) return hold('handling_component_not_complete_job_price');
    if (r.mapping_status!=='confirmed_service' || facts.serviceId!==r.service_id || facts.grabUnloadConfirmed!==true || facts.movement!=='truck_to_job' || facts.unit!=='t') return hold('grab_unloading_evidence_required');
    if (facts.handlingAlreadyCharged!==false || facts.handlingIncludedInAgreedPrice!==false) return hold('handling_charge_duplicate_or_inclusion_review');
    const b=r.bands.find(b=>b.max_tonnes===null || facts.quantity<=b.max_tonnes);
    return price(Math.max(facts.quantity*b.rate,b.minimum),'grab_unloading_service',{rate:b.rate,component:'handling_charge',vatClassification:r.vat_classification});
  }
  const away = ['mixed_spoil_away','clay_away','rubble_away'].includes(facts.kind);
  const full = away || facts.kind==='6f2_delivered';
  if (full) {
    const rule=policy[facts.kind];
    if (!rule) return hold('unsupported_material');
    const validLoad = away && rule.part_load_full_price === true
      ? facts.quantity<=rule.full_load_tonnes && (facts.singleLoadConfirmed===true || facts.quantity===rule.full_load_tonnes && facts.fullLoadConfirmed===true)
      : facts.quantity===rule.full_load_tonnes && facts.fullLoadConfirmed===true;
    if (facts.unit!=='t' || !validLoad || facts.vehicle!==rule.vehicle || facts.singleMaterialConfirmed!==true) return hold('full_20t_eight_wheeler_required');
    if (facts.kind==='mixed_spoil_away' && facts.localityOverride) {
      if (!facts.localityEvidence || !rule.locality_names.includes(facts.localityOverride)) return hold('locality_scope_required');
      return price(rule.locality_override_rate,facts.kind,{deliveryInclusive:true});
    }
  } else if (facts.kind!=='part_mixed_delivery') return hold('unsupported_material');
  const waived=facts.kind==='part_mixed_delivery' && policy.combined_delivery_away?.waive_delivery===true && facts.combinedJob?.confirmed===true && facts.combinedJob.customerId===facts.customerId && facts.combinedJob.siteId===facts.siteId && !!facts.combinedJob.evidence;
  const route=waived ? {seconds:1,originPostcode:policy.yard.postcode,siteId:facts.siteId,method:'osrm_driving',evidence:facts.combinedJob.evidence,accessReviewed:true} : facts.route;
  if (!route || !positive(route.seconds) || route.originPostcode!==policy.yard.postcode || route.siteId!==facts.siteId || route.method!=='osrm_driving' || !route.evidence || route.accessReviewed!==true || route.boundaryReviewRequired===true) return hold('road_route_review_required');
  const band=policy.road_bands_max_seconds.findIndex(max=>route.seconds<=max);
  const index=band===-1?2:band;
  if (full) return price(policy[facts.kind].rates[index],facts.kind,{deliveryInclusive:true,roadSeconds:route.seconds});
  if (facts.completeLoadItems!==true || !Array.isArray(facts.items) || !facts.items.length || new Set(facts.items.map(i=>i.id)).size!==facts.items.length) return hold('complete_unique_load_items_required');
  if (facts.deliveryAlreadyCharged!==false) return hold('delivery_state_required');
  let subtotal=0;
  const lines=[];
  for(const item of facts.items) {
    if (!item.id || !positive(item.quantity) || item.deliveryInclusive!==false) return hold('item_quantity_or_inclusive_rate_review');
    const m=catalogue.materials.find(m=>m.name===item.material && m.active!==false);
    if(!m || item.unit!==m.unit) return hold('catalogue_item_or_unit_required');
    const override=catalogue.customer_overrides?.[facts.catalogueCustomerName]?.[m.name];
    if (override || !(['flat','fixed','tiered'].includes(m.type) || m.type==='banded' && m.name==='Grade 1 Topsoil' || m.type==='job' && ['bags','each'].includes(m.unit) || m.type==='bag' && m.unit==='bags')) return hold('catalogue_special_rate_review');
    const rate=m.type==='banded' ? m.bands.find(b=>b.min===catalogue.tier_threshold_tonnes?item.quantity>b.min:item.quantity>=b.min)?.rate : m.type==='tiered' ? (item.quantity>catalogue.tier_threshold_tonnes?m.over10:m.under10):m.rate;
    if(!positive(rate)) return hold('rate_required');
    const amount=money(item.quantity*rate); subtotal+=amount; lines.push({id:item.id,material:m.name,quantity:item.quantity,unit:item.unit,rate,amount});
  }
  const delivery=waived?0:policy.part_mixed_delivery.rates[index];
  return price(subtotal+delivery,'part_mixed_delivery',{lines,delivery,deliveryCount:waived?0:1,roadSeconds:waived?null:route.seconds});
}
function resolveSiteLoadAgreement(policy, job) {
  const norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const hold=reason=>({status:'review',reason});
  const customerId=job.customerId,date=String(job.deliveryDate||'').slice(0,10),q=job.totalWeight;
  const rules=(policy.automatic_site_load_agreements||[]).filter(a=>a.customerId===customerId);
  if(!rules.length)return null;
  if(policy.manual_job_holds?.[String(job.jobId)])return hold('manual_job_hold');
  if(!Array.isArray(job.consignments)||job.consignments.length!==1)return hold('single_consignment_required');
  const c=job.consignments[0],goods=norm(c.goodsDescription);
  const notes=[job.trafficNotes,job.accountNotes,job.customerReference,c.goodsDescription].filter(Boolean).join(' ').replace(/\bnot\s+paid\b|\bunpaid\b/gi,'');
  if(/\b(paid|cash|free)\b|manual price|agreed price|ring for amount|no charge/i.test(notes))return hold('payment_or_manual_hold');
  const rule=rules.find(a=>a.goods_aliases.includes(goods)&&date>=a.effective_from&&a.site_labels.includes(norm(c[a.site_side+'AddressLine1'])));
  if(!rule)return hold('scoped_site_or_material_review');
  if(typeof q!=='number'||q<=0)return hold('final_quantity_required');
  const ids=policy.eight_wheeler_vehicle_ids||[];
  if(!ids.includes(job.deliveryVehicleId||job.collectionVehicleId))return hold('eight_wheeler_required');
  let loads=null;
  const explicit=[...notes.matchAll(/\b(\d+)\s*[x×]\s*(\d+(?:\.\d+)?)\s*(?:tonnes?|tons?|t)\b/gi)];
  const pairs=[...new Set(explicit.map(m=>Number(m[1])+':'+Number(m[2])))];
  if(pairs.length>1)return hold('conflicting_load_counts');
  if(pairs.length){const [n,w]=pairs[0].split(':').map(Number);if(n<1||n>30||w!==rule.full_load_tonnes||n*w!==q)return hold('load_count_quantity_conflict');loads=n;}
  const reviewed=policy.job_clarifications?.[String(job.jobId)];
  if(loads===null&&reviewed?.load_tonnes){
    if(reviewed.job_date!==date||reviewed.customerId!==customerId||reviewed.goods!==goods||!reviewed.evidence||reviewed.load_tonnes.some(w=>w!==rule.full_load_tonnes)||reviewed.load_tonnes.reduce((a,b)=>a+b,0)!==q)return hold('reviewed_load_scope_changed');
    loads=reviewed.load_tonnes.length;
  }
  if(loads===null&&q===rule.full_load_tonnes)loads=1;
  if(loads===null)return hold('explicit_full_load_count_required');
  const siteId=JSON.stringify([1,2,3,4,5].map(i=>c[rule.site_side+'AddressLine'+i]||''));
  const facts={jobDate:date,customerId,siteId,loadId:job.deliveryLoadId||job.id,quantity:q,unit:'t',kind:rule.kind,agreementsChecked:true};
  facts.agreement={customerId,siteId,kind:rule.kind,quantity:q,unit:'t',amount:loads*rule.amount_per_load,validOn:date,deliveryInclusive:true,evidence:rule.evidence};
  return {status:'matched',facts,loads,rate:rule.amount_per_load};
}



function agreedJobSnapshot(job, quantity) {
  const stable=value=>{if(Array.isArray(value))return value.map(stable);if(value&&typeof value==='object')return Object.fromEntries(Object.keys(value).filter(k=>!['_etag','_ts','quotedPrice','totalPrice','price','consignmentPrice','useQuotedPrice'].includes(k)).sort().map(k=>[k,stable(value[k])]));return value;};
  return JSON.stringify(stable({id:job.id,driverMovement:driverDeliveryMovement(job),customerId:jobCustomerId(job),goods:jobGoodsDescription(job),reference:jobCustomerReference(job),quantity:Number(quantity),date:job.deliveryDate||job.collectionDate,consignments:job.consignments,deliveryLoadId:job.deliveryLoadId,collectionLoadId:job.collectionLoadId,deliveryVehicleId:job.deliveryVehicleId,collectionVehicleId:job.collectionVehicleId}));
}
// Driver wording is normalized only for exact, single-material delivery descriptions.
function pricedDeliveryMaterial(goods) {
  const plain=normalisedLookupText(goods).replace(/ (?:tipped|delivered)$/, '');
  return ({'rec mot':'40mm Recycled MOT','recycled mot':'40mm Recycled MOT','rec 40mm':'40mm Recycled MOT','rec 40mm mot':'40mm Recycled MOT'})[plain] || plain;
}
function driverDeliveryMovement(job) {
  const notes=String(job.accountNotes||'');
  if(!notes.includes('Driver app source:'))return null;
  const matches=[...notes.matchAll(/(?:^|\|)\s*Driver movement:\s*(driver-\d+)(?=\s*(?:\||$))/g)];
  return matches.length===1?matches[0][1]:null;
}
function separateDriverDelivery(job, rows) {
  const movement=driverDeliveryMovement(job);
  if(!movement)return false;
  const active=rows.filter(j=>j.active!==false&&!j.cancelled);
  // A shared movement is a duplicate/split, never a second charge.
  if(active.filter(j=>driverDeliveryMovement(j)===movement).length!==1)return false;
  // A separate collection row may deliver to the yard, so do not group solely by destination.
  if(active.some(j=>jobCustomerId(j)===jobCustomerId(job)&&/grab|away/i.test(jobGoodsDescription(j))))return false;
  const destination=j=>{const x=firstConsignment(j);return normalisedLookupText([1,2,3,4,5].map(i=>x['deliveryAddressLine'+i]).join(' ')+' '+(x.deliveryPostcode||''));};
  const peers=active.filter(j=>jobCustomerId(j)===jobCustomerId(job)&&destination(j)===destination(job));
  // Other same-site records must also be distinct explicit delivery movements.
  // Mixed services/combined grabs and unstructured rows keep the review hold.
  return peers.every(j=>{
    const id=driverDeliveryMovement(j),g=pricedDeliveryMaterial(jobGoodsDescription(j));
    return id&&active.filter(x=>driverDeliveryMovement(x)===id).length===1&&j.consignments?.length===1
      &&! /grab|away|\band\b|\bplus\b|[+]/i.test(jobGoodsDescription(j))
      &&AGREED_CATALOGUE.materials.some(m=>normalisedLookupText(m.name)===normalisedLookupText(AGREED_COMPLETION_POLICY.material_aliases?.[g]||g)&&m.tonnage===true&&m.active!==false);
  });
}
async function deriveAgreedEvidence(job, quantity, env) {
  const c=firstConsignment(job), qty=Number(quantity), customerId=jobCustomerId(job);
  const goods=normalisedCompletionMaterial(job).replace(/[.]+$/,'').trim();
  const date=String(job.deliveryDate||job.collectionDate||'').slice(0,10);
  if (!job.id || !customerId || !Number.isFinite(qty) || qty<=0 || date<AGREED_COMPLETION_POLICY.effective_from) return null;
  if(!Array.isArray(job.consignments) || job.consignments.length!==1) return null;
  if(isDeliveredConcreteJob(job) || customerId===PM_GROUNDWORKS_CUSTOMER_ID) return null;
  if(AGREED_COMPLETION_POLICY.manual_job_holds?.[String(job.jobId)]) return null;
  const scoped=resolveSiteLoadAgreement(AGREED_COMPLETION_POLICY,{...job,totalWeight:qty});
  if(scoped) {
    if(scoped.status!=='matched') return null;
    return {policyVersion:AGREED_COMPLETION_POLICY.version,reviewed:true,source:scoped.facts.agreement.evidence,snapshot:agreedJobSnapshot(job,qty),facts:scoped.facts};
  }
  // Negotiated delivered full-load rates precede generic material tariffs on every source route.
  const materialAgreements=(AGREED_COMPLETION_POLICY.automatic_delivered_load_agreements||[])
    .filter(a=>a.customerId===customerId && a.goods_aliases.includes(normalisedLookupText(goods)));
  if(materialAgreements.length) {
    const address=[1,2,3,4,5].map(i=>cleanText(c[`deliveryAddressLine${i}`],240)).filter(Boolean);
    const agreement=materialAgreements.find(a=>date>=a.effective_from && new RegExp(a.delivery_locality_pattern,'i').test(address.join(' ')));
    const reg=Object.keys(DRIVER_APP_VEHICLE_IDS_BY_REG).find(k=>DRIVER_APP_VEHICLE_IDS_BY_REG[k]===(job.deliveryVehicleId||job.collectionVehicleId));
    const notes=[job.accountNotes,job.trafficNotes,job.customerReference,goods].filter(Boolean).join(' ').replace(/\bnot\s+paid\b|\bunpaid\b/gi,'');
    if(!agreement || qty!==agreement.full_load_tonnes || !AGREED_COMPLETION_POLICY.eight_wheeler_registrations.includes(reg) || /\b(paid|cash|free)\b|ring for amount|manual price|agreed price|no charge/i.test(notes)) return null;
    const facts={jobDate:date,customerId,siteId:JSON.stringify({address,postcode:normaliseUkPostcode(c.deliveryPostcode)}),loadId:job.deliveryLoadId||job.collectionLoadId||job.id,quantity:qty,unit:'t',kind:agreement.kind||'6f2_delivered',agreementsChecked:true};
    facts.agreement={customerId,siteId:facts.siteId,kind:facts.kind,quantity:qty,unit:'t',amount:agreement.amount_per_load,validOn:date,deliveryInclusive:agreement.delivery_inclusive===true,evidence:agreement.evidence};
    return {policyVersion:AGREED_COMPLETION_POLICY.version,reviewed:true,source:agreement.evidence,snapshot:agreedJobSnapshot(job,qty),facts};
  }
  const crush=['6f2','6f2 crush','6f2 crushed concrete','crush','recycled 6f2','recycled crush'].includes(goods);
  const spoil=['mixed spoil away','spoil mix grabbed away','spoil grab away','mixed spoil grab away'].includes(goods);
  const topsoil=AGREED_COMPLETION_POLICY.outgoing_topsoil_rule;
  const origin=normalisedLookupText(c.collectionAddressLine1||'');
  const outgoingSoil=topsoil?.enabled && topsoil.aliases.includes(normalisedLookupText(goods)) && (origin.startsWith('pm groundworks')||origin==='pmg yard');
  const deliveryGoods=pricedDeliveryMaterial(goods);
  const mappedGoods=outgoingSoil?topsoil.material:(AGREED_COMPLETION_POLICY.material_aliases?.[deliveryGoods]||deliveryGoods);
  const part=AGREED_CATALOGUE.materials.find(m=>normalisedLookupText(m.name)===normalisedLookupText(mappedGoods) && m.active!==false && !['TIPPING','CONCRETE','OTHER'].includes(m.group));
  if(!crush && !spoil && !part) return null;
  const side=spoil?'collection':'delivery';
  const address=[1,2,3,4,5].map(i=>cleanText(c[`${side}AddressLine${i}`],240)).filter(Boolean);
  const siteText=normalisedLookupText(address.join(' '));
  let postcode=normaliseUkPostcode(c[`${side}Postcode`]);
  if(!postcode) {
    const resolved=await resolveDeliveryPostcodeFromAddress(env,{line1:c[`${side}AddressLine1`]||'',line2:c[`${side}AddressLine2`]||'',line3:c[`${side}AddressLine3`]||'',line4:c[`${side}AddressLine4`]||'',formattedAddress:address.join(', ')});
    if(resolved.ok)postcode=resolved.postcode;
  }
  if(!siteText && !postcode) return null;
  const vehicleId=job.deliveryVehicleId||job.collectionVehicleId;
  const reg=Object.keys(DRIVER_APP_VEHICLE_IDS_BY_REG).find(k=>DRIVER_APP_VEHICLE_IDS_BY_REG[k]===vehicleId);
  // EY15BOV is the established grab truck; vehicle type is reviewed in policy.
  const eight=AGREED_COMPLETION_POLICY.eight_wheeler_registrations.includes(reg);
  const kind=spoil?'mixed_spoil_away':crush&&qty===20&&eight?'6f2_delivered':'part_mixed_delivery';
  if(spoil && (qty>20 || !eight || /\b(?:[2-9]|two|three)\s*(?:loads|trips)\b|[x×]\s*20/i.test([job.trafficNotes,job.accountNotes].join(' ')))) return null;
  const facts={jobDate:date,customerId,siteId:JSON.stringify({address,postcode}),loadId:job.deliveryLoadId||job.collectionLoadId||job.id,quantity:qty,unit:'t',kind,agreementsChecked:true,vehicle:eight?'eight_wheeler':reg||'unknown',fullLoadConfirmed:qty===20&&eight,singleLoadConfirmed:spoil&&qty<=20&&eight,singleMaterialConfirmed:true};
  const protectedRule=AGREED_COMPLETION_POLICY.protected_agreements.find(a=>a.customer_id===customerId);
  if(protectedRule) {
    if(kind!==protectedRule.material || !protectedRule.exact_site_labels.includes(siteText)) return null;
    facts.agreement={customerId,siteId:facts.siteId,kind,quantity:qty,unit:'t',amount:protectedRule.rate,validOn:date,deliveryInclusive:true,evidence:protectedRule.evidence};
  } else if(AGREED_COMPLETION_POLICY.manual_agreement_customer_ids.includes(customerId)) return null;
  // Do not guess identity behind the miscellaneous A1 account.
  if(customerId===AGREED_COMPLETION_POLICY.a1_customer_id) return null;
  if(spoil) {
    const locality=address.map(a=>normalisedLookupText(a)).map(a=>a.match(/(?:^| )(lytham st annes|st annes|lytham)$/)?.[1]).find(Boolean);
    if(!locality && /lytham|st annes|saint annes/.test(siteText))return null;
    if(locality){facts.localityOverride=locality==='lytham'?'Lytham':'St Annes';facts.localityEvidence='Exact structured locality in live HaulTech address';}
  }
  if(!facts.agreement && !facts.localityOverride) {
    if(!postcode) return null;
    const response=await fetch(`https://api.postcodes.io/postcodes/${encodeURIComponent(postcode)}`,{signal:AbortSignal.timeout(9000)});
    if(!response.ok) return null;const p=(await response.json()).result;
    if(!p || !Number.isFinite(p.longitude)||!Number.isFinite(p.latitude)) return null;
    facts.route={siteId:facts.siteId,destination:{longitude:p.longitude,latitude:p.latitude},evidence:`postcodes.io:${postcode}; fresh OSRM route`,accessReviewed:true,boundaryReviewRequired:false};
  }
  if(kind==='part_mixed_delivery') {
    if(!part || !reg) return null;
    facts.completeLoadItems=true;facts.deliveryAlreadyCharged=false;
    facts.items=[{id:String(c.id||c.consignmentId||job.id),material:part.name,quantity:qty,unit:part.unit,deliveryInclusive:false}];
    // Plain material record must be the only job on this load: otherwise delivery could be charged twice.
    const jobs=await fetchHaultechJobsByDate(env,date);
    if(!jobs.ok || jobs.jobs.length>=200) return null;
    const load=job.deliveryLoadId||job.collectionLoadId;
    if(!load)return null;
    const diaryPeers=jobs.jobs.filter(j=>(j.deliveryLoadId===load||j.collectionLoadId===load)&&j.active!==false&&!j.cancelled);
    if(diaryPeers.length!==1) {
      if(!separateDriverDelivery(job,jobs.jobs))return null;
      facts.loadId=driverDeliveryMovement(job);
    }
  }
  return {policyVersion:AGREED_COMPLETION_POLICY.version,reviewed:true,source:'live HaulTech exact structured fields + approved canonical policy',snapshot:agreedJobSnapshot(job,qty),facts};
}
async function persistAgreedOutcome(env,job,result,status) {
  const receipt={schema:'pmg.agreed-pricing-result.v2',jobId:job.id,jobNumber:job.jobId,customerId:jobCustomerId(job),date:job.deliveryDate||job.collectionDate,quantity:jobQuantity(job),observedAt:new Date().toISOString(),policyVersion:AGREED_COMPLETION_POLICY.version,status,result};
  await env.PMG_DATA.put(`agreed-pricing-result:${job.id}`,JSON.stringify(receipt));
  await env.PMG_DATA.put(`agreed-pricing-day:${String(receipt.date||'').slice(0,10)}:${job.id}`,JSON.stringify(receipt));
  return receipt;
}
async function verifiedAgreedReprice(env,job,date) {
  if(jobHasExistingPrice(job)) return {status:'preserved_existing_price',jobId:job.id};
  const manualText=[job.accountNotes,job.trafficNotes,jobGoodsDescription(job)].filter(Boolean).join(' ').replace(/not paid/gi,'');
  if(/\bpaid\b|ring for amount|manual price|agreed price|free of charge|no charge/i.test(manualText))return {status:'manual_price_review',jobId:job.id};
  if(!['completed','received','delivered'].includes(normalisedStatus(job.deliveryStatus))) return {status:'awaiting_actual_completion',jobId:job.id};
  if(!job.id || !Array.isArray(job.consignments) || job.consignments.some(c=>c.invoicedCount!==0||c.invoiceExportCount!==0)) return {status:'invoice_or_export_hold',jobId:job.id};
  const historyResponse=await htFetch(env,`/api/Invoice/GetOldInvoices?jobId=${encodeURIComponent(job.id)}`);
  if(!historyResponse.ok) return {status:'invoice_history_unavailable',jobId:job.id};
  const history=await historyResponse.json();if(!Array.isArray(history)||history.length)return {status:'invoice_history_hold',jobId:job.id};
  const price=await completionAutoPrice(job,jobQuantity(job),env);
  if(!price.quotedPrice || price.reviewRequired || !price.changed) {
    return persistAgreedOutcome(env,job,{reason:price.reason||'unsupported'},'review_required');
  }
  // Fresh read and full snapshot comparison before mutation.
  const current=await fetchHaultechJobsByDate(env,date);
  if(!current.ok || current.jobs.length>=200) return {status:'coverage_incomplete'};
  const fresh=current.jobs.find(j=>j.id===job.id);
  if(!fresh || JSON.stringify(fresh)!==JSON.stringify(job)) return persistAgreedOutcome(env,job,{reason:'concurrent_change'},'review_required');
  await persistAgreedOutcome(env,job,{amount:price.quotedPrice,beforeSnapshot:agreedJobSnapshot(job,jobQuantity(job))},'write_pending');
  let response={ok:false};
  try {response=await htFetch(env,'/api/Job/UpsertJob?formId=',{method:'POST',body:JSON.stringify(price.job)});} catch {}
  // Never blindly retry. Reconcile a response or failure with live state.
  const readback=await fetchHaultechJobsByDate(env,date);
  const after=readback.ok?readback.jobs.find(j=>j.id===job.id):null;
  const same=after && Number(after.quotedPrice)===price.quotedPrice && Number(after.totalPrice)===price.quotedPrice && after.useQuotedPrice===true && agreedJobSnapshot(after,jobQuantity(after))===agreedJobSnapshot(price.job,jobQuantity(price.job)) && after.trafficNotes===price.job.trafficNotes && after.accountNotes===price.job.accountNotes && after.deliveryStatus===price.job.deliveryStatus;
  if(!same) return persistAgreedOutcome(env,job,{amount:price.quotedPrice,httpOk:response.ok,reason:'write_readback_not_proved'},'unknown_do_not_retry');
  return persistAgreedOutcome(env,after,{amount:price.quotedPrice,basis:price.basis,beforePrice:0},'verified');
}
async function runAgreedPricingDate(env,date) {
  const lookup=await fetchHaultechJobsByDate(env,date);
  if(!lookup.ok || lookup.jobs.length>=200) return {status:'coverage_incomplete',date};
  const results=[];
  for(const job of lookup.jobs) {
    if(job.active===false || job.cancelled) continue;
    const previous=await env.PMG_DATA.get(`agreed-pricing-result:${job.id}`,{type:'json'});
    if(['unknown_do_not_retry','write_pending'].includes(previous?.status)) {results.push({jobId:job.id,status:'unknown_do_not_retry'});continue;}
    if(jobHasExistingPrice(job))continue;
    try {results.push(await verifiedAgreedReprice(env,job,date));}
    catch {results.push({jobId:job.id,status:'review_required',reason:'pricing_source_unavailable'});}
  }
  const report={schema:'pmg.agreed-pricing-sweep.v1',observedAt:new Date().toISOString(),date,policyVersion:AGREED_COMPLETION_POLICY.version,results};
  await env.PMG_DATA.put('agreed-pricing-latest-run',JSON.stringify(report));return report;
}

async function agreedDailyResults(env,date) {
  const results=[];let cursor;let complete=false;
  for(let page=0;page<10;page++) {
    const listing=await env.PMG_DATA.list({prefix:`agreed-pricing-day:${date}:`,limit:100,cursor});
    for(const key of listing.keys||[]) {const value=await env.PMG_DATA.get(key.name,{type:'json'});if(value)results.push(value);}
    if(listing.list_complete){complete=true;break;}cursor=listing.cursor;if(!cursor)break;
  }
  const latest=await env.PMG_DATA.get('agreed-pricing-latest-run',{type:'json'});
  return {schema:'pmg.agreed-pricing-daily.v1',date,policyVersion:AGREED_COMPLETION_POLICY.version,observedAt:results.map(r=>r.observedAt).sort().pop()||latest?.observedAt||new Date().toISOString(),coverage:complete?'complete':'partial',results,latestRun:latest?.date===date?latest:null};
}

// Reuse the existing trigger: one current day plus one rotating prior day per run.
async function runAgreedPricingSweep(env,event={}) {
  const stamp=event.scheduledTime||Date.now();
  const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/London',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(stamp));
  if(event.date) {
    if(!/^\d{4}-\d{2}-\d{2}$/.test(event.date)||event.date>today||event.date<AGREED_COMPLETION_POLICY.effective_from)return {status:'outside_forward_scope'};
    return runAgreedPricingDate(env,event.date);
  }
  const result=await runAgreedPricingDate(env,today);
  const days=AGREED_COMPLETION_POLICY.catchup_lookback_days||0;
  if(days>0) {
    const offset=1+(Math.floor(stamp/1800000)%days), d=new Date(today+'T12:00:00Z');d.setUTCDate(d.getUTCDate()-offset);
    const prior=d.toISOString().slice(0,10);
    if(prior>=AGREED_COMPLETION_POLICY.effective_from)result.catchup=await runAgreedPricingDate(env,prior);
  }
  return result;
}

// Server-owned reviewed evidence only. Driver request JSON cannot supply this context.
// Evidence upload/activation remains office-controlled; no route accepts writes here.
async function agreedCompletionAutoPrice(job, quantity, env) {
  const unchanged = reason => ({job,changed:false,reviewRequired:true,reason});
  if (jobHasExistingPrice(job)) return unchanged('existing_price');
  const id=cleanText(job?.id,120);
  if (!id || !env?.PMG_DATA) return unchanged('reviewed_pricing_evidence_required');
  let evidence;
  try { evidence=await env.PMG_DATA.get(`agreed-pricing-evidence:${id}`,{type:'json'}); }
  catch { return unchanged('pricing_evidence_unavailable'); }
  if (!evidence) evidence=await deriveAgreedEvidence(job,quantity,env);
  if (!evidence) return unchanged('source_fields_or_grouping_required');
  const consignment=firstConsignment(job);
  if (evidence?.facts?.jobDate !== String(job.deliveryDate||job.collectionDate||'').slice(0,10)) return unchanged('job_date_evidence_mismatch');
  const currentSnapshot=agreedJobSnapshot(job,quantity);
  // Snapshot equality deliberately holds after address, material, quantity, load or grouping changes.
  if(evidence.policyVersion!==AGREED_COMPLETION_POLICY.version || evidence.snapshot!==currentSnapshot || evidence.reviewed!==true || !evidence.source || !evidence.facts || evidence.facts.customerId!==jobCustomerId(job)) return unchanged('stale_or_unreviewed_pricing_evidence');
  if(!Array.isArray(job.consignments) || !job.consignments.length || job.consignments.some(c=>c.invoicedCount!==0 || c.invoiceExportCount!==0)) return unchanged('invoice_or_export_state_unknown');
  let history;
  try { const response=await htFetch(env,`/api/Invoice/GetOldInvoices?jobId=${encodeURIComponent(id)}`); if(!response.ok) return unchanged('invoice_history_unavailable');history=await response.json(); }
  catch {return unchanged('invoice_history_unavailable');}
  if(!Array.isArray(history) || history.length) return unchanged('invoice_history_hold');
  const facts={...evidence.facts,evidenceVerified:true,quantity:Number(quantity),existingPrices:[Number(job.quotedPrice||0),Number(job.totalPrice||0)],invoiceHistoryClear:true,exportStateClear:true};
  if(facts.kind==='internal_concrete') {
    const group=facts.wholeJob;
    if(!group || !Array.isArray(group.tickets) || !Array.isArray(group.snapshots)) return unchanged('whole_job_live_snapshots_required');
    for(const ticket of group.tickets) {
      if(ticket.id===id) continue;
      const snapshot=group.snapshots.find(s=>s.id===ticket.id);
      if(!snapshot || !snapshot.date || !snapshot.json) return unchanged('whole_job_live_snapshots_required');
      const lookup=await fetchHaultechJobsByDate(env,snapshot.date);
      if(!lookup.ok) return unchanged('whole_job_lookup_failed');
      const member=lookup.jobs.find(j=>j.id===ticket.id);
      if(!member || JSON.stringify(member)!==snapshot.json || jobCustomerId(member)!==jobCustomerId(job) || jobQuantity(member)!==ticket.quantity) return unchanged('whole_job_member_changed');
      if(!Array.isArray(member.consignments) || member.consignments.some(c=>c.invoicedCount!==0 || c.invoiceExportCount!==0)) return unchanged('whole_job_member_invoice_hold');
      if(jobHasExistingPrice(member)) {
        const expected=evaluateAgreedPrice(AGREED_COMPLETION_POLICY,{...facts,ticketId:ticket.id,quantity:ticket.quantity,mixType:ticket.mixType,existingPrices:[0],invoiceHistoryClear:true,exportStateClear:true,evidenceVerified:true},AGREED_CATALOGUE);
        if(expected.status!=='priced' || Number(member.quotedPrice)!==expected.amount || Number(member.totalPrice)!==expected.amount || member.useQuotedPrice!==true)return unchanged('whole_job_existing_price_conflict');
      }
    }
  }
  if(facts.kind==='internal_concrete' && (jobCustomerId(job)!==PM_GROUNDWORKS_CUSTOMER_ID || !isDeliveredConcreteJob(job))) return unchanged('internal_customer_or_material_mismatch');
  // No rounded calculator time; use raw seconds from the same OSRM routing method.
  if(facts.route) {
    const r=facts.route;
    if(!r.destination || !Number.isFinite(r.destination.longitude) || !Number.isFinite(r.destination.latitude)) return unchanged('route_destination_required');
    try {
      const y=AGREED_COMPLETION_POLICY.yard;
      const response=await fetch(`https://router.project-osrm.org/route/v1/driving/${y.longitude},${y.latitude};${r.destination.longitude},${r.destination.latitude}?overview=false&alternatives=false&steps=false`, {signal:AbortSignal.timeout(9000)});
      if(!response.ok) return unchanged('road_route_unavailable');
      const body=await response.json();const route=body.routes?.[0];
      if(body.code!=='Ok' || !route || !Number.isFinite(route.duration) || route.duration<=0) return unchanged('road_route_unavailable');
      facts.route={...r,seconds:route.duration,originPostcode:y.postcode,method:'osrm_driving'};
      // Reviewed band must match the freshly fetched route. A crossing cannot silently reprice.
      const band=route.duration<=1500?0:route.duration<=2700?1:2;
      if(r.reviewedBand!==undefined && r.reviewedBand!==band) return unchanged('road_band_changed_since_review');
    } catch {return unchanged('road_route_unavailable');}
  }
  const result=evaluateAgreedPrice(AGREED_COMPLETION_POLICY,facts,AGREED_CATALOGUE);
  if(result.status!=='priced') return unchanged(result.reason);
  // Private audit context is kept in Worker KV; never written to customer/account/traffic notes.
  try {await env.PMG_DATA.put(`agreed-pricing-result:${id}`,JSON.stringify({schema:'pmg.agreed-pricing-result.v1',jobId:id,observedAt:new Date().toISOString(),result,source:evidence.source,status:'calculated_not_write_verified'}));}
  catch {return unchanged('private_audit_write_failed');}
  return {job:{...job,quotedPrice:result.amount,totalPrice:result.amount,useQuotedPrice:true},changed:true,quotedPrice:result.amount,basis:result.basis,pricingEvidence:result};
}

// END GENERATED AGREED COMPLETION PRICING

async function completionAutoPrice(job, quantity, env = null, driverConcreteType = '') {
  const qty = Number(quantity);
  if (AGREED_COMPLETION_POLICY.manual_job_holds?.[String(job.jobId)]) return {job,changed:false,reviewRequired:true,reason:'manual_job_hold'};
  if (!Number.isFinite(qty) || qty <= 0 || jobHasExistingPrice(job)) {
    return { job, changed: false, reason: jobHasExistingPrice(job) ? 'existing_price' : 'bad_quantity' };
  }

  const agreementBody = completionPricingBody(job);
  if (normaliseConcreteType(driverConcreteType)) agreementBody.concreteType = driverConcreteType;
  const agreement = customerConcreteAgreementPrice(agreementBody, qty);
  if (agreement) {
    if (!agreement.useQuotedPrice) return {job,changed:false,reviewRequired:true,reason:agreement.note};
    if (!job.active || job.cancelled || !job.id || !env || !Array.isArray(job.consignments) || job.consignments.length!==1 || job.consignments.some(c=>c.invoicedCount!==0 || c.invoiceExportCount!==0)) return {job,changed:false,reviewRequired:true,reason:'customer_concrete_invoice_or_inactive_hold'};
    try {
      const response = await htFetch(env, `/api/Invoice/GetOldInvoices?jobId=${encodeURIComponent(job.id)}`);
      if (!response.ok) throw new Error('history unavailable');
      const history = await response.json();
      if (!Array.isArray(history) || history.length) return {job,changed:false,reviewRequired:true,reason:'customer_concrete_invoice_history_hold'};
    } catch {return {job,changed:false,reviewRequired:true,reason:'customer_concrete_invoice_history_unavailable'};}
    return {job:{...job,quotedPrice:agreement.quotedPrice,totalPrice:agreement.quotedPrice,useQuotedPrice:true,trafficNotes:setConcreteWaitingChargeNote(job.trafficNotes,agreement.agreementEvidence.waiting,agreement.agreementEvidence.waiting)},changed:true,quotedPrice:agreement.quotedPrice,basis:'customer_concrete_agreement',pricingEvidence:agreement.agreementEvidence};
  }

  if (COLLECTED_CONCRETE_RATES[firstConsignment(job)?.goodsDescription] !== undefined) {
    return {job,changed:false,reviewRequired:true,reason:'collected_concrete_intake_price_or_office_review'};
  }
  if (jobCustomerId(job) === PM_GROUNDWORKS_CUSTOMER_ID || !isDeliveredConcreteJob(job) && jobCustomerId(job) !== WYRE_BUILDING_SUPPLIES_CUSTOMER_ID) {
    return agreedCompletionAutoPrice(job, qty, env);
  }

  if (isDeliveredConcreteJob(job)) {
    // Wyre concrete has multiple proven rates and must remain manual rather than inherit a generic rate.
    if (jobCustomerId(job) === WYRE_BUILDING_SUPPLIES_CUSTOMER_ID) {
      return completionPricingReview(job, 'wyre_concrete_manual', 'Wyre concrete uses a manual route/quantity-specific price');
    }
    const body = completionPricingBody(job);
    const explicitSource = normaliseConcreteType(driverConcreteType);
    if (explicitSource) body.concreteType = explicitSource;
    let pricing;
    {
      const concreteType = inferConcreteType(body);
      if (!concreteType) {
        return completionPricingReview(job, 'concrete_type_missing', 'concrete type is not proven as quarried or recycled');
      }
      pricing = await concreteDeliveryPrice(
        body,
        qty,
        concreteType,
        { quotedPrice: 0, useQuotedPrice: false, note: '' },
        { requirePostcode: true, env }
      );
    }
    if (!pricing.useQuotedPrice || !Number.isFinite(Number(pricing.quotedPrice)) || Number(pricing.quotedPrice) <= 0) {
      return completionPricingReview(job, 'concrete_review_required', pricing.note || 'concrete calculator did not return a safe price');
    }
    const accountNotes = clearCompletionPricingReview(job?.accountNotes || job?.accountnotes || ''); 
    const postcodeUpdatedJob = applyResolvedDeliveryPostcode(job, pricing);
    return {
      job: { ...postcodeUpdatedJob, quotedPrice: pricing.quotedPrice, totalPrice: pricing.quotedPrice, useQuotedPrice: true, accountNotes },
      changed: true,
      quotedPrice: pricing.quotedPrice,
      basis: 'concrete',
      deliveryPostcode: pricing.deliveryPostcode || undefined,
      addressResolved: !!pricing.addressResolution?.ok,
    };
  }

  if (jobCustomerId(job) !== WYRE_BUILDING_SUPPLIES_CUSTOMER_ID) {
    return { job, changed: false, reason: 'unsupported_customer' };
  }
  const material = normalisedCompletionMaterial(job);
  const rateRule = WYRE_COMPLETION_MATERIAL_RATES.find(rule => rule.matches(material));
  if (!rateRule) {
    return completionPricingReview(job, 'unsupported_wyre_material', `Wyre material has no proven automatic rate: ${material || 'blank material'}`);
  }
  const quotedPrice = Math.round(qty * rateRule.rate * 100) / 100;
  const note = `Auto-priced at completion: Wyre ${rateRule.key.replace(/_/g, ' ')} ${qty}t @ £${rateRule.rate.toFixed(2)}/t = £${quotedPrice.toFixed(2)}`;
  return {
    job: {
      ...job,
      quotedPrice,
      totalPrice: quotedPrice,
      useQuotedPrice: true,
      accountNotes: job?.accountNotes || job?.accountnotes || '',
    },
    changed: true,
    quotedPrice,
    basis: `wyre_${rateRule.key}`,
  };
}

async function repriceHaultechJob(env, jobId, date, quantity = null) {
  const jobLookup = await fetchHaultechJobsByDate(env, date);
  if (!jobLookup.ok) return { ok: false, status: 502, error: jobLookup.error || 'haultech_lookup_failed' };
  const job = findHaultechJobById(jobLookup.jobs, jobId);
  if (!job) return { ok: false, status: 404, error: 'haultech_job_not_found' };
  const qty = Number(quantity) > 0 ? Number(quantity) : jobQuantity(job);
  const pricing = await completionAutoPrice(job, qty, env);
  if (!pricing.changed || pricing.reviewRequired || !pricing.quotedPrice) {
    return {
      ok: false,
      status: pricing.reason === 'existing_price' ? 409 : 422,
      error: pricing.reason || 'safe_price_not_available',
      reviewRequired: !!pricing.reviewRequired,
    };
  }
  const upsertResp = await htFetch(env, '/api/Job/UpsertJob?formId=', {
    method: 'POST',
    body: JSON.stringify(pricing.job),
  });
  const upsertText = await upsertResp.text();
  if (!upsertResp.ok) return { ok: false, status: 502, error: `reprice_upsert_failed:${upsertText || upsertResp.status}` };
  return {
    ok: true,
    jobId: cleanText(job.jobId || job.id, 120),
    quantity: qty,
    quotedPrice: pricing.quotedPrice,
    pricingBasis: pricing.basis,
    deliveryPostcode: pricing.deliveryPostcode || normaliseUkPostcode(firstConsignment(pricing.job)?.deliveryPostcode),
    addressResolved: !!pricing.addressResolved,
  };
}

async function fetchHaultechJobsByDate(env, date) {
  const resp = await htFetch(env, queryPath('/api/Display/GetJobsByDatePaginated', {
    selectFromDate: date,
    selectToDate: date,
    take: '200',
  }), {checkPagination:true, timeoutMs:12000});
  const text = await resp.text();
  if (!resp.ok) {
    return { ok: false, error: text || `haultech_jobs_http_${resp.status}` };
  }
  const payload = safeJsonParse(text);
  if (!payload) return { ok: false, error: 'bad_haultech_jobs_data' };
  const jobs = Array.isArray(payload) ? payload : (payload.items ?? payload.data ?? payload.jobs);
  if (!Array.isArray(jobs) || jobs.some(job => !job || typeof job !== 'object' || Array.isArray(job))) {
    return { ok: false, error: 'bad_haultech_jobs_data' };
  }
  const total = payload.totalCount ?? payload.count ?? payload.total;
  const completeDay = !resp.headers.has('X-PMG-Partial-Page') && jobs.length < 200 &&
    (total == null || (/^\d+$/.test(String(total)) && Number(total) === jobs.length)) &&
    jobs.every(row => typeof row.id === 'string' && row.id.trim()) &&
    new Set(jobs.map(row => row.id.toLowerCase())).size === jobs.length;
  return { ok: true, jobs, completeDay };
}

const COMPLETED_DRIVER_STATUSES = new Set(['signed', 'completed', 'complete', 'delivered']);
const ACTIVE_DRIVER_STATUSES = new Set(['departed', 'in progress', 'intransit', 'in transit', 'collected']);
const COMPLETED_DIARY_STATUSES = new Set(['completed', 'complete', 'delivered', 'received', 'invoiced']);
const EMPTY_COLLECTION_STATUSES = new Set(['', 'none', 'not required', 'not_required', 'n/a']);

function normalisedStatus(value) {
  return cleanText(value, 80).toLowerCase();
}

function haultechIsoDate(value) {
  const text = cleanText(value, 40);
  const date = text.slice(0, 10);
  return isValidIsoDate(date) ? date : '';
}

function deliveryLegIsComplete(job) {
  const consignment = firstConsignment(job);
  const driverStatus = normalisedStatus(consignment?.deliveryDriverStatus);
  // Haultech can label the diary row Received while the driver's actual leg is
  // still Departed. The driver's active state wins, matching the phone logic.
  if (ACTIVE_DRIVER_STATUSES.has(driverStatus)) return false;
  if (consignment?.deliverySigned || COMPLETED_DRIVER_STATUSES.has(driverStatus)) return true;
  return COMPLETED_DIARY_STATUSES.has(normalisedStatus(job?.deliveryStatus || job?.status));
}

function hasRealCollectionLegForDate(job, date) {
  if (haultechIsoDate(job?.collectionDate) !== date) return false;
  const consignment = firstConsignment(job);
  const collectionStatus = normalisedStatus(job?.collectionStatus);
  const driverStatus = normalisedStatus(consignment?.collectionDriverStatus);
  if (!EMPTY_COLLECTION_STATUSES.has(collectionStatus)) return true;
  if (consignment?.collectionSigned || ACTIVE_DRIVER_STATUSES.has(driverStatus) || COMPLETED_DRIVER_STATUSES.has(driverStatus)) return true;
  return Boolean(
    cleanText(job?.collectionDriverId, 80)
    || cleanText(job?.collectionVehicleId, 80)
    || cleanText(job?.collectionLoadId, 80)
    || Number(job?.collectionLoadNumber || 0)
  );
}

function isHistoricalCompletedJobForDate(job, date) {
  const deliveryDate = haultechIsoDate(job?.deliveryDate);
  if (!deliveryDate || deliveryDate === date) return false;
  if (!deliveryLegIsComplete(job)) return false;
  return !hasRealCollectionLegForDate(job, date);
}

function visibleHaultechJobsForDate(jobs, date) {
  return safeArray(jobs).filter(job => !isHistoricalCompletedJobForDate(job, date));
}

function driverAddedLoadAssignment(job) {
  return {
    driverId: cleanText(job?.deliveryDriverId, 80),
    vehicleId: cleanText(job?.deliveryVehicleId, 80),
    loadGuid: cleanText(job?.deliveryLoadId, 80),
    loadNumber: Number(job?.deliveryLoadNumber || job?.loadId || 0) || 0,
  };
}

function matchingDriverLoadsFromJobs(jobs, driverId, vehicleId, excludedJobGuid = '') {
  const loads = new Map();
  for (const job of safeArray(jobs)) {
    const jobGuid = cleanText(job?.id || job?._id, 80);
    if (excludedJobGuid && jobGuid === excludedJobGuid) continue;
    const assignment = driverAddedLoadAssignment(job);
    if (
      assignment.driverId !== driverId
      || assignment.vehicleId !== vehicleId
      || !assignment.loadGuid
    ) continue;
    if (!loads.has(assignment.loadGuid)) loads.set(assignment.loadGuid, assignment);
  }
  return [...loads.values()];
}

async function attachDriverAddedJobToExistingLoad(env, date, job, dayJobs, payload) {
  const jobGuid = cleanText(job?.id || job?._id, 80);
  const driverId = cleanText(payload?.deliveryDriverId, 80);
  const vehicleId = cleanText(payload?.deliveryVehicleId, 80);
  if (!jobGuid || !driverId || !vehicleId) {
    // Keep legacy/unknown registrations visible in Haultech for office review.
    // A load must never be guessed when the driver or vehicle mapping is absent.
    return { ok: true, attached: false, pending: true, reason: 'driver_load_assignment_fields_missing' };
  }

  const current = driverAddedLoadAssignment(job);
  if (current.loadGuid) {
    if (current.driverId !== driverId || current.vehicleId !== vehicleId) {
      return { ok: false, error: 'driver_job_already_on_different_load' };
    }
    return { ok: true, attached: true, alreadyAttached: true, ...current };
  }

  const candidates = matchingDriverLoadsFromJobs(dayJobs, driverId, vehicleId, jobGuid);
  if (!candidates.length) {
    // The existing bounded load-reconciliation job will create/attach a load.
    // Keep the phone row idempotent and visible instead of guessing a load.
    return { ok: true, attached: false, pending: true, reason: 'matching_driver_load_not_found' };
  }
  if (candidates.length !== 1) {
    return { ok: false, error: 'matching_driver_load_ambiguous' };
  }

  const target = candidates[0];
  const attachResp = await htFetch(
    env,
    queryPath(`/api/Load/AttachJobs/${encodeURIComponent(target.loadGuid)}`, { isDelivery: 'true' }),
    { method: 'POST', body: JSON.stringify([jobGuid]), timeoutMs:12000 }
  );
  const attachText = await attachResp.text();
  if (!attachResp.ok) {
    return { ok: false, error: `driver_load_attach_failed:${attachText || attachResp.status}` };
  }

  const readback = await fetchHaultechJobsByDate(env, date);
  const persisted = readback.ok ? findHaultechJobById(readback.jobs, jobGuid) : null;
  const assignment = driverAddedLoadAssignment(persisted);
  if (
    !persisted
    || assignment.loadGuid !== target.loadGuid
    || assignment.driverId !== driverId
    || assignment.vehicleId !== vehicleId
  ) {
    return {
      ok: false,
      error: `driver_load_readback_failed${readback.ok ? '' : ':' + readback.error}`,
    };
  }
  return { ok: true, attached: true, alreadyAttached: false, ...assignment };
}

async function applyDriverCompletionUpdateToHaultechJob(env, jobId, dateOrDates, { driverNotes = '', quantity = null, consigneeName = '', originalReference = '', paymentStatus = '', concreteType = '', pourMinutes = null } = {}) {
  const note = cleanText(driverNotes, 1200);
  const numericQuantity = Number(quantity);
  const typedCustomer = cleanText(consigneeName, 120);
  const normalizedPaymentStatus = normaliseA1PaymentStatus({ paymentStatus });
  let normalizedConcreteType = normaliseConcreteType(concreteType);
  const requestedDates = uniqueIsoDates(Array.isArray(dateOrDates) ? dateOrDates : [dateOrDates]);
  const primaryDate = requestedDates[0] || new Date().toISOString().slice(0, 10);
  const lookupDates = uniqueIsoDates([
    ...requestedDates,
    addIsoDays(primaryDate, -1),
    addIsoDays(primaryDate, 1),
    new Date().toISOString().slice(0, 10),
  ]);
  let lastError = '';
  let job = null;
  let batch = null;
  for (const lookupDate of lookupDates) {
    const jobLookup = await fetchHaultechJobsByDate(env, lookupDate);
    if (!jobLookup.ok) {
      lastError = jobLookup.error || '';
      continue;
    }
    job = findHaultechJobById(jobLookup.jobs, jobId);
    if (job) {
      if (jobLookup.completeDay && lookupDate === haultechIsoDate(job.deliveryDate)) batch = linkedBatch(job, jobLookup.jobs);
      break;
    }
  }
  if (!job) {
    return {
      ok: false,
      error: `haultech_job_not_found_for_driver_update:${lookupDates.join(',')}${lastError ? ':' + lastError : ''}`,
    };
  }

  const existingConcreteType = inferConcreteType(completionPricingBody(job));
  const otherSource = batch?.source === 'quarried' ? /\brecycled\b/i : /\bquarried\b/i;
  if (batch && (otherSource.test(note) || batch.quantity !== numericQuantity || (normalizedConcreteType && normalizedConcreteType !== batch.source))) {
    return { ok:false, error:'batch_source_mismatch', message:'The quantity or concrete source differs from batch job ' + batch.number + '. Ask the office to check the two tickets.' };
  }
  if (batch) normalizedConcreteType = batch.source;
  if (requiresConcreteSourceForCompletion(job) && !existingConcreteType && !normalizedConcreteType) {
    return {
      ok: false,
      error: 'concrete_type_required',
      message: 'Choose quarried or recycled before completing this concrete job',
    };
  }

  const currentNotes = job.trafficNotes || job.trafficnotes || '';
  const mergedNotes = mergeDriverNoteText(currentNotes, note);
  let updatedJob = { ...job };
  let changed = false;
  if (mergedNotes !== cleanText(currentNotes, 4000)) {
    updatedJob.trafficNotes = mergedNotes;
    changed = true;
  }

  const quantityUpdate = applyDriverQuantityToHaultechJob(updatedJob, numericQuantity);
  updatedJob = quantityUpdate.job;
  changed = changed || quantityUpdate.changed;
  const customerUpdate = applyTypedCustomerToDriverAddedReference(updatedJob, typedCustomer, originalReference);
  updatedJob = customerUpdate.job;
  changed = changed || customerUpdate.changed;
  let paymentUpdate = { job: updatedJob, changed: false, paymentStatus: '' };
  if (normalizedPaymentStatus) {
    paymentUpdate = applyDriverPaymentStatusToHaultechJob(updatedJob, normalizedPaymentStatus);
    if (paymentUpdate.error) return { ok: false, error: paymentUpdate.error };
    updatedJob = paymentUpdate.job;
    changed = changed || paymentUpdate.changed;
  }
  const concreteTypeUpdate = requiresConcreteSourceForCompletion(updatedJob)
    ? applyDriverConcreteTypeToHaultechJob(updatedJob, normalizedConcreteType)
    : { job: updatedJob, changed: false, concreteType: '' };
  updatedJob = concreteTypeUpdate.job;
  if (batch) {
    updatedJob = {...updatedJob, accountNotes:mergePlainNoteText(updatedJob.accountNotes, 'Concrete source from batch job ' + batch.number)};
    changed = true;
  }
  changed = changed || concreteTypeUpdate.changed;
  const pourTime=resolveConcretePourTime({pourMinutes,driverNotes:note});
  const pourPricing=batch ? null : await priceRecordedConcretePour(updatedJob,numericQuantity,env,normalizedConcreteType,pourTime);
  const pricingUpdate = batch ? {job:updatedJob,changed:false} : pourPricing || await completionAutoPrice(updatedJob, numericQuantity, env, normalizedConcreteType);
  // Persist recorded operational time independently from financial success.
  if (pourTime.minutes !== null && pourTime.minutes !== undefined && isDeliveredConcreteJob(updatedJob)) {
    const cleanNotes=String(pricingUpdate.job.trafficNotes||'').replace(/(?:\s*\|\s*)?Recorded pour time: [\d.]+ minutes/g,'');
    pricingUpdate.job={...pricingUpdate.job,trafficNotes:mergeDriverNoteText(cleanNotes,`Recorded pour time: ${pourTime.minutes} minutes`)};
    changed=true;
  }
  if (pourPricing && env?.PMG_DATA) {
    const receipt={schema:'pmg.concrete-pour-review.v1',jobId,date:String(updatedJob.deliveryDate||'').slice(0,10),pourMinutes:pourTime.minutes??null,status:pourPricing.reviewRequired?'review':'calculated',reviewRequired:!!pourPricing.reviewRequired,reason:pourPricing.reason||null,extraMinutes:pourTime.minutes==null?null:Math.max(0,pourTime.minutes-45),ratePerMinute:1,observedAt:new Date().toISOString()};
    await env.PMG_DATA.put(`concrete-pour-review:${jobId}`,JSON.stringify(receipt));
    await env.PMG_DATA.put(`agreed-pricing-day:${receipt.date}:pour:${jobId}`,JSON.stringify(receipt));
  }
  updatedJob = pricingUpdate.job;
  changed = changed || pricingUpdate.changed;

  if (!changed) return { ok: true, notes: mergedNotes, paymentStatus: paymentUpdate.paymentStatus, unchanged: true };

  if(pricingUpdate.quotedPrice) await persistAgreedOutcome(env,updatedJob,{amount:pricingUpdate.quotedPrice},'write_pending');
  const upsertResp = await htFetch(env, '/api/Job/UpsertJob?formId=', {
    method: 'POST',
    body: JSON.stringify(updatedJob),
  });
  const upsertText = await upsertResp.text();
  if (!upsertResp.ok) {
    return { ok: false, error: `driver_update_failed: ${upsertText || upsertResp.status}` };
  }
  if (concreteTypeUpdate.concreteType) {
    const check = await fetchHaultechJobsByDate(env, haultechIsoDate(updatedJob.deliveryDate) || primaryDate);
    const saved = check.ok && findHaultechJobById(check.jobs, jobId);
    const savedParts = String(saved?.accountNotes || '').split('|').map(part => part.trim());
    if (!saved || !savedParts.includes('Driver confirmed ' + concreteTypeUpdate.concreteType.toUpperCase() + ' concrete source') ||
        (batch && (!savedParts.includes('Concrete source from batch job ' + batch.number) || Number(saved.quantity) !== numericQuantity))) {
      return {ok:false,error:'concrete_source_readback_failed',message:'Concrete source was not verified in HaulTech. Keep the proof and ask the office to check.'};
    }
  }
  if(pricingUpdate.quotedPrice) {
    const date=String(updatedJob.deliveryDate||updatedJob.collectionDate||'').slice(0,10);
    const check=await fetchHaultechJobsByDate(env,date);
    const saved=check.ok?check.jobs.find(j=>j.id===updatedJob.id):null;
    const verified=saved && Number(saved.quotedPrice)===pricingUpdate.quotedPrice && Number(saved.totalPrice)===pricingUpdate.quotedPrice && saved.useQuotedPrice===true;
    await persistAgreedOutcome(env,saved||updatedJob,{amount:pricingUpdate.quotedPrice,basis:pricingUpdate.basis},verified?'verified':'unknown_do_not_retry');
    if(pricingUpdate.pourReceipt) {
      const receipt={...pricingUpdate.pourReceipt,date,status:verified?'verified':'unknown_do_not_retry'};
      await env.PMG_DATA.put(`concrete-pour-price:${updatedJob.id}`,JSON.stringify(receipt));
      await env.PMG_DATA.put(`agreed-pricing-day:${date}:pour:${updatedJob.id}`,JSON.stringify(receipt));
    }
  }
  return {
    ok: true,
    notes: updatedJob.trafficNotes || mergedNotes,
    quantity: quantityUpdate.changed ? numericQuantity : undefined,
    reference: customerUpdate.changed ? customerUpdate.reference : undefined,
    paymentStatus: paymentUpdate.paymentStatus || undefined,
    concreteType: concreteTypeUpdate.concreteType || existingConcreteType || undefined,
    quotedPrice: pricingUpdate.changed ? pricingUpdate.quotedPrice : undefined,
    pricingBasis: pricingUpdate.changed ? pricingUpdate.basis : undefined,
    pricingReviewRequired: !!pricingUpdate.reviewRequired,
    pricingReviewReason: pricingUpdate.reviewRequired ? pricingUpdate.reason : undefined,
  };
}

async function resolveHaultechJobGuidForCompletion(env, jobId, dateOrDates) {
  const input = cleanText(jobId, 120);
  if (!input) return { ok: false, error: 'bad_job_id' };
  const requestedDates = uniqueIsoDates(Array.isArray(dateOrDates) ? dateOrDates : [dateOrDates]);
  const primaryDate = requestedDates[0] || new Date().toISOString().slice(0, 10);
  const lookupDates = uniqueIsoDates([
    ...requestedDates,
    addIsoDays(primaryDate, -1),
    addIsoDays(primaryDate, 1),
    new Date().toISOString().slice(0, 10),
  ]);
  let lastError = '';
  for (const lookupDate of lookupDates) {
    const jobLookup = await fetchHaultechJobsByDate(env, lookupDate);
    if (!jobLookup.ok) {
      lastError = jobLookup.error || '';
      continue;
    }
    const job = findHaultechJobById(jobLookup.jobs, input);
    if (job) {
      const guid = cleanText(job.id || job._id, 120);
      if (guid) return { ok: true, guid, job };
    }
  }
  if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(input)) {
    return { ok: true, guid: input, fallback: true };
  }
  return {
    ok: false,
    error: `haultech_job_guid_not_found:${lookupDates.join(',')}${lastError ? ':' + lastError : ''}`,
  };
}

async function mergeDriverNotesIntoHaultechJob(env, jobId, dateOrDates, driverNotes) {
  return applyDriverCompletionUpdateToHaultechJob(env, jobId, dateOrDates, { driverNotes });
}

// Protected completion proof: the audit event is intent; only the worker can
// certify custody after checking all declared assets against that exact event.
function proofKinds(event) {
  if (event?.type !== 'proof_complete' || typeof event.eventId !== 'string' || !event.eventId
    || typeof event.jobId !== 'string' || !event.jobId || !/^\d{4}-\d{2}-\d{2}$/.test(String(event.date || ''))) return [];
  const flags = { photo: 'hasPhoto', signature: 'hasSignature', 'driver-signoff': 'hasDriverSignoff' };
  return Object.keys(flags).filter(kind => event.payload?.[flags[kind]] === true);
}

function protectedProofMatchesEvent(receipt, event) {
  const kinds = proofKinds(event);
  return !!(kinds.length && receipt?.version === 1 && receipt.protected === true
    && receipt.eventId === event.eventId && receipt.jobId === event.jobId && receipt.date === event.date
    && (!kinds.includes('driver-signoff') || (receipt.driverSignoff?.version === 1
      && receipt.driverSignoff.kind === 'driver-signoff' && receipt.driverSignoff.driver === event.driver
      && typeof event.driver === 'string' && !!event.driver.trim()
      && Number.isFinite(Date.parse(receipt.driverSignoff.signedAt))
      && JSON.stringify(receipt.driverSignoff) === JSON.stringify(event.payload?.driverSignoff)))
    && Array.isArray(receipt.assets) && receipt.assets.length === kinds.length
    && kinds.every(kind => receipt.assets.filter(asset => asset.kind === kind
      && asset.assetId === `proof-${event.eventId}-${kind}` && Number.isInteger(asset.bytes) && asset.bytes > 0
      && /^[a-f0-9]{64}$/.test(asset.sha256 || '')).length === 1));
}

async function proofBytesHash(bytes) {
  const hash = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(hash)].map(value => value.toString(16).padStart(2, '0')).join('');
}

function walkaroundRetentionCutoff() {
  const today = new Intl.DateTimeFormat('en-CA', {timeZone:'Europe/London'}).format(new Date());
  const day = new Date(today+'T12:00:00Z');
  day.setUTCDate(day.getUTCDate() - (day.getUTCDay() + 6) % 7 - 7);
  return day.toISOString().slice(0,10);
}

function validWalkaroundRetentionIdentity(row, cutoff) {
  return row && typeof row.date === 'string' && isValidIsoDate(row.date) && row.date < cutoff
    && /^[a-f0-9-]{36}$/.test(row.driverId || '')
    && /^[A-Z0-9]{1,12}$/.test(row.vehicle || '') && typeof row.trailer === 'string'
    && /^[A-Z0-9]{0,16}$/.test(row.trailer)
    && typeof row.startedAt === 'string' && Number.isFinite(Date.parse(row.startedAt));
}

async function walkaroundRetentionKey(row) {
  const identity = JSON.stringify([row.date,row.driverId,row.vehicle,row.trailer,row.startedAt]);
  return 'walkaround-office-receipt:' + await proofBytesHash(new TextEncoder().encode(identity));
}

async function handleWalkaroundRetention(env, body, publish) {
  const cutoff = walkaroundRetentionCutoff();
  if (!Array.isArray(body) || body.length > 30) return corsResponse(JSON.stringify({error:'invalid_retention_request'}),400);
  const receipts = [];
  for (const row of body) {
    if (!validWalkaroundRetentionIdentity(row, cutoff)) continue;
    const key = await walkaroundRetentionKey(row);
    if (!publish) {
      const receipt = safeJsonParse(await env.PMG_DATA.get(key));
      if (receipt) receipts.push(receipt);
      continue;
    }
    const expected = ['front_left','rear_left','rear_right','front_right'];
    if (row.trailer) expected.push('trailer_coupling');
    if (!/^wa-[A-Za-z0-9_-]{12,150}$/.test(row.recordId || '') || !row.photos
      || !/^[a-f0-9]{64}$/.test(row.checkSha256 || '') || Object.keys(row.photos).length !== expected.length
      || !expected.every(kind => /^[a-f0-9]{64}$/.test(row.photos[kind] || ''))) continue;
    const receipt = {date:row.date,driverId:row.driverId,vehicle:row.vehicle,trailer:row.trailer,
      startedAt:row.startedAt,recordId:row.recordId,photos:row.photos,checkSha256:row.checkSha256};
    const stored = safeJsonParse(await env.PMG_DATA.get(key));
    const same = stored && stored.recordId === receipt.recordId && stored.checkSha256 === receipt.checkSha256
      && expected.every(kind => receipt.photos[kind] === stored.photos?.[kind]);
    if (stored && !same) continue;
    if (!stored) await env.PMG_DATA.put(key, JSON.stringify(receipt));
    receipts.push(receipt);
  }
  return corsResponse(JSON.stringify({ok:true,cutoff,receipts}),200,{'Cache-Control':'no-store'});
}

async function deriveProtectedProofReceipt(env, metadata) {
  const event = safeJsonParse(await env.PMG_DATA.get(`ticket:trial-${metadata.eventId}`));
  const kinds = proofKinds(event);
  if (!kinds.length || metadata.jobId !== event.jobId || metadata.date !== event.date) throw new Error('proof_event_identity_mismatch');
  if (!Array.isArray(metadata.proofAssets) || metadata.proofAssets.length !== kinds.length) throw new Error('proof_assets_incomplete');
  const assets = [];
  for (const kind of kinds) {
    const matches = metadata.proofAssets.filter(asset => asset?.kind === kind && asset.assetId === `proof-${event.eventId}-${kind}`);
    if (matches.length !== 1) throw new Error('proof_asset_identity_mismatch');
    const assetId = matches[0].assetId;
    const body = await env.PMG_DATA.get(`photo:${assetId}`, { type: 'arrayBuffer' });
    if (!body || !body.byteLength) throw new Error('proof_asset_missing_or_empty');
    if (kind === 'driver-signoff') {
      const signoff = safeJsonParse(new TextDecoder().decode(body));
      const declared = event.payload?.driverSignoff;
      if (!signoff || signoff.version !== 1 || signoff.kind !== kind
        || signoff.eventId !== event.eventId || signoff.jobId !== event.jobId || signoff.date !== event.date
        || typeof event.driver !== 'string' || !event.driver.trim() || signoff.driver !== event.driver
        || !declared || declared.version !== 1 || declared.kind !== kind || signoff.driver !== declared.driver || signoff.signedAt !== declared.signedAt
        || !Number.isFinite(Date.parse(signoff.signedAt)) || typeof signoff.notes !== 'string'
        || signoff.notes !== declared.notes) throw new Error('driver_signoff_identity_mismatch');
    }
    assets.push({ kind, assetId, bytes: body.byteLength, sha256: await proofBytesHash(body) });
  }
  const receipt = { version: 1, protected: true, eventId: event.eventId, jobId: event.jobId, date: event.date,
    assets, ...(kinds.includes('driver-signoff') ? { driverSignoff: event.payload.driverSignoff } : {}), verifiedAt: new Date().toISOString() };
  const existing = safeJsonParse(await env.PMG_DATA.get(`protected-proof:${event.eventId}`));
  if (existing) {
    if (!protectedProofMatchesEvent(existing, event) || JSON.stringify(existing.assets) !== JSON.stringify(assets)) throw new Error('proof_receipt_conflict');
    return existing;
  }
  return receipt;
}

async function recoverWalkaroundReceipt(env, query) {
  const { date, driverId, vehicle, trailer, startedAt, photoKind, photoSha256 } = query || {};
  const slots = ['front_left', 'rear_left', 'rear_right', 'front_right'];
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)
    || date !== new Intl.DateTimeFormat('en-CA', {timeZone:'Europe/London'}).format(new Date())
    || typeof driverId !== 'string' || !/^[a-f0-9-]{36}$/.test(driverId)
    || typeof vehicle !== 'string' || !/^[A-Z0-9]{1,12}$/.test(vehicle)
    || typeof trailer !== 'string' || !/^[A-Z0-9]{0,16}$/.test(trailer)
    || typeof startedAt !== 'string' || !Number.isFinite(Date.parse(startedAt))
    || typeof photoSha256 !== 'string' || !/^[a-f0-9]{64}$/.test(photoSha256)) return null;
  if (trailer) slots.push('trailer_coupling');
  if (!slots.includes(photoKind)) return null;

  const matches = (await readDateTickets(env, date)).filter(record =>
    record?.type === 'driver_walkaround' && record.date === date && record.driverId === driverId
    && record.vehicle === vehicle && (record.trailer || '') === trailer && record.startedAt === startedAt);
  if (matches.length !== 1) return null;
  const record = matches[0];
  const checks = ['leaks','battery','tyres','body','plates','steering','brakes','air','lights','mirrors','cab','load','coupling','fit'];
  const completedAt = Date.parse(record.completedAt);
  if (record.syncState !== 'saved_to_worker' || record.photoEvidenceRequired !== true
    || !Number.isFinite(completedAt) || completedAt < Date.parse(startedAt) || completedAt > Date.now()
    || !Array.isArray(record.defects) || record.defects.length
    || !checks.every(check => record.checks?.[check] === 'yes' || (check === 'coupling' && !trailer && record.checks?.[check] === 'na'))) return null;
  if (record.signatureProvided === true) slots.push('signature');
  if (!Array.isArray(record.assets) || record.assets.length !== slots.length) return null;

  const assets = await Promise.all(slots.map(async kind => {
    const matches = record.assets.filter(asset => asset?.kind === kind
      && typeof asset.assetId === 'string' && asset.assetId.startsWith(`waasset-${kind}-`)
      && safePathParam(asset.assetId) === asset.assetId);
    if (matches.length !== 1) return false;
    const body = await env.PMG_DATA.get(`photo:${matches[0].assetId}`, {type:'arrayBuffer'});
    return !!body?.byteLength && (kind !== photoKind || await proofBytesHash(body) === photoSha256);
  }));
  if (!assets.every(Boolean)) return null;
  return { date, driverId, vehicle, trailer, startedAt, completedAt:record.completedAt,
    recordId:record.recordId, type:'driver_walkaround', syncState:'saved_to_worker' };
}

async function ticketsWithProtectedProof(env, requestedDate = '') {
  const tickets = requestedDate ? await readDateTickets(env, requestedDate) : await listStoredTickets(env);
  const cancelled = new Set(tickets.filter(event => ['job_cancelled', 'day_review_cancelled', 'job_postponed'].includes(event?.type))
    .map(event => `${event.date}:${event.jobId}`));
  return Promise.all(tickets.filter(event => !requestedDate || event?.date === requestedDate).map(async event => {
    if (event?.type !== 'proof_complete') return event;
    const receipt = event.eventId ? safeJsonParse(await env.PMG_DATA.get(`protected-proof:${event.eventId}`)) : null;
    // Never echo a client-supplied protectedProof flag as a server receipt.
    let protectedNow = !cancelled.has(`${event.date}:${event.jobId}`) && protectedProofMatchesEvent(receipt, event);
    if (protectedNow) {
      // Recheck actual bytes: KV has no compare-and-swap, and a stale receipt
      // must never certify an asset that disappeared or changed afterwards.
      for (const asset of receipt.assets) {
        const body = await env.PMG_DATA.get(`photo:${asset.assetId}`, { type: 'arrayBuffer' });
        if (!body || body.byteLength !== asset.bytes || await proofBytesHash(body) !== asset.sha256) { protectedNow = false; break; }
      }
    }
    return { ...event, protectedProof: protectedNow ? receipt : null };
  }));
}

async function saveDriverTrip(env, body, storage) {
  const built = await buildDriverAddedHaultechPayload(env, body);
  if (built.error) {
    return corsResponse(JSON.stringify({ error: built.error, message: built.message || built.error }), built.status || 400);
  }

  const existingLookup = await fetchHaultechJobsByDate(env, built.date);
  if (!existingLookup.ok || !existingLookup.completeDay) {
    return corsResponse(JSON.stringify({
      error: 'haultech_lookup_incomplete',
      message: 'The full HaulTech job list could not be checked. This trip is retained on the phone for retry.',
    }), 503);
  }

  const existing = existingLookup.jobs;
  const jobGuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  const tripHash = await proofBytesHash(new TextEncoder().encode(driverTripIdentity(built.payload)));
  const requestedSignature = driverAddSignatureFromPayload(built.payload);
  const identity = built.movementId ? ['movement', built.movementId] : ['legacy', tripHash, requestedSignature];
  const receiptKey = 'creation:' + await proofBytesHash(new TextEncoder().encode(JSON.stringify(identity)));
  const receipts = await storage.list({ prefix: 'creation:' });
  const prior = receipts.get(receiptKey);
  const pending = () => corsResponse(JSON.stringify({
    error: 'driver_create_unconfirmed',
    message: 'HaulTech has not confirmed this saved trip yet. Keep the existing entry for retry or office review.',
  }), 503);

  const movementCopies = built.movementId ? existing.filter(job => driverMovementIdFromJob(job) === built.movementId) : [];
  if (movementCopies.some(job => job.active === false || job.cancelled)) {
    return corsResponse(JSON.stringify({error:'driver_movement_closed',message:'This saved trip was closed in HaulTech. The office can review the retained copy.'}),409);
  }
  if (movementCopies.length > 1) return corsResponse(JSON.stringify({error:'duplicate_driver_movement_review',message:'This movement already has multiple HaulTech copies; office reconciliation required. No additional job created.'}),409);
  const legacyMatches = job => matchingDriverTrip(built.payload, job) && driverAddSignatureFromJob(job) === requestedSignature;
  const ownMatches = built.movementId ? movementCopies : existing.filter(legacyMatches);
  if (ownMatches.length > 1) return pending();
  const exactExisting = ownMatches[0];
  if (prior && (!exactExisting || (prior.guid && prior.guid !== exactExisting.id))) return pending();
  if (exactExisting?.cancelled || exactExisting?.active === false) {
    return corsResponse(JSON.stringify({ error: 'driver_movement_closed', message: 'This trip is closed in HaulTech.' }), 409);
  }
  if (exactExisting) {
    if (!jobGuid.test(exactExisting.id)) return pending();
    if (prior && !prior.guid) await storage.put(receiptKey, { ...prior, guid: exactExisting.id });
    if (!driverAddedInvoicePriceMatches(exactExisting, built.payload)) {
      return corsResponse(JSON.stringify({
        error: 'haultech_driver_price_readback_failed',
        message: 'Existing driver row does not match the app invoice-price fields; office review required',
        jobId: exactExisting.id,
      }), 502);
    }
    const loadAssignment = await attachDriverAddedJobToExistingLoad(
      env,
      built.date,
      exactExisting,
      existing,
      built.payload
    );
    if (!loadAssignment.ok) {
      return corsResponse(JSON.stringify({
        error: loadAssignment.error || 'driver_load_attach_failed',
        message: 'Existing driver row was found but its Haultech load assignment could not be proved',
        jobId: exactExisting.id,
      }), 502);
    }
    return corsResponse(JSON.stringify({
      ok: true,
      alreadyPresent: true,
      exact: true,
      ref: built.ref,
      jobId: exactExisting.id,
      loadAttached: !!loadAssignment.attached,
      loadPending: !!loadAssignment.pending,
      deliveryLoadId: loadAssignment.loadGuid || '',
      deliveryLoadNumber: loadAssignment.loadNumber || 0,
      message: 'Exact driver row already exists in Haultech',
    }));
  }

  // A previous attempt can be missing from today's list after a crash or
  // loss of the supplier response. Do not write another matching trip while
  // that attempt is unaccounted for, even if a second trip was confirmed.
  if ([...receipts.values()].some(receipt => receipt.tripHash === tripHash &&
      !existing.some(job => receipt.guid ? job.id === receipt.guid
        : receipt.movementId && driverMovementIdFromJob(job) === receipt.movementId))) return pending();

  const similar = existing.filter(job => job.active !== false && !job.cancelled && matchingDriverTrip(built.payload, job));
  if (similar.length && body.confirmedSeparateTrip !== true) {
    const jobNumbers = similar.map(job => String(job.jobId || '')).filter(id => /^\d+$/.test(id));
    return corsResponse(JSON.stringify({
      error:'driver_trip_already_recorded',
      message:'A trip with the same load details already exists today.',
      jobNumbers,
    }),409);
  }

  const referenceCollision = existing.some(job => jobCustomerReference(job) === built.ref);

  const receipt = { movementId: built.movementId, tripHash };
  // Commit the intent before calling HaulTech. A lost reply or Worker restart
  // leaves the intent recoverable without repeating an uncertain create.
  await storage.put(receiptKey, receipt);
  let upsertPayload;
  try {
    const response = await htFetch(env, '/api/Job/UpsertJob?formId=', {
      method: 'POST',
      body: JSON.stringify(built.payload),
      timeoutMs: 15000,
    });
    if (!response.ok) return pending();
    upsertPayload = safeJsonParse(await response.text(), {}) || {};
  } catch {
    return pending();
  }
  const readback = await fetchHaultechJobsByDate(env, built.date);
  if (!readback.ok || !readback.completeDay) return pending();
  const candidates = readback.jobs.filter(job => built.movementId
    ? driverMovementIdFromJob(job) === built.movementId : legacyMatches(job));
  if (candidates.length !== 1) return pending();
  const persisted = candidates[0];
  if (!jobGuid.test(persisted.id) || persisted.cancelled || persisted.active === false) return pending();
  if (jobGuid.test(upsertPayload.id) && upsertPayload.id.toLowerCase() !== persisted.id.toLowerCase()) return pending();
  await storage.put(receiptKey, { ...receipt, guid: persisted.id });
  if (!driverAddedInvoicePriceMatches(persisted, built.payload)) {
    return corsResponse(JSON.stringify({
      error: 'haultech_driver_price_readback_failed',
      message: 'The saved job needs an office invoice-price check.',
      jobId: persisted.id,
    }), 502);
  }
  const loadAssignment = await attachDriverAddedJobToExistingLoad(
    env,
    built.date,
    persisted,
    readback.jobs,
    built.payload
  );
  if (!loadAssignment.ok) {
    return corsResponse(JSON.stringify({
      error: loadAssignment.error || 'driver_load_attach_failed',
      message: 'Driver row was saved but its Haultech load assignment could not be proved; retry queued',
      jobId: persisted.id,
    }), 502);
  }
  return corsResponse(JSON.stringify({
    ok: true,
    alreadyPresent: false,
    referenceCollision,
    ref: built.ref,
    customerName: built.customerName,
    a1Fallback: !!built.useA1Fallback,
    a1PaymentStatus: built.a1PaymentStatus || '',
    jobId: persisted.id,
    loadAttached: !!loadAssignment.attached,
    loadPending: !!loadAssignment.pending,
    deliveryLoadId: loadAssignment.loadGuid || '',
    deliveryLoadNumber: loadAssignment.loadNumber || 0,
    haultech: upsertPayload,
  }));
}

async function handleDriverRequest(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    // CORS preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    // Public, read-only liveness/compatibility check. It exposes no tokens,
    // customer data or KV contents and lets monitoring detect split releases.
    if (path === '/health' && request.method === 'GET') {
      return corsResponse(JSON.stringify({
        ok: true,
        service: 'pmg-driver-sync',
        workerBuildId: WORKER_BUILD_ID,
        batchHandoffRevision: '20261104-r1',
        runtimePatchId: WORKER_RUNTIME_PATCH_ID,
        diarySnapshotVersion: '20261022-driver-saved-plan',
        pricingPolicyVersion: AGREED_COMPLETION_POLICY.version,
        driverApiContract: DRIVER_API_CONTRACT,
      }), 200, { 'Cache-Control': 'no-store' });
    }

    // GET /customers-public?pin=2312 — customer names for the PMG yard ticket picker.
    if (path === '/customers-public' && request.method === 'GET') {
      if (url.searchParams.get('pin') !== YARD_CUSTOMERS_PIN) return unauthorized();
      const val = await env.PMG_DATA.get(HAULTECH_CUSTOMERS_KEY);
      return corsResponse(val ?? '[]');
    }

    // Auth check for everything else
    const key = request.headers.get('X-PMG-Key');
    if (key !== API_KEY) {
      return unauthorized();
    }
    const isAuth = true;
    if (env.PMG_APP_STORE_READ_ONLY === 'true' && !['GET','HEAD'].includes(request.method)) return corsResponse(JSON.stringify({ error: 'maintenance_read_only_retry_original' }), 503);
    // All Plant document mutations/readers share one atomic coordinator.
    if (path.startsWith('/plant/') && !env.__PMG_STORE) {
      if (!env.PMG_APP_STORE) return corsResponse(JSON.stringify({ error: 'transactional_storage_unavailable' }), 503);
      const response = await env.PMG_APP_STORE.get(env.PMG_APP_STORE.idFromName('plant:v1')).fetch(request);
      return withStoreCors(response);
    }


    // Geoapify stays server-side: the browser never receives the API key.
    // Search is UK-only, bounded, and falls back cleanly if the free service
    // is unavailable.
    if (path === '/address/autocomplete' && request.method === 'POST') {
      const body = safeJsonParse(await request.text(), {}) || {};
      const input = cleanText(body.input, 120);
      if (input.length < 3) return corsResponse(JSON.stringify({ suggestions: [] }));
      const result = await geoapifyRequest(env, input);
      if (!result.ok) return corsResponse(JSON.stringify({ error: result.error }), result.status);
      const suggestions = safeArray(result.payload?.results).slice(0, 6).map(place => {
        const address = structuredAddressFromGeoapifyPlace(place);
        return {
          placeId: address.placeId,
          text: address.formattedAddress,
          mainText: address.line1,
          secondaryText: [address.line2, address.line3, address.line4, address.postcode].filter(Boolean).join(', '),
          address,
        };
      }).filter(item => item.text && item.address.postcode);
      return corsResponse(JSON.stringify({ suggestions }), 200, { 'Cache-Control': 'private, max-age=30' });
    }

    // ══════════════════════════════════════════════════════════════════════════
    // HAULTECH PROXY ENDPOINTS — /ht/*
    // ══════════════════════════════════════════════════════════════════════════

    // POST /haultech-refresh — force token refresh
    if (path === '/haultech-refresh' && request.method === 'POST') {
      if (!hasAdminKey(request, env)) {
        return corsResponse(JSON.stringify({ error: 'admin_key_required' }), 403);
      }
      const newToken = await refreshHaultechToken(env);
      await recordHaultechRefreshHealth(env, {
        ok: Boolean(newToken),
        refreshed: Boolean(newToken),
        source: 'manual-api',
        error: newToken ? '' : 'refresh_failed',
      });
      if (newToken) return corsResponse(JSON.stringify({ ok: true, refreshed: true }));
      return corsResponse(JSON.stringify({ error: 'refresh_failed' }), 500);
    }

    // Independent official schedule; never an authority for completion or pricing writes.
    const diaryMatch = path.match(/^\/driver-diary\/(\d{4}-\d{2}-\d{2})$/);
    if (diaryMatch && request.method === 'GET') {
      const date = diaryMatch[1];
      if (!isValidIsoDate(date) || new Date(date+'T12:00:00Z').toISOString().slice(0,10) !== date) return corsResponse(JSON.stringify({error:'bad_date'}),400);
      if (!env.PMG_APP_STORE) return corsResponse(JSON.stringify({error:'schedule_storage_unavailable'}),503);
      const stub = env.PMG_APP_STORE.get(env.PMG_APP_STORE.idFromName('diary:'+date));
      const result = await stub.fetch(new Request('https://store/__diary_snapshot/'+date, {method: env.PMG_APP_STORE_READ_ONLY === 'true' || url.searchParams.get('stored') === 'true' ? 'GET' : 'POST'}));
      const data = await result.json();
      if (data.complete) {
        const rows = data.state === 'live' ? showLinkedBatchSources(data.jobs) : data.jobs;
        data.jobs = await mergeJobStatusOverrides(env, date, visibleHaultechJobsForDate(rows,date));
      }
      return corsResponse(JSON.stringify(data),200,{'Cache-Control':'no-store'});
    }

    // GET /ht/jobs?date=YYYY-MM-DD — fetch live jobs from Haultech
    // Add raw=true to bypass local status overlays for diary writeback checks.
    if (path === '/ht/jobs' && request.method === 'GET') {
      const date = url.searchParams.get('date');
      if (!date) return corsResponse(JSON.stringify({ error: 'date required' }), 400);
      if (!isValidIsoDate(date)) return corsResponse(JSON.stringify({ error: 'bad_date' }), 400);
      const raw = url.searchParams.get('raw') === 'true' || url.searchParams.get('merge') === 'false';
      const resp = await htFetch(env, queryPath('/api/Display/GetJobsByDatePaginated', {
        selectFromDate: date,
        selectToDate: date,
        take: '200',
      }));
      if (!resp.ok) return resp;
      const text = await resp.text();
      let payload;
      try {
        payload = JSON.parse(text);
      } catch {
        return corsResponse(text, resp.status);
      }
      if (raw) return corsResponse(JSON.stringify(payload), resp.status);
      const jobs = Array.isArray(payload) ? payload : (payload.items || payload.data || []);
      // Haultech occasionally rewrites collectionDate to today on old completed
      // deliveries while leaving the collection leg empty. Those rows are not
      // today's work and must never be sent to any driver route. Raw reads stay
      // untouched for office proof and completion verification.
      const visibleJobs = visibleHaultechJobsForDate(jobs, date);
      const merged = await mergeJobStatusOverrides(env, date, visibleJobs);
      if (Array.isArray(payload)) return corsResponse(JSON.stringify(merged), resp.status);
      if (Array.isArray(payload.items)) return corsResponse(JSON.stringify({ ...payload, items: merged }), resp.status);
      if (Array.isArray(payload.data)) return corsResponse(JSON.stringify({ ...payload, data: merged }), resp.status);
      return corsResponse(JSON.stringify(payload), resp.status);
    }

    // PATCH /ht/receive/{consignmentId} — disabled: Start/In Transit is local only.
    const receiveMatch = path.match(/^\/ht\/receive\/([^/]+)$/);
    if (receiveMatch && request.method === 'PATCH') {
      return corsResponse(JSON.stringify({ error: 'start_is_local_only' }), 410);
    }

    // PATCH /ht/note/{jobId} — merge a driver-entered note into Haultech Traffic Notes.
    const noteMatch = path.match(/^\/ht\/note\/([^/]+)$/);
    if (noteMatch && request.method === 'PATCH') {
      const jobId = safePathParam(noteMatch[1]);
      if (!jobId) return corsResponse(JSON.stringify({ error: 'bad_job_id' }), 400);
      const body = safeJsonParse(await request.text(), {}) || {};
      const driverNotes = cleanText(body.driverNotes || body.notes, 1200);
      if (!driverNotes) return corsResponse(JSON.stringify({ ok: true, skipped: true }));
      const requestedDates = uniqueIsoDates(Array.isArray(body.lookupDates) ? body.lookupDates : []);
      const noteDate = maybeIsoDate(body.date) || requestedDates[0] || new Date().toISOString().slice(0, 10);
      const noteResult = await mergeDriverNotesIntoHaultechJob(
        env,
        jobId,
        [noteDate, ...requestedDates].filter(Boolean),
        driverNotes
      );
      if (!noteResult.ok) {
        return corsResponse(JSON.stringify({
          error: 'driver_note_write_failed',
          message: noteResult.error || 'Could not write driver note to Haultech',
        }), 502);
      }
      return corsResponse(JSON.stringify({ ok: true, notes: noteResult.notes || '', unchanged: !!noteResult.unchanged }));
    }

    // PATCH /ht/yard-payment — set Paid / Not paid on exact Yard-ticket Haultech rows.
    if (path === '/ht/yard-payment' && request.method === 'PATCH') {
      if (!hasAdminKey(request, env)) {
        return corsResponse(JSON.stringify({ error: 'admin_key_required' }), 403);
      }
      const body = safeJsonParse(await request.text(), {}) || {};
      const result = await updateYardTicketPaymentInHaultech(env, body);
      if (!result.ok) {
        const status = result.error === 'yard_ticket_haultech_match_not_found' ? 404 : 502;
        return corsResponse(JSON.stringify(result), status);
      }
      return corsResponse(JSON.stringify(result));
    }

    if (path === '/ht/agreed-pricing' && request.method === 'POST') {
      if (!hasAdminKey(request, env)) return corsResponse(JSON.stringify({error:'admin_key_required'}),403);
      const body=safeJsonParse(await request.text(),{});
      return corsResponse(JSON.stringify(await runAgreedPricingSweep(env,body.date?{date:body.date}:{})));
    }
    if (path === '/ht/agreed-pricing/results' && request.method === 'GET') {
      if (!hasAdminKey(request, env)) return corsResponse(JSON.stringify({error:'admin_key_required'}),403);
      const date=maybeIsoDate(url.searchParams.get('date')) || new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/London',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
      return corsResponse(JSON.stringify(await agreedDailyResults(env,date)));
    }
    const evidenceMatch=path.match(/^\/ht\/pricing-evidence\/([^/]+)$/);
    if(evidenceMatch && request.method==='POST') {
      if(!hasAdminKey(request,env)) return corsResponse(JSON.stringify({error:'admin_key_required'}),403);
      const body=safeJsonParse(await request.text(),{}),date=maybeIsoDate(body.date);
      if(!date || !body.source || !body.facts) return corsResponse(JSON.stringify({error:'source_date_facts_required'}),422);
      const lookup=await fetchHaultechJobsByDate(env,date);if(!lookup.ok || lookup.jobs.length>=200)return corsResponse(JSON.stringify({error:'coverage_incomplete'}),503);
      const job=lookup.jobs.find(j=>j.id===safePathParam(evidenceMatch[1]));
      if(!job || jobHasExistingPrice(job))return corsResponse(JSON.stringify({error:'missing_or_already_priced'}),409);
      if(body.facts.customerId!==jobCustomerId(job)||body.facts.quantity!==jobQuantity(job)||body.facts.jobDate!==date)return corsResponse(JSON.stringify({error:'fact_identity_mismatch'}),422);
      await env.PMG_DATA.put(`agreed-pricing-evidence:${job.id}`,JSON.stringify({policyVersion:AGREED_COMPLETION_POLICY.version,source:body.source,facts:body.facts,reviewed:true,snapshot:agreedJobSnapshot(job,jobQuantity(job))}));
      return corsResponse(JSON.stringify({ok:true,status:'evidence_registered_not_priced',jobId:job.id}));
    }

    // POST /ht/reprice/{jobId} — safely re-run automatic pricing without changing job status.
    const repriceMatch = path.match(/^\/ht\/reprice\/([^/]+)$/);
    if (repriceMatch && request.method === 'POST') {
      if (!hasAdminKey(request, env)) {
        return corsResponse(JSON.stringify({ error: 'admin_key_required' }), 403);
      }
      const jobId = safePathParam(repriceMatch[1]);
      if (!jobId) return corsResponse(JSON.stringify({ error: 'bad_job_id' }), 400);
      const body = safeJsonParse(await request.text(), {}) || {};
      const date = maybeIsoDate(body.date);
      if (!date) return corsResponse(JSON.stringify({ error: 'bad_date' }), 400);
      const result = await repriceHaultechJob(env, jobId, date, body.quantity);
      return corsResponse(JSON.stringify(result), result.ok ? 200 : (result.status || 502));
    }

    // PATCH /ht/payment/{jobId} — set Paid / Not paid on a driver-added job.
    // Haultech is updated first; the driver-app KV copy follows only after that succeeds.
    const paymentMatch = path.match(/^\/ht\/payment\/([^/]+)$/);
    if (paymentMatch && request.method === 'PATCH') {
      const jobId = safePathParam(paymentMatch[1]);
      if (!jobId) return corsResponse(JSON.stringify({ error: 'bad_job_id' }), 400);
      const body = safeJsonParse(await request.text(), {}) || {};
      const paymentStatus = normaliseA1PaymentStatus(body);
      if (!paymentStatus) return corsResponse(JSON.stringify({ error: 'bad_payment_status' }), 400);
      const requestedDates = uniqueIsoDates(Array.isArray(body.lookupDates) ? body.lookupDates : []);
      const paymentDate = maybeIsoDate(body.date) || requestedDates[0] || new Date().toISOString().slice(0, 10);
      const paymentResult = await applyDriverCompletionUpdateToHaultechJob(
        env,
        jobId,
        [paymentDate, ...requestedDates].filter(Boolean),
        { paymentStatus }
      );
      if (!paymentResult.ok) {
        const status = paymentResult.error === 'payment_update_not_driver_added' ? 403 : 502;
        return corsResponse(JSON.stringify({
          error: paymentResult.error || 'driver_payment_write_failed',
          message: paymentResult.error === 'payment_update_not_driver_added'
            ? 'Payment can only be changed on rows added through the driver app'
            : 'Could not update payment in Haultech',
        }), status);
      }
      const stored = await updateStoredDriverJobPaymentStatus(env, paymentDate, jobId, paymentStatus);
      return corsResponse(JSON.stringify({
        ok: true,
        paymentStatus,
        unchanged: !!paymentResult.unchanged,
        storedUpdated: !!stored.updated,
        storedError: stored.error || null,
      }));
    }

    // PATCH /ht/complete/{jobId} — QuickCompleteJob (Complete)
    const completeMatch = path.match(/^\/ht\/complete\/([^/]+)$/);
    if (completeMatch && request.method === 'PATCH') {
      const jobId = safePathParam(completeMatch[1]);
      if (!jobId) return corsResponse(JSON.stringify({ error: 'bad_job_id' }), 400);
      const body = safeJsonParse(await request.text(), {}) || {};
      const driverNotes = cleanText(body.driverNotes || body.notes, 1200);
      const driverQuantity = Number(body.quantity || body.weight || 0) || 0;
      const consigneeName = cleanText(body.consigneeName || body.customerName || body.customer, 120);
      const originalReference = cleanText(body.originalReference || body.reference || body.customerReference, 120);
      const concreteType = normaliseConcreteType(body.concreteType || body.concrete_type);
      const requestedDates = uniqueIsoDates(Array.isArray(body.lookupDates) ? body.lookupDates : []);
      const noteDate = maybeIsoDate(body.date) || requestedDates[0] || new Date().toISOString().slice(0, 10);
      // A stale phone/retry must not rewrite quantities, prices or notes on a
      // completed job. Corrections use the existing explicit office routes.
      const existing = await resolveHaultechJobGuidForCompletion(env, jobId, [noteDate, ...requestedDates]);
      if (!existing.ok || !existing.job) {
        return corsResponse(JSON.stringify({error:'completion_identity_unverified', message:'Could not verify the exact job; no completion was written'}), 409);
      }
      const status = String(existing.job.deliveryStatus || '').toLowerCase();
      if (['completed', 'complete', 'delivered'].includes(status)) {
        return corsResponse(JSON.stringify({ok:true, alreadyCompleted:true}), 200);
      }
      const noteResult = await applyDriverCompletionUpdateToHaultechJob(
        env,
        jobId,
        [noteDate, ...requestedDates].filter(Boolean),
        { driverNotes, quantity: driverQuantity, consigneeName, originalReference, concreteType, pourMinutes: body.pourMinutes }
      );
      if (!noteResult.ok) {
        if (noteResult.error === 'batch_source_mismatch') return corsResponse(JSON.stringify({error:noteResult.error, message:noteResult.message}), 409);
        const typeRequired = noteResult.error === 'concrete_type_required';
        return corsResponse(JSON.stringify({
          error: typeRequired ? 'concrete_type_required' : 'driver_update_failed',
          message: noteResult.message || noteResult.error || 'Could not write driver update before completing job',
        }), typeRequired ? 422 : 502);
      }
      const guidResult = await resolveHaultechJobGuidForCompletion(
        env,
        jobId,
        [noteDate, ...requestedDates].filter(Boolean)
      );
      if (!guidResult.ok) {
        return corsResponse(JSON.stringify({
          error: 'haultech_job_guid_not_found',
          message: guidResult.error || 'Could not resolve Haultech job GUID before completing job',
        }), 502);
      }
      const completeResponse=await htFetch(env, queryPath('/api/Job/QuickCompleteJob', { id: guidResult.guid }), { method: 'PATCH' });
      if(!completeResponse.ok) return completeResponse;
      return corsResponse(JSON.stringify({ok:true,pricingReviewRequired:!!noteResult.pricingReviewRequired,pricingReviewReason:noteResult.pricingReviewReason||null}),200);
    }

    // All clients saving on the same date share one durable creation queue.
    if (path === '/ht/driver-add' && request.method === 'POST') {
      if (!env.PMG_APP_STORE) return corsResponse(JSON.stringify({ error: 'transactional_storage_unavailable' }), 503);
      const body = safeJsonParse(await request.text(), {}) || {};
      const date = maybeIsoDate(body.date) || new Date().toISOString().slice(0, 10);
      const stub = env.PMG_APP_STORE.get(env.PMG_APP_STORE.idFromName('driver-add:' + date));
      return withStoreCors(await stub.fetch(new Request('https://store/__driver_add/' + date, {
        method: 'POST',
        body: JSON.stringify({ ...body, date }),
      })));
    }

    // POST /ht/upsert — UpsertJob (Add new job to Haultech)
    if (path === '/ht/upsert' && request.method === 'POST') {
      if (!hasAdminKey(request, env)) {
        return corsResponse(JSON.stringify({ error: 'admin_key_required' }), 403);
      }
      const body = await request.text();
      const checked = validateRawUpsertBody(body);
      if (checked.error) {
        return corsResponse(JSON.stringify({ error: checked.error, ...(checked.field ? { field: checked.field } : {}) }), checked.status);
      }
      const upsertBody = JSON.stringify(normaliseDriverAddedUpsertPayload(checked.payload));
      return htFetch(env, '/api/Job/UpsertJob?formId=', { method: 'POST', body: upsertBody });
    }

    // POST /ht/mpod/{consignmentId} — MakeImageMpod (upload POD photo)
    const mpodMatch = path.match(/^\/ht\/mpod\/([^/]+)$/);
    if (mpodMatch && request.method === 'POST') {
      const trackerId = safePathParam(mpodMatch[1]);
      if (!trackerId) return corsResponse(JSON.stringify({ error: 'bad_tracker_id' }), 400);
      const auth = await getHaultechAuth(env);
      if (!auth) return corsResponse(JSON.stringify({ error: 'no_haultech_auth' }), 401);
      if (auth === false) return corsResponse(JSON.stringify({ error: 'bad_auth_data' }), 500);
      // Forward raw body (image data) to Haultech
      const body = await request.arrayBuffer();
      const ct = request.headers.get('Content-Type') || 'image/jpeg';
      const mpodUrl = `${HT_BASE}${queryPath('/api/Job/MakeImageMpod', { trackerId })}`;
      const mpodHeaders = {
        'Authorization': `Bearer ${auth.token}`,
        'oauthTmsId': auth.tmsId || DEFAULT_TMS,
        'Content-Type': ct,
      };
      let resp = await fetch(mpodUrl, {
        method: 'POST',
        headers: mpodHeaders,
        body,
      });
      if (resp.status === 401 && auth.refreshToken) {
        const newToken = await refreshHaultechToken(env);
        if (newToken) {
          resp = await fetch(mpodUrl, {
            method: 'POST',
            headers: { ...mpodHeaders, 'Authorization': `Bearer ${newToken}` },
            body,
          });
        }
      }
      const data = await resp.text();
      return corsResponse(data, resp.status);
    }

    // GET /ht/signatures/{consignmentId} — GetSignatureImages
    const sigMatch = path.match(/^\/ht\/signatures\/([^/]+)$/);
    if (sigMatch && request.method === 'GET') {
      const consignmentId = safePathParam(sigMatch[1]);
      if (!consignmentId) return corsResponse(JSON.stringify({ error: 'bad_consignment_id' }), 400);
      return htFetch(env, queryPath('/api/Job/GetSignatureImages', { consignmentId }));
    }

    // ══════════════════════════════════════════════════════════════════════════
    // AUTH MANAGEMENT
    // ══════════════════════════════════════════════════════════════════════════

    // PUT /haultech-auth — store Haultech auth token
    if (path === '/haultech-auth' && request.method === 'PUT') {
      if (!hasAdminKey(request, env)) {
        return corsResponse(JSON.stringify({ error: 'admin_key_required' }), 403);
      }
      const body = await request.text();
      await env.PMG_DATA.put('haultech-auth', body);
      const auth = safeJsonParse(body);
      setHaultechAuthCache(auth && typeof auth === 'object' ? auth : null);
      return corsResponse(JSON.stringify({ ok: true }));
    }

    // GET /haultech-auth-admin — return FULL auth including refresh token (for token-refresh script)
    if (path === '/haultech-auth-admin' && request.method === 'GET') {
      if (!hasAdminKey(request, env)) {
        return corsResponse(JSON.stringify({ error: 'admin_key_required' }), 403);
      }
      const val = await env.PMG_DATA.get('haultech-auth');
      if (!val) return corsResponse(JSON.stringify({ error: 'no_auth' }), 404);
      return corsResponse(val);
    }

    // GET /haultech-auth-status — token metadata only, no secrets.
    if (path === '/haultech-auth-status' && request.method === 'GET') {
      if (!isAuth) return unauthorized();
      const auth = await getHaultechAuth(env, { force: true });
      return corsResponse(JSON.stringify(authDiagnostics(auth)));
    }

    // GET /haultech-refresh-status — cloud scheduled refresh health, no secrets.
    if (path === '/haultech-refresh-status' && request.method === 'GET') {
      if (!isAuth) return unauthorized();
      const val = await env.PMG_DATA.get(HAULTECH_REFRESH_HEALTH_KEY);
      if (!val) return corsResponse(JSON.stringify({ ok: false, error: 'no_refresh_status' }), 404);
      return corsResponse(val);
    }

    // ══════════════════════════════════════════════════════════════════════════
    // CUSTOMERS
    // ══════════════════════════════════════════════════════════════════════════

    // GET /customers — return customer list from KV
    if (path === '/customers' && request.method === 'GET') {
      const val = await env.PMG_DATA.get(HAULTECH_CUSTOMERS_KEY);
      return corsResponse(val ?? '[]');
    }

    // PUT /customers — store customer list in KV
    if (path === '/customers' && request.method === 'PUT') {
      if (!hasAdminKey(request, env)) {
        return corsResponse(JSON.stringify({ error: 'admin_key_required' }), 403);
      }
      const body = await request.text();
      await env.PMG_DATA.put(HAULTECH_CUSTOMERS_KEY, body);
      return corsResponse(JSON.stringify({ ok: true }));
    }

    // POST /customers/refresh — pull customer list from live Haultech into KV
    if (path === '/customers/refresh' && request.method === 'POST') {
      if (!hasAdminKey(request, env)) {
        return corsResponse(JSON.stringify({ error: 'admin_key_required' }), 403);
      }
      const status = await refreshHaultechCustomers(env, { cron: 'manual-api' });
      return corsResponse(JSON.stringify(status));
    }

    // GET /customers/refresh-status — last Haultech customer refresh health
    if (path === '/customers/refresh-status' && request.method === 'GET') {
      const val = await env.PMG_DATA.get(HAULTECH_CUSTOMERS_HEALTH_KEY);
      if (!val) return corsResponse(JSON.stringify({ ok: false, error: 'no_customer_refresh_status' }), 404);
      return corsResponse(val);
    }

    // ══════════════════════════════════════════════════════════════════════════
    // PLANT INFORMATION HUB
    // ══════════════════════════════════════════════════════════════════════════

    // GET /plant/push-config — public browser push setup for Tony's phone.
    if (path === '/plant/push-config' && request.method === 'GET') {
      return corsResponse(JSON.stringify({
        schema: 'pmg-plant-push-config-v1',
        publicKey: PLANT_PUSH_PUBLIC_KEY,
        enabled: Boolean(PLANT_PUSH_PUBLIC_KEY),
      }));
    }

    // GET /plant/push-status — current service alert/push state for build checks.
    if (path === '/plant/push-status' && request.method === 'GET') {
      const state = await loadPlantData(env);
      const subscriptions = safeObject(await getKvJson(env, PLANT_PUSH_SUBSCRIPTIONS_KEY, {}));
      const lastRun = await getKvJson(env, PLANT_PUSH_LAST_RUN_KEY, {});
      return corsResponse(JSON.stringify({
        schema: 'pmg-plant-push-status-v1',
        enabled: Boolean(PLANT_PUSH_PUBLIC_KEY && cleanText(env.WEB_PUSH_PRIVATE_KEY, 120)),
        subscriptionCount: Object.values(subscriptions).filter(subscription => subscription?.enabled).length,
        currentAlerts: plantPushAlertsFromState(state),
        lastRun,
      }));
    }

    // POST /plant/push-subscriptions — save this phone/browser for service alerts.
    if (path === '/plant/push-subscriptions' && request.method === 'POST') {
      const body = safeJsonParse(await request.text());
      const subscription = normalisePushSubscription(body);
      if (!subscription) return corsResponse(JSON.stringify({ error: 'bad_push_subscription' }), 400);
      const id = await sha256Base64Url(subscription.endpoint);
      const subscriptions = safeObject(await getKvJson(env, PLANT_PUSH_SUBSCRIPTIONS_KEY, {}));
      subscriptions[id] = {
        ...(subscriptions[id] || {}),
        ...subscription,
        id,
        updatedAt: new Date().toISOString(),
      };
      await putKvJson(env, PLANT_PUSH_SUBSCRIPTIONS_KEY, subscriptions);
      return corsResponse(JSON.stringify({ ok: true, id, enabled: true }));
    }

    // DELETE /plant/push-subscriptions — disable notifications for this browser.
    if (path === '/plant/push-subscriptions' && request.method === 'DELETE') {
      const body = safeJsonParse(await request.text());
      const endpoint = cleanText(body?.endpoint, 2000);
      if (!endpoint) return corsResponse(JSON.stringify({ error: 'endpoint_required' }), 400);
      const id = await sha256Base64Url(endpoint);
      const subscriptions = safeObject(await getKvJson(env, PLANT_PUSH_SUBSCRIPTIONS_KEY, {}));
      if (subscriptions[id]) subscriptions[id] = { ...subscriptions[id], enabled: false, updatedAt: new Date().toISOString() };
      await putKvJson(env, PLANT_PUSH_SUBSCRIPTIONS_KEY, subscriptions);
      return corsResponse(JSON.stringify({ ok: true, id, enabled: false }));
    }

    // PUT /plant/import-snapshot — weekly Katie workbook import feed.
    if (path === '/plant/import-snapshot' && request.method === 'PUT') {
      const body = safeJsonParse(await request.text());
      if (!body || typeof body !== 'object') return corsResponse(JSON.stringify({ error: 'bad_json' }), 400);
      if (body.schema !== 'pmg-plant-snapshot-v1') return corsResponse(JSON.stringify({ error: 'bad_plant_snapshot_schema' }), 400);
      if (!Array.isArray(body.assets)) return corsResponse(JSON.stringify({ error: 'assets_required' }), 400);
      if (body.plantOnlyRules?.ignoredSheets) return corsResponse(JSON.stringify({ error: 'ignored_sheet_names_must_not_be_stored' }), 400);
      const importedAt = new Date().toISOString();
      const snapshot = { ...body, importedAt, importedBy: 'plant_import.py' };
      await putKvJson(env, PLANT_SNAPSHOT_KEY, snapshot);
      return corsResponse(JSON.stringify({ ok: true, importedAt, stats: snapshot.stats || {} }));
    }

    // GET /plant/import-snapshot — current raw import state for build/admin checks.
    if (path === '/plant/import-snapshot' && request.method === 'GET') {
      const snapshot = await getKvJson(env, PLANT_SNAPSHOT_KEY, {});
      return corsResponse(JSON.stringify(snapshot));
    }

    // GET /plant/driver-torque?vehicle=EY15BOV — open wheel torque checks for the driver pre-start gate.
    if (path === '/plant/driver-torque' && request.method === 'GET') {
      const vehicle = normaliseVehicleRef(url.searchParams.get('vehicle'));
      if (!vehicle) return corsResponse(JSON.stringify({ error: 'vehicle_required' }), 400);
      const { assets, tasks } = await openTorqueTasksForVehicle(env, vehicle);
      return corsResponse(JSON.stringify({
        schema: 'pmg-driver-torque-v1',
        vehicle,
        checkedAt: new Date().toISOString(),
        matchedAssets: assets.map(asset => ({
          assetId: asset.id,
          displayName: asset.displayName || asset.plantNumber || asset.id,
          plantNumber: asset.plantNumber || '',
        })),
        openTasks: tasks,
      }));
    }

    // GET /plant/assets — joined plant list with service status and counts.
    if (path === '/plant/assets' && request.method === 'GET') {
      const state = await loadPlantData(env);
      const role = cleanText(url.searchParams.get('role'), 20).toLowerCase();
      const body = {
        schema: state.schema,
        stats: state.stats,
        sharePointEvidenceRoot: state.sharePointEvidenceRoot,
        plantOnlyRules: state.plantOnlyRules,
        assets: state.assets,
        reviewItems: role === 'tony' ? [] : state.reviewItems,
      };
      return corsResponse(JSON.stringify(body));
    }

    // POST /plant/alerts/{assetId}/acknowledge — Tony explicitly confirms he saw the current alert version.
    const plantAlertAcknowledge = path.match(/^\/plant\/alerts\/([^/]+)\/acknowledge$/);
    if (plantAlertAcknowledge && request.method === 'POST') {
      const assetId = cleanText(decodeURIComponent(plantAlertAcknowledge[1]), 140);
      const result = await acknowledgePlantAlert(env, assetId);
      return corsResponse(JSON.stringify(result.ok ? result : { error: result.error }), result.status);
    }

    // POST /plant/assets — Tony can add a plant/tool item that is not yet in Katie's feed.
    if (path === '/plant/assets' && request.method === 'POST') {
      const body = safeJsonParse(await request.text());
      if (!body || typeof body !== 'object') return corsResponse(JSON.stringify({ error: 'bad_json' }), 400);
      const requestedPlantNumber = cleanText(body.plantNumber, 80);
      const requestedDisplayName = cleanText(body.displayName, 180);
      const requestedMachineType = cleanText(body.machineType, 180);
      const requestedSerialNumber = cleanText(body.serialNumber, 180);
      const requestedRegistration = normaliseVehicleRef(body.registration || body.regNo || body.vehicleRegistration || body.numberPlate || '');
      if (!requestedPlantNumber && !requestedDisplayName && !requestedMachineType && !requestedSerialNumber && !requestedRegistration) {
        return corsResponse(JSON.stringify({ error: 'plant_identity_required' }), 400);
      }
      const assetId = plantIdFromValue(body.assetId) || plantIdFromValue(requestedPlantNumber) || plantIdFromValue(requestedRegistration) || newPlantId(requestedDisplayName || requestedMachineType || requestedSerialNumber || requestedRegistration);
      const overrides = await getKvJson(env, PLANT_ASSET_OVERRIDES_KEY, {});
      const snapshot = await getKvJson(env, PLANT_SNAPSHOT_KEY, {});
      const imported = safeArray(snapshot.assets).find(item => item?.id === assetId) || {};
      const existing = { ...safeObject(imported), ...safeObject(overrides[assetId]) };
      const plantNumber = cleanText(requestedPlantNumber || existing.plantNumber || requestedRegistration || assetId.replace(/^plant-/, ''), 80);
      const displayName = cleanText(requestedDisplayName || existing.displayName || (plantNumber ? `Plant ${plantNumber}` : requestedMachineType || assetId), 180);
      const asset = {
        ...existing,
        id: assetId,
        plantNumber,
        displayName,
        machineType: cleanText(requestedMachineType || existing.machineType, 180),
        serialNumber: cleanText(requestedSerialNumber || existing.serialNumber, 180),
        registration: requestedRegistration || cleanText(existing.registration || existing.regNo || existing.vehicleRegistration || existing.numberPlate, 40),
        assetType: cleanText(body.assetType || existing.assetType || (requestedRegistration ? 'vehicle' : ''), 40),
        year: cleanText(body.year || existing.year, 20),
        site: cleanText(body.site || existing.site, 180),
        scheduleNotes: safeArray(existing.scheduleNotes),
        sharePointEvidencePath: cleanText(body.sharePointEvidencePath || existing.sharePointEvidencePath || `SHARED/Plant and Tool Service Records/${displayName}`, 300),
        updatedAt: new Date().toISOString(),
        updatedBy: cleanText(body.updatedBy || body.createdBy || 'plant-app', 120),
      };
      overrides[assetId] = asset;
      await putKvJson(env, PLANT_ASSET_OVERRIDES_KEY, overrides);

      if (Array.isArray(body.filterParts)) {
        const filterOverrides = await getKvJson(env, PLANT_FILTER_OVERRIDES_KEY, {});
        filterOverrides[assetId] = body.filterParts.map(part => normaliseFilterPart(part, assetId, { type: 'manual_asset_add' }));
        await putKvJson(env, PLANT_FILTER_OVERRIDES_KEY, filterOverrides);
      }

      return corsResponse(JSON.stringify({ ok: true, asset: withPlantGroup(asset) }));
    }

    // GET /plant/assets/{assetId} — full joined plant record.
    const plantAssetMatch = path.match(/^\/plant\/assets\/([^/]+)$/);
    if (plantAssetMatch && request.method === 'GET') {
      const assetId = safePathParam(plantAssetMatch[1]);
      if (!assetId) return corsResponse(JSON.stringify({ error: 'bad_asset_id' }), 400);
      const state = await loadPlantData(env);
      const asset = state.assets.find(item => item.id === assetId);
      if (!asset) return notFound();
      const role = cleanText(url.searchParams.get('role'), 20).toLowerCase();
      return corsResponse(JSON.stringify({
        schema: 'pmg-plant-record-v1',
        asset,
        history: (state.historyByAsset[assetId] || []).map(publicPlantEvent),
        filterParts: state.filterParts[assetId] || [],
        reviewItems: role === 'tony' ? [] : (state.reviewByAsset[assetId] || []),
        sharePointEvidenceRoot: state.sharePointEvidenceRoot,
      }));
    }

    // PATCH /plant/assets/{assetId} — update plant identity/location header fields.
    if (plantAssetMatch && request.method === 'PATCH') {
      const assetId = safePathParam(plantAssetMatch[1]);
      if (!assetId) return corsResponse(JSON.stringify({ error: 'bad_asset_id' }), 400);
      const body = safeJsonParse(await request.text());
      if (!body || typeof body !== 'object') return corsResponse(JSON.stringify({ error: 'bad_json' }), 400);
      const overrides = await getKvJson(env, PLANT_ASSET_OVERRIDES_KEY, {});
      let existing = safeObject(overrides[assetId]);
      if (!existing.id && !existing.plantNumber && !existing.displayName && !existing.machineType && !existing.serialNumber) {
        const snapshot = await getKvJson(env, PLANT_SNAPSHOT_KEY, {});
        existing = safeArray(snapshot.assets).find(item => item?.id === assetId) || {};
      }
      if (!existing.id && !existing.plantNumber && !existing.displayName && !existing.machineType && !existing.serialNumber) {
        return notFound();
      }
      const updated = {
        ...existing,
        id: assetId,
        plantNumber: cleanText(body.plantNumber ?? existing.plantNumber, 80),
        displayName: cleanText(body.displayName ?? existing.displayName, 180),
        machineType: cleanText(body.machineType ?? existing.machineType, 180),
        serialNumber: cleanText(body.serialNumber ?? existing.serialNumber, 180),
        registration: normaliseVehicleRef(body.registration ?? existing.registration ?? existing.regNo ?? existing.vehicleRegistration ?? existing.numberPlate ?? ''),
        assetType: cleanText(body.assetType ?? existing.assetType, 40),
        year: cleanText(body.year ?? existing.year, 20),
        site: cleanText(body.site ?? existing.site, 180),
        sharePointEvidencePath: cleanText(body.sharePointEvidencePath ?? existing.sharePointEvidencePath, 300),
        updatedAt: new Date().toISOString(),
        updatedBy: cleanText(body.updatedBy || 'plant-app', 120),
        origin: existing.origin || 'manual',
      };
      overrides[assetId] = updated;
      await putKvJson(env, PLANT_ASSET_OVERRIDES_KEY, overrides);
      return corsResponse(JSON.stringify({ ok: true, asset: withPlantGroup(updated) }));
    }

    // DELETE /plant/assets/{assetId} — remove a manual plant/tool override only.
    if (plantAssetMatch && request.method === 'DELETE') {
      const assetId = safePathParam(plantAssetMatch[1]);
      if (!assetId) return corsResponse(JSON.stringify({ error: 'bad_asset_id' }), 400);
      const overrides = await getKvJson(env, PLANT_ASSET_OVERRIDES_KEY, {});
      if (!safeObject(overrides)[assetId]) return notFound();
      delete overrides[assetId];
      await putKvJson(env, PLANT_ASSET_OVERRIDES_KEY, overrides);
      const filterOverrides = await getKvJson(env, PLANT_FILTER_OVERRIDES_KEY, {});
      if (safeObject(filterOverrides)[assetId]) {
        delete filterOverrides[assetId];
        await putKvJson(env, PLANT_FILTER_OVERRIDES_KEY, filterOverrides);
      }
      return corsResponse(JSON.stringify({ ok: true, deleted: assetId }));
    }

    // PUT /plant/filter-parts/{assetId} — update the known filters/parts list.
    const plantFiltersMatch = path.match(/^\/plant\/filter-parts\/([^/]+)$/);
    if (plantFiltersMatch && request.method === 'PUT') {
      const assetId = safePathParam(plantFiltersMatch[1]);
      if (!assetId) return corsResponse(JSON.stringify({ error: 'bad_asset_id' }), 400);
      const body = safeJsonParse(await request.text());
      if (!body || typeof body !== 'object') return corsResponse(JSON.stringify({ error: 'bad_json' }), 400);
      const parts = Array.isArray(body) ? body : safeArray(body.filterParts);
      const filterOverrides = await getKvJson(env, PLANT_FILTER_OVERRIDES_KEY, {});
      filterOverrides[assetId] = parts.map(part => normaliseFilterPart(part, assetId, { type: 'manual_filter_update' }));
      await putKvJson(env, PLANT_FILTER_OVERRIDES_KEY, filterOverrides);
      return corsResponse(JSON.stringify({ ok: true, filterParts: filterOverrides[assetId] }));
    }

    // POST /plant/service-events — Tony service/repair/check sheet entry.
    if (path === '/plant/service-events' && request.method === 'POST') {
      const body = safeJsonParse(await request.text());
      if (!body || typeof body !== 'object') return corsResponse(JSON.stringify({ error: 'bad_json' }), 400);
      const assetId = plantIdFromValue(body.assetId) || plantIdFromValue(body.plantNumber);
      if (!assetId) return corsResponse(JSON.stringify({ error: 'asset_required' }), 400);
      const date = maybeIsoDate(body.date);
      if (!date) return corsResponse(JSON.stringify({ error: 'bad_date' }), 400);
      const eventSeed = { ...body, description: body.description || body.workDone };
      const torqueCheckRequired = body.torqueCheckRequired === true || isWheelTorqueRequiredEvent(eventSeed);
      const requestedCategory = cleanText(body.category, 40).toLowerCase();
      const category = torqueCheckRequired
        ? 'inspection'
        : ['service', 'repair', 'inspection', 'parts', 'anomaly'].includes(requestedCategory)
        ? requestedCategory
        : categoryFromPlantServiceType(body.serviceType);
      let repairSignOff;
      if (Object.hasOwn(body,'repairSignOff')) {
        if (category !== 'repair') return corsResponse(JSON.stringify({error:'Signed repairs must use the Repair category.'}),400);
        const today = new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/London'}).format(new Date());
        if (date > today) return corsResponse(JSON.stringify({error:'Enter the date the repair was carried out.'}),400);
        repairSignOff = signedPlantRepair(body);
        if (!repairSignOff) {
          return corsResponse(JSON.stringify({error:'Enter the defect, work and check, choose your name and sign.'}),400);
        }
      }
      const state = await loadPlantData(env);
      const asset = state.assets.find(item => item.id === assetId) || {};
      if (repairSignOff && !asset.id) return notFound();
      const eventAsset = {
        ...asset,
        assetType: body.assetType || asset.assetType,
        plantNumber: body.plantNumber || asset.plantNumber,
        displayName: body.displayName || asset.displayName,
        machineType: body.machineType || asset.machineType,
        registration: body.registration || body.regNo || body.vehicleRegistration || body.numberPlate || asset.registration,
      };
      const eventIsVehicle = isVehicleAsset(eventAsset);
      const eventSuffix = (typeof crypto !== 'undefined' && crypto.randomUUID) ? crypto.randomUUID() : Math.random().toString(16).slice(2);
      const eventId = (!repairSignOff && plantIdFromValue(body.id)) || `manual-${Date.now()}-${eventSuffix}`;
      const checklist = safeArray(body.checklist).map(item => ({
        item: cleanText(item?.item, 160),
        status: cleanText(item?.status, 40),
        note: cleanText(item?.note, 500),
      })).filter(item => item.item);
      const filterParts = safeArray(body.filterParts).map(part => normaliseFilterPart(part, assetId, { type: 'mechanic_app', eventId }));
      const hours = maybeNumber(body.hours);
      const mileage = maybeNumber(body.mileage ?? body.odometer);
      const nextServiceIntervalHours = maybePlantServiceIntervalHours(body.nextServiceIntervalHours)
        ?? (category === 'service' && !eventIsVehicle ? DEFAULT_PLANT_SERVICE_INTERVAL_HOURS : null);
      const nextServiceIntervalMiles = maybeVehicleServiceIntervalMiles(body.nextServiceIntervalMiles ?? (eventIsVehicle ? body.nextServiceIntervalHours : null))
        ?? (category === 'service' && eventIsVehicle ? DEFAULT_VEHICLE_SERVICE_INTERVAL_MILES : null);
      const submittedNextDueHours = eventIsVehicle ? null : maybeNumber(body.nextDueHours);
      const nextDueHours = submittedNextDueHours ?? ((hours !== null && nextServiceIntervalHours !== null) ? hours + nextServiceIntervalHours : null);
      const submittedNextDueMileage = maybeNumber(body.nextDueMileage ?? (eventIsVehicle ? body.nextDueHours : null));
      const nextDueMileage = submittedNextDueMileage ?? ((mileage !== null && nextServiceIntervalMiles !== null) ? mileage + nextServiceIntervalMiles : null);
      const submittedNextDueDate = maybeIsoDate(body.nextDueDate);
      const derivedNextDueDate = category === 'service' ? addCalendarMonths(date, PLANT_SERVICE_INTERVAL_MONTHS) : '';
      const nextDueDate = submittedNextDueDate || derivedNextDueDate;
      const requestedNextDueDateBasis = cleanText(body.nextDueDateBasis, 80);
      const nextDueDateBasis = nextDueDate ? (requestedNextDueDateBasis || (submittedNextDueDate ? 'manual' : '12_month_service_rule')) : '';
      const event = {
        id: eventId,
        assetId,
        plantNumber: cleanText(body.plantNumber || asset.plantNumber || assetId.replace(/^plant-/, ''), 80),
        date,
        category,
        sourceName: repairSignOff ? 'Tony mechanic app' : cleanText(body.sourceName || body.createdBy || 'Tony mechanic app', 120),
        createdBy: repairSignOff ? 'Tony' : cleanText(body.createdBy || 'Tony', 120),
        ...(repairSignOff ? {repairSignOff} : {}),
        createdAt: new Date().toISOString(),
        hours,
        mileage,
        nextDueDate,
        nextDueDateBasis,
        nextDueHours,
        nextServiceIntervalHours,
        nextDueMileage,
        nextServiceIntervalMiles,
        serviceType: cleanText(body.serviceType, 120),
        description: cleanMultiline(body.description || body.workDone, 5000),
        anomalies: cleanMultiline(body.anomalies, 5000),
        torqueCheckRequired,
        torqueNm: torqueCheckRequired ? (maybeNumber(body.torqueNm) || DEFAULT_WHEEL_TORQUE_NM) : null,
        checklist,
        filterParts,
        sharePointEvidencePath: cleanText(body.sharePointEvidencePath || asset.sharePointEvidencePath || `SHARED/Plant and Tool Service Records/${asset.displayName || assetId}`, 300),
        sharePointWriteState: 'queued_for_sharepoint_evidence',
      };
      await appendPlantEvent(env, event);
      return corsResponse(JSON.stringify({ ok: true, event:publicPlantEvent(event) }));
    }

    // PATCH /plant/service-events/{eventId} — internal correction for a saved mechanic entry.
    const plantServiceEventMatch = path.match(/^\/plant\/service-events\/([^/]+)$/);
    if (plantServiceEventMatch && request.method === 'PATCH') {
      const eventId = safePathParam(plantServiceEventMatch[1]);
      if (!eventId) return corsResponse(JSON.stringify({ error: 'bad_event_id' }), 400);
      const body = safeJsonParse(await request.text());
      if (!body || typeof body !== 'object') return corsResponse(JSON.stringify({ error: 'bad_json' }), 400);
      const requestedCategoryPatch = Object.prototype.hasOwnProperty.call(body, 'category')
        ? cleanText(body.category, 40).toLowerCase()
        : '';
      if (requestedCategoryPatch && !['service', 'repair', 'inspection', 'parts', 'anomaly'].includes(requestedCategoryPatch)) {
        return corsResponse(JSON.stringify({ error: 'bad_category' }), 400);
      }
      const events = safeArray(await getKvJson(env, PLANT_MANUAL_EVENTS_KEY, []));
      if (events.some(event => event.id === eventId && event.repairSignOff)) {
        return corsResponse(JSON.stringify({error:'This signed repair is a permanent record.'}),409);
      }
      let updatedEvent = null;
      const updatedEvents = events.map(event => {
        if (event.id !== eventId) return event;
        const next = { ...event };
        if (requestedCategoryPatch) next.category = requestedCategoryPatch;
        if (Object.prototype.hasOwnProperty.call(body, 'serviceType')) next.serviceType = cleanText(body.serviceType, 120);
        if (Object.prototype.hasOwnProperty.call(body, 'description')) next.description = cleanMultiline(body.description, 5000);
        if (Object.prototype.hasOwnProperty.call(body, 'anomalies')) next.anomalies = cleanMultiline(body.anomalies, 5000);
        if (Object.prototype.hasOwnProperty.call(body, 'hours')) next.hours = maybeNumber(body.hours);
        if (Object.prototype.hasOwnProperty.call(body, 'mileage') || Object.prototype.hasOwnProperty.call(body, 'odometer')) {
          next.mileage = maybeNumber(body.mileage ?? body.odometer);
        }
        if (Object.prototype.hasOwnProperty.call(body, 'nextDueDate')) {
          next.nextDueDate = maybeIsoDate(body.nextDueDate);
          next.nextDueDateBasis = next.nextDueDate ? cleanText(body.nextDueDateBasis || next.nextDueDateBasis || 'manual', 80) : '';
        } else if (Object.prototype.hasOwnProperty.call(body, 'nextDueDateBasis')) {
          next.nextDueDateBasis = next.nextDueDate ? cleanText(body.nextDueDateBasis, 80) : '';
        }
        if (Object.prototype.hasOwnProperty.call(body, 'nextDueHours')) next.nextDueHours = maybeNumber(body.nextDueHours);
        if (Object.prototype.hasOwnProperty.call(body, 'nextServiceIntervalHours')) {
          next.nextServiceIntervalHours = maybePlantServiceIntervalHours(body.nextServiceIntervalHours);
        }
        if (Object.prototype.hasOwnProperty.call(body, 'nextDueMileage')) next.nextDueMileage = maybeNumber(body.nextDueMileage);
        if (Object.prototype.hasOwnProperty.call(body, 'nextServiceIntervalMiles')) {
          next.nextServiceIntervalMiles = maybeVehicleServiceIntervalMiles(body.nextServiceIntervalMiles);
        }
        next.correctedAt = new Date().toISOString();
        next.correctedBy = cleanText(body.correctedBy || body.updatedBy || 'plant-app', 120);
        next.correctionReason = cleanText(body.correctionReason || 'mechanic_entry_correction', 300);
        // A correction invalidates the published copy. Retain the old evidence
        // pointer for audit, but require content verification of this revision.
        if (event.sharePointWriteState === 'linked') {
          next.previousSharePointEvidence = {
            path: event.sharePointEvidencePath || '',
            url: event.sharePointEvidenceUrl || '',
            linkedAt: event.sharePointLinkedAt || '',
            eventRevision: event.sharePointContentRevision || event.correctedAt || event.createdAt || '',
          };
        }
        next.sharePointContentRevision = crypto.randomUUID();
        next.sharePointWriteState = 'queued_for_sharepoint_evidence';
        updatedEvent = next;
        return next;
      });
      if (!updatedEvent) return notFound();
      await putKvJson(env, PLANT_MANUAL_EVENTS_KEY, updatedEvents);
      return corsResponse(JSON.stringify({ ok: true, event: updatedEvent }));
    }

    // GET /plant/sharepoint-export — pending mechanic facts for the SharePoint evidence writer.
    if (path === '/plant/sharepoint-export' && request.method === 'GET') {
      const state = await loadPlantData(env);
      const pendingEvents = safeArray(await getKvJson(env, PLANT_MANUAL_EVENTS_KEY, []))
        .filter(event => event.sharePointWriteState !== 'linked');
      return corsResponse(JSON.stringify({
        schema: 'pmg-plant-sharepoint-export-v1',
        sharePointEvidenceRoot: state.sharePointEvidenceRoot,
        pendingEvents: hasAdminKey(request,env) ? pendingEvents : pendingEvents.map(publicPlantEvent),
      }));
    }

    // POST /plant/evidence-links — attach a confirmed SharePoint evidence path/link.
    if (path === '/plant/evidence-links' && request.method === 'POST') {
      const body = safeJsonParse(await request.text());
      if (!body || typeof body !== 'object') return corsResponse(JSON.stringify({ error: 'bad_json' }), 400);
      const eventId = cleanText(body.eventId, 160);
      if (!eventId) return corsResponse(JSON.stringify({ error: 'event_id_required' }), 400);
      const events = safeArray(await getKvJson(env, PLANT_MANUAL_EVENTS_KEY, []));
      const targetEvent = events.find(event => event.id === eventId);
      if (!targetEvent) return notFound();
      if (targetEvent.repairSignOff && !hasAdminKey(request,env)) {
        return corsResponse(JSON.stringify({error:'admin_key_required'}),403);
      }
      const currentRevision = targetEvent.sharePointContentRevision || targetEvent.correctedAt || targetEvent.createdAt || '';
      const expectedRevision = cleanText(body.expectedEventRevision, 80);
      // Reject an acknowledgement for a stale file while an edit is queued.
      // Older publishers may acknowledge an uncorrected original only.
      if ((targetEvent.correctedAt && !expectedRevision) ||
          (expectedRevision && expectedRevision !== currentRevision)) {
        return corsResponse(JSON.stringify({ error: 'plant_evidence_revision_conflict' }), 409);
      }
      let found = false;
      const updatedEvents = events.map(event => {
        if (event.id !== eventId) return event;
        found = true;
        return {
          ...event,
          sharePointEvidenceRevision: currentRevision,
          sharePointEvidencePath: cleanText(body.sharePointEvidencePath || event.sharePointEvidencePath, 400),
          sharePointEvidenceUrl: cleanText(body.sharePointEvidenceUrl || event.sharePointEvidenceUrl, 800),
          sharePointWriteState: 'linked',
          sharePointLinkedAt: new Date().toISOString(),
        };
      });
      if (!found) return notFound();
      await putKvJson(env, PLANT_MANUAL_EVENTS_KEY, updatedEvents);
      return corsResponse(JSON.stringify({ ok: true }));
    }

    // ══════════════════════════════════════════════════════════════════════════
    // EXISTING ENDPOINTS (unchanged)
    // ══════════════════════════════════════════════════════════════════════════

    // GET /config
    if (path === '/config' && request.method === 'GET') {
      const val = await env.PMG_DATA.get('config');
      return corsResponse(val ?? '{}');
    }

    // PUT /config
    if (path === '/config' && request.method === 'PUT') {
      const body = await request.text();
      await env.PMG_DATA.put('config', body);
      return corsResponse(JSON.stringify({ ok: true }));
    }

    // GET/PUT /jobs/{date}: a coherent array read; per-movement atomic writes.
    const jobsMatch = path.match(/^\/jobs\/(\d{4}-\d{2}-\d{2})$/);
    if (jobsMatch && ['GET', 'PUT'].includes(request.method)) {
      if (!isValidIsoDate(jobsMatch[1])) return corsResponse(JSON.stringify({ error: 'bad_date' }), 400);
      if (!env.PMG_APP_STORE) return corsResponse(JSON.stringify({ error: 'transactional_storage_unavailable' }), 503);
      // Migration/history audit contains proposals; existing admin gate applies.
      if (url.searchParams.has('audit') && !hasAdminKey(request, env)) return corsResponse(JSON.stringify({ error: 'admin_key_required' }), 403);
      const stub = env.PMG_APP_STORE.get(env.PMG_APP_STORE.idFromName('jobs:' + jobsMatch[1]));
      return withStoreCors(await stub.fetch(request));
    }

    // GET /export/{date}
    const exportMatch = path.match(/^\/export\/(\d{4}-\d{2}-\d{2})$/);
    if (exportMatch && request.method === 'GET') {
      const date = exportMatch[1];
      if (!isValidIsoDate(date)) return corsResponse(JSON.stringify({ error: 'bad_date' }), 400);
      const storedResponse = await jobStoreRequest(env, date, 'GET');
      if (!storedResponse.ok) return withStoreCors(storedResponse);
      const jobs = await storedResponse.json();
      const rows = ['Driver,Customer,Material,From,To,Quantity,Price,Notes,Status'];
      for (const job of jobs) {
        const driver = job.driver || job.addedBy || "";
        {
          const esc = (s) => `"${String(s ?? '').replace(/"/g, '""')}"`;
          rows.push([esc(driver), esc(job.customer), esc(job.material), esc(job.from), esc(job.to), esc(job.quantity), esc(job.price), esc(job.notes), esc(job.status)].join(','));
        }
      }
      return new Response(rows.join('\n'), {
        status: 200,
        headers: { ...CORS_HEADERS, 'Content-Type': 'text/csv', 'Content-Disposition': `attachment; filename="pmg-jobs-${date}.csv"` },
      });
    }

    // PUT /photos/{id}
    const photoMatch = path.match(/^\/photos\/([^/]+)$/);
    if (photoMatch && request.method === 'PUT') {
      const photoId = safePathParam(photoMatch[1]);
      if (!photoId) return corsResponse(JSON.stringify({ error: 'bad_photo_id' }), 400);
      const body = await request.arrayBuffer();
      if (!body.byteLength) return corsResponse(JSON.stringify({ error: 'photo_asset_empty' }), 400);
      const sha256 = await proofBytesHash(body);
      if (photoId.startsWith('proof-')) {
        const existing = await env.PMG_DATA.get(`photo:${photoId}`, { type: 'arrayBuffer' });
        if (existing && await proofBytesHash(existing) !== await proofBytesHash(body)) return corsResponse(JSON.stringify({ error: 'proof_asset_conflict' }), 409);
      }
      await env.PMG_DATA.put(`photo:${photoId}`, body);
      return corsResponse(JSON.stringify({ ok: true, id: photoId, byteLength: body.byteLength, sha256 }));
    }

    // GET /photos/{id}
    if (photoMatch && request.method === 'GET') {
      const photoId = safePathParam(photoMatch[1]);
      if (!photoId) return corsResponse(JSON.stringify({ error: 'bad_photo_id' }), 400);
      const val = await env.PMG_DATA.get(`photo:${photoId}`, { type: 'arrayBuffer' });
      if (!val) return notFound();
      return new Response(val, { status: 200, headers: { ...CORS_HEADERS, 'Content-Type': 'image/jpeg' } });
    }

    // PUT /ticket/{id}
    const ticketMatch = path.match(/^\/ticket\/([^/]+)$/);
    if (ticketMatch && request.method === 'PUT') {
      const ticketId = safePathParam(ticketMatch[1]);
      if (!ticketId) return corsResponse(JSON.stringify({ error: 'bad_ticket_id' }), 400);
      const body = await request.text();
      const event = safeJsonParse(body);
      let proofReceipt = null;
      if (ticketId.startsWith('pod-') && event?.eventId) {
        try { proofReceipt = await deriveProtectedProofReceipt(env, event); }
        catch (error) { return corsResponse(JSON.stringify({ error: error.message || 'proof_not_protected' }), 409); }
      }
      await env.PMG_DATA.put(`ticket:${ticketId}`, body);
      if (proofReceipt) await env.PMG_DATA.put(`protected-proof:${proofReceipt.eventId}`, JSON.stringify(proofReceipt));
      try { await recordTicketIndex(env, ticketId, event); }
      catch { return corsResponse(JSON.stringify({ error: 'ticket_index_write_unconfirmed' }), 503); }
      return corsResponse(JSON.stringify({ ok: true, ...(proofReceipt ? { proofReceipt } : {}) }));
    }

    // Bounded authenticated migration: one 100-row page and persisted progress.
    if (path === '/admin/ticket-index' && ['GET','POST'].includes(request.method)) {
      if (!hasAdminKey(request, env)) return corsResponse(JSON.stringify({ error: 'admin_key_required' }), 403);
      const suffix = request.method === 'GET' ? '/status' : '/backfill';
      const target = new Request('https://store/__ticket_index' + suffix, { method: request.method, ...(request.method === 'POST' ? { body: await request.text() } : {}) });
      return withStoreCors(await ticketIndexStub(env).fetch(target));
    }

    if (path === '/walkaround-retention' && request.method === 'POST') {
      const raw = await request.text();
      return handleWalkaroundRetention(env, raw.length <= 32000 ? safeJsonParse(raw) : null, false);
    }
    if (path === '/admin/walkaround-retention' && request.method === 'POST') {
      if (!hasAdminKey(request, env)) return corsResponse(JSON.stringify({error:'admin_key_required'}),403);
      const raw = await request.text();
      return handleWalkaroundRetention(env, raw.length <= 32000 ? safeJsonParse(raw) : null, true);
    }

    // Read-only recovery. The exact phone draft must prove possession of an
    // original photo; the result carries no images, names or report contents.
    if (path === '/walkaround-receipt/recover' && request.method === 'POST') {
      const body = await request.text();
      if (body.length > 1024) return corsResponse(JSON.stringify({ error:'invalid_recovery_request' }), 400);
      try {
        const record = await recoverWalkaroundReceipt(env, safeJsonParse(body));
        return corsResponse(JSON.stringify({ record }), 200, { 'Cache-Control':'no-store' });
      } catch {
        return corsResponse(JSON.stringify({ error:'walkaround_recovery_unavailable' }), 503, { 'Cache-Control':'no-store' });
      }
    }

    // GET /tickets
    if (path === '/tickets' && request.method === 'GET') {
      const requestedDate = new URL(request.url).searchParams.get('date') || '';
      if (requestedDate && !/^\d{4}-\d{2}-\d{2}$/.test(requestedDate)) return corsResponse(JSON.stringify({ error: 'bad_date' }), 400);
      // Legacy all-ticket consumers need the original array, not an unbounded
      // rehash of every historic proof asset. Custody verification is date scoped.
      try {
        const tickets = requestedDate ? await ticketsWithProtectedProof(env, requestedDate) : (await listStoredTickets(env)).map(event => event?.type === 'proof_complete' ? { ...event, protectedProof: null } : event);
        return corsResponse(JSON.stringify(tickets), 200, { 'Cache-Control': 'no-store' });
      } catch { return corsResponse(JSON.stringify({ error: 'ticket_evidence_unavailable_backfill_or_retry_required' }), 503); }
    }

    // GET /proof-completions/YYYY-MM-DD
    // Narrow output for the watchdog. Legacy flag-only indexes are deliberately
    // ignored; eligibility is rebuilt from exact server-owned custody receipts.
    const proofCompletionsMatch = path.match(/^\/proof-completions\/(\d{4}-\d{2}-\d{2})$/);
    if (proofCompletionsMatch && request.method === 'GET') {
      const date = proofCompletionsMatch[1];
      let tickets;
      try { tickets = await ticketsWithProtectedProof(env, date); }
      catch { return corsResponse(JSON.stringify({ error: 'ticket_evidence_unavailable_backfill_or_retry_required' }), 503); }
      const jobIds = new Set(tickets.filter(event => event.date === date && event.protectedProof?.protected === true)
        .map(event => event.jobId));
      const result = { date, jobIds: [...jobIds], receiptVersion: 1 };
      return corsResponse(JSON.stringify(result), 200, { 'Cache-Control': 'no-store' });
    }

    // GET /haultech-jobs/{date} (legacy — cached diary from KV)
    const htJobsMatch = path.match(/^\/haultech-jobs\/(\d{4}-\d{2}-\d{2})$/);
    if (htJobsMatch && request.method === 'GET') {
      const date = htJobsMatch[1];
      const val = await env.PMG_DATA.get(`haultech-diary:${date}`);
      if (!val) return corsResponse('[]');
      const jobs = safeJsonParse(val);
      if (!jobs) return badStoredData('haultech_jobs');
      const merged = await mergeJobStatusOverrides(env, date, jobs);
      return corsResponse(JSON.stringify(merged));
    }

    // POST /job-status/{jobId}
    const jobStatusMatch = path.match(/^\/job-status\/([^/]+)$/);
    if (jobStatusMatch && request.method === 'POST') {
      const jobId = safePathParam(jobStatusMatch[1]);
      if (!jobId) return corsResponse(JSON.stringify({ error: 'bad_job_id' }), 400);
      const body = safeJsonParse(await request.text());
      if (!body || typeof body !== 'object') return corsResponse(JSON.stringify({ error: 'bad_json' }), 400);
      const { status, driver, date } = body;
      if (!status || typeof status !== 'string') return corsResponse(JSON.stringify({ error: 'status required' }), 400);
      if (!isValidIsoDate(date)) return corsResponse(JSON.stringify({ error: 'bad_date' }), 400);
      const backup = await jobStoreRequest(env, date, 'POST', { jobId, movementId: cleanText(body.movementId, 200), status, date, driver: cleanText(body.driver, 120), reason: cleanText(body.reason, 500), note: cleanText(body.note, 500) }, '/status');
      if (!backup.ok) return withStoreCors(backup);
      const statusData = {
        status,
        driver: cleanText(driver, 120),
        date,
        reason: cleanText(body.reason, 500),
        note: cleanText(body.note, 500),
        updatedAt: new Date().toISOString(),
      };
      // Compatibility evidence only. SQL is the shared status authority.
      await env.PMG_DATA.put(`job-status:${date}:${jobId}`, JSON.stringify(statusData));
      return corsResponse(JSON.stringify({ ok: true }));
    }

    // PUT /haultech-diary/{date}
    const htDiaryMatch = path.match(/^\/haultech-diary\/(\d{4}-\d{2}-\d{2})$/);
    if (htDiaryMatch && request.method === 'PUT') {
      if (!hasAdminKey(request, env)) {
        return corsResponse(JSON.stringify({ error: 'admin_key_required' }), 403);
      }
      const body = await request.text();
      await env.PMG_DATA.put(`haultech-diary:${htDiaryMatch[1]}`, body);
      return corsResponse(JSON.stringify({ ok: true }));
    }

    return notFound();
}

export default {
  fetch: handleDriverRequest,
  scheduled(event, env, ctx) {
    if (env.PMG_APP_STORE_READ_ONLY === 'true') return;
    if (event?.cron === DIARY_CRON) {
      ctx.waitUntil(refreshUpcomingDiaries(env));
      return;
    }
    if (event?.cron === PLANT_PUSH_CRON) {
      ctx.waitUntil(runTransactionalPlantSchedule(env, event));
      return;
    }
    ctx.waitUntil(runScheduledHaultechRefresh(env, event));
    ctx.waitUntil(runAgreedPricingSweep(env, event));
    ctx.waitUntil(refreshHaultechCustomers(env, event));
    ctx.waitUntil(runTransactionalPlantSchedule(env, event));
  },
};


import { enrichDriverDetails } from './driver-job-details.js';
import { DIARY_CRON, diaryDates, validateDiary, refreshDiary, diaryReply } from './diary-snapshot.js';
import { JobStorage } from './job-storage.js';
import { handlePlantTransaction } from './plant-transaction.js';
import { bulkTicketRows, recordTicketIndex, readDateTickets, ticketIndexStub, handleTicketIndex } from './ticket-index.js';

function withStoreCors(response) {
  // Headers.set replaces case-insensitively; object spread can keep both the
  // lower-case upstream name and mixed-case CORS name, producing "*, *".
  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(CORS_HEADERS)) headers.set(name, value);
  headers.set('Cache-Control', 'no-store');
  return new Response(response.body, { status: response.status, headers });
}
function jobStoreRequest(env, date, method, body, suffix = '') {
  if (!env.PMG_APP_STORE) return Promise.resolve(corsResponse(JSON.stringify({ error: 'transactional_storage_unavailable' }), 503));
  const stub = env.PMG_APP_STORE.get(env.PMG_APP_STORE.idFromName('jobs:' + date));
  return stub.fetch(new Request('https://store/jobs/' + date + suffix, { method, ...(body ? { body: JSON.stringify(body), headers: { 'Content-Type': 'application/json' } } : {}) }));
}
async function runTransactionalPlantSchedule(env, event) {
  if (!env.PMG_APP_STORE) throw new Error('transactional_storage_unavailable');
  const stub = env.PMG_APP_STORE.get(env.PMG_APP_STORE.idFromName('plant:v1'));
  const response = await stub.fetch(new Request('https://store/__plant_schedule', { method: 'POST', body: JSON.stringify({ cron: event?.cron || '' }) }));
  if (!response.ok) throw new Error('plant_schedule_not_confirmed');
  return response.json();
}
async function fetchDiarySource(env, date) {
  const auth = await getHaultechAuth(env);
  if (!auth || !auth.token) throw new Error('no_haultech_auth');
  const response = await fetch(HT_BASE + queryPath('/api/Display/GetJobsByDatePaginated', {
    selectFromDate:date, selectToDate:date, take:'1000',
  }), {headers:{Authorization:`Bearer ${auth.token}`, oauthTmsId:auth.tmsId || DEFAULT_TMS, Accept:'application/json'}, signal:AbortSignal.timeout(12000)});
  if (!response.ok) throw new Error('haultech_http_'+response.status);
  let payload; try { payload = await response.json(); } catch { throw new Error('invalid_diary_json'); }
  const jobs = validateDiary(payload, response.headers.get('continuationtoken') || '');
  const detailDeadline = Date.now() + 8000;
  return enrichDriverDetails(jobs, async id => {
    if (Date.now() >= detailDeadline) throw new Error('detail_refresh_budget');
    const detail = await fetch(HT_BASE + '/api/Job/GetJobById/' + encodeURIComponent(id), {
      headers:{Authorization:`Bearer ${auth.token}`, oauthTmsId:auth.tmsId || DEFAULT_TMS, Accept:'application/json'},
      signal:AbortSignal.timeout(Math.max(1, detailDeadline - Date.now())),
    });
    if (!detail.ok) throw new Error('detail_unavailable');
    return detail.json();
  });
}
async function refreshUpcomingDiaries(env) {
  for (const date of diaryDates()) {
    const stub = env.PMG_APP_STORE.get(env.PMG_APP_STORE.idFromName('diary:'+date));
    const response = await stub.fetch(new Request('https://store/__diary_snapshot/'+date,{method:'POST'}));
    if (!response.ok) throw new Error('diary_store_failed');
  }
}

export class PmgAppStore {
  constructor(ctx, env) { this.ctx = ctx; this.env = env; }
  async fetch(request) {
    const url = new URL(request.url);
    const driverAdd = url.pathname.match(/^\/__driver_add\/(\d{4}-\d{2}-\d{2})$/);
    if (driverAdd && request.method === 'POST' && isValidIsoDate(driverAdd[1])) {
      const body = await request.json();
      if (body?.date !== driverAdd[1]) return corsResponse(JSON.stringify({ error: 'invalid_driver_add_date' }), 400);
      const save = (this.driverAddTail || Promise.resolve()).then(() => saveDriverTrip(this.env, body, this.ctx.storage));
      this.driverAddTail = save.then(() => undefined, () => undefined);
      try { return await save; }
      catch { return corsResponse(JSON.stringify({ error: 'driver_add_confirmation_unavailable', message: 'The saved trip still needs HaulTech confirmation.' }), 503); }
    }
    const diary = url.pathname.match(/^\/__diary_snapshot\/(\d{4}-\d{2}-\d{2})$/);
    if (diary && isValidIsoDate(diary[1])) {
      const data = request.method === 'POST'
        ? await refreshDiary(this.ctx.storage,diary[1],date => fetchDiarySource(this.env,date))
        : diaryReply(await this.ctx.storage.get('diary'),diary[1]);
      return new Response(JSON.stringify(data),{headers:{'Content-Type':'application/json'}});
    }
    if (url.pathname.startsWith('/__ticket_index/')) return handleTicketIndex(this.ctx, this.env, request);
    if (url.pathname.startsWith('/plant/') || url.pathname.startsWith('/__plant_')) {
      return handlePlantTransaction(this.ctx, this.env, request, async (req, env) => {
        if (new URL(req.url).pathname === '/__plant_schedule') return new Response(JSON.stringify(await runScheduledPlantPushAlerts(env, await req.json())), { headers: { 'Content-Type': 'application/json' } });
        return handleDriverRequest(req, { ...env, __PMG_STORE: true });
      });
    }
    const match = url.pathname.match(/^\/jobs\/(\d{4}-\d{2}-\d{2})(?:\/(?:payment|status|statuses))?$/);
    if (!match || !isValidIsoDate(match[1])) return new Response('Invalid store route', { status: 400 });
    this.jobs ||= new JobStorage(this.ctx, this.env);
    return this.jobs.handle(request, match[1], updateStoredDriverJobPaymentPayload);
  }
}
