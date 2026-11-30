/** public/frames/brek/ — iki 5 saniyəlik videonun kadrları (24 FPS), ardıcıl:
    1–121 zalda breaking, 122–242 ringdə. */
const CLIP_LENGTHS = [121, 121];

export const FRAME_COUNT = CLIP_LENGTHS.reduce((sum, n) => sum + n, 0);

/** İkinci klipin başladığı kadr — burada kəskin kəsik əvəzinə yumşaq keçid var. */
export const CUT_AT = CLIP_LENGTHS[0];
/** Keçidin scroll zolağı, kadr vahidi ilə. */
export const DISSOLVE = 16;

export const frameSrc = (index: number) =>
  `/frames/brek/${String(index + 1).padStart(3, "0")}.webp`;
