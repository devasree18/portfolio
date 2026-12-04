export interface SkillCategory {
  id: string;
  title: string;
  code: string;
  description: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    code: '01 / CORE',
    description: 'Core languages for problem-solving, backend logic, and systems programming.',
    items: ['Python', 'Java', 'C', 'JavaScript'],
  },
  {
    id: 'frontend',
    title: 'Frontend & UI',
    code: '02 / UI',
    description: 'Responsive web interfaces and component-driven single-page applications.',
    items: ['HTML', 'CSS', 'React.js', 'Responsive Web Design'],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    code: '03 / API',
    description: 'Server-side application architecture, RESTful services, and MERN stack workflows.',
    items: ['MERN Stack', 'Flask', 'REST APIs'],
  },
  {
    id: 'databases',
    title: 'Databases',
    code: '04 / DATA',
    description: 'Relational and NoSQL data storage for analytics and administrative applications.',
    items: ['SQL', 'MongoDB'],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    code: '05 / WORKFLOW',
    description: 'Version control, local development, and cloud deployment.',
    items: ['Git', 'GitHub', 'VS Code', 'Render'],
  },
];
