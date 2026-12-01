/* Səhifələr arasında təkrarlanan kiçik hissələr. */

import Link from "next/link";
import { Logo } from "./icons";

export const WRAP = "mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-24";
export const H2 = "font-display font-bold tracking-[-0.032em]";
export const PILL =
  "flex items-center gap-2 self-start rounded-full border border-[#c9c9ce] px-[22px] py-3.5 text-[13px] font-semibold text-ink transition-colors hover:border-ink sm:self-auto";
export const HEAD =
  "flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between";
export const BTN =
  "flex items-center gap-2.5 self-start rounded-full px-[26px] py-4 text-[13.5px] font-bold transition-colors";

export const photo = (id: string, width = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${width}`;

export function Label({
  children,
  accent,
}: {
  children: string;
  accent?: boolean;
}) {
  return (
    <p
      className={`flex items-center gap-2.5 text-[11.5px] font-bold tracking-[0.16em] ${accent ? "text-lime" : "text-ink"}`}
    >
      <span className={`h-0.5 w-[22px] ${accent ? "bg-lime" : "bg-ink"}`} />
      {children}
    </p>
  );
}

export function Crumb({ children }: { children: string }) {
  return (
    <p className="text-[11px] font-bold tracking-[0.14em] text-[#8a8a94]">
      <Link href="/" className="hover:text-ink">
        ANA SƏHİFƏ
      </Link>
      {"  /  "}
      {children}
    </p>
  );
}

export const PAGE_TITLE =
  "font-display text-[clamp(2.5rem,5.4vw,4.875rem)] font-extrabold leading-[0.98] tracking-[-0.035em]";

export function Brand() {
  return (
    <Link href="/" className="flex items-center gap-3.5">
      <Logo className="size-9 lg:size-[42px]" />
      <span className="flex flex-col gap-0.5">
        <span className="font-display text-[19px] font-extrabold leading-none tracking-wide text-white">
          AZFED
        </span>
        <span className="text-[9px] font-semibold tracking-[0.16em] text-gray">
          İDMAN FEDERASİYALARI
        </span>
      </span>
    </Link>
  );
}

export function Status({ children }: { children: string }) {
  const open = children === "Qeydiyyat açıq" || children === "Aktiv";
  return (
    <span
      className={`flex items-center gap-[7px] text-[12.5px] font-semibold ${open ? "text-[#3f5f00]" : "text-[#8a8a94]"}`}
    >
      <span
        className={`size-1.5 rounded-full ${open ? "bg-[#5c8a00]" : "bg-[#b0b0b8]"}`}
      />
      {children}
    </span>
  );
}
