import React from 'react';

interface Evidence {
  number: string;
  capability: string;
  proof: string;
  stack: string;
  href: string;
  label: string;
}

/** Capabilities are presented through shipped work, not a logo wall. */
const evidence: Evidence[] = [
  {
    number: '01',
    capability: 'LLM systems & retrieval',
    proof:
      'Built a LangGraph router that chooses between Pinecone document retrieval and Tavily web search, with a Streamlit UI and execution tracing.',
    stack: 'LangGraph · Pinecone · FastAPI · Groq',
    href: 'https://github.com/aminul01-g/groq-langgraph-rag',
    label: 'Inspect the RAG project',
  },
  {
    number: '02',
    capability: 'Machine learning & evaluation',
    proof:
      'Compared 13 scikit-learn pipelines for medical classification with repeated cross-validation, a held-out set and a leakage sensitivity analysis.',
    stack: 'scikit-learn · pandas · Jupyter',
    href: 'https://github.com/aminul01-g/liver-cirrhosis-ml-classification',
    label: 'Inspect the evaluation',
  },
  {
    number: '03',
    capability: 'Computer vision pipelines',
    proof:
      'Tracked people in video with YOLOv8 and ByteTrack, counted line crossings and generated a decaying movement-intensity heatmap.',
    stack: 'YOLOv8 · ByteTrack · OpenCV',
    href: 'https://github.com/aminul01-g/people-flow-tracker-yolov8',
    label: 'Inspect the pipeline',
  },
  {
    number: '04',
    capability: 'APIs & full-stack delivery',
    proof:
      'Built a Bengali farmer assistant with a CrewAI chat path, deterministic feature endpoints, a React PWA and a public live demo.',
    stack: 'FastAPI · React · CrewAI · Docker',
    href: 'https://github.com/aminul01-g/krishi-bondhu',
    label: 'Inspect the application',
  },
];

export default function CapabilityEvidence(): React.ReactElement {
  return (
    <div className="mt-10 border-t border-[var(--hairline)]">
      {evidence.map((item) => (
        <article
          key={item.number}
          className="group grid gap-3 border-b border-[var(--hairline)] py-5 md:grid-cols-[3rem_1fr] md:gap-6"
        >
          <span className="font-mono text-xs text-[var(--accent-2)]">{item.number}</span>
          <div>
            <h3 className="text-lg font-semibold tracking-[-0.02em] text-[var(--ink)]">
              {item.capability}
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
              {item.proof}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-[var(--muted)]">
                {item.stack}
              </span>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--link)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-2)]"
              >
                {item.label} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
