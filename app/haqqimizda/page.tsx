import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { BTN, Crumb, H2, HEAD, Label, WRAP } from "@/components/ui";

export const metadata: Metadata = { title: "Haqqımızda" };

const STATS = [
  ["48", "Federasiya"],
  ["1 240", "Klub"],
  ["6 240", "Lisenziyalı idmançı"],
  ["214", "Turnir / il"],
];

const MISSION = [
  ["Təşkilatlanma", "Federasiyaların hüquqi tanınması, nizamnamə uyğunluğu və idarə heyətlərinin şəffaflığı."],
  ["İdmançı hüququ", "Lisenziya, keçid, apellyasiya və tibbi nəzarət proseslərinin bərabər tətbiqi."],
  ["Beynəlxalq təmsil", "Milli komandaların beynəlxalq federasiyalarda təmsili və vahid sənədləşmə."],
];

const HISTORY = [
  ["2016", "9 federasiya ilə təsis", "Konfederasiya Bakıda ilk ümumi yığıncağını keçirdi və nizamnamə qəbul edildi."],
  ["2018", "Vahid lisenziya reyestri", "İdmançı, hakim və klub lisenziyaları bir mərkəzi bazada birləşdirildi."],
  ["2020", "Onlayn nəticə protokolu", "Yarış protokolları yarış bitdikdən 2 saat sonra açıq şəkildə dərc olunmağa başladı."],
  ["2023", "Beynəlxalq tanınma", "Avropa idman federasiyaları assosiasiyası ilə əməkdaşlıq memorandumu imzalandı."],
  ["2026", "48 federasiya, 214 turnir", "Platforma tam rəqəmsallaşdı: qeydiyyat, təqvim və reytinq bir axında."],
];

const STRUCTURE = [
  ["Ümumi yığıncaq", ["Hər federasiyadan 2 nümayəndə", "İldə 2 dəfə", "Nizamnamə dəyişikliyi", "Prezident seçkisi"]],
  ["İdarə heyəti", ["9 üzv, 4 il müddətinə", "Ayda 1 iclas", "Büdcə təsdiqi", "Federasiya tanınması"]],
  ["Katiblik", ["Daimi icra orqanı", "18 əməkdaş", "Təqvim koordinasiyası", "Sənəd dövriyyəsi"]],
] as const;

const PARTNERS = [
  "Gənclər və İdman Nazirliyi",
  "Milli Olimpiya Komitəsi",
  "Bakı Şəhər İcra Hakimiyyəti",
  "Təhsil Nazirliyi",
  "Səhiyyə Nazirliyi",
];

export default function Page() {
  return (
    <>
      <section className="bg-paper">
        <div className={`${WRAP} flex flex-col gap-[26px] pb-16 pt-14 lg:pt-20`}>
          <Crumb>HAQQIMIZDA</Crumb>
          <h1 className="max-w-[1000px] font-display text-[clamp(2.5rem,6.1vw,5.5rem)] font-extrabold leading-[0.96] tracking-[-0.035em]">
            İdmanı rəsmi şəkildə
            <br />
            təşkil edirik.
          </h1>
          <div className="flex flex-col gap-8 pt-4 md:flex-row md:items-end md:justify-between md:gap-16">
            <p className="max-w-[620px] leading-relaxed text-[#5e5e68]">
              Federations — Azərbaycan İdman Federasiyaları Konfederasiyası. 2016-cı
              ildə 9 federasiya ilə başlayan birlik bu gün 48 federasiyanı, 1 240
              klubu və 6 240 lisenziyalı idmançını əhatə edir.
            </p>
            <p className="flex flex-col gap-1.5">
              <span className="font-display text-[56px] font-extrabold leading-none">2016</span>
              <span className="text-[10.5px] font-bold tracking-[0.13em] text-[#8a8a94]">
                TƏSİS İLİ · BAKI
              </span>
            </p>
          </div>
        </div>
      </section>

      <section className="bg-lime">
        <dl className={`${WRAP} grid grid-cols-2 gap-6 py-11 md:grid-cols-4`}>
          {STATS.map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse gap-1.5 md:border-l md:border-[#9db32a] md:pl-6 md:first:border-0 md:first:pl-0">
              <dt className="text-xs font-semibold text-[#3e4a12]">{label}</dt>
              <dd className="font-display text-[44px] font-extrabold leading-none">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-paper">
        <div className={`${WRAP} flex flex-col gap-10 py-16 lg:flex-row lg:gap-16 lg:py-[88px]`}>
          <div className="flex flex-col gap-3.5 lg:w-[300px] lg:shrink-0">
            <Label>MİSSİYA</Label>
            <h2 className={`${H2} text-[26px]`}>Nə üçün varıq</h2>
          </div>
          <div className="flex flex-col gap-7">
            <p className="text-[clamp(1.3rem,2.2vw,1.75rem)] font-medium leading-snug">
              Hər idman növünün öz federasiyası, öz ənənəsi və öz reytinqi var.
              Bizim işimiz bu müxtəlifliyi itirmədən vahid standart yaratmaqdır:
              bir təqvim, bir lisenziya sistemi, bir nəticə protokolu.
            </p>
            <div className="grid gap-8 md:grid-cols-3 md:gap-10">
              {MISSION.map(([title, text]) => (
                <div key={title} className="flex flex-col gap-2.5">
                  <h3 className="text-[17px] font-bold">{title}</h3>
                  <p className="text-[13.5px] leading-relaxed text-[#5e5e68]">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className={`${WRAP} flex flex-col gap-9 py-16 lg:py-[88px]`}>
          <div className={HEAD}>
            <div className="flex flex-col gap-3.5">
              <Label>TARİXÇƏ</Label>
              <h2 className={`${H2} text-[clamp(1.75rem,3vw,2.25rem)]`}>On il, bir standart</h2>
            </div>
            <p className="text-[13px] text-[#7c7c86] sm:w-[250px]">
              Konfederasiyanın yaranmasından bu günə
            </p>
          </div>
          <ol>
            {HISTORY.map(([year, title, text]) => (
              <li key={year} className="grid grid-cols-[4rem_1fr] gap-x-6 gap-y-2 border-b border-[#e8e8ec] py-[26px] lg:grid-cols-[4rem_340px_1fr] lg:items-center lg:gap-x-10">
                <span className="font-display text-[26px] font-bold">{year}</span>
                <h3 className="self-center text-lg font-semibold">{title}</h3>
                <p className="col-start-2 text-[13.5px] leading-relaxed text-[#6e6e78] lg:col-start-3">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-paper">
        <div className={`${WRAP} flex flex-col gap-10 py-16 lg:flex-row lg:gap-14 lg:py-[88px]`}>
          <div className="flex flex-col gap-4 lg:w-80 lg:shrink-0">
            <Label>STRUKTUR</Label>
            <h2 className={`${H2} text-[30px] leading-tight`}>Konfederasiya necə qurulub</h2>
            <p className="text-[13.5px] leading-relaxed text-[#6e6e78]">
              Qərarlar ümumi yığıncaqda qəbul olunur, icra katiblik tərəfindən
              həyata keçirilir.
            </p>
          </div>
          <div className="grid flex-1 gap-4 md:grid-cols-3 lg:gap-8">
            {STRUCTURE.map(([title, items]) => (
              <article key={title} className="flex flex-col gap-3.5 rounded-[14px] border border-[#e2e2e6] bg-white p-6">
                <h3 className="text-lg font-bold">{title}</h3>
                <ul className="flex flex-col gap-3.5">
                  {items.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-[12.5px] text-[#5e5e68]">
                      <span className="size-[5px] shrink-0 rounded-full bg-[#9db32a]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className={`${WRAP} flex flex-col gap-8 pb-[88px] pt-16`}>
          <div className={HEAD}>
            <h2 className="text-[11px] font-bold tracking-[0.14em] text-[#8a8a94]">
              TƏRƏFDAŞLAR VƏ DÖVLƏT QURUMLARI
            </h2>
            <Link href="/qeydiyyat" className="text-[12.5px] font-semibold hover:underline">
              Əməkdaşlıq müraciəti
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {PARTNERS.map((partner) => (
              <li key={partner} className="flex h-24 items-center justify-center rounded-xl border border-[#e2e2e6] bg-paper px-4 text-center text-[13px] font-semibold text-[#4b4b55]">
                {partner}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ink text-white">
        <div className={`${WRAP} flex flex-col gap-8 py-20 lg:flex-row lg:items-center lg:justify-between lg:gap-14`}>
          <div className="flex flex-col gap-4">
            <p className="text-[11px] font-bold tracking-[0.16em] text-lime">FEDERASİYALAR ÜÇÜN</p>
            <h2 className={`${H2} max-w-[620px] text-[clamp(1.9rem,3.4vw,2.625rem)] leading-tight`}>
              Konfederasiyaya qoşulmaq üçün ilk addım
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/qeydiyyat" className={`${BTN} bg-lime text-ink hover:bg-white`}>
              Müraciət forması
              <ArrowUpRight className="size-4" />
            </Link>
            <span className="rounded-full border border-[#3a3a44] px-6 py-4 text-[13.5px] font-semibold">
              Nizamnamə
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
