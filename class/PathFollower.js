export default class PathFollower {

  constructor({ circle, cell, automaton, renderer, tweens, speed = 0.15 }) {
    this.circle = circle;
    this.cell = cell;
    this.automaton = automaton;
    this.renderer = renderer;
    this.tweens = tweens;
    this.speed = speed;
    this.tween = null;
  }

  isMoving() {
    return this.tween !== null && this.tweens.isRunning(this.tween);
  }

  followFlow() {
    const nextCell = this.automaton.flowMap[this.cell.row][this.cell.col];
    if (nextCell === false) return;

    const start = this.circle.position.clone();
    const end = this.renderer.getCellCenter(nextCell);
    const distance = Math.hypot(end.x - start.x, end.y - start.y);

    this.tween = this.tweens.create({
      from: 0,
      to: 1,
      dur: distance / this.speed,
      ease: 'linear',
      animate: progress => {
        this.circle.position = start.clone().lerp(end, progress);
      },
      onComplete: () => {
        this.cell = nextCell;
        this.followFlow();
      },
    });
  }

}
