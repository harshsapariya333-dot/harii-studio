export const HARII_PILLARS = [
  {
    code: '01',
    title: 'Design-Led Engineering',
    description:
      'Every layout starts with hierarchy, rhythm, and tactile visual balance before a single component is shipped.',
  },
  {
    code: '02',
    title: 'Motion With Purpose',
    description:
      'Physics-driven interactions, GSAP scroll choreography, and 60fps micro-transitions that guide user focus naturally.',
  },
  {
    code: '03',
    title: 'Pixel & Frame Precision',
    description:
      'From crisp vector typography and Photoshop retouching to rhythmic video cuts, every frame stays cohesive.',
  },
  {
    code: '04',
    title: 'End-to-End Execution',
    description:
      'Web development, frontend craft, visual design, and post-production handled under one unified creative direction.',
  },
]

export const HARII_SERVICES = [
  {
    id: 'website-development',
    code: '01',
    title: 'Professional Website Development',
    shortLabel: 'Website Dev',
    headline: 'High-impact business & brand websites built from the ground up.',
    description:
      'Custom-engineered websites tailored to your brand identity—combining clean architecture, responsive layouts across every viewport, fast load performance, and clear conversion journeys.',
    deliverables: [
      'Custom Marketing & Agency Websites',
      'Responsive Multi-Device Architecture',
      'Clean SEO & Performance Optimization',
      'Interactive Landing Page Systems',
    ],
    accent: '#F95927',
    featured: true,
  },
  {
    id: 'frontend-development',
    code: '02',
    title: 'Frontend Development',
    shortLabel: 'Frontend',
    headline: 'Fluid React interfaces, custom physics, and GSAP choreography.',
    description:
      'Modern component engineering with React, Vite, GSAP ScrollTrigger, and bespoke UI interactions—turning static designs into tactile, responsive digital experiences.',
    deliverables: [
      'React & Modern JavaScript UI',
      'GSAP ScrollTrigger & Timeline Motion',
      'Interactive Canvases & Physics Heroes',
      'Reusable Design-System Components',
    ],
    accent: '#1C58F2',
    featured: false,
  },
  {
    id: 'video-editing',
    code: '03',
    title: 'Video Editing',
    shortLabel: 'Video Editing',
    headline: 'Rhythmic storytelling, sharp pacing, and high-retention edits.',
    description:
      'Engaging commercial reels, product showcases, social short-form edits, and motion-backed cuts shaped with deliberate pacing, clean transitions, and balanced audio.',
    deliverables: [
      'Brand & Product Promo Reels',
      'Short-Form Vertical & Widescreen Cuts',
      'Kinetic Title & Motion Graphics',
      'Color Balance & Clean Audio Sync',
    ],
    accent: '#B7F31C',
    featured: false,
  },
  {
    id: 'graphic-design',
    code: '04',
    title: 'Graphic Design',
    shortLabel: 'Graphic Design',
    headline: 'Bold visual identities, social creatives, and editorial layouts.',
    description:
      'Distinctive visual systems built on strong typography, balanced grids, and memorable color palettes—from brand marks and campaign posters to digital creatives.',
    deliverables: [
      'Logo Marks & Brand Visual Systems',
      'Social Media Campaign Graphics',
      'Posters, Key Art & Pitch Decks',
      'Typography & Color Direction',
    ],
    accent: '#F64695',
    featured: false,
  },
  {
    id: 'photoshop-editing',
    code: '05',
    title: 'Photoshop Editing',
    shortLabel: 'Photoshop',
    headline: 'Seamless compositing, retouching, and high-impact visuals.',
    description:
      'Precision image manipulation, clean background cutouts, product lighting enhancement, color grading, and scroll-stopping thumbnails or hero artwork.',
    deliverables: [
      'Product Retouching & Enhancement',
      'Multi-Layer Photo Compositing',
      'Color Grading & Mood Matching',
      'Custom Thumbnails & Key Visuals',
    ],
    accent: '#F7D233',
    featured: false,
  },
  {
    id: 'creative-digital-solutions',
    code: '06',
    title: 'Creative Digital Solutions',
    shortLabel: 'Digital Solutions',
    headline: 'Bespoke interactive concepts that set your brand apart.',
    description:
      'Hybrid creative problem-solving combining web engineering, motion prototypes, interactive brand playgrounds, and custom visual assets built around your exact goal.',
    deliverables: [
      'Interactive Concept Prototypes',
      'Custom Brand Launch Experiences',
      'Cross-Media Visual Toolkits',
      'Tailored Creative Direction',
    ],
    accent: '#F95927',
    featured: true,
  },
]

export const HARII_PROJECTS = [
  {
    id: 'pendulum-hero-studio',
    title: 'HARII — Interactive Studio Website',
    category: 'Web & Frontend',
    kindLabel: 'Live Website · Interactive Build',
    year: 'Featured Build',
    summary:
      'Custom creative studio website featuring a real-time physics pendulum split-wipe hero, grab-and-throw interaction, GSAP scroll choreography, service showcase, and an integrated contact brief builder.',
    stack: ['React 19', 'Vite', 'GSAP ScrollTrigger', 'Custom Physics & CSS'],
    highlights: [
      'Real-time angular pendulum physics with elastic cord stretch and half-plane clip-path wiping at 60fps',
      'Cohesive dark editorial studio layout covering About, 6 Services, Selected Work, and Contact',
      'Responsive navigation, smooth scroll reveal animations, and interactive project inspector',
    ],
    image: null,
    isLiveHero: true,
    presetAction: 'agency',
  },
  {
    id: 'lion-low-poly',
    title: 'Low-Poly Lion Illustration',
    category: 'Illustration & Art',
    kindLabel: 'Vector Art · Low-Poly',
    year: 'Selected Work',
    summary:
      'Hand-triangulated geometric lion portrait built with warm amber, ochre, and deep espresso facets against a dark charcoal backdrop.',
    stack: ['Adobe Illustrator', 'Low-Poly Vector', 'Color Faceting', 'Key Art'],
    highlights: [
      'Hundreds of individually colored triangular vector facets for natural form and depth',
      'Balanced warm gold-to-shadow lighting gradient across the mane and snout',
      'Clean dark charcoal framing built for posters, prints, and editorial displays',
    ],
    image: '/images/lion-low-poly.jpg',
    imageAlt:
      'Geometric low-poly lion portrait illustration composed of warm amber, gold, and brown triangles on a dark charcoal background',
    mediaBg: '#231F20',
    mediaFit: 'contain',
    isLiveHero: false,
  },
  {
    id: 'portrait-low-poly',
    title: 'Low-Poly Portrait Study',
    category: 'Illustration & Art',
    kindLabel: 'Digital Portrait · Low-Poly',
    year: 'Selected Work',
    summary:
      'Detailed polygonal portrait study sculpted with crisp light-and-shadow planes, floating geometric shards, and a dramatic dark studio vignette.',
    stack: ['Adobe Illustrator', 'Portrait Vector', 'Triangulation', 'Digital Art'],
    highlights: [
      'Precise facial plane mapping capturing expression, highlights, and skin tone transitions',
      'Shattered triangular edge accents adding motion and modern poster energy',
      'Matching dark charcoal studio background for cohesive gallery presentation',
    ],
    image: '/images/portrait-low-poly.jpg',
    imageAlt:
      'Low-poly polygonal portrait artwork with realistic facial shading and floating geometric shards on a dark background',
    mediaBg: '#231F20',
    mediaFit: 'contain',
    isLiveHero: false,
  },
  {
    id: 'porsche-gt3-rs',
    title: 'Porsche 911 GT3 RS Poster',
    category: 'Posters & Ads',
    kindLabel: 'Editorial Poster · Automotive',
    year: 'Selected Work',
    summary:
      'Editorial automotive campaign poster pairing bold layered display typography with a reflective floor composition and cohesive emerald-green accents.',
    stack: ['Photoshop', 'Typography', 'Photo Compositing', 'Poster Design'],
    highlights: [
      'Layered vertical display headline integrated cleanly behind the vehicle silhouette',
      'Realistic glossy floor reflection and atmospheric mist blending',
      'Cohesive green, white, and cool slate color palette anchored with brand crest and copy',
    ],
    image: '/images/porsche-gt3-rs.jpg',
    imageAlt:
      'White and green Porsche 911 GT3 RS automotive poster with tall green display typography and glossy reflection',
    mediaBg: 'linear-gradient(135deg, #9eb2b4 0%, #dfe6ec 55%, #b6c5c9 100%)',
    mediaFit: 'contain',
    isLiveHero: false,
  },
  {
    id: 'nivea-campaign',
    title: 'Nivea Body Milk Campaign',
    category: 'Posters & Ads',
    kindLabel: 'Social Ad · Product Visual',
    year: 'Selected Work',
    summary:
      'Vibrant purple product advertisement designed for social campaigns—featuring a 3D-style pedestal stage, floating glass spheres, and crisp feature cards.',
    stack: ['Photoshop', 'Product Ad', 'Color Grading', 'Social Creative'],
    highlights: [
      'Color-matched lighting and pedestal staging tailored to the bottle silhouette',
      'Oversized subtle background wordmark creating depth behind the product',
      'Clean frosted benefit callouts highlighting key skincare features at a glance',
    ],
    image: '/images/nivea-campaign.jpg',
    imageAlt:
      'Vibrant purple Nivea Body Milk product advertisement on a cylindrical pedestal with floating spheres and feature badges',
    mediaBg: 'linear-gradient(135deg, #d78dff 0%, #bb03ff 55%, #9c0ed2 100%)',
    mediaFit: 'contain',
    isLiveHero: false,
  },
  {
    id: 'luxury-interior-brochure',
    title: 'Luxury Interior Brochure',
    category: 'Print & Branding',
    kindLabel: 'Editorial Print · Tri-Fold Mockup',
    year: 'Selected Work',
    summary:
      'Editorial tri-fold brochure layout for a luxury interior design studio, pairing warm sand-beige accents, arched photo frames, and balanced architectural typography.',
    stack: ['Layout Design', 'Brochure Print', 'Mockup Presentation', 'Editorial'],
    highlights: [
      'Sophisticated neutral sand-and-ivory palette complementing architectural photography',
      'Clean arched image masking and structured multi-panel spread hierarchy',
      'Photorealistic angled overhead mockup showing front cover and interior spread',
    ],
    image: '/images/luxury-interior-brochure.jpg',
    imageAlt:
      'Overhead mockup of a Luxury Interior Design tri-fold brochure featuring warm beige neoclassical living room spreads',
    mediaBg: '#F4F4F4',
    mediaFit: 'contain',
    isLiveHero: false,
  },
  {
    id: 'design-studio-cards',
    title: 'Design Studio Visiting Card',
    category: 'Print & Branding',
    kindLabel: 'Brand Identity · Print Mockup',
    year: 'Selected Work',
    summary:
      'Modern front-and-back business card concept featuring a geometric hexagon mark, low-poly white texture, and crisp cyan brand accents.',
    stack: ['Brand Identity', 'Print Design', 'Logo Mark', 'Card Mockup'],
    highlights: [
      'Minimal geometric hexagonal logo mark paired with sharp studio typography',
      'Subtle polygonal white background texture for tactile print depth',
      'Clear front/back visual hierarchy presented in a floating studio mockup',
    ],
    image: '/images/design-studio-cards.jpg',
    imageAlt:
      'Floating mockup of front and back Design Studio business cards with geometric teal and white polygonal pattern',
    mediaBg: '#666b70',
    mediaFit: 'cover',
    isLiveHero: false,
  },
]
