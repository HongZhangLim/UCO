'use strict';

// -------------------------------------------------------------
// UCO — Universiti Malaya Used Cooking Oil Recycling Tracker
// Built with Ponytail Minimalism & Apple Design Language
// Multi-Vendor Tracking & Campus Stalls Directory
// -------------------------------------------------------------

const TARGET_KG = 175.0;
const STORAGE_KEY = 'uco.records.v2';
const VENDORS_STORAGE_KEY = 'uco.vendors.v2';
const DEFAULT_PIN = '2026';

// 100% Verified UM Campus Coordinates (OpenStreetMap)
const UM_LOCATIONS = [
  // 13 Residential Colleges (KK1 - KK13)
  { id: 'kk1', name: 'KK1', code: 'KK1', type: 'residential', coords: [3.1174, 101.6594] },
  { id: 'kk2', name: 'KK2', code: 'KK2', type: 'residential', coords: [3.1176, 101.6572] },
  { id: 'kk3', name: 'KK3', code: 'KK3', type: 'residential', coords: [3.1241, 101.6505] },
  { id: 'kk4', name: 'KK4', code: 'KK4', type: 'residential', coords: [3.1250, 101.6494] },
  { id: 'kk5', name: 'KK5', code: 'KK5', type: 'residential', coords: [3.1275, 101.6585] },
  { id: 'kk6', name: 'KK6', code: 'KK6', type: 'residential', coords: [3.1150, 101.6550] },
  { id: 'kk7', name: 'KK7', code: 'KK7', type: 'residential', coords: [3.1262, 101.6506] },
  { id: 'kk8', name: 'KK8', code: 'KK8', type: 'residential', coords: [3.1299, 101.6493] },
  { id: 'kk9', name: 'KK9', code: 'KK9', type: 'residential', coords: [3.1212, 101.6454] },
  { id: 'kk10', name: 'KK10', code: 'KK10', type: 'residential', coords: [3.1311, 101.6504] },
  { id: 'kk11', name: 'KK11', code: 'KK11', type: 'residential', coords: [3.1295, 101.6609] },
  { id: 'kk12', name: 'KK12', code: 'KK12', type: 'residential', coords: [3.1254, 101.6607] },
  { id: 'kk13', name: 'KK13', code: 'KK13', type: 'residential', coords: [3.1203, 101.6403] },

  // Key Faculty Cafeterias
  { id: 'edufac', name: 'Education', code: 'Edu Fac', type: 'faculty', coords: [3.1205, 101.6524] },
  { id: 'fcsit', name: 'Computer Science', code: 'FCSIT', type: 'faculty', coords: [3.1286, 101.6505] },
  { id: 'fk', name: 'Engineering', code: 'FK', type: 'faculty', coords: [3.1182, 101.6564] },
  { id: 'fsss', name: 'Arts & Social', code: 'FSSS', type: 'faculty', coords: [3.1211, 101.6519] },
  { id: 'fpe', name: 'Business & Econ', code: 'FPE', type: 'faculty', coords: [3.1186, 101.6528] },
  { id: 'fs', name: 'Science', code: 'FS', type: 'faculty', coords: [3.1241, 101.6538] },
  { id: 'fab', name: 'Built Environment', code: 'FAB', type: 'faculty', coords: [3.1163, 101.6552] },
  { id: 'law', name: 'Law', code: 'Law', type: 'faculty', coords: [3.1180, 101.6612] },
  { id: 'med', name: 'Medicine', code: 'Med', type: 'faculty', coords: [3.1152, 101.6529] }
];

const LOCATIONS_MAP = Object.fromEntries(UM_LOCATIONS.map(l => [l.id, l]));

const TEAM_MEMBERS = [
  'Ming Dao',
  'Chee Keat',
  'Norman',
  'Hong Zhang',
  'Jitesh',
  'Yong Jiang',
  'Zhi Heng',
  'Zhuo Lin',
  'Ariq'
];
// Old spellings still found in cached or imported records
const NAME_ALIASES = { mingdao: 'Ming Dao', zayn: 'Hong Zhang' };
const canonicalName = n => NAME_ALIASES[String(n || '').trim().toLowerCase()] || n;

const TAGS = ['Free Donation', 'Replaced Container', 'Cash Paid', 'Follow-up Needed'];

// Verified Seed Data of Cafe Vendors across UM Colleges
const DEFAULT_VENDORS = [
  // KK2
  {
    id: 'v-kk2-1',
    locationId: 'kk2',
    name: 'Western Food',
    status: 'Paid',
    requirement: 'Offer ~RM 2.50/kg (normally sell RM 3.00/kg). Need to confirm with boss first',
    contact: '018-3557751',
    updatedAt: 1730300000000
  },
  {
    id: 'v-kk2-2',
    locationId: 'kk2',
    name: 'Nasi Campur',
    status: 'Free',
    requirement: 'Can collect this Friday',
    contact: '',
    updatedAt: 1730300000000
  },

  // KK3
  {
    id: 'v-kk3-1',
    locationId: 'kk3',
    name: 'Cafe Vendor (Bulk Supplier)',
    status: 'Follow Up',
    requirement: 'Contact boss, he might sell us many kg',
    contact: '019-6769527',
    updatedAt: 1730300000000
  },

  // KK4
  {
    id: 'v-kk4-1',
    locationId: 'kk4',
    name: 'Ayam Gunting 4K',
    status: 'Paid',
    requirement: 'Purchase arrangement',
    contact: '',
    updatedAt: 1730300000000
  },

  // KK5
  {
    id: 'v-kk5-1',
    locationId: 'kk5',
    name: 'Shawarma',
    status: 'Free',
    requirement: '',
    contact: '',
    updatedAt: 1730300000000
  },

  // KK6
  {
    id: 'v-kk6-1',
    locationId: 'kk6',
    name: 'Nasi Ayam',
    status: 'Free',
    requirement: 'Needs container replacement. Collect anytime (told them Friday)',
    contact: '',
    updatedAt: 1730300000000
  },
  {
    id: 'v-kk6-2',
    locationId: 'kk6',
    name: 'Nasi Campur',
    status: 'Follow Up',
    requirement: 'Need to ask their boss',
    contact: '019-2234282',
    updatedAt: 1730300000000
  },
  {
    id: 'v-kk6-3',
    locationId: 'kk6',
    name: 'Ayam Gunting',
    status: 'Follow Up',
    requirement: 'Closed today — follow up next visit',
    contact: '',
    updatedAt: 1730300000000
  },

  // KK7
  {
    id: 'v-kk7-1',
    locationId: 'kk7',
    name: 'Nasi Kukus',
    status: 'Paid',
    requirement: 'Needs container replacement — Purchase',
    contact: '',
    updatedAt: 1730300000000
  },
  {
    id: 'v-kk7-2',
    locationId: 'kk7',
    name: 'Ayam Gunting',
    status: 'Follow Up',
    requirement: 'Tak sure, need to ask boss at night',
    contact: '',
    updatedAt: 1730300000000
  },

  // KK8
  {
    id: 'v-kk8-1',
    locationId: 'kk8',
    name: 'Right-side Nasi Campur',
    status: 'Paid',
    requirement: 'Come pick up at November',
    contact: '010-2292690 / 018-3819914',
    updatedAt: 1730300000000
  },
  {
    id: 'v-kk8-2',
    locationId: 'kk8',
    name: 'Chicken Cutlet',
    status: 'Paid',
    requirement: 'Pick up Friday',
    contact: '',
    updatedAt: 1730300000000
  },

  // KK11
  {
    id: 'v-kk11-1',
    locationId: 'kk11',
    name: 'Nasi Campur',
    status: 'Free',
    requirement: 'Requires clean containers',
    contact: '',
    updatedAt: 1730300000000
  },
  {
    id: 'v-kk11-2',
    locationId: 'kk11',
    name: 'Shawarma',
    status: 'Free',
    requirement: 'Available next Friday',
    contact: '',
    updatedAt: 1730300000000
  },
  {
    id: 'v-kk11-3',
    locationId: 'kk11',
    name: 'Ayam Gunting Store',
    status: 'Free',
    requirement: 'Free collection (only if boss is absent)',
    contact: '',
    updatedAt: 1730300000000
  },

  // KK12
  {
    id: 'v-kk12-1',
    locationId: 'kk12',
    name: 'Nasi Kandar',
    status: 'Paid',
    requirement: 'End of the month — Purchase',
    contact: '',
    updatedAt: 1730300000000
  }
];

// No built-in pickup records: the shared database is the single source of truth.
const DEFAULT_RECORDS = [];

// Pure CS Environmental Impact Calculations
const calcImpact = kg => ({
  co2: Math.round(kg * 2.85 * 10) / 10,
  bio: Math.round(kg * 0.92 * 10) / 10,
  waterKl: Math.round((kg * 1000000) / 1000)
});

// App State
let records = [];
let vendors = [];
let currentVendorFilter = 'All';
let selectedVendorStatus = 'Free';
let map = null;
let markers = {};
let selectedCollector = TEAM_MEMBERS[0]; // Ming Dao by default
let selectedTag = TAGS[0];
let currentCompressedPhoto = '';
let cloudEndpoint = '';

// DOM Helpers & Elements
const $ = s => document.querySelector(s);
const totalKgEl = $('#totalKg');
const progressFillEl = $('#progressFill');
const percentBadgeEl = $('#percentBadge');
const remainingTextEl = $('#remainingText');
const paceTextEl = $('#paceText');

const co2ValEl = $('#co2Val');
const bioValEl = $('#bioVal');
const waterValEl = $('#waterVal');
const leaderboardListEl = $('#leaderboardList');
const activityListEl = $('#activityList');

// Pickup Sheet Elements
const sheetBackdrop = $('#sheetBackdrop');
const logSheet = $('#logSheet');
const pickupForm = $('#pickupForm');
const locationSelect = $('#locationSelect');
const vendorSelect = $('#vendorSelect');
const vendorRequirementHint = $('#vendorRequirementHint');
const weightInput = $('#weightInput');
const notesInput = $('#notesInput');
const photoInput = $('#photoInput');
const photoPrompt = $('#photoPrompt');
const photoPreviewBox = $('#photoPreviewBox');
const photoPreviewImg = $('#photoPreviewImg');
const removePhotoBtn = $('#removePhotoBtn');

// Vendor Directory Elements
const vendorsContainer = $('#vendorsContainer');
const statusFilterBar = $('#statusFilterBar');
const countAllEl = $('#countAll');
const countFreeEl = $('#countFree');
const countPaidEl = $('#countPaid');
const countFollowUpEl = $('#countFollowUp');
const countRejectEl = $('#countReject');
const addNewVendorBtn = $('#addNewVendorBtn');

// Vendor Sheet Elements
const vendorSheetBackdrop = $('#vendorSheetBackdrop');
const vendorSheet = $('#vendorSheet');
const vendorSheetHeading = $('#vendorSheetHeading');
const closeVendorSheetBtn = $('#closeVendorSheetBtn');
const vendorForm = $('#vendorForm');
const vendorEditId = $('#vendorEditId');
const vendorLocationSelect = $('#vendorLocationSelect');
const vendorNameInput = $('#vendorNameInput');
const vendorStatusChips = $('#vendorStatusChips');
const vendorRequirementInput = $('#vendorRequirementInput');
const vendorContactInput = $('#vendorContactInput');
const deleteVendorBtn = $('#deleteVendorBtn');

// Photo Lightbox Elements
const photoLightbox = $('#photoLightbox');
const lightboxImg = $('#lightboxImg');
const lightboxCaption = $('#lightboxCaption');
const lightboxScrim = $('#lightboxScrim');
const closeLightboxBtn = $('#closeLightboxBtn');

// Cloud & Toast Elements
const syncDot = $('.sync-dot');
const syncLabel = $('#syncLabel');
const syncStatusBadge = $('#syncStatusBadge');
const toastEl = $('#toastMessage');

// Toast Feedback Capsule
function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add('active');
  setTimeout(() => toastEl.classList.remove('active'), 2500);
}

// Phone Number Cleaner
function cleanPhone(raw) {
  if (!raw) return '';
  const match = raw.match(/[\d\+\-]+/);
  return match ? match[0].replace(/[^\d+]/g, '') : '';
}

// HTML Escaper for Safe Rendering
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Storage Engine
function initStorage() {
  const isVercelOrCustom = window.location.protocol.startsWith('http') &&
    !window.location.hostname.includes('localhost') &&
    !window.location.hostname.includes('github.io');

  const autoEndpoint = isVercelOrCustom
    ? window.location.origin + '/api/records'
    : '';

  cloudEndpoint = autoEndpoint;

  // Load Pickup Records
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    records = raw ? JSON.parse(raw) : DEFAULT_RECORDS;
    // Purge mock seed-1
    records = records.filter(r => r.id !== 'seed-1');
    // Merge any default records not yet in local storage
    DEFAULT_RECORDS.forEach(defRec => {
      if (!records.some(r => r.id === defRec.id)) {
        records.push(defRec);
      }
    });
    records.sort((a, b) => a.timestamp - b.timestamp);
    saveRecordsStorage();
  } catch (e) {
    records = DEFAULT_RECORDS;
  }

  // Load Cafe Vendors
  try {
    const rawVendors = localStorage.getItem(VENDORS_STORAGE_KEY);
    vendors = rawVendors ? JSON.parse(rawVendors) : DEFAULT_VENDORS;
    DEFAULT_VENDORS.forEach(defV => {
      if (!vendors.some(v => v.id === defV.id)) {
        vendors.push(defV);
      }
    });
    saveVendorsStorage();
  } catch (e) {
    vendors = DEFAULT_VENDORS;
  }
}

function saveRecordsStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch (e) {
    console.warn('Storage quota warning, pruning older photos from local cache:', e);
    try {
      const pruned = records.map((r, idx) => {
        if (idx < records.length - 10 && r.photo) {
          return { ...r, photo: '' }; // Preserves photos in cloud, frees local 5MB cache
        }
        return r;
      });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(pruned));
    } catch (e2) {
      console.warn('Storage warning (records):', e2);
    }
  }
}

function saveVendorsStorage() {
  try {
    localStorage.setItem(VENDORS_STORAGE_KEY, JSON.stringify(vendors));
  } catch (e) {
    console.warn('Storage warning (vendors):', e);
  }
}

// Cloud Synchronization
// localStorage is the source of truth until the server CONFIRMS a write.
// Every sync re-uploads any local pickup/vendor the server doesn't have yet, so a
// failed save (offline, server error, storage outage) heals itself automatically.
const PENDING_DELETES_KEY = 'uco.pending_deletes';
let syncInFlight = false;

function loadPendingDeletes() {
  try { return JSON.parse(localStorage.getItem(PENDING_DELETES_KEY)) || []; } catch (_) { return []; }
}
function savePendingDeletes(list) {
  try { localStorage.setItem(PENDING_DELETES_KEY, JSON.stringify(list)); } catch (_) {}
}
function vendorsEndpointFor(ep) {
  return ep.replace(/\/api\/records\/?$/, '/api/vendors');
}
function withQuery(url, q) {
  return url + (url.includes('?') ? '&' : '?') + q;
}

function setSyncState(state, unsynced = 0) {
  const online = state === 'live';
  if (syncDot) syncDot.classList.toggle('offline', !online);
  if (state === 'live') {
    if (syncLabel) syncLabel.textContent = 'Live';
    if (syncStatusBadge) syncStatusBadge.textContent = 'Connected';
  } else if (state === 'pending') {
    if (syncLabel) syncLabel.textContent = `${unsynced} not synced`;
    if (syncStatusBadge) syncStatusBadge.textContent = `${unsynced} waiting to upload`;
  } else {
    if (syncLabel) syncLabel.textContent = 'Offline';
    if (syncStatusBadge) syncStatusBadge.textContent = 'Offline (Saved on this phone)';
  }
}

async function postJson(url, body) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  let data = {};
  try { data = await res.json(); } catch (_) {}
  return { ok: res.ok, status: res.status, data };
}

// Upload one pickup. Returns 'ok' | 'gone' (deleted on server) | 'fail'
async function pushRecordToCloud(record) {
  if (!cloudEndpoint) return 'fail';
  try {
    const r = await postJson(cloudEndpoint, record);
    if (r.ok) return 'ok';
    if (r.status === 410) {
      records = records.filter(x => x.id !== record.id);
      saveRecordsStorage();
      return 'gone';
    }
    console.warn('Pickup upload failed:', r.status, r.data && r.data.error);
    return 'fail';
  } catch (err) {
    return 'fail';
  }
}

// Upload one vendor. Returns 'ok' | 'gone' | 'fail'
async function pushVendorToCloud(vendor) {
  if (!cloudEndpoint) return 'fail';
  try {
    const r = await postJson(vendorsEndpointFor(cloudEndpoint), vendor);
    if (r.ok) return 'ok';
    if (r.status === 410) {
      vendors = vendors.filter(v => v.id !== vendor.id);
      saveVendorsStorage();
      return 'gone';
    }
    console.warn('Vendor upload failed:', r.status, r.data && r.data.error);
    return 'fail';
  } catch (e) {
    return 'fail';
  }
}

// Queue a delete and try to send it now; retried on every sync until confirmed.
async function deleteInCloud(kind, id, pin) {
  const list = loadPendingDeletes().filter(d => !(d.kind === kind && d.id === id));
  list.push({ kind, id, pin });
  savePendingDeletes(list);
  await flushPendingDeletes();
}

async function flushPendingDeletes() {
  if (!cloudEndpoint) return;
  const list = loadPendingDeletes();
  if (!list.length) return;
  const remaining = [];
  for (const d of list) {
    const url = d.kind === 'vendor' ? vendorsEndpointFor(cloudEndpoint) : cloudEndpoint;
    try {
      const r = await postJson(url, { id: d.id, _deleted: true, pin: d.pin });
      if (r.ok) continue;
      if (r.status === 401) {
        showToast('Server rejected Team PIN — item restored');
        continue; // drop it; the item comes back on next sync
      }
      remaining.push(d);
    } catch (_) {
      remaining.push(d);
    }
  }
  savePendingDeletes(remaining);
}

async function syncWithCloud() {
  if (!cloudEndpoint) {
    if (syncStatusBadge) syncStatusBadge.textContent = 'Local Cache';
    return;
  }
  if (syncInFlight) return;
  syncInFlight = true;

  try {
    await flushPendingDeletes();
    const pendingDeleteIds = new Set(loadPendingDeletes().map(d => d.id));
    let unsynced = 0;

    // 1. Records: merge remote into local, drop server-side deletions, upload local-only
    const resRecords = await fetch(withQuery(cloudEndpoint, 'v=2'), { cache: 'no-store' });
    if (!resRecords.ok) throw new Error('Records fetch failed: ' + resRecords.status);
    const payload = await resRecords.json();
    const remote = Array.isArray(payload) ? payload : (payload.records || []);
    const deleted = new Set(Array.isArray(payload) ? [] : (payload.deleted || []));
    const remoteIds = new Set(remote.map(r => r.id));

    const recordMap = new Map();
    records.forEach(r => recordMap.set(r.id, r));
    remote.forEach(r => recordMap.set(r.id, r));
    records = Array.from(recordMap.values())
      .filter(r => r.id !== 'seed-1' && !deleted.has(r.id) && !pendingDeleteIds.has(r.id))
      .sort((a, b) => a.timestamp - b.timestamp);
    saveRecordsStorage();

    for (const r of records.filter(x => !remoteIds.has(x.id))) {
      if ((await pushRecordToCloud(r)) === 'fail') unsynced++;
    }

    // 2. Vendors: newest updatedAt wins, drop deletions, upload local-only/newer
    const vendorsEndpoint = vendorsEndpointFor(cloudEndpoint);
    if (vendorsEndpoint !== cloudEndpoint) {
      try {
        const resVendors = await fetch(withQuery(vendorsEndpoint, 'v=2'), { cache: 'no-store' });
        if (resVendors.ok) {
          const vp = await resVendors.json();
          const remoteVendors = Array.isArray(vp) ? vp : (vp.vendors || []);
          const vDeleted = new Set(Array.isArray(vp) ? [] : (vp.deleted || []));
          const remoteById = new Map(remoteVendors.map(v => [v.id, v]));

          const vMap = new Map();
          vendors.forEach(v => vMap.set(v.id, v));
          remoteVendors.forEach(v => {
            const local = vMap.get(v.id);
            if (!local || (v.updatedAt || 0) >= (local.updatedAt || 0)) vMap.set(v.id, v);
          });
          vendors = Array.from(vMap.values())
            .filter(v => !vDeleted.has(v.id) && !pendingDeleteIds.has(v.id));
          saveVendorsStorage();

          for (const v of vendors) {
            const rv = remoteById.get(v.id);
            if (!rv || (v.updatedAt || 0) > (rv.updatedAt || 0)) {
              if ((await pushVendorToCloud(v)) === 'fail') unsynced++;
            }
          }
          renderVendors();
          updateVendorSelectOptions(locationSelect.value);
        }
      } catch (ve) {
        console.warn('Vendor sync failed:', ve);
      }
    }

    updateUI();
    unsynced += loadPendingDeletes().length;
    setSyncState(unsynced ? 'pending' : 'live', unsynced);
  } catch (err) {
    console.warn('Sync failed:', err);
    updateUI();
    setSyncState('offline');
  } finally {
    syncInFlight = false;
  }
}

// Client-Side Canvas Image Compression (~50-80KB JPEG)
function compressPhoto(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = e => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_DIM = 800;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_DIM) {
            height = Math.round((height * MAX_DIM) / width);
            width = MAX_DIM;
          }
        } else {
          if (height > MAX_DIM) {
            width = Math.round((width * MAX_DIM) / height);
            height = MAX_DIM;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.7));
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// Lightbox Quick Look
function openLightbox(imgSrc, caption) {
  lightboxImg.src = imgSrc;
  lightboxCaption.textContent = caption;
  photoLightbox.classList.add('open');
}

function closeLightbox() {
  photoLightbox.classList.remove('open');
  lightboxImg.src = '';
}

// Vendor Directory Management
function renderVendors(filter = currentVendorFilter) {
  currentVendorFilter = filter;

  // 1. Update filter counts
  const total = vendors.length;
  const freeCount = vendors.filter(v => v.status === 'Free').length;
  const paidCount = vendors.filter(v => v.status === 'Paid').length;
  const followCount = vendors.filter(v => v.status === 'Follow Up').length;
  const rejectCount = vendors.filter(v => v.status === 'Reject').length;

  if (countAllEl) countAllEl.textContent = total;
  if (countFreeEl) countFreeEl.textContent = freeCount;
  if (countPaidEl) countPaidEl.textContent = paidCount;
  if (countFollowUpEl) countFollowUpEl.textContent = followCount;
  if (countRejectEl) countRejectEl.textContent = rejectCount;

  // 2. Filter vendors
  const filtered = filter === 'All'
    ? vendors
    : vendors.filter(v => v.status === filter);

  if (!vendorsContainer) return;

  if (filtered.length === 0) {
    vendorsContainer.innerHTML = `
      <div class="card" style="padding: 32px 20px; text-align: center;">
        <p style="font-size: 15px; font-weight: 600; color: var(--text-primary); margin-bottom: 4px;">No Cafes Found</p>
        <p style="font-size: 13px; color: var(--text-secondary);">No cafe vendors marked with status "${escapeHtml(filter)}".</p>
      </div>
    `;
    return;
  }

  // 3. Group by Location
  const grouped = {};
  filtered.forEach(v => {
    if (!grouped[v.locationId]) grouped[v.locationId] = [];
    grouped[v.locationId].push(v);
  });

  // Sort locations by UM_LOCATIONS order
  const sortedLocIds = Object.keys(grouped).sort((a, b) => {
    const idxA = UM_LOCATIONS.findIndex(l => l.id === a);
    const idxB = UM_LOCATIONS.findIndex(l => l.id === b);
    return (idxA >= 0 ? idxA : 999) - (idxB >= 0 ? idxB : 999);
  });

  vendorsContainer.innerHTML = sortedLocIds.map(locId => {
    const loc = LOCATIONS_MAP[locId] || { code: locId.toUpperCase(), name: locId };
    const locVendors = grouped[locId];

    const vendorRows = locVendors.map(v => {
      const statusClass = (v.status || '').toLowerCase().replace(/\s+/g, '');
      const detail = [v.contact].filter(Boolean).join(' · ');
      return `
        <li class="ios-row vendor-row" data-vendor-id="${v.id}" role="button" tabindex="0">
          <div class="ios-row-main">
            <span class="ios-row-title">${escapeHtml(v.name)}</span>
            <span class="ios-row-status status-${statusClass}">${escapeHtml(v.status)}${detail ? `<i> · ${escapeHtml(detail)}</i>` : ''}</span>
            ${v.requirement ? `<span class="ios-row-sub">${escapeHtml(v.requirement)}</span>` : ''}
          </div>
          <button type="button" class="row-log-btn" data-loc-id="${locId}" data-vendor-id="${v.id}" aria-label="Log pickup for ${escapeHtml(v.name)}">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          </button>
        </li>
      `;
    }).join('');

    return `
      <section class="ios-group">
        <h3 class="ios-group-title"><span>${loc.code}${loc.type === 'faculty' && loc.name !== loc.code ? ` · ${escapeHtml(loc.name)}` : ''}</span>
          <button type="button" class="kk-add-btn" data-loc-id="${locId}">Add</button></h3>
        <ul class="ios-list">${vendorRows}</ul>
      </section>
    `;
  }).join('');

  // Attach dynamic row events
  vendorsContainer.querySelectorAll('.row-log-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      openSheetWithLocation(btn.dataset.locId, btn.dataset.vendorId);
    });
  });

  vendorsContainer.querySelectorAll('.vendor-row').forEach(row => {
    const open = () => openVendorSheet(row.dataset.vendorId);
    row.addEventListener('click', open);
    row.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  });

  vendorsContainer.querySelectorAll('.kk-add-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      openVendorSheet(null, btn.dataset.locId);
    });
  });
}

// Vendor Selection in Log Pickup Sheet
function updateVendorSelectOptions(locationId, preselectedVendorId = '') {
  if (!vendorSelect) return;
  vendorSelect.innerHTML = '';

  // Default option
  const defaultOpt = document.createElement('option');
  defaultOpt.value = '';
  defaultOpt.textContent = 'General Stall (Unspecified)';
  vendorSelect.appendChild(defaultOpt);

  const locVendors = vendors.filter(v => v.locationId === locationId);
  locVendors.forEach(v => {
    const opt = document.createElement('option');
    opt.value = v.id;
    opt.textContent = `${v.name} (${v.status})`;
    vendorSelect.appendChild(opt);
  });

  if (preselectedVendorId && locVendors.some(v => v.id === preselectedVendorId)) {
    vendorSelect.value = preselectedVendorId;
  } else {
    vendorSelect.value = '';
  }

  updateVendorRequirementHint();
}

function updateVendorRequirementHint() {
  if (!vendorRequirementHint || !vendorSelect) return;
  const vendorId = vendorSelect.value;
  if (!vendorId) {
    vendorRequirementHint.hidden = true;
    vendorRequirementHint.innerHTML = '';
    return;
  }

  const v = vendors.find(item => item.id === vendorId);
  if (v) {
    vendorRequirementHint.hidden = false;
    vendorRequirementHint.innerHTML = `
      <strong>${escapeHtml(v.status)}</strong>: ${escapeHtml(v.requirement || 'No special requirements')}
      ${v.contact ? ` • 📞 ${escapeHtml(v.contact)}` : ''}
    `;
  } else {
    vendorRequirementHint.hidden = true;
    vendorRequirementHint.innerHTML = '';
  }
}

// Vendor Modal Open / Close
function openVendorSheet(vendorId = null, defaultLocationId = null) {
  if (vendorId) {
    const v = vendors.find(item => item.id === vendorId);
    if (!v) return;
    vendorSheetHeading.textContent = 'Edit Cafe Vendor';
    vendorEditId.value = v.id;
    vendorLocationSelect.value = v.locationId;
    vendorNameInput.value = v.name;
    vendorRequirementInput.value = v.requirement || '';
    vendorContactInput.value = v.contact || '';
    setVendorStatusChip(v.status || 'Free');
    deleteVendorBtn.hidden = false;
  } else {
    vendorSheetHeading.textContent = 'Add Cafe Vendor';
    vendorEditId.value = '';
    vendorLocationSelect.value = defaultLocationId || 'kk2';
    vendorNameInput.value = '';
    vendorRequirementInput.value = '';
    vendorContactInput.value = '';
    setVendorStatusChip('Free');
    deleteVendorBtn.hidden = true;
  }

  vendorSheetBackdrop.classList.add('visible');
  vendorSheet.classList.add('open');
}

function closeVendorSheet() {
  vendorSheetBackdrop.classList.remove('visible');
  vendorSheet.classList.remove('open');
}

function setVendorStatusChip(status) {
  selectedVendorStatus = status;
  if (!vendorStatusChips) return;
  vendorStatusChips.querySelectorAll('.status-chip').forEach(btn => {
    if (btn.dataset.status === status) {
      btn.classList.add('selected');
    } else {
      btn.classList.remove('selected');
    }
  });
}

// ---- Programme calendar: Week 3 starts Mon 19 Oct 2026; mid-semester break 30 Nov - 6 Dec has no week ----
const DAY_MS = 86400000;
const WEEK3_START = new Date('2026-10-19T00:00:00+08:00').getTime();
const BREAK_START = new Date('2026-11-30T00:00:00+08:00').getTime();
const BREAK_END = new Date('2026-12-07T00:00:00+08:00').getTime();
const FIRST_WEEK = 3, LAST_WEEK = 9;
const WEEKLY_PACE = TARGET_KG / (LAST_WEEK - FIRST_WEEK + 1); // 25 kg per week

function weekOf(ts) {
  if (ts < WEEK3_START || (ts >= BREAK_START && ts < BREAK_END)) return null;
  const idx = Math.floor((ts - WEEK3_START) / (7 * DAY_MS));
  return FIRST_WEEK + idx - (ts >= BREAK_END ? 1 : 0);
}
function weekStartMs(n) {
  const idx = n - FIRST_WEEK + (n >= 9 ? 1 : 0);
  return WEEK3_START + idx * 7 * DAY_MS;
}
function weekRangeLabel(n) {
  const a = new Date(weekStartMs(n)), b = new Date(weekStartMs(n) + 6 * DAY_MS);
  const m = d => d.toLocaleDateString('en-GB', { month: 'short' });
  return a.getMonth() === b.getMonth() ? `${a.getDate()}–${b.getDate()} ${m(b)}` : `${a.getDate()} ${m(a)} – ${b.getDate()} ${m(b)}`;
}

// Weight scale: grey (none) -> light -> deep green as the weight gets heavier
function weightT(kg, max) { return Math.max(0, Math.min(1, kg / (max || 1))); }
function weightFill(t) { return `rgba(36, 138, 61, ${(0.14 + 0.86 * t).toFixed(2)})`; }
// Badges behind text keep a capped tint so the dark label is always readable and identical on every row
function badgeFill(t) { return `rgba(36, 138, 61, ${(0.10 + 0.26 * t).toFixed(2)})`; }

// ---- Goal ring + impact pictograms ----
const GOAL_LEN = 2 * Math.PI * 52;
function setGoalRing(frac, pctText) {
  const ring = $('#goalRing');
  const pct = $('#goalPct');
  if (!ring) return;
  ring.style.strokeDasharray = GOAL_LEN;
  ring.style.strokeDashoffset = GOAL_LEN * (1 - Math.max(0, Math.min(1, frac)));
  if (pct) pct.textContent = pctText;
}
// One row of icons: `count` can be fractional (the last icon is clipped to the remainder)
function pictoHtml(symbol, count, w, h, max = 120, minFrac = 0.15) {
  const full = Math.min(Math.floor(count), max);
  const frac = count - Math.floor(count);
  let html = '';
  for (let i = 0; i < full; i++) html += `<svg class="picto" width="${w}" height="${h}"><use href="#${symbol}"/></svg>`;
  if (frac >= minFrac && full < max) {
    html += `<span class="picto-part" style="width:${(w * frac).toFixed(1)}px;height:${h}px"><svg class="picto" width="${w}" height="${h}"><use href="#${symbol}"/></svg></span>`;
  }
  return html;
}
function pictogram(el, symbol, count, w, h) { if (el) el.innerHTML = pictoHtml(symbol, count, w, h); }
function renderImpactGauges(total, imp) {
  const sub = $('#progressSubtitle');
  if (sub) {
    if (records.length) {
      const ts = records.map(r => r.timestamp);
      const fmt = t => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
      const w1 = weekOf(Math.min(...ts)), w2 = weekOf(Math.max(...ts));
      sub.textContent = `${w1 != null && w2 != null ? (w1 === w2 ? `Week ${w1} · ` : `Weeks ${w1}–${w2} · `) : ''}${fmt(Math.min(...ts))} – ${fmt(Math.max(...ts))} ${new Date(Math.max(...ts)).getFullYear()}`;
    } else sub.textContent = 'No pickups yet';
  }
  const goal = total / TARGET_KG;
  setGoalRing(goal, `${Math.round(goal * 100)}%`);
  $('#goalKg').textContent = total.toFixed(2);
  const delta = total - TARGET_KG;
  $('#goalDelta').textContent = delta >= 0 ? `${delta.toFixed(2)} kg over goal` : `${(-delta).toFixed(2)} kg to go`;

  const pools = imp.waterKl / 2500;       // Olympic pool = 2,500 kL
  const trees = imp.co2 / 21;             // one tree absorbs ~21 kg CO2 a year
  const tanks = imp.bio / 50;             // one car tank ~ 50 L
  const set = (id, t) => { const e = $('#' + id); if (e) e.textContent = t; };
  set('waterEq', `≈ ${Math.round(pools)} Olympic swimming pools`);
  set('co2Eq', `≈ what ${Math.round(trees)} trees absorb in a year`);
  set('bioEq', `≈ ${tanks.toFixed(1)} full car tanks`);
  pictogram($('#waterPictos'), 'i-pool', pools, 26, 13);
  pictogram($('#co2Pictos'), 'i-tree', trees, 14, 17);
  pictogram($('#bioPictos'), 'i-fuel', tanks, 18, 21);
}

// ---- Weekly bars (Week 3 - Week 9, break excluded) ----
function renderWeeklyChart() {
  const el = $('#weekChart');
  if (!el) return;
  const totals = {};
  let lastWeek = LAST_WEEK;
  records.forEach(r => {
    const n = weekOf(r.timestamp);
    if (n == null) return;
    totals[n] = (totals[n] || 0) + r.kg;
    lastWeek = Math.max(lastWeek, n);
  });
  const weeks = [];
  for (let n = FIRST_WEEK; n <= lastWeek; n++) weeks.push({ n, kg: totals[n] || 0 });
  const metCount = weeks.filter(w => w.kg >= WEEKLY_PACE).length;
  const paceText = $('#weekPaceText'), paceDots = $('#paceDots');
  if (paceText) paceText.textContent = `${metCount} of ${weeks.length} weeks at 25 kg pace`;
  if (paceDots) paceDots.innerHTML = weeks.map(w => `<i class="${w.kg >= WEEKLY_PACE ? 'on' : ''}"></i>`).join('');
  const CHART_H = 200;
  const max = Math.max(...weeks.map(w => w.kg), WEEKLY_PACE * 1.15);
  const pacePx = Math.round((WEEKLY_PACE / max) * CHART_H);
  el.innerHTML = `<div class="pace-line" style="bottom:${pacePx + 38}px"><span>25</span></div>` + weeks.map(w => {
    const h = w.kg > 0 ? Math.max(4, Math.round((w.kg / max) * CHART_H)) : 3;
    const met = w.kg >= WEEKLY_PACE;
    return `<div class="week-col${w.kg ? '' : ' empty'}${met ? ' met' : ''}">
      <span class="week-kg">${w.kg ? w.kg.toFixed(2) : '–'}</span>
      <div class="week-bar" style="height:${h}px"></div>
      <span class="week-label">W${w.n}</span>
      <span class="week-date">${new Date(weekStartMs(w.n)).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span>
    </div>`;
  }).join('');
}

// ---- Colleges donut: each college's share of everything collected ----
function renderDonut(list, total) {
  const svg = $('#donutSvg'), legend = $('#donutLegend');
  if (!svg || !legend) return;
  const card = svg.closest('.donut-card'); if (card) card.hidden = !list.length;
  $('#donutTotal').textContent = total.toFixed(2);
  const R = 46, C = 2 * Math.PI * R, GAP = 2.5;
  let offset = 0;
  const color = i => `rgba(36, 138, 61, ${Math.max(0.2, 1 - i * 0.13).toFixed(2)})`;
  svg.innerHTML = `<circle cx="60" cy="60" r="${R}" fill="none" stroke="rgba(118,118,128,0.12)" stroke-width="14"/>` +
    list.map((l, i) => {
      const len = (l.total / total) * C;
      const seg = `<circle cx="60" cy="60" r="${R}" fill="none" stroke="${color(i)}" stroke-width="14"
        stroke-dasharray="${Math.max(0, len - GAP).toFixed(2)} ${(C - Math.max(0, len - GAP)).toFixed(2)}"
        stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 60 60)"/>`;
      offset += len;
      return seg;
    }).join('');
  legend.innerHTML = list.map((l, i) =>
    `<li><i style="background:${color(i)}"></i><span>${l.code}</span><b>${Math.round((l.total / total) * 100)}%</b></li>`).join('');
}

// ---- Records (grouped by week, weight badge on every row) ----
function renderRecords() {
  const el = activityListEl;
  if (!el) return;
  const sub = $('#recordsSubtitle');
  const total = records.reduce((s, r) => s + r.kg, 0);
  if (sub) sub.textContent = `${records.length} pickups · ${total.toFixed(2)} kg`;
  if (!records.length) { el.innerHTML = '<div class="empty-state">No pickups yet. Tap Log Pickup to add the first one.</div>'; return; }

  const maxPickup = Math.max(...records.map(r => r.kg), 1);
  const groups = new Map();
  [...records].sort((a, b) => b.timestamp - a.timestamp).forEach(r => {
    const n = weekOf(r.timestamp);
    const key = n == null ? 'other' : n;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(r);
  });
  const keys = [...groups.keys()].sort((a, b) => (a === 'other' ? -1 : b === 'other' ? 1 : b - a));
  el.innerHTML = keys.map(key => {
    const rows = groups.get(key);
    const sum = rows.reduce((s, r) => s + r.kg, 0);
    const title = key === 'other' ? 'Outside programme weeks' : `Week ${key} · ${weekRangeLabel(key)}`;
    return `<section class="ios-group">
      <h3 class="ios-group-title"><span>${title}</span><span>${sum.toFixed(2)} kg</span></h3>
      <ul class="ios-list">${rows.map(r => {
        const loc = LOCATIONS_MAP[r.locationId] || { code: r.locationId };
        const t = weightT(r.kg, maxPickup);
        const date = new Date(r.timestamp).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
        const stall = r.vendorName ? ` · ${escapeHtml(r.vendorName)}` : '';
        const note = r.notes && !/^Week \d+ collection$/.test(r.notes) ? ` · ${escapeHtml(r.notes)}` : '';
        return `<li class="rec-row">
          <div class="kg-badge" style="background:${badgeFill(t)}"><b>${r.kg.toFixed(2)}</b><small>kg</small></div>
          <div class="rec-main"><span class="rec-title">${loc.code}${stall}</span><span class="rec-meta">${escapeHtml(r.collector || '')} · ${date}${note}</span></div>
          <div class="rec-cans" title="1 can = 5 kg">${pictoHtml('i-can', r.kg / 5, 12, 15, 6, 0.3)}</div>
        </li>`;
      }).join('')}</ul>
    </section>`;
  }).join('');
}

// UI Metrics & Feeds Update
function updateUI() {
  // Older cached records may store weight as a string; one bad value must not break the map
  records.forEach(r => { r.kg = Number(r.kg) || 0; r.collector = canonicalName(r.collector); });
  const total = records.reduce((sum, r) => sum + Number(r.kg), 0);
  const roundedTotal = Math.round(total * 100) / 100;
  const pct = Math.min(100, Math.round((roundedTotal / TARGET_KG) * 1000) / 10);
  const remaining = Math.max(0, Math.round((TARGET_KG - roundedTotal) * 100) / 100);

  // Dynamic Island
  totalKgEl.textContent = roundedTotal.toFixed(2);
  progressFillEl.style.width = `${pct}%`;
  percentBadgeEl.textContent = `${pct.toFixed(1)}%`;
  remainingTextEl.textContent = `${remaining.toFixed(2)} kg left`;
  paceTextEl.textContent = roundedTotal > 0 ? `Target: Week 9` : `Ready`;

  // CS Metrics
  const imp = calcImpact(roundedTotal);
  co2ValEl.textContent = imp.co2.toFixed(1);
  bioValEl.textContent = imp.bio.toFixed(1);
  waterValEl.textContent = imp.waterKl.toLocaleString();
  renderImpactGauges(total, imp);
  renderWeeklyChart();

  // Location Totals
  const locationTotals = {};
  UM_LOCATIONS.forEach(loc => { locationTotals[loc.id] = 0; });
  records.forEach(r => {
    locationTotals[r.locationId] = (locationTotals[r.locationId] || 0) + Number(r.kg);
  });

  lastLocationTotals = locationTotals;

  // Leaderboard (Colleges tab)
  const sortedLocations = [...UM_LOCATIONS]
    .map(loc => ({ ...loc, total: Math.round((locationTotals[loc.id] || 0) * 100) / 100 }))
    .sort((a, b) => b.total - a.total);
  const boardMax = Math.max(...sortedLocations.map(l => l.total), 1);
  leaderboardListEl.innerHTML = sortedLocations
    .filter(l => l.total > 0)
    .map((l, idx) => `
      <li class="board-item">
        <span class="rank-badge">${idx + 1}</span>
        <span class="board-name">${l.code}</span>
        <div class="board-track"><div class="board-fill" style="width:${Math.max(4, (l.total / boardMax) * 100)}%;background:${weightFill(weightT(l.total, boardMax))}"></div></div>
        <span class="board-kg">${l.total.toFixed(2)}<small> kg</small></span>
      </li>
    `).join('') || '<li class="empty-state">No collections yet</li>';

  renderRecords();
  renderDonut(sortedLocations.filter(l => l.total > 0), total);

  // Map Markers & Popups Update
  UM_LOCATIONS.forEach(loc => {
    const total = locationTotals[loc.id] || 0;
    const marker = markers[loc.id];
    if (marker) {
      const el = marker.getElement();
      if (el) {
        const dot = el.querySelector('.marker-dot');
        const lbl = el.querySelector('.marker-label');
        const t = weightT(total, Math.max(...Object.values(locationTotals), 1));
        const size = total > 0 ? Math.round(14 + 18 * t) : 12;
        dotSizes[loc.id] = size;
        dot.style.width = dot.style.height = size + 'px';
        dot.style.marginTop = (8 - size / 2) + 'px';
        lbl.style.setProperty('--r', size / 2 + 'px');
        if (total > 0) {
          dot.classList.add('active');
          dot.style.background = weightFill(Math.max(0.35, t));
          lbl.innerHTML = `<b>${loc.code}</b> <span>${total.toFixed(2)} kg</span>`;
        } else {
          dot.classList.remove('active');
          dot.style.background = '';
          lbl.innerHTML = `<b>${loc.code}</b>`;
        }
      }

      // Popup: collected weight is the hero
      const locRecords = records.filter(r => r.locationId === loc.id);
      const lastTs = locRecords.length ? Math.max(...locRecords.map(r => r.timestamp)) : 0;
      const lastLabel = lastTs ? new Date(lastTs).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : '';
      const metaLine = locRecords.length
        ? `${locRecords.length} pickup${locRecords.length > 1 ? 's' : ''} · last ${lastLabel}`
        : 'No pickups yet';
      const locVendors = vendors.filter(v => v.locationId === loc.id);
      const vendorsHtml = locVendors.length ? `
        <ul class="pop-stalls">
          ${locVendors.map(v => `
            <li><span class="pop-dot dot-${(v.status || '').toLowerCase().replace(/\s+/g, '')}"></span>
              <span class="pop-stall-name">${escapeHtml(v.name)}</span>
              <span class="pop-stall-status">${escapeHtml(v.status)}</span></li>`).join('')}
        </ul>` : '';
      const fullName = loc.type !== 'residential' && loc.name !== loc.code ? escapeHtml(loc.name) : 'Residential college';
      const popupContent = `
        <div class="pop">
          <div class="pop-eyebrow">${loc.code} · ${fullName}</div>
          <div class="pop-weight${total > 0 ? '' : ' zero'}"><span>${total.toFixed(2)}</span><small>kg</small></div>
          <div class="pop-meta">${metaLine}</div>
          ${vendorsHtml}
          <div class="pop-actions">
            <button type="button" class="pop-btn primary" onclick="window.ucoApp.openLog('${loc.id}')">Log pickup</button>
            <button type="button" class="pop-btn" onclick="window.ucoApp.openAddVendor('${loc.id}')">Add cafe</button>
          </div>
        </div>
      `;

      marker.unbindPopup();
      marker.bindPopup(popupContent, { maxWidth: 300, minWidth: 250, closeButton: false, className: 'uco-popup', autoPan: false });
    }
  });
  declutterLabels();
}

// Hide map labels that would overlap each other. Dots always stay visible; labels are
// placed in priority order (most oil collected first) and dropped if they collide.
let lastLocationTotals = {};
const dotSizes = {};
function declutterLabels() {
  if (!map) return;
  const zoom = map.getZoom();
  const items = UM_LOCATIONS.map(loc => {
    const m = markers[loc.id];
    const el = m && m.getElement();
    if (!el) return null;
    const lbl = el.querySelector('.marker-label');
    if (!lbl) return null;
    const pt = map.latLngToContainerPoint(m.getLatLng());
    return { id: loc.id, lbl, pt, total: lastLocationTotals[loc.id] || 0 };
  }).filter(Boolean);

  // Every dot is an obstacle (for labels of OTHER pins); owner stops a label colliding with its own dot
  const radius = i => (dotSizes[i.id] || 12) / 2 + 3;
  const placed = items.map((i, idx) => { const r = radius(i); return { owner: idx, x1: i.pt.x - r, y1: i.pt.y - r, x2: i.pt.x + r, y2: i.pt.y + r }; });
  items.forEach((i, idx) => { i.idx = idx; });
  const hit = (a, b) => a.x1 < b.x2 + 4 && a.x2 > b.x1 - 4 && a.y1 < b.y2 + 4 && a.y2 > b.y1 - 4;

  const size = map.getSize();
  items.sort((a, b) => b.total - a.total).forEach(i => {
    const w = i.lbl.offsetWidth || 70, h = i.lbl.offsetHeight || 20;
    const { x, y } = i.pt;
    // Try below, above, right, left of the dot; keep the first slot that is on screen and free
    const r = (dotSizes[i.id] || 12) / 2;
    const slots = [
      ['', x - w / 2, y + r + 2],
      ['pos-above', x - w / 2, y - r - 2 - h],
      ['pos-right', x + r + 4, y - h / 2],
      ['pos-left', x - r - 4 - w, y - h / 2]
    ];
    const wanted = true; // empty pins keep a name label too, but only where there is room (strict pass)
    let chosen = null;
    if (wanted) {
      const fits = ([, x1, y1]) => {
        const rect = { owner: i.idx, x1, y1, x2: x1 + w, y2: y1 + h };
        const onScreen = rect.x1 > 6 && rect.x2 < size.x - 6 && rect.y1 > 96 && rect.y2 < size.y - 96;
        return onScreen ? rect : null;
      };
      // Pass 1: clear of every other dot and label. Pass 2 (labels with oil only): clear of other labels,
      // allowed to sit near a neighbouring dot, so a collected weight is never left unlabelled.
      for (const pass of i.total > 0 ? [1, 2] : [1]) {
        for (const slot of slots) {
          const rect = fits(slot);
          const blockers = pass === 1 ? placed : placed.filter(p => p.isLabel);
          if (rect && !blockers.some(p => p.owner !== i.idx && hit(rect, p))) { chosen = { cls: slot[0], rect }; break; }
        }
        if (chosen) break;
      }
    }
    i.lbl.classList.remove('pos-above', 'pos-right', 'pos-left');
    i.lbl.classList.toggle('is-hidden', !chosen);
    if (chosen) {
      if (chosen.cls) i.lbl.classList.add(chosen.cls);
      placed.push({ ...chosen.rect, isLabel: true });
    }
  });
}

// Leaflet Map Init
function initMap() {
  const center = [3.1245, 101.6535]; // Central Universiti Malaya
  map = L.map('map', {
    zoomControl: false,
    attributionControl: true
  }).setView(center, 15);

  // Clean, light, minimalist basemap (CARTO Positron: white land, soft grey roads; keyless)
  // Standard OSM tiles (keyless), colour-graded to a pale minimalist look in CSS (.leaflet-tile-pane)
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap',
    maxZoom: 19
  }).addTo(map);
  map.attributionControl.setPrefix(false);

  // Centre every opened popup in the free space between the floating header and the dock
  map.on('popupopen', e => {
    setTimeout(() => {
      const el = e.popup.getElement();
      if (!el) return;
      const island = $('#island'), dock = $('#bottomDock');
      const top = (island ? island.getBoundingClientRect().bottom : 0) + 12;
      const bottom = map.getSize().y - (dock ? dock.getBoundingClientRect().top : map.getSize().y) + 12;
      const size = map.getSize();
      const h = el.offsetHeight + 14; // popup + tip
      const freeH = size.y - top - bottom;
      const targetY = top + Math.max(0, (freeH - h) / 2) + h;
      const pt = map.latLngToContainerPoint(e.popup.getLatLng());
      map.panBy([pt.x - size.x / 2, pt.y - targetY], { animate: true, duration: 0.35 });
    }, 0);
  });
  map.on('zoomend moveend', declutterLabels);

  // Add markers for all UM Locations
  UM_LOCATIONS.forEach(loc => {
    const icon = L.divIcon({
      className: 'map-marker-pin',
      html: `
        <div class="marker-dot"></div>
        <div class="marker-label">${loc.code}</div>
      `,
      iconSize: [60, 36],
      iconAnchor: [30, 8]
    });

    const marker = L.marker(loc.coords, { icon }).addTo(map);
    markers[loc.id] = marker;
  });
}

// Today's date in the phone's own timezone (toISOString would give yesterday's date before 8 am in Malaysia)
function localDateStr(d = new Date()) {
  const p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

// Bottom Sheet Open/Close
function openSheetWithLocation(locationId, vendorId = '') {
  if (locationId) {
    locationSelect.value = locationId;
    updateVendorSelectOptions(locationId, vendorId);
  }
  const dateInput = $('#dateInput');
  if (dateInput) {
    dateInput.value = localDateStr();
  }
  clearPhotoInput();
  weightInput.value = '';
  notesInput.value = '';
  sheetBackdrop.classList.add('visible');
  logSheet.classList.add('open');
}

function closeSheet() {
  sheetBackdrop.classList.remove('visible');
  logSheet.classList.remove('open');
  clearPhotoInput();
  const dateInput = $('#dateInput');
  if (dateInput) {
    dateInput.value = localDateStr();
  }
}

function clearPhotoInput() {
  currentCompressedPhoto = '';
  photoInput.value = '';
  photoPreviewBox.hidden = true;
  photoPrompt.hidden = false;
  photoPreviewImg.src = '';
}

// Setup Forms, Listeners & Navigation
function setupApp() {
  // Populate Location Dropdown in Pickup Sheet
  const resGroup = document.createElement('optgroup');
  resGroup.label = 'Residential Colleges';
  const facGroup = document.createElement('optgroup');
  facGroup.label = 'Faculty Cafeterias';

  // Populate Location Dropdown in Vendor Sheet
  const vendorResGroup = document.createElement('optgroup');
  vendorResGroup.label = 'Residential Colleges';
  const vendorFacGroup = document.createElement('optgroup');
  vendorFacGroup.label = 'Faculty Cafeterias';

  UM_LOCATIONS.forEach(loc => {
    const label = loc.type === 'residential' || loc.name === loc.code ? loc.code : `${loc.code} — ${loc.name}`;

    const opt = document.createElement('option');
    opt.value = loc.id;
    opt.textContent = label;
    if (loc.type === 'residential') resGroup.appendChild(opt);
    else facGroup.appendChild(opt);

    const vOpt = document.createElement('option');
    vOpt.value = loc.id;
    vOpt.textContent = label;
    if (loc.type === 'residential') vendorResGroup.appendChild(vOpt);
    else vendorFacGroup.appendChild(vOpt);
  });

  locationSelect.appendChild(resGroup);
  locationSelect.appendChild(facGroup);

  vendorLocationSelect.appendChild(vendorResGroup);
  vendorLocationSelect.appendChild(vendorFacGroup);

  // Location select change updates vendor options
  locationSelect.addEventListener('change', () => {
    updateVendorSelectOptions(locationSelect.value);
  });

  vendorSelect.addEventListener('change', () => {
    updateVendorRequirementHint();
  });

  // Populate Collector Chips
  const collectorBox = $('#collectorChips');
  collectorBox.innerHTML = TEAM_MEMBERS.map(name => `
    <button type="button" class="chip ${name === selectedCollector ? 'selected' : ''}" data-collector="${name}">
      ${name}
    </button>
  `).join('');

  collectorBox.addEventListener('click', e => {
    const btn = e.target.closest('[data-collector]');
    if (!btn) return;
    selectedCollector = btn.dataset.collector;
    collectorBox.querySelectorAll('.chip').forEach(c => c.classList.remove('selected'));
    btn.classList.add('selected');
  });

  // Populate Tag Chips
  const tagBox = $('#tagChips');
  tagBox.innerHTML = TAGS.map(tag => `
    <button type="button" class="chip ${tag === selectedTag ? 'selected' : ''}" data-tag="${tag}">
      ${tag}
    </button>
  `).join('');

  tagBox.addEventListener('click', e => {
    const btn = e.target.closest('[data-tag]');
    if (!btn) return;
    selectedTag = btn.dataset.tag;
    tagBox.querySelectorAll('.chip').forEach(c => c.classList.remove('selected'));
    btn.classList.add('selected');
  });

  // Weight: always show two decimals once the field loses focus
  weightInput.addEventListener('blur', () => {
    const v = parseFloat(weightInput.value);
    if (v > 0) weightInput.value = (Math.round(v * 100) / 100).toFixed(2);
  });

  // Photo Input Handling
  photoInput.addEventListener('change', async e => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      showToast('Processing photo...');
      currentCompressedPhoto = await compressPhoto(file);
      photoPreviewImg.src = currentCompressedPhoto;
      photoPrompt.hidden = true;
      photoPreviewBox.hidden = false;
      showToast('Photo added');
    } catch (err) {
      showToast('Error attaching photo');
      console.error(err);
    }
  });

  removePhotoBtn.addEventListener('click', e => {
    e.stopPropagation();
    clearPhotoInput();
  });

  // Lightbox Close
  closeLightboxBtn.addEventListener('click', closeLightbox);
  lightboxScrim.addEventListener('click', closeLightbox);

  // Pickup Form Submit
  pickupForm.addEventListener('submit', async e => {
    e.preventDefault();
    const kg = parseFloat(weightInput.value);
    if (!kg || kg <= 0) return;
    if (kg > 500) {
      showToast('Maximum 500 kg per entry');
      return;
    }

    const locId = locationSelect.value;
    const vId = vendorSelect.value;
    const vObj = vendors.find(v => v.id === vId);

    const dateInput = $('#dateInput');
    const chosenDate = dateInput ? dateInput.value : '';
    const recordTimestamp = chosenDate
      ? new Date(chosenDate + 'T12:00:00').getTime()
      : Date.now();

    const newRecord = {
      id: 'rec-' + Date.now(),
      locationId: locId,
      vendorId: vId || null,
      vendorName: vObj ? vObj.name : '',
      kg: Math.round(kg * 100) / 100,
      collector: selectedCollector,
      tag: selectedTag,
      notes: notesInput.value.trim(),
      photo: currentCompressedPhoto,
      timestamp: recordTimestamp
    };

    records.push(newRecord);
    records.sort((a, b) => a.timestamp - b.timestamp);
    saveRecordsStorage();
    updateUI();
    closeSheet();
    notesInput.value = '';
    const locTitle = LOCATIONS_MAP[newRecord.locationId].code;
    const stallTitle = newRecord.vendorName ? ` (${newRecord.vendorName})` : '';
    showToast(`Saved ${newRecord.kg} kg at ${locTitle}${stallTitle}`);

    const result = await pushRecordToCloud(newRecord);
    if (result === 'ok') {
      setSyncState('live');
    } else if (cloudEndpoint) {
      setSyncState('pending', 1);
      showToast('Not uploaded yet — kept on this phone, will retry automatically');
    }
  });

  // Sheet Controls
  $('#openLogBtn').addEventListener('click', () => openSheetWithLocation(locationSelect.value || 'kk2'));
  $('#closeSheetBtn').addEventListener('click', closeSheet);
  sheetBackdrop.addEventListener('click', closeSheet);

  // Vendor Sheet Controls
  if (addNewVendorBtn) {
    addNewVendorBtn.addEventListener('click', () => openVendorSheet());
  }
  if (closeVendorSheetBtn) {
    closeVendorSheetBtn.addEventListener('click', closeVendorSheet);
  }
  if (vendorSheetBackdrop) {
    vendorSheetBackdrop.addEventListener('click', closeVendorSheet);
  }

  // Vendor Status Chips Selection
  if (vendorStatusChips) {
    vendorStatusChips.addEventListener('click', e => {
      const btn = e.target.closest('[data-status]');
      if (!btn) return;
      setVendorStatusChip(btn.dataset.status);
    });
  }

  // Vendor Form Submit (Add or Edit)
  if (vendorForm) {
    vendorForm.addEventListener('submit', e => {
      e.preventDefault();
      const name = vendorNameInput.value.trim();
      if (!name) return;

      const editId = vendorEditId.value;
      const locId = vendorLocationSelect.value;
      const req = vendorRequirementInput.value.trim();
      const contact = vendorContactInput.value.trim();

      if (editId) {
        // Edit existing
        const idx = vendors.findIndex(v => v.id === editId);
        if (idx >= 0) {
          vendors[idx] = {
            ...vendors[idx],
            locationId: locId,
            name,
            status: selectedVendorStatus,
            requirement: req,
            contact,
            updatedAt: Date.now()
          };
          pushVendorToCloud(vendors[idx]);
        }
      } else {
        // Add new
        const newVendor = {
          id: 'v-' + Date.now(),
          locationId: locId,
          name,
          status: selectedVendorStatus,
          requirement: req,
          contact,
          updatedAt: Date.now()
        };
        vendors.push(newVendor);
        pushVendorToCloud(newVendor);
      }

      saveVendorsStorage();
      renderVendors();
      updateUI();
      updateVendorSelectOptions(locationSelect.value);
      closeVendorSheet();
      showToast(`Saved cafe stall: ${name}`);
    });
  }

  // Delete Vendor Button (Requires Security PIN)
  if (deleteVendorBtn) {
    deleteVendorBtn.addEventListener('click', () => {
      const editId = vendorEditId.value;
      if (!editId) return;

      const toDelete = vendors.find(v => v.id === editId);
      const inputPin = prompt(`Security PIN Required:\nEnter Team PIN to delete stall "${toDelete ? toDelete.name : ''}":`);
      if (inputPin === null) return;

      const expectedPin = DEFAULT_PIN;
      if (inputPin.trim() !== expectedPin) {
        showToast('Incorrect PIN — deletion cancelled');
        return;
      }

      vendors = vendors.filter(v => v.id !== editId);
      saveVendorsStorage();
      renderVendors();
      updateUI();
      updateVendorSelectOptions(locationSelect.value);
      closeVendorSheet();

      if (toDelete) {
        deleteInCloud('vendor', editId, inputPin.trim());
        showToast(`Removed stall: ${toDelete.name}`);
      }
    });
  }

  // Status Filter Bar in Cafes Directory
  if (statusFilterBar) {
    statusFilterBar.addEventListener('click', e => {
      const btn = e.target.closest('[data-filter]');
      if (!btn) return;
      statusFilterBar.querySelectorAll('.seg').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      renderVendors(btn.dataset.filter);
    });
  }

  document.body.classList.add('on-map');
  document.body.dataset.tab = 'map';

  // Progress: Goal / Impact switch
  const progressSeg = $('#progressSeg');
  if (progressSeg) progressSeg.addEventListener('click', e => {
    const btn = e.target.closest('[data-pane]');
    if (!btn) return;
    progressSeg.querySelectorAll('.seg').forEach(b => b.classList.toggle('active', b === btn));
    $('#pane-goal').hidden = btn.dataset.pane !== 'goal';
    $('#pane-impact').hidden = btn.dataset.pane !== 'impact';
  });

  // Bottom Dock Tabs
  document.querySelectorAll('.dock-item').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.dock-item').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.view-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.body.classList.toggle('on-map', btn.dataset.tab === 'tab-map');
      document.body.dataset.tab = btn.dataset.tab.replace('tab-', '');
      const targetTab = $('#' + btn.dataset.tab);
      if (targetTab) targetTab.classList.add('active');
      if (btn.dataset.tab === 'tab-map' && map) {
        setTimeout(() => map.invalidateSize(), 120);
      }
    });
  });

  // GPS Locate Button
  $('#locateBtn').addEventListener('click', () => {
    if (!navigator.geolocation) {
      showToast('Geolocation not supported');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      pos => {
        const userCoord = [pos.coords.latitude, pos.coords.longitude];
        map.setView(userCoord, 16);
        L.circleMarker(userCoord, {
          radius: 7,
          color: '#FFFFFF',
          weight: 2,
          fillColor: '#007AFF',
          fillOpacity: 1
        }).addTo(map).bindPopup('Your Location').openPopup();
      },
      () => showToast('Could not fetch location')
    );
  });

  // Initial populate of vendor options
  updateVendorSelectOptions(locationSelect.value || 'kk2');
}

// Global hook for Map popups
window.ucoApp = {
  openLog: (locId) => {
    if (map) map.closePopup();
    openSheetWithLocation(locId);
  },
  openAddVendor: (locId) => {
    if (map) map.closePopup();
    openVendorSheet(null, locId);
  }
};

// Start Application
window.addEventListener('DOMContentLoaded', () => {
  initStorage();
  initMap();
  setupApp();
  renderVendors('All');
  updateUI();
  syncWithCloud();

  // Background sync every 25 seconds across teammates
  setInterval(syncWithCloud, 25000);
});
