# Kho học liệu: Facebook "Tima Dushkov"

Kho này ghi lại các reel (video ngắn) của trang Facebook [Tima Dushkov](https://www.facebook.com/profile.php?id=100092302239904) để tra cứu sau.
Đây là nguồn **gợi ý**, không phải nguồn để viết bài: nội dung bài trong app vẫn phải lấy từ nguồn y tế theo SPEC.
Chưa có gì trong kho này được đưa lên web.

- Thu thập: xem khi **chưa đăng nhập** (Tri không muốn đăng nhập Facebook).
  - Đợt 1, 31/12/2026: 30 reel tab Reels cho xem khi chưa đăng nhập (STT 1–30).
  - Đợt 2, 02/01/2027: Tri gửi tệp 60 link reel tự lấy; 30 link trùng đợt 1, 30 link mới được ghi thêm (STT 31–60, giữ thứ tự trong tệp).
- Số video: **60**.
- Dữ liệu đầy đủ: [du-lieu.json](du-lieu.json) và [du-lieu.csv](du-lieu.csv).
- Ý tưởng rút ra nằm ở [sổ ý tưởng](../../y-tuong/README.md), mục K04.

## Trang này là gì

Một ông bố người Ukraina tự nuôi con gái, quay các trò chơi vận động ở nhà với bé (khoảng 2–3 tuổi trong phần lớn video).
Đồ dùng đơn giản: cốc nhựa, bóng nhỏ, gậy, băng dính màu, thảm, con lăn xốp, đĩa tạ. Mỗi video ngắn, chỉ có nhạc và một dòng chữ trên hình (phần lớn tiếng Ukraina, vài video tiếng Nga hoặc tiếng Anh), không có lời giảng.
Khoảng 745 nghìn người theo dõi. Nhạc gốc của nhiều video ghi tài khoản Instagram của gia đình, nên có thể video được đăng lại từ Instagram.
Có 2 video quảng cáo sách thiếu nhi; vài video có chú thích giới thiệu bộ trò chơi của tác giả hoặc quảng cáo đồ ngủ. 5 video ở đợt 2 là cảnh sinh hoạt (sinh nhật, đi chơi, bố tập tạ), không phải trò chơi.

## Mỗi video có gì

| Trường | Nghĩa |
|---|---|
| `stt` | 1–30: thứ tự như tab Reels (video đầu có 47 triệu lượt xem, có lẽ được trang đẩy lên đầu); 31–60: thứ tự trong tệp link Tri gửi |
| `dot`, `ngay_xem` | Đợt ghi (1 hoặc 2) và ngày xem |
| `id`, `link` | Mã reel và đường dẫn |
| `kenh`, `tac_gia` | Tên trang |
| `chu_tren_video`, `chu_tren_video_vi` | Dòng chữ in trên video, chép nguyên văn và dịch tiếng Việt |
| `chu_thich_goc` | Chú thích của bài, chép nguyên văn; chỗ Facebook cắt ngắn thì có dấu `…`. Tên bé đã bỏ |
| `mo_ta` | Trò chơi trong video, Claude viết ngắn sau khi xem hình |
| `ngay_dang` | Ngày đăng. Trang reel không hiện ngày khi chưa đăng nhập, chỉ biết ngày của video mới nhất (thấy ở tab Bài viết) |
| `luot_xem` | Lượt xem ngày 31/12/2026, làm tròn như tab Reels. Chỉ có ở đợt 1; đợt 2 để trống |
| `cam_xuc` | Số cảm xúc (thích, tim…) làm tròn như trang reel ngày 02/01/2027. Chỉ có ở đợt 2 |
| `nhan`, `nhom`, `doi_tuong`, `loai` | Như kho TikTok. `loai`: `huong-dan` (video cho thấy cách chơi), `quang-cao` hoặc `doi-thuong` (cảnh sinh hoạt, không phải trò chơi) |
| `tuoi`, `tuoi_nguon` | Tuổi bé ước theo hình (`ước theo hình`); trang không ghi tuổi. Video sinh nhật có nến số 3 |
| `ky_nang` | Kỹ năng trò chơi luyện, xem bảng dưới |
| `chu_de` | Đồ dùng chính: `coc`, `bong`, `gay`, `bang-dinh-mau`, `xuc-xac`, `dia-ta`, `con-lan`, `bong-bay`, `chuong-ngai-vat`, `sach`, `bang-mau`, `khoi-go`, `khoi-nho`, `khay-trung`, `so`, `me-cung`, `ong-hut`, `day`, `que`, `bit-mat`, `than-the` (chỉ dùng người), `ta`, `sinh-hoat`, `ngoai-troi` |
| `y_tuong` | Mã ý trong sổ ý tưởng |

## Giới hạn cần biết

- Không đăng nhập thì tab Reels dừng ở 30 video. 30 video đợt 2 có được nhờ Tri tự lấy link; trang có thể còn video khác. Chưa tìm thấy trang này đăng cùng video ở YouTube hay TikTok.
- Đợt 1 có lượt xem, đợt 2 chỉ có số cảm xúc, nên không so được độ phổ biến giữa hai đợt.
- Nhãn do Claude gắn sau khi xem **hình** (video tắt tiếng, xem vài khung hình mỗi video), chưa ai duyệt. Video không có lời giảng nên hình là đủ để biết trò chơi.
- Vài video có đĩa tạ, gậy dài, bé nhảy xuống từ chỗ cao có bố đỡ; một video bố nâng tạ khi bé ngồi trên vai. Khi viết bài cần đối chiếu an toàn theo nguồn y tế, không lấy nguyên trò.
- Vài mô tả ở đợt 2 chỉ dựa vào khung đầu video, có ghi chú ở cột `ghi_chu`.

## Thống kê

| Loại | Số video |
|---|---|
| `huong-dan` | 53 |
| `doi-thuong` | 5 |
| `quang-cao` | 2 |

| Kỹ năng | Nghĩa | Số video |
|---|---|---|
| `van-dong-tho` | vận động thô (chạy, nhảy, bò) | 24 |
| `van-dong-tinh` | vận động tinh (đôi tay) | 14 |
| `tay-mat` | phối hợp tay mắt | 12 |
| `mau-sac` | màu sắc | 9 |
| `thang-bang` | thăng bằng | 8 |
| `thang-thua` | học thắng thua | 6 |
| `phan-xa` | phản xạ | 5 |
| `chu-y` | chú ý, tập trung | 5 |
| `phoi-hop` | phối hợp toàn thân | 4 |
| `so-dem` | số và đếm | 3 |
| `theo-luot` | chơi theo lượt | 3 |
| `ghi-nho` | ghi nhớ | 3 |
| `nhay` | nhảy | 3 |
| `tung-bat` | tung bắt bóng | 2 |
| `bat-chuoc` | bắt chước | 2 |

## Danh sách

Cột Lượt xem / cảm xúc: đợt 1 là lượt xem, đợt 2 là số cảm xúc (ghi thêm chữ cx).

| STT | Chữ trên video (dịch) | Trò chơi | Lượt xem / cảm xúc | Loại | Kỹ năng | Ý | Link |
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
| 31 | Cùng rèn khéo léo | Bố thả một ống treo trên sợi dây lên xuống trên bàn có cốc nhỏ; bé đứng cạnh, nhanh tay lấy cốc trước khi ống chạm xuống. | 1,5 tr cx | huong-dan | phan-xa, van-dong-tinh | Y033 | [mở](https://www.facebook.com/reel/1148088197557606) |
| 32 | Có bố bên cạnh thì không chán | Vạch băng dính dài trên sàn, quả bóng đá và cái giỏ; hai bố con chơi đưa bóng dọc vạch về phía giỏ. | 382 ng cx | huong-dan | van-dong-tho, tay-mat | Y033 | [mở](https://www.facebook.com/reel/1115993230804560) |
| 33 | Trò chơi mang lại phát triển | Bố ngồi xổm cầm gậy, bé bò trên thảm và chui qua dưới gậy. | 17 ng cx | huong-dan | van-dong-tho | Y033 | [mở](https://www.facebook.com/reel/1212359268024538) |
| 34 | Chơi nhiều hơn, vui nhiều hơn | Đĩa bóng màu trên sàn; hai bố con quỳ trên thảm, dùng gậy gắn cốc để múc bóng mang về lọ. | 6 ng cx | huong-dan | tay-mat, van-dong-tinh | Y033 | [mở](https://www.facebook.com/reel/2390888581672003) |
| 35 | Trận đấu nhỏ với bố | Ô vuông dán băng dính trên sàn; hai bố con tung, đánh bóng bay qua lại trong ô. | 5 ng cx | huong-dan | tay-mat, van-dong-tho | Y033 | [mở](https://www.facebook.com/reel/2353559098733495) |
| 36 | (không có) | Bé nằm sấp chống tay trên thảm, đẩy hai quả bóng về phía bố đang ngồi đối diện. | 11 ng cx | huong-dan | van-dong-tho | Y033 | [mở](https://www.facebook.com/reel/29134634116237068) |
| 37 | 15 phút chơi, lợi ích nhiều năm | Hai bố con mỗi người cầm một cây gậy ngắn, bé đứng trên miếng dán trên sàn, tập động tác theo bố. | 17 ng cx | huong-dan | phoi-hop, bat-chuoc | Y033 | [mở](https://www.facebook.com/reel/1183929104192432) |
| 38 | Mỗi trò chơi mở ra điều mới | Bảng có chấm màu trên bàn và bảng vẽ ở xa; hai bố con chạy qua lại, nhớ màu rồi tô hoặc chỉ đúng màu trên bảng kia. | 6 ng cx | huong-dan | mau-sac, ghi-nho, van-dong-tho | Y031, Y033 | [mở](https://www.facebook.com/reel/1739383417583943) |
| 39 | Cùng rèn khéo léo | Những thanh gỗ nhiều màu xếp thành chồng trên bàn tròn; hai bố con lần lượt rút hoặc xếp thanh gỗ cho khỏi đổ. | 12 ng cx | huong-dan | van-dong-tinh, chu-y, theo-luot | Y033 | [mở](https://www.facebook.com/reel/1679389160361755) |
| 40 | Chơi nhiều hơn, vui nhiều hơn | Hai vạch băng dính vàng, đỏ trên sàn có cốc dọc theo; hai bố con đi dọc vạch cắm que màu vào từng cốc. | 8 ng cx | huong-dan | van-dong-tinh, van-dong-tho | Y033 | [mở](https://www.facebook.com/reel/1488369283236659) |
| 41 | Mỗi trò chơi là một khám phá nhỏ | Bàn kẻ ô băng dính màu, hai hàng cốc xanh và đỏ; bố úp chiếc hộp trong suốt ở đầu bàn, bé chạy tới chơi cùng. | 5 ng cx | huong-dan | mau-sac, tay-mat | Y033 | [mở](https://www.facebook.com/reel/1614335967042480) |
| 42 | (không có) | Tháp cốc giấy dựng ở đầu bàn; hai bố con đứng sau vạch băng dính xanh, lăn bóng cho đổ tháp. | 5 ng cx | huong-dan | tay-mat, tung-bat | Y033 | [mở](https://www.facebook.com/reel/1622869792464180) |
| 43 | (không có) | Bố quỳ giữa thảm, quét cây gậy dài sát sàn thành vòng; bé ở mép thảm nhảy qua khi gậy tới. | 25 ng cx | huong-dan | nhay, phan-xa | Y033 | [mở](https://www.facebook.com/reel/1706439487659890) |
| 44 | (không có) | Hai bố con kẹp quả bóng giữa hai trán, nắm tay nhau, cùng đi mang bóng tới chiếc bàn nhỏ mà không để rơi. | 250 ng cx | huong-dan | phoi-hop, thang-bang | Y033 | [mở](https://www.facebook.com/reel/29872407399114347) |
| 45 | Bố nghĩ ra, con gái chinh phục | Hai bố con cúi người giữ quả bóng giữa trán, cùng đi tới chỗ lọ đựng bóng nhỏ và cột gỗ xếp chồng. | 14 ng cx | huong-dan | phoi-hop, thang-bang | Y033 | [mở](https://www.facebook.com/reel/2743924096044498) |
| 46 | (không có) | Cảnh vui trong nhà: bố ngồi trên giường xem điện thoại, bé trùm chăn nằm cạnh. Không phải trò chơi. | 999 cx | doi-thuong |  |  | [mở](https://www.facebook.com/reel/2239710843560373) |
| 47 | Mỗi trò chơi là một kỹ năng mới | Khay đựng trứng tô nhiều màu ở cuối bàn, mũi tên băng dính chỉ tới; hai bố con lấy bóng bàn trong lọ, thả cho bóng nảy vào ô khay. | 10 ng cx | huong-dan | tay-mat, mau-sac | Y033 | [mở](https://www.facebook.com/reel/1780364999702041) |
| 48 | Phát triển qua trò chơi | Bàn có dải số 1 đến 7 và hàng cốc ở cuối, hai bên mép xếp cốc; bố con lấy bóng bàn trong lọ, thả cho bóng rơi vào cốc dưới các số. | 12 ng cx | huong-dan | tay-mat, so-dem | Y033 | [mở](https://www.facebook.com/reel/1539821939204967) |
| 49 | Mê cung cả căn phòng | Mê cung băng dính xanh, vàng, đỏ khắp sàn phòng, có cốc, nón và mũi tên; hai bố con mỗi người lăn hoặc đẩy bóng theo đường mê cung. | 5 ng cx | huong-dan | van-dong-tho, chu-y | Y033 | [mở](https://www.facebook.com/reel/2100239653961546) |
| 50 | (không có) | Hai bố con đi chơi ngoài trời ở vùng núi, đứng cạnh chiếc xe địa hình. Không phải trò chơi. | 920 cx | doi-thuong |  |  | [mở](https://www.facebook.com/reel/1793028315260945) |
| 51 | (không có) | Cảnh vui theo nhạc: bố bế bé vắt qua vai, đùa giỡn trong phòng. Không phải trò chơi có hướng dẫn. | 25 ng cx | doi-thuong |  |  | [mở](https://www.facebook.com/reel/2320903168750920) |
| 52 | Mỗi ngày một trò chơi, một thành tích mới | Đĩa bóng nhiều màu trên bàn; hai bố con lần lượt xếp bóng và cốc chồng lên nhau thành tháp cao cho khỏi đổ. | 14 ng cx | huong-dan | van-dong-tinh, chu-y, theo-luot | Y033 | [mở](https://www.facebook.com/reel/4481108852111882) |
| 53 | Bố đấu con gái: hiệp mới | Bé nằm ngửa trên thảm, dùng hai chân kẹp bóng nhỏ đưa qua đầu tới sợi dây căng phía sau; bố ngồi cạnh đưa bóng và thi cùng. | 2 ng cx | huong-dan | van-dong-tho, thang-thua | Y033, Y034 | [mở](https://www.facebook.com/reel/2149712575651836) |
| 54 | (không có) | Sinh nhật bé: bố quỳ cầm bánh có cây nến số 3, bé đứng thổi nến giữa chùm bóng bay. Không phải trò chơi. | 3 ng cx | doi-thuong |  |  | [mở](https://www.facebook.com/reel/3788548597943957) |
| 55 | Rèn không chỉ đôi tay mà cả tư duy | Bố bịt mắt bé bằng khăn; trên bàn nhỏ có ba cốc xếp chồng, bé nhớ chỗ rồi bịt mắt tìm và xếp lại cốc. | 9 ng cx | huong-dan | ghi-nho, van-dong-tinh | Y033 | [mở](https://www.facebook.com/reel/27401826479515386) |
| 56 | Chơi mà có ích | Bàn chia đôi bằng vạch băng dính đỏ, mỗi bên có khối xếp hình nhỏ; hai bố con mỗi người cầm cốc giấy, thi nhau úp hoặc gom khối bằng cốc. | 33 ng cx | huong-dan | van-dong-tinh, thang-thua | Y033, Y034 | [mở](https://www.facebook.com/reel/1485329053475311) |
| 57 | (không có) | Bàn chia đôi bằng vạch xanh, mỗi người một ô vuông vàng hoặc đỏ có ba cốc; hai bố con thi dùng ống hút hút cốc lên để xếp chồng, bé xong trước giơ tay mừng. | 109 ng cx | huong-dan | van-dong-tinh, thang-thua | Y033, Y034 | [mở](https://www.facebook.com/reel/1273284328343813) |
| 58 | Hình như bố đã nuôi ra một đối thủ | Hai bố con ngồi hai bên bàn tròn nhỏ, mỗi người cầm que nhỏ và thi làm cùng một việc bằng tay. | 14 ng cx | huong-dan | van-dong-tinh, thang-thua | Y033, Y034 | [mở](https://www.facebook.com/reel/1523718256265212) |
| 59 | Khoản đầu tư tốt nhất là sức khỏe của con | Bố quỳ trên thảm nâng tạ đòn trong khi bé ngồi trên vai, xung quanh có bánh tạ. Đây là bài tập của người lớn, không phải trò cho trẻ. | 20 ng cx | doi-thuong |  |  | [mở](https://www.facebook.com/reel/2202635747353705) |
| 60 | Trò nhỏ, niềm vui lớn | Bố ngồi duỗi chân trên thảm, bé bước hoặc nhảy qua chân bố; bố nâng hạ chân thay đổi độ cao. | 145 ng cx | huong-dan | nhay, thang-bang | Y033 | [mở](https://www.facebook.com/reel/1662702435229813) |
