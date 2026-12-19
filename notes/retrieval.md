# Retrieval
## BM25
BM25 scores documents by keyword overlap. Rare words count more, repeated words give diminishing returns, and long documents are penalised. It needs no model and is a strong baseline.
## Hybrid search
Hybrid search runs keyword and vector retrieval together. Keywords catch exact terms and vectors catch paraphrases, so the two fail on different queries.
## Reciprocal rank fusion
Reciprocal rank fusion merges ranked lists by adding 1 / (k + rank) for each document, with k often 60. It uses positions only, so scores on different scales need no calibration.
## Reranking
A cross-encoder reranker reads the query and a candidate together and scores the pair. It is more accurate than comparing separate embeddings but too slow for the whole collection, so retrieve perhaps 50 candidates and rerank down to 5.
## Query rewriting
Rewrite follow-up questions into standalone queries using the chat history. "What about the second one?" retrieves nothing useful on its own.
