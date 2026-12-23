# Sân tập Anh Trung

Web học tiếng Anh (nghe, nói) và tiếng Trung từ số 0, qua 10 chủ đề: tài chính, làm đẹp, cầu lông, du lịch, ẩm thực, phim và nhạc, tâm lý, công nghệ và AI, vụ án bí ẩn, văn hoá và lịch sử.

- `index.html`, `style.css`: khung trang và giao diện
- `data.js`: toàn bộ nội dung bài học, case và danh sách sách. Thêm bài mới ở đây.
- `daily.js`: bài trên X và mẩu chuyện đọc mỗi ngày
- `news.js`: case mới từ tin tức, thêm hằng tuần, mới nhất ở trên cùng
- `tools/check.js`: chạy `node tools/check.js` trước khi đẩy code, để kiểm tra nội dung và đổi phiên bản file
- `sw.js`, `manifest.json`, `icon.png`: thông báo khi web đang mở và cài web như app
- `app.js`: phần chạy của app

Không cần cài đặt hay build. Chạy thử trên máy: `python3 -m http.server`, rồi mở http://localhost:8000.

Bản web dùng giọng đọc và nhận giọng nói có sẵn của trình duyệt, nên mở bằng Chrome là tốt nhất. Tiến độ học lưu trong trình duyệt đang dùng.

Hội thoại và bài case được viết riêng cho app. Nguồn số liệu ghi ở cuối mỗi case.
