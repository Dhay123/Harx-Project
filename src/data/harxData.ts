export type PageRoute = 'home' | 'shop' | 'projects' | 'about' | 'faq' | 'contact';

export type ProductCategory = 'Smart Accessories' | 'Control Panels' | 'Electrical Supplies';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: ProductCategory;
  shortDescription: string;
  description: string;
  priceNaira: number;
  bulkPriceNaira: number;
  bulkMinQty: number;
  unitLabel: string;
  availability: string;
  image: string;
  featuredSection?: 'smart' | 'panel';
  specs: ProductSpec[];
}

export interface ProjectCase {
  id: string;
  title: string;
  location: string;
  year: string;
  scope: 'Smart Home' | 'Control Panels' | 'Commercial';
  summary: string;
  outcomeMetric: string;
  deliverables: string[];
  image: string;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const WHATSAPP_PHONE = '2348090004279';
export const HARX_DISPLAY_PHONE = '+234 809 000 4279';
export const HARX_EMAIL = 'engineering@harx.ng';

export const IMAGES = {
  hero: '/src/assets/images/hero_harx_smart_interior_1795673124911.jpg',
  smart: '/src/assets/images/cat_smart_switches_1795673125312.jpg',
  panel: '/src/assets/images/cat_control_panel_1795673127424.jpg',
  cable: '/src/assets/images/cat_armoured_cable_1795673126414.jpg',
  service: '/src/assets/images/service_engineer_install_1795673127349.jpg',
};

export const PRODUCTS: Product[] = [
  {
    id: 'hx-sw-3g',
    sku: 'HX-SW-301',
    name: 'Harx 3-Gang Tempered Glass Smart Switch',
    category: 'Smart Accessories',
    shortDescription: 'Neutral-optional Zigbee 3.0 wall switch built for 230V/50Hz Nigerian lighting circuits.',
    description:
      'Engineered with a brushed anodized trim and matte charcoal tempered glass faceplate. Supports local scene control, physical relay switching during internet outages, and seamless voice or mobile scheduling.',
    priceNaira: 42500,
    bulkPriceNaira: 37400,
    bulkMinQty: 10,
    unitLabel: 'unit',
    availability: 'In Stock · Lagos & Abuja',
    image: IMAGES.smart,
    featuredSection: 'smart',
    specs: [
      { label: 'Rated Voltage', value: '220V–240V AC, 50Hz' },
      { label: 'Protocol', value: 'Zigbee 3.0 + Manual Override' },
      { label: 'Max Load', value: '800W per gang (LED / Incandescent)' },
      { label: 'Backbox Fit', value: 'Standard 86mm Square UK Box' },
      { label: 'Warranty', value: '24 Months Replacement' },
    ],
  },
  {
    id: 'hx-hub-pro',
    sku: 'HX-HB-204',
    name: 'Harx Wired Ethernet Automation Hub',
    category: 'Smart Accessories',
    shortDescription: 'Local-first Zigbee & Matter bridge supporting up to 128 smart home endpoints.',
    description:
      'Machined aluminum housing with PoE/USB-C power and dual backup memory. Keeps lighting schedules, security automations, and curtain scenes running locally even when residential Wi-Fi drops.',
    priceNaira: 118000,
    bulkPriceNaira: 104000,
    bulkMinQty: 5,
    unitLabel: 'unit',
    availability: 'In Stock · Lagos Warehouse',
    image: IMAGES.smart,
    featuredSection: 'smart',
    specs: [
      { label: 'Capacity', value: 'Up to 128 Zigbee / Matter nodes' },
      { label: 'Connectivity', value: '10/100 Ethernet RJ45 + Zigbee 3.0' },
      { label: 'Power Input', value: '5V 2A USB-C / Optional PoE' },
      { label: 'Local Scenes', value: 'Offline Execution Enabled' },
      { label: 'Warranty', value: '24 Months Replacement' },
    ],
  },
  {
    id: 'hx-curtain-m',
    sku: 'HX-CT-410',
    name: 'Silent Motorized Curtain Track Kit (4m)',
    category: 'Smart Accessories',
    shortDescription: 'Ultra-quiet 28dB ceiling/wall curtain drive with manual tug-to-open clutch.',
    description:
      'Complete extruded aluminum track and brushless DC motor kit tailored for high-ceiling living rooms and duplex master suites. Integrates directly with Harx wall scene panels and sunrise timers.',
    priceNaira: 195000,
    bulkPriceNaira: 172000,
    bulkMinQty: 6,
    unitLabel: 'kit',
    availability: 'In Stock · Custom Cut Included',
    image: IMAGES.hero,
    featuredSection: 'smart',
    specs: [
      { label: 'Track Span', value: 'Adjustable up to 4.2m' },
      { label: 'Acoustic Rating', value: '28 dB Whisper Drive' },
      { label: 'Max Curtain Weight', value: '55 kg Heavy Drapery' },
      { label: 'Control', value: 'Zigbee App, RF Remote & Wall Switch' },
      { label: 'Warranty', value: '24 Months Motor Warranty' },
    ],
  },
  {
    id: 'hx-lock-bio',
    sku: 'HX-LK-502',
    name: 'Biometric Mortise Smart Door Lock',
    category: 'Smart Accessories',
    shortDescription: 'Fingerprint, PIN, NFC card, and mechanical key access for exterior security doors.',
    description:
      'Built with a 304 stainless steel mortise core and weather-sealed front escutcheon. Supports temporary guest codes for short-let apartments, estate managers, and domestic staff schedules.',
    priceNaira: 265000,
    bulkPriceNaira: 233000,
    bulkMinQty: 8,
    unitLabel: 'set',
    availability: 'In Stock · Lagos & Abuja',
    image: IMAGES.smart,
    featuredSection: 'smart',
    specs: [
      { label: 'Access Modes', value: 'Fingerprint, PIN, NFC, App, Key' },
      { label: 'Door Thickness', value: '45mm – 110mm Steel / Hardwood' },
      { label: 'Weather Rating', value: 'IP54 Exterior Faceplate' },
      { label: 'Emergency Power', value: 'USB-C External Jump Port' },
      { label: 'Warranty', value: '24 Months Hardware' },
    ],
  },
  {
    id: 'hx-ats-100',
    sku: 'HX-CP-100',
    name: '100A 3-Phase Automatic Changeover Panel',
    category: 'Control Panels',
    shortDescription: 'Grid, Generator & Inverter priority ATS board with phase failure & surge protection.',
    description:
      'Factory-assembled and load-tested by Harx engineers in a 1.5mm powder-coated steel enclosure. Features motorized interlocking contactors, digital voltage/frequency readout, and programmable generator cool-down timer.',
    priceNaira: 685000,
    bulkPriceNaira: 615000,
    bulkMinQty: 3,
    unitLabel: 'panel',
    availability: 'Built to Order · 3 Days Lead',
    image: IMAGES.panel,
    featuredSection: 'panel',
    specs: [
      { label: 'Rated Current', value: '100A 3-Phase + Neutral (415V)' },
      { label: 'Sources', value: 'Grid (PHCN) / Generator / Solar Inverter' },
      { label: 'Enclosure', value: 'IP54 Powder-Coated 1.5mm Steel' },
      { label: 'Protection', value: 'Over/Under Voltage & Phase Sequence' },
      { label: 'Standard', value: 'IEC 61439 Verified Assembly' },
    ],
  },
  {
    id: 'hx-db-18way',
    sku: 'HX-CP-218',
    name: '18-Way Smart Split-Load Distribution Board',
    category: 'Control Panels',
    shortDescription: 'Dual-busbar DB separating essential inverter circuits from heavy HVAC/water heater loads.',
    description:
      'Pre-wired with copper busbars, RCBO earth-leakage protection, and dedicated critical/non-critical split rails so your inverter bank never trips on heavy AC compressors.',
    priceNaira: 295000,
    bulkPriceNaira: 260000,
    bulkMinQty: 5,
    unitLabel: 'panel',
    availability: 'In Stock · Pre-Wired Bench Tested',
    image: IMAGES.panel,
    featuredSection: 'panel',
    specs: [
      { label: 'Ways', value: '18-Way Split Critical / Heavy Bus' },
      { label: 'Main Isolator', value: '100A 4-Pole MCB' },
      { label: 'Earth Leakage', value: '30mA Type-A RCBO Protection' },
      { label: 'Busbar', value: '99.9% Electrolytic Copper' },
      { label: 'Warranty', value: '36 Months Panel Integrity' },
    ],
  },
  {
    id: 'hx-spd-3p',
    sku: 'HX-EL-304',
    name: '3-Phase DIN-Rail Type 2 Surge Arrester (40kA)',
    category: 'Control Panels',
    shortDescription: 'Modular 4-pole surge protection device guarding panels against grid spikes & lightning.',
    description:
      'Essential protection for Nigerian residences and commercial offices experiencing unstable grid restoration surges. Replaceable thermal-disconnect cartridges with visual fault flags.',
    priceNaira: 64000,
    bulkPriceNaira: 55000,
    bulkMinQty: 12,
    unitLabel: 'unit',
    availability: 'In Stock · Ready to Ship',
    image: IMAGES.cable,
    featuredSection: 'panel',
    specs: [
      { label: 'Max Discharge (Imax)', value: '40kA (8/20 µs)' },
      { label: 'Configuration', value: '3P + N + PE (4-Pole DIN Rail)' },
      { label: 'Continuous Voltage', value: '275V AC per pole' },
      { label: 'Response Time', value: '< 25 ns' },
      { label: 'Mounting', value: '35mm Standard DIN Rail' },
    ],
  },
  {
    id: 'hx-meter-wifi',
    sku: 'HX-CP-408',
    name: 'DIN-Rail 3-Phase Smart Energy & Load Meter',
    category: 'Control Panels',
    shortDescription: 'Real-time kWh, per-phase amperage, and voltage logging with automated overload alerts.',
    description:
      'Clamps or wires inline on main distribution feeders to monitor PHCN vs. generator consumption, detect neutral faults, and export monthly energy reports for facility managers.',
    priceNaira: 92000,
    bulkPriceNaira: 81000,
    bulkMinQty: 10,
    unitLabel: 'unit',
    availability: 'In Stock · Lagos Warehouse',
    image: IMAGES.panel,
    featuredSection: 'panel',
    specs: [
      { label: 'Measurement', value: '3P4W kWh, V, A, PF, Hz' },
      { label: 'Current Range', value: 'Up to 100A Direct / CT Option' },
      { label: 'Accuracy', value: 'Class 1.0 IEC 62053-21' },
      { label: 'Telemetry', value: 'Local LCD + Wi-Fi / Modbus RS485' },
      { label: 'Warranty', value: '24 Months Replacement' },
    ],
  },
  {
    id: 'hx-cable-swa16',
    sku: 'HX-CB-416',
    name: '16mm² 4-Core Copper Armoured SWA Cable (50m)',
    category: 'Electrical Supplies',
    shortDescription: 'Pure annealed copper 600/1000V steel-wire armoured underground feeder cable.',
    description:
      'Certified full-gauge copper conductors with XLPE insulation and galvanized steel wire armouring. Built for generator-to-ATS trenching, estate sub-mains, and commercial riser feeds.',
    priceNaira: 540000,
    bulkPriceNaira: 495000,
    bulkMinQty: 4,
    unitLabel: '50m drum',
    availability: 'In Stock · Lagos Yard',
    image: IMAGES.cable,
    specs: [
      { label: 'Cross Section', value: '16mm² × 4-Core Stranded Copper' },
      { label: 'Insulation', value: 'XLPE / PVC Sheath (600/1000V)' },
      { label: 'Armour', value: 'Galvanized Steel Wire (SWA)' },
      { label: 'Standard', value: 'BS 5467 / IEC 60502-1' },
      { label: 'Drum Length', value: '50 Metres Sealed Coil' },
    ],
  },
  {
    id: 'hx-cable-flex25',
    sku: 'HX-CB-125',
    name: '2.5mm² Single-Core Pure Copper Conduit Cable (100m)',
    category: 'Electrical Supplies',
    shortDescription: 'Flame-retardant PVC insulated pure copper coil for socket rings and inverter feeds.',
    description:
      'True-gauge 2.5mm² copper stranding with zero aluminum alloy dilution. Color-coded Red, Black, Blue, and Green/Yellow coils supplied for contractors and residential first-fix wiring.',
    priceNaira: 86000,
    bulkPriceNaira: 77500,
    bulkMinQty: 15,
    unitLabel: '100m coil',
    availability: 'In Stock · Bulk Pallets Ready',
    image: IMAGES.cable,
    specs: [
      { label: 'Conductor', value: '100% Pure Electrolytic Copper' },
      { label: 'Nominal Area', value: '2.5mm² Stranded' },
      { label: 'Voltage Grade', value: '450/750V' },
      { label: 'Sheath', value: 'Flame-Retardant PVC (85°C)' },
      { label: 'Coil Length', value: '100 Metres Verified' },
    ],
  },
  {
    id: 'hx-mcb-63a',
    sku: 'HX-EL-630',
    name: 'Contractor Pack: 63A & 32A DIN-Rail MCB Set (10 pcs)',
    category: 'Electrical Supplies',
    shortDescription: '10kA breaking-capacity miniature circuit breakers for commercial and residential boards.',
    description:
      'Precision thermal-magnetic trip curves rated for high ambient enclosure temperatures. Supplied in a 10-piece contractor box covering final socket, lighting, and AC isolator circuits.',
    priceNaira: 74000,
    bulkPriceNaira: 65000,
    bulkMinQty: 5,
    unitLabel: 'box of 10',
    availability: 'In Stock · Ready to Ship',
    image: IMAGES.cable,
    specs: [
      { label: 'Breaking Capacity', value: '10kA IEC 60898-1' },
      { label: 'Trip Curve', value: 'Type C Inductive / Mixed Load' },
      { label: 'Pack Mix', value: '4× 16A, 4× 32A, 2× 63A Single Pole' },
      { label: 'Terminal Torque', value: '2.5 Nm Brass Cage Clamps' },
      { label: 'Warranty', value: '36 Months' },
    ],
  },
  {
    id: 'hx-package-duplex',
    sku: 'HX-PK-01',
    name: 'Harx Essential 4-Bed Smart Home Starter Package',
    category: 'Smart Accessories',
    shortDescription: 'Curated bundle: 12 smart switches, 1 Ethernet hub, 2 curtain drives & commissioning.',
    description:
      'Designed specifically for newly built or renovated 4-bedroom duplexes in Nigeria. Includes full hardware supply, labeled switch mapping, scene configuration, and homeowner handover.',
    priceNaira: 1120000,
    bulkPriceNaira: 995000,
    bulkMinQty: 3,
    unitLabel: 'package',
    availability: 'In Stock · Includes Setup Guide',
    image: IMAGES.hero,
    specs: [
      { label: 'Included Switches', value: '12× Mixed 1/2/3-Gang Glass Switches' },
      { label: 'Automation Core', value: '1× Wired Ethernet Zigbee Hub' },
      { label: 'Motorization', value: '2× 4m Silent Curtain Track Kits' },
      { label: 'Support', value: 'Remote + On-Site Commissioning Option' },
      { label: 'Warranty', value: '24 Months System Coverage' },
    ],
  },
];

export const PROJECTS: ProjectCase[] = [
  {
    id: 'proj-ikoyi',
    title: '5-Bedroom Contemporary Residence — Full Automation & Split-Bus Power',
    location: 'Old Ikoyi, Lagos',
    year: '2026',
    scope: 'Smart Home',
    summary:
      'Replaced legacy manual switches and an overloaded distribution board with 34 Zigbee glass scene switches, 6 motorized curtain tracks, and a split critical-load 100A panel separating inverter backup from HVAC circuits.',
    outcomeMetric: '38% reduction in generator runtime via automated load shedding',
    deliverables: [
      '34 Harx Tempered Glass Touch Switches',
      '100A 3-Phase ATS & Split Distribution Board',
      '6 Silent Motorized Curtain Tracks',
      'Wired PoE Automation Core',
    ],
    image: IMAGES.hero,
  },
  {
    id: 'proj-vi-clinic',
    title: 'Multi-Floor Diagnostic Clinic — Synchronized Grid/Generator Control',
    location: 'Victoria Island, Lagos',
    year: '2026',
    scope: 'Control Panels',
    summary:
      'Designed, fabricated, and commissioned dual 250A changeover panels with Type 1+2 surge protection and per-floor smart energy metering to protect imaging equipment from voltage transients.',
    outcomeMetric: '99.94% continuous clean power availability across 14 months',
    deliverables: [
      '2× 250A Motorized ATS Panels',
      '40kA 3-Phase Surge Arresters on Sub-Mains',
      'Floor-by-Floor Smart Energy Telemetry',
      'Quarterly Preventative Torque & Thermal Audit',
    ],
    image: IMAGES.panel,
  },
  {
    id: 'proj-maitama',
    title: 'Diplomatic Residence Estate — Armoured Distribution & Biometric Access',
    location: 'Maitama, Abuja',
    year: '2025',
    scope: 'Commercial',
    summary:
      'Supplied 1,200m of 16mm² 4-core copper SWA feeder cabling alongside weatherproof outdoor feeder pillars, perimeter lighting automation, and 8 biometric mortise smart locks across four villas.',
    outcomeMetric: '4 residential villas handed over 9 days ahead of schedule',
    deliverables: [
      '1,200m 16mm² Copper SWA Trench Cabling',
      '4× Weatherproof IP65 Feeder Pillars',
      '8× Biometric Exterior Door Locks',
      'Dusk-to-Dawn Astronomical Lighting Relays',
    ],
    image: IMAGES.cable,
  },
  {
    id: 'proj-lekki-terrace',
    title: '8-Unit Luxury Terrace Development — Contractor Hardware & Commissioning',
    location: 'Lekki Phase 1, Lagos',
    year: '2025',
    scope: 'Smart Home',
    summary:
      'Partnered with the lead MEP contractor to supply bulk pure-copper conduit coils, 8 pre-wired 18-way split DBs, and smart home starter packages with standardized documentation per unit.',
    outcomeMetric: 'Zero snagging faults during final COREN-aligned inspection',
    deliverables: [
      '8× Pre-Wired 18-Way Split Distribution Boards',
      '8× Smart Home Starter Hardware Packages',
      '48 Coils Pure Copper Conduit Cable',
      'Resident App Handover & 24-Month SLA',
    ],
    image: IMAGES.service,
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Smart Home & Retrofits',
    question: 'Do Harx smart switches work in existing Nigerian homes without rewiring?',
    answer:
      'Yes. Our Zigbee 3.0 smart switches fit standard 86mm UK flush boxes used across Nigeria and support both neutral-wire and no-neutral installations. Our engineers verify box depth and lighting load during a quick site survey.',
  },
  {
    id: 'faq-2',
    category: 'Power & Inverters',
    question: 'How do your control panels protect inverter and solar batteries from heavy loads?',
    answer:
      'We build split-busbar distribution boards that physically separate essential lighting, Wi-Fi, and TV circuits from heavy loads like air conditioners, pumping machines, and water heaters—automatically shedding heavy circuits when running on battery.',
  },
  {
    id: 'faq-3',
    category: 'Hardware & Bulk Orders',
    question: 'Do you sell individual items to homeowners as well as bulk stock to contractors?',
    answer:
      'Yes. You can switch between Homeowner Retail and Contractor Bulk pricing directly in the Shop. Bulk orders (such as 10+ smart switches or multiple cable drums) qualify for automatic tier discounts and dedicated waybill dispatch.',
  },
  {
    id: 'faq-4',
    category: 'Installation & Coverage',
    question: 'Which states do your installation and maintenance engineers cover?',
    answer:
      'Our in-house engineering teams execute daily installations and emergency support across Lagos (Island & Mainland) and Abuja FCT, and deploy project teams to Port Harcourt, Ibadan, Abeokuta, and Enugu for full-home or commercial commissions.',
  },
  {
    id: 'faq-5',
    category: 'Checkout & Payment',
    question: 'How does WhatsApp checkout and order verification work?',
    answer:
      'Once you add items to your bag and click Complete Order via WhatsApp, an itemized Naira invoice with SKUs, quantities, and delivery state is prepared for our sales engineering desk. You confirm stock dispatch, bank transfer or pay-on-delivery (within Lagos), and installation scheduling directly.',
  },
  {
    id: 'faq-6',
    category: 'Warranty & Support',
    question: 'What warranty and after-sales support does Harx provide?',
    answer:
      'All Harx smart home accessories carry a 24-month replacement warranty, and custom-fabricated control panels carry a 36-month workmanship guarantee. Clients on a maintenance plan receive bi-annual thermal imaging and torque checks.',
  },
];

export const NIGERIAN_STATES = [
  { name: 'Lagos (Island & Mainland)', deliveryFee: 8500 },
  { name: 'Abuja FCT', deliveryFee: 14500 },
  { name: 'Ogun / Oyo (Southwest)', deliveryFee: 12000 },
  { name: 'Rivers (Port Harcourt)', deliveryFee: 18500 },
  { name: 'Other States (Verified Waybill)', deliveryFee: 22000 },
];

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}

export function buildWhatsAppCartUrl(params: {
  items: { product: Product; quantity: number; unitPrice: number }[];
  subtotal: number;
  deliveryState: string;
  deliveryFee: number;
  customerName: string;
  customerPhone: string;
  buyerType: 'retail' | 'contractor';
  notes?: string;
}): string {
  const { items, subtotal, deliveryState, deliveryFee, customerName, customerPhone, buyerType, notes } = params;
  const total = subtotal + deliveryFee;

  const lines = [
    `*HARX ORDER REQUEST (${buyerType === 'contractor' ? 'CONTRACTOR BULK' : 'RETAIL'})*`,
    `Customer: ${customerName || 'Not provided'}`,
    `Phone: ${customerPhone || 'Not provided'}`,
    `Delivery Zone: ${deliveryState}`,
    '',
    '*Items:*',
    ...items.map(
      ({ product, quantity, unitPrice }, idx) =>
        `${idx + 1}. ${product.name} (${product.sku}) — ${quantity} × ${formatNaira(unitPrice)} = ${formatNaira(
          unitPrice * quantity
        )}`
    ),
    '',
    `Subtotal: ${formatNaira(subtotal)}`,
    `Estimated Delivery: ${formatNaira(deliveryFee)}`,
    `*Total: ${formatNaira(total)}*`,
  ];

  if (notes && notes.trim()) {
    lines.push('', `Notes: ${notes.trim()}`);
  }

  lines.push('', 'Please confirm availability and payment/dispatch details.');

  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildWhatsAppBookingUrl(params: {
  serviceType: string;
  propertyType: string;
  location: string;
  preferredDate: string;
  fullName: string;
  phone: string;
  details: string;
}): string {
  const lines = [
    '*HARX ENGINEERING SERVICE BOOKING*',
    `Service: ${params.serviceType}`,
    `Property / Project Scale: ${params.propertyType}`,
    `Location: ${params.location}`,
    `Preferred Date: ${params.preferredDate || 'Earliest available'}`,
    `Contact Name: ${params.fullName}`,
    `Phone: ${params.phone}`,
    `Project Notes: ${params.details || 'None provided'}`,
  ];
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(lines.join('\n'))}`;
}
