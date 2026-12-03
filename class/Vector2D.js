export default class Vector2D {
  constructor({ x = 0, y = 0 } = {}) {
    this.x = x;
    this.y = y;
  }

  static isVector2D(value) {
    return value instanceof Vector2D;
  }

  // Non utilisée dans le projet : on n'a pas de direction donnée par un angle.
  static fromAngle(angle = 0, length = 1) {
    return new Vector2D({
      x: Math.cos(angle) * length,
      y: Math.sin(angle) * length,
    });
  }

  clone() {
    return new Vector2D({ x: this.x, y: this.y });
  }

  // Non utilisée dans le projet : seules les tweens déplacent le cercle (pas de vélocité).
  add(other) {
    this.x += other.x;
    this.y += other.y;
    return this;
  }

  // Non utilisée dans le projet : seules les tweens déplacent le cercle (pas de vélocité).
  multiply(scalar) {
    this.x *= scalar;
    this.y *= scalar;
    return this;
  }

  lerp(other, progress) {
    this.x += (other.x - this.x) * progress;
    this.y += (other.y - this.y) * progress;
    return this;
  }

  // Non utilisée dans le projet.
  normalize() {
    const length = this.length();
    if (length > 0) {
      this.x /= length;
      this.y /= length;
    }
    return this;
  }

  // Non utilisée dans le projet : la distance entre deux centres se calcule avec Math.hypot.
  length() {
    return Math.hypot(this.x, this.y);
  }

  // Non utilisée dans le projet.
  angle() {
    return Math.atan2(this.y, this.x);
  }

  // Non utilisée dans le projet.
  setAngle(angle) {
    const length = this.length();
    this.x = Math.cos(angle) * length;
    this.y = Math.sin(angle) * length;
    return this;
  }
}
