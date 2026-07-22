import { MonographProject, EditorialEssay, StudioPrinciple, ColophonInfo } from '../types';

export const HERO_CRITIQUE_POINTS = [
  "Centering Hero Typography: Standard portfolio heroes center heading text, destroying optical alignment, visual tension, and asymmetric rhythm.",
  "Generic SaaS Badge & Pill Chips: Flashing rounded pills ('Available for hire') feel like software dashboard indicators rather than magazine publication metadata.",
  "Overuse of Cards & Drop Shadows: Encasing images inside rounded containers with soft elevation drop shadows breaks spatial continuity and treats artwork like a website widget.",
  "Treating Artwork as Background Images: Using CSS 'background-image: cover' or dark overlays crops away composition, destroying artistic intent and framing.",
  "No Typographic Hierarchy Scale: Using default sans-serif (Inter/Roboto) for both headings and body with flat font weights lacks editorial elegance and contrast.",
  "Oversized Primary Action Buttons: Loud, rounded, high-contrast CTA buttons ('HIRE ME') create aggressive commercial noise that destroys calm editorial luxury.",
  "Monotonous Equal-Width Layouts: Splitting layouts strictly 50/50 without mathematical dynamic proportioning (e.g. 40% typography / 60% artwork) leads to stiff grid structures.",
  "Lack of Publication Context: Missing editorial markers like Issue Numbers, Monograph Volume, Year, City/Location, and Colophon details that ground the site as a timeless publication.",
  "No Micro-hairline Architectural Rules: Absence of refined 1px linear grid dividers that anchor sections in Japanese architectural space (Ma - 間).",
  "High-Contrast Neon or Cold Pure Grays: Using pure #000000 or sterile cold #121212 backgrounds instead of organic warm ivory (#FAF8F5), charcoal (#1C1C1A), and warm terracotta (#B85B42).",
  "Excessive Vertical Padding or Screen-Capping Height: Forcing 100vh Hero sections with hidden content below or massive empty space that disconnects hero from body rhythm.",
  "Glitchy Animated Gradient Text: Rainbow gradient clip-text effects scream generic AI template and ruin editorial gravitas.",
  "Cluttered Social Links Bar: Row of 10 generic icon buttons in the header instead of minimal, curated navigation links.",
  "Lack of Tactile Grid Alignment: Text items, captions, metadata, and images not sharing a unified baseline or column grid structure.",
  "Missing Motion Restraint: Heavy particle canvas animations or 3D tilt cards that distract from readability and violate prefers-reduced-motion principles."
];

export const MONOGRAPH_PROJECTS: MonographProject[] = [
  {
    id: 'kizuna-os',
    slug: 'kizuna-spatial-os',
    title: 'Kizuna (絆)',
    subtitle: 'A Minimalist Spatial Web Architecture for Tactile Knowledge',
    year: '2026',
    issue: 'Vol. 01',
    category: 'Design Architecture',
    location: 'Kyoto / Remote',
    readingTime: '4 min read',
    clientOrContext: 'Independent Monograph & Open Architecture',
    summary: 'Kizuna explores the convergence of spatial web computing, traditional paper grid geometry, and zero-latency state synchronization. Designed with an emphasis on calm, quiet digital environments that respond organically to physical user intent.',
    architectureNotes: [
      'Sub-millisecond custom canvas rendering pipeline leveraging WebGL2 and OffscreenCanvas.',
      'Strict 12-column architectural proportion system inspired by Japanese tatami modularity.',
      'Decoupled state graph architecture using immutable signal streams.'
    ],
    materialsAndCraft: [
      'TypeScript, React 19, OffscreenCanvas',
      'Web Audio API synthesized tactile acoustic ticks',
      'Warm Ivory (#FAF8F5) & Charcoal (#1C1C1A) color space'
    ],
    image: '/images/project-1.jpg',
    aspectRatio: '4:3',
    featured: true,
    typography: 'Newsreader Display & JetBrains Mono',
    colorPaletteHex: ['#FAF8F5', '#1C1C1A', '#B85B42', '#EAE5DB']
  },
  {
    id: 'washi-type-engine',
    slug: 'washi-typographic-system',
    title: 'Washi (和紙)',
    subtitle: 'Tactile Variable Font & Monospaced Typography Engine',
    year: '2025',
    issue: 'Vol. 02',
    category: 'Frontend Engineering',
    location: 'Tokyo',
    readingTime: '3 min read',
    clientOrContext: 'Editorial Press & Digital Atelier',
    summary: 'A web-native rendering engine engineered specifically to simulate the optical ink-bleed and fibre texture of traditional Japanese paper when rendering dynamic code blocks and editorial essays.',
    architectureNotes: [
      'SVG filter shader pipeline with sub-pixel ink distribution modeling.',
      'Variable optical size adjustments based on viewport width and ambient light sensor.',
      'Zero layout shift typographic metric calculations.'
    ],
    materialsAndCraft: [
      'TypeScript, CSS Paint API, Canvas shaders',
      'Custom font loader with glyph subset optimization',
      'Terracotta (#B85B42) ink accenting'
    ],
    image: '/images/project-2.jpg',
    aspectRatio: '4:3',
    featured: true,
    typography: 'Cormorant Garamond & Plus Jakarta Sans',
    colorPaletteHex: ['#F5F2EC', '#242422', '#C0684E', '#D8D2C6']
  },
  {
    id: 'engawa-tea-ceremony',
    slug: 'engawa-acoustic-companion',
    title: 'Engawa (縁側)',
    subtitle: 'Digital Tea Ceremony & Acoustic Spatial Soundscape',
    year: '2025',
    issue: 'Vol. 03',
    category: 'Interactive Systems',
    location: 'Kamakura',
    readingTime: '5 min read',
    clientOrContext: 'Cultural Preservation & Experimental Web',
    summary: 'Engawa bridges the liminal space between indoor and outdoor digital environments. It generates realtime algorithmic generative ambient acoustic rain, bamboo water-drips, and visual garden shadows based on local weather coordinates in Japan.',
    architectureNotes: [
      'Web Audio API additive synthesis with physically modeled acoustic resonators.',
      'Google Maps & OpenWeather API geolocation data grounding.',
      'Lightweight SVG vector shadow morphing running at 120 FPS.'
    ],
    materialsAndCraft: [
      'TypeScript, Web Audio API, SVG Physics',
      'Acoustic rain synthesis algorithm',
      'Muted bamboo moss (#4A5240) & Ivory (#FAF8F5)'
    ],
    image: '/images/project-3.jpg',
    aspectRatio: '4:3',
    featured: true,
    typography: 'Newsreader Serif & JetBrains Mono',
    colorPaletteHex: ['#FAF8F5', '#111110', '#A85338', '#E5DFC9']
  }
];

export const EDITORIAL_ESSAYS: EditorialEssay[] = [
  {
    id: 'subtractive-engineering',
    title: 'On Subtractive Engineering & Digital Tactility',
    subtitle: 'Why the best software interfaces feel like well-crafted timber and woven paper.',
    date: 'July 2026',
    issueNumber: 'Essay 01',
    category: 'Engineering Philosophy',
    readTime: '4 min read',
    excerpt: 'Modern digital design is polluted with artificial glassmorphism, glowing shadows, and frantic notification loops. In this essay, we examine how Japanese architectural principles—specifically Kengo Kuma’s material philosophy and MUJI’s subtraction—can restore calm to software.',
    contentMarkdown: `
### The Tyranny of the SaaS Template

When you open ninety percent of modern developer portfolios or SaaS products, you are greeted with the same exhausted formula: a centered hero text, a glossy gradient CTA button, neon accent cards floating in sterile dark mode, and a carousel of client logos.

This is not design; it is industrial repetition.

### The Japanese Concept of "Ma" (間)

In traditional Japanese architecture and spatial design, *Ma* refers to the negative space or the intentional pause between structural elements. It is not empty void—it is the breath that allows structure to exist.

In software engineering, *Ma* translates directly into:
1. **Typographic Rhythm**: Allowing 1.6x line heights and generous margins so headings and body copy do not suffocate each other.
2. **Subtractive UI**: Removing every button, border shadow, and status indicator that does not serve an essential cognitive function.
3. **Organic Palette**: Replacing cold pure blacks (#000000) with warm charcoal (#1C1C1A) and warm paper ivory (#FAF8F5).

### Craft as Engineering Integrity

When code is written with attention to micro-details—proper semantic HTML tags, WCAG AA contrast, sub-millisecond layout stability, and zero unnecessary npm packages—the software acquires a quiet weight similar to hand-sanded cypress wood.
    `,
    keyTakeaways: [
      'Simplicity is not the absence of clutter, but the presence of purpose.',
      'Negative space (Ma) is an active structural material, not empty waste.',
      'Warm natural tones honor human visual ergonomics far better than cold dark mode.'
    ]
  },
  {
    id: 'typography-as-architecture',
    title: 'Typography as Structural Architecture',
    subtitle: 'How proportional scale, tracking, and leading replace decorative UI containers.',
    date: 'May 2026',
    issueNumber: 'Essay 02',
    category: 'Typographic Craft',
    readTime: '3 min read',
    excerpt: 'You do not need cards, background containers, or thick borders to group content. When typography is strictly proportioned using mathematical scales, the text itself creates clear spatial boundaries.',
    contentMarkdown: `
### Banning Cards Everywhere

One of the most pervasive anti-patterns in web development is putting every text snippet inside a rounded border card. Cards are a lazy fallback when typography fails to establish clear visual hierarchy.

### The Power of the Hairline Rule

Instead of bulky boxes:
- Use a single 1px hairline rule (\`rgba(28,28,26,0.12)\`) to separate thematic sections.
- Pair a 48px elegant serif display title with a 12px monospaced metadata tag. The contrast in font classification creates immediate visual structure without a single container element.
- Align text directly to a vertical baseline grid.
    `,
    keyTakeaways: [
      'Grid lines and baseline typography eliminate the need for nested visual boxes.',
      'Font classification contrast (Serif + Monospace) provides structural clarity.',
      'A single well-placed line is more powerful than ten drop shadows.'
    ]
  }
];

export const STUDIO_PRINCIPLES: StudioPrinciple[] = [
  {
    number: '01',
    kanji: '間',
    title: 'Spatial Negative Space (Ma)',
    subtitle: 'Respect for the empty interval',
    description: 'We treat whitespace not as empty room waiting to be filled, but as the foundational architecture that gives form to typography and content.'
  },
  {
    number: '02',
    kanji: '素',
    title: 'Material Authenticity (Sobu)',
    subtitle: 'Honesty in digital substrates',
    description: 'Code and typography should reflect their native digital state without imitating glass, plastic, or artificial 3D lighting.'
  },
  {
    number: '03',
    kanji: '減',
    title: 'Subtractive Engineering (Gen)',
    subtitle: 'Perfection achieved by removal',
    description: 'Every byte, DOM element, border, and animation must justify its existence. If an element can be removed without losing clarity, it is deleted.'
  },
  {
    number: '04',
    kanji: '韻',
    title: 'Tactile Motion & Rhythm (In)',
    subtitle: 'Subtle motion in harmony with intent',
    description: 'Transitions should mirror physical inertia—soft, instantaneous, and muted—never loud, distracting, or performative.'
  }
];

export const COLOPHON_DATA: ColophonInfo = {
  publication: 'Arifzyn Editorial Monograph & Portfolio',
  issue: 'Issue 01 — Volume 2026',
  year: '2026',
  typographyHeading: 'Newsreader Display (Variable Serif)',
  typographyBody: 'Plus Jakarta Sans (Sans Serif)',
  typographyMono: 'JetBrains Mono (Monospace Metadata)',
  palettes: [
    { name: 'Warm Ivory Canvas', hex: '#FAF8F5' },
    { name: 'Charcoal Ink', hex: '#1C1C1A' },
    { name: 'Muted Terracotta', hex: '#B85B42' },
    { name: 'Warm Clay / Sand', hex: '#EAE5DB' }
  ],
  framework: 'React 19, Vite 6, Tailwind CSS v4, Motion 12',
  buildTime: '2026.07.22',
  designer: 'Arifzyn Studio',
  locationCoordinates: '35.6762° N, 139.6503° E (Tokyo / Kyoto / Remote)'
};
