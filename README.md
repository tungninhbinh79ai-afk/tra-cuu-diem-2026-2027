# Cổng Tra cứu Điểm thi – Trường THPT Nguyễn Du (Ninh Bình)

Ứng dụng web tra cứu điểm thi định kỳ theo từng kỳ thi trong năm học, tối ưu cho điện thoại di động và máy tính bảng, sẵn sàng triển khai miễn phí trên **GitHub + Vercel**.

## 1. Cấu trúc thư mục
- `index.html`: Toàn bộ giao diện tra cứu học sinh và trang quản trị (đã nhúng sẵn logo trường).
- `data/exams.json`: Dữ liệu điểm các kỳ thi trong năm học (mặc định đã có sẵn dữ liệu **THI GIỮA HKII NĂM HỌC 2025-2026** của 26 lớp, 1.033 học sinh).
- `vercel.json`: Cấu hình không lưu cache cho `data/exams.json` để học sinh nhận điểm mới ngay sau khi cập nhật.

## 2. Cách triển khai lên GitHub + Vercel (5 phút)
1. Tạo 1 repository mới trên GitHub (ví dụ: `tra-cuu-diem-thpt-nguyen-du`).
2. Tải toàn bộ các tệp trong thư mục này (`index.html`, `vercel.json`, `README.md`, và thư mục `data/exams.json`) lên repository đó.
3. Đăng nhập [Vercel](https://vercel.com) bằng tài khoản GitHub → chọn **Add New Project** → chọn repository vừa tạo → bấm **Deploy** (không cần cấu hình lệnh build).
4. Sau khoảng 15 giây, Vercel sẽ cấp đường dẫn `.vercel.app` để gửi cho học sinh và phụ huynh tra cứu trên điện thoại.

## 3. Tài khoản Quản trị viên (Admin)
- **Tài khoản:** `tungninhbinh79ai@gmail.com` (hoặc `admin`)
- **Mật khẩu mặc định:** `NguyenDu@2026`
- *Đổi mật khẩu cố định cho mọi thiết bị:* Mở tệp `index.html`, tìm dòng `const DEFAULT_ADMIN_PASS = 'NguyenDu@2026';` và thay bằng mật khẩu mới của thầy/cô trước khi đẩy lên GitHub.

## 4. Quy trình cập nhật kỳ thi mới (03 file Excel)
1. Truy cập trang web trên Vercel → bấm **Quản trị** và đăng nhập bằng tài khoản Admin.
2. Ở tab **Tải 03 file Excel**, chọn 3 file kết quả thi của Khối 10, Khối 11, Khối 12 (hệ thống tự bỏ qua sheet `Temp`, tự đọc tên kỳ thi ở dòng 04).
3. Bấm **Lưu & Công bố kỳ thi gần nhất** để kiểm tra ngay kết quả trên máy.
4. Sang tab **Vercel & Bảo mật** → bấm **Tải tệp exams.json cho GitHub/Vercel**.
5. Vào GitHub → mở thư mục `data/` → tải tệp `exams.json` vừa tải về để ghi đè lên `data/exams.json` cũ → bấm **Commit changes**. Vercel sẽ tự động cập nhật trong ~15 giây cho toàn bộ học sinh toàn trường.
