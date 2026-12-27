export interface CareerRole {
  id: string;
  organisation: string;
  subLabel?: string;
  designation: string;
  duration: string;
  periodShort: string;
  location: string;
  country: 'India' | 'Oman' | 'Iraq';
  summary: string;
  responsibilities: string[];
  contributions: string[];
  subRoles?: {
    title: string;
    duration: string;
    location: string;
    details: string[];
  }[];
  note?: string;
}

export interface AchievementMetric {
  id: string;
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  context: string;
  sourceNote: string;
}

export interface ExpertiseCategory {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface ConsultingService {
  id: string;
  title: string;
  category: 'Bodyshop & Technical' | 'Operations & Claims' | 'Growth & Experience';
  shortDescription: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  duration: string;
  focus: string;
  source: string;
}

export interface InsightArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  publishedLabel: string;
  excerpt: string;
  keyTakeaways: string[];
  body: string[];
}

export const CONTACT_INFO = {
  name: 'Joydeep Das',
  primaryDesignation: 'Automotive Business & Bodyshop Management Consultant',
  positioning:
    'Senior Automotive Industry Leader | After-Sales Operations Expert | Bodyshop & Workshop Management Consultant',
  brandStatement:
    'Driving Automotive Business Excellence Through Leadership, Operational Strategy and Technical Expertise.',
  phonePrimary: '+91 9176603555',
  email: 'joydeep.71@gmail.com',
  linkedin: 'https://www.linkedin.com/in/joydeep71',
  existingPortfolio: 'https://my-portfolio-website-six-silk.vercel.app/',
  location: 'Chennai, Tamil Nadu, India',
  whatsappNumber: '919176603555',
};

export const CAREER_TIMELINE: CareerRole[] = [
  {
    id: 'premsons',
    organisation: 'Premsons Motor Udyog Private Limited',
    subLabel: 'Maruti Suzuki Dealership Operations (Eastern India)',
    designation: 'VICE PRESIDENT- SERVICE AND BODYSHOP OPERATIONS',
    duration: 'April 2024 – Present (as stated in supplied LinkedIn profile)',
    periodShort: '2024 – Present',
    location: 'Ranchi, Jharkhand, India',
    country: 'India',
    summary:
      'Holding full P&L responsibility for service and bodyshop operations across one of the largest Maruti Suzuki dealerships in Eastern India.',
    responsibilities: [
      'Full P&L responsibility as Head of Service Business for 16 service workshops and 6 major Body Dent & Paint repair workshops.',
      'Business interaction with OEM Principals, After-Sales leadership, and Network expansion initiatives.',
      'Technical and soft-skills training, new employee recruitment, and Value-Added Services (VAS) growth.',
    ],
    contributions: [
      'Unified service and bodyshop operational governance across 16 workshops and 6 major body dent & paint facilities.',
      'Structured leadership oversight across after-sales profitability, workshop productivity, and customer care.',
    ],
  },
  {
    id: 'rukn-al-sayarat',
    organisation: 'Rukn Al-Sayarat for Automotive Trading',
    subLabel: 'Authorized Toyota Dealer',
    designation: 'General Manager – Dealer Principal',
    duration: 'January 2023 – December 2023 (1 year)',
    periodShort: '2023',
    location: 'Erbil, Kurdistan & Baghdad, Iraq',
    country: 'Iraq',
    summary:
      'Served as Dealer Principal for the Authorized Toyota dealership operations across Erbil, Kurdistan, and Baghdad, Iraq.',
    responsibilities: [
      'Overall Dealer Principal leadership for Toyota authorized dealership operations in Erbil, Kurdistan, and Baghdad.',
      'Executive governance of dealership commercial performance, OEM alignment, and operational standards.',
    ],
    contributions: [
      'Directed multi-city authorized Toyota dealership operations in an international market environment.',
    ],
  },
  {
    id: 'saud-bahwan',
    organisation: 'Saud Bahwan Automotive / Saud Bahwan Group LLC',
    subLabel: 'Toyota & Lexus Franchise — Sultanate of Oman',
    designation: 'Senior Leadership Roles (5 Years)',
    duration: 'July 2018 – January 2023',
    periodShort: '2018 – 2023',
    location: 'Muscat, Sultanate of Oman',
    country: 'Oman',
    summary:
      'Held four progressive executive leadership mandates across Toyota and Lexus operations for Oman’s largest automotive franchise, driving service operations, sales operations planning, fleet after-sales, and customer experience.',
    responsibilities: [
      'Profit centre head for Toyota Service Operations at Wattayah, Muscat — the largest automotive service operation in Oman.',
      'Operations planning, resource allocation, product development, and service profitability across 25 outlets.',
      'Service Marketing leadership across the Sultanate of Oman for government ministries, corporates, banks, oil & gas, and fleet accounts.',
      'Branch Incharge for Lexus & Toyota After-Sales Operations at Al Mawaleah, Muscat.',
    ],
    contributions: [
      'Managed daily Toyota service vehicle inflow of approximately 350 units and USD 2 million turnover in the Wattayah operation.',
      'Led a multicultural team of 135 professionals across 10 nationalities, achieving the highest NPS score among business outlets in Oman and monthly turnover of 150,000 OMR (labour) and 200,000 OMR (spare parts) at Al Mawaleah.',
      'Developed and sold Annual Maintenance Contracts (AMC), Comprehensive Maintenance Contracts, onsite support packages, and multi-year/high-mileage fleet contracts.',
    ],
    subRoles: [
      {
        title: 'Head Toyota Service Operations',
        duration: 'June 2020 – January 2023 (2 years 8 months)',
        location: 'Wattayah, Muscat, Oman',
        details: [
          'Profit centre head for Toyota Service Operations at Wattayah, Muscat.',
          'Largest automotive service operation in Oman with daily vehicle inflow of ~350 units and USD 2 million turnover.',
        ],
      },
      {
        title: 'Head of Sales Operations',
        duration: '2018 – 2022 (4 years)',
        location: 'Oman',
        details: [
          'Managed operations planning, resource allocation, product development, and service profitability across 25 outlets.',
        ],
      },
      {
        title: 'Head Of Service Marketing',
        duration: 'December 2019 – May 2020 (6 months)',
        location: 'Muscat, Oman',
        details: [
          'Led Service Marketing for Toyota & Lexus across the Sultanate of Oman.',
          'Managed portfolio of Government Ministries, Large Corporates, Banks, Leasing & Rental, Oil field companies, Infrastructure & Facility Management services.',
          'Developed Annual Maintenance Contracts, Comprehensive Maintenance Contracts, onsite support packages, and multi-year/high-mileage contracts.',
        ],
      },
      {
        title: 'Branch Incharge – LEXUS & TOYOTA Service',
        duration: 'July 2018 – December 2019 (1 year 6 months)',
        location: 'Al Mawaleah, Muscat, Oman',
        details: [
          'Profit centre head for Toyota & Lexus After-Sales Operations opposite Muscat International Airport.',
          'Monthly turnover of 150,000 OMR in labour earnings and 200,000 OMR in Spare Parts sales.',
          'Led 135 professionals from 10 different countries and achieved the highest NPS score among business outlets in Oman.',
        ],
      },
    ],
  },
  {
    id: 'mahindra',
    organisation: 'Mahindra & Mahindra Ltd.',
    subLabel: 'Automotive Division — Head Office & Regional Operations',
    designation: 'Deputy General Manager – Sales & After-Sales Customer Care',
    duration: 'April 2003 – June 2018 (15 years 3 months)',
    periodShort: '2003 – 2018',
    location: 'Mumbai, India',
    country: 'India',
    summary:
      'Fifteen-year national and regional leadership tenure driving new vehicle and parts revenue, dealer network development, SUV market share leadership, and JD Power SSI/CSI excellence.',
    responsibilities: [
      'Accountable for generating revenue through new vehicle and parts sales alongside national workforce management at M&M HO, Mumbai.',
      'Channel partner selection, onboarding, training, relationship management, and overall profit responsibility.',
      'Recruiting, mentoring, and training sales teams to execute the Sell-In Process and competitive account plans.',
      'Led regional operations, sales growth, dealer development, market share, customer engagement, and government & fleet business.',
    ],
    contributions: [
      'Continuously maintained the highest market share in the SUV segment across led sales teams in India.',
      'Scored top-three positions in JD Power SSI & CSI indexes multiple times.',
      'Developed and managed start-up initiatives incubated by parent company Mahindra & Mahindra Ltd.',
    ],
  },
  {
    id: 'fiat',
    organisation: 'Fiat India Ltd.',
    subLabel: 'Eastern & North East India Operations',
    designation: 'Regional Customer Care Manager – East India',
    duration: 'September 2001 – September 2003 (2 years 1 month)',
    periodShort: '2001 – 2003',
    location: 'Kolkata Area, India',
    country: 'India',
    summary:
      'Core launch team member for the Fiat Palio hatchback across Eastern and North East India, building authorized service networks and elevating CSI.',
    responsibilities: [
      'Core team member for the new Palio hatchback launch across Eastern and North East India.',
      'Remodeled, revamped, trained, and developed all existing dealers in the Eastern region for the launch.',
      'Built the network of authorized service centers and appointed new authorized dealers in Kolkata, Bhubaneswar, and North East India.',
      'Conducted high-altitude product trials and customer clinics for product development.',
    ],
    contributions: [
      'Instrumental in scoring high Customer Satisfaction Index (CSI) in 2002 in Kolkata in the JD Power survey.',
    ],
  },
  {
    id: 'daewoo',
    organisation: 'Daewoo Motors',
    subLabel: 'Customer Care & Field Engineering',
    designation: 'Senior Engineer – Customer Care',
    duration: 'August 1995 – September 2001 (6 years 2 months)',
    periodShort: '1995 – 2001',
    location: 'New Delhi Area, India (Pan-North & East India)',
    country: 'India',
    summary:
      'Foundational automotive engineering and customer care tenure spanning product trials, technician training, dealer deployment, and workshop efficiency.',
    responsibilities: [
      'Product testing in Indian urban and rural markets, including extensive road trials in the Thar Desert, Rajasthan, and fuel consumption trials in New Delhi.',
      'Dealer and authorized service center appointment, installation, training, deployment, and business development.',
      'Fault diagnosis, technical reporting, Step-I product improvement suggestions, and training local technicians in North East India.',
    ],
    contributions: [
      'Operated across Delhi, UP, Haryana, Rajasthan, West Bengal, Bihar, Orissa, and North Eastern India states to strengthen workshop efficiency and service readiness.',
    ],
  },
];

export const ACHIEVEMENT_METRICS: AchievementMetric[] = [
  {
    id: 'workshops',
    value: 16,
    label: 'Service Workshops',
    context: 'Full P&L responsibility held as Head of Service Business (Premsons Motor Udyog Pvt. Ltd.)',
    sourceNote: 'LinkedIn Profile',
  },
  {
    id: 'bodyshops',
    value: 6,
    label: 'Major Body Dent & Paint Workshops',
    context: 'Dedicated collision repair and paint refinish facilities under business leadership',
    sourceNote: 'LinkedIn Profile',
  },
  {
    id: 'outlets',
    value: 25,
    label: 'Outlets Planned',
    context: 'Operations planning, resource allocation & service profitability across Oman (2018–2022)',
    sourceNote: 'LinkedIn Profile',
  },
  {
    id: 'inflow',
    value: 350,
    suffix: '+',
    label: 'Daily Toyota Service Inflow',
    context: 'Vehicles per day at Wattayah, Muscat — Oman’s largest automotive service operation',
    sourceNote: 'LinkedIn Profile',
  },
  {
    id: 'turnover',
    value: 2,
    prefix: 'USD ',
    suffix: 'M',
    label: 'Toyota Service Turnover',
    context: 'Reported turnover scale in the Wattayah Toyota Service Operations profit centre',
    sourceNote: 'LinkedIn Profile',
  },
  {
    id: 'team',
    value: 135,
    label: 'Professionals Led',
    context: 'Multicultural workforce spanning 10 nationalities at Lexus & Toyota Service, Al Mawaleah',
    sourceNote: 'LinkedIn Profile',
  },
];

export const EXPERTISE_CATEGORIES: ExpertiseCategory[] = [
  {
    id: 'business-mgmt',
    code: 'A',
    title: 'Automotive Business Management',
    subtitle: 'Full-cycle profit centre governance and enterprise discipline',
    items: [
      'P&L responsibility',
      'Business operations',
      'Revenue generation',
      'Profitability improvement',
      'Resource allocation',
      'Strategic planning',
    ],
  },
  {
    id: 'sales-aftersales',
    code: 'B',
    title: 'Sales & After-Sales Leadership',
    subtitle: 'Commercial execution across retail, service, and parts ecosystems',
    items: [
      'Sales operations',
      'After-sales business development',
      'Dealer performance',
      'Service profitability',
      'Customer retention',
      'Government and fleet business',
    ],
  },
  {
    id: 'network-dev',
    code: 'C',
    title: 'Dealer Network Development',
    subtitle: 'End-to-end channel architecture from appointment to maturity',
    items: [
      'Dealer appointment',
      'Channel partner selection',
      'Network expansion',
      'Dealer onboarding',
      'Training and performance management',
    ],
  },
  {
    id: 'customer-exp',
    code: 'D',
    title: 'Customer Experience',
    subtitle: 'Measurable satisfaction, retention, and loyalty benchmarks',
    items: [
      'Customer satisfaction',
      'Customer retention',
      'CSI and SSI performance',
      'NPS improvement',
      'Customer relationship management',
    ],
  },
  {
    id: 'bodyshop-mgmt',
    code: 'E',
    title: 'Automotive Bodyshop Management',
    subtitle: 'Technical, insurer, and workflow mastery in collision repair',
    items: [
      'Collision repair operations',
      'Dent and paint workshop management',
      'Damage assessment',
      'Repair quality',
      'Insurance coordination',
      'Workshop productivity',
    ],
  },
  {
    id: 'fleet-corporate',
    code: 'F',
    title: 'Fleet & Corporate Business',
    subtitle: 'High-volume institutional after-sales and multi-year contracts',
    items: [
      'Government accounts',
      'Banking and financial institutions',
      'Oil and petroleum industries',
      'Mining and infrastructure',
      'Leasing and rental businesses',
      'Fleet after-sales contracts',
    ],
  },
];

export const CONSULTING_SERVICES: ConsultingService[] = [
  {
    id: 'bodyshop-consulting',
    title: 'Automotive Bodyshop Consulting',
    category: 'Bodyshop & Technical',
    shortDescription:
      'End-to-end bodyshop turnaround covering layout, bay utilisation, staffing, cost control, and OEM repair compliance.',
    deliverables: [
      'Diagnose → Design → Implement → Sustain roadmap',
      'Bay scheduling and workflow bottleneck elimination',
      'Equipment selection: crash repair benches, spot/MIG welders & spray guns',
    ],
    image: '/images/consulting-bodyshop.jpg',
    imageAlt: 'Automotive bodyshop specialist inspecting collision repair panel alignment',
  },
  {
    id: 'workshop-productivity',
    title: 'Workshop Operations & Productivity',
    category: 'Operations & Claims',
    shortDescription:
      'Structured turnaround time (TAT) management and daily job-board control to eliminate idle bay capacity.',
    deliverables: [
      'Bay scheduling matched to technician skill mix',
      'Parts readiness & early availability confirmation',
      'Technician KPIs: actual vs. standard hours, first-time-right & comeback rates',
    ],
    image: '/images/hero-workshop.jpg',
    imageAlt: 'Modern automotive service workshop bay',
  },
  {
    id: 'body-repair-training',
    title: 'Auto Body Repair Training',
    category: 'Bodyshop & Technical',
    shortDescription:
      'Hands-on shop-floor coaching for panel technicians on metal/plastic repair, structural alignment, and safety.',
    deliverables: [
      'Panel & dent repair from minor dents to panel replacement',
      'Structural measuring, alignment & OEM joining methods',
      'PPE, safe tool handling & practical skill sign-offs',
    ],
    image: '/images/consulting-bodyshop.jpg',
    imageAlt: 'Hands-on auto body repair inspection',
  },
  {
    id: 'paint-refinish-training',
    title: 'Paint Refinish Training',
    category: 'Bodyshop & Technical',
    shortDescription:
      'Five-stage paint booth coaching from surface preparation to showroom-grade polishing and defect correction.',
    deliverables: [
      'Surface preparation, masking, primer & sealer build-up',
      'Colour matching & accurate tinting to vehicle paint codes',
      'Clear coat film control, defect correction & finishing polish',
    ],
    image: '/images/consulting-paint.jpg',
    imageAlt: 'Automotive paint refinish technician spraying clear coat in downdraft booth',
  },
  {
    id: 'insurance-coordination',
    title: 'Insurance Claim Coordination',
    category: 'Operations & Claims',
    shortDescription:
      'Six-step claim lifecycle discipline that shortens surveyor approval waits, reduces disputes, and accelerates cash release.',
    deliverables: [
      'Structured claim intake, arrival photography & itemised estimates',
      'Proactive surveyor review follow-up & supplement justification',
      'Accurate scope invoicing and settlement tracking',
    ],
    image: '/images/consulting-bodyshop.jpg',
    imageAlt: 'Insurance claim damage documentation and inspection',
  },
  {
    id: 'damage-assessment',
    title: 'Damage Assessment & Estimating',
    category: 'Operations & Claims',
    shortDescription:
      'Pre-quote inspection protocols ensuring visible, structural, and hidden damage are documented with photographic evidence.',
    deliverables: [
      'Safety- and cost-driven repair-vs-replace decisions',
      'Line-by-line parts, labour & paint material cost build-up',
      'Surveyor-ready photographic and note evidence packages',
    ],
    image: '/images/consulting-bodyshop.jpg',
    imageAlt: 'Digital tablet damage assessment on vehicle fender',
  },
  {
    id: 'quality-auditing',
    title: 'Quality Control & Auditing',
    category: 'Bodyshop & Technical',
    shortDescription:
      'Four-stage quality assurance audits spanning Pre-repair, In-process, Paint & Finish, and final Delivery.',
    deliverables: [
      'Pre-repair scope & parts verification + complete job card',
      'In-process structural fit, weld inspection & hidden damage logging',
      'Paint gloss/gap checks, interior/Fastag refitment & road trial before handover',
    ],
    image: '/images/consulting-paint.jpg',
    imageAlt: 'Showroom-grade automotive paint finish quality inspection',
  },
  {
    id: 'customer-experience',
    title: 'Customer Experience Improvement',
    category: 'Growth & Experience',
    shortDescription:
      'Transparent milestone communication and delivery rituals engineered to raise CSI, SSI, NPS, and repeat business.',
    deliverables: [
      'Clear first contact & honest expectation setting',
      'Proactive milestone status updates & transparent scope changes',
      'Structured delivery walk-around and post-delivery feedback check-in',
    ],
    image: '/images/consulting-customer.jpg',
    imageAlt: 'Automotive service executive handing vehicle keys to satisfied customer',
  },
  {
    id: 'network-development',
    title: 'Dealer & Service Network Development',
    category: 'Growth & Experience',
    shortDescription:
      'Strategic channel partner selection, onboarding, workshop setup, and performance governance for OEMs and dealer groups.',
    deliverables: [
      'Channel partner evaluation, appointment & facility onboarding',
      'Dealer revamping, technician deployment & operational readiness',
      'Ongoing performance reviews and profitability coaching',
    ],
    image: '/images/hero-workshop.jpg',
    imageAlt: 'Authorized dealership service facility',
  },
  {
    id: 'fleet-development',
    title: 'Fleet Service Business Development',
    category: 'Growth & Experience',
    shortDescription:
      'Institutional after-sales growth frameworks for government, banking, oil & gas, mining, and leasing fleets.',
    deliverables: [
      'Annual Maintenance Contracts (AMC) & Comprehensive Maintenance Contracts',
      'Onsite support packages & multi-year/high-mileage fleet agreements',
      'Key account management for corporate and public-sector fleets',
    ],
    image: '/images/consulting-customer.jpg',
    imageAlt: 'Corporate and fleet service reception counter',
  },
];

export const EDUCATION_CREDENTIALS: EducationItem[] = [
  {
    id: 'iimk-mba',
    degree: 'Master of Business Administration (M.B.A.) – Marketing / Marketing Management, General',
    institution: 'IIM Kozhikode',
    duration: '2012 – 2013',
    focus: 'Management grounding in marketing strategy, operations, performance, and executive decision-making.',
    source: 'LinkedIn Profile & Business Consulting Profile',
  },
  {
    id: 'iimb-cert',
    degree: 'Certificate Course – New Business Development & Project Management',
    institution: 'IIM Bengaluru (Indian Institute of Management Bangalore)',
    duration: '2013',
    focus: 'Resource-based view, managing change, decision making, and global coordination.',
    source: 'LinkedIn Profile',
  },
  {
    id: 'iimb-mdp',
    degree: 'Management Development Program',
    institution: 'Indian Institute of Management Bangalore',
    duration: 'Executive Program',
    focus: 'Senior leadership capability building and strategic business management.',
    source: 'LinkedIn Profile',
  },
  {
    id: 'bte-bhopal',
    degree: "Associate's Degree, Automobile Engineering",
    institution: 'Board of Technical Education, Bhopal',
    duration: '1988 – 1990',
    focus: 'Foundational automotive engineering principles, vehicle systems, and workshop technology.',
    source: 'LinkedIn Profile',
  },
  {
    id: 'rjit',
    degree: 'Automobile Engineering',
    institution: 'Rustamji Institute Of Technology (RJIT)',
    duration: 'Academic Qualification',
    focus: 'Technical automotive engineering education.',
    source: 'LinkedIn Profile',
  },
];

export const AUTOMOTIVE_BRANDS = [
  {
    name: 'Mahindra & Mahindra',
    roleContext: '15+ Years • DGM Sales & After-Sales, HO Mumbai',
    scope: 'Passenger & SUV leadership, dealer network & national after-sales',
  },
  {
    name: 'Toyota',
    roleContext: 'Oman & Iraq • Service Operations & Dealer Principal',
    scope: 'High-volume service operations (~350 units/day) & dealership leadership',
  },
  {
    name: 'Lexus',
    roleContext: 'Oman • Branch Incharge, Al Mawaleah',
    scope: 'Luxury after-sales operations & highest NPS benchmark in Oman',
  },
  {
    name: 'Maruti Suzuki',
    roleContext: 'Eastern India • Dealership Operations (Premsons Motor)',
    scope: '16 service workshops & 6 major bodyshops under P&L leadership',
  },
  {
    name: 'Fiat India',
    roleContext: 'East India • Regional Customer Care Manager',
    scope: 'Palio launch, dealer revamping & authorized service network expansion',
  },
  {
    name: 'Daewoo Motors',
    roleContext: 'North & East India • Senior Engineer – Customer Care',
    scope: 'Vehicle road trials, fault diagnosis & authorized service center setup',
  },
];

export const INSIGHTS_ARTICLES: InsightArticle[] = [
  {
    id: 'tat-compression',
    title: 'Compressing Bodyshop Turnaround Time Without Compromising Repair Quality',
    category: 'Bodyshop Management',
    readTime: '4 min read',
    publishedLabel: 'Consulting Practice Brief',
    excerpt:
      'Why turnaround time is won or lost before a vehicle ever enters the repair bay — across parts readiness, daily job boards, and surveyor follow-up.',
    keyTakeaways: [
      'Separate estimation & parts ordering from bay occupancy so bays never sit idle waiting for approvals.',
      'Track technician productivity via actual vs. standard hours alongside first-time-right rates.',
      'Hold daily job-board huddles with clear stage ownership from intake to delivery walk-around.',
    ],
    body: [
      'Every day a collision-damaged vehicle sits idle represents lost bay capacity, a frustrated customer, and higher rental exposure for the insurer. In high-volume bodyshops, bottlenecks rarely stem from technician speed alone — they originate in fragmented handoffs between intake, estimating, parts procurement, and surveyor approvals.',
      'A disciplined turnaround framework starts with bay scheduling matched to technician skill mix, early parts availability confirmation before disassembly or repair scheduling, and daily tracking of pending insurance approvals.',
      'When workshops pair visible job-board governance with realistic, reviewed delivery commitments, cycle times compress predictably while comeback and rework rates fall.',
    ],
  },
  {
    id: 'insurer-approvals',
    title: 'Building Insurer & Surveyor Confidence From First Estimate to Final Settlement',
    category: 'Insurance Claim Management',
    readTime: '5 min read',
    publishedLabel: 'Consulting Practice Brief',
    excerpt:
      'Clean claim files, manufacturer-justified repair methods, and disciplined supplement evidence eliminate approval delays and release workshop cash flow faster.',
    keyTakeaways: [
      'Submit itemised estimates that map one-to-one with arrival photography and damage notes.',
      'Justify repair-versus-replace decisions against OEM procedures rather than vague line items.',
      'Raise supplements promptly with fresh photographic evidence to prevent mid-repair stalls.',
    ],
    body: [
      'Friction between bodyshops and insurance surveyors almost always traces back to incomplete initial documentation. Missing photographs, vague line items, and late mid-repair supplements invite price disputes and stall cash flow.',
      'By standardising a six-step claim coordination discipline — Claim Intake, Arrival Inspection, Itemised Estimate, Proactive Approval Follow-up, Scope-Accurate Repair & Invoicing, and Settlement Closure — workshops build lasting credibility with surveyors.',
      'The result is faster approval turnaround, fewer disputed deductions, and healthier working capital across the collision repair business.',
    ],
  },
  {
    id: 'fleet-aftersales',
    title: 'Structuring High-Retention Fleet After-Sales Contracts for Institutional Accounts',
    category: 'After-Sales Business Development',
    readTime: '4 min read',
    publishedLabel: 'Consulting Practice Brief',
    excerpt:
      'Lessons from serving government ministries, oil & gas, mining, banking, and leasing fleets through tailored AMC and onsite support models.',
    keyTakeaways: [
      'Segment institutional clients by uptime sensitivity — from oilfield and mining fleets to banking and hospitality.',
      'Offer tiered Annual Maintenance Contracts (AMC), Comprehensive Maintenance Contracts, and high-mileage packages.',
      'Assign dedicated service marketing accountability to protect retention and multi-year renewals.',
    ],
    body: [
      'Institutional and fleet buyers evaluate after-sales partners on uptime predictability and total cost of ownership rather than single-visit discounts. Serving divergent sectors — including government ministries, petroleum, mining, banking, and leasing — requires structured service marketing.',
      'Workshops and dealer groups can capture stable, recurring service volume by packaging Annual Maintenance Contracts, Comprehensive Maintenance Contracts, and dedicated onsite support for high-mileage fleets.',
      'Paired with transparent KPI reporting and priority bay allocation, fleet after-sales becomes a resilient, high-margin pillar of dealership profitability.',
    ],
  },
];
