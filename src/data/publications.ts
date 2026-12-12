export interface Publication {
  id: string;
  publisher: string;
  title: string;
  researchAreas: string[];
  topic: string;
  architecture: string;
  dataset: string;
  url: string;
  abstract: string;
  methodology: string[];
  findings: string[];
}

export const FEATURED_PUBLICATION: Publication = {
  id: '10940339',
  publisher: 'IEEE Xplore',
  title:
    'Refining Crop Pest Recognition Performance through Dynamically Adaptable Activation Patterns of Kolmogorov Arnold Networks',
  researchAreas: ['Artificial Intelligence', 'Computer Vision', 'Deep Learning'],
  topic: 'Fine-Grained Crop Pest Recognition',
  architecture: 'VGG19-KAN',
  dataset: 'IP102 Benchmark',
  url: 'https://ieeexplore.ieee.org/document/10940339',
  abstract:
    'Accurate automated recognition of agricultural crop pests is essential for timely intervention and sustainable yield protection, yet remains challenging due to subtle visual distinctions across species and cluttered natural field backgrounds. This study investigates integrating dynamically adaptable activation patterns from Kolmogorov-Arnold Networks (KAN) with a VGG19 convolutional feature extractor (VGG19-KAN) evaluated on the IP102 benchmark dataset.',
  methodology: [
    'Utilized a VGG19 convolutional backbone to extract hierarchical spatial representations from IP102 pest imagery.',
    'Replaced static multi-layer perceptron activation heads with Kolmogorov-Arnold Network layers leveraging learnable univariate spline functions on edges.',
    'Evaluated the resulting VGG19-KAN architecture under standardized training and validation protocols across the IP102 dataset.',
  ],
  findings: [
    'Demonstrated that dynamically adaptable spline-based activations improve feature separability over conventional fixed-activation classification heads.',
    'Validated the synergy between established convolutional visual backbones and Kolmogorov-Arnold Network layers for fine-grained agricultural vision tasks.',
    'Published and indexed in IEEE Xplore (Document 10940339).',
  ],
};

export interface OngoingResearchItem {
  title: string;
  status: 'Ongoing Exploration' | 'Research Interest';
  summary: string;
  focus: string[];
}

export const ONGOING_RESEARCH: OngoingResearchItem[] = [
  {
    title: 'Spline-Based Neural Architectures for Visual Recognition',
    status: 'Ongoing Exploration',
    summary:
      'Studying parameter efficiency, interpretability, and convergence behavior when pairing Kolmogorov-Arnold layers with modern lightweight convolutional and attention backbones.',
    focus: ['Kolmogorov-Arnold Networks', 'Model Interpretability', 'Computer Vision'],
  },
  {
    title: 'Applied Machine Learning & Reliable Software Systems',
    status: 'Research Interest',
    summary:
      'Bridging empirical machine learning models with production software engineering practices, reproducible evaluation pipelines, and cybersecurity considerations.',
    focus: ['Applied ML', 'Software Architecture', 'Cybersecurity'],
  },
];
