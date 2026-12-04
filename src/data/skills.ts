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
    description: 'Foundational languages for application logic, scripting, and structured querying.',
    items: ['JavaScript (ES6+)', 'Java', 'Python', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    code: '02 / UI',
    description: 'Component-driven interfaces with responsive layouts and fast build tooling.',
    items: ['React.js', 'Tailwind CSS', 'Vite'],
  },
  {
    id: 'backend',
    title: 'Backend',
    code: '03 / API',
    description: 'Server-side architectures, RESTful service design, and stateless authentication.',
    items: ['Node.js', 'Express.js', 'REST API Development', 'JWT Authentication'],
  },
  {
    id: 'databases',
    title: 'Databases',
    code: '04 / DATA',
    description: 'Relational and document data modeling across managed and self-hosted stores.',
    items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Supabase'],
  },
  {
    id: 'tools',
    title: 'Tools',
    code: '05 / WORKFLOW',
    description: 'Version control, collaborative workflows, and API inspection.',
    items: ['Git', 'GitHub', 'Postman'],
  },
];
