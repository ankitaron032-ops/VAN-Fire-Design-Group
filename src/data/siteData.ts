export type PageRoute =
  | '/'
  | '/about'
  | '/services'
  | '/industries'
  | '/careers'
  | '/contact';

export interface PageMeta {
  route: PageRoute;
  label: string;
  title: string;
  description: string;
}

export const SITE_IMAGES = {
  heroFacility: '/src/assets/images/hero_industrial_facility_1796074495458.jpg',
  approachMechanical: '/src/assets/images/approach_sprinkler_engineering_1796074497256.jpg',
  industryWarehouse: '/src/assets/images/industry_warehouse_logistics_1796074497072.jpg',
  industryDataCenter: '/src/assets/images/industry_data_center_1796074496960.jpg',
  industryManufacturing: '/src/assets/images/industry_manufacturing_ev_1796074497939.jpg',
  technicalBim: '/src/assets/images/technical_bim_coordination_1796074497979.jpg',
} as const;

export const PAGE_ROUTES: PageMeta[] = [
  {
    route: '/',
    label: 'Home',
    title: 'VAN Fire Design Group | Fire Protection Design USA & Canada',
    description:
      'VAN Fire Design Group provides fire protection design, sprinkler system layouts, hydraulic calculations, fire pump design, BIM coordination, and technical design services across the United States and Canada.',
  },
  {
    route: '/about',
    label: 'About',
    title: 'About Us | VAN Fire Design Group',
    description:
      'Learn about VAN Fire Design Group—our mission, vision, core values, and founder-led commitment to thoughtful, construction-focused fire protection design across North America.',
  },
  {
    route: '/services',
    label: 'Services',
    title: 'Fire Protection Design Services | VAN Fire Design Group',
    description:
      'Comprehensive fire sprinkler system design, hydraulic calculations, fire pump systems, standpipe systems, underground fire protection, BIM coordination, shop drawings, and consulting.',
  },
  {
    route: '/industries',
    label: 'Industries',
    title: 'Industries We Serve | VAN Fire Design Group',
    description:
      'Fire protection design capabilities for industrial manufacturing, warehousing and logistics, data centers, EV battery facilities, commercial, healthcare, residential, and institutional buildings.',
  },
  {
    route: '/careers',
    label: 'Careers',
    title: 'Careers | Build With VAN Fire Design Group',
    description:
      'Join VAN Fire Design Group. Explore career development pathways, our engineering culture, and submit your resume for fire protection design and BIM roles.',
  },
  {
    route: '/contact',
    label: 'Contact',
    title: 'Request a Quote & Contact | VAN Fire Design Group',
    description:
      'Request a fire protection design quote or start a technical conversation with VAN Fire Design Group for projects across the United States and Canada.',
  },
];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
  standardsFocus: string;
  iconKey:
    | 'sprinkler'
    | 'hydraulic'
    | 'pump'
    | 'standpipe'
    | 'underground'
    | 'bim'
    | 'shop'
    | 'asbuilt'
    | 'review';
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'fire-sprinkler-design',
    number: '01',
    title: 'Fire Sprinkler System Design',
    shortTitle: 'Sprinkler Design',
    shortDescription:
      'Wet, dry, pre-action, deluge, and ESFR sprinkler layouts coordinated with structural, architectural, and MEP requirements.',
    fullDescription:
      'Design of automatic sprinkler systems for commercial, industrial, institutional, and residential facilities in accordance with project requirements and applicable codes and standards. Our layouts account for hazard classification, ceiling geometry, structural obstructions, and real-world installation sequencing.',
    deliverables: [
      'Wet, dry, pre-action, and deluge system layouts',
      'Storage & ESFR ceiling/in-rack sprinkler configurations',
      'Obstruction analysis & structural steel coordination',
      'Riser zone arrangement, valve trim, and seismic bracing notes',
    ],
    standardsFocus: 'NFPA 13 / NFPA 13R / NFPA 13D / Local Building & Fire Codes',
    iconKey: 'sprinkler',
  },
  {
    id: 'hydraulic-calculations',
    number: '02',
    title: 'Hydraulic Calculations',
    shortTitle: 'Hydraulic Calculations',
    shortDescription:
      'Detailed hydraulic modeling to verify system demand, optimize pipe sizing, and evaluate available water supply performance.',
    fullDescription:
      'Hydraulic calculations to evaluate sprinkler system demand, pipe sizing, water supply adequacy, and system performance. We analyze worst-case remote areas, grid and tree balancing, elevation losses, and safety margins so systems perform reliably without unnecessary pipe upsizing.',
    deliverables: [
      'Remote area demand modeling for tree, loop, and gridded systems',
      'Water supply curve analysis & residual pressure evaluation',
      'Pipe sizing optimization to balance cost and hydraulic margin',
      'Clear, audit-ready calculation packages for authority review',
    ],
    standardsFocus: 'Hydraulic Modeling / Water Flow Test Evaluation / Demand Verification',
    iconKey: 'hydraulic',
  },
  {
    id: 'fire-pump-systems',
    number: '03',
    title: 'Fire Pump Systems',
    shortTitle: 'Fire Pump Systems',
    shortDescription:
      'Pump selection coordination, churn-to-overload demand analysis, pump room layouts, and suction/discharge piping assemblies.',
    fullDescription:
      'Fire pump system design support, including pump selection coordination, system demand analysis, equipment layouts, and associated fire protection piping. We coordinate pump room clearances, jockey pump arrangements, test headers, relief valves, and electrical/controller spatial needs.',
    deliverables: [
      'Electric & diesel fire pump sizing and curve matching',
      'Pump room equipment layouts & service clearance coordination',
      'Suction, discharge, bypass, and test header piping details',
      'Water storage tank interface & break tank coordination',
    ],
    standardsFocus: 'NFPA 20 / Pump Curve Coordination / Equipment Clearances',
    iconKey: 'pump',
  },
  {
    id: 'standpipe-systems',
    number: '04',
    title: 'Standpipe Systems',
    shortTitle: 'Standpipe Systems',
    shortDescription:
      'Class I, II, and III standpipe routing, hose valve placement, pressure-regulating coordination, and vertical riser schematics.',
    fullDescription:
      'Standpipe system design for buildings requiring fire department hose connection infrastructure and vertical fire protection piping. Designs integrate stairwell clearances, pressure zone management, roof manifold access, and interconnection requirements for multi-story and large-footprint structures.',
    deliverables: [
      'Class I, II, and III standpipe riser & zone diagrams',
      'Stairwell hose valve elevation & clearance coordination',
      'Pressure-reducing valve (PRV) zoning and hydraulic checks',
      'Combined sprinkler/standpipe riser configurations',
    ],
    standardsFocus: 'NFPA 14 / High-Rise & Large-Footprint Life Safety Access',
    iconKey: 'standpipe',
  },
  {
    id: 'underground-fire-protection',
    number: '05',
    title: 'Underground Fire Protection',
    shortTitle: 'Underground Fire Protection',
    shortDescription:
      'Coordinated site fire main routing, FDC placement, private hydrants, thrust blocking, and lead-in building connections.',
    fullDescription:
      'Design coordination and documentation for underground fire service piping, fire department connections, hydrants, fire pumps, and building connections. We align civil site plans with structural foundations and mechanical room entry points to prevent costly field re-routing.',
    deliverables: [
      'Private fire main loops, sectional valves, and post indicator valves',
      'Private hydrant & Fire Department Connection (FDC) coordination',
      'Thrust block, restrained joint, and depth-of-cover documentation',
      'Lead-in riser penetration and backflow preventer coordination',
    ],
    standardsFocus: 'NFPA 24 / Civil-to-MEP Site Interface Coordination',
    iconKey: 'underground',
  },
  {
    id: 'bim-3d-coordination',
    number: '06',
    title: 'BIM & 3D Coordination',
    shortTitle: 'BIM Coordination',
    shortDescription:
      'Constructible 3D Revit modeling and Navisworks clash detection across structural, architectural, and MEP disciplines.',
    fullDescription:
      '3D modeling and coordination of fire protection systems to support constructability, clash detection, and coordination with other building systems. Our models respect hanger spacing, valve accessibility, ceiling soffits, and field installation sequences prior to fabrication.',
    deliverables: [
      'LOD 300–400 Revit fire protection system modeling',
      'Navisworks federated clash detection & resolution tracking',
      'Multi-trade MEP corridor & mechanical room spatial coordination',
      'Coordination sign-off views and fabrication-ready model geometry',
    ],
    standardsFocus: 'Revit / Navisworks / Multi-Discipline MEP Coordination',
    iconKey: 'bim',
  },
  {
    id: 'shop-drawings',
    number: '07',
    title: 'Shop Drawings',
    shortTitle: 'Shop Drawings',
    shortDescription:
      'Detailed installation and fabrication-ready shop drawings with cut-lengths, hanger schedules, and material takeoffs.',
    fullDescription:
      'Detailed fire protection shop drawings supporting installation, coordination, fabrication, and construction. Produced with clear elevation tags, fitting callouts, hanger locations, and material listings so field crews can install with confidence and fewer RFIs.',
    deliverables: [
      'Complete floor plans, sections, and enlarged riser details',
      'Pipe cut-lengths, grooved/threaded fitting callouts, and spool sheets',
      'Hanger, sway brace, and seismic restraint schedules',
      'Bill of materials and submittal-ready drawing packages',
    ],
    standardsFocus: 'AutoCAD / HydraCAD / SprinkCAD / Fabrication Deliverables',
    iconKey: 'shop',
  },
  {
    id: 'as-built-documentation',
    number: '08',
    title: 'As-Built Documentation',
    shortTitle: 'As-Built Documentation',
    shortDescription:
      'Accurate closeout record drawings capturing field modifications, valve tagging, and updated hydraulic reference data.',
    fullDescription:
      'Documentation of installed fire protection systems reflecting field changes and project requirements. We translate redline markups, RFI revisions, and site adjustments into clean record drawings and updated BIM models for building owners and facility teams.',
    deliverables: [
      'Field redline incorporation into CAD and Revit record sets',
      'Updated riser diagrams, valve charts, and zone boundaries',
      'Revised hydraulic data summaries reflecting field changes',
      'Owner closeout & O&M documentation packages',
    ],
    standardsFocus: 'Record Drawings / Closeout Handover / Facility Maintenance Clarity',
    iconKey: 'asbuilt',
  },
  {
    id: 'design-review-consulting',
    number: '09',
    title: 'Design Review & Technical Consulting',
    shortTitle: 'Design Review & Consulting',
    shortDescription:
      'Independent constructability reviews, bid-phase technical assessments, and multi-trade coordination support.',
    fullDescription:
      'Technical reviews, coordination support, design assessments, constructability reviews, and fire protection design consulting. We assist contractors, engineering firms, and developers in identifying coordination gaps, clarifying specifications, and planning practical system strategies early.',
    deliverables: [
      'Pre-construction constructability & scope gap reviews',
      'Bid-phase technical assessments and system layout audits',
      'Value-engineering layout alternatives & routing optimization',
      'Coordination advisory across architectural and MEP packages',
    ],
    standardsFocus: 'Constructability / Technical Advisory / Pre-Construction Readiness',
    iconKey: 'review',
  },
];

export interface IndustryItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  considerations: string[];
  image?: string;
  imageAlt: string;
}

export const INDUSTRIES_DATA: IndustryItem[] = [
  {
    id: 'industrial-manufacturing',
    title: 'Industrial & Manufacturing',
    subtitle: 'Production Plants & Process Environments',
    description:
      'Fire protection design for production facilities, manufacturing plants, process buildings, and industrial operations where equipment density, overhead cranes, and specialized hazards require careful coordination.',
    considerations: [
      'High-hazard & specialized occupancy classification review',
      'Overhead crane, conveyor, and process ductwork clearance routing',
      'Exposed structural steel framing and seismic bracing layouts',
    ],
    image: SITE_IMAGES.heroFacility,
    imageAlt: 'Modern industrial manufacturing facility with exposed steel trusses and red overhead fire sprinkler piping',
  },
  {
    id: 'warehousing-logistics',
    title: 'Warehousing & Logistics',
    subtitle: 'High-Bay Distribution & Automated Storage',
    description:
      'Fire protection design considerations for large storage areas, distribution facilities, logistics centers, and high-bay warehouses built around commodity classifications and rack geometry.',
    considerations: [
      'ESFR ceiling systems and in-rack sprinkler interface planning',
      'High-piled storage commodity & aisle width coordination',
      'Long-run main gridding and fire pump demand balancing',
    ],
    image: SITE_IMAGES.industryWarehouse,
    imageAlt: 'Expansive high-bay logistics warehouse with storage racking and overhead fire sprinkler mains',
  },
  {
    id: 'data-centers',
    title: 'Data Centers',
    subtitle: 'Mission-Critical Infrastructure & Server Halls',
    description:
      'Fire protection design coordination for mission-critical facilities with complex infrastructure, hot/cold aisle containment, dense overhead busways, and strict uptime protection needs.',
    considerations: [
      'Double-interlock pre-action piping & containment coordination',
      'Multi-layer ceiling plenum clash avoidance with cable trays',
      'Redundant water supply & dedicated pump room layouts',
    ],
    image: SITE_IMAGES.industryDataCenter,
    imageAlt: 'Mission-critical data center corridor with server cabinets and overhead red fire protection piping',
  },
  {
    id: 'ev-battery-manufacturing',
    title: 'EV & Battery Manufacturing',
    subtitle: 'Electrification & Advanced Assembly Facilities',
    description:
      'Fire protection design support for electric vehicle manufacturing, battery production, and advanced manufacturing facilities requiring disciplined hazard segregation and multi-trade BIM integration.',
    considerations: [
      'Specialized hazard zoning and high-demand water supply planning',
      'Cleanroom and dry-room ceiling penetration coordination',
      'Integration with complex automated assembly tooling footprints',
    ],
    image: SITE_IMAGES.industryManufacturing,
    imageAlt: 'Clean advanced EV assembly and manufacturing facility with overhead fire protection grid',
  },
  {
    id: 'commercial',
    title: 'Commercial Buildings',
    subtitle: 'Offices, Retail & Mixed-Use Developments',
    description:
      'Office buildings, retail spaces, mixed-use developments, and commercial facilities where architectural ceiling aesthetics and tenant flexibility matter alongside life-safety reliability.',
    considerations: [
      'Concealed and architecturally aligned sprinkler head layouts',
      'Core-and-shell risers built for future tenant fit-outs',
      'Atrium, parking garage dry-system, and retail space coordination',
    ],
    image: SITE_IMAGES.approachMechanical,
    imageAlt: 'Commercial mechanical room with precision red fire protection risers and control valves',
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    subtitle: 'Hospitals, Clinics & Medical Facilities',
    description:
      'Healthcare environments requiring carefully coordinated fire protection design across densely packed ceiling plenums, smoke compartments, and critical patient care spaces.',
    considerations: [
      'Tight ceiling plenum BIM coordination with medical gas & HVAC',
      'Zone valve & compartmentation alignment across clinical floors',
      'Institutional-grade tamper-resistant and specialty head selection',
    ],
    image: SITE_IMAGES.technicalBim,
    imageAlt: '3D BIM MEP coordination rendering showing fire protection piping routed cleanly around HVAC ductwork',
  },
  {
    id: 'residential-multifamily',
    title: 'Multi-Family Residential',
    subtitle: 'Apartments, Condominiums & Mid-to-High Rise',
    description:
      'Fire protection systems for multi-family housing, residential buildings, and apartment developments balancing concealed routing, acoustic/structural framing, and repeatable floor efficiency.',
    considerations: [
      'Concealed residential & quick-response pendent/sidewall layouts',
      'Wood-frame, light-gauge, and cast-in-place structural routing',
      'Combined standpipe and residential sprinkler riser strategies',
    ],
    imageAlt: 'Architectural residential fire protection schematic design',
  },
  {
    id: 'institutional-educational',
    title: 'Institutional & Educational',
    subtitle: 'Campuses, Civic & Public Facilities',
    description:
      'Educational facilities, public buildings, and institutional environments designed for durable long-term operation, clear maintenance access, and strict code accountability.',
    considerations: [
      'Long-life-cycle piping, accessible valve rooms, and clear tagging',
      'Auditoriums, gymnasiums, laboratories, and campus central plants',
      'Rigorous submittal documentation for public authority review',
    ],
    imageAlt: 'Institutional building fire protection system engineering',
  },
];

export const DESIGN_PHILOSOPHY = [
  {
    number: '01',
    title: 'SAFETY FIRST',
    description:
      'The protection of people and property drives every design decision.',
  },
  {
    number: '02',
    title: 'DESIGN WITH PURPOSE',
    description:
      'Every system should be engineered with intent, clarity, and practical functionality.',
  },
  {
    number: '03',
    title: 'BUILT FOR COORDINATION',
    description:
      'Design solutions should work alongside architectural, structural, and mechanical systems.',
  },
  {
    number: '04',
    title: 'QUALITY WITHOUT COMPROMISE',
    description:
      'Accuracy, accountability, and attention to detail are fundamental to our work.',
  },
];

export const WHY_VAN_PILLARS = [
  {
    title: 'Construction-aware design',
    description:
      'Drawings and models created with field sequence, hanger access, and real installation tolerances in mind.',
  },
  {
    title: 'Responsive communication',
    description:
      'Direct, timely collaboration with project managers, estimators, superintendents, and consulting engineers.',
  },
  {
    title: 'Technical accuracy',
    description:
      'Disciplined internal checking of pipe sizing, hydraulic nodes, elevations, and fitting schedules.',
  },
  {
    title: 'BIM-driven coordination',
    description:
      'Proactive clash resolution in 3D before pipe is fabricated or shipped to the job site.',
  },
  {
    title: 'Practical solutions',
    description:
      'Clean piping routes and balanced grids that respect budgets without sacrificing safety margins.',
  },
  {
    title: 'Commitment to quality',
    description:
      'Consistent CAD and Revit drafting standards that make review, approval, and field execution straightforward.',
  },
  {
    title: 'North American design standards',
    description:
      'Structured familiarity with NFPA standards and the distinct regional code frameworks of the US and Canada.',
  },
  {
    title: 'Collaborative project delivery',
    description:
      'Built to act as a seamless extension of contractors, MEP teams, and project stakeholders.',
  },
];

export const CORE_VALUES = [
  {
    code: '01',
    title: 'SAFETY',
    description: 'People are at the center of everything we design.',
  },
  {
    code: '02',
    title: 'INTEGRITY',
    description: 'We do what is right, even when no one is watching.',
  },
  {
    code: '03',
    title: 'EXCELLENCE',
    description: 'We pursue quality in every drawing, calculation, and decision.',
  },
  {
    code: '04',
    title: 'ACCOUNTABILITY',
    description: 'We take ownership of our commitments.',
  },
  {
    code: '05',
    title: 'COLLABORATION',
    description: 'We work better when we work together.',
  },
  {
    code: '06',
    title: 'GROWTH',
    description: 'We invest in knowledge, development, and people.',
  },
];

export const CAREERS_OPPORTUNITIES = [
  'Contribute directly to company drafting and design standards',
  'Help shape engineering and BIM coordination workflows',
  'Participate in building a collaborative, high-trust company culture',
  'Gain technical exposure to diverse projects in the United States and Canada',
  'Develop deep expertise in hydraulic calculation and complex facility protection',
  'Learn North American codes, standards, and field-first design practices',
  'Work with modern CAD, hydraulic modeling, and 3D BIM coordination tools',
  'Take on meaningful responsibility as the organization scales',
  'Grow into future project and department leadership opportunities',
];

export const CULTURE_PILLARS = [
  {
    title: 'Learn continuously',
    description: 'Stay curious about codes, construction methods, and modern BIM technology.',
  },
  {
    title: 'Take ownership',
    description: 'Stand behind every line, calculation, and commitment you make to the team.',
  },
  {
    title: 'Work collaboratively',
    description: 'Solve tough spatial and engineering challenges alongside peers and clients.',
  },
  {
    title: 'Communicate openly',
    description: 'Share questions early, give constructive feedback, and keep projects moving clearly.',
  },
  {
    title: 'Deliver quality',
    description: 'Take pride in accurate, legible, field-ready deliverables every single time.',
  },
  {
    title: 'Grow together',
    description: 'Support each other’s technical development as we build VAN from its foundation.',
  },
];

export const CAREER_PATHWAY = [
  {
    step: '01',
    role: 'Junior Fire Protection Designer',
    focus: 'Core CAD/Revit drafting, standard layouts, and code fundamentals.',
  },
  {
    step: '02',
    role: 'Fire Protection Designer',
    focus: 'Independent system layouts, hydraulic calculations, and shop drawings.',
  },
  {
    step: '03',
    role: 'Senior Designer',
    focus: 'Complex industrial/high-bay systems, fire pumps, and multi-trade BIM lead.',
  },
  {
    step: '04',
    role: 'Project Lead',
    focus: 'Client coordination, schedule ownership, and QA/QC technical review.',
  },
  {
    step: '05',
    role: 'Design Manager',
    focus: 'Team mentorship, workflow standards, and multi-project delivery oversight.',
  },
  {
    step: '06',
    role: 'Department Leadership',
    focus: 'Strategic technical direction, regional practice growth, and talent development.',
  },
];

export const PROJECT_TYPES = [
  'New Construction',
  'Renovation',
  'Tenant Improvement',
  'Industrial',
  'Warehouse',
  'Commercial',
  'Data Center',
  'Manufacturing',
  'Other',
];

export const QUOTE_SERVICES_OPTIONS = [
  'Sprinkler Design',
  'Hydraulic Calculations',
  'Fire Pump',
  'Standpipe',
  'Underground Fire Protection',
  'BIM Coordination',
  'Shop Drawings',
  'Design Review',
  'As-Built Drawings',
  'Other',
];

export const INDUSTRY_OPTIONS = [
  'Industrial & Manufacturing',
  'Warehousing & Logistics',
  'Data Centers',
  'EV & Battery Manufacturing',
  'Commercial',
  'Healthcare',
  'Residential & Multi-Family',
  'Institutional',
  'Other',
];
