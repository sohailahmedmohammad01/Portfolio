"""Score each retrieval method: python3 evaluate.py

hit@k = share of questions whose right section is in the top k.
MRR   = average of 1 / position of the right section (0 if it is not found).
"""
from rag import Index, load_chunks

# "exact" questions share words with the notes; "paraphrase" ones mostly do not.
CASES = [
    ("exact", "Why use overlap between chunks?", "chunking.md#Overlap"),
    ("exact", "How does HNSW search work?", "vector-databases.md#HNSW"),
    ("exact", "What does reciprocal rank fusion do?", "retrieval.md#Reciprocal rank fusion"),
    ("exact", "When should I choose pgvector?", "vector-databases.md#When to use pgvector"),
    ("exact", "How do I defend against prompt injection?", "agents-and-security.md#Prompt injection"),
    ("exact", "What is faithfulness?", "evaluation.md#Faithfulness"),
    ("exact", "How should I retry a 429 error?", "production.md#Rate limits and retries"),
    ("exact", "RAG or fine-tuning?", "agents-and-security.md#RAG versus fine-tuning"),
    ("paraphrase", "My bot makes things up. What do I do?", "agents-and-security.md#Reducing hallucinations"),
    ("paraphrase", "Our monthly bill is too high", "production.md#Reducing cost"),
    ("paraphrase", "One customer must not see another customer's files", "vector-databases.md#Metadata filtering and tenants"),
    ("paraphrase", "How long should each passage be?", "chunking.md#Chunk size trade-off"),
    ("paraphrase", "Users stare at a blank screen while the reply is written", "production.md#Streaming responses"),
    ("paraphrase", "Can I swap to a newer vectoriser without redoing everything?", "embeddings.md#Changing the embedding model"),
    ("paraphrase", "How do I debug a bad reply from last Tuesday?", "production.md#Observability"),
    ("paraphrase", "Sort the first results again with a slower, smarter model", "retrieval.md#Reranking"),
]


def position(index, question, expected, method):
    sources = [c.source for _, c in index.search(question, method, top_k=len(index.chunks))]
    return sources.index(expected) + 1 if expected in sources else None


def main():
    index = Index(load_chunks())
    known = {c.source for c in index.chunks}
    for _, _, expected in CASES:
        assert expected in known, f"Eval expects a section that does not exist: {expected}"

    print(f"{len(index.chunks)} chunks, {len(CASES)} questions\n")
    print(f"{'method':8} {'questions':11} {'hit@1':>6} {'hit@4':>6} {'MRR':>6}")
    for method in ("bm25", "vector", "hybrid"):
        for kind in ("exact", "paraphrase"):
            ranks = [position(index, q, e, method) for t, q, e in CASES if t == kind]
            hit = lambda k: sum(r is not None and r <= k for r in ranks) / len(ranks)
            mrr = sum(1 / r for r in ranks if r) / len(ranks)
            print(f"{method:8} {kind:11} {hit(1):6.0%} {hit(4):6.0%} {mrr:6.2f}")

    print("\nMissed by hybrid (right section not in the top 4):")
    for _, question, expected in CASES:
        rank = position(index, question, expected, "hybrid")
        if rank is None or rank > 4:
            print(f"  {question}\n    wanted {expected}, position: {rank or 'not found'}")


if __name__ == "__main__":
    main()
