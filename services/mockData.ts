import {
  User,
  UserRole,
  OgaProfile,
  OgaPayoutDetails,
  Course,
  Job,
  Transaction,
  Enrollment,
  ChatMessage,
  CRMCustomer,
  MarketPrice,
  TradeCertificate,
  VirtualClassSession,
  ClassChatMessage,
  ClassHandRaise
} from '../types';

import lagosCyberOga from '../src/assets/images/lagos_cyber_oga_1792184235959.jpg';
import cyberApprentice from '../src/assets/images/cyber_apprentice_1792184249815.jpg';
import cyberMechanic from '../src/assets/images/cyber_mechanic_1792184264106.jpg';
import cyberGeleQueen from '../src/assets/images/cyber_gele_queen_1792184278311.jpg';
import workshopSolarLab from '../src/assets/images/workshop_solar_lab_1795654361358.jpg';
import workshopTailoringStudio from '../src/assets/images/workshop_tailoring_studio_1795654361384.jpg';
import workshopAutoDiagnostics from '../src/assets/images/workshop_auto_diagnostics_1795654361630.jpg';
import workshopCraftFabrication from '../src/assets/images/workshop_craft_fabrication_1795654361835.jpg';

export const DEFAULT_USER_AVATAR = lagosCyberOga;

export const MOCK_USERS: User[] = [
  {
    id: 'u1',
    name: 'Ada Tailor',
    email: 'ada@example.ng',
    role: UserRole.OGA,
    roles: [UserRole.APPRENTICE, UserRole.OGA],
    isOgaMaster: true,
    balance: 150000,
    verified: true,
    avatar: lagosCyberOga,
    businessName: 'Ada Couture & Designs',
    skills: ['Tailoring', 'Fashion Design', 'Embroidery'],
    rating: 4.8,
    hourlyRate: 8500,
    location: 'Lagos',
    bio: 'Award-winning bespoke tailor with 15 years mentoring apprentices in pattern drafting and fine embroidery.'
  },
  {
    id: 'u2',
    name: 'Chidi Okonkwo',
    email: 'chidi@example.ng',
    role: UserRole.APPRENTICE,
    roles: [UserRole.APPRENTICE],
    isOgaMaster: false,
    balance: 55000,
    verified: true,
    avatar: cyberApprentice,
    skills: ['Sewing', 'Sketching'],
    location: 'Enugu'
  },
  {
    id: 'u3',
    name: 'Super Admin',
    email: 'admin@apprentice.ng',
    role: UserRole.ADMIN,
    roles: [UserRole.APPRENTICE, UserRole.OGA, UserRole.ADMIN],
    isOgaMaster: true,
    balance: 0,
    verified: true,
    avatar: lagosCyberOga,
    location: 'Abuja'
  },
  {
    id: 'u_mech',
    name: 'Chief Rahman',
    email: 'rahman@ladipo.ng',
    role: UserRole.OGA,
    roles: [UserRole.APPRENTICE, UserRole.OGA],
    isOgaMaster: true,
    balance: 450000,
    verified: true,
    avatar: cyberMechanic,
    businessName: 'Rahman Auto Works',
    skills: ['Auto Mechanics', 'Engine Repair', 'Diagnostics'],
    rating: 4.9,
    hourlyRate: 12000,
    location: 'Ladipo Market, Lagos',
    bio: 'Master automotive technician specializing in OBD-II diagnostics, common-rail diesel systems, and full engine rebuilds.'
  },
  {
    id: 'u_plumb',
    name: 'Moses Pipes',
    email: 'moses@plumbing.ng',
    role: UserRole.OGA,
    roles: [UserRole.APPRENTICE, UserRole.OGA],
    isOgaMaster: true,
    balance: 20000,
    verified: true,
    avatar: workshopCraftFabrication,
    businessName: 'Moses & Sons Plumbing',
    skills: ['Plumbing', 'Piping', 'Water Treatment'],
    rating: 4.5,
    hourlyRate: 5000,
    location: 'Ikeja, Lagos',
    bio: 'Licensed residential and industrial plumber specializing in PPR heat fusion, pump calibration, and drainage design.'
  },
  {
    id: 'u_dev',
    name: 'Sarah Code',
    email: 'sarah@tech.ng',
    role: UserRole.APPRENTICE,
    roles: [UserRole.APPRENTICE],
    isOgaMaster: false,
    balance: 12000,
    verified: true,
    avatar: cyberGeleQueen,
    businessName: 'Sarah Web Solutions',
    skills: ['Web Development', 'React', 'Node.js'],
    rating: 4.2,
    hourlyRate: 10000,
    location: 'Remote / Lagos',
    bio: 'Full-stack builder crafting digital storefronts and booking tools for Nigerian trade workshops.'
  }
];

export const MOCK_OGA_PROFILES: Record<string, OgaProfile> = {
  u1: {
    userId: 'u1',
    teachingExperience: 'Master Craftsman with physical workshop (15+ years)',
    primaryTrade: 'Fashion & Bespoke Tailoring',
    workshopFormat: 'hybrid',
    hasExistingApprentices: 'Yes, mentoring 6 active apprentices',
    businessName: 'Ada Couture & Designs',
    location: 'Yaba, Lagos',
    bio: 'Award-winning bespoke tailor mentoring apprentices in pattern drafting, structured Agbada finishing, and geometric embroidery.',
    skills: ['Tailoring', 'Fashion Design', 'Embroidery'],
    onboardingStep: 2,
    verificationStatus: 'verified',
    payoutEnabled: true,
    createdAt: '2025-02-10T09:00:00Z',
    updatedAt: '2026-01-15T12:00:00Z'
  },
  u_mech: {
    userId: 'u_mech',
    teachingExperience: 'Master Craftsman with physical workshop (10+ years)',
    primaryTrade: 'Automotive Engineering',
    workshopFormat: 'physical',
    hasExistingApprentices: 'Yes, mentoring 12 active apprentices',
    businessName: 'Rahman Auto Works',
    location: 'Ladipo Market, Lagos',
    bio: 'Master automotive technician specializing in OBD-II diagnostics, common-rail diesel systems, and full engine rebuilds.',
    skills: ['Auto Mechanics', 'Engine Repair', 'Diagnostics'],
    onboardingStep: 2,
    verificationStatus: 'verified',
    payoutEnabled: true,
    createdAt: '2025-04-01T10:00:00Z',
    updatedAt: '2026-01-20T14:30:00Z'
  }
};

export const MOCK_OGA_PAYOUTS: Record<string, OgaPayoutDetails> = {
  u1: {
    userId: 'u1',
    payoutBankName: 'Guaranty Trust Bank (GTBank)',
    payoutAccountNumber: '0148923411',
    taxOrNinId: 'TIN-NG-44910283',
    updatedAt: '2026-01-15T12:00:00Z'
  },
  u_mech: {
    userId: 'u_mech',
    payoutBankName: 'Zenith Bank Plc',
    payoutAccountNumber: '2004918273',
    taxOrNinId: 'TIN-NG-88201944',
    updatedAt: '2026-01-20T14:30:00Z'
  }
};

export const MOCK_COURSES: Course[] = [
  {
    id: 'c1',
    ogaId: 'u1',
    ogaName: 'Ada Tailor',
    title: 'Tailoring Mastery — Bespoke Designs',
    description: 'Master traditional and modern Nigerian tailoring from fabric selection and body measurement to structured agbada finishing.',
    totalFee: 50000,
    location: 'Lagos, Nigeria',
    deliveryMode: 'physical',
    coverImage: workshopTailoringStudio,
    skillTags: ['Tailoring', 'Design', 'Fashion'],
    milestones: [
      { id: 'm1', title: 'Measurement Techniques', durationDays: 14, paymentPercent: 20, description: 'Precision tape handling, posture adjustments, and fitting allowances.' },
      { id: 'm2', title: 'Pattern Making', durationDays: 21, paymentPercent: 30, description: 'Drafting reusable blocks on brown kraft paper.' },
      { id: 'm3', title: 'Sewing & Finishing', durationDays: 30, paymentPercent: 50, description: 'Cutting fabric, French seams, and final pressing.' }
    ]
  },
  {
    id: 'c2',
    ogaId: 'u1',
    ogaName: 'Ada Tailor',
    title: 'Advanced Embroidery (Virtual Studio)',
    description: 'Master hand and machine embroidery through live studio walkthroughs, stitch blueprints, and guided project critiques.',
    totalFee: 30000,
    location: 'Online / Live Studio',
    deliveryMode: 'virtual',
    meetingUrl: 'https://zoom.us/j/mock-meeting-id',
    coverImage: workshopTailoringStudio,
    skillTags: ['Embroidery', 'Art', 'Virtual'],
    milestones: [
      { id: 'm4', title: 'Basic Stitches', durationDays: 7, paymentPercent: 50, description: 'Chain stitch, running stitch, tension balance, and clean knots.' },
      { id: 'm5', title: 'Complex Patterns', durationDays: 14, paymentPercent: 50, description: 'Traditional chest motifs, symmetry grids, and monograms.' }
    ]
  },
  {
    id: 'c3',
    ogaId: 'u_mech',
    ogaName: 'Chief Rahman Mechanics',
    title: 'Ladipo Auto-Mechanic Masterclass',
    description: 'Hands-on training at Ladipo Market covering engine overhaul, hydraulic brake systems, and OBD-II diagnostics.',
    totalFee: 150000,
    location: 'Ladipo Market, Lagos',
    deliveryMode: 'physical',
    coverImage: workshopAutoDiagnostics,
    skillTags: ['Automotive', 'Mechanic', 'Engineering'],
    milestones: [
      { id: 'm6', title: 'Tools & Safety', durationDays: 14, paymentPercent: 10, description: 'Workshop lift safety, torque specs, and diagnostic tool setup.' },
      { id: 'm7', title: 'Braking Systems', durationDays: 30, paymentPercent: 30, description: 'Servicing pads, rotors, calipers, and ABS bleeding.' },
      { id: 'm8', title: 'Engine Overhaul', durationDays: 90, paymentPercent: 60, description: 'Complete teardown, gasket seating, timing, and compression testing.' }
    ]
  },
  {
    id: 'c4',
    ogaId: 'u_mech',
    ogaName: 'Chief Rahman Mechanics',
    title: 'Solar Inverter Installation',
    description: 'Learn residential and SME solar sizing, battery bank wiring, and hybrid MPPT commissioning. Theory online, practicals on-site.',
    totalFee: 85000,
    location: 'Ikeja (Hybrid)',
    deliveryMode: 'hybrid',
    meetingUrl: 'https://meet.google.com/abc-defg-hij',
    coverImage: workshopSolarLab,
    skillTags: ['Solar', 'Electrical', 'Green Energy'],
    milestones: [
      { id: 'm9', title: 'Solar Theory (Virtual)', durationDays: 7, paymentPercent: 20, description: 'Load audits, wattage math, and cable gauge sizing.' },
      { id: 'm10', title: 'Roof Mounting', durationDays: 7, paymentPercent: 40, description: 'Weatherproof rail anchoring and panel string wiring.' },
      { id: 'm11', title: 'Inverter Wiring', durationDays: 14, paymentPercent: 40, description: '48V LiFePO4 busbar protection, surge arrestors, and load testing.' }
    ]
  },
  {
    id: 'c5',
    ogaId: 'u1',
    ogaName: 'Madam Kemi Gele',
    title: 'Professional Makeup & Gele Tying',
    description: 'Practical weekend cohorts focused on bridal skin prep, long-wear finishing, and structured architectural Gele pleats.',
    totalFee: 45000,
    location: 'Yaba, Lagos',
    deliveryMode: 'physical',
    coverImage: cyberGeleQueen,
    skillTags: ['Beauty', 'Makeup', 'Culture'],
    milestones: [
      { id: 'm12', title: 'Skin Prep & Foundation', durationDays: 5, paymentPercent: 30, description: 'Undertone matching and humidity-resistant priming.' },
      { id: 'm13', title: 'Gele Styling', durationDays: 5, paymentPercent: 70, description: 'Infinity pleats, rose folds, and secure tension pinning.' }
    ]
  }
];

export const MOCK_CERTIFICATES: TradeCertificate[] = [
  {
    id: 'CERT-NG-2026-0842',
    enrollmentId: 'e2',
    courseId: 'c2',
    courseTitle: 'Advanced Embroidery (Virtual & Studio)',
    apprenticeId: 'u2',
    apprenticeName: 'Chidi Okonkwo',
    ogaId: 'u1',
    ogaName: 'Ada Tailor',
    tradeSkill: 'Bespoke Embroidery & Monogramming',
    issueDate: '2026-01-15',
    verificationHash: '0x8f2a93c4b1d7e5021a8c9b3d4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a',
    masterBlessing: 'Chidi has shown steadfast loyalty, patience, and impeccable precision with the needle. May the work of his hands open doors in palace gates and international runways.',
    seedCapitalAmount: 150000,
    equipmentGrant: 'Brother Industrial Monogramming Machine + Brass Tape Rule & Starter Thread Spools',
    status: 'verified',
    grade: 'Distinction with Honors',
    guildSealNumber: 'NAG-LAG-2026-7721'
  }
];

export const MOCK_ENROLLMENTS: Enrollment[] = [
  {
    id: 'e1',
    courseId: 'c1',
    apprenticeId: 'u2',
    ogaId: 'u1',
    escrowBalance: 40000,
    status: 'active',
    startDate: '2023-09-01',
    progress: [
      { milestoneId: 'm1', status: 'completed', paidAt: '2023-09-15', evidenceUrl: workshopTailoringStudio },
      { milestoneId: 'm2', status: 'evidence_submitted', evidenceUrl: workshopTailoringStudio },
      { milestoneId: 'm3', status: 'pending' }
    ]
  },
  {
    id: 'e2',
    courseId: 'c2',
    apprenticeId: 'u2',
    ogaId: 'u1',
    escrowBalance: 0,
    status: 'completed',
    startDate: '2023-06-01',
    certificateId: 'CERT-NG-2026-0842',
    settlementPackage: {
      seedCapital: 150000,
      equipmentGrant: 'Brother Industrial Monogramming Machine + Brass Tape Rule & Starter Thread Spools',
      masterBlessing: 'Chidi has shown steadfast loyalty, patience, and impeccable precision with the needle. May the work of his hands open doors in palace gates and international runways.',
      trustPoolGrant: 25000,
      settledAt: '2026-01-15'
    },
    progress: [
      { milestoneId: 'm4', status: 'completed', paidAt: '2023-06-15', evidenceUrl: workshopTailoringStudio },
      { milestoneId: 'm5', status: 'completed', paidAt: '2023-07-01', evidenceUrl: workshopTailoringStudio }
    ]
  }
];

export const MOCK_JOBS: Job[] = [
  {
    id: 'j1',
    clientId: 'u4',
    clientName: 'Dangote Refinery Corp',
    title: 'Industrial Welder Assistant',
    budget: 120000,
    description: 'Seeking a certified welding apprentice to assist with structural pipe fit-ups and surface preparation on a 3-month site contract.',
    location: 'Lekki Free Zone, Lagos',
    status: 'open'
  },
  {
    id: 'j2',
    clientId: 'u5',
    clientName: 'Mama Nkechi Kitchen',
    title: 'Culinary & Prep Apprentice',
    budget: 45000,
    description: 'Join a busy commercial kitchen to learn inventory planning, bulk seasoning ratios, and kitchen line coordination.',
    location: 'Wuse II, Abuja',
    status: 'open'
  },
  {
    id: 'j3',
    clientId: 'u6',
    clientName: 'SunGrid Commercial Ltd',
    title: 'Junior Solar Field Technician',
    budget: 95000,
    description: 'Support lead engineers with roof racking, DC combiner box termination, and inverter load testing for SME clients.',
    location: 'Ikeja Industrial Estate, Lagos',
    status: 'open'
  }
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 't1', date: '2023-10-01', type: 'deposit', amount: 50000, description: 'Escrow funding — Tailoring Mastery', hash: '0xabc...123', status: 'success' },
  { id: 't2', date: '2023-10-15', type: 'release', amount: 9900, description: 'Milestone 1 Release (Measurement Techniques)', hash: '0xdef...456', status: 'success' },
  { id: 't3', date: '2023-10-15', type: 'trust_pool_fee', amount: 100, description: '1% Community Trust Pool Contribution', hash: '0xghi...789', status: 'success' },
  { id: 't4', date: '2023-11-01', type: 'withdrawal', amount: 5000, description: 'Bank Transfer to GTBank', hash: '0xjkl...012', status: 'pending' }
];

export let TRUST_POOL_BALANCE = 125400; // NGN

export const MOCK_CHATS: ChatMessage[] = [
  {
    id: 'msg1',
    enrollmentId: 'e1',
    senderId: 'u2',
    senderName: 'Chidi Okonkwo',
    text: 'Good afternoon Ma. I have uploaded photos of my brown paper pattern blocks for Milestone 2.',
    timestamp: '2023-10-20T14:30:00Z'
  },
  {
    id: 'msg2',
    enrollmentId: 'e1',
    senderId: 'u1',
    senderName: 'Ada Tailor',
    text: 'Thank you Chidi. I will review them this evening. Did you remember to add the 1-inch seam allowance?',
    timestamp: '2023-10-20T15:15:00Z'
  },
  {
    id: 'msg3',
    enrollmentId: 'e1',
    senderId: 'u2',
    senderName: 'Chidi Okonkwo',
    text: 'Yes Ma, 1-inch seam allowance marked clearly along all side seams.',
    timestamp: '2023-10-20T15:16:00Z'
  }
];

export const MOCK_CRM_CUSTOMERS: CRMCustomer[] = [
  {
    id: 'cust1',
    name: 'Mrs. Johnson',
    email: 'mjohnson@gmail.com',
    phone: '08012345678',
    status: 'new',
    lastContact: '2023-11-01',
    value: 150000,
    notes: 'Requested quote for 10 sets of tailored school uniforms.'
  },
  {
    id: 'cust2',
    name: 'Greenfield Hotel',
    email: 'procurement@greenfield.ng',
    phone: '07098765432',
    status: 'negotiating',
    lastContact: '2023-10-28',
    value: 500000,
    notes: 'Bulk hospitality order for kitchen aprons and staff caps.'
  },
  {
    id: 'cust3',
    name: 'Tunde Bakare',
    email: 'tunde@yahoo.com',
    phone: '08123456789',
    status: 'won',
    lastContact: '2023-10-15',
    value: 45000,
    notes: 'Wedding Agbada tailored, fitted, and delivered on schedule.'
  }
];

export const MOCK_MARKET_PRICES: MarketPrice[] = [
  { id: 'mp1', item: 'Cement (Dangote 50kg)', category: 'material', currentPrice: 5500, previousPrice: 5200, trend: 'up', lastUpdated: '2023-11-02' },
  { id: 'mp2', item: 'Petrol (Litre)', category: 'commodity', currentPrice: 630, previousPrice: 630, trend: 'stable', lastUpdated: '2023-11-02' },
  { id: 'mp3', item: 'Web Hosting (Basic/Yr)', category: 'service', currentPrice: 15000, previousPrice: 12000, trend: 'up', lastUpdated: '2023-10-30' },
  { id: 'mp4', item: 'Tailoring Chalk (Pack)', category: 'material', currentPrice: 1200, previousPrice: 1500, trend: 'down', lastUpdated: '2023-11-01' },
  { id: 'mp5', item: 'Plumbing Pipe (PVC 4")', category: 'material', currentPrice: 3500, previousPrice: 3200, trend: 'up', lastUpdated: '2023-11-02' }
];

export const MOCK_VIRTUAL_CLASSES: VirtualClassSession[] = [
  {
    id: 'vc_1',
    title: 'Solar Inverter Load Sizing & Hybrid MPPT Live Wiring Lab',
    trade: 'Solar & Renewable Energy',
    category: 'Practical Demonstration',
    masterId: 'u_solar',
    masterName: 'Engr. Aliyu Mohammed',
    masterRole: 'Chief Solar Engineer & Guild Master',
    masterAvatar: cyberApprentice,
    scheduledTime: 'Live Right Now',
    durationMinutes: 90,
    status: 'live',
    attendeesCount: 48,
    maxCapacity: 100,
    description: 'Hands-on practical demonstration: connecting a 48V LiFePO4 battery bank, configuring charge controllers, calibrating an MPPT hybrid inverter, and verifying surge protection grounding.',
    coverImage: workshopSolarLab,
    tradeTopic: 'Inverter Sizing & 48V DC Busbar Safety',
    keySkills: ['MPPT Calculation', 'DC Busbar Isolation', 'BMS Communication Protocol', 'Surge Arrestor Earthing'],
    streamQuality: 'HD 1080p',
    whiteboardNotes: 'Formula: Array Power (W) / Battery Voltage (V) = Charge Controller Amps (A) x 1.25 safety factor.\nEarth Resistance target: < 5 Ohms at copper electrode.'
  },
  {
    id: 'vc_2',
    title: 'Aso-Oke Loom Threading & Agbada Geometric Embroidery',
    trade: 'Fashion & Bespoke Tailoring',
    category: 'Live Masterclass',
    masterId: 'u1',
    masterName: 'Ada Tailor',
    masterRole: 'Haute Couture Guild Oga',
    masterAvatar: lagosCyberOga,
    scheduledTime: 'Live Right Now',
    durationMinutes: 75,
    status: 'live',
    attendeesCount: 32,
    maxCapacity: 75,
    description: 'Live precision tailoring masterclass: cutting 4-yard damask fabric, interfacing collars, calculating armhole depth geometry, and setting up multi-needle embroidery.',
    coverImage: workshopTailoringStudio,
    tradeTopic: 'Agbada Chest Embroidery & Collar Interfacing',
    keySkills: ['French Seam Finishing', 'Geometric Stitch Alignment', 'Industrial Needle Gauge Selection', 'Stiffener Fusing Pressure'],
    streamQuality: 'HD 1080p',
    whiteboardNotes: 'Collar circumference: Neck size + 1.5 inches ease.\nChest motif center: 7 inches down from shoulder seam line.'
  },
  {
    id: 'vc_3',
    title: 'Modern Common-Rail Diesel Injector & ECU Diagnostics',
    trade: 'Automotive Engineering',
    category: 'Workshop Lab',
    masterId: 'u_mech',
    masterName: 'Chief Rahman',
    masterRole: 'Ladipo Master Mechanic',
    masterAvatar: cyberMechanic,
    scheduledTime: 'Today, 4:30 PM (WAT)',
    durationMinutes: 60,
    status: 'upcoming',
    attendeesCount: 29,
    maxCapacity: 60,
    description: 'Decoding live OBD-II DTC fault codes (P0087 Fuel Rail Pressure low), oscilloscope waveform analysis of piezo-injectors, and ultrasonic nozzle bench cleaning.',
    coverImage: workshopAutoDiagnostics,
    tradeTopic: 'OBD2 CAN-Bus Diagnostics & Fuel Rail Pressure',
    keySkills: ['Live Stream Sensor Data', 'Fuel Trim Adjustment', 'High Pressure Pump Test', 'Piezo Resistance Check']
  },
  {
    id: 'vc_4',
    title: 'Gele Auto-Tying & Royal Wedding Headgear Architecture',
    trade: 'Cosmetology & Bridal Styling',
    category: 'Live Masterclass',
    masterId: 'u_gele',
    masterName: 'Madam Bisi Adebayo',
    masterRole: 'Lagos Bridal Guild Master',
    masterAvatar: cyberGeleQueen,
    scheduledTime: 'Tomorrow, 11:00 AM (WAT)',
    durationMinutes: 60,
    status: 'upcoming',
    attendeesCount: 41,
    maxCapacity: 80,
    description: 'Step-by-step masterclass on folding Infinity pleated Gele, stabilizing side-fans, ergonomic pin placement, and durable fabric tensioning for all-day events.',
    coverImage: cyberGeleQueen,
    tradeTopic: 'Pleat Layering & Foundation Pinning',
    keySkills: ['Pleat Symmetry', 'Velvet Grip Base', 'Tension Lock Knot', 'Bridal Silhouette Balance']
  },
  {
    id: 'vc_5',
    title: 'Industrial Aluminium Casement & Glazed Window Assembly',
    trade: 'Aluminium Fabrication & Glazing',
    category: 'Practical Demonstration',
    masterId: 'u_emeka',
    masterName: 'Master Emeka Okoye',
    masterRole: 'Aba Industrial Guild Chairman',
    masterAvatar: cyberMechanic,
    scheduledTime: 'Recorded Workshop Archive',
    durationMinutes: 80,
    status: 'recorded',
    attendeesCount: 112,
    maxCapacity: 200,
    description: 'Complete fabrication walkthrough: 45-degree mitre cuts, weather-strip insertion, friction stay hinge anchoring, and leak-proof silicone sealing.',
    coverImage: workshopCraftFabrication,
    tradeTopic: 'Mitre Cut Tolerances & Friction Hinge Load Distribution',
    keySkills: ['Corner Cleat Crimp', 'Double Glazed Glass Spacers', 'Polyurethane Sealant Bead', 'Subframe Plumb Check']
  },
  {
    id: 'vc_6',
    title: 'Domestic Plumbing & Automated Pressure Pump Calibration',
    trade: 'Plumbing & Water Systems',
    category: 'Workshop Lab',
    masterId: 'u_plumb',
    masterName: 'Moses Pipes',
    masterRole: 'Ikeja Master Plumber',
    masterAvatar: workshopCraftFabrication,
    scheduledTime: 'Recorded Workshop Archive',
    durationMinutes: 70,
    status: 'recorded',
    attendeesCount: 88,
    maxCapacity: 150,
    description: 'Installation walkthrough covering PPR hot-melt socket welding, check valve positioning, pressure switch differential tuning, and tank pre-charge.',
    coverImage: workshopCraftFabrication,
    tradeTopic: 'PPR Heat Fusion & Pressure Vessel Pre-Charge',
    keySkills: ['PPR Welding Temp (260°C)', 'Non-Return Flap Valve Placement', 'Pressure Cut-In/Cut-Out Tuning', 'Air Purge Cycling']
  }
];

export const MOCK_CLASS_MESSAGES: ClassChatMessage[] = [
  {
    id: 'cm_1',
    sessionId: 'vc_1',
    senderId: 'u_solar',
    senderName: 'Engr. Aliyu Mohammed',
    senderRole: UserRole.OGA,
    message: 'Welcome everyone. Today we are wiring the 5kVA hybrid inverter with a 48V 100Ah LiFePO4 battery rack. Pay attention to the silicone DC cables.',
    timestamp: '10:02 AM'
  },
  {
    id: 'cm_2',
    sessionId: 'vc_1',
    senderId: 'u2',
    senderName: 'Chidi Okonkwo',
    senderRole: UserRole.APPRENTICE,
    message: 'Oga Aliyu, what is the maximum DC cable run between the battery busbar and the inverter terminal before voltage drop becomes an issue?',
    timestamp: '10:05 AM',
    isQna: true
  },
  {
    id: 'cm_3',
    sessionId: 'vc_1',
    senderId: 'u_solar',
    senderName: 'Engr. Aliyu Mohammed',
    senderRole: UserRole.OGA,
    message: 'Great question, Chidi. Keep it under 2 meters using 35mm² pure copper cable so voltage drop stays below 1.5%.',
    timestamp: '10:07 AM'
  },
  {
    id: 'cm_4',
    sessionId: 'vc_1',
    senderId: 'u_tunde',
    senderName: 'Tunde Solar Boy',
    senderRole: UserRole.APPRENTICE,
    message: 'Master, my crimping tool is ready. May I show my battery lug crimp on camera for my Milestone 2 sign-off?',
    timestamp: '10:11 AM',
    isQna: true
  },
  {
    id: 'cm_5',
    sessionId: 'vc_1',
    senderId: 'u_solar',
    senderName: 'Engr. Aliyu Mohammed',
    senderRole: UserRole.OGA,
    message: 'Yes, Tunde. Raise your hand in the queue and I will bring your camera on stage.',
    timestamp: '10:12 AM'
  }
];

export const MOCK_CLASS_HAND_RAISES: ClassHandRaise[] = [
  {
    id: 'hr_1',
    sessionId: 'vc_1',
    apprenticeId: 'u_tunde',
    apprenticeName: 'Tunde Solar Boy',
    apprenticeAvatar: cyberApprentice,
    reason: 'Live lug crimp and heatshrink inspection for Milestone 2 sign-off',
    timestamp: '2 mins ago',
    status: 'waiting'
  },
  {
    id: 'hr_2',
    sessionId: 'vc_1',
    apprenticeId: 'u2',
    apprenticeName: 'Chidi Okonkwo',
    apprenticeAvatar: cyberApprentice,
    reason: 'Question on copper earth rod thickness for coastal soil',
    timestamp: '5 mins ago',
    status: 'called'
  }
];
