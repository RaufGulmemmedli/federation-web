import type { Metadata } from "next";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Mail,
  Target,
  Zap,
} from "@/components/icons";
import { BTN, H2, HEAD, Label, Status, WRAP, photo } from "@/components/ui";

export const metadata: Metadata = { title: "Atletika Federasiyası" };

const TABS = [
  ["Haqqında", "#haqqinda"],
  ["Təqvim", "/teqvim"],
  ["Klublar", "#klublar"],
  ["Reytinq"],
  ["Sənədlər", "/qeydiyyat"],
  ["Əlaqə", "#rehberlik"],
];

const FACTS = [
  ["Təsis ili", "1993"],
  ["Prezident", "R. Əliyev"],
  ["Üzv klublar", "24"],
  ["Lisenziyalı idmançı", "310"],
  ["Hakim sayı", "46"],
  ["Yarış sayı / il", "34"],
];

const DISCIPLINES = [
  [Zap, "Qaçış", "100 m-dən marafona qədər: sprint, orta və uzun məsafə, maneəli qaçış, estafet."],
  [ArrowUpRight, "Tullanmalar", "Uzunluğa, hündürlüyə, üçtəkanla və dirəklə tullanma fənləri."],
  [Target, "Atmalar", "Nüvə, disk, cıdır və çəkic atma: güc və texnika balansı."],
  [Activity, "Çoxnövçülük", "Yeddilik və onluq: iki gün, on fənn, bir nəticə."],
] as const;

const CLUBS = [
  ["Neftçi Atletika Klubu", "Bakı", "42", "7"],
  ["Gənclik İdman Cəmiyyəti", "Gəncə", "36", "5"],
  ["Sumqayıt Atletika Mərkəzi", "Sumqayıt", "28", "4"],
  ["Şəki Olimpiya Klubu", "Şəki", "19", "3"],
  ["Lənkəran Atletika Klubu", "Lənkəran", "17", "2"],
];

const BOARD = [
  ["RE", "Rəşad Əliyev", "Prezident", "re@atl.az"],
  ["NQ", "Nigar Quliyeva", "Baş katib", "katib@atl.az"],
  ["EM", "Elvin Məmmədov", "Baş məşqçi", "coach@atl.az"],
];

const TITLE = `${H2} text-[clamp(1.75rem,3vw,2.25rem)] leading-tight`;
const ANCHOR = "scroll-mt-28 lg:scroll-mt-[88px]";

export default function Page() {
  return (
    <>
      <section className="bg-ink text-white">
        <div className={`${WRAP} grid items-center gap-10 pb-16 pt-11 lg:grid-cols-[1fr_480px] lg:gap-14 lg:pb-[72px]`}>
          <div className="flex flex-col gap-[26px]">
            <p className="text-[11px] font-bold tracking-[0.14em] text-[#7e7e88]">
              FEDERASİYALAR / ATLETİKA
            </p>
            <h1 className="font-display text-[clamp(2.6rem,5vw,4.5rem)] font-extrabold leading-[0.98] tracking-[-0.035em]">
              Atletika
              <br />
              Federasiyası
            </h1>
            <p className="max-w-[520px] leading-relaxed text-[#9a9aa4]">
              1993-cü ildən fəaliyyət göstərən rəsmi federasiya. 24 klub, 310
              lisenziyalı idmançı və 46 beynəlxalq kateqoriyalı hakim.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#rehberlik" className={`${BTN} bg-lime text-ink hover:bg-white`}>
                Federasiya ilə əlaqə
                <ArrowUpRight className="size-4" />
              </a>
              <span className="rounded-full border border-[#3a3a44] px-6 py-4 text-[13.5px] font-semibold">
                Nizamnamə (PDF)
              </span>
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photo("1740906792256-bb29194ab4d0", 1000)}
            alt=""
            className="h-72 w-full rounded-2xl object-cover lg:h-[430px]"
          />
        </div>
      </section>

      <nav aria-label="Profil bölmələri" className="border-b border-[#e2e2e6] bg-white">
        <div className={`${WRAP} flex gap-8 overflow-x-auto whitespace-nowrap py-[22px] text-[13.5px]`}>
          {TABS.map(([label, href], i) =>
            href ? (
              <a
                key={label}
                href={href}
                className={i === 0 ? "font-bold" : "font-medium text-[#7c7c86] hover:text-ink"}
              >
                {label}
              </a>
            ) : (
              <span key={label} className="font-medium text-[#7c7c86]">
                {label}
              </span>
            ),
          )}
        </div>
      </nav>

      <section id="haqqinda" className={`${ANCHOR} bg-white`}>
        <div className={`${WRAP} grid items-start gap-12 py-16 lg:grid-cols-[1fr_400px] lg:gap-16 lg:py-20`}>
          <div className="flex flex-col gap-6">
            <Label>FEDERASİYA HAQQINDA</Label>
            <h2 className={`${H2} text-[clamp(1.9rem,3.3vw,2.5rem)] leading-tight`}>
              Ölkədə atletikanın rəsmi təşkilatı.
            </h2>
            <p className="text-[15px] leading-relaxed text-[#5e5e68]">
              Federasiya yarışları təşkil edir, hakimləri lisenziyalaşdırır,
              idmançıları təsnifatlaşdırır və milli komandanı beynəlxalq
              turnirlərə hazırlayır. Bütün yaş qrupları üzrə çempionatların
              təqvimi konfederasiya ilə razılaşdırılır.
            </p>
            <p className="text-[15px] leading-relaxed text-[#5e5e68]">
              Klublar federasiyaya qeydiyyatdan keçir, idmançı isə start
              kitabçası ilə lisenziya alır. Lisenziyası olmayan idmançı rəsmi
              yarışda iştirak edə bilməz.
            </p>
            <blockquote className="border-l-[3px] border-lime py-5 pl-6 text-[19px] font-semibold leading-snug">
              “Atletika bizim üçün sadəcə nəticə deyil — davamlılığın idmandır.”
            </blockquote>
          </div>

          <div className="rounded-2xl bg-paper py-2">
            <h3 className="px-6 pb-1 pt-3 text-[10.5px] font-bold tracking-[0.13em] text-[#8a8a94]">
              RƏSMİ MƏLUMAT
            </h3>
            <dl className="divide-y divide-[#e2e2e6]">
              {FACTS.map(([label, value]) => (
                <div key={label} className="flex items-center justify-between px-6 py-4">
                  <dt className="text-[13px] text-[#6e6e78]">{label}</dt>
                  <dd className="text-[15px] font-bold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className={`${WRAP} flex flex-col gap-9 py-16 lg:py-20`}>
          <div className={HEAD}>
            <div className="flex flex-col gap-4">
              <Label>DİSİPLİNLƏR</Label>
              <h2 className={TITLE}>Dörd istiqamət, bir reytinq</h2>
            </div>
            <p className="text-[13px] text-[#7c7c86] sm:w-[260px]">
              Hər disiplin üzrə ayrı çempionat və ayrı reytinq cədvəli
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DISCIPLINES.map(([Icon, title, text]) => (
              <article key={title} className="flex flex-col gap-3.5 rounded-[14px] border border-[#e2e2e6] bg-white p-6">
                <span className="flex size-[38px] items-center justify-center rounded-[10px] bg-[#eff7d4]">
                  <Icon className="size-[18px]" />
                </span>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="text-[13px] leading-relaxed text-[#63636d]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="klublar" className={`${ANCHOR} bg-white`}>
        <div className={`${WRAP} flex flex-col gap-8 py-16 lg:py-20`}>
          <div className="flex flex-col gap-4">
            <Label>REYESTR</Label>
            <h2 className={TITLE}>Qeydiyyatdan keçmiş klublar</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[40rem] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#cfcfd5] text-[10.5px] tracking-[0.12em] text-[#8a8a94]">
                  <th scope="col" className="pb-3.5">KLUB</th>
                  <th scope="col" className="w-40 pb-3.5">ŞƏHƏR</th>
                  <th scope="col" className="w-28 pb-3.5">İDMANÇI</th>
                  <th scope="col" className="w-24 pb-3.5">HAKİM</th>
                  <th scope="col" className="w-[130px] pb-3.5">STATUS</th>
                </tr>
              </thead>
              <tbody>
                {CLUBS.map(([name, city, athletes, referees]) => (
                  <tr key={name} className="border-b border-[#e8e8ec] text-[13px] text-[#4b4b55]">
                    <th scope="row" className="py-[18px]">
                      <span className="flex items-center gap-3 text-[15px] font-semibold text-ink">
                        <span className="size-[30px] rounded-full bg-[#edf3dc]" />
                        {name}
                      </span>
                    </th>
                    <td className="text-[#6e6e78]">{city}</td>
                    <td>{athletes}</td>
                    <td>{referees}</td>
                    <td>
                      <Status>Aktiv</Status>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="rehberlik" className={`${ANCHOR} bg-paper`}>
        <div className={`${WRAP} flex flex-col gap-9 py-16 lg:py-20`}>
          <div className={HEAD}>
            <div className="flex flex-col gap-4">
              <Label>İDARƏ HEYƏTİ</Label>
              <h2 className={TITLE}>Federasiyanı kim idarə edir</h2>
            </div>
            <p className="text-[13px] text-[#7c7c86] sm:w-[260px]">
              Heyət 4 ildə bir ümumi yığıncaqda seçilir
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {BOARD.map(([initials, name, role, email]) => (
              <article key={name} className="flex flex-col gap-[18px] rounded-[14px] border border-[#e2e2e6] bg-white p-6">
                <span className="flex size-14 items-center justify-center rounded-full bg-ink text-[17px] font-bold text-lime">
                  {initials}
                </span>
                <h3 className="text-lg font-bold">{name}</h3>
                <p className="text-[13px] text-[#7c7c86]">{role}</p>
                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-2 border-t border-[#e8e8ec] pt-4 text-[12.5px] text-[#4b4b55] hover:text-ink"
                >
                  <Mail className="size-3.5 text-[#6e6e78]" />
                  {email}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-lime">
        <div className={`${WRAP} flex flex-col gap-8 py-[52px] md:flex-row md:items-center md:justify-between md:gap-12`}>
          <div className="flex flex-col gap-3">
            <h2 className="font-display text-[clamp(1.6rem,2.7vw,2rem)] font-bold">
              Atletika ilə məşğul olmaq istəyirsiniz?
            </h2>
            <p className="text-sm text-[#3e4a12]">
              Ən yaxın klubda qeydiyyatdan keçin — start kitabçası və ilk məşq
              pulsuzdur.
            </p>
          </div>
          <a href="#klublar" className={`${BTN} bg-ink text-white hover:bg-ink2 md:self-auto`}>
            Klublara bax
            <ArrowRight className="size-4" />
          </a>
        </div>
      </section>
    </>
  );
}
