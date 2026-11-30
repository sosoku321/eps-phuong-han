# Bài 5: 날짜와 요일 (Ngày và Thứ) — EPS-TOPIK Quyển 1

Ứng dụng web tĩnh tương tác phục vụ giảng dạy trên TV (Chế độ Giáo viên) và làm bài trực tiếp trên điện thoại học viên qua mã QR.

## 1. Cấu trúc thư mục

```text
bai_5/
├── index.html                  # Khung HTML chính
├── README.md                   # Hướng dẫn sử dụng & deploy
├── docs/                       # Tài liệu giáo án (.docx)
├── src/
│   ├── styles.css              # CSS thuần, chạy offline 100%
│   ├── data.js                 # Dữ liệu 5 Tab của Bài 5
│   └── app.js                  # Logic UI, Audio, QR code & MQTT Quay số
├── scripts/
│   └── generate_assets.py      # Script sinh MP3 (edge-tts) & PDF (fpdf2)
└── assets/
    ├── audio/                  # 12 file q01..q12.mp3 + 15 file v01..v15.mp3
    └── pdf/
        └── Dap_an_Bai_5_EPS.pdf
```

## 2. Tạo lại Audio & PDF bằng Python (khi cần chỉnh sửa dữ liệu)

Cài đặt thư viện cần thiết:
```bash
pip install edge-tts fpdf2
```

Chạy script sinh toàn bộ file MP3 và PDF:
```bash
python scripts/generate_assets.py
```

## 3. Đưa lên GitHub Pages để học viên quét mã QR

1. Đẩy toàn bộ thư mục `bai_5/` (bao gồm `index.html`, `src/`, `assets/`) lên một repository GitHub (ví dụ `eps-bai5`).
2. Vào **Settings -> Pages -> Source: Deploy from a branch (`main` / `root`)**.
3. Mở link GitHub Pages trên máy tính chiếu lên TV, bấm nút **📱 Mã QR Lớp** để học viên quét trực tiếp vào chế độ Điện thoại (`?mode=student`).
4. Nếu mở trực tiếp file `index.html` từ ổ cứng (`file://`), bấm **📱 Mã QR Lớp** và dán link GitHub Pages vào ô cấu hình để lưu lại.
