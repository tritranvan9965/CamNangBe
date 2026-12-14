// Tạo content/hoc-lieu.json: danh mục rút gọn mọi học liệu trong kho nguon/ để app đọc.
// File này sinh tự động, đừng sửa tay. Sửa nhãn trong nguon/ (hoặc ghi chú sách ở bảng GHI_CHU_SACH dưới đây) rồi chạy lại:
//   node tools/tao-hoc-lieu.mjs
// Học liệu được gắn vào bài ở content/khung.json (trường "items" của từng mục, dạng "<nguồn>:<mã>").
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ROOT, CONTENT } from "./du-lieu.mjs";

const NGUON = join(ROOT, "nguon");
const REPO_BLOB = "https://github.com/tritranvan9965/CamNangBe/blob/main/nguon/";

// Các nguồn trong kho. "role": goi-y = chỉ là gợi ý, chưa ai kiểm chứng lời khuyên bên trong.
const SOURCES = [
  {
    id: "tt", dir: "tiktok-duyen-tam-be", kind: "tiktok",
    name: "TikTok “Duyên tắm bé _kích sữa”", short: "Duyên tắm bé",
    url: "https://www.tiktok.com/@userx54695c58d",
    about: "Video ngắn hướng dẫn bố mẹ chăm bé sơ sinh và cho con bú. Mạng xã hội: chỉ là gợi ý, lời khuyên trong video chưa được kiểm chứng.",
  },
  {
    id: "yho", dir: "youtube-yhovideohocvuichobe", kind: "youtube",
    name: "YouTube “Yho - Video Học Vui cho Bé”", short: "Yho",
    url: "https://www.youtube.com/@yhovideohocvuichobe",
    about: "Video cho bé xem: tập nói, hát, màu sắc, số, chữ cái, con vật. Kênh ghi hợp bé 1–4 tuổi.",
  },
  {
    id: "pico", dir: "youtube-picodayroi", kind: "youtube",
    name: "YouTube “Pico Đây Rồi”", short: "Pico",
    url: "https://www.youtube.com/@picodayroi",
    about: "Hoạt hình cho bé xem: trái cây, rau củ, con vật, xe cộ, màu sắc, bài hát. Kênh ghi hợp bé tuổi mầm non và mẫu giáo.",
  },
  {
    id: "ddm", dir: "sach-dinh-duong-me-cho-con-bu", kind: "sach",
    name: "Sách “Dinh dưỡng cho mẹ trong thời kỳ cho con bú” (Thực phẩm Cộng đồng, 2017)", short: "Sách Dinh dưỡng mẹ",
    url: null,
    about: "Bản dịch từ các bài BabyCenter viết năm 2016, số liệu theo khuyến cáo của Mỹ. Một số số liệu đã cũ. Ở đây chỉ có tóm tắt bằng lời của mình.",
  },
  {
    id: "dcdo", dir: "sach-de-con-duoc-om-1", kind: "sach",
    name: "Sách “Để con được ốm” tập 1 (Uyên Bùi, BS. Nguyễn Trí Đoàn, NXB Thế Giới, 2016)", short: "Sách Để con được ốm",
    url: null,
    about: "Sách của một bác sĩ Nhi Việt Nam viết cho bố mẹ có con 0–2 tuổi. Đã 10 năm, vài lời khuyên đã đổi. Ở đây chỉ có tóm tắt bằng lời của mình.",
  },
];

// Ghi chú cho đơn vị sách đã cũ: nói rõ khuyến cáo hiện hành khác sách chỗ nào.
// Chỉ ghi điều đã mở trang hiện hành để đọc (ngày đọc ghi trong nguon/<sách>/dan-y.md).
const GHI_CHU_SACH = {
  "DDM-06": {
    text: "Thời hạn trữ sữa trong sách đã cũ. CDC hiện khuyên: nhiệt độ phòng (đến 25 °C) tối đa 4 giờ, ngăn mát tối đa 4 ngày, ngăn đá tốt nhất trong 6 tháng (tối đa 12 tháng); sữa bé bú dở dùng trong 2 giờ rồi bỏ.",
    src: { publisher: "CDC", title: "Breast Milk Storage and Preparation", url: "https://www.cdc.gov/breastfeeding/breast-milk-preparation-and-storage/handling-breastmilk.html", accessed: "2026-12-13" },
  },
  "DDM-09": {
    text: "Danh sách cá trong sách theo bản 2004/2014. FDA sửa lại năm 2021: người cho con bú ăn khoảng 227–340 g hải sản ít thủy ngân mỗi tuần, nhóm cá cần tránh nay có 7 loại. Danh sách là cá ở Mỹ, cần đối chiếu cá phổ biến ở Việt Nam.",
    src: { publisher: "FDA", title: "Advice about Eating Fish", url: "https://www.fda.gov/food/consumers/advice-about-eating-fish", accessed: "2026-12-13" },
  },
  "DDM-10": {
    text: "Sách cho phép tới 2 ly bia trong 24 giờ. CDC hiện nói không uống là an toàn nhất, nếu uống thì tối đa 1 ly chuẩn mỗi ngày và chờ ít nhất 2 giờ sau mỗi ly mới cho bú.",
    src: { publisher: "CDC", title: "Alcohol and Breastfeeding", url: "https://www.cdc.gov/breastfeeding-special-circumstances/hcp/vaccine-medication-drugs/alcohol.html", accessed: "2026-12-13" },
  },
  "DCDO-04": {
    text: "Phần so sánh các loại vaccine phế cầu là của năm 2016; nay có thêm loại mới. Lấy theo lịch tiêm và loại vaccine đang có ở Việt Nam.",
  },
  "DCDO-13": {
    text: "Sách khuyên trẻ dị ứng đạm sữa bò dùng sữa đậu nành; nay thường dùng sữa thủy phân toàn phần. Cần đối chiếu trước khi dùng.",
  },
  "DCDO-14": {
    text: "Lời khuyên về mẹ nhiễm HIV cho con bú đã cũ; WHO và CDC hiện có hướng dẫn khác khi mẹ đang điều trị. Hỏi bác sĩ.",
  },
  "DCDO-15": {
    text: "Sách khuyên kiêng lòng trắng trứng, hải sản lúc mới ăn dặm. AAP hiện nói không có bằng chứng rằng cho muộn các món dễ dị ứng (trứng, đậu phộng, sữa, mè) giúp phòng dị ứng; bé thường sẵn sàng ăn dặm khoảng 6 tháng. Bé có nguy cơ dị ứng cao thì hỏi bác sĩ về thời điểm.",
    src: { publisher: "AAP (HealthyChildren.org)", title: "When to Introduce Egg, Peanut Butter and Other Common Food Allergens to Your Baby", url: "https://www.healthychildren.org/English/healthy-living/nutrition/Pages/When-to-Introduce-Egg-Peanut-Butter-and-Other-Common-Food-Allergens-to-Your-Baby-Food-Allergy-Prevention-Tips.aspx", accessed: "2026-12-14" },
  },
  "DCDO-23": {
    text: "Sách coi nước dừa là cách bù nước dễ nhất; hướng dẫn hiện nay dùng dung dịch bù nước ORS làm chính. Cần đối chiếu cách pha ORS và kẽm với Bộ Y tế, WHO.",
  },
  "DCDO-24": {
    text: "Sách khuyên dùng sữa đậu nành khi bé dị ứng đạm sữa bò mà không bú mẹ được; hướng dẫn hiện nay thường dùng sữa thủy phân toàn phần.",
  },
  "DCDO-25": {
    text: "Sách ghi mật ong cho ho từ 2 tuổi và nhấn mạnh thuốc ho dưới 2 tuổi. AAP hiện nói: thuốc ho cảm không kê đơn không dùng dưới 4 tuổi; mật ong có thể dùng từ 1 tuổi; không bao giờ cho mật ong dưới 1 tuổi.",
    src: { publisher: "AAP (HealthyChildren.org)", title: "Coughs and Colds: Medicines or Home Remedies?", url: "https://www.healthychildren.org/English/Health-Issues/Conditions/Chest-Lungs/Pages/Coughs-and-Colds-Medicines-or-Home-Remedies.aspx", accessed: "2026-12-14" },
  },
};

// Tiêu đề viết lại cho bài hỏi đáp (mô tả gốc bắt đầu bằng tên người hỏi, khó tách tự động).
const TIEU_DE_HOI_DAP = {
  "7682204308590447892": "Phải tập cho con bú thì mới có sữa",
  "7717080652109073684": "Núm trợ ti loại nào dùng được",
  "7713006531041643796": "Đồ dùng cho mẹ bầu",
  "7692569970202381589": "Trả lời câu hỏi của người xem (chưa rõ chủ đề)",
  "7691464235578084628": "Cách cho bé hết nấc cụt",
  "7689235875082915124": "Trả lời câu hỏi của người xem (chưa rõ chủ đề)",
  "7687753413928520980": "Bài tập giúp bé tự ngủ",
  "7686639960048340245": "Vỗ ợ cho trẻ sơ sinh như vậy có an toàn không",
  "7683682456356048149": "Hậu quả của việc bú sai khớp ngậm",
  "7683320276461030676": "Bé không ợ thì cho tập nằm sấp",
  "7681538369641319700": "Cách lật bé lại",
  "7681447143407734036": "Thường xuyên tập vận động cho con",
  "7681083403533389076": "Để con được bú trọn sữa non",
  "7680704181212073237": "Vỗ mãi bé không ợ thì làm sao",
  "7680704046478462228": "Chưa rụng rốn đã vỗ ợ hơi được chưa",
  "7679758017620970772": "Cách vỗ ợ đúng cách",
  "7675508721010740500": "Cách cho con bú nằm",
  "7673775681020431637": "Tắm bé sao cho bé đỡ giật mình",
  "7673297014632795413": "Cách hạn chế hăm",
  "7673281245584919828": "Tập vận động cho bé",
  "7672541292571675924": "Thử đặt bé nằm theo cách này",
  "7672540458676981012": "Cách lật bé ngược lại",
  "7672540436698877205": "Tập vỗ ợ hơi cho bé",
  "7672540329244970260": "Chăm vết mổ sau sinh",
  "7671803396621470996": "Đi sinh có nên mang máy hút sữa không",
  "7671803184180022549": "Vỗ ợ hơi và dỗ bé nín",
  "7671802715424541972": "Các cách vỗ ợ đơn giản",
  "7671459129495506196": "Rèn con ngủ đúng giấc",
  "7670697294224084244": "Cách vỗ ợ hơi đơn giản",
  "7670378770024516885": "Tắm bé có sợ nước vào tai không",
  "7670318097039035669": "Tắm xong mát xa giảm đầy hơi, chướng bụng",
  "7670132575075142932": "Giảm vòng 2 cho mẹ",
  "7669957240413048084": "Ăn đồ nếp có dễ tắc tia sữa không",
  "7669953866527509781": "Bé ngậm sai khớp ngậm",
  "7669937017261755668": "Tắm bé: thả lỏng tay, đỡ bé đúng tư thế",
  "7669584386840431892": "Rỉ ối cuối thai kỳ",
  "7669582192804171029": "Cách xử lý khi đầu ti bị tụt",
  "7669572447334714644": "Cách xử lý cương sữa sinh lý",
  "7668927967912791317": "Cách tắm bé"
};

// Mô tả dài như một đoạn văn: đặt tên ngắn cho dễ đọc (nội dung giữ nguyên ở link gốc).
const TIEU_DE_NGAN = {
  "7669720458920561940": "Cương sữa sinh lý: cách xử lý",
  "7668101273400462612": "Bé hay ưỡn người, ngửa đầu ra sau",
  "7670422820521905428": "Hút sữa bằng máy: đặt phễu, chọn chế độ",
  "7670422404258123028": "Cách vắt sữa bằng tay (tay hình chữ C)",
  "7668223771106397460": "Bú đêm: không phải bé cựa mình là đói",
  "7667835430460525845": "Cữ bú đầu tiên và nứt đầu ti",
  "7674037217647463700": "3 công dụng của tummy time"
};

const fold = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d");

// Mô tả TikTok: bỏ thẻ #, bỏ tên người hỏi (“Trả lời @abc …” thành “Hỏi đáp: …”), gọn khoảng trắng.
function cleanTikTok(s) {
  let t = String(s || "").replace(/#\S+/g, " ");
  let qa = false;
  t = t.replace(/^\s*Trả lời\s+@\S+(\s+\S*[^\p{L}\p{N}\s]\S*)*/u, () => { qa = true; return ""; });
  t = t.replace(/@\S+/g, " ").replace(/\s+/g, " ").trim();
  t = t.replace(/^[-–:,.\s]+/, "").replace(/^caption:\s*/i, "");
  if (t.length > 140) t = t.slice(0, 137).replace(/\s+\S*$/, "") + "…";
  if (!t) t = "(không có mô tả)";
  return (qa ? "Hỏi đáp: " : "") + t.charAt(0).toUpperCase() + t.slice(1);
}

// Tiêu đề YouTube: bỏ phần đuôi quảng bá kênh sau dấu | thứ hai, bỏ thẻ #.
function cleanYouTube(s) {
  let parts = String(s || "").replace(/#\S+/g, " ").split("|").map((x) => x.trim()).filter(Boolean);
  parts = parts.filter((p) => !/^(giáo dục sớm|early learning)/i.test(p));
  return parts.slice(0, 2).join(" · ").replace(/\s+/g, " ").trim();
}

const SKIP_TT = new Set(["quang-cao", "quang-ba-dich-vu", "doi-thuong", "khong-lien-quan", "khong-ro"]);

function readJson(p) { return JSON.parse(readFileSync(p, "utf8")); }

// Đọc bảng đơn vị sách trong README: | [MÃ](dan-y.md#ma) | Đơn vị | Trang | Liên quan | Nhóm | Tuổi | … | Gợi ý dùng |
function bookUnits(src) {
  const md = readFileSync(join(NGUON, src.dir, "README.md"), "utf8");
  const out = [];
  for (const line of md.split("\n")) {
    const m = /^\|\s*\[([A-Z]+-\d+)\]\(dan-y\.md#([a-z0-9-]+)\)\s*\|(.*)\|\s*$/.exec(line);
    if (!m) continue;
    const cells = m[3].split("|").map((c) => c.trim());
    const use = cells[cells.length - 1].replace(/\*\*/g, "");
    const lienQuan = cells[2] || "";
    let flag = "dung-duoc";
    if (/Không hợp/i.test(use) && !/Dùng được/i.test(use)) flag = "khong-hop";
    else if (/Cũ/i.test(use)) flag = "cu";
    else if (/Đối chiếu/i.test(use)) flag = "doi-chieu";
    const note = GHI_CHU_SACH[m[1]];
    out.push({
      ref: src.id + ":" + m[1], src: src.id, kind: "sach", code: m[1],
      title: cells[0].replace(/\*\*/g, ""),
      pages: cells[1],
      url: REPO_BLOB + src.dir + "/dan-y.md#" + m[2],
      me: /^Mẹ(?!→)/.test(lienQuan) || /\(mẹ\)/.test(cells[3] || ""),
      flag, flag_text: use,
      ...(note ? { flag_note: note.text } : {}),
      ...(note && note.src ? { flag_src: note.src } : {}),
    });
  }
  return out;
}

const items = [];
for (const src of SOURCES) {
  if (src.kind === "sach") { items.push(...bookUnits(src)); continue; }
  const data = readJson(join(NGUON, src.dir, "du-lieu.json"));
  for (const b of data.bai) {
    if (src.kind === "tiktok") {
      if (SKIP_TT.has(b.loai)) continue;
      items.push({
        ref: src.id + ":" + b.id, src: src.id, kind: b.loai_bai === "anh" ? "anh" : "video",
        title: TIEU_DE_HOI_DAP[b.id] ? "Hỏi đáp: " + TIEU_DE_HOI_DAP[b.id] : (TIEU_DE_NGAN[b.id] || cleanTikTok(b.mo_ta_nguyen_van)), url: b.link, date: b.ngay_dang,
        views: b.luot_xem || null, qa: b.loai === "hoi-dap",
        me: b.doi_tuong === "me", y: b.y_tuong || [],
      });
    } else {
      items.push({
        ref: src.id + ":" + b.id, src: src.id, kind: b.thoi_luong === "Short" ? "short" : "video",
        title: cleanYouTube(b.tieu_de), url: b.link,
        date: b.ngay_dang || null, date_est: b.ngay_dang ? null : (b.ngay_dang_uoc || null),
        dur: b.thoi_luong === "Short" ? null : b.thoi_luong, views: b.luot_xem || null,
        topics: b.chu_de || [],
      });
    }
  }
}

for (const it of items) for (const k of Object.keys(it)) if (it[k] === null || it[k] === false || (Array.isArray(it[k]) && !it[k].length)) delete it[k];

const out = {
  note: "Sinh tự động bởi tools/tao-hoc-lieu.mjs từ thư mục nguon/. Đừng sửa tay.",
  sources: SOURCES.map(({ dir, ...s }) => ({ ...s, folder: "nguon/" + dir, count: items.filter((i) => i.src === s.id).length })),
  items,
};
writeFileSync(join(CONTENT, "hoc-lieu.json"), JSON.stringify(out, null, 0).replace(/\},\{"ref"/g, '},\n{"ref"') + "\n");
console.log("Đã ghi content/hoc-lieu.json:", out.sources.map((s) => s.id + " " + s.count).join(", "));
