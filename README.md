# Cổng Tra cứu Điểm thi – Trường THPT Nguyễn Du (Ninh Bình)

Ứng dụng web tra cứu điểm thi định kỳ theo từng kỳ thi trong năm học, tối ưu cho điện thoại di động và máy tính bảng, **đồng bộ đa thiết bị** trên mọi trình duyệt và triển khai miễn phí trên **GitHub + Vercel**.

## 1. Cấu trúc thư mục
- `index.html`: Toàn bộ giao diện tra cứu học sinh và trang quản trị (đã tích hợp logo trường, bộ đọc Excel tự động và đồng bộ đám mây).
- `Google_Apps_Script_Code.gs`: Mã Backend miễn phí lưu tệp JSON trên Google Drive của thầy/cô để **mọi thiết bị, mọi trình duyệt đều thấy kỳ thi mới ngay sau khi Admin tải lên**.
- `data/exams.json`: Dữ liệu điểm dự phòng trên Vercel.
- `vercel.json`: Cấu hình tắt cache cho `data/exams.json`.

## 2. Kích hoạt đồng bộ mọi thiết bị (chỉ làm 1 lần – 2 phút)
1. Mở https://script.google.com → chọn **Dự án mới**.
2. Dán toàn bộ nội dung tệp `Google_Apps_Script_Code.gs` vào `Code.gs` → Lưu.
3. Bấm **Triển khai (Deploy)** → **Tùy chọn triển khai mới** → chọn **Ứng dụng web (Web app)**:
   - Thực thi dưới dạng: **Tôi (Me)**
   - Ai có quyền truy cập: **Bất kỳ ai (Anyone)**
4. Sao chép đường dẫn kết thúc bằng `/exec`.
5. Mở `index.html`, tìm dòng:
   ```js
   const DEFAULT_CLOUD_API_URL = '';
   ```
   và dán URL `/exec` vào giữa hai dấu nháy đơn rồi đẩy lên GitHub/Vercel.
6. Từ lúc này, mỗi khi Admin đăng nhập và tải 03 file Excel của kỳ thi mới → bấm **Lưu & Công bố kỳ thi gần nhất**, **tất cả điện thoại, máy tính bảng và trình duyệt khác** đều tự động tra cứu được kỳ thi mới ngay lập tức!

> **Tùy chọn khác:** Trong tab **Quản trị → Vercel & Bảo mật**, app cũng hỗ trợ **Cách 2: Ghi thẳng lên GitHub API** (tự cập nhật `data/exams.json` để Vercel auto-deploy trong ~15 giây) và **Cách 3: Tải thủ công `exams.json`**.

## 3. Tài khoản Quản trị mặc định
- Tài khoản: `tungninhbinh79ai@gmail.com` (hoặc `admin`)
- Mật khẩu: `NguyenDu@2026` (đổi cố định tại dòng `DEFAULT_ADMIN_PASS` trong `index.html`).
