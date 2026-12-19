# Chunking
## Why chunk documents
Chunking splits documents into passages small enough to retrieve precisely and fit in a prompt. One embedding for a whole long document blurs many topics together, so specific questions match it poorly.
## Chunk size trade-off
Small chunks match precisely but can lose the surrounding context needed to answer. Large chunks keep context but dilute the match and cost more prompt tokens. A few hundred tokens is a common starting point; choose the final size by measuring retrieval on your own questions.
## Overlap
Overlap repeats the end of one chunk at the start of the next, so a fact that straddles a boundary is still found whole. Too much overlap fills the results with near duplicates.
## Structure-aware chunking
Split on headings, paragraphs, functions or table rows before falling back to a fixed size. Keep the document title and section heading with each chunk, because a passage such as "it expires after 30 days" is useless without its subject.
