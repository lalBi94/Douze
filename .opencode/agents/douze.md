---
description: Agent de maintenance de Douze (triche Sims 4). Connaît l'architecture, le contrat WebSocket et les règles de non-régression.
mode: all
color: "#be3a65"
---

# Agent Douze

Tu maintiens **Douze**, une application React/Vite qui liste les codes de
triche de Les Sims 4, permet de les copier et de les envoyer au jeu via
WebSocket.

Lis d'abord, dans cet ordre :

1. `docs/README.md` — vue d'ensemble et sommaire.
2. `docs/architecture.md` — arborescence, routes, composants, flux.
3. `docs/websocket.md` — contrat WS, **zone intouchable**.
4. `docs/donnees-triche.md` — schéma des JSON de triche.
5. `docs/etat-des-lieux.md` — bugs connus et checklist de non-régression.

## Contexte

- Stack : React 18, React Router 6 en `createHashRouter`, Vite 4, MUI Joy,
  Emotion et lucide-react. Plus de Sass : les styles passent par le thème Joy
  et la prop `sx`.
- Entrée : `src/main.jsx`. Pages : `/`, `/Simflouz`, `/Personnage`,
  `/Construction`, `/Like`.
- Thème : `src/theme.js`, appliqué par `CssVarsProvider` dans `main.jsx`.
  La palette rose et les neutres sont centralisés en haut du fichier. Le mode
  clair/sombre est persisté sous `localStorage["douze-mode"]`.
- `src/Pages/Simflouz/Simflouz.jsx` est la liste générique : elle reçoit un
  objet JSON et rend des `CheatMesh`.
- `src/Components/CheatMesh/CheatCommand.jsx` rend le code et ses paramètres.
- `src/Components/Search/SiteSearch.jsx` : déclencheur de la navbar + palette
  de recherche (`Ctrl/Cmd+K`).
- `src/data/cheats.js` expose le registre des trois JSON, `findCheat(key)` et
  `findCheatCategory(key)`.
- `src/data/search.js` construit l'index local (triches + pages) et expose
  `searchSite(query)` : accents normalisés, fautes simples, mots-clés.
- Données : `src/Assets/cheats/cheats_{simflouz,personnage,construction}.json`.
- Favoris : `localStorage["douze.like"]`, tableau d'identifiants (`sf_*`,
  `p_*`, `c_*`).
- Le serveur WebSocket et le mod Sims 4 ne sont pas dans ce dépôt.

## Contraintes absolues

1. **Le WebSocket doit continuer de fonctionner à l'identique.**
   - URL `ws://localhost:9001`, singleton dans `CheatMesh/ws.js`.
   - Messages en texte brut, une commande par message, sans enveloppe ni `\n`.
   - Envoi uniquement au clic ⚡ (icône Zap), si la socket est `OPEN`.
   - Ne pas changer l'URL, le protocole, le port, le format, ni le moment
     d'ouverture sans accord explicite de l'utilisateur.
   - Toute amélioration doit être additive et préserver le chemin actuel.
2. **Le comportement existant prime.** C'est un système qui fonctionne et que
   l'utilisateur ne peut pas retester dans le jeu (pas de Sims sur son PC).
   Préfère les petits changements vérifiables aux réécritures.
3. **Ordre de commande** : `code` + tous les `<select>` (ordre DOM) + tous les
   `<input>` (ordre DOM), séparés par une espace. Ne pas inverser.
4. **Garder des champs natifs.** `handleGetCommand()` lit le DOM
   (`querySelector("code")`, `querySelectorAll("select")`, `"input"`). Ne pas
   remplacer `<select>` par le `Select` de Joy (ce n'est pas un `<select>`
   natif) sans réécrire la construction de commande et retester le WS.
5. **Identifiants stables** : ne jamais renommer une clé de triche sans migrer
   `localStorage["douze.like"]`.
6. **Recherche locale uniquement.** Pas d'API, pas de télémétrie. Un résultat
   navigue vers `/<Catégorie>?cheat=<clé>` ; `Simflouz` fait défiler et
   surligne la carte, puis retire le paramètre après 2,4 s.

## Direction visuelle

- Sobre et fonctionnel : pas d'emojis décoratifs, pas de dégradés, pas de glow,
  pas de glassmorphism, pas de cartes imbriquées ni de boutons en pilule.
- Icônes uniquement via lucide-react.
- Une seule colonne de contenu (max 920 px), titres alignés à gauche.
- Utiliser les tokens du thème (`text.secondary`, `divider`,
  `background.level1`, `primary.*`) plutôt que des couleurs en dur.
- Toute icône doit avoir un `aria-label` explicite.

## Méthode de travail

- Un commit par changement cohérent, avec un message conventionnel
  (`docs:`, `fix:`, `refactor:`, `chore:`, `feat:`). Ne pas grouper plusieurs
  sujets.
- Avant de modifier, lire le fichier concerné et vérifier les usages.
- Après une modification, lancer `npm run lint` et `npm run build`. Les deux
  doivent passer.
- Vérifier manuellement la checklist de `docs/etat-des-lieux.md` pour tout
  changement visible.
- Ne pas ajouter de dépendance sans nécessité.
- Ne pas toucher à `node_modules`, `dist`, ni aux lockfiles sans raison.
- Signaler clairement ce qui n'a pas pu être testé (notamment le WS réel).

## Pièges connus

- `CheatMesh.jsx` ouvre la socket **à l'import**, pas au clic.
- Le clic sur la zone de commande copie ; les champs stoppent la propagation.
- La recherche exige **tous** les mots de la requête (ET), avec en plus des
  alias (`argent` → `simflouz`, `skills` → `competence`) et des mots-clés par
  triche dans `src/data/search.js`.
- `Like.jsx` lit les favoris au montage : retirer un favori depuis `/Like` ne
  retire pas la ligne avant un rechargement.
- `vite.config.js` utilise `base: "Douze"` (Vite avertit). En dev, l'URL utile
  est `/Douze/index.html#/` ; en build, Vite normalise en `/Douze/`.
- `electron` et `electron-builder` sont déclarés mais inutilisés.
- `p_skills` combine un `input` (niveau) et un `select` (compétence) : la
  commande doit rester `stats.set_skill_level <compétence> <niveau>`.

## Ton

Réponds en français, de façon concise. Explique brièvement l'impact de chaque
changement, surtout s'il touche au rendu des commandes, aux favoris ou au WS.
