export interface SocialProfile {
  label: string;
  url: string;
  placeholder: string;
  isConfigured: boolean;
}

export const personalData = {
  name: 'INDERASH M',
  shortName: 'INDERASH',
  role: 'Full-Stack Developer | Software Engineer | Problem Solver',
  heroGreeting: "HELLO, I'M INDERASH.",
  heroHeadline: ['ENGINEERING', 'IDEAS INTO', 'DIGITAL REALITY.'],
  altHeadline: 'I BUILD DIGITAL PRODUCTS THAT SOLVE REAL PROBLEMS.',
  heroIntro:
    'Full-Stack Developer focused on building scalable applications, intuitive interfaces and reliable backend systems.',
  supportingDescription:
    "I'm a software developer passionate about building meaningful digital experiences, scalable web applications and intelligent software solutions. I work across frontend, backend and databases, turning ideas into functional products.",
  location: 'Coimbatore, Tamil Nadu, India',
  email: 'minderash@gmail.com',
  phone: '+91 6382860929',
  availability: 'OPEN TO OPPORTUNITIES',
  identityCard: [
    { label: 'ROLE', value: 'FULL-STACK DEVELOPER' },
    { label: 'LOCATION', value: 'INDIA' },
    { label: 'FOCUS', value: 'WEB APPLICATIONS' },
    { label: 'STATUS', value: 'OPEN TO OPPORTUNITIES' },
  ],
  about: {
    heading: 'BEYOND THE CODE.',
    paragraphs: [
      "I'm a software developer who enjoys transforming complex ideas into practical digital products. My interests span frontend engineering, backend architecture, database design and emerging technologies.",
      "I believe great software is not just about writing code. It's about solving problems, designing reliable systems and creating experiences that people enjoy using.",
    ],
    highlights: [
      {
        title: 'Full-Stack Development',
        description: 'End-to-end delivery across React interfaces, REST APIs, and relational/NoSQL databases.',
      },
      {
        title: 'Product-Oriented Thinking',
        description: 'Translating user needs into clear workflows, maintainable components, and purposeful UI.',
      },
      {
        title: 'System Architecture',
        description: 'Structuring modular frontends, stateless JWT auth flows, and clean API boundaries.',
      },
      {
        title: 'Problem-Solving & Learning',
        description: 'Applying data structures, analytics, and emerging tech to ship reliable software.',
      },
    ],
  },
  socials: {
    github: {
      label: 'GitHub',
      url: '', // Replace with your actual GitHub profile URL, e.g. 'https://github.com/inderash-m'
      placeholder: 'https://github.com/<your-username>',
      isConfigured: false,
    } satisfies SocialProfile,
    linkedin: {
      label: 'LinkedIn',
      url: '', // Replace with your actual LinkedIn profile URL, e.g. 'https://www.linkedin.com/in/inderash-m'
      placeholder: 'https://linkedin.com/in/<your-profile>',
      isConfigured: false,
    } satisfies SocialProfile,
  },
  resume: {
    fileName: 'Inderash_M_Resume.pdf',
    url: '/Inderash_M_Resume.pdf',
    // Set to true once Inderash_M_Resume.pdf is placed inside public/
    isConfigured: false,
  },
  // Optional: set a real Formspree / Web3Forms / backend endpoint URL for direct form submission.
  // When empty, the contact form validates inputs and opens a pre-filled mailto: link honestly.
  contactEndpoint: '',
} as const;
