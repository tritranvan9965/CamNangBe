# Kho học liệu: YouTube "Yho - Video Học Vui cho Bé"

Kho này ghi lại **mọi video** của kênh YouTube [@yhovideohocvuichobe](https://www.youtube.com/@yhovideohocvuichobe) để tra cứu sau.
Đây là nguồn **gợi ý**, không phải nguồn để viết bài: nội dung bài trong app vẫn phải lấy từ nguồn y tế theo SPEC.
Chưa có gì trong kho này được đưa lên web.

- Thu thập: 13/12/2026, xem trang kênh và trang 3 video mới nhất, không cần đăng nhập.
- Số video: **33** (cả kênh), video dài từ 3 phút đến hơn 1 tiếng. Kênh khoảng 24,6 nghìn người đăng ký.
- Dữ liệu đầy đủ: [du-lieu.json](du-lieu.json) và [du-lieu.csv](du-lieu.csv).
- Ý tưởng rút ra nằm ở [sổ ý tưởng](../../y-tuong/README.md), mục K02.

## Kênh này khác kênh TikTok thế nào

Đây là **video cho bé xem** (anh Yho dạy bé tập nói, hát, học màu, số, chữ cái, con vật, phương tiện),
không phải video hướng dẫn bố mẹ. Kênh tự ghi video hợp với bé 1–4 tuổi. Không có quảng cáo sản phẩm trong tiêu đề hay mô tả đã đọc.
Vì vậy mọi video đều thuộc nhóm `phat-trien`, đối tượng `be`, loại `video-cho-be-xem`, và không video nào có nhãn `me`.

## Mỗi video có gì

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
| `chu_de` | `tap-noi`, `bai-hat`, `mau-sac`, `so-dem`, `chu-cai`, `hinh-khoi`, `con-vat`, `phuong-tien` |
| `y_tuong` | Mã ý trong sổ ý tưởng |

## Giới hạn cần biết

- **Ngày đăng chính xác, mô tả và bản chép lời mới có ở 3 video mới nhất.** Mở từng video tốn nhiều thời gian nên dừng ở 3 video để làm mẫu;
  các video còn lại có tiêu đề, độ dài, lượt xem và ngày ước. Cả 3 video đã mở đều có bản chép lời và nút phụ đề,
  nên nhiều khả năng các video khác cũng có. Mô tả 3 video theo cùng một khuôn (giới thiệu, danh sách "bé sẽ học", tuổi phù hợp, lời mời đăng ký kênh).
- Nhãn do Claude gắn tự động theo tiêu đề, chưa ai duyệt.
- Kênh tắt bình luận ở các video đã mở.

## Thống kê theo chủ đề

Một video có thể thuộc nhiều chủ đề.

| Chủ đề | Số video |
|---|---|
| `bai-hat` | 14 |
| `tap-noi` | 11 |
| `con-vat` | 8 |
| `mau-sac` | 6 |
| `chu-cai` | 6 |
| `so-dem` | 6 |
| `phuong-tien` | 2 |
| `hinh-khoi` | 1 |

## Danh sách

| STT | Ngày đăng | Tiêu đề | Dài | Lượt xem | Chủ đề | Ý | Link |
|---|---|---|---|---|---|---|---|
| 1 | 2026-12-04 | Bé Học Phương Tiện Giao Thông / Khám Phá Các Loại Xe Cùng Anh Yho | 49:32 | 111 nghìn | phuong-tien | Y029, Y031 | [mở](https://www.youtube.com/watch?v=nnMGRpYt7C4) |
| 2 | 2026-11-21 | Bé Tập Nói / 50 Câu Nói Quen Thuộc Cho Bé / Học Nói Cùng Anh Yho | 1:00:20 | 204 nghìn | tap-noi | Y029, Y030 | [mở](https://www.youtube.com/watch?v=86hnoLsmckg) |
| 3 | 2026-11-10 | Bé Học Con Vật Dưới Biển / Khám Phá Kho Báu Cùng Anh Yho | 57:59 | 137 nghìn | con-vat | Y029, Y031 | [mở](https://www.youtube.com/watch?v=ArwzWcdWzXw) |
| 4 | khoảng 11/2026 | Bé Tập Nói / 100 Từ Đầu Tiên Cho Bé / Học Nói Cùng Anh Yho | 59:56 | 381 nghìn | tap-noi | Y029, Y030 | [mở](https://www.youtube.com/watch?v=YlaHBqKCz1Y) |
| 5 | khoảng 11/2026 | Dạy Bé Tập Nói / Học Nói Những Câu Đơn Giản Cùng Anh Yho | 33:02 | 56 nghìn | tap-noi | Y029, Y030 | [mở](https://www.youtube.com/watch?v=ZJ9nG2y5ETM) |
| 6 | khoảng 10/2026 | Bài Hát Thiếu Nhi / 50 Ca Khúc Hay Nhất Cùng Anh Yho | 54:07 | 128 nghìn | bai-hat | Y029, Y030 | [mở](https://www.youtube.com/watch?v=xGN_q0tnBM0) |
| 7 | khoảng 10/2026 | Dạy Bé Tập Nói Màu Sắc / Học Nói Cùng Anh Yho | 1:02:02 | 156 nghìn | tap-noi, mau-sac | Y029, Y030, Y031 | [mở](https://www.youtube.com/watch?v=tq60x8Og9VI) |
| 8 | khoảng 09/2026 | Bé Học Chữ Cái / Khám Phá Con Vật Cùng Tàu Lửa Anh Yho | 1:06:14 | 176 nghìn | chu-cai, con-vat | Y029, Y031 | [mở](https://www.youtube.com/watch?v=rAEGT6TGgdg) |
| 9 | khoảng 08/2026 | Bài Hát Thiếu Nhi / Bé Học & Hát Cùng Anh Yho | 19:44 | 258 nghìn | bai-hat | Y029, Y030 | [mở](https://www.youtube.com/watch?v=DoKOn5IrDdM) |
| 10 | khoảng 08/2026 | Bé Tập Nói / 50 Từ Đầu Tiên Cho Bé / Dạy Bé Tập Nói Cùng Anh Yho | 1:03:00 | 694 nghìn | tap-noi | Y029, Y030 | [mở](https://www.youtube.com/watch?v=IvDo4nNpEPs) |
| 11 | khoảng 07/2026 | Học Nói, Học Đếm, Học Màu Sắc / 60 Phút Học Vui Cùng Anh Yho | 1:02:11 | 251 nghìn | tap-noi, mau-sac, so-dem | Y029, Y030, Y031 | [mở](https://www.youtube.com/watch?v=xnm9sIZlF4A) |
| 12 | khoảng 05/2026 | Học Nói Cho Bé / Dạy Bé Tập Nói Sớm – Ba, Mẹ, Con & Hát Vui Cùng Yho | 1:01:18 | 2.2 tr | tap-noi, bai-hat | Y029, Y030 | [mở](https://www.youtube.com/watch?v=0luYK8oHtOc) |
| 13 | khoảng 04/2026 | Tập Nói Cho Bé / Bé Học Nói & Hát Vui Cùng Anh Yho Cho Bé 2–4 Tuổi | 27:58 | 714 nghìn | tap-noi, bai-hat | Y029, Y030 | [mở](https://www.youtube.com/watch?v=obBfd2-xgIE) |
| 14 | khoảng 03/2026 | Dạy Bé Tập Nói / Học Nói & Hát Vui Cùng Anh Yho Cho Bé 2–4 Tuổi | 17:43 | 1.6 tr | tap-noi, bai-hat | Y029, Y030 | [mở](https://www.youtube.com/watch?v=FbE_Tw4Qvtw) |
| 15 | khoảng 02/2026 | Học Chữ Cái / Chữ C Cho Bé – Nghe, Nói, Đếm & Hát Cùng Anh Yho | 13:59 | 173 nghìn | bai-hat, so-dem, chu-cai | Y029, Y030, Y031 | [mở](https://www.youtube.com/watch?v=Wiy9ydH3MgY) |
| 16 | khoảng 02/2026 | Dạy Bé Hình Khối / Hình Tròn, Vuông, Chữ Nhật – Vừa Học Vừa Hát Cùng Yho | 25:36 | 303 nghìn | bai-hat, hinh-khoi | Y029, Y030, Y031 | [mở](https://www.youtube.com/watch?v=nw0cHszxG-8) |
| 17 | khoảng 01/2026 | Bé Học & Hát / Tổng Hợp Bài Hát Thiếu Nhi Hay Nhất Cùng Yho | 22:05 | 665 nghìn | bai-hat | Y029, Y030 | [mở](https://www.youtube.com/watch?v=OFXXjTJ2OIg) |
| 18 | khoảng 01/2026 | Bé Tập Nói / Con Vật Trang Trại – Nghe, Đoán & Hát Vui Với Anh Yho | 26:38 | 662 nghìn | tap-noi, bai-hat, con-vat | Y029, Y030, Y031 | [mở](https://www.youtube.com/watch?v=5ccM7swP69o) |
| 19 | khoảng 01/2026 | Dạy Bé Nói / Động Vật Biển – Cùng Yho Học & Nói Theo! | 24:37 | 634 nghìn | tap-noi, con-vat | Y029, Y030, Y031 | [mở](https://www.youtube.com/watch?v=GBVrvgaHxL8) |
| 20 | khoảng 12/2024–12/2025 | Màu Sắc Cho Bé / Học Màu Qua Những Chiếc Xe Đáng Yêu – Vừa Học Vừa Chơi Cùng Yho! 🚗 | 20:05 | 318 nghìn | mau-sac, phuong-tien | Y029, Y031 | [mở](https://www.youtube.com/watch?v=4qu-G0JIuMo) |
| 21 | khoảng 12/2024–12/2025 | Dạy Bé Màu Sắc / Vịt Con, Ong & Bướm Vàng Hát Vui Cùng Yho! | 14:24 | 362 nghìn | bai-hat, mau-sac, con-vat | Y029, Y030, Y031 | [mở](https://www.youtube.com/watch?v=nsMbvO36mL8) |
| 22 | khoảng 12/2024–12/2025 | Bé Học Màu Sắc – Đỏ, Vàng, Cam 🌈 Cùng Yho Vừa Học Vừa Chơi | 16:18 | 293 nghìn | mau-sac | Y029, Y031 | [mở](https://www.youtube.com/watch?v=66Jtanz2sGU) |
| 23 | khoảng 12/2024–12/2025 | Học Chữ Cái Tiếng Việt Từ Q đến Y / 🎵 Bé Vừa Học Vừa Ca Cùng Yho! | 13:41 | 408 nghìn | bai-hat, chu-cai | Y029, Y030, Y031 | [mở](https://www.youtube.com/watch?v=y6JmHp7rmRE) |
| 24 | khoảng 12/2024–12/2025 | Bé Học Con Vật Ở Sở Thú / Cùng Anh Yho Khám Phá Thế Giới Động Vật | 9:04 | 88 nghìn | con-vat | Y029, Y031 | [mở](https://www.youtube.com/watch?v=42hhndf7rP8) |
| 25 | khoảng 12/2024–12/2025 | Chữ Cái Cho Bé / G đến P – Vừa Học Vừa Vui Cùng Yho | 9:44 | 259 nghìn | chu-cai | Y029, Y031 | [mở](https://www.youtube.com/watch?v=RnMlzomP2KU) |
| 26 | khoảng 12/2024–12/2025 | Dạy Bé Học Chữ Cái Từ A đến Ê / Vui Nhộn, Dễ Nhớ, Cùng Yho! | 10:34 | 1.3 tr | chu-cai | Y029, Y031 | [mở](https://www.youtube.com/watch?v=wkOYuKSxD9w) |
| 27 | khoảng 12/2024–12/2025 | Bé Tập Đếm Từ 1 đến 20 / Cùng Yho Vừa Học Vừa Cười | 8:44 | 570 nghìn | so-dem | Y029, Y031 | [mở](https://www.youtube.com/watch?v=-HZSICWSHV0) |
| 28 | khoảng 12/2024–12/2025 | Dạy Bé Học Số Từ 1 đến 10 / Vừa Học Vừa Chơi Cùng Yho | 8:39 | 422 nghìn | so-dem | Y029, Y031 | [mở](https://www.youtube.com/watch?v=otEcAJ0nX6c) |
| 29 | khoảng 12/2024–12/2025 | Học Đếm Số Cho Bé / 1 2 3 4 5 / Cùng Yho Vừa Học Vừa Hát | 3:58 | 365 nghìn | bai-hat, so-dem | Y029, Y030, Y031 | [mở](https://www.youtube.com/watch?v=O_FShcVXaIc) |
| 30 | khoảng 12/2024–12/2025 | Bảng Chữ Cái ABC Tiếng Việt / Học Chữ Cái Vui Nhộn Cùng Yho | 9:41 | 375 nghìn | chu-cai | Y029, Y031 | [mở](https://www.youtube.com/watch?v=hH4X6TOjWEg) |
| 31 | khoảng 12/2024–12/2025 | Học màu sắc qua bong bóng bay / Video học đếm và tên màu với Yho | 8:05 | 319 nghìn | mau-sac, so-dem | Y029, Y031 | [mở](https://www.youtube.com/watch?v=wreZlDjukJc) |
| 32 | khoảng 12/2024–12/2025 | Học về Bướm, Cá và Ếch cùng Yho / Nhạc con vật vui nhộn cho bé | 3:32 | 209 nghìn | bai-hat, con-vat | Y029, Y030, Y031 | [mở](https://www.youtube.com/watch?v=Un1awf42qdo) |
| 33 | khoảng 12/2024–12/2025 | Chú Ếch Xanh Tưng Tưng – Cùng Hát Vui | 2:50 | 7 nghìn | bai-hat, con-vat | Y029, Y030, Y031 | [mở](https://www.youtube.com/watch?v=hvDjx8vXr50) |
