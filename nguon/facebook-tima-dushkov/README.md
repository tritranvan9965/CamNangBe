# Kho học liệu: Facebook "Tima Dushkov"

Kho này ghi lại các reel (video ngắn) của trang Facebook [Tima Dushkov](https://www.facebook.com/profile.php?id=100092302239904) để tra cứu sau.
Đây là nguồn **gợi ý**, không phải nguồn để viết bài: nội dung bài trong app vẫn phải lấy từ nguồn y tế theo SPEC.
Chưa có gì trong kho này được đưa lên web.

- Thu thập: 31/12/2026, Tri gửi link. Xem trang khi **chưa đăng nhập** (Tri không muốn đăng nhập Facebook).
- Số video: **30**, là tất cả reel Facebook cho xem khi chưa đăng nhập; trang còn nhiều reel khác nhưng phải đăng nhập mới thấy.
- Dữ liệu đầy đủ: [du-lieu.json](du-lieu.json) và [du-lieu.csv](du-lieu.csv).
- Ý tưởng rút ra nằm ở [sổ ý tưởng](../../y-tuong/README.md), mục K04.

## Trang này là gì

Một ông bố người Ukraina tự nuôi con gái, quay các trò chơi vận động ở nhà với bé (khoảng 2–3 tuổi trong phần lớn video).
Đồ dùng đơn giản: cốc nhựa, bóng nhỏ, gậy, băng dính màu, thảm, con lăn xốp, đĩa tạ. Mỗi video ngắn, chỉ có nhạc và một dòng chữ trên hình (tiếng Ukraina, một video tiếng Nga), không có lời giảng.
Khoảng 745 nghìn người theo dõi. Nhạc gốc của nhiều video ghi tài khoản Instagram của gia đình, nên có thể video được đăng lại từ Instagram.
Có 2 video quảng cáo sách thiếu nhi; 1 video khác có chú thích nói đã gom các trò chơi vào "một chỗ", có vẻ giới thiệu một bộ tài liệu.

## Mỗi video có gì

| Trường | Nghĩa |
|---|---|
| `stt` | Thứ tự như tab Reels của trang (video đầu có 47 triệu lượt xem, có lẽ được trang đẩy lên đầu) |
| `id`, `link` | Mã reel và đường dẫn |
| `kenh`, `tac_gia` | Tên trang |
| `chu_tren_video`, `chu_tren_video_vi` | Dòng chữ in trên video, chép nguyên văn và dịch tiếng Việt |
| `chu_thich_goc` | Chú thích của bài, chép nguyên văn; chỗ Facebook cắt ngắn thì có dấu `…`. Tên bé đã bỏ |
| `mo_ta` | Trò chơi trong video, Claude viết ngắn sau khi xem hình |
| `ngay_dang` | Ngày đăng. Trang reel không hiện ngày khi chưa đăng nhập, chỉ biết ngày của video mới nhất (thấy ở tab Bài viết) |
| `luot_xem` | Lượt xem ngày 31/12/2026, làm tròn như tab Reels |
| `nhan`, `nhom`, `doi_tuong`, `loai` | Như kho TikTok. `loai`: `huong-dan` (video cho thấy cách chơi) hoặc `quang-cao` |
| `tuoi`, `tuoi_nguon` | Tuổi bé ước theo hình (`ước theo hình`); trang không ghi tuổi |
| `ky_nang` | Kỹ năng trò chơi luyện, xem bảng dưới |
| `chu_de` | Đồ dùng chính: `coc`, `bong`, `gay`, `bang-dinh-mau`, `xuc-xac`, `dia-ta`, `con-lan`, `bong-bay`, `chuong-ngai-vat`, `sach` |
| `y_tuong` | Mã ý trong sổ ý tưởng |

## Giới hạn cần biết

- **Chỉ có 30 reel.** Không đăng nhập thì Facebook dừng danh sách ở 30. Chưa tìm thấy trang này đăng cùng video ở YouTube hay TikTok.
- Nhãn do Claude gắn sau khi xem **hình** (video tắt tiếng, xem vài khung hình mỗi video), chưa ai duyệt. Video không có lời giảng nên hình là đủ để biết trò chơi.
- Vài video có đĩa tạ, gậy dài, bé nhảy xuống từ chỗ cao có bố đỡ. Khi viết bài cần đối chiếu an toàn theo nguồn y tế, không lấy nguyên trò.

## Thống kê

| Loại | Số video |
|---|---|
| `huong-dan` | 28 |
| `quang-cao` | 2 |

| Kỹ năng | Nghĩa | Số video |
|---|---|---|
| `van-dong-tho` | vận động thô (chạy, nhảy, bò) | 16 |
| `mau-sac` | màu sắc | 6 |
| `thang-bang` | thăng bằng | 5 |
| `tay-mat` | phối hợp tay mắt | 5 |
| `van-dong-tinh` | vận động tinh (đôi tay) | 5 |
| `phan-xa` | phản xạ | 3 |
| `thang-thua` | học thắng thua | 2 |
| `so-dem` | số và đếm | 2 |
| `chu-y` | chú ý, tập trung | 2 |
| `theo-luot` | chơi theo lượt | 1 |
| `tung-bat` | tung bắt bóng | 1 |
| `ghi-nho` | ghi nhớ | 1 |
| `bat-chuoc` | bắt chước | 1 |
| `nhay` | nhảy | 1 |
| `phoi-hop` | phối hợp toàn thân | 1 |

## Danh sách

| STT | Chữ trên video (dịch) | Trò chơi | Lượt xem | Loại | Kỹ năng | Ý | Link |
|---|---|---|---|---|---|---|---|
| 1 | Điều tốt nhất cha mẹ cho con là thời gian của mình | Bố ngồi dưới sàn, quét một cây gậy dài sát mặt sàn; bé bò, nhảy để tránh gậy. | 47,0 tr | huong-dan | van-dong-tho, phan-xa | Y033 | [mở](https://www.facebook.com/reel/2196528354622856) |
| 2 | Trò này đáng làm thử, không chỉ để lưu lại | Ô vuông màu dán thành lưới trên sàn; bé tung một khối xúc xắc màu to rồi bước tới ô cùng màu. | 20 ng | huong-dan | mau-sac, van-dong-tho | Y031, Y033 | [mở](https://www.facebook.com/reel/1041082385106385) |
| 3 | Tập luyện qua trò chơi | Bé đứng giữ thăng bằng trên một bục tròn nhỏ, bố đặt thêm đồ để bé vượt qua. | 33 ng | huong-dan | thang-bang | Y033 | [mở](https://www.facebook.com/reel/29006332569046091) |
| 4 | Thắng là thắng, dù hơi ăn gian | Bố và bé thi chạy lấy từng quả bóng nhỏ đặt lên chồng cốc úp ở bàn của mình; chú thích nói trẻ cũng cần học thua. | 76 ng | huong-dan | van-dong-tho, thang-thua | Y033, Y034 | [mở](https://www.facebook.com/reel/2308167769774807) |
| 5 | Một trò chơi, bao cảm xúc | Bóng bay có số dán trên tường, một hộp có lỗ; bố và bé dùng gậy gắn cốc để hất bóng nhỏ vào lỗ. | 42 ng | huong-dan | tay-mat, so-dem | Y031, Y033 | [mở](https://www.facebook.com/reel/4833021083651586) |
| 6 | Hôm nay là trận thi đấu thật sự | Cốc úp xếp thành vòng tròn, nửa tím nửa trắng; hai bố con lần lượt tung xúc xắc vải rồi lấy cốc. | 1,3 tr | huong-dan | so-dem, theo-luot | Y031, Y034 | [mở](https://www.facebook.com/reel/2681909828898062) |
| 7 | Ai huấn luyện ai, còn chưa biết | Bố quỳ trên thảm, hai bố con tung và bắt quả bóng cao su. | 51 ng | huong-dan | tung-bat, tay-mat | Y033 | [mở](https://www.facebook.com/reel/1381584337341045) |
| 8 | Trò chơi mang lại niềm vui | Bàn dài có hàng chấm màu ở giữa, cốc úp xếp dọc hai bên; bé lật cốc rồi xếp theo đúng màu. | 100 ng | huong-dan | mau-sac, ghi-nho | Y031 | [mở](https://www.facebook.com/reel/1493038172200169) |
| 9 | Con gái nhỏ, đối thủ lớn | Bố và bé cùng chống tay bò trên thảm, đẩy chồng đĩa tạ tròn; bé làm theo bố. | 86 ng | huong-dan | van-dong-tho, bat-chuoc | Y033 | [mở](https://www.facebook.com/reel/2092058084837121) |
| 10 | Một cây gậy, hàng chục bài tập | Bố quỳ trên thảm, hai bố con cùng cầm gậy để kéo, đẩy, giữ thăng bằng. | 151 ng | huong-dan | van-dong-tho, thang-bang | Y033 | [mở](https://www.facebook.com/reel/1650924723748694) |
| 11 | Cùng rèn khéo léo, phần 4 | Bé ngồi bên bàn, bố thả vật nhỏ từ trên cao, bé dùng cốc hứng rồi xếp các cốc chồng lên nhau. | 197 ng | huong-dan | tay-mat, van-dong-tinh, chu-y | Y033 | [mở](https://www.facebook.com/reel/3163048134030031) |
| 12 | Thể thao cùng nhau, phát triển cả đời | Bé cúi nhặt, ôm và di chuyển quả bóng cao su trên thảm, làm theo bố. | 70 ng | huong-dan | van-dong-tho | Y033 | [mở](https://www.facebook.com/reel/29699362993025462) |
| 13 | Rèn thăng bằng và kiểm soát | Bé ôm một vật trên tay, bước lên chồng đĩa tạ thấp và giữ thăng bằng. | 93 ng | huong-dan | thang-bang | Y033 | [mở](https://www.facebook.com/reel/1168937659061792) |
| 14 | Phát triển nằm ở việc nhỏ | Hai bố con mỗi người một bàn, thi xếp cốc màu thành tháp rồi đặt bóng lên đỉnh. | 277 ng | huong-dan | van-dong-tinh, chu-y | Y033 | [mở](https://www.facebook.com/reel/1785984719135312) |
| 15 | Kiểm tra phản xạ và khéo léo | Bố cầm hai cây gậy dựng đứng, thả vật trượt xuống, bé chụp lấy trước khi vật rơi. | 196 ng | huong-dan | phan-xa, tay-mat | Y033 | [mở](https://www.facebook.com/reel/1443938070828676) |
| 16 | (không có) | Hai hàng cốc dọc vạch băng dính trên sàn; bố và bé thi bò dọc hàng, cắm que vào từng cốc. | 403 ng | huong-dan | van-dong-tinh, van-dong-tho | Y033 | [mở](https://www.facebook.com/reel/4393593217606125) |
| 17 | Rèn khéo léo và cùng chiến thắng | Hai hàng cốc màu dọc băng dính, một đĩa bóng màu; hai bố con thi đặt bóng lên cốc cùng màu. | 424 ng | huong-dan | mau-sac, van-dong-tho | Y031, Y033 | [mở](https://www.facebook.com/reel/4646634738930288) |
| 18 | Nhỏ nhưng có tính cách người thắng | Cốc màu và bóng nhỏ trên sàn; hai bố con thi đặt bóng vào cốc. | 147 ng | huong-dan | tay-mat, van-dong-tho | Y033 | [mở](https://www.facebook.com/reel/2591161551292257) |
| 19 | Con không ngờ bố chơi như vậy | Hai hàng dài cốc có bóng trên đỉnh; hai bố con thi chạy mang từng quả bóng bỏ vào giỏ. | 1,0 tr | huong-dan | van-dong-tho | Y033 | [mở](https://www.facebook.com/reel/1732086128331810) |
| 20 | Mỗi ngày một chiến thắng nhỏ | Bố nắm tay bé, bé bước lên rồi nhảy xuống chồng đĩa tạ thấp. | 98 ng | huong-dan | van-dong-tho, nhay | Y033 | [mở](https://www.facebook.com/reel/3097709457247089) |
| 21 | Bố nghĩ ra, con nhận thử thách | Chuỗi bài ngắn: bé chống tay lên chồng đĩa tạ, bước trên tấm ván nhỏ, bố đỡ bên cạnh. | 166 ng | huong-dan | van-dong-tho, thang-bang | Y033 | [mở](https://www.facebook.com/reel/2991796551195076) |
| 22 | Cùng tập ở nhà | Bé đứng trên con lăn xốp do bố giữ, tập giữ thăng bằng. | 354 ng | huong-dan | thang-bang | Y033 | [mở](https://www.facebook.com/reel/1136709395793034) |
| 23 | Que bình thường, bài tập khác thường | Hai bố con mỗi người cầm một cây gậy dựng đứng, bước vòng và nhảy quanh gậy. | 143 ng | huong-dan | van-dong-tho, phoi-hop | Y033 | [mở](https://www.facebook.com/reel/1887797705680364) |
| 24 | Đồ bình thường, trò vui khác thường | Bé bò chống tay chân trên thảm tới chỗ bố, rồi chơi với bóng màu và vạch băng dính. | 1,3 tr | huong-dan | van-dong-tho, phan-xa | Y033 | [mở](https://www.facebook.com/reel/1738379567805744) |
| 25 | Đồ bình thường, trò chơi khác thường | Bé chuyển bóng xanh lá và xanh dương giữa hai bát trên bàn, chia theo màu. | 574 ng | huong-dan | mau-sac, van-dong-tinh | Y031 | [mở](https://www.facebook.com/reel/1690668026121719) |
| 26 | Bố đấu với con, ai nhanh hơn? | Khu chơi quây bằng tấm chắn thấp; hai bố con thi đẩy hết bóng sang phần bên kia. | 84 ng | huong-dan | van-dong-tho, thang-thua | Y033, Y034 | [mở](https://www.facebook.com/reel/1203307765600774) |
| 27 | Chơi trước, rồi khám phá | Hai bố con xem sách dán hình và sách tô màu; chú thích mời mua sách. | 64 ng | quang-cao |  |  | [mở](https://www.facebook.com/reel/1454385460214425) |
| 28 | Trò này quan trọng là tốc độ | Cốc màu xếp trong khay, đĩa bóng màu ở giữa; hai bố con thi đặt bóng lên cốc cùng màu. | 121 ng | huong-dan | mau-sac, van-dong-tinh | Y031, Y033 | [mở](https://www.facebook.com/reel/1498705285557115) |
| 29 | (không có) | Bố mở hộp sách thiếu nhi; chú thích giới thiệu một cửa hàng sách. | 40 ng | quang-cao |  |  | [mở](https://www.facebook.com/reel/1451482613736390) |
| 30 | Chơi bằng đồ có sẵn ở nhà | Khu chơi dán băng dính đỏ, cốc và bóng đỏ, xanh rải khắp; bé và bố nhặt bóng theo màu bỏ vào lọ. | 82 ng | huong-dan | mau-sac, van-dong-tho | Y031, Y033 | [mở](https://www.facebook.com/reel/1550240854830829) |
