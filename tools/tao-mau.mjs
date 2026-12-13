// Sinh dữ liệu MẪU (giả) vào content/_mau-*.json để thử giao diện. Chạy: node tools/tao-mau.mjs [thư_mục_đích]
// Nội dung là chữ giữ chỗ, KHÔNG phải thông tin y tế. Không có liều thuốc hay con số y tế.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = process.argv[2] || join(root, "content");
const man = JSON.parse(readFileSync(join(root, "content", "manifest.json"), "utf8"));
const TOPICS = {
  "cham-soc": ["giấc ngủ", "tắm cho bé", "bế ẵm", "vệ sinh hằng ngày", "mặc đồ cho bé"],
  "dinh-duong": ["bữa ăn", "bú và uống", "thức ăn mới", "nếp ăn uống", "thực phẩm cần tránh"],
  "phat-trien": ["vận động", "ngôn ngữ", "nhận thức", "cảm xúc", "dấu hiệu cần theo dõi"],
  "day-con": ["trò chơi", "đọc sách cùng bé", "cách tương tác", "kỹ năng nên tập", "nếp sinh hoạt"],
  "suc-khoe": ["lịch khám", "tiêm chủng", "bệnh thường gặp", "chăm khi bé ốm", "khi nào đi khám"],
  "an-toan": ["ngủ an toàn", "phòng té ngã", "phòng bỏng", "gần nước", "ngồi xe"],
};
const KINDS = ["tip", "info", "activity", "tip"];
const KIND_VI = { tip: "nên làm", info: "kiến thức", activity: "trò chơi", warning: "dấu hiệu cần đi khám" };
const TODAY = new Date().toISOString().slice(0, 10);
const catName = Object.fromEntries(man.categories.map((c) => [c.id, c.name]));

function dayText(a, b) { return a === b ? `ngày ${a}` : `ngày ${a} đến ${b}`; }
let counter = 0;
function make(cat, from, to, label, variant) {
  counter++;
  const topics = TOPICS[cat];
  const topic = topics[(counter + variant) % topics.length];
  const nPoints = 2 + (counter % 3); // 2–4 ý
  const nSrc = 1 + (counter % 2);
  const sources = [];
  for (let i = 1; i <= nSrc; i++) {
    sources.push({
      id: "s" + i, publisher: "Nguồn mẫu", title: `Tài liệu mẫu số ${i} (không có thật)`,
      url: `https://example.com/nguon-mau/${cat}/${counter}-${i}`, language: "vi",
      locator: `Mục mẫu ${i}`, accessed: TODAY,
    });
  }
  const points = [];
  for (let i = 1; i <= nPoints; i++) {
    const warn = i === nPoints && (cat === "an-toan" || cat === "suc-khoe") && nPoints >= 3;
    const kind = warn ? "warning" : KINDS[(counter + i) % KINDS.length];
    const refs = nSrc === 2 && i % 2 === 0 ? ["s1", "s2"] : ["s1"];
    points.push({
      text: warn
        ? `Ví dụ ý số ${i}: chỗ này sẽ nêu dấu hiệu cần đưa bé đi khám ngay. Đây là chữ giữ chỗ, chưa phải hướng dẫn y tế.`
        : `Ví dụ ý số ${i} (${KIND_VI[kind]}): nội dung về ${topic} cho giai đoạn ${label}. Đây là chữ giữ chỗ để thử giao diện.`,
      sources: refs, kind, warning: warn,
    });
  }
  return {
    id: `mau-${cat}-${counter}`,
    title: `${catName[cat]}: ${topic} (${label}) [MẪU]`,
    category: cat, day_from: from, day_to: to,
    summary: `Bài mẫu để thử giao diện, áp dụng ${dayText(from, to)}. Nội dung chỉ là chữ giữ chỗ.`,
    points, sources,
    note: counter % 7 === 0 ? "Ghi chú mẫu: chỗ này sẽ nêu khi các nguồn nói khác nhau." : "",
    status: counter % 11 === 0 ? "needs-review" : "draft",
  };
}

const files = { "_mau-0-3-thang.json": [], "_mau-3-12-thang.json": [], "_mau-12-36-thang.json": [], "_mau-nhieu-giai-doan.json": [] };
const fileOf = (id) => (+id.slice(1) <= 5 ? "_mau-0-3-thang.json" : +id.slice(1) <= 9 ? "_mau-3-12-thang.json" : "_mau-12-36-thang.json");
for (const st of man.stages) for (const cat of Object.keys(TOPICS)) files[fileOf(st.id)].push(make(cat, st.from, st.to, st.name, 0));
const spans = [["g01", "g04"], ["g05", "g08"], ["g09", "g12"]];
const stOf = (id) => man.stages.find((s) => s.id === id);
let k = 0;
for (const cat of Object.keys(TOPICS)) {
  const [a, b] = spans[k++ % 3];
  files["_mau-nhieu-giai-doan.json"].push(make(cat, stOf(a).from, stOf(b).to, `${stOf(a).name} đến ${stOf(b).name}`, 2));
  files["_mau-nhieu-giai-doan.json"].push(make(cat, 0, 1094, "0–3 tuổi", 3));
}
let total = 0;
for (const [f, arr] of Object.entries(files)) {
  writeFileSync(join(outDir, f), JSON.stringify(arr, null, 2) + "\n");
  total += arr.length; console.log(f, arr.length, "bài");
}
console.log("Tổng:", total);
