export interface JourneyEntry {
  id: string;
  period: string;
  title: string;
  organization: string;
  location: string;
  type: 'Education' | 'Engineering Milestone';
  description: string;
  focusPoints: string[];
}

export const journeyData: JourneyEntry[] = [
  {
    id: 'kpr-bsc',
    period: 'June 2025 – May 2027',
    title: 'B.Sc. Computer Science with Data Analytics',
    organization: 'KPR College of Arts Science and Research',
    location: 'Coimbatore, Tamil Nadu',
    type: 'Education',
    description:
      'Pursuing undergraduate studies combining core computer science fundamentals with data analytics, database systems, and software engineering principles.',
    focusPoints: [
      'Data Analytics & SQL querying',
      'Core programming in Java, Python, and JavaScript',
      'Database design & system problem-solving',
    ],
  },
  {
    id: 'fullstack-practice',
    period: 'Ongoing',
    title: 'Full-Stack Web & API Engineering',
    organization: 'Independent Product Development',
    location: 'Coimbatore, Tamil Nadu',
    type: 'Engineering Milestone',
    description:
      'Building end-to-end web applications from component architecture and responsive UI to REST APIs, JWT authentication, and database integration.',
    focusPoints: [
      'React.js, Tailwind CSS & Vite frontend workflows',
      'Node.js & Express.js REST API development',
      'MongoDB, PostgreSQL, MySQL & Supabase',
    ],
  },
  {
    id: 'hackathons-web3',
    period: 'National & Institutional Competitions',
    title: 'Hackathons & Applied Systems',
    organization: 'Odoo Hackathon & Smart India Hackathon',
    location: 'India',
    type: 'Engineering Milestone',
    description:
      'Collaborating under time constraints to architect practical solutions, including a blockchain-based audit system and full-stack product prototypes.',
    focusPoints: [
      'Odoo National-Level Hackathon — Finalist (Gujarat)',
      'Smart India Hackathon — Institutional Pre-Qualifier',
      'Blockchain & Solidity smart contract prototyping',
    ],
  },
];
