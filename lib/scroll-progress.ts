/**
 * Scroll positions shared between the DOM sections and their canvases.
 * 0 = top of that section's scroll track, 1 = bottom. Written by ScrollTrigger,
 * read inside the render loop, so they stay out of React state on purpose.
 */
export const scrollProgress = { value: 0 };
/** Yalnız köhnə 3D breaking səhnəsi (breaker-scene.tsx) oxuyur. */
export const breakerProgress = { value: 0 };

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
