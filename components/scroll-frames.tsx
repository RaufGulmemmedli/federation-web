"use client";

/* Scroll ilə idarə olunan kadr ardıcıllığı.
 *
 * Mənbə videoda cəmi bir açar kadr var, ona görə `video.currentTime` ilə
 * sürükləmək ilişir (xüsusən geriyə). Video əvvəlcədən WebP kadrlara
 * ayrılıb və hər scroll mövqeyi üçün hazır şəkil canvas-a çəkilir.
 * `progress` — scroll-progress.ts-dəki `{ value }`, 0→1. */

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/scroll-progress";
import { CUT_AT, DISSOLVE, FRAME_COUNT, frameSrc } from "@/lib/frames";

/** Portret ekranda kadr eninin ən azı bu hissəsi görünür (hərəkət kəsilməsin). */
const SAFE_WIDTH = 0.66;
/** Hündürlük kəsiləndə artıq hissənin nə qədəri yuxarıdan gedir. */
const CROP_TOP = 0.25;

/** Kadrın canvas daxilində tutduğu yer (canvas ölçüsü ilə eyni vahiddə). */
export function frameRect(cw: number, ch: number, w = 1280, h = 720) {
  const scale = Math.min(
    Math.max(cw / w, ch / h),
    cw / (w * SAFE_WIDTH),
  );
  const width = w * scale;
  const height = h * scale;
  const spare = ch - height;
  return {
    x: (cw - width) / 2,
    y: spare < 0 ? spare * CROP_TOP : spare * 0.4,
    width,
    height,
  };
}

export default function ScrollFrames({
  progress,
  className,
  /** Yumşaldma əmsalı: böyük = scroll-u daha tez izləyir. */
  lambda = 9,
}: {
  progress: { value: number };
  className?: string;
  lambda?: number;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;

    const reduced = prefersReducedMotion();
    const frames = Array.from({ length: FRAME_COUNT }, (_, i) => {
      const image = new Image();
      image.decoding = "async";
      image.src = frameSrc(i);
      return image;
    });

    const ready = (i: number) =>
      frames[i].complete && frames[i].naturalWidth > 0;

    /** İstənən kadr hələ yüklənməyibsə, ən yaxın hazır kadr. */
    const nearest = (index: number) => {
      for (let d = 0; d < FRAME_COUNT; d++) {
        if (index - d >= 0 && ready(index - d)) return index - d;
        if (index + d < FRAME_COUNT && ready(index + d)) return index + d;
      }
      return -1;
    };

    let drawn = -1;
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      el.width = Math.round(el.clientWidth * ratio);
      el.height = Math.round(el.clientHeight * ratio);
      drawn = -1;
    };
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    resize();

    let eased = progress.value;
    let prev = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;

      const target = Math.max(0, Math.min(1, progress.value));
      eased = reduced
        ? target
        : eased + (target - eased) * (1 - Math.exp(-lambda * dt));

      // zaman xətti: birinci klip → keçid → ikinci klip
      const position = Math.round(eased * (FRAME_COUNT + DISSOLVE - 1));
      const mix = Math.max(0, Math.min(1, (position - CUT_AT + 1) / (DISSOLVE + 1)));

      if (mix > 0 && mix < 1) {
        // keçid: birinci video tündləşib itir, sonra ikincisi qaranlıqdan çıxır
        // (üst-üstə qarışdırsaq iki adam "kabus" kimi görünür)
        const image = frames[mix < 0.5 ? CUT_AT - 1 : CUT_AT];
        if (position === drawn || !ready(mix < 0.5 ? CUT_AT - 1 : CUT_AT)) return;
        ctx.clearRect(0, 0, el.width, el.height);
        paint(image, Math.abs(1 - mix * 2));
      } else {
        const index = nearest(mix === 0 ? position : position - DISSOLVE);
        const key = index < CUT_AT ? index : index + DISSOLVE;
        if (index < 0 || key === drawn) return;
        ctx.clearRect(0, 0, el.width, el.height);
        paint(frames[index], 1);
        drawn = key;
        return;
      }
      drawn = position;
    };

    const paint = (image: HTMLImageElement, alpha: number) => {
      const r = frameRect(
        el.width,
        el.height,
        image.naturalWidth,
        image.naturalHeight,
      );
      ctx.globalAlpha = alpha;
      ctx.drawImage(image, r.x, r.y, r.width, r.height);
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [progress, lambda]);

  return <canvas ref={canvas} className={className} aria-hidden="true" />;
}
