"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { breakerProgress } from "@/lib/scroll-progress";

const BreakerScene = dynamic(() => import("./breaker-scene"), { ssr: false });

const CRITERIA = [
  { term: "Texnika", detail: "Təmizlik və bədən nəzarəti." },
  { term: "Lüğət", detail: "Hərəkət ehtiyatının genişliyi." },
  { term: "İcra", detail: "Səhvsiz, dayanmadan, ritmdə." },
  { term: "Musiqilik", detail: "Hərəkətin trekə oturması." },
  { term: "Orijinallıq", detail: "Başqasının deyil, öz üslubun." },
];

export default function Breaker() {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const trigger = ScrollTrigger.create({
      trigger: track.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        breakerProgress.value = self.progress;
      },
    });
    return () => trigger.kill();
  }, []);

  return (
    <section
      ref={track}
      id="breaking"
      className="relative scroll-mt-24 border-t border-rule md:h-[240vh]"
    >
      {/* phones read it as an ordinary section: text, then the figure under it.
          From md up it becomes a pinned two-column scene. */}
      <div className="relative md:sticky md:top-0 md:h-screen md:overflow-hidden">
        <div className="absolute inset-0 bg-void" />
        <div className="absolute inset-0 bg-[radial-gradient(78%_68%_at_76%_58%,rgba(91,198,220,0.15),transparent_66%)]" />

        <div className="relative mx-auto flex max-w-6xl items-center px-6 pt-24 sm:px-10 md:h-full md:pt-0">
          <div className="max-w-[46ch] py-8 md:max-w-[31rem] md:py-16">
            <h2
              className="u-wide font-bold leading-[0.95] text-bone"
              style={{ fontSize: "clamp(1.8rem, 3.8vw, 3.2rem)" }}
            >
              Küçədən olimpiadaya
            </h2>
            <p className="mt-5 leading-relaxed text-muted">
              Breaking 1970-ci illərdə Nyu-Yorkun küçələrində yarandı, 2024-cü
              ildə Parisdə ilk dəfə olimpiya proqramına düşdü. Burada parket
              yox, lino var; qalstuq yox, hudi var. Qiymətləndirmə isə eyni
              ciddilikdədir — hakim beş meyar üzrə bal verir, trek isə
              əvvəlcədən açıqlanmır: idmançı DJ-in nə qoyacağını bilmədən
              çıxır.
            </p>

            <dl className="mt-8">
              {CRITERIA.map((item) => (
                <div
                  key={item.term}
                  className="grid grid-cols-[6.5rem_1fr] gap-x-6 border-t border-rule py-2.5 last:border-b"
                >
                  <dt className="text-bone">{item.term}</dt>
                  <dd className="text-sm leading-relaxed text-muted">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="relative h-[56vh] w-full md:absolute md:inset-y-0 md:right-0 md:h-full md:w-[54%]">
          <BreakerScene />
        </div>
      </div>
    </section>
  );
}
