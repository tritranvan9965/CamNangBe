# Kho học liệu: TikTok "Duyên tắm bé _kích sữa"

Kho này ghi lại **mọi bài** của kênh TikTok [@userx54695c58d](https://www.tiktok.com/@userx54695c58d) để tra cứu sau.
Đây là nguồn **gợi ý**, không phải nguồn để viết bài: nội dung bài trong app vẫn phải lấy từ nguồn y tế theo SPEC.
Chưa có gì trong kho này được đưa lên web.

- Thu thập: 13/12/2026, xem trang kênh khi đã đăng nhập.
- Số bài: **551** (536 video, 15 bài ảnh), đăng từ 2025-07-14 đến 2026-12-13.
- Dữ liệu đầy đủ: [du-lieu.json](du-lieu.json) (cho máy đọc) và [du-lieu.csv](du-lieu.csv) (mở bằng Excel hoặc Google Sheets).
- Ý tưởng rút ra nằm ở [sổ ý tưởng](../../y-tuong/README.md), mục K01.

## Mỗi bài có gì

| Trường | Nghĩa |
|---|---|
| `stt` | Số thứ tự trong kho (bài ghim lên đầu, còn lại mới nhất trước) |
| `id`, `link` | Mã bài và đường dẫn tới bài trên TikTok |
| `loai_bai` | `video` hoặc `anh` (bài nhiều ảnh kèm nhạc) |
| `kenh`, `tac_gia` | Tài khoản và tên kênh |
| `ngay_dang`, `gio_dang` | Ngày giờ đăng, giờ Việt Nam. **Suy từ mã bài** (TikTok ghi thời điểm đăng trong mã), không đọc từ trang |
| `mo_ta_nguyen_van` | Mô tả của bài, chép nguyên văn cả thẻ # và lỗi chính tả |
| `am_thanh` | Nhạc hoặc âm thanh của bài |
| `luot_xem` | Lượt xem tại ngày 13/12/2026, đã làm tròn như TikTok hiện (ví dụ 34.5K thành 34500) |
| `ghim` | Bài được kênh ghim lên đầu |
| `nhan` | Nhãn gộp: các nhóm SPEC của bài, thêm `me` nếu bài nói về mẹ |
| `nhom` | Nhóm SPEC: `cham-soc`, `dinh-duong`, `phat-trien`, `day-con`, `suc-khoe`, `an-toan` |
| `doi_tuong` | `be`, `me`, `me-va-be` (ví dụ cho bú, tắc tia), hoặc `khong-ro` |
| `tuoi`, `tuoi_nguon` | Tuổi của bé. `mô tả` là lấy từ mô tả bài; `ước theo chủ đề` là lấy theo ý tưởng tương ứng trong sổ |
| `loai` | `huong-dan`, `hoi-dap` (trả lời câu hỏi của người xem), `quang-cao` (giới thiệu sản phẩm), `quang-ba-dich-vu` (khoe khách, học viên, đội làm việc), `doi-thuong` (chuyện thường ngày, cảm ơn, hoặc tiêu đề quá ngắn để biết chủ đề), `khong-lien-quan`, `khong-ro` |
| `y_tuong` | Mã ý trong sổ ý tưởng (Y001…) |
| `ghi_chu` | Ghi chú riêng của bài |

## Giới hạn cần biết

- **Nhãn do Claude gắn tự động theo mô tả**, chưa ai duyệt. Mô tả thường chỉ là tiêu đề ngắn, nên nhãn có thể sai. Tri sửa thẳng trong file hoặc nhắn để Claude sửa.
- **Chưa đọc chữ trên video và chưa nghe lời nói.** Nhiều video có chữ in trên hình; ý chính thường nằm ở lời nói. Kênh không có phụ đề riêng.
- Không ghi lượt thích, bình luận, lượt lưu vì trang kênh không hiện.
- 162 bài có nhãn `me` (Tri chưa quyết có thêm nhóm cho mẹ hay không).
- 21 bài cũ nhất (tháng 7 và tháng 12/2025) là nội dung khác trước khi kênh chuyển sang chăm bé (bói bài, chuyện làm TikTok), ghi `khong-lien-quan`.
- 8 bài không có mô tả nên không gắn được nhãn; trang kênh cũng không hiện lượt xem của các bài này.

## Thống kê

| Loại | Số bài |
|---|---|
| `huong-dan` | 332 |
| `doi-thuong` | 94 |
| `hoi-dap` | 39 |
| `quang-cao` | 34 |
| `quang-ba-dich-vu` | 23 |
| `khong-lien-quan` | 21 |
| `khong-ro` | 8 |

## Danh sách

Mô tả dưới đây đã bỏ thẻ # và cắt ngắn; bản đầy đủ ở file dữ liệu.

| STT | Ngày | Mô tả | Lượt xem | Loại | Nhãn | Ý | Link |
|---|---|---|---|---|---|---|---|
| 1 | 2026-10-21 | Cách phân biệt ngày đêm (ghim) | 1.4 tr | huong-dan | cham-soc | Y009 | [mở](https://www.tiktok.com/@userx54695c58d/video/7698892848267119892) |
| 2 | 2026-09-06 | Trả lời @Hạnh Nhân 🐁 1996 LC phải tập cho con ti thi mới có sữa (ghim) | 2.5 tr | hoi-dap | dinh-duong, phat-trien, me | Y002, Y005, Y023 | [mở](https://www.tiktok.com/@userx54695c58d/video/7682204308590447892) |
| 3 | 2026-12-13 | Ông bố 2 con lần đầu đóng bỉm nè | 27.5 ng | huong-dan | cham-soc | Y012 | [mở](https://www.tiktok.com/@userx54695c58d/video/7718575047106972948) |
| 4 | 2026-12-13 | Chăn chống ngạt mềm êm lăm luon | 2.1 ng | quang-cao | an-toan | Y020 | [mở](https://www.tiktok.com/@userx54695c58d/video/7718572911757495573) |
| 5 | 2026-12-13 | Tu ti sai khớp | 15.5 ng | huong-dan | dinh-duong, me | Y005 | [mở](https://www.tiktok.com/@userx54695c58d/video/7718560344926424340) |
| 6 | 2026-12-13 | Bị đau bị thụt các mẹ dùng cái nay nha | 765 | quang-cao | dinh-duong, me | Y015 | [mở](https://www.tiktok.com/@userx54695c58d/video/7718559857707699477) |
| 7 | 2026-12-12 | Trả lời @kemly..1 cảm ơn bạn nhé | 3.6 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7718423520698584321) |
| 8 | 2026-12-12 | Sai lầm của rất nhiều ba mẹ | 2.8 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7718235896868359445) |
| 9 | 2026-12-12 | Mua núm này chỉ vứt xó thui | 4.8 ng | quang-cao |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7718193971465358613) |
| 10 | 2026-12-12 | Muốn con thông minh | 406.4 ng | huong-dan | phat-trien | Y028 | [mở](https://www.tiktok.com/@userx54695c58d/video/7718193628551597333) |
| 11 | 2026-12-12 | Khóc không nín thì làm sao | 130.2 ng | huong-dan | cham-soc | Y010 | [mở](https://www.tiktok.com/@userx54695c58d/video/7718187467656006933) |
| 12 | 2026-12-12 | Trả lời @tiemnhamia66 cảm ơn e đã phản hồi thích lắm ạ | 978 | quang-cao |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7718187331051605268) |
| 13 | 2026-12-11 | Tu ti bị thụt bị đau dung e trợ tu ti nay nhé | 3.5 ng | quang-cao | dinh-duong, me | Y015 | [mở](https://www.tiktok.com/@userx54695c58d/video/7718058573707709716) |
| 14 | 2026-12-11 | Vắt sữa không kiệt Sẽ dễ mất sữa | 1.3 ng | huong-dan | dinh-duong, me | Y002, Y014, Y021 | [mở](https://www.tiktok.com/@userx54695c58d/video/7717826847974739220) |
| 15 | 2026-12-11 | Dùng êm lắm nha em bé cũng hơp tác nữa | 2.5 ng | quang-cao |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7717817618148691220) |
| 16 | 2026-12-11 | Cho con tu ti bình sai cách | 41.9 ng | huong-dan | dinh-duong | Y013 | [mở](https://www.tiktok.com/@userx54695c58d/video/7717817592932568341) |
| 17 | 2026-12-10 | Kem ngừa hăm an toàn hiệu quả | 5.0 ng | quang-cao | cham-soc | Y012 | [mở](https://www.tiktok.com/@userx54695c58d/video/7717544544627166516) |
| 18 | 2026-12-10 | Con khóc đòi sữa | 26.2 ng | huong-dan | cham-soc, dinh-duong | Y006, Y010 | [mở](https://www.tiktok.com/@userx54695c58d/video/7717444213478051124) |
| 19 | 2026-12-10 | Tu ti bị thụt dùng em này chân ái luôn | 24.0 ng | quang-cao | dinh-duong, me | Y015 | [mở](https://www.tiktok.com/@userx54695c58d/video/7717444059924647189) |
| 20 | 2026-12-09 | Đã buồn ngủ cô cứ bắt tập | 2.4 ng | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7717314403938372885) |
| 21 | 2026-12-09 | Cho con tu ti sai khớp ngậm thi làm sao mà ra sữa | 11.8 ng | huong-dan | dinh-duong, me | Y005 | [mở](https://www.tiktok.com/@userx54695c58d/video/7717180711555403009) |
| 22 | 2026-12-09 | Khi bé đói khóc cần làm gì | 3.9 ng | huong-dan | cham-soc, dinh-duong | Y006, Y010 | [mở](https://www.tiktok.com/@userx54695c58d/video/7717180666932170004) |
| 23 | 2026-12-09 | Cách vỗ ợ cho trẻ sinh non | 19.8 ng | huong-dan | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7717081140749815061) |
| 24 | 2026-12-09 | Trả lời @hinmakeup18 nún trợ tu ti chân ái luôn dòng này nó hít oki á | 3.0 ng | hoi-dap | dinh-duong, me | Y015 | [mở](https://www.tiktok.com/@userx54695c58d/video/7717080652109073684) |
| 25 | 2026-12-08 | Cách massge ngực bằng tay | 5.6 ng | huong-dan | cham-soc | Y027 | [mở](https://www.tiktok.com/@userx54695c58d/video/7716711605781712149) |
| 26 | 2026-12-08 | Núm trợ tu ti có ra sữa hay không | 4.7 ng | quang-cao | dinh-duong, me | Y015 | [mở](https://www.tiktok.com/@userx54695c58d/video/7716711311463189781) |
| 27 | 2026-12-08 | Dung dịch vệ sinh cho bé hạn chế tình trạng hăm | 1.8 ng | quang-cao | cham-soc | Y012 | [mở](https://www.tiktok.com/@userx54695c58d/video/7716707112402832646) |
| 28 | 2026-12-08 | Bé vàng da thì lam thế nào | 46.7 ng | huong-dan | suc-khoe | Y011 | [mở](https://www.tiktok.com/@userx54695c58d/video/7716707062062894388) |
| 29 | 2026-12-07 | Sữa non sau sinh 4 ngay ne | 4.0 ng | quang-cao | dinh-duong, me | Y004, Y014 | [mở](https://www.tiktok.com/@userx54695c58d/video/7716421383797951765) |
| 30 | 2026-12-07 | Mẹ tập đầu cho con tu ti đúng khớp | 2.4 ng | quang-cao | dinh-duong, phat-trien, me | Y005, Y023 | [mở](https://www.tiktok.com/@userx54695c58d/video/7716336531740331285) |
| 31 | 2026-12-07 | Muốn cho con tu ti đúng khớp mẹ nhất định làm điều nay nhé | 3.1 ng | quang-cao | dinh-duong, me | Y005 | [mở](https://www.tiktok.com/@userx54695c58d/video/7716336413054143764) |
| 32 | 2026-12-06 | Bé đầy hơi thi mẹ lam sao | 12.1 ng | huong-dan | suc-khoe | Y008 | [mở](https://www.tiktok.com/@userx54695c58d/video/7716115246515064065) |
| 33 | 2026-12-06 | Trả lời @tiemnhamia66 nát ra rui thi mệt lắm ạ | 4.4 ng | quang-cao | dinh-duong, me | Y015 | [mở](https://www.tiktok.com/@userx54695c58d/video/7715965700535274773) |
| 34 | 2026-12-06 | Cách vỗ ợ êm cho bé | 24.1 ng | huong-dan | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7715965633808157972) |
| 35 | 2026-12-05 | Dùng sai cách Khiến tu ti bị tổn thương | 1.7 ng | huong-dan | dinh-duong, me | Y015 | [mở](https://www.tiktok.com/@userx54695c58d/video/7715674736965061894) |
| 36 | 2026-12-05 | Trả lời @chuppana7 hút ra bình thường e ạ | 3.1 ng | quang-cao | dinh-duong, me | Y014 | [mở](https://www.tiktok.com/@userx54695c58d/video/7715673094051958037) |
| 37 | 2026-12-05 | Trẻ đêm bị đầy hơi | 92.8 ng | huong-dan | suc-khoe | Y008 | [mở](https://www.tiktok.com/@userx54695c58d/video/7715591781701684501) |
| 38 | 2026-12-05 | Mua về không dính chỉ vứt xó | 3.5 ng | quang-cao |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7715591599895383317) |
| 39 | 2026-12-04 | Cách vệ sinh cho bé gái | 43.3 ng | huong-dan | cham-soc | Y012 | [mở](https://www.tiktok.com/@userx54695c58d/video/7715224864503713076) |
| 40 | 2026-12-04 | Cách sử dụng núm trợ tu ti | 3.4 ng | quang-cao | dinh-duong, me | Y015 | [mở](https://www.tiktok.com/@userx54695c58d/video/7715224832241143060) |
| 41 | 2026-12-03 | Cho con tu ti trực tiếp Là chân ái nhất | 1.9 ng | huong-dan | dinh-duong, me | Y005 | [mở](https://www.tiktok.com/@userx54695c58d/video/7714862245179608340) |
| 42 | 2026-12-03 | Trả lời @hinmakeup18 khi bé sử dụng trợ tu ti rất hợp tác | 4.8 ng | quang-cao | dinh-duong, me | Y015 | [mở](https://www.tiktok.com/@userx54695c58d/video/7714851807498997012) |
| 43 | 2026-12-03 | Cách vỗ ợ cho bé | 5.9 ng | huong-dan | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7714851294070033685) |
| 44 | 2026-12-02 | Trả lời @th.n2749 chân ái lắm luôn các me ơi | 6.6 ng | quang-cao |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7714648392969850133) |
| 45 | 2026-12-02 | Có lên vỗ ợ khi cho con bú | 13.1 ng | huong-dan | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7714584453770693940) |
| 46 | 2026-12-02 | Dùng xilanh để hút sữa non | 1.8 ng | quang-cao | dinh-duong, me | Y014 | [mở](https://www.tiktok.com/@userx54695c58d/video/7714487052565433620) |
| 47 | 2026-12-02 | Đừng bao giờ để tu ti bị đau rui mới tim cách nha | 39.2 ng | quang-cao | dinh-duong, me | Y015 | [mở](https://www.tiktok.com/@userx54695c58d/video/7714486355845336321) |
| 48 | 2026-12-02 | Xông hơ | 2.6 ng | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7714485316375137556) |
| 49 | 2026-12-01 | Trẻ tu ti xong ngủ thi lam thê nao | 117.7 ng | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7714104896697404693) |
| 50 | 2026-12-01 | Muốn con hưởng trọm những giọt sữa non mẹ nhất đinh phải lam điểu nay nhe | 4.0 ng | quang-cao | dinh-duong, me | Y014 | [mở](https://www.tiktok.com/@userx54695c58d/video/7714104843169795348) |
| 51 | 2026-12-01 | Nguyên nhân khiến trẻ bii hăm | 202.4 ng | huong-dan | cham-soc | Y012 | [mở](https://www.tiktok.com/@userx54695c58d/video/7714104385755745556) |
| 52 | 2026-11-30 | Trợ tu ti hai lớp dùng chân ái luôn nha | 2.1 ng | huong-dan | dinh-duong, me | Y015 | [mở](https://www.tiktok.com/@userx54695c58d/video/7713747864882580757) |
| 53 | 2026-11-30 | Cách vỗ ợ khi con ngủ | 21.4 ng | huong-dan | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7713747793856269589) |
| 54 | 2026-11-30 | Trả lời @hòn tới đâyy này dùng phải nói quá ổn luôn ý | 18.5 ng | quang-cao |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7713735047525780756) |
| 55 | 2026-11-30 | Mẹ thấy mềm cam thấy nhẹ | 1.1 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7713734866830953748) |
| 56 | 2026-11-29 | Núm trợ tu ti chân ái cho mẹ bầu chuẩn bị đi sinh | 6.6 ng | quang-cao | dinh-duong, me | Y004, Y015 | [mở](https://www.tiktok.com/@userx54695c58d/video/7713374174982524181) |
| 57 | 2026-11-29 | Trẻ sơ sinh bao lâu cho tu ti một lần | 80.2 ng | huong-dan | dinh-duong | Y006 | [mở](https://www.tiktok.com/@userx54695c58d/video/7713369384613350677) |
| 58 | 2026-11-29 | Trả lời @cunon9x có em này dùng thì ngon luôn | 4.0 ng | quang-cao |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7713363649863109889) |
| 59 | 2026-11-29 | Cách vỗ ợ ma bé nao cũng mê | 42.9 ng | huong-dan | cham-soc, me | Y004, Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7713363154675207476) |
| 60 | 2026-11-28 | Trả lời @hòn tới đâyy dùng em này chân ái luôn thụt cơ nào dùng oki | 16.7 ng | quang-cao | dinh-duong, me | Y015 | [mở](https://www.tiktok.com/@userx54695c58d/video/7713180957230058758) |
| 61 | 2026-11-28 | Ti bình sai khớp | 114.9 ng | huong-dan | dinh-duong | Y013 | [mở](https://www.tiktok.com/@userx54695c58d/video/7713007285668187444) |
| 62 | 2026-11-28 | Trả lời @thuylinhlung1908 các mẹ bầu dùng này oki lắm nè | 6.2 ng | hoi-dap | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7713006531041643796) |
| 63 | 2026-11-27 | Trả lời @thuylinhlung1908 dùng cái nay chân ai luôn nha các mẹ | 17.2 ng | quang-cao |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7712788758591966484) |
| 64 | 2026-11-27 | Máy bay của nhà em nè | 119.5 ng | huong-dan | cham-soc | Y017 | [mở](https://www.tiktok.com/@userx54695c58d/video/7712655833049419029) |
| 65 | 2026-11-26 | Tập nằm sấp cho con | 58.0 ng | huong-dan | phat-trien | Y016 | [mở](https://www.tiktok.com/@userx54695c58d/video/7712260661400620309) |
| 66 | 2026-11-25 | Đầu tu ti bị thụt nhớ tham khảo | 29.4 ng | quang-cao | cham-soc, dinh-duong, me | Y012, Y015 | [mở](https://www.tiktok.com/@userx54695c58d/video/7711896938727197973) |
| 67 | 2026-11-25 | Cách set up cho ti nằm nhẹ nhàng | 4.5 ng | huong-dan | dinh-duong, me | Y005 | [mở](https://www.tiktok.com/@userx54695c58d/video/7711896858557173012) |
| 68 | 2026-11-24 | Cách cho con tu ti hiệu quả | 4.3 ng | huong-dan | dinh-duong, me | Y005 | [mở](https://www.tiktok.com/@userx54695c58d/video/7711509410329267476) |
| 69 | 2026-11-23 | Núm trợ tu ti chân ái cho mẹ bầu | 74.3 ng | quang-cao | dinh-duong, me | Y004, Y015 | [mở](https://www.tiktok.com/@userx54695c58d/video/7711187779090369813) |
| 70 | 2026-11-22 | Cách vỗ ợ cho trẻ bị trào ngược | 9.4 ng | huong-dan | cham-soc, suc-khoe | Y007, Y008 | [mở](https://www.tiktok.com/@userx54695c58d/video/7710770518328184116) |
| 71 | 2026-11-22 | Núm trợ ti tâm đắc không phải mẹ nao cũng biết | 52.9 ng | quang-cao | dinh-duong, me | Y004, Y015 | [mở](https://www.tiktok.com/@userx54695c58d/video/7710770444336516373) |
| 72 | 2026-11-21 | Lam thê nao bit con no | 18.5 ng | huong-dan | dinh-duong | Y006 | [mở](https://www.tiktok.com/@userx54695c58d/video/7710423339403103509) |
| 73 | 2026-11-20 | Ban ngay con đòi ngủ cứ cho ngủ thoai mái nhé | 5.4 ng | huong-dan | dinh-duong | Y006 | [mở](https://www.tiktok.com/@userx54695c58d/video/7710039448276290836) |
| 74 | 2026-11-18 | Yêu em theo cách mềm mại | 132.5 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7709330665006714132) |
| 75 | 2026-11-17 | Sữa mẹ nóng không tăng cân | 79.4 ng | huong-dan | dinh-duong, me | Y021 | [mở](https://www.tiktok.com/@userx54695c58d/video/7708911398293622037) |
| 76 | 2026-11-14 | Hậu quat việc cho con tu ti sai khớp | 124.3 ng | huong-dan | dinh-duong, me | Y005 | [mở](https://www.tiktok.com/@userx54695c58d/video/7707867412359564565) |
| 77 | 2026-11-13 | Sai lầm của ba mẹ khi cho con tu ti bình sai tư thế khiến con hay bị sặc và đầy hơi: | 35.4 ng | quang-cao | dinh-duong, suc-khoe | Y008, Y013 | [mở](https://www.tiktok.com/@userx54695c58d/video/7707512097520749844) |
| 78 | 2026-11-10 | Xử lý khi bé la | 41.7 ng | huong-dan | cham-soc | Y010 | [mở](https://www.tiktok.com/@userx54695c58d/video/7706324943377599765) |
| 79 | 2026-11-10 | Cách mẹ tập đầu vỗ ợ | 11.2 ng | huong-dan | cham-soc, phat-trien | Y007, Y023 | [mở](https://www.tiktok.com/@userx54695c58d/video/7706318338263108884) |
| 80 | 2026-11-09 | Cả nhà cổ vũ cô | 6.7 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7705952484535176469) |
| 81 | 2026-11-08 | Cách gội đầu cho bé | 54.6 ng | huong-dan | cham-soc | Y001 | [mở](https://www.tiktok.com/@userx54695c58d/video/7705578736527232276) |
| 82 | 2026-11-08 | Cách lái máy bay | 347.9 ng | huong-dan | cham-soc | Y017 | [mở](https://www.tiktok.com/@userx54695c58d/video/7705578670269697281) |
| 83 | 2026-11-07 | Hiểu đúng về xông | 9.6 ng | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7705207091207834901) |
| 84 | 2026-11-06 | Trẻ sơ sinh quậy đêm | 459.1 ng | huong-dan | cham-soc | Y010 | [mở](https://www.tiktok.com/@userx54695c58d/video/7704829939694046465) |
| 85 | 2026-11-06 | Trả lời @Lan Mẹ 3 bé❤️ cam ơn bạn đã chia sẻ hữu ích quá ạ | 5.6 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7704829814208810260) |
| 86 | 2026-11-05 | Trẻ tu ti xong ma ngủ | 14.7 ng | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7704459558919458069) |
| 87 | 2026-11-04 | Sinh bạn trước k có sữa Đứa sau có sữa không ? | 4.0 ng | huong-dan | dinh-duong, me | Y021 | [mở](https://www.tiktok.com/@userx54695c58d/video/7704093199870086420) |
| 88 | 2026-11-03 | Cách vỗ ợ đơn giản | 25.5 ng | huong-dan | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7703725511763119380) |
| 89 | 2026-11-03 | Cách lật bé | 19.4 ng | huong-dan | phat-trien | Y023 | [mở](https://www.tiktok.com/@userx54695c58d/video/7703725259106684166) |
| 90 | 2026-11-02 | Sai lầm khi Cho con ti bình | 48.6 ng | huong-dan | dinh-duong | Y013 | [mở](https://www.tiktok.com/@userx54695c58d/video/7703347049164557569) |
| 91 | 2026-11-01 | Đừng chườm nóng nhiều quá | 3.3 ng | huong-dan | dinh-duong, me | Y003 | [mở](https://www.tiktok.com/@userx54695c58d/video/7702983351979805973) |
| 92 | 2026-11-01 | Tư thế vỗ ợ | 21.4 ng | huong-dan | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7702983266948697365) |
| 93 | 2026-10-31 | Đừng bao giờ cho người khác thơm trẻ | 2.3 ng | huong-dan | suc-khoe | Y019 | [mở](https://www.tiktok.com/@userx54695c58d/video/7702605873411116309) |
| 94 | 2026-10-31 | Trẻ bị nổi đỏ | 60.2 ng | huong-dan | suc-khoe | Y018 | [mở](https://www.tiktok.com/@userx54695c58d/video/7702605785381014805) |
| 95 | 2026-10-30 | Trẻ tu ti xong chớ | 13.2 ng | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7702236741876321556) |
| 96 | 2026-10-30 | Sai lầm khi hút sữa | 24.4 ng | huong-dan | dinh-duong, me | Y014 | [mở](https://www.tiktok.com/@userx54695c58d/video/7702236428800920852) |
| 97 | 2026-10-30 | Cách bế máy bay | 45.5 ng | huong-dan | cham-soc | Y017 | [mở](https://www.tiktok.com/@userx54695c58d/video/7702236376649043221) |
| 98 | 2026-10-29 | Mẹo ngủ ngày cày đêm ba mẹ ap dụng thử nhé | 283.0 ng | quang-cao | cham-soc | Y009 | [mở](https://www.tiktok.com/@userx54695c58d/video/7702034564608216372) |
| 99 | 2026-10-29 | Cho ti bình sai khớp | 9.3 ng | huong-dan | dinh-duong | Y013 | [mở](https://www.tiktok.com/@userx54695c58d/video/7701871026556243220) |
| 100 | 2026-10-29 | Làm thế nào để nhận biết con ti no | 3.9 ng | huong-dan | dinh-duong | Y006 | [mở](https://www.tiktok.com/@userx54695c58d/video/7701870698632842516) |
| 101 | 2026-10-28 | Tu ti mẹ nhanh đói | 54.4 ng | huong-dan | dinh-duong | Y006 | [mở](https://www.tiktok.com/@userx54695c58d/video/7701497791209606421) |
| 102 | 2026-10-28 | Cách vắt sữa | 2.6 ng | huong-dan | dinh-duong, me | Y014 | [mở](https://www.tiktok.com/@userx54695c58d/video/7701495671731277076) |
| 103 | 2026-10-27 | Mẹ sau sinh có bầu trộm | 10.0 ng | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7701124131529477382) |
| 104 | 2026-10-27 | Cho con tu ti nằm | 80.8 ng | huong-dan | dinh-duong, me | Y005 | [mở](https://www.tiktok.com/@userx54695c58d/video/7701124024805494036) |
| 105 | 2026-10-26 | Em bé 23 ngay nhà tui | 24.1 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7700764729190534420) |
| 106 | 2026-10-26 | Tập tummytime cho bé | 129.3 ng | huong-dan | phat-trien | Y016 | [mở](https://www.tiktok.com/@userx54695c58d/video/7700764714220965121) |
| 107 | 2026-10-25 | Tác tia mai tai đi tai lại | 2.2 ng | huong-dan | dinh-duong, me | Y003 | [mở](https://www.tiktok.com/@userx54695c58d/video/7700380770350779654) |
| 108 | 2026-10-25 | Kích thích con | 4.0 ng | huong-dan | phat-trien | Y028 | [mở](https://www.tiktok.com/@userx54695c58d/video/7700380058308971797) |
| 109 | 2026-10-25 | Dấu hiệu trẻ bị đầy hơi trướng bụng và cách xử lý | 38.8 ng | quang-cao | suc-khoe | Y008 | [mở](https://www.tiktok.com/@userx54695c58d/video/7700379888896789780) |
| 110 | 2026-10-24 | Không biết lên vui hay buồn ? | 3.6 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7700172492857511189) |
| 111 | 2026-10-24 | Thích e ấy tập thể dục | 4.8 ng | huong-dan | phat-trien | Y023 | [mở](https://www.tiktok.com/@userx54695c58d/video/7700010651057491220) |
| 112 | 2026-10-24 | Trẻ sơ sinh vặn mình có sao không ? | 170.9 ng | huong-dan | suc-khoe | Y026 | [mở](https://www.tiktok.com/@userx54695c58d/video/7700010618287377685) |
| 113 | 2026-10-24 | Chăm sóc mặt cho mẹ | 2.2 ng | huong-dan | cham-soc | Y012 | [mở](https://www.tiktok.com/@userx54695c58d/video/7700010023979584789) |
| 114 | 2026-10-23 | Mắc sai lầm khi xông | 3.0 ng | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7699633585371827476) |
| 115 | 2026-10-23 | Bé bị nổi đỏ | 70.2 ng | huong-dan | suc-khoe | Y018 | [mở](https://www.tiktok.com/@userx54695c58d/video/7699633422632897813) |
| 116 | 2026-10-23 | Cách vỗ ợ cungc đơn giản ne | 10.3 ng | huong-dan | cham-soc, me | Y004, Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7699633363409325332) |
| 117 | 2026-10-21 | Trẻ sơ sinh vặn mình có sao hay không | 7.4 ng | huong-dan | suc-khoe | Y026 | [mở](https://www.tiktok.com/@userx54695c58d/video/7698892766163684614) |
| 118 | 2026-10-21 | Sai lầm khi cho con ti | 3.3 ng | huong-dan | dinh-duong, me | Y005 | [mở](https://www.tiktok.com/@userx54695c58d/video/7698891994759810324) |
| 119 | 2026-10-20 | Giường có gai | 200.9 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7698519571212291349) |
| 120 | 2026-10-20 | Cách hút kiệt sữa | 18.8 ng | huong-dan | dinh-duong, me | Y014 | [mở](https://www.tiktok.com/@userx54695c58d/video/7698519554670087430) |
| 121 | 2026-10-19 | Dấu hiệu muốn làm gì ? | 3.0 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7698170929083419924) |
| 122 | 2026-10-19 | Đeo bông gòn vào tai | 18.9 ng | huong-dan | suc-khoe | Y026 | [mở](https://www.tiktok.com/@userx54695c58d/video/7698150154536258837) |
| 123 | 2026-10-18 | Vồ ợ cho trẻ sơ sinh | 111.1 ng | huong-dan | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7697777750689565953) |
| 124 | 2026-10-18 | Og ba lái máy bay | 215.4 ng | huong-dan | cham-soc | Y017 | [mở](https://www.tiktok.com/@userx54695c58d/video/7697777443469348116) |
| 125 | 2026-10-18 | Sữa non | 11.4 ng | huong-dan | dinh-duong, me | Y014 | [mở](https://www.tiktok.com/@userx54695c58d/video/7697777048655416596) |
| 126 | 2026-10-17 | Bé nín trong nốt nhạc | 182.7 ng | huong-dan | cham-soc | Y010 | [mở](https://www.tiktok.com/@userx54695c58d/video/7697405064872348949) |
| 127 | 2026-10-17 | Rơ lưỡi cho em mà kỳ quá | 3.5 ng | huong-dan | suc-khoe | Y026 | [mở](https://www.tiktok.com/@userx54695c58d/video/7697404872269761813) |
| 128 | 2026-10-17 | Cách xử lý cương sữa | 4.7 ng | huong-dan | dinh-duong, me | Y003 | [mở](https://www.tiktok.com/@userx54695c58d/video/7697404856310664468) |
| 129 | 2026-10-16 | Chăm sóc mẹ mỗi ngày | 3.1 ng | huong-dan | cham-soc | Y012 | [mở](https://www.tiktok.com/@userx54695c58d/video/7697035277478448385) |
| 130 | 2026-10-16 | Cách vỗ ợ đơn giản | 84.3 ng | huong-dan | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7697035191570730246) |
| 131 | 2026-10-16 | Yêu thương em | 11.1 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7697034766595525909) |
| 132 | 2026-10-15 | Cách vỗ ợ cho trẻ sơ sinh | 29.7 ng | huong-dan | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7696669633130286357) |
| 133 | 2026-10-15 | Muốn con biết nói nhanh | 6.2 ng | huong-dan | phat-trien | Y028 | [mở](https://www.tiktok.com/@userx54695c58d/video/7696667831403924757) |
| 134 | 2026-10-15 | Sữa tắm an toàn cho sơ sinh | 1.9 ng | huong-dan | cham-soc | Y001 | [mở](https://www.tiktok.com/@userx54695c58d/video/7696667495981174036) |
| 135 | 2026-10-14 | Đeo vàng cho bé gái | 7.1 ng | huong-dan | suc-khoe | Y026 | [mở](https://www.tiktok.com/@userx54695c58d/video/7696464433513565461) |
| 136 | 2026-10-14 | Sinh ra bao lâu Vỗ ợ hơi | 21.8 ng | huong-dan | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7696291202206911765) |
| 137 | 2026-10-14 | Trẻ bị tràm sữa | 11.5 ng | huong-dan | suc-khoe | Y018 | [mở](https://www.tiktok.com/@userx54695c58d/video/7696291200789318933) |
| 138 | 2026-10-13 | Không cần phải đeo bao tay nhé | 104.0 ng | huong-dan | suc-khoe | Y026 | [mở](https://www.tiktok.com/@userx54695c58d/video/7695927282497490182) |
| 139 | 2026-10-13 | Hướng dẫn cho og ba tập đầu | 14.4 ng | huong-dan | phat-trien | Y023 | [mở](https://www.tiktok.com/@userx54695c58d/video/7695926893714984213) |
| 140 | 2026-10-13 | Vỗ ợ sai cách | 342.7 ng | huong-dan | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7695926787892645126) |
| 141 | 2026-10-12 | Cách vỗ ợ | 5.4 ng | huong-dan | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7695550939146571014) |
| 142 | 2026-10-12 | Cách du con ngủ | 22.3 ng | huong-dan | cham-soc | Y024 | [mở](https://www.tiktok.com/@userx54695c58d/video/7695550866874567957) |
| 143 | 2026-10-12 | Sau sinb bổ sung sắt | 10.1 ng | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7695550662662311189) |
| 144 | 2026-10-11 | Trẻ gần 4 tháng mà chưa biết lật | 249.1 ng | huong-dan | phat-trien | Y023 | [mở](https://www.tiktok.com/@userx54695c58d/video/7695179585889127701) |
| 145 | 2026-10-11 | Sai lầm khi bị tắc tia | 71.5 ng | huong-dan | dinh-duong, me | Y003 | [mở](https://www.tiktok.com/@userx54695c58d/video/7695179521133137173) |
| 146 | 2026-10-11 | Trời hai người lam j nhỏ | 1.8 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7695179151556332821) |
| 147 | 2026-10-10 | Cách cho em nằm sấp | 28.0 ng | huong-dan | phat-trien | Y016 | [mở](https://www.tiktok.com/@userx54695c58d/video/7694813687458041108) |
| 148 | 2026-10-10 | Cách lái máy bay | 58.0 ng | huong-dan | cham-soc | Y017 | [mở](https://www.tiktok.com/@userx54695c58d/video/7694808834141080853) |
| 149 | 2026-10-10 | Trẻ sơ sinh Có lên bấm lỗ tai hay không | 17.6 ng | huong-dan | suc-khoe | Y026 | [mở](https://www.tiktok.com/@userx54695c58d/video/7694808821331528961) |
| 150 | 2026-10-10 | Mặt nạ nghệ giành cho mẹ sau sinh | 1.6 ng | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7694808681824734485) |
| 151 | 2026-10-09 | Yêu em lắm nha | 2.2 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7694447540820839700) |
| 152 | 2026-10-09 | Tập tumytime cho be | 288.0 ng | huong-dan | phat-trien | Y016 | [mở](https://www.tiktok.com/@userx54695c58d/video/7694436137363950868) |
| 153 | 2026-10-09 | Em bé 20 ngày nhà tui | 248.7 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7694435716578938133) |
| 154 | 2026-10-08 | Các vỗ cho trẻ sơ sinh | 37.4 ng | huong-dan | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7694065833483504916) |
| 155 | 2026-10-08 | Trẻ sơ sinh cho nằm sấp | 76.2 ng | huong-dan | phat-trien | Y016 | [mở](https://www.tiktok.com/@userx54695c58d/video/7694065607515376916) |
| 156 | 2026-10-08 | Đừng ủ con nóng quá | 10.6 ng | huong-dan | an-toan, dinh-duong | Y006, Y020 | [mở](https://www.tiktok.com/@userx54695c58d/video/7694065550158351636) |
| 157 | 2026-10-08 | Mẹ được thư giãn được chia sẻ | 1.2 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7694065190568086805) |
| 158 | 2026-10-07 | Không ngừng học hỏi để chia sẻ cho các mẹ | 1.6 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7693934861945408789) |
| 159 | 2026-10-07 | Sai lầm của mẹ khi hút sữa | 2.0 ng | huong-dan | dinh-duong, me | Y014 | [mở](https://www.tiktok.com/@userx54695c58d/video/7693697367916285205) |
| 160 | 2026-10-07 | Pha sữa sai cách | 2.9 ng | huong-dan | dinh-duong | Y013 | [mở](https://www.tiktok.com/@userx54695c58d/video/7693697241948769557) |
| 161 | 2026-10-07 | Og lái kiểu j mà em thấy hoang mang nha | 2.5 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7693696982983986484) |
| 162 | 2026-10-06 | Cách vỗ ợ khi con ngủ | 241.4 ng | huong-dan | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7693335659565583636) |
| 163 | 2026-10-05 | Trả lời @Mẹ Bông 9x chuẩn luôn mom ạ | 161.8 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7692953493019102484) |
| 164 | 2026-10-05 | Cách mặc áo cho trẻ sơ sinh | 50.4 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7692953090298809621) |
| 165 | 2026-10-05 | Cách đóng bỉm cho trẻ | 135.9 ng | huong-dan | cham-soc | Y012 | [mở](https://www.tiktok.com/@userx54695c58d/video/7692952598655159572) |
| 166 | 2026-10-05 | Bôi dưỡng ẩm cho con | 2.1 ng | huong-dan | suc-khoe | Y018 | [mở](https://www.tiktok.com/@userx54695c58d/video/7692952298519039252) |
| 167 | 2026-10-04 | Tập tummytime | 15.6 ng | huong-dan | phat-trien | Y016 | [mở](https://www.tiktok.com/@userx54695c58d/video/7692570126360530197) |
| 168 | 2026-10-04 | Cách vỗ ợ | 13.6 ng | huong-dan | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7692570009654037780) |
| 169 | 2026-10-04 | Trả lời @minhnguyet_2907 em cứ tham khảo xem sao nhé | 7.0 ng | hoi-dap | cham-soc | Y012 | [mở](https://www.tiktok.com/@userx54695c58d/video/7692569970202381589) |
| 170 | 2026-10-03 | Rất buồn phai chia tay | 2.3 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7692395425298451732) |
| 171 | 2026-10-03 | Sau sinh có mang tất hay không | 8.4 ng | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7692210305824230657) |
| 172 | 2026-10-03 | Tập cho bé | 191.8 ng | huong-dan | phat-trien | Y023 | [mở](https://www.tiktok.com/@userx54695c58d/video/7692210295233645844) |
| 173 | 2026-10-03 | Con quậy | 86.1 ng | huong-dan | cham-soc | Y010 | [mở](https://www.tiktok.com/@userx54695c58d/video/7692210205668429062) |
| 174 | 2026-10-02 | Vỗ ợ khi con tee nằm | 80.4 ng | huong-dan | cham-soc, dinh-duong, me | Y005, Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7691844103167855893) |
| 175 | 2026-10-02 | Sai lầm khi Bật điều hoà | 2.2 ng | huong-dan | an-toan | Y020 | [mở](https://www.tiktok.com/@userx54695c58d/video/7691843986234903828) |
| 176 | 2026-10-02 | An toàn khi ngủ nhé | 5.1 ng | huong-dan | an-toan | Y020 | [mở](https://www.tiktok.com/@userx54695c58d/video/7691843777085934869) |
| 177 | 2026-10-02 | Sai lầm của mẹ bầu | 8.1 ng | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7691843745377078548) |
| 178 | 2026-10-01 | Muốn kích sữa thì .... | 1.7 ng | huong-dan | dinh-duong, me | Y002 | [mở](https://www.tiktok.com/@userx54695c58d/video/7691696503001337108) |
| 179 | 2026-10-01 | Thanh niên 10 ngày tuổi | 3.9 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7691464618904014100) |
| 180 | 2026-10-01 | Ở cữ khoa học hay truyền thống | 2.0 ng | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7691464557448940821) |
| 181 | 2026-10-01 | Cách vỗ ợ khi bé ngủ | 1.0 tr | huong-dan | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7691464337365421333) |
| 182 | 2026-10-01 | Trả lời @ducgo.com cách cho bé hết nấc cục | 49.4 ng | hoi-dap | suc-khoe | Y026 | [mở](https://www.tiktok.com/@userx54695c58d/video/7691464235578084628) |
| 183 | 2026-09-30 | Bà già tính làm gi tui vây ? | 1.7 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/photo/7691330467462663444) |
| 184 | 2026-09-30 | Cách cho bé nằm sấp | 13.8 ng | huong-dan | phat-trien | Y016 | [mở](https://www.tiktok.com/@userx54695c58d/video/7691126751719738645) |
| 185 | 2026-09-30 | Cách bế bé | 60.6 ng | huong-dan | cham-soc | Y017 | [mở](https://www.tiktok.com/@userx54695c58d/video/7691126633146649862) |
| 186 | 2026-09-30 | Côc hứng sữa | 1.4 ng | huong-dan | dinh-duong, me | Y014 | [mở](https://www.tiktok.com/@userx54695c58d/video/7691126597776182549) |
| 187 | 2026-09-29 | Cách cho con teee bình | 9.3 ng | huong-dan | dinh-duong | Y013 | [mở](https://www.tiktok.com/@userx54695c58d/video/7690716866284637461) |
| 188 | 2026-09-29 | Kích thích xúc giác | 1.3 ng | huong-dan | phat-trien | Y028 | [mở](https://www.tiktok.com/@userx54695c58d/video/7690716727474130197) |
| 189 | 2026-09-29 | Lưu ý khi bảo quản sữa mẹ | 34.5 ng | huong-dan | dinh-duong, me | Y014 | [mở](https://www.tiktok.com/@userx54695c58d/video/7690714167828892948) |
| 190 | 2026-09-29 | Cách vỗ ợ hơi các | 11.2 ng | huong-dan | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7690713955160902933) |
| 191 | 2026-09-28 | Cách bế máy bay | 162.7 ng | huong-dan | cham-soc | Y017 | [mở](https://www.tiktok.com/@userx54695c58d/video/7690348462021397781) |
| 192 | 2026-09-28 | Ba mẹ chịu cho con tập | 4.7 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7690348456069713204) |
| 193 | 2026-09-28 | Tắc tia sữa | 1.5 ng | huong-dan | dinh-duong, me | Y003 | [mở](https://www.tiktok.com/@userx54695c58d/video/7690348211902369044) |
| 194 | 2026-09-27 | Hút sữa quâ mạnh bị tổn thương tia sữa | 1.6 ng | huong-dan | dinh-duong, me | Y014 | [mở](https://www.tiktok.com/@userx54695c58d/video/7689982435454438677) |
| 195 | 2026-09-27 | Mẹ sinh mổ có thực sự nghỉ ngơi | 2.1 ng | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7689972794997689621) |
| 196 | 2026-09-27 | Phản xạ thị giác của bé | 2.2 ng | huong-dan | phat-trien | Y028 | [mở](https://www.tiktok.com/@userx54695c58d/video/7689972609466993940) |
| 197 | 2026-09-27 | Cách tắm bé | 2.1 ng | huong-dan | cham-soc | Y001 | [mở](https://www.tiktok.com/@userx54695c58d/video/7689972577523076372) |
| 198 | 2026-09-27 | Cách tắm bé phần 1 | 30.8 ng | huong-dan | cham-soc | Y001 | [mở](https://www.tiktok.com/@userx54695c58d/video/7689972504999349505) |
| 199 | 2026-09-26 | Cho con tee đúng khớp ngậm | 25.6 ng | huong-dan | dinh-duong, me | Y005 | [mở](https://www.tiktok.com/@userx54695c58d/video/7689614578128276756) |
| 200 | 2026-09-26 | Giúp bé ngủ ngon hơn | 2.4 ng | huong-dan | cham-soc | Y024 | [mở](https://www.tiktok.com/@userx54695c58d/video/7689614001004645653) |
| 201 | 2026-09-26 | Cách tắm cho bé | 168.5 ng | huong-dan | cham-soc | Y001 | [mở](https://www.tiktok.com/@userx54695c58d/video/7689613899649387796) |
| 202 | 2026-09-25 | Quan tuần vỡ mật | 2.4 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7689236587833593108) |
| 203 | 2026-09-25 | Không có sữa cho con tee cam thấy có lỗi | 5.9 ng | huong-dan | dinh-duong, me | Y002, Y005 | [mở](https://www.tiktok.com/@userx54695c58d/video/7689236446775004437) |
| 204 | 2026-09-25 | Tác tia sữa ma tái đi tái lại mẹ nhớ làm điều này nhe | 1.3 ng | huong-dan | dinh-duong, me | Y003, Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7689236399702215956) |
| 205 | 2026-09-25 | Trả lời @Mây meo meo c hướng dẫn e nhé e tham khảo xem sao | 8.6 ng | hoi-dap | cham-soc | Y012 | [mở](https://www.tiktok.com/@userx54695c58d/video/7689235875082915124) |
| 206 | 2026-09-24 | Yêu em | 5.8 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7688875575284469012) |
| 207 | 2026-09-24 | Bế bé sai cách | 58.3 ng | huong-dan | cham-soc | Y017 | [mở](https://www.tiktok.com/@userx54695c58d/video/7688862387188829460) |
| 208 | 2026-09-24 | Cách giúp bé phân biêt được ngay đêm | 1.7 ng | huong-dan | cham-soc | Y009 | [mở](https://www.tiktok.com/@userx54695c58d/video/7688862130308697364) |
| 209 | 2026-09-24 | Hướng dẫn og ba tập đầu | 7.8 ng | huong-dan | phat-trien | Y023 | [mở](https://www.tiktok.com/@userx54695c58d/video/7688861641307458836) |
| 210 | 2026-09-24 | Bé bị đầy hơi | 14.8 ng | huong-dan | suc-khoe | Y008 | [mở](https://www.tiktok.com/@userx54695c58d/video/7688861582138346773) |
| 211 | 2026-09-23 | Tập tummytime cho bé | 114.0 ng | huong-dan | phat-trien | Y016 | [mở](https://www.tiktok.com/@userx54695c58d/video/7688489366070496532) |
| 212 | 2026-09-23 | Thông tắc tia sữa tại nhà | 1.6 ng | huong-dan | dinh-duong, me | Y003 | [mở](https://www.tiktok.com/@userx54695c58d/video/7688489205843889429) |
| 213 | 2026-09-23 | Hướng dẫn mẹ cách đẩy hơi | 1.1 ng | huong-dan | suc-khoe | Y008 | [mở](https://www.tiktok.com/@userx54695c58d/video/7688489044522585365) |
| 214 | 2026-09-23 | Lần đầu làm bố Kể cũng vui | 973 | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7688488982656748820) |
| 215 | 2026-09-22 | Trầm cảm sau sinh | 6.6 ng | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7688139592737819924) |
| 216 | 2026-09-22 | Khi bé đói cần làm gi chấn an bé | 30.5 ng | huong-dan | dinh-duong | Y006 | [mở](https://www.tiktok.com/@userx54695c58d/video/7688121400841850133) |
| 217 | 2026-09-22 | Tắc tia mẹ lên hiểu | 1.0 ng | huong-dan | dinh-duong, me | Y003 | [mở](https://www.tiktok.com/@userx54695c58d/video/7688121260345249045) |
| 218 | 2026-09-22 | Cách cho trẻ nín trong nốt nhạc | 11.7 ng | huong-dan | cham-soc | Y010 | [mở](https://www.tiktok.com/@userx54695c58d/video/7688121108217842964) |
| 219 | 2026-09-22 | Cách cho con tee Hiệu quả khi bị cương sữa | 2.1 ng | huong-dan | dinh-duong, me | Y003, Y005 | [mở](https://www.tiktok.com/@userx54695c58d/video/7688121107949292820) |
| 220 | 2026-09-22 | Trả lời @TAnh Lê nhiều mẹ vẫn ngồi đươc nha mom | 902 | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7688121084436090133) |
| 221 | 2026-09-21 | Chào mừng em bé đến từ nước Mỹ | 1.2 ng | quang-ba-dich-vu |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7687993682603166996) |
| 222 | 2026-09-21 | Trẻ ti bình mà ngủ | 124.3 ng | huong-dan | dinh-duong | Y013 | [mở](https://www.tiktok.com/@userx54695c58d/video/7687753441522830613) |
| 223 | 2026-09-21 | Trả lời @Đan Truong sports chịu khó tập bài nay mêt tự ngủ | 81.5 ng | hoi-dap | cham-soc | Y024 | [mở](https://www.tiktok.com/@userx54695c58d/video/7687753413928520980) |
| 224 | 2026-09-21 | Ngay nao cũng thương lượng hết | 46.7 ng | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7687753158424087828) |
| 225 | 2026-09-21 | Chưa rụng rốn vỗ ợ ? | 141.9 ng | huong-dan | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7687752993617333524) |
| 226 | 2026-09-21 | Cách vỗ ợ khi bé ngủ | 6.1 ng | huong-dan | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7687752932376284437) |
| 227 | 2026-09-20 | Hướng dẫn được các mẹ qua cơn khủng hoảng mình rất vui | 1.6 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7687588809101282580) |
| 228 | 2026-09-20 | Hút sữa hay Cho con tee trực tiếp ? | 1.8 ng | huong-dan | dinh-duong, me | Y005, Y014 | [mở](https://www.tiktok.com/@userx54695c58d/video/7687381045540392212) |
| 229 | 2026-09-20 | Thông tia sữa | 1.2 ng | huong-dan | dinh-duong, me | Y003 | [mở](https://www.tiktok.com/@userx54695c58d/video/7687381025751698709) |
| 230 | 2026-09-20 | Cách quấn khăn cho bé hạn chế giật mình | 2.9 ng | huong-dan | cham-soc | Y022 | [mở](https://www.tiktok.com/@userx54695c58d/video/7687380893282880789) |
| 231 | 2026-09-20 | Cách cho con ti đúng khớp ngậm | 4.4 ng | huong-dan | dinh-duong, me | Y005 | [mở](https://www.tiktok.com/@userx54695c58d/video/7687380770926628117) |
| 232 | 2026-09-20 | Hướng dẫn mẹ cách dỗ bé nín | 4.1 ng | huong-dan | cham-soc | Y010 | [mở](https://www.tiktok.com/@userx54695c58d/video/7687380029281520916) |
| 233 | 2026-09-19 | Cứ cho đi rôi sẽ nhận lại | 957 | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7687257598172679445) |
| 234 | 2026-09-19 | Tắm em mê nha | 6.2 ng | huong-dan | cham-soc | Y001 | [mở](https://www.tiktok.com/@userx54695c58d/video/7687026002870193429) |
| 235 | 2026-09-19 | Công thức Kích sữa non tại viện | 1.5 ng | huong-dan | dinh-duong, me | Y002, Y014 | [mở](https://www.tiktok.com/@userx54695c58d/video/7687011247434353941) |
| 236 | 2026-09-19 | Sơ sinh ma bị đầy hơi | 298.1 ng | huong-dan | suc-khoe | Y008 | [mở](https://www.tiktok.com/@userx54695c58d/video/7687010761306148116) |
| 237 | 2026-09-19 | Trả lời @cunon9x cảm ơn e chị sẽ cố gắng chúc e sức khoẻ | 920 | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7687010371114192148) |
| 238 | 2026-09-18 | Hướng dẫn mẹ cách cho con t đúng khớp | 1.1 ng | huong-dan | dinh-duong, me | Y005 | [mở](https://www.tiktok.com/@userx54695c58d/video/7686867669915569429) |
| 239 | 2026-09-18 | Tập cho bé dễ ngủ | 13.0 ng | huong-dan | cham-soc, phat-trien | Y023, Y024 | [mở](https://www.tiktok.com/@userx54695c58d/video/7686648214971436308) |
| 240 | 2026-09-18 | Trẻ hay khóc ban đêm ? Ba mẹ cần làm gì | 487.8 ng | huong-dan | cham-soc | Y010 | [mở](https://www.tiktok.com/@userx54695c58d/video/7686640077262310677) |
| 241 | 2026-09-18 | Trả lời @PhươngAnh˖ ִֶָ་༘࿐ trẻ sơ sinh vỗ như vây an toàn | 103.8 ng | hoi-dap | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7686639960048340245) |
| 242 | 2026-09-18 | Massge thư giãn cho bé yêu | 1.4 ng | huong-dan | cham-soc | Y027 | [mở](https://www.tiktok.com/@userx54695c58d/video/7686639834848300308) |
| 243 | 2026-09-18 | Trả lời @vananh_26691 cảm ơn e chúc em mãi xinh đẹp | 1.2 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7686639721446919444) |
| 244 | 2026-09-17 | Con khóc khi đói cần làm gì | 232.3 ng | huong-dan | cham-soc, dinh-duong | Y006, Y010 | [mở](https://www.tiktok.com/@userx54695c58d/video/7686276412826750228) |
| 245 | 2026-09-17 | Sinh xong có được đánh răng không ? | 6.0 ng | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7686271717710253332) |
| 246 | 2026-09-17 | Cách đặt bé đúng | 1.1 tr | huong-dan | an-toan | Y020 | [mở](https://www.tiktok.com/@userx54695c58d/video/7686271468342234388) |
| 247 | 2026-09-17 | Vỗ ợ an toàn cho bé | 2.0 ng | huong-dan | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7686271340424301845) |
| 248 | 2026-09-17 | Hướng dẫn mẹ cách vỗ ợ | 213.0 ng | huong-dan | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7686271124480478484) |
| 249 | 2026-09-16 | Yêu hai cô cháu | 2.7 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7686081995725753621) |
| 250 | 2026-09-16 | Cho con tee nằm hiêu quả | 13.4 ng | huong-dan | dinh-duong, me | Y005 | [mở](https://www.tiktok.com/@userx54695c58d/video/7685904685072518421) |
| 251 | 2026-09-16 | Trẻ sơ sinh tuyệt đối đừng đeo bao tay | 126.4 ng | huong-dan | dinh-duong, suc-khoe | Y006, Y026 | [mở](https://www.tiktok.com/@userx54695c58d/video/7685904599324167444) |
| 252 | 2026-09-16 | Đúng 1 tư thế vừa vỗ ợ vừa trấn an bé | 108.2 ng | huong-dan | cham-soc | Y007, Y010 | [mở](https://www.tiktok.com/@userx54695c58d/video/7685904089317838100) |
| 253 | 2026-09-16 | Giúp bé ngủ ngon hơn | 1.5 ng | huong-dan | cham-soc | Y024 | [mở](https://www.tiktok.com/@userx54695c58d/video/7685904005968465172) |
| 254 | 2026-09-15 | Cong chân sinh lý | 7.9 ng | huong-dan | suc-khoe | Y026 | [mở](https://www.tiktok.com/@userx54695c58d/video/7685527385441127701) |
| 255 | 2026-09-15 | Hướng dẫn mẹ cách hút sữa | 1.5 ng | huong-dan | dinh-duong, me | Y014 | [mở](https://www.tiktok.com/@userx54695c58d/video/7685526169088806165) |
| 256 | 2026-09-15 | Cách đặt bé khi ngủ | 11.4 ng | huong-dan | an-toan | Y020 | [mở](https://www.tiktok.com/@userx54695c58d/video/7685526036993281300) |
| 257 | 2026-09-15 | Giúp trẻ ngủ ngon hơn | 208.9 ng | huong-dan | cham-soc | Y024 | [mở](https://www.tiktok.com/@userx54695c58d/video/7685525957414751509) |
| 258 | 2026-09-15 | Cách bế bé để trấn an bình tĩnh | 131.6 ng | huong-dan | cham-soc | Y010, Y017 | [mở](https://www.tiktok.com/@userx54695c58d/video/7685525767425412373) |
| 259 | 2026-09-14 | Quậy ba mẹ ba mẹ bắt dậy tập kkkk | 2.2 ng | huong-dan | cham-soc | Y010 | [mở](https://www.tiktok.com/@userx54695c58d/video/7685158453370834197) |
| 260 | 2026-09-14 | Yêu em này nha | 2.4 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7685158325486439700) |
| 261 | 2026-09-14 | Ở cữ có cần bịt tai hay không ? | 22.7 ng | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7685158280003341588) |
| 262 | 2026-09-14 | Ti bình sai cách | 56.4 ng | huong-dan | dinh-duong | Y013 | [mở](https://www.tiktok.com/@userx54695c58d/video/7685158229399063829) |
| 263 | 2026-09-14 | Yêu thương các em ấy lắm | 1.4 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7685157931670621460) |
| 264 | 2026-09-14 | Thông tắc tia sữa tại nhà | 638 | huong-dan | dinh-duong, me | Y003 | [mở](https://www.tiktok.com/@userx54695c58d/video/7685157922598407445) |
| 265 | 2026-09-13 | Trả lời @Lan Phương1987 hỗ trợ bé từ từ e nhe | 109.8 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7684788498670406933) |
| 266 | 2026-09-13 | Cách cải thiện Ngủ ngày cày đêm | 368.0 ng | huong-dan | cham-soc | Y009 | [mở](https://www.tiktok.com/@userx54695c58d/video/7684786756981361941) |
| 267 | 2026-09-13 | Tắc sữa tái đi tái lại | 4.5 ng | huong-dan | dinh-duong, me | Y003 | [mở](https://www.tiktok.com/@userx54695c58d/video/7684786070562688277) |
| 268 | 2026-09-13 | Cách bế tư thế máy bay | 1.9 ng | huong-dan | cham-soc | Y017 | [mở](https://www.tiktok.com/@userx54695c58d/video/7684785970205461781) |
| 269 | 2026-09-13 | Tắm bé chăm sóc mẹ sau sinh | 1.4 ng | huong-dan | cham-soc, me | Y001, Y004, Y012 | [mở](https://www.tiktok.com/@userx54695c58d/video/7684785740349394197) |
| 270 | 2026-09-12 | Yêu em | 1.8 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/photo/7684519116543200533) |
| 271 | 2026-09-12 | Hút sữa khó ra theo phương pháp nay nhe | 1.7 ng | huong-dan | dinh-duong, me | Y014 | [mở](https://www.tiktok.com/@userx54695c58d/video/7684468047783955732) |
| 272 | 2026-09-12 | Cách cho con tee bình hiệu quả | 20.7 ng | huong-dan | dinh-duong | Y013 | [mở](https://www.tiktok.com/@userx54695c58d/video/7684417287578832148) |
| 273 | 2026-09-12 | Cách quấn khăc giúp bé ngủ ngon | 3.8 ng | huong-dan | cham-soc | Y022, Y024 | [mở](https://www.tiktok.com/@userx54695c58d/video/7684417163888692500) |
| 274 | 2026-09-12 | Trả lời @SiSi Bán cả Thế Giới cam ơn bạn đã chia sẻ | 1.3 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7684417101930564884) |
| 275 | 2026-09-12 | Cách xông đúng cách | 1.2 ng | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7684417026135166228) |
| 276 | 2026-09-11 | Trẻ hơn 1 tháng tập gì | 319.4 ng | huong-dan | phat-trien | Y023 | [mở](https://www.tiktok.com/@userx54695c58d/video/7684068404856196373) |
| 277 | 2026-09-11 | Tam bé nhà cô Duyên | 1.6 ng | huong-dan | cham-soc | Y001 | [mở](https://www.tiktok.com/@userx54695c58d/video/7684055870413704469) |
| 278 | 2026-09-11 | Cách bế bé đơn giản nhất | 176.5 ng | huong-dan | cham-soc | Y017 | [mở](https://www.tiktok.com/@userx54695c58d/video/7684055733016612117) |
| 279 | 2026-09-11 | Sữa non của mẹ sau sinh 2 ngày tuổi | 1.3 ng | huong-dan | dinh-duong, me | Y004, Y014 | [mở](https://www.tiktok.com/@userx54695c58d/video/7684055593186905364) |
| 280 | 2026-09-10 | Tuyến sưa phụ có nguy hiêm không | 3.6 ng | huong-dan | dinh-duong, me | Y003 | [mở](https://www.tiktok.com/@userx54695c58d/video/7683784050804411668) |
| 281 | 2026-09-10 | Cách vỗ ợ hơi khi ngủ | 40.9 ng | huong-dan | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7683682595049065748) |
| 282 | 2026-09-10 | Trả lời @Paj HuaB hậu quả của việc cho te sai khớp ngậm | 1.5 ng | hoi-dap | dinh-duong, me | Y005 | [mở](https://www.tiktok.com/@userx54695c58d/video/7683682456356048149) |
| 283 | 2026-09-10 | Hướng dẫn mẹ cho con tee đúng khớp | 1.2 ng | huong-dan | dinh-duong, me | Y005 | [mở](https://www.tiktok.com/@userx54695c58d/video/7683682178881916181) |
| 284 | 2026-09-10 | Học viên nhà em đấy | 1.1 ng | quang-ba-dich-vu |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7683681822718381333) |
| 285 | 2026-09-09 | Trả lời @𝔹𝕚𝕔𝕙 ℕ𝕘𝕠𝕔 k ợ thi bỏ ra tập tumytime cho bé | 132.1 ng | hoi-dap | phat-trien | Y016 | [mở](https://www.tiktok.com/@userx54695c58d/video/7683320276461030676) |
| 286 | 2026-09-09 | Bong huyết sau sinh muộn | 19.9 ng | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7683319811912240405) |
| 287 | 2026-09-08 | Cách quấn khăn cho bé | 12.9 ng | huong-dan | cham-soc | Y022 | [mở](https://www.tiktok.com/@userx54695c58d/video/7682940240104901909) |
| 288 | 2026-09-08 | Bé hay quậy ban đêm Mẹ cần làm gì ? - - | 928.1 ng | huong-dan | cham-soc | Y010 | [mở](https://www.tiktok.com/@userx54695c58d/video/7682938508469685525) |
| 289 | 2026-09-08 | Trả lời @mebong_vuikhoemoingay đau thốn lắm e nhỉ | 2.6 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7682938439578307860) |
| 290 | 2026-09-08 | Trả lời @Bí Me nè 🐷 nhớ lưu lại e nhé | 72.4 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7682936042495773972) |
| 291 | 2026-09-07 | Trả lời @vthl172 như vây đủ ngắn chưa | 2.9 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7682697904355790100) |
| 292 | 2026-09-07 | Yêu bạn ấy lắm nè | 1.6 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7682677036279745812) |
| 293 | 2026-09-07 | Cho bé bú bình sai cách | 213.9 ng | huong-dan | dinh-duong | Y013 | [mở](https://www.tiktok.com/@userx54695c58d/video/7682653149017984276) |
| 294 | 2026-09-07 | Đối với trẻ hơn tháng tập lật cho bé | 9.8 ng | huong-dan | dinh-duong, phat-trien | Y006, Y023 | [mở](https://www.tiktok.com/@userx54695c58d/video/7682653030721817876) |
| 295 | 2026-09-06 | Trẻ sơ sinh bị tắc tuyến lệ | 67.1 ng | huong-dan | suc-khoe | Y026 | [mở](https://www.tiktok.com/@userx54695c58d/video/7682196572297366804) |
| 296 | 2026-09-06 | Hậu quả của việc sai khớp ngậm | 1.6 ng | huong-dan | dinh-duong, me | Y005 | [mở](https://www.tiktok.com/@userx54695c58d/video/7682192822337817876) |
| 297 | 2026-09-06 | Trả lời @Lùn Bé bỏ ra e oi | 66.4 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7682192656071478548) |
| 298 | 2026-09-05 | Chào mừng em đã về đội cô Duyên | 1.6 ng | quang-ba-dich-vu | dinh-duong | Y006 | [mở](https://www.tiktok.com/@userx54695c58d/photo/7681956551984205077) |
| 299 | 2026-09-05 | Hướng dẫn mẹ vỗ ợ | 5.8 ng | huong-dan | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7681829245873868052) |
| 300 | 2026-09-05 | Đêm bé khóc | 343.2 ng | huong-dan | cham-soc | Y010 | [mở](https://www.tiktok.com/@userx54695c58d/video/7681829215859232021) |
| 301 | 2026-09-05 | Trẻ sơ sinh bị ngộ độc nước | 1.6 ng | huong-dan | suc-khoe | Y026 | [mở](https://www.tiktok.com/@userx54695c58d/video/7681829145566940437) |
| 302 | 2026-09-04 | Trơi ơi nhìn ẻm là bao muộn phiền của cô D tan biến luôn | 1.2 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7681704062949133588) |
| 303 | 2026-09-04 | Trả lời @QuangDuong6996 cách lật bé lại | 11.3 ng | hoi-dap | cham-soc, phat-trien | Y010, Y023 | [mở](https://www.tiktok.com/@userx54695c58d/video/7681538369641319700) |
| 304 | 2026-09-04 | Trả lời @An Duyên 🎙️💖 cảm ơn em động viênn c chúc em và gia đình sức khoẻ | 33.9 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7681450498158890260) |
| 305 | 2026-09-04 | Đẩy cặn sữa | 1.0 ng | huong-dan | dinh-duong, me | Y003 | [mở](https://www.tiktok.com/@userx54695c58d/video/7681447461050715413) |
| 306 | 2026-09-04 | Cách làm bé nín trong phút mốt | 3.5 ng | huong-dan | cham-soc | Y010 | [mở](https://www.tiktok.com/@userx54695c58d/video/7681447374950042900) |
| 307 | 2026-09-04 | Trả lời @༄༂ⓎếⓃ༂࿐♡ thường xuyên tập cho con | 47.3 ng | hoi-dap | phat-trien | Y023 | [mở](https://www.tiktok.com/@userx54695c58d/video/7681447143407734036) |
| 308 | 2026-09-03 | Ý tưởng xây kênh | 1.1 ng | quang-ba-dich-vu |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7681114389675560212) |
| 309 | 2026-09-03 | Trẻ 2 tháng tuổi chưa dám làm sấp | 432.9 ng | huong-dan | phat-trien | Y016 | [mở](https://www.tiktok.com/@userx54695c58d/video/7681083661965380884) |
| 310 | 2026-09-03 | Trườm ấm đúng cách | 1.6 ng | huong-dan | dinh-duong, me | Y003 | [mở](https://www.tiktok.com/@userx54695c58d/video/7681083551940480277) |
| 311 | 2026-09-03 | Trả lời @lan442003 Muốn con hưởng trọn Sữa non mẹ làm điều này nhe | 2.2 ng | hoi-dap | dinh-duong, me | Y014 | [mở](https://www.tiktok.com/@userx54695c58d/video/7681083403533389076) |
| 312 | 2026-09-03 | Bú không đúng khớp ngậm | 1.6 ng | huong-dan | dinh-duong, me | Y005 | [mở](https://www.tiktok.com/@userx54695c58d/video/7681083209777532181) |
| 313 | 2026-09-02 | Chào mừng 2/9 của team cô Duyên | 834 | quang-ba-dich-vu |  |  | [mở](https://www.tiktok.com/@userx54695c58d/photo/7680974459305528596) |
| 314 | 2026-09-02 | Môt ông bô chịu khó học hỏi nhất năm | 232.3 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7680887235142520085) |
| 315 | 2026-09-02 | Cương sữa sinh lý xử lý sai cách | 5.0 ng | huong-dan | dinh-duong, me | Y003 | [mở](https://www.tiktok.com/@userx54695c58d/video/7680809877249232148) |
| 316 | 2026-09-02 | Trả lời @San vỗ mãi không ợ làm theo cách này nhé | 258.8 ng | hoi-dap | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7680704181212073237) |
| 317 | 2026-09-02 | Trả lời @Cường Nguyễn chưa rụng rốn sinh ra là vỗ ợ hơi rôi nhé | 60.7 ng | hoi-dap | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7680704046478462228) |
| 318 | 2026-09-02 | Cố gắng lên bạn nhé | 759 | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7680703950718389524) |
| 319 | 2026-09-01 | Tắc tia sữa nỗi ám ảnh của bà mẹ | 876 | huong-dan | dinh-duong, me | Y003 | [mở](https://www.tiktok.com/@userx54695c58d/video/7680534482050387220) |
| 320 | 2026-09-01 | Mẹ sau sinh phải đeo bông tai nha | 59.3 ng | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7680439395551317268) |
| 321 | 2026-09-01 | Vỗ ợ hơi cho trẻ chưa rụng rốn | 67.9 ng | huong-dan | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7680436962016234773) |
| 322 | 2026-09-01 | Mê chữ ê kéo dài | 828 | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7680432668642757908) |
| 323 | 2026-09-01 | Thay bỉm đúng cách cho trẻ sơ sinh | 7.3 ng | huong-dan | cham-soc | Y012 | [mở](https://www.tiktok.com/@userx54695c58d/video/7680427618566458645) |
| 324 | 2026-08-31 | Phê chữ ê kéo dài | 1.1 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7680083469992512789) |
| 325 | 2026-08-31 | Chọn size phễu của máy hút sữa | 804 | huong-dan | dinh-duong, me | Y014 | [mở](https://www.tiktok.com/@userx54695c58d/video/7680080038766644501) |
| 326 | 2026-08-31 | Sai lầm khi chọn máy hút suẫ | 644 | huong-dan | dinh-duong, me | Y014 | [mở](https://www.tiktok.com/@userx54695c58d/video/7680078327901654293) |
| 327 | 2026-08-31 | Sau sinh có cần masge bụng hay không | 857 | huong-dan | cham-soc, me | Y004, Y027 | [mở](https://www.tiktok.com/@userx54695c58d/video/7680077119451319573) |
| 328 | 2026-08-30 | Một chiếc em bé về đội cô Duyên - | 883 | quang-ba-dich-vu | dinh-duong | Y006 | [mở](https://www.tiktok.com/@userx54695c58d/photo/7679758406735252756) |
| 329 | 2026-08-30 | Trả lời @𝓚𝓲ề𝓾𝓝𝓱𝓲𝓲 cách vỗ ợ đúng cách | 7.6 ng | hoi-dap | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7679758017620970772) |
| 330 | 2026-08-30 | Xin vía | 801 | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7679736802369932564) |
| 331 | 2026-08-29 | Yêu em | 1.4 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7679230029305449749) |
| 332 | 2026-08-29 | Cách vỗ ợ hơi cho trẻ sơ sinh | 72.1 ng | huong-dan | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7679225600145411348) |
| 333 | 2026-08-29 | Cho bé nằm sấp trên bụng | 199.1 ng | huong-dan | phat-trien | Y016 | [mở](https://www.tiktok.com/@userx54695c58d/video/7679225531698728213) |
| 334 | 2026-08-29 | Cách vỗ ợ đơn giản | 4.5 ng | huong-dan | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7679225402270829844) |
| 335 | 2026-08-29 | Giúp thai nhi tăng cân | 680 | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7679225364215811349) |
| 336 | 2026-08-28 | Có lam mới có ăn | 9.8 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7678849607870237973) |
| 337 | 2026-08-28 | Trả lời @nguyn.thy.an206 e thử áp dụng xem sao nhé | 12.7 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7678849595505528084) |
| 338 | 2026-08-28 | Sai lầm của mẹ khi xử lý tắc tia sữa | 678 | huong-dan | dinh-duong, me | Y003 | [mở](https://www.tiktok.com/@userx54695c58d/video/7678849391733574932) |
| 339 | 2026-08-28 | 4 thời điểm không được tắm cho bé | 1.2 ng | huong-dan | cham-soc | Y001 | [mở](https://www.tiktok.com/@userx54695c58d/video/7678849373706407189) |
| 340 | 2026-08-27 | Sự đáng yêu của em bé 25 ngay tuổi | 1.6 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7678479787555425556) |
| 341 | 2026-08-27 | Cách tập ngóc đầu cho bé | 79.4 ng | huong-dan | phat-trien | Y023 | [mở](https://www.tiktok.com/@userx54695c58d/video/7678479784187301141) |
| 342 | 2026-08-27 | Cách phân biệt ngay đêm cho con | 1.2 ng | huong-dan | cham-soc | Y009 | [mở](https://www.tiktok.com/@userx54695c58d/video/7678479696132050196) |
| 343 | 2026-08-26 | Lấy sữa non ngay tại bệnh viện | 1.3 ng | huong-dan | dinh-duong, me | Y014 | [mở](https://www.tiktok.com/@userx54695c58d/video/7678280853335592212) |
| 344 | 2026-08-26 | Mẹ bầu phải biết cái gì cần tham khảo trước | 4.1 ng | huong-dan | cham-soc, me | Y004, Y012 | [mở](https://www.tiktok.com/@userx54695c58d/video/7678276432245574933) |
| 345 | 2026-08-26 | Trả lời @mẹ bé ngựa (xoài) | 608 | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7678273832062405909) |
| 346 | 2026-08-26 | Vết lao của bé bị xưng | 4.7 ng | huong-dan | suc-khoe, me | Y004, Y026 | [mở](https://www.tiktok.com/@userx54695c58d/video/7678131040589974804) |
| 347 | 2026-08-26 | Hãy tập tumytime cho con mỗi ngày | 565 | huong-dan | phat-trien | Y016 | [mở](https://www.tiktok.com/@userx54695c58d/video/7678130973745171733) |
| 348 | 2026-08-26 | Cách vỗ ợ hơi cho người mới băt đầu p | 58.0 ng | huong-dan | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7678130945433586965) |
| 349 | 2026-08-25 | Cải thiện tình trạng hút sữa tráng bình | 10.8 ng | huong-dan | dinh-duong, me | Y014 | [mở](https://www.tiktok.com/@userx54695c58d/video/7677746928469200149) |
| 350 | 2026-08-25 | Ở cữ chuẩn y khoa | 30.3 ng | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7677746829341019412) |
| 351 | 2026-08-25 | Anh không thich đừng ép anh | 1.2 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7677738658044136725) |
| 352 | 2026-08-24 | Trả lời @mẹ bé ngựa (xoài) cố lên e | 1.2 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7677504150749449493) |
| 353 | 2026-08-24 | Trả lời @Ghét ăn thanh longg cố gắng e nhé | 1.6 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7677485039063502100) |
| 354 | 2026-08-24 | Trả lời @mẹ bé ngựa (xoài) cố găng e ơi co j cần c hỗ trợ nhé | 1.4 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7677485026048527636) |
| 355 | 2026-08-24 | Thông tắc tia sữa tại nhà | 1.1 ng | huong-dan | dinh-duong, me | Y003 | [mở](https://www.tiktok.com/@userx54695c58d/video/7677412719544339732) |
| 356 | 2026-08-24 | Cách vỗ bé nhanh ợ | 6.1 ng | huong-dan | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7677373281724321044) |
| 357 | 2026-08-24 | Trả lời @user6516701091581 thương quá chị ạ | 591 | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7677373112895393045) |
| 358 | 2026-08-24 | Sai lầm khiên con bị chớ nặc du ba mẹ vỗ ợ hơi | 2.7 ng | huong-dan | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7677373107052547349) |
| 359 | 2026-08-23 | Trả lời @PenArtByQuynh e cứ lam sao thấy thoải mái mình la đc e ak | 1.9 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7677230901381565717) |
| 360 | 2026-08-23 | Càng hút nhiều càng không có sữa | 8.7 ng | huong-dan | dinh-duong, me | Y002, Y021 | [mở](https://www.tiktok.com/@userx54695c58d/video/7677174113810599189) |
| 361 | 2026-08-23 | Thông tắc tia sữa tại nhà | 1.2 ng | huong-dan | dinh-duong, me | Y003 | [mở](https://www.tiktok.com/@userx54695c58d/video/7677161938287152405) |
| 362 | 2026-08-23 | Bé hay trào ngược thi đăt bé đúng cách | 1.4 ng | huong-dan | an-toan, suc-khoe | Y008, Y020 | [mở](https://www.tiktok.com/@userx54695c58d/video/7676994252399758613) |
| 363 | 2026-08-23 | Mẹ xử lý cương sữa sinh lý sai cách | 1.7 ng | huong-dan | dinh-duong, me | Y003 | [mở](https://www.tiktok.com/@userx54695c58d/video/7676994165711867157) |
| 364 | 2026-08-23 | Sau khi ngủ vô ợ hơi như thê nao | 11.9 ng | huong-dan | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7676993870546095381) |
| 365 | 2026-08-23 | Cả nhà chú ý nhé | 1.2 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7676993476101213461) |
| 366 | 2026-08-22 | Em bé tròn một tháng | 35.7 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7676648517326195988) |
| 367 | 2026-08-22 | Thông tacw tia sữa tại nhà | 589 | huong-dan | dinh-duong, me | Y003 | [mở](https://www.tiktok.com/@userx54695c58d/video/7676648435029675285) |
| 368 | 2026-08-22 | Giỗ bé nín trong nốt nhạc | 948 | huong-dan | cham-soc | Y010 | [mở](https://www.tiktok.com/@userx54695c58d/video/7676648012868766997) |
| 369 | 2026-08-21 | Yêu em mồi ngày | 2.1 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7676259854712982805) |
| 370 | 2026-08-21 | Hơ than bị bong huyết | 558 | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7676254716082359572) |
| 371 | 2026-08-21 | Thông tắc tia sữa tại tphcm | 1.1 ng | quang-ba-dich-vu | dinh-duong, me | Y003 | [mở](https://www.tiktok.com/@userx54695c58d/video/7676246172121484564) |
| 372 | 2026-08-20 | 1:1 kèm từ a-z luôn cho đệ đi sái tay | 620 | quang-ba-dich-vu |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7676035141583768852) |
| 373 | 2026-08-20 | Chúc cho em một đời an nhiên | 710 | huong-dan | dinh-duong | Y006 | [mở](https://www.tiktok.com/@userx54695c58d/photo/7676033618501717268) |
| 374 | 2026-08-20 | Team cô duyên lam viêc hết mình | 483 | quang-ba-dich-vu |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7676009457788243220) |
| 375 | 2026-08-20 | Sinh ra ngậm thìa vàng | 471 | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/photo/7676003083729603860) |
| 376 | 2026-08-20 | Không đc trườm nóng quá nhiều | 2.2 ng | huong-dan | dinh-duong, me | Y003 | [mở](https://www.tiktok.com/@userx54695c58d/video/7676002924920573204) |
| 377 | 2026-08-20 | Full tắm bé | 1.5 ng | huong-dan | cham-soc | Y001 | [mở](https://www.tiktok.com/@userx54695c58d/video/7675885077850606869) |
| 378 | 2026-08-20 | Tư thế cho bé nín | 1.9 ng | huong-dan | cham-soc | Y010 | [mở](https://www.tiktok.com/@userx54695c58d/video/7675879416257367316) |
| 379 | 2026-08-20 | Cho con ti bình đúng khớp ngậm | 22.9 ng | huong-dan | dinh-duong | Y013 | [mở](https://www.tiktok.com/@userx54695c58d/video/7675879390147857684) |
| 380 | 2026-08-19 | Cố gắng tập timmytime môi ngày | 144.2 ng | huong-dan | phat-trien | Y016 | [mở](https://www.tiktok.com/@userx54695c58d/video/7675510423642246420) |
| 381 | 2026-08-19 | Cách vỗ ợ hơi đơn giản | 3.1 ng | huong-dan | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7675509831654018324) |
| 382 | 2026-08-19 | Sai lầm của mẹ Khi xử lý tắc tia sữa | 1.5 ng | huong-dan | dinh-duong, me | Y003 | [mở](https://www.tiktok.com/@userx54695c58d/video/7675508994332511508) |
| 383 | 2026-08-19 | Trả lời @kimphung261200 cách cho con ti nằm | 26.1 ng | hoi-dap | dinh-duong, me | Y005 | [mở](https://www.tiktok.com/@userx54695c58d/video/7675508721010740500) |
| 384 | 2026-08-18 | Mê e mới 26 ngay thui đó con trai tui đó | 788 | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7675208521960459541) |
| 385 | 2026-08-18 | Cách vô ợ hơi sản xuất theo lô - | 689 | huong-dan | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/photo/7675195933620997397) |
| 386 | 2026-08-18 | Tuyêth đối không cho 3 người này gần con | 1.4 ng | huong-dan | dinh-duong, suc-khoe | Y006, Y019 | [mở](https://www.tiktok.com/@userx54695c58d/video/7675140309264633109) |
| 387 | 2026-08-18 | Cách massge khi bé đầy hơi | 48.2 ng | huong-dan | cham-soc, suc-khoe | Y008, Y027 | [mở](https://www.tiktok.com/@userx54695c58d/video/7675140189378858260) |
| 388 | 2026-08-18 | Đầy hơi khó tiêu | 1.6 ng | huong-dan | suc-khoe | Y008 | [mở](https://www.tiktok.com/@userx54695c58d/video/7675140168789150997) |
| 389 | 2026-08-18 | Trả lời @muaxuan341 chia sẻ hay quá | 1.5 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7675139860306480404) |
| 390 | 2026-08-17 | Ông bô có màn khai hoa đỉnh nhất năm | 598 | quang-ba-dich-vu |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7674999651052866837) |
| 391 | 2026-08-17 | Ngay nao cũng la | 614 | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7674885285557144853) |
| 392 | 2026-08-17 | Chúc cho em một đời an nhiên yêu em nhiều lăm nè | 514 | huong-dan | dinh-duong, me | Y006, Y021 | [mở](https://www.tiktok.com/@userx54695c58d/photo/7674868423662374165) |
| 393 | 2026-08-17 | Cách vỗ ợ đơn giản nhất | 615.4 ng | huong-dan | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7674768660824591637) |
| 394 | 2026-08-17 | Sai lầm khi tập tumytime cho bé | 1.7 ng | huong-dan | phat-trien | Y016 | [mở](https://www.tiktok.com/@userx54695c58d/video/7674768589219450132) |
| 395 | 2026-08-17 | Trả lời @trangtran9535 đây la tư thế e nhe | 469.3 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7674768512325340436) |
| 396 | 2026-08-17 | Cách giúp bé phân biêt được ngày đêm | 2.6 ng | huong-dan | cham-soc | Y009 | [mở](https://www.tiktok.com/@userx54695c58d/video/7674768102722211092) |
| 397 | 2026-08-16 | Cặn sữa gây tổn thương | 2.6 ng | huong-dan | dinh-duong, me | Y003 | [mở](https://www.tiktok.com/@userx54695c58d/video/7674544947890064660) |
| 398 | 2026-08-16 | Cast thu 2 trong ngay | 645 | quang-ba-dich-vu |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7674500876593007892) |
| 399 | 2026-08-16 | Thoing tăc tia sưa | 673 | huong-dan | dinh-duong, me | Y003 | [mở](https://www.tiktok.com/@userx54695c58d/video/7674434669974146324) |
| 400 | 2026-08-16 | Cách tập cho bé | 3.7 ng | huong-dan | phat-trien | Y023 | [mở](https://www.tiktok.com/@userx54695c58d/video/7674394017538362645) |
| 401 | 2026-08-16 | Phê và êm nhá | 695 | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7674393871618477333) |
| 402 | 2026-08-16 | Hạn chế ọc sữa ở trẻ sơ sinh | 2.2 ng | huong-dan | suc-khoe | Y008 | [mở](https://www.tiktok.com/@userx54695c58d/video/7674393832410156308) |
| 403 | 2026-08-16 | Sinh 7 ngay chưa có sữa | 503 | huong-dan | dinh-duong, me | Y002 | [mở](https://www.tiktok.com/@userx54695c58d/video/7674393747290918165) |
| 404 | 2026-08-15 | Trả lời @. | 1.1 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7674253929806613781) |
| 405 | 2026-08-15 | Niêm vui của cô duyên | 580 | quang-ba-dich-vu |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7674223885373443348) |
| 406 | 2026-08-15 | Cast 1:1 cùng học viên | 1.1 ng | quang-ba-dich-vu |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7674140013453413652) |
| 407 | 2026-08-15 | Tập tumytime trên tay | 2.0 ng | huong-dan | phat-trien | Y016 | [mở](https://www.tiktok.com/@userx54695c58d/video/7674045793619299604) |
| 408 | 2026-08-15 | Giúp bé ngủ ngon hơn | 3.2 ng | huong-dan | cham-soc | Y024 | [mở](https://www.tiktok.com/@userx54695c58d/video/7674037361562373396) |
| 409 | 2026-08-15 | Cách bảo quản cuống rốn | 1.2 ng | huong-dan | cham-soc | Y025 | [mở](https://www.tiktok.com/@userx54695c58d/video/7674037293337955605) |
| 410 | 2026-08-15 | 3 công dụng chính của Tummy Time: 1. Giúp bé khỏe cơ cổ, vai và cánh tay. 2. Hỗ trợ bé sớm… | 1.3 ng | huong-dan | phat-trien | Y016 | [mở](https://www.tiktok.com/@userx54695c58d/video/7674037217647463700) |
| 411 | 2026-08-15 | Cách đặt bé | 3.0 ng | huong-dan | an-toan | Y020 | [mở](https://www.tiktok.com/@userx54695c58d/video/7674036994690780436) |
| 412 | 2026-08-15 | Thanh niên uy tín nhất năm | 1.4 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7674036892911963413) |
| 413 | 2026-08-14 | Trả lời @Duy Duy cách tắm bé hạn chế giật mình | 1.5 ng | hoi-dap | cham-soc | Y001, Y022 | [mở](https://www.tiktok.com/@userx54695c58d/video/7673775681020431637) |
| 414 | 2026-08-14 | Siêu đáng yêu của chàng trai 25 ngày tuổi | 570 | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/photo/7673742811656736020) |
| 415 | 2026-08-14 | Ngậm sai khớp ngậm | 161.7 ng | huong-dan | dinh-duong, me | Y005 | [mở](https://www.tiktok.com/@userx54695c58d/video/7673659643368901909) |
| 416 | 2026-08-14 | Cục vàng của cô duyên đấy | 637 | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7673659478377581845) |
| 417 | 2026-08-14 | Muốn cho con ti đúng khớp ngậm | 8.5 ng | huong-dan | dinh-duong, me | Y005 | [mở](https://www.tiktok.com/@userx54695c58d/video/7673656937879194901) |
| 418 | 2026-08-14 | Kích sữa | 497 | huong-dan | dinh-duong, me | Y002 | [mở](https://www.tiktok.com/@userx54695c58d/video/7673656764029488404) |
| 419 | 2026-08-13 | Mê các em ấy | 631 | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7673495743675518229) |
| 420 | 2026-08-13 | Nhin ghét quá đi | 664 | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7673483240140836116) |
| 421 | 2026-08-13 | Cầm tay chit việc | 504 | quang-ba-dich-vu |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7673451503692336404) |
| 422 | 2026-08-13 | Trả lời @LY Phạm hạn chế bị nha | 1.2 ng | hoi-dap | cham-soc | Y012 | [mở](https://www.tiktok.com/@userx54695c58d/video/7673297014632795413) |
| 423 | 2026-08-13 | Cách vỗ ợ hơi cho bé ngủ | 8.4 ng | huong-dan | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7673281828211395860) |
| 424 | 2026-08-13 | Cách làm ổ giúp bé ngủ ngon hơn | 5.0 ng | huong-dan | an-toan, cham-soc | Y020, Y024 | [mở](https://www.tiktok.com/@userx54695c58d/video/7673281783458270484) |
| 425 | 2026-08-13 | Xử lý tắc tia sữa | 726 | huong-dan | dinh-duong, me | Y003 | [mở](https://www.tiktok.com/@userx54695c58d/video/7673281449419689237) |
| 426 | 2026-08-13 | Trả lời @baoyen tập cho bé | 737.6 ng | hoi-dap | phat-trien | Y023 | [mở](https://www.tiktok.com/@userx54695c58d/video/7673281245584919828) |
| 427 | 2026-08-12 | Cho con ti đúng khớp ngậm | 47.3 ng | huong-dan | dinh-duong, me | Y005 | [mở](https://www.tiktok.com/@userx54695c58d/video/7672921512382336277) |
| 428 | 2026-08-12 | Cách xử lý bé bị đầy hơi | 3.7 ng | huong-dan | suc-khoe | Y008 | [mở](https://www.tiktok.com/@userx54695c58d/video/7672916887201697045) |
| 429 | 2026-08-12 | Đừng thơm trẻ sơ sinh | 1.4 ng | huong-dan | suc-khoe | Y019 | [mở](https://www.tiktok.com/@userx54695c58d/video/7672916829727149333) |
| 430 | 2026-08-12 | Thông tắc tia sữa | 2.1 ng | huong-dan | dinh-duong, me | Y003 | [mở](https://www.tiktok.com/@userx54695c58d/video/7672916675976596756) |
| 431 | 2026-08-12 | Trả lời @meoheo51 buồn quá bạn ạ | 866 | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7672916530199366932) |
| 432 | 2026-08-11 | Hỗ trợ mẹ hết mình nhé | 729 | quang-ba-dich-vu |  |  | [mở](https://www.tiktok.com/@userx54695c58d/photo/7672698976977571092) |
| 433 | 2026-08-11 | Trả lời @thichdidaudido0 hãy thương xuyên lam theo nhé | 212.6 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7672605794030079253) |
| 434 | 2026-08-11 | Trả lời @hyukkwon000 buồn bạn ạ | 1.1 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7672579690401369365) |
| 435 | 2026-08-11 | Trả lời @hồng sang dạ đúng rui ạ | 1.1 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7672551349682343189) |
| 436 | 2026-08-11 | Trả lời @Mẹ Moon đăt bé nằm theo cách nay xem sao nhé | 101.7 ng | hoi-dap | an-toan | Y020 | [mở](https://www.tiktok.com/@userx54695c58d/video/7672541292571675924) |
| 437 | 2026-08-11 | Trả lời @Hhhhhhhhh cách lật bé ngược lại | 8.4 ng | hoi-dap | phat-trien | Y023 | [mở](https://www.tiktok.com/@userx54695c58d/video/7672540458676981012) |
| 438 | 2026-08-11 | Trả lời @ngochan.ba tập vỗ ợ hơi cho bé | 115.5 ng | hoi-dap | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7672540436698877205) |
| 439 | 2026-08-11 | Trả lời @小明 vết mổ đẹp | 1.2 ng | hoi-dap | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7672540329244970260) |
| 440 | 2026-08-10 | Trả lời @thy xếp buồn quá bạn ạ | 1.5 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7672348502952889620) |
| 441 | 2026-08-10 | Trả lời @Xuânchipi thuong qua mom oi | 217.0 ng | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7672230430619290900) |
| 442 | 2026-08-10 | Cách vỗ ợ đơn giản | 2.9 ng | huong-dan | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7672177505087884565) |
| 443 | 2026-08-10 | Cách bế giảm đầy hơi cho bé | 79.1 ng | huong-dan | cham-soc, suc-khoe | Y008, Y017 | [mở](https://www.tiktok.com/@userx54695c58d/video/7672177385374043413) |
| 444 | 2026-08-10 | Kích sữa đặc | 1.1 ng | huong-dan | dinh-duong, me | Y002 | [mở](https://www.tiktok.com/@userx54695c58d/video/7672177354428386581) |
| 445 | 2026-08-10 | Ai rổi cũng sẽ khác | 687 | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7672177083279232277) |
| 446 | 2026-08-10 | Xin đừng hôn trẻ | 997 | huong-dan | suc-khoe | Y019 | [mở](https://www.tiktok.com/@userx54695c58d/video/7672174540407016725) |
| 447 | 2026-08-09 | Xông hơi bị ngạt khí | 733 | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7671903200433196308) |
| 448 | 2026-08-09 | Trả lời @Ly Naa đi sinh có lên mang máy hút sữa hay không | 869 | hoi-dap | dinh-duong, me | Y004, Y014 | [mở](https://www.tiktok.com/@userx54695c58d/video/7671803396621470996) |
| 449 | 2026-08-09 | Có lên hơ lá tràu hay không ? | 2.1 ng | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7671803345534864661) |
| 450 | 2026-08-09 | Massge thư giãn cho bé | 667 | huong-dan | cham-soc | Y027 | [mở](https://www.tiktok.com/@userx54695c58d/video/7671803238701681940) |
| 451 | 2026-08-09 | Trả lời @Tú Uyên cách vỗ ợ hơi và giỗ bé nín trong vòng một phút | 122.9 ng | hoi-dap | cham-soc | Y007, Y010 | [mở](https://www.tiktok.com/@userx54695c58d/video/7671803184180022549) |
| 452 | 2026-08-09 | Trả lời @Túc Mạch✅✔️☑️ các cách vôc ợ siêu đơn giản | 5.8 ng | hoi-dap | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7671802715424541972) |
| 453 | 2026-08-08 | Trả lời @phanan1205 rèn con ngủ đúng giấc | 2.3 ng | hoi-dap | cham-soc | Y024 | [mở](https://www.tiktok.com/@userx54695c58d/video/7671459129495506196) |
| 454 | 2026-08-08 | Làm gối chống trào ngược | 2.2 ng | huong-dan | an-toan, suc-khoe | Y008, Y020 | [mở](https://www.tiktok.com/@userx54695c58d/video/7671437935668989204) |
| 455 | 2026-08-08 | Mới sinh ma bị so sánh | 708 | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7671437909668695316) |
| 456 | 2026-08-08 | Tập tummytime cho bé | 239.6 ng | huong-dan | phat-trien | Y016 | [mở](https://www.tiktok.com/@userx54695c58d/video/7671437776004517140) |
| 457 | 2026-08-07 | Đã ai lam gì đâu | 667 | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7671159390954736917) |
| 458 | 2026-08-07 | Ngày nào cũng xông có tốt hay không ? | 977 | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7671068985495964949) |
| 459 | 2026-08-07 | Mẹ bầu lưu lại nhe | 6.0 ng | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7671064798955670804) |
| 460 | 2026-08-07 | Vặn mình ở trẻ sơ sinh có nguy hiểm hay không | 281 | huong-dan | suc-khoe | Y026 | [mở](https://www.tiktok.com/@userx54695c58d/video/7671062546039721236) |
| 461 | 2026-08-07 | Các mẹ bầu lưu lại nhé | 808 | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7671059848070450452) |
| 462 | 2026-08-06 | Ba mẹ hãy yêu thương mẹ bầu nhé | 580 | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7670877352133610772) |
| 463 | 2026-08-06 | Đích thị là tốn bỉm | 683 | huong-dan | cham-soc | Y012 | [mở](https://www.tiktok.com/@userx54695c58d/video/7670763183338048789) |
| 464 | 2026-08-06 | Trầm cảm sau sinh | 719 | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7670743044647603476) |
| 465 | 2026-08-06 | Trả lời @Thu thủy hay cười 1988 cách vỗ ợ hơi đơn giản | 133.9 ng | hoi-dap | cham-soc | Y007 | [mở](https://www.tiktok.com/@userx54695c58d/video/7670697294224084244) |
| 466 | 2026-08-06 | Thiếu một miếng không chịu | 743 | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7670696056631446805) |
| 467 | 2026-08-05 | 1. Đặt phễu đúng tâm, đầu ti di chuyển tự do trong đường hầm và phễu áp kín. 2. Chọn chế đ… | 1.6 ng | huong-dan | cham-soc, dinh-duong, me | Y006, Y012, Y014 | [mở](https://www.tiktok.com/@userx54695c58d/photo/7670422820521905428) |
| 468 | 2026-08-05 | 1. Đặt bàn tay thành hình chữ C: ngón cái ở phía trên, các ngón còn lại đỡ phía dưới bầu n… | 4.8 ng | huong-dan | cham-soc, dinh-duong | Y006, Y012, Y027 | [mở](https://www.tiktok.com/@userx54695c58d/photo/7670422404258123028) |
| 469 | 2026-08-05 | Trả lời @thuydunghp_1992 thả lỏng ra bạn ơi cuộc sống dễ dàng hơn | 409 | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7670381219619540245) |
| 470 | 2026-08-05 | Trả lời @Văn Công tắm thoải mái đi k sợ vào trong tai đâu nang ơi | 1.3 ng | hoi-dap | cham-soc | Y001 | [mở](https://www.tiktok.com/@userx54695c58d/video/7670378770024516885) |
| 471 | 2026-08-05 | Trả lời @Nguyễn Văn Hoan tắm cho con nhất định massge giảm đầy hơi chướng bụng | 707 | hoi-dap | cham-soc, suc-khoe | Y001, Y008, Y027 | [mở](https://www.tiktok.com/@userx54695c58d/video/7670318097039035669) |
| 472 | 2026-08-05 | Trẻ sơ sinh nấc cụt có sao không | 750 | huong-dan | suc-khoe | Y026 | [mở](https://www.tiktok.com/@userx54695c58d/video/7670317932039179540) |
| 473 | 2026-08-04 | Trả lời @CHIRI🥵 giảm V2 cho mẹ 3 con | 628 | hoi-dap | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7670132575075142932) |
| 474 | 2026-08-04 | Team nhà cô Duyên toàn trai xinh gái đẹp | 592 | quang-ba-dich-vu |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7670116670861610261) |
| 475 | 2026-08-04 | Trả lời @Hoài Vũ ăn đồ nếp dễ bị tắc tia sữa | 1.8 ng | hoi-dap | dinh-duong, me | Y003 | [mở](https://www.tiktok.com/@userx54695c58d/video/7669957240413048084) |
| 476 | 2026-08-04 | Trả lời @Ngố Tàu ngậm sai khớp ngậm | 2.2 ng | hoi-dap | dinh-duong, me | Y005 | [mở](https://www.tiktok.com/@userx54695c58d/video/7669953866527509781) |
| 477 | 2026-08-04 | Trả lời @Nguyễn Văn Hoan tắm bé thả lỏng tay minh ta đừng gồng quá đợ bé đúng tư thế | 94.0 ng | hoi-dap | cham-soc | Y001 | [mở](https://www.tiktok.com/@userx54695c58d/video/7669937017261755668) |
| 478 | 2026-08-03 | Cương sữa sinh lý: Cho bé bú đúng khớp ngậm và bú thường xuyên, chườm ấm nhẹ trước khi bú,… | 1.4 ng | huong-dan | cham-soc, dinh-duong, me | Y002, Y003, Y005, Y012, Y014, Y027 | [mở](https://www.tiktok.com/@userx54695c58d/photo/7669720458920561940) |
| 479 | 2026-08-03 | Trả lời @Anh...Thư chúc mom mẹ tròn con vuông nhé | 726 | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7669634565052321044) |
| 480 | 2026-08-03 | Trả lời @thy xếp bị rỉ ối cuối thai kì | 27.7 ng | hoi-dap | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7669584386840431892) |
| 481 | 2026-08-03 | Trả lời @Tình mê ăn vặt hướng dẫn cách xử lý khi đầu ti thụt | 7.1 ng | hoi-dap | dinh-duong, me | Y015 | [mở](https://www.tiktok.com/@userx54695c58d/video/7669582192804171029) |
| 482 | 2026-08-03 | Trả lời @Lê Thị Bình Minh cách xử lý cương sữa sinh lý | 935 | hoi-dap | dinh-duong, me | Y003 | [mở](https://www.tiktok.com/@userx54695c58d/video/7669572447334714644) |
| 483 | 2026-08-03 | Trả lời @phukientetxinh vào check nha bạn | 40.1 ng | quang-cao |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7669571195972406549) |
| 484 | 2026-08-02 | Team cô duyên không có thơi gian để trầm cảm đâu | 930 | quang-ba-dich-vu | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7669201706650995988) |
| 485 | 2026-08-02 | Mẹ giảm nhức mỏi ngay lần đầu | 338 | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7669201109843463445) |
| 486 | 2026-08-02 | Hướng dẫn cho con ti bình an toàn | 6.4 ng | huong-dan | dinh-duong | Y013 | [mở](https://www.tiktok.com/@userx54695c58d/video/7669201022149020949) |
| 487 | 2026-08-01 | Team cô duyên lam viêc hết minh nhé | 870 | quang-ba-dich-vu |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7669008477985033492) |
| 488 | 2026-08-01 | Full một buổi massge của team cô duyên - | 881 | quang-ba-dich-vu | cham-soc | Y027 | [mở](https://www.tiktok.com/@userx54695c58d/video/7668989186040401172) |
| 489 | 2026-08-01 | Mẹ bầu nào đi sinh nhớ chuẩn bị nhé | 246.3 ng | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7668975614245817621) |
| 490 | 2026-08-01 | Trả lời @🌸 cách tắm bé | 138.6 ng | hoi-dap | cham-soc | Y001 | [mở](https://www.tiktok.com/@userx54695c58d/video/7668927967912791317) |
| 491 | 2026-08-01 | Mẹ bầu lưu ý nhé | 265.2 ng | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7668897063312117012) |
| 492 | 2026-08-01 | Bé bị đầy hơi trướng bụng | 898 | huong-dan | suc-khoe | Y008 | [mở](https://www.tiktok.com/@userx54695c58d/video/7668831583163387156) |
| 493 | 2026-07-31 | Luôn tận tâm hướng dẫn các mẹ 24/24 | 704 | quang-ba-dich-vu |  |  | [mở](https://www.tiktok.com/@userx54695c58d/photo/7668691904984354068) |
| 494 | 2026-07-31 | Bé bị dính thắng lười | 1.1 ng | huong-dan | suc-khoe | Y026 | [mở](https://www.tiktok.com/@userx54695c58d/video/7668661856071912724) |
| 495 | 2026-07-31 | Con ngủ ngay cay đêm | 722 | huong-dan | cham-soc | Y009 | [mở](https://www.tiktok.com/@userx54695c58d/video/7668596492311022869) |
| 496 | 2026-07-31 | Thanh niên 10 ngày tuổi | 735 | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7668586398617799957) |
| 497 | 2026-07-31 | 3 nguyên nhân chính khiên mẹ mất sữa | 943 | huong-dan | dinh-duong, me | Y002 | [mở](https://www.tiktok.com/@userx54695c58d/video/7668480086366063892) |
| 498 | 2026-07-30 | Vẫn tranh thủ hỗ trợ ngực sữa cho các mẹ | 553 | quang-ba-dich-vu |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7668293058328382740) |
| 499 | 2026-07-30 | Đẩy cặn sữa bao phê | 546 | huong-dan | dinh-duong, me | Y003 | [mở](https://www.tiktok.com/@userx54695c58d/video/7668255188741917972) |
| 500 | 2026-07-30 | Những lưu ý khi nuôi con | 707 | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7668235323566017812) |
| 501 | 2026-07-30 | Vào nghề bao lâu ? | 639 | quang-ba-dich-vu |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7668227973765500181) |
| 502 | 2026-07-30 | Caption: 🌙 Đừng để việc bú đêm vô tình ảnh hưởng đến sự phát triển của bé! Không phải bé c… | 561 | huong-dan | cham-soc, dinh-duong | Y006, Y024 | [mở](https://www.tiktok.com/@userx54695c58d/video/7668223771106397460) |
| 503 | 2026-07-30 | Phê chữ ê kéo dài | 592 | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7668198331457293589) |
| 504 | 2026-07-30 | Bé hay ưỡn người, ngửa đầu ra sau? Mẹ đừng chủ quan! Phát hiện sớm và tập đúng cách sẽ giú… | 946 | huong-dan | phat-trien | Y023 | [mở](https://www.tiktok.com/@userx54695c58d/video/7668101273400462612) |
| 505 | 2026-07-29 | ⚠️ Chỉ một sai lầm trong cữ bú đầu tiên cũng có thể khiến mẹ nứt đầu ti, chảy máu và đau s… | 622 | huong-dan | dinh-duong, me | Y004, Y005, Y006, Y015 | [mở](https://www.tiktok.com/@userx54695c58d/video/7667835430460525845) |
| 506 | 2026-07-29 | Khi nào thì em bé ngủ xuyên đêm | 590 | huong-dan | cham-soc | Y024 | [mở](https://www.tiktok.com/@userx54695c58d/video/7667725347600796948) |
| 507 | 2026-07-29 | Trẻ sơ sinh có lên bế nhiều hay không | 565 | huong-dan | cham-soc | Y017 | [mở](https://www.tiktok.com/@userx54695c58d/video/7667725343599430933) |
| 508 | 2026-07-28 | Cắn 1 phát200 chơi k | 455 | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7667507447493397781) |
| 509 | 2026-07-28 | Cách bế trẻ | 479 | huong-dan | cham-soc | Y017 | [mở](https://www.tiktok.com/@userx54695c58d/video/7667461232902851861) |
| 510 | 2026-07-28 | Cách nhận bit bé đầy hơi | 199 | huong-dan | suc-khoe | Y008 | [mở](https://www.tiktok.com/@userx54695c58d/video/7667432195937537300) |
| 511 | 2026-07-28 | (không có mô tả) |  | khong-ro |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7667427282360962324) |
| 512 | 2026-07-28 | Thông tắc tia sữa tại nhà | 11.8 ng | huong-dan | dinh-duong, me | Y003 | [mở](https://www.tiktok.com/@userx54695c58d/video/7667346416284503317) |
| 513 | 2026-07-28 | (không có mô tả) |  | khong-ro |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7667344891353124116) |
| 514 | 2026-07-27 | Thông tắc tia sữa tại nhà | 201.3 ng | huong-dan | dinh-duong, me | Y003 | [mở](https://www.tiktok.com/@userx54695c58d/video/7667108402388045077) |
| 515 | 2026-07-27 | (không có mô tả) |  | khong-ro |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7667107993867013397) |
| 516 | 2026-07-27 | Mẹ không lên để 6 người nay bế bé | 541 | huong-dan | suc-khoe | Y019 | [mở](https://www.tiktok.com/@userx54695c58d/video/7667107915241000212) |
| 517 | 2026-07-26 | Tắm bé các mẹ lưu lại nhe | 552 | huong-dan | cham-soc | Y001 | [mở](https://www.tiktok.com/@userx54695c58d/video/7666842512149024021) |
| 518 | 2026-07-26 | (không có mô tả) |  | khong-ro |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7666731694673743125) |
| 519 | 2026-07-26 | Nhớ masage bubg cho con | 527 | huong-dan | cham-soc | Y027 | [mở](https://www.tiktok.com/@userx54695c58d/video/7666731680488606997) |
| 520 | 2026-07-25 | (không có mô tả) |  | khong-ro |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7666272954111724820) |
| 521 | 2026-07-25 | (không có mô tả) |  | khong-ro |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7666249189830987029) |
| 522 | 2026-07-24 | Phê pha e có thừa nha | 558 | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7666082722380647700) |
| 523 | 2026-07-24 | Bữa cơm ở cữ mà tràn nước mắt | 433 | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7665988997478419732) |
| 524 | 2026-07-24 | (không có mô tả) |  | khong-ro |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7665863380841925908) |
| 525 | 2026-07-23 | (không có mô tả) |  | khong-ro |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7665742256153824532) |
| 526 | 2026-07-23 | Quay chưa bà già | 469 | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7665583740860566805) |
| 527 | 2026-07-23 | Thước đo chuẩn mưc | 454 | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7665499553797360917) |
| 528 | 2026-07-22 | Không được tiêm mũi giảm đau trong lúc sinh | 438 | huong-dan | me | Y004 | [mở](https://www.tiktok.com/@userx54695c58d/video/7665127720828849428) |
| 529 | 2026-07-21 | Chán bà bô | 486 | doi-thuong |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7664928018711776533) |
| 530 | 2026-07-21 | Chăm sóc mẹ & bé sau sinh 💕 👶 Tắm bé chuẩn y khoa 🤱 Kích sữa – Thông tắc tia sữa ❤️ Đồng h… | 513 | quang-ba-dich-vu | cham-soc, dinh-duong, me | Y001, Y002, Y003, Y004, Y012 | [mở](https://www.tiktok.com/@userx54695c58d/video/7664927510731312405) |
| 531 | 2025-12-22 | cuối cũng cũng bit tập | 262 | khong-lien-quan |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7586710929304276244) |
| 532 | 2025-12-22 | trơi ơi có ai giống tôi không | 188 | khong-lien-quan |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7586710759992855828) |
| 533 | 2025-12-19 | lên xu hướng ma bị lêch tệp | 185 | khong-lien-quan |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7585407268301147413) |
| 534 | 2025-12-18 | thoát nạn bóp tương tác | 197 | khong-lien-quan |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7585060260935683348) |
| 535 | 2025-12-17 | nan nhân cua vic đăng hơn 1 ngan video ma không lên xu hướng | 167 | khong-lien-quan |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7584702108541275412) |
| 536 | 2025-12-17 | lam tiktok dựa vao may man | 169 | khong-lien-quan |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7584698253594086676) |
| 537 | 2025-12-17 | cách mà tôi lồng tiếng không có mich | 184 | khong-lien-quan |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7584696523301063956) |
| 538 | 2025-11-18 | tham lam | 193 | khong-lien-quan |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7573952766608018695) |
| 539 | 2025-11-18 | con ghẻ tiktok | 206 | khong-lien-quan |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7573952394032106770) |
| 540 | 2025-08-05 | động lực để mình cố gắng | 153 | khong-lien-quan |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7535009918546365703) |
| 541 | 2025-07-30 | không biết có ai hốt chưa | 211 | khong-lien-quan |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7532890348192861458) |
| 542 | 2025-07-30 | quét hét phong mẹ cho nghỉ | 234 | khong-lien-quan |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7532809262800637191) |
| 543 | 2025-07-20 | có một ngươi đang vô cùng nhớ đên bạn | 459 | khong-lien-quan |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7529045938669686023) |
| 544 | 2025-07-19 | họ cam thấy tiếc nuối | 348 | khong-lien-quan |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7528556525976112391) |
| 545 | 2025-07-18 | co 2 ng đang nghi vê bạn | 945 | khong-lien-quan |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7528374880358698247) |
| 546 | 2025-07-17 | ngươi ấy rất thuch bạn | 309 | khong-lien-quan |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7527984476530560263) |
| 547 | 2025-07-16 | anh ấy phát điên vi bạn | 112 | khong-lien-quan |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7527652514674593032) |
| 548 | 2025-07-16 | họ nghi vê bạn rất nhiều | 658 | khong-lien-quan |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7527448048750857480) |
| 549 | 2025-07-15 | có hai ngươi đang nhớ đến bạn | 390 | khong-lien-quan |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7527072230220631314) |
| 550 | 2025-07-14 | hai điều sẽ đến với bạn | 641 | khong-lien-quan |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7526953764759047431) |
| 551 | 2025-07-14 | họ sẽ quay về bên bạn ngay lập tức duyên phận chưa hết | 5.0 ng | khong-lien-quan |  |  | [mở](https://www.tiktok.com/@userx54695c58d/video/7526908986059181330) |
