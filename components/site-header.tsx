"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Brand, WRAP } from "./ui";

const NAV = [
  ["Federasiyalar", "/federasiyalar"],
  ["Təqvim", "/teqvim"],
  ["Xəbərlər", "/xeberler"],
  ["Haqqımızda", "/haqqimizda"],
];

export default function SiteHeader() {
  const path = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-ink">
      <nav
        className={`${WRAP} flex h-16 items-center justify-between gap-4 lg:h-[88px]`}
      >
        <Brand />
        <div className="flex items-center gap-[34px] text-[13.5px] font-medium">
          {NAV.map(([label, href]) => {
            const active = path.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`hidden md:block ${active ? "text-lime" : "text-[#b7b7be] hover:text-white"}`}
              >
                {label}
              </Link>
            );
          })}
          <Link
            href="/qeydiyyat"
            aria-current={path === "/qeydiyyat" ? "page" : undefined}
            className="rounded-full bg-lime px-[22px] py-3 text-[13px] font-bold text-ink hover:bg-white"
          >
            Qeydiyyat
          </Link>
        </div>
      </nav>

      {/* telefonda menyu ayrıca sətirdə */}
      <div className="flex h-10 items-center gap-6 overflow-x-auto whitespace-nowrap border-t border-line-dark px-5 text-[13px] font-medium md:hidden">
        {NAV.map(([label, href]) => (
          <Link
            key={href}
            href={href}
            className={path.startsWith(href) ? "text-lime" : "text-[#b7b7be]"}
          >
            {label}
          </Link>
        ))}
      </div>
    </header>
  );
}
