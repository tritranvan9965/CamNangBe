# Kho học liệu: YouTube "Pico Đây Rồi"

Kho này ghi lại **mọi video** của kênh YouTube [@picodayroi](https://www.youtube.com/@picodayroi) để tra cứu sau.
Đây là nguồn **gợi ý**, không phải nguồn để viết bài: nội dung bài trong app vẫn phải lấy từ nguồn y tế theo SPEC.
Chưa có gì trong kho này được đưa lên web.

- Thu thập: 13/12/2026, xem trang kênh (tab Video và tab Shorts) và trang 2 video mới nhất, không cần đăng nhập.
- Số video: **72** (cả kênh): 53 video dài (từ khoảng 1 phút 40 giây đến 13 phút) và 19 Shorts. Kênh khoảng 21 nghìn người đăng ký.
- Dữ liệu đầy đủ: [du-lieu.json](du-lieu.json) và [du-lieu.csv](du-lieu.csv).
- Ý tưởng rút ra nằm ở [sổ ý tưởng](../../y-tuong/README.md), mục K03.

## Kênh này là gì

Hoạt hình **cho bé xem**: nhân vật Pico (và chị Min) cùng bé nhận biết trái cây, rau củ, con vật, côn trùng, xe cộ, màu sắc, quần áo,
hát bài hát và chơi đố vui. Không dạy bố mẹ. Kênh tự ghi video hợp bé tuổi mầm non và mẫu giáo.
Không thấy quảng cáo sản phẩm trong tiêu đề hay mô tả đã đọc.
Mọi video thuộc nhóm `phat-trien`, đối tượng `be`, loại `video-cho-be-xem`, không video nào có nhãn `me`.

| Trường | Nghĩa |
|---|---|
| `stt` | Thứ tự trong kho, mới nhất trước |
| `id`, `link` | Mã video và đường dẫn |
| `kenh`, `tac_gia` | Tên tài khoản và tên kênh |
| `tieu_de` | Tiêu đề, chép nguyên văn |
| `thoi_luong` | Độ dài video |
| `ngay_dang` | Ngày đăng chính xác, đọc từ trang video. Chỉ có ở video đã mở trang |
| `ngay_dang_uoc` | Ngày đăng ước từ trang kênh ("2 tháng trước" thành "khoảng 10/2026"). YouTube ghi "1 năm trước" cho mọi video đăng 12 đến 23 tháng trước, nên các video này chỉ biết là khoảng 12/2024–12/2025 |
| `mo_ta` | Tóm tắt mô tả của video, viết lại ngắn gọn (mô tả gốc dài, chủ yếu là lời giới thiệu). Chỉ có ở video đã mở trang |
| `luot_xem`, `luot_xem_chinh_xac` | Lượt xem ngày 13/12/2026. Số chính xác ở video đã mở trang, còn lại làm tròn như trang kênh |
| `ban_chep_loi` | Video có bản chép lời (transcript) không: `có`, `không`, hoặc `chưa kiểm tra` |
| `nhan`, `nhom`, `doi_tuong`, `tuoi`, `tuoi_nguon`, `loai` | Như kho TikTok. `tuoi_nguon` là `mô tả`, `tiêu đề` hoặc `ước theo kênh` |
| `chu_de` | `trai-cay-rau-cu`, `nau-an`, `con-vat`, `mau-sac`, `so-dem`, `chu-cai`, `hinh-khoi`, `phuong-tien`, `quan-ao`, `bai-hat`, `le-tet` (Trung thu, Giáng sinh), `kham-pha` (mặt trời, đi biển, bóng bay...) |
| `y_tuong` | Mã ý trong sổ ý tưởng |

## Giới hạn cần biết

- **Ngày đăng chính xác, mô tả và bản chép lời mới có ở 2 video mới nhất** (đăng 15/8 và 21/8/2026). Cả hai đều có phụ đề;
  video "Quả gì, làm món gì?" có mục bản chép lời. Mô tả theo một khuôn: giới thiệu, danh sách "video giúp bé", tuổi phù hợp, lời mời đăng ký kênh.
- Video dài khác có ngày ước theo trang kênh. 23 video ghi "1 năm trước" chỉ biết là khoảng 12/2024–12/2025.
- **Shorts không có ngày đăng** vì trang Shorts không ghi ngày; `thoi_luong` ghi `Short`, link dạng /shorts/.
- Một số Shorts là đoạn cắt từ video dài (ví dụ "Niềm Vui Đêm Trung Thu" có cả bản dài và bản Short).
- Nhãn do Claude gắn tự động theo tiêu đề, chưa ai duyệt.
- Kênh tắt bình luận ở các video đã mở.

## Thống kê theo chủ đề

Một video có thể thuộc nhiều chủ đề.

| Chủ đề | Số video |
|---|---|
| `trai-cay-rau-cu` | 21 |
| `con-vat` | 19 |
| `phuong-tien` | 10 |
| `bai-hat` | 8 |
| `mau-sac` | 8 |
| `kham-pha` | 7 |
| `le-tet` | 5 |
| `nau-an` | 4 |
| `quan-ao` | 3 |
| `so-dem` | 2 |
| `hinh-khoi` | 1 |
| `chu-cai` | 1 |

## Danh sách

| STT | Ngày đăng | Tiêu đề | Dài | Lượt xem | Chủ đề | Ý | Link |
|---|---|---|---|---|---|---|---|
| 1 | 2026-08-21 | Quả gì, làm món gì? / Học Và Làm Món Ngon Từ Trái Cây / Giáo Dục Sớm Cho Trẻ | 6:21 | 65 nghìn | trai-cay-rau-cu, nau-an | Y029, Y031, Y032 | [mở](https://www.youtube.com/watch?v=76tqgY20oBY) |
| 2 | 2026-08-15 | Món gì đây? / Học Và Làm Món Ngon Từ Trái Cây / Giáo Dục Sớm Cho Trẻ | 3:19 | 37 nghìn | trai-cay-rau-cu, nau-an | Y029, Y031, Y032 | [mở](https://www.youtube.com/watch?v=H0KevDsJxR0) |
| 3 | khoảng 08/2026 | Bài Hát Cùng Vào Bếp / Học Và Làm Món Ngon Từ Trái Cây / Giáo Dục Sớm Cho Trẻ | 3:19 | 40 nghìn | trai-cay-rau-cu, nau-an, bai-hat | Y029, Y030, Y031, Y032 | [mở](https://www.youtube.com/watch?v=F3wy67sq8VA) |
| 4 | khoảng 08/2026 | Bài Hát Học Tên Các Loại Quần Áo Cùng Pico và Min / Giáo Dục Sớm Cho Trẻ | 4:41 | 45 nghìn | quan-ao, bai-hat | Y029, Y030, Y031 | [mở](https://www.youtube.com/watch?v=WrTZGiUmEeI) |
| 5 | khoảng 08/2026 | 👗 Hôm Nay Mặc Gì? / Cùng Pico và Min Học Tên Các Loại Quần Áo / Giáo Dục Sớm Cho Trẻ | 2:24 | 15 nghìn | quan-ao | Y029, Y031 | [mở](https://www.youtube.com/watch?v=QdUX6HV1Gxg) |
| 6 | khoảng 08/2026 | 👕 Mặc Gì Đây? / Cùng Pico Học Tên Các Loại Quần Áo / Giáo Dục Sớm Cho Trẻ | 2:14 | 37 nghìn | quan-ao | Y029, Y031 | [mở](https://www.youtube.com/watch?v=QG7EhTySPZ0) |
| 7 | khoảng 07/2026 | Thế Giới Động Vật Cho Bé / Khám Phá Động Vật Rừng, Biển, Nông Trại & Côn Trùng Cùng Pico | 41:42 | 95 nghìn | con-vat | Y029, Y031 | [mở](https://www.youtube.com/watch?v=xa-6_CCb-TU) |
| 8 | khoảng 07/2026 | Ai Trốn Trong Khu Rừng? Khám Phá Côn Trùng Cùng Pico / Trọn bộ | 8:23 | 153 nghìn | con-vat | Y029, Y031 | [mở](https://www.youtube.com/watch?v=prWCOYM0M6Q) |
| 9 | khoảng 07/2026 | Ai đốt Pico? Khám Phá Côn Trùng Cùng Pico / TẬP 05 | 3:30 | 135 nghìn | con-vat | Y029, Y031 | [mở](https://www.youtube.com/watch?v=q6BtS9vOoGo) |
| 10 | khoảng 07/2026 | Ai Đang Trốn Trong Khu Rừng? Khám Phá Côn Trùng Cùng Pico / TẬP 04 | 5:15 | 148 nghìn | con-vat | Y029, Y031 | [mở](https://www.youtube.com/watch?v=RRH9xFeFgos) |
| 11 | khoảng 06/2026 | Khám Phá Động Vật Rừng Cùng Pico / FULL 3 TẬP / Bé Học Tên Các Con Vật. | 12:48 | 195 nghìn | con-vat | Y029, Y031 | [mở](https://www.youtube.com/watch?v=Jl-ZsL6Scns) |
| 12 | khoảng 06/2026 | Ai Đang Ẩn Nấp? Khám Phá Động Vật Rừng Cùng Pico / Tập 3 | 4:41 | 189 nghìn | con-vat | Y029, Y031 | [mở](https://www.youtube.com/watch?v=CWDAOD-VRIQ) |
| 13 | khoảng 06/2026 | 🌳 Khu Rừng Bí Ẩn! Khám Phá Động Vật Rừng Cùng Pico | 4:15 | 108 nghìn | con-vat | Y029, Y031 | [mở](https://www.youtube.com/watch?v=uxVQ-eN6pW4) |
| 14 | khoảng 06/2026 | Ai Đang Trốn Trong Rừng? Khám Phá Động Vật Rừng Cùng Pico / Tập 1 | 4:35 | 746 nghìn | con-vat | Y029, Y031 | [mở](https://www.youtube.com/watch?v=E0HvMaZXrSc) |
| 15 | khoảng 06/2026 | Bé Thích Gì? 🍎 Học Trái Cây và Rau Củ Cùng Pico / Giáo Dục Sớm Cho Trẻ | 9:53 | 844 nghìn | trai-cay-rau-cu | Y029, Y031, Y032 | [mở](https://www.youtube.com/watch?v=qczdKkuKbaA) |
| 16 | khoảng 05/2026 | Bé Thích Gì? Phần 3 🍎 Học Trái Cây Cùng Pico / Giáo Dục Sớm Cho Bé | 3:18 | 427 nghìn | trai-cay-rau-cu | Y029, Y031, Y032 | [mở](https://www.youtube.com/watch?v=N6TAScC-rP4) |
| 17 | khoảng 05/2026 | Bé Thích Ăn Gì? 🥦 Học Rau Củ Cùng Pico / Giáo Dục Sớm Cho Trẻ | 3:29 | 197 nghìn | trai-cay-rau-cu | Y029, Y031, Y032 | [mở](https://www.youtube.com/watch?v=I7Tbo_1H294) |
| 18 | khoảng 05/2026 | Bé Thích Ăn Gì? 🍎 Học Trái Cây Cùng Pico / Giáo Dục Sớm Cho Trẻ | 3:46 | 498 nghìn | trai-cay-rau-cu | Y029, Y031, Y032 | [mở](https://www.youtube.com/watch?v=XmwikoCwERA) |
| 19 | khoảng 04/2026 | Đếm 1–10 Cùng Pico / Giúp Mẹ Làm Bánh 🍓 / Giáo Dục Sớm Cho Trẻ | 3:41 | 50 nghìn | nau-an, so-dem | Y029, Y031, Y032 | [mở](https://www.youtube.com/watch?v=zowufud1NeU) |
| 20 | khoảng 04/2026 | Tổng Hợp 5 Tập Trái Cây 🍎 / Nhận Biết Màu Sắc & Tên Trái Cây Cùng Pico | 32:37 | 527 nghìn | trai-cay-rau-cu, mau-sac | Y029, Y031 | [mở](https://www.youtube.com/watch?v=OLl8j4k-xYI) |
| 21 | khoảng 04/2026 | Ngọt hay chua đây bé? 🍎 Đoán mùi vị trái cây cùng Pico | 6:13 | 27 nghìn | trai-cay-rau-cu | Y029, Y031 | [mở](https://www.youtube.com/watch?v=BMpaC1V5rLQ) |
| 22 | khoảng 04/2026 | Màu Sắc trái cây / Nhận Biết Trái Cây Cùng Pico / Giáo Dục Sớm Cho trẻ | 4:30 | 228 nghìn | trai-cay-rau-cu, mau-sac | Y029, Y031 | [mở](https://www.youtube.com/watch?v=-2Z3zpHowDo) |
| 23 | khoảng 03/2026 | Trái cây thức giấc rồi! 🍉 Bé đoán đúng không? Khám phá cùng Pico | 8:17 | 39 nghìn | trai-cay-rau-cu | Y029, Y031 | [mở](https://www.youtube.com/watch?v=EXOjSsn3a9Q) |
| 24 | khoảng 02/2026 | Siêu thị trái cây / Nhận Biết Trái Cây Cùng Pico / Giáo Dục Sớm Cho trẻ | 5:57 | 178 nghìn | trai-cay-rau-cu | Y029, Y031 | [mở](https://www.youtube.com/watch?v=Fkhh-FDn4No) |
| 25 | khoảng 02/2026 | Băng Chuyền Trái Cây 🍎 / Nhận Biết Trái Cây Cùng Pico / Giáo Dục Sớm Cho trẻ | 8:43 | 158 nghìn | trai-cay-rau-cu | Y029, Y031 | [mở](https://www.youtube.com/watch?v=O22FJ7vPdrc) |
| 26 | khoảng 02/2026 | Khám phá màu sắc cùng Pico / Giáo dục sớm cho trẻ | 8:45 | 219 nghìn | mau-sac | Y029, Y031 | [mở](https://www.youtube.com/watch?v=LVkv5Ao-XLg) |
| 27 | khoảng 01/2026 | Màu sắc và hình dạng / Học Màu Sắc Cùng Pico / Giáo dục sớm cho trẻ | 2:17 | 68 nghìn | mau-sac, hinh-khoi | Y029, Y031 | [mở](https://www.youtube.com/watch?v=4OciL4rf0Dk) |
| 28 | khoảng 01/2026 | 🌈 Bài Hát Bong Bóng Sắc Màu 🎈 / Học Màu Sắc Cùng Pico | 2:07 | 565 nghìn | mau-sac, bai-hat | Y029, Y030, Y031 | [mở](https://www.youtube.com/watch?v=RoG1oqrsbas) |
| 29 | khoảng 01/2026 | WOW! Màu Sắc Qua Mắt Kính 🌈 / Giáo dục sớm cho trẻ / Early Learning For Kids | 4:46 | 148 nghìn | mau-sac | Y029, Y031 | [mở](https://www.youtube.com/watch?v=0flDyEHUfmA) |
| 30 | khoảng 01/2026 | Trọn bộ khám phá động vật biển / Giáo dục sớm cho trẻ / Early Learning For Kids | 10:27 | 322 nghìn | con-vat | Y029, Y031 | [mở](https://www.youtube.com/watch?v=WYk1vxCD-FA) |
| 31 | khoảng 12/2024–12/2025 | Khám Phá Động Vật Biển Cùng Pico 2 / Giáo Dục Sớm Cho Trẻ | 5:43 | 178 nghìn | con-vat | Y029, Y031 | [mở](https://www.youtube.com/watch?v=HzS7SIKu-hI) |
| 32 | khoảng 12/2024–12/2025 | Nhiệm Vụ Giáng Sinh Cùng Pico – Giáo Dục Sớm Cho Trẻ / Early Learning for Kids | 8:09 | 113 nghìn | le-tet, kham-pha | Y029 | [mở](https://www.youtube.com/watch?v=kNTG6WnD3NA) |
| 33 | khoảng 12/2024–12/2025 | Trọn bộ Nhận biết rau củ / Giáo dục sớm cho trẻ / Early Learning For Kids | 10:50 | 358 nghìn | trai-cay-rau-cu | Y029, Y031 | [mở](https://www.youtube.com/watch?v=ag8NN9dwcUM) |
| 34 | khoảng 12/2024–12/2025 | Cùng Pico nhận biết rau củ quả 2 / Giáo Dục Sớm Cho Trẻ | 6:22 | 185 nghìn | trai-cay-rau-cu | Y029, Y031 | [mở](https://www.youtube.com/watch?v=LC67yBLkvnY) |
| 35 | khoảng 12/2024–12/2025 | Trọn bộ Quả Gì Đây ? Cùng Pico Đoán Trái Cây / Giáo dục sớm cho trẻ / Early Learning For Kids | 9:25 | 833 nghìn | trai-cay-rau-cu | Y029, Y031 | [mở](https://www.youtube.com/watch?v=7lHT0LHLixA) |
| 36 | khoảng 12/2024–12/2025 | Quả Gì Đây 2 🍊 ? Cùng Pico Đoán Trái Cây Siêu Vui / Giáo Dục Sớm Cho Trẻ | 5:00 | 197 nghìn | trai-cay-rau-cu | Y029, Y031 | [mở](https://www.youtube.com/watch?v=eMew5bXX-sA) |
| 37 | khoảng 12/2024–12/2025 | Trọn bộ Khám phá động vật nông trại cùng Pico / Giáo dục sớm cho trẻ / Early Learning For Kids | 11:24 | 937 nghìn | con-vat | Y029, Y031 | [mở](https://www.youtube.com/watch?v=2B3QrANaNgY) |
| 38 | khoảng 12/2024–12/2025 | Niềm Vui Đêm Trung Thu / Bài Hát Thiếu Nhi Vui Nhộn | 2:25 | 269 nghìn | bai-hat, le-tet | Y029, Y030 | [mở](https://www.youtube.com/watch?v=G3VWnJVU4L8) |
| 39 | khoảng 12/2024–12/2025 | Khám phá động vật nông trại cùng Pico 3 / Giáo dục sớm cho trẻ / Early Learning For Kids | 4:24 | 176 nghìn | con-vat | Y029, Y031 | [mở](https://www.youtube.com/watch?v=bATAft-Z0ss) |
| 40 | khoảng 12/2024–12/2025 | Khám phá động vật nông trại cùng Pico 2 / Giáo dục sớm cho trẻ / Early Learning For Kids | 4:18 | 179 nghìn | con-vat | Y029, Y031 | [mở](https://www.youtube.com/watch?v=3f2YmaUoOdo) |
| 41 | khoảng 12/2024–12/2025 | Khám phá động vật nông trại cùng Pico 1 / Giáo dục sớm cho trẻ / Early Learning For Kids | 4:06 | 146 nghìn | con-vat | Y029, Y031 | [mở](https://www.youtube.com/watch?v=6jynLjhPAAI) |
| 42 | khoảng 12/2024–12/2025 | Ai đến trạm xăng với Pico? 🚗 / Tập Full - Giáo Dục Sớm Cho Trẻ | 13:31 | 529 nghìn | phuong-tien | Y029, Y031 | [mở](https://www.youtube.com/watch?v=MqKeL4Cwsok) |
| 43 | khoảng 12/2024–12/2025 | Ai ghé trạm xăng 🚗? Bạn xe trong thành phố - Giáo dục sớm cho trẻ | 5:30 | 146 nghìn | phuong-tien | Y029, Y031 | [mở](https://www.youtube.com/watch?v=OLqlqYH9rTI) |
| 44 | khoảng 12/2024–12/2025 | Ai đến trạm xăng với Pico? Xe công trường vui nhộn 🚧 / Giáo dục sớm cho trẻ | 5:12 | 206 nghìn | phuong-tien | Y029, Y031 | [mở](https://www.youtube.com/watch?v=gRw9HPxk_gA) |
| 45 | khoảng 12/2024–12/2025 | Ai đến trạm xăng với Pico? / Giáo dục sớm cùng xe cứu hỏa, cảnh sát, cứu thương | 3:18 | 87 nghìn | phuong-tien | Y029, Y031 | [mở](https://www.youtube.com/watch?v=hsSezZDTFe0) |
| 46 | khoảng 12/2024–12/2025 | 🏖️ Đi Biển Mang Gì Nhỉ? Cùng Pico Chuẩn Bị Đồ / Giáo Dục Sớm Cho Trẻ | 1:44 | 29 nghìn | kham-pha | Y029 | [mở](https://www.youtube.com/watch?v=2r8lNku3WAc) |
| 47 | khoảng 12/2024–12/2025 | Mặt Trời Có Gì Thế? ☀️ Cùng Pico Khám Phá – Giáo Dục Sớm Cho Bé | 4:43 | 68 nghìn | kham-pha | Y029 | [mở](https://www.youtube.com/watch?v=M2jtmJMhty8) |
| 48 | khoảng 12/2024–12/2025 | Đố Bé Biết Xe Gì Đây? 🚒 / Học Cùng Pico – Giáo Dục Sớm Cho Trẻ | 5:27 | 257 nghìn | phuong-tien | Y029, Y031 | [mở](https://www.youtube.com/watch?v=puCBJlRxRxc) |
| 49 | khoảng 12/2024–12/2025 | 🧩 Trò Chơi Đoán Động Vật Rừng Cùng Pico / Giáo Dục Sớm Cho Trẻ | 3:30 | 221 nghìn | con-vat | Y029, Y031 | [mở](https://www.youtube.com/watch?v=FEUu5D0C-wk) |
| 50 | khoảng 12/2024–12/2025 | Khám Phá Động Vật Biển Cùng Pico 🌊 / Trò Chơi Bong Bóng Kỳ Diệu | 5:10 | 451 nghìn | con-vat | Y029, Y031 | [mở](https://www.youtube.com/watch?v=lvYQel2-3os) |
| 51 | khoảng 12/2024–12/2025 | Quả Gì Đây 🍊 ? Cùng Pico Đoán Trái Cây Siêu Vui / Giáo Dục Sớm Cho Trẻ | 4:46 | 842 nghìn | trai-cay-rau-cu | Y029, Y031 | [mở](https://www.youtube.com/watch?v=jm5RNeDbFc4) |
| 52 | khoảng 12/2024–12/2025 | 🧩 Cùng Pico Nhận Biết Vật Nuôi Trong Nhà / 👶 Giáo Dục Sớm Cho Trẻ | 2:27 | 220 nghìn | con-vat | Y029, Y031 | [mở](https://www.youtube.com/watch?v=dRLSBPg73yc) |
| 53 | khoảng 12/2024–12/2025 | Cùng Pico nhận biết rau củ quả 🥦 / Bí Quyết Giúp Bé Yêu Rau Hơn! | 4:48 | 435 nghìn | trai-cay-rau-cu | Y029, Y031, Y032 | [mở](https://www.youtube.com/watch?v=9AGPWOp3VaM) |
| 54 | không rõ | Bóng Bay Nổ Tung 💥 / Nhận Biết Cùng Pico / Giáo Dục Sớm Cho Trẻ | Short | 169 nghìn | kham-pha | Y029 | [mở](https://www.youtube.com/shorts/iM7AhRXnOqo) |
| 55 | không rõ | Máy gì đây? 🌬️ / Học tương tác cùng Pico / Giáo Dục Sớm Cho Trẻ | Short | 156 nghìn | kham-pha | Y029 | [mở](https://www.youtube.com/shorts/OAnnuEKNIII) |
| 56 | không rõ | 🌈 Màu gì đây? / Học màu sắc Cùng Pico / Giáo Dục Sớm Cho Trẻ | Short | 6 nghìn | mau-sac | Y029, Y031 | [mở](https://www.youtube.com/shorts/bAWM4mhadOs) |
| 57 | không rõ | Cánh Cửa Thần Kỳ / Học Chữ Cái và Con Vật Cùng Pico / Giáo Dục Sớm Cho Trẻ | Short | 14 nghìn | con-vat, chu-cai | Y029, Y031 | [mở](https://www.youtube.com/shorts/GTuoxuHoKRQ) |
| 58 | không rõ | Bé thích trái cây / Giáo Dục Sớm Cho Trẻ #baby #tráicây #fruits | Short | 6 nghìn | trai-cay-rau-cu | Y029, Y031, Y032 | [mở](https://www.youtube.com/shorts/-nlc4G0CxV0) |
| 59 | không rõ | Trái cây vui nhộn cùng Pico / Giáo Dục Sớm Cho Trẻ #baby #tráicây #fruits | Short | 8 nghìn | trai-cay-rau-cu | Y029, Y031 | [mở](https://www.youtube.com/shorts/7EtzZvavXnI) |
| 60 | không rõ | Đếm 1–10 Cùng Pico / Giáo Dục Sớm Cho Trẻ #hocdemso #baby | Short | 8 nghìn | so-dem | Y029, Y031 | [mở](https://www.youtube.com/shorts/ks0IV6yQNXg) |
| 61 | không rõ | 🌈 Bài Hát Bong Bóng Sắc Màu 🎈 #earlylearning #giáodụcsớm #picodayroi #màusắc | Short | 27 nghìn | mau-sac, bai-hat | Y029, Y030, Y031 | [mở](https://www.youtube.com/shorts/WJZYqjlXXEQ) |
| 62 | không rõ | Động vật biển / Giáo Dục Sớm Cho Trẻ #earlylearning #giáodụcsớm #shark #picodayroi | Short | 25 nghìn | con-vat | Y029, Y031 | [mở](https://www.youtube.com/shorts/RVyur1f8diA) |
| 63 | không rõ | Niềm Vui Đêm Trung Thu / Bài Hát Thiếu Nhi Vui Nhộn #picodayroi #videochobe #giaoducsom | Short | 23 nghìn | bai-hat, le-tet | Y029, Y030 | [mở](https://www.youtube.com/shorts/dyYnGeREI_o) |
| 64 | không rõ | RAP Trung thu / Hát cùng Pico #picodayroi #trungthu #mualan | Short | 11 nghìn | bai-hat, le-tet | Y029, Y030 | [mở](https://www.youtube.com/shorts/rt4UgW6TFQ8) |
| 65 | không rõ | Bài Hát Trung Thu Vui Nhộn / Giáo Dục Sớm Cho Trẻ #picodayroi #trungthu2025 #trungthu | Short | 10 nghìn | bai-hat, le-tet | Y029, Y030 | [mở](https://www.youtube.com/shorts/rVY1MIH1dzk) |
| 66 | không rõ | 🚜 Máy Xúc đây rồi- Giáo dục sớm cho trẻ #picodayroi #videochobe #giaoducsom #xecongtrinh | Short | 13 nghìn | phuong-tien | Y029, Y031 | [mở](https://www.youtube.com/shorts/cT3x6mlYeA0) |
| 67 | không rõ | 🏗️ Xe Cần Cẩu đây rồi - Giáo dục sớm cho trẻ #picodayroi #videochobe #giaoducsom #xecôngtrình | Short | 13 nghìn | phuong-tien | Y029, Y031 | [mở](https://www.youtube.com/shorts/-ukEerPPfAo) |
| 68 | không rõ | 🚜 Xe Ủi đây rồi - Giáo dục sớm cho trẻ #picodayroi #videochobe #giaoducsom #xecôngtrình | Short | 41 nghìn | phuong-tien | Y029, Y031 | [mở](https://www.youtube.com/shorts/-qltFJN3xiQ) |
| 69 | không rõ | Xe cứu thương & xe cảnh sát 🚑🚓 / Giáo dục sớm cho trẻ #picodayroi #videochobe #giaoducsom | Short | 156 nghìn | phuong-tien | Y029, Y031 | [mở](https://www.youtube.com/shorts/OLLx6DufBWQ) |
| 70 | không rõ | Xe cứu hỏa đây rồi 🚒 / Giáo dục sớm cho trẻ #picodayroi #videochobe #giaoducsom | Short | 357 nghìn | phuong-tien | Y029, Y031 | [mở](https://www.youtube.com/shorts/BkCiPPyv7so) |
| 71 | không rõ | 🥴 Pico mang nhầm đồ đi biển!? / Giáo dục sớm cho trẻ #videochobe #giaoducsom #giáodụcsớm #bien | Short | 47 nghìn | kham-pha | Y029 | [mở](https://www.youtube.com/shorts/qKDuKxyYxlo) |
| 72 | không rõ | Mặt trời có gì nhỉ ? 🌞 Cùng Pico Khám Phá Hệ Mặt Trời! | Short | 28 nghìn | kham-pha | Y029 | [mở](https://www.youtube.com/shorts/xiOPxiYV4gQ) |
