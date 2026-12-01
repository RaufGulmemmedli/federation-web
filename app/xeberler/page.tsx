import type { Metadata } from "next";
import { ArrowUpRight } from "@/components/icons";
import { Crumb, H2, PAGE_TITLE, WRAP, photo } from "@/components/ui";

export const metadata: Metadata = { title: "Xəbərlər və elanlar" };

const CATEGORIES = ["Hamısı", "Federasiyalar", "Turnirlər", "Rəsmi", "Mətbuat"];

const LATEST = [
  ["CÜDO", "06 yanvar 2026", "U-18 millisi Avropa kubokunda 3 medal qazandı", "1603297430212-df0dcb57d571"],
  ["ÜZGÜÇÜLÜK", "03 yanvar 2026", "Su idmanı sarayında yeni 50 metrlik hovuz istifadəyə verildi", "1776763255370-544f0a293bc7"],
];

const NOTICES = [
  ["12.01.2026", "2026 hakim lisenziyaları üçün onlayn imtahan qrafiki", "Lisenziya"],
  ["09.01.2026", "Klub qeydiyyatı üçün yeni sənəd tələbləri qüvvəyə mindi", "Qeydiyyat"],
  ["28.12.2025", "Apellyasiya komissiyasının tərkibi yeniləndi", "İdarəetmə"],
  ["21.12.2025", "2025 sezonunun yekun reytinq cədvəlləri dərc edildi", "Nəticələr"],
];

function Meta({ tag, date }: { tag: string; date: string }) {
  return (
    <p className="flex items-center gap-2.5">
      <span className="text-[10.5px] font-bold tracking-[0.13em]">{tag}</span>
      <span className="size-[3px] bg-[#b5b5bc]" />
      <span className="text-[11.5px] text-[#8a8a94]">{date}</span>
    </p>
  );
}

export default function Page() {
  return (
    <div className="bg-white">
      <section className={`${WRAP} flex flex-col gap-8 pb-10 pt-14 lg:flex-row lg:items-end lg:gap-16 lg:pt-[72px]`}>
        <div className="flex flex-1 flex-col gap-[18px]">
          <Crumb>XƏBƏRLƏR</Crumb>
          <h1 className={PAGE_TITLE}>Xəbərlər və elanlar</h1>
          <p className="max-w-[560px] leading-relaxed text-[#5e5e68]">
            Federasiyaların rəsmi bəyanatları, turnir nəticələri və
            konfederasiya elanları.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-[12.5px] font-semibold">
          {CATEGORIES.map((category, i) => (
            <span
              key={category}
              className={`rounded-full px-4 py-2 ${i === 0 ? "bg-ink text-white" : "text-[#4b4b55]"}`}
            >
              {category}
            </span>
          ))}
        </div>
      </section>

      <section className={WRAP}>
        <article className="grid overflow-hidden rounded-[18px] bg-paper lg:grid-cols-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photo("1700914300017-0b90e4fa8773", 1200)}
            alt=""
            className="h-64 w-full object-cover lg:h-full lg:min-h-[420px]"
          />
          <div className="flex flex-col justify-center gap-[18px] p-6 lg:px-11 lg:py-10">
            <Meta tag="RƏSMİ" date="15 yanvar 2026" />
            <h2 className={`${H2} text-[clamp(1.6rem,2.7vw,2.125rem)] leading-tight`}>
              2026 sezonu üçün təqvim təsdiqləndi: 214 turnir, 12 idman növü
            </h2>
            <p className="text-[14.5px] leading-relaxed text-[#5e5e68]">
              Konfederasiya idarə heyəti federasiyaların təqdim etdiyi təqvimi
              yekdilliklə təsdiqlədi. Tarix toqquşmaları aradan qaldırıldı, milli
              komanda hazırlıq düşərgələri ayrı həftələrə köçürüldü.
            </p>
            <div className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2.5 text-[12.5px] font-semibold text-[#4b4b55]">
                <span className="size-8 shrink-0 rounded-full bg-ink" />
                Konfederasiya mətbuat xidməti
              </span>
              <span className="flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[12.5px] font-bold text-white">
                Oxu
                <ArrowUpRight className="size-3.5" />
              </span>
            </div>
          </div>
        </article>
      </section>

      <section className={`${WRAP} flex flex-col gap-7 pt-16`}>
        <div className="flex items-end justify-between gap-4">
          <h2 className={`${H2} text-[28px]`}>Son xəbərlər</h2>
          <span className="text-[12.5px] text-[#8a8a94]">264 material</span>
        </div>
        <div className="grid gap-8 md:grid-cols-2 md:gap-6">
          {LATEST.map(([tag, date, title, id]) => (
            <article key={title} className="flex flex-col gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo(id, 1000)} alt="" loading="lazy" className="h-[250px] w-full rounded-[14px] object-cover" />
              <Meta tag={tag} date={date} />
              <h3 className="text-[22px] font-semibold leading-snug">{title}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className={`${WRAP} pb-[88px] pt-16`}>
        <div className="flex items-end justify-between gap-4 border-b border-[#cfcfd5] pb-[18px]">
          <h2 className={`${H2} text-[28px]`}>Rəsmi elanlar</h2>
          <span className="text-[12.5px] font-semibold">Bütün elanlar</span>
        </div>
        <ul>
          {NOTICES.map(([date, title, tag]) => (
            <li
              key={title}
              className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 border-b border-[#e8e8ec] py-[22px] md:grid-cols-[6rem_1fr_auto_auto]"
            >
              <span className="text-[12.5px] text-[#8a8a94] max-md:col-span-2">{date}</span>
              <h3 className="text-[17px] font-semibold">{title}</h3>
              <span className="rounded-md bg-[#efeff2] px-3 py-1.5 text-[11.5px] font-semibold text-[#4b4b55] max-md:hidden">
                {tag}
              </span>
              <ArrowUpRight className="size-4 text-[#9c9ca6]" />
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-ink text-white">
        <div className={`${WRAP} flex flex-col gap-8 py-16 lg:flex-row lg:items-center lg:justify-between lg:gap-14`}>
          <div className="flex flex-col gap-3">
            <h2 className="font-display text-[clamp(1.6rem,2.7vw,2rem)] font-bold">
              Həftəlik idman icmalı
            </h2>
            <p className="text-sm text-[#9a9aa4]">
              Hər cümə axşamı: nəticələr, təqvim dəyişiklikləri və seçim
              elanları.
            </p>
          </div>
          {/* TODO: abunə üçün backend hələ yoxdur */}
          <div className="flex h-14 w-full max-w-[460px] items-center gap-2 rounded-full border border-line-dark bg-[#15151b] py-1.5 pl-[22px] pr-1.5">
            <input
              type="email"
              aria-label="E-poçt ünvanı"
              placeholder="E-poçt ünvanı"
              className="min-w-0 flex-1 bg-transparent text-[13.5px] outline-none placeholder:text-[#6e6e78]"
            />
            <button type="button" className="h-full rounded-full bg-lime px-[22px] text-[12.5px] font-bold text-ink">
              Abunə ol
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
