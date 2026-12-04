import Automaton from "./class/Automaton.js";
import AutomatonRenderer2D from "./class/AutomatonRenderer2D.js";

/* Init canvas */
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
ctx.canvas.width = ctx.canvas.clientWidth;
ctx.canvas.height = ctx.canvas.clientHeight;

/* Init terrain (cavernes B678/S345678, calculé une seule fois) */
const cellSize = 20;
const rows = Math.floor(ctx.canvas.clientHeight / cellSize);
const cols = Math.floor(ctx.canvas.clientWidth / cellSize);

const automaton = new Automaton({
  rows,
  cols,
  birth: [6, 7, 8],
  survival: [3, 4, 5, 6, 7, 8],
});
automaton.randomize(0.55);
for (let generation = 0; generation < 8; generation++) automaton.applyRule();

const automatonRenderer = new AutomatonRenderer2D({ automaton, ctx, cellSize });

/* Main Loop (tick, render and loop management) */
function tickUpdate(dt) {
  // les tweens viendront ici (étape 7)
}

function tickRender(t) {
  automatonRenderer.redraw();
}

MainLoop.setSimulationTimestep(1000/60);
MainLoop
  .setUpdate(tickUpdate)
  .setDraw(tickRender)
  .start();

document.addEventListener('visibilitychange', () => {
  document.hidden ? MainLoop.stop() : MainLoop.start();
});
