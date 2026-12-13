import asyncio
import subprocess
from pathlib import Path
import edge_tts
import imageio_ffmpeg
from fpdf import FPDF

BASE_DIR = Path(__file__).resolve().parent.parent
AUDIO_DIR = BASE_DIR / "assets" / "audio"
PDF_DIR = BASE_DIR / "assets" / "pdf"

VOICE_FEMALE = "ko-KR-SunHiNeural"
VOICE_MALE = "ko-KR-InJoonNeural"
RATE = "-10%"

# Tab 1: 12 câu luyện nghe & phân biệt từ vựng hành động & đồ vật (q01..q12)
LISTENING_ITEMS = [
    ("q01", "자다", "Ngủ", "자다 (ngủ) bắt đầu bằng phụ âm ㅈ, khác với 사다 (mua) và 가다 (đi)."),
    ("q02", "쉬다", "Nghỉ ngơi", "쉬다 (nghỉ ngơi) có nguyên âm đôi 위 và không có 받침, khác với 씻다 (rửa)."),
    ("q03", "읽다", "Đọc", "읽다 (đọc) đọc là ik-tta (âm cuối căng), khác với 일하다 (làm việc)."),
    ("q04", "일하다", "Làm việc", "일하다 (làm việc) đọc nối âm ㄹ sang thành i-ra-da."),
    ("q05", "사과", "Quả táo", "사과 (quả táo) mở đầu bằng 사, khác với 과자 (bánh quy/snack)."),
    ("q06", "과자", "Bánh quy / Snack", "과자 (bánh quy/snack) mở đầu bằng nguyên âm đôi 과, khác với 사과 (quả táo)."),
    ("q07", "우유", "Sữa", "우유 (sữa) gồm hai nguyên âm tròn môi 우 và 유."),
    ("q08", "영화", "Phim", "영화 (phim) có 받침 ㅇ ở âm tiết đầu 영."),
    ("q09", "요리하다", "Nấu ăn", "요리하다 (nấu ăn) mở đầu bằng 요, khác với 운동하다 (tập thể dục)."),
    ("q10", "운동하다", "Tập thể dục", "운동하다 (tập thể dục) có 받침 ㄴ ở âm tiết đầu 운."),
    ("q11", "신문", "Tờ báo", "신문 (tờ báo) gồm hai âm tiết, kết thúc bằng 받침 ㄴ."),
    ("q12", "주스", "Nước ép", "주스 (nước ép) gồm hai âm tiết 주 và 스."),
]

# Tab 2: 41 thẻ từ vựng Động từ, Danh từ & EPS bổ sung (v01..v41, 1 từ / 1 thẻ)
VOCAB_ITEMS = [
    ("v01", "일하다", "làm việc", "Động từ sinh hoạt"),
    ("v02", "공부하다", "học tập", "Động từ sinh hoạt"),
    ("v03", "운동하다", "tập thể dục", "Động từ sinh hoạt"),
    ("v04", "전화하다", "gọi điện thoại", "Động từ sinh hoạt"),
    ("v05", "요리하다", "nấu ăn", "Động từ sinh hoạt"),
    ("v06", "쇼핑하다", "mua sắm", "Động từ sinh hoạt"),
    ("v07", "쉬다", "nghỉ ngơi", "Động từ sinh hoạt"),
    ("v08", "자다", "ngủ", "Động từ sinh hoạt"),
    ("v09", "가다", "đi", "Động từ sinh hoạt"),
    ("v10", "오다", "đến", "Động từ sinh hoạt"),
    ("v11", "먹다", "ăn", "Động từ sinh hoạt"),
    ("v12", "마시다", "uống", "Động từ sinh hoạt"),
    ("v13", "보다", "xem", "Động từ sinh hoạt"),
    ("v14", "읽다", "đọc", "Động từ sinh hoạt"),
    ("v15", "밥", "cơm", "Danh từ đi kèm"),
    ("v16", "빵", "bánh mì", "Danh từ đi kèm"),
    ("v17", "사과", "quả táo", "Danh từ đi kèm"),
    ("v18", "과자", "bánh quy / snack", "Danh từ đi kèm"),
    ("v19", "물", "nước", "Danh từ đi kèm"),
    ("v20", "주스", "nước ép", "Danh từ đi kèm"),
    ("v21", "우유", "sữa", "Danh từ đi kèm"),
    ("v22", "커피", "cà phê", "Danh từ đi kèm"),
    ("v23", "텔레비전", "ti-vi", "Danh từ đi kèm"),
    ("v24", "영화", "phim", "Danh từ đi kèm"),
    ("v25", "책", "sách", "Danh từ đi kèm"),
    ("v26", "신문", "báo", "Danh từ đi kèm"),
    ("v27", "지금", "bây giờ", "Danh từ đi kèm"),
    ("v28", "오늘", "hôm nay", "Danh từ đi kèm"),
    ("v29", "뭐", "cái gì", "Danh từ đi kèm"),
    ("v30", "좌식 문화", "văn hóa ngồi bệt trên sàn", "Từ vựng EPS bổ sung"),
    ("v31", "온돌", "hệ thống sưởi dưới sàn nhà Hàn Quốc", "Từ vựng EPS bổ sung"),
    ("v32", "바닥", "sàn nhà, mặt sàn", "Từ vựng EPS bổ sung"),
    ("v33", "신발을 벗다", "cởi giày dép", "Từ vựng EPS bổ sung"),
    ("v34", "신발을 신다", "mang / đi giày dép", "Từ vựng EPS bổ sung"),
    ("v35", "식사하다", "dùng bữa, ăn cơm", "Từ vựng EPS bổ sung"),
    ("v36", "휴식을 취하다", "nghỉ ngơi", "Từ vựng EPS bổ sung"),
    ("v37", "한 병", "một chai", "Từ vựng EPS bổ sung"),
    ("v38", "한 잔", "một ly / cốc", "Từ vựng EPS bổ sung"),
    ("v39", "음악을 듣다", "nghe nhạc", "Từ vựng EPS bổ sung"),
    ("v40", "편지를 쓰다", "viết thư", "Từ vựng EPS bổ sung"),
    ("v41", "사진을 찍다", "chụp ảnh", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ chia đuôi '-아요 / 어요 / 해요' (g01..g15)
GRAMMAR_ITEMS = [
    ("g01", "가다 (đi)", "가요", "Trùng nguyên âm ㅏ nên lược bớt 1 ㅏ."),
    ("g02", "자다 (ngủ)", "자요", "Trùng nguyên âm ㅏ nên lược bớt 1 ㅏ."),
    ("g03", "오다 (đến)", "와요", "ㅗ + ㅏ gộp thành ㅘ."),
    ("g04", "보다 (xem)", "봐요", "ㅗ + ㅏ gộp thành ㅘ."),
    ("g05", "먹다 (ăn)", "먹어요", "Nguyên âm ㅓ -> + 어요 (nối âm ㄱ sang 어)."),
    ("g06", "읽다 (đọc)", "읽어요", "Nguyên âm ㅣ -> + 어요 (nối âm ㄱ sang 어)."),
    ("g07", "쉬다 (nghỉ ngơi)", "쉬어요", "Nguyên âm khác ㅏ/ㅗ -> + 어요."),
    ("g08", "마시다 (uống)", "마셔요", "ㅣ + ㅓ gộp thành ㅕ."),
    ("g09", "쓰다 (viết / dùng)", "써요", "Lược bỏ nguyên âm ㅡ rồi cộng 어요."),
    ("g10", "일하다 (làm việc)", "일해요", "Động từ kết thúc bằng 하다 -> đổi thành 해요."),
    ("g11", "공부하다 (học tập)", "공부해요", "Động từ kết thúc bằng 하다 -> đổi thành 해요."),
    ("g12", "운동하다 (tập thể dục)", "운동해요", "하다 đổi thành 해요 (có thể tách: 운동을 해요)."),
    ("g13", "전화하다 (gọi điện thoại)", "전화해요", "하다 đổi thành 해요 (có thể tách: 전화를 해요)."),
    ("g14", "요리하다 (nấu ăn)", "요리해요", "하다 đổi thành 해요 (có thể tách: 요리를 해요)."),
    ("g15", "쇼핑하다 (mua sắm)", "쇼핑해요", "Động từ kết thúc bằng 하다 -> đổi thành 해요."),
]

# Tab 4: 14 câu bẫy tiểu từ tân ngữ '을' vs '를'
PARTICLE_ITEMS = [
    ("1", "왕민 씨는 밥 ( ? ) 먹어요.", "을", "밥 có 받침 ㅂ -> dùng 을."),
    ("2", "프엉 씨는 사과 ( ? ) 먹어요.", "를", "사과 không có 받침 -> dùng 를."),
    ("3", "자야 씨는 책 ( ? ) 읽어요.", "을", "책 có 받침 ㄱ -> dùng 을."),
    ("4", "민민아웅 씨는 영화 ( ? ) 봐요.", "를", "영화 không có 받침 -> dùng 를."),
    ("5", "저는 텔레비전 ( ? ) 봐요.", "을", "텔레비전 có 받침 ㄴ -> dùng 을."),
    ("6", "동생은 주스 ( ? ) 마셔요.", "를", "주스 không có 받침 -> dùng 를."),
    ("7", "아버지는 신문 ( ? ) 읽어요.", "을", "신문 có 받침 ㄴ -> dùng 을."),
    ("8", "어머니는 커피 ( ? ) 마셔요.", "를", "커피 không có 받침 -> dùng 를."),
    ("9", "칼로 씨는 빵 ( ? ) 먹어요.", "을", "빵 có 받침 ㅇ -> dùng 을."),
    ("10", "유수프 씨는 우유 ( ? ) 마셔요.", "를", "우유 không có 받침 -> dùng 를."),
    ("11", "아궁 씨는 물 ( ? ) 마셔요.", "을", "물 có 받침 ㄹ -> dùng 을."),
    ("12", "마두 씨는 과자 ( ? ) 먹어요.", "를", "과자 không có 받침 -> dùng 를."),
    ("13", "저는 오늘 사진 ( ? ) 찍어요.", "을", "사진 có 받침 ㄴ -> dùng 을."),
    ("14", "친구는 지금 편지 ( ? ) 써요.", "를", "편지 không có 받침 -> dùng 를."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "② 요리를 하고 있습니다.", "Hình vẽ người đang nấu ăn bên bếp -> Chọn ② 요리를 하고 있습니다."),
    ("2", "③ 공부를 하고 있습니다.", "Hình vẽ người đang ngồi bàn học đọc sách -> Chọn ③ 공부를 하고 있습니다."),
    ("3", "② 물을 마셔요.", "물 có 받침 ㄹ -> dùng 을. (① 책을, ③ 전화를, ④ 신문을)."),
    ("4", "④ 텔레비전을 봐요.", "보다 chia thành 봐요. (① 하요->해요, ② 가아요->가요, ③ 마시요->마셔요)."),
    ("5", "① 좌식 문화는 한국의 전통 생활 방식입니다.", "Đoạn văn nêu rõ văn hóa ngồi bệt là phương thức sinh hoạt truyền thống của Hàn Quốc."),
    ("6", "① 전화해요", "Động từ kết thúc bằng 하다 luôn chia thành 해요 -> Chọn ① 전화해요."),
    ("7", "① 저는 신문을 읽어요.", "신문 có 받침 ㄴ nên dùng 을 -> Chọn ①. (② 신문를->을, ③ 주스을->를, ④ 빵를->을)."),
    ("8", "② 신발을 벗고", "Ở nhà Hàn Quốc phải cởi giày dép ở sảnh ra vào (현관) rồi mới vào nhà."),
]


def pad_audio(raw_path: Path, out_path: Path):
    ffmpeg_exe = imageio_ffmpeg.get_ffmpeg_exe()
    subprocess.run(
        [
            ffmpeg_exe,
            "-y",
            "-i", str(raw_path),
            "-af", "adelay=150:all=1,apad=pad_dur=0.45",
            "-ar", "24000",
            "-ab", "64k",
            str(out_path),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    raw_path.unlink(missing_ok=True)


async def synth_one(text: str, voice: str, out_path: Path):
    raw_path = out_path.with_suffix(".raw.mp3")
    communicate = edge_tts.Communicate(text=text, voice=voice, rate=RATE)
    await communicate.save(str(raw_path))
    pad_audio(raw_path, out_path)


async def generate_all_audio():
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    tasks = []

    # Câu lẻ giọng nữ (ko-KR-SunHiNeural), câu chẵn giọng nam (ko-KR-InJoonNeural)
    for idx, (code, kr, _vi, _exp) in enumerate(LISTENING_ITEMS, start=1):
        voice = VOICE_FEMALE if idx % 2 == 1 else VOICE_MALE
        tasks.append((kr, voice, AUDIO_DIR / f"{code}.mp3"))

    for idx, (code, kr, _vi, _grp) in enumerate(VOCAB_ITEMS, start=1):
        voice = VOICE_FEMALE if idx % 2 == 1 else VOICE_MALE
        tts_text = kr.replace(" / ", ", ")
        tasks.append((tts_text, voice, AUDIO_DIR / f"{code}.mp3"))

    for idx, (code, _vi, kr, _note) in enumerate(GRAMMAR_ITEMS, start=1):
        voice = VOICE_FEMALE if idx % 2 == 1 else VOICE_MALE
        tasks.append((kr, voice, AUDIO_DIR / f"{code}.mp3"))

    sem = asyncio.Semaphore(4)

    async def worker(text, voice, out_path):
        async with sem:
            await synth_one(text, voice, out_path)

    await asyncio.gather(*(worker(t, v, o) for t, v, o in tasks))
    print(f"Generated {len(tasks)} MP3 files in {AUDIO_DIR}")


class AnswerPDF(FPDF):
    def header(self):
        self.set_font("ArialVN", "B", 13)
        self.set_text_color(30, 64, 175)
        self.cell(0, 8, "EPS-TOPIK QUYỂN 1 (BẢN MỚI) - BÀI 4: 동작과 사물 (HÀNH ĐỘNG VÀ ĐỒ VẬT)", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 4", align="C")


def find_font(candidates):
    fonts_dir = Path(r"C:\Windows\Fonts")
    for name in candidates:
        p = fonts_dir / name
        if p.exists():
            return str(p)
    raise FileNotFoundError(f"Không tìm thấy font trong {candidates}")


def generate_pdf():
    PDF_DIR.mkdir(parents=True, exist_ok=True)
    pdf = AnswerPDF(orientation="P", unit="mm", format="A4")
    pdf.alias_nb_pages()
    pdf.set_auto_page_break(auto=True, margin=15)

    arial_reg = find_font(["arial.ttf"])
    arial_bold = find_font(["arialbd.ttf"])
    malgun_reg = find_font(["malgun.ttf"])
    malgun_bold = find_font(["malgunbd.ttf"])

    pdf.add_font("ArialVN", "", arial_reg)
    pdf.add_font("ArialVN", "B", arial_bold)
    pdf.add_font("MalgunKR", "", malgun_reg)
    pdf.add_font("MalgunKR", "B", malgun_bold)
    pdf.set_fallback_fonts(["MalgunKR"])

    def section_title(title):
        pdf.ln(2)
        pdf.set_fill_color(239, 246, 255)
        pdf.set_text_color(30, 58, 138)
        pdf.set_font("ArialVN", "B", 11)
        pdf.cell(0, 8, f"  {title}", ln=True, fill=True)
        pdf.ln(1.5)

    def add_table(headers, rows, col_widths):
        pdf.set_font("ArialVN", "B", 9.5)
        pdf.set_fill_color(226, 232, 240)
        pdf.set_text_color(15, 23, 42)
        for h, w in zip(headers, col_widths):
            pdf.cell(w, 7.5, h, border=1, align="C", fill=True)
        pdf.ln()

        pdf.set_font("ArialVN", "", 9.0)
        for r_idx, row in enumerate(rows):
            if r_idx % 2 == 1:
                pdf.set_fill_color(248, 250, 252)
            else:
                pdf.set_fill_color(255, 255, 255)

            line_counts = []
            for text, w in zip(row, col_widths):
                lines = pdf.multi_cell(w - 2, 5.0, str(text), split_only=True)
                line_counts.append(max(1, len(lines)))
            row_h = max(line_counts) * 5.0 + 2

            if pdf.get_y() + row_h > 280:
                pdf.add_page()
                pdf.set_font("ArialVN", "B", 9.5)
                pdf.set_fill_color(226, 232, 240)
                for h, w in zip(headers, col_widths):
                    pdf.cell(w, 7.5, h, border=1, align="C", fill=True)
                pdf.ln()
                pdf.set_font("ArialVN", "", 9.0)

            y_start = pdf.get_y()
            x_start = pdf.get_x()
            for idx, (text, w) in enumerate(zip(row, col_widths)):
                x_cur = x_start + sum(col_widths[:idx])
                pdf.set_xy(x_cur, y_start)
                pdf.rect(x_cur, y_start, w, row_h, style="DF" if r_idx % 2 == 1 else "D")
                pdf.set_xy(x_cur + 1, y_start + 1)
                align = "C" if idx == 0 else "L"
                pdf.multi_cell(w - 2, 5.0, str(text), align=align)
            pdf.set_y(y_start + row_h)

    pdf.add_page()

    # Phần 1
    section_title("PHẦN 1: LUYỆN NGHE & PHÂN BIỆT TỪ VỰNG HÀNH ĐỘNG & ĐỒ VẬT (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 56, 122])

    # Phần 2
    section_title(f"PHẦN 2: ĐỘNG TỪ, DANH TỪ & TỪ VỰNG EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 52, 76, 50])

    # Phần 3
    section_title("PHẦN 3: PHẢN XẠ CHIA ĐUÔI '-아요 / 어요 / 해요' (15 THẺ)")
    rows_p3 = [
        (str(i), vi, f"{kr}\n{note}")
        for i, (_code, vi, kr, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Động từ gốc", "Dạng chia chuẩn & Giải thích"], rows_p3, [12, 62, 116])

    # Phần 4
    section_title("PHẦN 4: BẪY TIỂU TỪ TÂN NGỮ '을' vs '를' (14 CÂU)")
    rows_p4 = [(num, q, ans, exp) for num, q, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 68, 24, 86])

    # Phần 5
    section_title("PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích chi tiết"], rows_p5, [12, 74, 104])

    out_pdf = PDF_DIR / "Dap_an_Bai_4_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
