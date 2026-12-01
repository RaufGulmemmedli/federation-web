"use client";

/* Hero: açılışda dizayndakı iki sütunlu görünüş. Scroll edəndə sağdakı kart
   bütün ekrana açılır, sonra video kadrları scroll ilə irəli-geri sürüşür. */

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollProgress } from "@/lib/scroll-progress";
import { STATS } from "@/lib/stats";
import { ArrowUpRight } from "./icons";
import ScrollFrames, { frameRect } from "./scroll-frames";

/** Ümumi scroll-un bu hissəsində kart bütün ekrana açılır. */
const OPEN_FROM = 0.01;
const OPEN_TO = 0.11;
/** Video bu nöqtədən oynamağa başlayır. */
const PLAY_FROM = 0.08;

/* `from`/`to` — video zaman xəttinin (0→1) hissələri. */
const BEATS = [
  {
    word: "Hazırlıq",
    line: "Hər nəticə məşqdən başlayır: zalda, hər gün.",
    from: 0,
    to: 0.08,
  },
  {
    word: "Parket",
    line: "Parket, tatami, ring: hər idman növünün öz səhnəsi var.",
    from: 0.08,
    to: 0.18,
  },
  {
    word: "Güc",
    line: "Texnika və bədən nəzarəti. Protokol hər balı açıq göstərir.",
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
    line: "Ən yaxşılar milli komandaya düşür və ölkəni təmsil edir.",
    from: 0.78,
    to: 1,
  },
];

const FADE = 0.035;

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export default function Hero() {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const zoom = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const captions = useRef<HTMLDivElement>(null);
  const beats = useRef<(HTMLDivElement | null)[]>([]);
  const fill = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    let progress = 0;

    const paint = () => {
      const box = stage.current?.getBoundingClientRect();
      const hole = slot.current?.getBoundingClientRect();
      if (!box || !hole || !media.current || !zoom.current) return;

      // 1) kart → tam ekran
      const raw = clamp((progress - OPEN_FROM) / (OPEN_TO - OPEN_FROM));
      const open = raw * raw * (3 - 2 * raw);
      const rest = 1 - open;

      const x = hole.left - box.left;
      const y = hole.top - box.top;
      media.current.style.clipPath = `inset(${y * rest}px ${(box.width - x - hole.width) * rest}px ${(box.height - y - hole.height) * rest}px ${x * rest}px round ${18 * rest}px)`;

      // kart vəziyyətində video kartı tam örtsün və mərkəzinə otursun
      const video = frameRect(box.width, box.height);
      // geniş ekranda kadrın bir hissəsi canvas-dan kənarda qalır —
      // yalnız çəkilən hissəni hesaba al
      const left = Math.max(0, video.x);
      const top = Math.max(0, video.y);
      const width = Math.min(box.width, video.x + video.width) - left;
      const height = Math.min(box.height, video.y + video.height) - top;
      const scale = Math.max(hole.width / width, hole.height / height);
      const tx = x + hole.width / 2 - scale * (left + width / 2);
      const ty = y + hole.height / 2 - scale * (top + height / 2);
      zoom.current.style.transform = `translate3d(${tx * rest}px, ${ty * rest}px, 0) scale(${lerp(scale, 1, open)})`;

      const gone = clamp(open * 2.2);
      for (const node of [copy.current, card.current]) {
        if (!node) continue;
        node.style.opacity = String(1 - gone);
        node.style.visibility = gone === 1 ? "hidden" : "visible";
      }
      if (copy.current) {
        copy.current.style.transform = `translate3d(0, ${-gone * 3}rem, 0)`;
      }
      if (captions.current) {
        captions.current.style.opacity = String(clamp(open * 2 - 1));
      }

      // 2) videonun öz zaman xətti
      const time = clamp((progress - PLAY_FROM) / (1 - PLAY_FROM));
      scrollProgress.value = time;
      BEATS.forEach((beat, i) => {
        const node = beats.current[i];
        if (!node) return;
        const enter =
          beat.from === 0 ? 1 : (time - beat.from + FADE) / (FADE * 2);
        const leave = beat.to === 1 ? 1 : (beat.to - time + FADE) / (FADE * 2);
        // keçidin ortasında iki mətn üst-üstə oxunmasın
        const shown = clamp(clamp(Math.min(enter, leave)) * 2 - 1);
        node.style.opacity = String(shown);
        node.style.transform = `translate3d(0, ${(1 - shown) * (enter < leave ? 1.5 : -1.5)}rem, 0)`;
      });
      if (fill.current) fill.current.style.transform = `scaleX(${time})`;
    };

    const trigger = ScrollTrigger.create({
      trigger: track.current,
      // səhnə navi-nin altında yapışır
      start: () => `top ${stage.current ? parseFloat(getComputedStyle(stage.current).top) || 0 : 0}px`,
      end: "bottom bottom",
      onUpdate: (self) => {
        progress = self.progress;
        paint();
      },
      onRefresh: (self) => {
        progress = self.progress;
        paint();
      },
    });

    const observer = new ResizeObserver(paint);
    if (stage.current) observer.observe(stage.current);
    if (slot.current) observer.observe(slot.current);

    return () => {
      observer.disconnect();
      trigger.kill();
    };
  }, []);

  return (
    <section
      ref={track}
      className="relative h-[950vh] bg-ink text-white"
      aria-label="Giriş"
    >
      <div
        ref={stage}
        className="sticky top-[104px] h-[calc(100svh-104px)] md:top-16 md:h-[calc(100svh-4rem)] overflow-hidden lg:top-[88px] lg:h-[calc(100svh-88px)]"
      >
        <div ref={media} className="hero-media absolute inset-0">
          <div ref={zoom} className="absolute inset-0 origin-top-left">
            <ScrollFrames
              progress={scrollProgress}
              className="absolute inset-0 h-full w-full"
            />
          </div>
        </div>

        {/* açılış görünüşü */}
        <div className="absolute inset-0 flex flex-col gap-5 px-5 py-6 sm:px-8 lg:grid lg:grid-cols-2 lg:items-center lg:gap-12 lg:px-12 lg:py-8">
          <div ref={copy} className="flex flex-col gap-4 lg:gap-7">
            <p className="flex items-center gap-2.5 text-[11.5px] font-semibold tracking-[0.16em] text-[#c8c8ce]">
              <span className="size-[7px] rounded-full bg-lime" />
              48 FEDERASİYA · BİR PLATFORMA
            </p>

            <h1 className="font-display text-[clamp(2.5rem,min(6.7vw,12.5svh),6rem)] font-extrabold leading-[0.95] tracking-[-0.035em]">
              {["Bir ölkə.", "Bütün idman", "növləri."].map((row, i) => (
                <span key={row} className="block overflow-hidden pb-[0.06em]">
                  <span
                    className="hero-line block"
                    style={{ animationDelay: `${i * 80}ms` }}
                  >
                    {row}
                  </span>
                </span>
              ))}
            </h1>

            <p className="max-w-[560px] text-sm leading-[1.55] text-[#9a9aa4] lg:text-[17px]">
              48 idman federasiyasını bir platformada birləşdirən rəsmi portal:
              təqvim, lisenziya, nəticələr və klub qeydiyyatı — hamısı bir
              yerdə.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/federasiyalar"
                className="flex items-center gap-2.5 rounded-full bg-lime px-4 py-3.5 text-[13px] sm:px-6 sm:text-sm font-bold text-ink transition-colors hover:bg-white lg:px-7 lg:py-4"
              >
                Federasiyaları kəşf et
                <ArrowUpRight className="size-4" />
              </Link>
              <Link
                href="/teqvim"
                className="rounded-full border border-[#3a3a44] px-4 py-3.5 text-[13px] sm:px-6 sm:text-sm font-semibold transition-colors hover:border-white lg:py-4"
              >
                2026 təqvimi
              </Link>
            </div>

            <dl className="hidden gap-11 lg:flex [@media(max-height:720px)]:lg:hidden">
              {STATS.map(([value, label]) => (
                <div key={label} className="flex flex-col-reverse gap-1">
                  <dt className="text-[11px] font-medium tracking-[0.07em] text-[#7e7e88]">
                    {label}
                  </dt>
                  <dd className="font-display text-3xl font-bold tracking-tight">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* videonun açılışda tutduğu kart */}
          <div
            ref={slot}
            className="relative min-h-40 w-full flex-1 lg:h-full lg:flex-none"
          >
            <div
              ref={card}
              className="absolute bottom-2.5 left-2.5 flex flex-col gap-0.5 rounded-[14px] bg-lime px-3.5 py-2.5 lg:w-[300px] text-ink lg:bottom-5 lg:left-5 lg:gap-2.5 lg:p-5"
            >
              <span className="text-[10px] font-bold tracking-[0.14em] text-[#4a5a0e]">
                NÖVBƏTİ TURNİR
              </span>
              <span className="font-display text-sm font-bold leading-tight lg:text-base">
                Qış Kuboku — Atletika
              </span>
              <span className="text-[11px] font-medium text-[#4a5a0e] lg:text-xs">
                14 fevral · Bakı OİK
              </span>
            </div>
          </div>
        </div>

        {/* tam ekran video mətnləri */}
        <div
          ref={captions}
          className="pointer-events-none absolute inset-0 opacity-0"
        >
          <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-ink via-ink/55 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 px-5 pb-10 sm:px-8 lg:px-12">
            <div className="grid items-end">
              {BEATS.map((beat, i) => (
                <div
                  key={beat.word}
                  ref={(node) => {
                    beats.current[i] = node;
                  }}
                  className="col-start-1 row-start-1 will-change-transform"
                >
                  <p className="font-display text-[clamp(2.6rem,7vw,6rem)] font-extrabold uppercase leading-[0.93] tracking-[-0.035em]">
                    {beat.word}
                    <span className="text-lime">.</span>
                  </p>
                  <p className="mt-3 max-w-[40ch] text-balance text-base leading-snug text-white/85 sm:text-lg">
                    {beat.line}
                  </p>
                </div>
              ))}
            </div>
            <span className="relative mt-7 block h-1 overflow-hidden rounded-full bg-white/20">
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
