import type { Metadata } from "next";
import { ArrowRight, ChevronRight, FileText, Plus } from "@/components/icons";
import { Crumb, H2, Label, WRAP } from "@/components/ui";

export const metadata: Metadata = { title: "Müraciət və qeydiyyat" };

const STEPS = [
  ["Federasiya", "Nizamnamə, tərkib və illik hesabat"],
  ["Klub", "Federasiya rəy məktubu və sənədlər"],
  ["İdmançı", "Start kitabçası və tibbi arayış"],
];

const FIELDS = [
  ["name", "Federasiya / klub adı *", "Neftçi Atletika Klubu", "text"],
  ["sport", "İdman növü *", "Atletika", "text"],
  ["city", "Şəhər *", "Bakı", "text"],
  ["email", "Əlaqə e-poçtu *", "info@neftchi-athletics.az", "email"],
];

const DOCUMENTS = [
  ["Nizamnamə və idarə heyəti protokolu", "PDF · 2.4 MB"],
  ["Federasiya rəy məktubu", "PDF · 340 KB"],
  ["Klub siyahısı və VÖEN çıxarışı", "PDF · 1.1 MB"],
  ["İdmançı start kitabçası nümunəsi", "PDF · 780 KB"],
];

const FAQ = [
  ["Müraciət nə qədər vaxtda baxılır?", "Federasiya tanınması 14 gün, klub və idmançı qeydiyyatı 3 iş günü içində yekunlaşır."],
  ["Lisenziyasız idmançı yarışa qatıla bilər?", "Xeyr. Rəsmi yarışda iştirak üçün start kitabçası və qüvvədə olan lisenziya mütləqdir."],
  ["Klub federasiya dəyişə bilər?", "Bəli, keçid dövrü mövsümlərarası açıqdır və hər iki federasiyanın razılığı tələb olunur."],
  ["İştirak haqqı nə qədərdir?", "Klub illik qeydiyyat haqqı 250 AZN, idmançı lisenziyası 30 AZN-dir."],
];

const INPUT =
  "w-full rounded-[9px] border border-[#e2e2e6] bg-paper px-3.5 text-[13.5px] font-normal text-[#3f3f48] placeholder:text-[#9c9ca6]";
const FIELD = "flex flex-col gap-2 text-[11px] font-semibold text-[#5e5e68]";

export default function Page() {
  return (
    <>
      <section className="bg-paper">
        <div className={`${WRAP} grid items-start gap-12 pb-20 pt-14 lg:grid-cols-[1fr_600px] lg:gap-[72px] lg:pb-24 lg:pt-[76px]`}>
          <div className="flex flex-col gap-[26px]">
            <Crumb>QEYDİYYAT</Crumb>
            <h1 className="font-display text-[clamp(2.6rem,5vw,4.5rem)] font-extrabold leading-[0.98] tracking-[-0.035em]">
              Müraciət və
              <br />
              qeydiyyat
            </h1>
            <p className="max-w-[470px] text-[15.5px] leading-relaxed text-[#5e5e68]">
              Federasiya tanınması, klub qeydiyyatı və ya idmançı lisenziyası
              üçün müraciəti bu formadan göndərin. Cavab 3 iş günü içində.
            </p>

            <ol>
              {STEPS.map(([title, text], i) => (
                <li key={title} className="flex items-center gap-4 border-b border-line-light py-[18px]">
                  <span className={`flex size-7 shrink-0 items-center justify-center rounded-full text-[12.5px] font-bold ${i === 0 ? "bg-ink text-lime" : "bg-[#e9e9ec] text-[#7c7c86]"}`}>
                    {i + 1}
                  </span>
                  <span className="flex flex-1 flex-col gap-[3px]">
                    <span className="text-[15px] font-bold">{title}</span>
                    <span className="text-xs text-[#7c7c86]">{text}</span>
                  </span>
                  <ChevronRight className="size-4 text-[#bebec6]" />
                </li>
              ))}
            </ol>

            <div className="flex flex-col gap-2.5 rounded-xl border border-[#e2e2e6] bg-white px-6 py-[22px]">
              <h2 className="text-[10.5px] font-bold tracking-[0.13em] text-[#8a8a94]">KATİBLİK</h2>
              <a href="tel:+994121234567" className="text-lg font-bold">+994 12 123 45 67</a>
              <p className="text-[12.5px] text-[#6e6e78]">
                <a href="mailto:qeydiyyat@federations.az">qeydiyyat@federations.az</a> ·
                bazar ertəsi–cümə, 09:00–18:00
              </p>
            </div>
          </div>

          {/* TODO: göndərmə üçün backend hələ yoxdur */}
          <form className="flex flex-col gap-5 rounded-[18px] border border-[#e2e2e6] bg-white p-6 sm:p-9">
            <h2 className={`${H2} text-[26px]`}>Müraciət formu</h2>
            <p className="text-xs text-[#9c9ca6]">* ilə işarələnmiş xanalar mütləqdir</p>
            <div className="grid gap-5 sm:grid-cols-2 sm:gap-x-4">
              {FIELDS.map(([name, label, example, type]) => (
                <label key={name} className={FIELD}>
                  {label}
                  <input name={name} type={type} required placeholder={example} className={`${INPUT} h-[46px]`} />
                </label>
              ))}
            </div>
            <label className={FIELD}>
              Müraciətin məzmunu
              <textarea
                name="message"
                placeholder="Klubun 2026 sezonunda atletika üzrə qeydiyyatı və 12 yeni idmançının lisenziyası barədə."
                className={`${INPUT} h-[104px] resize-y py-3.5`}
              />
            </label>
            <label className="flex items-center gap-3 text-xs text-[#6e6e78]">
              <input type="checkbox" required className="size-[18px] accent-ink" />
              Məlumatların işlənməsinə və federasiya qaydalarına razıyam
            </label>
            <button type="button" className="flex items-center justify-center gap-2.5 rounded-full bg-lime py-4 text-sm font-bold text-ink">
              Müraciəti göndər
              <ArrowRight className="size-4" />
            </button>
          </form>
        </div>
      </section>

      <section className="bg-white">
        <div className={`${WRAP} flex flex-col gap-8 py-[72px]`}>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className={`${H2} text-[32px]`}>Nə lazımdır?</h2>
            <p className="text-[12.5px] text-[#8a8a94]">Bütün sənədlər PDF formatında yüklənməlidir</p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DOCUMENTS.map(([title, meta]) => (
              <li key={title} className="flex flex-col gap-3.5 rounded-xl border border-[#e2e2e6] bg-paper p-[22px]">
                <span className="flex size-9 items-center justify-center rounded-[9px] bg-ink text-lime">
                  <FileText className="size-[18px]" />
                </span>
                <h3 className="text-sm font-semibold leading-snug">{title}</h3>
                <span className="mt-auto text-[11.5px] text-[#8a8a94]">{meta}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-paper">
        <div className={`${WRAP} flex flex-col gap-10 pb-[88px] pt-[72px] lg:flex-row lg:gap-14`}>
          <div className="flex flex-col gap-3.5 lg:w-80 lg:shrink-0">
            <Label>SUALLAR</Label>
            <h2 className={`${H2} text-[30px] leading-tight`}>Tez-tez verilən suallar</h2>
            <p className="text-[13px] leading-relaxed text-[#6e6e78]">
              Cavab tapmadınız? Katibliyə yazın, bir iş günü içində cavab
              veririk.
            </p>
          </div>
          <div className="flex-1">
            {FAQ.map(([question, answer], i) => (
              <details key={question} open={i === 0} className="group border-b border-line-light">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-6 text-[17px] font-semibold [&::-webkit-details-marker]:hidden">
                  {question}
                  <Plus className="size-[18px] shrink-0 text-[#9c9ca6] transition-transform group-open:rotate-45" />
                </summary>
                <p className="pb-6 text-[13.5px] leading-relaxed text-[#6e6e78]">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
