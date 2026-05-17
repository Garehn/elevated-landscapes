// Site imagery — locally hosted, generated for the studio.
// Files live in /public/images/{slot}.jpg.

const local = (slot: string) => `/images/${slot}.jpg`;

export const images = {
  hero: {
    src: local('hero'),
    alt: 'Wide cinematic view of an Illawarra escarpment garden at golden hour — retained terraces, bluestone paving, mature plantings',
  },
  intro: {
    src: local('intro'),
    alt: 'A peaceful gravel path winding through a designed Illawarra garden',
  },
  service_design: {
    src: local('service_design'),
    alt: 'A landscape architect’s desk: hand-drawn masterplan, planting palette swatches, sample bluestone',
  },
  service_build: {
    src: local('service_build'),
    alt: 'A landscape crew laying bluestone pavers on a retaining wall during a Wollongong escarpment build',
  },
  service_planting: {
    src: local('service_planting'),
    alt: 'Hands in gardening gloves planting a young magnolia in rich dark soil',
  },
  service_care: {
    src: local('service_care'),
    alt: 'A meticulously maintained Illawarra garden — crisp lawn, clipped buxus, mature jacaranda',
  },
  process_consult: {
    src: local('process_consult'),
    alt: 'A landscape designer walking a steep Wollongong block with a clipboard',
  },
  process_design: {
    src: local('process_design'),
    alt: 'A garden masterplan drawing in progress on a drafting table, with section details for retained terraces',
  },
  process_build: {
    src: local('process_build'),
    alt: 'Active landscape construction site on an escarpment block — engineered retaining wall, fresh soil, bagged plants',
  },
  process_care: {
    src: local('process_care'),
    alt: 'A gardener hand-pruning a mature camellia hedge in autumn light',
  },
  about: {
    src: local('about'),
    alt: 'A mature designed Illawarra garden at golden hour — dry-stone walls, ornamental grasses, eucalypts',
  },
  portfolio_1: {
    src: local('portfolio_1'),
    alt: 'A contemporary Thirroul escarpment garden at dusk with bluestone retaining and a feature tree',
  },
  portfolio_2: {
    src: local('portfolio_2'),
    alt: 'A relaxed coastal garden in Austinmer with native planting and a weathered timber deck',
  },
  portfolio_3: {
    src: local('portfolio_3'),
    alt: 'A terraced Mount Pleasant rear garden — retained levels with bluestone pavers and a fiddle-leaf fig',
  },
  portfolio_4: {
    src: local('portfolio_4'),
    alt: 'A grand Helensburgh garden with mature jacarandas and a wide buffalo lawn',
  },
  // Before / after pairs
  ba1_before: {
    src: local('ba1_before'),
    alt: 'A neglected Thirroul front yard before landscaping — patchy lawn, cracked path, weeds',
  },
  ba1_after: {
    src: local('ba1_after'),
    alt: 'The same Thirroul front yard after landscaping — retained terraces, crisp lawn, bluestone path',
  },
  ba2_before: {
    src: local('ba2_before'),
    alt: 'A tired Mount Pleasant terrace courtyard before renovation — cracked bricks, dead pots, peeling paint',
  },
  ba2_after: {
    src: local('ba2_after'),
    alt: 'The same Mount Pleasant courtyard renovated — bluestone pavers, climbing jasmine, built-in timber bench',
  },
  ba3_before: {
    src: local('ba3_before'),
    alt: 'A neglected Helensburgh entry path before renovation — cracked stepping stones, weeds, dying buxus',
  },
  ba3_after: {
    src: local('ba3_after'),
    alt: 'The same Helensburgh entry renovated — crisp bluestone path, low buxus hedging, standard frangipani',
  },
  // Jobs slider
  slider_1: { src: local('slider_1'), alt: 'Modern Thirroul terrace at dusk with up-lighting and a water feature' },
  slider_2: { src: local('slider_2'), alt: 'Native Austinmer poolside garden with grass trees and sandstone coping' },
  slider_3: { src: local('slider_3'), alt: 'Formal parterre garden with central olive tree and gravel terrace' },
  slider_4: { src: local('slider_4'), alt: 'Productive kitchen garden with raised hardwood beds and espaliered citrus' },
  slider_5: { src: local('slider_5'), alt: 'Stanwell Park ocean-facing deck with native planting' },
  slider_6: { src: local('slider_6'), alt: 'Helensburgh garden vista bordered by jacarandas in full bloom' },
};

export type ImageRef = keyof typeof images;
