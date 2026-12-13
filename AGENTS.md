# AGENTS.md — Hướng Dẫn Chuẩn Cho AI Khi Xây Dựng & Bảo Trì Dự Án EPS-TOPIK (60 Bài)

Tài liệu này giúp AI nắm nhanh kiến trúc thư mục, quy tắc sư phạm và chuẩn kỹ thuật của dự án `eps-phuong-han` (deploy GitHub Pages `sosoku321/eps-phuong-han`) khi mở rộng lên 60 bài học.

---

## 1. Cấu trúc thư mục chuẩn

```text
eps-phuong-han/
├── AGENTS.md                 # File hướng dẫn này (đọc trước khi làm bài mới)
├── index.html                # Trang chủ liệt kê tất cả các bài (có tìm kiếm & lọc)
├── prompt-tu-hoc.html        # Tài liệu Prompt tự học Văn hóa
└── bai_<N>/                  # Mỗi bài học (bai_1, bai_2, ..., bai_60)
    ├── index.html            # Khung HTML gọn nhẹ, KHÔNG dùng type="module"
    ├── docs/                 # Tài liệu gốc của bài (.docx / .pdf) — ĐỌC KỸ TRƯỚC KHI CODE
    ├── src/
    │   ├── styles.css        # CSS tự chứa, không phụ thuộc CDN ngoài
    │   ├── data.js           # Biến `const LESSON_DATA = {...}` cho 6 Tab
    │   └── app.js            # Logic UI, 1 Audio duy nhất, QR thuần JS, MQTT + fallback offline
    ├── scripts/
    │   └── generate_assets.py # Sinh toàn bộ MP3 (edge-tts) + PDF đáp án (fpdf2)
    └── assets/
        ├── audio/            # q01..qXX.mp3, v01..vXX.mp3, g01..gXX.mp3
        └── pdf/
            └── Dap_an_Bai_<N>_EPS.pdf
```

---

## 2. Quy trình bắt buộc khi tạo một Bài mới (`bai_<N>`)

1. **Đọc tài liệu gốc trước:** Kiểm tra `bai_<N>/docs/` (`.docx` / `.pdf`) để đối chiếu từ vựng, ngữ pháp, hội thoại, bài tập đọc hiểu.
2. **Hỏi xác nhận nếu có điểm chưa rõ:** Nếu phát hiện điểm mơ hồ (câu hỏi tranh ảnh, cách chia nhóm thẻ, nội dung chưa khớp giữa prompt và `docs/`), **dừng lại hỏi người dùng xác nhận** trước khi viết code.
3. **Kế thừa giao diện & kiến trúc:** Tham khảo trực tiếp `bai_2/` (chuẩn mới nhất) để giữ đồng bộ giao diện, CSS, QR, MQTT, phím tắt TV.
4. **Sinh tài nguyên & kiểm tra:** Chạy `python bai_<N>/scripts/generate_assets.py`, kiểm tra cú pháp JS bằng `node --check`, và cập nhật thẻ bài học mới vào `index.html` ở thư mục gốc.

---

## 3. Quy tắc sư phạm & Trải nghiệm người học (Bắt buộc)

Đối tượng học viên chủ yếu là **người lao động đa độ tuổi** (học trên TV lớp học & điện thoại cá nhân):

- **Tab 1 (Luyện nghe):** Trắc nghiệm 4 đáp án + Audio phát âm từng câu + giải thích tiếng Việt ngắn gọn.
- **Tab 2 (Flashcard Từ vựng):**
  - **Mỗi thẻ chỉ chứa 1 từ duy nhất** (`1 từ / 1 thẻ`) để học viên dễ nhớ và phân biệt (trừ trường hợp 2 từ đồng nghĩa hoàn toàn cho cùng 1 nghĩa như `휴대폰 / 휴대전화`).
  - **KHÔNG hiển thị phiên âm `[...]`** trên thẻ flashcard, bảng tổng hợp Tab 6 hay file PDF (tránh rối thông tin cho người lao động).
  - Phân nhóm màu rõ ràng (`blue`, `green`, `orange`) bằng bộ lọc phía trên.
- **Tab 3 (Flashcard Phản xạ Ngữ pháp):**
  - Mặt trước là gợi ý tiếng Việt hoặc câu chưa chia/chưa rút gọn.
  - **KHÔNG ghi chú thích gợi ý đáp án** kiểu `(có 받침)` hay `(không có 받침)` ở mặt trước để học viên tự suy nghĩ.
  - Mặt sau là câu tiếng Hàn hoàn chỉnh + giải thích ngắn + nút nghe audio.
- **Tab 4 (Bẫy Ngữ pháp / Tiểu từ):**
  - Thiết kế 2 nút chọn lớn (cao >= 56px trên mobile), chấm điểm ngay và nhắc lỗi sai phổ biến.
- **Tab 5 (Thi thử Đọc hiểu EPS-TOPIK chuẩn CBT):**
  - Các câu hỏi có tranh minh họa phải **vẽ hình SVG trực tiếp** (`renderReadingSvg`) và dùng 4 đáp án tiếng Hàn giống đề thi thật — tuyệt đối không phụ thuộc ảnh ngoài.
  - Đoạn văn dài có nút bật/tắt xem từ vựng mới và dịch nghĩa tiếng Việt.
- **Tab 6 (Tổng hợp Đáp án & PDF):**
  - Hiển thị đầy đủ 5 phần khớp 100% dữ liệu các Tab trước để chiếu TV cuối buổi, kèm nút tải `Dap_an_Bai_<N>_EPS.pdf`.
- **Nguyên tắc tối giản:** KHÔNG nhạc nền, KHÔNG hiệu ứng âm thanh trò chơi ồn ào, KHÔNG đồng hồ đếm ngược, KHÔNG đăng nhập, KHÔNG bắt gõ bàn phím tiếng Hàn.

---

## 4. Chuẩn kỹ thuật & Offline-first

- **Chạy Offline 100% (`file://`):**
  - Không dùng ES Module (`type="module"`), không dùng CDN ngoài cho CSS/JS/QR/MQTT/Fonts.
  - Load tuần tự `<script src="./src/data.js"></script>` rồi `<script src="./src/app.js"></script>`.
- **Font chữ:** Tiếng Việt `Arial, "Helvetica Neue", sans-serif`; Tiếng Hàn `"Malgun Gothic", "Apple SD Gothic Neo", sans-serif`.
- **Tách biệt `localStorage` / `sessionStorage` / `MQTT` theo từng bài:**
  - Dùng prefix `bai<N>_` cho mọi key (`bai2_room_id`, `bai2_font_size`, `bai2_online_url`, `bai2_student_device`).
  - Topic MQTT: `eps-phuong-han/bai<N>/<roomId>/presence` và `/call` qua `wss://broker.emqx.io:8084/mqtt` (fallback offline theo Dãy 1–4 / Bàn 1–6).
- **Audio:** Dùng **1 đối tượng `Audio` toàn cục duy nhất** (`globalAudio`), luôn `pause()` + `currentTime = 0` trước khi phát file mới hoặc khi chuyển Tab.
- **Chế độ TV vs Học viên (`?mode=student`):**
  - TV Giáo viên hỗ trợ phím tắt `Space` (Phát audio / Lật đáp án) và `ArrowLeft` / `ArrowRight` (Chuyển câu/thẻ).
  - Điện thoại học viên làm bài độc lập ở Tab 1, 4, 5, xem điểm tạm cuối bài và có nút **"Chỉ làm lại các câu sai"**.
- **Script `generate_assets.py`:**
  - Dùng `edge-tts` (`rate="-10%"`, câu lẻ giọng nữ `ko-KR-SunHiNeural`, câu chẵn giọng nam `ko-KR-InJoonNeural`), chuẩn hóa đệm khoảng lặng bằng `imageio_ffmpeg`.
  - Xuất PDF bằng `fpdf2` nhúng font Windows `arial.ttf` / `arialbd.ttf` và `malgun.ttf` / `malgunbd.ttf` (`set_fallback_fonts(["MalgunKR"])`).
