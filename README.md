# Recherche de chemin — Projet 1 DevMobil (IM53)

Un terrain de cavernes généré par un automate cellulaire, et un cercle qui rejoint la case sur laquelle on clique (ou on touche) en contournant les murs.

## Lancer le projet

Les modules ES ne fonctionnent pas en `file://` : il faut un petit serveur local.

```
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000 (ou utiliser l'extension Live Server de VS Code sur `index.html`).

## Utilisation

- Le terrain est généré au chargement (recharger la page pour en obtenir un autre).
- **Cliquer ou toucher une case libre** : le cercle blanc s'y rend en suivant le chemin le plus court en nombre de pas.
- Le disque **vert** marque la destination ; il est **rouge** quand aucun chemin n'existe (le cercle reste en place).
- Les murs et les zones hors grille sont ignorés, de même que les clics pendant un déplacement.
- Les petites **flèches** indiquent, pour chaque case atteignable, la prochaine case à rejoindre (le flot).

## Organisation du code

```
index.html                    page, canvas plein écran, chargement de MainLoop puis du module
index.js                      orchestration : création des objets, clic, boucle MainLoop
class/
  Matrix2D.js                 grille de nombres, voisinages            (correction TP2)
  Automaton.js                règle Bx/Sy, génération du terrain       (correction TP2, + randomize)
  AutomatonWithPathfinding.js recherche de chemin : voisins, BFS, flowMap (hérite d'Automaton)
  AutomatonRenderer2D.js      dessin du terrain, conversions cellule <-> pixels
  Circle.js                   le cercle                                (correction TP3)
  PathFollower.js             déplacement du cercle : tweens + lerp, une tween par segment
  PointerCell.js              interaction : pointerdown converti en cellule
  FlowRenderer.js             personnalisation : dessin des flèches du flot
  Vector2D.js, Tweens.js      fichiers fournis par le cours
lib/
  mainloop.min.js             boucle d'animation (MainLoop.js)
  math.js                     fonctions utilitaires
```

Chaque responsabilité a son fichier : **génération du terrain** (`Automaton`), **recherche de chemin** (`AutomatonWithPathfinding`), **animation** (`PathFollower`), **dessin** (`AutomatonRenderer2D`, `FlowRenderer`, `Circle`), **interactions** (`PointerCell`).

## Fonctionnement

1. **Terrain** : `randomize(0.55)` puis 8 générations de la règle B678/S345678, calculées une seule fois. Une cellule vivante (1) est libre, une cellule morte (0) est un mur.
2. **Voisins** : `getWalkableNeighbors` renvoie les voisins de Moore, dans la grille (sans tore) et libres. Une diagonale n'est permise que si les deux cases qui la bordent sont libres.
3. **BFS** : `flowFieldTo(row, col)` explore depuis la destination, couche par couche (file `push` / `shift`). Chaque case retient la case d'où l'exploration est arrivée : c'est sa prochaine étape vers la destination. Résultat dans `flowMap` ; `false` signifie destination, mur ou zone non reliée.
4. **Animation** : `PathFollower.followFlow()` lit la case suivante dans `flowMap` et crée une tween de 0 à 1 ; la position du cercle vaut `start.clone().lerp(end, progress)`. La durée vaut `distance / vitesse` (vitesse en px/ms), donc une diagonale dure plus longtemps. `onComplete` met à jour la case courante et enchaîne le segment suivant, jusqu'à ce que `flowMap` vaille `false`.

## Personnalisation

Affichage des **flèches du flot** (`FlowRenderer`) : après un clic, chaque case reliée à la destination montre une flèche vers la case suivante, ce qui rend le résultat du BFS visible.

## Sources

`Vector2D.js`, `Tweens.js` et `MainLoop.js` sont fournis par le cours (Nicolas Chabloz, HEIG-VD). `Matrix2D`, `Automaton`, `AutomatonRenderer2D` et `Circle` reprennent les corrections officielles des TP, avec les adaptations suivantes : `randomize(prob)`, `getCellCenter`, `getCellAt`. Les méthodes inutilisées sont signalées par un commentaire.
