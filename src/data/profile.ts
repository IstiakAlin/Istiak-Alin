export interface SocialLink {
  label: string;
  href: string;
}

export const PROFILE = {
  brandShort: 'IA.',
  fullName: 'Istiak Ahmed Alin',
  roleLine: 'Software Engineer · Frontend · AI & ML · IEEE Researcher',
  intro:
    'Building modern web platforms, exploring pattern recognition and cybersecurity, and transforming complex ideas into practical digital solutions.',
  location: 'Dhaka, Bangladesh',
  expertise: 'Software Engineering, Frontend & AI',
  availability: 'Open to opportunities & open source',
  interest: 'Pattern Recognition & Cybersecurity',
  email: 'istiakahmedalin@gmail.com',
  academicEmail: 'istiak.ahmed.alin@g.bracu.ac.bd',
  githubUrl: 'https://github.com/IstiakAlin',
  linkedinUrl: 'https://www.linkedin.com/in/istiak-ahmed-alin-041b19230/',
  portraitSrc: '/assets/aistudio/937265105_2472758696866613_4466769531604047191_n_10c42c18.jpg',
  portraitAlt: 'Istiak Ahmed Alin at BRAC University convocation wearing royal blue graduation regalia',
  cvDownloadUrl: '/Istiak_Ahmed_Alin_CV.pdf',
  education: {
    degree: 'B.Sc. in Computer Science & Engineering',
    institution: 'BRAC University',
    graduation: '2025',
  },
  aboutParagraphs: [
    'Analytical and adaptable professional with hands-on experience developing Front-End web applications and supporting research-led product development and strategic planning.',
    'Skilled in conducting market and industry research, analyzing data and emerging trends and translating findings into clear reports, presentations and practical recommendations.',
    'Combines strong digital literacy and problem-solving with communication, organization and business-focused thinking to support informed decisions and effective outcomes.',
  ],
  aboutFacts: [
    { label: 'Education', value: 'B.Sc. in Computer Science & Engineering, BRAC University (2025)' },
    { label: 'Research', value: 'IEEE Xplore Published Author & Pattern Recognition Practitioner' },
    { label: 'Current Focus', value: 'Frontend Web Platforms, AI/ML & Cybersecurity / Ethical Hacking' },
    { label: 'GitHub & Open Source', value: 'github.com/IstiakAlin · Open to collaboration' },
  ],
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/IstiakAlin',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/istiak-ahmed-alin-041b19230/',
    },
    {
      label: 'IEEE Xplore',
      href: 'https://ieeexplore.ieee.org/document/10940339',
    },
    {
      label: 'Email',
      href: 'mailto:istiakahmedalin@gmail.com',
    },
  ] as SocialLink[],
};
