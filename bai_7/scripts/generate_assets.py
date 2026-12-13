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

# Tab 1: 12 câu luyện nghe thời tiết & bốn mùa
LISTENING_ITEMS = [
    ("q01", "맑다", "trong xanh, nắng đẹp", "맑다 nghĩa là trời trong xanh, nắng đẹp, khác với 많다 (nhiều)."),
    ("q02", "흐리다", "âm u, nhiều mây", "흐리다 nghĩa là trời âm u, nhiều mây, mở đầu bằng phụ âm ㅎ."),
    ("q03", "비가 그치다", "tạnh mưa", "비가 그치다 nghĩa là tạnh mưa (그치다 = ngừng, tạnh)."),
    ("q04", "눈이 오다", "tuyết rơi", "눈이 오다 nghĩa là tuyết rơi (눈 = tuyết)."),
    ("q05", "가을", "mùa thu", "가을 là mùa thu, mở đầu bằng phụ âm ㄱ và nguyên âm 아."),
    ("q06", "겨울", "mùa đông", "겨울 là mùa đông, có nguyên âm đôi 여 ở âm tiết thứ nhất."),
    ("q07", "덥다", "nóng (thời tiết)", "덥다 nghĩa là nóng (dùng cho thời tiết), mở đầu bằng phụ âm ㄷ."),
    ("q08", "춥다", "lạnh (thời tiết)", "춥다 nghĩa là lạnh (dùng cho thời tiết), mở đầu bằng phụ âm bật hơi ㅊ."),
    ("q09", "뜨겁다", "nóng, bỏng (đồ vật)", "뜨겁다 nghĩa là nóng, bỏng (dùng cho đồ ăn, thức uống, đồ vật)."),
    ("q10", "차갑다", "lạnh, buốt (đồ vật)", "차갑다 nghĩa là lạnh, buốt (dùng cho đồ uống, đồ vật)."),
    ("q11", "따뜻하다", "ấm áp", "따뜻하다 nghĩa là ấm áp (thời tiết mùa xuân)."),
    ("q12", "시원하다", "mát mẻ", "시원하다 nghĩa là mát mẻ (thời tiết mùa thu)."),
]

# Tab 2: 36 thẻ từ vựng đơn lẻ
VOCAB_ITEMS = [
    ("v01", "봄", "mùa xuân", "Bốn mùa & Tính từ"),
    ("v02", "여름", "mùa hè", "Bốn mùa & Tính từ"),
    ("v03", "가을", "mùa thu", "Bốn mùa & Tính từ"),
    ("v04", "겨울", "mùa đông", "Bốn mùa & Tính từ"),
    ("v05", "따뜻하다", "ấm áp", "Bốn mùa & Tính từ"),
    ("v06", "덥다", "nóng (thời tiết)", "Bốn mùa & Tính từ"),
    ("v07", "시원하다", "mát mẻ", "Bốn mùa & Tính từ"),
    ("v08", "춥다", "lạnh (thời tiết)", "Bốn mùa & Tính từ"),
    ("v09", "쉽다", "dễ", "Bốn mùa & Tính từ"),
    ("v10", "어렵다", "khó", "Bốn mùa & Tính từ"),
    ("v11", "차갑다", "lạnh, buốt (đồ vật)", "Bốn mùa & Tính từ"),
    ("v12", "뜨겁다", "nóng, bỏng (đồ vật)", "Bốn mùa & Tính từ"),
    ("v13", "날씨", "thời tiết", "Hiện tượng thời tiết"),
    ("v14", "날씨가 좋다", "thời tiết tốt / đẹp", "Hiện tượng thời tiết"),
    ("v15", "날씨가 나쁘다", "thời tiết xấu", "Hiện tượng thời tiết"),
    ("v16", "맑다", "trong xanh, nắng đẹp", "Hiện tượng thời tiết"),
    ("v17", "흐리다", "âm u, nhiều mây", "Hiện tượng thời tiết"),
    ("v18", "비가 오다", "trời mưa", "Hiện tượng thời tiết"),
    ("v19", "비가 그치다", "tạnh mưa", "Hiện tượng thời tiết"),
    ("v20", "눈이 오다", "tuyết rơi", "Hiện tượng thời tiết"),
    ("v21", "눈이 그치다", "ngừng tuyết rơi", "Hiện tượng thời tiết"),
    ("v22", "바람이 불다", "gió thổi", "Hiện tượng thời tiết"),
    ("v23", "정말", "thật sự", "Hiện tượng thời tiết"),
    ("v24", "별로", "không ... lắm", "Hiện tượng thời tiết"),
    ("v25", "사계절", "bốn mùa", "Từ vựng EPS bổ sung"),
    ("v26", "벚꽃", "hoa anh đào", "Từ vựng EPS bổ sung"),
    ("v27", "꽃구경", "ngắm hoa", "Từ vựng EPS bổ sung"),
    ("v28", "장마", "mùa mưa dầm", "Từ vựng EPS bổ sung"),
    ("v29", "무더위", "nắng nóng oi bức", "Từ vựng EPS bổ sung"),
    ("v30", "열대야", "đêm nhiệt đới (nóng ban đêm)", "Từ vựng EPS bổ sung"),
    ("v31", "단풍", "lá phong, lá đỏ mùa thu", "Từ vựng EPS bổ sung"),
    ("v32", "영하", "âm độ / dưới 0 độ", "Từ vựng EPS bổ sung"),
    ("v33", "일기예보", "dự báo thời tiết", "Từ vựng EPS bổ sung"),
    ("v34", "계속", "liên tục", "Từ vựng EPS bổ sung"),
    ("v35", "휴가", "kỳ nghỉ mát", "Từ vựng EPS bổ sung"),
    ("v36", "바다", "biển", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ bất quy tắc 'ㅂ' & các ngoại lệ
GRAMMAR_ITEMS = [
    ("g01", "덥다 (nóng — thời tiết)", "더워요", "Bỏ ㅂ thêm 우 + 어요 = 더워요"),
    ("g02", "춥다 (lạnh — thời tiết)", "추워요", "Bỏ ㅂ thêm 우 + 어요 = 추워요"),
    ("g03", "쉽다 (dễ)", "쉬워요", "Bỏ ㅂ thêm 우 + 어요 = 쉬워요"),
    ("g04", "어렵다 (khó)", "어려워요", "Bỏ ㅂ thêm 우 + 어요 = 어려워요"),
    ("g05", "차갑다 (lạnh, buốt — đồ vật)", "차가워요", "Bỏ ㅂ thêm 우 + 어요 = 차가워요"),
    ("g06", "뜨겁다 (nóng, bỏng — đồ vật)", "뜨거워요", "Bỏ ㅂ thêm 우 + 어요 = 뜨거워요"),
    ("g07", "맵다 (cay)", "매워요", "Bỏ ㅂ thêm 우 + 어요 = 매워요"),
    ("g08", "무겁다 (nặng)", "무거워요", "Bỏ ㅂ thêm 우 + 어요 = 무거워요"),
    ("g09", "가볍다 (nhẹ)", "가벼워요", "Bỏ ㅂ thêm 우 + 어요 = 가벼워요"),
    ("g10", "고맙다 (cảm ơn)", "고마워요", "Bỏ ㅂ thêm 우 + 어요 = 고마워요"),
    ("g11", "돕다 (giúp đỡ)", "도와요", "Ngoại lệ 1: ㅂ đổi thành 오 + 아요 = 도와요"),
    ("g12", "곱다 (đẹp, xinh xắn)", "고와요", "Ngoại lệ 2: ㅂ đổi thành 오 + 아요 = 고와요"),
    ("g13", "입다 (mặc)", "입어요", "Chia có quy tắc: giữ nguyên ㅂ + 어요 = 입어요"),
    ("g14", "잡다 (nắm, bắt)", "잡아요", "Chia có quy tắc: giữ nguyên ㅂ + 아요 = 잡아요"),
    ("g15", "좁다 (chật, hẹp)", "좁아요", "Chia có quy tắc: giữ nguyên ㅂ + 아요 = 좁아요"),
]

# Tab 4: 14 câu bẫy vị trí phủ định '안'
PARTICLE_ITEMS = [
    ("1", "오늘 ( ____ ). (không mưa)", "비가 안 와요", "오다 là động từ thường -> đặt 안 ngay trước động từ: 비가 안 와요."),
    ("2", "오늘은 ( ____ ). (không làm việc)", "일 안 해요", "일하다 là Danh từ + 하다 -> tách 안 vào giữa: 일 안 해요."),
    ("3", "서울은 별로 ( ____ ). (không nóng lắm)", "안 더워요", "덥다 là tính từ -> đặt 안 phía trước: 안 더워요."),
    ("4", "주말에 ( ____ ). (không tập thể dục)", "운동 안 해요", "운동하다 là Danh từ + 하다 -> tách 안 vào giữa: 운동 안 해요."),
    ("5", "어제 저녁에 ( ____ ). (không học bài)", "공부 안 했어요", "공부하다 là Danh từ + 하다 -> tách 안 vào giữa: 공부 안 했어요."),
    ("6", "오늘 ( ____ ). (thời tiết không đẹp)", "날씨가 안 좋아요", "좋다 là tính từ -> đặt 안 ngay trước tính từ: 날씨가 안 좋아요."),
    ("7", "저는 아침에 ( ____ ). (không ăn cơm)", "밥을 안 먹어요", "먹다 là động từ thường -> đặt 안 ngay trước động từ: 밥을 안 먹어요."),
    ("8", "어제 ( ____ ). (không dọn dẹp)", "청소 안 했어요", "청소하다 là Danh từ + 하다 -> tách 안 vào giữa: 청소 안 했어요."),
    ("9", "오늘 ( ____ ). (gió không thổi)", "바람이 안 불어요", "불다 là động từ thường -> đặt 안 ngay trước động từ: 바람이 안 불어요."),
    ("10", "동생은 ( ____ ). (không nấu ăn)", "요리 안 해요", "요리하다 là Danh từ + 하다 -> tách 안 vào giữa: 요리 안 해요."),
    ("11", "커피가 ( ____ ). (không nóng)", "안 뜨거워요", "뜨겁다 là tính từ -> đặt 안 phía trước: 안 뜨거워요."),
    ("12", "친구한테 ( ____ ). (không gọi điện)", "전화 안 했어요", "전화하다 là Danh từ + 하다 -> tách 안 vào giữa: 전화 안 했어요."),
    ("13", "어제 ( ____ ). (không đi mua sắm)", "쇼핑 안 했어요", "쇼핑하다 là Danh từ + 하다 -> tách 안 vào giữa: 쇼핑 안 했어요."),
    ("14", "기숙사 방이 ( ____ ). (không lạnh)", "안 추워요", "춥다 là tính từ -> đặt 안 phía trước: 안 추워요."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "① 계절", "여름 (mùa hè) thuộc nhóm 계절 (mùa). 여행: du lịch, 장소: địa điểm, 명절: ngày lễ."),
    ("2", "④ 아침에 비가 왔는데 지금은 그쳤어요.", "비가 그쳤어요 (mưa đã tạnh) dùng đúng động từ 그치다."),
    ("3", "④ 뜨겁습니다", "Vì canh kim chi quá nóng (뜨겁습니다) nên phải cẩn thận ăn từ từ."),
    ("4", "③ 날씨가 항상 따뜻합니다", "Quê hương thời tiết luôn ấm áp nên sang Hàn Quốc mới lần đầu trải qua mùa đông."),
    ("5", "② 축제는 날씨가 좋은 가을에 많이 열립니다.", "Trong đoạn văn: lễ hội được tổ chức nhiều vào mùa thu thời tiết đẹp."),
    ("6", "① 어려워요", "어렵다 chia bất quy tắc 'ㅂ': bỏ ㅂ thêm 우 + 어요 -> 어려워요."),
    ("7", "① 오늘 날씨가 맑아서 일 안 해요.", "일하다 tách giữa thành 일 안 해요 (① đúng)."),
    ("8", "② 단풍", "Vào mùa thu (가을), nhiều người lên núi ngắm lá phong/lá đỏ (단풍)."),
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

    # Câu lẻ giọng nữ, câu chẵn giọng nam
    for idx, (code, kr, _vi, _exp) in enumerate(LISTENING_ITEMS, start=1):
        voice = VOICE_FEMALE if idx % 2 == 1 else VOICE_MALE
        tasks.append((kr, voice, AUDIO_DIR / f"{code}.mp3"))

    for idx, (code, kr, _vi, _grp) in enumerate(VOCAB_ITEMS, start=1):
        voice = VOICE_FEMALE if idx % 2 == 1 else VOICE_MALE
        tasks.append((kr, voice, AUDIO_DIR / f"{code}.mp3"))

    for idx, (code, _prompt, kr_back, _note) in enumerate(GRAMMAR_ITEMS, start=1):
        voice = VOICE_FEMALE if idx % 2 == 1 else VOICE_MALE
        tasks.append((kr_back, voice, AUDIO_DIR / f"{code}.mp3"))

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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 1 (BẢN MỚI) - BÀI 7: 계절과 날씨 (MÙA VÀ THỜI TIẾT)", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 7", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE THỜI TIẾT & BỐN MÙA (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 62, 116])

    # Phần 2
    section_title(f"PHẦN 2: TỪ VỰNG BỐN MÙA, THỜI TIẾT & TỪ EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 46, 82, 50])

    # Phần 3
    section_title(f"PHẦN 3: BẤT QUY TẮC 'ㅂ' & CÁC NGOẠI LỆ ({len(GRAMMAR_ITEMS)} THẺ)")
    rows_p3 = [
        (str(i), prompt, kr_back, note)
        for i, (_code, prompt, kr_back, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Từ gốc", "Dạng chia", "Quy tắc & Giải thích"], rows_p3, [12, 56, 32, 90])

    # Phần 4
    section_title("PHẦN 4: BẪY VỊ TRÍ PHỦ ĐỊNH '안' (14 CÂU)")
    rows_p4 = [(num, q, ans, exp) for num, q, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 58, 52, 68])

    # Phần 5
    section_title("PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích chi tiết"], rows_p5, [12, 74, 104])

    out_pdf = PDF_DIR / "Dap_an_Bai_7_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
