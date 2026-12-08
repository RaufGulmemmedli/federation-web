import type { Metadata } from "next";
import { EventCalendar } from "@/components/event-calendar";
import { Download } from "@/components/icons";
import { Crumb, PAGE_TITLE, WRAP } from "@/components/ui";

export const metadata: Metadata = { title: "Yarış təqvimi" };

export default function Page() {
  return (
    <>
      <section className="bg-white">
        <div className={`${WRAP} flex flex-col gap-8 pb-12 pt-14 lg:flex-row lg:items-end lg:gap-16 lg:pt-[72px]`}>
          <div className="flex flex-1 flex-col gap-5">
            <Crumb>TƏQVİM</Crumb>
            <h1 className={PAGE_TITLE}>Yarış təqvimi</h1>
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

      <EventCalendar />
    </>
  );
}
