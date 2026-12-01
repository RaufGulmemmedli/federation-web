import Link from "next/link";
import Hero from "@/components/hero";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  Layers,
  ShieldCheck,
} from "@/components/icons";
import { H2, HEAD, Label, PILL, Status, WRAP, photo } from "@/components/ui";
import { STATS } from "@/lib/stats";

const PRINCIPLES = [
  {
    Icon: Layers,
    title: "Vahid reyestr",
    text: "Idmançı, hakim və klub lisenziyaları bir bazada saxlanılır, federasiyalar arasında keçid itmir.",
  },
  {
    Icon: CalendarCheck,
    title: "Rəsmi təqvim",
    text: "Bütün turnirlər bir təqvimdə: növ, yaş qrupu və status üzrə süzgəclə.",
  },
  {
    Icon: ShieldCheck,
    title: "Şəffaf nəticə",
    text: "Protokollar, reytinq cədvəlləri və apellyasiya qərarları açıq dərcdə.",
  },
];

const FEDERATIONS = [
  ["ATL", "Atletika Federasiyası", "Yüngül atletika", "1668188697843-ab5b42e9fbd8"],
  ["ÜZG", "Üzgüçülük Federasiyası", "Su idmanı", "1727579674528-600120447183"],
  ["BAS", "Basketbol Federasiyası", "Komanda idmanı", "1612151387840-62fb3b521841"],
  ["BOK", "Boks Federasiyası", "Döyüş idmanı", "1620123567719-1549e260e2ed"],
  ["GİM", "Gimnastika Federasiyası", "Estetik idman", "1647118961580-0514ff303a25"],
  ["VEL", "Velosiped Federasiyası", "Velosiped idmanı", "1681295692824-b2e2ec762c52"],
  ["CÜD", "Cüdo Federasiyası", "Döyüş idmanı", "1529891858519-f18aa4f6a3b0"],
  ["FUT", "Futbol Federasiyası", "Komanda idmanı", "1511204579483-e5c2b1d69acd"],
];

const STEPS = [
  [
    "Federasiya qeydiyyatı",
    "Nizamnamə, VÖEN və idarə heyəti protokolu ilə müraciət. Konfederasiya 14 gün içində tanınma qərarı verir.",
  ],
  [
    "Təqvimin təsdiqi",
    "Federasiya mövsüm turnirlərini sistemə daxil edir, konfederasiya tarixləri toqquşmaya görə təsdiqləyir.",
  ],
  [
    "Lisenziya və qeydiyyat",
    "Klublar idmançıları start kitabçası ilə qeyd edir. Hakimlər kateqoriya imtahanından keçir.",
  ],
  [
    "Nəticə və reytinq",
    "Protokol yarış bitdikdən 2 saat içində yüklənir, reytinq avtomatik yenilənir.",
  ],
];

const TOURNAMENTS = [
  ["14 fev", "Qış Kuboku — Atletika", "Atletika", "Bakı OİK", "Qeydiyyat açıq"],
  ["28 mart", "Azərbaycan çempionatı", "Basketbol", "Sərhədçi SİK", "Qeydiyyat açıq"],
  ["18 aprel", "Respublika turniri", "Gimnastika", "Milli Gimnastika Arenası", "Tezliklə"],
  ["23 may", "Gənclər kuboku", "Üzgüçülük", "Su İdmanı Sarayı", "Tezliklə"],
  ["11 oktyabr", "Milli komanda seçimi", "Cüdo", "Bakı OİK", "Bağlı"],
];

const NEWS = [
  [
    "ATLETİKA",
    "12 yanvar 2026",
    "Qış Kuboku üçün qeydiyyat açıldı: 14 fevral, Bakı OİK",
    "1764093369645-0b04338873f8",
  ],
  [
    "CÜDO",
    "06 yanvar 2026",
    "U-18 millisi Avropa kubokunda 3 medal qazandı",
    "1607031767898-5f319512ff1e",
  ],
  [
    "LİSENZİYA",
    "02 yanvar 2026",
    "2026 hakim lisenziyaları üçün onlayn imtahan başlayır",
    "1748112444471-f23d02230f51",
  ],
];

export default function Page() {
  return (
    <>
      <Hero />

      {/* mobil: statistika hero-ya sığmır */}
      <dl className="flex justify-between gap-4 bg-white px-5 py-6 text-ink sm:px-10 lg:hidden">
        {STATS.map(([value, label]) => (
          <div key={label} className="flex flex-col-reverse gap-1">
            <dt className="text-[11px] text-gray">{label}</dt>
            <dd className="font-display text-2xl font-bold">{value}</dd>
          </div>
        ))}
      </dl>

      <div
        className="flex h-[52px] items-center gap-[26px] overflow-hidden whitespace-nowrap bg-lime px-6 text-[13px] font-bold tracking-wider text-ink"
        aria-hidden="true"
      >
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} className="flex items-center gap-[26px]">
            AZFED · 2026 SEZONU
            <span className="size-[5px] rounded-full bg-[#7c9612]" />
          </span>
        ))}
      </div>

      <section id="haqqimizda" className="scroll-mt-16 bg-paper text-ink lg:scroll-mt-[88px]">
        <div className={`${WRAP} flex flex-col gap-14 py-20 lg:py-[110px]`}>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:gap-16">
            <div className="flex flex-1 flex-col gap-[22px]">
              <Label>PLATFORMA</Label>
              <h2 className={`${H2} text-[clamp(2.2rem,4.4vw,3.5rem)] leading-[1.02]`}>
                Federasiyalar üçün vahid infrastruktur.
              </h2>
            </div>
            <div className="flex flex-col gap-[18px] lg:w-[440px]">
              <p className="text-[15px] leading-[1.62] text-[#5e5e68]">
                AZFED ölkədəki bütün idman federasiyalarını bir standart altında
                birləşdirir. Hər federasiya öz idarə heyəti, təqvimi və reytinqi
                ilə müstəqildir.
              </p>
              <Link href="/haqqimizda" className="text-sm font-bold hover:underline">
                Konfederasiya haqqında
              </Link>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {PRINCIPLES.map(({ Icon, title, text }) => (
              <article
                key={title}
                className="flex flex-col gap-4 rounded-[14px] border border-line-light bg-white p-7"
              >
                <span className="flex size-[42px] items-center justify-center rounded-[10px] bg-[#eff7d4]">
                  <Icon className="size-5" />
                </span>
                <h3 className="text-[19px] font-bold">{title}</h3>
                <p className="text-[13.5px] leading-relaxed text-[#63636d]">
                  {text}
                </p>
                <Link href="/haqqimizda" className="mt-auto text-[12.5px] font-bold hover:underline">
                  Ətraflı
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="federasiyalar" className="scroll-mt-16 bg-white text-ink lg:scroll-mt-[88px]">
        <div className={`${WRAP} flex flex-col gap-9 py-20 lg:py-24`}>
          <div className={HEAD}>
            <div className="flex flex-col gap-[18px]">
              <Label>48 FEDERASİYA</Label>
              <h2 className={`${H2} text-[clamp(2rem,3.6vw,2.75rem)] leading-tight`}>
                Hər idman növü. Bir adres.
              </h2>
            </div>
            <Link href="/federasiyalar" className={PILL}>
              Bütün federasiyalar
              <ArrowRight className="size-[15px]" />
            </Link>
          </div>

          <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {FEDERATIONS.map(([code, name, kind, id]) => (
              <li
                key={code}
                className="relative flex h-64 flex-col justify-end overflow-hidden rounded-[14px] bg-ink2 sm:h-[360px]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo(id)}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="relative flex flex-col gap-2 bg-gradient-to-b from-ink/0 to-ink/95 px-4 pb-5 pt-12 sm:px-5">
                  <span className="text-[11px] font-bold tracking-[0.15em] text-lime">
                    {code}
                  </span>
                  <h3 className="text-[15px] font-bold leading-tight text-white sm:text-[17px]">
                    {code === "ATL" ? (
                      <Link href="/federasiyalar/atletika" className="after:absolute after:inset-0">
                        {name}
                      </Link>
                    ) : (
                      name
                    )}
                  </h3>
                  <span className="text-xs text-[#a5a5ae]">{kind}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ink text-white">
        <div className={`${WRAP} flex flex-col gap-14 py-20 lg:py-[110px]`}>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:gap-16">
            <div className="flex flex-1 flex-col gap-5">
              <Label accent>AXIN</Label>
              <h2 className={`${H2} text-[clamp(2.1rem,4.2vw,3.25rem)] leading-[1.04]`}>
                Qeydiyyatdan start protokoluna kimi.
              </h2>
            </div>
            <p className="text-[14.5px] leading-relaxed text-[#8e8e99] lg:w-[380px]">
              Federasiya, klub və idmançı üçün eyni ardıcıllıq. Hər addım
              rəqəmsal, hər qərar izlənə bilən.
            </p>
          </div>

          <ol>
            {STEPS.map(([title, text], i) => (
              <li
                key={title}
                className="grid grid-cols-[2rem_1fr_auto] items-center gap-x-4 gap-y-3 border-b border-line-dark py-[30px] lg:grid-cols-[2rem_330px_1fr_auto] lg:gap-x-10"
              >
                <span className="text-[13px] font-bold tracking-wider text-lime">
                  0{i + 1}
                </span>
                <h3 className="text-xl font-bold lg:text-[23px]">{title}</h3>
                <p className="col-start-2 row-start-2 text-sm leading-relaxed text-[#8e8e99] lg:col-start-3 lg:row-start-1">
                  {text}
                </p>
                <ArrowUpRight className="col-start-3 row-start-1 size-[18px] text-[#4a4a54] lg:col-start-4" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="teqvim" className="scroll-mt-16 bg-paper text-ink lg:scroll-mt-[88px]">
        <div className={`${WRAP} flex flex-col gap-11 py-20 lg:py-[110px]`}>
          <div className={HEAD}>
            <div className="flex flex-col gap-[18px]">
              <Label>2026 SEZONU</Label>
              <h2 className={`${H2} text-[clamp(2rem,3.6vw,2.75rem)] leading-tight`}>
                Yaxın turnirlər
              </h2>
            </div>
            <div className="flex gap-1 self-start rounded-full bg-[#e7e7ea] p-1 text-[12.5px] font-semibold sm:self-auto">
              <span className="rounded-full bg-ink px-[18px] py-2.5 text-white">
                Bütün növlər
              </span>
              <span className="px-[18px] py-2.5 text-[#5d5d67]">Olimpiya</span>
              <span className="px-[18px] py-2.5 text-[#5d5d67]">Komanda</span>
            </div>
          </div>

          <table className="w-full border-collapse text-left">
            <thead className="max-lg:sr-only">
              <tr className="border-b border-[#cfcfd5] text-[10.5px] tracking-[0.12em] text-[#8a8a94]">
                <th scope="col" className="w-32 pb-3 font-bold">TARİX</th>
                <th scope="col" className="pb-3 font-bold">YARIŞ</th>
                <th scope="col" className="w-[214px] pb-3 font-bold">NÖV</th>
                <th scope="col" className="w-[184px] pb-3 font-bold">ŞƏHƏR</th>
                <th scope="col" className="w-[130px] pb-3 font-bold">STATUS</th>
              </tr>
            </thead>
            <tbody>
              {TOURNAMENTS.map(([date, name, kind, place, status]) => (
                  <tr
                    key={name}
                    className="border-b border-[#dcdce1] max-lg:flex max-lg:flex-wrap max-lg:items-center max-lg:gap-x-4 max-lg:gap-y-2 max-lg:py-5"
                  >
                    <td className="text-sm font-bold max-lg:w-20 lg:py-6">{date}</td>
                    <th scope="row" className="text-base font-semibold max-lg:flex-1 lg:py-6">
                      {name}
                    </th>
                    <td className="max-lg:hidden lg:py-6">
                      <span className="mr-6 block rounded-md bg-[#e7e7ea] px-3 py-1.5 text-xs font-medium text-[#4b4b55]">
                        {kind}
                      </span>
                    </td>
                    <td className="text-[13px] text-[#767680] max-lg:w-full max-lg:pl-24 lg:py-6">
                      {place}
                    </td>
                    <td className="max-lg:w-full max-lg:pl-24 lg:py-6">
                      <Status>{status}</Status>
                    </td>
                  </tr>
              ))}
            </tbody>
          </table>
          <Link href="/teqvim" className={`${PILL} !self-start`}>
            Tam təqvim
            <ArrowRight className="size-[15px]" />
          </Link>
        </div>
      </section>

      <section id="xeberler" className="scroll-mt-16 bg-white text-ink lg:scroll-mt-[88px]">
        <div className={`${WRAP} flex flex-col gap-11 py-20 lg:py-[110px]`}>
          <div className={HEAD}>
            <div className="flex flex-col gap-[18px]">
              <Label>XƏBƏRLƏR</Label>
              <h2 className={`${H2} text-[clamp(1.9rem,3.3vw,2.5rem)] leading-tight`}>
                Federasiyalardan son xəbərlər
              </h2>
            </div>
            <Link href="/xeberler" className={PILL}>
              Arxiv
              <ArrowRight className="size-[15px]" />
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-3 md:gap-6">
            {NEWS.map(([tag, date, title, id]) => (
              <article key={title} className="flex flex-col gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo(id)}
                  alt=""
                  loading="lazy"
                  className="h-[210px] w-full rounded-xl object-cover xl:h-auto xl:aspect-[16/9]"
                />
                <p className="flex items-center gap-2.5">
                  <span className="text-[10.5px] font-bold tracking-[0.13em]">{tag}</span>
                  <span className="size-[3px] bg-[#b5b5bc]" />
                  <span className="text-[11.5px] text-[#8a8a94]">{date}</span>
                </p>
                <h3 className="text-[19px] font-semibold leading-[1.32]">{title}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="qeydiyyat" className="scroll-mt-16 bg-lime text-ink lg:scroll-mt-[88px]">
        <div
          className={`${WRAP} grid items-center gap-[34px] py-20 lg:grid-cols-2 lg:gap-12 lg:py-[110px]`}
        >
          <div className="flex flex-col gap-[34px]">
            <p className="text-[11.5px] font-bold tracking-[0.18em] text-[#4a5a0e]">
              FEDERASİYA VƏ KLUBLAR ÜÇÜN
            </p>
            <h2 className="font-display text-[clamp(2.1rem,4.4vw,3.5rem)] font-extrabold leading-[1.02] tracking-[-0.036em]">
              Platformaya qoşul. Bir dəfə qeydiyyat, bütün mövsüm hazır.
            </h2>
          </div>
          <div className="flex flex-col gap-[22px]">
            <p className="text-[15px] leading-[1.55] text-[#3e4a12]">
              Rəsmi e-poçtunuzu yazın, 24 saat içində qeydiyyat linkini və sənəd
              siyahısını göndərəcəyik.
            </p>
            {/* TODO: göndərmə üçün backend hələ yoxdur */}
            <div className="flex h-[60px] w-full items-center gap-2 rounded-full bg-white py-1.5 pl-6 pr-1.5">
              <input
                type="email"
                aria-label="Rəsmi e-poçt"
                placeholder="federasiya@azfed.az"
                className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#9a9aa4]"
              />
              <button
                type="button"
                className="h-full rounded-full bg-ink px-[26px] text-[13.5px] font-bold text-white"
              >
                Müraciət et
              </button>
          </div>
          <p className="text-xs text-[#5a6a16]">
            Müraciət 3 iş günü içində baxılır · Konfederasiya katibliyi
          </p>
          </div>
        </div>
      </section>
    </>
  );
}
