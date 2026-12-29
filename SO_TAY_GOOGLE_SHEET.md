# Sổ tay nhanh: Cách dùng Google Sheet (`kiem-tra.html`)

Quên thì mở file này liếc **30 giây** là nhớ ngay.

---

## 1. Trong Google Sheet có 5 tab — Bạn chỉ cần nhớ đúng 2 tab

| Tab | Dùng để làm gì? | Bạn có sửa tay không? |
|---|---|---|
| **`Bang_Diem_Lop`** | **Xem điểm cả lớp.** Mỗi học viên đang học đúng **1 dòng**. | **KHÔNG sửa** (máy tự tính lại mỗi khi có người nộp bài). |
| **`Hoc_Vien`** | **Tra mật khẩu**, đổi lớp, đổi trạng thái học viên. | **CÓ thể sửa** (`Mat_Khau`, `Lop_Hien_Tai`, `Bai_Bat_Dau`, `Trang_Thai`). |
| `Lich_Su_Nop` | Nhật ký từng lần nộp bài (có dữ liệu máy đọc). | Ẩn đi cho gọn mắt. |
| `De_Hang_Ngay` | Kho các đề bạn đã đăng (có dữ liệu máy đọc). | Ẩn đi cho gọn mắt (trừ khi muốn xóa đề test). |
| `Luu_Tru_Cu` | Kho chứa học viên cũ đã nghỉ hẳn. | Ẩn đi cho gọn mắt. |

> **Mẹo gọn mắt:** Chuột phải vào tên 3 tab `Lich_Su_Nop`, `De_Hang_Ngay`, `Luu_Tru_Cu` ở thanh dưới cùng → chọn **Ẩn trang tính (Hide sheet)**. Máy vẫn lưu dữ liệu bình thường, còn mắt bạn chỉ thấy 2 tab sạch sẽ!

---

## 2. Các việc hay làm nhất (làm đúng theo từng dòng)

### 🔑 Học viên quên mật khẩu
1. Mở tab **`Hoc_Vien`**.
2. Tìm tên học viên (bấm `Ctrl + F`).
3. Đọc cột **`Mat_Khau`** cho học viên.

### 🙋 Học viên nghỉ tạm (có thể quay lại)
1. Mở tab **`Hoc_Vien`**.
2. Đổi cột **`Trang_Thai`** từ `Đang học` → `Tạm nghỉ`.
3. Vào menu trên cùng **🎓 EPS-TOPIK → 2. Làm mới Bảng điểm lớp**.
*(Kết quả: ẩn khỏi bảng điểm cho đỡ loãng, khi em quay lại chỉ cần đổi lại `Đang học` là dùng tiếp tài khoản cũ!)*

### 🚪 Học viên nghỉ hẳn / chuyển sang giáo viên khác
1. Mở tab **`Hoc_Vien`**, đổi **`Trang_Thai`** thành `Nghỉ ngang` (hoặc `Chuyển lớp`).
2. Vào menu **🎓 EPS-TOPIK → 3. Lưu trữ học viên đã nghỉ**.
*(Hệ thống tự dời cả thông tin học viên lẫn bài nộp sang `Luu_Tru_Cu` cho sạch. Nếu sau này em quay lại, cho em **đăng ký tài khoản mới** luôn.)*

### 🔁 Học viên chuyển lớp vào giữa khóa (vd từ Bài 7)
1. Mở tab **`Hoc_Vien`**.
2. Sửa `Lop_Hien_Tai` (vd: `K53`).
3. *(Tùy chọn, không bắt buộc)* Sửa `Bai_Bat_Dau` thành `7` để bạn nhìn nhớ em vào lớp từ bài nào.

### 🧹 Xóa đề TEST hoặc xóa 1 bài nộp bị nhầm
- Xóa **đề test**: Mở tab `De_Hang_Ngay` → chuột phải vào **số thứ tự hàng bên trái** → **Xóa hàng (Delete row)**. *(Đề dạy thật nên bấm **Đóng đề** trên web thay vì xóa hẳn).*
- Xóa **1 bài nộp nhầm**: Mở tab `Lich_Su_Nop` → chuột phải vào số hàng → **Xóa hàng** → chạy menu **🎓 EPS-TOPIK → 2. Làm mới Bảng điểm lớp**.

### 🆕 Bắt đầu khóa mới (sạch bóng, giữ nguyên link web cũ)
1. Vào **Tệp (File) → Tạo bản sao** để cất làm bản lưu khóa cũ.
2. Quay lại file gốc đang kết nối web: xóa hết các tab cũ → bấm menu **🎓 EPS-TOPIK → 1. Khởi tạo / Kiểm tra các tab**.
*(Link Web App URL giữ nguyên, không phải cài đặt lại gì trên website!)*

---

## 3. Ba điều TUYỆT ĐỐI nhớ
1. **Không xóa dòng 1** (dòng tiêu đề màu xanh) ở bất kỳ tab nào.
2. **Không sửa** cột `User_ID`, `Chi_Tiet_JSON`, `Noi_Dung_JSON`.
3. Khi cần xóa 1 dòng, **chuột phải vào số hàng bên trái → Xóa hàng (Delete row)** — đừng chỉ bấm phím `Delete` để lại dòng trắng ở giữa.

---

## 4. Khi nào cần cập nhật lại Apps Script?
Chỉ khi có code mới ở file [`scripts/google_apps_script.gs`](./scripts/google_apps_script.gs):
1. Vào **Tiện ích mở rộng → Apps Script** → dán đè code mới → bấm **Lưu (`Ctrl+S`)**.
2. Bấm **Triển khai (Deploy) → Quản lý bản triển khai → biểu tượng bút chì (Chỉnh sửa) → Phiên bản mới (New version) → Triển khai**.
*(Giữ nguyên Web App URL cũ, không cần dán lại vào web!)*
