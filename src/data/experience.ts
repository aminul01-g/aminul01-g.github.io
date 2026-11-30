export type Role = {
  title: string;
  organisation: string;
  period: string;
  location: string;
  summary: string;
  bullets: string[];
  stack: string[];
  kind: 'professional' | 'independent';
};

export const roles: Role[] = [
  {
    title: 'Computer Data Analyst Operator',
    organisation: 'Intelligent Image Management Ltd (IIML)',
    period: 'Jun 2024 – May 2025',
    location: 'Dhaka, Bangladesh',
    summary: 'Image data preparation, statistical analysis and Python/SQL data workflows.',
    bullets: [
      'Prepared and validated image datasets used for analysis and model training.',
      'Performed statistical analysis and data cleaning with Python, NumPy and Pandas.',
      'Worked with SQL-based data workflows and collaborated with cross-functional teams on research-driven insights.',
    ],
    stack: ['Python', 'Pandas', 'NumPy', 'SQL', 'Data cleaning'],
    kind: 'professional',
  },
  {
    title: 'Independent AI Developer',
    organisation: 'Self-directed public projects',
    period: '2024 – Present',
    location: 'Remote',
    summary:
      'Designing and shipping applied AI systems end to end, with public code and documentation.',
    bullets: [
      'Built retrieval, agent, computer-vision and applied-ML systems, including IntelliReview, SPECTOR, KrishiBondhu and a LangGraph RAG router.',
      'Implemented the surrounding software: FastAPI services, React interfaces, Docker setups, tests and CI.',
      'Wrote architecture notes, evaluation reports and limitations alongside the code so the work can be reviewed and rerun.',
    ],
    stack: ['Python', 'FastAPI', 'React', 'Docker', 'LangGraph', 'PyTorch'],
    kind: 'independent',
  },
];

export const education = {
  degree: 'BSc Engineering in Computer Science & Engineering',
  major: 'AI major',
  institution: 'Bangladesh University of Business and Technology (BUBT)',
  location: 'Dhaka, Bangladesh',
  period: '2023 – 2027 (expected)',
  coursework: [
    'Machine Learning',
    'Deep Learning',
    'Computer Vision',
    'Natural Language Processing',
    'Data Structures & Algorithms',
    'Database Systems',
  ],
};

export const awards = [
  {
    title: 'ICPC Asia Dhaka Regional',
    detail: 'Honorable Mention',
    year: '2023 & 2025',
    note: 'International Collegiate Programming Contest, Asia Dhaka Regional.',
  },
  {
    title: 'BIUCPC 2025',
    detail: 'Honorable Mention',
    year: '2025',
    note: 'BUBT inter-university collaborative programming contest.',
  },
  {
    title: 'BUBT Tech Fusion Fest 2025',
    detail: 'Hackathon build',
    year: '2025',
    note: 'Built KrishiBondhu during the event. No award is claimed; the repository and demo are public.',
  },
];

export const certifications = [
  {
    title: 'AI Engineering Bootcamp for Programmers',
    issuer: 'Ostad',
    year: '2025',
    href: 'https://ostad.app/share/certificate/c33905-md-aminul-islam-bhuiyan-amin',
    external: true,
  },
  {
    title: 'Machine Learning Professional',
    issuer: 'IBM · Coursera',
    year: '2025',
    href: 'https://www.coursera.org/account/accomplishments/specialization/HCCYS47OIV8Y',
    external: true,
  },
  {
    title: 'Neural Networks and Deep Learning',
    issuer: 'DeepLearning.AI · Coursera',
    year: '2025',
    href: 'https://www.coursera.org/account/accomplishments/verify/WU5WQ7J3TGBI',
    external: true,
  },
  {
    title: 'SQL and Relational Databases',
    issuer: 'IBM · Cognitive Class',
    year: '2025',
    href: 'https://courses.cognitiveclass.ai/certificates/0bfe1618a2f141dbbc2ac87a2f628ef0',
    external: true,
  },
  {
    title: 'Data Analytics with Python',
    issuer: 'BUBT-TAFE',
    year: '2025',
    href: undefined,
    external: false,
  },
];

export const skillGroups = [
  {
    label: 'LLM systems',
    summary:
      'Retrieval, tool routing and agent orchestration where the model is one component in a system that can be traced and constrained.',
    items: [
      'Python',
      'LangGraph',
      'LangChain',
      'Pinecone',
      'Groq',
      'Tavily',
      'RAG',
      'Tool routing',
      'Agent orchestration',
      'Prompt design',
    ],
    proof: 'IntelliReview · LangGraph RAG · SPECTOR',
    href: '/work/intellireview/',
  },
  {
    label: 'Applied ML',
    summary:
      'Leak-free preprocessing, repeated cross-validation and error analysis on small datasets, with results reported honestly.',
    items: [
      'scikit-learn',
      'pandas',
      'NumPy',
      'PyTorch',
      'Hugging Face',
      'Cross-validation',
      'Leakage checks',
      'Evaluation',
      'Error analysis',
    ],
    proof: 'CareerLens · liver cirrhosis evaluation · BERT SQuAD',
    href: '/work/careerlens/',
  },
  {
    label: 'Computer vision',
    summary:
      'Detection, tracking and image pipelines that turn video and photographs into counts, overlays and a usable answer.',
    items: ['OpenCV', 'YOLOv8', 'ByteTrack', 'Image pipelines', 'Video analytics'],
    proof: 'KrishiBondhu · People Flow Tracker',
    href: '/work/people-flow/',
  },
  {
    label: 'Backend & product',
    summary:
      'The API, interface, container, tests and documentation that turn a model or a notebook into something another person can run.',
    items: [
      'FastAPI',
      'React',
      'TypeScript',
      'Docker',
      'PostgreSQL',
      'REST APIs',
      'Tests',
      'CI',
      'Linux',
    ],
    proof: 'IntelliReview · KrishiBondhu · CareerLens',
    href: '/work/intellireview/',
  },
];
