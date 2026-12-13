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

# Tab 1: 12 câu luyện nghe Thứ, Ngày & Tháng (q01..q12)
# (tts_kr, display_ans, vi, exp)
LISTENING_ITEMS = [
    ("q01", "목요일", "목요일", "Thứ Năm", "목요일 (thứ Năm) bắt đầu bằng phụ âm ㅁ, khác với 월요일 (thứ Hai) và 금요일 (thứ Sáu)."),
    ("q02", "월요일", "월요일", "Thứ Hai", "월요일 (thứ Hai) bắt đầu bằng nguyên âm đôi 워, khác với 일요일 (Chủ Nhật)."),
    ("q03", "유월", "6월", "Tháng 6", "Tháng 6 (6월) trong tiếng Hàn đọc là 유월, khác với 9월 (구월 — tháng 9)."),
    ("q04", "시월", "10월", "Tháng 10", "Tháng 10 (10월) đọc rút gọn là 시월, khác với 11월 (십일월 — tháng 11)."),
    ("q05", "시월 십칠일", "10월 17일", "Ngày 17 tháng 10", "Ngày 17 tháng 10 (10월 17일) đọc là 시월 십칠일: tháng 10 (시월) và ngày 17 (십칠일)."),
    ("q06", "일월 이일", "1월 2일", "Ngày 2 tháng 1", "Ngày 2 tháng 1 (1월 2일 — 일월 이일) đảo ngược thứ tự số với ngày 1 tháng 2 (2월 1일 — 이월 일일)."),
    ("q07", "삼월 십사일", "3월 14일", "Ngày 14 tháng 3", "Ngày 14 tháng 3 (3월 14일) đọc là 삼월 십사일."),
    ("q08", "팔월 이십일일", "8월 21일", "Ngày 21 tháng 8", "Ngày 21 tháng 8 (8월 21일) đọc là 팔월 이십일일 (이십일 = 21)."),
    ("q09", "그저께", "그저께", "Hôm kia", "그저께 nghĩa là hôm kia, gồm 3 âm tiết rõ ràng."),
    ("q10", "모레", "모레", "Ngày kia", "모레 nghĩa là ngày kia, bắt đầu bằng phụ âm ㅁ."),
    ("q11", "수요일", "수요일", "Thứ Tư", "수요일 (thứ Tư) bắt đầu bằng 수, khác với 토요일 (thứ Bảy)."),
    ("q12", "십이월 이십오일", "12월 25일", "Ngày 25 tháng 12", "Ngày 25 tháng 12 (12월 25일 — Giáng sinh) đọc là 십이월 이십오일."),
]

# Tab 2: 36 thẻ từ vựng Thứ, Ngày Tháng & Từ EPS (v01..v36, 1 từ / 1 thẻ)
VOCAB_ITEMS = [
    ("v01", "월요일", "Thứ Hai", "Thứ & Mốc thời gian"),
    ("v02", "화요일", "Thứ Ba", "Thứ & Mốc thời gian"),
    ("v03", "수요일", "Thứ Tư", "Thứ & Mốc thời gian"),
    ("v04", "목요일", "Thứ Năm", "Thứ & Mốc thời gian"),
    ("v05", "금요일", "Thứ Sáu", "Thứ & Mốc thời gian"),
    ("v06", "토요일", "Thứ Bảy", "Thứ & Mốc thời gian"),
    ("v07", "일요일", "Chủ Nhật", "Thứ & Mốc thời gian"),
    ("v08", "평일", "ngày thường (T2–T6)", "Thứ & Mốc thời gian"),
    ("v09", "주말", "cuối tuần (T7–CN)", "Thứ & Mốc thời gian"),
    ("v10", "어제", "hôm qua", "Thứ & Mốc thời gian"),
    ("v11", "오늘", "hôm nay", "Thứ & Mốc thời gian"),
    ("v12", "내일", "ngày mai", "Thứ & Mốc thời gian"),
    ("v13", "일월", "Tháng 1", "Tháng & Ngày"),
    ("v14", "이월", "Tháng 2", "Tháng & Ngày"),
    ("v15", "삼월", "Tháng 3", "Tháng & Ngày"),
    ("v16", "사월", "Tháng 4", "Tháng & Ngày"),
    ("v17", "오월", "Tháng 5", "Tháng & Ngày"),
    ("v18", "유월", "Tháng 6 (đặc biệt)", "Tháng & Ngày"),
    ("v19", "칠월", "Tháng 7", "Tháng & Ngày"),
    ("v20", "팔월", "Tháng 8", "Tháng & Ngày"),
    ("v21", "구월", "Tháng 9", "Tháng & Ngày"),
    ("v22", "시월", "Tháng 10 (đặc biệt)", "Tháng & Ngày"),
    ("v23", "십일월", "Tháng 11", "Tháng & Ngày"),
    ("v24", "십이월", "Tháng 12", "Tháng & Ngày"),
    ("v25", "양력", "Dương lịch", "Từ vựng EPS bổ sung"),
    ("v26", "음력", "Âm lịch", "Từ vựng EPS bổ sung"),
    ("v27", "설날", "Tết Nguyên Đán", "Từ vựng EPS bổ sung"),
    ("v28", "추석", "Tết Trung Thu", "Từ vựng EPS bổ sung"),
    ("v29", "국경일", "Ngày Quốc lễ", "Từ vựng EPS bổ sung"),
    ("v30", "공휴일", "Ngày nghỉ lễ chính thức", "Từ vựng EPS bổ sung"),
    ("v31", "대체휴일", "Ngày nghỉ bù", "Từ vựng EPS bổ sung"),
    ("v32", "그저께", "hôm kia", "Từ vựng EPS bổ sung"),
    ("v33", "모레", "ngày kia", "Từ vựng EPS bổ sung"),
    ("v34", "매달", "hàng tháng", "Từ vựng EPS bổ sung"),
    ("v35", "주마다", "hàng tuần / mỗi tuần", "Từ vựng EPS bổ sung"),
    ("v36", "영화관", "rạp chiếu phim", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ chia thì quá khứ '-았어요 / -었어요 / -했어요' (g01..g15)
GRAMMAR_ITEMS = [
    ("g01", "가다 (đi)", "갔어요", "Trùng ㅏ nên gộp thành 갔어요"),
    ("g02", "자다 (ngủ)", "잤어요", "Trùng ㅏ nên gộp thành 잤어요"),
    ("g03", "만나다 (gặp)", "만났어요", "Trùng ㅏ nên gộp thành 만났어요"),
    ("g04", "오다 (đến)", "왔어요", "ㅗ + 았 gộp thành 왔"),
    ("g05", "보다 (xem)", "봤어요", "ㅗ + 았 gộp thành 봤"),
    ("g06", "먹다 (ăn)", "먹었어요", "Nguyên âm khác ㅏ/ㅗ -> + 었어요"),
    ("g07", "읽다 (đọc)", "읽었어요", "Nguyên âm khác ㅏ/ㅗ -> + 었어요"),
    ("g08", "쉬다 (nghỉ ngơi)", "쉬었어요", "Nguyên âm khác ㅏ/ㅗ -> + 었어요"),
    ("g09", "마시다 (uống)", "마셨어요", "ㅣ + 었 gộp thành 셨"),
    ("g10", "쓰다 (viết / dùng)", "썼어요", "Lược bỏ ㅡ rồi cộng 었어요"),
    ("g11", "배우다 (học)", "배웠어요", "ㅜ + 었 gộp thành 웠"),
    ("g12", "일하다 (làm việc)", "일했어요", "하다 đổi thành 했어요"),
    ("g13", "운동하다 (tập thể dục)", "운동했어요", "하다 đổi thành 했어요"),
    ("g14", "쇼핑하다 (mua sắm)", "쇼핑했어요", "하다 đổi thành 했어요"),
    ("g15", "요리하다 (nấu ăn)", "요리했어요", "하다 đổi thành 했어요"),
]

# Tab 4: 14 câu bẫy tiểu từ thời gian '에'
PARTICLE_ITEMS = [
    ("1", "월요일 ( ? ) 한국어를 공부해요.", "Dùng 에", "Thứ trong tuần là mốc thời gian cố định -> dùng 에."),
    ("2", "오늘 ( ? ) 영화를 봐요.", "Không dùng (X)", "오늘 là ngày tương đối -> không dùng 에."),
    ("3", "5월 20일 ( ? ) 친구가 와요.", "Dùng 에", "Ngày tháng cụ thể -> dùng 에."),
    ("4", "어제 ( ? ) 빵을 먹었어요.", "Không dùng (X)", "어제 là ngày tương đối -> không dùng 에."),
    ("5", "주말 ( ? ) 집에서 쉬어요.", "Dùng 에", "주말 là mốc thời gian cố định -> dùng 에."),
    ("6", "내일 ( ? ) 병원에 가요.", "Không dùng (X)", "내일 là ngày tương đối -> không dùng 에."),
    ("7", "매일 ( ? ) 운동해요.", "Không dùng (X)", "매일 chỉ tần suất lặp lại -> không dùng 에."),
    ("8", "작년 ( ? ) 한국에 왔어요.", "Dùng 에", "작년 là mốc năm cụ thể -> dùng 에."),
    ("9", "그저께 ( ? ) 친구를 만났어요.", "Không dùng (X)", "그저께 là ngày tương đối -> không dùng 에."),
    ("10", "다음 주 ( ? ) 시험을 봐요.", "Dùng 에", "다음 주 là mốc tuần cụ thể -> dùng 에."),
    ("11", "매달 ( ? ) 고향에 돈을 보내요.", "Không dùng (X)", "매달 chỉ tần suất lặp lại -> không dùng 에."),
    ("12", "모레 ( ? ) 쇼핑해요.", "Không dùng (X)", "모레 là ngày tương đối -> không dùng 에."),
    ("13", "토요일 ( ? ) 요리했어요.", "Dùng 에", "Thứ trong tuần -> dùng 에."),
    ("14", "주마다 ( ? ) 등산해요.", "Không dùng (X)", "주마다 có chữ 마다 chỉ tần suất -> không dùng 에."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "③ 날짜", "\"7월 15일\" (ngày 15 tháng 7) là ngày tháng (날짜) -> Chọn ③."),
    ("2", "③ 주말", "Thứ Bảy và Chủ Nhật (토요일, 일요일) là cuối tuần (주말) -> Chọn ③."),
    ("3", "④ 선생님은 한국 사람입니다.", "④ đúng ngữ pháp. Các câu sai: ① 옷장이, ② 농부가, ③ 텔레비전을."),
    ("4", "② 어제 신문을 읽었어요.", "② chia đúng thì quá khứ. Các câu sai: ① 일했어요, ③ 왔어요, ④ 갔어요."),
    ("5", "③ 음력으로 생일을 기념하는 사람도 있습니다.", "Đoạn văn nêu rõ có người kỷ niệm sinh nhật theo âm lịch."),
    ("6", "① 이에요", "Danh từ \"일\" (ngày) có 받침 ㄹ nên dùng đuôi câu \"이에요\" -> Chọn ①."),
    ("7", "① 그저께 친구를 만났어요.", "그저께 (hôm kia) là ngày tương đối nên không dùng tiểu từ 에, và chia quá khứ 만났어요 -> Chọn ①."),
    ("8", "② 음력", "Ở Hàn Quốc, Tết Nguyên Đán (설날) và Trung Thu (추석) được tính và đón theo Âm lịch (음력) -> Chọn ②."),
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
    for idx, (code, kr, _disp, _vi, _exp) in enumerate(LISTENING_ITEMS, start=1):
        voice = VOICE_FEMALE if idx % 2 == 1 else VOICE_MALE
        tasks.append((kr, voice, AUDIO_DIR / f"{code}.mp3"))

    for idx, (code, kr, _vi, _grp) in enumerate(VOCAB_ITEMS, start=1):
        voice = VOICE_FEMALE if idx % 2 == 1 else VOICE_MALE
        tasks.append((kr, voice, AUDIO_DIR / f"{code}.mp3"))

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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 1 (BẢN MỚI) - BÀI 5: 날짜와 요일 (NGÀY VÀ THỨ)", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 5", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE THỨ, NGÀY & THÁNG (12 CÂU)")
    rows_p1 = [
        (str(i), f"{disp} ({vi})", exp)
        for i, (_code, _kr, disp, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 56, 122])

    # Phần 2
    section_title(f"PHẦN 2: TỪ VỰNG THỨ, NGÀY THÁNG & TỪ EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 52, 76, 50])

    # Phần 3
    section_title(f"PHẦN 3: CHIA THÌ QUÁ KHỨ '-았어요 / -었어요 / -했어요' ({len(GRAMMAR_ITEMS)} THẺ)")
    rows_p3 = [
        (str(i), vi, f"{kr}\n{note}")
        for i, (_code, vi, kr, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Động từ gốc", "Dạng quá khứ & Giải thích"], rows_p3, [12, 62, 116])

    # Phần 4
    section_title("PHẦN 4: BẪY TIỂU TỪ THỜI GIAN '에' (14 CÂU)")
    rows_p4 = [(num, q, ans, exp) for num, q, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 68, 34, 76])

    # Phần 5
    section_title("PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích chi tiết"], rows_p5, [12, 74, 104])

    out_pdf = PDF_DIR / "Dap_an_Bai_5_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
