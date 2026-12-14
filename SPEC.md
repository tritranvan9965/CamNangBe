# Cẩm nang nuôi con theo ngày tuổi (0–3 tuổi)

Web cài được lên điện thoại (PWA), tiếng Việt, không cần đăng nhập, không cần máy chủ, không bước build
(HTML + CSS + JS thuần, dữ liệu là file JSON). Bố mẹ nhập ngày sinh của bé; app tính ngày tuổi và hiện các bài
học phù hợp ngày đó. **Mỗi ý trong bài phải có nguồn bấm vào kiểm tra được.**

## Nguyên tắc nguồn (quan trọng nhất)

1. Mỗi ý (`point`) gắn ít nhất một nguồn. Không tìm được nguồn thì **không viết ý đó**. Không viết từ trí nhớ.
2. Phải đã **mở và đọc trang nguồn** (WebFetch/WebSearch) trong phiên làm việc, rồi mới viết. Viết lại bằng lời của
   mình, không chép nguyên văn dài (tối đa một trích dẫn ngắn dưới 15 từ cho mỗi ý khi cần).
3. Nguồn được phép, ưu tiên từ trên xuống:
   - Bộ Y tế Việt Nam, Viện Dinh dưỡng Quốc gia, Chương trình Tiêm chủng mở rộng quốc gia, Bệnh viện Nhi Trung ương,
     Bệnh viện Nhi đồng 1/2, Hội Nhi khoa Việt Nam.
   - WHO, UNICEF (gồm Nurturing Care Framework, WHO Child Growth Standards, khuyến nghị nuôi con bằng sữa mẹ).
   - CDC ("Learn the Signs. Act Early" và trang mốc phát triển), AAP / HealthyChildren.org, NHS (nhs.uk),
     Mayo Clinic, Raising Children Network (Úc), Zero to Three.
   - Sách: chỉ khi ghi đủ tên sách, tác giả, năm, số trang/chương, và chỉ như nguồn bổ trợ; ưu tiên nguồn có link.
   - Không dùng: blog cá nhân, diễn đàn, bài quảng cáo sữa/thực phẩm, báo lá cải, bài không rõ tác giả hoặc cơ quan.
4. Khi các nguồn khác nhau (ví dụ Việt Nam và WHO khác nhau về một mốc), ghi cả hai nguồn trong `note` và nói rõ khác chỗ nào.
5. Bài sai hoặc nguồn chết thì đánh `"status": "needs-review"`, không giấu.
6. Mọi bài mang trạng thái `"status": "draft"` cho đến khi người dùng duyệt. App hiển thị nhãn "Bản nháp, chưa duyệt".
7. Nội dung y tế chỉ mang tính tham khảo, không thay bác sĩ. Dấu hiệu nguy hiểm phải nói rõ "đưa bé đi khám ngay".

## Giáo trình xương sống

Cấu trúc các giai đoạn và nhóm bài dựa trên, rồi điều chỉnh cho bố mẹ Việt Nam:
- CDC "Learn the Signs. Act Early": mốc 2, 4, 6, 9, 12, 15, 18, 24, 30, 36 tháng (vận động, ngôn ngữ, nhận thức, xã hội).
- WHO Nurturing Care Framework: sức khỏe, dinh dưỡng, chăm sóc đáp ứng, an toàn, học tập sớm.
- Lịch Tiêm chủng mở rộng quốc gia và lịch khám định kỳ của Bộ Y tế.
- Hướng dẫn nuôi con bằng sữa mẹ và ăn dặm của Viện Dinh dưỡng Quốc gia / WHO.

## Giai đoạn (ngày tuổi, tính từ ngày sinh = ngày 0)

| Mã | Ngày | Tên |
|---|---|---|
| g01 | 0–6 | Tuần đầu đời |
| g02 | 7–13 | Tuần 2 |
| g03 | 14–27 | Tuần 3–4 |
| g04 | 28–59 | Tháng thứ 2 |
| g05 | 60–89 | Tháng thứ 3 |
| g06 | 90–119 | Tháng thứ 4 |
| g07 | 120–179 | Tháng thứ 5–6 |
| g08 | 180–269 | Tháng thứ 7–9 |
| g09 | 270–364 | Tháng thứ 10–12 |
| g10 | 365–545 | 12–18 tháng |
| g11 | 546–729 | 18–24 tháng |
| g12 | 730–1094 | 2–3 tuổi |

Một bài có thể phủ nhiều giai đoạn (`day_from`, `day_to` tuỳ ý, nhưng nằm trong 0–1094).

## Nhóm bài (`category`)

`cham-soc` (ngủ, tắm, rốn, bế, vệ sinh, mặc), `dinh-duong` (sữa mẹ, sữa công thức, ăn dặm, lượng ăn, thực phẩm cần tránh),
`phat-trien` (mốc vận động, ngôn ngữ, nhận thức, cảm xúc; dấu hiệu cần theo dõi), `day-con` (kỹ năng nên tập,
trò chơi, cách tương tác, kỷ luật tích cực), `suc-khoe` (tiêm chủng, lịch khám, bệnh thường gặp, khi nào đi khám),
`an-toan` (ngủ an toàn, chống ngạt, té ngã, bỏng, đuối nước, ngồi xe).

## Định dạng dữ liệu

Mỗi file `content/*.json` là một **mảng bài**. Tên file và phạm vi cố định (xem `content/manifest.json`).

```json
{
  "id": "dd-sua-me-0-6t",
  "title": "Sữa mẹ là đủ trong 6 tháng đầu",
  "category": "dinh-duong",
  "day_from": 0,
  "day_to": 179,
  "summary": "Một đến hai câu, không có số liệu chưa dẫn nguồn.",
  "points": [
    {
      "text": "Một ý ngắn, tự đứng được, viết bằng lời của mình.",
      "sources": ["s1", "s2"],
      "kind": "tip",
      "warning": false
    }
  ],
  "sources": [
    {
      "id": "s1",
      "publisher": "WHO",
      "title": "Tên trang/tài liệu đúng như trên nguồn",
      "url": "https://...",
      "language": "en",
      "locator": "Mục hoặc trang nơi có ý này",
      "accessed": "2026-12-13"
    }
  ],
  "note": "Chỗ các nguồn khác nhau hoặc điều cần lưu ý (có thể để chuỗi rỗng).",
  "status": "draft"
}
```

- `kind` của point: `tip` (nên làm), `info` (kiến thức), `activity` (trò chơi, bài tập), `warning` (dấu hiệu nguy hiểm, `warning` = true).
- `id` duy nhất toàn bộ, dạng `<nhóm>-<chủ đề>-<tuổi>`, không dấu, gạch ngang.
- `source.id` chỉ cần duy nhất trong bài. `language`: `vi` hoặc `en`.
- Mỗi bài 3–8 ý. Mỗi giai đoạn nên có đủ các nhóm bài (trừ khi thật sự không có nguồn).
- Ngôn ngữ bài: tiếng Việt tự nhiên, xưng "bé", "bố mẹ"; số liệu ghi kèm đơn vị.

## Cấu trúc thư mục

```
index.html, app.css, app.js, sw.js, manifest.webmanifest, icons/
content/manifest.json          danh sách file nội dung
content/0-3-thang.json         g01–g05  (ngày 0–89)
content/3-12-thang.json        g06–g09  (ngày 90–364)
content/12-36-thang.json       g10–g12  (ngày 365–1094)
content/suc-khoe-tiem-chung.json   tiêm chủng, lịch khám, dấu hiệu nguy hiểm (mọi tuổi)
tools/validate.mjs             kiểm tra định dạng, trùng id, ý thiếu nguồn, khoảng ngày
tools/check-sources.mjs        kiểm tra link nguồn còn mở được
content/khung.json             lộ trình học: tab → chặng → bài học → mục → mã học liệu (sửa tay)
content/hoc-lieu.json          học liệu từ nguon/ (sinh bằng tools/tao-hoc-lieu.mjs)
tools/validate-khung.mjs       kiểm tra khung.json
```

## Giao diện (app)

- Phông: Be Vietnam Pro, chữ số 0-9 Inter đều cột (đoạn CSS ở `C:\Users\tritr\.claude\rules\phong-chu.md`). Làm theo skill `design-1`.
- Màn chính: "Bé hôm nay N ngày tuổi (X tháng Y tuần)", chọn nhóm bài, danh sách bài của ngày đó, nút xem tuần trước/sau,
  ô tìm kiếm, mục "Sắp tới" (bài của 1–2 tuần tới).
  Khung lớn "Bé hôm nay…" chỉ ở Trang chủ; các tab nội dung hiện một dải ngắn (tên bé, ngày tuổi, nút tuần trước/sau).
- Lộ trình học: lọc theo nguồn bằng một nút lọc (bấm mới mở danh sách nguồn). Mỗi học liệu có nhãn duyệt nhỏ trước tên:
  chấm than vàng là chưa duyệt, tích xanh là Tri đã duyệt; thêm nhãn chuyên gia duyệt, cần sửa, không nên làm theo
  (ghi trong `duyet` của `content/khung.json`). Lưu ý theo khuyến cáo hiện nay thu gọn, bấm mới mở.
- Bài: mỗi ý có chỉ số [1][2]; bấm hiện nguồn (đơn vị, tên, mục, link mở tab mới, ngày truy cập).
  Cuối bài có danh sách nguồn đầy đủ. Bài có `status` là `draft` mang nhãn chấm than vàng (chưa duyệt).
- Lưu ngày sinh trong localStorage (bọc try/catch); cho nhập nhiều bé. Chạy offline (service worker). Đọc tốt trên điện thoại.
- Có trang "Về nguồn" nêu nguyên tắc nguồn ở trên và lời tuyên bố không thay bác sĩ.
- Lộ trình học (tab Chăm sóc, Dinh dưỡng, Giáo dục): tên bài, câu hỏi, bố cục và thứ tự do cẩm nang dựng; video, ảnh,
  phần sách từ nhiều nguồn được xếp vào từng mục. Lọc được theo nguồn, và xem trọn khóa của một nguồn.
  Video mạng xã hội chỉ là học liệu tham khảo, không thay nguồn chính thống ở trên; lời khuyên cũ hoặc trái khuyến cáo hiện nay
  phải có ghi chú kèm nguồn chính thống.
