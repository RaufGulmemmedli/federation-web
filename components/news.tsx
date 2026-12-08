import { NEWS_SOURCE, type NewsItem } from "@/lib/news";

/** Xəbər nazirliyin saytında, yeni tabda açılır. */
export const external = { target: "_blank", rel: "noopener noreferrer" };

export function NewsMeta({ item }: { item: NewsItem }) {
  return (
    <p className="flex items-center gap-2.5">
      <span className="text-[10.5px] font-bold uppercase tracking-[0.13em]">
        {item.category}
      </span>
      <span className="size-[3px] bg-[#b5b5bc]" />
      <span className="text-[11.5px] text-[#8a8a94]">{item.date}</span>
    </p>
  );
}

export function NewsImage({
  item,
  className,
}: {
  item: NewsItem;
  className: string;
}) {
  if (!item.image) return <div className={`bg-paper ${className}`} />;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={item.image}
      alt=""
      loading="lazy"
      className={`object-cover ${className}`}
    />
  );
}

export function NewsCard({ item }: { item: NewsItem }) {
  return (
    <a href={item.url} {...external} className="group flex flex-col gap-4">
      <NewsImage item={item} className="aspect-[16/9] w-full rounded-xl" />
      <NewsMeta item={item} />
      <h3 className="text-[19px] font-semibold leading-[1.32] group-hover:underline">
        {item.title}
      </h3>
    </a>
  );
}

export function NewsUnavailable() {
  return (
    <p className="text-[15px] text-[#5e5e68]">
      Xəbərlər hazırda yüklənmir.{" "}
      <a href={NEWS_SOURCE} {...external} className="font-semibold underline">
        Nazirliyin saytında oxuyun
      </a>
      .
    </p>
  );
}

export function NewsCredit() {
  return (
    <p className="text-xs text-[#8a8a94]">
      Mənbə:{" "}
      <a href={NEWS_SOURCE} {...external} className="underline">
        Gənclər və İdman Nazirliyi
      </a>
    </p>
  );
}
