export interface ServiceCategory {
  number: string;
  title: string;
  description: string;
  capabilities: string[];
  visualType: 'software' | 'ai' | 'research' | 'data';
}

export const SERVICES: ServiceCategory[] = [
  {
    number: '01',
    title: 'Software & Frontend Engineering',
    description:
      'Designing and deploying responsive multi-page websites, bilingual business portals, and full-stack web applications using modern frontend and backend frameworks.',
    capabilities: [
      'React & Next.js',
      'HTML5 / CSS3 / TypeScript',
      'Node.js, FastAPI, Django & Flask',
      'PHP & Laravel',
      'MySQL & MongoDB',
      'Vercel Deployment',
    ],
    visualType: 'software',
  },
  {
    number: '02',
    title: 'Artificial Intelligence & Pattern Recognition',
    description:
      'Experimenting with deep neural networks, computer vision pipelines, and adaptive architectures such as Kolmogorov-Arnold Networks for visual classification.',
    capabilities: [
      'PyTorch, TensorFlow & Keras',
      'Computer Vision & OpenCV',
      'Pattern Recognition',
      'VGG19-KAN Architectures',
      'Satellite & Agricultural Imagery',
      'Model Evaluation',
    ],
    visualType: 'ai',
  },
  {
    number: '03',
    title: 'Research & Development',
    description:
      'Conducting structured literature reviews, controlled empirical evaluations, and manuscript preparation for peer-reviewed academic venues such as IEEE.',
    capabilities: [
      'IEEE Publication Preparation',
      'Technical Literature Reviews',
      'Controlled Experimentation',
      'Benchmark Evaluation',
      'Open-Source Collaboration',
      'Hardware / Verilog Exploration',
    ],
    visualType: 'research',
  },
  {
    number: '04',
    title: 'Data Solutions & Cybersecurity Learning',
    description:
      'Building Python data pipelines with NumPy and Pandas alongside continuous hands-on study in cybersecurity fundamentals and ethical hacking.',
    capabilities: [
      'Python, NumPy & Pandas',
      'SQL & Database Operations',
      'Docker & Postman',
      'Cybersecurity Fundamentals',
      'Ethical Hacking Exploration',
      'Technical Documentation',
    ],
    visualType: 'data',
  },
];

export interface SkillGroup {
  category: string;
  iconName: 'code' | 'globe' | 'brain' | 'eye' | 'database' | 'wrench' | 'book';
  items: Array<{ name: string; primary?: boolean }>;
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Programming',
    iconName: 'code',
    items: [
      { name: 'Python', primary: true },
      { name: 'TypeScript', primary: true },
      { name: 'JavaScript', primary: true },
      { name: 'PHP' },
      { name: 'C' },
      { name: 'Java' },
    ],
  },
  {
    category: 'Frontend Frameworks',
    iconName: 'globe',
    items: [
      { name: 'React', primary: true },
      { name: 'Next.js', primary: true },
      { name: 'Vue.js' },
      { name: 'HTML5 & CSS3' },
    ],
  },
  {
    category: 'Backend & APIs',
    iconName: 'wrench',
    items: [
      { name: 'Node.js', primary: true },
      { name: 'FastAPI', primary: true },
      { name: 'Django' },
      { name: 'Flask' },
      { name: 'Laravel' },
    ],
  },
  {
    category: 'AI & Data Science',
    iconName: 'brain',
    items: [
      { name: 'PyTorch', primary: true },
      { name: 'TensorFlow', primary: true },
      { name: 'Keras' },
      { name: 'NumPy & Pandas' },
      { name: 'Scikit-learn' },
    ],
  },
  {
    category: 'Computer Vision & HDL',
    iconName: 'eye',
    items: [
      { name: 'OpenCV', primary: true },
      { name: 'CNN & VGG19-KAN', primary: true },
      { name: 'Pattern Recognition' },
      { name: 'Verilog HDL (Quartus)' },
    ],
  },
  {
    category: 'Databases & Tooling',
    iconName: 'database',
    items: [
      { name: 'MySQL', primary: true },
      { name: 'MongoDB' },
      { name: 'Git & GitHub', primary: true },
      { name: 'Docker & Postman' },
    ],
  },
  {
    category: 'Research & Security',
    iconName: 'book',
    items: [
      { name: 'IEEE Publication', primary: true },
      { name: 'Cybersecurity & Ethical Hacking', primary: true },
      { name: 'Open-Source Collaboration' },
    ],
  },
];
