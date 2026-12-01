/**
 * Scroll position shared between the hero section and its canvas.
 * 0 = top of the scroll track, 1 = bottom. Written by ScrollTrigger,
 * read inside the render loop, so it stays out of React state on purpose.
 */
export const scrollProgress = { value: 0 };

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
