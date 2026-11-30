// Verified GitHub metadata captured from the GitHub REST API on 2026-11-30.
// Descriptions, languages, topics and update dates are not edited or embellished.

export interface FeaturedRepo {
  name: string;
  repo: string;
  description: string;
  url: string;
  demo?: string;
  language: string;
  topics: string[];
  updated: string;
}

export const featuredRepos: FeaturedRepo[] = [
  {
    name: 'IntelliReview',
    repo: 'IntelliReview',
    description:
      'Code-review platform combining deterministic AST scanning (CWE patterns, cyclomatic complexity, duplication) with Groq and Gemini agents that propose fixes; FastAPI backend, React SPA, JWT/API-key auth and YAML rules.',
    url: 'https://github.com/aminul01-g/IntelliReview',
    demo: 'https://huggingface.co/spaces/aminul01-hg/IntelliReview',
    language: 'TypeScript',
    topics: ['code-review', 'devtools', 'fastapi', 'llm', 'python'],
    updated: '2026-11-30',
  },
  {
    name: 'KrishiBondhu',
    repo: 'krishi-bondhu',
    description:
      'Farmer-assistant app for Bangladesh: React/Vite PWA and FastAPI backend with Bengali CrewAI chat plus endpoints for crop-disease vision, Hargreaves-Samani irrigation, Prophet prices and Random Forest yield.',
    url: 'https://github.com/aminul01-g/krishi-bondhu',
    demo: 'https://huggingface.co/spaces/aminul01-hg/KrishiBondhu',
    language: 'Python',
    topics: ['agriculture', 'bangla', 'computer-vision', 'crewai', 'fastapi'],
    updated: '2026-11-30',
  },
  {
    name: 'LangGraph RAG Chatbot',
    repo: 'groq-langgraph-rag',
    description:
      'RAG chatbot that routes questions between Pinecone document retrieval, Tavily web search or direct answers via a LangGraph agent; FastAPI backend and Streamlit UI expose execution traces, with Docker Compose deployment.',
    url: 'https://github.com/aminul01-g/groq-langgraph-rag',
    language: 'Python',
    topics: ['fastapi', 'groq', 'langchain', 'langgraph', 'pinecone'],
    updated: '2026-11-26',
  },
  {
    name: 'SPECTOR Showcase',
    repo: 'spector-showcase',
    description:
      'Public sanitized showcase of SPECTOR \u2014 a capability-composition agent with policy-governed execution (Python v0.2.0).',
    url: 'https://github.com/aminul01-g/spector-showcase',
    language: 'Python',
    topics: ['agentic-ai', 'ai-agents', 'fastapi', 'llm', 'policy-engine'],
    updated: '2026-11-26',
  },
  {
    name: 'CareerLens AI',
    repo: 'sdp400-CareerLens_AI',
    description:
      'Career recommendation app: build a profile or upload a CV to get ranked AI/ML job roles with explainable compatibility scores and a skill-gap report; FastAPI, PostgreSQL, Next.js and an optional Groq assistant.',
    url: 'https://github.com/aminul01-g/sdp400-CareerLens_AI',
    language: 'Python',
    topics: ['career-development', 'fastapi', 'machine-learning', 'nextjs', 'nlp'],
    updated: '2026-10-21',
  },
  {
    name: 'People Flow Tracker',
    repo: 'people-flow-tracker-yolov8',
    description:
      'Computer-vision notebook that tracks people in video with YOLOv8 and ByteTrack, counts IN/OUT line crossings, and builds a decaying movement-intensity heatmap; annotated video and final heatmap are committed.',
    url: 'https://github.com/aminul01-g/people-flow-tracker-yolov8',
    language: 'Jupyter Notebook',
    topics: ['computer-vision', 'heatmap', 'object-detection', 'object-tracking', 'opencv'],
    updated: '2026-11-26',
  },
];
