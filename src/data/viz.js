// Viz renders shown on the Viz page, Viz detail pages, and the home slideshow.
// `file` is the original PNG name inside "RENDERS COMPILED_POACHED".
// `slug` is the optimized output filename (public/images/viz/<slug>.webp).
// Years and YouTube IDs are placeholders — update them with the real ones.

const DEFAULT_YT = 'LXb3EKWsInQ';

export const vizProjects = {
  'khulshi-hills': { project: 'Khulshi Hills', year: 2026, youtubeId: DEFAULT_YT },
  'andarkilla-mosque': { project: 'Andarkilla Jam-e Mosque', year: 2026, youtubeId: DEFAULT_YT },
  'payrabandar-lighthouse': { project: 'Payrabandar Light House', year: 2026, youtubeId: DEFAULT_YT },
  'jcx-tree-house': { project: 'JCX Tree House', year: 2024, youtubeId: DEFAULT_YT },
  'maj-mizan-res': { project: 'Maj. Mizan Residence, Jolshiri', year: 2025, youtubeId: DEFAULT_YT },
  'odcj': { project: 'ODCJ', year: 2025, youtubeId: DEFAULT_YT },
  'navana-brentwood': { project: 'Navana Brentwood', year: 2024, youtubeId: DEFAULT_YT },
  'akbar-guest-house': { project: 'Akbar Guest House', year: 2024, youtubeId: DEFAULT_YT },
  'ah-gallery': { project: 'A&H Gallery', year: 2024, youtubeId: DEFAULT_YT },
  'cccl': { project: 'CCCL', year: 2024, youtubeId: DEFAULT_YT },
  'navana-windermere': { project: 'Navana 9A Windermere', year: 2024, youtubeId: DEFAULT_YT },
  'edison-desdemona': { project: 'Edison Desdemona', year: 2025, youtubeId: DEFAULT_YT },
  'brig-zahir-res': { project: 'Brig. Zahir Residence, Jolshiri', year: 2025, youtubeId: DEFAULT_YT },
  'jolshiri-interior': { project: 'Jolshiri Interior', year: 2025, youtubeId: DEFAULT_YT },
  'dncc': { project: 'DNCC', year: 2025, youtubeId: DEFAULT_YT },
};

// All renders from RENDERS COMPILED_POACHED, grouped by projectKey.
const rawRenders = [
  ['khulshi-hills', 'khulshi-hills-1', '11 KHULSHI HILLS (1).png'],
  ['khulshi-hills', 'khulshi-hills-2', '11 KHULSHI HILLS (2).png'],
  ['khulshi-hills', 'khulshi-hills-4', '11 KHULSHI HILLS (4).png'],
  ['khulshi-hills', 'khulshi-hills-5', '11 KHULSHI HILLS (5).png'],
  ['khulshi-hills', 'khulshi-hills-8', '11 KHULSHI HILLS (8).png'],
  ['khulshi-hills', 'khulshi-hills-9', '11 KHULSHI HILLS (9).png'],
  ['khulshi-hills', 'khulshi-hills-10', '11 KHULSHI HILLS (10).png'],
  ['khulshi-hills', 'khulshi-hills-11', '11 KHULSHI HILLS (11).png'],
  ['khulshi-hills', 'khulshi-hills-12', '11 KHULSHI HILLS (12).png'],
  ['khulshi-hills', 'khulshi-hills-13', '11 KHULSHI HILLS (13).png'],
  ['khulshi-hills', 'khulshi-hills-14', '11 KHULSHI HILLS (14).png'],
  ['khulshi-hills', 'khulshi-hills-15', '11 KHULSHI HILLS (15).png'],

  ['andarkilla-mosque', 'andarkilla-mosque-1', '15 ANDARKILLA JAM E MOSQUE (1).png'],
  ['andarkilla-mosque', 'andarkilla-mosque-2', '15 ANDARKILLA JAM E MOSQUE (2).png'],
  ['andarkilla-mosque', 'andarkilla-mosque-3', '15 ANDARKILLA JAM E MOSQUE (3).png'],
  ['andarkilla-mosque', 'andarkilla-mosque-4', '15 ANDARKILLA JAM E MOSQUE (4).png'],
  ['andarkilla-mosque', 'andarkilla-mosque-5', '15 ANDARKILLA JAM E MOSQUE (5).png'],
  ['andarkilla-mosque', 'andarkilla-mosque-6', '15 ANDARKILLA JAM E MOSQUE (6).png'],
  ['andarkilla-mosque', 'andarkilla-mosque-7', '15 ANDARKILLA JAM E MOSQUE (7).png'],
  ['andarkilla-mosque', 'andarkilla-mosque-8', '15 ANDARKILLA JAM E MOSQUE (8).png'],
  ['andarkilla-mosque', 'andarkilla-mosque-9', '15 ANDARKILLA JAM E MOSQUE (9).png'],
  ['andarkilla-mosque', 'andarkilla-mosque-10', '15 ANDARKILLA JAM E MOSQUE (10).png'],
  ['andarkilla-mosque', 'andarkilla-mosque-11', '15 ANDARKILLA JAM E MOSQUE (11).png'],
  ['andarkilla-mosque', 'andarkilla-mosque-12', '15 ANDARKILLA JAM E MOSQUE (12).png'],
  ['andarkilla-mosque', 'andarkilla-mosque-13', '15 ANDARKILLA JAM E MOSQUE (13).png'],
  ['andarkilla-mosque', 'andarkilla-mosque-14', '15 ANDARKILLA JAM E MOSQUE (14).png'],
  ['andarkilla-mosque', 'andarkilla-mosque-15', '15 ANDARKILLA JAM E MOSQUE (15).png'],

  ['payrabandar-lighthouse', 'payrabandar-lighthouse-1', '16 PAYRABANDAR LIGHT HOUSE (1).png'],
  ['payrabandar-lighthouse', 'payrabandar-lighthouse-2', '16 PAYRABANDAR LIGHT HOUSE (2).png'],
  ['payrabandar-lighthouse', 'payrabandar-lighthouse-3', '16 PAYRABANDAR LIGHT HOUSE (3).png'],
  ['payrabandar-lighthouse', 'payrabandar-lighthouse-4', '16 PAYRABANDAR LIGHT HOUSE (4).png'],
  ['payrabandar-lighthouse', 'payrabandar-lighthouse-5', '16 PAYRABANDAR LIGHT HOUSE (5).png'],
  ['payrabandar-lighthouse', 'payrabandar-lighthouse-6', '16 PAYRABANDAR LIGHT HOUSE (6).png'],
  ['payrabandar-lighthouse', 'payrabandar-lighthouse-7', '16 PAYRABANDAR LIGHT HOUSE (7).png'],

  ['jcx-tree-house', 'jcx-tree-house-2', '01 JCX TREE HOUSE (2).png'],
  ['jcx-tree-house', 'jcx-tree-house-5', '01 JCX TREE HOUSE (5).png'],

  ['maj-mizan-res', 'maj-mizan-res-2', '08 MAJ MIZAN RES JOLSHIRI (2).png'],
  ['maj-mizan-res', 'maj-mizan-res-3', '08 MAJ MIZAN RES JOLSHIRI (3).png'],
  ['maj-mizan-res', 'maj-mizan-res-4', '08 MAJ MIZAN RES JOLSHIRI (4).png'],
  ['maj-mizan-res', 'maj-mizan-res-5', '08 MAJ MIZAN RES JOLSHIRI (5).png'],
  ['maj-mizan-res', 'maj-mizan-res-6', '08 MAJ MIZAN RES JOLSHIRI (6).png'],
  ['maj-mizan-res', 'maj-mizan-res-7', '08 MAJ MIZAN RES JOLSHIRI (7).png'],
  ['maj-mizan-res', 'maj-mizan-res-8', '08 MAJ MIZAN RES JOLSHIRI (8).png'],
  ['maj-mizan-res', 'maj-mizan-res-9', '08 MAJ MIZAN RES JOLSHIRI (9).png'],
  ['maj-mizan-res', 'maj-mizan-res-10', '08 MAJ MIZAN RES JOLSHIRI (10).png'],
  ['maj-mizan-res', 'maj-mizan-res-11', '08 MAJ MIZAN RES JOLSHIRI (11).png'],
  ['maj-mizan-res', 'maj-mizan-res-12', '08 MAJ MIZAN RES JOLSHIRI (12).png'],
  ['maj-mizan-res', 'maj-mizan-res-13', '08 MAJ MIZAN RES JOLSHIRI (13).png'],
  ['maj-mizan-res', 'maj-mizan-res-14', '08 MAJ MIZAN RES JOLSHIRI (14).png'],

  ['odcj', 'odcj-1', '12 ODCJ (1).png'],
  ['odcj', 'odcj-2', '12 ODCJ (2).png'],
  ['odcj', 'odcj-3', '12 ODCJ (3).png'],
  ['odcj', 'odcj-4', '12 ODCJ (4).png'],
  ['odcj', 'odcj-5', '12 ODCJ (5).png'],
  ['odcj', 'odcj-6', '12 ODCJ (6).png'],
  ['odcj', 'odcj-7', '12 ODCJ (7).png'],
  ['odcj', 'odcj-8', '12 ODCJ (8).png'],
  ['odcj', 'odcj-9', '12 ODCJ (9).png'],

  ['navana-brentwood', 'navana-brentwood-1', '02 NAVANA BRENTWOOD (1).png'],
  ['navana-brentwood', 'navana-brentwood-2', '02 NAVANA BRENTWOOD (2).png'],
  ['navana-brentwood', 'navana-brentwood-3', '02 NAVANA BRENTWOOD (3).png'],

  ['akbar-guest-house', 'akbar-guest-house-1', '03 AKBAR GUEST HOUSE (1).png'],
  ['akbar-guest-house', 'akbar-guest-house-2', '03 AKBAR GUEST HOUSE (2).png'],
  ['akbar-guest-house', 'akbar-guest-house-3', '03 AKBAR GUEST HOUSE (3).png'],
  ['akbar-guest-house', 'akbar-guest-house-4', '03 AKBAR GUEST HOUSE (4).png'],
  ['akbar-guest-house', 'akbar-guest-house-5', '03 AKBAR GUEST HOUSE (5).png'],
  ['akbar-guest-house', 'akbar-guest-house-6', '03 AKBAR GUEST HOUSE (6).png'],
  ['akbar-guest-house', 'akbar-guest-house-7', '03 AKBAR GUEST HOUSE (7).png'],

  ['ah-gallery', 'ah-gallery-3', '04 A&H GALLERY (3).png'],
  ['ah-gallery', 'ah-gallery-4', '04 A&H GALLERY (4).png'],

  ['cccl', 'cccl-1', '05 CCCL (1).png'],
  ['cccl', 'cccl-9', '05 CCCL (9).png'],
  ['cccl', 'cccl-10', '05 CCCL (10).png'],
  ['cccl', 'cccl-11', '05 CCCL (11).png'],
  ['cccl', 'cccl-12', '05 CCCL (12).png'],
  ['cccl', 'cccl-13', '05 CCCL (13).png'],
  ['cccl', 'cccl-14', '05 CCCL (14).png'],
  ['cccl', 'cccl-15', '05 CCCL (15).png'],
  ['cccl', 'cccl-17', '05 CCCL (17).png'],

  ['navana-windermere', 'navana-windermere-1', '06 NAVANA 9A WINDERMERE (1).png'],
  ['navana-windermere', 'navana-windermere-2', '06 NAVANA 9A WINDERMERE (2).png'],
  ['navana-windermere', 'navana-windermere-3', '06 NAVANA 9A WINDERMERE (3).png'],
  ['navana-windermere', 'navana-windermere-4', '06 NAVANA 9A WINDERMERE (4).png'],
  ['navana-windermere', 'navana-windermere-5', '06 NAVANA 9A WINDERMERE (5).png'],

  ['edison-desdemona', 'edison-desdemona-1', '07 EDISON DESDEMONA (1).png'],
  ['edison-desdemona', 'edison-desdemona-2', '07 EDISON DESDEMONA (2).png'],
  ['edison-desdemona', 'edison-desdemona-3', '07 EDISON DESDEMONA (3).png'],
  ['edison-desdemona', 'edison-desdemona-4', '07 EDISON DESDEMONA (4).png'],
  ['edison-desdemona', 'edison-desdemona-5', '07 EDISON DESDEMONA (5).png'],
  ['edison-desdemona', 'edison-desdemona-6', '07 EDISON DESDEMONA (6).png'],
  ['edison-desdemona', 'edison-desdemona-7', '07 EDISON DESDEMONA (7).png'],
  ['edison-desdemona', 'edison-desdemona-8', '07 EDISON DESDEMONA (8).png'],

  ['brig-zahir-res', 'brig-zahir-res-1', '09 BRIG ZAHIR RES JOLSHIRI  (1).png'],
  ['brig-zahir-res', 'brig-zahir-res-2', '09 BRIG ZAHIR RES JOLSHIRI  (2).png'],
  ['brig-zahir-res', 'brig-zahir-res-3', '09 BRIG ZAHIR RES JOLSHIRI  (3).png'],
  ['brig-zahir-res', 'brig-zahir-res-4', '09 BRIG ZAHIR RES JOLSHIRI  (4).png'],
  ['brig-zahir-res', 'brig-zahir-res-5', '09 BRIG ZAHIR RES JOLSHIRI  (5).png'],

  ['jolshiri-interior', 'jolshiri-interior-1', '010 JOLSHIRI INTERIOR (1).png'],
  ['jolshiri-interior', 'jolshiri-interior-2', '010 JOLSHIRI INTERIOR (2).png'],
  ['jolshiri-interior', 'jolshiri-interior-3', '010 JOLSHIRI INTERIOR (3).png'],
  ['jolshiri-interior', 'jolshiri-interior-4', '010 JOLSHIRI INTERIOR (4).png'],

  ['dncc', 'dncc-1', '011 DNCC (1).png'],
  ['dncc', 'dncc-2', '011 DNCC (2).png'],
  ['dncc', 'dncc-3', '011 DNCC (3).png'],
  ['dncc', 'dncc-4', '011 DNCC (4).png'],
];

export const vizAllRenders = rawRenders.map(([projectKey, slug, file]) => ({
  projectKey,
  slug,
  file,
  ...vizProjects[projectKey],
}));

// The 20 tiles shown in the 4x5 grid on /viz.
const featuredGridSlugs = [
  'khulshi-hills-1',
  'andarkilla-mosque-10',
  'payrabandar-lighthouse-2',
  'jcx-tree-house-2',
  'maj-mizan-res-8',
  'odcj-2',
  'navana-brentwood-1',
  'akbar-guest-house-4',
  'ah-gallery-3',
  'cccl-1',
  'navana-windermere-2',
  'edison-desdemona-2',
  'brig-zahir-res-1',
  'jolshiri-interior-2',
  'dncc-2',
  'khulshi-hills-9',
  'andarkilla-mosque-14',
  'edison-desdemona-5',
  'maj-mizan-res-2',
  'payrabandar-lighthouse-5',
];

export const vizItems = featuredGridSlugs.map((slug) => vizAllRenders.find((r) => r.slug === slug));

// Slugs used for the 5-image home slideshow.
export const heroSlugs = [
  'khulshi-hills-1',
  'andarkilla-mosque-10',
  'payrabandar-lighthouse-2',
  'jcx-tree-house-2',
  'maj-mizan-res-8',
];

export function getVizProjectRenders(projectKey, excludeSlug) {
  return vizAllRenders.filter((r) => r.projectKey === projectKey && r.slug !== excludeSlug);
}

export const vizThumb = (slug) => `/images/viz/${slug}.webp`;
export const vizLarge = (slug) => `/images/viz/large/${slug}.webp`;
