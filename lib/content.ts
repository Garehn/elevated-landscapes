export const studio = {
  name: 'Elevated Landscapes & Construction',
  short: 'Elevated',
  subtitle: 'Landscapes & Construction',
  tagline: 'Gardens that hold time.',
  email: 'studio@elevatedlandscapes.com.au',
  phone: '+61 2 4200 0000',
  area: 'Wollongong · Thirroul · Helensburgh · the Illawarra',
};

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/process', label: 'Process' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Request a quote' },
];

export const home = {
  hero: {
    eyebrow: 'Landscape design, build & construction · Wollongong',
    title: 'Gardens that hold time.',
    sub: 'A Wollongong studio designing and building considered outdoor spaces across the Illawarra — escarpment terraces, ocean-facing decks, retained gardens on steep ground.',
  },
  intro:
    'We design and build gardens that settle into a place — quiet compositions of stone, timber, water and planting, on ground that is rarely flat. Our build crews handle the structural work most studios subcontract: retaining walls, footings, decks, drainage. The work is slow on purpose. We take on a small number of projects each year, and we stay with them until the planting has rooted.',
  pullQuote:
    'A good garden is the one you forget you have. It is simply there, becoming itself.',
  testimonial: {
    quote:
      'They listened first, drew second, dug third. The retaining work alone was a year of design, and two years on the garden is still the best thing we did to the house.',
    author: 'Eleanor M.',
    project: 'Thirroul — escarpment garden and retaining structure',
  },
};

// The six core capabilities. Shown on the home page near the top.
export const coreServices = [
  {
    id: 'design',
    title: 'Landscape Design',
    body: 'Site survey, master plan and planting design — measured drawings, not mood boards. We work the contour of steep blocks where most plans give up.',
    icon: 'design' as const,
  },
  {
    id: 'hardscape',
    title: 'Hardscape & Structural Build',
    body: 'Retaining walls, footings, paving, timber decks, pergolas and outdoor structures. Engineered for escarpment blocks where it matters.',
    icon: 'hardscape' as const,
  },
  {
    id: 'planting',
    title: 'Planting & Horticulture',
    body: 'Trees, hedges and garden beds — plant palettes built for Illawarra soil and salt-laden coastal air.',
    icon: 'planting' as const,
  },
  {
    id: 'turf',
    title: 'Lawn & Turf',
    body: 'New lawn installation, renovation and a quarterly care programme.',
    icon: 'turf' as const,
  },
  {
    id: 'irrigation',
    title: 'Irrigation & Drainage',
    body: 'Smart drip and spray systems, stormwater detention and subsurface drainage — especially the drainage, on Illawarra ground.',
    icon: 'irrigation' as const,
  },
  {
    id: 'lighting',
    title: 'Garden Lighting',
    body: 'Low-voltage path, feature and architectural lighting — designed and installed.',
    icon: 'lighting' as const,
  },
];

export type CoreServiceIcon = (typeof coreServices)[number]['icon'];

export const services = [
  {
    id: 'design',
    title: 'Garden Design',
    body: 'Site survey, master plan, planting design, and full documentation. We work in measured drawings, not mood boards — and on the steep Illawarra blocks we know from years of building on them. You leave with a plan you could hand to any builder; ideally hand it to us.',
    image: 'service_design' as const,
  },
  {
    id: 'build',
    title: 'Landscape & Structural Build',
    body: 'Retaining walls, footings, stonework, carpentry, drainage, irrigation, lighting. Our crews do the structural work most studios subcontract — engineered retaining is half the job on the escarpment. Materials chosen for coastal air: hardwood, bluestone, marine-grade steel, lime mortar.',
    image: 'service_build' as const,
  },
  {
    id: 'planting',
    title: 'Planting & Horticulture',
    body: 'Plant palettes built for the Illawarra: salt-tolerant for the coast, fire-tolerant near the escarpment bushland, structural enough to hold soil on a slope. We grow on key specimens at our nursery so they go in mature. Soil first, plants second.',
    image: 'service_planting' as const,
  },
  {
    id: 'care',
    title: 'Ongoing Care',
    body: 'Quarterly visits to edit, prune, feed, and replant. A new garden is half-finished on the day it is planted. Our care plans hold it in shape while it grows in.',
    image: 'service_care' as const,
  },
];

export const process = [
  {
    n: '01',
    title: 'Consultation',
    body: 'A site visit and a long conversation. We walk the block — usually uphill — look at the house, and ask how you live. By the end we know whether the project is right for both of us.',
    image: 'process_consult' as const,
  },
  {
    n: '02',
    title: 'Design',
    body: 'Survey, concept, master plan, planting plan, lighting plan, structural detail for the retained sections. Two formal presentations and as many conversations between as the work needs. You sign off before we cost the build.',
    image: 'process_design' as const,
  },
  {
    n: '03',
    title: 'Build',
    body: 'Programmed across structure, stone, soil and planting. One project lead on site every day. Weekly client updates with photographs. We finish what we start.',
    image: 'process_build' as const,
  },
  {
    n: '04',
    title: 'Care',
    body: 'The first year is the one that matters. We visit quarterly, edit the planting, and replace anything that does not establish. By year two the garden is yours to enjoy.',
    image: 'process_care' as const,
  },
];

export const portfolio = [
  {
    id: 'thirroul-escarpment',
    title: 'Escarpment garden & retaining',
    location: 'Thirroul, NSW',
    year: '2024',
    image: 'portfolio_1' as const,
  },
  {
    id: 'austinmer-coastal',
    title: 'Coastal garden',
    location: 'Austinmer, NSW',
    year: '2023',
    image: 'portfolio_2' as const,
  },
  {
    id: 'mount-pleasant-terrace',
    title: 'Terraced rear garden',
    location: 'Mount Pleasant, NSW',
    year: '2023',
    image: 'portfolio_3' as const,
  },
  {
    id: 'helensburgh-grounds',
    title: 'Grounds & meadow',
    location: 'Helensburgh, NSW',
    year: '2022',
    image: 'portfolio_4' as const,
  },
];

export const recentJobs = [
  { image: 'slider_1' as const, caption: 'Thirroul — escarpment terrace at dusk' },
  { image: 'slider_2' as const, caption: 'Austinmer — coastal native poolside' },
  { image: 'slider_3' as const, caption: 'Figtree — parterre & olive' },
  { image: 'slider_4' as const, caption: 'North Wollongong — kitchen garden' },
  { image: 'slider_5' as const, caption: 'Stanwell Park — ocean-facing deck' },
  { image: 'slider_6' as const, caption: 'Helensburgh — jacaranda vista' },
  { image: 'portfolio_1' as const, caption: 'Thirroul — retained front garden' },
  { image: 'portfolio_3' as const, caption: 'Mount Pleasant — terrace' },
];

export const beforeAfters = [
  {
    id: 'ba1',
    label: 'Thirroul — front garden',
    before: 'ba1_before' as const,
    after: 'ba1_after' as const,
  },
  {
    id: 'ba2',
    label: 'Mount Pleasant — terrace',
    before: 'ba2_before' as const,
    after: 'ba2_after' as const,
  },
  {
    id: 'ba3',
    label: 'Helensburgh — entry',
    before: 'ba3_before' as const,
    after: 'ba3_after' as const,
  },
];

export const about = {
  lead:
    'Elevated is a landscape design, build and construction studio based in Wollongong. We take on a small number of projects a year across the Illawarra, and we look after them long after the planting is in.',
  body: [
    'The studio was founded on a simple idea: that a garden on Illawarra ground is a piece of architecture, a piece of civil engineering, a piece of agriculture, and a piece of someone\'s home — and it deserves to be handled with all four in mind.',
    'We draw in measured plans. We build with crews we have worked with for years — including our own structural crew, so the retaining walls and footings are not subcontracted at the last hour. We plant from a nursery we run ourselves, so the trees that go in are not the ones that fit in a ute — they are the ones the garden needed.',
  ],
  pullQuote:
    'We are not the cheapest. We are not the fastest. We are the ones still on the phone in year three.',
  values: [
    {
      title: 'Materials that age',
      body: 'Hardwood, bluestone, marine-grade steel, lime mortar. Nothing the salt and slope will chew through in five years.',
    },
    {
      title: 'Soil first',
      body: 'Most failed gardens fail underground — especially on the escarpment. We spend the budget below grade where it counts.',
    },
    {
      title: 'Slow on purpose',
      body: 'We take six to eight projects a year. Yours is one of them or it is not — we will not stretch.',
    },
  ],
};

export const contact = {
  title: 'Request a quote',
  lead:
    'Tell us about the project. We reply to every enquiry within two business days. If we are not the right fit we will say so, and point you to someone who is.',
};
