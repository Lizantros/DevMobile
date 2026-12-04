import Vector2D from "./Vector2D.js";

export default class AutomatonRenderer2D {

  constructor({automaton, ctx, cellSize = 10, colorAlive = 'tomato', colorDead = '#000000'}) {
    this.colorAlive = colorAlive;
    this.colorDead = colorDead;
    this.cellSize = cellSize;
    this.ctx = ctx;
    this.automaton = automaton;
  }

  setColorAlive(color) {
    this.colorAlive = color;
  }

  // Non utilisée dans le projet : la taille des cases est fixée une fois pour toutes.
  setCellSize(cellSize) {
    this.cellSize = cellSize;
    this.reset();
  }

  // Non utilisée dans le projet : pas de menu pour changer la probabilité.
  setAliveProbability(aliveProbability) {
    this.automaton.aliveProbability = aliveProbability;
    this.reset();
  }

  // Non utilisée dans le projet : le terrain est généré une fois et reste fixe.
  reset() {
    this.automaton.resize(
      Math.floor(this.ctx.canvas.clientHeight / this.cellSize),
      Math.floor(this.ctx.canvas.clientWidth / this.cellSize)
    );
    this.redraw();
  }

  // Adaptation : conversion cellule -> position canvas (centre de la case).
  getCellCenter({ row, col }) {
    return new Vector2D({
      x: (col + 0.5) * this.cellSize,
      y: (row + 0.5) * this.cellSize,
    });
  }

  // Adaptation : conversion position canvas -> cellule (peut être hors grille, à tester avec isWalkable).
  getCellAt(x, y) {
    return {
      row: Math.floor(y / this.cellSize),
      col: Math.floor(x / this.cellSize),
    };
  }

  draw() {
    this.automaton.getMatrix2D().forEach((row, col) => {
      const x = col * this.cellSize;
      const y = row * this.cellSize;
      const isAlive = this.automaton.isAlive(row, col);
      this.ctx.fillStyle = isAlive ? this.colorAlive : this.colorDead;
      this.ctx.fillRect(x + 1, y + 1, this.cellSize - 1, this.cellSize - 1);
    });
  }

  redraw() {
    this.ctx.canvas.width = this.ctx.canvas.clientWidth;
    this.ctx.canvas.height = this.ctx.canvas.clientHeight;
    this.draw();
  }

}
