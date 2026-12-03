/* Init canvas */
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
ctx.canvas.width = ctx.canvas.clientWidth;
ctx.canvas.height = ctx.canvas.clientHeight;

/* TEST de l'étape 1 : un carré qui avance prouve que la boucle tourne (à supprimer ensuite) */
let squareX = 0;

/* Main Loop (tick, render and loop management) */
function tickUpdate(dt) {
  squareX = (squareX + 0.2 * dt) % ctx.canvas.width;
}

function tickRender(t) {
  ctx.canvas.width = ctx.canvas.clientWidth;
  ctx.canvas.height = ctx.canvas.clientHeight;
  ctx.fillStyle = 'tomato';
  ctx.fillRect(squareX, ctx.canvas.height / 2 - 25, 50, 50);
}

MainLoop.setSimulationTimestep(1000/60);
MainLoop
  .setUpdate(tickUpdate)
  .setDraw(tickRender)
  .start();

document.addEventListener('visibilitychange', () => {
  document.hidden ? MainLoop.stop() : MainLoop.start();
});
