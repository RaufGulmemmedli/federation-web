/* Gənclər və İdman Nazirliyinin xəbərləri (mys.gov.az).
 *
 * Sayt xəbərləri öz açıq JSON API-sindən yükləyir, biz də oradan götürürük —
 * HTML parse etməyə ehtiyac yoxdur. Yalnız başlıq, tarix və şəkil linki alınır;
 * mətnin özü nazirliyin səhifəsində açılır. Nəticə saatlıq keşlənir. */

import { cacheLife } from "next/cache";

const API = "https://api.mys.gov.az/api/v1";
const SITE = "https://mys.gov.az/az/xeberler";

export const NEWS_SOURCE = SITE;

export type NewsItem = {
  id: string;
  title: string;
  category: string;
  date: string;
  url: string;
  image: string | null;
};

type Content = { language: number; title: string; slug: string | null };
type RawNews = {
  id: string;
  coverPhotoId: string | null;
  publishDate: string; // "2026-12-07"
  category: { contents: Content[] } | null;
  contents: Content[];
};

const MONTHS = [
  "yanvar", "fevral", "mart", "aprel", "may", "iyun",
  "iyul", "avqust", "sentyabr", "oktyabr", "noyabr", "dekabr",
];

/** language 0 = Azərbaycan dili */
const az = (contents?: Content[]) =>
  contents?.find((c) => c.language === 0) ?? contents?.[0];

function parse(raw: RawNews): NewsItem | null {
  const content = az(raw.contents);
  if (!content?.title || !content.slug) return null;
  const [year, month, day] = raw.publishDate.split("-").map(Number);

  return {
    id: raw.id,
    title: content.title,
    category: az(raw.category?.contents)?.title ?? "Xəbər",
    date: `${day} ${MONTHS[month - 1]} ${year}`,
    url: `${SITE}/${encodeURIComponent(content.slug)}`,
    image: raw.coverPhotoId
      ? `${API}/Storages/${encodeURIComponent(raw.coverPhotoId)}`
      : null,
  };
}

/** Ən yeni `count` xəbər. Nazirlik saytı cavab verməsə boş siyahı qaytarır. */
export async function getNews(
  count: number,
): Promise<{ items: NewsItem[]; total: number }> {
  "use cache";

  try {
    const response = await fetch(
      `${API}/News/paged?Order=DESC&Page=1&PageSize=${count}`,
      { headers: { Language: "Az" }, signal: AbortSignal.timeout(15_000) },
    );
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const { data } = (await response.json()) as {
      data: { data: RawNews[]; collectionSize: number };
    };

    cacheLife("hours");
    return {
      items: data.data.map(parse).filter((item) => item !== null),
      total: data.collectionSize,
    };
  } catch (error) {
    console.error("Xəbərlər yüklənmədi:", error);
    cacheLife("minutes"); // tezliklə yenidən cəhd et
    return { items: [], total: 0 };
  }
}
