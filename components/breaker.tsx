import { frameSrc } from "@/lib/frames";

const CRITERIA = [
  { term: "Texnika", detail: "Təmizlik və bədən nəzarəti." },
  { term: "Lüğət", detail: "Hərəkət ehtiyatının genişliyi." },
  { term: "İcra", detail: "Səhvsiz, dayanmadan, ritmdə." },
  { term: "Musiqilik", detail: "Hərəkətin trekə oturması." },
  { term: "Orijinallıq", detail: "Başqasının deyil, öz üslubun." },
];

export default function Breaker() {
  return (
    <section id="breaking" className="scroll-mt-24 bg-navy text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-x-14 gap-y-12 px-6 py-24 sm:px-10 sm:py-28 md:grid-cols-2">
        <div>
          <h2
            className="u-wide font-bold leading-[0.95]"
            style={{ fontSize: "clamp(1.8rem, 3.8vw, 3.2rem)" }}
          >
            Küçədən olimpiadaya
          </h2>
          <p className="mt-5 leading-relaxed text-white/70">
            Breaking 1970-ci illərdə Nyu-Yorkun küçələrində yarandı, 2024-cü
            ildə Parisdə ilk dəfə olimpiya proqramına düşdü. Burada parket yox,
            lino var; qalstuq yox, hudi var. Qiymətləndirmə isə eyni
            ciddilikdədir — hakim beş meyar üzrə bal verir, trek isə əvvəlcədən
            açıqlanmır: idmançı DJ-in nə qoyacağını bilmədən çıxır.
          </p>

          <dl className="mt-8">
            {CRITERIA.map((item) => (
              <div
                key={item.term}
                className="grid grid-cols-[7rem_1fr] gap-x-6 border-t border-white/15 py-2.5 last:border-b"
              >
                <dt>{item.term}</dt>
                <dd className="text-sm leading-relaxed text-white/70">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* hero videosundan dayandırılmış an (əl üstündə duruş) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={frameSrc(72)}
          alt="Rəqqas zalda əl üstündə breaking hərəkəti edir"
          width={1280}
          height={720}
          loading="lazy"
          className="aspect-[4/5] w-full rounded-2xl border-b-4 border-red object-cover"
        />
      </div>
    </section>
  );
}
