// Kiểm tra dữ liệu bài theo SPEC.md: định dạng, trùng id, ý thiếu nguồn, khoảng ngày, nhóm bài, nguồn.
// Chạy:
//   node tools/validate.mjs              kiểm tra các file trong content/manifest.json ("files")
//   node tools/validate.mjs --mau        kiểm tra các file bài mẫu ("sample_files")
//   node tools/validate.mjs a.json b.json   kiểm tra các file chỉ định
//   thêm --phu-kin để in bảng số bài theo giai đoạn và nhóm
// Thoát với mã 1 nếu có LỖI (cảnh báo không làm hỏng).
import { pickFiles, readArticles, MAX_DAY } from "./du-lieu.mjs";

const { man, files, flags } = pickFiles(process.argv.slice(2));

// Phạm vi ngày cố định của từng file (SPEC.md, mục Cấu trúc thư mục). Bài nằm ở file nào thì day_from phải thuộc phạm vi đó.
const FILE_RANGE = {
  "0-3-thang.json": [0, 89],
  "3-12-thang.json": [90, 364],
  "12-36-thang.json": [365, 1094],
};
// "approved" là tên tạm cho bài đã duyệt; SPEC chỉ nêu "draft" và "needs-review".
const STATUS = ["draft", "needs-review", "approved"];
const KINDS = ["tip", "info", "activity", "warning"];
const ARTICLE_KEYS = ["id", "title", "category", "day_from", "day_to", "summary", "points", "sources", "note", "status"];
const POINT_KEYS = ["text", "sources", "kind", "warning"];
const SOURCE_KEYS = ["id", "publisher", "title", "url", "language", "locator", "accessed"];
const ID_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const TODAY = new Date().toISOString().slice(0, 10);

const errors = [];
const warns = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const warn = (where, msg) => warns.push(`${where}: ${msg}`);
const isStr = (v) => typeof v === "string" && v.trim() !== "";
const isInt = (v) => Number.isInteger(v);
const fold = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d");
function validDate(s) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || "");
  if (!m) return false;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  return d.getUTCMonth() === +m[2] - 1 && d.getUTCDate() === +m[3];
}

// ---- manifest ----
const catIds = new Set();
(man.categories || []).forEach((c, i) => {
  if (!isStr(c.id) || !isStr(c.name)) err("manifest.json", `nhóm bài thứ ${i + 1} thiếu id hoặc name`);
  else if (catIds.has(c.id)) err("manifest.json", `trùng nhóm bài ${c.id}`);
  else catIds.add(c.id);
});
const stages = man.stages || [];
let expect = 0;
for (const s of stages) {
  if (s.from !== expect) err("manifest.json", `giai đoạn ${s.id} bắt đầu ngày ${s.from}, đúng ra phải là ${expect} (giai đoạn phải liền nhau)`);
  if (!(s.to >= s.from)) err("manifest.json", `giai đoạn ${s.id} có ngày kết thúc trước ngày bắt đầu`);
  expect = s.to + 1;
}
if (stages.length && expect - 1 !== MAX_DAY) err("manifest.json", `giai đoạn cuối phải kết thúc ở ngày ${MAX_DAY}`);

// ---- bài ----
const seen = new Map(); // id -> nơi xuất hiện đầu tiên
const all = [];
let checked = 0;

for (const f of files) {
  if (!f.exists) { warn(f.name, "chưa có file này"); continue; }
  const res = readArticles(f.path);
  if (res.error) { err(f.name, res.error); continue; }
  if (!Array.isArray(res.data)) { err(f.name, "file phải là một mảng bài"); continue; }
  checked++;
  res.data.forEach((a, i) => checkArticle(a, `${f.name} #${i + 1}`, f));
}

function checkArticle(a, at, f) {
  if (!a || typeof a !== "object" || Array.isArray(a)) return err(at, "mỗi bài phải là một object");
  const where = isStr(a.id) ? `${f.name} [${a.id}]` : at;
  for (const k of Object.keys(a)) if (!ARTICLE_KEYS.includes(k)) warn(where, `trường lạ "${k}"`);

  if (!isStr(a.id)) err(where, "thiếu id");
  else {
    if (!ID_RE.test(a.id)) err(where, "id chỉ gồm chữ thường không dấu, số và gạch ngang");
    if (seen.has(a.id)) err(where, `trùng id với ${seen.get(a.id)}`);
    else seen.set(a.id, f.name);
  }
  if (!isStr(a.title)) err(where, "thiếu title");
  if (!catIds.has(a.category)) err(where, `category "${a.category}" không có trong manifest`);
  if (!isStr(a.summary)) err(where, "thiếu summary");
  if (!STATUS.includes(a.status)) err(where, `status phải là một trong: ${STATUS.join(", ")}`);
  if (a.note === undefined) warn(where, 'thiếu trường note (để chuỗi rỗng "" nếu không có gì)');
  else if (typeof a.note !== "string") err(where, "note phải là chuỗi");

  // khoảng ngày
  const okDays = isInt(a.day_from) && isInt(a.day_to);
  if (!okDays) err(where, "day_from và day_to phải là số nguyên");
  else {
    if (a.day_from < 0 || a.day_to > MAX_DAY) err(where, `khoảng ngày phải nằm trong 0–${MAX_DAY}`);
    if (a.day_from > a.day_to) err(where, "day_from lớn hơn day_to");
    const r = FILE_RANGE[f.name];
    if (r && (a.day_from < r[0] || a.day_from > r[1])) warn(where, `day_from ${a.day_from} nằm ngoài phạm vi của file (${r[0]}–${r[1]})`);
  }

  // nguồn
  const srcIds = new Set();
  const sources = Array.isArray(a.sources) ? a.sources : [];
  if (!Array.isArray(a.sources) || !sources.length) err(where, "bài phải có ít nhất một nguồn");
  sources.forEach((s, j) => {
    const sw = `${where} nguồn ${isStr(s && s.id) ? s.id : "#" + (j + 1)}`;
    if (!s || typeof s !== "object") return err(sw, "nguồn phải là object");
    for (const k of Object.keys(s)) if (!SOURCE_KEYS.includes(k)) warn(sw, `trường lạ "${k}"`);
    if (!isStr(s.id)) err(sw, "thiếu id");
    else if (srcIds.has(s.id)) err(sw, "trùng id nguồn trong bài");
    else srcIds.add(s.id);
    if (!isStr(s.publisher)) err(sw, "thiếu publisher (đơn vị)");
    if (!isStr(s.title)) err(sw, "thiếu title (tên trang hoặc tài liệu)");
    if (!isStr(s.url)) err(sw, "thiếu url");
    else {
      let u = null;
      try { u = new URL(s.url); } catch { /* sai */ }
      if (!u || !/^https?:$/.test(u.protocol)) err(sw, "url không hợp lệ");
      else {
        if (u.protocol === "http:") warn(sw, "url dùng http, nên dùng https nếu trang có");
        if (!f.sample && /(^|\.)example\.(com|org|net)$/.test(u.hostname)) err(sw, "url mẫu example.com không được có trong bài thật");
      }
    }
    if (!["vi", "en"].includes(s.language)) err(sw, 'language phải là "vi" hoặc "en"');
    if (!isStr(s.locator)) warn(sw, "thiếu locator (mục hoặc trang có ý này)");
    if (!validDate(s.accessed)) err(sw, "accessed phải là ngày dạng YYYY-MM-DD");
    else if (s.accessed > TODAY) err(sw, "accessed là ngày trong tương lai");
  });

  // ý
  const points = Array.isArray(a.points) ? a.points : [];
  if (!Array.isArray(a.points) || !points.length) err(where, "bài phải có ý (points)");
  else if (points.length < 3 || points.length > 8) warn(where, `bài có ${points.length} ý, SPEC đề nghị 3–8 ý`);
  const used = new Set();
  points.forEach((p, j) => {
    const pw = `${where} ý ${j + 1}`;
    if (!p || typeof p !== "object") return err(pw, "ý phải là object");
    for (const k of Object.keys(p)) if (!POINT_KEYS.includes(k)) warn(pw, `trường lạ "${k}"`);
    if (!isStr(p.text)) err(pw, "thiếu text");
    if (!Array.isArray(p.sources) || !p.sources.length) err(pw, "ý thiếu nguồn");
    else for (const sid of p.sources) {
      if (!srcIds.has(sid)) err(pw, `nguồn "${sid}" không có trong danh sách nguồn của bài`);
      used.add(sid);
    }
    if (!KINDS.includes(p.kind)) err(pw, `kind phải là một trong: ${KINDS.join(", ")}`);
    if (typeof p.warning !== "boolean") err(pw, "warning phải là true hoặc false");
    else if ((p.kind === "warning") !== p.warning) err(pw, 'kind "warning" đi cùng warning = true (và ngược lại)');
    if (p.warning === true && isStr(p.text) && !fold(p.text).includes("di kham")) warn(pw, 'ý dấu hiệu nguy hiểm nên nói rõ "đưa bé đi khám ngay"');
    if (!f.sample && isStr(p.text) && /chữ giữ chỗ|\[MẪU\]/i.test(p.text)) err(pw, "còn chữ giữ chỗ của bài mẫu");
  });
  for (const sid of srcIds) if (!used.has(sid)) warn(`${where} nguồn ${sid}`, "nguồn không được ý nào dùng");
  if (!f.sample && isStr(a.title) && /\[MẪU\]/.test(a.title)) err(where, "tên bài còn nhãn [MẪU]");

  if (okDays && catIds.has(a.category)) all.push(a);
}

// ---- in kết quả ----
const total = all.length;
console.log(`Đã đọc ${checked}/${files.length} file, ${total} bài hợp lệ để thống kê.`);
if (warns.length) {
  console.log(`\nCẢNH BÁO (${warns.length}):`);
  for (const w of warns) console.log("  - " + w);
}
if (errors.length) {
  console.log(`\nLỖI (${errors.length}):`);
  for (const e of errors) console.log("  - " + e);
}

// Độ phủ: giai đoạn x nhóm bài. Bài nhiều giai đoạn được tính cho mọi giai đoạn nó phủ.
const cats = (man.categories || []).map((c) => c.id);
const cover = stages.map((s) => cats.map((c) => all.filter((a) => a.category === c && a.day_from <= s.to && a.day_to >= s.from).length));
const gaps = [];
stages.forEach((s, i) => cats.forEach((c, j) => { if (!cover[i][j]) gaps.push(`${s.id} ${c}`); }));
if (flags.has("--phu-kin")) {
  console.log("\nSỐ BÀI THEO GIAI ĐOẠN VÀ NHÓM:");
  console.log(["     ", ...cats.map((c) => c.padStart(10))].join(" "));
  stages.forEach((s, i) => console.log([s.id.padEnd(5), ...cover[i].map((n) => String(n).padStart(10))].join(" ")));
}
if (total && gaps.length) console.log(`\nCòn ${gaps.length} ô giai đoạn và nhóm chưa có bài${gaps.length <= 12 ? ": " + gaps.join(", ") : " (thêm --phu-kin để xem bảng)"}.`);

console.log(errors.length ? `\nKết quả: ${errors.length} lỗi, ${warns.length} cảnh báo.` : `\nKết quả: không có lỗi, ${warns.length} cảnh báo.`);
process.exit(errors.length ? 1 : 0);
