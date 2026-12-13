// Kiểm tra link nguồn trong các bài còn mở được không.
// Chạy:
//   node tools/check-sources.mjs              các file trong content/manifest.json ("files")
//   node tools/check-sources.mjs --mau        các file bài mẫu
//   node tools/check-sources.mjs a.json       file chỉ định
//   thêm --danh-dau để đổi status của bài có link chết thành "needs-review" (ghi lại file)
//   thêm --cho=20 để đổi thời gian chờ mỗi link (giây, mặc định 15)
// Kết quả: CHẾT (404, 410, tên miền không tồn tại), CẦN XEM TAY (trang chặn máy, lỗi máy chủ, quá giờ), MỞ ĐƯỢC.
// Thoát với mã 1 nếu có link chết.
// Máy dùng proxy: Node 22 cần biến môi trường NODE_USE_ENV_PROXY=1 để fetch đi qua HTTPS_PROXY.
import { writeFileSync } from "node:fs";
import { pickFiles, readArticles } from "./du-lieu.mjs";

const argv = process.argv.slice(2);
const { files, flags } = pickFiles(argv);
const waitArg = argv.find((a) => a.startsWith("--cho="));
const TIMEOUT = (waitArg ? +waitArg.slice(6) : 15) * 1000;
const CONCURRENCY = 4;
const UA = "Mozilla/5.0 (compatible; CamNangBe-kiem-tra-nguon/1.0)";

// url -> [{ file, id, src }]
const uses = new Map();
const loaded = [];
for (const f of files) {
  if (!f.exists) { console.log(`Bỏ qua ${f.name}: chưa có file.`); continue; }
  const res = readArticles(f.path);
  if (res.error || !Array.isArray(res.data)) { console.log(`Bỏ qua ${f.name}: ${res.error || "không phải mảng bài"} (chạy tools/validate.mjs để xem).`); continue; }
  loaded.push({ f, data: res.data });
  for (const a of res.data) {
    for (const s of (a && Array.isArray(a.sources) ? a.sources : [])) {
      if (!s || typeof s.url !== "string") continue;
      if (!uses.has(s.url)) uses.set(s.url, []);
      uses.get(s.url).push({ file: f.name, id: a.id, src: s.id });
    }
  }
}

async function tryOnce(url, method) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), TIMEOUT);
  try {
    const res = await fetch(url, { method, redirect: "follow", signal: ctl.signal, headers: { "user-agent": UA, accept: "text/html,application/pdf,*/*" } });
    if (res.body) await res.body.cancel().catch(() => {});
    return { status: res.status, finalUrl: res.url };
  } finally {
    clearTimeout(timer);
  }
}

async function check(url) {
  let u;
  try { u = new URL(url); } catch { return { kind: "chet", why: "url không hợp lệ" }; }
  if (!/^https?:$/.test(u.protocol)) return { kind: "chet", why: "không phải http hoặc https" };
  let r;
  try {
    r = await tryOnce(url, "HEAD");
    // Nhiều trang không nhận HEAD hoặc chặn máy: thử lại bằng GET.
    if (r.status >= 400) r = await tryOnce(url, "GET");
  } catch (e) {
    const code = e.cause && e.cause.code;
    if (code === "ENOTFOUND") return { kind: "chet", why: "tên miền không tồn tại" };
    if (e.name === "AbortError") return { kind: "xem-tay", why: `quá ${TIMEOUT / 1000} giây không trả lời` };
    return { kind: "xem-tay", why: "lỗi mạng: " + (code || e.message) };
  }
  const moved = r.finalUrl && r.finalUrl !== url ? ` (chuyển tới ${r.finalUrl})` : "";
  if (r.status < 400) return { kind: "song", why: `HTTP ${r.status}${moved}` };
  if (r.status === 404 || r.status === 410) return { kind: "chet", why: `HTTP ${r.status}${moved}` };
  return { kind: "xem-tay", why: `HTTP ${r.status}${moved}` };
}

const urls = [...uses.keys()];
console.log(`Kiểm tra ${urls.length} link nguồn trong ${loaded.length} file…`);
const results = new Map();
let next = 0, done = 0;
async function worker() {
  while (next < urls.length) {
    const url = urls[next++];
    results.set(url, await check(url));
    done++;
    if (process.stdout.isTTY) process.stdout.write(`\r  ${done}/${urls.length}`);
  }
}
await Promise.all(Array.from({ length: Math.min(CONCURRENCY, urls.length) }, worker));
if (process.stdout.isTTY && urls.length) process.stdout.write("\n");

const groups = { chet: [], "xem-tay": [], song: [] };
for (const url of urls) groups[results.get(url).kind].push(url);
function show(title, list) {
  if (!list.length) return;
  console.log(`\n${title} (${list.length}):`);
  for (const url of list) {
    console.log(`  - ${url}\n      ${results.get(url).why}`);
    console.log(`      dùng ở: ${uses.get(url).map((x) => `${x.file} [${x.id}] ${x.src}`).join("; ")}`);
  }
}
show("CHẾT", groups.chet);
show("CẦN XEM TAY", groups["xem-tay"]);
console.log(`\nMở được: ${groups.song.length}. Chết: ${groups.chet.length}. Cần xem tay: ${groups["xem-tay"].length}.`);

if (flags.has("--danh-dau") && groups.chet.length) {
  const dead = new Set(groups.chet);
  for (const { f, data } of loaded) {
    let changed = 0;
    for (const a of data) {
      if (!a || !Array.isArray(a.sources) || a.status === "needs-review") continue;
      if (a.sources.some((s) => s && dead.has(s.url))) { a.status = "needs-review"; changed++; }
    }
    if (changed) {
      writeFileSync(f.path, JSON.stringify(data, null, 2) + "\n");
      console.log(`Đã đánh dấu ${changed} bài "needs-review" trong ${f.name}.`);
    }
  }
}
process.exit(groups.chet.length ? 1 : 0);
