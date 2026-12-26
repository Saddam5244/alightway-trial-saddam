import heroPlotsImg from '../assets/hero-plots.jpg';
import galleryGateImg from '../assets/gallery-gate.jpg';
import galleryRoadsImg from '../assets/gallery-roads.jpg';
import galleryParkImg from '../assets/gallery-park.jpg';

export const PROJECT_INFO = {
  developerName: 'AWADH INFRA',
  projectName: 'AWADH ENCLAVE',
  tagline: 'Aliganj Greens',
  locationShort: 'Aliganj, Lucknow',
  address: 'Near Purania–Kapoorthala Link Road, Sector J, Aliganj, Lucknow – 226024',
  priceFrom: '₹36.5 Lakhs*',
  ratePerSqFt: '₹3,650 / sq.ft.',
  phoneDisplay: '+91 98390 12450',
  phoneHref: 'tel:+919839012450',
  email: 'sales@awadhenclave-lucknow.example',
  reraPlaceholder: 'UPRERA-DEMO-LKO-2026-0148 (Placeholder)',
};

export const HERO_STATS = [
  { value: '128', label: 'Total Plots' },
  { value: '12+', label: 'Lifestyle Amenities' },
  { value: 'Ring Road', label: '3 Mins Access' },
  { value: '8.5 Acres', label: 'Gated Layout' },
];

export const HIGHLIGHTS = [
  {
    id: 'roads',
    title: '40 ft & 30 ft Wide Roads',
    description:
      'Blacktop internal avenues with concrete kerbs, street illumination, and tree-lined footpaths.',
  },
  {
    id: 'security',
    title: '24×7 Gated Security',
    description:
      'Stone-clad entrance archway, automated boom barrier, perimeter compound wall, and CCTV monitoring.',
  },
  {
    id: 'utilities',
    title: 'Underground Utilities',
    description:
      'Concealed power cabling, covered stormwater drains, and dedicated domestic water supply lines.',
  },
  {
    id: 'park',
    title: 'Central Landscaped Park',
    description:
      'Interlocking brick jogging track, shaded pergola seating, manicured greens, and kids’ play area.',
  },
  {
    id: 'demarcation',
    title: 'Ready-to-Build Plots',
    description:
      'Levelled residential plots with numbered boundary pillars, ready for immediate villa construction.',
  },
  {
    id: 'finance',
    title: 'Clear Freehold Title',
    description:
      'Transparent documentation with indicative home/plot loan support from leading banks.',
  },
];

export const PLOT_CONFIGS = [
  {
    size: '1,000 sq.ft.',
    dimensions: '25 × 40 ft',
    roadWidth: '30 ft Road',
    price: '₹36.50 Lakhs*',
    budgetValue: '₹35 Lakhs – ₹45 Lakhs',
    status: 'Limited Units',
  },
  {
    size: '1,250 sq.ft.',
    dimensions: '25 × 50 ft',
    roadWidth: '30 ft / 40 ft Road',
    price: '₹45.62 Lakhs*',
    budgetValue: '₹45 Lakhs – ₹60 Lakhs',
    status: 'Available',
  },
  {
    size: '1,500 sq.ft.',
    dimensions: '30 × 50 ft',
    roadWidth: '40 ft Main Road',
    price: '₹54.75 Lakhs*',
    budgetValue: '₹45 Lakhs – ₹60 Lakhs',
    status: 'Available',
  },
  {
    size: '2,000 sq.ft.',
    dimensions: '40 × 50 ft',
    roadWidth: 'Corner / Park Facing',
    price: '₹73.00 Lakhs*',
    budgetValue: '₹60 Lakhs – ₹80 Lakhs',
    status: 'Few Left',
  },
];

export const LOCATION_LANDMARKS = [
  { name: 'Purania Crossing & Ring Road', time: '3 Mins', distance: '1.2 km', category: 'Transit' },
  { name: 'Kapoorthala Crossing', time: '4 Mins', distance: '1.6 km', category: 'Commercial' },
  { name: 'CMS Aliganj Campus I', time: '4 Mins', distance: '1.5 km', category: 'Education' },
  { name: 'Sitapur Road (NH-24)', time: '5 Mins', distance: '2.1 km', category: 'Highway' },
  { name: 'Tedhi Pulia & Vikas Nagar', time: '6 Mins', distance: '2.4 km', category: 'Neighbourhood' },
  { name: 'Vivekananda Polyclinic & Hospital', time: '7 Mins', distance: '2.8 km', category: 'Healthcare' },
  { name: 'Hazratganj City Centre', time: '15 Mins', distance: '6.5 km', category: 'CBD' },
  { name: 'Charbagh Railway Station', time: '22 Mins', distance: '9.2 km', category: 'Rail Hub' },
];

export const GALLERY_ITEMS = [
  {
    id: 'aerial',
    src: heroPlotsImg,
    alt: 'Aerial view of Awadh Enclave residential plotted township in Aliganj, Lucknow',
    title: 'Township Master View',
    subtitle: '8.5-acre gated residential layout with green central park',
    tag: 'Site Overview',
  },
  {
    id: 'gate',
    src: galleryGateImg,
    alt: 'Modern stone-clad gated entrance arch with security cabin and boom barrier',
    title: 'Grand Entrance Arch',
    subtitle: '24×7 manned security cabin & automated boom barrier',
    tag: 'Security',
  },
  {
    id: 'roads',
    src: galleryRoadsImg,
    alt: '40-foot wide blacktop internal road with LED street lights and plot boundary pillars',
    title: '40 ft Internal Blacktop Road',
    subtitle: 'Demarcated plots, concrete kerbs & LED street lighting',
    tag: 'Infrastructure',
  },
  {
    id: 'park',
    src: galleryParkImg,
    alt: 'Landscaped neighbourhood park with brick jogging track and kids play zone',
    title: 'Central Landscaped Park',
    subtitle: 'Interlocking jogging track, pergola seating & children’s play area',
    tag: 'Lifestyle',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What plot sizes are available at Awadh Enclave, Aliganj?',
    answer:
      'We offer standard freehold residential plot dimensions of 1,000 sq.ft. (25×40), 1,250 sq.ft. (25×50), 1,500 sq.ft. (30×50), and 2,000 sq.ft. (40×50). Select corner and park-facing plots are also available.',
  },
  {
    question: 'What is the starting price and are there PLC charges?',
    answer:
      'Plots start at ₹36.50 Lakhs* (₹3,650 per sq.ft. base price). Preferential Location Charges (PLC) of 5%–10% apply to 40-ft main road facing, corner, and central park-facing plots. Stamp duty and registration are as per Uttar Pradesh government norms.',
  },
  {
    question: 'Is bank loan financing available for these residential plots?',
    answer:
      'Yes, plot purchase and plot-plus-construction loans (up to 75%–80% of agreement value, subject to individual eligibility) are facilitated through leading public and private sector banks.',
  },
  {
    question: 'How soon can I get possession and start building my house?',
    answer:
      'Internal blacktop roads, plot demarcation pillars, drainage, and boundary walls are developed. Immediate possession and registry are available upon full booking payment so you can begin construction as per your schedule.',
  },
  {
    question: 'How is connectivity from the site to key parts of Lucknow?',
    answer:
      'The project sits just off the Purania–Kapoorthala corridor in Aliganj—3 minutes from Ring Road, 4 minutes from Kapoorthala Crossing and CMS Aliganj, and roughly 15 minutes from Hazratganj.',
  },
  {
    question: 'How do I schedule a guided site visit?',
    answer:
      'Submit your name, 10-digit mobile number, and budget in the enquiry form below. Our site relationship manager calls back within 30 minutes to arrange a weekday or weekend site tour.',
  },
];

export const BUDGET_OPTIONS = [
  '₹35 Lakhs – ₹45 Lakhs',
  '₹45 Lakhs – ₹60 Lakhs',
  '₹60 Lakhs – ₹80 Lakhs',
  '₹80 Lakhs+',
];
