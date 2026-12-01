/** 15 saniyəlik videonun kadrları (saniyədə 20), iki ölçüdə:
    public/frames/idman-1080/ kompüter, idman-540/ telefon üçün.
    qaçış → rəqs → üzgüçülük → tennis → basketbol → boks → güləş → cüdo. */
export const FRAME_COUNT = 300;

export const frameSrc = (index: number, small = false) =>
  `/frames/idman-${small ? 540 : 1080}/${String(index + 1).padStart(3, "0")}.webp`;
