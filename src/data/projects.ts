import type { ImageMetadata } from 'astro';
import intellireviewDashboard from '../assets/images/intellireview-dashboard.png';
import peopleFlowHeatmap from '../assets/images/people-flow-heatmap.webp';
import conceptCbmDashboard from '../assets/images/concept-cbm-dashboard.png';

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  category: 'LLM systems' | 'Agents' | 'Computer vision' | 'Applied ML' | 'Research';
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
    slug: 'concept-cbm-guidelines',
    title: 'Concept-CBM Guidelines',
    tagline:
      'When is a concept bottleneck equivalent to a black box? A preregistered measurement study on Derm7pt.',
    category: 'Research',
    year: '2026',
    role: 'First author — study design, experiments, analysis, writing',
    context:
      'Team research project, BUBT CSE. Supervisor: Ashifur Rahman (ASR). With AL Imran Khan and Parvez Hasan Sharif.',
    stack: ['Python', 'scikit-learn', 'PyTorch', 'OpenCLIP', 'NumPy', 'SciPy', 'LaTeX', 'pytest'],
    repo: 'https://github.com/aminul01-g/concept-cbm-guidelines-main',
    image: conceptCbmDashboard,
    imageAlt:
      'AUROC comparison chart from the Concept-CBM study showing black-box and bottleneck conditions across encoders.',
    imageCaption:
      'Grouped-fold AUROC across black-box, soft-CBM and hard-CBM conditions — ResNet-50, DermLIP and CLIP.',
    problem:
      'Concept bottleneck models (CBMs) route a skin-lesion prediction through clinically named dermoscopic concepts, and are often reported to match black-box accuracy. But equivalence claims on Derm7pt rest on three unexamined choices: training the label head on in-sample concept predictions, random folds when filename prefixes encode diagnosis, and a label-dependently filtered case pool. “No significant difference” is not an equivalence test.',
    approach: [
      'Preregistered a six-part measurement study (E1–E6) over frozen ResNet-50, CLIP ViT-B/16 and DermLIP features with 10×5 repeated cross-validation and two estimands (per-repeat single model; pooled repeat-averaged OOF).',
      'Replaced in-sample label-head training with cross-fitted label heads (inner out-of-fold concept predictions) and kept the legacy protocol as a paired comparator on identical folds.',
      'Tested soft-CBM equivalence against preregistered margins (0.05/0.03/0.02) using 90% DeLong/TOST intervals instead of reading a non-significant difference as parity.',
      'Reconstructed the unfiltered 609-case pool to quantify the asymmetric filter, dissected folding with leave-one-prefix-out and a prefix-permutation null, decomposed per-concept value, and re-audited calibration.',
      'Packaged the record: a 54-page thesis report, a 17-page Elsevier-format manuscript, a generated 3-page supplement, a frozen-artifact SHA-256 manifest and 13 passing tests.',
    ],
    flow: [
      'Frozen features',
      'PCA-128 + heads',
      '10×5 repeated CV',
      'Equivalence + audit',
      'Report + manuscript',
    ],
    decisions: [
      {
        title: 'Equivalence testing, not “no significant difference”',
        body: 'Margins were preregistered and judged with 90% DeLong/TOST intervals. The smallest established margin is reported; the soft CBM is equivalent at ±0.03 pooled, not at ±0.02, and not as a single model.',
      },
      {
        title: 'Cross-fitted label heads as the confirmatory protocol',
        body: 'The legacy protocol fits the label head on in-sample concept predictions. Cross-fitting on inner out-of-fold predictions is the cleaner estimator — and it slightly lowered AUROC, showing the legacy numbers were mildly optimistic.',
      },
      {
        title: 'Audit the pool filter and the grouping variable',
        body: 'The 534-case pool excludes 75 non-melanoma cases that contradict their concept profiles. Reconstructing the unfiltered 609-case pool shows every condition improves while the soft gap widens; a prefix-permutation null shows prefix identity carries the grouping effect.',
      },
    ],
    evidence: [
      {
        value: '±0.03',
        label: 'soft-CBM equivalence margin established (pooled; not ±0.02)',
        href: 'https://github.com/aminul01-g/concept-cbm-guidelines-main/blob/main/experiments/cycle2_crossfitted_label_head/results_e2.json',
      },
      {
        value: '13/13',
        label: 'Cycle-2 tests passing with a frozen-artifact manifest',
        href: 'https://github.com/aminul01-g/concept-cbm-guidelines-main/tree/main/tests',
      },
      {
        value: '54 pp.',
        label: 'thesis report + 17 pp. journal manuscript and submission package',
        href: 'https://github.com/aminul01-g/concept-cbm-guidelines-main/blob/main/Concept-CBM-Report-Overleaf/Concept-CBM-Final-Report.pdf',
      },
    ],
    limitations: [
      'The inherited 534-case Derm7pt pool is label-dependently filtered; the study quantifies the effect on the unfiltered pool but does not repair the original filter.',
      'Derm7pt has no patient identifiers; diagnosis-coded prefix grouping is not patient-level validation.',
      'Frozen linear heads only; no clinician validation and no clinical claim.',
    ],
    featured: true,
    coverStat: {
      value: '±0.03',
      label: 'soft-CBM equivalence margin established (pooled)',
    },
  },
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
      'Built a deterministic phase with language-specific parsers — Python AST, JavaScript/TypeScript via esprima, and Java/C++ regex-based structural extraction — covering CWE-78, CWE-89 and CWE-22 patterns, cyclomatic complexity and near-duplicate blocks.',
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
        label: 'dense nDCG@10 on BEIR SciFact (95% CI 0.679–0.765)',
        href: 'https://github.com/aminul01-g/groq-langgraph-rag/blob/main/benchmarks/results/scifact-results.md',
      },
      {
        value: '0.9650',
        label: 'hybrid recall@100 on BEIR SciFact — 5,183 documents, 300 queries',
      },
      { value: 'Trace', label: 'per-query execution viewer in the Streamlit UI' },
    ],
    limitations: [
      'Retrieval quality is now measured on BEIR SciFact (results committed in the repository); grounded-generation evaluation is newer and less mature than the retrieval numbers.',
      'The original hosted router paths require Groq, Pinecone and Tavily credentials; the grounded retrieval core runs locally with no API keys.',
      'The chunking and embedding choices are documented, but they have not been ablated.',
    ],
    featured: true,
  },
  {
    slug: 'certis',
    title: 'CERTIS',
    tagline:
      'Retrieval QA that abstains instead of guessing, with a finite-sample bound on the error rate of committed answers.',
    category: 'LLM systems',
    year: '2026',
    role: 'Design and implementation',
    context: 'Independent build (2026). Static replay demo over 900 held-out questions.',
    stack: [
      'Python',
      'FastAPI',
      'BM25 + dense retrieval (RRF)',
      'roberta-base-squad2',
      'Cross-encoder',
      'Prometheus',
    ],
    repo: 'https://github.com/aminul01-g/certis',
    demo: 'https://aminul01-g.github.io/certis/',
    demoLabel: 'Open the replay demo',
    demoNote:
      'Static replay of 900 held-out questions — no model runs in the page, so answers cannot be cherry-picked live.',
    problem:
      'A question-answering system over a fixed corpus faces questions the corpus cannot answer. A confidence threshold tuned on calibration data does not guarantee anything about the error rate on new questions — and in my tests, the naive version of that threshold broke its own error budget most of the time.',
    approach: [
      'Built disjoint, stratified calibration, fit and test pools from SQuAD v2 (test pool: 900 questions, 449 answerable and 451 impossible), so no question used to set a threshold is used to judge it.',
      'Retrieval: hybrid BM25 plus dense embeddings fused with reciprocal rank over a persisted index (test pool recall@k 0.8011, MRR 0.7083).',
      'Reader: an extractive span model (roberta-base-squad2) with span/null scores plus a cross-encoder reranker feature. Answerable-question exact match 0.6860, F1 0.7450.',
      'Confidence: 11 answer-free features (reader margin, retrieval scores, answer-string statistics) mapped to P(correct). Confidence AUROC 0.8947, ECE 0.0204 on the test pool.',
      'Risk control: for each risk budget α chosen before seeing test data, a Learn-then-Test certificate (Clopper–Pearson) bounds the error rate among committed answers. Thresholds are tuned on calibration draws and certified before the test pool is touched.',
      'Service: FastAPI with structured JSON logs, per-client rate limiting, Prometheus-style metrics and sanitised error envelopes — no stack traces or filesystem paths returned.',
    ],
    flow: [
      'Question + corpus',
      'Hybrid retrieval',
      'Extractive reader',
      'Confidence (answer-free features)',
      'Commit or abstain (certified threshold)',
    ],
    decisions: [
      {
        title: 'Abstention is a first-class answer',
        body: 'At tight budgets (α ≤ 0.20) the certified operating point abstains on everything. That is the honest output: the reader is not good enough for the budget asked for, and the certificate says so instead of quietly lowering the bar.',
      },
      {
        title: 'Certify the operating point, then measure it once',
        body: 'Across 40 fresh calibration draws, the certified method kept its budget every time at α 0.25 and 0.30 (guarantee coverage 1.00); the naive threshold kept it 42.5% and 50% of the time at the same budgets.',
      },
      {
        title: 'Include the awkward baselines',
        body: 'A coverage-matched threshold and the reader-probability-only variant are reported alongside the full confidence model, so the selective-accuracy comparison cannot be gamed by answering fewer questions.',
      },
    ],
    evidence: [
      {
        value: '0.8393',
        label:
          'selective accuracy at certified α=0.25 (coverage 0.2489, bound honoured on held-out test)',
        href: 'https://github.com/aminul01-g/certis/blob/main/results/RESULTS.md',
      },
      {
        value: '1.00 vs 0.43',
        label:
          'guarantee coverage at α=0.25 across 40 draws — certified Learn-then-Test vs naive threshold',
        href: 'https://github.com/aminul01-g/certis/blob/main/results/RESULTS.md',
      },
      {
        value: '125',
        label: 'offline tests in the repository (guarantee, metrics, API, splits)',
        href: 'https://github.com/aminul01-g/certis/tree/main/tests',
      },
      {
        value: 'Live',
        label: 'static replay demo over the 900-question test pool',
        href: 'https://aminul01-g.github.io/certis/',
      },
    ],
    limitations: [
      'At α ≤ 0.20 the certificate abstains on all questions (coverage 0). "Honoured" includes that vacuous case — read it with the coverage column, never alone.',
      'The guarantee is finite-sample and distribution-bound: SQuAD v2 pools, one reader (roberta-base-squad2), one corpus. It is not a claim about arbitrary questions or deployments.',
      'A 30% error budget is a statistical contract with the operator, not a claim that 30% error is acceptable. This is not a chatbot or a generative RAG system.',
      'Correctness for the certificate is token-F1 ≥ 0.5 against the reference answer — a stated, checkable definition, not human judgement.',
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
      'Weighted coverage + TF‑IDF',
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
      { value: '781', label: 'test functions counted in the repository (backend/tests)' },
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
