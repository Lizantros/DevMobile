import Automaton from "./Automaton.js";
import { randomInt } from "../lib/math.js";

export default class AutomatonWithPathfinding extends Automaton {

  getRandomWalkableCell() {
    const walkableCells = [];
    this.matrix.forEach((row, col) => {
      if (this.isWalkable(row, col)) walkableCells.push({ row, col });
    });
    if (walkableCells.length === 0) return null;
    return walkableCells[randomInt(0, walkableCells.length - 1)];
  }

  isWalkable(row, col) {
    return this.matrix.isValidIndex(row, col) && this.isAlive(row, col);
  }

  getWalkableNeighbors({ row, col }) {
    return this.matrix.getNeighborhoodIndexes(row, col)
      .filter(([nextRow, nextCol]) => this.canMoveTo(row, col, nextRow, nextCol))
      .map(([nextRow, nextCol]) => ({ row: nextRow, col: nextCol }));
  }

  canMoveTo(row, col, nextRow, nextCol) {
    if (!this.isWalkable(nextRow, nextCol)) return false;
    const isDiagonal = nextRow !== row && nextCol !== col;
    if (!isDiagonal) return true;
    return this.isWalkable(nextRow, col) && this.isWalkable(row, nextCol);
  }

  initFlowMap() {
    this.flowMap = [];
    for (let row = 0; row < this.rows; row++) {
      this.flowMap[row] = [];
      for (let col = 0; col < this.cols; col++) {
        this.flowMap[row][col] = false;
      }
    }
  }

  flowFieldTo(row, col) {
    this.initFlowMap();
    const frontier = [];
    frontier.push({ row, col });
    this.flowMap[row][col] = { row, col };

    while (frontier.length > 0) {
      const cell = frontier.shift();

      this.getWalkableNeighbors(cell).forEach(next => {
        if (this.flowMap[next.row][next.col] === false) {
          frontier.push(next);
          this.flowMap[next.row][next.col] = cell;
        }
      });
    }
    this.flowMap[row][col] = false;
  }

}
