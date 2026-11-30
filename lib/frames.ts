/** public/frames/brek/ — 5 saniyəlik breaking videosunun kadrları (24 FPS). */
export const FRAME_COUNT = 121;

export const frameSrc = (index: number) =>
  `/frames/brek/${String(index + 1).padStart(3, "0")}.webp`;
