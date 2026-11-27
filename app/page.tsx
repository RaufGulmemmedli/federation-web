import Breaker from "@/components/breaker";
import Hero from "@/components/hero";

const WORK = [
  {
    term: "Milli çempionat",
    detail:
      "İlin əsas yarışı. Bütün yaş qrupları və intizamlar üzrə ölkə çempionları burada müəyyən olunur, qaliblər isə milli komandaya birbaşa düşür.",
  },
  {
    term: "Hakim və məşqçi lisenziyası",
    detail:
      "Federasiya hakim kurslarını keçirir və lisenziyaları iki ildən bir yeniləyir. Lisenziyası olmayan hakim rəsmi yarışda qiymət verə bilmir.",
  },
  {
    term: "Klubların qeydiyyatı",
    detail:
      "Hər klub federasiyada qeydiyyatdan keçir. Qeydiyyat idmançıya rəsmi start kitabçası və beynəlxalq yarışlara çıxış hüququ verir.",
  },
];

const CALENDAR = [
  ["14 fevral", "Qış Kuboku", "Bakı", "Standart, Latın", "Qeydiyyat açıqdır"],
  [
    "28 mart",
    "Azərbaycan çempionatı",
    "Bakı",
    "Bütün intizamlar",
    "Qeydiyyat açıqdır",
  ],
  ["18 aprel", "Respublika turniri", "Gəncə", "Breaking", "Tezliklə"],
  ["23 may", "Gənclər kuboku", "Sumqayıt", "Hip-hop, Show dance", "Tezliklə"],
  ["11 oktyabr", "Milli komanda seçimi", "Bakı", "Bütün intizamlar", "Dəvətlə"],
];

const DISCIPLINES = [
  {
    term: "Standart",
    detail:
      "Vals, tanqo, Vyana valsı, slowfox, kvikstep. Yaş qrupları: Uşaq I–II, Yunior I–II, Gənclər, Yetkinlər və Senior.",
  },
  {
    term: "Latın",
    detail:
      "Samba, ça-ça-ça, rumba, paso doble, cayv. Yaş qrupları standart proqramla eynidir.",
  },
  {
    term: "Breaking",
    detail:
      "B-boy və b-girl təkbətək görüşləri. Olimpiya proqramına daxildir, seçim turnirləri ayrıca keçirilir.",
  },
  {
    term: "Hip-hop və show dance",
    detail:
      "Solo, duet və komanda çıxışları. Qiymət texnika, ifa və koreoqrafiya üzrə ayrı-ayrılıqda verilir.",
  },
];

export default function Page() {
  return (
    <main className="bg-void">
      <header className="fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-void/85 to-transparent">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-5 sm:px-10">
          <a href="#" className="flex items-baseline gap-3">
            <span className="u-wide text-lg font-bold tracking-tight text-bone">
              AZDSF
            </span>
            <span className="hidden text-sm text-muted lg:inline">
              Azərbaycan Rəqs İdmanı Federasiyası
            </span>
          </a>
          <div className="flex items-center gap-6 text-sm">
            <a href="#teqvim" className="text-muted hover:text-bone">
              Təqvim
            </a>
            <a href="#intizamlar" className="text-muted hover:text-bone">
              İntizamlar
            </a>
            <a
              href="#uzv"
              className="border-b border-amber pb-0.5 text-amber hover:text-bone"
            >
              Qeydiyyat
            </a>
          </div>
        </nav>
      </header>

      <Hero />

      {/* what the federation does */}
      <section className="border-t border-rule bg-void">
        <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32">
          <div className="grid gap-x-10 gap-y-8 md:grid-cols-12">
            <h2
              className="u-wide font-bold leading-[0.95] text-bone md:col-span-6"
              style={{ fontSize: "clamp(2rem, 4.4vw, 3.6rem)" }}
            >
              Federasiya nə edir
            </h2>
            <p className="max-w-[58ch] text-lg leading-relaxed text-muted md:col-span-6 md:pt-2">
              Azərbaycan Rəqs İdmanı Federasiyası ölkədə bu idman növünün rəsmi
              təşkilatıdır: yarışları keçirir, hakimləri lisenziyalaşdırır,
              idmançıları təsnifatlandırır və milli komandanı beynəlxalq
              turnirlərə hazırlayır.
            </p>
          </div>

          <dl className="mt-20 grid gap-0 md:grid-cols-12">
            {WORK.map((item) => (
              <div
                key={item.term}
                className="col-span-full grid gap-x-10 gap-y-3 border-t border-rule py-8 md:grid-cols-12"
              >
                <dt className="u-wide text-xl font-semibold text-bone md:col-span-4">
                  {item.term}
                </dt>
                <dd className="max-w-[56ch] leading-relaxed text-muted md:col-span-7 md:col-start-6">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* competition calendar */}
      <section id="teqvim" className="scroll-mt-24 bg-ink/40">
        <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-28">
          <h2
            className="u-wide font-bold text-bone"
            style={{ fontSize: "clamp(1.8rem, 3.6vw, 2.9rem)" }}
          >
            Yarış təqvimi
          </h2>

          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[48rem] border-collapse text-left">
              <thead>
                <tr className="border-y border-rule text-sm text-muted">
                  <th scope="col" className="py-3 pr-6 font-medium">
                    Tarix
                  </th>
                  <th scope="col" className="py-3 pr-6 font-medium">
                    Yarış
                  </th>
                  <th scope="col" className="py-3 pr-6 font-medium">
                    Şəhər
                  </th>
                  <th scope="col" className="py-3 pr-6 font-medium">
                    İntizam
                  </th>
                  <th scope="col" className="py-3 font-medium">
                    Qeydiyyat
                  </th>
                </tr>
              </thead>
              <tbody>
                {CALENDAR.map((row) => (
                  <tr
                    key={row.join("-")}
                    className="border-b border-rule transition-colors hover:bg-ink"
                  >
                    <th
                      scope="row"
                      className="u-num py-5 pr-6 font-normal text-amber"
                    >
                      {row[0]}
                    </th>
                    <td className="py-5 pr-6 text-bone">{row[1]}</td>
                    <td className="py-5 pr-6 text-muted">{row[2]}</td>
                    <td className="py-5 pr-6 text-muted">{row[3]}</td>
                    <td className="py-5 text-muted">{row[4]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-sm text-muted md:hidden">
            Bütün sütunları görmək üçün cədvəli yana sürüşdürün.
          </p>
          <p className="mt-6 max-w-[58ch] text-sm leading-relaxed text-muted">
            Təqvim beynəlxalq yarış cədvəlinə uyğun dəqiqləşdirilir. Qeydiyyat
            hər yarışdan on gün əvvəl bağlanır.
          </p>
        </div>
      </section>

      <Breaker />

      {/* disciplines */}
      <section id="intizamlar" className="scroll-mt-24 bg-void">
        <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-28">
          <div className="grid gap-x-10 gap-y-12 md:grid-cols-12">
            <h2
              className="u-wide font-bold leading-[0.95] text-bone md:col-span-4"
              style={{ fontSize: "clamp(1.8rem, 3.6vw, 2.9rem)" }}
            >
              İntizamlar
            </h2>

            <dl className="md:col-span-8">
              {DISCIPLINES.map((item) => (
                <div
                  key={item.term}
                  className="border-t border-rule py-7 last:border-b"
                >
                  <dt className="u-wide text-xl font-semibold text-bone">
                    {item.term}
                  </dt>
                  <dd className="mt-2 max-w-[58ch] leading-relaxed text-muted">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* registration */}
      <section
        id="uzv"
        className="scroll-mt-24 border-t border-rule bg-[radial-gradient(90%_120%_at_50%_120%,rgba(242,160,61,0.16),transparent_62%)]"
      >
        <div className="mx-auto max-w-6xl px-6 py-28 sm:px-10 sm:py-36">
          <h2
            className="u-wide max-w-[20ch] font-bold leading-[0.95] text-bone"
            style={{ fontSize: "clamp(2.2rem, 6vw, 4.6rem)" }}
          >
            Klub və idmançı qeydiyyatı
          </h2>
          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-muted">
            Klub qeydiyyatı ildə bir dəfə, yanvarda açılır. İdmançını isə ilin
            istənilən vaxtı start kitabçası ilə qeydiyyata salmaq olar. Sənədlər
            və şərtlər barədə katibliyə yazın.
          </p>

          <a
            href="mailto:info@azdsf.az"
            className="u-wide mt-10 inline-block bg-amber px-7 py-4 text-xl font-semibold text-void transition-colors hover:bg-bone"
          >
            info@azdsf.az
          </a>

          <address className="mt-16 grid gap-x-10 gap-y-6 not-italic text-muted md:grid-cols-3">
            <span className="border-t border-rule pt-4">
              Katiblik
              <br />
              <a href="tel:+994121234567" className="u-num hover:text-bone">
                +994 12 123 45 67
              </a>
            </span>
            <span className="border-t border-rule pt-4">
              Olimpiya İdman Kompleksi
              <br />
              Bakı, Azərbaycan
            </span>
            <span className="border-t border-rule pt-4">
              İş saatları
              <br />
              bazar ertəsi — cümə, 09:00 — 18:00
            </span>
          </address>
        </div>
      </section>

      <footer className="border-t border-rule">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-muted sm:px-10">
          <span className="text-bone">
            Azərbaycan Rəqs İdmanı Federasiyası
          </span>
          <span className="u-num">2026</span>
        </div>
      </footer>
    </main>
  );
}
