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
| Y005 | Bé ngậm bắt vú đúng khớp: nhận ra ngậm đúng, ngậm sai và hậu quả | 0–179 (g01–g07) | dinh-duong | 1 Ghi nhận | [K01](#k01) |
| Y006 | Bé bú bao lâu một lần, dấu hiệu đói và dấu hiệu đã no | 0–179 (g01–g07) | dinh-duong | 1 Ghi nhận | [K01](#k01) |
| Y007 | Vỗ ợ hơi cho bé: khi nào, tư thế nào, khi bé đang ngủ, trẻ sinh non | 0–179 (g01–g07) | cham-soc | 1 Ghi nhận | [K01](#k01) |
| Y008 | Đầy hơi và trớ, trào ngược: khi nào bình thường, khi nào phải đi khám | 0–364 (g01–g09) | suc-khoe | 1 Ghi nhận | [K01](#k01) |
| Y009 | Bé lẫn ngày đêm, quấy đêm: giấc ngủ của trẻ sơ sinh | 0–89 (g01–g05) | cham-soc | 1 Ghi nhận | [K01](#k01) |
| Y010 | Bé khóc mãi không nín: nguyên nhân thường gặp, cách dỗ, khi nào đi khám | 0–119 (g01–g06) | cham-soc | 1 Ghi nhận | [K01](#k01) |
| Y011 | Vàng da sơ sinh: theo dõi ở nhà và dấu hiệu phải đi khám ngay | 0–27 (g01–g03) | suc-khoe | 1 Ghi nhận | [K01](#k01) |
| Y012 | Hăm tã và vệ sinh vùng tã (cả cách vệ sinh cho bé gái) | 0–729 (g01–g11) | cham-soc | 1 Ghi nhận | [K01](#k01) |
| Y013 | Cho bé bú bình đúng cách để bớt sặc và nuốt hơi | 0–364 (g01–g09) | dinh-duong | 1 Ghi nhận | [K01](#k01) |
| Y014 | Vắt sữa, hút sữa và cho bé dùng sữa non | 0–364 (g01–g09) | dinh-duong | 1 Ghi nhận | [K01](#k01) |
| Y015 | Đầu vú phẳng, tụt, đau hoặc nứt khi cho bú; núm trợ ti có nên dùng không | 0–59 (g01–g04) | dinh-duong | 1 Ghi nhận | [K01](#k01) |
| Y016 | Cho bé nằm sấp khi thức (tummy time) | 0–179 (g01–g07) | phat-trien | 1 Ghi nhận | [K01](#k01) |
| Y017 | Bế bé sơ sinh an toàn, kể cả tư thế bế sấp trên tay khi bé đầy hơi | 0–89 (g01–g05) | cham-soc | 1 Ghi nhận | [K01](#k01) |
| Y018 | Mẩn đỏ, nốt trên da trẻ sơ sinh: loại nào tự hết, loại nào cần khám | 0–59 (g01–g04) | suc-khoe | 1 Ghi nhận | [K01](#k01) |
| Y019 | Phòng lây bệnh cho trẻ sơ sinh: rửa tay, hạn chế người khác hôn bé | 0–89 (g01–g05) | suc-khoe | 1 Ghi nhận | [K01](#k01) |
| Y020 | Ngủ an toàn: tư thế, chỗ ngủ, chăn gối, đồ "chống ngạt" | 0–364 (g01–g09) | an-toan | 1 Ghi nhận | [K01](#k01) |
| Y021 | Những hiểu lầm thường gặp về sữa mẹ | 0–364 (g01–g09) | dinh-duong | 1 Ghi nhận | [K01](#k01) |
| Y022 | Quấn khăn cho bé và phản xạ giật mình | 0–89 (g01–g05) | cham-soc | 1 Ghi nhận | [K01](#k01) |
| Y023 | Vận động sớm: tập ngóc đầu, tập lật, bé hay ưỡn người | 28–364 (g04–g09) | phat-trien | 1 Ghi nhận | [K01](#k01) |
| Y024 | Giúp bé ngủ ngon, tự ngủ; khi nào bé ngủ xuyên đêm | 0–364 (g01–g09) | cham-soc | 1 Ghi nhận | [K01](#k01) |
| Y025 | Chăm sóc cuống rốn đến khi rụng | 0–27 (g01–g03) | cham-soc | 1 Ghi nhận | [K01](#k01) |
| Y026 | Những điều hay làm bố mẹ lo nhưng thường bình thường: nấc cụt, vặn mình, cong chân, chảy nước mắt do tắc tuyến lệ, dính thắng lưỡi; và điều cần tránh như đeo bao tay, cho uống nước sớm | 0–89 (g01–g05) | suc-khoe | 1 Ghi nhận | [K01](#k01) |
| Y027 | Mát xa cho bé | 0–364 (g01–g09) | cham-soc | 1 Ghi nhận | [K01](#k01) |
| Y028 | Kích thích giác quan (nhìn, chạm) và chơi với bé trong những tháng đầu | 0–179 (g01–g07) | phat-trien | 1 Ghi nhận | [K01](#k01) |
| Y029 | Cho bé xem tivi, điện thoại, video: bao nhiêu là vừa theo từng tuổi | 0–1094 (g01–g12) | day-con | 1 Ghi nhận | [K02](#k02), [K03](#k03) |
| Y030 | Giúp bé tập nói: mốc ngôn ngữ theo tuổi, trò chuyện, đọc và hát cùng bé | 0–1094 (g01–g12) | phat-trien | 1 Ghi nhận | [K02](#k02), [K03](#k03) |
| Y031 | Chơi cùng bé để nhận biết màu sắc, con vật, số, hình khối: tuổi nào hợp, chơi thế nào | 365–1094 (g10–g12) | phat-trien | 1 Ghi nhận | [K02](#k02), [K03](#k03), [K04](#k04) |
| Y032 | Giúp bé thích ăn rau và trái cây; khi bé kén ăn | 180–1094 (g07–g12) | dinh-duong | 1 Ghi nhận | [K03](#k03) |
| Y033 | Trò chơi vận động ở nhà với đồ đơn giản: thăng bằng, nhảy, bò, tung bắt, phản xạ, khéo léo đôi tay | 365–1094 (g10–g12) | phat-trien | 1 Ghi nhận | [K04](#k04) |
| Y034 | Chơi thi đua với con: chơi theo lượt, chấp nhận thua, bố mẹ có nên cố ý thua | 730–1094 (g12) | day-con | 1 Ghi nhận | [K04](#k04) |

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
  Kênh có video riêng về gội đầu cho bé, nên bài có thể thêm một phần gội đầu.

### Y002. Giúp sữa về và đủ sữa trong những tuần đầu

- Ngày ghi: 2026-12-13
- Tuổi: ngày 0–59 (g01–g04)
- Nhóm: `dinh-duong`
- Bước: 1 Ghi nhận
- Nguồn gợi ý: [K01](#k01), tên kênh có "kích sữa".
- Ý chính: những việc giúp sữa về sớm và đủ cho bé (cho bú sớm, cho bú thường, bé ngậm bắt vú đúng),
  và cách biết bé đã bú đủ.
- Ghi chú: kênh làm dịch vụ "kích sữa"; bài chỉ dùng hướng dẫn của Bộ Y tế, Viện Dinh dưỡng, WHO, UNICEF,
  không nhắc tới dịch vụ hay sản phẩm. Liên quan chặt với Y005 (ngậm đúng khớp), Y006 (dấu hiệu no) và Y014 (vắt sữa).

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
  Kênh có video về xoa bóp ngực bằng tay và về việc chườm nóng quá nhiều; bài nên nói rõ nguồn chính thống
  khuyên gì về xoa bóp và chườm.

### Y004. Chăm sóc mẹ sau sinh

- Ngày ghi: 2026-12-13
- Tuổi: khoảng 6 tuần đầu sau sinh
- Nhóm: (chưa có nhóm)
- Bước: Dừng, chờ Tri quyết
- Nguồn gợi ý: [K01](#k01), phần giới thiệu kênh nêu "chăm sóc mẹ sau sinh".
- Ý chính: phục hồi của mẹ sau sinh (vết khâu, sản dịch, nghỉ ngơi, tâm trạng).
- Ghi chú: SPEC hiện chỉ viết cho bé 0–3 tuổi, chưa có nhóm cho mẹ. Tri quyết có thêm nhóm "Mẹ sau sinh" hay bỏ ý này.
  Kênh có vài video về xông hơ và chườm nóng cho mẹ sau sinh; nếu làm nhóm này thì cần nguồn y tế nói về các tục lệ đó.

### Y005. Bé ngậm bắt vú đúng khớp: nhận ra ngậm đúng, ngậm sai và hậu quả

- Ngày ghi: 2026-12-13
- Tuổi: ngày 0–179 (g01–g07), quan trọng nhất ở tuần đầu
- Nhóm: `dinh-duong`
- Bước: 1 Ghi nhận
- Nguồn gợi ý: [K01](#k01), khoảng 10 video về bé ngậm sai khớp, mẹ tập cho con bú đúng khớp, hậu quả khi ngậm sai; video ghim nhiều lượt xem nhất kênh (2,5 triệu) nói phải tập cho bé bú thì mới có sữa.
- Ý chính: dấu hiệu bé ngậm đúng (miệng mở rộng, ngậm cả quầng vú, mẹ không đau), dấu hiệu ngậm sai, và hậu quả của ngậm sai: mẹ đau, nứt đầu vú, bé bú lâu mà không đủ, sữa về chậm. Cách chỉnh lại khi bé ngậm sai.
- Ghi chú: đây là nền của Y002 và Y003, nên viết trước hai bài đó. Có thể kèm hình minh hoạ từ nguồn chính thống (WHO, UNICEF có tranh khớp ngậm).

### Y006. Bé bú bao lâu một lần, dấu hiệu đói và dấu hiệu đã no

- Ngày ghi: 2026-12-13
- Tuổi: ngày 0–179 (g01–g07)
- Nhóm: `dinh-duong`
- Bước: 1 Ghi nhận
- Nguồn gợi ý: [K01](#k01), video về trẻ sơ sinh bao lâu cho bú một lần (80 nghìn lượt xem), làm sao biết con đã no (2 video), bé khóc đòi sữa, khi bé đói khóc thì làm gì.
- Ý chính: số cữ bú mỗi ngày theo tuổi, cho bú theo nhu cầu, dấu hiệu đói sớm (khóc là dấu hiệu muộn), dấu hiệu bé đã no và bú đủ (số tã ướt, tăng cân).
- Ghi chú: phần "bú đủ" trùng với Y002; khi gom chủ đề có thể tách thành bài riêng hoặc gộp.

### Y007. Vỗ ợ hơi cho bé: khi nào, tư thế nào, khi bé đang ngủ, trẻ sinh non

- Ngày ghi: 2026-12-13
- Tuổi: ngày 0–179 (g01–g07)
- Nhóm: `cham-soc`
- Bước: 1 Ghi nhận
- Nguồn gợi ý: [K01](#k01), chủ đề kênh làm nhiều nhất, khoảng 12 video: các tư thế vỗ ợ, vỗ ợ khi bé ngủ, cho trẻ sinh non, cho trẻ trào ngược, có cần vỗ ợ giữa cữ bú không.
- Ý chính: vì sao bé cần ợ hơi, vỗ lúc nào (giữa và sau cữ bú), 2–3 tư thế an toàn, làm gì khi bé ngủ gật lúc bú, bé không ợ thì sao.
- Ghi chú: phần trẻ sinh non cần nguồn riêng hoặc bỏ nếu không có.

### Y008. Đầy hơi và trớ, trào ngược: khi nào bình thường, khi nào phải đi khám

- Ngày ghi: 2026-12-13
- Tuổi: ngày 0–364 (g01–g09)
- Nhóm: `suc-khoe`
- Bước: 1 Ghi nhận
- Nguồn gợi ý: [K01](#k01), video về bé đầy hơi, trẻ đầy hơi về đêm (93 nghìn lượt xem), vỗ ợ cho trẻ trào ngược.
- Ý chính: trớ sữa thường gặp và tự hết, cách giảm đầy hơi và trớ, các dấu hiệu cần đi khám (nôn vọt, nôn ra máu hoặc dịch xanh, không tăng cân, quấy khóc dữ dội).
- Ghi chú: cần ít nhất một ý `warning`. Kênh gắn đầy hơi với cách bế "máy bay", xem Y017.

### Y009. Bé lẫn ngày đêm, quấy đêm: giấc ngủ của trẻ sơ sinh

- Ngày ghi: 2026-12-13
- Tuổi: ngày 0–89 (g01–g05)
- Nhóm: `cham-soc`
- Bước: 1 Ghi nhận
- Nguồn gợi ý: [K01](#k01), nhóm video được xem nhiều nhất sau video ghim: phân biệt ngày đêm cho bé (1,4 triệu), trẻ sơ sinh quậy đêm (459 nghìn), mẹo cho bé "ngủ ngày cày đêm" (283 nghìn), có nên để bé ngủ nhiều ban ngày, bé bú xong là ngủ.
- Ý chính: trẻ sơ sinh ngủ bao nhiêu và chưa phân biệt ngày đêm là bình thường; những việc giúp bé dần quen (ánh sáng, tiếng động ban ngày, đêm tối và yên); bé ngủ gật lúc bú thì làm gì.
- Ghi chú: nên viết cùng lúc với Y020 (ngủ an toàn) để hai bài trỏ sang nhau.

### Y010. Bé khóc mãi không nín: nguyên nhân thường gặp, cách dỗ, khi nào đi khám

- Ngày ghi: 2026-12-13
- Tuổi: ngày 0–119 (g01–g06)
- Nhóm: `cham-soc`
- Bước: 1 Ghi nhận
- Nguồn gợi ý: [K01](#k01), video về bé khóc không nín thì làm sao (130 nghìn lượt xem), xử lý khi bé la khóc.
- Ý chính: các lý do bé khóc (đói, tã, đầy hơi, mệt), cách dỗ, khóc dạ đề, khi nào khóc là dấu hiệu bệnh, và việc bố mẹ cần nghỉ khi quá căng thẳng (không bao giờ lắc bé).
- Ghi chú: cần một ý `warning` về hội chứng lắc trẻ và một ý về dấu hiệu phải đi khám.

### Y011. Vàng da sơ sinh: theo dõi ở nhà và dấu hiệu phải đi khám ngay

- Ngày ghi: 2026-12-13
- Tuổi: ngày 0–27 (g01–g03)
- Nhóm: `suc-khoe`
- Bước: 1 Ghi nhận
- Nguồn gợi ý: [K01](#k01), video bé vàng da thì làm thế nào (47 nghìn lượt xem). Không rõ video khuyên gì vì nội dung nằm ở lời nói.
- Ý chính: vàng da sinh lý khác vàng da bệnh lý, cách nhìn mức vàng ở nhà, các dấu hiệu phải đưa bé đi khám ngay (vàng sớm trong 24 giờ đầu, vàng lan xuống tay chân, bé li bì, bú kém, phân bạc màu).
- Ghi chú: chủ đề an toàn sức khỏe, nhiều lời khuyên dân gian (như phơi nắng) cần kiểm tra lại với nguồn chính thống. Cần `warning`.

### Y012. Hăm tã và vệ sinh vùng tã (cả cách vệ sinh cho bé gái)

- Ngày ghi: 2026-12-13
- Tuổi: ngày 0–729 (g01–g11)
- Nhóm: `cham-soc`
- Bước: 1 Ghi nhận
- Nguồn gợi ý: [K01](#k01), video nguyên nhân khiến trẻ bị hăm (202 nghìn lượt xem), cách vệ sinh cho bé gái (43 nghìn), và vài video giới thiệu kem, dung dịch vệ sinh.
- Ý chính: vì sao bé hăm, thay tã và làm sạch đúng cách (bé gái lau từ trước ra sau), để da khô thoáng, khi nào cần khám (hăm nặng, mụn mủ, nấm).
- Ghi chú: không nhắc tên sản phẩm nào kênh giới thiệu.

### Y013. Cho bé bú bình đúng cách để bớt sặc và nuốt hơi

- Ngày ghi: 2026-12-13
- Tuổi: ngày 0–364 (g01–g09)
- Nhóm: `dinh-duong`
- Bước: 1 Ghi nhận
- Nguồn gợi ý: [K01](#k01), khoảng 6 video về bú bình sai khớp, sai tư thế khiến bé sặc và đầy hơi (115 nghìn lượt xem video nhiều nhất).
- Ý chính: tư thế bế khi cho bú bình, giữ bình nghiêng để sữa đầy núm, cho bú theo nhịp của bé, không chống bình để bé tự bú.
- Ghi chú: áp dụng cho cả sữa mẹ vắt ra và sữa công thức.

### Y014. Vắt sữa, hút sữa và cho bé dùng sữa non

- Ngày ghi: 2026-12-13
- Tuổi: ngày 0–364 (g01–g09)
- Nhóm: `dinh-duong`
- Bước: 1 Ghi nhận
- Nguồn gợi ý: [K01](#k01), video về vắt sữa không kiệt dễ mất sữa, sai lầm khi hút sữa (24 nghìn lượt xem), dùng xilanh lấy sữa non cho bé, sữa non những ngày đầu.
- Ý chính: giá trị của sữa non, cách vắt sữa bằng tay và bằng máy, bao lâu vắt một lần, bảo quản và rã đông sữa.
- Ghi chú: phần bảo quản sữa cần nguồn rõ (CDC có bảng thời gian).

### Y015. Đầu vú phẳng, tụt, đau hoặc nứt khi cho bú; núm trợ ti có nên dùng không

- Ngày ghi: 2026-12-13
- Tuổi: ngày 0–59 (g01–g04)
- Nhóm: `dinh-duong`
- Bước: 1 Ghi nhận
- Nguồn gợi ý: [K01](#k01), khoảng 25 video của kênh là quảng cáo núm trợ ti cho mẹ có đầu vú tụt hoặc bị đau.
- Ý chính: đầu vú phẳng hoặc tụt vẫn cho bú được, cách xử lý đau và nứt đầu vú, núm trợ ti là gì và chỉ nên dùng khi có người tư vấn sữa mẹ hướng dẫn.
- Ghi chú: kênh bán sản phẩm này nên lời khuyên của kênh không khách quan. Bài chỉ theo nguồn y tế, không nhắc nhãn hàng.

### Y016. Cho bé nằm sấp khi thức (tummy time)

- Ngày ghi: 2026-12-13
- Tuổi: ngày 0–179 (g01–g07)
- Nhóm: `phat-trien`
- Bước: 1 Ghi nhận
- Nguồn gợi ý: [K01](#k01), video tập nằm sấp cho con (58 nghìn lượt xem), cách lật bé.
- Ý chính: nằm sấp khi thức và có người trông giúp bé cứng cổ, bắt đầu từ mấy phút mỗi ngày, tăng dần; luôn đặt bé nằm ngửa khi ngủ.
- Ghi chú: nhắc rõ điểm khác với Y020: nằm sấp chỉ khi bé thức.

### Y017. Bế bé sơ sinh an toàn, kể cả tư thế bế sấp trên tay khi bé đầy hơi

- Ngày ghi: 2026-12-13
- Tuổi: ngày 0–89 (g01–g05)
- Nhóm: `cham-soc`
- Bước: 1 Ghi nhận
- Nguồn gợi ý: [K01](#k01), các video bế "máy bay" được xem rất nhiều (348 nghìn, 120 nghìn, 46 nghìn lượt xem).
- Ý chính: đỡ đầu và cổ khi bế, các tư thế bế thường dùng, bế sấp dọc cẳng tay để dỗ bé đầy hơi.
- Ghi chú: chỉ giữ những tư thế có nguồn y tế mô tả.

### Y018. Mẩn đỏ, nốt trên da trẻ sơ sinh: loại nào tự hết, loại nào cần khám

- Ngày ghi: 2026-12-13
- Tuổi: ngày 0–59 (g01–g04)
- Nhóm: `suc-khoe`
- Bước: 1 Ghi nhận
- Nguồn gợi ý: [K01](#k01), video trẻ bị nổi đỏ (60 nghìn lượt xem).
- Ý chính: các loại mẩn hay gặp ở trẻ sơ sinh và tự hết (ban đỏ sơ sinh, mụn sữa, rôm), và dấu hiệu cần đi khám (kèm sốt, mụn nước, bé li bì).
- Ghi chú: cần `warning` cho trường hợp sốt ở trẻ dưới 3 tháng.

### Y019. Phòng lây bệnh cho trẻ sơ sinh: rửa tay, hạn chế người khác hôn bé

- Ngày ghi: 2026-12-13
- Tuổi: ngày 0–89 (g01–g05)
- Nhóm: `suc-khoe`
- Bước: 1 Ghi nhận
- Nguồn gợi ý: [K01](#k01), video khuyên đừng để người khác hôn trẻ.
- Ý chính: vì sao trẻ sơ sinh dễ nhiễm bệnh, rửa tay trước khi bế, hạn chế hôn mặt bé, tránh người đang ốm, và vì sao tiêm chủng cho người nhà cũng giúp bảo vệ bé.
- Ghi chú: có thể gộp vào một bài lớn hơn về đón bé về nhà.

### Y020. Ngủ an toàn: tư thế, chỗ ngủ, chăn gối, đồ "chống ngạt"

- Ngày ghi: 2026-12-13
- Tuổi: ngày 0–364 (g01–g09)
- Nhóm: `an-toan`
- Bước: 1 Ghi nhận
- Nguồn gợi ý: [K01](#k01), video giới thiệu một loại chăn "chống ngạt".
- Ý chính: bé luôn nằm ngửa khi ngủ, nằm riêng trên mặt phẳng cứng, không chăn gối, thú bông hay đồ mềm trong chỗ ngủ, ngủ chung phòng nhưng không chung giường.
- Ghi chú: khuyến cáo chính thống (AAP, NHS) là không để chăn mềm trong chỗ ngủ của bé, kể cả loại quảng cáo là chống ngạt, nên bài cần nói rõ điểm này. Cần `warning`.

### Y021. Những hiểu lầm thường gặp về sữa mẹ

- Ngày ghi: 2026-12-13
- Tuổi: ngày 0–364 (g01–g09)
- Nhóm: `dinh-duong`
- Bước: 1 Ghi nhận
- Nguồn gợi ý: [K01](#k01), video về "sữa mẹ nóng nên bé không tăng cân" (79 nghìn lượt xem), sinh con đầu không có sữa thì con sau có sữa không.
- Ý chính: chọn vài hiểu lầm phổ biến ở Việt Nam và nói nguồn chính thống nói gì về từng điều.
- Ghi chú: chưa rõ kênh ủng hộ hay bác bỏ các hiểu lầm này vì nội dung nằm ở lời nói; bài chỉ dựa vào nguồn y tế.

### Y022. Quấn khăn cho bé và phản xạ giật mình

- Ngày ghi: 2026-12-13
- Tuổi: ngày 0–89 (g01–g05)
- Nhóm: `cham-soc`
- Bước: 1 Ghi nhận
- Nguồn gợi ý: [K01](#k01). Kho TikTok: 4 bài về quấn khăn, tắm bé hạn chế giật mình.
- Ý chính: Cách quấn đúng (hông bé vẫn co duỗi được), ngừng quấn khi bé bắt đầu biết lật, không quấn khi ngủ chung giường, phản xạ giật mình (Moro) là bình thường.
- Ghi chú: Cần `warning` về quấn chặt hông và ngừng quấn khi bé biết lật.

### Y023. Vận động sớm: tập ngóc đầu, tập lật, bé hay ưỡn người

- Ngày ghi: 2026-12-13
- Tuổi: ngày 28–364 (g04–g09)
- Nhóm: `phat-trien`
- Bước: 1 Ghi nhận
- Nguồn gợi ý: [K01](#k01). Kho TikTok: khoảng 19 bài (tập ngóc đầu, tập lật, "trẻ hơn 1 tháng tập gì", bé hay ưỡn người).
- Ý chính: Mốc vận động theo tháng, cách chơi giúp bé khỏe cổ và lưng, dấu hiệu nên đi khám (ví dụ ưỡn người nhiều, cứng người).
- Ghi chú: Có thể gộp với Y016 (nằm sấp).

### Y024. Giúp bé ngủ ngon, tự ngủ; khi nào bé ngủ xuyên đêm

- Ngày ghi: 2026-12-13
- Tuổi: ngày 0–364 (g01–g09)
- Nhóm: `cham-soc`
- Bước: 1 Ghi nhận
- Nguồn gợi ý: [K01](#k01). Kho TikTok: khoảng 12 bài (giúp bé ngủ ngon, làm "ổ" cho bé, rèn tự ngủ, khi nào ngủ xuyên đêm).
- Ý chính: Giấc ngủ bình thường theo tuổi, nếp ngủ, dấu hiệu buồn ngủ.
- Ghi chú: Các bài "làm ổ", gối chặn trên TikTok ngược khuyến cáo ngủ an toàn; bài phải dựa vào Y020.

### Y025. Chăm sóc cuống rốn đến khi rụng

- Ngày ghi: 2026-12-13
- Tuổi: ngày 0–27 (g01–g03)
- Nhóm: `cham-soc`
- Bước: 1 Ghi nhận
- Nguồn gợi ý: [K01](#k01). Kho TikTok: bài "cách bảo quản cuống rốn".
- Ý chính: Giữ rốn khô sạch, khi nào rốn rụng, dấu hiệu nhiễm trùng rốn phải đi khám.
- Ghi chú: Cần `warning`.

### Y026. Những điều hay làm bố mẹ lo nhưng thường bình thường: nấc cụt, vặn mình, cong chân, chảy nước mắt do tắc tuyến lệ, dính thắng lưỡi; và điều cần tránh như đeo bao tay, cho uống nước sớm

- Ngày ghi: 2026-12-13
- Tuổi: ngày 0–89 (g01–g05)
- Nhóm: `suc-khoe`
- Bước: 1 Ghi nhận
- Nguồn gợi ý: [K01](#k01). Kho TikTok: khoảng 16 bài (nấc cụt, vặn mình, cong chân sinh lý, tắc tuyến lệ, dính thắng lưỡi, "ngộ độc nước", đừng đeo bao tay, vết tiêm lao sưng).
- Ý chính: Mỗi điều: vì sao xảy ra, có cần làm gì không, khi nào đi khám.
- Ghi chú: Nên làm thành loạt bài ngắn dạng hỏi đáp.

### Y027. Mát xa cho bé

- Ngày ghi: 2026-12-13
- Tuổi: ngày 0–364 (g01–g09)
- Nhóm: `cham-soc`
- Bước: 1 Ghi nhận
- Nguồn gợi ý: [K01](#k01). Kho TikTok: khoảng 10 bài mát xa thư giãn, mát xa khi đầy hơi.
- Ý chính: Lợi ích, cách làm nhẹ nhàng, lúc nào không nên làm.
- Ghi chú: Nguồn y tế về mát xa trẻ còn ít; chỉ viết phần có nguồn.

### Y028. Kích thích giác quan (nhìn, chạm) và chơi với bé trong những tháng đầu

- Ngày ghi: 2026-12-13
- Tuổi: ngày 0–179 (g01–g07)
- Nhóm: `phat-trien`
- Bước: 1 Ghi nhận
- Nguồn gợi ý: [K01](#k01). Kho TikTok: "muốn con thông minh" (406 nghìn lượt xem), phản xạ thị giác, kích thích xúc giác.
- Ý chính: Bé nhìn, nghe, cảm nhận ra sao theo tháng; cách nói chuyện, chơi với bé mỗi ngày.
- Ghi chú: Tránh hứa "thông minh hơn"; dùng mốc phát triển của nguồn y tế.

### Y029. Cho bé xem tivi, điện thoại, video: bao nhiêu là vừa theo từng tuổi

- Ngày ghi: 2026-12-13
- Tuổi: ngày 0–1094 (g01–g12)
- Nhóm: `day-con`
- Bước: 1 Ghi nhận
- Nguồn gợi ý: [K02](#k02), [K03](#k03). Cả kênh là video dài từ 3 phút đến hơn 1 tiếng cho bé 1–4 tuổi xem; video tập nói nhiều lượt xem nhất (2,2 triệu).
- Ý chính: Bố mẹ hay mở video "học vui" cho con. Bài cần nói rõ khuyến nghị về thời gian xem màn hình theo tuổi,
  và nếu cho xem thì xem cùng con, trò chuyện về điều đang xem.
- Ghi chú: Dùng khuyến nghị của WHO và AAP về thời gian màn hình cho trẻ dưới 5 tuổi; mở đọc nguồn trước khi viết.
  Không chê kênh cụ thể nào.

### Y030. Giúp bé tập nói: mốc ngôn ngữ theo tuổi, trò chuyện, đọc và hát cùng bé

- Ngày ghi: 2026-12-13
- Tuổi: ngày 0–1094 (g01–g12)
- Nhóm: `phat-trien`
- Bước: 1 Ghi nhận
- Nguồn gợi ý: [K02](#k02), [K03](#k03). 21 video tập nói và bài hát; "50 từ đầu tiên", "100 từ đầu tiên", "50 câu nói quen thuộc" cho thấy bố mẹ quan tâm bé nói được bao nhiêu từ.
- Ý chính: Bé thường nói được gì ở mỗi tuổi; cách nói chuyện, đọc sách, hát với bé mỗi ngày; khi nào nên đi khám vì chậm nói.
- Ghi chú: Mốc ngôn ngữ lấy từ nguồn y tế (CDC, AAP, Bộ Y tế). Có thể ghép với Y028 cho tháng đầu.

### Y031. Chơi cùng bé để nhận biết màu sắc, con vật, số, hình khối: tuổi nào hợp, chơi thế nào

- Ngày ghi: 2026-12-13
- Tuổi: ngày 365–1094 (g10–g12)
- Nhóm: `phat-trien`
- Bước: 1 Ghi nhận
- Nguồn gợi ý: [K02](#k02), [K03](#k03). 23 video dạy màu, số, chữ cái, hình khối, con vật, phương tiện (K02); 61 video nhận biết trái cây, con vật, xe cộ, màu sắc, quần áo (K03). 9 trò chơi màu sắc, đếm của bố con (K04), ví dụ đặt bóng lên cốc cùng màu, thả bóng vào cốc dưới các số 1–7.
- Ý chính: Trò chơi ở nhà giúp bé gọi tên đồ vật, màu, con vật (đồ chơi, tranh, đi dạo); bé thường nhận biết gì ở 1, 2, 3 tuổi.
- Ghi chú: Tránh hứa "học sớm thì giỏi"; dựa vào mốc phát triển của nguồn y tế. Dạy chữ cái và đếm cho bé dưới 3 tuổi cần xem nguồn nói gì trước khi viết.

### Y032. Giúp bé thích ăn rau và trái cây; khi bé kén ăn

- Ngày ghi: 2026-12-13
- Tuổi: ngày 180–1094 (g07–g12)
- Nhóm: `dinh-duong`
- Bước: 1 Ghi nhận
- Nguồn gợi ý: [K03](#k03). 10 video cho bé xem về trái cây, rau củ và "cùng vào bếp", có video tên "Bí quyết giúp bé yêu rau hơn".
- Ý chính: Cho bé làm quen rau, trái cây từ lúc ăn dặm; mời nhiều lần, cho bé chạm, gọi tên, cùng chuẩn bị món ăn; bé kén ăn thế nào là bình thường, khi nào nên đi khám.
- Ghi chú: Video hoạt hình chỉ là gợi ý chủ đề. Nội dung lấy từ hướng dẫn dinh dưỡng trẻ nhỏ của nguồn y tế. Liên quan Y029 (xem màn hình lúc ăn).

### Y033. Trò chơi vận động ở nhà với đồ đơn giản: thăng bằng, nhảy, bò, tung bắt, phản xạ, khéo léo đôi tay

- Ngày ghi: 2026-12-31
- Tuổi: ngày 365–1094 (g10–g12)
- Nhóm: `phat-trien`
- Bước: 1 Ghi nhận
- Nguồn gợi ý: [K04](#k04). 53/60 video là trò chơi ở nhà của hai bố con, dùng cốc nhựa, bóng nhỏ, gậy, băng dính màu, con lăn xốp; video được xem nhiều nhất (47 triệu) là bố quét gậy sát sàn cho bé bò, nhảy qua. Đợt 2 có thêm mê cung băng dính khắp phòng, kẹp bóng giữa trán hai bố con cùng đi, bịt mắt xếp cốc.
- Ý chính: Gợi ý trò chơi vận động trong nhà theo từng giai đoạn 1–3 tuổi, kỹ năng mỗi trò luyện (thăng bằng, nhảy hai chân, bò, ném bắt, xếp chồng, nhặt đồ nhỏ), bố mẹ chơi cùng thế nào; bé này tuổi nên vận động bao lâu mỗi ngày.
- Ghi chú: Lấy mốc vận động và thời gian vận động từ nguồn y tế (WHO khuyến nghị vận động cho trẻ dưới 5 tuổi, CDC mốc phát triển). Lưu ý an toàn: đồ nhỏ dễ hóc với bé dưới 3 tuổi, không dùng đĩa tạ, đồ nặng, chỗ cao như trong một số video.

### Y034. Chơi thi đua với con: chơi theo lượt, chấp nhận thua, bố mẹ có nên cố ý thua

- Ngày ghi: 2026-12-31
- Tuổi: ngày 730–1094 (g12)
- Nhóm: `day-con`
- Bước: 1 Ghi nhận
- Nguồn gợi ý: [K04](#k04). 7 video là bố con thi đua (ai xếp cốc, gom đồ xong trước); một video chú thích "bố hơi ăn gian" và nói trẻ cũng cần học thua.
- Ý chính: Trẻ 2–3 tuổi bắt đầu chơi theo lượt; cách giúp bé quen thắng thua, bình tĩnh khi thua; khen nỗ lực hơn kết quả.
- Ghi chú: Cần nguồn về phát triển cảm xúc, xã hội (AAP HealthyChildren, CDC mốc phát triển). Chưa tìm nguồn.

## Kênh và nguồn gợi ý đã xem

### K01

- Kênh: TikTok "Duyên tắm bé _kích sữa", https://www.tiktok.com/@userx54695c58d
- Ngày xem: 2026-12-13, Tri gửi.
- **Kho học liệu:** [nguon/tiktok-duyen-tam-be](../nguon/tiktok-duyen-tam-be/README.md) ghi đủ 551 bài của kênh
  (link, mô tả nguyên văn, ngày đăng, lượt xem, nhãn nhóm, nhãn `me`, tuổi, loại bài, mã ý tưởng).
- Kênh là gì: người làm dịch vụ tắm bé, thông tắc tia sữa và chăm sóc mẹ sau sinh tại nhà ở TP.HCM và Bình Dương.
  Khoảng 53 nghìn người theo dõi. Không phải cơ quan y tế; "chuẩn y khoa" là lời kênh tự giới thiệu.
- Nhắm tuổi: mẹ mới sinh và bé trong 3 tháng đầu. Kênh đăng về chăm bé từ khoảng tháng 7/2026; 21 bài cũ hơn là nội dung khác.
- Đã xem được: tên, mô tả và lượt xem của cả 551 bài trên trang kênh (khi đã đăng nhập).
  Mô tả thường chỉ là tiêu đề ngắn và thẻ #.
- Chưa xem được: lời nói và chữ in trên video. Nhiều video có chữ trên hình (xem được ở ảnh đại diện) nhưng chưa đọc.
  Khi mở từng video, TikTok bắt làm bài kiểm tra "có phải người thật", nên chỉ lấy ý từ mô tả.
- Khoảng 34 bài giới thiệu sản phẩm (phần lớn núm trợ ti; ngoài ra kem chống hăm, dung dịch vệ sinh, chăn "chống ngạt"),
  23 bài quảng bá dịch vụ của kênh, khoảng 40 bài trả lời câu hỏi của người xem.
- Dùng thế nào: biết bố mẹ mới hay lo chuyện gì ở 3 tháng đầu; lượt xem cho thấy chủ đề nào được quan tâm.
  Nội dung bài vẫn phải lấy từ nguồn y tế. Muốn lấy ý từ một video cụ thể thì Tri xem rồi ghi vài dòng gửi vào kênh.

### K02

- Kênh: YouTube "Yho - Video Học Vui cho Bé", https://www.youtube.com/@yhovideohocvuichobe
- Ngày xem: 2026-12-13, Tri gửi.
- **Kho học liệu:** [nguon/youtube-yhovideohocvuichobe](../nguon/youtube-yhovideohocvuichobe/README.md) ghi đủ 33 video
  (link, tiêu đề, độ dài, ngày đăng, lượt xem, chủ đề, tuổi, mã ý tưởng).
- Kênh là gì: video cho bé xem, anh Yho dạy tập nói, hát, màu sắc, số, chữ cái, con vật, phương tiện. Khoảng 24,6 nghìn người đăng ký.
  Kênh tự ghi hợp bé 1–4 tuổi. Đăng từ khoảng cuối 2024 hoặc năm 2025, đều đặn mỗi tháng đến nay.
- Đã xem được: tiêu đề, độ dài, lượt xem của cả 33 video; ngày đăng chính xác, mô tả và bản chép lời của 3 video mới nhất.
- Bản chép lời: cả 3 video đã mở đều có, nên lời nói trong video có thể lấy ra sau nếu cần.
- Dùng thế nào: kênh không dạy bố mẹ, nên không lấy nội dung bài từ đây. Giá trị là biết bố mẹ hay tìm video "tập nói", "học màu" cho con,
  để viết bài về thời gian xem màn hình (Y029), tập nói (Y030) và chơi nhận biết (Y031) từ nguồn y tế.

### K03

- Kênh: YouTube "Pico Đây Rồi", https://www.youtube.com/@picodayroi
- Ngày xem: 2026-12-13, Tri gửi.
- **Kho học liệu:** [nguon/youtube-picodayroi](../nguon/youtube-picodayroi/README.md) ghi đủ 72 video, gồm 53 video dài và 19 Shorts
  (link, tiêu đề, độ dài, ngày đăng, lượt xem, chủ đề, tuổi, mã ý tưởng).
- Kênh là gì: hoạt hình cho bé xem, nhân vật Pico cùng bé nhận biết trái cây, rau củ, con vật, xe cộ, màu sắc, quần áo, hát và đố vui.
  Khoảng 21 nghìn người đăng ký. Kênh tự ghi hợp bé tuổi mầm non và mẫu giáo. Video mới nhất đăng tháng 8/2026.
- Đã xem được: tiêu đề, độ dài, lượt xem của cả 72 video; ngày đăng chính xác, mô tả và phụ đề của 2 video mới nhất. Shorts không có ngày đăng.
- Dùng thế nào: kênh không dạy bố mẹ, nên không lấy nội dung bài từ đây. Gợi ý thêm ý mới Y032 (bé thích ăn rau, trái cây; kén ăn)
  và bổ sung cho Y029, Y030, Y031.

### K04

- Kênh: Facebook "Tima Dushkov", https://www.facebook.com/profile.php?id=100092302239904
- Ngày xem: 2026-12-31, Tri gửi link trang; 2027-01-02, Tri gửi thêm tệp 60 link reel tự lấy (30 link mới).
- **Kho học liệu:** [nguon/facebook-tima-dushkov](../nguon/facebook-tima-dushkov/README.md) ghi 60 reel
  (link, chữ trên video và bản dịch, chú thích, trò chơi, lượt xem hoặc số cảm xúc, kỹ năng, đồ dùng, mã ý tưởng).
- Kênh là gì: một ông bố người Ukraina tự nuôi con gái, quay trò chơi vận động ở nhà với bé khoảng 2–3 tuổi. Khoảng 745 nghìn người theo dõi.
  Video không có lời giảng, chỉ có nhạc và một dòng chữ trên hình.
- Đã xem được: 30 reel tab Reels cho xem khi chưa đăng nhập (Tri không muốn đăng nhập), và 30 reel khác mở từng link Tri gửi, cũng không đăng nhập. Mỗi video đã xem vài khung hình để gắn nhãn theo trò chơi thật.
  Ngày đăng chỉ biết ở video mới nhất (30/12/2026).
- 2 video quảng cáo sách thiếu nhi; 5 video là cảnh sinh hoạt (sinh nhật, đi chơi, bố tập tạ), không phải trò chơi.
- Dùng thế nào: kho ý tưởng trò chơi vận động cho bé 1–3 tuổi (Y033), thêm cho Y031 (màu sắc, đếm) và ý mới Y034 (chơi thi đua, học thua).
  Nội dung bài vẫn lấy từ nguồn y tế; một số trò dùng đĩa tạ, đồ nhỏ, chỗ cao cần cân nhắc an toàn.
