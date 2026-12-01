"use client";

/* Scroll ilə idarə olunan kadr ardıcıllığı.
 *
 * `video.currentTime` ilə sürükləmək ilişir (xüsusən geriyə), ona görə video
 * əvvəlcədən WebP kadrlara ayrılıb və hər scroll mövqeyi üçün hazır şəkil
 * canvas-a çəkilir. `progress` — scroll-progress.ts-dəki `{ value }`, 0→1. */

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/scroll-progress";
import { FRAME_COUNT, frameSrc } from "@/lib/frames";

/** Portret ekranda kadr eninin ən azı bu hissəsi görünür (hərəkət kəsilməsin). */
const SAFE_WIDTH = 0.72;
/** Enli ekranda kadr hündürlüyü ən çox bu qədər böyüdülür (başlar kəsilməsin). */
const MAX_OVER_HEIGHT = 1.06;
/** Videonun fon rəngi — kənar boşluqlar bununla əriyir. */
const EDGE = "10, 10, 11";

/** Kadrın canvas daxilində tutduğu yer (canvas ölçüsü ilə eyni vahiddə). */
function frameRect(cw: number, ch: number, w: number, h: number) {
  const scale = Math.min(
    Math.max(cw / w, ch / h),
    cw / (w * SAFE_WIDTH),
    (ch * MAX_OVER_HEIGHT) / h,
  );
  const width = w * scale;
  const height = h * scale;
  return {
    x: (cw - width) / 2,
    y: (ch - height) / 2,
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
    // telefona yüngül kadrlar yetir
    const small = window.matchMedia("(max-width: 767px)").matches;
    const frames = Array.from({ length: FRAME_COUNT }, (_, i) => {
      const image = new Image();
      image.decoding = "async";
      image.src = frameSrc(i, small);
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
      ctx.imageSmoothingQuality = "high"; // ölçü dəyişəndə sıfırlanır
      drawn = -1;
    };
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    resize();

    /** Kadrın kənarını fona əridir ki, düz xətt görünməsin. */
    const fade = (x0: number, y0: number, x1: number, y1: number) => {
      const gradient = ctx.createLinearGradient(x0, y0, x1, y1);
      gradient.addColorStop(0, `rgba(${EDGE}, 1)`);
      gradient.addColorStop(1, `rgba(${EDGE}, 0)`);
      ctx.fillStyle = gradient;
      ctx.fillRect(
        Math.min(x0, x1),
        Math.min(y0, y1),
        Math.abs(x1 - x0) || el.width,
        Math.abs(y1 - y0) || el.height,
      );
    };

    const draw = (image: HTMLImageElement) => {
      const r = frameRect(
        el.width,
        el.height,
        image.naturalWidth,
        image.naturalHeight,
      );
      ctx.clearRect(0, 0, el.width, el.height);
      ctx.drawImage(image, r.x, r.y, r.width, r.height);

      if (r.x > 0.5) {
        const soft = r.width * 0.1;
        fade(r.x, 0, r.x + soft, 0);
        fade(r.x + r.width, 0, r.x + r.width - soft, 0);
      }
      if (r.y > 0.5) {
        const soft = r.height * 0.12;
        fade(0, r.y, 0, r.y + soft);
        fade(0, r.y + r.height, 0, r.y + r.height - soft);
      }
    };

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

      const index = nearest(Math.round(eased * (FRAME_COUNT - 1)));
      if (index < 0 || index === drawn) return;
      draw(frames[index]);
      drawn = index;
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [progress, lambda]);

  return <canvas ref={canvas} className={className} aria-hidden="true" />;
}
