# Aurora Labs assistant
<img width="1920" height="1010" alt="image" src="https://github.com/user-attachments/assets/08357aa9-0fb9-4366-8199-8c9172245b98" />


An AI assistant for Aurora Hills (`core/`), orchestrated with LangGraph. `web/` is the chat UI,
plus a copy of the Aurora Hills website with its chat popup.

Stack: Python 3.12, FastAPI, **LangGraph**, Claude (or OpenAI), Postgres with pgvector,
SQLAlchemy and Alembic, Next.js. The database is migrated automatically when the agent starts.

## Run it

Needs Python 3.12, Node 20+ and Docker.

```bash
make setup
# edit core/.env: ANTHROPIC_API_KEY for answers, OPENAI_API_KEY for embeddings
make db
make seed     # loads the properties (core/data/) and documents (core/knowledge/: the company PDF)
make agent    # terminal 1
make web      # terminal 2: http://localhost:3000/chat, website popup at http://localhost:3000
```

`make evaluate` asks the questions in `core/test_queries.json` of the real model and checks which
source each answer came from. `make test` needs no model keys.

`make help` lists every command.

## Properties and prices

Edit `core/data/developments.csv` and `core/data/homes.csv` in any spreadsheet app, then run
`make seed-homes`. It needs no API keys, takes effect without a restart, and changes nothing if
any row is wrong. [core/data/README.md](core/data/README.md) describes every column.

| Ask | Tool | Returns |
|---|---|---|
| "Show me all your properties", "How much is an apartment at Zahra Court?" | `get_developments` | each building, homes available, price range per home type |
| "What can I buy with 500 million?", "Is unit 101 still available?" | `find_homes` | individual homes, cheapest first |

> The data is a snapshot of aurorahills.co and its price sheet on 28 December 2026. It is not
> synced. The Belle Court page and the sheet disagree: check before relying on it.

## How it works

```mermaid
graph LR
    Q[Question] --> M[model]
    M -->|stable: process, policy, terms| K[search_knowledge_base<br/>pgvector + keywords]
    M -->|changes often: price, stock, status| L[get_developments, find_homes<br/>Postgres, seeded from CSV]
    M -->|user agrees| E[escalate_to_human]
    K --> M
    L --> M
    E --> M
    M --> A[Answer, or 'I don't know']
```

The graph (`core/src/services/agent.py`) has three nodes: `model`, `tools` and `give_up`.

**Changing facts** (prices, units left, status) come from `get_developments` and `find_homes`.
The knowledge base is the company's PDF, which also mentions prices and counts, so this rule
rests on the prompt: retrieval can still return an old figure to the model.

**When neither source has the answer**, the assistant says so and offers to escalate. An accepted
escalation is saved (`GET /api/v1/escalations`); nobody is notified. Questions unrelated to Aurora
Hills are turned down by a prompt rule, which is guidance to the model, not a hard guarantee.

## Privacy and safety

| Protection | How |
|---|---|
| Cards, BVN/NIN, account numbers, passwords, keys | removed before the model, database, logs and embeddings |
| Emails and phone numbers | reach the model (so a callback can be recorded), removed from saved chats and logs |
| Prompt leaks, jailbreaks, made-up promises, discrimination | rules in the system prompt |
| Obvious injection phrases | blocked before the model |

`make test` checks the redaction without model keys. `make safety` puts the adversarial questions in
`core/safety_queries.json` to the real model.

Limits: redaction is by pattern, so names, addresses and unusual formats get through. Prompt rules
guide a model and do not guarantee its behaviour. Data saved before redaction was added is unchanged.

## Not for production

There is no authentication. Keep it on localhost.
