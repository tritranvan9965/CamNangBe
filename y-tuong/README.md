# Sổ ý tưởng nội dung

Nơi gom mọi ý cho bài trong Cẩm nang bé, kể cả ý còn lẻ tẻ, chưa đủ để viết.
Ý ở đây **chưa phải nội dung của app**: app chỉ đọc bài trong `content/*.json`.

## Quy trình 4 bước

| Bước | Tên | Việc làm | Ai làm |
|---|---|---|---|
| 1 | Ghi nhận | Ghi ý vào sổ: nguồn gợi ý, ngày ghi, tuổi của bé, nhóm bài, ý chính (viết lại bằng lời của mình). Chưa viết bài. | Tri gửi, Claude ghi |
| 2 | Gom chủ đề | Gom các ý cùng chủ đề và cùng độ tuổi thành một bài dự kiến. Khi đủ ý thì báo Tri, hoặc Tri bảo "viết bài Y…". | Claude |
| 3 | Soạn nháp | Viết bài theo khung trong [SPEC.md](../SPEC.md): tìm nguồn tin cậy, mở đọc, gắn link cho từng ý; ghi rõ chỗ còn thiếu. Bài vào `content/` với `"status": "draft"`. | Claude |
| 4 | Duyệt | Tri xem, sửa, bổ sung. Bài đạt thì đổi sang `"status": "approved"` và hiện trong app không còn nhãn nháp. | Tri |

**Nguồn gợi ý khác nguồn của bài.** Video TikTok, bài Facebook, ghi chú của Tri chỉ gợi ra chủ đề.
Mỗi ý trong bài vẫn phải có nguồn được phép theo mục "Nguyên tắc nguồn" của SPEC (Bộ Y tế, WHO, CDC, AAP, NHS…).
Ý nào không tìm được nguồn tin cậy thì không đưa vào bài, chỉ để lại ghi chú ở đây.

## Cách ghi một ý

- **Mã:** `Y` + số thứ tự (Y001, Y002…), không đổi khi ý chuyển bước.
- **Tuổi của bé:** khoảng ngày tuổi như `day_from`–`day_to` trong SPEC, kèm mã giai đoạn (g01–g12).
- **Nhóm:** một trong 6 nhóm của SPEC: `cham-soc`, `dinh-duong`, `phat-trien`, `day-con`, `suc-khoe`, `an-toan`.
  Ý chưa hợp nhóm nào thì ghi `(chưa có nhóm)` để Tri quyết.
- **Bước:** 1 Ghi nhận, 2 Gom chủ đề, 3 Soạn nháp, 4 Duyệt, hoặc `Dừng` (kèm lý do).
- **Bài dự kiến:** khi gom chủ đề thì ghi `id` bài sẽ viết, ví dụ `cham-soc-tam-be-0-27n`.

## Bảng ý tưởng

| Mã | Ý chính | Tuổi (ngày) | Nhóm | Bước | Nguồn gợi ý |
|---|---|---|---|---|---|
| Y001 | Tắm cho bé sơ sinh đúng cách | 0–27 (g01–g03) | cham-soc | 1 Ghi nhận | [K01](#k01) |
| Y002 | Giúp sữa về và đủ sữa trong những tuần đầu | 0–59 (g01–g04) | dinh-duong | 1 Ghi nhận | [K01](#k01) |
| Y003 | Tắc tia sữa: dấu hiệu, xử lý tại nhà, khi nào phải đi khám | 0–364 (g01–g09) | dinh-duong | 1 Ghi nhận | [K01](#k01) |
| Y004 | Chăm sóc mẹ sau sinh | 0–41 | (chưa có nhóm) | Dừng: chờ Tri quyết | [K01](#k01) |

## Chi tiết từng ý

### Y001. Tắm cho bé sơ sinh đúng cách

- Ngày ghi: 2026-12-13
- Tuổi: ngày 0–27 (g01–g03)
- Nhóm: `cham-soc`
- Bước: 1 Ghi nhận
- Nguồn gợi ý: [K01](#k01), phần giới thiệu kênh nêu "tắm bé chuẩn y khoa" là việc chính.
- Ý chính: bố mẹ mới thường sợ tắm cho bé. Bài nên trả lời: chuẩn bị gì trước khi tắm, nước ấm bao nhiêu là vừa,
  tắm theo thứ tự nào, giữ ấm và lau khô ra sao, tắm mấy lần một tuần.
- Ghi chú: có thể gộp với vệ sinh rốn khi rốn chưa rụng (ý của Claude, chưa có trong gợi ý).

### Y002. Giúp sữa về và đủ sữa trong những tuần đầu

- Ngày ghi: 2026-12-13
- Tuổi: ngày 0–59 (g01–g04)
- Nhóm: `dinh-duong`
- Bước: 1 Ghi nhận
- Nguồn gợi ý: [K01](#k01), tên kênh có "kích sữa".
- Ý chính: những việc giúp sữa về sớm và đủ cho bé (cho bú sớm, cho bú thường, bé ngậm bắt vú đúng),
  và cách biết bé đã bú đủ.
- Ghi chú: kênh làm dịch vụ "kích sữa"; bài chỉ dùng hướng dẫn của Bộ Y tế, Viện Dinh dưỡng, WHO, UNICEF,
  không nhắc tới dịch vụ hay sản phẩm.

### Y003. Tắc tia sữa: dấu hiệu, xử lý tại nhà, khi nào phải đi khám

- Ngày ghi: 2026-12-13
- Tuổi: ngày 0–364 (g01–g09), hay gặp nhất ở những tuần đầu
- Nhóm: `dinh-duong`
- Bước: 1 Ghi nhận
- Nguồn gợi ý: [K01](#k01), phần giới thiệu kênh nêu "thông tắc tia sữa không đau".
- Ý chính: nhận ra tắc tia sữa sớm, những việc mẹ tự làm được ở nhà, và dấu hiệu chuyển sang viêm vú
  (sốt, vùng vú đỏ nóng đau) thì phải đi khám ngay.
- Ghi chú: bài về sức khỏe của mẹ nhưng ảnh hưởng thẳng tới việc bé bú, nên tạm xếp vào `dinh-duong`.
  Cần ít nhất một ý `warning`.

### Y004. Chăm sóc mẹ sau sinh

- Ngày ghi: 2026-12-13
- Tuổi: khoảng 6 tuần đầu sau sinh
- Nhóm: (chưa có nhóm)
- Bước: Dừng, chờ Tri quyết
- Nguồn gợi ý: [K01](#k01), phần giới thiệu kênh nêu "chăm sóc mẹ sau sinh".
- Ý chính: phục hồi của mẹ sau sinh (vết khâu, sản dịch, nghỉ ngơi, tâm trạng).
- Ghi chú: SPEC hiện chỉ viết cho bé 0–3 tuổi, chưa có nhóm cho mẹ. Tri quyết có thêm nhóm "Mẹ sau sinh" hay bỏ ý này.

## Kênh và nguồn gợi ý đã xem

### K01

- Kênh: TikTok "Duyên tắm bé _kích sữa", https://www.tiktok.com/@userx54695c58d
- Ngày xem: 2026-12-13, Tri gửi.
- Kênh là gì: người làm dịch vụ tắm bé, thông tắc tia sữa và chăm sóc mẹ sau sinh tại nhà ở TP.HCM và Bình Dương.
  Khoảng 53 nghìn người theo dõi. Không phải cơ quan y tế; "chuẩn y khoa" là lời kênh tự giới thiệu.
- Nhắm tuổi: mẹ mới sinh và bé trong tháng đầu.
- Đã xem được: tên kênh, phần giới thiệu, số người theo dõi.
- Chưa xem được: danh sách video. Khi chưa đăng nhập, TikTok báo lỗi ở mục video (thử Mới nhất, Phổ biến, Cũ nhất),
  và tìm trên web không ra video nào của kênh. Ý ở trên chỉ lấy từ phần giới thiệu.
- Dùng thế nào: hợp để gợi chủ đề cho nhóm `cham-soc` và `dinh-duong` ở giai đoạn g01–g04.
  Muốn khai thác sâu hơn thì Tri gửi link từng video (kèm vài dòng nội dung) để ghi thêm ý.
