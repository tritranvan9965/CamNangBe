// Kiểm tra lộ trình học: content/khung.json đối chiếu với content/hoc-lieu.json.
// Chạy: node tools/validate-khung.mjs        (thêm --chi-tiet để in số học liệu mỗi bài)
// Thoát với mã 1 nếu có LỖI (cảnh báo không làm hỏng).
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { CONTENT, MAX_DAY } from "./du-lieu.mjs";

const read = (f) => JSON.parse(readFileSync(join(CONTENT, f), "utf8"));
const kh = read("khung.json");
const hl = read("hoc-lieu.json");
const chiTiet = process.argv.includes("--chi-tiet");

const errors = [], warns = [];
const err = (w, m) => errors.push(`${w}: ${m}`);
const warn = (w, m) => warns.push(`${w}: ${m}`);

// Tab nội dung và nhóm bài được phép (giống TABS trong app.js).
const TAB_CATS = {
  "cham-soc": ["cham-soc", "suc-khoe", "an-toan"],
  "dinh-duong": ["dinh-duong"],
  "giao-duc": ["phat-trien", "day-con"],
};
const ID_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const TAGS = ["me"];

const srcIds = new Set((hl.sources || []).map((s) => s.id));
const items = new Map();
for (const it of hl.items || []) {
  if (items.has(it.ref)) err("hoc-lieu.json", `trùng mã học liệu ${it.ref}`);
  if (!srcIds.has(it.src)) err("hoc-lieu.json", `${it.ref}: nguồn "${it.src}" không có trong sources`);
  items.set(it.ref, it);
}

const lessonIds = new Set(), moduleIds = new Set(), used = new Map();
const checkNote = (w, n) => {
  if (!n || typeof n.text !== "string" || !n.text.trim()) err(w, "ghi chú thiếu text");
  if (n && n.src && !/^https:\/\//.test(n.src.url || "")) err(w, "nguồn của ghi chú thiếu link https");
};
for (const t of kh.tabs || []) {
  if (!TAB_CATS[t.tab]) { err("khung.json", `tab lạ "${t.tab}"`); continue; }
  for (const m of t.modules || []) {
    if (!ID_RE.test(m.id || "") || moduleIds.has(m.id)) err(t.tab, `mã chặng sai hoặc trùng: ${m.id}`);
    moduleIds.add(m.id);
    if (!m.title) err(m.id, "chặng thiếu tên");
    for (const l of m.lessons || []) {
      const w = `${t.tab}/${l.id}`;
      if (!ID_RE.test(l.id || "")) err(w, "mã bài học sai định dạng");
      if (lessonIds.has(l.id)) err(w, "trùng mã bài học");
      lessonIds.add(l.id);
      if (!l.title) err(w, "thiếu tên bài");
      if (!TAB_CATS[t.tab].includes(l.category)) err(w, `nhóm "${l.category}" không thuộc tab ${t.tab}`);
      if (!Number.isInteger(l.day_from) || !Number.isInteger(l.day_to) || l.day_from < 0 || l.day_to > MAX_DAY || l.day_from > l.day_to)
        err(w, `khoảng ngày sai: ${l.day_from}–${l.day_to}`);
      for (const tg of l.tags || []) if (!TAGS.includes(tg)) warn(w, `nhãn lạ "${tg}"`);
      (l.notes || []).forEach((n, i) => checkNote(`${w} ghi chú ${i + 1}`, n));
      if (!Array.isArray(l.sections) || !l.sections.length) err(w, "bài học không có mục nào");
      const refs = [];
      (l.sections || []).forEach((s, i) => {
        if (!s.title) err(w, `mục ${i + 1} thiếu tên`);
        refs.push(...(s.items || []));
      });
      refs.push(...(l.more || []));
      const seen = new Set();
      for (const r of refs) {
        if (!items.has(r)) err(w, `học liệu không tồn tại: ${r}`);
        if (seen.has(r)) err(w, `học liệu lặp trong cùng bài: ${r}`);
        seen.add(r);
        used.set(r, (used.get(r) || 0) + 1);
      }
      if (!refs.length) warn(w, "chưa có học liệu");
      if (chiTiet) console.log(`${w.padEnd(34)} ${refs.length}`);
    }
  }
}
for (const [r, n] of Object.entries(kh.item_notes || {})) {
  if (!items.has(r)) err("item_notes", `học liệu không tồn tại: ${r}`);
  checkNote(`item_notes ${r}`, n);
}
const NHAN = ["cho-duyet", "da-duyet", "chuyen-gia", "can-sua", "khong-dung"];
for (const [r, m] of Object.entries(kh.duyet || {})) {
  if (!items.has(r)) err("duyet", `học liệu không tồn tại: ${r}`);
  if (!NHAN.includes(m)) err("duyet", `${r}: nhãn "${m}" không có, dùng một trong ${NHAN.join(", ")}`);
}
for (const r of Object.keys(kh.not_used || {})) {
  if (!items.has(r)) err("not_used", `học liệu không tồn tại: ${r}`);
  if (used.has(r)) err("not_used", `${r} ghi là không dùng nhưng vẫn nằm trong bài`);
}

const bySrc = {};
for (const it of items.values()) {
  const b = (bySrc[it.src] ||= { all: 0, placed: 0 });
  b.all++;
  if (used.has(it.ref)) b.placed++;
}
console.log(`Bài học: ${lessonIds.size}, chặng: ${moduleIds.size}`);
for (const [s, b] of Object.entries(bySrc)) console.log(`  ${s.padEnd(5)} đã xếp ${b.placed}/${b.all}`);
if (warns.length) console.log(`\nCảnh báo (${warns.length}):\n  ` + warns.join("\n  "));
if (errors.length) { console.log(`\nLỖI (${errors.length}):\n  ` + errors.join("\n  ")); process.exit(1); }
console.log("\nKhông có lỗi.");
