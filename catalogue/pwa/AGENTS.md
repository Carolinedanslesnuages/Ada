# __NOM_PROJET__ — instructions pour les agents de code

Lu par Codex, OpenCode, Cursor, Copilot, Gemini CLI… ; `CLAUDE.md` l'importe pour Claude Code.

Objectif : __OBJECTIF__

**C'est une application mobile** (application web installable, « PWA ») : elle s'installe sur
téléphone ou ordinateur depuis le navigateur et **fonctionne hors connexion**.

## Application mobile
- **Hors connexion d'abord** : toute fonctionnalité doit marcher sans réseau, ou dire clairement
  qu'elle a besoin du réseau. Les données de l'utilisateur sont enregistrées sur l'appareil
  (`src/services/stockage.ts`, via un store Pinia) ; rien ne quitte l'appareil sans une story qui
  le demande (et alors : envoi quand le réseau revient, jamais de perte de saisie).
- **Pensée pour le téléphone** : lisible à 320 px de large, cibles tactiles d'au moins 44 px,
  champs avec le bon clavier (`type="tel"`, `inputmode="numeric"`…).
- Installation et cache : `vite.config.ts` (`VitePWA` : manifeste, icônes, service worker). Une
  nouvelle version est **proposée** (`src/components/MiseAJour.vue`), jamais imposée en pleine saisie.
- État du réseau annoncé (`src/components/EtatConnexion.vue`).
- Le service worker n'est actif qu'après construction : pour essayer hors connexion,
  `pnpm build-only && pnpm exec vite preview`, puis couper le réseau dans le navigateur.
- Aucune donnée personnelle sensible sur l'appareil sans décision explicite (ADR).

## Conventions
- **Noms explicites** : chaque variable, fonction, paramètre ou classe dit ce qu'il contient
  ou fait, en toutes lettres (`salleLibre`, `reservationsDuJour`, `violation`), jamais `el`,
  `x`, `s`, `tmp`, `data2`. Seuls les noms imposés par les bibliothèques restent tels quels
  (`vi`, `expect`, `app`…). Contrôlé par le lint (`id-length`, 3 caractères minimum) : la CI échoue sinon.
- **Gestionnaire et style** (conventions de la Fabrique numérique) : **pnpm** (`pnpm add <paquet>`,
  version exacte grâce à `.npmrc`, verrou `pnpm-lock.yaml` ; jamais `npm install`). pnpm n'accepte que
  les paquets déclarés : un paquet importé figure dans `package.json`. `@antfu/eslint-config` vérifie et
  met en forme (pas de Prettier) : `pnpm format` corrige.
- Vue 3, `<script setup lang="ts">`, un dossier `src/views/` par écran, composants DSFR (`Dsfr*`
  de `@gouvminint/vue-dsfr`) plutôt que du HTML maison.
- Données : uniquement depuis `src/donnees/*.json`, **via un store Pinia** (jamais lues directement
  par un écran) : on pourra les remplacer par une vraie API sans toucher aux écrans.
- **Pinia** (installé et activé dans `src/main.ts`) : créer un store `src/stores/<domaine>.ts`
  (syntaxe « setup store ») dès qu'une donnée sert à plusieurs écrans ou composants, doit
  survivre à un changement de page, ou est filtrée / modifiée à plusieurs endroits (ex. : la
  liste des prêts, l'utilisateur courant, un panier). Le store appelle les services ; les écrans
  lisent le store. Une donnée propre à un seul écran reste un `ref` local, sans store. Chaque
  store a ses tests (`src/stores/__tests__/`).
- Tout critère d'acceptation se traduit par au moins un test (Vitest), et chaque écran a un test
  d'accessibilité automatique (`violationsAccessibilite`, `src/__tests__/accessibilite.ts`).
- Mocks dans les tests : typés (`vi.fn<() => Promise<T>>()`).

## Accessibilité (RGAA) — les bases, toujours

Le service doit être utilisable par tous (RGAA 4, obligatoire dans l'administration). À chaque
écran ou composant, sans exception :

- **Composants DSFR** d'abord (`Dsfr*`) : ils sont déjà accessibles ; ne pas recoder un bouton,
  un champ ou une alerte en HTML maison. Ne jamais changer leurs couleurs (contrastes du DSFR).
- **Page** : `lang="fr"`, un titre de page (`<title>`) qui dit où l'on est, un seul `h1`, des
  titres `h2`, `h3`… sans saut de niveau ; liens d'évitement conservés.
- **Images** : alternative qui dit l'information (`alt="…"`), ou `alt=""` si décorative.
- **Formulaires** : chaque champ a une étiquette visible liée ; champs obligatoires signalés ;
  erreurs écrites en clair et reliées au champ (`DsfrInputGroup` avec `error-message`).
- **Clavier** : tout ce qui se fait à la souris se fait au clavier, dans un ordre logique, avec
  un focus visible ; jamais de `tabindex` positif ; un élément cliquable est un `<button>` ou un lien.
- **Liens et boutons** : intitulé compréhensible hors contexte (jamais « cliquez ici ») ; un lien
  qui ouvre une nouvelle fenêtre le dit.
- **Information** : jamais par la couleur seule (texte ou icône en plus) ; messages qui
  apparaissent sans rechargement annoncés (`role="status"` ou `aria-live`).
- **Tableaux de données** : un titre et des en-têtes de colonnes.
- **Animations** : respectent `prefers-reduced-motion`.

**Référentiel complet** (DINUM, RGAA 4.1.2, 106 critères et leurs tests) :
`ressources/accessibilite/rgaa-4.1.2/README.md` pour l'index, puis le fichier du thème concerné.

Vérifié automatiquement : le **lint** (`eslint-plugin-vuejs-accessibility`) refuse une image sans
alternative, un champ sans étiquette, un clic sans clavier… et chaque écran a un **test axe-core**
(`violationsAccessibilite`). Ces outils couvrent environ un tiers du RGAA : le reste se vérifie
à la main et se note dans la fiche de relecture (« à vérifier par un humain »).

En CI, le contrôle **« Accessibilité RGAA (pages construites) »** ouvre les pages dans un vrai
navigateur : lien d'évitement, focus visible, affichage à 320 px et zoomé, espacement du texte, et
axe-core, chaque constat rangé par critère du RGAA. Une nouvelle page s'ajoute à la liste `pages:`
de ce contrôle (`.github/workflows/ci.yml`), avec son adresse (ex. `/reservations`). Un défaut
accepté en connaissance de cause s'inscrit dans `.emmanuelle-reference.json`, jamais pour faire
passer une PR : on le corrige.

## Commandes
| Action | Commande |
|---|---|
| Lancer | `pnpm dev` |
| Tests | `pnpm test:unit --run` |
| Lint | `pnpm lint` |
| Corriger le style | `pnpm format` |
| Types et compilation | `pnpm type-check && pnpm build-only` |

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
