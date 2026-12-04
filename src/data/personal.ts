export interface SocialProfile {
  label: string;
  url: string;
  placeholder: string;
  isConfigured: boolean;
}

export const personalData = {
  name: 'DEVA SREE M',
  shortName: 'DEVA SREE',
  initials: 'DS',
  terminalHandle: 'devasree@dev:~',
  role: 'Full Stack Developer (MERN Stack)',
  heroGreeting: "HELLO, I'M DEVA SREE.",
  heroHeadline: ['ENGINEERING', 'IDEAS INTO', 'DIGITAL REALITY.'],
  altHeadline: 'I BUILD DIGITAL PRODUCTS THAT SOLVE REAL PROBLEMS.',
  heroIntro:
    'Passionate Computer Science and Data Analytics student with hands-on experience in full-stack web development, backend systems, and AI-integrated applications.',
  supportingDescription:
    'Skilled in the MERN stack with a strong interest in software engineering, problem-solving, and scalable application development. Quick learner with strong teamwork, communication, and adaptability.',
  location: 'Coimbatore, Tamil Nadu, India',
  email: 'devasree536@gmail.com',
  phone: '+91 9123534577',
  availability: 'OPEN TO OPPORTUNITIES',
  identityCard: [
    { label: 'ROLE', value: 'FULL STACK DEVELOPER' },
    { label: 'LOCATION', value: 'COIMBATORE, INDIA' },
    { label: 'STACK', value: 'MERN & PYTHON / FLASK' },
    { label: 'STATUS', value: 'OPEN TO OPPORTUNITIES' },
  ],
  about: {
    heading: 'BEYOND THE CODE.',
    paragraphs: [
      'I am a Computer Science and Data Analytics undergraduate at KPR College of Arts Science and Research with hands-on internship experience across frontend and full-stack software development.',
      'My work spans building full-stack management systems, interactive student analytics dashboards, and real-time IoT monitoring solutions—combining clean UI/UX design with reliable backend architecture and database integration.',
    ],
    highlights: [
      {
        title: 'Full Stack Development',
        description: 'End-to-end delivery across React.js interfaces, REST APIs, Flask, and MERN stack workflows.',
      },
      {
        title: 'UI/UX & Responsive Design',
        description: 'FreeCodeCamp-certified responsive design focused on clear, user-centered interfaces.',
      },
      {
        title: 'Data & Backend Systems',
        description: 'Integrating SQL and MongoDB databases with interactive analytics dashboards.',
      },
      {
        title: 'Team Sports & Resilience',
        description: 'Zonal-level hockey player bringing discipline, team coordination, and adaptability to engineering.',
      },
    ],
  },
  socials: {
    github: {
      label: 'GitHub',
      url: 'https://github.com/devasree18',
      placeholder: 'https://github.com/devasree18',
      isConfigured: true,
    } satisfies SocialProfile,
    linkedin: {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/devasree-m-357aa6385',
      placeholder: 'https://www.linkedin.com/in/devasree-m-357aa6385',
      isConfigured: true,
    } satisfies SocialProfile,
  },
  resume: {
    fileName: 'Deva_Sree_M_Resume.pdf',
    url: '/Deva_Sree_M_Resume.pdf',
    isConfigured: true,
  },
  contactEndpoint: '',
} as const;
