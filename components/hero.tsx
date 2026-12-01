"use client";

/* Hero: açılışda tam ekran banner durur. Scroll başlayan kimi banner itir,
   arxadakı video kadrları irəliləyir və scroll bitəndə video sona çatır.
   Yuxarı qayıdanda hər şey tərsinə gedir. */

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FRAME_COUNT } from "@/lib/frames";
import { scrollProgress } from "@/lib/scroll-progress";
import { ArrowRight, Search } from "./icons";
import ScrollFrames from "./scroll-frames";

/** Ümumi scroll-un bu hissəsində banner itir (video artıq oynayır). */
const INTRO_END = 0.05;
/** Video bu nöqtədə sona çatır; qalan scroll son kadrı göstərir. */
const PLAY_TO = 0.97;

/* `frame` — həmin idman növünün videoda başladığı kadr. */
const BEATS = [
  {
    frame: 0,
    word: "Atletika",
    line: "Sürət, dözüm və iradə: hər qələbə ilk addımdan başlayır.",
  },
  {
    frame: 48,
    word: "İdman rəqsi",
    line: "Ritm, zərafət və tərəfdaşlıq: iki nəfər, bir hərəkət.",
  },
  {
    frame: 112,
    word: "Üzgüçülük",
    line: "Hər qulac saniyənin yüzdə biri uğrunda mübarizədir.",
  },
  {
    frame: 164,
    word: "Tennis",
    line: "Dəqiq zərbə, soyuq baş və sonuncu xala qədər mübarizə.",
  },
  {
    frame: 198,
    word: "Basketbol",
    line: "Komanda oyunu: bir ötürmə hər şeyi dəyişir.",
  },
  {
    frame: 256,
    word: "Boks",
    line: "Reaksiya, güc və intizam: ringə çıxmaq zalda hazırlanır.",
  },
  {
    frame: 298,
    word: "Güləş",
    line: "Milli idman ənənəmiz: güc texnika ilə birləşəndə qazanır.",
  },
  {
    frame: 330,
    word: "Cüdo",
    line: "Hörmət, balans və dəqiq fənd: tatamidə hər an həlledicidir.",
  },
];

const FADE = 0.018;

const clamp = (v: number) => Math.max(0, Math.min(1, v));

export default function Hero() {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const captions = useRef<HTMLDivElement>(null);
  const beats = useRef<(HTMLDivElement | null)[]>([]);
  const fill = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const paint = (progress: number) => {
      // 1) banner itir
      const raw = clamp(progress / INTRO_END);
      const gone = raw * raw * (3 - 2 * raw);

      if (intro.current) {
        intro.current.style.opacity = String(1 - gone);
        intro.current.style.transform = `scale(${1 + gone * 0.06})`;
        intro.current.style.visibility = gone === 1 ? "hidden" : "visible";
      }
      if (captions.current) {
        captions.current.style.opacity = String(clamp(gone * 2 - 1));
      }

      // 2) videonun öz zaman xətti
      const time = clamp(progress / PLAY_TO);
      scrollProgress.value = time;
      BEATS.forEach((beat, i) => {
        const node = beats.current[i];
        if (!node) return;
        const from = beat.frame / FRAME_COUNT;
        const next = BEATS[i + 1];
        const to = next ? next.frame / FRAME_COUNT : 1;
        const enter = i === 0 ? 1 : (time - from + FADE) / (FADE * 2);
        const leave = next ? (to - time + FADE) / (FADE * 2) : 1;
        // keçidin ortasında iki mətn üst-üstə oxunmasın
        const shown = clamp(clamp(Math.min(enter, leave)) * 2 - 1);
        node.style.opacity = String(shown);
        node.style.transform = `translate3d(${(1 - shown) * (enter < leave ? -2 : 2)}rem, 0, 0)`;
      });
      if (fill.current) fill.current.style.transform = `scaleX(${time})`;
    };

    const trigger = ScrollTrigger.create({
      trigger: track.current,
      // səhnə navi-nin altında yapışır
      start: () =>
        `top ${stage.current ? parseFloat(getComputedStyle(stage.current).top) || 0 : 0}px`,
      end: "bottom bottom",
      onUpdate: (self) => paint(self.progress),
      onRefresh: (self) => paint(self.progress),
    });
    paint(trigger.progress);

    return () => trigger.kill();
  }, []);

  return (
    <section
      ref={track}
      className="relative h-[900vh] bg-ink text-white"
      aria-label="Giriş"
    >
      <div
        ref={stage}
        className="sticky top-[104px] h-[calc(100svh-104px)] overflow-hidden md:top-16 md:h-[calc(100svh-4rem)] lg:top-[88px] lg:h-[calc(100svh-88px)]"
      >
        {/* fon: video kadrları */}
        <div className="hero-media absolute inset-0">
          <ScrollFrames
            progress={scrollProgress}
            className="absolute inset-0 h-full w-full"
          />
        </div>

        {/* banner: enli ekranda yazı şəklin özündədir, telefonda şəklin sağ
            tərəfi göstərilir və yazı altında ayrıca verilir */}
        <div
          ref={intro}
          className="absolute inset-0 overflow-hidden bg-ink lg:[container-type:size]"
        >
          <div className="flex h-full flex-col justify-center lg:absolute lg:left-[calc((100cqw-max(100cqw,min(187.9cqh,108cqw)))*0.15)] lg:top-[calc((100cqh-max(100cqw,min(187.9cqh,108cqw))/1.879)*0.3)] lg:block lg:aspect-[1719/915] lg:h-auto lg:w-[max(100cqw,min(187.9cqh,108cqw))]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/home/hero-banner.webp"
              alt="Azərbaycan bayrağı fonunda gimnast, cüdoçu, boksçu, üzgüçü və qılıncoynadan"
              width={1719}
              height={915}
              fetchPriority="high"
              className="aspect-[1.04] max-h-[58%] w-full object-cover object-right lg:absolute lg:inset-0 lg:aspect-auto lg:h-full lg:max-h-none"
            />

            <div className="flex flex-col gap-3 px-5 pt-4 sm:px-8 lg:absolute lg:left-[4.8%] lg:top-[71%] lg:w-[31%] lg:p-0">
              <h1 className="font-display text-[clamp(1.6rem,6.4vw,3rem)] font-black uppercase italic leading-[1.05] [font-stretch:80%] lg:sr-only">
                Azərbaycanın bütün federasiyaları{" "}
                <span className="block text-lime">bir ünvanda!</span>
              </h1>
              <p className="text-sm leading-snug sm:text-base lg:sr-only">
                İdman gücümüz, federasiyalar birliyimizdir!
              </p>

              <form
                action="/federasiyalar"
                role="search"
                className="flex h-14 w-full max-w-[520px] items-center gap-3 rounded-full bg-white py-1.5 pl-5 pr-1.5 text-ink"
              >
                <Search className="size-5 shrink-0" />
                <input
                  type="search"
                  name="q"
                  aria-label="Federasiya və ya idman növü axtar"
                  placeholder="Federasiya və ya idman növü axtarın…"
                  className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-gray"
                />
                <button
                  type="submit"
                  aria-label="Axtar"
                  className="flex aspect-square h-full items-center justify-center rounded-full bg-lime"
                >
                  <ArrowRight className="size-5" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* idman növünə uyğun yazılar */}
        <div
          ref={captions}
          className="pointer-events-none absolute inset-0 opacity-0"
        >
          <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 px-5 pb-8 sm:px-8 lg:px-12 lg:pb-10">
            <div className="grid items-end">
              {BEATS.map((beat, i) => (
                <div
                  key={beat.word}
                  ref={(node) => {
                    beats.current[i] = node;
                  }}
                  className="col-start-1 row-start-1 will-change-transform"
                >
                  <p className="font-display text-[clamp(2.4rem,5.5vw,5.5rem)] font-black uppercase italic leading-[1.02] [font-stretch:80%]">
                    {beat.word}
                    <span className="text-lime">.</span>
                  </p>
                  <p className="mt-2 max-w-[34ch] text-balance text-base leading-snug text-white/85 sm:text-lg">
                    {beat.line}
                  </p>
                </div>
              ))}
            </div>
            <span className="relative mt-6 block h-1 overflow-hidden rounded-full bg-white/20">
              <span
                ref={fill}
                className="absolute inset-0 origin-left bg-lime"
                style={{ transform: "scaleX(0)" }}
              />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
