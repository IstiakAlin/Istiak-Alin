export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: 'frontend-web-developer',
    role: 'Software & Frontend Developer',
    organization: 'Independent & Client Web Projects',
    period: '2025 – 2026',
    type: 'Web Engineering',
    summary:
      'Designed, built, and deployed production websites across real estate, bilingual overseas recruitment, e-commerce, and botanical retail.',
    responsibilities: [
      'Shipped live responsive web platforms including Bhumi-Satu, Marwa Overseas E-7-1 Korea, Xtreme Trade International, Churi’s Delight, and Planto on Vercel.',
      'Implemented bilingual English/Bengali user experiences, interactive map views, and multi-page navigation architectures.',
      'Managed source control, QA screenshot verification, and live deployments via GitHub and Vercel.',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Next.js', 'PHP', 'Vercel'],
  },
  {
    id: 'support-engineer',
    role: 'Support Engineer',
    organization: 'Technical Support & Systems Operations',
    period: 'Professional Experience',
    type: 'Engineering Support',
    summary:
      'Providing hands-on technical support, diagnosing system issues, and assisting users in resolving software and operational bottlenecks.',
    responsibilities: [
      'Troubleshoot software and system-level issues through structured root-cause analysis.',
      'Provide clear technical assistance and issue resolution to customers and stakeholders.',
      'Document recurring technical issues and verify system fixes across workflows.',
    ],
    technologies: ['Troubleshooting', 'Systems Diagnostics', 'SQL', 'Technical Documentation'],
  },
  {
    id: 'undergrad-researcher',
    role: 'Undergraduate Researcher — AI & Computer Vision',
    organization: 'BRAC University',
    period: '2024 – 2025',
    type: 'Academic Research',
    summary:
      'Conducted deep learning experimentation and co-authored peer-reviewed IEEE research on Kolmogorov-Arnold Networks for fine-grained crop pest recognition.',
    responsibilities: [
      'Designed and trained VGG19-KAN deep learning experiments on the IP102 agricultural pest dataset.',
      'Explored supervised CNN pattern recognition on Sentinel satellite imagery.',
      'Prepared experimental analysis and manuscript documentation published on IEEE Xplore.',
    ],
    technologies: ['Python', 'PyTorch', 'TensorFlow', 'VGG19-KAN', 'OpenCV'],
  },
];

export interface AchievementItem {
  category: string;
  title: string;
  detail: string;
  meta: string;
  href?: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    category: 'Peer-Reviewed Publication',
    title: 'IEEE Xplore Published Author',
    detail:
      'Co-authored "Refining Crop Pest Recognition Performance through Dynamically Adaptable Activation Patterns of Kolmogorov Arnold Networks" (Document 10940339).',
    meta: 'IEEE · Document 10940339',
    href: 'https://ieeexplore.ieee.org/document/10940339',
  },
  {
    category: 'Academic Credential',
    title: 'B.Sc. in Computer Science & Engineering',
    detail:
      'Completed undergraduate degree in Computer Science and Engineering at BRAC University with focus on AI, ML, and Software Engineering.',
    meta: 'BRAC University · Class of 2025',
  },
  {
    category: 'Live Production Websites',
    title: '5 Deployed Client & Web Platforms',
    detail:
      'Designed and shipped live websites for Bhumi-Satu, Marwa Overseas (E-7-1 Korea), Xtreme Trade International, Churi’s Delight, and Planto.',
    meta: 'GitHub & Vercel · Live Showcase',
    href: 'https://github.com/IstiakAlin',
  },
  {
    category: 'Open Source & Hardware',
    title: 'AI, Satellite ML & Verilog HDL Repos',
    detail:
      'Published open-source code covering VGG19-KAN pest detection, Sentinel satellite pattern recognition, PHP order systems, and a 4-bit Verilog ALU.',
    meta: '11 Public Repositories',
    href: 'https://github.com/IstiakAlin?tab=repositories',
  },
];
