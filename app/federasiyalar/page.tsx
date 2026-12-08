import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Bike,
  CircleDot,
  Dumbbell,
  Goal,
  Search,
  Shield,
  Sparkles,
  Swords,
  Target,
  Timer,
  Volleyball,
  Waves,
  Zap,
} from "@/components/icons";
import { BTN, Crumb, PAGE_TITLE, WRAP } from "@/components/ui";

export const metadata: Metadata = { title: "Federasiyalar" };

/* Üçüncü sütun: rəsmi sayt (3 dekabr 2026-da yoxlanılıb). Saytı olmayan,
   açılmayan və ya hələ hazır olmayanlar boşdur. */
const LIST: [(p: { className?: string }) => React.ReactNode, string, string?][] = [
  [Swords, "Azərbaycan Güləş Federasiyası", "https://awf.az/"],
  [Goal, "Azərbaycan Futbol Federasiyaları Assosiasiyası", "https://www.affa.az/"],
  [Shield, "Azərbaycan Cüdo Federasiyası", "https://judo.az/"],
  [Sparkles, "Azərbaycan Gimnastika Federasiyası", "https://agf.az/az/"],
  [Swords, "Azərbaycan Kikboksinq Federasiyası"],
  [Waves, "Azərbaycan Su İdmanı Növləri Federasiyası", "https://azwatersports.az/"],
  [Activity, "Azərbaycan Milli Paralimpiya Komitəsi", "https://paralympic.az/"],
  [CircleDot, "Azərbaycan Basketbol Federasiyası", "https://aze.basketball/"],
  [Swords, "Azərbaycan Taekvondo Federasiyası"],
  [Sparkles, "Azərbaycan Rəqs İdmanı Federasiyası", "https://www.instagram.com/azedancesport/"],
  [Swords, "Azərbaycan MMA və Qrapplinq Federasiyası"],
  [Timer, "Azərbaycan Avtomobil Federasiyası", "https://faa.az/"],
  [Bike, "Azərbaycan Velosiped İdmanı Federasiyası", "https://azvif.az/"],
  [Swords, "Azərbaycan Boks Federasiyası", "https://abf.az/"],
  [Volleyball, "Azərbaycan Voleybol Federasiyası", "https://avf.az/"],
  [Zap, "Azərbaycan Elektron İdman Növləri Federasiyası"],
  [Swords, "Azərbaycan Kapoeyra Federasiyası", "https://capoeira.az/"],
  [Goal, "Azərbaycan Minifutbol Federasiyası", "https://minifootball.az/"],
  [CircleDot, "Azərbaycan Stolüstü Tennis Federasiyası", "https://astf.az/"],
  [Target, "Azərbaycan Badminton Federasiyası", "https://badmintonazerbaijan.com/az/site/index"],
  [Timer, "Azərbaycan Atletika Federasiyası", "https://athletics.az/"],
  [Dumbbell, "Azərbaycan Ağırlıqqaldırma Federasiyası", "https://www.aaaf.az/"],
  [Shield, "Azərbaycan Şahmat Federasiyası", "https://asf.org.az/az"],
  [Swords, "Azərbaycan Karate Federasiyası", "https://azkf.az/"],
  [Activity, "Azərbaycan Atçılıq Federasiyası", "https://araf.az/az"],
  [Activity, "Azərbaycan Alpinizm Federasiyası"],
  [Swords, "Azərbaycan Qılıncoynatma Federasiyası", "https://fencing.az/az/"],
  [Waves, "Azərbaycan Üzgüçülük Federasiyası", "https://asf.az/"],
  [Activity, "Azərbaycan Triatlon Federasiyası", "https://triathlon.az/"],
  [Volleyball, "Azərbaycan Həndbol Federasiyası"],
  [Activity, "Azərbaycan Respublikası Xüsusi Olimpiya Komitəsi", "https://specialolympics.az/"],
  [Activity, "Azərbaycan Deflimpiya Komitəsi", "https://deflimpiya.az/"],
  [Swords, "Azərbaycan Savat Federasiyası"],
  [Target, "Azərbaycan Atıcılıq Federasiyası", "https://aze-shooting.az/"],
  [CircleDot, "Azərbaycan Bilyard Federasiyası", "https://abif.az/"],
  [Shield, "Azərbaycan Milli İdman Növləri Assosiasiyası", "https://amina-azif.az/"],
  [Shield, "Azərbaycan Reqbi Federasiyası", "https://az.rugby.az/"],
  [Sparkles, "Azərbaycan Qış İdman Növləri Federasiyası", "https://www.wintersports.az/"],
  [Swords, "Azərbaycan Çin Döyüş Növləri Assosiasiyası", "https://acdna.az/"],
  [Target, "Azərbaycan Kamandan Oxatma Federasiyası", "https://archery.az/"],
  [Swords, "Yapon Döyüş Növləri və Mədəniyyəti Assosiasiyası", "https://jmaca.az/az"],
  [CircleDot, "Azərbaycan Tennis və Padel Federasiyası", "https://aztf.az/"],
  [Goal, "Azərbaycan Qolf Federasiyası"],
  [Dumbbell, "Azərbaycan Bodibildinq və Fitnes Federasiyası"],
  [Swords, "Azərbaycan Sambo Federasiyası", "https://sambo.az/"],
];

const FILTERS = ["Hamısı", "Olimpiya", "Komanda", "Döyüş", "Su idmanı", "Estetik"];

export default function Page() {
  return (
    <>
      <section className="bg-paper">
        <div className={`${WRAP} flex flex-col gap-10 pb-14 pt-14 lg:flex-row lg:items-end lg:gap-16 lg:pt-[72px]`}>
          <div className="flex flex-1 flex-col gap-[22px]">
            <Crumb>FEDERASİYALAR</Crumb>
            <h1 className={PAGE_TITLE}>Bütün federasiyalar</h1>
            <p className="max-w-[560px] leading-relaxed text-[#5e5e68]">
              {LIST.length} federasiya, komitə və assosiasiya. İdman
              təşkilatlarının tam siyahısı.
            </p>
          </div>
          <p className="flex flex-col gap-1">
            <span className="font-display text-[32px] font-bold">{LIST.length}</span>
            <span className="text-[11px] font-medium text-[#8a8a94]">Təşkilat</span>
          </p>
        </div>
      </section>

      <div className="border-y border-[#e2e2e6] bg-white">
        <div className={`${WRAP} flex flex-col gap-4 py-5 lg:flex-row lg:items-center lg:gap-5`}>
          <label className="flex items-center gap-2.5 rounded-[10px] bg-[#f2f2f4] px-4 py-3 text-[#8a8a94] lg:w-[300px]">
            <Search className="size-4" />
            <input
              type="search"
              aria-label="Federasiya axtar"
              placeholder="Federasiya axtar…"
              className="min-w-0 flex-1 bg-transparent text-[13.5px] text-ink outline-none placeholder:text-[#8a8a94]"
            />
          </label>
          <div className="flex flex-wrap gap-2 text-[12.5px] font-semibold">
            {FILTERS.map((filter, i) => (
              <span
                key={filter}
                className={`rounded-full border px-4 py-2 ${i === 0 ? "border-ink bg-ink text-white" : "border-[#d8d8de] text-[#4b4b55]"}`}
              >
                {filter}
              </span>
            ))}
          </div>
        </div>
      </div>

      <section className="bg-white">
        <ul className={`${WRAP} grid gap-5 pb-[88px] pt-12 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4`}>
          {LIST.map(([Icon, name, href]) => {
            const body = (
              <>
                <span className="flex items-start justify-between">
                  <span className="flex size-[42px] items-center justify-center rounded-[10px] bg-[#eff7d4]">
                    <Icon className="size-5" />
                  </span>
                  {href && (
                    <ArrowUpRight className="size-[18px] text-[#9c9ca6]" />
                  )}
                </span>
                <h2 className="mt-auto text-[17px] font-bold leading-snug">{name}</h2>
              </>
            );
            const card =
              "flex h-full min-h-[160px] flex-col gap-3.5 rounded-[14px] border border-[#e2e2e6] bg-paper p-6";
            return (
              <li key={name}>
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${card} transition-colors hover:border-ink`}
                  >
                    {body}
                    <span className="sr-only">(rəsmi sayt, yeni tabda)</span>
                  </a>
                ) : (
                  <div className={card}>{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section className="bg-ink text-white">
        <div className={`${WRAP} flex flex-col gap-8 py-14 md:flex-row md:items-center md:justify-between md:gap-12`}>
          <div className="flex flex-col gap-3.5">
            <h2 className="font-display text-[clamp(1.6rem,2.8vw,2.125rem)] font-bold">
              Federasiyanız siyahıda yoxdur?
            </h2>
            <p className="text-sm text-[#9a9aa4]">
              Nizamnamə və idarə heyəti protokolu ilə müraciət edin — tanınma 14
              gün içində.
            </p>
          </div>
          <Link href="/qeydiyyat" className={`${BTN} bg-lime text-ink hover:bg-white md:self-auto`}>
            Müraciət et
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
