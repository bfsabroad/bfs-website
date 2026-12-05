/* লাইভ EMGS / ভিসা ফি — GitHub Actions প্রতিদিন চালায় (.github/workflows/emgs-live.yml)।
   প্রতিটা ইউনিভার্সিটির অফিসিয়াল পেজ খুলে "kw" লেখার পাশের "RM x,xxx" সংখ্যাটা পড়ে data/emgs-live.json-এ রাখে।
   কোনো সাইট না খুললে বা সংখ্যা না পেলে আগের দিনের সংখ্যাটাই থেকে যায়। ওয়েবসাইট আর CRM এই ফাইল পড়ে।
   নিজে বসাতে চাইলে: data/emgs-live.json-এ সেই ইউনিভার্সিটির "manual_rm" লিখুন — সেটাই দেখাবে। */
import fs from "node:fs";
const OUT = new URL("../data/emgs-live.json", import.meta.url);
const SOURCES = [
  { id: "segi",      url: "https://university.segi.edu.my/international-students/",                          kw: "visa application fee" },
  { id: "city",      url: "https://city.edu.my/admission-scholarships/international-students/",              kw: "EMGS student visa processing fee" },
  { id: "ucsi",      url: "https://www.ucsiuniversity.edu.my/admission-procedure/international/Kuala-lumpur", kw: "EMGS" },
  { id: "uow",       url: "https://www.uow.edu.my/study-at-uow-malaysia/international-student/application/",  kw: "Others", after: true },
  { id: "cyberjaya", url: "https://cyberjaya.edu.my/admission/financial-aid-options/fees-structure-international", kw: "EMGS fees of", after: true },
  { id: "bac",       url: "https://www.bac.edu.my/bac/applying-for-your-student-visa/",                      kw: "student visa payment of", after: true },
  { id: "lsbf",      url: "https://lsbf.edu.my/admissions/international-students/",                          kw: "student visa processing fee" },
  { id: "klust",     url: "https://klust.edu.my/admissions/international-students/",                         kw: "processing fee" },
  { id: "genovasi",  url: "https://www.genovasi.edu.my/copy-of-malaysia",                                    kw: "EMGS student visa processing fee" },
];
function fromPage(html, kw, after) {
  const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ");
  const at = text.toLowerCase().indexOf(kw.toLowerCase());
  if (at < 0) return null;
  const win = text.slice(Math.max(0, at - 250), at + kw.length + 250), re = /RM\s?([\d,]{3,6})/gi;
  let m, best = null, dist = 1e9;
  while ((m = re.exec(win))) {
    const n = +m[1].replace(/,/g, ""), d = Math.abs(m.index - 250);
    if (after && m.index < 250 + kw.length) continue;
    if (n >= 500 && n <= 9000 && d < dist) { best = n; dist = d; }
  }
  return best;
}
const today = new Date().toLocaleDateString("en-GB", { timeZone: "Asia/Dhaka" });   // dd/mm/yyyy
let old = {}; try { old = JSON.parse(fs.readFileSync(OUT, "utf8")).emgs || {}; } catch {}
const out = { ...old };
for (const s of SOURCES) {
  let rm = null, status = "";
  try {
    const r = await fetch(s.url, { headers: { "User-Agent": "Mozilla/5.0 (Macintosh) AppleWebKit/537.36 Chrome/120 Safari/537.36" }, redirect: "follow", signal: AbortSignal.timeout(30000) });
    if (r.ok) { rm = fromPage(await r.text(), s.kw, s.after); status = rm ? "ok" : "number not found"; } else status = "site did not open (" + r.status + ")";
  } catch (e) { status = "error: " + e.message; }
  const prev = old[s.id] || {};
  out[s.id] = { ...prev, rm: rm || prev.rm || null, checked: rm ? today : prev.checked || null, status, url: s.url };
  console.log(s.id.padEnd(10), rm ? "RM " + rm : "-", status);
}
// manual_rm থাকলে সেটাই
for (const [id, v] of Object.entries(out)) if (+v.manual_rm) { v.rm = +v.manual_rm; v.checked = "manual"; }
for (const [id, v] of Object.entries(out)) if (!v.rm) delete out[id].rm;
const json = JSON.stringify({ ok: true, updated: today, emgs: out }, null, 1) + "\n";
fs.writeFileSync(OUT, json);
