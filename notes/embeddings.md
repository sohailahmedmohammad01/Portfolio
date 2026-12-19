# Embeddings
## What an embedding is
An embedding is a list of numbers representing the meaning of text. Texts with similar meaning land close together, so "cancel my plan" can match "end a subscription" without sharing words.
## Cosine similarity
Cosine similarity measures the angle between two vectors and ignores their length. When vectors are normalised to length one, cosine similarity equals the dot product.
## Changing the embedding model
Vectors from different models are not comparable. Switching models means re-embedding every document. Build the new index beside the old one, evaluate it, then switch traffic over.
## Weaknesses of embeddings
Embeddings are weak on exact identifiers such as error codes, product numbers and rare names. Negation is also unreliable. Keyword search covers the exact-match cases.
