export type DisciplineId =
  | 'bridal'
  | 'engagement'
  | 'party'
  | 'editorial'
  | 'hair-draping'
  | 'trials-prep';

export type UndertoneId = 'warm-golden' | 'neutral-wheat' | 'rich-caramel';

export interface SkinUndertone {
  readonly id: UndertoneId;
  readonly label: string;
  readonly toneHex: string;
  readonly shadowHex: string;
  readonly textOnTone: string;
  readonly guidance: string;
}

export const SKIN_UNDERTONES: readonly SkinUndertone[] = [
  {
    id: 'warm-golden',
    label: 'Warm Golden',
    toneHex: '#D8A984',
    shadowHex: '#C2906B',
    textOnTone: '#23191B',
    guidance:
      'Warm Golden skin tones pair naturally with rosewood rouges, soft amber golds, and peach neutralizers without grey cast.',
  },
  {
    id: 'neutral-wheat',
    label: 'Neutral Wheat',
    toneHex: '#C99472',
    shadowHex: '#B27C5A',
    textOnTone: '#23191B',
    guidance:
      'Neutral Wheat skin tones balance both velvet rosewood tones and burnished bronze smoothly across daylight or ballroom light.',
  },
  {
    id: 'rich-caramel',
    label: 'Rich Caramel',
    toneHex: '#8D593E',
    shadowHex: '#73452E',
    textOnTone: '#FAF6F2',
    guidance:
      'Rich Caramel skin tones glow with deep rosewood-crimson, spiced copper lids, mulberry velvet lips, and true-depth contour.',
  },
];

export interface MakeupDiscipline {
  readonly id: DisciplineId;
  readonly label: string;
  readonly shortTitle: string;
  readonly title: string;
  readonly summary: string;
  readonly finishArchitecture: string;
  readonly skinPrepProtocol: string;
  readonly sessionWindow: string;
  readonly baseMinutes: number;
  readonly trialPolicy: string;
  readonly travelScope: string;
  readonly touchUpIncluded: string;
  readonly deliverables: readonly string[];
  readonly accentHex: string;
  readonly paletteSwatches: readonly { readonly name: string; readonly hex: string }[];
}

export const MAKEUP_DISCIPLINES: readonly MakeupDiscipline[] = [
  {
    id: 'bridal',
    label: 'Bridal & Wedding',
    shortTitle: 'Bridal HD & Airbrush',
    title: 'Bridal HD & Airbrush Couture',
    summary:
      'Engineered for long Delhi pheras, tear resistance, heavy bridal textiles, and multi-angle photography without caking or grey flashback.',
    finishArchitecture:
      'Thin-layer HD cream or silicone-free airbrush base, waterproof tightlining, and balanced semi-matte T-zone control.',
    skinPrepProtocol:
      'Barrier hydration layering, gentle under-eye depuff prep, and silicone-balanced priming matched to skin oil map.',
    sessionWindow: '150 - 180 min',
    baseMinutes: 165,
    trialPolicy: 'Dedicated pre-bridal trial available',
    travelScope: 'Studio & on-location across Delhi NCR',
    touchUpIncluded: 'Lip touch-up vial, blotting sheets, pin kit',
    deliverables: [
      'Custom undertone-matched HD or Airbrush complexion work',
      'Individual or silk-band false lashes calibrated to eye shape',
      'Hair architecture, floral placement, and bridal dupatta setting',
      'Transfer-resistant lip layering for ceremonies and dining',
    ],
    accentHex: '#6E2B3A',
    paletteSwatches: [
      { name: 'Rosewood Couture', hex: '#6E2B3A' },
      { name: 'Rosewood Veil', hex: '#A45A68' },
      { name: 'Champagne Gold', hex: '#D4AF7A' },
      { name: 'Kohl Espresso', hex: '#23191B' },
    ],
  },
  {
    id: 'engagement',
    label: 'Engagement & Sangeet',
    shortTitle: 'Engagement & Sangeet Glam',
    title: 'Cocktail, Roka & Sangeet Glam',
    summary:
      'High-definition dimensional eyes and luminous cheekbones built to hold up under dance floor heat, stage spotlights, and close portraits.',
    finishArchitecture:
      'Satin-luminous base with soft smoked kohl or bronze shimmer dimension that stays crease-free across 8+ hours.',
    skinPrepProtocol:
      'Lightweight humectant prep paired with sweat-resistant setting mist between cream and powder layers.',
    sessionWindow: '90 - 120 min',
    baseMinutes: 105,
    trialPolicy: 'Consultation brief or optional trial',
    travelScope: 'Delhi NCR venues & home prep',
    touchUpIncluded: 'Blotting sheet & lip stain touch-up pack',
    deliverables: [
      'Spot-lit complexion sculpting without chalky highlight bands',
      'Smudge-proof kohl, metallic foil, or soft cut-crease eye styling',
      'Modern waves, sleek low bun, or textured braid hairstyling',
      'Saree or lehenga drape pinning for active movement',
    ],
    accentHex: '#9e4f40',
    paletteSwatches: [
      { name: 'Spiced Copper', hex: '#9e4f40' },
      { name: 'Mulberry Satin', hex: '#5d2933' },
      { name: 'Burnished Brass', hex: '#b69059' },
      { name: 'Almond Matte', hex: '#d9c5ae' },
    ],
  },
  {
    id: 'party',
    label: 'Party & Family',
    shortTitle: 'Party, Guest & Family',
    title: 'Guest, Bridesmaid & Family Makeup',
    summary:
      'Refined, skin-authentic looks tailored to individual age, skin texture, outfit palette, and comfort level—never one heavy template on everyone.',
    finishArchitecture:
      'Breathable light-to-medium coverage with fine-line-friendly setting for mature and younger skin alike.',
    skinPrepProtocol:
      'Soothing ceramide prep designed to smooth dryness without heavy pore-clogging occlusion.',
    sessionWindow: '60 - 75 min',
    baseMinutes: 65,
    trialPolicy: 'By prior note in booking brief',
    travelScope: 'Group bookings across Delhi NCR',
    touchUpIncluded: 'Mini blotting paper & setting check',
    deliverables: [
      'Skin-first base matched seamlessly to neck and collarbone',
      'Soft-focus eye definition suitable for daytime or evening events',
      'Coordinated group timing schedule for multi-person bookings',
      'Classic blow-dry, soft curls, or tidy pinned bun options',
    ],
    accentHex: '#3b5241',
    paletteSwatches: [
      { name: 'Petal Clay', hex: '#b97769' },
      { name: 'Warm Sand', hex: '#d7c2aa' },
      { name: 'Botanical Sage', hex: '#4e6151' },
      { name: 'Cocoa Liner', hex: '#4b3b34' },
    ],
  },
  {
    id: 'editorial',
    label: 'Editorial & Shoots',
    shortTitle: 'Editorial & Studio Shoots',
    title: 'Lookbook, Pre-Wedding & Studio Flash',
    summary:
      'Color-calibrated artistry built for crisp macro lenses, directional strobes, outdoor pre-wedding frames, and brand campaigns.',
    finishArchitecture:
      'Zero-flashback translucent setting with intentional skin sheen control and high-contrast editorial eye or lip accents.',
    skinPrepProtocol:
      'Texture-refining hydration plus camera-test sheen check under flash and natural daylight.',
    sessionWindow: '90 - 150 min',
    baseMinutes: 120,
    trialPolicy: 'Moodboard alignment before shoot',
    travelScope: 'Studios & outdoor Delhi NCR locations',
    touchUpIncluded: 'On-set look switch option by scope',
    deliverables: [
      'Flash-safe concealer and undertone balancing without white cast',
      'Graphic liner, editorial glass skin, or velvet lip statements',
      'Rapid transitions between wardrobe changes when booked on-set',
      'Strict hygiene reset between models on multi-talent shoots',
    ],
    accentHex: '#5d2933',
    paletteSwatches: [
      { name: 'Mulberry Velvet', hex: '#382328' },
      { name: 'Crimson Clay', hex: '#843e31' },
      { name: 'Raw Travertine', hex: '#d8cab8' },
      { name: 'Obsidian Kohl', hex: '#1e1917' },
    ],
  },
  {
    id: 'hair-draping',
    label: 'Hair & Draping',
    shortTitle: 'Hair Styling & Draping',
    title: 'Sculpted Hair Architecture & Draping',
    summary:
      'Balanced hair structure and secure garment pinning built to carry heavy dupattas, matha patti, passa, and fresh floral work comfortably.',
    finishArchitecture:
      'Heat-protected prep, invisible anchor pinning, and breathable structural volume matched to face proportions.',
    skinPrepProtocol:
      'Thermal protectant and anti-frizz serum calibrated for Delhi humidity without greasy residue.',
    sessionWindow: '45 - 75 min',
    baseMinutes: 60,
    trialPolicy: 'Included with bridal planning',
    travelScope: 'Available standalone or paired',
    touchUpIncluded: 'Spare bobby pins & veil anchor check',
    deliverables: [
      'Structured low buns, traditional braids, or textured Hollywood waves',
      'Balanced placement for veil, double dupatta, passa, and maang tikka',
      'Crisp saree pleating and pallu anchoring for full movement',
      'Stand-alone booking available for ceremonies and shoots',
    ],
    accentHex: '#8c734b',
    paletteSwatches: [
      { name: 'Champagne Brass', hex: '#8c734b' },
      { name: 'Silk Ivory', hex: '#eae2d6' },
      { name: 'Roasted Walnut', hex: '#574237' },
      { name: 'Deep Espresso', hex: '#2a2421' },
    ],
  },
  {
    id: 'trials-prep',
    label: 'Trials & Consultation',
    shortTitle: 'Pre-Bridal Trials & Prep',
    title: 'Pre-Bridal Shade Trial & Skin Consultation',
    summary:
      'A calm, methodical pre-event session to test foundation oxidation over hours, compare eye tones against your lehenga swatches, and verify comfort.',
    finishArchitecture:
      'Side-by-side finish comparison (HD vs. Airbrush or soft matte vs. luminous satin) photographed in natural and indoor light.',
    skinPrepProtocol:
      'Patch-aware ingredient check for sensitive eyes, fragrance sensitivities, and contact-lens wearers.',
    sessionWindow: '75 - 90 min',
    baseMinutes: 80,
    trialPolicy: 'Standalone pre-event session',
    travelScope: 'By prior appointment in Delhi',
    touchUpIncluded: 'Recorded shade & prep notes for event day',
    deliverables: [
      'Four-hour oxidation and crease check on your actual skin',
      'Lash band comfort and eye sensitivity verification',
      'Outfit fabric and jewelry undertone harmony notes',
      'Personalized skin-prep guidance for the week prior',
    ],
    accentHex: '#6b2f24',
    paletteSwatches: [
      { name: 'Warm Alabaster', hex: '#f4f0ea' },
      { name: 'Terracotta Clay', hex: '#843e31' },
      { name: 'Neutral Honey', hex: '#c8a986' },
      { name: 'Espresso Ink', hex: '#2a2421' },
    ],
  },
];

export interface FinishMood {
  readonly id: 'bridal-velvet' | 'luminous-dew' | 'sangeet-bronze' | 'editorial-plum';
  readonly name: string;
  readonly shortOptionLabel: string;
  readonly subtitle: string;
  readonly description: string;
  readonly panColors: readonly [string, string, string, string];
  readonly panLabels: readonly [string, string, string, string];
  readonly panFinishes: readonly [string, string, string, string];
  readonly lipstickColor: string;
  readonly metalTint: string;
  readonly sheenLevel: 'Velvet Matte' | 'Dewy Satin' | 'Metallic Silk' | 'Editorial Semi-Matte';
  readonly bestFor: string;
}

export const FINISH_MOODS: readonly FinishMood[] = [
  {
    id: 'bridal-velvet',
    name: 'Bridal Velvet',
    shortOptionLabel: 'Bridal Velvet — Evening',
    subtitle: 'Deep rosewood, rose clay, champagne foil & kohl espresso',
    description:
      'Built for traditional pheras and crimson or ivory bridal textiles—velvet-matte lip depth paired with diffused champagne eye radiance.',
    panColors: ['#6e2b3a', '#a85c5b', '#d4af7a', '#2e2022'],
    panLabels: ['Rosewood Rouge', 'Rose Clay', 'Champagne Foil', 'Kohl Espresso'],
    panFinishes: ['Velvet Matte', 'Satin Blush', 'Pearl Shimmer', 'Tightline Matte'],
    lipstickColor: '#6e2b3a',
    metalTint: '#8c6239',
    sheenLevel: 'Velvet Matte',
    bestFor: 'Wedding ceremonies, pheras & evening receptions',
  },
  {
    id: 'luminous-dew',
    name: 'Luminous Dew',
    shortOptionLabel: 'Luminous Dew — Daylight',
    subtitle: 'Petal clay, ivory pearl & translucent skin sheen',
    description:
      'Breathable glass-skin finish with micro-milled pearl highlights—keeps skin texture natural for daytime roka and intimate portraits.',
    panColors: ['#c47d6e', '#dfab94', '#efe4d4', '#7a5a4b'],
    panLabels: ['Petal Clay', 'Warm Nectar', 'Ivory Pearl', 'Soft Taupe'],
    panFinishes: ['Cream Tint', 'Luminous Flush', 'Micro-Pearl', 'Soft Satin'],
    lipstickColor: '#a6574c',
    metalTint: '#d6bc8b',
    sheenLevel: 'Dewy Satin',
    bestFor: 'Daylight ceremonies, roka & minimalist bridal looks',
  },
  {
    id: 'sangeet-bronze',
    name: 'Sangeet Bronze',
    shortOptionLabel: 'Sangeet Bronze — Warm Lights',
    subtitle: 'Spiced copper, burnished brass & warm espresso kohl',
    description:
      'Warm metallic depth and high-adhesion bronze lids formulated to resist stage spotlights and movement.',
    panColors: ['#a65638', '#c89b54', '#5a3b2e', '#d7bea1'],
    panLabels: ['Spiced Copper', 'Burnished Gold', 'Cocoa Depth', 'Sandstone Glow'],
    panFinishes: ['Baked Foil', 'Liquid Gold', 'Smoked Matte', 'Silk Highlight'],
    lipstickColor: '#8d432e',
    metalTint: '#bfa065',
    sheenLevel: 'Metallic Silk',
    bestFor: 'Sangeet nights, mehendi & warm cocktail lighting',
  },
  {
    id: 'editorial-plum',
    name: 'Editorial Plum',
    shortOptionLabel: 'Editorial Plum — Flash/Shoot',
    subtitle: 'Mulberry wine, terracotta blush & crisp charcoal definition',
    description:
      'High-contrast editorial tonalities with crisp negative space and colour-true pigment saturation under studio flash.',
    panColors: ['#5d2933', '#9c544b', '#cbb08a', '#26201e'],
    panLabels: ['Mulberry Wine', 'Terracotta Blush', 'Muted Brass', 'Charcoal Ink'],
    panFinishes: ['Rich Velvet', 'Diffused Matte', 'Satin Veil', 'Crisp Liner'],
    lipstickColor: '#4c1d27',
    metalTint: '#b89b6a',
    sheenLevel: 'Editorial Semi-Matte',
    bestFor: 'Editorial shoots, reception statements & night galas',
  },
];

export interface LightingProfile {
  readonly id: 'daylight-mandap' | 'warm-ballroom' | 'studio-flash';
  readonly label: string;
  readonly venueContext: string;
  readonly baseStrategy: string;
  readonly highlightControl: string;
  readonly pigmentCalibration: string;
  readonly wearNote: string;
}

export const LIGHTING_PROFILES: readonly LightingProfile[] = [
  {
    id: 'daylight-mandap',
    label: 'Daylight Mandap',
    venueContext: 'Open-air gardens, afternoon pheras, and crisp winter Delhi sun.',
    baseStrategy:
      'Ultra-thin micro-blended cream base so natural skin pores remain realistic rather than chalky at arm’s length.',
    highlightControl:
      'Liquid-to-skin sheen limited strictly to high cheekbone planes; zero chunky glitter flecks.',
    pigmentCalibration:
      'Balanced peach-warm neutralizers prevent under-eye ashiness in direct sun.',
    wearNote: 'Breathable hydration mist locks pigment without heavy talc layers.',
  },
  {
    id: 'warm-ballroom',
    label: 'Warm Ballroom',
    venueContext: 'Amber chandeliers, reception stages, and humid sangeet halls.',
    baseStrategy:
      'Multi-layer waterproof grip primer + targeted T-zone blot barrier to stop mid-event oil breakthrough.',
    highlightControl:
      'Satin champagne illumination that stays sculpted under warm 2700K uplighting.',
    pigmentCalibration:
      'Richer terracotta, plum, and smoked kohl intensity so features do not wash out in golden light.',
    wearNote: 'Transfer-checked matte lip base with balm-ready comfort.',
  },
  {
    id: 'studio-flash',
    label: 'Studio Flash',
    venueContext: 'Pre-wedding shoots, fashion lookbooks, and high-output video rigs.',
    baseStrategy:
      'Silica-free setting approach around the under-eye and center nose to eliminate white strobe bounce.',
    highlightControl:
      'Directional satin placement checked via quick test frames before final locking.',
    pigmentCalibration:
      'True-to-eye undertone mixing so skin matches neck and hands across flash color temperatures.',
    wearNote: 'Brush-ready dry-touch finish for rapid on-set adjustments.',
  },
];

export const HYGIENE_STANDARDS: readonly string[] = [
  'Single-use disposable mascara wands and lip applicators for every client.',
  'Stainless steel mixing palettes and spatulas sanitized between applications.',
  'Freshly laundered, alcohol-disinfected brush sets per session.',
  'Fragrance-free and sensitive-eye product options noted during skin prep.',
];
