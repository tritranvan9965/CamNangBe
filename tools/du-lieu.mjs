// Phần dùng chung của tools/validate.mjs và tools/check-sources.mjs: tìm thư mục gốc, đọc manifest, chọn file bài.
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve, basename } from "node:path";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
export const CONTENT = join(ROOT, "content");
export const MAX_DAY = 1094;

export function readManifest() {
  return JSON.parse(readFileSync(join(CONTENT, "manifest.json"), "utf8"));
}

// Đối số dòng lệnh: các đường dẫn file, hoặc --mau (file bài mẫu), mặc định là các file trong manifest.files.
// Trả về { man, files: [{ path, name, sample, exists }], flags }.
export function pickFiles(argv) {
  const man = readManifest();
  const flags = new Set(argv.filter((a) => a.startsWith("--")));
  const paths = argv.filter((a) => !a.startsWith("--"));
  let files;
  if (paths.length) {
    files = paths.map((p) => ({ path: resolve(p), name: basename(p), sample: basename(p).startsWith("_mau-") }));
  } else {
    const names = flags.has("--mau") ? man.sample_files || [] : man.files || [];
    files = names.map((n) => ({ path: join(CONTENT, n), name: n, sample: flags.has("--mau") }));
  }
  for (const f of files) f.exists = existsSync(f.path);
  return { man, files, flags };
}

// Đọc một file bài. Trả về { data } hoặc { error }.
export function readArticles(path) {
  let text;
  try { text = readFileSync(path, "utf8"); } catch (e) { return { error: "không đọc được file: " + e.message }; }
  try { return { data: JSON.parse(text) }; } catch (e) { return { error: "JSON sai cú pháp: " + e.message }; }
}
