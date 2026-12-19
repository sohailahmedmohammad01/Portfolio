# Production AI backends
## Streaming responses
Stream tokens to the client, commonly with server-sent events, so users see output before generation ends. Track time to first token as well as total latency.
## Rate limits and retries
Retry 429 and transient 5xx errors using exponential backoff with jitter, and honour the retry-after header. Set timeouts and cap attempts, so an outage does not turn into a retry storm.
## Caching
Prompt caching reuses a repeated prompt prefix, so put stable content first. Response caching returns a stored answer for a repeated request. Semantic caching matches similar questions and can return a wrong answer when the match is too loose.
## Ingestion pipeline
Ingest documents in background workers through a queue. Make jobs idempotent with a content hash, so retries create no duplicates. Remove old chunks when a document is updated or deleted.
## Observability
Log a trace for each request: the query, retrieved chunk ids and scores, prompt version, model, token counts, latency and cost. Redact personal data before storing it.
## Reducing cost
Send fewer and better chunks, cache stable prefixes, batch offline work, and use a smaller model where evaluation shows quality holds.
