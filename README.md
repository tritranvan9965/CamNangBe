# Cẩm nang bé

Web cài được lên điện thoại (PWA): bố mẹ nhập ngày sinh, app hiện các bài hợp với ngày tuổi của bé (0–3 tuổi).
Mỗi ý trong bài đều có nguồn bấm vào kiểm tra được. Yêu cầu đầy đủ ở [SPEC.md](SPEC.md).
Ý tưởng cho bài mới và quy trình làm nội dung ở [y-tuong/](y-tuong/README.md).

## Chạy thử trên máy

Cần Node.js 18 trở lên.

```
node tools/tao-mau.mjs
npx http-server -c-1 -p 8080
```

Mở http://localhost:8080. Lệnh đầu tạo bài MẪU (chữ giữ chỗ, không phải thông tin thật) vào `content/_mau-*.json`;
các file này không đưa lên repo. Khi `content/` chưa có bài thật, app tự dùng bài mẫu và hiện nhãn "Đang hiện bài MẪU".
Thêm `?mau=1` vào địa chỉ để luôn xem bài mẫu, `?mau=0` để không bao giờ dùng bài mẫu.

Phải mở qua máy chủ web như trên: mở thẳng file `index.html` thì trình duyệt không cho đọc file JSON.
Chạy offline (service worker) chỉ hoạt động trên `https://` hoặc `localhost`.

## Công cụ

```
node tools/validate.mjs            kiểm tra định dạng bài, trùng id, ý thiếu nguồn, khoảng ngày, nguồn
node tools/validate.mjs --mau      kiểm tra bài mẫu
node tools/validate.mjs --phu-kin  in thêm bảng số bài theo giai đoạn và nhóm
node tools/check-sources.mjs       kiểm tra link nguồn còn mở được
node tools/check-sources.mjs --danh-dau   đổi status bài có link chết thành "needs-review"
node tools/tao-hoc-lieu.mjs        gom học liệu từ nguon/ vào content/hoc-lieu.json (chạy lại khi nguon/ đổi)
node tools/validate-khung.mjs      kiểm tra lộ trình học content/khung.json: mã học liệu, trùng mã, khoảng ngày, nhóm
```

`validate.mjs` thoát với mã 1 khi có lỗi; cảnh báo (ví dụ bài ít hơn 3 ý) không làm hỏng.
`check-sources.mjs` chia link thành: chết (404, 410, tên miền không có), cần xem tay (trang chặn máy, lỗi máy chủ,
quá giờ) và mở được. Nhiều trang như WHO, CDC hay chặn máy tự động, nên mục "cần xem tay" là mở bằng trình duyệt để xem.

## Cấu trúc

- `index.html`, `app.css`, `design-1.css`, `app.js`: giao diện và logic, không cần bước build.
  Giao diện có 5 tab: Trang chủ (bài hôm nay của mọi nhóm, Sắp tới, tìm mọi bài), Chăm sóc (nhóm chăm sóc, sức khỏe, an toàn),
  Dinh dưỡng, Giáo dục (nhóm phát triển, dạy con) và Cài đặt (quản lý bé, nền sáng/tối, thông tin). Cách gom nhóm vào tab
  nằm ở mảng `TABS` đầu `app.js`; dữ liệu bài vẫn giữ 6 nhóm như SPEC.
  Địa chỉ: `#/`, `#/ngay/N`, `#/<tab>`, `#/<tab>/ngay/N`, `#/cai-dat`, `#/bai/<id>`, `#/ve-nguon`.
- `sw.js`: cho chạy offline. Khung app lấy từ bộ nhớ đệm và tự cập nhật ở lần mở sau; bài lấy từ mạng trước, mất mạng thì dùng bản đã lưu.
  Thêm file vào khung app thì thêm vào danh sách `SHELL` trong `sw.js`.
  Mỗi lần đổi giao diện, tăng `VERSION` trong `sw.js` và sửa số phiên bản trong `app.js` (`CAM_NANG_BE_APP`) và `index.html` cho giống,
  để máy đã cài app nhận bản mới.
- `content/khung.json`: lộ trình học của 3 tab nội dung. Mỗi tab có các chặng, mỗi chặng có các bài học
  (tên, câu hỏi, khoảng ngày, nhóm, nhãn `me` cho nội dung về mẹ, ghi chú theo khuyến cáo hiện nay kèm nguồn) và mỗi bài học
  chia thành mục. Mỗi mục chứa mã học liệu dạng `nguồn:mã`, ví dụ `tt:7668…` hay `dcdo:DCDO-25`. File này sửa tay.
  `item_notes` là ghi chú cho từng học liệu, `not_used` là học liệu cố ý không dùng.
  `duyet` là nhãn duyệt của từng học liệu, dạng `"nguồn:mã": "nhãn"`. Nhãn: `da-duyet` (Tri đã duyệt, tích xanh),
  `chuyen-gia` (chuyên gia đã duyệt), `can-sua` (cần sửa hoặc đối chiếu lại), `khong-dung` (không nên làm theo).
  Học liệu không có trong `duyet` hiện chấm than vàng (chưa duyệt).
- `content/hoc-lieu.json`: danh sách học liệu từ các nguồn trong `nguon/` (video, ảnh, phần sách), sinh bằng
  `tools/tao-hoc-lieu.mjs`, đừng sửa tay. Video mạng xã hội chỉ để tham khảo, không phải nguồn chính thống.
  Trong app: mỗi tab có "Lộ trình học" với nút lọc theo nguồn; `#/hoc/<id>` là một bài học; `#/khoa/<nguồn>` và
  `#/<tab>/khoa/<nguồn>` là trọn khóa của một nguồn (cả cẩm nang hoặc trong một tab).
- `manifest.webmanifest`, `icons/`: thông tin để cài lên màn hình điện thoại.
- `content/manifest.json`: danh sách file bài (`files`), file bài mẫu (`sample_files`), giai đoạn và nhóm bài.
- `phong/`: phông Be Vietnam Pro (chữ) và Inter (chữ số) lưu trong repo để chạy offline. Cả hai dùng giấy phép
  SIL Open Font License 1.1, cho phép kèm theo phần mềm; giấy phép ở `phong/OFL-BeVietnamPro.txt` và `phong/OFL-Inter.txt`.
