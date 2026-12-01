# Changelog

## [0.7.0](https://github.com/Carolinedanslesnuages/Ada/compare/v0.6.0...v0.7.0) (2026-12-01)


### Features

* **bench:** délai de réalisation réglable par BENCH_TIMEOUT_MS ([#186](https://github.com/Carolinedanslesnuages/Ada/issues/186)) ([8aa0bc9](https://github.com/Carolinedanslesnuages/Ada/commit/8aa0bc9f6e3cf37b18de23cf548909680c75a341))
* **catalogue:** api-fastapi avec uv et Ruff aligné sur les conventions de la Fabnum ([#199](https://github.com/Carolinedanslesnuages/Ada/issues/199)) ([f1a4e81](https://github.com/Carolinedanslesnuages/Ada/commit/f1a4e81570a81ed5309bcf388d1c2e9e904720ff))
* **catalogue:** api-nest avec pnpm et la configuration ESLint de la Fabnum ([#190](https://github.com/Carolinedanslesnuages/Ada/issues/190)) ([0d3025e](https://github.com/Carolinedanslesnuages/Ada/commit/0d3025e2fe39f89b17c303726caeede6a7490b0a))
* **catalogue:** carte avec pnpm et la configuration ESLint de la Fabnum ([#192](https://github.com/Carolinedanslesnuages/Ada/issues/192)) ([4c632c9](https://github.com/Carolinedanslesnuages/Ada/commit/4c632c9e56b54d0dbbde347a1b5856ef09d16b38))
* **catalogue:** composant avec pnpm et la configuration ESLint de la Fabnum ([#193](https://github.com/Carolinedanslesnuages/Ada/issues/193)) ([cfd163b](https://github.com/Carolinedanslesnuages/Ada/commit/cfd163bb4c929baa5b8f2516d62672c9b845798b))
* **catalogue:** django avec pnpm et la configuration ESLint de la Fabnum ([#200](https://github.com/Carolinedanslesnuages/Ada/issues/200)) ([59f8da6](https://github.com/Carolinedanslesnuages/Ada/commit/59f8da653b8bac6aeb4c5e79a5f7f97f597243a4))
* **catalogue:** extension avec pnpm et la configuration ESLint de la Fabnum ([#195](https://github.com/Carolinedanslesnuages/Ada/issues/195)) ([42fef29](https://github.com/Carolinedanslesnuages/Ada/commit/42fef29d565cfc80a471d4e677fadce096277175))
* **catalogue:** formulaire avec pnpm et la configuration ESLint de la Fabnum ([#189](https://github.com/Carolinedanslesnuages/Ada/issues/189)) ([c631f6c](https://github.com/Carolinedanslesnuages/Ada/commit/c631f6ccea9de57955227952cba8c29c38159006))
* **catalogue:** maquette avec pnpm et la configuration ESLint de la Fabnum ([#191](https://github.com/Carolinedanslesnuages/Ada/issues/191)) ([c8c4008](https://github.com/Carolinedanslesnuages/Ada/commit/c8c4008691b24d7d22cc6afa436431bce4823459))
* **catalogue:** nuxt avec pnpm et la configuration ESLint de la Fabnum ([#197](https://github.com/Carolinedanslesnuages/Ada/issues/197)) ([809c605](https://github.com/Carolinedanslesnuages/Ada/commit/809c605793bad3f953028ff81af5356da707bee1))
* **catalogue:** pwa avec pnpm et la configuration ESLint de la Fabnum ([#194](https://github.com/Carolinedanslesnuages/Ada/issues/194)) ([e31cc0d](https://github.com/Carolinedanslesnuages/Ada/commit/e31cc0d48f48af1a1e29a57e15e35c84c2fd974c))
* **catalogue:** quiz avec pnpm et la configuration ESLint de la Fabnum ([#196](https://github.com/Carolinedanslesnuages/Ada/issues/196)) ([5f3fba4](https://github.com/Carolinedanslesnuages/Ada/commit/5f3fba41a1e3a3052b88ef7fa3712a3ba8a4ad20))
* **catalogue:** traitement-python avec pnpm et la configuration ESLint de la Fabnum ([#201](https://github.com/Carolinedanslesnuages/Ada/issues/201)) ([5138e03](https://github.com/Carolinedanslesnuages/Ada/commit/5138e0311729d909d0dcb988334c4bb302f68716))
* **catalogue:** une seule vérification exigée par modèle (Check jobs status, fabnum-cicd) ([#203](https://github.com/Carolinedanslesnuages/Ada/issues/203)) ([c224419](https://github.com/Carolinedanslesnuages/Ada/commit/c224419460cb3825b7e705eb25034070e8d4fb9e))
* **catalogue:** vitepress avec pnpm et la configuration ESLint de la Fabnum ([#198](https://github.com/Carolinedanslesnuages/Ada/issues/198)) ([7107ccf](https://github.com/Carolinedanslesnuages/Ada/commit/7107ccfbc6941dc39b7353fb57463a8e38557982))
* **catalogue:** vue-node avec pnpm et la configuration ESLint de la Fabnum ([#187](https://github.com/Carolinedanslesnuages/Ada/issues/187)) ([5bc5170](https://github.com/Carolinedanslesnuages/Ada/commit/5bc5170c2f5070718ce1f2e3b35530d2f33f7e14))
* **catalogue:** vue-node-sans-dsfr avec pnpm et la configuration ESLint de la Fabnum ([#188](https://github.com/Carolinedanslesnuages/Ada/issues/188)) ([0d748cb](https://github.com/Carolinedanslesnuages/Ada/commit/0d748cba3b6c859d5d0bedc71051b399ab5709da))

## [0.6.0](https://github.com/Carolinedanslesnuages/Ada/compare/v0.5.0...v0.6.0) (2026-11-30)


### ⚠ BREAKING CHANGES

* **interface:** les routes de l'API et les adresses des pages changent (/api/projets → /api/projects, /connexion → /sign-in, /indicateurs → /indicators, /modele → /model). Les noms des dossiers et fichiers sur le disque et ceux des ressources Docker ne changent pas.

### Features

* **agent:** conventions de la Fabnum et skills de sécurité et RGAA de la DINUM ([#140](https://github.com/Carolinedanslesnuages/Ada/issues/140)) ([37c1da2](https://github.com/Carolinedanslesnuages/Ada/commit/37c1da2852ece717526d9c22a606ad131b4daf9d))
* **agent:** outils tolérants pour les modèles plus petits, et commit par ADA si l'agent l'oublie ([#155](https://github.com/Carolinedanslesnuages/Ada/issues/155)) ([0ff5bde](https://github.com/Carolinedanslesnuages/Ada/commit/0ff5bde7e2ff952e3cc4b1e35979405afdf14b34))
* **agent:** relancer en découpage une demande vaste qui reçoit des questions ([#137](https://github.com/Carolinedanslesnuages/Ada/issues/137)) ([4178be7](https://github.com/Carolinedanslesnuages/Ada/commit/4178be7ebcb0b0e190e1e81572dcaa9eae234781))
* **banc:** réessais patients face aux limites de débit, cas texte-long et vision-donnees ([#136](https://github.com/Carolinedanslesnuages/Ada/issues/136)) ([55ae9c0](https://github.com/Carolinedanslesnuages/Ada/commit/55ae9c0e96a1c2e9ee34917909e8c6d5a3dc9292))
* **catalogue:** contrôles par les workflows communs de la Fabnum (fabnum-cicd) ([#139](https://github.com/Carolinedanslesnuages/Ada/issues/139)) ([8c00b4f](https://github.com/Carolinedanslesnuages/Ada/commit/8c00b4f562781f22acc30cf9f7f47b954560f8c1))
* **catalogue:** le modèle vue-fastapi se lance et se déploie comme les projets de l'organisation ([#146](https://github.com/Carolinedanslesnuages/Ada/issues/146)) ([22ab623](https://github.com/Carolinedanslesnuages/Ada/commit/22ab62324b5eb6eb173cc18143ef69e08c445a8c))
* **catalogue:** le modèle vue-nest-dsfr se lance et se déploie comme les projets de l'organisation ([#147](https://github.com/Carolinedanslesnuages/Ada/issues/147)) ([910e4d9](https://github.com/Carolinedanslesnuages/Ada/commit/910e4d94da99e169af0bac8f3601f15d83d33d21))
* **catalogue:** tableau-de-bord, api-nest et api-fastapi se déploient comme les autres projets ([#149](https://github.com/Carolinedanslesnuages/Ada/issues/149)) ([8f8896f](https://github.com/Carolinedanslesnuages/Ada/commit/8f8896fcfe18f2b4719a34802c450e25fa7765b2))
* **catalogue:** vue-fastapi avec pnpm, uv et la configuration ESLint de la Fabnum ([#154](https://github.com/Carolinedanslesnuages/Ada/issues/154)) ([bc4398e](https://github.com/Carolinedanslesnuages/Ada/commit/bc4398ef514f952d6317e0b0385720e234d9c80f))
* **catalogue:** vue-nest-dsfr et tableau-de-bord avec pnpm et la configuration ESLint de la Fabnum ([#157](https://github.com/Carolinedanslesnuages/Ada/issues/157)) ([164feae](https://github.com/Carolinedanslesnuages/Ada/commit/164feae666d9f5d5ff6cc656cdc32703f400fc8e))


### Bug Fixes

* **agent:** rejeter une réponse reprise telle quelle d'un fichier du projet ([#151](https://github.com/Carolinedanslesnuages/Ada/issues/151)) ([ee073bc](https://github.com/Carolinedanslesnuages/Ada/commit/ee073bc2820fa0e836a1a7710f412e89a415746c))
* **agent:** un fichier du projet ne donne jamais d'ordre à l'agent ([#138](https://github.com/Carolinedanslesnuages/Ada/issues/138)) ([0cf529e](https://github.com/Carolinedanslesnuages/Ada/commit/0cf529ee9024ce2e86af6917b92a15575acebc8b))
* **banc:** compter les lectures de skill faites par le lien du projet ([#153](https://github.com/Carolinedanslesnuages/Ada/issues/153)) ([eec692f](https://github.com/Carolinedanslesnuages/Ada/commit/eec692f2547ff7c57cd94709e41b76308f79c401))
* **banc:** le banc d'essai lit la liste des skills livrées dans l'API compilée ([#141](https://github.com/Carolinedanslesnuages/Ada/issues/141)) ([ed5b72a](https://github.com/Carolinedanslesnuages/Ada/commit/ed5b72af847d29bef3beb61a3e649348f5da3c3c))
* **catalogue:** déploiement conforme aux conventions de la Fabnum (helm/, OpenShift, étapes) ([#150](https://github.com/Carolinedanslesnuages/Ada/issues/150)) ([34b4c67](https://github.com/Carolinedanslesnuages/Ada/commit/34b4c674e525a9aa3d3a6b4e48c57cd154c29e97))
* **deps:** dépendances vulnérables retirées ou corrigées (undici, tmp, minimatch, vite, esbuild) ([#142](https://github.com/Carolinedanslesnuages/Ada/issues/142)) ([44c41ab](https://github.com/Carolinedanslesnuages/Ada/commit/44c41ab7e61f6a4b15bb97a31b7ac3ba3fedcb90))
* limite de débit sur les pages servies par les modèles Express et slug sans expression lente ([#145](https://github.com/Carolinedanslesnuages/Ada/issues/145)) ([2c84b9a](https://github.com/Carolinedanslesnuages/Ada/commit/2c84b9a23e1efea393a19d211f3d6519378b9384))
* lire la réponse JSON de l'agent même indentée ([#134](https://github.com/Carolinedanslesnuages/Ada/issues/134)) ([c00715b](https://github.com/Carolinedanslesnuages/Ada/commit/c00715b92ed8337b3907ebe30e5a2ec99c688600))
* restaurer ce que la fusion de [#157](https://github.com/Carolinedanslesnuages/Ada/issues/157) a défait ([#154](https://github.com/Carolinedanslesnuages/Ada/issues/154) et [#155](https://github.com/Carolinedanslesnuages/Ada/issues/155)) ([#182](https://github.com/Carolinedanslesnuages/Ada/issues/182)) ([f023839](https://github.com/Carolinedanslesnuages/Ada/commit/f023839b25014751f52f5040337dd714726092ad))


### Code Refactoring

* **interface:** code de l'interface en anglais, anciens formats toujours lus ([#152](https://github.com/Carolinedanslesnuages/Ada/issues/152)) ([f367c00](https://github.com/Carolinedanslesnuages/Ada/commit/f367c006614de26759b323391cc38daea26cb257))

## [0.5.0](https://github.com/Carolinedanslesnuages/Ada/compare/v0.4.0...v0.5.0) (2026-11-25)


### Features

* « Mon modèle » (modèle de langage par utilisateur) et skills externes livrées en sous-modules ([#132](https://github.com/Carolinedanslesnuages/Ada/issues/132)) ([804c91a](https://github.com/Carolinedanslesnuages/Ada/commit/804c91acaf32ac62e0b84e4f59a0252c4110f040))

## [0.4.0](https://github.com/Carolinedanslesnuages/Ada/compare/v0.3.1...v0.4.0) (2026-11-25)


### Features

* **catalogue:** accessibilité des pages construites vérifiée par Emmanuelle ([#127](https://github.com/Carolinedanslesnuages/Ada/issues/127)) ([60558f0](https://github.com/Carolinedanslesnuages/Ada/commit/60558f0b35fc768d976b24978cf4950abde3cba3))
* **catalogue:** dépendances des projets en version exacte, vérifiées par Madeleine ([#126](https://github.com/Carolinedanslesnuages/Ada/issues/126)) ([26b1c8c](https://github.com/Carolinedanslesnuages/Ada/commit/26b1c8c12ea420325e2da4c514a2f11e3c283931))
* **catalogue:** modèle Vue 3 + Node.js sans DSFR ([#118](https://github.com/Carolinedanslesnuages/Ada/issues/118)) ([cb7fc43](https://github.com/Carolinedanslesnuages/Ada/commit/cb7fc4385cf4aff57972cb11e9b6177db82d4c1d))
* **catalogue:** un socle commun à tous les modèles, contrôles communs par Constance ([#125](https://github.com/Carolinedanslesnuages/Ada/issues/125)) ([87b7ac0](https://github.com/Carolinedanslesnuages/Ada/commit/87b7ac0112125e5909f8c9924ac2bb8712ebecc4))


### Bug Fixes

* **interface:** lien d'évitement, et ADA passe les mêmes contrôles que ses projets ([#128](https://github.com/Carolinedanslesnuages/Ada/issues/128)) ([8b5a374](https://github.com/Carolinedanslesnuages/Ada/commit/8b5a374016b85a9b70fcac6d1fc090bc00bb0996))
* l'anti-fuite des projets « formulaire » et « vue-node » ignore le jeton d'exemple cité par les skills ([#123](https://github.com/Carolinedanslesnuages/Ada/issues/123)) ([777cc17](https://github.com/Carolinedanslesnuages/Ada/commit/777cc173020dfe3b1c780df8b925debc7c8ee277))

## [0.3.1](https://github.com/Carolinedanslesnuages/Ada/compare/v0.3.0...v0.3.1) (2026-11-20)


### Bug Fixes

* ADA lit la plus récente exécution d'un contrôle GitHub relancé, pas la plus ancienne ([#122](https://github.com/Carolinedanslesnuages/Ada/issues/122)) ([155dc4c](https://github.com/Carolinedanslesnuages/Ada/commit/155dc4c1e42a03d9dc3a5c745c213971d2c38383))
* le référentiel RGAA d'un projet va dans ressources/, plus dans docs/ ([#119](https://github.com/Carolinedanslesnuages/Ada/issues/119)) ([dc0d0e1](https://github.com/Carolinedanslesnuages/Ada/commit/dc0d0e1a12b9478653ec52d4340972a7e8354933))

## [0.3.0](https://github.com/Carolinedanslesnuages/ada/compare/v0.2.0...v0.3.0) (2026-11-19)


### Features

* Ada a des cheveux — carré à raie au milieu et chignon ([#84](https://github.com/Carolinedanslesnuages/ada/issues/84)) ([c073142](https://github.com/Carolinedanslesnuages/ada/commit/c0731423de9df482a436632934bb6d5c887b591f))
* ADA estime l'empreinte carbone de son usage, avec des équivalents de l'ADEME ([#99](https://github.com/Carolinedanslesnuages/ada/issues/99)) ([fcaa55c](https://github.com/Carolinedanslesnuages/ada/commit/fcaa55c3f1d97692f6205ee34fe154777684d540))
* ADA met en attente une demande qui n'a rien à construire pour l'instant ([#80](https://github.com/Carolinedanslesnuages/ada/issues/80)) ([8c172b7](https://github.com/Carolinedanslesnuages/ada/commit/8c172b7168b22782fe492155f8ea083f77377fb1))
* ADA se pilote à la voix, et chaque zone de message propose « Dicter » ([#96](https://github.com/Carolinedanslesnuages/ada/issues/96)) ([d316a56](https://github.com/Carolinedanslesnuages/ada/commit/d316a561d01522ee4c13b3818ace11db60ee5698))
* annuler une reprise, ou désynchroniser un projet repris (sans rien supprimer) ([#62](https://github.com/Carolinedanslesnuages/ada/issues/62)) ([3d96072](https://github.com/Carolinedanslesnuages/ada/commit/3d96072d00a018b7f0e13115f18f738ca2d24ba2))
* aucun projet ouvert à l'arrivée, et « Masquer le projet » ([#60](https://github.com/Carolinedanslesnuages/ada/issues/60)) ([0946324](https://github.com/Carolinedanslesnuages/ada/commit/0946324b1a2cdfb5c491a52197389f1e37cb31f2))
* avatar d'ADA redessiné, tête pleine avec chignon et yeux qui clignent ([#83](https://github.com/Carolinedanslesnuages/ada/issues/83)) ([fc8cae5](https://github.com/Carolinedanslesnuages/ada/commit/fc8cae5bbc0fc074e612be61ff3278a707b6a29c))
* banc d'essai de l'agent (analyse et réalisation) à rejouer après chaque changement ([#108](https://github.com/Carolinedanslesnuages/ada/issues/108)) ([5a84f6c](https://github.com/Carolinedanslesnuages/ada/commit/5a84f6c11bd480d75500d4da3b9041fc2e8d89bf))
* chaque projet créé reçoit les skills po- d'ADA (story, signalement, nouveau projet) ([#115](https://github.com/Carolinedanslesnuages/ada/issues/115)) ([6c6442b](https://github.com/Carolinedanslesnuages/ada/commit/6c6442b38f199baa6356ffe4e067a2784ad188f6))
* choisir un dépôt privé ou public à la création d'un projet ([#70](https://github.com/Carolinedanslesnuages/ada/issues/70)) ([08d1025](https://github.com/Carolinedanslesnuages/ada/commit/08d102533ed597f60c16da31e70eccfeb49094c5))
* création en étapier, idée libre et conseil de stack par l'assistant ([#69](https://github.com/Carolinedanslesnuages/ada/issues/69)) ([f1cf931](https://github.com/Carolinedanslesnuages/ada/commit/f1cf9312bdc2e520bcd17ff4229439d20afccb0d))
* créer chaque nouveau projet sur le compte GitHub de la personne connectée ([#75](https://github.com/Carolinedanslesnuages/ada/issues/75)) ([a19e93e](https://github.com/Carolinedanslesnuages/ada/commit/a19e93e60928390980786dc367ed8a21378a63ab))
* en conversation, ADA propose des stories pour plus tard que le PO publie depuis ADA ([#110](https://github.com/Carolinedanslesnuages/ada/issues/110)) ([156f00c](https://github.com/Carolinedanslesnuages/ada/commit/156f00c4a8f4e982f59cfa69ac9b586ab4b48ad3))
* équivalents de l'empreinte carbone choisis selon l'ordre de grandeur ([#107](https://github.com/Carolinedanslesnuages/ada/issues/107)) ([9a05211](https://github.com/Carolinedanslesnuages/ada/commit/9a05211bc5e3aa9cb3a026e1b99de0b0008c3873))
* indicateurs sur tous les projets passés par ADA (archivés, retirés, supprimés compris) ([#65](https://github.com/Carolinedanslesnuages/ada/issues/65)) ([e1dea74](https://github.com/Carolinedanslesnuages/ada/commit/e1dea7499f2ab4dda0cac5aa6cd0ffb6f4594627))
* l'accueil d'un projet affiche son empreinte carbone estimée, toutes demandes confondues ([#117](https://github.com/Carolinedanslesnuages/ada/issues/117)) ([4abeec6](https://github.com/Carolinedanslesnuages/ada/commit/4abeec66bdbfd867d21633a786e6141e17cad38b))
* la conversation garde toute la place, l'aperçu se regarde en grand ou dans un onglet ([#95](https://github.com/Carolinedanslesnuages/ada/issues/95)) ([8a34c62](https://github.com/Carolinedanslesnuages/ada/commit/8a34c6241a524ce3057286efbe3666d5bffe7f6b))
* le modèle de l'agent se choisit dans la configuration (AGENT_MODELE) ([#101](https://github.com/Carolinedanslesnuages/ada/issues/101)) ([6b9cef2](https://github.com/Carolinedanslesnuages/ada/commit/6b9cef28f7ffcee5453fe8722499226d30619ec2))
* liste OU demande — une demande ouverte prend toute la colonne de gauche ([#90](https://github.com/Carolinedanslesnuages/ada/issues/90)) ([77d1b08](https://github.com/Carolinedanslesnuages/ada/commit/77d1b08980526545f25b9941e17272f717eba25b))
* logo « ADA » en capitales comme titre de la page d'accueil ([#59](https://github.com/Carolinedanslesnuages/ada/issues/59)) ([c3a88ae](https://github.com/Carolinedanslesnuages/ada/commit/c3a88ae853e9b7216b76aa7c96151d1d9a07d24a))
* logo d'ADA (en-tête, onglet du navigateur, README) ([#57](https://github.com/Carolinedanslesnuages/ada/issues/57)) ([0eee12c](https://github.com/Carolinedanslesnuages/ada/commit/0eee12cefd84c6ed1be0f144ed2ce88933098a78))
* modèle documentation VitePress, aux couleurs de l'État ([#52](https://github.com/Carolinedanslesnuages/ada/issues/52)) ([8cee4ea](https://github.com/Carolinedanslesnuages/ada/commit/8cee4ea675bdf0c67a4d53048f2359f03d999222))
* modèle outil de gestion Django (administration intégrée) ([#51](https://github.com/Carolinedanslesnuages/ada/issues/51)) ([17bc187](https://github.com/Carolinedanslesnuages/ada/commit/17bc1877aae0f7c82fab457ca5bf0e7e1135230b))
* modèle site d'information Nuxt avec le DSFR (pages générées) ([#53](https://github.com/Carolinedanslesnuages/ada/issues/53)) ([e2e5198](https://github.com/Carolinedanslesnuages/ada/commit/e2e5198f6277f1c37fdfc2f96ec2460ed8082bd0))
* modèle traitement de données en Python (scripts planifiés) ([#50](https://github.com/Carolinedanslesnuages/ada/issues/50)) ([904d294](https://github.com/Carolinedanslesnuages/ada/commit/904d29412e266a142170d3993213038c40dc9716))
* modèle Vue 3 + Python (FastAPI) + PostgreSQL, et Node ajouté aux aperçus Python ([#47](https://github.com/Carolinedanslesnuages/ada/issues/47)) ([93c1c71](https://github.com/Carolinedanslesnuages/ada/commit/93c1c71f1b0dc9fbda012ccfbce77564464c70d0))
* nouvelle disposition façon Claude — barre latérale, conversation au centre, aperçu repliable ([#94](https://github.com/Carolinedanslesnuages/ada/issues/94)) ([2a5f596](https://github.com/Carolinedanslesnuages/ada/commit/2a5f5965496cf3f69e4852c18ed16ed5910985ca))
* ordre conseillé des stories à lancer, et la prochaine mise en avant ([#78](https://github.com/Carolinedanslesnuages/ada/issues/78)) ([b1ea381](https://github.com/Carolinedanslesnuages/ada/commit/b1ea38151eccb6f231c20f8178c760de4aaf1c04))
* page Indicateurs plus lisible, avec un squelette pendant le calcul ([#67](https://github.com/Carolinedanslesnuages/ada/issues/67)) ([aec06dc](https://github.com/Carolinedanslesnuages/ada/commit/aec06dcc7a9c82c8c2ccb9d45ba788f31d29ba87))
* sur un projet repris, ADA propose de protéger la branche principale et le PO décide ([#106](https://github.com/Carolinedanslesnuages/ada/issues/106)) ([148acf9](https://github.com/Carolinedanslesnuages/ada/commit/148acf9d98c27da9afd22e3fc82fdaf85b7040bd))
* tout projet peut être retiré d'ADA, y compris un projet créé par elle (rien n'est supprimé sur GitHub) ([#111](https://github.com/Carolinedanslesnuages/ada/issues/111)) ([d20d03f](https://github.com/Carolinedanslesnuages/ada/commit/d20d03f7f5aea9107a4b4066bf1ed1b0bd5b68f8))
* un clic sur l'avatar d'ADA arrête son animation ([#87](https://github.com/Carolinedanslesnuages/ada/issues/87)) ([a55e91a](https://github.com/Carolinedanslesnuages/ada/commit/a55e91a0770e9072475ea2e0ae674a373a7a528b))
* un fichier, une responsabilité, vérifié en CI dans ADA et dans chaque projet ([#109](https://github.com/Carolinedanslesnuages/ada/issues/109)) ([649302f](https://github.com/Carolinedanslesnuages/ada/commit/649302f173e5bca201e3f719257e38871b5aa149))
* un petit avatar d'ADA fait coucou en bas à droite pendant qu'elle travaille ([#82](https://github.com/Carolinedanslesnuages/ada/issues/82)) ([bd3dac3](https://github.com/Carolinedanslesnuages/ada/commit/bd3dac3380040e45def1c020bfc077bf017f11dc))
* un vrai prompt — discuter librement avec ADA, qui agit tout de suite ([#89](https://github.com/Carolinedanslesnuages/ada/issues/89)) ([ef2d6f8](https://github.com/Carolinedanslesnuages/ada/commit/ef2d6f8ebafb7376edfc0bdee04dd3537698af83))


### Bug Fixes

* ADA évite de proposer des stories déjà écrites dans le projet ([#79](https://github.com/Carolinedanslesnuages/ada/issues/79)) ([2010f31](https://github.com/Carolinedanslesnuages/ada/commit/2010f3109e32f3ea990486a46d1784ee5fb05d76))
* ADA ne met plus une story en attente de sa propre demande parent ([#85](https://github.com/Carolinedanslesnuages/ada/issues/85)) ([5b4e68b](https://github.com/Carolinedanslesnuages/ada/commit/5b4e68bb672cfc7706378800f823730a3c6fac64))
* ADA ne se laisse plus influencer par ce qui s'écrit hors de son interface ([#102](https://github.com/Carolinedanslesnuages/ada/issues/102)) ([565e9b4](https://github.com/Carolinedanslesnuages/ada/commit/565e9b44fa7ee690cd69f898e79f0e30f5c355f9))
* ADA peut supprimer ou renommer un fichier, sans jamais toucher aux dossiers réservés ([#91](https://github.com/Carolinedanslesnuages/ada/issues/91)) ([0b1b376](https://github.com/Carolinedanslesnuages/ada/commit/0b1b37627c28a7e42dab487a83610febc7fcea53))
* ADA protège la branche principale d'un projet à son ouverture, si la création n'y était pas parvenue ([#105](https://github.com/Carolinedanslesnuages/ada/issues/105)) ([2cabed6](https://github.com/Carolinedanslesnuages/ada/commit/2cabed6db387dde1c7b988e80b213da22dd90895))
* ADA refuse de lancer un agent sous l'ancien nom d'un projet renommé ([#93](https://github.com/Carolinedanslesnuages/ada/issues/93)) ([acfd4c4](https://github.com/Carolinedanslesnuages/ada/commit/acfd4c42eaddc780ac84bdb113e12daef526c00e))
* ADA refuse de lancer une demande modifiée sur GitHub et signale les commentaires qu'elle ignore ([#104](https://github.com/Carolinedanslesnuages/ada/issues/104)) ([6f78834](https://github.com/Carolinedanslesnuages/ada/commit/6f78834f737e13cb55adeb77b1650ff099009c5b))
* atelier moins chargé (formulaires centrés, stories à lancer en accordéon) ([#73](https://github.com/Carolinedanslesnuages/ada/issues/73)) ([ef323f4](https://github.com/Carolinedanslesnuages/ada/commit/ef323f47fa7cdc374342a30c97c5e040596d5cd1))
* boutons de vérification lisibles, plan « ci-dessus », questions sans numéro en double ([#61](https://github.com/Carolinedanslesnuages/ada/issues/61)) ([e37c483](https://github.com/Carolinedanslesnuages/ada/commit/e37c483ba3576ab777d880130975cdc0e0c5a00e))
* boutons du projet alignés (groupe de boutons DSFR sous le sélecteur) ([#64](https://github.com/Carolinedanslesnuages/ada/issues/64)) ([09e59b9](https://github.com/Carolinedanslesnuages/ada/commit/09e59b97ab889ff2c2c3cf4215eae80743687368))
* en-tête : le nom complet « Atelier de Développement Assisté » revient à côté du logo ([#66](https://github.com/Carolinedanslesnuages/ada/issues/66)) ([f171293](https://github.com/Carolinedanslesnuages/ada/commit/f171293f6048f3a85ff2302681b6b3f853c29fa9))
* en-tête sans le texte « ADA », le logo suffit ([#58](https://github.com/Carolinedanslesnuages/ada/issues/58)) ([58621f1](https://github.com/Carolinedanslesnuages/ada/commit/58621f14310e09666b39795986505e18dcf67fec))
* l'agent démarre de nouveau sur les projets dont le dossier git est rangé hors du dépôt ([#103](https://github.com/Carolinedanslesnuages/ada/issues/103)) ([7b674dd](https://github.com/Carolinedanslesnuages/ada/commit/7b674dddfe5276b86a16fa233493a497ac61ebd3))
* l'aperçu garde la hauteur de la fenêtre et suit le défilement ([#88](https://github.com/Carolinedanslesnuages/ada/issues/88)) ([0858955](https://github.com/Carolinedanslesnuages/ada/commit/0858955f7d747cd9a4fd4a6288cfe280dbb31b9d))
* l'assistant se saisit aussitôt de l'idée de départ, et le projet s'ouvre dessus ([#71](https://github.com/Carolinedanslesnuages/ada/issues/71)) ([afa9968](https://github.com/Carolinedanslesnuages/ada/commit/afa99681a98f12af730d37e4aa5b44575edfd40f))
* l'assistant survit à un redémarrage d'ADA (travailleur hors de l'arbre de processus) ([#49](https://github.com/Carolinedanslesnuages/ada/issues/49)) ([d0edd28](https://github.com/Carolinedanslesnuages/ada/commit/d0edd289b241d7243eecbbae79b42e5220f3294b))
* l'avatar d'ADA ne passe plus sous l'aperçu quand on fait défiler ([#92](https://github.com/Carolinedanslesnuages/ada/issues/92)) ([10ff4af](https://github.com/Carolinedanslesnuages/ada/commit/10ff4afa33b484b45be654284e26c9a7e521d82f))
* l'empreinte ne compte plus plusieurs fois les tours d'une conversation ([#100](https://github.com/Carolinedanslesnuages/ada/issues/100)) ([f13f69d](https://github.com/Carolinedanslesnuages/ada/commit/f13f69db57f37261a00a7eb64a29b81aa1273a5c))
* l'interface parle d'ADA plutôt que de « l'assistant » ([#77](https://github.com/Carolinedanslesnuages/ada/issues/77)) ([214184f](https://github.com/Carolinedanslesnuages/ada/commit/214184f63a43d0cbb860fb880d1c793e41c3b574))
* la consigne et la documentation disent ce que l'agent fait vraiment (skills, gitleaks local, dépôt unique) ([#116](https://github.com/Carolinedanslesnuages/ada/issues/116)) ([ae184f6](https://github.com/Carolinedanslesnuages/ada/commit/ae184f65fb937de396f46289ad27086686632086))
* le dernier message de l'assistant avant « À vous de vérifier / de jouer » ([#54](https://github.com/Carolinedanslesnuages/ada/issues/54)) ([3452ef6](https://github.com/Carolinedanslesnuages/ada/commit/3452ef67caa41a1259644864e5b5a09364126400))
* les tests des modèles pwa et api-nest sont personnalisés à la création ([#86](https://github.com/Carolinedanslesnuages/ada/issues/86)) ([45102ac](https://github.com/Carolinedanslesnuages/ada/commit/45102aca334f2c40f0a285dbc86a77753de9601e))
* messages de l'assistant aérés (phrases courtes, paragraphes séparés) ([#74](https://github.com/Carolinedanslesnuages/ada/issues/74)) ([a47507e](https://github.com/Carolinedanslesnuages/ada/commit/a47507e74b69f45e3bd985f37198c1ca931386b0))
* panneau de conversation un tiers plus étroit, aperçu plus large ([#63](https://github.com/Carolinedanslesnuages/ada/issues/63)) ([a099140](https://github.com/Carolinedanslesnuages/ada/commit/a099140ee542a70ac89b361492230272a056f67a))
* reprendre un projet sans écran (script, traitement) sans bloquer ([#72](https://github.com/Carolinedanslesnuages/ada/issues/72)) ([381509e](https://github.com/Carolinedanslesnuages/ada/commit/381509e20f974ef4268b981223aa48757f199068))
* un dossier absent dans ada.json n'arrête plus l'aperçu ([#76](https://github.com/Carolinedanslesnuages/ada/issues/76)) ([fe14567](https://github.com/Carolinedanslesnuages/ada/commit/fe1456779eedb7ccf9658d5a5980aeb87b4ad1fb))
* une consigne glissée dans une issue ou le dépôt ne peut plus atteindre l'agent ni ses réglages ([#114](https://github.com/Carolinedanslesnuages/ada/issues/114)) ([9fd2f42](https://github.com/Carolinedanslesnuages/ada/commit/9fd2f42979d4fcacdc2dcebecaa9e8d5dbec6662))
* une demande fermée sans être réalisée n'apparaît plus comme livrée ([#81](https://github.com/Carolinedanslesnuages/ada/issues/81)) ([45ae55c](https://github.com/Carolinedanslesnuages/ada/commit/45ae55cc6055aa7a28e6ddda3553dd6e847e6851))


### Performance Improvements

* conversations plus rapides — session gardée, contrôles complets au « c'est bon » ([#98](https://github.com/Carolinedanslesnuages/ada/issues/98)) ([f0f696c](https://github.com/Carolinedanslesnuages/ada/commit/f0f696c6827a59b999e5bcc1cd43f89919856d74))
* les aperçus inutilisés depuis 30 minutes sont mis en veille ([#97](https://github.com/Carolinedanslesnuages/ada/issues/97)) ([93aeee4](https://github.com/Carolinedanslesnuages/ada/commit/93aeee4dfb9fff307b0c20cf70a2e3c718a51aaf))

## [0.2.0](https://github.com/Carolinedanslesnuages/ada/compare/v0.1.0...v0.2.0) (2026-11-17)


### Features

* « Valider et fusionner » : contrôles de la PR, fusion par le PO, demande livrée ([c0c451e](https://github.com/Carolinedanslesnuages/ada/commit/c0c451e900a3885ac26fa168755bf19cdf49aa42))
* aperçu Python et modèle API Python (FastAPI + PostgreSQL) ([#33](https://github.com/Carolinedanslesnuages/ada/issues/33)) ([cedd262](https://github.com/Carolinedanslesnuages/ada/commit/cedd262905d7ad7d0ee9f628e22401d50095f681))
* assigner un développeur depuis ADA quand une demande est bloquée ([#22](https://github.com/Carolinedanslesnuages/ada/issues/22)) ([a02401a](https://github.com/Carolinedanslesnuages/ada/commit/a02401ad7d2953bed538e70ce191c53cebe2cb73)), closes [#14](https://github.com/Carolinedanslesnuages/ada/issues/14)
* atelier PO — skills po-projet-nouveau, po-story, po-bug au format agent-skills, garde-fous et CI ([c94fe5f](https://github.com/Carolinedanslesnuages/ada/commit/c94fe5f3a5247051f2d26b914fbdbe5f85a38b83))
* baseline facultative à la création de projet (sous le nom du service DSFR) ([cb1e1b2](https://github.com/Carolinedanslesnuages/ada/commit/cb1e1b25a2d7d4706e1f163b76a13e1c19ce128a))
* bases d'accessibilité dans le harnais d'ADA (consignes de l'assistant, lint, docs) ([10dc95d](https://github.com/Carolinedanslesnuages/ada/commit/10dc95d832981d0a7c19b8d51e0d2b4a78983dc2))
* consigne de l'assistant — noms explicites obligatoires ([78c21b6](https://github.com/Carolinedanslesnuages/ada/commit/78c21b6a615bbbed2e077b3bf2e03effa1dcbc1c))
* création de projet par le PO depuis un dépôt modèle ([49493d6](https://github.com/Carolinedanslesnuages/ada/commit/49493d661b3019c0550165e8d82b6acda7e38c4e))
* découpage prérempli à valider, réponses brèves, décisions à cocher, découpage des demandes floues ([#40](https://github.com/Carolinedanslesnuages/ada/issues/40)) ([0236dfb](https://github.com/Carolinedanslesnuages/ada/commit/0236dfbb7cbd947bed90808ce0c008504b3d44f2))
* déploiement des projets : image Docker toujours, chart Helm si le PO le demande ([#20](https://github.com/Carolinedanslesnuages/ada/issues/20)) ([ececf6e](https://github.com/Carolinedanslesnuages/ada/commit/ececf6ec06c2cc17d1c6f107322cd1729d75ab00))
* fil d'une demande lisible sans défiler (« À vous de jouer » en haut, historique replié) ([#41](https://github.com/Carolinedanslesnuages/ada/issues/41)) ([2b831ec](https://github.com/Carolinedanslesnuages/ada/commit/2b831eca133b3153286c8dc879c43564e38d475b))
* interface PO, étape 1 — connexion GitHub, projets, stories (issues), mise en page atelier ([ebc6394](https://github.com/Carolinedanslesnuages/ada/commit/ebc6394bc094fdead79fe5ff32949109fe901281))
* l'assistant analyse, fait valider son plan, réalise et ouvre la pull request ([4db2e94](https://github.com/Carolinedanslesnuages/ada/commit/4db2e940e188a60a8b8141a0c5287af646bd98d5))
* l'assistant d'ADA utilise les skills de la DINUM et d'agent-skills ([422eb60](https://github.com/Carolinedanslesnuages/ada/commit/422eb60d2c2c664f336bc0302a7953ec785d80d8))
* l'assistant propose les stories de son découpage, ADA crée celles cochées par le PO ([#39](https://github.com/Carolinedanslesnuages/ada/issues/39)) ([ab77ec6](https://github.com/Carolinedanslesnuages/ada/commit/ab77ec62424ff1d06cf548898ec4c50e2c23b394)), closes [#36](https://github.com/Carolinedanslesnuages/ada/issues/36)
* l'atelier devient ADA — Atelier de Développement Assisté ([045c8d8](https://github.com/Carolinedanslesnuages/ada/commit/045c8d8e91c326438872e26caff485d0aa29e39d))
* les projets créés par ADA n'acceptent que « Squash and merge » ([2204c13](https://github.com/Carolinedanslesnuages/ada/commit/2204c13ffb12cad5d81ecc96f4ed14ec92999ae9))
* lien de démonstration ouvert vers la dernière version validée du POC ([#21](https://github.com/Carolinedanslesnuages/ada/issues/21)) ([bae1fa5](https://github.com/Carolinedanslesnuages/ada/commit/bae1fa51c10d1a443ad9459886644a98f0af3e3e)), closes [#13](https://github.com/Carolinedanslesnuages/ada/issues/13)
* mode sauvage — bouton « Prompter » pour un petit changement hors story ([6df6028](https://github.com/Carolinedanslesnuages/ada/commit/6df60286aab5558872af9556ccd2e1e8302aa67f))
* modèle API (NestJS + PostgreSQL, documentation OpenAPI) ([#25](https://github.com/Carolinedanslesnuages/ada/issues/25)) ([5ec0e78](https://github.com/Carolinedanslesnuages/ada/commit/5ec0e783d8237fa89ccb073f1989fec7bf670142))
* modèle application mobile (application web installable, hors connexion) ([#31](https://github.com/Carolinedanslesnuages/ada/issues/31)) ([e850032](https://github.com/Carolinedanslesnuages/ada/commit/e850032acbfb9ec96825e9a7d4df0705395b8ef9))
* modèle carte interactive (Vue 3, DSFR, MapLibre, fond Plan IGN) ([#28](https://github.com/Carolinedanslesnuages/ada/issues/28)) ([3229b38](https://github.com/Carolinedanslesnuages/ada/commit/3229b380e1d686eb1a838380be456fe5836dea2e))
* modèle composant à intégrer (web component Vue, un seul fichier) ([#30](https://github.com/Carolinedanslesnuages/ada/issues/30)) ([9169c4e](https://github.com/Carolinedanslesnuages/ada/commit/9169c4e25752770cd0b70ca98889e63f6633a784))
* modèle extension de navigateur (Vue 3, Manifest V3, sans identité de l'État) ([#8](https://github.com/Carolinedanslesnuages/ada/issues/8)) ([c89c49d](https://github.com/Carolinedanslesnuages/ada/commit/c89c49d889b3f5fe3632f9a1e113ef9434fcd06c))
* modèle formation ou quiz (Vue 3, DSFR, sans serveur) ([#29](https://github.com/Carolinedanslesnuages/ada/issues/29)) ([2c5a864](https://github.com/Carolinedanslesnuages/ada/commit/2c5a864eaa6293c01e1a8023d3a2194adef37f5a))
* modèle formulaire (saisie, page « Réponses », export CSV) ([#7](https://github.com/Carolinedanslesnuages/ada/issues/7)) ([f343a64](https://github.com/Carolinedanslesnuages/ada/commit/f343a642de13a23a4e6dc40f7ddc69005ae66fa8))
* modèle tableau de bord (Vue 3 + NestJS + PostgreSQL, graphiques DSFR accessibles) ([#24](https://github.com/Carolinedanslesnuages/ada/issues/24)) ([c17419c](https://github.com/Carolinedanslesnuages/ada/commit/c17419c1fa765fbf19f13f02e73bc55f33ae4eff))
* modèle vue-node (Vue 3 + Node.js/Express + SQLite, DSFR) ([#6](https://github.com/Carolinedanslesnuages/ada/issues/6)) ([528599d](https://github.com/Carolinedanslesnuages/ada/commit/528599d22f699cd3396c6d238e7e3b1041e20222))
* noms explicites obligatoires dans po-story et la stack vue-nest ([4eb1c33](https://github.com/Carolinedanslesnuages/ada/commit/4eb1c33b6fa5e2947e6dea979d6b202241bc0d04))
* page « Indicateurs » (projets, stories livrées, part sans développeur, temps de livraison) ([#17](https://github.com/Carolinedanslesnuages/ada/issues/17)) ([0821e3d](https://github.com/Carolinedanslesnuages/ada/commit/0821e3dadd09b6f1a040a6b30fb0405ce797c610)), closes [#15](https://github.com/Carolinedanslesnuages/ada/issues/15)
* page d'accueil d'ADA, interface de développement no-code ([#9](https://github.com/Carolinedanslesnuages/ada/issues/9)) ([ae8ed79](https://github.com/Carolinedanslesnuages/ada/commit/ae8ed79451c158c2ec3e609994a822d3390224f8))
* page de diagnostic des droits de la GitHub App pour le PO connecté ([f32e657](https://github.com/Carolinedanslesnuages/ada/commit/f32e65799b097fcf295d25e5618f5e634ef30c4f))
* publier une version depuis ADA, avec le récapitulatif des nouveautés ([b1f033e](https://github.com/Carolinedanslesnuages/ada/commit/b1f033ee9d40a8f9f7928c29cfc84f21267db0c8))
* référentiel RGAA 4.1.2 complet de la DINUM pour l'assistant ([8bd6898](https://github.com/Carolinedanslesnuages/ada/commit/8bd6898d3800f7729cdd5406f314fe2d84ea2cde))
* répondre aux choix de l'assistant avec des cases à cocher ([#38](https://github.com/Carolinedanslesnuages/ada/issues/38)) ([da30ee8](https://github.com/Carolinedanslesnuages/ada/commit/da30ee81b85a0e584b7da1390862d2159e521911)), closes [#35](https://github.com/Carolinedanslesnuages/ada/issues/35)
* reprendre dans ADA un projet existant (organisation ou compte personnel) ([#42](https://github.com/Carolinedanslesnuages/ada/issues/42)) ([3b9b2b9](https://github.com/Carolinedanslesnuages/ada/commit/3b9b2b91befadf9363c0246746117432a38b1756)), closes [#37](https://github.com/Carolinedanslesnuages/ada/issues/37)
* reprise d'un projet : stack facultative, analyse par l'assistant comme un projet ADA ([#44](https://github.com/Carolinedanslesnuages/ada/issues/44)) ([2adf40e](https://github.com/Carolinedanslesnuages/ada/commit/2adf40e527be35c3947b32ce6da8c4a16b32d9e2))
* reprise sans DSFR, l'apparence du projet existant est gardée par défaut ([#43](https://github.com/Carolinedanslesnuages/ada/issues/43)) ([b58ffb2](https://github.com/Carolinedanslesnuages/ada/commit/b58ffb2049a09e140fab44835d92dbfdf1ab3183))
* signalement de problèmes, liste blanche des comptes, route /__version__, socle CI et anti-fuite ([0cb4707](https://github.com/Carolinedanslesnuages/ada/commit/0cb4707d6da1e0edae1bf2313660ed5463337e71))
* stories écrites dans GitHub et lancées une par une, aperçu du projet dès sa création ([552b4c4](https://github.com/Carolinedanslesnuages/ada/commit/552b4c4656138488a12b31cd75e2c3bfdf8bdc4c))
* stories livrées rangées dans une section « Déjà livrées » repliée ([#16](https://github.com/Carolinedanslesnuages/ada/issues/16)) ([ef57f85](https://github.com/Carolinedanslesnuages/ada/commit/ef57f85d8fbfc7895d51650745364ab7a5ae35bd)), closes [#10](https://github.com/Carolinedanslesnuages/ada/issues/10)
* tous les types de projet imaginables, regroupés par famille ([#5](https://github.com/Carolinedanslesnuages/ada/issues/5)) ([c0610ba](https://github.com/Carolinedanslesnuages/ada/commit/c0610ba3359080feee5c0e28a0180af1c79351c4))
* types de projet (service, formulaire, extension, maquette) et modèles décrits par ada.json ([#3](https://github.com/Carolinedanslesnuages/ada/issues/3)) ([dacdac5](https://github.com/Carolinedanslesnuages/ada/commit/dacdac5ceefe9bde7e985925e0b854bda9f78030))
* versions par le workflow commun de la DNUM (fabnum-cicd release-app.yml) ([#19](https://github.com/Carolinedanslesnuages/ada/issues/19)) ([00aab41](https://github.com/Carolinedanslesnuages/ada/commit/00aab4110de2ab02c6e3225da6abfdf87562df38)), closes [#11](https://github.com/Carolinedanslesnuages/ada/issues/11)
* versions SemVer garanties — titre de PR Conventional Commits vérifié en CI et par ADA ([#4](https://github.com/Carolinedanslesnuages/ada/issues/4)) ([55f7d60](https://github.com/Carolinedanslesnuages/ada/commit/55f7d60889ea878237f514bc60f397fb32066657))


### Bug Fixes

* contrôles non lancés par GitHub (facturation) expliqués, et relançables depuis ADA ([#46](https://github.com/Carolinedanslesnuages/ada/issues/46)) ([55a67ca](https://github.com/Carolinedanslesnuages/ada/commit/55a67ca95c0ed65205b6b2b9625baf4ce9a76e90))
* **fiabilité:** l'assistant tourne dans un processus travailleur détaché ([67ec619](https://github.com/Carolinedanslesnuages/ada/commit/67ec6191524e30fbf03eb8256d347cd3f2989202))
* **fiabilité:** mettre à jour une demande en retard sur main avant de la fusionner ([64cd951](https://github.com/Carolinedanslesnuages/ada/commit/64cd95161d719a7382f269f15f062bbdf25598f7))
* **fiabilité:** nouvelles tentatives GitHub et reprise d'une création de projet interrompue ([3e936a1](https://github.com/Carolinedanslesnuages/ada/commit/3e936a1578c435f1e65fb64a560f039e1371f47f))
* **fiabilité:** renouvellement silencieux du jeton GitHub (8 h) ([81ae4d9](https://github.com/Carolinedanslesnuages/ada/commit/81ae4d93dff0ea9783bed22263e011cc3e9d1b36))
* **fiabilité:** verrou de projet exclusif et écritures atomiques ([9779d88](https://github.com/Carolinedanslesnuages/ada/commit/9779d88a6c23b7fff64d02f64f685879f74c68f2))
* le PO n'écrit rien dans l'atelier, sauf quand l'assistant attend une réponse ([4a20eb3](https://github.com/Carolinedanslesnuages/ada/commit/4a20eb3dc923375f36699515bede0a5e5c063c32))
* message clair quand ADA est momentanément indisponible (502/503/504) ([15807d3](https://github.com/Carolinedanslesnuages/ada/commit/15807d3fe295d59afaede11c3e43163e87b4381b))
* message clair quand l'App n'a pas accès au modèle, journal des appels GitHub en échec ([492d46a](https://github.com/Carolinedanslesnuages/ada/commit/492d46a7c7ec4d224e87fce86f57b011413aa5aa))
* ne montrer que les types de projet et les stacks disponibles ([#32](https://github.com/Carolinedanslesnuages/ada/issues/32)) ([20c774f](https://github.com/Carolinedanslesnuages/ada/commit/20c774fd3fe070e5f8b650d4c724c630d6e107b9))
* plus d'erreur 500 après une fusion (issue déjà fermée par « Closes #n ») ([521b74d](https://github.com/Carolinedanslesnuages/ada/commit/521b74d9893034d5541da8f15c3d50fa29c01385))
* prévenir le PO que ses réponses, sa validation et le lancement sont écrits sur GitHub ([#26](https://github.com/Carolinedanslesnuages/ada/issues/26)) ([30bcb07](https://github.com/Carolinedanslesnuages/ada/commit/30bcb07be0d9d80720ff43414e7ca8a0b17d590e))
* proxy Vite pour la route /__version__ ([831aa5a](https://github.com/Carolinedanslesnuages/ada/commit/831aa5a64eeb7329054370cf69dbac3ffa593fda))
* réalisation malgré les retouches npm des package-lock, reprise sans nouvelle analyse ([fcd06f6](https://github.com/Carolinedanslesnuages/ada/commit/fcd06f6203458dd48d28dec04554a30ed4933243))
* réglages GitHub appliqués avant le commit de personnalisation ([1e648b7](https://github.com/Carolinedanslesnuages/ada/commit/1e648b7ea2febc21791cc10e72330d4119b9ce74))
* reprise du travail d'une exécution interrompue au lieu d'un blocage ([6e36252](https://github.com/Carolinedanslesnuages/ada/commit/6e36252e8c8bd5197efeb77af1deb922275c2293))
* retirer l'indicateur « livrées sans aide d'un développeur » ([#34](https://github.com/Carolinedanslesnuages/ada/issues/34)) ([f70a4d0](https://github.com/Carolinedanslesnuages/ada/commit/f70a4d0722278f3dff4005f9f7afd0025af68cfd))
* retour à l'écran de connexion avec un message clair quand GitHub refuse l'échange ([e10bf48](https://github.com/Carolinedanslesnuages/ada/commit/e10bf48c6744b9309ea88ad4ebe8b7552415a121))
* **sécurité:** l'agent ne lit et n'écrit que dans le projet ([1a84f83](https://github.com/Carolinedanslesnuages/ada/commit/1a84f83f55d312daeb2ff95311be7f2bd5c63ba0))
* **sécurité:** l'agent ne peut plus modifier .github/ ; décision sur les PR de version (ADR-0005) ([#2](https://github.com/Carolinedanslesnuages/ada/issues/2)) ([29fc0ea](https://github.com/Carolinedanslesnuages/ada/commit/29fc0eaeed77694a1dedfa91a8ecba1d4a8f9c93))
* stores Pinia mis à jour à chaud (un onglet ouvert gardait l'ancienne version) ([ba861c4](https://github.com/Carolinedanslesnuages/ada/commit/ba861c4c28c01618d87931309600542e82b4a05d))
* stories reconnues sans label, labels posés à la création, sessions chiffrées sur disque ([ec5062a](https://github.com/Carolinedanslesnuages/ada/commit/ec5062aaa6af7632640fa3497a1ff0ca598674ac))
* trois défauts vus en démo (aperçu pas à jour après fusion, plan sans mise en forme, titre de prompt coupé) ([#18](https://github.com/Carolinedanslesnuages/ada/issues/18)) ([2caeaf8](https://github.com/Carolinedanslesnuages/ada/commit/2caeaf8faa01345369dc764319a94a5b5bc6d8f2))
* un projet repris apparaît dans ADA dès le lancement de l'analyse ([#45](https://github.com/Carolinedanslesnuages/ada/issues/45)) ([52df123](https://github.com/Carolinedanslesnuages/ada/commit/52df1236fe019021799f3b42601a199a2088aae3))
