import Link from "next/link";
import { Facebook, Instagram, Send, Youtube } from "./icons";
import { Brand, WRAP } from "./ui";

/** href olmayan bəndlərin hələ səhifəsi yoxdur. */
const COLUMNS: [string, [string, string?][]][] = [
  [
    "FEDERASİYALAR",
    [
      ["Atletika", "/federasiyalar/atletika"],
      ["Üzgüçülük"],
      ["Basketbol"],
      ["Boks"],
      ["Bütün növlər", "/federasiyalar"],
    ],
  ],
  [
    "PLATFORMA",
    [
      ["Təqvim", "/teqvim"],
      ["Nəticələr"],
      ["Lisenziya reyestri"],
      ["Klub qeydiyyatı", "/qeydiyyat"],
      ["Sənədlər", "/qeydiyyat"],
    ],
  ],
  [
    "KONFEDERASİYA",
    [
      ["Haqqımızda", "/haqqimizda"],
      ["İdarə heyəti", "/haqqimizda"],
      ["Tərəfdaşlar", "/haqqimizda"],
      ["Əlaqə", "/qeydiyyat"],
      ["Mətbuat", "/xeberler"],
    ],
  ],
];

export default function SiteFooter() {
  return (
    <footer className="bg-ink text-white">
      <div className={`${WRAP} flex flex-col gap-12 pb-9 pt-[72px]`}>
        <div className="grid grid-cols-2 gap-10 md:grid-cols-3 lg:grid-cols-[380px_1fr_1fr_1fr] lg:gap-16">
          <div className="col-span-full flex flex-col items-start gap-[18px] lg:col-span-1">
            <Brand />
            <p className="text-[13.5px] leading-[1.7] text-[#8a8a94]">
              Azərbaycan idman federasiyalarını birləşdirən rəsmi konfederasiya
              platforması. Təqvim, lisenziya, nəticə və reytinq — vahid
              standartda.
            </p>
          </div>
          {COLUMNS.map(([title, items]) => (
            <div key={title} className="flex flex-col items-start gap-4">
              <h2 className="text-[10.5px] font-bold tracking-[0.13em] text-[#6e6e78]">
                {title}
              </h2>
              {items.map(([label, href]) =>
                href ? (
                  <Link
                    key={label}
                    href={href}
                    className="text-[13.5px] text-[#c9c9d0] hover:text-lime"
                  >
                    {label}
                  </Link>
                ) : (
                  <span key={label} className="text-[13.5px] text-[#c9c9d0]">
                    {label}
                  </span>
                ),
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-5 border-t border-line-dark pt-9 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#6e6e78]">
            © 2026 Federations — Azərbaycan İdman Federasiyaları Konfederasiyası
          </p>
          <div className="flex gap-2.5">
            {[Instagram, Facebook, Youtube, Send].map((Icon, i) => (
              <span
                key={i}
                className="flex size-[34px] items-center justify-center rounded-full border border-[#33333d] text-[#c9c9d0]"
              >
                <Icon className="size-[15px]" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
