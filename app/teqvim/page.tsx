import type { Metadata } from "next";
import Link from "next/link";
import { Download } from "@/components/icons";
import { Crumb, PAGE_TITLE, Status, WRAP } from "@/components/ui";

export const metadata: Metadata = { title: "Yarış təqvimi" };

const MONTHS = [
  "Yanvar", "Fevral", "Mart", "Aprel", "May", "İyun",
  "İyul", "Avqust", "Sentyabr", "Oktyabr", "Noyabr", "Dekabr",
];

const GROUPS = [
  {
    title: "FEVRAL 2026",
    short: "FEV",
    items: [
      ["14", "Qış Kuboku — Atletika", "ATL · Atletika Federasiyası", "Bakı Olimpiya İdman Kompleksi", "Qeydiyyat açıq"],
      ["21", "U-18 Basketbol Liqası", "BAS · Basketbol Federasiyası", "Sərhədçi İdman Sarayı", "Qeydiyyat açıq"],
      ["27", "Boks üzrə respublika turniri", "BOK · Boks Federasiyası", "Gəncə İdman Sarayı", "Tezliklə"],
    ],
  },
  {
    title: "MART 2026",
    short: "MAR",
    items: [
      ["07", "Ritmik gimnastika kuboku", "GİM · Gimnastika Federasiyası", "Milli Gimnastika Arenası", "Qeydiyyat açıq"],
      ["18", "Yol velosipedi — Quba turu", "VEL · Velosiped Federasiyası", "Quba şəhər mərkəzi", "Qeydiyyat açıq"],
    ],
  },
];

export default function Page() {
  return (
    <>
      <section className="bg-white">
        <div className={`${WRAP} flex flex-col gap-8 pb-12 pt-14 lg:flex-row lg:items-end lg:gap-16 lg:pt-[72px]`}>
          <div className="flex flex-1 flex-col gap-5">
            <Crumb>TƏQVİM</Crumb>
            <h1 className={PAGE_TITLE}>Yarış təqvimi 2026</h1>
            <p className="max-w-[580px] leading-relaxed text-[#5e5e68]">
              48 federasiyanın bütün rəsmi turnirləri bir axında. Tarix, növ və
              status üzrə süzgəcləyin, qeydiyyatı onlayn açın.
            </p>
          </div>
          <div className="flex gap-2.5 text-[12.5px] font-semibold">
            <div className="flex gap-1 rounded-full bg-[#efeff2] p-1">
              <span className="rounded-full bg-white px-[18px] py-2.5">Aylıq</span>
              <span className="px-[18px] py-2.5 text-[#7c7c86]">Siyahı</span>
            </div>
            <span className="flex items-center gap-2 rounded-full border border-[#d8d8de] px-[18px]">
              <Download className="size-4" />
              ICS ixrac
            </span>
          </div>
        </div>
      </section>

      <div className="border-y border-[#e2e2e6] bg-paper">
        <div className={`${WRAP} flex gap-2 overflow-x-auto py-5 text-[12.5px]`}>
          {MONTHS.map((month) => (
            <span
              key={month}
              className={`rounded-full px-4 py-2.5 ${month === "Fevral" ? "bg-ink font-bold text-white" : "font-medium text-[#5e5e68]"}`}
            >
              {month}
            </span>
          ))}
        </div>
      </div>

      <section className="bg-white">
        <div className={`${WRAP} flex flex-col gap-5 pb-[88px] pt-10`}>
          {GROUPS.map((group, g) => (
            <div key={group.title} className="flex flex-col gap-5">
              <div className="flex items-center justify-between border-b border-[#e2e2e6] pb-2.5 pt-4">
                <h2 className="text-[13px] font-bold tracking-[0.1em] text-[#7c7c86]">
                  {group.title}
                </h2>
                <span className="text-[12.5px] text-[#9c9ca6]">
                  {group.items.length} turnir
                </span>
              </div>

              <ul className="flex flex-col gap-5">
                {group.items.map(([day, name, federation, place, status], i) => {
                  const open = status === "Qeydiyyat açıq";
                  return (
                    <li
                      key={name}
                      className="grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-4 rounded-[14px] border border-[#e8e8ec] bg-paper p-5 md:grid-cols-[auto_1fr_180px] md:gap-x-6 md:px-6"
                    >
                      <span
                        className={`flex size-[76px] flex-col items-center justify-center rounded-xl border border-[#e2e2e6] ${g === 0 && i === 0 ? "bg-lime" : "bg-white"}`}
                      >
                        <span className="font-display text-[26px] font-bold leading-none">{day}</span>
                        <span className="mt-1 text-[10px] font-bold tracking-[0.1em] text-[#6e6e78]">
                          {group.short}
                        </span>
                      </span>
                      <div className="flex flex-col gap-2">
                        <h3 className="text-lg font-bold md:text-xl">{name}</h3>
                        <p className="flex flex-wrap items-center gap-2.5 text-[12.5px]">
                          <span className="font-semibold text-[#4b4b55]">{federation}</span>
                          <span className="size-[3px] bg-[#bebec6]" />
                          <span className="text-[#7c7c86]">{place}</span>
                        </p>
                      </div>
                      <div className="col-span-full flex items-center justify-between gap-3 md:col-span-1 md:flex-col md:items-end">
                        <Status>{status}</Status>
                        {open ? (
                          <Link
                            href="/qeydiyyat"
                            className="rounded-full bg-ink px-[18px] py-2.5 text-[12.5px] font-bold text-white hover:bg-ink2"
                          >
                            Qeydiyyat
                          </Link>
                        ) : (
                          <span className="rounded-full bg-[#e8e8ec] px-[18px] py-2.5 text-[12.5px] font-bold text-[#8a8a94]">
                            Detallar
                          </span>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
