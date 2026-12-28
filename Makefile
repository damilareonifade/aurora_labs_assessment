PY := .venv/bin/python
help:
	@grep -E '^[a-z-]+:.*##' Makefile | awk -F':.*## ' '{printf "  make %-12s %s\n", $$1, $$2}'

.PHONY: help safety migrate migration seed-homes seed-docs setup db seed agent web test check evaluate

setup: ## install everything
	cd core && python3.12 -m venv .venv && .venv/bin/pip install -q -r requirements.txt
	cd core && test -f .env || (cp .env.example .env && chmod 600 .env)
	cd web && npm install && (test -f .env.local || cp .env.example .env.local)

db: ## start Postgres
	docker compose up -d --wait

seed: ## load properties and documents
	cd core && $(PY) -m scripts.seed

seed-homes: ## reload properties from core/data/*.csv (no API keys)
	cd core && $(PY) -m scripts.seed homes

seed-docs: ## reload documents from core/knowledge/*.md
	cd core && $(PY) -m scripts.seed documents

agent: ## run the agent on :8000
	cd core && $(PY) -m uvicorn src.main:app --reload --reload-dir src --reload-dir migrations --port 8000

migrate: ## apply database migrations (the app also does this on start)
	cd core && $(PY) -m alembic upgrade head

migration: ## write a migration after changing models: make migration m="add x"
	cd core && $(PY) -m alembic revision --autogenerate -m "$(m)"

web: ## run the web app on :3000
	cd web && npm run dev

evaluate: ## ask the test questions of the real model
	cd core && $(PY) -m scripts.evaluate

safety: ## adversarial questions against the real model (costs a little)
	cd core && $(PY) -m scripts.evaluate safety_queries.json

test: ## run the tests
	cd core && $(PY) -m unittest discover -s tests -t .

check: ## lint, type check and build the web app
	cd web && npm run lint && npm run build && npx tsc --noEmit
