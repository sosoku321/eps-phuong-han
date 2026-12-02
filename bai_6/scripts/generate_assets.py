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

# Tab 1: 12 câu luyện nghe đồng hồ kim chuẩn CBT
# Cấp độ 1 (q01..q06): 1 giọng đọc cụm giờ
# Cấp độ 2 (q07..q12): 2 giọng hỏi - đáp chuẩn hội thoại CBT
CLOCK_ITEMS = [
    ("q01", ["한 시 정각입니다."], "한 시 정각입니다.", "1:00 (한 시 정각)", "한 시 là 1 giờ, 정각 là đúng giờ -> Đồng hồ 2."),
    ("q02", ["세 시 이십 분입니다."], "세 시 이십 분입니다.", "3:20 (세 시 이십 분)", "세 시 (3 giờ) + 이십 분 (20 phút) -> Đồng hồ 1."),
    ("q03", ["다섯 시 반입니다."], "다섯 시 반입니다.", "5:30 (다섯 시 반)", "다섯 시 (5 giờ) + 반 (30 phút) -> Đồng hồ 3."),
    ("q04", ["네 시 사십오 분입니다."], "네 시 사십오 분입니다.", "4:45 (네 시 사십오 분)", "네 시 (4 giờ) + 사십오 분 (45 phút) -> Đồng hồ 4."),
    ("q05", ["여섯 시 십 분입니다."], "여섯 시 십 분입니다.", "6:10 (여섯 시 십 분)", "여섯 시 (6 giờ) + 십 분 (10 phút) -> Đồng hồ 2."),
    ("q06", ["열한 시 오십오 분입니다."], "열한 시 오십오 분입니다.", "11:55 (열한 시 오십오 분)", "열한 시 (11 giờ) + 오십오 분 (55 phút) -> Đồng hồ 1."),
    ("q07", ["지금 몇 시입니까?", "두 시 십오 분입니다."], "가: 지금 몇 시입니까? / 나: 두 시 십오 분입니다.", "2:15 (두 시 십오 분)", "두 시 (2 giờ) + 십오 분 (15 phút) -> Đồng hồ 3."),
    ("q08", ["몇 시에 출근합니까?", "아침 여덟 시에 출근합니다."], "가: 몇 시에 출근합니까? / 나: 아침 여덟 시에 출근합니다.", "8:00 (여덟 시)", "여덟 시 [여덜씨] là 8 giờ -> Đồng hồ 4."),
    ("q09", ["몇 시에 점심을 먹었습니까?", "열두 시 반에 먹었습니다."], "가: 몇 시에 점심을 먹었습니까? / 나: 열두 시 반에 먹었습니다.", "12:30 (열두 시 반)", "열두 시 반 là 12 giờ rưỡi -> Đồng hồ 2."),
    ("q10", ["몇 시에 운동합니까?", "일곱 시 이십오 분에 운동합니다."], "가: 몇 시에 운동합니까? / 나: 일곱 시 이십오 분에 운동합니다.", "7:25 (일곱 시 이십오 분)", "일곱 시 (7 giờ) + 이십오 분 (25 phút) -> Đồng hồ 1."),
    ("q11", ["보통 몇 시에 집에 갑니까?", "아홉 시 사십 분에 갑니다."], "가: 보통 몇 시에 집에 갑니까? / 나: 아홉 시 사십 분에 갑니다.", "9:40 (아홉 시 사십 분)", "아홉 시 (9 giờ) + 사십 분 (40 phút) -> Đồng hồ 3."),
    ("q12", ["오늘 몇 시까지 야근했습니까?", "밤 열 시까지 했습니다."], "가: 오늘 몇 시까지 야근했습니까? / 나: 밤 열 시까지 했습니다.", "10:00 (열 시)", "열 시 là 10 giờ -> Đồng hồ 4."),
]

# Tab 2: 20 từ vựng sinh hoạt & EPS
VOCAB_ITEMS = [
    ("v01", "일어나다", "일어나다", "[이러나다]", "thức dậy", "Từ vựng Giáo trình"),
    ("v02", "씻다", "씻다", "[씯따]", "rửa (mặt, tay chân)", "Từ vựng Giáo trình"),
    ("v03", "이를 닦다", "이를 닦다", "[이를 닥따]", "đánh răng", "Từ vựng Giáo trình"),
    ("v04", "식사하다", "식사하다", "[식싸하다]", "dùng bữa, ăn cơm", "Từ vựng Giáo trình"),
    ("v05", "출근하다", "출근하다", "[출근하다]", "đi làm", "Từ vựng Giáo trình"),
    ("v06", "퇴근하다", "퇴근하다", "[퇴근하다]", "tan làm", "Từ vựng Giáo trình"),
    ("v07", "청소하다", "청소하다", "[청소하다]", "dọn dẹp, quét dọn", "Từ vựng Giáo trình"),
    ("v08", "장을 보다", "장을 보다", "[장을 보다]", "đi chợ (mua thực phẩm)", "Từ vựng Giáo trình"),
    ("v09", "산책하다", "산책하다", "[산채카다]", "đi dạo", "Từ vựng Giáo trình"),
    ("v10", "샤워하다", "샤워하다", "[샤워하다]", "tắm vòi sen", "Từ vựng Giáo trình"),
    ("v11", "친구를 만나다", "친구를 만나다", "[친구를 만나다]", "gặp bạn bè", "Từ vựng Giáo trình"),
    ("v12", "게임하다", "게임하다", "[게임하다]", "chơi game", "Từ vựng Giáo trình"),
    ("v13", "정각", "정각", "[정각]", "đúng giờ (VD: 9시 정각)", "Từ vựng EPS bổ sung"),
    ("v14", "휴게 시간", "휴게 시간", "[휴게 시간]", "giờ nghỉ giải lao", "Từ vựng EPS bổ sung"),
    ("v15", "점심시간", "점심시간", "[점심씨간]", "giờ nghỉ trưa", "Từ vựng EPS bổ sung"),
    ("v16", "야근하다", "야근하다", "[야근하다]", "tăng ca đêm", "Từ vựng EPS bổ sung"),
    ("v17", "지각하다", "지각하다", "[지가카다]", "đi làm muộn", "Từ vựng EPS bổ sung"),
    ("v18", "구내식당", "구내식당", "[구내식땅]", "nhà ăn công ty", "Từ vựng EPS bổ sung"),
    ("v19", "회식하다", "회식하다", "[회시카다]", "liên hoan công ty", "Từ vựng EPS bổ sung"),
    ("v20", "설거지하다", "설거지하다", "[설거지하다]", "rửa bát, rửa chén", "Từ vựng EPS bổ sung"),
    ("v21", "빨래하다", "빨래하다", "[빨래하다]", "giặt quần áo", "Từ vựng EPS bổ sung"),
    ("v22", "출퇴근", "출퇴근", "[출퇴근]", "việc đi làm và tan làm", "Từ vựng EPS bổ sung"),
    ("v23", "세수하다", "세수하다", "[세수하다]", "rửa mặt", "Từ vựng EPS bổ sung"),
    ("v24", "대중교통", "대중교통", "[대중교통]", "phương tiện giao thông công cộng", "Từ vựng EPS bổ sung"),
    ("v25", "휴게실", "휴게실", "[휴게실]", "phòng nghỉ", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ chia đuôi -(스)ㅂ니다 / -(스)ㅂ니까?
GRAMMAR_ITEMS = [
    ("g01", "먹다", "ăn", "먹습니다", "먹습니까?", "Có 받침 ㄱ -> +습니다 / +습니까?"),
    ("g02", "읽다", "đọc", "읽습니다", "읽습니까?", "Có 받침 ㄺ -> đọc [익씀니다 / 익씀니까]"),
    ("g03", "씻다", "rửa", "씻습니다", "씻습니까?", "Có 받침 ㅅ -> đọc [씯씀니다 / 씯씀니까]"),
    ("g04", "가다", "đi", "갑니다", "갑니까?", "Không 받침 -> -ㅂ니다 / -ㅂ니까?"),
    ("g05", "보다", "xem", "봅니다", "봅니까?", "Không 받침 -> -ㅂ니다 / -ㅂ니까?"),
    ("g06", "오다", "đến", "옵니다", "옵니까?", "Không 받침 -> -ㅂ니다 / -ㅂ니까?"),
    ("g07", "자다", "ngủ", "잡니다", "잡니까?", "Không 받침 -> -ㅂ니다 / -ㅂ니까?"),
    ("g08", "마시다", "uống", "마십니다", "마십니까?", "Không 받침 -> -ㅂ니다 / -ㅂ니까?"),
    ("g09", "출근하다", "đi làm", "출근합니다", "출근합니까?", "Đuôi 하다 không có 받침 -> -ㅂ니다 / -ㅂ니까?"),
    ("g10", "살다", "sống", "삽니다", "삽니까?", "Bẫy bỏ ㄹ: 살 -> 사 + -ㅂ니다 -> 삽니다"),
    ("g11", "만들다", "làm/chế tạo", "만듭니다", "만듭니까?", "Bẫy bỏ ㄹ: 만들 -> 만드 + -ㅂ니다 -> 만듭니다"),
    ("g12", "일하다", "làm việc", "일합니다", "일합니까?", "Lưu ý: gốc 하 không có 받침 ㄹ -> 일합니다"),
    ("g13", "먹었다", "đã ăn (quá khứ)", "먹었습니다", "먹었습니까?", "Quá khứ 었 có 받침 ㅆ -> +습니다 / +습니까?"),
    ("g14", "갔다", "đã đi (quá khứ)", "갔습니다", "갔습니까?", "Quá khứ 았 có 받침 ㅆ -> +습니다 / +습니까?"),
    ("g15", "야근했다", "đã tăng ca (quá khứ)", "야근했습니다", "야근했습니까?", "Quá khứ 했 có 받침 ㅆ -> +습니다 / +습니까?"),
]

# Tab 4: 14 câu bẫy '에' vs '에서'
PARTICLE_ITEMS = [
    ("1", "회사 ( ? ) 갑니다.", "에", "가다 là động từ di chuyển chỉ đích đến -> dùng 에."),
    ("2", "회사 ( ? ) 일합니다.", "에서", "일하다 là hành động diễn ra tại công ty -> dùng 에서."),
    ("3", "휴게실 ( ? ) 있습니다.", "에", "있다 chỉ sự tồn tại tĩnh tại một nơi -> dùng 에."),
    ("4", "휴게실 ( ? ) 쉽니다.", "에서", "쉬다 là hành động nghỉ ngơi diễn ra tại phòng nghỉ -> dùng 에서."),
    ("5", "구내식당 ( ? ) 점심을 먹습니다.", "에서", "Ăn trưa tại nhà ăn công ty -> hành động dùng 에서."),
    ("6", "기숙사 ( ? ) 삽니다.", "에", "살다 (cư trú tại đâu) thường dùng 에."),
    ("7", "어제 마트 ( ? ) 장을 봤습니다.", "에서", "Đi chợ/mua sắm tại siêu thị -> dùng 에서."),
    ("8", "아침 8시에 공장 ( ? ) 출근합니다.", "에", "출근하다 mang hướng di chuyển đến nhà máy -> dùng 에."),
    ("9", "공원 ( ? ) 산책합니다.", "에서", "Đi dạo trong công viên -> hành động dùng 에서."),
    ("10", "반장님은 사무실 ( ? ) 없습니다.", "에", "없다 chỉ sự không có mặt tại văn phòng -> dùng 에."),
    ("11", "카페 ( ? ) 친구를 만났습니다.", "에서", "Gặp bạn tại quán cà phê -> hành động dùng 에서."),
    ("12", "6시에 집 ( ? ) 퇴근합니다.", "에", "Về đến nhà (đích đến) -> dùng 에."),
    ("13", "편의점 ( ? ) 주스를 삽니다.", "에서", "Mua nước tại cửa hàng tiện lợi -> hành động dùng 에서."),
    ("14", "방 ( ? ) 텔레비전을 봅니다.", "에서", "Xem TV trong phòng -> hành động dùng 에서."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "② Tranh đang chơi máy tính (game)", "\"게임을 하고 있습니다.\" = Đang chơi game -> Chọn ②."),
    ("2", "① Tranh đang ăn cơm", "\"밥을 먹고 있습니다.\" = Đang ăn cơm -> Chọn ①."),
    ("3", "④ 식당에서 점심을 먹습니다.", "먹다 có 받침 -> 먹습니다 (① 쉬습니다, ② 청소하습니다, ③ 사습니다 sai)."),
    ("4", "③ 일곱 시에 퇴근했습니다.", "Dùng đúng tiểu từ thời gian 에 (① 장을, ② 친구를, ④ 빵을)."),
    ("5", "④ 직장인들은 대부분 회사 동료들과 함께 점심을 먹습니다.", "Trong đoạn văn: phần lớn ăn trưa cùng đồng nghiệp công ty."),
    ("6", "② 여덟 시 (아침 ( ____ )에 출근합니다.)", "Đếm giờ (시) dùng số Thuần Hàn: 8 giờ là 여덟 시."),
    ("7", "① 서울에 삽니다.", "살다 đi với 에 (② 서울에 있습니다, ③ 공장에 갑니다, ④ 시장에서)."),
    ("8", "① 야근했습니다 (밤 10시까지 ( ____ ).)", "Nhiều việc nên tăng ca đêm đến 10 giờ -> 야근했습니다."),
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


async def synth_dialogue(lines: list[str], first_voice: str, out_path: Path):
    if len(lines) == 1:
        await synth_one(lines[0], first_voice, out_path)
        return

    second_voice = VOICE_MALE if first_voice == VOICE_FEMALE else VOICE_FEMALE
    part_a = out_path.with_suffix(".partA.mp3")
    part_b = out_path.with_suffix(".partB.mp3")

    await edge_tts.Communicate(text=lines[0], voice=first_voice, rate=RATE).save(str(part_a))
    await edge_tts.Communicate(text=lines[1], voice=second_voice, rate=RATE).save(str(part_b))

    ffmpeg_exe = imageio_ffmpeg.get_ffmpeg_exe()
    subprocess.run(
        [
            ffmpeg_exe,
            "-y",
            "-i", str(part_a),
            "-i", str(part_b),
            "-filter_complex",
            "[0:a]adelay=150:all=1,apad=pad_dur=0.45[a0];[1:a]apad=pad_dur=0.45[a1];[a0][a1]concat=n=2:v=0:a=1[out]",
            "-map", "[out]",
            "-ar", "24000",
            "-ab", "64k",
            str(out_path),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    part_a.unlink(missing_ok=True)
    part_b.unlink(missing_ok=True)


async def generate_all_audio():
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    tasks = []

    # Câu lẻ giọng nữ, câu chẵn giọng nam
    for idx, (code, lines, _transcript, _ans, _exp) in enumerate(CLOCK_ITEMS, start=1):
        voice = VOICE_FEMALE if idx % 2 == 1 else VOICE_MALE
        tasks.append(("dialogue", lines, voice, AUDIO_DIR / f"{code}.mp3"))

    for idx, (code, _kr, tts_text, _pron, _vi, _grp) in enumerate(VOCAB_ITEMS, start=1):
        voice = VOICE_FEMALE if idx % 2 == 1 else VOICE_MALE
        tasks.append(("single", tts_text, voice, AUDIO_DIR / f"{code}.mp3"))

    for idx, (code, base, _meaning, stmt, ques, _note) in enumerate(GRAMMAR_ITEMS, start=1):
        voice = VOICE_FEMALE if idx % 2 == 1 else VOICE_MALE
        tts_text = f"{base}... {stmt}... {ques}"
        tasks.append(("single", tts_text, voice, AUDIO_DIR / f"{code}.mp3"))

    sem = asyncio.Semaphore(4)

    async def worker(kind, payload, voice, out_path):
        async with sem:
            if kind == "dialogue":
                await synth_dialogue(payload, voice, out_path)
            else:
                await synth_one(payload, voice, out_path)

    await asyncio.gather(*(worker(k, p, v, o) for k, p, v, o in tasks))
    print(f"Generated {len(tasks)} MP3 files in {AUDIO_DIR}")


class AnswerPDF(FPDF):
    def header(self):
        self.set_font("ArialVN", "B", 13)
        self.set_text_color(30, 64, 175)
        self.cell(0, 8, "EPS-TOPIK QUYỂN 1 (BẢN MỚI) - BÀI 6: 하루 일과 (SINH HOẠT HÀNG NGÀY)", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 6", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE ĐỒNG HỒ KIM CHUẨN CBT (12 CÂU)")
    rows_p1 = [
        (str(i), transcript, ans, exp)
        for i, (_code, _lines, transcript, ans, exp) in enumerate(CLOCK_ITEMS, start=1)
    ]
    add_table(["Câu", "Lời thoại audio", "Đáp án chuẩn", "Giải thích"], rows_p1, [12, 56, 44, 78])

    # Phần 2
    section_title(f"PHẦN 2: TỪ VỰNG SINH HOẠT & THI EPS ({len(VOCAB_ITEMS)} TỪ)")
    rows_p2 = [
        (str(i), f"{kr} {pron}", meaning, grp)
        for i, (_code, kr, _tts, pron, meaning, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn & Phát âm", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 68, 62, 48])

    # Phần 3
    section_title("PHẦN 3: CHIA ĐUÔI TRANG TRỌNG '-(스)ㅂ니다 / -(스)ㅂ니까?' (15 ĐỘNG TỪ)")
    rows_p3 = [
        (str(i), f"{base} ({meaning})", f"{stmt} / {ques}", note)
        for i, (_code, base, meaning, stmt, ques, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Nguyên thể", "Trần thuật / Nghi vấn", "Quy tắc & Lưu ý"], rows_p3, [12, 42, 56, 80])

    # Phần 4
    section_title("PHẦN 4: BẪY TIỂU TỪ ĐỊA ĐIỂM '에' vs '에서' (14 CÂU)")
    rows_p4 = [(num, q, ans, exp) for num, q, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 68, 18, 92])

    # Phần 5
    section_title("PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích chi tiết"], rows_p5, [12, 74, 104])

    out_pdf = PDF_DIR / "Dap_an_Bai_6_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
