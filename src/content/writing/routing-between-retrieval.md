---
title: "Routing between retrieval, the web, and a direct answer"
metaTitle: "Routing between retrieval and the web"
description: "Why a RAG system needs a visible routing decision, how the LangGraph graph is structured, and which retrieval measurements are still missing."
date: "2026-11-04"
readingTime: "4 min"
---

A document chatbot fails in two opposite ways. If it only reads your private corpus, it cannot answer a question the corpus never covered. If it always searches the web, it stops being a document assistant and becomes a search wrapper with extra steps.

The interesting question is not “retrieval or web search?”. It is “who decides, and can I see the decision?” That is the problem I built [groq-langgraph-rag](https://github.com/aminul01-g/groq-langgraph-rag) around: a small LangGraph agent that routes each question to Pinecone retrieval, Tavily web search, or a direct answer, then shows the route it took.

## The graph is the product

The implementation is less a chatbot than a state machine. A router inspects the question, chooses a branch, and the selected branch writes context into a shared state. The generation step reads that state. The client displays the branch and the retrieved context alongside the answer.

<div
    class="flow"
    tabindex="0"
    role="img"
    aria-label="Question to router, then Pinecone retrieval, Tavily web search or direct answer, then grounded answer and trace."
  >
    <span class="flow__node">Question</span>
    <span class="flow__arrow" aria-hidden="true">
      →
    </span>
    <span class="flow__node">Router</span>
    <span class="flow__arrow" aria-hidden="true">
      →
    </span>
    <span class="flow__node">Pinecone</span>
    <span class="flow__arrow" aria-hidden="true">
      /
    </span>
    <span class="flow__node">Tavily</span>
    <span class="flow__arrow" aria-hidden="true">
      /
    </span>
    <span class="flow__node">Direct</span>
    <span class="flow__arrow" aria-hidden="true">
      →
    </span>
    <span class="flow__node">Answer + trace</span>
  </div>

LangGraph is a good fit because the branch is explicit in the graph rather than implied by a prompt. A route can be logged, tested and replaced. If the router sends a question about an internal policy to the open web, that is a routing bug, not a mysterious generation failure.

## Why not one larger prompt?

A single prompt can be told to “use the documents when relevant, otherwise search the web”. In practice, it collapses several decisions into one opaque output. You cannot tell whether the model chose the wrong source, retrieved the wrong chunk, or ignored the right chunk. The failure has no shape.

Separating the route gives three smaller questions that can be checked independently:

- Did the router choose the right branch for this kind of question?
- Did the chosen branch return context that actually contains the answer?
- Did the generator use that context without adding claims that are not in it?

None of those questions is answered by a more impressive prompt. They are answered by evaluation sets and traces.

## Chunking choices are not neutral

The indexing pipeline extracts PDF text, splits it into chunks of roughly 1,000 characters with 200 characters of overlap, embeds each chunk into 384 dimensions and stores the result in Pinecone. Those numbers are documented in the repository because they change what the retriever can find.

They are also defaults, not findings. I have not ablated chunk size or overlap, and the repository does not pretend otherwise. A smaller chunk may improve precision and lose the sentence that gives a passage its meaning. A larger chunk may retrieve the right document and bury the answer. Until those variants are measured on a labelled question set, the current configuration is a reasonable guess with a paper trail.

> Documenting a default is not the same as validating it. The documentation makes the next experiment possible; it does not replace it.

## Make the trace part of the interface

The Streamlit client exposes the execution trace for each query: which route ran, what context came back, and what the model saw. This is deliberately unglamorous. A trace turns a bad answer into a debugging session with a starting point.

It also changes how the system is demoed. Instead of asking a viewer to trust an answer, I can show the branch that produced it. When the answer is wrong, the trace usually says whether the problem is retrieval, routing or generation before anyone opens a notebook.

## What is still missing

When this was written, there was no published retrieval or answer-quality benchmark for this project — the README said so, and the case study said so. That was the most important limitation, because everything above is architectural reasoning until it is measured.

> **Update, December 2026:** the retrieval core has since been rebuilt local-first — in-house BM25, dense embeddings (bge-small via ONNX) and reciprocal-rank hybrid fusion over content-addressed chunks — and measured on the BEIR SciFact benchmark (5,183 documents, 300 queries): dense nDCG@10 0.7215 (95% CI 0.679–0.765), hybrid recall@100 0.9650, BM25 nDCG@10 0.6481. The results are committed on the flagship branch (PR #6 in the repository), including where the confidence intervals overlap and no winner is claimed. Answer-quality and grounded-generation evaluation remain newer and less mature than the retrieval numbers.

The next version should add a small evaluation harness before it adds another feature:

- **Route accuracy:** a labelled set of questions where the correct branch is known.
- **Retrieval recall at k:** whether the chunk containing the answer appears in the top results.
- **Answer faithfulness:** whether each claim in the answer is supported by the retrieved context.
- **Cost and latency by branch:** the web path and the document path do not have the same operating cost.

A hundred well-labelled questions would be more valuable than a larger model or a prettier interface. The point of the router is to make those measurements possible; without them, the graph is only a clearer diagram of an unverified system.

## The takeaway

RAG engineering is mostly decision engineering. The model writes the sentence, but the system decides what it is allowed to read, where it looks when the documents are insufficient, and what the user can inspect afterwards. Making that decision explicit is the difference between a demo and something a team can operate.
