/* =============================================
   SCRUBHUB — MAIN JAVASCRIPT
   MIA AI, Med-Map, Listings, Booking, Pricing
   ============================================= */

// ===== DATA =====

const RESIDENTIAL = [
    { id: 'r1', title: '2BR Furnished Suite — Kitchener', address: '427 King St W, Kitchener, ON', distance: '0.4km to Grand River Hospital', price: '$1,850/mo', beds: 2, baths: 1, tags: ['Furnished', 'Parking', 'Laundry', 'Utilities Inc.'], avail: 'Available March 1', badge: 'verified', badgeTxt: '✓ VERIFIED', hosp: 'grand-river', equip: 'none', coords: [43.4502, -80.4928] },
    { id: 'r2', title: 'Studio Suite — Near Sunnybrook', address: '214 Bayview Ave, Toronto, ON', distance: '0.2km to Sunnybrook HSC', price: '$2,200/mo', beds: 0, baths: 1, tags: ['Furnished', 'Gym', '24/7 Concierge'], avail: 'Available Now', badge: 'instant', badgeTxt: '⚡ INSTANT BOOK', hosp: 'sunnybrook', equip: 'none', coords: [43.7236, -79.3760] },
    { id: 'r3', title: '1BR Apartment — Cambridge', address: '83 Hespeler Rd, Cambridge, ON', distance: '0.7km to Cambridge Memorial', price: '$1,650/mo', beds: 1, baths: 1, tags: ['Pet Friendly', 'Balcony', 'In-Suite Laundry'], avail: 'Available Feb 28', badge: 'verified', badgeTxt: '✓ VERIFIED', hosp: 'cambridge-memorial', equip: 'none', coords: [43.3698, -80.3154] },
    { id: 'r4', title: 'Furnished Room — Kitchener', address: '301 Park St, Kitchener, ON', distance: '0.9km to St. Mary\'s General', price: '$950/mo', beds: 1, baths: 1, tags: ['Shared', 'All Inclusive', 'Furnished'], avail: 'Available Now', badge: 'instant', badgeTxt: '⚡ INSTANT BOOK', hosp: 'grand-river', equip: 'none', coords: [43.4516, -80.4965] },
    { id: 'r5', title: '2BR Near Guelph General', address: '98 Eramosa Rd, Guelph, ON', distance: '0.3km to Guelph General Hospital', price: '$1,750/mo', beds: 2, baths: 1, tags: ['Parking', 'Backyard', 'Washer/Dryer'], avail: 'Available March 15', badge: 'verified', badgeTxt: '✓ VERIFIED', hosp: 'guelph-general', equip: 'none', coords: [43.5490, -80.2411] },
    { id: 'r6', title: 'Condo Suite — Downtown Toronto', address: '1 King St W, Toronto, ON', distance: '1.1km to Toronto General', price: '$2,800/mo', beds: 1, baths: 1, tags: ['Luxury', 'City View', 'Smart Home'], avail: 'Available April 1', badge: 'pro', badgeTxt: '★ PRO EXCLUSIVE', hosp: 'sunnybrook', equip: 'none', coords: [43.6481, -79.3838] },
];

const CLINICAL = [
    { id: 'c1', title: 'Medical Procedure Suite — Grand River Area', address: '835 King St W, Kitchener, ON', distance: '0.2km to Grand River Hospital', price: '$280/half-day', tags: [], avail: 'Available Now', badge: 'instant', badgeTxt: '⚡ INSTANT BOOK', hosp: 'grand-river', equip: ['emr', 'procedure'], equipTags: ['EMR System', 'Procedure Table', 'Sterilization Unit'], coords: [43.4512, -80.4975] },
    { id: 'c2', title: 'Examination Room — Waterloo Health Centre', address: '550 Columbia St W, Waterloo, ON', distance: '2.1km to Grand River Hospital', price: '$150/hour', tags: [], avail: 'Available Now', badge: 'instant', badgeTxt: '⚡ INSTANT BOOK', hosp: 'grand-river', equip: ['emr', 'xray'], equipTags: ['EMR System', 'X-Ray', 'Digital Imaging'], coords: [43.4800, -80.5400] },
    { id: 'c3', title: 'Consultation Suite — Cambridge Medical Plaza', address: '700 Coronation Blvd, Cambridge, ON', distance: '0.5km to Cambridge Memorial', price: '$120/hour', tags: [], avail: 'Available Now', badge: 'verified', badgeTxt: '✓ VERIFIED', hosp: 'cambridge-memorial', equip: ['emr'], equipTags: ['EMR System', 'Ultrasound'], coords: [43.3780, -80.3290] },
    { id: 'c4', title: 'Shared OR Space — Toronto Medical Tower', address: '100 College St, Toronto, ON', distance: '0.3km to Toronto General', price: '$500/hour', tags: [], avail: '2 Slots Today', badge: 'pro', badgeTxt: '★ PRO EXCLUSIVE', hosp: 'sunnybrook', equip: ['mri', 'procedure'], equipTags: ['Full OR Setup', 'Anesthesia', 'MRI Access'], coords: [43.6594, -79.3936] },
    { id: 'c5', title: 'Locum Practitioner Suite — Guelph', address: '15 Guelph St, Guelph, ON', distance: '0.6km to Guelph General', price: '$200/half-day', tags: [], avail: 'Available Now', badge: 'instant', badgeTxt: '⚡ INSTANT BOOK', hosp: 'guelph-general', equip: ['emr', 'xray'], equipTags: ['EMR System', 'X-Ray', 'Private Waiting Area'], coords: [43.5512, -80.2488] },
];

const HOSPITALS = [
    { id: 'grand-river', name: 'Grand River Hospital', city: 'Kitchener', coords: [43.4562, -80.4949], status: 'critical', wait: '4.5 hrs', volume: 'HIGH', staffNeeds: ['3 RN — Urgent', '1 Emergency Physician'], nearby: ['r1', 'r4', 'c1', 'c2'] },
    { id: 'cambridge-memorial', name: 'Cambridge Memorial Hospital', city: 'Cambridge', coords: [43.3650, -80.3120], status: 'high', wait: '3.1 hrs', volume: 'MODERATE-HIGH', staffNeeds: ['1 ICU Nurse'], nearby: ['r3', 'c3'] },
    { id: 'guelph-general', name: 'Guelph General Hospital', city: 'Guelph', coords: [43.5500, -80.2430], status: 'critical', wait: '5.2 hrs', volume: 'HIGH', staffNeeds: ['2 ICU Nurses', '1 Surgeon'], nearby: ['r5', 'c5'] },
    { id: 'sunnybrook', name: 'Sunnybrook Health Sciences', city: 'Toronto', coords: [43.7226, -79.3780], status: 'normal', wait: '1.8 hrs', volume: 'NORMAL', staffNeeds: [], nearby: ['r2', 'r6', 'c4'] },
    { id: 'toronto-general', name: 'Toronto General Hospital', city: 'Toronto', coords: [43.6594, -79.3881], status: 'high', wait: '3.8 hrs', volume: 'HIGH', staffNeeds: ['2 RN'], nearby: ['r6', 'c4'] },
    { id: 'st-marys', name: "St. Mary's General Hospital", city: 'Kitchener', coords: [43.4532, -80.5012], status: 'normal', wait: '2.1 hrs', volume: 'MODERATE', staffNeeds: [], nearby: ['r1', 'r4'] },
    { id: 'humber-river', name: 'Humber River Hospital', city: 'Toronto', coords: [43.7288, -79.5348], status: 'high', wait: '4.0 hrs', volume: 'HIGH', staffNeeds: ['1 Emergency Nurse'], nearby: [] },
    { id: 'waterloo-regional', name: 'Waterloo Regional Medical', city: 'Waterloo', coords: [43.4892, -80.5294], status: 'normal', wait: '1.5 hrs', volume: 'LOW', staffNeeds: [], nearby: ['c2'] },
];

const JOBS = [
    { title: 'Registered Nurse — Emergency Dept', hosp: 'Grand River Hospital', city: 'Kitchener', type: 'Full-Time', shift: 'Nights', pay: '$42–$58/hr', urgent: true },
    { title: 'Locum Physician — General Practice', hosp: 'Guelph General Hospital', city: 'Guelph', type: 'Locum', shift: 'Flexible', pay: '$280–$380/hr', urgent: true },
    { title: 'ICU Nurse — Intensive Care Unit', hosp: 'Guelph General Hospital', city: 'Guelph', type: 'Full-Time', shift: 'Rotating', pay: '$48–$65/hr', urgent: true },
    { title: 'Medical Receptionist', hosp: 'Waterloo Health Clinic', city: 'Waterloo', type: 'Part-Time', shift: 'Days', pay: '$20–$26/hr', urgent: false },
    { title: 'Physiotherapist', hosp: "St. Mary's General", city: 'Kitchener', type: 'Full-Time', shift: 'Days', pay: '$38–$52/hr', urgent: false },
    { title: 'Surgical Technologist', hosp: 'Toronto General Hospital', city: 'Toronto', type: 'Full-Time', shift: 'Days', pay: '$36–$48/hr', urgent: false },
];

const CLINICS_LIVE = [
    { name: 'Kitchener Walk-In Clinic', wait: 12, dist: '2.1km', level: 'low' },
    { name: 'MedFirst Urgent Care — Waterloo', wait: 28, dist: '5.4km', level: 'med' },
    { name: 'Cambridge After-Hours Centre', wait: 47, dist: '8.7km', level: 'high' },
];

const PRICING_DATA = {
    landlords: [
        { tier: 'FREE', name: 'Basic Listing', price: '$0', period: '/mo', desc: 'Perfect for individual landlords listing a single unit.', features: ['1 Active Listing', 'Standard Placement', 'Basic Analytics', 'Email Support'], cta: 'Get Started', featured: false },
        { tier: 'PRO', name: 'Priority Access', price: '$19.99', period: '/mo', desc: 'For landlords who want maximum exposure to verified medical tenants.', features: ['Unlimited Listings', 'Priority Search Placement', 'Verified Tenant Badges', 'Advanced Analytics Dashboard', 'MIA Featured Placement', 'Direct Booking Engine'], cta: 'Start Free Trial', featured: true },
    ],
    hospitals: [
        { tier: 'PARTNER', name: 'Hospital Network', price: '$0', period: '/mo', desc: 'Connect your hospital to the ScrubHub staffing network at no cost.', features: ['Post Unlimited Staff Needs', 'Receive Applicant Alerts', 'Basic Dashboard'], cta: 'Apply to Partner', featured: false },
        { tier: 'ENTERPRISE', name: 'Command Access', price: 'Custom', period: '', desc: 'Full MIA integration, real-time census data, and overflow clinic routing.', features: ['MIA API Integration', 'Real-Time Patient Census', 'Overflow Clinic Routing', 'Dedicated Account Manager', 'HIPAA/PIPEDA Compliant Reporting', 'Priority Staffing Alerts'], cta: 'Request a Demo', featured: true },
    ],
    recruiters: [
        { tier: 'STARTER', name: 'Job Board', price: '$49', period: '/mo', desc: 'Post medical positions and reach thousands of verified professionals.', features: ['5 Active Job Posts', 'Standard Listing', 'Candidate Inbox'], cta: 'Start Posting', featured: false },
        { tier: 'ELITE', name: 'Talent Command', price: '$149', period: '/mo', desc: 'Full recruiter suite with MIA-assisted candidate matching.', features: ['Unlimited Job Posts', 'MIA Candidate Matching', 'Priority Placement', 'Bulk Messaging', 'Verified Credential Filtering', 'Dedicated Recruiter Dashboard'], cta: 'Start Free Trial', featured: true },
    ],
};

const FAQS = [
    { q: 'How do I list my rental property on ScrubHub?', a: 'Sign up for a landlord account, click "Add Property" from your dashboard, and fill in your listing details. Your property will be reviewed within 24 hours and go live on the platform, visible to thousands of verified medical professionals in your coverage area.' },
    { q: 'Are there fees for tenants or patients using ScrubHub?', a: 'No. The ScrubHub platform is completely free for tenants, job-seeking healthcare professionals, and patients accessing the ER Diversion triage tool. Fees apply only to landlords (Pro plan), hospitals seeking enterprise features, and recruiters.' },
    { q: 'How does the 2 AM Booking Engine work for clinical spaces?', a: 'Clinical space listings with the ⚡ INSTANT BOOK badge are available 24/7. Simply select your listing, choose an available date and time slot on our real-time calendar, and confirm. No agent, no waiting — designed specifically for practitioners who need a space at any hour.' },
    { q: 'What is MIA and is it a real AI?', a: 'MIA (Medical Intelligence Assistant) is ScrubHub\'s intelligent routing engine. It handles natural language requests for space bookings, staffing alerts, and patient triage. On this demo, MIA uses a sophisticated response engine. The production version integrates with a live LLM for full conversational AI.' },
    { q: 'What geographic areas does ScrubHub cover?', a: 'ScrubHub currently covers the full 401 Corridor from the Greater Toronto Area (GTA) through Mississauga, Brampton, Waterloo, Kitchener, Cambridge, and Guelph. Expansion to Hamilton, Brantford, and London is planned for Q3 2026.' },
    { q: 'How are tenants and practitioners verified?', a: 'All tenants applying through ScrubHub undergo credential verification including professional license number validation (CPSO, CNO, CONO, etc.), employment confirmation, and a ScrubHub-partnered credit check. Landlords receive a Verified badge on matched applicants.' },
];

const LIVE_FEED_ITEMS = [
    '⚡ Dr. Amara booked a clinical suite in Kitchener',
    '🏠 New 2BR near Grand River listed',
    '🔴 URGENT: 3 RN needed at Grand River Hospital',
    '✅ Tenant verified: Sarah M. (RN)',
    '⚡ Locum suite booked at 2:14 AM — Guelph',
    '📋 New job posted: ICU Nurse — Waterloo',
    '🏥 Guelph General overflow alert issued',
    '⚡ Dr. Chen booked exam room — Cambridge',
];

// ===== STATE =====
let currentTab = 'residential';
let currentPtab = 'landlords';
let bookingTarget = null;
let calYear = 2026;
let calMonth = 2; // 0-indexed (March)
let selectedDay = null;
let selectedSlot = null;
let miaOpen = false;
let mapInstance = null;
let mapLayers = { residential: true, clinical: true, hospital: true };
let leafletMarkers = { residential: [], clinical: [], hospital: [] };
let feedIndex = 0;

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initHero();
    renderListings();
    initListingTabs();
    initSearch();
    initMap();
    initStaffing();
    initTriage();
    initPricing();
    initFaq();
    initMia();
    initBookingModal();
    initObservers();
    startLiveFeed();
});

// ===== NAVBAR =====
function initNavbar() {
    const nav = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    window.addEventListener('scroll', () => {
        nav.style.background = window.scrollY > 50 ? 'rgba(8,13,24,0.98)' : 'rgba(8,13,24,0.92)';
    });
    hamburger.addEventListener('click', () => {
        mobileMenu.classList.toggle('open');
    });
    document.getElementById('openMIANav').addEventListener('click', () => toggleMia(true));

    // Nav link section routing
    document.querySelectorAll('[data-section]').forEach(link => {
        link.addEventListener('click', (e) => {
            const section = link.dataset.section;
            if (section === 'residential' || section === 'clinical') {
                switchTab(section);
            }
        });
    });
}

// ===== HERO =====
function initHero() {
    document.getElementById('heroBtnBook').addEventListener('click', () => openBookingModal(CLINICAL[0]));
    document.getElementById('heroBtnExplore').addEventListener('click', () => {
        document.getElementById('listings').scrollIntoView({ behavior: 'smooth' });
    });
    // Animate counters
    animateCounters();
}

function animateCounters() {
    document.querySelectorAll('[data-count]').forEach(el => {
        const target = parseInt(el.dataset.count);
        const duration = 1800;
        const start = performance.now();
        const update = (now) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(eased * target).toLocaleString();
            if (progress < 1) requestAnimationFrame(update);
        };
        requestAnimationFrame(update);
    });
}

// ===== LIVE FEED =====
function startLiveFeed() {
    const feedEl = document.getElementById('liveFeed');
    if (!feedEl) return;
    const addItem = () => {
        const item = document.createElement('div');
        item.className = 'feed-item';
        item.innerHTML = `<span class="feed-item-dot">›</span>${LIVE_FEED_ITEMS[feedIndex % LIVE_FEED_ITEMS.length]}`;
        feedEl.insertBefore(item, feedEl.firstChild);
        if (feedEl.children.length > 4) feedEl.removeChild(feedEl.lastChild);
        feedIndex++;
    };
    addItem();
    setInterval(addItem, 3200);
}

// ===== LISTINGS =====
function renderListings(data) {
    const grid = document.getElementById('listingsGrid');
    const items = data || (currentTab === 'residential' ? RESIDENTIAL : CLINICAL);
    grid.innerHTML = items.map(listing => {
        const isClinical = currentTab === 'clinical';
        const badgeClass = listing.badge === 'instant' ? 'badge-instant' : listing.badge === 'pro' ? 'badge-pro' : 'badge-verified';
        const equipTags = isClinical ? listing.equipTags : listing.tags;
        const mainIcon = isClinical ? '🩺' : '🏠';
        return `
    <div class="listing-card" onclick="openBookingModal(${JSON.stringify(listing).replace(/"/g, "'")})">
      <div class="lc-img" style="background:linear-gradient(135deg,${isClinical ? '#0F1A2E,#0D4A45' : '#1E293B,#0F172A'})">
        <div class="lc-img-icon">${mainIcon}</div>
        <span class="lc-badge ${badgeClass}">${listing.badgeTxt}</span>
        <span class="lc-price">${listing.price}</span>
      </div>
      <div class="lc-body">
        <div class="lc-title">${listing.title}</div>
        <div class="lc-address">${listing.address}</div>
        <div class="lc-dist">📍 ${listing.distance}</div>
        <div class="lc-tags">${equipTags.map(t => `<span class="lc-tag">${t}</span>`).join('')}</div>
        <div class="lc-footer">
          <span class="lc-avail">● ${listing.avail}</span>
          <button class="lc-book-btn" onclick="event.stopPropagation();openBookingModal(getListingById('${listing.id}'))">Book Now</button>
        </div>
      </div>
    </div>`;
    }).join('');
}

function getListingById(id) {
    return [...RESIDENTIAL, ...CLINICAL].find(l => l.id === id);
}

function initListingTabs() {
    document.querySelectorAll('.ltab').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.ltab').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentTab = btn.dataset.tab;
            renderListings();
        });
    });
}

function switchTab(tab) {
    currentTab = tab;
    document.querySelectorAll('.ltab').forEach(b => {
        b.classList.toggle('active', b.dataset.tab === tab);
    });
    renderListings();
    document.getElementById('listings').scrollIntoView({ behavior: 'smooth' });
}

function initSearch() {
    document.getElementById('searchBtn').addEventListener('click', doSearch);
    document.getElementById('searchInput').addEventListener('keypress', e => { if (e.key === 'Enter') doSearch(); });
}

function doSearch() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const equip = document.getElementById('filterEquip').value;
    const hosp = document.getElementById('filterHosp').value;
    const pool = currentTab === 'residential' ? RESIDENTIAL : CLINICAL;
    const results = pool.filter(l => {
        const matchQ = !query || l.title.toLowerCase().includes(query) || l.address.toLowerCase().includes(query);
        const matchE = equip === 'all' || (l.equip && l.equip.includes(equip));
        const matchH = hosp === 'all' || l.hosp === hosp;
        return matchQ && matchE && matchH;
    });
    renderListings(results);
}

// ===== MAP =====
function initMap() {
    if (!document.getElementById('medMap')) return;
    mapInstance = L.map('medMap', { zoomControl: true }).setView([43.55, -79.85], 9);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://carto.com/">CARTO</a>',
        subdomains: 'abcd', maxZoom: 19
    }).addTo(mapInstance);

    attachMapMarkers();

    // Layer toggles
    document.querySelectorAll('.layer-toggle').forEach(btn => {
        btn.addEventListener('click', () => {
            const layer = btn.dataset.layer;
            mapLayers[layer] = !mapLayers[layer];
            btn.textContent = mapLayers[layer] ? 'ON' : 'OFF';
            btn.classList.toggle('off', !mapLayers[layer]);
            leafletMarkers[layer].forEach(m => mapLayers[layer] ? mapInstance.addLayer(m) : mapInstance.removeLayer(m));
        });
    });
}

function makeMarkerIcon(type, status) {
    const colors = { residential: '#14B8A6', clinical: '#818CF8', hospital: { critical: '#EF4444', high: '#F59E0B', normal: '#10B981' } };
    const color = type === 'hospital' ? colors.hospital[status || 'normal'] : colors[type];
    const pulse = (type === 'hospital' && (status === 'critical' || status === 'high')) ? `<div style="position:absolute;top:-4px;left:-4px;right:-4px;bottom:-4px;border-radius:50%;border:2px solid ${color};opacity:0.4;animation:blink 1.5s infinite;"></div>` : '';
    const icon = type === 'residential' ? '🏠' : type === 'clinical' ? '🩺' : '🏥';
    return L.divIcon({
        className: '',
        html: `<div style="position:relative;width:32px;height:32px;background:${color};border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:14px;border:2px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3);">${icon}${pulse}</div>`,
        iconSize: [32, 32], iconAnchor: [16, 16], popupAnchor: [0, -20]
    });
}

function attachMapMarkers() {
    // Residential
    RESIDENTIAL.forEach(r => {
        const m = L.marker(r.coords, { icon: makeMarkerIcon('residential') })
            .bindPopup(`<div class="map-popup"><h4>${r.title}</h4><p>${r.address}</p><p>${r.price}</p><p>${r.distance}</p><button class="pop-btn" onclick="openBookingFromMap('${r.id}')">Book Now</button></div>`)
            .addTo(mapInstance);
        leafletMarkers.residential.push(m);
    });
    // Clinical
    CLINICAL.forEach(c => {
        const m = L.marker(c.coords, { icon: makeMarkerIcon('clinical') })
            .bindPopup(`<div class="map-popup"><h4>${c.title}</h4><p>${c.address}</p><p>${c.price}</p><p>${c.distance}</p><button class="pop-btn" onclick="openBookingFromMap('${c.id}')">Book Instantly</button></div>`)
            .addTo(mapInstance);
        leafletMarkers.clinical.push(m);
    });
    // Hospitals
    HOSPITALS.forEach(h => {
        const statusClass = `pop-${h.status === 'critical' ? 'critical' : h.status === 'high' ? 'high' : 'normal'}`;
        const needsHtml = h.staffNeeds.length ? `<p>🔴 ${h.staffNeeds.join(' | ')}</p>` : `<p>✅ Staffing OK</p>`;
        const m = L.marker(h.coords, { icon: makeMarkerIcon('hospital', h.status) })
            .bindPopup(`<div class="map-popup"><h4>${h.name}</h4><span class="pop-status ${statusClass}">${h.status.toUpperCase()}</span>${needsHtml}<p>⏱ Est. Wait: ${h.wait}</p><button class="pop-btn" onclick="showHospitalPanel('${h.id}')">View Nearby Resources</button></div>`)
            .addTo(mapInstance);
        m.on('popupopen', () => showHospitalPanel(h.id));
        leafletMarkers.hospital.push(m);
    });
}

window.openBookingFromMap = function (id) {
    const listing = [...RESIDENTIAL, ...CLINICAL].find(l => l.id === id);
    if (listing) {
        mapInstance.closePopup();
        openBookingModal(listing);
    }
};

window.showHospitalPanel = function (hospId) {
    const h = HOSPITALS.find(x => x.id === hospId);
    if (!h) return;
    const panel = document.getElementById('hospInfoPanel');
    const nearbyRes = RESIDENTIAL.filter(r => h.nearby.includes(r.id));
    const nearbyClinic = CLINICAL.filter(c => h.nearby.includes(c.id));
    const statusColor = h.status === 'critical' ? '#EF4444' : h.status === 'high' ? '#F59E0B' : '#10B981';
    panel.innerHTML = `
    <div class="hip-title">${h.name}</div>
    <div style="display:inline-block;padding:2px 10px;border-radius:20px;background:rgba(${h.status === 'critical' ? '239,68,68' : '245,158,11'},0.1);color:${statusColor};font-size:.7rem;font-weight:700;margin-bottom:8px;">${h.status.toUpperCase()} VOLUME</div>
    <p style="font-size:.78rem;color:var(--slate-500);margin-bottom:6px;">⏱ Wait: ${h.wait} &nbsp;|&nbsp; 📍 ${h.city}</p>
    ${h.staffNeeds.length ? `<p style="font-size:.75rem;color:#fca5a5;margin-bottom:8px;">⚠ ${h.staffNeeds.join(', ')}</p>` : ''}
    ${nearbyRes.length ? `<p style="font-size:.7rem;font-weight:700;color:var(--slate-500);margin-bottom:4px;">NEARBY HOUSING</p>${nearbyRes.map(r => `<p style="font-size:.78rem;color:var(--slate-700);margin-bottom:3px;cursor:pointer;color:#14B8A6;" onclick="openBookingModal(getListingById('${r.id}'))">${r.title} — ${r.price}</p>`).join('')}` : ''}
    ${nearbyClinic.length ? `<p style="font-size:.7rem;font-weight:700;color:var(--slate-500);margin:8px 0 4px;">CLINICAL SPACES</p>${nearbyClinic.map(c => `<p style="font-size:.78rem;color:#818CF8;margin-bottom:3px;cursor:pointer;" onclick="openBookingModal(getListingById('${c.id}'))">${c.title} — ${c.price}</p>`).join('')}` : ''}
  `;
};

window.getListingById = getListingById;

// ===== STAFFING =====
function initStaffing() {
    const grid = document.getElementById('jobsGrid');
    grid.innerHTML = JOBS.map(j => `
    <div class="job-card ${j.urgent ? 'urgent' : ''}">
      <span class="jc-badge ${j.urgent ? 'jc-urgent' : 'jc-open'}">${j.urgent ? '🔴 URGENT' : '● OPEN'}</span>
      <div class="jc-title">${j.title}</div>
      <div class="jc-hosp">📍 ${j.hosp} — ${j.city}</div>
      <div class="jc-detail">⏱ ${j.shift} &nbsp;|&nbsp; ${j.type}</div>
      <div class="jc-footer">
        <span class="jc-pay">${j.pay}</span>
        <button class="jc-apply">Apply Now</button>
      </div>
    </div>`).join('');
    document.getElementById('respondBtn').addEventListener('click', () => toggleMia(true, 'institution'));
    document.getElementById('postNeedBtn').addEventListener('click', () => toggleMia(true, 'institution'));
}

// ===== TRIAGE =====
function initTriage() {
    const container = document.getElementById('clinicLiveCards');
    container.innerHTML = CLINICS_LIVE.map(c => `
    <div class="clinic-wait-card">
      <div>
        <div class="cwc-name">${c.name}</div>
        <div class="cwc-dist">📍 ${c.dist} from you</div>
      </div>
      <div class="cwc-wait">
        <div class="wait-time wait-${c.level}">${c.wait} min</div>
        <div class="wait-label">CURRENT WAIT</div>
      </div>
      <button class="cwc-book" onclick="toggleMia(true,'patient')">Book</button>
    </div>`).join('');
    document.getElementById('startTriageBtn').addEventListener('click', () => toggleMia(true, 'patient'));
    // Animate wait times
    setInterval(() => {
        document.querySelectorAll('.wait-time').forEach((el, i) => {
            const base = CLINICS_LIVE[i]?.wait || 20;
            el.textContent = (base + Math.floor(Math.random() * 6) - 3) + ' min';
        });
    }, 8000);
}

// ===== PRICING =====
function initPricing() {
    renderPricing('landlords');
    document.querySelectorAll('.ptab').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.ptab').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderPricing(btn.dataset.ptab);
        });
    });
}

function renderPricing(tab) {
    const plans = PRICING_DATA[tab];
    document.getElementById('pricingGrid').innerHTML = plans.map(p => `
    <div class="price-card ${p.featured ? 'featured' : ''}">
      ${p.featured ? '<div class="price-featured-tag">MOST POPULAR</div>' : ''}
      <div class="price-tier">${p.tier}</div>
      <div class="price-name">${p.name}</div>
      <div><span class="price-val">${p.price}</span><span class="price-period">${p.period}</span></div>
      <div class="price-desc">${p.desc}</div>
      <ul class="price-features">${p.features.map(f => `<li>${f}</li>`).join('')}</ul>
      <a href="#" class="price-cta">${p.cta}</a>
    </div>`).join('');
    setTimeout(observeCards, 50);
}

// ===== FAQ =====
function initFaq() {
    document.getElementById('faqList').innerHTML = FAQS.map((f, i) => `
    <div class="faq-item" id="faq${i}">
      <div class="faq-q" onclick="toggleFaq(${i})">
        <span>${f.q}</span>
        <div class="faq-icon">+</div>
      </div>
      <div class="faq-a"><p>${f.a}</p></div>
    </div>`).join('');
}

window.toggleFaq = function (i) {
    const item = document.getElementById(`faq${i}`);
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
};

// ===== MIA CHATBOT =====
const MIA_RESPONSES = {
    greeting: "Hello! I'm MIA — your Medical Intelligence Assistant. I can help you:\n\n🏠 **Find & book a space** (room near a hospital, clinical suite)\n👥 **Post a staffing need** (urgent alerts to the community)\n🩺 **Feel unwell?** I'll route you to the right clinic.\n\nWhat can I help you with?",
    practitioner_1: "Got it. Let me search available spaces for you. Which area are you looking in?\n\n• Kitchener / Waterloo\n• Cambridge\n• Guelph\n• Toronto / GTA",
    practitioner_kitchener: "Found 3 available spaces near Kitchener:",
    practitioner_guelph: "Found 2 available spaces near Guelph:",
    practitioner_book: "I've pulled up the booking calendar for you. Select a date and time — you can confirm this instantly, 24/7.",
    institution_1: "Understood. I'll help you post an urgent staffing alert. What role(s) do you need to fill?",
    institution_posted: "🔴 HIGH-PRIORITY ALERT POSTED\n\nYour staffing need has been broadcast to:\n• 847 verified nurses in the region\n• 312 available locum physicians\n• All active ScrubHub recruiters\n\nExpect responses within 2–4 hours. I'll notify you via dashboard.",
    patient_1: "I'm here to help. Please describe your main symptom so I can assess urgency:\n\n• Chest pain / shortness of breath\n• High fever (38.5°C+)\n• Severe pain\n• Minor injury / cold / flu\n• Other",
    patient_triage_low: "Based on what you've described, this is **non-emergency**. I'm routing you to the nearest available clinic — no ER wait needed.\n\nHere are your best options right now:",
    patient_triage_high: "⚠️ Your symptoms may require urgent attention. Please proceed to your nearest Emergency Room or call 911 if symptoms worsen.\n\nNearest ER: Grand River Hospital — Est. wait 4.5 hrs.",
    unknown: "I can help with:\n🏠 Finding & booking a room or clinical suite\n👥 Posting a staffing need\n🩺 Triage & clinic routing\n\nTry one of the quick buttons below, or describe what you need.",
};

let miaIntent = null;
let miaStep = 0;

function initMia() {
    const fab = document.getElementById('miaFab');
    const closeBtn = document.getElementById('miaClose');
    const sendBtn = document.getElementById('miaSend');
    const input = document.getElementById('miaTxt');

    fab.addEventListener('click', () => toggleMia(!miaOpen));
    closeBtn.addEventListener('click', () => toggleMia(false));
    sendBtn.addEventListener('click', sendMiaMessage);
    input.addEventListener('keypress', e => { if (e.key === 'Enter') sendMiaMessage(); });

    document.querySelectorAll('.intent-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            const intent = chip.dataset.intent;
            miaAddUserMsg(chip.textContent.trim());
            handleIntent(intent);
        });
    });

    // Show greeting
    setTimeout(() => miaAddBotMsg(MIA_RESPONSES.greeting), 400);
}

window.toggleMia = function (open, intent) {
    miaOpen = open;
    const panel = document.getElementById('miaPanel');
    const fab = document.getElementById('miaFab');
    panel.classList.toggle('open', open);
    if (open) {
        fab.style.display = 'none';
        document.getElementById('miaTxt').focus();
        if (intent) handleIntent(intent);
    } else {
        fab.style.display = 'flex';
    }
};

function sendMiaMessage() {
    const input = document.getElementById('miaTxt');
    const text = input.value.trim();
    if (!text) return;
    miaAddUserMsg(text);
    input.value = '';
    const lower = text.toLowerCase();
    if (lower.includes('room') || lower.includes('suite') || lower.includes('space') || lower.includes('book') || lower.includes('rent')) {
        handleIntent('practitioner', lower);
    } else if (lower.includes('nurse') || lower.includes('staff') || lower.includes('short') || lower.includes('doctor') || lower.includes('physician')) {
        handleIntent('institution');
    } else if (lower.includes('fever') || lower.includes('pain') || lower.includes('sick') || lower.includes('unwell') || lower.includes('symptom') || lower.includes('hurt')) {
        handleIntent('patient');
    } else if (lower.includes('kitchener') || lower.includes('waterloo') || lower.includes('cambridge') || lower.includes('guelph') || lower.includes('toronto')) {
        handleLocationQuery(lower);
    } else {
        setTimeout(() => miaAddBotMsg(MIA_RESPONSES.unknown), 600);
    }
}

function handleIntent(intent, text) {
    miaIntent = intent;
    showTyping(() => {
        if (intent === 'practitioner') {
            miaAddBotMsg(MIA_RESPONSES.practitioner_1);
        } else if (intent === 'institution') {
            miaAddBotMsg(MIA_RESPONSES.institution_1);
            setTimeout(() => {
                miaAddBotMsg(MIA_RESPONSES.institution_posted);
                document.getElementById('urgentBanner').scrollIntoView({ behavior: 'smooth' });
            }, 2500);
        } else if (intent === 'patient') {
            miaAddBotMsg(MIA_RESPONSES.patient_1);
        }
    });
}

function handleLocationQuery(text) {
    showTyping(() => {
        const isGuelph = text.includes('guelph');
        const isToronto = text.includes('toronto');
        miaAddBotMsg(isGuelph ? MIA_RESPONSES.practitioner_guelph : MIA_RESPONSES.practitioner_kitchener);
        const listings = isGuelph ? RESIDENTIAL.filter(r => r.hosp === 'guelph-general') : isToronto ? RESIDENTIAL.filter(r => r.hosp === 'sunnybrook') : RESIDENTIAL.filter(r => r.hosp === 'grand-river');
        listings.slice(0, 2).forEach(l => {
            setTimeout(() => {
                const el = document.getElementById('miaMsgs');
                const card = document.createElement('div');
                card.className = 'msg msg-mia';
                card.innerHTML = `<div class="msg-card"><div class="msg-card-title">${l.title}</div><div>${l.address}</div><div class="msg-card-detail">${l.price} · ${l.distance}</div></div>`;
                el.appendChild(card);
                el.scrollTop = el.scrollHeight;
            }, 400);
        });
    });
}

function miaAddUserMsg(text) {
    const el = document.getElementById('miaMsgs');
    const msg = document.createElement('div');
    msg.className = 'msg msg-user';
    msg.textContent = text;
    el.appendChild(msg);
    el.scrollTop = el.scrollHeight;
}

function miaAddBotMsg(text) {
    const el = document.getElementById('miaMsgs');
    const msg = document.createElement('div');
    msg.className = 'msg msg-mia';
    msg.innerHTML = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
    el.appendChild(msg);
    el.scrollTop = el.scrollHeight;
}

function showTyping(cb) {
    const el = document.getElementById('miaMsgs');
    const typing = document.createElement('div');
    typing.className = 'msg msg-mia typing';
    typing.innerHTML = '<span></span><span></span><span></span>';
    el.appendChild(typing);
    el.scrollTop = el.scrollHeight;
    setTimeout(() => {
        el.removeChild(typing);
        cb();
    }, 1200);
}

// ===== BOOKING MODAL =====
function initBookingModal() {
    document.getElementById('bmClose').addEventListener('click', closeBookingModal);
    document.getElementById('bookingOverlay').addEventListener('click', e => {
        if (e.target === e.currentTarget) closeBookingModal();
    });
    document.getElementById('calPrev').addEventListener('click', () => { calMonth--; if (calMonth < 0) { calMonth = 11; calYear--; } renderCalendar(); });
    document.getElementById('calNext').addEventListener('click', () => { calMonth++; if (calMonth > 11) { calMonth = 0; calYear++; } renderCalendar(); });
    document.getElementById('btnConfirm').addEventListener('click', confirmBooking);
}

window.openBookingModal = function (listing) {
    if (!listing) return;
    bookingTarget = listing;
    selectedDay = null;
    selectedSlot = null;
    document.getElementById('bmTitle').textContent = listing.title;
    document.getElementById('bmSubtitle').textContent = listing.price + ' · ' + listing.distance;
    document.getElementById('bmSummary').textContent = 'Choose a date and time above';
    document.getElementById('btnConfirm').disabled = true;
    renderCalendar();
    document.getElementById('slotsGrid').innerHTML = '<div class="slots-placeholder">Select a date to view available time slots</div>';
    document.getElementById('bookingOverlay').classList.add('open');
    document.body.style.overflow = 'hidden';
};

function closeBookingModal() {
    document.getElementById('bookingOverlay').classList.remove('open');
    document.body.style.overflow = '';
}

function renderCalendar() {
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    document.getElementById('calMonthLabel').textContent = `${months[calMonth]} ${calYear}`;
    const firstDay = new Date(calYear, calMonth, 1).getDay();
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    const bookedDays = [3, 8, 14, 19, 22]; // mock booked days
    let html = '';
    for (let i = 0; i < firstDay; i++) html += '<div class="cal-day empty"></div>';
    for (let d = 1; d <= daysInMonth; d++) {
        const booked = bookedDays.includes(d);
        const selected = selectedDay === d;
        const cls = selected ? 'selected' : booked ? 'booked' : 'available';
        html += `<div class="cal-day ${cls}" ${!booked ? `onclick="selectDay(${d})"` : ''}>${d}</div>`;
    }
    document.getElementById('calGrid').innerHTML = html;
}

window.selectDay = function (day) {
    selectedDay = day;
    selectedSlot = null;
    document.getElementById('btnConfirm').disabled = true;
    renderCalendar();
    renderSlots();
};

function renderSlots() {
    const slots = ['08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '06:00 PM', '08:00 PM'];
    const unavailable = [1, 4, 6]; // mock unavailable slot indices
    document.getElementById('slotsGrid').innerHTML = slots.map((s, i) => {
        const disabled = unavailable.includes(i);
        return `<button class="slot-btn ${disabled ? '' : 'available'}" ${disabled ? 'disabled' : ''} onclick="selectSlot('${s}',this)">${s}</button>`;
    }).join('');
}

window.selectSlot = function (slot, el) {
    selectedSlot = slot;
    document.querySelectorAll('.slot-btn').forEach(b => b.classList.remove('selected'));
    el.classList.add('selected');
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    document.getElementById('bmSummary').textContent = `${months[calMonth]} ${selectedDay}, ${calYear} at ${slot}`;
    document.getElementById('btnConfirm').disabled = false;
};

function confirmBooking() {
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const summaryEl = document.getElementById('bmSummary');
    summaryEl.innerHTML = `<span style="color:#10B981;font-weight:600;">✓ Booking Confirmed!</span> ${months[calMonth]} ${selectedDay} at ${selectedSlot}`;
    document.getElementById('btnConfirm').textContent = '✓ Confirmed!';
    document.getElementById('btnConfirm').style.background = '#10B981';
    document.getElementById('btnConfirm').disabled = true;
    setTimeout(closeBookingModal, 2200);
}

// ===== INTERSECTION OBSERVERS =====
const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.08 });

function observeCards() {
    document.querySelectorAll('.listing-card,.job-card,.price-card,.triage-step,.clinic-wait-card').forEach(el => {
        if (!el.dataset.observed) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.45s ease, transform 0.45s ease';
            el.dataset.observed = '1';
            cardObserver.observe(el);
        }
    });
}

function initObservers() {
    observeCards();
}
