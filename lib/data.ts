// All projects, clips, counts and feedback below are demo content.
export const projects = [
  { id: 'afterimage', title: 'Afterimage', kind: 'Editorial design', image: '/media/afterimage.webp', alt: 'Cobalt blue Afterimage poster with folded paper', description: 'An editorial concept built around the persistence of an image after it leaves the screen. Oversized typography and a limited blue palette carry the idea across the cover and poster.' },
  { id: 'redline', title: 'Redline', kind: 'Art direction', image: '/media/redline.webp', alt: 'Red aluminium cans on dark stone', description: 'A beverage campaign concept with hard side light, a saturated red palette and spare compositions designed to hold up across print and social crops.' },
  { id: 'nightshift', title: 'Night Shift', kind: 'Motion stills', image: '/media/nightshift.webp', alt: 'Silhouette in a rain-soaked street at night', description: 'A short visual study in pace and contrast. Reflections, pools of light and pauses between cuts hold a nighttime sequence together.' },
];

export const clips = [
  { title: 'Showreel', image: '/media/nightshift.webp', src: '/media/reel.mp4' },
  { title: 'Afterimage', image: '/media/afterimage.webp', src: '/media/afterimage.mp4' },
  { title: 'Redline', image: '/media/redline.webp', src: '/media/redline.mp4' },
];

export const skills = [
  ['Photoshop', 'Image editing', 'adobe-photoshop'],
  ['Illustrator', 'Vector graphics', 'adobe-illustrator'],
  ['Premiere Pro', 'Video editing', 'adobe-premiere'],
  ['After Effects', 'Motion graphics', 'adobe-after-effects'],
  ['DaVinci Resolve', 'Colour grading', ''],
  ['Figma', 'Layout and prototyping', 'figma'],
];

export const metrics = [
  { label: 'Years of practice', value: null },
  { label: 'Projects delivered', value: null },
  { label: 'Clients worked with', value: null },
] satisfies { label: string; value: number | null }[];

export const testimonials = [
  { quote: 'The first cut gave us something concrete to react to. By the final round, every shot felt like it belonged.', name: '', role: 'Video editing' },
  { quote: 'The poster and the social crops felt like parts of the same design, even when we used them at very different sizes.', name: '', role: 'Graphic design' },
  { quote: 'We always knew what was ready to review and what was still in progress.', name: '', role: 'Project collaboration' },
];

export const processSteps = [
  ['Brief', 'Define the audience, format and deadline.'],
  ['Concept', 'Agree on a visual direction and a few reference frames.'],
  ['Design', 'Build the artwork and test it in its intended formats.'],
  ['Edit', 'Shape the sequence, sound and pacing through review cuts.'],
  ['Deliver', 'Export the agreed formats and hand over the source files.'],
];

// Add verified profiles before publishing.
export const socials: { label: string; href: string }[] = [];

export const education: { qualification: string; institution: string; period: string; details?: string }[] = [];

export const pastWork: { title: string; category: string; year?: string; details: string; href?: string }[] = [];
