"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollProgress } from "@/lib/scroll-progress";

const DancerScene = dynamic(() => import("./dancer-scene"), { ssr: false });

const BEATS = [
  {
    word: "hazırlıq",
    line: "Yarışa qədər aylarla məşq: zalda, güzgünün qarşısında, hər gün.",
  },
  {
    word: "parket",
    line: "Sonra parket. İki dəqiqə, beş hakim və bir çıxış.",
  },
  {
    word: "hakim",
    line: "Rəqs idmanı ölçülən idmandır — texnika, musiqilik, kompozisiya ayrıca qiymətləndirilir.",
  },
  {
    word: "komanda",
    line: "Ən yaxşılar milli komandaya düşür və Azərbaycanı beynəlxalq turnirlərdə təmsil edir.",
  },
];

export default function Hero() {
  const track = useRef<HTMLDivElement>(null);
  const words = useRef<(HTMLSpanElement | null)[]>([]);
  const lines = useRef<(HTMLParagraphElement | null)[]>([]);
  const ticks = useRef<(HTMLSpanElement | null)[]>([]);
  const fill = useRef<HTMLSpanElement>(null);
  const hint = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const paint = (progress: number) => {
      const position = progress * BEATS.length;
      let active = 0;
      let best = -1;

      BEATS.forEach((_, i) => {
        // triangular window per beat, so neighbours cross-fade
        const distance = Math.abs(position - (i + 0.5));
        const weight = Math.max(0, 1 - distance / 0.66);
        if (weight > best) {
          best = weight;
          active = i;
        }
        const word = words.current[i];
        if (word) {
          word.style.opacity = String(weight * 0.16);
          word.style.transform = `translate3d(0, ${(1 - weight) * 2.2}rem, 0) scale(${0.96 + weight * 0.04})`;
        }
        const line = lines.current[i];
        if (line) {
          line.style.opacity = String(weight);
          line.style.transform = `translate3d(0, ${(1 - weight) * 1.1}rem, 0)`;
        }
      });

      ticks.current.forEach((tick, i) => {
        if (!tick) return;
        tick.style.transform = `scaleX(${i === active ? 1 : 0.22})`;
        tick.style.opacity = i === active ? "1" : "0.34";
      });
      if (fill.current) fill.current.style.transform = `scaleY(${progress})`;
      if (counter.current) counter.current.textContent = `${active + 1} / ${BEATS.length}`;
      if (hint.current) {
        hint.current.style.opacity = String(Math.max(0, 1 - progress * 7));
      }
    };

    const trigger = ScrollTrigger.create({
      trigger: track.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        scrollProgress.value = self.progress;
        paint(self.progress);
      },
    });

    paint(0);
    return () => trigger.kill();
  }, []);

  return (
    <section ref={track} className="relative h-[500vh]" aria-label="Rəqs idmanı">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* night street: lamp pool below, tube glow top right */}
        <div className="absolute inset-0 bg-void" />
        <div className="absolute inset-0 bg-[radial-gradient(125%_82%_at_50%_116%,rgba(242,160,61,0.34),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(68%_48%_at_84%_6%,rgba(91,198,220,0.16),transparent_72%)]" />

        {/* display type sits behind the figure and is occluded by it */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-full px-4 text-center">
            {BEATS.map((beat, i) => (
              <span
                key={beat.word}
                ref={(node) => {
                  words.current[i] = node;
                }}
                aria-hidden="true"
                className="u-wide absolute left-0 right-0 top-[44%] -translate-y-1/2 block font-extrabold leading-[0.78] text-bone opacity-0 will-change-transform"
                style={{ fontSize: "clamp(4rem, 13vw, 11rem)" }}
              >
                {beat.word}
              </span>
            ))}
          </div>
        </div>

        <div className="absolute inset-0">
          <DancerScene />
        </div>

        {/* vignette, painted over the render rather than through the composer */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(102%_98%_at_50%_42%,transparent_34%,rgba(4,7,13,0.82))]" />
        {/* scrim so the caption stays readable over the figure's legs */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-void via-void/75 to-transparent" />

        {/* beat copy */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 px-6 pb-10 sm:px-10 sm:pb-14">
          <div className="mx-auto flex max-w-6xl items-end justify-between gap-8">
            <div className="relative h-28 flex-1 sm:h-24">
              {BEATS.map((beat, i) => (
                <p
                  key={beat.word}
                  ref={(node) => {
                    lines.current[i] = node;
                  }}
                  className="absolute bottom-0 left-0 max-w-[34ch] text-balance text-base leading-snug text-bone opacity-0 will-change-transform sm:text-xl"
                >
                  {beat.line}
                </p>
              ))}
            </div>
            <div className="shrink-0 pb-1 text-right text-sm text-muted">
              <div ref={hint} className="hidden sm:block">
                aşağı sürüşdür
              </div>
              <span ref={counter} className="u-num mt-1 block" aria-hidden="true">
                1 / 4
              </span>
            </div>
          </div>
        </div>

        {/* progress rail */}
        <div
          className="pointer-events-none absolute right-5 top-1/2 hidden -translate-y-1/2 flex-col gap-3 md:flex"
          aria-hidden="true"
        >
          <span className="relative h-24 w-px overflow-hidden bg-rule">
            <span
              ref={fill}
              className="absolute inset-0 origin-top bg-amber"
              style={{ transform: "scaleY(0)" }}
            />
          </span>
          <span className="flex flex-col gap-2">
            {BEATS.map((beat, i) => (
              <span key={beat.word} className="block h-px w-6 origin-right">
                <span
                  ref={(node) => {
                    ticks.current[i] = node;
                  }}
                  className="block h-px w-full origin-right bg-amber transition-none"
                />
              </span>
            ))}
          </span>
        </div>

      </div>
    </section>
  );
}
