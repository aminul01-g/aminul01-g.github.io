---
title: "Your RAG system has no benchmark until you run it on the real system"
metaTitle: "Your RAG system has no benchmark"
description: "A LangGraph retrieval agent, a 55-question evaluation harness, and the honest part: the numbers so far are mock, not system performance."
date: "2026-09-04"
readingTime: "3 min"
---

I built a LangGraph retrieval agent with a router: answerable questions go to retrieval (Pinecone, `all-MiniLM-L6-v2` embeddings, Groq `openai/gpt-oss-120b`), unanswerable ones go to the web (Tavily) or get refused. The router leaves a trace, so a wrong answer can be debugged.

Then I wrote an evaluation harness, `eval/evaluate_rag.py`, and a labelled dataset of 55 hand-written questions: 40 answerable, 15 unanswerable to test refusal. The harness measures token F1 (answerable only), context overlap, route distribution, judge sufficiency rate, abstention-marker rate, and latency p50/p95.

Here is the honest part: I have only ever run that harness as a mock self-test. The committed numbers — token F1 0.2392, context overlap 0.6742, all 55 questions routed to `rag_lookup`, abstention-marker rate 0.0, latency p50 0.001s — are mock numbers. They are not system performance, and I will not quote them as if they were.

What the harness does not measure matters as much as what it does: no recall@k (the trace only keeps a 200-character summary of retrieved content, no chunk IDs or scores), no faithfulness or hallucination measurement, and no cost. A real run also has real prerequisites: Groq, Pinecone, and Tavily keys; the corpus PDF, which is not in the repo and has to be generated; and a backend that cannot start without Pinecone.

So the post is not "my RAG scores X". It is a checklist I now use before claiming anything about a retrieval system:

1. **A labelled set with unanswerable questions.** If every question is answerable, you never test refusal, and refusal is where retrieval systems fail quietly.
2. **Metrics that match the failure modes.** Token F1 for answer quality, context overlap for retrieval, abstention rate for refusal, route distribution for the router. One number is never enough.
3. **A trace for every answer.** If you cannot see what was retrieved and which route was taken, you cannot debug a wrong answer — you can only re-run and hope.
4. **Mock is not measurement.** A dry-run self-test checks that the harness works. It tells you nothing about the system. Say which one your numbers are.
5. **Name what you do not measure.** Recall@k, faithfulness, cost — if your harness cannot produce them, write that down instead of letting the reader assume.

The real run is not scheduled — I skipped it for now, and the harness is ready when the keys and corpus are. Until a real run happens, the numbers above stay labelled mock, and I will not quote them as system performance.

> **Update, December 2026:** since this post, the retrieval core was rebuilt local-first (in-house BM25, bge-small dense embeddings via ONNX, reciprocal-rank hybrid fusion over content-addressed chunks) and measured on the BEIR SciFact benchmark (5,183 documents, 300 queries): dense nDCG@10 0.7215 (95% CI 0.679–0.765), hybrid recall@100 0.9650 — committed on the flagship branch (PR #6) with confidence intervals, and summarised in the [LangGraph RAG case study](/work/groq-langgraph-rag/). That measurement covers the rebuilt retrieval core on a public benchmark. The 55-question end-to-end harness described above — token F1, abstention and route distribution on the hosted Groq/Pinecone/Tavily system — has still only been run as a mock self-test, so its numbers remain mock, exactly as stated here.
