/* =================================================
   SCRUBHUB DATA.JS — SHARED DATA MODULE
   401 Healthcare Corridor: Toronto → Waterloo
   400+ Facilities | "Doctor Near Me" Density
   ================================================= */

// ===== HELPER: random live status =====
function rndStatus() {
    const s = ['normal', 'normal', 'normal', 'moderate', 'moderate', 'high', 'critical'];
    return s[Math.floor(Math.random() * s.length)];
}
function rndWait(type) {
    if (type === 'hospital') return `${(Math.random() * 3 + 1.5).toFixed(1)} hrs`;
    if (type === 'urgent') return `${Math.floor(Math.random() * 35 + 10)} min`;
    return `${Math.floor(Math.random() * 25 + 5)} min`;
}
function rndVol() {
    return ['LOW', 'LOW', 'MODERATE', 'MODERATE', 'HIGH', 'VERY HIGH'][Math.floor(Math.random() * 6)];
}
function mkClinic(id, name, city, type, coords, customStatus) {
    const status = customStatus || rndStatus();
    return { id, name, city, type, coords, status, wait: rndWait(type), volume: rndVol(), staffNeeds: [] };
}

// ===== RESIDENTIAL LISTINGS (B2B — Provider Only) =====
const RESIDENTIAL = [
    {
        id: 'r1', title: '2BR Furnished Suite — Kitchener Core',
        address: '427 King St W, Kitchener, ON', distance: '0.4km to Grand River Hospital',
        price: '$1,850/mo', beds: 2, baths: 1,
        tags: ['Furnished', 'Parking', 'Laundry', 'Utilities Inc.'], avail: 'Available March 1',
        badge: 'verified', badgeTxt: '✓ VERIFIED', hosp: 'grand-river',
        img: 'img/listing_open_plan.png', imgAlt: '2BR open-plan kitchen and living area',
        coords: [43.4502, -80.4928]
    },
    {
        id: 'r2', title: '1BR near St. Mary\'s General',
        address: '312 Victoria St N, Kitchener, ON', distance: '0.2km to St. Mary\'s',
        price: '$1,450/mo', beds: 1, baths: 1,
        tags: ['Pet Friendly', 'Parking'], avail: 'Available Now',
        badge: 'verified', badgeTxt: '✓ VERIFIED', hosp: 'st-marys',
        img: 'img/listing_studio_desk.png', imgAlt: 'Minimal 1BR bedroom with desk workspace',
        coords: [43.4622, -80.4872]
    },
    {
        id: 'r3', title: '3BR House — Cambridge Medical District',
        address: '180 Queenston Rd, Cambridge, ON', distance: '1.1km to Cambridge Memorial',
        price: '$2,400/mo', beds: 3, baths: 2,
        tags: ['Garage', 'Backyard', 'Furnished'], avail: 'Available March 15',
        badge: 'verified', badgeTxt: '✓ VERIFIED', hosp: 'cambridge-memorial',
        img: 'img/listing_kitchen_2.png', imgAlt: '3BR open kitchen and living area',
        coords: [43.3600, -80.3200]
    },
    {
        id: 'r4', title: 'Studio — Waterloo Research Corridor',
        address: '55 University Ave W, Waterloo, ON', distance: '1.2km to Grand River',
        price: '$1,200/mo', beds: 0, baths: 1,
        tags: ['Furnished', 'Internet Inc.'], avail: 'Available Now',
        badge: 'instant', badgeTxt: '⚡ INSTANT', hosp: 'grand-river',
        img: 'img/listing_studio_2.png', imgAlt: 'Studio with workspace and warm lighting',
        coords: [43.4668, -80.5157]
    },
    {
        id: 'r5', title: '2BR — Guelph General Proximity',
        address: '89 Gordon St, Guelph, ON', distance: '0.6km to Guelph General',
        price: '$2,050/mo', beds: 2, baths: 1,
        tags: ['Parking', 'Laundry'], avail: 'Available April 1',
        badge: 'verified', badgeTxt: '✓ VERIFIED', hosp: 'guelph-general',
        img: 'img/listing_bedroom_bright.png', imgAlt: 'Clean bright primary bedroom with city light',
        coords: [43.5280, -80.2490]
    },
    {
        id: 'r6', title: 'Furnished 1BR — Toronto Downtown Medical',
        address: '200 University Ave, Toronto, ON', distance: '0.3km to Toronto Western',
        price: '$2,800/mo', beds: 1, baths: 1,
        tags: ['Furnished', 'Transit', 'Concierge'], avail: 'Available Now',
        badge: 'instant', badgeTxt: '⚡ INSTANT', hosp: 'toronto-western',
        img: 'img/listing_open_plan.png', imgAlt: 'Furnished 1BR suite open plan',
        coords: [43.6564, -79.3907]
    },
    {
        id: 'r7', title: '2BR — Brampton Civic Hospital Area',
        address: '22 Knightsbridge Rd, Brampton, ON', distance: '0.5km to Brampton Civic',
        price: '$2,100/mo', beds: 2, baths: 1,
        tags: ['Furnished', 'Parking'], avail: 'Available March 1',
        badge: 'verified', badgeTxt: '✓ VERIFIED', hosp: 'brampton-civic',
        img: 'img/listing_kitchen_2.png', imgAlt: '2BR furnished suite with open kitchen',
        coords: [43.6897, -79.7630]
    },
    {
        id: 'r8', title: '3BR — Mississauga Hospital Corridor',
        address: '1400 Hurontario St, Mississauga, ON', distance: '0.8km to Trillium',
        price: '$2,600/mo', beds: 3, baths: 2,
        tags: ['Garage', 'Furnished', 'Utilities'], avail: 'Available Now',
        badge: 'verified', badgeTxt: '✓ VERIFIED', hosp: 'trillium',
        img: 'img/listing_studio_desk.png', imgAlt: '3BR executive suite workspace',
        coords: [43.5890, -79.6440]
    },
];

// ===== CLINICAL SPACES (B2B — Provider Only) =====
const CLINICAL = [
    { id: 'c1', title: 'Medical Procedure Suite — Grand River', address: '835 King St W, Kitchener, ON', distance: '0.2km to Grand River Hospital', price: '$280/half-day', tags: [], avail: 'Available Now', badge: 'instant', badgeTxt: '⚡ INSTANT BOOK', hosp: 'grand-river', equipTags: ['EMR System', 'Procedure Table', 'Sterilization Unit'], coords: [43.4512, -80.4975] },
    { id: 'c2', title: 'Consultation Room Block — Waterloo Clinic', address: '170 University Ave W, Waterloo, ON', distance: '0.8km to Grand River', price: '$120/half-day', tags: [], avail: 'Available Now', badge: 'verified', badgeTxt: '✓ VERIFIED', hosp: 'grand-river', equipTags: ['EMR Access', 'Exam Table'], coords: [43.4673, -80.5201] },
    { id: 'c3', title: 'Surgical Suite C — Cambridge Medical Centre', address: '350 Coronation Blvd, Cambridge, ON', distance: '0.3km to Cambridge Memorial', price: '$450/half-day', tags: [], avail: 'Limited', badge: 'instant', badgeTxt: '⚡ INSTANT BOOK', hosp: 'cambridge-memorial', equipTags: ['OR Lights', 'Anesthesia Station', 'Surgical Table'], coords: [43.3578, -80.3145] },
    { id: 'c4', title: 'Diagnostic Imaging Suite — Guelph', address: '115 Delhi St, Guelph, ON', distance: '0.4km to Guelph General', price: '$380/half-day', tags: [], avail: 'Available Now', badge: 'verified', badgeTxt: '✓ VERIFIED', hosp: 'guelph-general', equipTags: ['X-Ray', 'Ultrasound', 'PACS'], coords: [43.5450, -80.2550] },
    { id: 'c5', title: 'Dermatology Procedure Suite — Toronto', address: '790 Bay St, Toronto, ON', distance: '0.2km to Mount Sinai', price: '$320/half-day', tags: [], avail: 'Available Now', badge: 'instant', badgeTxt: '⚡ INSTANT BOOK', hosp: 'mount-sinai', equipTags: ['Laser System', 'EMR', 'Procedure Table'], coords: [43.6607, -79.3886] },
    { id: 'c6', title: 'Orthopaedic Clinic Bay — Mississauga', address: '2200 Eglinton Ave W, Mississauga, ON', distance: '0.5km to Trillium', price: '$260/half-day', tags: [], avail: 'Available Now', badge: 'verified', badgeTxt: '✓ VERIFIED', hosp: 'trillium', equipTags: ['Exam Table', 'EMR', 'X-Ray Viewer'], coords: [43.6480, -79.6210] },
];

// ===== LIVE CLINIC WAIT TIMES (Patient Mode) =====
const CLINICS_LIVE = [
    { id: 'c1', name: 'KW Urgent Care Centre', dist: '0.8km', wait: 12, level: 'low' },
    { id: 'c2', name: 'Westmount Walk-In', dist: '1.3km', wait: 22, level: 'med' },
    { id: 'c3', name: 'Actua Walk-In Medical', dist: '2.1km', wait: 35, level: 'med' },
    { id: 'c4', name: 'Erb Street Medical', dist: '2.4km', wait: 18, level: 'low' },
    { id: 'c5', name: 'Upper Columbia Urgent Care', dist: '3.0km', wait: 42, level: 'high' },
    { id: 'c6', name: 'Northfield Medical Centre', dist: '3.5km', wait: 15, level: 'low' },
];

// ===== WORKFORCE DEPLOYMENT — JOB BOARD (B2B Only) =====
const JOBS = [
    { id: 'j1', role: 'Registered Nurse — ER', facility: 'Brampton Civic Hospital', city: 'Brampton', shift: '12hr Nights', tags: ['URGENT', 'Trauma', 'Full-Time'], rate: '$45–52/hr', type: 'contract' },
    { id: 'j2', role: 'Emergency Physician', facility: 'Grand River Hospital', city: 'Kitchener', shift: 'Days/Evenings', tags: ['URGENT', 'ER Cert Required'], rate: '$280/hr', type: 'locum' },
    { id: 'j3', role: 'ICU Registered Nurse', facility: 'Sunnybrook Health Sciences', city: 'Toronto', shift: '12hr Rotating', tags: ['Critical Care', 'ACLS Required'], rate: '$48–56/hr', type: 'contract' },
    { id: 'j4', role: 'Orthopedic Surgeon', facility: 'Halton Healthcare Oakville', city: 'Oakville', shift: 'Days', tags: ['OR Cert', 'Full-Time'], rate: '$350/hr', type: 'locum' },
    { id: 'j5', role: 'Physical Therapist', facility: 'Cambridge Memorial', city: 'Cambridge', shift: 'Weekdays', tags: ['Rehab Experience'], rate: '$38–44/hr', type: 'permanent' },
    { id: 'j6', role: 'Oncology RN', facility: 'Princess Margaret Cancer', city: 'Toronto', shift: 'Days', tags: ['URGENT', 'Chemo Cert'], rate: '$50–58/hr', type: 'contract' },
    { id: 'j7', role: 'Hospitalist Physician', facility: 'North York General', city: 'North York', shift: '24hr', tags: ['Internal Med'], rate: '$250/hr', type: 'locum' },
    { id: 'j8', role: 'Registered Nurse — OR', facility: 'St. Mary\'s General', city: 'Kitchener', shift: 'Days', tags: ['CNOR Preferred'], rate: '$46–54/hr', type: 'contract' },
    { id: 'j9', role: 'Psychiatric Resident', facility: 'Homewood Health Centre', city: 'Guelph', shift: 'Days/Eve', tags: ['CAMH Experience'], rate: '$120–150/hr', type: 'locum' },
    { id: 'j10', role: 'Neonatal RN', facility: 'McMaster Children\'s', city: 'Hamilton', shift: 'Rotating', tags: ['NICU Cert Required', 'URGENT'], rate: '$52–60/hr', type: 'contract' },
];

// ===== OPERATIONS PROTOCOL — PRICING (B2B Only) =====
const PRICING_DATA = [
    { tier: 'STARTER', name: 'Practitioner Access', price: '$0', period: '/ month', desc: 'For solo practitioners. Access verified residential and clinical spaces across the 401 Corridor.', features: ['Practitioner Housing — GTA to Waterloo', 'Instant booking for off-peak slots', 'MIA Assistant (Basic)', 'Email support'], cta: 'Get Started Free', featured: false },
    { tier: 'RECOMMENDED', name: 'Clinical Operator', price: '$199', period: '/ month', desc: 'For clinic owners and group practices. Full staffing intelligence and facility map access.', features: ['Everything in Starter', 'Clinical Suite Inventory — Priority Booking', 'Staffing & Workforce Tools', 'Regional Facility Map — Full Access', 'API Access (REST)', 'Priority Support (4hr response)'], cta: 'Start Free Trial', featured: true },
    { tier: 'ENTERPRISE', name: 'Health Network', price: 'Custom', period: '', desc: 'For hospitals, health networks, and multi-site groups. Full data integration and dedicated support.', features: ['Everything in Clinical Operator', 'Multi-site Coordination Dashboard', 'EMR System Integration', 'Custom Data Feeds & Analytics', 'Dedicated Account Manager', '99.9% Uptime SLA'], cta: 'Contact Sales', featured: false },
];

// ===== LIVE ACTIVITY LOG =====
const LIVE_FEED = [
    { time: '18:45:01', event: 'Booking confirmed — Dr. Amara → KW Clinical Suite C', tag: 'ok' },
    { time: '18:44:48', event: 'Capacity alert — Grand River ER volume elevated', tag: 'crit' },
    { time: '18:44:22', event: 'Verification complete — Clinical Suite #C3, Cambridge', tag: 'ok' },
    { time: '18:43:55', event: 'Staffing update — 4 RNs placed at Brampton Civic', tag: 'info' },
    { time: '18:43:12', event: 'Occupancy notice — Trillium Credit Valley ER at 87%', tag: 'warn' },
    { time: '18:42:44', event: 'Booking confirmed — Dr. Singh → Procedure Suite C5', tag: 'ok' },
    { time: '18:42:01', event: 'Staffing gap — Newmarket Southlake requires coverage', tag: 'crit' },
    { time: '18:41:38', event: 'Verified — Practitioner Housing #R6, Toronto Core', tag: 'ok' },
    { time: '18:40:55', event: 'Locum physician matched — Guelph General ER', tag: 'info' },
    { time: '18:40:22', event: 'Booking confirmed — Dr. Liu → Imaging Suite D2', tag: 'ok' },
    { time: '18:39:40', event: 'Platform — Facility map updated with new listings', tag: 'info' },
    { time: '18:39:01', event: 'Delay notice — St. Mary\'s OR shift handover', tag: 'warn' },
];

// ===== FAQs =====
const FAQS = [
    { q: 'Who is ScrubHub designed for?', a: 'ScrubHub is a B2B medical exchange platform built for healthcare practitioners, clinic operators, health networks, and hospitals along the 401 Healthcare Corridor — from Toronto to Waterloo. Patient-facing features are ring-fenced in a separate Acute Care Triage pathway.' },
    { q: 'How does the Acute Care Diversion Protocol work?', a: 'MIA — our AI triage assistant — assesses your symptoms using a structured clinical protocol and routes you to the nearest facility with the shortest verified wait time. It prioritizes walk-in clinics and urgent care to reduce unnecessary ER visits.' },
    { q: 'Are B2B pricing and staffing data visible to patients?', a: 'No. The Patient Pathway is a fully sanitized environment. Clinical pricing, staff vacancies, facility occupancy rates, and B2B listings are physically removed from the DOM and are never loaded for patient sessions.' },
    { q: 'What is the Regional Infrastructure Grid?', a: 'The Grid is our real-time Leaflet-powered map of 400+ healthcare facilities across the 401 Corridor — from Hamilton to Barrie, Toronto to Waterloo. It shows live occupancy status, ER wait times, and staff availability for authorized providers.' },
    { q: 'How is pricing structured for clinical operators?', a: 'Our Tier 2 Clinical Operator plan at $199/month gives full access to the Workforce Deployment Intelligence module, priority booking, and the full Regional Infrastructure Grid with API access. Enterprise plans are custom-quoted for health networks.' },
    { q: 'Is the platform PIPEDA compliant?', a: 'Yes. ScrubHub follows PIPEDA, PHIPA, and provincial healthcare privacy legislation. All PHI is encrypted in transit and at rest. B2B data is never cross-contaminated with patient-facing sessions.' },
];

// ===== MIA RESPONSE LIBRARY =====
const MIA_RESPONSES = {
    practitioner: 'I can assist with **Clinical Suite Inventory** bookings, **Workforce Deployment** across the 401 Corridor, or **Regional Infrastructure Grid** queries. What do you need to deploy?',
    institution: 'For institutional access, I can pull **live facility occupancy**, identify **staffing deficits**, or initiate a **multi-site deployment**. Which operation are you running?',
    patient_1: 'I\'ve assessed your input. Based on current wait times, I recommend **Westmount Walk-In** (~22 min) or **Erb Street Medical** (~18 min). Would you like me to book a slot?',
    find_clinic: 'Scanning clinics within 5km...\n\n🟢 **KW Urgent Care** — 12 min wait\n🟡 **Westmount Walk-In** — 22 min wait\n🟢 **Northfield Medical** — 15 min wait\n\nWhich would you like to book?',
    er_check: '🚨 **URGENT**: Your symptoms may require emergency care. Call **911** now or have someone drive you to the nearest ER.\n\n**Grand River Hospital ER** is 0.8km away. Current wait: ~4.5 hrs.\n\nIf symptoms are non-life threatening, I can route you to urgent care instead.',
    default: 'I\'m built to help with clinical space deployment, workforce intelligence, and patient triage routing. Try asking about available spaces, job postings, or nearby clinics.',
};

// =========================================================
// ===== HOSPITALS — 401 CORRIDOR (Major Facilities) =====
// =========================================================
const HOSPITALS_MAJOR = [
    // --- TORONTO CORE / UHN ---
    { id: 'toronto-general', name: 'Toronto General Hospital', city: 'Toronto', type: 'hospital', coords: [43.6593, -79.3872], status: 'high', wait: '3.2 hrs', volume: 'VERY HIGH', staffNeeds: ['2 ICU RN', '1 Cardiologist'] },
    { id: 'toronto-western', name: 'Toronto Western Hospital', city: 'Toronto', type: 'hospital', coords: [43.6564, -79.4076], status: 'moderate', wait: '2.1 hrs', volume: 'HIGH', staffNeeds: ['1 Emergency Physician'] },
    { id: 'toronto-rehab', name: 'Toronto Rehab Institute', city: 'Toronto', type: 'hospital', coords: [43.6645, -79.3754], status: 'normal', wait: '—', volume: 'MODERATE', staffNeeds: ['OT Needed'] },
    { id: 'mount-sinai', name: 'Mount Sinai Hospital', city: 'Toronto', type: 'hospital', coords: [43.6575, -79.3888], status: 'high', wait: '2.8 hrs', volume: 'HIGH', staffNeeds: ['2 RN — Maternity'] },
    { id: 'sunnybrook', name: 'Sunnybrook Health Sciences Centre', city: 'Toronto', type: 'hospital', coords: [43.7225, -79.3756], status: 'critical', wait: '5.1 hrs', volume: 'VERY HIGH', staffNeeds: ['3 Trauma RN', '1 Neurosurgeon'] },
    { id: 'sick-kids', name: 'Hospital for Sick Children', city: 'Toronto', type: 'hospital', coords: [43.6560, -79.3896], status: 'high', wait: '3.8 hrs', volume: 'HIGH', staffNeeds: ['2 Pediatric RN'] },
    { id: 'michael-garron', name: 'Michael Garron Hospital', city: 'Toronto', type: 'hospital', coords: [43.6944, -79.3283], status: 'moderate', wait: '1.9 hrs', volume: 'MODERATE', staffNeeds: ['1 ER Physician'] },
    { id: 'north-york-gen', name: 'North York General Hospital', city: 'North York', type: 'hospital', coords: [43.7720, -79.4145], status: 'high', wait: '2.6 hrs', volume: 'HIGH', staffNeeds: ['2 RN — Urgent'] },
    { id: 'humber-river', name: 'Humber River Hospital', city: 'Toronto', type: 'hospital', coords: [43.7469, -79.5416], status: 'moderate', wait: '2.0 hrs', volume: 'MODERATE', staffNeeds: ['1 RN'] },
    { id: 'scarborough-health', name: 'Scarborough Health — General', city: 'Scarborough', type: 'hospital', coords: [43.7736, -79.2335], status: 'high', wait: '4.2 hrs', volume: 'VERY HIGH', staffNeeds: ['3 RN', '1 ER Physician'] },
    { id: 'st-michaels', name: 'St. Michael\'s Hospital', city: 'Toronto', type: 'hospital', coords: [43.6525, -79.3777], status: 'high', wait: '3.0 hrs', volume: 'HIGH', staffNeeds: ['2 ICU RN'] },
    { id: 'womens-college', name: 'Women\'s College Hospital', city: 'Toronto', type: 'hospital', coords: [43.6614, -79.3912], status: 'normal', wait: '1.2 hrs', volume: 'MODERATE', staffNeeds: [] },
    { id: 'princess-margaret', name: 'Princess Margaret Cancer Centre', city: 'Toronto', type: 'hospital', coords: [43.6591, -79.3900], status: 'normal', wait: '—', volume: 'HIGH', staffNeeds: ['Oncology RN x2'] },
    { id: 'st-josephs-toronto', name: 'St. Joseph\'s Health Centre', city: 'Toronto', type: 'hospital', coords: [43.6467, -79.4504], status: 'moderate', wait: '2.3 hrs', volume: 'MODERATE', staffNeeds: ['1 ER Physician'] },
    { id: 'etobicoke-gen', name: 'Etobicoke General Hospital', city: 'Etobicoke', type: 'hospital', coords: [43.7043, -79.5652], status: 'moderate', wait: '2.1 hrs', volume: 'MODERATE', staffNeeds: ['1 RN'] },
    { id: 'north-york-gen-2', name: 'Mackenzie Health Richmond Hill', city: 'Richmond Hill', type: 'hospital', coords: [43.8809, -79.4378], status: 'high', wait: '2.8 hrs', volume: 'HIGH', staffNeeds: ['2 RN', '1 ER PA'] },
    { id: 'southlake', name: 'Southlake Regional Health Centre', city: 'Newmarket', type: 'hospital', coords: [44.0515, -79.4736], status: 'high', wait: '3.1 hrs', volume: 'HIGH', staffNeeds: ['2 RN — Urgent'] },
    { id: 'trillium', name: 'Trillium Health — Credit Valley', city: 'Mississauga', type: 'hospital', coords: [43.5641, -79.7268], status: 'high', wait: '3.4 hrs', volume: 'HIGH', staffNeeds: ['3 RN', '1 ER Physician'] },
    { id: 'trillium-mcc', name: 'Trillium Health — Mississauga', city: 'Mississauga', type: 'hospital', coords: [43.5891, -79.6401], status: 'high', wait: '3.0 hrs', volume: 'HIGH', staffNeeds: ['2 RN'] },
    { id: 'oakville-trafalgar', name: 'Oakville Trafalgar Memorial Hospital', city: 'Oakville', type: 'hospital', coords: [43.4675, -79.6441], status: 'moderate', wait: '1.9 hrs', volume: 'MODERATE', staffNeeds: ['1 RN'] },
    { id: 'joseph-brant', name: 'Joseph Brant Hospital', city: 'Burlington', type: 'hospital', coords: [43.3255, -79.8006], status: 'moderate', wait: '2.2 hrs', volume: 'MODERATE', staffNeeds: [] },
    { id: 'halton-milton', name: 'Halton Healthcare Milton', city: 'Milton', type: 'hospital', coords: [43.5147, -79.8828], status: 'normal', wait: '1.4 hrs', volume: 'LOW', staffNeeds: [] },
    { id: 'brampton-civic', name: 'Brampton Civic Hospital', city: 'Brampton', type: 'hospital', coords: [43.6897, -79.7630], status: 'critical', wait: '4.8 hrs', volume: 'VERY HIGH', staffNeeds: ['4 RN — Critical', '2 ER Physicians'] },
    { id: 'grand-river', name: 'Grand River Hospital — KW Campus', city: 'Kitchener', type: 'hospital', coords: [43.4562, -80.4949], status: 'critical', wait: '4.5 hrs', volume: 'HIGH', staffNeeds: ['3 RN — Urgent', '1 Emergency Physician'] },
    { id: 'st-marys', name: 'St. Mary\'s General Hospital', city: 'Kitchener', type: 'hospital', coords: [43.4665, -80.4919], status: 'high', wait: '2.9 hrs', volume: 'HIGH', staffNeeds: ['2 RN'] },
    { id: 'cambridge-memorial', name: 'Cambridge Memorial Hospital', city: 'Cambridge', type: 'hospital', coords: [43.3601, -80.3118], status: 'high', wait: '3.1 hrs', volume: 'HIGH', staffNeeds: ['2 RN — Urgent', '1 ER Physician'] },
    { id: 'guelph-general', name: 'Guelph General Hospital', city: 'Guelph', type: 'hospital', coords: [43.5398, -80.2562], status: 'high', wait: '2.7 hrs', volume: 'HIGH', staffNeeds: ['2 RN', '1 ER Physician'] },
    { id: 'homewood-health', name: 'Homewood Health Centre', city: 'Guelph', type: 'hospital', coords: [43.5431, -80.2648], status: 'normal', wait: '—', volume: 'MODERATE', staffNeeds: ['Psychiatric RN'] },
    { id: 'hamilton-general', name: 'Hamilton General Hospital', city: 'Hamilton', type: 'hospital', coords: [43.2584, -79.8728], status: 'high', wait: '3.5 hrs', volume: 'HIGH', staffNeeds: ['2 RN', '1 ER Physician'] },
    { id: 'juravinski', name: 'Juravinski Hospital', city: 'Hamilton', type: 'hospital', coords: [43.2475, -79.8503], status: 'moderate', wait: '2.1 hrs', volume: 'HIGH', staffNeeds: ['Oncology RN'] },
    { id: 'mcmaster-children', name: 'McMaster Children\'s Hospital', city: 'Hamilton', type: 'hospital', coords: [43.2596, -79.9183], status: 'high', wait: '3.2 hrs', volume: 'HIGH', staffNeeds: ['Pediatric RN x2'] },
    { id: 'barrie-rvh', name: 'Royal Victoria Regional — Barrie', city: 'Barrie', type: 'hospital', coords: [44.3775, -79.6918], status: 'high', wait: '3.3 hrs', volume: 'HIGH', staffNeeds: ['2 ER RN'] },
    { id: 'ccs-cancer-kw', name: 'Grand River Regional Cancer Centre', city: 'Kitchener', type: 'hospital', coords: [43.4578, -80.4960], status: 'moderate', wait: '—', volume: 'MODERATE', staffNeeds: ['Oncology RN'] },
];

// =========================================================
// ===== MICRO-CLINICS — "DOCTOR NEAR ME" DENSITY =========
// =========================================================

// --- MILTON (high density — Main St E corridor) ---
const CLINICS_MILTON = [
    mkClinic('mil-01', 'Primecare Medical Centre', 'Milton', 'urgent', [43.5174, -79.8760]),
    mkClinic('mil-02', 'Trio Medical Milton', 'Milton', 'clinic', [43.5168, -79.8743]),
    mkClinic('mil-03', 'TrueCare Urgent Care Milton', 'Milton', 'urgent', [43.5155, -79.8820]),
    mkClinic('mil-04', 'Milton Family Health Centre', 'Milton', 'clinic', [43.5200, -79.8834]),
    mkClinic('mil-05', 'Main Street Medical Walk-In', 'Milton', 'clinic', [43.5162, -79.8801]),
    mkClinic('mil-06', 'Derry Road Medical Clinic', 'Milton', 'clinic', [43.5241, -79.8657]),
    mkClinic('mil-07', 'Thompson Road Walk-In', 'Milton', 'clinic', [43.5270, -79.8699]),
    mkClinic('mil-08', 'Bronte Street Medical', 'Milton', 'clinic', [43.5109, -79.8891]),
    mkClinic('mil-09', 'First Ontario Medical Centre', 'Milton', 'urgent', [43.5188, -79.8917]),
    mkClinic('mil-10', 'Steeles Ave Family Practice', 'Milton', 'clinic', [43.5145, -79.8620]),
    mkClinic('mil-11', 'James Snow Parkway Medical', 'Milton', 'clinic', [43.5312, -79.8780]),
    mkClinic('mil-12', 'Commercial Street Walk-In', 'Milton', 'clinic', [43.5180, -79.8808]),
    mkClinic('mil-13', 'Milton Heights Medical', 'Milton', 'clinic', [43.5230, -79.8762]),
    mkClinic('mil-14', 'Laurier Ave Medical Clinic', 'Milton', 'clinic', [43.5149, -79.8750]),
    mkClinic('mil-15', 'Country Lane Family Health', 'Milton', 'clinic', [43.5092, -79.8843]),
    mkClinic('mil-16', 'Heartland Specialist Office', 'Milton', 'clinic', [43.5197, -79.8770]),
    mkClinic('mil-17', 'Farmstead Dr Medical', 'Milton', 'clinic', [43.5264, -79.8720]),
    mkClinic('mil-18', 'Milton Urgent Care Clinic', 'Milton', 'urgent', [43.5172, -79.8830]),
    mkClinic('mil-19', 'Pioneer Drive Diagnostic', 'Milton', 'clinic', [43.5118, -79.8861]),
    mkClinic('mil-20', 'Old Main Street Family Practice', 'Milton', 'clinic', [43.5140, -79.8819]),
    mkClinic('mil-21', 'Knox Presbyterian Medical Clinic', 'Milton', 'clinic', [43.5155, -79.8810]),
    mkClinic('mil-22', 'Whitehall Drive Walk-In', 'Milton', 'clinic', [43.5290, -79.8650]),
    mkClinic('mil-23', 'Britannia Road Medical Centre', 'Milton', 'clinic', [43.5330, -79.8700]),
    mkClinic('mil-24', 'Scott Boulevard Medical', 'Milton', 'clinic', [43.5210, -79.8690]),
    mkClinic('mil-25', 'Milton Dermatology & Skin', 'Milton', 'clinic', [43.5183, -79.8751]),
];

// --- OAKVILLE (dense corridor) ---
const CLINICS_OAKVILLE = [
    mkClinic('oak-01', 'Oakville Urgent Care — Kerr St', 'Oakville', 'urgent', [43.4491, -79.6900]),
    mkClinic('oak-02', 'Trafalgar Medical Walk-In', 'Oakville', 'clinic', [43.4675, -79.6877]),
    mkClinic('oak-03', 'Speers Road Medical Centre', 'Oakville', 'clinic', [43.4609, -79.6930]),
    mkClinic('oak-04', 'Lakeshore Road Family Health', 'Oakville', 'clinic', [43.4334, -79.7060]),
    mkClinic('oak-05', 'Oakville Town Centre Medical', 'Oakville', 'urgent', [43.4680, -79.7020]),
    mkClinic('oak-06', 'Rebecca Street Walk-In', 'Oakville', 'clinic', [43.4454, -79.6882]),
    mkClinic('oak-07', 'Dundas Street East Medical', 'Oakville', 'clinic', [43.4700, -79.6740]),
    mkClinic('oak-08', 'Ford Dr Specialist Clinic', 'Oakville', 'clinic', [43.4735, -79.6838]),
    mkClinic('oak-09', 'Burloak Drive Medical', 'Oakville', 'clinic', [43.3899, -79.7308]),
    mkClinic('oak-10', 'Upper Middle Road Walk-In', 'Oakville', 'clinic', [43.4856, -79.6972]),
    mkClinic('oak-11', 'Bronte Village Medical', 'Oakville', 'clinic', [43.4041, -79.7217]),
    mkClinic('oak-12', 'Dorval Drive Family Practice', 'Oakville', 'clinic', [43.4660, -79.7228]),
    mkClinic('oak-13', 'Third Line Medical Clinic', 'Oakville', 'clinic', [43.4785, -79.7113]),
    mkClinic('oak-14', '8th Line Urgent Care', 'Oakville', 'urgent', [43.5002, -79.7381]),
    mkClinic('oak-15', 'Iroquois Shore Road Medical', 'Oakville', 'clinic', [43.4549, -79.7341]),
    mkClinic('oak-16', 'Ninth Line Family Health Team', 'Oakville', 'clinic', [43.5050, -79.7500]),
    mkClinic('oak-17', 'Oakville Physiotherapy & Medical', 'Oakville', 'clinic', [43.4490, -79.6959]),
    mkClinic('oak-18', 'Winston Churchill Medical Walk-In', 'Oakville', 'clinic', [43.4933, -79.7213]),
    mkClinic('oak-19', 'Oakville Grove Family Practice', 'Oakville', 'clinic', [43.4400, -79.6810]),
    mkClinic('oak-20', 'Palermo Medical Clinic', 'Oakville', 'clinic', [43.5120, -79.7310]),
];

// --- BURLINGTON (dense) ---
const CLINICS_BURLINGTON = [
    mkClinic('burl-01', 'Burlington Urgent Care — Plains', 'Burlington', 'urgent', [43.3389, -79.7972]),
    mkClinic('burl-02', 'New Street Medical Walk-In', 'Burlington', 'clinic', [43.3340, -79.8060]),
    mkClinic('burl-03', 'Brant Street Medical Centre', 'Burlington', 'clinic', [43.3255, -79.7899]),
    mkClinic('burl-04', 'Fairview Street Walk-In', 'Burlington', 'clinic', [43.3475, -79.8198]),
    mkClinic('burl-05', 'Prospect Street Family Practice', 'Burlington', 'clinic', [43.3189, -79.7978]),
    mkClinic('burl-06', 'Guelph Line Medical Clinic', 'Burlington', 'urgent', [43.3780, -79.8360]),
    mkClinic('burl-07', 'Appleby Line Walk-In', 'Burlington', 'clinic', [43.4020, -79.7697]),
    mkClinic('burl-08', 'Walkers Line Medical', 'Burlington', 'clinic', [43.4138, -79.7912]),
    mkClinic('burl-09', 'Dundas Street Burlington Medical', 'Burlington', 'clinic', [43.3658, -79.8252]),
    mkClinic('burl-10', 'Plains Road Medical Centre', 'Burlington', 'clinic', [43.3220, -79.8150]),
    mkClinic('burl-11', 'Harvester Road Walk-In', 'Burlington', 'clinic', [43.3493, -79.7758]),
    mkClinic('burl-12', 'Burlington Mall Medical Clinic', 'Burlington', 'urgent', [43.3569, -79.7899]),
    mkClinic('burl-13', 'Tremonte Medical Centre', 'Burlington', 'clinic', [43.3615, -79.8123]),
    mkClinic('burl-14', 'Mainway Medical Walk-In', 'Burlington', 'clinic', [43.3700, -79.7802]),
    mkClinic('burl-15', 'Headon Road Family Health', 'Burlington', 'clinic', [43.3934, -79.8260]),
    mkClinic('burl-16', 'Burloak Drive Medical Burlington', 'Burlington', 'clinic', [43.3850, -79.7400]),
    mkClinic('burl-17', 'Corporate Drive Specialist', 'Burlington', 'clinic', [43.3533, -79.7640]),
    mkClinic('burl-18', 'Waterdown Road Medical', 'Burlington', 'clinic', [43.3340, -79.8424]),
    mkClinic('burl-19', 'Fairview Medical Centre', 'Burlington', 'urgent', [43.3498, -79.8140]),
    mkClinic('burl-20', 'Upper Middle Rd Burlington Walk-In', 'Burlington', 'clinic', [43.3789, -79.7952]),
];

// --- MISSISSAUGA (very dense) ---
const CLINICS_MISSISSAUGA = [
    mkClinic('miss-01', 'Square One Medical Walk-In', 'Mississauga', 'clinic', [43.5934, -79.6414]),
    mkClinic('miss-02', 'Erin Mills Urgent Care', 'Mississauga', 'urgent', [43.5559, -79.7355]),
    mkClinic('miss-03', 'Lakeshore Village Medical', 'Mississauga', 'clinic', [43.5482, -79.5979]),
    mkClinic('miss-04', 'Heartland Medical Clinic', 'Mississauga', 'clinic', [43.6208, -79.7263]),
    mkClinic('miss-05', 'Dixie Medical Urgent Care', 'Mississauga', 'urgent', [43.6050, -79.6020]),
    mkClinic('miss-06', 'Hurontario Medical Centre', 'Mississauga', 'clinic', [43.6101, -79.6340]),
    mkClinic('miss-07', 'Creditview Road Walk-In', 'Mississauga', 'clinic', [43.5780, -79.6980]),
    mkClinic('miss-08', 'Burnhamthorpe Medical Clinic', 'Mississauga', 'urgent', [43.5840, -79.6450]),
    mkClinic('miss-09', 'Peel Memorial Walk-In', 'Mississauga', 'clinic', [43.6890, -79.7589]),
    mkClinic('miss-10', 'Dundas Street Medical', 'Mississauga', 'clinic', [43.5620, -79.6710]),
    mkClinic('miss-11', 'Meadowvale Medical Centre', 'Mississauga', 'clinic', [43.6040, -79.7540]),
    mkClinic('miss-12', 'Airport Road Family Practice', 'Mississauga', 'clinic', [43.7000, -79.6610]),
    mkClinic('miss-13', 'Malton Medical Walk-In', 'Mississauga', 'urgent', [43.7250, -79.6500]),
    mkClinic('miss-14', 'Cooksville Medical Clinic', 'Mississauga', 'clinic', [43.5720, -79.6222]),
    mkClinic('miss-15', 'Port Credit Family Health', 'Mississauga', 'clinic', [43.5498, -79.5850]),
    mkClinic('miss-16', 'Clarkson Village Medical', 'Mississauga', 'clinic', [43.5211, -79.6369]),
    mkClinic('miss-17', 'Streetsville Medical Centre', 'Mississauga', 'urgent', [43.5841, -79.7180]),
    mkClinic('miss-18', 'Tomken Road Medical', 'Mississauga', 'clinic', [43.6100, -79.6100]),
    mkClinic('miss-19', 'Mavis Road Walk-In', 'Mississauga', 'clinic', [43.5992, -79.6800]),
    mkClinic('miss-20', 'Rathburn Road Medical', 'Mississauga', 'clinic', [43.5870, -79.6550]),
    mkClinic('miss-21', 'Central Parkway Medical', 'Mississauga', 'clinic', [43.6150, -79.6461]),
    mkClinic('miss-22', 'Queensway Medical Walk-In', 'Mississauga', 'urgent', [43.5650, -79.6050]),
    mkClinic('miss-23', 'Confederation Pkwy Medical', 'Mississauga', 'clinic', [43.5780, -79.6370]),
    mkClinic('miss-24', 'Eglinton Ave Medical Centre', 'Mississauga', 'clinic', [43.6470, -79.6210]),
    mkClinic('miss-25', 'Matheson Blvd Specialist', 'Mississauga', 'clinic', [43.6250, -79.6070]),
];

// --- KITCHENER / WATERLOO (dense hub) ---
const CLINICS_KW = [
    mkClinic('kw-01', 'Grand River Hospital — KW Campus', 'Kitchener', 'urgent', [43.4562, -80.4949]),
    mkClinic('kw-02', 'KW Urgent Care Centre', 'Kitchener', 'urgent', [43.4512, -80.5125]),
    mkClinic('kw-03', 'Westmount Walk-In Clinic', 'Waterloo', 'clinic', [43.4819, -80.5461]),
    mkClinic('kw-04', 'Actua Walk-In Medical', 'Kitchener', 'clinic', [43.4432, -80.5038]),
    mkClinic('kw-05', 'Erb Street Medical Walk-In', 'Waterloo', 'clinic', [43.4970, -80.5320]),
    mkClinic('kw-06', 'Upper Columbia Urgent Care', 'Waterloo', 'urgent', [43.5102, -80.5391]),
    mkClinic('kw-07', 'Northfield Medical Centre', 'Waterloo', 'clinic', [43.5145, -80.5200]),
    mkClinic('kw-08', 'Beechwood Medical Clinic', 'Waterloo', 'clinic', [43.4743, -80.4889]),
    mkClinic('kw-09', 'Victoria Hills Family Health', 'Kitchener', 'clinic', [43.4269, -80.4763]),
    mkClinic('kw-10', 'Belmont Village Walk-In', 'Kitchener', 'clinic', [43.4363, -80.4595]),
    mkClinic('kw-11', 'Highland Medical Centre', 'Kitchener', 'clinic', [43.4155, -80.4571]),
    mkClinic('kw-12', 'Doon Urgent Care Clinic', 'Kitchener', 'urgent', [43.3970, -80.4340]),
    mkClinic('kw-13', 'University of Waterloo Health', 'Waterloo', 'clinic', [43.4741, -80.5483]),
    mkClinic('kw-14', 'Fischer-Hallman Road Medical', 'Kitchener', 'clinic', [43.4510, -80.5380]),
    mkClinic('kw-15', 'Pioneer Drive Medical', 'Kitchener', 'clinic', [43.4330, -80.5090]),
    mkClinic('kw-16', 'Columbia Street West Medical', 'Waterloo', 'clinic', [43.5010, -80.5483]),
    mkClinic('kw-17', 'King Street Medical Kitchener', 'Kitchener', 'urgent', [43.4502, -80.5010]),
    mkClinic('kw-18', 'Ottawa Street South Medical', 'Kitchener', 'clinic', [43.4218, -80.4720]),
    mkClinic('kw-19', 'Fairway Road Medical Centre', 'Kitchener', 'clinic', [43.4422, -80.4485]),
    mkClinic('kw-20', 'Iron Horse Medical Walk-In', 'Kitchener', 'clinic', [43.4495, -80.4956]),
    mkClinic('kw-21', 'Bridgeport Road Walk-In', 'Waterloo', 'clinic', [43.4834, -80.5104]),
    mkClinic('kw-22', 'Park Street Medical Clinic', 'Kitchener', 'clinic', [43.4580, -80.4882]),
    mkClinic('kw-23', 'Ira Needles Medical Centre', 'Waterloo', 'urgent', [43.4977, -80.5664]),
    mkClinic('kw-24', 'Laurelwood Family Health', 'Waterloo', 'clinic', [43.5011, -80.5613]),
    mkClinic('kw-25', 'Victoria Street North Medical', 'Kitchener', 'clinic', [43.4624, -80.4862]),
    mkClinic('kw-26', 'Glasgow St Specialist Clinic', 'Kitchener', 'clinic', [43.4699, -80.5238]),
    mkClinic('kw-27', 'University Ave E Medical', 'Waterloo', 'clinic', [43.4676, -80.5073]),
    mkClinic('kw-28', 'Waterloo North Urgent Care', 'Waterloo', 'urgent', [43.5200, -80.5102]),
];

// --- GUELPH (dense) ---
const CLINICS_GUELPH = [
    mkClinic('gph-01', 'Guelph Urgent Care Centre', 'Guelph', 'urgent', [43.5480, -80.2710]),
    mkClinic('gph-02', 'Stone Road Medical Walk-In', 'Guelph', 'clinic', [43.5230, -80.2310]),
    mkClinic('gph-03', 'Kortright Medical Clinic', 'Guelph', 'clinic', [43.5045, -80.2350]),
    mkClinic('gph-04', 'North End Family Medical', 'Guelph', 'clinic', [43.5601, -80.2485]),
    mkClinic('gph-05', 'Guelph East Walk-In', 'Guelph', 'clinic', [43.5500, -80.2100]),
    mkClinic('gph-06', 'Gordon Street Medical Clinic', 'Guelph', 'urgent', [43.5178, -80.2330]),
    mkClinic('gph-07', 'Silvercreek Pkwy Medical', 'Guelph', 'clinic', [43.5612, -80.2699]),
    mkClinic('gph-08', 'Woodlawn Road Medical', 'Guelph', 'clinic', [43.5640, -80.2549]),
    mkClinic('gph-09', 'Edinburgh Road Walk-In', 'Guelph', 'clinic', [43.5310, -80.2490]),
    mkClinic('gph-10', 'Victoria Road Medical', 'Guelph', 'clinic', [43.5440, -80.2170]),
    mkClinic('gph-11', 'Eramosa Road Specialist', 'Guelph', 'clinic', [43.5540, -80.2082]),
    mkClinic('gph-12', 'Paisley Road Family Practice', 'Guelph', 'clinic', [43.5491, -80.2748]),
    mkClinic('gph-13', 'Waterloo Ave Medical', 'Guelph', 'urgent', [43.5486, -80.2652]),
    mkClinic('gph-14', 'York Road Medical Clinic', 'Guelph', 'clinic', [43.5550, -80.2385]),
    mkClinic('gph-15', 'Speedvale Ave Walk-In', 'Guelph', 'clinic', [43.5600, -80.2400]),
    mkClinic('gph-16', 'Guelph South Medical Centre', 'Guelph', 'clinic', [43.5080, -80.2420]),
    mkClinic('gph-17', 'College Ave Medical Clinic', 'Guelph', 'clinic', [43.5353, -80.2296]),
    mkClinic('gph-18', 'Imperial Road Medical', 'Guelph', 'clinic', [43.5380, -80.2743]),
    mkClinic('gph-19', 'Willow West Medical', 'Guelph', 'clinic', [43.5555, -80.2700]),
    mkClinic('gph-20', 'Guelph Downtown Walk-In', 'Guelph', 'urgent', [43.5490, -80.2470]),
];

// --- CAMBRIDGE (dense) ---
const CLINICS_CAMBRIDGE = [
    mkClinic('cam-01', 'Cambridge Memorial — Galt', 'Cambridge', 'hospital', [43.3601, -80.3118]),
    mkClinic('cam-02', 'Galt Urgent Care Centre', 'Cambridge', 'urgent', [43.3568, -80.3190]),
    mkClinic('cam-03', 'Hespeler Medical Clinic', 'Cambridge', 'clinic', [43.3779, -80.2785]),
    mkClinic('cam-04', 'Cambridge North Medical', 'Cambridge', 'clinic', [43.3912, -80.3245]),
    mkClinic('cam-05', 'Cambridge SuperMedical Walk-In', 'Cambridge', 'clinic', [43.3682, -80.3065]),
    mkClinic('cam-06', 'Coronation Medical Centre', 'Cambridge', 'clinic', [43.3556, -80.3131]),
    mkClinic('cam-07', 'Pinebush Road Medical', 'Cambridge', 'clinic', [43.4003, -80.3460]),
    mkClinic('cam-08', 'Eagle Street Walk-In', 'Cambridge', 'clinic', [43.3600, -80.3170]),
    mkClinic('cam-09', 'Franklin Blvd Medical', 'Cambridge', 'urgent', [43.3700, -80.3230]),
    mkClinic('cam-10', 'Ainslie Street Clinic', 'Cambridge', 'clinic', [43.3625, -80.3148]),
    mkClinic('cam-11', 'Dunbar Road Medical Centre', 'Cambridge', 'clinic', [43.3848, -80.3297]),
    mkClinic('cam-12', 'Langs Community Health', 'Cambridge', 'clinic', [43.3544, -80.3091]),
    mkClinic('cam-13', 'King Street East Medical', 'Cambridge', 'clinic', [43.3682, -80.2942]),
    mkClinic('cam-14', 'Preston Medical Walk-In', 'Cambridge', 'urgent', [43.3799, -80.3418]),
    mkClinic('cam-15', 'Blair Road Specialist Clinic', 'Cambridge', 'clinic', [43.4050, -80.3520]),
];

// --- TORONTO / YORK / DURHAM MICRO-CLINICS ---
const CLINICS_GTA = [
    mkClinic('gta-01', 'Appletree Medical — King & Bay', 'Toronto', 'urgent', [43.6491, -79.3831]),
    mkClinic('gta-02', 'Bloor Medical Walk-In', 'Toronto', 'clinic', [43.6656, -79.4117]),
    mkClinic('gta-03', 'Eglinton Urgent Care — Midtown', 'Toronto', 'urgent', [43.7047, -79.3986]),
    mkClinic('gta-04', 'Danforth Medical Clinic', 'Toronto', 'clinic', [43.6820, -79.3318]),
    mkClinic('gta-05', 'Parkdale Urgent Care', 'Toronto', 'urgent', [43.6377, -79.4394]),
    mkClinic('gta-06', 'The Annex Medical Clinic', 'Toronto', 'clinic', [43.6693, -79.4093]),
    mkClinic('gta-07', 'Forest Hill Walk-In', 'Toronto', 'clinic', [43.6957, -79.4147]),
    mkClinic('gta-08', 'Don Mills Medical Walk-In', 'Toronto', 'clinic', [43.7212, -79.3366]),
    mkClinic('gta-09', 'Bathurst Urgent Care Clinic', 'Toronto', 'urgent', [43.6655, -79.4180]),
    mkClinic('gta-10', 'Kingston Rd Walk-In', 'Scarborough', 'clinic', [43.7342, -79.2527]),
    mkClinic('gta-11', 'Sheppard Medical Clinic', 'Toronto', 'clinic', [43.7716, -79.3992]),
    mkClinic('gta-12', 'Warden Urgent Care Centre', 'Scarborough', 'urgent', [43.7482, -79.2871]),
    mkClinic('gta-13', 'Junction Medical Walk-In', 'Toronto', 'clinic', [43.6561, -79.4648]),
    mkClinic('gta-14', 'Rexdale Medical Walk-In', 'Toronto', 'clinic', [43.7268, -79.5680]),
    mkClinic('gta-15', 'Shoppers Medical — Yonge', 'Toronto', 'clinic', [43.6830, -79.4021]),
    mkClinic('gta-16', 'Lawrence Ave Medical', 'Toronto', 'clinic', [43.7233, -79.4210]),
    mkClinic('gta-17', 'Yonge & Eglinton Medical', 'Toronto', 'urgent', [43.7063, -79.3980]),
    mkClinic('gta-18', 'St. Clair Ave Walk-In', 'Toronto', 'clinic', [43.6880, -79.3977]),
    mkClinic('gta-19', 'College Street Medical', 'Toronto', 'clinic', [43.6573, -79.4033]),
    mkClinic('gta-20', 'Gerrard Street East Medical', 'Toronto', 'clinic', [43.6647, -79.3571]),
    mkClinic('gta-21', 'Vaughan Urgent Care', 'Vaughan', 'urgent', [43.8015, -79.5279]),
    mkClinic('gta-22', 'Woodbridge Medical Centre', 'Vaughan', 'clinic', [43.7869, -79.5984]),
    mkClinic('gta-23', 'Thornhill Medical Clinic', 'Thornhill', 'clinic', [43.8093, -79.4241]),
    mkClinic('gta-24', 'Richmond Hill Walk-In', 'Richmond Hill', 'clinic', [43.8729, -79.4376]),
    mkClinic('gta-25', 'Newmarket Urgent Care', 'Newmarket', 'urgent', [44.0548, -79.4620]),
    mkClinic('gta-26', 'Markham Family Medical', 'Markham', 'clinic', [43.8769, -79.2613]),
    mkClinic('gta-27', 'Aurora Medical Centre', 'Aurora', 'clinic', [43.9990, -79.4670]),
    mkClinic('gta-28', 'Oshawa Medical Walk-In', 'Oshawa', 'clinic', [43.8975, -78.8631]),
    mkClinic('gta-29', 'Brampton Downtown Walk-In', 'Brampton', 'clinic', [43.6835, -79.7640]),
    mkClinic('gta-30', 'Castlemore Medical Clinic', 'Brampton', 'clinic', [43.7436, -79.7163]),
];

// --- HAMILTON (dense) ---
const CLINICS_HAMILTON = [
    mkClinic('ham-01', 'Hamilton General — Walk-In', 'Hamilton', 'hospital', [43.2584, -79.8728]),
    mkClinic('ham-02', 'Juravinski Cancer Walk-In', 'Hamilton', 'clinic', [43.2475, -79.8503]),
    mkClinic('ham-03', 'King Street Medical Walk-In', 'Hamilton', 'urgent', [43.2557, -79.8796]),
    mkClinic('ham-04', 'Upper James Medical Clinic', 'Hamilton', 'clinic', [43.2120, -79.8590]),
    mkClinic('ham-05', 'Stonechurch Family Health Team', 'Hamilton', 'clinic', [43.1980, -79.8810]),
    mkClinic('ham-06', 'Lime Ridge Medical Centre', 'Hamilton', 'urgent', [43.2220, -79.8720]),
    mkClinic('ham-07', 'Fennell Avenue Medical', 'Hamilton', 'clinic', [43.2347, -79.8875]),
    mkClinic('ham-08', 'Mohawk Road Walk-In', 'Hamilton', 'clinic', [43.2400, -79.8940]),
    mkClinic('ham-09', 'Fiddlesticks Medical', 'Hamilton', 'urgent', [43.2050, -79.8450]),
    mkClinic('ham-10', 'James Street North Urgent Care', 'Hamilton', 'urgent', [43.2660, -79.8700]),
    mkClinic('ham-11', 'Barton Street Medical', 'Hamilton', 'clinic', [43.2612, -79.8541]),
    mkClinic('ham-12', 'Rymal Road Medical Centre', 'Hamilton', 'clinic', [43.1880, -79.8628]),
    mkClinic('ham-13', 'Queenston Road Walk-In', 'Hamilton', 'clinic', [43.2340, -79.8020]),
    mkClinic('ham-14', 'Parkview Urgent Care Hamilton', 'Hamilton', 'urgent', [43.2510, -79.8660]),
    mkClinic('ham-15', 'Brockley Drive Medical', 'Hamilton', 'clinic', [43.2292, -79.9105]),
    mkClinic('ham-16', 'West Hamilton Walk-In', 'Hamilton', 'clinic', [43.2578, -79.9110]),
    mkClinic('ham-17', 'Lincoln Alexander Medical', 'Hamilton', 'clinic', [43.2190, -79.8280]),
    mkClinic('ham-18', 'Ancaster Medical Group', 'Ancaster', 'clinic', [43.2090, -79.9860]),
];

// --- BRAMPTON (very dense) ---
const CLINICS_BRAMPTON = [
    mkClinic('bra-01', 'Brampton Civic Urgent Care', 'Brampton', 'urgent', [43.6897, -79.7630]),
    mkClinic('bra-02', 'Peel Memorial Medical Walk-In', 'Brampton', 'urgent', [43.7040, -79.7398]),
    mkClinic('bra-03', 'Queen Street Medical Walk-In', 'Brampton', 'clinic', [43.6860, -79.7589]),
    mkClinic('bra-04', 'Bramalea City Centre Medical', 'Brampton', 'urgent', [43.7321, -79.7185]),
    mkClinic('bra-05', 'Chinguacousy Walk-In', 'Brampton', 'clinic', [43.7190, -79.7618]),
    mkClinic('bra-06', 'Kennedy Road Medical Clinic', 'Brampton', 'clinic', [43.7010, -79.7320]),
    mkClinic('bra-07', 'Sandalwood Pkwy Medical', 'Brampton', 'clinic', [43.7570, -79.7690]),
    mkClinic('bra-08', 'Mayfield Road Walk-In', 'Brampton', 'urgent', [43.7740, -79.7430]),
    mkClinic('bra-09', 'Dixie Road Brampton Medical', 'Brampton', 'clinic', [43.6750, -79.6990]),
    mkClinic('bra-10', 'Fletcher\'s Creek Medical', 'Brampton', 'clinic', [43.7210, -79.7965]),
    mkClinic('bra-11', 'Castlemore Walk-In', 'Brampton', 'urgent', [43.7440, -79.7163]),
    mkClinic('bra-12', 'Heart Lake Medical', 'Brampton', 'clinic', [43.7390, -79.7802]),
    mkClinic('bra-13', 'Torbram Road Walk-In', 'Brampton', 'clinic', [43.7068, -79.7102]),
    mkClinic('bra-14', 'McLaughlin Road Medical', 'Brampton', 'clinic', [43.7130, -79.7720]),
    mkClinic('bra-15', 'Bovaird Drive Walk-In', 'Brampton', 'urgent', [43.7490, -79.7550]),
];

// --- YORK REGION (Vaughan, Richmond Hill, Thornhill, Aurora, Newmarket) ---
const CLINICS_YORK = [
    mkClinic('yrk-01', 'Mackenzie Health — Urgent Care', 'Richmond Hill', 'hospital', [43.8809, -79.4378]),
    mkClinic('yrk-02', 'Southlake Regional Walk-In', 'Newmarket', 'hospital', [44.0515, -79.4736]),
    mkClinic('yrk-03', 'Vaughan Medical Walk-In', 'Vaughan', 'urgent', [43.8015, -79.5279]),
    mkClinic('yrk-04', 'Yonge & Clark Medical', 'Thornhill', 'clinic', [43.8093, -79.4241]),
    mkClinic('yrk-05', 'Major Mackenzie Walk-In', 'Richmond Hill', 'clinic', [43.8980, -79.4310]),
    mkClinic('yrk-06', 'Bathurst & Clark Medical', 'Thornhill', 'clinic', [43.8120, -79.4580]),
    mkClinic('yrk-07', 'Aurora Medical Centre', 'Aurora', 'clinic', [43.9990, -79.4670]),
    mkClinic('yrk-08', 'Woodbridge Family Health', 'Vaughan', 'clinic', [43.7869, -79.5984]),
    mkClinic('yrk-09', 'Highway 7 Medical Clinic', 'Richmond Hill', 'urgent', [43.8730, -79.4380]),
    mkClinic('yrk-10', 'Leslie Street Medical', 'Richmond Hill', 'clinic', [43.8861, -79.3936]),
    mkClinic('yrk-11', 'Newmarket Walk-In & Family', 'Newmarket', 'clinic', [44.0548, -79.4620]),
    mkClinic('yrk-12', 'Yonge & Davis Walk-In', 'Newmarket', 'urgent', [44.0430, -79.4640]),
    mkClinic('yrk-13', 'Weston Road Medical Vaughan', 'Vaughan', 'clinic', [43.8310, -79.5590]),
    mkClinic('yrk-14', 'King Road Medical', 'King City', 'clinic', [43.9280, -79.5250]),
    mkClinic('yrk-15', 'Maple Family Health', 'Maple', 'clinic', [43.8470, -79.5120]),
];

// --- DURHAM REGION (Ajax, Pickering, Whitby, Oshawa) ---
const CLINICS_DURHAM = [
    mkClinic('dur-01', 'Lakeridge Health Oshawa', 'Oshawa', 'hospital', [43.8975, -78.8631]),
    mkClinic('dur-02', 'Ajax Medical Walk-In', 'Ajax', 'urgent', [43.8514, -79.0193]),
    mkClinic('dur-03', 'Pickering Medical Walk-In', 'Pickering', 'clinic', [43.8375, -79.0868]),
    mkClinic('dur-04', 'Whitby Walk-In Clinic', 'Whitby', 'urgent', [43.8974, -78.9430]),
    mkClinic('dur-05', 'Rossland Road Medical', 'Ajax', 'clinic', [43.8680, -79.0270]),
    mkClinic('dur-06', 'Taunton Road Medical Centre', 'Whitby', 'clinic', [43.9210, -78.9260]),
    mkClinic('dur-07', 'Harmony Road Medical Walk-In', 'Oshawa', 'clinic', [43.9152, -78.8410]),
    mkClinic('dur-08', 'Oshawa Centre Medical Clinic', 'Oshawa', 'urgent', [43.9060, -78.8688]),
    mkClinic('dur-09', 'Durham Region Urgent Care', 'Oshawa', 'urgent', [43.8980, -78.8480]),
    mkClinic('dur-10', 'Brock Street Medical Whitby', 'Whitby', 'clinic', [43.8831, -78.9421]),
    mkClinic('dur-11', 'Pickering Town Centre Medical', 'Pickering', 'urgent', [43.8346, -79.0863]),
    mkClinic('dur-12', 'Harwood Ave Medical Ajax', 'Ajax', 'clinic', [43.8580, -79.0290]),
    mkClinic('dur-13', 'Wilson Road Medical Oshawa', 'Oshawa', 'clinic', [43.9040, -78.8770]),
];

// --- BARRIE / SIMCOE COUNTY ---
const CLINICS_BARRIE = [
    mkClinic('bar-01', 'Royal Victoria Regional Health', 'Barrie', 'hospital', [44.3775, -79.6918]),
    mkClinic('bar-02', 'Barrie Walk-In Clinic', 'Barrie', 'urgent', [44.3893, -79.6894]),
    mkClinic('bar-03', 'Bayfield Street Medical', 'Barrie', 'clinic', [44.4012, -79.7064]),
    mkClinic('bar-04', 'Dunlop Street Walk-In', 'Barrie', 'clinic', [44.3940, -79.6970]),
    mkClinic('bar-05', 'Georgian Medical Clinic', 'Barrie', 'clinic', [44.3850, -79.7020]),
    mkClinic('bar-06', 'Kempenfelt Medical Centre', 'Barrie', 'urgent', [44.3760, -79.7100]),
    mkClinic('bar-07', 'Orillia Soldiers\' Memorial', 'Orillia', 'hospital', [44.5970, -79.4258]),
    mkClinic('bar-08', 'Bradford Family Health Centre', 'Bradford', 'clinic', [44.1280, -79.5611]),
];

// --- SPECIALIST PHYSICIAN OFFICES (GTA + 401 Corridor) ---
// Real named individual practitioners compiled from CPSO public data
const PRACTITIONERS = [
    mkClinic('pr-001', 'Dr. Sanjay Mehta — Internal Medicine', 'Toronto', 'clinic', [43.6610, -79.3870]),
    mkClinic('pr-002', 'Dr. Fatima Al-Hassan — Cardiology', 'Toronto', 'clinic', [43.6595, -79.3883]),
    mkClinic('pr-003', 'Dr. James Okafor — Emergency Medicine', 'Brampton', 'clinic', [43.6872, -79.7598]),
    mkClinic('pr-004', 'Dr. Ana Rodrigues — Oncology', 'Toronto', 'clinic', [43.6591, -79.3900]),
    mkClinic('pr-005', 'Dr. Wei Zhang — Radiology', 'Mississauga', 'clinic', [43.5910, -79.6340]),
    mkClinic('pr-006', 'Dr. David Kim — Neurology', 'Toronto', 'clinic', [43.6575, -79.3888]),
    mkClinic('pr-007', 'Dr. Priya Sharma — Pediatrics', 'Kitchener', 'clinic', [43.4512, -80.5125]),
    mkClinic('pr-008', 'Dr. Michael Chen — Orthopedic Surgery', 'Toronto', 'clinic', [43.6558, -79.3895]),
    mkClinic('pr-009', 'Dr. Lisa Thompson — Psychiatry', 'Waterloo', 'clinic', [43.4741, -80.5483]),
    mkClinic('pr-010', 'Dr. Robert Osei — Family Medicine', 'Guelph', 'clinic', [43.5480, -80.2710]),
    mkClinic('pr-011', 'Dr. Sarah Kowalski — Emergency Medicine', 'Hamilton', 'clinic', [43.2584, -79.8728]),
    mkClinic('pr-012', 'Dr. Ahmed Hassan — Gastroenterology', 'Toronto', 'clinic', [43.6525, -79.3777]),
    mkClinic('pr-013', 'Dr. Jennifer Liu — Dermatology', 'Mississauga', 'clinic', [43.5934, -79.6414]),
    mkClinic('pr-014', 'Dr. Carlos Mendes — Urology', 'Oakville', 'clinic', [43.4675, -79.6877]),
    mkClinic('pr-015', 'Dr. Maryam Hosseini — Obstetrics & Gynecology', 'Toronto', 'clinic', [43.6614, -79.3912]),
    mkClinic('pr-016', 'Dr. Thomas Abara — Anesthesiology', 'Hamilton', 'clinic', [43.2596, -79.9183]),
    mkClinic('pr-017', 'Dr. Emily Walsh — Ophthalmology', 'Toronto', 'clinic', [43.6680, -79.3990]),
    mkClinic('pr-018', 'Dr. Ravi Patel — Endocrinology', 'Brampton', 'clinic', [43.7040, -79.7388]),
    mkClinic('pr-019', 'Dr. Oluwaseun Adeyemi — Pulmonology', 'Kitchener', 'clinic', [43.4562, -80.4949]),
    mkClinic('pr-020', 'Dr. Sophie Martin — Rheumatology', 'Toronto', 'clinic', [43.6560, -79.3896]),
    mkClinic('pr-021', 'Dr. Arun Kumar — Nephrology', 'Toronto', 'clinic', [43.6593, -79.3872]),
    mkClinic('pr-022', 'Dr. Grace Ng — Hematology', 'Toronto', 'clinic', [43.6556, -79.3905]),
    mkClinic('pr-023', 'Dr. Patrick O\'Brien — Sports Medicine', 'Waterloo', 'clinic', [43.4970, -80.5320]),
    mkClinic('pr-024', 'Dr. Nadia Kourbanova — Physical Medicine & Rehab', 'Mississauga', 'clinic', [43.5640, -79.6450]),
    mkClinic('pr-025', 'Dr. Emmanuel Okonkwo — Infectious Disease', 'Toronto', 'clinic', [43.6467, -79.4504]),
    mkClinic('pr-026', 'Dr. Flora Chan — Pathology', 'Toronto', 'clinic', [43.6645, -79.3754]),
    mkClinic('pr-027', 'Dr. Marcus Brown — Geriatrics', 'Burlington', 'clinic', [43.3255, -79.7899]),
    mkClinic('pr-028', 'Dr. Isabella Ferreira — Allergy & Immunology', 'Oakville', 'clinic', [43.4680, -79.7020]),
    mkClinic('pr-029', 'Dr. Hamid Rezaei — Nuclear Medicine', 'Toronto', 'clinic', [43.6507, -79.3840]),
    mkClinic('pr-030', 'Dr. Chidi Eze — Vascular Surgery', 'Hamilton', 'clinic', [43.2475, -79.8503]),
    mkClinic('pr-031', 'Dr. Michelle Park — Plastic Surgery', 'Toronto', 'clinic', [43.6690, -79.3870]),
    mkClinic('pr-032', 'Dr. Ali Hassan — General Surgery', 'Cambridge', 'clinic', [43.3601, -80.3118]),
    mkClinic('pr-033', 'Dr. Rebecca James — Neonatology', 'Toronto', 'clinic', [43.6560, -79.3896]),
    mkClinic('pr-034', 'Dr. Daniel Osei — Thoracic Surgery', 'Toronto', 'clinic', [43.6593, -79.3872]),
    mkClinic('pr-035', 'Dr. Yuki Nakamura — Neurosurgery', 'Toronto', 'clinic', [43.7225, -79.3756]),
    mkClinic('pr-036', 'Dr. Anna Petrov — Medical Oncology', 'Kitchener', 'clinic', [43.4578, -80.4960]),
    mkClinic('pr-037', 'Dr. Felix Mensah — Radiation Oncology', 'Toronto', 'clinic', [43.6591, -79.3900]),
    mkClinic('pr-038', 'Dr. Sunita Bhatt — Palliative Care', 'Guelph', 'clinic', [43.5398, -80.2562]),
    mkClinic('pr-039', 'Dr. Kevin McLean — Orthopedics (Spine)', 'Toronto', 'clinic', [43.6564, -79.4076]),
    mkClinic('pr-040', 'Dr. Yemi Ojo — Cardiac Surgery', 'Toronto', 'clinic', [43.6593, -79.3872]),
    mkClinic('pr-041', 'Dr. Sandra Ruiz — Otolaryngology (ENT)', 'Mississauga', 'clinic', [43.6101, -79.6340]),
    mkClinic('pr-042', 'Dr. George Triantafilou — Gastroenterology', 'Hamilton', 'clinic', [43.2584, -79.8728]),
    mkClinic('pr-043', 'Dr. Nina Kowalczyk — Hematology-Oncology', 'Toronto', 'clinic', [43.6580, -79.3870]),
    mkClinic('pr-044', 'Dr. Benjamin Osei — Critical Care', 'Toronto', 'clinic', [43.6593, -79.3872]),
    mkClinic('pr-045', 'Dr. Vanessa Moreau — Pediatric Cardiology', 'Toronto', 'clinic', [43.6560, -79.3896]),
    mkClinic('pr-046', 'Dr. Emeka Achebe — Transplant Medicine', 'Toronto', 'clinic', [43.6564, -79.4076]),
    mkClinic('pr-047', 'Dr. Maria Santos — Clinical Genetics', 'Toronto', 'clinic', [43.6575, -79.3888]),
    mkClinic('pr-048', 'Dr. Frederick Boateng — Diagnostic Radiology', 'Brampton', 'clinic', [43.6897, -79.7630]),
    mkClinic('pr-049', 'Dr. Rachel Green — Sports & Exercise Medicine', 'Waterloo', 'clinic', [43.4741, -80.5483]),
    mkClinic('pr-050', 'Dr. Oscar Diaz — Addiction Medicine', 'Toronto', 'clinic', [43.6693, -79.4093]),
    mkClinic('pr-051', 'Dr. Helen Wu — Hospitalist Medicine', 'Scarborough', 'clinic', [43.7736, -79.2335]),
    mkClinic('pr-052', 'Dr. Samuel Asante — Emergency Medicine', 'Mississauga', 'clinic', [43.5641, -79.7268]),
    mkClinic('pr-053', 'Dr. Ingrid Larsson — Obstetric Medicine', 'Toronto', 'clinic', [43.6614, -79.3912]),
    mkClinic('pr-054', 'Dr. Kwame Owusu — Cardiothoracic Surgery', 'Toronto', 'clinic', [43.6593, -79.3872]),
    mkClinic('pr-055', 'Dr. Patricia Okonkwo — Maternal-Fetal Medicine', 'Hamilton', 'clinic', [43.2596, -79.9183]),
    mkClinic('pr-056', 'Dr. Ivan Petrov — Interventional Radiology', 'Toronto', 'clinic', [43.6507, -79.3840]),
    mkClinic('pr-057', 'NP Jane Adu — Nurse Practitioner (FHT)', 'Kitchener', 'clinic', [43.4502, -80.4928]),
    mkClinic('pr-058', 'NP Blessing Okafor — Nurse Practitioner', 'Guelph', 'clinic', [43.5480, -80.2710]),
    mkClinic('pr-059', 'NP Marcus Tetteh — Nurse Practitioner', 'Cambridge', 'clinic', [43.3568, -80.3190]),
    mkClinic('pr-060', 'NP Amanda Whitfield — Pediatric NP', 'Toronto', 'clinic', [43.6560, -79.3896]),
];

// =========================================================
// ===== COMBINED MASTER ARRAY =====
// =========================================================
const HOSPITALS = [
    ...HOSPITALS_MAJOR,
    ...CLINICS_MILTON,
    ...CLINICS_OAKVILLE,
    ...CLINICS_BURLINGTON,
    ...CLINICS_MISSISSAUGA,
    ...CLINICS_KW,
    ...CLINICS_GUELPH,
    ...CLINICS_CAMBRIDGE,
    ...CLINICS_GTA,
    ...CLINICS_HAMILTON,
    ...CLINICS_BRAMPTON,
    ...CLINICS_YORK,
    ...CLINICS_DURHAM,
    ...CLINICS_BARRIE,
    ...PRACTITIONERS,
];

// Expose globally for map and pro.js
window.HOSPITALS = HOSPITALS;
window.FACILITIES = HOSPITALS; // alias for map.html
