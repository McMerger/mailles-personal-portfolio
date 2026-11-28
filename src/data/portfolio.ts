export type StopId =
  | 'intro'
  | 'origin'
  | 'fieldsum'
  | 'afterlight'
  | 'living-flood-map'
  | 'best-of-africa'
  | 'creative-lab'
  | 'contact';

export type ProjectId =
  | 'fieldsum'
  | 'afterlight'
  | 'living-flood-map'
  | 'best-of-africa'
  | 'creative-lab';

export type VoiceId =
  | 'house'
  | 'fieldsum'
  | 'afterlight'
  | 'floodmap'
  | 'africa'
  | 'studio'
  | 'storm'
  | 'meraki';

export const VOICE_CLASSES: Record<
  VoiceId,
  { title: string; quote: string; stageSize?: 'stage' | 'headline'; specimen: string }
> = {
  house: { title: 'voice-house-title', quote: 'type-quote', specimen: 'Melodrama' },
  fieldsum: { title: 'voice-fieldsum-title', quote: 'type-quote voice-fieldsum-quote', specimen: 'Bespoke Slab' },
  afterlight: { title: 'voice-afterlight-title', quote: 'type-quote voice-afterlight-quote', specimen: 'Boska' },
  floodmap: { title: 'voice-floodmap-title', quote: 'type-quote voice-floodmap-quote', specimen: 'Zodiak' },
  africa: { title: 'voice-africa-title', quote: 'type-quote voice-africa-quote', stageSize: 'headline', specimen: 'Panchang' },
  studio: { title: 'voice-studio-title', quote: 'type-quote voice-studio-quote', specimen: 'Stardom' },
  storm: { title: 'voice-storm-title', quote: 'type-quote voice-fieldsum-quote', specimen: 'Clash Display' },
  meraki: { title: 'voice-meraki-title', quote: 'type-quote voice-afterlight-quote', specimen: 'Boska Italic' },
};

export type CharacterBehavior =
  | 'horizon-gaze'
  | 'desk-work'
  | 'inspect-ops'
  | 'adjust-turntable'
  | 'study-terrain'
  | 'examine-atlas'
  | 'browse-gallery'
  | 'city-lookout';

export interface StopPalette {
  accent: string;
  glow: string;
  shadowTint: string;
  haze: string;
  bayLight: string;
}

export interface CameraWaypoint {
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
  mobilePosition: [number, number, number];
  mobileTarget: [number, number, number];
  mobileFov: number;
}

export interface Capture {
  src: string;
  alt: string;
}

export interface ExperienceItem {
  org: string;
  role: string;
  context: string;
}

export interface StudioItem {
  id: string;
  voice: VoiceId;
  name: string;
  client: string;
  quote: string;
  summary: string;
  url?: string;
  capture?: Capture;
}

export interface Project {
  id: ProjectId;
  voice: VoiceId;
  freq: number;
  name: string;
  shortName: string;
  kind: string;
  url?: string;
  urlLabel?: string;
  quote: string;
  summary: string;
  problem: string;
  approach: string;
  role: string;
  shows: string;
  capture?: Capture;
  studioItems?: StudioItem[];
}

export interface Stop {
  id: StopId;
  voice: VoiceId;
  /** X coordinate along the continuous Two-Horizon Rooftop Promenade (-21 Maputo east -> +21 Thunder Bay north-west) */
  bayX: number;
  /** Where the protagonist stands when settled at this bay */
  characterPos: [number, number, number];
  /** Direction (Y radians) the protagonist faces when examining this bay */
  characterLookY: number;
  behavior: CharacterBehavior;
  freq: number;
  coords: string;
  shortName: string;
  eyebrow: string;
  quote: string;
  title: string;
  summary: string;
  hasNotes: boolean;
  projectId?: ProjectId;
  mural: string;
  palette: StopPalette;
  waypoint: CameraWaypoint;
  audio: {
    src: string;
    trackTitle: string;
    artist: string;
    gain: number;
  };
}

export const DIAL_MIN = 87.5;
export const DIAL_MAX = 108.5;

export const IDENTITY = {
  fullName: 'Mailles Jonathan CortÃªs Machiana',
  displayName: 'Mailles Machiana',
  role: 'Commercial thinker, creative technologist & CS student',
  bridge: 'Maputo, Mozambique â€” Thunder Bay, Ontario',
  shortBridge: 'Maputo â€” Thunder Bay',
  headline: 'Connecting commercial understanding, human behaviour, technology and creative expression.',
  intro:
    'I am Mailles Jonathan CortÃªs Machiana â€” studying Computer Science at Lakehead University in Thunder Bay after growing up in Maputo, Mozambique. Software is one of the ways I express a broader curiosity about how businesses operate, how people experience systems, and how atmosphere shapes what we remember.',
  contact: {
    email: 'mmachian@lakeheadu.ca',
    linkedin: 'https://www.linkedin.com/in/maillesmachiana/',
    github: 'https://github.com/McMerger',
  },
  experience: [
    {
      org: 'Dunia Holdings',
      role: 'Commercial management',
      context: 'Commercial operations, client relationships and business coordination in Mozambique.',
    },
    {
      org: 'DCK Book Club',
      role: 'Social media marketing & commercial work',
      context: 'Audience communication, brand positioning and community-driven marketing.',
    },
    {
      org: 'Hospitality & Guest Services (Canada)',
      role: 'Frontline guest experience',
      context: 'Reading people under pressure and designing smooth service moments in real time.',
    },
    {
      org: 'Hardland',
      role: 'Landscaping & field-service exposure',
      context: 'Firsthand perspective on crews, job sites, materials and day-to-day field realities.',
    },
    {
      org: 'Lakehead University',
      role: 'Computer Science',
      context: 'Software engineering, systems architecture, AI workflows and interactive 3D.',
    },
  ] as ExperienceItem[],
  origin: {
    title: 'Maputo to Thunder Bay',
    paragraphs: [
      'Moving from Maputo, Mozambique to Thunder Bay, Ontario expanded how I see both people and systems. Different rhythms, climates, markets and ways of working made me pay attention to the bridges between them.',
      'Before writing software full-time, I worked across commercial management at Dunia Holdings, marketing with DCK Book Club, hospitality and guest services in Canada, and firsthand field-service operations through Hardland. Seeing businesses from the counter, the office and the field changes what you notice when you sit down to design a product.',
      'Now, studying Computer Science at Lakehead University, I am building independent ventures and interactive experiences â€” aiming not just to ship apps, but to build enduring businesses grounded in research and genuine respect for the people who use them.',
    ],
    disciplines: [
      {
        group: 'Engineering & Systems',
        items: ['TypeScript, React & Vite', 'AI & workflow automation', 'Three.js / React Three Fiber / GLSL', 'Geospatial visualization & Cloudflare'],
      },
      {
        group: 'Creative Direction',
        items: ['3D spatial storytelling', 'Editorial & brand identity', 'Cinematography & lighting', 'Atmospheric music & sound'],
      },
      {
        group: 'Commercial & Venture',
        items: ['Commercial management & strategy', 'Field-to-office operational research', 'Marketing & customer experience', 'Entrepreneurial validation'],
      },
    ],
  },
} as const;

export const PROJECTS: Project[] = [
  {
    id: 'fieldsum',
    voice: 'fieldsum',
    freq: 93.4,
    name: 'FieldSum',
    shortName: 'FieldSum',
    kind: 'Independent venture Â· live demo',
    url: 'https://fieldsum.pages.dev/',
    urlLabel: 'Visit FieldSum',
    quote: 'The repair is done. Then the bill changes.',
    summary:
      'My primary research-led software venture exploring how AI and intelligent automation connect office personnel, management and field crews across quotations, dispatch, materials, estimated vs. actual job costs and closeout.',
    problem:
      'Exposure to commercial management and field-service operations showed how easily disconnect creeps in between management, office staff and the people doing the work â€” leaving late supplier bills, return visits and material discrepancies uncaptured until margin has already moved.',
    approach:
      'FieldSum respects existing SOPs, business systems and the records teams already keep. Its demonstrations trace interconnected workflows â€” from customer enquiries, scheduling and van-stock materials through completion checks, management review, invoicing and automated follow-through â€” making cost discrepancies legible to owners and crews alike.',
    role: 'Founder â€” independent research, commercial validation with industry professionals and entrepreneurial support organizations, product design and engineering. (Independent venture, separate from Hardland.)',
    shows:
      'Research-led entrepreneurship turning complex field-to-office operational friction into calm, verifiable software.',
    capture: {
      src: '/captures/fieldsum.jpg',
      alt: 'FieldSum demonstration showing job 214 closeout revisions, margin tracking and supplier bill updates',
    },
  },
  {
    id: 'afterlight',
    voice: 'afterlight',
    freq: 96.2,
    name: 'AFTERLIGHT',
    shortName: 'AFTERLIGHT',
    kind: 'Interactive 3D studio Â· live',
    url: 'https://afterlight-d9w.pages.dev/',
    urlLabel: 'Visit AFTERLIGHT',
    quote: 'Ordinary places. Extraordinary nights.',
    summary:
      'An interactive pop-up cinema and screening-studio planning experience pairing 3D and 2D venue exploration with equipment availability, crew assignments, lighting, budgets, suppliers and operational conflict checks.',
    problem:
      'Turning an ordinary courtyard, rooftop or warehouse into an unforgettable screening evening sits across a divide: creative atmosphere on one side, practical production logistics on the other.',
    approach:
      'AFTERLIGHT brings what happens on screen directly beside everything that makes it possible behind the scenes â€” letting planners explore a venue spatially while testing equipment, crew, schedules, budgets and conflict checks in the same workspace.',
    role: 'Independent concept, 3D venue scene, creative direction, product architecture and full build.',
    shows:
      'Balancing cinematic storytelling, visual craft and lighting with practical operational software.',
    capture: {
      src: '/captures/afterlight.jpg',
      alt: 'AFTERLIGHT pop-up cinema workspace with low-poly 3D Juniper Courtyard and screening story controls',
    },
  },
  {
    id: 'living-flood-map',
    voice: 'floodmap',
    freq: 99.0,
    name: 'Living Flood Map',
    shortName: 'Flood Map',
    kind: 'Collaborative hackathon Â· live',
    url: 'https://living-flood-map.eliteplus9.workers.dev/',
    urlLabel: 'Visit Living Flood Map',
    quote: 'Mentioned places, not verified incidents.',
    summary:
      'A collaborative hackathon project turning thousands of unstructured flood reports into an interactive geospatial workspace â€” sorting posts by language type, mapping mentioned places and keeping human reviewers in control.',
    problem:
      'During severe environmental events, raw community reports arrive faster than anyone can read, yet naively turning social posts into map pins risks presenting unverified rumours as confirmed facts.',
    approach:
      'Built around accessible geospatial visualization and epistemic clarity: classifying requests, offers, corrections and questions transparently while linking every mapped mention back to its source text and reviewer correction tools.',
    role: 'Collaborative hackathon build â€” contributing to interactive geospatial presentation, workflow design and front-end implementation.',
    shows:
      'Collaborative problem-solving that turns messy environmental data into something people can interpret responsibly.',
    capture: {
      src: '/captures/flood-map.jpg',
      alt: 'Living Flood Map investigation interface organizing flood reports across evidence categories',
    },
  },
  {
    id: 'best-of-africa',
    voice: 'africa',
    freq: 101.8,
    name: 'Best of Africa',
    shortName: 'Best of Africa',
    kind: 'Emerging venture',
    quote: 'Credible local knowledge, connected across borders.',
    summary:
      'An emerging entrepreneurial venture exploring how AI, credible local information and human expertise can work together to unlock better-informed decisions and opportunities across African markets.',
    problem:
      'Generic global platforms routinely flatten Africaâ€™s diversity and miss the nuanced, up-to-date insight held by local communities, agencies, professionals and business owners on the ground.',
    approach:
      'Shaped through conversations with experienced entrepreneurs and mentors: treat verified local expertise and meaningful human participation as the foundation, using AI to organize and connect trusted knowledge rather than fabricate generic answers.',
    role: 'Founder â€” early venture thesis, mentorship-informed research and concept architecture. (Emerging venture in active development.)',
    shows:
      'Cross-continental entrepreneurial ambition grounded in local credibility, respect and long-horizon thinking.',
  },
  {
    id: 'creative-lab',
    voice: 'studio',
    freq: 104.6,
    name: 'Creative Studio',
    shortName: 'Studio',
    kind: 'Selected builds & photography',
    quote: 'Atmosphere, visual identity and interactive craft.',
    summary:
      'Independent creative prototypes and visual explorations â€” from bold brand showcases and mobile-first service storytelling to observational photography.',
    problem:
      'Too many businesses receive generic templates that erase what actually makes their craft, crew or artistic personality memorable.',
    approach:
      'Start from visual identity, light, typography and how real customers interact with the work â€” then engineer an experience that feels alive rather than templated.',
    role: 'Independent creative direction, interface design and interactive engineering.',
    shows:
      'Creative range across brand identity, interactive storytelling, visual observation and technical polish.',
    studioItems: [
      {
        id: 'next-level-tattoos',
        voice: 'house',
        name: 'Next Level Tattoos',
        client: 'Brand identity & portfolio prototype Â· Thunder Bay',
        quote: 'Different artists. Your kind of ink.',
        summary:
          'A gallery-like studio prototype putting artist portfolios, curated ink work, warm editorial lighting and booking idea organization front and centre.',
        url: 'https://nextlevel-tattoos-demo.pages.dev/',
        capture: {
          src: '/captures/next-level.jpg',
          alt: 'Next Level Tattoos prototype showing tilted artist artwork collage and espresso-gold typography',
        },
      },
      {
        id: 'storm-proof',
        voice: 'storm',
        name: 'Storm Proof',
        client: 'InsideOut Services Â· interactive demonstration',
        quote: 'Keep the next pass clear.',
        summary:
          'An interactive mobile-first winter operations demonstration connecting storm triggers, photo-verified return visits and clear customer communication.',
        url: 'https://storm-proof-insideout.eliteplus81.workers.dev/',
        capture: {
          src: '/captures/storm-proof.jpg',
          alt: 'Storm Proof interactive winter operations demo showing return-visit workflow and photo timeline',
        },
      },
      {
        id: 'meraki',
        voice: 'meraki',
        name: 'Meraki Photography',
        client: 'Observational photography & light',
        quote: 'Composition, light, environments and human emotion.',
        summary:
          'Dedicated showcase bay reserved for verified photography work and the Meraki Photography link once confirmed.',
      },
    ],
  },
];

// Continuous Linear Rooftop Promenade coordinates (x = -21 Maputo warmth -> x = +21 Thunder Bay dusk)
const BAY_X = {
  intro: -21,
  origin: -15,
  fieldsum: -9,
  afterlight: -3,
  'living-flood-map': 3,
  'best-of-africa': 9,
  'creative-lab': 15,
  contact: 21,
} as const;

export const STOPS: Stop[] = [
  {
    id: 'intro',
    voice: 'house',
    bayX: BAY_X.intro,
    characterPos: [-19.45, 0, 0.72],
    characterLookY: -0.45,
    behavior: 'horizon-gaze',
    freq: 88.2,
    coords: '25.97Â°S Â· 32.57Â°E',
    shortName: 'Tune in',
    eyebrow: 'Maputo â€” Thunder Bay',
    quote: 'Two horizons, one continuous studio.',
    title: 'Mailles Machiana',
    summary: IDENTITY.headline,
    hasNotes: false,
    mural: 'horizons',
    palette: { accent: '#E8A54B', glow: '#F4C982', shadowTint: '#152030', haze: '#4A3126', bayLight: '#E8A54B' },
    waypoint: {
      position: [-23.0, 2.15, 5.15],
      target: [-19.7, 1.32, -0.35],
      fov: 43,
      mobilePosition: [-22.4, 2.45, 7.1],
      mobileTarget: [-19.8, 1.15, -0.3],
      mobileFov: 54,
    },
    audio: {
      src: '/audio/velvet-soul.mp3',
      trackTitle: 'I Just Need to Close My Eyes',
      artist: 'Alittlebitdrunkguy',
      gain: 0.78,
    },
  },
  {
    id: 'origin',
    voice: 'house',
    bayX: BAY_X.origin,
    characterPos: [-13.95, 0, 0.72],
    characterLookY: -0.48,
    behavior: 'desk-work',
    freq: 90.8,
    coords: '25.97Â°S â†” 48.38Â°N',
    shortName: 'Horizons',
    eyebrow: 'Journey & perspective',
    quote: 'Commercial work, hospitality, field crews â€” then code.',
    title: 'Maputo to Thunder Bay',
    summary:
      'Commercial management at Dunia Holdings, marketing with DCK Book Club, hospitality in Canada, field exposure at Hardland, and Computer Science at Lakehead University.',
    hasNotes: true,
    mural: 'horizons',
    palette: { accent: '#E09252', glow: '#F2BF80', shadowTint: '#172233', haze: '#3C2E2B', bayLight: '#E69F5C' },
    waypoint: {
      position: [-16.6, 2.0, 5.45],
      target: [-15.2, 1.55, -1.2],
      fov: 40,
      mobilePosition: [-15.9, 2.25, 6.9],
      mobileTarget: [-14.8, 1.25, -0.9],
      mobileFov: 50,
    },
    audio: {
      src: '/audio/baritone-acoustic.mp3',
      trackTitle: 'Alternative Path',
      artist: 'Donato Cafarelli',
      gain: 0.72,
    },
  },
  {
    id: 'fieldsum',
    voice: 'fieldsum',
    bayX: BAY_X.fieldsum,
    characterPos: [-7.55, 0, 0.72],
    characterLookY: -0.52,
    behavior: 'inspect-ops',
    freq: 93.4,
    coords: '48.38Â°N Â· 89.25Â°W',
    shortName: 'FieldSum',
    eyebrow: 'Independent venture Â· live demo',
    quote: PROJECTS[0].quote,
    title: 'FieldSum',
    summary: PROJECTS[0].summary,
    hasNotes: true,
    projectId: 'fieldsum',
    mural: 'fieldsum',
    palette: { accent: '#8E80F7', glow: '#BDB4FC', shadowTint: '#161938', haze: '#232042', bayLight: '#7D6FF2' },
    waypoint: {
      position: [-9.8, 2.0, 5.5],
      target: [-9.25, 1.58, -1.2],
      fov: 40,
      mobilePosition: [-8.8, 2.25, 6.9],
      mobileTarget: [-8.8, 1.25, -0.9],
      mobileFov: 50,
    },
    audio: {
      src: '/audio/melancholic-gaze.mp3',
      trackTitle: 'Overdriven Melancholic Guitar',
      artist: 'Monplaisir',
      gain: 0.44,
    },
  },
  {
    id: 'afterlight',
    voice: 'afterlight',
    bayX: BAY_X.afterlight,
    characterPos: [-1.45, 0, 0.72],
    characterLookY: -0.56,
    behavior: 'adjust-turntable',
    freq: 96.2,
    coords: '35mm Â· Courtyard',
    shortName: 'AFTERLIGHT',
    eyebrow: 'Projection Heart Â· live 3D studio',
    quote: PROJECTS[1].quote,
    title: 'AFTERLIGHT',
    summary: PROJECTS[1].summary,
    hasNotes: true,
    projectId: 'afterlight',
    mural: 'afterlight',
    palette: { accent: '#E5A44C', glow: '#F5C97B', shadowTint: '#192131', haze: '#422D1F', bayLight: '#E5A44C' },
    waypoint: {
      position: [-3.9, 2.0, 5.55],
      target: [-3.3, 1.58, -1.2],
      fov: 40,
      mobilePosition: [-3.2, 2.25, 7.0],
      mobileTarget: [-2.85, 1.25, -0.9],
      mobileFov: 50,
    },
    audio: {
      src: '/audio/shimmery-gaze.mp3',
      trackTitle: 'Shimmery Guitar Atmosphere',
      artist: 'MichiJung',
      gain: 0.76,
    },
  },
  {
    id: 'living-flood-map',
    voice: 'floodmap',
    bayX: BAY_X['living-flood-map'],
    characterPos: [4.55, 0, 0.72],
    characterLookY: -0.56,
    behavior: 'study-terrain',
    freq: 99.0,
    coords: '25.96Â°S Â· Watershed',
    shortName: 'Flood Map',
    eyebrow: 'Collaborative hackathon Â· live',
    quote: PROJECTS[2].quote,
    title: 'Living Flood Map',
    summary: PROJECTS[2].summary,
    hasNotes: true,
    projectId: 'living-flood-map',
    mural: 'floodmap',
    palette: { accent: '#5FC0BC', glow: '#9FE0DD', shadowTint: '#11252B', haze: '#17363B', bayLight: '#58B8B4' },
    waypoint: {
      position: [2.15, 2.0, 5.5],
      target: [2.75, 1.58, -1.2],
      fov: 40,
      mobilePosition: [3.15, 2.25, 6.9],
      mobileTarget: [3.15, 1.25, -0.9],
      mobileFov: 50,
    },
    audio: {
      src: '/audio/submerged-reverb.mp3',
      trackTitle: 'Reverb Guitar Atmosphere (F Minor)',
      artist: 'deadrobotmusic',
      gain: 0.76,
    },
  },
  {
    id: 'best-of-africa',
    voice: 'africa',
    bayX: BAY_X['best-of-africa'],
    characterPos: [10.55, 0, 0.72],
    characterLookY: -0.55,
    behavior: 'examine-atlas',
    freq: 101.8,
    coords: 'Maputo Â· Southern Africa',
    shortName: 'Best of Africa',
    eyebrow: 'Emerging venture',
    quote: PROJECTS[3].quote,
    title: 'Best of Africa',
    summary: PROJECTS[3].summary,
    hasNotes: true,
    projectId: 'best-of-africa',
    mural: 'africa',
    palette: { accent: '#E07B4C', glow: '#F5BC76', shadowTint: '#261814', haze: '#47251A', bayLight: '#E07B4C' },
    waypoint: {
      position: [8.15, 2.0, 5.5],
      target: [8.75, 1.58, -1.2],
      fov: 40,
      mobilePosition: [9.0, 2.25, 6.9],
      mobileTarget: [9.15, 1.25, -0.9],
      mobileFov: 50,
    },
    audio: {
      src: '/audio/golden-rhodes.mp3',
      trackTitle: 'Pretty Soft',
      artist: 'Bielebny',
      gain: 0.56,
    },
  },
  {
    id: 'creative-lab',
    voice: 'studio',
    bayX: BAY_X['creative-lab'],
    characterPos: [16.55, 0, 0.72],
    characterLookY: -0.52,
    behavior: 'browse-gallery',
    freq: 104.6,
    coords: '48.38Â°N Â· Studio',
    shortName: 'Studio',
    eyebrow: 'Brand, prototypes & photography',
    quote: PROJECTS[4].quote,
    title: 'Creative Studio',
    summary: PROJECTS[4].summary,
    hasNotes: true,
    projectId: 'creative-lab',
    mural: 'studio',
    palette: { accent: '#E86C5E', glow: '#82D2D8', shadowTint: '#1C192A', haze: '#331F29', bayLight: '#E06E60' },
    waypoint: {
      position: [14.15, 2.0, 5.5],
      target: [14.75, 1.58, -1.2],
      fov: 40,
      mobilePosition: [15.0, 2.25, 6.9],
      mobileTarget: [15.15, 1.25, -0.9],
      mobileFov: 50,
    },
    audio: {
      src: '/audio/melancholic-gaze.mp3',
      trackTitle: 'Overdriven Melancholic Guitar',
      artist: 'Monplaisir',
      gain: 0.44,
    },
  },
  {
    id: 'contact',
    voice: 'house',
    bayX: BAY_X.contact,
    characterPos: [22.0, 0, 0.65],
    characterLookY: -0.52,
    behavior: 'city-lookout',
    freq: 107.4,
    coords: '48.38Â°N Â· 89.25Â°W',
    shortName: 'Contact',
    eyebrow: 'Northern Ontario lookout',
    quote: 'Open to roles, ventures, collaborations and creative builds.',
    title: 'Start a conversation',
    summary: 'Email is the most direct way to reach me â€” or open /short for the quick overview.',
    hasNotes: false,
    mural: 'canada',
    palette: { accent: '#E8A54B', glow: '#82D2D8', shadowTint: '#131E2D', haze: '#1D2D3E', bayLight: '#82C8D0' },
    waypoint: {
      position: [19.6, 2.05, 5.3],
      target: [20.4, 1.55, -1.3],
      fov: 41,
      mobilePosition: [20.5, 2.25, 6.8],
      mobileTarget: [20.6, 1.25, -1.1],
      mobileFov: 51,
    },
    audio: {
      src: '/audio/shimmery-gaze.mp3',
      trackTitle: 'Shimmery Guitar Atmosphere',
      artist: 'MichiJung',
      gain: 0.72,
    },
  },
];

export function getProject(id?: ProjectId): Project | undefined {
  return id ? PROJECTS.find((p) => p.id === id) : undefined;
}

export function stopIndexFromHash(hash: string): number {
  const clean = hash.replace(/^#/, '').toLowerCase();
  const idx = STOPS.findIndex((s) => s.id === clean);
  return idx >= 0 ? idx : 0;
}

export function dialPercent(freq: number): number {
  return ((freq - DIAL_MIN) / (DIAL_MAX - DIAL_MIN)) * 100;
}

