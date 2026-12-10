// Placeholder projects — replace text and images when the real project
// material is ready. Main images live in public/images/projects/<id>.jpg,
// and placeholder gallery images live in public/images/projects/gallery-<01..12>.jpg.
// Ordered newest first: the first 4 appear in the home "Featured" section.

export const projects = [
  {
    id: 'riverside-residence',
    title: 'Riverside Residence',
    location: 'Dhaka, Bangladesh',
    year: 2026,
    type: 'Residential',
    description:
      'A three-storey family home that opens onto the river through a sequence of shaded terraces. Exposed brick and timber screens temper the climate while framing long views across the water.',
  },
  {
    id: 'courtyard-house',
    title: 'Courtyard House',
    location: 'Chattogram, Bangladesh',
    year: 2026,
    type: 'Residential',
    description:
      'Organised around a central planted courtyard, the house draws light and cross-ventilation deep into every room. A restrained palette of concrete, lime plaster and teak keeps the focus on light and shadow.',
  },
  {
    id: 'meridian-office',
    title: 'Meridian Office',
    location: 'Gulshan, Dhaka',
    year: 2025,
    type: 'Commercial',
    description:
      'A compact workplace tower with a perforated façade that filters the afternoon sun. Double-height social floors break up the stack and give each team a shared garden level.',
  },
  {
    id: 'lantern-pavilion',
    title: 'Lantern Pavilion',
    location: 'Sylhet, Bangladesh',
    year: 2025,
    type: 'Cultural',
    description:
      'A lightweight community pavilion that glows at night like a lantern. Its bamboo and polycarbonate shell can be assembled by local craftspeople in a matter of weeks.',
  },
  {
    id: 'hillside-retreat',
    title: 'Hillside Retreat',
    location: 'Bandarban, Bangladesh',
    year: 2024,
    type: 'Hospitality',
    description:
      'A cluster of cabins stepping down a forested slope, each oriented toward the valley. Raised on slender columns, the buildings touch the ground lightly and let the landscape flow beneath.',
  },
  {
    id: 'atelier-interior',
    title: 'Atelier Interior',
    location: 'Banani, Dhaka',
    year: 2024,
    type: 'Interior',
    description:
      'The conversion of an apartment floor into a quiet design studio. Custom joinery hides storage and services, leaving calm, flexible rooms washed with soft northern light.',
  },
];

export const projectImage = (id) => `/images/projects/${id}.jpg`;

// Returns 12 placeholder gallery images (3 rows x 4 columns) for a project.
// Replace with per-project image arrays when real project photos are ready.
export function projectGallery(id) {
  const index = Math.max(0, projects.findIndex((p) => p.id === id));
  return Array.from({ length: 12 }, (_, i) => {
    const num = ((i + index * 2) % 12) + 1;
    return {
      src: `/images/projects/gallery-${String(num).padStart(2, '0')}.jpg`,
      title: projects[index]?.title || 'Project',
      year: projects[index]?.year || '',
    };
  });
}
