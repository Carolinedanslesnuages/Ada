# Commandes courantes du projet. « make » ou « make help » les liste.
.DEFAULT_GOAL := help
.PHONY: help install db migrate dev test lint format check up down

help: ## Liste les commandes
	@grep -E '^[a-z-]+:.*## ' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*## "}; {printf "  make %-10s %s\n", $$1, $$2}'

install: ## Installe les dépendances (uv)
	uv sync
	test -f .env || cp .env.example .env

db: ## Lance la base PostgreSQL seule (docker compose)
	docker compose up -d --wait db

migrate: db ## Met la base à jour (migrations Alembic)
	uv run alembic upgrade head

dev: migrate ## Lance l'API en développement (port 8000, documentation : /api/docs)
	uv run uvicorn app.main:app --reload

test: ## Lance les tests
	uv run pytest

lint: ## Vérifie le style du code
	uv run ruff check . && uv run ruff format --check .

format: ## Corrige le style du code
	uv run ruff check --fix . && uv run ruff format .

check: lint test ## Tous les contrôles de la CI : style, types, tests
	uv run mypy app

up: ## Lance tout avec l'image de production : http://localhost:8000/api/docs
	docker compose up -d --build --wait

down: ## Arrête tout (les données de la base sont gardées)
	docker compose down
