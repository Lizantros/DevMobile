export default class PointerCell {

  constructor({ canvas, renderer, onCellPressed }) {
    this.renderer = renderer;
    this.onCellPressed = onCellPressed;
    canvas.addEventListener('pointerdown', (event) => this.onPointerDown(event));
  }

  onPointerDown(event) {
    const cell = this.renderer.getCellAt(event.clientX, event.clientY);
    this.onCellPressed(cell);
  }

}
