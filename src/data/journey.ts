export interface JourneyEntry {
  id: string;
  period: string;
  title: string;
  organization: string;
  location: string;
  type: 'Internship' | 'Education';
  description: string;
  focusPoints: string[];
}

export const journeyData: JourneyEntry[] = [
  {
    id: 'shnoor-intern',
    period: 'Internship (Paid)',
    title: 'Software Development Intern',
    organization: 'SHNOOR International LLC',
    location: 'Remote / Industry',
    type: 'Internship',
    description:
      'Worked as a paid Software Development Intern, contributing to full-stack software features, problem-solving, and production development workflows.',
    focusPoints: ['Software Development', 'Full-Stack Workflows', 'Team Collaboration'],
  },
  {
    id: 'saiket-intern',
    period: 'Internship',
    title: 'Front-End Development Intern',
    organization: 'SaiKet Systems',
    location: 'Industry',
    type: 'Internship',
    description:
      'Built responsive frontend interfaces and interactive web components with clean HTML, CSS, JavaScript, and React.js practices.',
    focusPoints: ['Front-End Development', 'Responsive UI', 'JavaScript & React.js'],
  },
  {
    id: 'hazhtech-intern',
    period: 'Internship',
    title: 'Frontend Development Intern',
    organization: 'Hazhtech Solutions',
    location: 'Industry',
    type: 'Internship',
    description:
      'Designed and implemented user-facing web pages and UI enhancements while collaborating in a structured development environment.',
    focusPoints: ['Frontend Engineering', 'UI Implementation', 'Git & GitHub'],
  },
  {
    id: 'kpr-bsc',
    period: '2024 – 2027 (Pursuing)',
    title: 'B.Sc Computer Science and Data Analytics',
    organization: 'KPR College of Arts Science and Research (Bharathiar University - Full Time)',
    location: 'Coimbatore, Tamil Nadu',
    type: 'Education',
    description:
      'Pursuing undergraduate degree in Computer Science and Data Analytics with a current CGPA of 7.2.',
    focusPoints: ['CGPA: 7.2', 'Data Analytics & SQL', 'Full-Stack & AI-Integrated Apps'],
  },
  {
    id: 'hsc-12th',
    period: '2023 – 2024',
    title: 'Higher Secondary Education (12th)',
    organization: 'Infant Jesus Matriculation Higher Secondary School - Full Time',
    location: 'Tamil Nadu',
    type: 'Education',
    description: 'Completed Higher Secondary Certificate (HSC) with 83.3%.',
    focusPoints: ['HSC: 83.3%'],
  },
  {
    id: 'sslc-10th',
    period: '2021 – 2022',
    title: 'Secondary School (10th)',
    organization: 'KPK National School - Full Time',
    location: 'Tamil Nadu',
    type: 'Education',
    description: 'Completed Secondary School Leaving Certificate (SSLC) with 85.2%.',
    focusPoints: ['SSLC: 85.2%'],
  },
];
