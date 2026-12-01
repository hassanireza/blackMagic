export interface Point {
  x: number
  y: number
}

export interface Size {
  width: number
  height: number
}

/**
 * PointerTracker turns raw pointer or touch coordinates into a normalized,
 * eased "closeness to center" value between 0 and 1. This value drives the
 * mosaic assembly animation, the background glow, and the ambient tone shift.
 */
export class PointerTracker {
  private readonly easingPower: number

  constructor(easingPower = 3) {
    this.easingPower = easingPower
  }

  private easing(value: number): number {
    return Math.pow(value, this.easingPower)
  }

  /**
   * Returns an eased distance in the range [0, 1], where 0 means the pointer
   * sits exactly at the center of the surface and 1 means it is at (or
   * beyond) the furthest corner. `point` must be relative to the same
   * surface whose size is passed as `viewport`.
   */
  public calculate(point: Point, viewport: Size): number {
    const center: Point = { x: viewport.width / 2, y: viewport.height / 2 }
    const maxHypot = Math.hypot(center.x, center.y)
    const hypot = Math.hypot(center.x - point.x, center.y - point.y)

    if (maxHypot === 0) return 0

    // Touch coordinates can land marginally outside the measured surface
    // while the mobile browser toolbars animate, so clamp to [0, 1].
    const normalized = Math.min(1, Math.max(0, hypot / maxHypot))
    return this.easing(normalized)
  }

  public fromMouseEvent(event: { clientX: number; clientY: number }, viewport: Size): number {
    return this.calculate({ x: event.clientX, y: event.clientY }, viewport)
  }

  public fromTouchEvent(touch: { clientX: number; clientY: number }, viewport: Size): number {
    return this.calculate({ x: touch.clientX, y: touch.clientY }, viewport)
  }

  /** Mouse, touch and pen all arrive as pointer events. */
  public fromPointerEvent(event: { clientX: number; clientY: number }, viewport: Size): number {
    return this.calculate({ x: event.clientX, y: event.clientY }, viewport)
  }
}
