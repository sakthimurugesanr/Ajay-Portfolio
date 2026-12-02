const colourPsychologyPath = "/assets/works/Carousel%20Poster's-20261202T153243Z-1-001/Carousel%20Poster_s/Color%20Psychology";

export const colourPsychologySlides = [
  { number: 2, color: 'Blue', alt: 'Blue sculpted portrait beside a list of emotions associated with blue' },
  { number: 4, color: 'Black', alt: 'Black sculpted portrait beside words including power and elegance' },
  { number: 5, color: 'Red', alt: 'Red sculpted portrait beside words including love and energy' },
  { number: 6, color: 'Yellow', alt: 'Yellow sculpted portrait beside words including optimism and happiness' },
  { number: 10, color: 'Green', alt: 'Green sculpted portrait beside words including growth and harmony' },
  { number: 11, color: 'Purple', alt: 'Purple sculpted portrait beside words including creativity and imagination' },
].map(slide => ({ ...slide, src: `${colourPsychologyPath}/${slide.number}.png` }));

// Featured projects.
export const projects = [
  {
    id: 'colour-psychology',
    title: 'Colour Psychology',
    kind: 'Carousel design',
    image: colourPsychologySlides[0].src,
    alt: colourPsychologySlides[0].alt,
    description: 'Six slides exploring how colour communicates different feelings in visual design.',
  },
  {
    id: 'brand',
    title: 'Brand',
    kind: 'Carousel design',
    image: "/assets/works/Carousel%20Poster's-20261202T153243Z-1-001/Carousel%20Poster_s/Brand/1.png",
    alt: 'Brand carousel cover with bold gradient lettering',
    description: 'A carousel cover about how a brand communicates its story and promise across customer interactions.',
  },
  {
    id: 'build-a-brand',
    title: 'Build a Brand That Speaks',
    kind: 'Poster design',
    image: "/assets/works/Poster's-20261202T153255Z-1-001/Poster_s/IMG-20251205-WA0023.jpg",
    alt: 'Four-panel branding poster pairing black-and-white portraits with short statements about brands',
    description: 'A four-panel poster about building a clear, consistent brand voice.',
  },
];

export const skills = [
  ['Adobe Photoshop', 'Image editing', 'adobe-photoshop'],
  ['Adobe Illustrator', 'Vector graphics', 'adobe-illustrator'],
  ['Adobe Premiere Pro', 'Video editing', 'adobe-premiere'],
  ['Adobe After Effects', 'Motion graphics', 'adobe-after-effects'],
  ['Canva', 'Social media design', ''],
];

export const metrics = [
  { label: 'Years of practice', value: null },
  { label: 'Projects delivered', value: null },
  { label: 'Clients worked with', value: null },
] satisfies { label: string; value: number | null }[];

export const processSteps = [
  ['Define the brief', 'Identify the audience, the message, and where the work needs to live.'],
  ['Set the direction', 'Use references and early concepts to agree on the visual language.'],
  ['Build the work', 'Develop layouts, motion, or edits and test them in their intended formats.'],
  ['Refine through review', 'Use feedback to sharpen the hierarchy, pacing, and details.'],
  ['Prepare the handoff', 'Check the final files and export the versions agreed in the brief.'],
];

// Add verified profiles before publishing.
export const socials: { label: string; href: string }[] = [];

export const experience = [
  {
    period: '2025',
    role: 'Graphic Designer & Video Editor',
    company: 'THE FOKXX COMPANY',
    description: 'Spent one year designing branded graphics and social media content and editing videos that supported the company’s visual identity.',
  },
  {
    period: '2022–2023',
    role: 'Payment Posting',
    company: 'Access HealthCare',
    description: 'Worked in health insurance payment posting for 1.8 years. I bring the analytical skills, attention to detail, and project management experience I developed there to my design work.',
  },
];

export const education = [
  { qualification: 'Bachelor of Commerce', institution: 'Angappa College of Arts & Science', period: 'July 2018 – April 2021' },
  { qualification: 'HSC', institution: 'City Corporation Hr. Sec. School', period: 'June 2018 – April 2019' },
  { qualification: 'SSLC', institution: 'St’Anns Matric Hr. Sec. School', period: 'June 2016 – April 2017' },
];
