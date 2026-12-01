/** public/frames/idman/ — 15 saniyəlik videonun kadrları (24 FPS):
    qaçış → rəqs → üzgüçülük → tennis → basketbol → boks → güləş → cüdo. */
export const FRAME_COUNT = 361;

export const frameSrc = (index: number) =>
  `/frames/idman/${String(index + 1).padStart(3, "0")}.webp`;
