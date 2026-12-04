export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  technologies: string[];
  highlights: string[];
  architecture: string;
  githubUrl: string; // Leave empty until real repository URL is provided
  liveUrl: string; // Leave empty until real live URL is provided
  accent: 'lime' | 'violet';
}

export const projectsData: Project[] = [
  {
    id: 'humanhub',
    number: '01',
    title: 'HumanHub',
    subtitle: 'AI-Free Social Platform',
    category: 'Full-Stack Web Application',
    description:
      'A social platform designed to enable user engagement through secure authentication, dynamic posting and commenting.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'JWT'],
    highlights: [
      'JWT-based authentication',
      'React Context API for global state management',
      'Backend API routing',
      'Dynamic posts and comments',
      'Full-stack application architecture',
    ],
    architecture:
      'Client built with React.js and Context API communicating with an Express.js REST API layer, protected by stateless JWT middleware and backed by MongoDB collections for users, posts, and comments.',
    githubUrl: '',
    liveUrl: '',
    accent: 'lime',
  },
  {
    id: 'blue-carbon',
    number: '02',
    title: 'Blockchain-Based Blue Carbon Platform',
    subtitle: 'Decentralized Carbon Credit Auditing',
    category: 'Web3 & Environmental Tech',
    description:
      'A decentralized platform designed for transparent and immutable tracking and auditing of ocean-sequestered carbon credits.',
    technologies: ['Solidity', 'Web3.js / Ethers.js', 'React.js', 'Node.js', 'Tailwind CSS', 'Hardhat'],
    highlights: [
      'Blockchain-based tracking',
      'Immutable transaction records',
      'Smart contract integration',
      'React-based data dashboard',
      'Environmental metric visualization',
    ],
    architecture:
      'Solidity smart contracts compiled and tested with Hardhat, connected to a React.js dashboard via Ethers.js / Web3.js and supported by Node.js services for transparent carbon credit verification.',
    githubUrl: '',
    liveUrl: '',
    accent: 'violet',
  },
  {
    id: 'personal-portfolio',
    number: '03',
    title: 'Personal Portfolio',
    subtitle: 'Engineering Identity & Architecture Showcase',
    category: 'Frontend Engineering',
    description:
      'A high-performance single-page portfolio showcasing project architecture, technical capabilities and development workflows.',
    technologies: ['React.js', 'Tailwind CSS', 'Vite', 'Vercel'],
    highlights: [
      'Modular component architecture',
      'Responsive design',
      'Optimized asset bundling',
      'Deployment using Vercel',
    ],
    architecture:
      'Built on React.js, TypeScript, Vite, and Tailwind CSS with centralized data modules, accessible motion primitives, and chunked production builds configured for Vercel.',
    githubUrl: '',
    liveUrl: '',
    accent: 'lime',
  },
];
