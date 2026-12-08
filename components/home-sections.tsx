/* Ana səhifənin maketdən gələn bölmələri: federasiya plitələri və sondakı
   "İdmanın gələcəyi burada" bloku. */

import Link from "next/link";
import { ArrowRight } from "./icons";
import { WRAP } from "./ui";

const TILES: [string, string, string, string?][] = [
  ["olimpiya", "Azərbaycan", "Olimpiya Komitəsi", "https://olympic.az/"],
  ["futbol", "Futbol", "Federasiyası", "https://www.affa.az/"],
  ["cudo", "Cüdo", "Federasiyası", "https://judo.az/"],
  ["gules", "Güləş", "Federasiyası", "https://awf.az/"],
  ["basketbol", "Basketbol", "Federasiyası", "https://aze.basketball/"],
  ["voleybol", "Voleybol", "Federasiyası", "https://avf.az/"],
  ["uzguculuk", "Üzgüçülük", "Federasiyası", "https://asf.az/"],
  ["atletika", "Atletika", "Federasiyası", "https://athletics.az/"],
  ["boks", "Boks", "Federasiyası", "https://abf.az/"],
  ["reqs.svg", "Rəqs İdmanı", "Federasiyası", "https://www.instagram.com/azedancesport/"],
  ["tennis", "Tennis", "Federasiyası", "https://aztf.az/"],
  ["diger", "Digər", "Federasiyalar"],
];

const NUMBERS = [
  ["kubok", "30+", "Federasiya"],
  ["komanda", "100+", "İdman növü"],
  ["ulduz", "Minlərlə", "İdmançı"],
];

const CARD = "rounded-2xl border border-white/10 bg-white/[0.05]";

function Icon({ name, className }: { name: string; className: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/home/icons/${name.includes(".") ? name : `${name}.webp`}`}
      alt=""
      loading="lazy"
      className={`object-contain ${className}`}
    />
  );
}

function Stripe() {
  return (
    <span className="flex h-1 w-[72px]" aria-hidden="true">
      <span className="flex-1 bg-white/50" />
      <span className="flex-1 bg-white" />
      <span className="flex-1 bg-lime" />
    </span>
  );
}

export function Federations() {
  return (
    <section
      id="federasiyalar"
      className="scroll-mt-28 bg-ink2 text-white lg:scroll-mt-[88px]"
    >
      <div className={`${WRAP} flex flex-col gap-9 py-20 lg:py-24`}>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-3">
            <Stripe />
            <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-tight tracking-[-0.02em]">
              Federasiyalar
            </h2>
            <p className="text-[#b7b7be]">
              Azərbaycan Respublikasının bütün idman federasiyaları
            </p>
          </div>
          <Link
            href="/federasiyalar"
            className="flex items-center gap-2 self-start rounded-full border border-white/30 px-6 py-3.5 text-sm font-semibold transition-colors hover:border-lime hover:text-lime sm:self-auto"
          >
            Bütün federasiyalar
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {TILES.map(([icon, name, kind, href]) => (
            <li key={icon}>
              <Link
                href={href ?? "/federasiyalar"}
                target={href ? "_blank" : undefined}
                rel={href ? "noopener noreferrer" : undefined}
                className={`${CARD} flex h-full min-h-[150px] flex-col items-center justify-center gap-3 px-3 py-6 text-center transition-colors hover:border-lime hover:bg-white/[0.09] lg:min-h-[180px]`}
              >
                <Icon name={icon} className="h-14 w-[86px]" />
                <span className="text-sm leading-snug">
                  <span className="block font-bold">{name}</span>
                  <span className="block text-[#c9c9d0]">{kind}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Future() {
  return (
    <section className="relative overflow-hidden bg-ink2 text-white">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/home/skyline.webp"
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-[72%_bottom] [mask-image:linear-gradient(to_bottom,transparent,black_18%)] lg:object-bottom"
      />

      <div
        className={`${WRAP} relative flex flex-col justify-between gap-20 pb-10 pt-20 lg:min-h-[max(780px,42vw)] lg:pt-24`}
      >
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div className="flex flex-col items-start gap-5">
            <Stripe />
            <h2 className="font-display text-[clamp(2.2rem,4.4vw,4rem)] font-extrabold leading-[1.05] tracking-[-0.025em]">
              İdmanın
              <br />
              Gələcəyi Burada!
            </h2>
            <p className="max-w-[440px] text-base leading-relaxed text-[#e2e2e6] lg:text-lg">
              Federations — bütün federasiyalar, idman yenilikləri və daha çox
              məlumat üçün vahid platforma.
            </p>
            <Link
              href="/haqqimizda"
              className="flex items-center gap-2.5 rounded-full bg-lime px-7 py-4 text-sm font-bold text-ink transition-colors hover:bg-white"
            >
              Haqqımızda daha çox
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <dl className="grid grid-cols-3 gap-3 sm:gap-4">
            {NUMBERS.map(([icon, value, label]) => (
              <div
                key={label}
                className={`${CARD} flex flex-col items-center gap-2 px-2 py-7 text-center backdrop-blur lg:py-10`}
              >
                <Icon name={icon} className="h-11 w-14" />
                <dd className="font-display text-[clamp(1.25rem,2.4vw,2.25rem)] font-bold">
                  {value}
                </dd>
                <dt className="text-xs text-[#c9c9d0] sm:text-sm">{label}</dt>
              </div>
            ))}
          </dl>
        </div>

        <div className={`${CARD} relative flex min-h-[130px] items-center overflow-hidden bg-ink2/80 backdrop-blur`}>
          <div className="relative z-10 flex items-center gap-5 p-6 lg:gap-8 lg:px-10">
            {/* ikon ağ maskadır, lime rəngi CSS verir */}
            <span className="size-14 shrink-0 bg-lime [mask:url(/home/icons/el.webp)_center/contain_no-repeat]" />
            <div className="flex flex-col gap-1.5">
              <p className="text-lg font-bold lg:text-2xl">Birlikdə daha güclü!</p>
              <p className="text-sm text-[#c9c9d0]">
                Azərbaycan idmanının inkişafı üçün bir yerdə!
              </p>
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/home/banner.webp"
            alt=""
            loading="lazy"
            className="absolute inset-y-0 right-0 h-full w-auto object-cover [mask-image:linear-gradient(to_right,transparent,black_30%)] max-md:opacity-30"
          />
        </div>
      </div>
    </section>
  );
}
