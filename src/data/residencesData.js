export const PROJECT_METRICS = [
  { id: '01', value: 28, suffix: '', label: 'Sovereign Residences', detail: 'Low-density international architectural enclave' },
  { id: '02', value: 7400, suffix: 'm²', label: 'Botanical Terraces', detail: 'Native Margalla flora, olive courts & water rills' },
  { id: '03', value: 48, suffix: 'm', label: 'Infinity Horizon Lagoon', detail: 'Temperature-controlled zero-edge reflection basin' },
  { id: '04', value: 320, suffix: '+', label: 'Days of Golden Light', detail: 'Elevated microclimate overlooking the Margalla Ridge' },
];

export const STORY_CHAPTERS = [
  {
    id: '01',
    tag: 'ARCHITECTURAL VISION',
    title: 'Sculpted by Natural Light & Honed Limestone',
    subtitle: 'SMK International Design Studio × Global Partners',
    description:
      'Conceived as horizontal strata of warm Balochistan travertine and honed limestone floating above terraced botanical gardens. Cantilevered overhangs calibrate the solar angle—inviting winter warmth deep into the grand salons while shading the summer zenith.',
    specs: ['Honed Travertine Facades', '3.4m Floor-to-Ceiling Minimalist Glazing', 'Acoustic Thermal Breaks'],
    cameraTarget: { pos: [9.5, 4.2, 11.5], lookAt: [0, 1.2, 0] },
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: '02',
    tag: 'INDOOR — OUTDOOR FLUIDITY',
    title: 'Seamless Horizon Terraces & Private Plunge Pools',
    subtitle: 'Uninterrupted Margalla & Skyline Panorama',
    description:
      'Motorized recessed glass walls vanish completely into limestone pockets, merging 180-square-meter interior salons with cantilevered teak sundecks, outdoor architectural kitchens, and private heated infinity plunge pools.',
    specs: ['Flush Zero-Threshold Flooring', 'Private Heated Plunge Pools', 'Automated Bioclimatic Pergolas'],
    cameraTarget: { pos: [-8.5, 3.6, 10.2], lookAt: [-0.8, 1.0, 0.5] },
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: '03',
    tag: 'HOLISTIC SANCTUARY',
    title: 'Subterranean Hammam, Wellness & Private Cigar Lounge',
    subtitle: 'Five-Star Private Members Amenities',
    description:
      'Beneath the central reflection lagoon lies a 1,200 m² subterranean wellness club carved from raw stone—housing an indoor hydrotherapy thermal circuit, cedar sauna, Reformer Pilates studio, and climate-controlled private dining salons.',
    specs: ['24/7 White-Glove Concierge', 'Private Executive Majlis & Lounge', 'Biometric Underground Garages'],
    cameraTarget: { pos: [0.5, 7.8, 13.5], lookAt: [0, 0.8, 0] },
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
  },
];

export const MASTERPLAN_HOTSPOTS = [
  {
    id: '01',
    title: 'The Horizon Infinity Lagoon',
    category: 'AQUATIC SANCTUARY',
    coordinates: { x: 48, y: 64 },
    worldPos: [0, 0.4, 3.4],
    area: '480 m² Water Surface',
    elevation: '+610m Ridge Elevation',
    description:
      'A 48-meter zero-edge saltwater lagoon lined with dark volcanic basalt tiles that mirror the sky by day and glow with fiber-optic starlight at dusk.',
    highlights: ['Submerged Travertine Sun Loungers', 'Private Poolside Cabana Butler', 'Heated Year-Round to 28°C'],
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: '02',
    title: 'South Wing — Garden Villas',
    category: 'GROUND RESIDENCES',
    coordinates: { x: 29, y: 46 },
    worldPos: [-3.2, 1.1, 0.6],
    area: '240 – 310 m² + Private Gardens',
    elevation: '+614m Courtyard Level',
    description:
      'Double-height ground duplexes enveloped by private landscaped gardens, outdoor sunken fire-pits, and direct stone pathways to the wellness pavilion.',
    highlights: ['Up to 280 m² Private Lawn', 'Sunken Travertine Fire Lounge', 'Private Lower-Level Cinema Suite'],
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: '03',
    title: 'The Sovereign Sky Penthouses',
    category: 'CROWN COLLECTION',
    coordinates: { x: 54, y: 26 },
    worldPos: [0.4, 3.8, -0.5],
    area: '420 – 540 m² Total Living',
    elevation: '+628m Crown Level',
    description:
      'Crowning SMK Residence with 360-degree views across the Margalla Hills and emerald skyline. Features a private elevator lobby and rooftop solarium pool.',
    highlights: ['Rooftop Infinity Lap Pool', 'Bespoke German Culinary Atelier', 'Outdoor Cinema & Dining Pavilion'],
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: '04',
    title: 'Subterranean Thermal Spa & Club',
    category: 'WELLNESS & LONGEVITY',
    coordinates: { x: 71, y: 49 },
    worldPos: [3.5, 1.1, 0.8],
    area: '1,200 m² Private Club',
    elevation: '+606m Sanctuary Level',
    description:
      'Designed around peaceful silence and natural skylights filtering through the water above. Includes cryotherapy suites, hammam steam rooms, and private treatment sanctuaries.',
    highlights: ['Skylit Indoor Thermal Pool', 'Technogym Artis & Pilates Studio', 'Private Residents Executive Lounge'],
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: '05',
    title: 'Sovereign Botanical Courtyard',
    category: 'LANDSCAPE ARCHITECTURE',
    coordinates: { x: 38, y: 76 },
    worldPos: [-2.1, 0.3, 4.2],
    area: '7,400 m² Master Landscape',
    elevation: '+608m Promenade Level',
    description:
      'Fragrant jasmine, wild olive, Himalayan cedar, and sculptural cypress trees frame serene limestone walkways with circadian acoustic water rills.',
    highlights: ['Indigenous Sustainable Ecosystem', 'Chauffeur Drop-Off & Helipad Link', 'Circadian Twilight Pathway Lighting'],
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'G-01',
    title: 'Cantilevered Travertine Lounges',
    location: 'Penthouse West Terrace',
    caption: 'Honed natural limestone meets frameless floor-to-ceiling low-iron glass panes.',
    aspect: 'wide',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'G-02',
    title: 'The Monolithic Culinary Island',
    location: 'Main Salon · Residence 04',
    caption: 'Bespoke book-matched Taj Mahal quartzite with integrated Gaggenau 400 appliances.',
    aspect: 'tall',
    image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'G-03',
    title: 'Twilight Over the Infinity Basin',
    location: 'Central Sanctuary Lagoon',
    caption: 'Evening reflections where warm architectural uplighting meets the horizon.',
    aspect: 'wide',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'G-04',
    title: 'Master Bath Sanctuary',
    location: 'Primary Suite · East Wing',
    caption: 'Freestanding carved limestone soaking vessel overlooking private bamboo and olive courts.',
    aspect: 'tall',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'G-05',
    title: 'Double-Height Living Atrium',
    location: 'Garden Duplex Villa 02',
    caption: 'Filtered southern sunlight dancing across textured lime-wash walls and warm walnut.',
    aspect: 'wide',
    image: 'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1400&q=85',
  },
];

export const RESIDENCES = [
  {
    id: 'SMK-G01',
    name: 'Villa Alabaster — Garden Duplex',
    type: 'Garden Villa',
    level: 'Ground & Lower Sanctuary',
    bedrooms: 4,
    bathrooms: 4.5,
    interiorSqm: 265,
    terraceSqm: 195,
    totalSqm: 460,
    orientation: 'South-Southwest · Margalla & Olive Grove',
    price: '$1,850,000 · PKR 51.5 Cr',
    status: 'Available',
    features: ['11m Private Heated Pool', 'Sunken Fire-Pit Lounge', 'Private Cinema & Majlis Suite', 'Direct Spa Access'],
    blueprint: {
      rooms: [
        { label: 'Grand Salon & Dining', size: '78 m²', rect: [15, 20, 45, 42] },
        { label: 'Master Suite + Dressing', size: '54 m²', rect: [62, 20, 28, 42] },
        { label: 'Guest Suites II & III', size: '64 m²', rect: [15, 64, 45, 22] },
        { label: 'Cantilevered Pool Deck', size: '195 m²', rect: [62, 64, 28, 22] },
      ]
    },
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'SMK-G04',
    name: 'Villa Travertine — Corner Sanctuary',
    type: 'Garden Villa',
    level: 'Ground Floor Corner',
    bedrooms: 3,
    bathrooms: 3.5,
    interiorSqm: 215,
    terraceSqm: 165,
    totalSqm: 380,
    orientation: 'South · Botanical Lagoon View',
    price: '$1,480,000 · PKR 41.2 Cr',
    status: 'Available',
    features: ['Wrap-Around Botanical Garden', 'Outdoor Summer Kitchen', 'Private Double Garage', 'Lutron Homeworks'],
    blueprint: {
      rooms: [
        { label: 'Open Concept Living Salon', size: '68 m²', rect: [15, 22, 48, 40] },
        { label: 'Primary Corner Suite', size: '48 m²', rect: [65, 22, 25, 40] },
        { label: 'Suites II & III', size: '52 m²', rect: [15, 64, 38, 22] },
        { label: 'Private Garden & Plunge', size: '165 m²', rect: [55, 64, 35, 22] },
      ]
    },
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'SMK-P02',
    name: 'Residence Ziarat — Elevated Panorama',
    type: 'Panoramic Apartment',
    level: 'First Floor · South Wing',
    bedrooms: 3,
    bathrooms: 3.5,
    interiorSqm: 198,
    terraceSqm: 96,
    totalSqm: 294,
    orientation: 'South · Uninterrupted Horizon View',
    price: '$1,620,000 · PKR 45.0 Cr',
    status: 'Available',
    features: ['16m Glass Horizon Frontage', 'Terrace Hydro-Spa Jacuzzi', 'Gaggenau Culinary Wall', 'Private Lift Lobby'],
    blueprint: {
      rooms: [
        { label: 'Panoramic Horizon Salon', size: '72 m²', rect: [18, 20, 44, 44] },
        { label: 'Master Horizon Suite', size: '46 m²', rect: [64, 20, 24, 44] },
        { label: 'Panoramic Sky Terrace', size: '96 m²', rect: [18, 66, 70, 20] },
      ]
    },
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'SMK-P05',
    name: 'Residence Margalla — West Horizon',
    type: 'Panoramic Apartment',
    level: 'Second Floor · West Wing',
    bedrooms: 3,
    bathrooms: 3,
    interiorSqm: 186,
    terraceSqm: 88,
    totalSqm: 274,
    orientation: 'Southwest · Ridge Sunset View',
    price: '$1,540,000 · PKR 42.8 Cr',
    status: 'Reserved',
    features: ['Margalla Foothills Sunset View', 'Bioclimatic Louvered Terrace', 'Bespoke Poliform Wardrobes', '2 Underground Spaces'],
    blueprint: {
      rooms: [
        { label: 'Sunset Living & Kitchen', size: '66 m²', rect: [18, 20, 44, 44] },
        { label: 'Primary West Suite', size: '44 m²', rect: [64, 20, 24, 44] },
        { label: 'Cantilevered Sunset Deck', size: '88 m²', rect: [18, 66, 70, 20] },
      ]
    },
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'SMK-S01',
    name: 'The Sovereign — Duplex Sky Penthouse',
    type: 'Sky Penthouse',
    level: 'Levels 03 & 04 · Full Crown',
    bedrooms: 4,
    bathrooms: 5.5,
    interiorSqm: 310,
    terraceSqm: 230,
    totalSqm: 540,
    orientation: '360° Margalla Hills & Capital Skyline',
    price: '$3,450,000 · PKR 96.0 Cr',
    status: 'Available',
    features: ['Private Rooftop Infinity Pool', '360° Solarium & Pergola Kitchen', 'Direct Keyed-Elevator Arrival', 'Private 4-Car Collector Gallery'],
    blueprint: {
      rooms: [
        { label: 'Double-Wing Great Salon', size: '112 m²', rect: [14, 18, 46, 42] },
        { label: 'Presidential Primary Wing', size: '78 m²', rect: [62, 18, 26, 42] },
        { label: '360° Rooftop Pool & Solarium', size: '230 m²', rect: [14, 62, 74, 24] },
      ]
    },
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'SMK-S02',
    name: 'The Clifton Crown — East Sky Penthouse',
    type: 'Sky Penthouse',
    level: 'Levels 03 & 04 · East Crown',
    bedrooms: 4,
    bathrooms: 4.5,
    interiorSqm: 285,
    terraceSqm: 195,
    totalSqm: 480,
    orientation: 'Southeast · Botanical Ridge View',
    price: '$3,100,000 · PKR 86.2 Cr',
    status: 'Available',
    features: ['Rooftop Lap Pool & Fire Lounge', 'Private Cedar Sauna on Solarium', 'Dual Show & Chef Kitchens', '3 Underground Spaces'],
    blueprint: {
      rooms: [
        { label: 'East Horizon Great Room', size: '98 m²', rect: [14, 18, 46, 42] },
        { label: 'East Crown Master Wing', size: '68 m²', rect: [62, 18, 26, 42] },
        { label: 'Solarium Pool & Wellness Deck', size: '195 m²', rect: [14, 62, 74, 24] },
      ]
    },
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=85',
  },
];
