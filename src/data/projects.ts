import type { ImageMetadata } from 'astro';
import intellireviewDashboard from '../assets/images/intellireview-dashboard.png';
import peopleFlowHeatmap from '../assets/images/people-flow-heatmap.webp';

export const evidenceVisuals: Record<string, import('./evidence-visuals').EvidenceVisual> = {
  intellireview: {
    kind: 'metrics',
    eyebrow: 'Repository evidence',
    title: 'Inspectable, not just asserted.',
    caption: 'Test and language claims link to the repository paths reviewers can inspect.',
    metrics: [
      {
        value: '46',
        label: 'test functions',
        href: 'https://github.com/aminul01-g/IntelliReview/tree/main/backend/tests',
      },
      {
        value: '4',
        label: 'AST-supported languages',
        href: 'https://github.com/aminul01-g/IntelliReview/blob/main/docs/architecture.md',
      },
      { value: '3', label: 'specialist review agents' },
    ],
  },
  'krishi-bondhu': {
    kind: 'services',
    eyebrow: 'Domain architecture',
    title: 'Deterministic services around a Bengali assistant.',
    caption: 'The project separates conversational routing from repeatable domain calculations.',
    services: ['Vision fallback', 'Irrigation estimate', 'Price trend', 'Yield forecast'],
    resilience: { value: '3 tiers', label: 'vision fallback before a diagnosis is shown' },
  },
  'groq-langgraph-rag': {
    kind: 'routes',
    eyebrow: 'Visible routing',
    title: 'Three answer paths, one trace.',
    caption:
      'The graph exposes which source was selected; the rebuilt retrieval core is benchmarked on BEIR SciFact (flagship branch, PR #6).',
    routes: ['Document retrieval', 'Web search', 'Direct answer'],
    index: [
      { label: 'Dense nDCG@10 (BEIR SciFact)', value: '0.7215' },
      { label: 'Hybrid Recall@100', value: '0.9650' },
      { label: 'Embedding', value: '384 dimensions' },
    ],
  },
  spector: {
    kind: 'gates',
    eyebrow: 'Execution boundary',
    title: 'Every plan passes the gate before tools run.',
    caption:
      'The development repository is private; this page records the architecture, gates and clients without claiming a task-success benchmark.',
    gates: ['Plan schema', 'Capability resolution', 'Policy evaluation'],
    clients: ['REST API', 'Textual TUI', 'React web UI'],
  },
  careerlens: {
    kind: 'weights',
    eyebrow: 'Documented evaluation',
    title: 'A score that can be checked by hand.',
    caption:
      'Top-3 hit rate is reported on a small labelled set; it is not a labour-market generalization claim.',
    weights: [
      { label: 'Weighted skill coverage', value: 60 },
      { label: 'TF-IDF cosine similarity', value: 40 },
    ],
    result: { value: '1.000', label: 'top-3 hit rate' },
    sample: { value: '26', label: 'labelled profiles' },
    tests: { value: '754', label: 'test functions in repository' },
  },
  'people-flow': {
    kind: 'signals',
    eyebrow: 'Computer-vision pipeline',
    title: 'Track identity, then derive movement.',
    caption: 'The committed heatmap is a visual summary, not a calibrated density estimate.',
    method: ['YOLOv8 detection', 'ByteTrack IDs', 'Line-crossing events'],
    outputs: ['IN / OUT counts', 'Decaying heatmap'],
  },
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  category: 'LLM systems' | 'Agents' | 'Computer vision' | 'Applied ML';
  year: string;
  role: string;
  context?: string;
  stack: string[];
  repo?: string;
  demo?: string;
  demoLabel?: string;
  demoNote?: string;
  image?: ImageMetadata;
  imageAlt?: string;
  imageCaption?: string;
  problem: string;
  approach: string[];
  flow: string[];
  decisions: { title: string; body: string }[];
  evidence: { value: string; label: string; href?: string }[];
  limitations: string[];
  featured: boolean;
  coverStat?: { value: string; label: string };
};

export const projects: Project[] = [
  {
    slug: 'intellireview',
    title: 'IntelliReview',
    tagline: 'Hybrid code review: deterministic analysis plus LLM agents.',
    category: 'LLM systems',
    year: '2026',
    role: 'Design and implementation',
    context: 'Independent build (2026), from deterministic AST analysis to a hosted demo.',
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Groq', 'Gemini', 'Docker'],
    repo: 'https://github.com/aminul01-g/IntelliReview',
    demo: 'https://huggingface.co/spaces/aminul01-hg/IntelliReview',
    demoLabel: 'Open live demo',
    demoNote: 'The hosted demo opens on a sign-in screen. A free account is required.',
    image: intellireviewDashboard,
    imageAlt:
      'IntelliReview command centre showing health score, technical debt and analysis activity.',
    imageCaption: 'IntelliReview command centre — health score, debt and recent analysis activity.',
    problem:
      'Code review is slow and inconsistent when it depends only on static rules. Rules catch known patterns, but they miss context; an LLM can explain context, but its output is not safe to run unchecked.',
    approach: [
      'Built a deterministic phase with language-specific AST parsers for Python, JavaScript, C++ and Java, covering CWE-78, CWE-89 and CWE-22 patterns, cyclomatic complexity and near-duplicate blocks.',
      'Added a parallel LLM phase with specialist Security, Quality and Tech Debt agents, returning contextual findings and drop-in fix patches in a Monaco diff view.',
      'Implemented a YAML rule compiler so teams can add project-specific rules without editing application code.',
      'Added JWT and API-key authentication, scan history, a telemetry feedback loop and a FastAPI backend behind a React SPA.',
      'Packaged the application for deployment and documented the architecture, security model and runbook in the repository.',
    ],
    flow: [
      'Source upload',
      'AST + rules',
      'LLM review agents',
      'Patch suggestions',
      'Reviewer decides',
    ],
    decisions: [
      {
        title: 'Deterministic first, generative second',
        body: 'The AST pass runs before any model call. It gives the reviewer reproducible findings, and it gives the LLM a structured set of facts instead of asking it to guess.',
      },
      {
        title: 'Suggestions, not automatic commits',
        body: 'Every generated patch is displayed for a human to accept or reject. Model output never writes to a repository on its own.',
      },
      {
        title: 'Rules are data',
        body: 'Custom rules live in YAML and are compiled at runtime, which keeps the rule surface auditable and separates policy from application logic.',
      },
    ],
    evidence: [
      {
        value: '46',
        label: 'test functions in the repository',
        href: 'https://github.com/aminul01-g/IntelliReview/tree/main/backend/tests',
      },
      {
        value: '4',
        label: 'languages parsed by the AST layer',
        href: 'https://github.com/aminul01-g/IntelliReview/blob/main/docs/architecture.md',
      },
      {
        value: 'Docs',
        label: 'architecture, security model and runbook',
        href: 'https://github.com/aminul01-g/IntelliReview/tree/main/docs',
      },
    ],
    limitations: [
      'The hosted demo requires an account, so a reviewer cannot inspect the dashboard anonymously yet.',
      'Fix suggestions still need human review; the project does not claim a benchmark for patch correctness.',
      'The evaluation is a test suite and internal documentation, not a public code-review benchmark.',
    ],
    featured: true,
  },
  {
    slug: 'krishi-bondhu',
    title: 'KrishiBondhu',
    tagline: 'A Bengali farmer assistant with vision, retrieval and deterministic domain models.',
    category: 'Computer vision',
    year: '2025',
    role: 'AI and full-stack integration',
    context: 'Built at BUBT Tech Fusion Fest 2025.',
    stack: ['Python', 'FastAPI', 'React', 'Vite', 'CrewAI', 'OpenCV', 'Prophet', 'Docker'],
    repo: 'https://github.com/aminul01-g/krishi-bondhu',
    demo: 'https://huggingface.co/spaces/aminul01-hg/KrishiBondhu',
    demoLabel: 'Open live demo',
    demoNote: 'The Hugging Face Space can take a minute to wake from a cold start.',
    problem:
      'Farmers in Bangladesh need local, practical advice in Bengali. A generic chatbot is not enough: crop disease, irrigation, market prices and yield each need a different kind of model and a different failure mode.',
    approach: [
      'Built a React/Vite PWA with a Bengali interface, offline queueing and a FastAPI backend.',
      'Added a conversational path led by a Bengali Interpreter agent that delegates to specialist CrewAI agents for agronomy, market and weather questions.',
      'Added a deterministic feature path for crop-disease vision, Hargreaves–Samani irrigation estimates, Prophet price trends and a Random Forest yield model.',
      'Used a three-tier vision fallback so a low-confidence image does not become a confident wrong answer.',
      'Documented the architecture with a service map and kept the live demo deployable on Hugging Face Spaces.',
    ],
    flow: [
      'Bengali UI',
      'FastAPI',
      'CrewAI / domain services',
      'Vision + forecast models',
      'Grounded reply',
    ],
    decisions: [
      {
        title: 'Two paths, not one prompt',
        body: 'Free-text chat goes through agents; structured features call services directly. This keeps deterministic calculations out of the language model.',
      },
      {
        title: 'Bengali first',
        body: 'The interface, prompts and agent roles were designed around Bengali input rather than translated from an English product at the end.',
      },
      {
        title: 'Fail visibly on low confidence',
        body: 'The vision path falls back instead of forcing a diagnosis when the image does not support one.',
      },
    ],
    evidence: [
      {
        value: 'Live',
        label: 'public Hugging Face demo',
        href: 'https://huggingface.co/spaces/aminul01-hg/KrishiBondhu',
      },
      {
        value: 'Docs',
        label: 'service architecture and setup in the repository',
        href: 'https://github.com/aminul01-g/krishi-bondhu',
      },
      { value: '2025', label: 'built at BUBT Tech Fusion Fest' },
    ],
    limitations: [
      'Field accuracy for crop-disease images has not been independently benchmarked; the demo is a prototype, not agronomic advice.',
      'The hosted Space has a cold start and is not a production service.',
      'The project was built during a hackathon, so some features are intentionally scoped for demonstration.',
    ],
    featured: true,
  },
  {
    slug: 'groq-langgraph-rag',
    title: 'LangGraph RAG',
    tagline: 'A retrieval agent that decides when to search documents, the web, or neither.',
    category: 'LLM systems',
    year: '2025',
    role: 'Design and implementation',
    context: 'Flagship rebuild (2026): local-first retrieval core, measured on BEIR SciFact.',
    stack: [
      'Python',
      'LangGraph',
      'LangChain',
      'Pinecone',
      'Groq',
      'Tavily',
      'FastAPI',
      'Streamlit',
      'Docker',
    ],
    repo: 'https://github.com/aminul01-g/groq-langgraph-rag',
    problem:
      'A document chatbot is only useful if it knows what it does not know. Retrieval over a private corpus goes stale, while a web search can ignore the documents that make the answer specific.',
    approach: [
      'Built a LangGraph router that chooses between Pinecone document retrieval, Tavily web search and a direct answer.',
      'Documented the indexing pipeline: PDF extraction, 1,000-character chunks with 200-character overlap, 384-dimensional embeddings and Pinecone storage.',
      'Rebuilt the retrieval core local-first — in-house BM25, dense embeddings (bge-small via ONNX) and reciprocal-rank hybrid fusion over content-addressed chunks — and measured it on BEIR SciFact (5,183 documents, 300 queries) with bootstrap confidence intervals.',
      'Exposed the graph through a FastAPI service and a Streamlit client with an execution trace for each answer.',
      'Packaged the backend and UI with Docker Compose and added health checks.',
    ],
    flow: [
      'Question',
      'LangGraph router',
      'Pinecone / Tavily / direct',
      'Grounded answer',
      'Trace',
    ],
    decisions: [
      {
        title: 'Routing is part of the product',
        body: 'The route decision is visible in the trace. That makes a wrong answer debuggable instead of looking like a model failure.',
      },
      {
        title: 'Trace before polish',
        body: 'The UI exposes which branch ran and what context was retrieved, because an untraceable RAG system is difficult to improve.',
      },
      {
        title: 'Ship a reproducible stack',
        body: 'Docker Compose and documented environment variables keep the project runnable without reconstructing the author’s machine.',
      },
    ],
    evidence: [
      {
        value: '0.7215',
        label: 'dense nDCG@10 on BEIR SciFact (95% CI 0.679–0.765; flagship branch, PR #6)',
      },
      {
        value: '0.9650',
        label: 'hybrid recall@100 on BEIR SciFact — 5,183 documents, 300 queries',
      },
      { value: 'Trace', label: 'per-query execution viewer in the Streamlit UI' },
    ],
    limitations: [
      'Retrieval quality is now measured on BEIR SciFact (flagship branch, PR #6); grounded-generation evaluation is newer and less mature than the retrieval numbers.',
      'The original hosted router paths require Groq, Pinecone and Tavily credentials; the grounded retrieval core runs locally with no API keys.',
      'The chunking and embedding choices are documented, but they have not been ablated.',
    ],
    featured: true,
  },
  {
    slug: 'spector',
    title: 'SPECTOR',
    tagline: 'Policy-governed capability composition for agentic systems.',
    category: 'Agents',
    year: '2026',
    role: 'Design and implementation',
    context: 'Private development repository; this page is the public record of the design.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'Redis', 'React', 'Textual'],
    problem:
      'Agent systems need to compose tools from different providers without letting unchecked model output reach a shell, an HTTP client or a file write.',
    approach: [
      'Built a capability registry that resolves tools from independently managed provider boundaries.',
      'Composed capabilities into recipes and validated every plan structurally before execution.',
      'Added a policy evaluation gate between plan resolution and tool execution, so model output cannot bypass the contract.',
      'Shipped a Python v0.2.0 implementation with a REST API, a Textual TUI and a React web interface.',
      'Documented the architecture decisions and release gates alongside the private codebase.',
    ],
    flow: ['Intent', 'Recipe / plan', 'Capability resolution', 'Policy gate', 'Tool execution'],
    decisions: [
      {
        title: 'Separate what from how',
        body: 'SPECTOR decides what should happen and whether it is allowed; provider agents decide how; tools execute and report. The boundary is explicit.',
      },
      {
        title: 'No unchecked execution',
        body: 'A plan must pass structural validation, capability resolution and policy evaluation before any tool is called.',
      },
      {
        title: 'Publish the reasoning',
        body: 'ADRs and the implementation plan are written alongside the code in the private repository. The public record of those decisions is this page: the gates, the clients, and what is not claimed.',
      },
    ],
    evidence: [
      { value: 'v0.2.0', label: 'Python implementation (private repository)' },
      {
        value: 'ADRs',
        label: 'architecture decisions and acceptance gates documented with the code',
      },
      { value: '3', label: 'clients: REST API, TUI and web UI' },
    ],
    limitations: [
      'The development repository is private and no public snapshot is published, so the code cannot be inspected from this page yet.',
      'No public benchmark for agent task success or policy coverage is published.',
      'The full stack requires PostgreSQL with pgvector and Redis, so it is not a one-click demo.',
    ],
    featured: true,
  },
  {
    slug: 'careerlens',
    title: 'CareerLens AI',
    tagline: 'Explainable career matching with a visible skill-gap report.',
    category: 'Applied ML',
    year: '2026',
    role: 'Team project (SDP400)',
    context:
      'Built as a team project for SDP400. The repository documents the full system and evaluation.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Next.js', 'React', 'scikit-learn', 'Groq'],
    repo: 'https://github.com/aminul01-g/sdp400-CareerLens_AI',
    problem:
      'Career advice is often generic. A useful system has to explain why a role fits, which skills are missing, and how confident the match actually is.',
    approach: [
      'Built a knowledge base of 250 skills, 100 job roles and 1,234 weighted requirements across 21 role families.',
      'Implemented an explainable score: 60% weighted skill coverage and 40% TF-IDF cosine similarity, with both components stored and displayed.',
      'Added context signals for experience, level, recency and depth so two profiles with the same skills do not receive the same ranking.',
      'Built CV extraction for PDF and DOCX files with a user-confirmation step before anything is saved.',
      'Added tiered skill-gap reports, nine CRUD modules, authentication, rate limiting and an optional Groq assistant that explains but never invents the score.',
    ],
    flow: [
      'Profile / CV',
      'Skill extraction',
      'Weighted coverage + TF-IDF',
      'Ranked roles',
      'Skill-gap report',
    ],
    decisions: [
      {
        title: 'Explain every number',
        body: 'The engine stores both score components and displays the arithmetic. The language model explains the result; it does not produce the ranking.',
      },
      {
        title: 'The user confirms CV data',
        body: 'Extracted skills and history are proposed section by section and only saved after confirmation, which avoids silent errors from parsing.',
      },
      {
        title: 'No trained model by design',
        body: 'The scoring is a formula so every result can be checked by hand. The limitations of that choice are documented rather than hidden.',
      },
    ],
    evidence: [
      {
        value: '1.000',
        label: 'documented top-3 hit rate on 26 labelled profiles (threshold 0.75)',
      },
      { value: '754', label: 'test functions counted in the repository' },
      {
        value: 'Docs',
        label: 'evaluation report and limitations',
        href: 'https://github.com/aminul01-g/sdp400-CareerLens_AI/tree/main/docs',
      },
    ],
    limitations: [
      'The evaluation set has 26 labelled profiles, which is enough for a course project but not a labour-market study.',
      'The project is a team effort; this page describes the system, not sole authorship of every module.',
      'There is no trained model, and the optional assistant requires a Groq API key.',
    ],
    featured: true,
  },
  {
    slug: 'people-flow',
    title: 'People Flow Tracker',
    tagline: 'Counting people and visualising movement with YOLOv8 and ByteTrack.',
    category: 'Computer vision',
    year: '2025',
    role: 'Implementation',
    context: 'Notebook pipeline (2025) with committed video and heatmap artefacts.',
    stack: ['Python', 'YOLOv8', 'ByteTrack', 'OpenCV', 'Jupyter'],
    repo: 'https://github.com/aminul01-g/people-flow-tracker-yolov8',
    image: peopleFlowHeatmap,
    imageAlt: 'Decaying movement-intensity heatmap produced by the People Flow Tracker.',
    imageCaption: 'Decaying movement-intensity heatmap generated from the annotated clip.',
    problem:
      'Understanding how people move through a space usually means watching video and counting manually. A useful pipeline should produce entry/exit counts and a spatial summary without custom work for every clip.',
    approach: [
      'Used YOLOv8 for person detection and ByteTrack for identity-aware tracking across frames.',
      'Defined a line-crossing rule to count IN and OUT events.',
      'Built a decaying movement-intensity heatmap so the output shows where activity accumulated, not just a total.',
      'Committed an annotated video and the final heatmap as reproducible artefacts.',
    ],
    flow: [
      'Video input',
      'YOLOv8 detection',
      'ByteTrack IDs',
      'Line crossing + heatmap',
      'Annotated output',
    ],
    decisions: [
      {
        title: 'Count events, not detections',
        body: 'Tracking IDs are what make an entry/exit count meaningful; raw detections would double-count the same person.',
      },
      {
        title: 'Show the spatial story',
        body: 'The heatmap adds information that a single count cannot: where movement concentrates and how it decays over time.',
      },
      {
        title: 'Publish the output',
        body: 'The annotated video and heatmap are in the repository so the result can be inspected without rerunning the notebook.',
      },
    ],
    evidence: [
      {
        value: 'Heatmap',
        label: 'committed output image',
        href: 'https://github.com/aminul01-g/people-flow-tracker-yolov8',
      },
      { value: '2', label: 'tracked signals: line crossings and movement intensity' },
      { value: 'Notebook', label: 'reproducible Python/Colab pipeline' },
    ],
    limitations: [
      'This is a notebook pipeline, not a deployed service.',
      'Accuracy depends on camera angle, occlusion and lighting; no benchmark across datasets is published.',
      'The heatmap is a visual summary, not a calibrated density estimate.',
    ],
    featured: true,
  },
];

export type LabItem = {
  title: string;
  year: string;
  summary: string;
  stack: string[];
  repo: string;
  note?: string;
};

export const lab: LabItem[] = [
  {
    title: 'Smart Air Guardian',
    year: '2026',
    summary:
      'ESP32 air-quality monitor that computes US EPA AQI, runs three scikit-learn models as embedded C++ inference and streams telemetry to a Firebase-backed PWA.',
    stack: ['C++', 'Python', 'scikit-learn', 'ESP32', 'Firebase'],
    repo: 'https://github.com/aminul01-g/Smart_Air_Guardian',
    note: 'Hardware and edge-ML project.',
  },
  {
    title: 'Liver Cirrhosis Classification',
    year: '2026',
    summary:
      'Benchmarked 13 scikit-learn pipelines on a 100-patient dataset with repeated cross-validation, a held-out test set and a leakage sensitivity analysis.',
    stack: ['Python', 'scikit-learn', 'Jupyter'],
    repo: 'https://github.com/aminul01-g/liver-cirrhosis-ml-classification',
    note: 'Evaluation-focused; the near-perfect scores are a property of a small, unusually clean dataset, not a clinical claim.',
  },
  {
    title: 'BERT SQuAD Fine-tuning',
    year: '2025',
    summary:
      'Fine-tuned bert-base-uncased on SQuAD v1.1 for extractive question answering with Hugging Face Transformers, including tokenisation, Trainer-based training and sample inference.',
    stack: ['Python', 'PyTorch', 'Hugging Face', 'Jupyter'],
    repo: 'https://github.com/aminul01-g/qa-transformers-finetune',
    note: 'Paper reproduction / learning project.',
  },
  {
    title: 'Next Word Prediction — LSTM',
    year: '2025',
    summary:
      'Word-level LSTM in PyTorch covering dataset construction, training and inference on real text.',
    stack: ['Python', 'PyTorch', 'NLP'],
    repo: 'https://github.com/aminul01-g/my-learning-hub/tree/main/07_DeepLearning/Next_Word_Prediction-LSTM',
    note: 'Learning project.',
  },
  {
    title: 'Question Answering — RNN',
    year: '2025',
    summary:
      'A small sequence-to-sequence RNN in PyTorch trained on question-answer pairs to demonstrate the mechanics of QA models.',
    stack: ['Python', 'PyTorch', 'NLP'],
    repo: 'https://github.com/aminul01-g/my-learning-hub/tree/main/07_DeepLearning/Question_Answer_prediction-RNN',
    note: 'Learning project.',
  },
  {
    title: 'University Management System',
    year: '2025',
    summary:
      'Console Java application for students, teachers, courses and enrolments across five departments, with SQLite persistence and a CSV fallback.',
    stack: ['Java', 'SQLite', 'JDBC'],
    repo: 'https://github.com/aminul01-g/University-Management-System',
    note: 'CSE341 group project.',
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
