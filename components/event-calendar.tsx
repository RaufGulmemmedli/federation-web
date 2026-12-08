"use client";

import { useState } from "react";
import { Status, WRAP } from "@/components/ui";
import data from "@/lib/events.json";

const MONTHS = [
  "Yanvar", "Fevral", "Mart", "Aprel", "May", "İyun",
  "İyul", "Avqust", "Sentyabr", "Oktyabr", "Noyabr", "Dekabr",
];

const SHORT = [
  "YAN", "FEV", "MAR", "APR", "MAY", "İYN",
  "İYL", "AVQ", "SEN", "OKT", "NOY", "DEK",
];

const YEARS = [...new Set(data.events.map((e) => Number(e.start.slice(0, 4))))];

// "2026-12-07" → "07.12"
const dayMonth = (iso: string) => `${iso.slice(8)}.${iso.slice(5, 7)}`;

export function EventCalendar() {
  // Başlanğıc ay datanın yükləndiyi tarixdir.
  const [year, setYear] = useState(Number(data.fetchedAt.slice(0, 4)));
  const [month, setMonth] = useState(Number(data.fetchedAt.slice(5, 7)) - 1);

  const prefix = `${year}-${String(month + 1).padStart(2, "0")}`;
  const events = data.events.filter((e) => e.start.startsWith(prefix));
  const next = events.find((e) => !e.expired);

  return (
    <>
      <div className="border-y border-[#e2e2e6] bg-paper">
        <div className={`${WRAP} flex items-center gap-4 py-5 text-[12.5px]`}>
          <select
            aria-label="İl"
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            className="rounded-full border border-[#d8d8de] bg-white px-4 py-2.5 font-bold"
          >
            {YEARS.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
          <div className="flex flex-wrap gap-2">
            {MONTHS.map((name, i) => (
              <button
                key={name}
                type="button"
                aria-pressed={i === month}
                onClick={() => setMonth(i)}
                className={`cursor-pointer rounded-full px-4 py-2.5 ${i === month ? "bg-ink font-bold text-white" : "font-medium text-[#5e5e68] hover:bg-[#efeff2]"}`}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="bg-white">
        <div className={`${WRAP} flex flex-col gap-5 pb-[88px] pt-10`}>
          <div className="flex items-center justify-between border-b border-[#e2e2e6] pb-2.5 pt-4">
            <h2 className="text-[13px] font-bold tracking-[0.1em] text-[#7c7c86]">
              {MONTHS[month].toLocaleUpperCase("az")} {year}
            </h2>
            <span className="text-[12.5px] text-[#9c9ca6]">{events.length} tədbir</span>
          </div>

          {events.length === 0 && (
            <p className="py-10 text-center text-[#7c7c86]">Bu ay üçün tədbir yoxdur.</p>
          )}

          <ul className="flex flex-col gap-5">
            {events.map((event) => {
              const status = event.expired
                ? "Bitib"
                : event.start <= data.fetchedAt
                  ? "Aktiv"
                  : "Tezliklə";
              return (
                <li
                  key={event.id}
                  className="grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-4 rounded-[14px] border border-[#e8e8ec] bg-paper p-5 md:grid-cols-[auto_1fr_180px] md:gap-x-6 md:px-6"
                >
                  <span
                    className={`flex size-[76px] flex-col items-center justify-center rounded-xl border border-[#e2e2e6] ${event === next ? "bg-lime" : "bg-white"}`}
                  >
                    <span className="font-display text-[26px] font-bold leading-none">
                      {event.start.slice(8)}
                    </span>
                    <span className="mt-1 text-[10px] font-bold tracking-[0.1em] text-[#6e6e78]">
                      {SHORT[month]}
                    </span>
                  </span>
                  <div className="flex min-w-0 flex-col gap-2">
                    <h3 className="text-lg font-bold md:text-xl">{event.title}</h3>
                    <p className="flex flex-wrap items-center gap-2.5 text-[12.5px]">
                      <span className="font-semibold text-[#4b4b55]">
                        {event.youth ? "Gənclər" : "İdman"} ·{" "}
                        {event.international ? "Beynəlxalq" : "Yerli"}
                      </span>
                      <span className="size-[3px] bg-[#bebec6]" />
                      <span className="text-[#7c7c86]">{event.location}</span>
                      {event.end > event.start && (
                        <>
                          <span className="size-[3px] bg-[#bebec6]" />
                          <span className="text-[#7c7c86]">
                            {dayMonth(event.start)} – {dayMonth(event.end)}
                          </span>
                        </>
                      )}
                    </p>
                  </div>
                  <div className="col-span-full flex items-center justify-between gap-3 md:col-span-1 md:flex-col md:items-end">
                    <Status>{status}</Status>
                    <a
                      href={`https://tedbirvar.az/Home/CompetitionDetails?idHash=${event.id}`}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full bg-ink px-[18px] py-2.5 text-[12.5px] font-bold text-white hover:bg-ink2"
                    >
                      Detallar
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
