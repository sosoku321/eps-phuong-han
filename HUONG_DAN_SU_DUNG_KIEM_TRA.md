# Hướng dẫn sử dụng trang Kiểm tra cuối buổi (`kiem-tra.html`)

Tài liệu này giúp bạn xem lại nhanh quy trình dùng trang [`kiem-tra.html`](./kiem-tra.html) để đăng đề mới, cho học viên làm & nộp bài trực tiếp, xem điểm live trên TV và quản lý học viên trong Google Sheets.

---

## 1. Quy trình chuẩn mỗi cuối buổi dạy (3 phút)

### Bước A — Tạo đề mới bằng AI (dạng JSON)
Nhắn cho AI (hoặc dán prompt mẫu):
> *"Dựa trên `bai_5/src/data.js` (và PDF bài 5 nếu cần phần văn hóa), tạo 1 đề trả bài mới gồm 10 câu (3 Nghe + 3 điền từ vào chỗ trống + 2 ngữ pháp + 2 đọc hiểu/văn hóa). Xuất JSON chuẩn cho `kiem-tra.html` và kèm 3 dòng kiểm duyệt cuối."*

Đọc lướt kiểm duyệt đáp án trước khi đăng.

### Bước B — Giáo viên mở đề cho lớp
1. Mở [`kiem-tra.html`](./kiem-tra.html) → chọn tab **👨‍🏫 Góc nhìn Giáo viên**.
2. Nhập mã `TEACHER_PIN` (mặc định là `eps2026`, hoặc mã bạn đã đổi trong Apps Script).
3. Ở khung **1. Đăng đề mới từ JSON**:
   - Điền **Mã đề** (viết liền không trùng, vd: `B05_2812`).
   - Điền **Tiêu đề hiển thị** (vd: `Trả bài Bài 5 - 28/12`).
   - Dán JSON đề thi vào ô lớn.
   - Bấm **🔍 Kiểm tra lỗi JSON** → thấy báo `✅ JSON hợp lệ` thì bấm **🚀 Mở đề cho lớp ngay**.

### Bước C — Học viên làm bài & nộp bài
1. Học viên mở `kiem-tra.html` (hoặc quét mã QR dẫn tới trang này).
2. Lần đầu vào: chọn **Đăng ký mới** (`Họ tên | Khóa/Lớp | Tên đăng nhập không dấu | Mật khẩu đơn giản`). Các lần sau điện thoại tự nhớ đăng nhập.
   - Nếu đổi điện thoại mới hoặc mở trên máy tính khác, chỉ cần **Đăng nhập** lại bằng tài khoản cũ.
3. Thấy đề đang mở → bấm **Làm bài ngay →** → chọn đáp án → bấm **Nộp bài**.
   - Đáp án được lưu nháp tự động trên máy nên lỡ tải lại trang (F5) không bị mất.
   - Nếu rớt mạng lúc nộp bài, máy sẽ giữ bài lại và hiện nút **🔄 Gửi lại khi có mạng**.
4. Sau khi nộp, học viên thấy ngay điểm + đáp án đúng + giải thích tiếng Việt.

### Bước D — Giáo viên xem điểm & sửa bài trực tiếp trên TV
1. Ở tab **Góc nhìn Giáo viên**, mục **2. Danh sách đề đã tạo** → bấm **📊 Xem điểm & Sửa bài** ở đề vừa làm.
2. Bấm **🔄 Cập nhật kết quả** khi cần lấy thêm bài nộp mới nhất.
3. Xem mục **Câu sai nhiều nhất** (câu nào cả lớp sai nhiều nhất nằm trên cùng) → **bấm thẳng vào dòng câu đó** để chiếu to lên TV → nhấn phím **`Space`** để mở đáp án, lời thoại và giải thích tại chỗ.
4. Khi hết giờ kiểm tra, bấm **Đóng đề** để học viên không nộp thêm nữa.

---

## 2. Cách Test thử trang ngay trong 1 phút

Bạn có thể copy đoạn JSON mẫu 3 câu dưới đây để kiểm tra từ đầu đến cuối:

```json
{
  "title": "Đề Test thử (3 câu)",
  "questions": [
    {
      "id": 1,
      "type": "listening",
      "skill": "Nghe từ vựng",
      "transcript": "여권",
      "translation": "Hộ chiếu",
      "prompt": "다음을 듣고 알맞은 것을 고르십시오.",
      "options": ["① 열쇠", "② 여권", "③ 연필", "④ 거울"],
      "correctIndex": 1,
      "explanation": "Lời thoại đọc là 여권 (hộ chiếu).",
      "newWords": []
    },
    {
      "id": 2,
      "type": "reading",
      "skill": "Điền từ vào chỗ trống",
      "passage": "이것은 제 (   )입니다.",
      "prompt": "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      "options": ["① 가방", "② 가다", "③ 먹다", "④ 크다"],
      "correctIndex": 0,
      "explanation": "Sau 제 (của tôi) và trước 입니다 cần một danh từ chỉ đồ vật → 가방 (cặp sách).",
      "newWords": []
    },
    {
      "id": 3,
      "type": "reading",
      "skill": "Ngữ pháp",
      "passage": "이것은 휴지(   ).",
      "prompt": "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      "options": ["① 이 아니에요", "② 가 아니에요"],
      "correctIndex": 1,
      "explanation": "휴지 không có 받침 nên dùng 가 아니에요.",
      "newWords": []
    }
  ]
}
```

### Checklist kiểm tra nhanh
1. **Giáo viên:** Dán JSON trên với Mã đề `TEST_01` → bấm **Kiểm tra lỗi JSON** → bấm **Mở đề cho lớp ngay**.
2. **Học viên (có thể mở tab ẩn danh hoặc điện thoại):** Vào **Góc nhìn Học viên** → **Đăng ký mới** 1 tài khoản thử (vd: `test01` / `1234`) → thấy đề `TEST_01` → làm bài (cố tình chọn sai 1 câu để xem thống kê) → bấm **Nộp bài**.
3. **Xem trên Google Sheets:** Mở file Google Sheets kiểm tra:
   - Tab `Hoc_Vien` có dòng `test01`.
   - Tab `Lich_Su_Nop` có 1 dòng nộp bài.
   - Tab `Bang_Diem_Lop` có 1 dòng tổng hợp của `test01`.
4. **Sửa bài trên TV:** Quay lại **Góc nhìn Giáo viên** → bấm **Xem điểm & Sửa bài** ở đề `TEST_01` → bấm vào câu bị sai → nhấn `Space` xem đáp án.
5. **Dọn dữ liệu test:** Sau khi test xong, bấm **Đóng đề** `TEST_01`. Trong Google Sheets đổi `Trang_Thai` của `test01` thành `Đã test` rồi chạy menu **🎓 EPS-TOPIK → 3. Lưu trữ học viên đã nghỉ** (hoặc xóa tay dòng test).

---

## 3. Quản lý học viên trên Google Sheets

| Tình huống | Cách xử lý |
|---|---|
| Học viên quên mật khẩu | Mở tab `Hoc_Vien`, tìm tên học viên, xem cột `Mat_Khau`. |
| Học viên mới chuyển lớp vào từ Bài 7 | Sửa cột `Lop_Hien_Tai` và đổi `Bai_Bat_Dau` thành `7` ở tab `Hoc_Vien`. |
| Học viên nghỉ ngang / chuyển sang giáo viên khác | Đổi cột `Trang_Thai` thành `Nghỉ ngang` hoặc `Chuyển lớp` → vào menu **🎓 EPS-TOPIK → 2. Làm mới Bảng điểm lớp** để ẩn khỏi bảng điểm chính. |
| Muốn dọn gọn hẳn dữ liệu cũ | Vào menu **🎓 EPS-TOPIK → 3. Lưu trữ học viên đã nghỉ** để chuyển sang tab `Luu_Tru_Cu`. |
| Đổi đường link Web App URL mới | Nếu sau này bạn **Triển khai lại (New deployment)** URL mới, nhớ dán lại vào **⚙️ Cài đặt kết nối** hoặc cập nhật `DEFAULT_API_URL` trong `kiem-tra.html`. |

---

## 4. Xử lý nhanh các lỗi thường gặp
- **Báo "Chưa kết nối Google Sheets":** Bấm **⚙️ Cài đặt kết nối** → dán lại URL kết thúc bằng `/exec` → bấm **Kiểm tra kết nối**.
- **Học viên không nghe được câu Nghe trên điện thoại cũ:** Câu Nghe do AI tạo dùng giọng đọc `ko-KR` của trình duyệt; một số máy Android giá rẻ chưa cài sẵn gói giọng tiếng Hàn. Lúc trả bài cuối buổi, bạn có thể bật tiếng trên **máy tính / TV lớp học** cho cả lớp cùng nghe.
- **Sửa code Apps Script xong nhưng không thấy thay đổi:** Trong Apps Script, nhớ chọn **Triển khai (Deploy) → Quản lý bản triển khai (Manage deployments) → Chỉnh sửa (Edit) → Phiên bản mới (New version) → Triển khai**.
