export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  period: string;
  category: string;
  description: string;
  technologies: string[];
  highlights: string[];
  architecture: string;
  githubUrl: string;
  liveUrl: string;
  accent: 'lime' | 'violet';
}

export const projectsData: Project[] = [
  {
    id: 'smart-radar',
    number: '01',
    title: 'Smart Radar Detection & Alert System',
    subtitle: 'IoT Real-Time Object Monitoring',
    period: '09/2026 – Present',
    category: 'IoT & Real-Time Systems',
    description:
      'Built an IoT-based radar monitoring system for real-time object detection and alert signaling.',
    technologies: ['IoT', 'Sensors', 'Real-Time Monitoring', 'Alert System'],
    highlights: [
      'Real-time object detection pipeline',
      'Automated proximity alert triggers',
      'Live monitoring interface',
    ],
    architecture:
      'Sensor-driven IoT hardware stream paired with a real-time detection and alert monitoring layer.',
    githubUrl: 'https://github.com/devasree18',
    liveUrl: '',
    accent: 'lime',
  },
  {
    id: 'hospital-management',
    number: '02',
    title: 'Hospital Management System',
    subtitle: 'Full-Stack Administrative Platform',
    period: '03/2026 – 05/2026',
    category: 'Full-Stack Web App',
    description:
      'Developed a full-stack hospital management system for managing patient administrative workflows.',
    technologies: ['React.js', 'REST APIs', 'SQL / MongoDB', 'JavaScript'],
    highlights: [
      'Patient administrative workflow management',
      'Streamlined record organization',
      'Full-stack frontend and database integration',
    ],
    architecture:
      'Modular frontend connected to RESTful backend endpoints for structured patient and administrative record operations.',
    githubUrl: 'https://github.com/devasree18',
    liveUrl: '',
    accent: 'violet',
  },
  {
    id: 'student-analytics',
    number: '03',
    title: 'Advanced Student Analytics Dashboard',
    subtitle: 'Interactive Data Visualization',
    period: '01/2026 – 02/2026',
    category: 'Data Analytics & UI',
    description:
      'Dashboard for student records using interactive visualizations and database integration.',
    technologies: ['Python', 'Flask', 'SQL', 'HTML / CSS', 'JavaScript'],
    highlights: [
      'Interactive student record visualizations',
      'Database-backed analytics queries',
      'Clean UI/UX for academic insights',
    ],
    architecture:
      'Database-integrated analytics backend serving structured student metrics to an interactive dashboard UI.',
    githubUrl: 'https://github.com/devasree18',
    liveUrl: '',
    accent: 'lime',
  },
  {
    id: 'college-management',
    number: '04',
    title: 'College Management System',
    subtitle: 'Role-Based Academic Workflows',
    period: '10/2025 – 12/2025',
    category: 'Full-Stack Web App',
    description:
      'Role-based full-stack web application for managing academic workflows.',
    technologies: ['MERN / Web Stack', 'REST APIs', 'MongoDB', 'JavaScript'],
    highlights: [
      'Role-based access and workflow separation',
      'Academic record and process management',
      'Full-stack CRUD and API architecture',
    ],
    architecture:
      'Role-scoped full-stack web application managing academic entities across frontend views, REST APIs, and database collections.',
    githubUrl: 'https://github.com/devasree18',
    liveUrl: '',
    accent: 'violet',
  },
];
