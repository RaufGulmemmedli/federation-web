"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollProgress } from "@/lib/scroll-progress";
import ScrollFrames from "./scroll-frames";

/* `from`/`to` — videolardakı hərəkətə görə: durur → yerə enir →
   əl üstündə fırlanır → (0.5: ikinci video) ringdə duruş → zərbələr. */
const BEATS = [
  {
    word: "Hazırlıq",
    line: "Yarışa qədər aylarla məşq: zalda, güzgünün qarşısında, hər gün.",
    from: 0,
    to: 0.08,
  },
  {
    word: "Parket",
    line: "Sonra parket. İki dəqiqə, beş hakim və bir çıxış.",
    from: 0.08,
    to: 0.18,
  },
  {
    word: "Güc",
    line: "Rəqs idmanı ölçülən idmandır: texnika, musiqilik, kompozisiya ayrıca qiymətləndirilir.",
    from: 0.18,
    to: 0.5,
  },
  {
    word: "Xarakter",
    line: "Meydanda tək texnika bəs etmir: fokus, dözüm və özünə inam lazımdır.",
    from: 0.5,
    to: 0.78,
  },
  {
    word: "Komanda",
    line: "Ən yaxşılar milli komandaya düşür və Azərbaycanı beynəlxalq turnirlərdə təmsil edir.",
    from: 0.78,
    to: 1,
  },
];

/** Qonşu mərhələlərin bir-birinə keçid zolağı. */
const FADE = 0.035;

export default function Hero() {
  const track = useRef<HTMLElement>(null);
  const beats = useRef<(HTMLDivElement | null)[]>([]);
  const fill = useRef<HTMLSpanElement>(null);
  const hint = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const paint = (progress: number) => {
      scrollProgress.value = progress;
      BEATS.forEach((beat, i) => {
        const node = beats.current[i];
        if (!node) return;
        const enter =
          beat.from === 0 ? 1 : (progress - beat.from + FADE) / (FADE * 2);
        const leave =
          beat.to === 1 ? 1 : (beat.to - progress + FADE) / (FADE * 2);
        const weight = Math.max(0, Math.min(1, enter, leave));
        // keçidin ortasında iki mətn üst-üstə oxunmasın
        const shown = Math.max(0, weight * 2 - 1);
        node.style.opacity = String(shown);
        node.style.transform = `translate3d(0, ${(1 - shown) * (enter < leave ? 1.5 : -1.5)}rem, 0)`;
      });
      if (fill.current) fill.current.style.transform = `scaleX(${progress})`;
      if (hint.current) {
        hint.current.style.opacity = String(Math.max(0, 1 - progress * 12));
      }
    };

    const trigger = ScrollTrigger.create({
      trigger: track.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => paint(self.progress),
      // səhifə ortadan yenilənəndə də düzgün kadr görünsün
      onRefresh: (self) => paint(self.progress),
    });

    return () => trigger.kill();
  }, []);

  return (
    <section ref={track} className="relative h-[1000vh]" aria-label="Rəqs idmanı">
      <h1 className="sr-only">Azərbaycan Rəqs İdmanı Federasiyası</h1>

      <div className="sticky top-0 h-svh overflow-hidden bg-navy">
        <ScrollFrames
          progress={scrollProgress}
          // üstdən 3.5rem: navi-nin hündürlüyü, video onun altından başlayır
          className="absolute inset-x-0 bottom-0 h-[calc(100%-3.5rem)] w-full"
        />

        {/* scrim: mətn parketin üstündə oxunsun */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-navy via-navy/55 to-transparent" />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 px-6 pb-10 text-white sm:px-10">
          <div className="mx-auto max-w-6xl">
            {/* bütün mərhələlər eyni xanada üst-üstə durur */}
            <div className="grid items-end">
              {BEATS.map((beat, i) => (
                <div
                  key={beat.word}
                  ref={(node) => {
                    beats.current[i] = node;
                  }}
                  className="col-start-1 row-start-1 will-change-transform"
                  style={{ opacity: i === 0 ? 1 : 0 }}
                >
                  <p
                    className="u-wide font-extrabold uppercase leading-[0.9]"
                    style={{ fontSize: "clamp(2.4rem, 7vw, 5.5rem)" }}
                  >
                    {beat.word}
                    <span className="text-red">.</span>
                  </p>
                  <p className="mt-3 max-w-[40ch] text-balance text-base leading-snug text-white/85 sm:text-xl">
                    {beat.line}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex items-center gap-5">
              <span className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/20">
                <span
                  ref={fill}
                  className="absolute inset-0 origin-left bg-red"
                  style={{ transform: "scaleX(0)" }}
                />
              </span>
              <span ref={hint} className="shrink-0 text-sm text-white/75">
                aşağı sürüşdür ↓
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
