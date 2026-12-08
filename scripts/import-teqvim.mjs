// tedbirvar.az ana səhifəsindəki tədbir siyahısını lib/events.json-a yazır.
// İşə salmaq: npm run import:teqvim
import { writeFile } from "node:fs/promises";

const SOURCE = "https://tedbirvar.az/";

const res = await fetch(SOURCE);
if (!res.ok) throw new Error(`${SOURCE} cavabı: ${res.status}`);
const html = await res.text();

const start = html.indexOf("const allCompetitions");
const end = html.indexOf("allCompetitions.forEach", start);
if (start < 0 || end < 0) throw new Error("Siyahı tapılmadı — saytın quruluşu dəyişib.");
const source = html.slice(start, end);

// Saytın kodu icra olunmur: hər sahə mətn kimi oxunur.
const blocks = source.match(/\{\s*idHash:[\s\S]*?\bpdf:[^\n]*\n\s*\}/g) ?? [];

function field(block, key) {
  const match = block.match(new RegExp(`\\b${key}:\\s*("(?:[^"\\\\]|\\\\[\\s\\S])*"|true|false|-?\\d+)`));
  if (!match) throw new Error(`"${key}" sahəsi oxunmadı:\n${block}`);
  const raw = match[1];
  if (!raw.startsWith('"')) return JSON.parse(raw);
  return raw
    .slice(1, -1)
    .replace(/\\u([0-9a-fA-F]{4})|\\([\s\S])/g, (_, hex, ch) =>
      hex ? String.fromCharCode(parseInt(hex, 16)) : "nrt".includes(ch) ? " " : ch,
    )
    .replace(/\s+/g, " ")
    .trim();
}

const events = blocks
  .map((block) => ({
    id: field(block, "idHash"),
    title: field(block, "title"),
    start: field(block, "startDate"),
    end: field(block, "endDate"),
    location: field(block, "location"),
    city: field(block, "city"),
    youth: field(block, "type") === "Youth",
    international: field(block, "areaId") === 1,
    expired: field(block, "expired"),
  }))
  .sort((a, b) => a.start.localeCompare(b.start) || a.title.localeCompare(b.title, "az"));

const expected = source.match(/\bidHash:/g)?.length ?? 0;
if (!events.length || events.length !== expected) {
  throw new Error(`${expected} tədbirdən ${events.length}-i oxundu.`);
}

const fetchedAt = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Baku" });
await writeFile(
  new URL("../lib/events.json", import.meta.url),
  JSON.stringify({ fetchedAt, events }) + "\n",
);
console.log(`${events.length} tədbir yazıldı (${fetchedAt}).`);
