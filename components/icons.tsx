/* Dizayndakı bir neçə ikon və loqo — ayrıca paket tələb etməsin deyə. */

type Props = { className?: string };

function Svg({ className, children }: Props & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export const ArrowUpRight = (p: Props) => (
  <Svg {...p}>
    <path d="M7 17 17 7M7 7h10v10" />
  </Svg>
);

export const ArrowRight = (p: Props) => (
  <Svg {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Svg>
);

export const Layers = (p: Props) => (
  <Svg {...p}>
    <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 10 9 5 9-5" />
  </Svg>
);

export const CalendarCheck = (p: Props) => (
  <Svg {...p}>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M8 3v4M16 3v4M3 10h18m-12 5 2 2 4-4" />
  </Svg>
);

export const ShieldCheck = (p: Props) => (
  <Svg {...p}>
    <path d="M12 3 5 6v5c0 5 3 8.5 7 10 4-1.5 7-5 7-10V6l-7-3Zm-3 9 2 2 4-4" />
  </Svg>
);

export const Instagram = (p: Props) => (
  <Svg {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <path d="M17 7h.01" />
  </Svg>
);

export const Facebook = (p: Props) => (
  <Svg {...p}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </Svg>
);

export const Youtube = (p: Props) => (
  <Svg {...p}>
    <rect x="2" y="5" width="20" height="14" rx="4" />
    <path d="m10 9 5 3-5 3V9Z" />
  </Svg>
);

export const Send = (p: Props) => (
  <Svg {...p}>
    <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z" />
  </Svg>
);

export const Search = (p: Props) => (
  <Svg {...p}>
    <circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" />
  </Svg>
);

export const ChevronDown = (p: Props) => (
  <Svg {...p}>
    <path d="m6 9 6 6 6-6" />
  </Svg>
);

export const ChevronRight = (p: Props) => (
  <Svg {...p}>
    <path d="m9 6 6 6-6 6" />
  </Svg>
);

export const Timer = (p: Props) => (
  <Svg {...p}>
    <circle cx="12" cy="14" r="7" /><path d="M10 3h4M12 14v-3" />
  </Svg>
);

export const Waves = (p: Props) => (
  <Svg {...p}>
    <path d="M3 7c3-3 6 3 9 0s6 3 9 0M3 12c3-3 6 3 9 0s6 3 9 0M3 17c3-3 6 3 9 0s6 3 9 0" />
  </Svg>
);

export const CircleDot = (p: Props) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="1.5" />
  </Svg>
);

export const Swords = (p: Props) => (
  <Svg {...p}>
    <path d="M4 4h3l11 11M20 4h-3L6 15M5 14l5 5M19 14l-5 5M4 20l3-3M20 20l-3-3" />
  </Svg>
);

export const Sparkles = (p: Props) => (
  <Svg {...p}>
    <path d="m11 4 2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5ZM19 3v4M17 5h4" />
  </Svg>
);

export const Bike = (p: Props) => (
  <Svg {...p}>
    <circle cx="5.5" cy="16.5" r="3.5" /><circle cx="18.5" cy="16.5" r="3.5" /><path d="m5.5 16.5 4-7h6l3 7M9.5 9.5l3 7 3-7M8 6h3" />
  </Svg>
);

export const Shield = (p: Props) => (
  <Svg {...p}>
    <path d="M12 3 5 6v5c0 5 3 8.5 7 10 4-1.5 7-5 7-10V6l-7-3Z" />
  </Svg>
);

export const Goal = (p: Props) => (
  <Svg {...p}>
    <path d="M12 13V3l7 3-7 3M7 12a9 4 0 1 0 10 0" />
  </Svg>
);

export const Target = (p: Props) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" />
  </Svg>
);

export const Volleyball = (p: Props) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" /><path d="M12 12c0-4 2-7 5-8M12 12c4 1 6 3 7 6M12 12c-3 2-7 2-9 0" />
  </Svg>
);

export const Dumbbell = (p: Props) => (
  <Svg {...p}>
    <path d="M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12" />
  </Svg>
);

export const Zap = (p: Props) => (
  <Svg {...p}>
    <path d="M13 3 4 14h7l-1 7 9-11h-7l1-7Z" />
  </Svg>
);

export const Activity = (p: Props) => (
  <Svg {...p}>
    <path d="M3 12h4l3-8 4 16 3-8h4" />
  </Svg>
);

export const Mail = (p: Props) => (
  <Svg {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" />
  </Svg>
);

export const Download = (p: Props) => (
  <Svg {...p}>
    <path d="M12 3v12M7 10l5 5 5-5M4 21h16" />
  </Svg>
);

export const FileText = (p: Props) => (
  <Svg {...p}>
    <path d="M14 3H6v18h12V7l-4-4Zm0 0v4h4M9 12h6M9 16h6" />
  </Svg>
);

export const Plus = (p: Props) => (
  <Svg {...p}>
    <path d="M12 5v14M5 12h14" />
  </Svg>
);

export function Logo({ className }: Props) {
  return (
    <svg viewBox="0 0 42 42" className={className} aria-hidden="true">
      <circle cx="21" cy="29.4" r="10.92" className="fill-lime" />
      <circle cx="21" cy="29.4" r="6.51" className="fill-ink" />
      <path d="M12 4l6 0 3 18-6 0z" className="fill-lime" />
      <path d="M24 4l6 0-3 18-6 0z" className="fill-white" />
    </svg>
  );
}
