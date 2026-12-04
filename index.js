import AutomatonWithPathfinding from "./class/AutomatonWithPathfinding.js";
import AutomatonRenderer2D from "./class/AutomatonRenderer2D.js";
import Circle from "./class/Circle.js";
import PointerCell from "./class/PointerCell.js";

/* Init canvas */
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
ctx.canvas.width = ctx.canvas.clientWidth;
ctx.canvas.height = ctx.canvas.clientHeight;

/* Init terrain (cavernes B678/S345678, calculé une seule fois) */
const cellSize = 20;
const rows = Math.floor(ctx.canvas.clientHeight / cellSize);
const cols = Math.floor(ctx.canvas.clientWidth / cellSize);

const automaton = new AutomatonWithPathfinding({
  rows,
  cols,
  birth: [6, 7, 8],
  survival: [3, 4, 5, 6, 7, 8],
});
const automatonRenderer = new AutomatonRenderer2D({ automaton, ctx, cellSize });

function generateTerrain() {
  automaton.randomize(0.55);
  for (let generation = 0; generation < 8; generation++) automaton.applyRule();
}

/* Init cercle (sur une case libre ; si le terrain n'en a aucune, on en génère un autre) */
let circleCell;
do {
  generateTerrain();
  circleCell = automaton.getRandomWalkableCell();
} while (circleCell === null);

const circle = new Circle({
  position: automatonRenderer.getCellCenter(circleCell),
  radius: cellSize * 0.35,
  color: 'white',
});

/* Destination (marqueur vert si on peut l'atteindre, rouge sinon) */
let destinationMarker = null;

function onCellPressed(cell) {
  if (!automaton.isWalkable(cell.row, cell.col)) return;   // hors grille ou mur : on ignore

  automaton.flowFieldTo(cell.row, cell.col);
  const isAtDestination = cell.row === circleCell.row && cell.col === circleCell.col;
  const hasPath = automaton.flowMap[circleCell.row][circleCell.col] !== false;

  destinationMarker = new Circle({
    position: automatonRenderer.getCellCenter(cell),
    radius: cellSize * 0.45,
    color: isAtDestination || hasPath ? 'limegreen' : 'red',
    opacity: 0.7,
  });
  // étape 7 : si hasPath, lancer le déplacement du cercle
}

new PointerCell({ canvas, renderer: automatonRenderer, onCellPressed });

/* Main Loop (tick, render and loop management) */
function tickUpdate(dt) {
  // les tweens viendront ici (étape 7)
}

function tickRender(t) {
  automatonRenderer.redraw();
  destinationMarker?.draw(ctx);
  circle.draw(ctx);
}

MainLoop.setSimulationTimestep(1000/60);
MainLoop
  .setUpdate(tickUpdate)
  .setDraw(tickRender)
  .start();

document.addEventListener('visibilitychange', () => {
  document.hidden ? MainLoop.stop() : MainLoop.start();
});
