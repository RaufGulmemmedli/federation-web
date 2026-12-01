import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bike,
  ChevronDown,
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
} from "@/components/icons";
import { BTN, Crumb, PAGE_TITLE, WRAP } from "@/components/ui";

export const metadata: Metadata = { title: "Federasiyalar" };

const LIST = [
  [Timer, "Atletika", "Yüngül atletika", "24", "310", "/federasiyalar/atletika"],
  [Waves, "Üzgüçülük", "Su idmanı", "19", "286"],
  [CircleDot, "Basketbol", "Komanda idmanı", "32", "520"],
  [Swords, "Boks", "Döyüş idmanı", "14", "142"],
  [Sparkles, "Gimnastika", "Estetik idman", "11", "198"],
  [Bike, "Velosiped", "Velosiped idmanı", "16", "174"],
  [Shield, "Cüdo", "Döyüş idmanı", "27", "365"],
  [Goal, "Futbol", "Komanda idmanı", "48", "1 120"],
  [Target, "Tennis", "Raket idmanı", "12", "96"],
  [Volleyball, "Voleybol", "Komanda idmanı", "21", "402"],
  [Swords, "Qılıncoynatma", "Döyüş idmanı", "8", "74"],
  [Dumbbell, "Ağır atletika", "Güc idmanı", "9", "88"],
] as const;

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
              48 rəsmi federasiya, 12 idman növü. Hər kart federasiyanın
              profilinə, təqviminə və klub reyestrinə aparır.
            </p>
          </div>
          <dl className="flex gap-7">
            {[
              ["48", "Federasiya"],
              ["12", "İdman növü"],
              ["1 240", "Klub"],
            ].map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse gap-1">
                <dt className="text-[11px] font-medium text-[#8a8a94]">{label}</dt>
                <dd className="font-display text-[32px] font-bold">{value}</dd>
              </div>
            ))}
          </dl>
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
          <span className="flex items-center gap-2 text-[12.5px] font-semibold lg:ml-auto">
            Ad (A–Z)
            <ChevronDown className="size-4" />
          </span>
        </div>
      </div>

      <section className="bg-white">
        <ul className={`${WRAP} grid gap-5 pb-[88px] pt-12 sm:grid-cols-2 lg:grid-cols-3`}>
          {LIST.map(([Icon, name, kind, clubs, athletes, ...rest]) => {
            const href = rest[0];
            const body = (
              <>
                <span className="flex items-start justify-between">
                  <span className="flex size-[42px] items-center justify-center rounded-[10px] bg-[#eff7d4]">
                    <Icon className="size-5" />
                  </span>
                  <ArrowUpRight className="size-[18px] text-[#9c9ca6]" />
                </span>
                <h2 className="text-[19px] font-bold">{name} Federasiyası</h2>
                <span className="text-[12.5px] text-[#7c7c86]">{kind}</span>
                <span className="mt-auto flex items-center gap-2.5 text-xs font-semibold text-[#4b4b55]">
                  {clubs} klub
                  <span className="size-[3px] bg-[#bebec6]" />
                  {athletes} idmançı
                </span>
              </>
            );
            const card =
              "flex h-full min-h-[240px] flex-col gap-3.5 rounded-[14px] border border-[#e2e2e6] bg-paper p-6";
            return (
              <li key={name}>
                {href ? (
                  <Link href={href} className={`${card} transition-colors hover:border-ink`}>
                    {body}
                  </Link>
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
