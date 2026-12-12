export interface ArticleItem {
  slug: string;
  title: string;
  category: string;
  statusLabel: string;
  readTime: string;
  coverImage?: string;
  coverAlt?: string;
  visualTheme: 'kan' | 'vision' | 'engineering';
  excerpt: string;
  sections: Array<{
    heading: string;
    paragraphs: string[];
  }>;
}

export const ARTICLES: ArticleItem[] = [
  {
    slug: 'understanding-kolmogorov-arnold-networks',
    title: 'Understanding Kolmogorov-Arnold Networks in Modern Vision Pipelines',
    category: 'Deep Learning',
    statusLabel: 'Technical Note',
    readTime: '6 min read',
    coverImage: '/src/assets/images/article_kan_networks_1797031146270.jpg',
    coverAlt: 'Minimalist Swiss B-spline mathematical geometry illustration',
    visualTheme: 'kan',
    excerpt:
      'Why replacing fixed node activations with learnable univariate spline functions on network edges opens new directions for fine-grained visual classification.',
    sections: [
      {
        heading: 'From Fixed Activations to Learnable Edge Functions',
        paragraphs: [
          'Traditional Multi-Layer Perceptrons (MLPs) place fixed non-linearities such as ReLU or GELU at the nodes while learning scalar linear weights along edges. Kolmogorov-Arnold Networks (KANs), motivated by the Kolmogorov-Arnold representation theorem, invert this convention by parameterizing univariate spline functions directly on the edges.',
          'In fine-grained computer vision tasks—such as distinguishing closely related crop pest species in the IP102 benchmark—decision boundaries often require smooth, localized non-linear adjustments that static activations struggle to capture efficiently in compact heads.',
        ],
      },
      {
        heading: 'Pairing Convolutional Backbones with KAN Heads',
        paragraphs: [
          'Convolutional architectures like VGG19 excel at extracting hierarchical spatial textures, edges, and shapes from raw pixel grids. Rather than discarding mature convolutional feature extractors, hybrid VGG19-KAN architectures preserve convolutional inductive biases while delegating final non-linear feature composition to spline-based KAN layers.',
          'Careful regularization and bounded grid resolutions keep training tractable while allowing activation shapes to adapt dynamically to dataset nuances.',
        ],
      },
    ],
  },
  {
    slug: 'exploring-computer-vision-architectures',
    title: 'Evaluating Convolutional Backbones for Real-World Agricultural Imagery',
    category: 'Computer Vision',
    statusLabel: 'Research Note',
    readTime: '5 min read',
    visualTheme: 'vision',
    excerpt:
      'Practical lessons from preparing noisy field datasets, balancing class distributions, and designing reproducible vision evaluation workflows.',
    sections: [
      {
        heading: 'Why Field Imagery Challenges Standard Baselines',
        paragraphs: [
          'Clean benchmark datasets rarely reflect real-world deployment environments. Agricultural pest photographs capture cluttered foliage, uneven natural lighting, motion blur, and extreme scale differences between subjects.',
          'Before tuning neural architectures, auditing class balance, image resolution consistency, and augmentation invariances prevents models from overfitting to background artifacts.',
        ],
      },
      {
        heading: 'Structured Experimentation and Reproducibility',
        paragraphs: [
          'Treating experiments like software engineering—versioned preprocessing scripts, deterministic train-validation splits, and consistent evaluation metrics—turns exploratory notebooks into credible research artifacts.',
        ],
      },
    ],
  },
  {
    slug: 'software-engineering-practices-for-ml-systems',
    title: 'Bridging Software Engineering Discipline with Machine Learning Workflows',
    category: 'Software Engineering',
    statusLabel: 'Engineering Note',
    readTime: '4 min read',
    visualTheme: 'engineering',
    excerpt:
      'Applying modular architecture, strict input validation, and clean separation of concerns when turning research models into dependable applications.',
    sections: [
      {
        heading: 'Beyond Jupyter Notebooks',
        paragraphs: [
          'A model that performs well in an isolated experiment only delivers value when wrapped in predictable interfaces. Clean API boundaries, input schema validation, and explicit error states ensure downstream consumers never encounter silent failures.',
          'Whether building full-stack web platforms like GhewMeaw or Python analytical pipelines, separating data contracts from presentation logic keeps systems maintainable as requirements evolve.',
        ],
      },
      {
        heading: 'Design for Observability and Clarity',
        paragraphs: [
          'Readable codebases, concise technical documentation, and repeatable build scripts allow teams and collaborators to inspect, verify, and extend technical work with confidence.',
        ],
      },
    ],
  },
];
