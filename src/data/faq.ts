export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'specializations',
    question: 'What areas do you specialize in?',
    answer:
      'I focus on Software & Frontend Engineering, Artificial Intelligence, Pattern Recognition, and Computer Vision—complemented by active learning in cybersecurity and ethical hacking.',
  },
  {
    id: 'technologies',
    question: 'What technologies do you work with?',
    answer:
      'My stack spans Python, TypeScript, JavaScript, PHP, C, and Java; React, Next.js, Vue.js, HTML5, and CSS3; Node.js, FastAPI, Django, Flask, and Laravel; PyTorch, TensorFlow, Keras, NumPy, and Pandas; plus MySQL, MongoDB, Git, Docker, and Postman.',
  },
  {
    id: 'live-websites',
    question: 'Where can I view the live websites you have built?',
    answer:
      'All five live websites—Bhumi-Satu, Marwa Overseas E-7-1 Korea, Churi’s Delight, Planto, and Xtreme Trade International—are featured in the Selected Projects section with direct Live Site and GitHub repository links.',
  },
  {
    id: 'opportunities',
    question: 'Are you open to software engineering or open-source opportunities?',
    answer:
      'Yes. As a 2025 Computer Science & Engineering graduate from BRAC University, I am open to Software Engineering, Frontend, AI/ML roles, and open-source collaboration.',
  },
  {
    id: 'publications',
    question: 'Where can I find your published research?',
    answer:
      'My IEEE paper, "Refining Crop Pest Recognition Performance through Dynamically Adaptable Activation Patterns of Kolmogorov Arnold Networks," is available on IEEE Xplore (Document 10940339) with source code on GitHub.',
  },
  {
    id: 'contact',
    question: 'How can I reach you for collaborations or projects?',
    answer:
      'You can submit an inquiry directly through the contact form below, email istiakahmedalin@gmail.com, or connect via LinkedIn and GitHub.',
  },
];
