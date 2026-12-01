# __NOM_PROJET__ — instructions pour les agents de code

Lu par Codex, OpenCode, Cursor, Copilot, Gemini CLI… ; `CLAUDE.md` l'importe pour Claude Code.

Objectif : __OBJECTIF__

**C'est une API, sans écran** : d'autres services l'appellent. Sa **documentation OpenAPI**
(`/api/docs`, générée à partir du code) est ce que montre l'aperçu : elle doit rester juste et lisible.

## Conventions
- **Noms explicites** : chaque variable, fonction, paramètre ou classe dit ce qu'il contient ou
  fait, en toutes lettres et en français (`reservations_du_jour`, `salle_libre`), jamais `x`, `s`,
  `tmp`, `data2`. Seuls les noms imposés par les bibliothèques restent tels quels.
- Python 3.13, FastAPI. **Un module par domaine** (`app/<domaine>.py`, un `APIRouter` nommé
  `routes`), branché dans `app/main.py`. Routes sous `/api/<domaine>` ; la racine mène à la
  documentation.
- **Entrées et sorties typées** par des modèles Pydantic (`BaseModel`) : la validation est
  automatique et un champ inconnu est refusé (`model_config = ConfigDict(extra="forbid")`).
  Types partout : mypy en mode strict, la CI échoue sinon.
- **Documentation** : chaque route a ses `tags`, son `summary`, ses réponses d'erreur
  (`responses={404: …}`) ; chaque champ ses `Field(description=…, examples=[…])` **fictifs**, en français.
- **Erreurs** : codes HTTP justes, message clair en français
  (`raise HTTPException(status_code=404, detail="Réservation introuvable")`).
- **Base** : SQLAlchemy 2 (`app/base.py`, une session par requête via `Depends(session_base)`).
  **Toute évolution de la base = une migration Alembic**
  (`alembic revision --autogenerate -m "<sujet>"`, relue avant fusion), signalée pour relecture.
- **Changement incompatible** pour les services qui appellent l'API (champ renommé ou supprimé,
  route déplacée) : à éviter ; sinon le signaler, et le commit le dit (`feat!:`).
- Tout critère d'acceptation se traduit par au moins un test pytest (`tests/test_<domaine>.py`,
  client `TestClient`), réponses d'erreur comprises.
- Dépendances : **uv** (conventions de la Fabrique numérique). Versions exactes dans `pyproject.toml`
  (application et groupe `dev`), verrou `uv.lock` ; `uv add <paquet>==<version>` ajoute une dépendance
  (jamais `pip install`) ; une nouvelle dépendance est justifiée dans la fiche.

## Déploiement
- `Dockerfile` : image de production de l'API (FastAPI), utilisateur sans privilèges, comme
  dans les projets de l'organisation. La CI la construit et la lance avec la base à chaque
  demande (« Image et chart »). Un nouveau dossier lu par l'API à l'exécution doit y être copié.
- `docker-compose.yml` : la base seule pour développer (`make db`), ou tout le projet avec
  l'image de production (`make up`, http://localhost:8000/api/docs).
- `.env.example` : toute nouvelle variable d'environnement de l'API y est ajoutée, avec une valeur
  fictive. Le fichier `.env` n'est jamais commité.
- `.gitlab-ci-dso.yml` : construction de l'image sur Cloud Pi Native quand le dépôt y est copié
  en miroir. **Réservé aux développeurs et à l'équipe infra : ne pas le modifier.**
- `helm/` (présent si le projet est déployé) : chart Helm générique. **Réservé aux
  développeurs et à l'équipe infra : ne pas le modifier.** La base PostgreSQL est externe : son
  adresse est lue dans un secret créé par l'équipe infra. Les valeurs d'un environnement
  (registre, adresse) sont fournies hors du dépôt.

## Commandes
`make` liste les commandes ; chacune a son équivalent direct.

| Action | Commande | Équivalent |
|---|---|---|
| Installer | `make install` | `uv sync`, `cp .env.example .env` |
| Base de données | `make migrate` | `docker compose up -d --wait db` puis `uv run alembic upgrade head` |
| Lancer l'API | `make dev` | `uv run uvicorn app.main:app --reload` (documentation : http://localhost:8000/api/docs) |
| Tests | `make test` | `uv run pytest` |
| Lint et format | `make lint` | `uv run ruff check . && uv run ruff format --check .` |
| Corriger le style | `make format` | `uv run ruff check --fix . && uv run ruff format .` |
| Tous les contrôles | `make check` | lint, tests, puis `uv run mypy app` |
| Tout lancer comme en production | `make up` (arrêt : `make down`) | `docker compose up -d --build --wait` : http://localhost:8000/api/docs |

## Messages de commit (release-please)
Conventional Commits, versions SemVer calculées par release-please (jamais à la main) :
`fix: …` → correctif (0.2.0 → 0.2.1), `feat: …` → fonctionnalité (0.2.0 → 0.3.0),
`feat!: …` ou `BREAKING CHANGE:` → changement incompatible (majeure ; mineure avant 1.0.0),
`test:`, `docs:`, `chore:`, `refactor:` → sans nouvelle version. Fusion en squash : le
**titre de la PR** devient le commit de `main` (contrôle « Titre de PR » en CI). Story issue
d'une issue GitHub : `Closes #<numéro>` dans le corps.

## Règles absolues
- **Un fichier, une responsabilité** : au plus 400 lignes non vides par fichier de code, 600 par fichier de test (contrôle « Taille des fichiers » en CI). Découper par responsabilité, jamais une fonction par fichier ; un fichier déjà trop long ne grossit plus.
- Aucune donnée réelle, aucun secret dans le dépôt (gitleaks bloque en CI, et en local une fois `pre-commit install` lancé ; `--no-verify` interdit).
- Une branche par story (`story/…`) ou par bug (`fix/…`) ; jamais de fusion par l'agent.
- Les décisions d'architecture sont tracées dans `docs/adr/`.
