import type { Metadata } from "next";
import {
  NewsCard,
  NewsCredit,
  NewsImage,
  NewsMeta,
  NewsUnavailable,
  external,
} from "@/components/news";
import { ArrowUpRight } from "@/components/icons";
import { Crumb, H2, PAGE_TITLE, WRAP } from "@/components/ui";
import { getNews } from "@/lib/news";

export const metadata: Metadata = { title: "Xəbərlər" };

export default async function Page() {
  const { items, total } = await getNews(15);
  const [featured, ...rest] = items;
  const cards = rest.slice(0, 6);
  const rows = rest.slice(6);

  return (
    <div className="bg-white">
      <section className={`${WRAP} flex flex-col gap-[18px] pb-10 pt-14 lg:pt-[72px]`}>
        <Crumb>XƏBƏRLƏR</Crumb>
        <h1 className={PAGE_TITLE}>Xəbərlər</h1>
        <p className="max-w-[560px] leading-relaxed text-[#5e5e68]">
          Gənclər və İdman Nazirliyinin ən son xəbərləri.
        </p>
        <NewsCredit />
      </section>

      {!featured && (
        <section className={`${WRAP} pb-24`}>
          <NewsUnavailable />
        </section>
      )}

      {featured && (
        <section className={WRAP}>
          <a
            href={featured.url}
            {...external}
            className="group grid overflow-hidden rounded-[18px] bg-paper lg:grid-cols-2"
          >
            <NewsImage item={featured} className="h-64 w-full lg:h-full lg:min-h-[420px]" />
            <div className="flex flex-col justify-center gap-[18px] p-6 lg:px-11 lg:py-10">
              <NewsMeta item={featured} />
              <h2 className={`${H2} text-[clamp(1.6rem,2.7vw,2.125rem)] leading-tight group-hover:underline`}>
                {featured.title}
              </h2>
              <span className="flex items-center gap-2 self-start rounded-full bg-ink px-5 py-3 text-[12.5px] font-bold text-white">
                Oxu
                <ArrowUpRight className="size-3.5" />
              </span>
            </div>
          </a>
        </section>
      )}

      {cards.length > 0 && (
        <section className={`${WRAP} flex flex-col gap-7 pt-16`}>
          <div className="flex items-end justify-between gap-4">
            <h2 className={`${H2} text-[28px]`}>Son xəbərlər</h2>
            <span className="text-[12.5px] text-[#8a8a94]">
              Mənbədə {total} material
            </span>
          </div>
          <div className="grid gap-8 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {cards.map((item) => (
              <NewsCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      )}

      <section className={`${WRAP} pb-[88px] pt-16`}>
        <ul>
          {rows.map((item) => (
            <li key={item.id} className="border-b border-[#e8e8ec]">
              <a
                href={item.url}
                {...external}
                className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 py-[22px] hover:underline md:grid-cols-[10rem_1fr_auto]"
              >
                <span className="text-[12.5px] text-[#8a8a94] max-md:col-span-2">{item.date}</span>
                <h3 className="text-[17px] font-semibold">{item.title}</h3>
                <ArrowUpRight className="size-4 text-[#9c9ca6]" />
              </a>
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
