export type ProjectKind = 'website' | 'ai-systems';

export interface ProjectItem {
  slug: string;
  kind: ProjectKind;
  title: string;
  category: string;
  year: string;
  image: string;
  imageAlt: string;
  shortDescription: string;
  technologies: string[];
  githubUrl: string | null;
  liveUrl: string | null;
  publicationUrl?: string;
  overview: string;
  problemStatement: string;
  objectives: string[];
  proposedSolution: string;
  systemArchitecture: string[];
  developmentProcess: string[];
  challengesAndSolutions: Array<{ challenge: string; solution: string }>;
  outcomes: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'bhumi-satu',
    kind: 'website',
    title: 'Bhumi-Satu (BhumiSetu Land BD)',
    category: 'Live Website · Digital Land Platform',
    year: '2026',
    image: '/src/assets/projects/bhumi_satu_real.png',
    imageAlt: 'Live screenshot of Bhumi-Satu (BhumiSetu), Bangladesh digital land and plot information platform',
    shortDescription:
      'Bilingual digital land and plot information platform for Bangladesh featuring interactive map search, RS/CS record verification views, plot listings, and buy/sell workflows.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Interactive Map UI', 'Bilingual (BN/EN)', 'Vercel'],
    githubUrl: 'https://github.com/IstiakAlin/Bhumi-Satu',
    liveUrl: 'https://bhumi-satu-landbd.vercel.app',
    overview:
      'Bhumi-Satu (BhumiSetu) is a full multi-page web platform built to make land, plot, and RS/CS property record discovery accessible and transparent across Bangladesh in both Bengali and English.',
    problemStatement:
      'Prospective land buyers and developers frequently struggle with fragmented plot records, unclear verification status, and lack of map-centric land discovery tools.',
    objectives: [
      'Provide dedicated views for Home, Interactive Map/City exploration, Land Records, Buy/Sell workflows, Plots, Companies, and Contact.',
      'Support seamless Bengali and English language accessibility for local landowners and investors.',
      'Deploy a fast, responsive static web experience accessible on desktop and mobile.',
    ],
    proposedSolution:
      'Engineered a structured multi-page web application with an interactive section plot board, status indicators for land availability, and clean navigation to company directories and inquiry flows.',
    systemArchitecture: [
      'Multi-Page Navigation: Dedicated routes for index, map, plots, land, buy-sell, companies, and contact.',
      'Interactive Plot Visuals: Section-level RS/CS plot mapping and category filters.',
      'Bilingual Interface: Bengali-first presentation with English toggle support.',
    ],
    developmentProcess: [
      'Structured domain pages covering land discovery, plots, and real estate companies.',
      'Implemented interactive map and plot board views with QA screenshot verification.',
      'Deployed live on Vercel with automated end-to-end page checks.',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Presenting dense land record attributes cleanly without overwhelming users.',
        solution:
          'Separated discovery into focused map, plot board, and buy/sell workflows with clear visual status keys.',
      },
    ],
    outcomes: [
      'Deployed live at bhumi-satu-landbd.vercel.app with full multi-page navigation and QA coverage.',
    ],
  },
  {
    slug: 'e-7-1-korea-marwa-overseas',
    kind: 'website',
    title: 'South Korea E-7-1 Recruitment — Marwa Overseas',
    category: 'Live Website · Bilingual Landing Portal',
    year: '2026',
    image: '/src/assets/images/website_e7_korea_1797031821478.jpg',
    imageAlt: 'Studio mockup of South Korea E-7-1 Recruitment bilingual website for Marwa Overseas',
    shortDescription:
      'Bilingual English and Bengali recruitment portal for Marwa Overseas guiding engineering and skilled professionals through South Korea E-7-1 visa opportunities.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Bilingual Pages (EN/BN)', 'Responsive UI', 'Vercel'],
    githubUrl: 'https://github.com/IstiakAlin/E-7-1-Korea',
    liveUrl: 'https://e-7-1-koreabilingualpages.vercel.app',
    overview:
      'Designed and built a dedicated bilingual landing and experience portal for Marwa Overseas, helping skilled engineering applicants explore South Korea E-7-1 visa pathways and requirements.',
    problemStatement:
      'Skilled candidates navigating overseas E-7-1 recruitment need clear, trustworthy information on eligible engineering fields, language readiness, and offer terms in both English and Bengali.',
    objectives: [
      'Deliver paired English and Bengali pages (index, index_bn, experience, experience_bn).',
      'Communicate eligibility, engineering domains, and recruitment steps clearly.',
      'Maintain fast load times and high contrast readability across mobile and desktop.',
    ],
    proposedSolution:
      'Created a focused bilingual editorial layout highlighting engineering pathways, practical Korean preparation steps, and transparent offer details with direct language switching.',
    systemArchitecture: [
      'Bilingual Static Pages: Synchronized English and Bengali page variants for landing and experience views.',
      'Editorial Layout System: High-contrast teal, cream, and terracotta visual hierarchy.',
      'Vercel Hosting: Zero-latency static deployment with clean URL routing.',
    ],
    developmentProcess: [
      'Mapped candidate questions into clear scannable sections ("Find your field", "Practical experience", "Basic Korean").',
      'Built synchronized English and Bengali page versions.',
      'Published live on Vercel for Marwa Overseas.',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Keeping typography and layout proportions balanced across English and Bengali scripts.',
        solution:
          'Tuned line-heights, card spacing, and responsive breakpoints independently for both language variants.',
      },
    ],
    outcomes: [
      'Live bilingual recruitment portal deployed at e-7-1-koreabilingualpages.vercel.app.',
    ],
  },
  {
    slug: 'churis-delight',
    kind: 'website',
    title: "Churi's Delight — Traditional Handmade Bangles",
    category: 'Live Website · Artisanal Storefront',
    year: '2026',
    image: '/src/assets/images/website_churis_delight_1797031822130.jpg',
    imageAlt: "Studio mockup of Churi's Delight traditional handmade bangles storefront website",
    shortDescription:
      'Editorial small-business showcase website built for Churi’s Delight to present handcrafted traditional bangles with rich visual detail and clear ordering steps.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Product Showcase', 'Responsive Design', 'Vercel'],
    githubUrl: 'https://github.com/IstiakAlin/Churi-s-Delight',
    liveUrl: 'https://churi-s-delight.vercel.app',
    overview:
      "Churi's Delight is a bespoke small-business product showcase website highlighting handcrafted traditional bangles, artisan craftsmanship, and simple customer ordering.",
    problemStatement:
      'Local artisan businesses often rely solely on scattered social media posts where customers cannot easily browse designs or view product details.',
    objectives: [
      'Showcase handcrafted bangle collections in an authentic, warm editorial aesthetic.',
      'Guide visitors smoothly from product browsing to ordering steps.',
      'Ensure crisp mobile-first browsing for social media referral traffic.',
    ],
    proposedSolution:
      'Developed a responsive storefront featuring curated product photography, culturally resonant ivory-and-maroon visual styling, and a streamlined browsing experience.',
    systemArchitecture: [
      'Visual Showcase Grid: Dedicated bangle collection gallery with detail inspection.',
      'Editorial Storytelling: Sections celebrating traditional craftsmanship and ordering clarity.',
      'Static Asset Delivery: Optimized image assets deployed on Vercel.',
    ],
    developmentProcess: [
      'Selected a warm ivory, maroon, and muted gold palette complementing handcrafted jewelry.',
      'Built responsive product cards and ordering guidance sections.',
      'Deployed live to churi-s-delight.vercel.app.',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Displaying intricate bangle craftsmanship clearly on compact smartphone screens.',
        solution:
          'Structured clean aspect-ratio media containers with generous whitespace and legible product labels.',
      },
    ],
    outcomes: [
      'Deployed live at churi-s-delight.vercel.app giving the small business a dedicated web presence.',
    ],
  },
  {
    slug: 'planto',
    kind: 'website',
    title: 'Planto. — Small Plants, Lovely Spaces',
    category: 'Live Website · Botanical Storefront',
    year: '2026',
    image: '/src/assets/images/website_planto_1797031823324.jpg',
    imageAlt: 'Studio mockup of Planto botanical decor storefront website',
    shortDescription:
      'Multi-page modern indoor plant storefront featuring curated desk greens, Calathea and snake plant collections, trend highlights, customer reviews, and contact pages.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Multi-Page UI', 'Responsive Grid', 'Vercel'],
    githubUrl: 'https://github.com/IstiakAlin/Planto',
    liveUrl: 'https://planto-ochre.vercel.app/index.html',
    overview:
      'Planto is a multi-page botanical e-commerce web experience designed around small decorative indoor plants for desks, shelves, and cozy interiors.',
    problemStatement:
      'Plant shoppers looking for desk-friendly greens and gift-ready pots need an uncluttered catalog separating trending picks, decor collections, and care trust.',
    objectives: [
      'Build complete multi-page navigation across Home, Shop, Trendy, Reviews, and Contact.',
      'Highlight Calathea, desk greens, and snake plants in gift-ready pots with crisp imagery.',
      'Maintain a cohesive botanical dark-and-sage visual identity across every page.',
    ],
    proposedSolution:
      'Designed and implemented a responsive multi-page storefront combining clean typography, dedicated shop and trendy views, customer review layouts, and modular CSS/JS.',
    systemArchitecture: [
      'Multi-Page Architecture: index.html, shop.html, trendy.html, reviews.html, and contact.html.',
      'Modular Styling & Scripts: Dedicated css/ and js/ modules for consistent interactions.',
      'Responsive Catalog Layout: Adaptive grids tailored for desktop and mobile shoppers.',
    ],
    developmentProcess: [
      'Designed the botanical visual system around deep charcoal (#0b100b) and sage green (#b9e986).',
      'Built all five storefront pages with consistent header/footer navigation.',
      'Published live at planto-ochre.vercel.app.',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Keeping product browsing consistent across five standalone HTML pages.',
        solution:
          'Shared unified CSS design tokens and modular JavaScript interaction handlers across every page.',
      },
    ],
    outcomes: [
      'Deployed live at planto-ochre.vercel.app/index.html as a complete multi-page botanical web storefront.',
    ],
  },
  {
    slug: 'xtreme-trade-international',
    kind: 'website',
    title: 'Xtreme Trade International — Real Estate Dhaka',
    category: 'Live Website · Real Estate Platform',
    year: '2026',
    image: '/src/assets/images/website_xtreme_trade_1797031822621.jpg',
    imageAlt: 'Studio mockup of Xtreme Trade International real estate development website in Dhaka',
    shortDescription:
      'Corporate real estate development platform showcasing residential apartments, commercial spaces, land solutions, ongoing projects, and transparent client communication in Dhaka.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Multi-Page Platform', 'Responsive UI', 'Vercel'],
    githubUrl: 'https://github.com/IstiakAlin/Real_estate_Xtreme-Treader-International',
    liveUrl: 'https://real-estate-xtreme-treader-internat.vercel.app/',
    overview:
      'Built for Xtreme Trade International, a Dhaka-based real estate developer, to present residential apartments, commercial developments, land solutions, community initiatives, and upcoming projects.',
    problemStatement:
      'Real estate clients evaluating property developers need transparent visibility into completed standards, ongoing developments, company background, and direct communication channels.',
    objectives: [
      'Structure a comprehensive multi-page corporate presence (Home, About, Projects, Community, Contact).',
      'Present residential, commercial, and land verticals clearly under one platform.',
      'Establish transparent project presentation and direct client inquiry touchpoints.',
    ],
    proposedSolution:
      'Created a multi-page real estate web platform featuring architectural project showcases, transparent process breakdowns, community pages, and streamlined contact navigation.',
    systemArchitecture: [
      'Corporate Multi-Page Tree: index.html, about.html, projects.html, community.html, and contact.html.',
      'Project Showcase Modules: Structured displays for residential, commercial, and upcoming properties.',
      'Asset & Upload Organization: Dedicated media directories supporting project photography.',
    ],
    developmentProcess: [
      'Organized company services, project portfolios, and transparency sections.',
      'Implemented responsive layouts with crisp red (#D62839) brand accents.',
      'Deployed live on Vercel.',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Balancing corporate credibility with clear project-level discovery across multiple real estate verticals.',
        solution:
          'Separated overview highlights on the homepage from dedicated Projects, About, and Community pages.',
      },
    ],
    outcomes: [
      'Live corporate platform deployed at real-estate-xtreme-treader-internat.vercel.app.',
    ],
  },
  {
    slug: 'crop-pest-recognition-vgg19-kan',
    kind: 'ai-systems',
    title: 'Crop Pest Recognition Using VGG19-KAN',
    category: 'IEEE Research · Computer Vision',
    year: '2025',
    image: '/src/assets/images/project_vgg19_kan_1797031143606.jpg',
    imageAlt: 'Laptop displaying computer vision crop leaf analysis and neural spline curves',
    shortDescription:
      'Hybrid deep learning architecture integrating VGG19 visual feature extraction with dynamically adaptable Kolmogorov-Arnold Network spline activations on the IP102 benchmark.',
    technologies: ['Python', 'PyTorch', 'VGG19', 'Kolmogorov-Arnold Networks', 'OpenCV', 'IP102'],
    githubUrl: 'https://github.com/IstiakAlin/Crop-Pest-Recognition-Using-Image-Processing',
    liveUrl: null,
    publicationUrl: 'https://ieeexplore.ieee.org/document/10940339',
    overview:
      'Developed as a peer-reviewed deep learning research project on agricultural computer vision, combining the hierarchical spatial representations of VGG19 with Kolmogorov-Arnold Network (KAN) layers utilizing learnable univariate spline activations on edges.',
    problemStatement:
      'Fine-grained agricultural pest recognition on large-scale datasets like IP102 suffers from high intra-class variability, cluttered natural backgrounds, and subtle morphological differences across pest life stages.',
    objectives: [
      'Evaluate whether learnable spline-based activation patterns in KAN improve discrimination over standard MLP classification heads.',
      'Adapt a VGG19 convolutional backbone for fine-grained agricultural imagery on the IP102 benchmark.',
      'Document reproducible preprocessing, training, and evaluation protocols for peer-reviewed publication.',
    ],
    proposedSolution:
      'Constructed a VGG19-KAN hybrid pipeline where convolutional blocks extract multi-scale pest textures and shapes, followed by adaptive KAN layers that tune non-linear decision boundaries during backpropagation.',
    systemArchitecture: [
      'Input Preprocessing: Standardized image resizing, normalization, and augmentation for IP102 samples.',
      'Feature Backbone: VGG19 convolutional feature extractor preserving spatial texture hierarchies.',
      'Adaptive Classifier Head: Kolmogorov-Arnold Network layers utilizing learnable B-spline activation patterns.',
      'Evaluation Pipeline: Multi-class classification metrics and comparative baseline validation.',
    ],
    developmentProcess: [
      'Prepared and audited the IP102 agricultural pest image benchmark.',
      'Implemented baseline CNN architectures alongside the proposed VGG19-KAN integration.',
      'Iterative hyperparameter tuning of spline grid intervals and regularization.',
      'Published code on GitHub and co-authored the peer-reviewed IEEE paper.',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Visual similarity between closely related pest species under varied field lighting.',
        solution:
          'Leveraged deep convolutional texture features paired with adaptive non-linear edge activations to separate overlapping visual classes.',
      },
    ],
    outcomes: [
      'Peer-reviewed and published on IEEE Xplore (Document 10940339) with open GitHub repository.',
    ],
  },
  {
    slug: 'sentinel-pattern-recognition',
    kind: 'ai-systems',
    title: 'Pattern Recognition on Sentinel Satellite Data',
    category: 'Machine Learning · Pattern Recognition',
    year: '2025',
    image: '/src/assets/images/project_data_analysis_1797031145279.jpg',
    imageAlt: 'Laptop displaying statistical pattern recognition analysis and visual modeling charts',
    shortDescription:
      'Supervised convolutional neural network (CNN) pipeline for recognizing land-cover and geospatial visual patterns in Sentinel satellite imagery.',
    technologies: ['Python', 'Jupyter Notebook', 'CNN', 'TensorFlow', 'Pandas', 'NumPy'],
    githubUrl: 'https://github.com/IstiakAlin/Pattern_Recognition_project',
    liveUrl: null,
    overview:
      'Supervised learning project applying Convolutional Neural Networks (CNNs) to detect and classify visual patterns within Sentinel satellite datasets.',
    problemStatement:
      'Remote sensing satellite imagery contains complex multi-scale spatial structures that require automated supervised feature learning rather than manual heuristics.',
    objectives: [
      'Preprocess Sentinel satellite image patches for supervised CNN classification.',
      'Train and evaluate convolutional pattern recognition models in reproducible notebooks.',
      'Analyze model predictions across geospatial visual classes.',
    ],
    proposedSolution:
      'Built an end-to-end Jupyter Notebook pipeline using Python, NumPy, Pandas, and deep CNN layers to classify satellite imagery patterns.',
    systemArchitecture: [
      'Data Preparation: Satellite patch ingestion, normalization, and train/validation splitting.',
      'CNN Feature Learning: Convolutional and pooling layers extracting spatial geospatial features.',
      'Evaluation: Confusion matrix and accuracy evaluation across pattern categories.',
    ],
    developmentProcess: [
      'Curated Sentinel dataset samples and verified class labels.',
      'Designed CNN architectures and monitored validation curves.',
      'Published reproducible notebooks on GitHub.',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Managing spatial variance and atmospheric contrast across satellite tiles.',
        solution:
          'Applied consistent channel normalization and data augmentation during training.',
      },
    ],
    outcomes: [
      'Published supervised satellite pattern recognition repository on GitHub.',
    ],
  },
  {
    slug: 'the-planthub',
    kind: 'ai-systems',
    title: 'The Planthub — PHP Auth & Order System',
    category: 'Full-Stack Web · PHP & MySQL',
    year: '2025',
    image: '/src/assets/images/project_ghewmeaw_1797031146030.jpg',
    imageAlt: 'Studio mockup of web platform interface on clean architectural blocks',
    shortDescription:
      'Lightweight full-stack PHP and MySQL web application featuring user authentication, product navigation, and an interactive order tracking and management interface.',
    technologies: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript', 'Authentication'],
    githubUrl: 'https://github.com/IstiakAlin/The-Planthub',
    liveUrl: null,
    overview:
      'The Planthub is a lightweight server-rendered web application built with PHP and relational SQL to handle user sign-in, catalog navigation, and order management workflows.',
    problemStatement:
      'Small businesses need straightforward order tracking and authenticated customer flows without heavy infrastructure overhead.',
    objectives: [
      'Implement a clean user authentication system backed by PHP sessions and SQL.',
      'Provide a responsive homepage navigation and structured order tracking interface.',
      'Demonstrate maintainable server-side PHP CRUD workflows.',
    ],
    proposedSolution:
      'Built modular PHP scripts connected to relational database tables handling registration, login validation, and order status management.',
    systemArchitecture: [
      'Frontend Layer: Clean HTML/CSS/JS navigation and order forms.',
      'Server Layer: PHP session authentication and order request handlers.',
      'Database Layer: Relational SQL schema for users and orders.',
    ],
    developmentProcess: [
      'Designed relational tables for users and orders.',
      'Implemented authentication and order lifecycle endpoints in PHP.',
      'Published source repository on GitHub.',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Keeping order state transitions consistent across authenticated sessions.',
        solution:
          'Validated session ownership on server-side order endpoints before applying updates.',
      },
    ],
    outcomes: [
      'Complete lightweight PHP authentication and order management codebase published on GitHub.',
    ],
  },
];
