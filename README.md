# Embyss

Trò chơi sinh tồn chạy trên trình duyệt, song ngữ Việt/Anh. Không cần cài đặt, không cần tài khoản.

*A bilingual (Vietnamese/English) browser survival game. No install, no account.*

**Chơi ngay / Play:** https://phuctd204.github.io/Embyss/

## Game là gì

Mỗi ván rút ngẫu nhiên một hoàn cảnh: **8 địa điểm** (hoang đảo, sa mạc, rừng nhiệt đới, núi tuyết, thành phố hoang, đầm lầy, hẻm núi, hang động) kết hợp **5 câu chuyện khởi đầu** mỗi nơi, tổng cộng 40 hoàn cảnh. Bạn không chọn nơi, không chọn hoàn cảnh.

- **Hai buổi mỗi ngày.** Buổi ngày 5 đến 17 giờ, buổi đêm 17 đến 5 giờ. Mỗi buổi bạn xếp một loạt việc cho từng người sống sót cho đủ 12 giờ, rồi xác nhận để nhật ký chạy từng dòng. Sự kiện có lựa chọn sẽ dừng lại chờ bạn.
- **Quản lý nguồn lực.** Mỗi người cần 1 nước và 1 thức ăn mỗi ngày. Tìm nước, tìm thức ăn, thu vật liệu, thám hiểm, nghỉ ngơi, ngủ, chế tạo, xây doanh trại, phát tín hiệu.
- **Doanh trại.** Chỗ trú (quyết định số người nhận được), lửa trại, máng hứng mưa, vườn, bẫy, hàng rào, tháp quan sát, xưởng, giếng đá, lò xông khói, cột mốc đá.
- **Nhóm sống sót.** Bắt đầu một mình, nhận thêm người qua sự kiện khi chỗ trú còn chỗ (tối đa 4 người). Cấp chỗ trú cao mở khóa thêm công trình và mở rộng kho thực phẩm, nguyên liệu. Mỗi người có máu, thể lực, tinh thần riêng và bạn giao việc cụ thể cho từng người.
- **Nội dung.** 294 sự kiện (ngẫu nhiên, chuỗi nhiều ngày, riêng cho Endless), 87 vật phẩm, 46 công thức chế tạo (xưởng có công thức ở cả 3 cấp), kỹ năng học từ sách, tin tức và bản đồ rút ngắn thời gian chờ cứu hộ.
- **Hai chế độ.**
  - **Classic:** sống đến khi cứu hộ tìm thấy bạn. Cứu hộ đến khi đủ điểm tiến độ ẩn, tín hiệu, tin tức, lửa và tháp kéo nó lại gần.
  - **Endless:** không có cứu hộ. Dựng doanh trại, nuôi thêm người, phát triển đến khi nhân vật chết.
- **Lưu trên trình duyệt.** Ván đang chơi, lịch sử các ván đã kết thúc và thành tích tốt nhất đều lưu ngay trong trình duyệt của bạn.

## Chạy trên máy

Cần Node.js. Trang dùng ES module nên phải mở qua http, không mở thẳng tệp.

```
node serve.mjs            # http://127.0.0.1:5173/
node serve.mjs 5174 lan   # cho thiết bị cùng Wi-Fi truy cập
```

Trên Windows có thể bấm `start.cmd` (chạy cục bộ) hoặc `start-lan.cmd` (cho cả mạng Wi-Fi).

## Cấu trúc

```
index.html, play.html     trang chủ và trang chơi
game/engine.js            luật chơi, thuần JavaScript, không phụ thuộc DOM
game/play.js              giao diện chơi
game/data/                nội dung: hoàn cảnh, sự kiện, vật phẩm, công thức
game/data/SCHEMA.md       định dạng nội dung và cách viết sự kiện mới
game/tools/validate.js    kiểm tra toàn bộ dữ liệu
assets/                   hình, biểu tượng, CSS dùng chung
```

Kiểm tra dữ liệu sau khi sửa nội dung:

```
node game/tools/validate.js
```

Muốn đóng góp sự kiện hoặc hoàn cảnh mới, đọc `game/data/SCHEMA.md` trước.

## Giấy phép

[PolyForm Noncommercial 1.0.0](LICENSE). Bạn được xem, chạy thử, học từ mã và sửa để dùng cho mục đích **phi thương mại**. Dùng vào mục đích thương mại cần có sự cho phép của tác giả.

*Licensed under PolyForm Noncommercial 1.0.0: free to use, study and modify for noncommercial purposes; commercial use needs permission.*

## Ghi công

Biểu tượng từ [Lucide](https://lucide.dev) (giấy phép ISC, xem `icons-credits.json`). Font Anybody, Onest và JetBrains Mono từ Google Fonts.
