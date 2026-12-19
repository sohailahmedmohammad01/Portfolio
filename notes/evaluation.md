# Evaluation
## Evaluate retrieval separately
Measure retrieval and generation separately. If the right passage was never retrieved, changing the prompt cannot fix the answer.
## Recall at k and MRR
Recall at k is the share of relevant passages found in the top k results. Mean reciprocal rank averages 1 / position of the first relevant result, so it rewards putting the right passage first.
## Faithfulness
Faithfulness asks whether every claim in the answer is supported by the retrieved passages. Answer relevance asks whether the response addresses the question. An answer can be faithful and still irrelevant.
## LLM as judge
A model can grade answers at scale against a rubric. Validate the judge against human labels first, and watch for bias towards longer answers or the first option shown.
## Building a test set
Start with 30 to 50 real questions with known source passages. Include questions the documents cannot answer, so you can test that the system declines. Add every production failure as a new case.
