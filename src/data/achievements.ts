export interface AchievementItem {
  id: string;
  kind: 'Achievement' | 'Certification';
  title: string;
  issuer: string;
  detail: string;
  tag: string;
}

export const achievementsData: AchievementItem[] = [
  {
    id: 'future-6-hackathon',
    kind: 'Achievement',
    title: 'Future 6.0 Hackathon — Runner-Up',
    issuer: 'Hackathon',
    detail: 'Secured Runner-Up position competing in rapid prototyping, problem-solving, and team execution.',
    tag: 'Runner-Up',
  },
  {
    id: 'freecodecamp-rwd',
    kind: 'Certification',
    title: 'Responsive Web Design Certification',
    issuer: 'FreeCodeCamp',
    detail: 'Completed comprehensive training in semantic HTML, modern CSS, flexbox, grid, and accessible responsive layouts.',
    tag: 'Verified Certification',
  },
  {
    id: '24hr-hackathon',
    kind: 'Achievement',
    title: '24-Hour Hackathon Participation',
    issuer: 'Hackathon',
    detail: 'Collaborated in a 24-hour sprint to ideate, build, and present a working software prototype.',
    tag: 'Rapid Prototyping',
  },
  {
    id: 'ai-chatgpt-workshop',
    kind: 'Certification',
    title: 'AI Tools & ChatGPT Workshop Completion',
    issuer: 'Workshop',
    detail: 'Completed hands-on training on integrating AI tools and prompt workflows into modern software tasks.',
    tag: 'AI-Integrated Workflows',
  },
  {
    id: 'public-speaking',
    kind: 'Certification',
    title: 'Public Speaking Certification',
    issuer: 'Certification',
    detail: 'Certified in structured presentation, clear communication, and stage confidence.',
    tag: 'Communication',
  },
  {
    id: 'zonal-hockey',
    kind: 'Achievement',
    title: 'Zonal Level Hockey & Technical Quiz',
    issuer: 'Sports & Academics',
    detail: 'Represented school in hockey at zonal level competitions and participated in technical quizzes.',
    tag: 'Team Sports & Quiz',
  },
];

export interface EngineeringQuality {
  id: string;
  number: string;
  title: string;
  description: string;
}

export const engineeringQualities: EngineeringQuality[] = [
  {
    id: 'problem-solving',
    number: '01',
    title: 'Problem-Solving Abilities',
    description:
      'Breaking complex full-stack and analytics requirements into structured, testable engineering steps.',
  },
  {
    id: 'leadership',
    number: '02',
    title: 'Leadership Acumen',
    description:
      'Taking ownership across internships, hackathons, and zonal team sports with calm accountability.',
  },
  {
    id: 'time-management',
    number: '03',
    title: 'Strategic Time Management',
    description:
      'Balancing academic studies, paid internships, and project deadlines without compromising quality.',
  },
  {
    id: 'communication',
    number: '04',
    title: 'Communication Skills',
    description:
      'Backed by Public Speaking certification—communicating technical ideas clearly across teams.',
  },
  {
    id: 'project-management',
    number: '05',
    title: 'Project Management',
    description:
      'Coordinating milestones from UI/UX design through backend APIs, database integration, and deployment.',
  },
];
