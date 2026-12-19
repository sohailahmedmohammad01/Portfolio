# Vector databases
## Exact versus approximate search
Exact nearest neighbour search compares the query with every vector, which is accurate but linear in collection size. Approximate search (ANN) visits a fraction of the vectors and trades a little recall for much lower latency.
## HNSW
HNSW is a layered graph index. Search starts in a sparse top layer and moves greedily to closer neighbours on the way down. It is fast with high recall, but uses a lot of memory and is slow to build. Raising ef_search improves recall and increases latency.
## IVF
IVF clusters vectors into lists and searches only the lists nearest the query. It uses less memory than HNSW. Raising the number of probes improves recall and increases latency.
## When to use pgvector
Choose pgvector when you already run Postgres and want vectors, metadata, joins and transactions in one system. Consider a dedicated vector database when scale, filtering performance or operational needs outgrow it.
## Metadata filtering and tenants
Filter by tenant and permissions inside the query, never after generation. Filtering after an approximate search can leave too few results, so check how the index handles filtered queries.
