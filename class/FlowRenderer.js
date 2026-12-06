// Forme d'une flèche pointant vers la droite, en fraction de cellSize : [avance, côté]
const ARROW_SHAPE = [
  [-0.3, -0.05], [0.05, -0.05], [0.05, -0.18], [0.3, 0],
  [0.05, 0.18], [0.05, 0.05], [-0.3, 0.05],
];

export default class FlowRenderer {

  constructor({ automaton, renderer, ctx, color = 'rgb(0 0 0 / 55%)' }) {
    this.automaton = automaton;
    this.renderer = renderer;
    this.ctx = ctx;
    this.color = color;
  }

  draw() {
    if (!this.automaton.flowMap) return;
    this.ctx.fillStyle = this.color;
    this.automaton.flowMap.forEach((line, row) => {
      line.forEach((next, col) => {
        if (next !== false) this.drawArrow({ row, col }, next);
      });
    });
  }

  drawArrow(cell, next) {
    const center = this.renderer.getCellCenter(cell);
    const target = this.renderer.getCellCenter(next);
    const length = Math.hypot(target.x - center.x, target.y - center.y);
    // Direction ramenée à une longueur de 1 : vers la droite (1, 0), en diagonale (0.71, 0.71)
    const dirX = (target.x - center.x) / length;
    const dirY = (target.y - center.y) / length;
    const size = this.renderer.cellSize;

    this.ctx.beginPath();
    ARROW_SHAPE.forEach(([along, side]) => {
      // On avance de `along` dans la direction, et on se décale de `side` sur la perpendiculaire (-dirY, dirX)
      const x = center.x + (along * dirX - side * dirY) * size;
      const y = center.y + (along * dirY + side * dirX) * size;
      this.ctx.lineTo(x, y);
    });
    this.ctx.closePath();
    this.ctx.fill();
  }

}
