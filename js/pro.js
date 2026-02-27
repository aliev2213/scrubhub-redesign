/* =================================================
   SCRUBHUB PRO.JS — Clinical Operations Portal
   Provider Mode — B2B Medical Exchange Logic
   v3 — Spiderfy Clustering + Image Cards
   ================================================= */

'use strict';

let mapInstance = null;
let clusterGroup = null;
let activeMapFilter = 'all';

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    renderResidentialListings();
    renderClinicalSuites();
    renderJobs();
    renderPricing();
    renderFAQ();
    initMap();
    initLiveLog();
    initMIA();
    initNavHighlight();
    populateBookingFacilities();
    initFAQAccordion();
    initMapFilters();
    initListingFilters();
});

// ===== REAL PHOTO CARD IMAGE RENDERER =====
function getCardImg(img, imgAlt) {
    return `<img
        src="${img}"
        alt="${imgAlt}"
        loading="lazy"
        style="width:100%;height:185px;object-fit:cover;object-position:center;display:block;border-radius:4px 4px 0 0;flex-shrink:0;">`;
}

// ===== HAVERSINE DISTANCE =====
function haversineKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// ===== LISTING LOCATION MAP MODAL =====
function injectListingMapModal() {
    if (document.getElementById('listingMapModal')) return;
    const el = document.createElement('div');
    el.innerHTML = `
    <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css">
    <div class="modal-overlay" id="listingMapModal" style="z-index:10001;">
      <div class="modal-box" style="max-width:860px;width:95vw;padding:0;overflow:hidden;">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:18px 24px;border-bottom:1px solid var(--border);">
          <div>
            <div class="modal-title" id="listingMapTitle" style="margin-bottom:4px;font-size:1rem;"></div>
            <div id="listingMapAddr" style="font-size:.78rem;color:var(--text-muted);"></div>
          </div>
          <button class="modal-close" onclick="document.getElementById('listingMapModal').classList.remove('open')" style="position:static;">✕</button>
        </div>
        <div id="listingMap" style="height:420px;width:100%;"></div>
        <div style="padding:16px 24px;border-top:1px solid var(--border);">
          <div style="font-size:.78rem;font-weight:600;color:var(--text-secondary);margin-bottom:10px;">Nearest Medical Facilities</div>
          <div id="nearbyFacilities" style="display:flex;flex-direction:column;gap:6px;"></div>
        </div>
      </div>
    </div>`;
    document.body.appendChild(el);
    // Click outside modal box to close
    document.getElementById('listingMapModal').addEventListener('click', function(e) {
        if (e.target === this) this.classList.remove('open');
    });
}

let _listingMap = null;
window.openListingMap = function (idx) {
    injectListingMapModal();
    const r = RESIDENTIAL[idx];
    if (!r || !r.coords) return;
    document.getElementById('listingMapModal').classList.add('open');
    document.getElementById('listingMapTitle').textContent = r.title;
    document.getElementById('listingMapAddr').textContent = r.address + ' · ' + r.distance;

    // Collect all facilities
    const allFacilities = window.HOSPITALS || [];
    // Sort by distance from listing
    const sorted = allFacilities
        .filter(f => f.coords && f.coords.length === 2)
        .map(f => ({ ...f, km: haversineKm(r.coords[0], r.coords[1], f.coords[0], f.coords[1]) }))
        .sort((a, b) => a.km - b.km)
        .slice(0, 8);

    // Nearby list
    const nearbyEl = document.getElementById('nearbyFacilities');
    nearbyEl.innerHTML = sorted.map(f => `
        <div style="display:flex;align-items:center;gap:10px;font-size:.78rem;padding:6px 10px;background:var(--bg-base);border-radius:6px;">
            <span style="width:8px;height:8px;border-radius:50%;background:${f.type === 'hospital' ? '#DC2626' : '#1D6FD8'};flex-shrink:0;"></span>
            <span style="flex:1;color:var(--text-primary);font-weight:500;">${f.name}</span>
            <span style="color:var(--primary);font-weight:600;">${f.km.toFixed(1)} km</span>
        </div>`).join('');

    // Map — wait for modal to be fully visible before init
    setTimeout(() => {
        if (_listingMap) { _listingMap.remove(); _listingMap = null; }
        if (typeof L === 'undefined') {
            const s = document.createElement('script');
            s.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
            s.onload = () => _buildListingMap(r, sorted);
            document.head.appendChild(s);
        } else {
            _buildListingMap(r, sorted);
        }
    }, 120);
};

function _buildListingMap(r, nearbyFacilities) {
    // Center tightly on the listing at zoom 14 — don't zoom out to fit all facilities
    _listingMap = L.map('listingMap', { center: r.coords, zoom: 14 });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap', maxZoom: 18 }).addTo(_listingMap);

    // Force Leaflet to recalculate container size (fixes tiles rendering off-screen)
    _listingMap.invalidateSize();

    // Property pin (blue house icon)
    const houseIcon = L.divIcon({ html: '<div style="background:#1D6FD8;color:#fff;border-radius:50%;width:28px;height:28px;display:flex;align-items:center;justify-content:center;font-size:14px;box-shadow:0 2px 8px rgba(29,111,216,0.4);">🏠</div>', className: '', iconAnchor: [14, 14] });
    L.marker(r.coords, { icon: houseIcon }).addTo(_listingMap)
        .bindPopup(`<b>${r.title}</b><br>${r.address}`).openPopup();

    // Nearby facility pins with distance lines
    nearbyFacilities.forEach((f, i) => {
        const color = f.type === 'hospital' ? '#DC2626' : '#1D6FD8';
        const medIcon = L.divIcon({ html: `<div style="background:${color};color:#fff;border-radius:50%;width:22px;height:22px;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;box-shadow:0 2px 6px rgba(0,0,0,0.2);">${i + 1}</div>`, className: '', iconAnchor: [11, 11] });
        L.marker(f.coords, { icon: medIcon }).addTo(_listingMap)
            .bindPopup(`<b>${f.name}</b><br>${f.city}<br><span style="color:${color};font-weight:600;">${f.km.toFixed(1)} km from listing</span>`);
        // Draw dashed line from property to facility
        L.polyline([r.coords, f.coords], { color, weight: 1.5, dashArray: '5 6', opacity: 0.45 }).addTo(_listingMap);
    });

    // Keep view centered on listing; don't fitBounds (that zooms out too far)
    _listingMap.setView(r.coords, 14);
}

// ===== RESIDENTIAL LISTINGS =====
function renderResidentialListings() {
    const grid = document.getElementById('residentialGrid');
    if (!grid) return;
    grid.innerHTML = RESIDENTIAL.map((r, idx) => `
    <div class="listing-card" data-tags="${r.tags.join(',').toLowerCase()}" data-badge="${r.badge}">
      ${getCardImg(r.img, r.imgAlt)}
      <div class="card-body">
        <div class="card-badge ${r.badge === 'instant' ? 'badge-instant' : 'badge-verified'}">${r.badgeTxt}</div>
        <div class="card-title">${r.title}</div>
        <div class="card-addr">${r.address}</div>
        <div class="card-addr" style="margin-top:-10px;color:var(--primary);font-size:.6rem;">${r.distance}</div>
        <div class="card-tags">
          ${r.beds > 0 ? `<span class="card-tag">${r.beds}BR</span>` : '<span class="card-tag">Studio</span>'}
          ${r.baths > 0 ? `<span class="card-tag">${r.baths}BA</span>` : ''}
          ${r.tags.map(t => `<span class="card-tag">${t}</span>`).join('')}
        </div>
        <div class="card-footer">
          <div class="card-price">${r.price}</div>
          <div style="display:flex;gap:6px;">
            <button class="card-cta card-cta-map" onclick="openListingMap(${idx})" title="View on map" style="background:var(--primary-light);color:var(--primary);border:1px solid var(--border-active);">📍 Map</button>
            <button class="card-cta" onclick="openBookingModal('${r.title.replace(/'/g, "\\'")}')">Book Now</button>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

// ===== CLINICAL SUITES =====
function renderClinicalSuites() {
    const grid = document.getElementById('clinicalGrid');
    if (!grid) return;
    grid.innerHTML = CLINICAL.map(c => `
    <div class="listing-card">
      <div class="card-img" style="background:linear-gradient(135deg,#EBF3FF 0%,#DBEAFE 50%,#BFD9FF 100%);border-radius:4px 4px 0 0;height:140px;position:relative;overflow:hidden;flex-shrink:0;">
        <div style="position:absolute;inset:0;background:linear-gradient(180deg,transparent 40%,rgba(29,111,216,0.08) 100%);"></div>
        <div style="position:absolute;inset:0;background-image:linear-gradient(rgba(29,111,216,0.06) 1px,transparent 1px),linear-gradient(90deg,rgba(29,111,216,0.06) 1px,transparent 1px);background-size:20px 20px;"></div>
        <div style="position:absolute;bottom:12px;left:14px;font-family:'Inter',sans-serif;font-size:.6rem;letter-spacing:0.5px;color:rgba(29,111,216,0.7);font-weight:600;">Clinical Suite</div>
        <!-- Medical cross -->
        <div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-56%);opacity:0.18;">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#1D6FD8" stroke-width="1.5"><path d="M12 2v20M2 12h20"/></svg>
        </div>
      </div>
      <div class="card-body">
        <div class="card-badge ${c.badge === 'instant' ? 'badge-instant' : 'badge-verified'}">${c.badgeTxt}</div>
        <div class="card-title">${c.title}</div>
        <div class="card-addr">${c.address}</div>
        <div class="card-addr" style="margin-top:-10px;color:var(--primary);font-size:.6rem;">${c.distance}</div>
        <div class="card-tags">
          ${c.equipTags.map(t => `<span class="card-tag">${t}</span>`).join('')}
        </div>
        <div class="card-footer">
          <div class="card-price">${c.price}</div>
          <button class="card-cta" onclick="openBookingModal('${c.title.replace(/'/g, "\\'")}')">Book This Suite</button>
        </div>
      </div>
    </div>
  `).join('');
}

// ===== WORKFORCE DEPLOYMENT INTELLIGENCE =====
function renderJobs() {
    const grid = document.getElementById('jobsGrid');
    if (!grid) return;
    grid.innerHTML = JOBS.map(j => `
    <div class="job-card">
      <div class="job-role">${j.role}</div>
      <div class="job-facility">${j.facility} · ${j.city}</div>
      <div class="job-tags">
        ${j.tags.map(t => `<span class="job-tag ${t === 'URGENT' ? 'urgent' : ''}">${t}</span>`).join('')}
        <span class="job-tag">${j.shift}</span>
        <span class="job-tag">${j.type.toUpperCase()}</span>
      </div>
      <div class="job-footer">
        <div class="job-rate">${j.rate}</div>
        <button class="job-deploy" onclick="openBookingModal('${j.role} — ${j.facility}')">Apply</button>
      </div>
    </div>
  `).join('');
}

// ===== OPERATIONS PROTOCOL (Pricing) =====
function renderPricing() {
    const grid = document.getElementById('pricingGrid');
    if (!grid) return;
    grid.innerHTML = PRICING_DATA.map(p => `
    <div class="pricing-card ${p.featured ? 'featured' : ''}">
      <div class="pricing-tier">${p.tier}</div>
      <div class="pricing-name">${p.name}</div>
      <div class="pricing-price">${p.price}${p.period ? `<span>${p.period}</span>` : ''}</div>
      <div class="pricing-desc">${p.desc}</div>
      <ul class="pricing-features">
        ${p.features.map(f => `<li>${f}</li>`).join('')}
      </ul>
      <button class="pricing-cta" onclick="openBookingModal('${p.name}')">${p.cta}</button>
    </div>
  `).join('');
}

// ===== FAQ =====
function renderFAQ() {
    const list = document.getElementById('faqList');
    if (!list) return;
    list.innerHTML = FAQS.map((f, i) => `
    <div class="faq-item" id="faq-${i}">
      <button class="faq-q" onclick="toggleFAQ(${i})">
        ${f.q}
        <span class="faq-arrow">▾</span>
      </button>
      <div class="faq-a">${f.a}</div>
    </div>
  `).join('');
}
function initFAQAccordion() { }
window.toggleFAQ = (i) => {
    const item = document.getElementById(`faq-${i}`);
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
};

// ===================================================
// ===== REGIONAL HEALTH INFRASTRUCTURE GRID MAP =====
//   400+ Facilities · Spiderfy on high-density areas
// ===================================================
function initMap() {
    const el = document.getElementById('medMap');
    if (!el || typeof L === 'undefined') return;

    mapInstance = L.map('medMap', {
        center: [43.55, -79.80],
        zoom: 9,
        zoomControl: true,
        attributionControl: false,
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png', {
        subdomains: 'abcd', maxZoom: 19
    }).addTo(mapInstance);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_only_labels/{z}/{x}/{y}{r}.png', {
        subdomains: 'abcd', maxZoom: 19, opacity: 0.65
    }).addTo(mapInstance);

    // ===== SPIDERFY CLUSTER GROUP =====
    // spiderfyOnMaxZoom: fans individual markers out when cluster is at max zoom
    // disableClusteringAtZoom: below this zoom, every marker shows individually
    clusterGroup = L.markerClusterGroup({
        maxClusterRadius: 45,
        spiderfyOnMaxZoom: true,
        showCoverageOnHover: false,
        disableClusteringAtZoom: 15,
        spiderfyDistanceMultiplier: 1.6,
        iconCreateFunction: (cluster) => {
            const n = cluster.getChildCount();
            const sz = n > 50 ? 48 : n > 20 ? 42 : n > 10 ? 36 : 30;
            const col = n > 50 ? 'rgba(239,68,68,0.15)'
                : n > 20 ? 'rgba(245,158,11,0.15)'
                    : 'rgba(0,137,123,0.14)';
            const brd = n > 50 ? 'rgba(239,68,68,0.50)'
                : n > 20 ? 'rgba(245,158,11,0.50)'
                    : 'rgba(0,137,123,0.45)';
            const txt = n > 50 ? '#EF4444' : n > 20 ? '#F59E0B' : '#00897B';
            return L.divIcon({
                html: `<div style="width:${sz}px;height:${sz}px;display:flex;align-items:center;justify-content:center;border-radius:50%;background:${col};border:1px solid ${brd};color:${txt};font-family:'IBM Plex Mono',monospace;font-size:10px;font-weight:600;">${n}</div>`,
                className: '',
                iconSize: [sz, sz]
            });
        }
    });

    mapInstance.addLayer(clusterGroup);
    attachMapMarkers('all');
    updateMarkerCount();

    // Attribution
    L.control.attribution({ position: 'bottomright', prefix: '' })
        .addAttribution('© <a href="https://carto.com/" style="color:#00897B">CARTO</a> · ScrubHub Grid')
        .addTo(mapInstance);
}

// 1px technical pin icons
function getPinIcon(status, type) {
    const colorMap = {
        critical: '#EF4444',
        high: '#F59E0B',
        moderate: '#10B981',
        normal: 'rgba(255,255,255,0.50)',
    };
    const isHospital = type === 'hospital';
    const c = colorMap[status] || colorMap.normal;
    const size = isHospital ? 12 : 8;
    const inner = isHospital
        ? `<div style="width:${size}px;height:${size}px;border-radius:2px;background:${c};border:1px solid rgba(255,255,255,0.25);box-shadow:0 0 6px ${c}55;transform:rotate(45deg);"></div>`
        : `<div style="width:${size}px;height:${size}px;border-radius:50%;background:${c};border:1px solid rgba(255,255,255,0.15);box-shadow:0 0 5px ${c}44;"></div>`;
    return L.divIcon({
        html: `<div style="display:flex;align-items:center;justify-content:center;">${inner}</div>`,
        className: '',
        iconSize: [size + 4, size + 4],
        iconAnchor: [(size + 4) / 2, (size + 4) / 2]
    });
}

function attachMapMarkers(filter) {
    if (!clusterGroup) return;
    clusterGroup.clearLayers();

    const facilities = filter === 'all'
        ? HOSPITALS
        : HOSPITALS.filter(h => h.type === filter);

    facilities.forEach(h => {
        const marker = L.marker(h.coords, { icon: getPinIcon(h.status, h.type) });

        const statusCls = { critical: 'pop-critical', high: 'pop-high', moderate: 'pop-moderate', normal: 'pop-normal' }[h.status] || 'pop-normal';
        const staffHtml = h.staffNeeds && h.staffNeeds.length > 0
            ? `<div style="margin-top:6px;font-family:'IBM Plex Mono',monospace;font-size:.56rem;color:#F59E0B;">⚠ ${h.staffNeeds.join(' · ')}</div>`
            : '';

        const typeLabel = { hospital: '🏥 Hospital', urgent: '⚡ Urgent Care', clinic: '🏪 Walk-In' }[h.type] || h.type;

        marker.bindPopup(`
      <div class="map-popup">
        <h4>${h.name}</h4>
        <p>${typeLabel} · ${h.city}</p>
        <span class="pop-status ${statusCls}">${(h.status || '').toUpperCase()}</span>
        <p>Wait: <strong>${h.wait || '—'}</strong></p>
        <p>Volume: <strong>${h.volume || '—'}</strong></p>
        ${staffHtml}
        <button class="pop-btn" onclick="openBookingModal('${h.name.replace(/'/g, "\\'")}')">Optimize Deployment →</button>
      </div>
    `, { maxWidth: 240 });

        clusterGroup.addLayer(marker);
    });

    updateMarkerCount();
}

function updateMarkerCount() {
    const el = document.getElementById('markerCount');
    if (el) el.textContent = (clusterGroup?.getLayers()?.length || 0).toLocaleString();
}

// ===== MAP FILTERS =====
function initMapFilters() {
    document.querySelectorAll('#mapFilters .map-filter-chip').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('#mapFilters .map-filter-chip').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeMapFilter = btn.dataset.type;
            attachMapMarkers(activeMapFilter);
        });
    });
}

// ===== LISTING FILTERS =====
function initListingFilters() {
    document.querySelectorAll('#residentialFilters .filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('#residentialFilters .filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;
            document.querySelectorAll('#residentialGrid .listing-card').forEach(card => {
                card.style.display = (
                    filter === 'all'
                    || (filter === 'instant' && card.dataset.badge === 'instant')
                    || card.dataset.tags.includes(filter.toLowerCase())
                ) ? '' : 'none';
            });
        });
    });
}

// ===== LIVE ACTIVITY LOG =====
let logIdx = 0;
function initLiveLog() {
    const feed = document.getElementById('logFeed');
    if (!feed) return;
    const renderEntry = (item) => {
        const el = document.createElement('div');
        el.className = 'log-entry';
        el.innerHTML = `<span class="log-time">${item.time}</span><span class="log-event">${item.event}</span><span class="log-tag ${item.tag}">${item.tag.toUpperCase()}</span>`;
        return el;
    };
    LIVE_FEED.slice(0, 4).forEach(item => feed.appendChild(renderEntry(item)));
    logIdx = 4;
    setInterval(() => {
        const item = { ...LIVE_FEED[logIdx % LIVE_FEED.length] };
        const now = new Date();
        item.time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
        const el = renderEntry(item);
        feed.insertBefore(el, feed.firstChild);
        if (feed.children.length > 5) feed.removeChild(feed.lastChild);
        logIdx++;
    }, 3900);
}

// ===== BOOKING MODAL =====
window.openBookingModal = (name) => {
    const modal = document.getElementById('bookingModal');
    if (modal) modal.classList.add('open');
};
document.addEventListener('click', (e) => {
    if (e.target.id === 'bookingModal') document.getElementById('bookingModal').classList.remove('open');
    if (e.target.id === 'listingMapModal') document.getElementById('listingMapModal').classList.remove('open');
});
function populateBookingFacilities() {
    const sel = document.getElementById('facilitySelect');
    if (!sel) return;
    sel.innerHTML = '<option>Any Available</option>';
    HOSPITALS.filter(h => h.type === 'hospital').forEach(h => {
        const opt = document.createElement('option');
        opt.value = h.id; opt.textContent = h.name;
        sel.appendChild(opt);
    });
}

// ===== MIA CONSOLE =====
function initMIA() {
    const panel = document.getElementById('miaPanel');
    const msgs = document.getElementById('miaMsgs');
    const input = document.getElementById('miaTxt');
    const sendBtn = document.getElementById('miaSend');
    if (!panel || !msgs) return;

    appendMsg(msgs, 'mia', 'Hi, I\'m MIA — your ScrubHub assistant. I can help you find practitioner housing, book a clinical suite, or explore staffing opportunities. What are you looking for today?');

    document.getElementById('miaFab')?.addEventListener('click', () => panel.classList.toggle('open'));
    document.getElementById('miaBtn')?.addEventListener('click', () => panel.classList.toggle('open'));
    document.getElementById('miaClose')?.addEventListener('click', () => panel.classList.remove('open'));

    document.querySelectorAll('.intent-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            appendMsg(msgs, 'user', chip.textContent.trim());
            typingThenRespond(msgs, MIA_RESPONSES[chip.dataset.intent] || MIA_RESPONSES.default);
        });
    });

    const doSend = () => {
        const txt = input?.value.trim();
        if (!txt) return;
        appendMsg(msgs, 'user', txt);
        input.value = '';
        typingThenRespond(msgs, MIA_RESPONSES[detectIntent(txt)] || MIA_RESPONSES.default);
    };
    sendBtn?.addEventListener('click', doSend);
    input?.addEventListener('keydown', e => { if (e.key === 'Enter') doSend(); });
}
function detectIntent(txt) {
    const t = txt.toLowerCase();
    if (t.includes('book') || t.includes('suite') || t.includes('space')) return 'practitioner';
    if (t.includes('staff') || t.includes('workforce') || t.includes('deploy')) return 'institution';
    if (t.includes('clinic') || t.includes('find') || t.includes('near')) return 'find_clinic';
    if (t.includes('er') || t.includes('emergency') || t.includes('chest')) return 'er_check';
    return 'default';
}
function appendMsg(container, role, text) {
    const div = document.createElement('div');
    div.className = `msg msg-${role}`;
    div.innerHTML = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
}
function typingThenRespond(container, text) {
    const t = document.createElement('div');
    t.className = 'msg msg-mia typing';
    t.innerHTML = '<span></span><span></span><span></span>';
    container.appendChild(t);
    container.scrollTop = container.scrollHeight;
    setTimeout(() => { container.removeChild(t); appendMsg(container, 'mia', text); }, 1100 + Math.random() * 700);
}

// ===== NAV SECTION HIGHLIGHT =====
function initNavHighlight() {
    const sections = document.querySelectorAll('section[id]');
    const links = document.querySelectorAll('.nav-link');
    new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                const id = e.target.id;
                links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${id}`));
            }
        });
    }, { threshold: 0.3 }).observe && sections.forEach(s => {
        new IntersectionObserver(entries => {
            if (entries[0].isIntersecting) {
                const id = entries[0].target.id;
                links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${id}`));
            }
        }, { threshold: 0.3 }).observe(s);
    });
}
