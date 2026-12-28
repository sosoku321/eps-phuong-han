# Hướng dẫn cài đặt Google Sheets làm Database miễn phí (~2 phút)

Hệ thống này giúp bạn:
- Cho học viên tự **Đăng ký / Đăng nhập** (dùng được trên cả điện thoại mới hoặc máy tính khác).
- Quản lý **~100 học viên** sạch sẽ (tự lọc riêng học viên đang học ở tab `Bang_Diem_Lop`, có nút lưu trữ học viên đã nghỉ sang `Luu_Tru_Cu`).
- Dán **đề mới do AI tạo** lên trang [`kiem-tra.html`](./kiem-tra.html) → học viên làm & nộp bài ngay trong buổi → bạn xem điểm & thống kê **câu sai nhiều nhất** ngay trên TV để sửa bài.

---

## Bước 1: Tạo file Google Sheets mới
1. Mở [Google Sheets](https://sheets.google.com) bằng tài khoản Google của bạn (tài khoản **chỉ mình bạn giữ**, không share công khai).
2. Bấm **Tạo bảng tính trống** và đặt tên ví dụ: `EPS_PhuongHan_Database`.

## Bước 2: Dán code Apps Script
1. Trên menu Google Sheets, chọn **Tiện ích mở rộng (Extensions)** → **Apps Script**.
2. Xóa toàn bộ code mặc định trong cửa sổ mới mở.
3. Mở file [`scripts/google_apps_script.gs`](./scripts/google_apps_script.gs), copy toàn bộ nội dung dán vào.
4. *(Nên làm)* Tìm dòng:
   ```js
   const TEACHER_PIN = "eps2026";
   ```
   và đổi thành mã PIN riêng của bạn.
5. Bấm **Lưu (Ctrl+S)**.

## Bước 3: Chạy khởi tạo 5 tab tự động
1. Ở thanh công cụ phía trên, chọn hàm **`setupSheets`** trong ô dropdown cạnh nút Gỡ lỗi.
2. Bấm **Chạy (Run)**.
3. Google sẽ hỏi cấp quyền lần đầu: bấm **Xem lại quyền** → chọn tài khoản của bạn → **Nâng cao (Advanced)** → **Đi tới dự án (không an toàn)** → **Cho phép (Allow)**.
4. Quay lại Google Sheets kiểm tra: bạn sẽ thấy 5 tab đã được tạo sẵn:
   - `Hoc_Vien` (xem lại mật khẩu khi học viên quên, đổi `Trang_Thai` hoặc `Bai_Bat_Dau`)
   - `Lich_Su_Nop` (dữ liệu gốc mọi lần nộp bài)
   - `De_Hang_Ngay` (kho đề AI bạn mở cho lớp)
   - `Bang_Diem_Lop` (mỗi học viên đang học **đúng 1 dòng duy nhất**)
   - `Luu_Tru_Cu` (chứa dữ liệu học viên đã nghỉ sau khi bấm dọn)

## Bước 4: Xuất bản lấy đường link Web App URL
1. Trong Apps Script, bấm **Triển khai (Deploy)** → **Tùy chọn triển khai mới (New deployment)**.
2. Bấm biểu tượng bánh răng cạnh "Chọn loại" → chọn **Ứng dụng web (Web app)**.
3. Chọn đúng 2 mục:
   - **Thực thi dưới dạng (Execute as):** `Tôi (Me)`
   - **Ai có quyền truy cập (Who has access):** `Bất kỳ ai (Anyone)`
4. Bấm **Triển khai (Deploy)** → copy đường link **Web App URL** (có dạng `https://script.google.com/macros/s/.../exec`).

## Bước 5: Dán link vào website
1. Mở trang [`kiem-tra.html`](./kiem-tra.html).
2. Bấm nút **⚙️ Cài đặt kết nối** → dán đường link Web App URL vừa copy → bấm **Lưu**.
3. *(Tùy chọn)* Để học viên mở là có sẵn kết nối mà không cần dán link: mở `kiem-tra.html`, tìm dòng `const DEFAULT_API_URL = "";` và điền link đó vào giữa hai dấu ngoặc kép rồi push lên GitHub Pages.

---

## Mẹo quản lý học viên thực tế
- **Học viên quên mật khẩu:** Mở tab `Hoc_Vien`, tìm tên học viên là thấy ngay `Mat_Khau` ở cột C.
- **Học viên chuyển vào lớp từ Bài 7:** Sửa cột `Bai_Bat_Dau` thành `7` và `Lop_Hien_Tai` ở tab `Hoc_Vien`.
- **Học viên nghỉ ngang / chuyển sang giáo viên khác:** Đổi cột `Trang_Thai` từ `Đang học` sang `Nghỉ ngang` (hoặc `Chuyển lớp`). Vào menu **🎓 EPS-TOPIK → 2. Làm mới Bảng điểm lớp** để ẩn em đó khỏi bảng điểm hiện tại. Khi muốn dọn sạch, bấm **3. Lưu trữ học viên đã nghỉ**.
- **Nhắc nhở an toàn:** Vì `Mat_Khau` lưu dạng dễ tra cứu trong Google Sheets, hãy nhắc học viên **không dùng lại mật khẩu ngân hàng / Zalo / Facebook**.
