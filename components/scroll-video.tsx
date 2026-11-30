"use client";

/* Scroll ilə idarə olunan video.
 *
 * 3D səhnələrdə kadrı `clip.time = progress * duration` ilə sürükləyirdik.
 * Burada eyni məntiq, amma real video üçün: `video.currentTime = progress * duration`.
 * `progress` — DOM bölməsi ilə bölüşülən `{ value }` obyektidir (scroll-progress.ts),
 * ScrollTrigger onu 0→1 arasında yazır, biz hər kadrda oxuyuruq.
 *
 * Scroll yuxarı getdikdə video geriyə, aşağı getdikdə irəliyə sürüşür. */

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/scroll-progress";

type Progress = { value: number };

export default function ScrollVideo({
  src,
  progress,
  poster,
  className = "h-full w-full object-cover",
  /** Yumşaldma əmsalı. Böyük = daha sürətli izləyir, kiçik = daha axıcı/gecikməli.
      3D rəqqas 7, breaker 6 işlədirdi — eyni hissi saxlayır. */
  lambda = 7,
}: {
  src: string;
  progress: Progress;
  poster?: string;
  className?: string;
  lambda?: number;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const eased = useRef(0);
  const lastSeek = useRef(-1);

  useEffect(() => {
    const el = video.current;
    if (!el) return;

    const reduced = prefersReducedMotion();
    el.pause(); // scroll mövqeyi yeganə saatdır

    let raf = 0;
    let prev = performance.now();

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);

      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;

      const target = Math.max(0, Math.min(1, progress.value));

      // frame-rate-dən asılı olmayan eksponensial yumşaldma (THREE.MathUtils.damp eynisi)
      eased.current = reduced
        ? target
        : eased.current + (target - eased.current) * (1 - Math.exp(-lambda * dt));

      const duration = el.duration;
      if (!duration || Number.isNaN(duration) || !isFinite(duration)) return;

      // sonun bir az əvvəli — axırıncı kadr həmişə həll olunsun
      const t = eased.current * (duration - 0.04);

      // çox xırda dəyişiklikdə seek etmə (titrəməni azaldır),
      // və əvvəlki seek bitməmişsə növbəti kadrı gözlə (növbə yığılmasın)
      if (Math.abs(t - lastSeek.current) < 1 / 240) return;
      if (el.readyState >= 2 && !el.seeking) {
        el.currentTime = t;
        lastSeek.current = t;
      }
    };

    const start = () => {
      prev = performance.now();
      raf = requestAnimationFrame(tick);
    };

    if (el.readyState >= 1) start();
    else el.addEventListener("loadedmetadata", start, { once: true });

    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("loadedmetadata", start);
    };
  }, [progress, lambda]);

  return (
    <video
      ref={video}
      src={src}
      poster={poster}
      className={className}
      muted
      playsInline
      preload="auto"
      // avtomatik oynatma yoxdur, idarəetmə yoxdur — scroll tək klokdur
      disablePictureInPicture
      tabIndex={-1}
      aria-hidden="true"
    />
  );
}
