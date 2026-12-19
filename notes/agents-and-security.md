# Agents and security
## Tool calling
The model returns a structured request naming a tool and its arguments. Your code validates the arguments, runs the tool and sends back the result. The model never executes the function itself.
## RAG versus agentic RAG
Basic RAG retrieves once and then answers. Agentic RAG gives the model search as a tool, so it can decide when to search, refine its query and search again. It handles multi-step questions at the price of latency, cost and predictability.
## RAG versus fine-tuning
Use RAG for facts that change, must be cited or depend on permissions. Use fine-tuning for consistent style, format or a narrow behaviour. Fine-tuning is a poor way to add fresh knowledge.
## Prompt injection
Retrieved documents can contain hostile instructions. Treat them as data, give tools the least privilege they need, and require approval for risky actions. No prompt wording fully prevents injection, so enforce limits in code.
## Reducing hallucinations
Ground answers in retrieved passages, require citations, and let the model say it does not know. Improve retrieval first, because missing context is a common cause of invented answers.
