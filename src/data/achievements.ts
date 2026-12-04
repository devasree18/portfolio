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
    id: 'odoo-hackathon',
    kind: 'Achievement',
    title: 'Odoo National-Level Hackathon — Finalist',
    issuer: 'Odoo India',
    detail: 'Selected as a national finalist in Gujarat, competing on end-to-end software problem-solving and rapid product execution.',
    tag: 'Gujarat • National Finalist',
  },
  {
    id: 'sih-prequalifier',
    kind: 'Achievement',
    title: 'Smart India Hackathon — Institutional Pre-Qualifier',
    issuer: 'Smart India Hackathon',
    detail: 'Qualified at the institutional level with a Blockchain Audit System designed for transparent and immutable record verification.',
    tag: 'Blockchain Audit System',
  },
  {
    id: 'hackerrank-fullstack',
    kind: 'Certification',
    title: 'Full-Stack Web Development Certification',
    issuer: 'HackerRank',
    detail: 'Verified proficiency across frontend, backend, and full-stack web application development fundamentals.',
    tag: 'Verified Skill',
  },
  {
    id: 'hackerrank-sql',
    kind: 'Certification',
    title: 'SQL Skill Certification',
    issuer: 'HackerRank',
    detail: 'Validated relational database querying, joins, aggregations, and structured data analysis skills.',
    tag: 'Verified Skill',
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
    id: 'leadership',
    number: '01',
    title: 'Leadership & Ownership',
    description:
      'Taking responsibility for the full lifecycle of a feature—from clarifying requirements and designing architecture to shipping and debugging.',
  },
  {
    id: 'collaboration',
    number: '02',
    title: 'Team Collaboration',
    description:
      'Working smoothly across frontend, backend, and design boundaries during hackathons and team builds with clean Git workflows.',
  },
  {
    id: 'communication',
    number: '03',
    title: 'Clear Communication',
    description:
      'Explaining technical trade-offs, API contracts, and system decisions concisely so teams stay aligned and move faster.',
  },
  {
    id: 'adaptability',
    number: '04',
    title: 'Adaptability',
    description:
      'Picking up new frameworks, databases, or blockchain tooling quickly when the problem domain demands a different stack.',
  },
  {
    id: 'problem-solving',
    number: '05',
    title: 'Problem-Solving',
    description:
      'Breaking ambiguous challenges into structured, testable engineering steps focused on reliability and real user value.',
  },
];
