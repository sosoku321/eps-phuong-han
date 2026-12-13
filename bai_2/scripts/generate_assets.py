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

# Tab 1: 12 câu luyện nghe & phân biệt từ vựng đồ vật (q01..q12)
LISTENING_ITEMS = [
    ("q01", "시계", "Đồng hồ", "시계 (đồng hồ) bắt đầu bằng phụ âm ㅅ, khác với 베개 (cái gối)."),
    ("q02", "베개", "Cái gối", "베개 (cái gối) bắt đầu bằng phụ âm ㅂ và hai nguyên âm ㅔ, ㅐ."),
    ("q03", "열쇠", "Chìa khóa", "열쇠 (chìa khóa) đọc căng âm tiết hai thành [열쐬], khác với 연필 (bút chì)."),
    ("q04", "연필", "Bút chì", "연필 (bút chì) có âm bật hơi ㅍ ở âm tiết thứ hai."),
    ("q05", "여권", "Hộ chiếu", "여권 (hộ chiếu) đọc căng âm tiết hai thành [여꿘]."),
    ("q06", "가위", "Cái kéo", "가위 (cái kéo) có nguyên âm đôi 위 ở âm tiết thứ hai."),
    ("q07", "거울", "Cái gương", "거울 (cái gương) mở đầu bằng nguyên âm 어 [거], khác với 가위."),
    ("q08", "지갑", "Ví tiền", "지갑 (ví tiền) kết thúc bằng 받침 ㅂ, khác với 지폐 (tiền giấy)."),
    ("q09", "이불", "Cái chăn", "이불 (cái chăn) có âm ㅂ và 받침 ㄹ ở cuối."),
    ("q10", "우산", "Cái ô / dù", "우산 (cái ô) mở đầu bằng nguyên âm tròn môi 우."),
    ("q11", "책상", "Cái bàn", "책상 (cái bàn) đọc căng âm tiết hai thành [책쌍]."),
    ("q12", "칫솔", "Bàn chải đánh răng", "칫솔 (bàn chải đánh răng) đọc căng âm cuối thành [칟쏠]."),
]

# Tab 2: 38 thẻ từ vựng Đồ văn phòng, Đồ sinh hoạt & EPS bổ sung (v01..v38, 1 từ / 1 thẻ)
VOCAB_ITEMS = [
    ("v01", "이것", "", "cái này", "Đồ văn phòng"),
    ("v02", "그것", "", "cái đó", "Đồ văn phòng"),
    ("v03", "저것", "", "cái kia", "Đồ văn phòng"),
    ("v04", "연필", "", "bút chì", "Đồ văn phòng"),
    ("v05", "볼펜", "", "bút bi", "Đồ văn phòng"),
    ("v06", "가위", "", "cái kéo", "Đồ văn phòng"),
    ("v07", "칼", "", "dao rọc giấy / dao", "Đồ văn phòng"),
    ("v08", "시계", "", "đồng hồ", "Đồ văn phòng"),
    ("v09", "달력", "", "lịch", "Đồ văn phòng"),
    ("v10", "컴퓨터", "", "máy vi tính", "Đồ văn phòng"),
    ("v11", "계산기", "", "máy tính cầm tay", "Đồ văn phòng"),
    ("v12", "안경", "", "kính mắt", "Đồ văn phòng"),
    ("v13", "컵", "", "cái cốc / ly", "Đồ văn phòng"),
    ("v14", "휴대폰 / 휴대전화", "", "điện thoại di động", "Đồ văn phòng"),
    ("v15", "휴지", "", "giấy vệ sinh, khăn giấy", "Đồ sinh hoạt"),
    ("v16", "가족사진", "", "ảnh gia đình", "Đồ sinh hoạt"),
    ("v17", "여권", "", "hộ chiếu", "Đồ sinh hoạt"),
    ("v18", "지갑", "", "ví tiền", "Đồ sinh hoạt"),
    ("v19", "열쇠", "", "chìa khóa", "Đồ sinh hoạt"),
    ("v20", "가방", "", "cặp sách, túi xách", "Đồ sinh hoạt"),
    ("v21", "우산", "", "cái ô / cây dù", "Đồ sinh hoạt"),
    ("v22", "화장품", "", "mỹ phẩm", "Đồ sinh hoạt"),
    ("v23", "거울", "", "cái gương", "Đồ sinh hoạt"),
    ("v24", "빗", "", "cái lược", "Đồ sinh hoạt"),
    ("v25", "베개", "", "cái gối", "Đồ sinh hoạt"),
    ("v26", "이불", "", "cái chăn / mền", "Đồ sinh hoạt"),
    ("v27", "생필품", "", "đồ dùng sinh hoạt thiết yếu", "Từ vựng EPS bổ sung"),
    ("v28", "가전제품", "", "đồ điện gia dụng", "Từ vựng EPS bổ sung"),
    ("v29", "가구", "", "đồ nội thất", "Từ vựng EPS bổ sung"),
    ("v30", "전단지", "", "tờ rơi quảng cáo khuyến mãi", "Từ vựng EPS bổ sung"),
    ("v31", "할인 쿠폰", "", "phiếu giảm giá", "Từ vựng EPS bổ sung"),
    ("v32", "직거래", "", "giao dịch trực tiếp", "Từ vựng EPS bổ sung"),
    ("v33", "지폐", "", "tiền giấy", "Từ vựng EPS bổ sung"),
    ("v34", "책상", "", "cái bàn học / bàn làm việc", "Từ vựng EPS bổ sung"),
    ("v35", "의자", "", "cái ghế", "Từ vựng EPS bổ sung"),
    ("v36", "수건", "", "khăn tắm, khăn mặt", "Từ vựng EPS bổ sung"),
    ("v37", "칫솔", "", "bàn chải đánh răng", "Từ vựng EPS bổ sung"),
    ("v38", "치약", "", "kem đánh răng", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '이에요 / 예요' & Rút gọn văn nói (g01..g15)
GRAMMAR_ITEMS = [
    ("g01", "컵 (cái cốc)", "컵이에요.", "Là cái cốc."),
    ("g02", "시계 (đồng hồ)", "시계예요.", "Là đồng hồ."),
    ("g03", "가방 (cặp sách)", "가방이에요.", "Là cặp sách."),
    ("g04", "계산기 (máy tính)", "계산기예요.", "Là máy tính."),
    ("g05", "열쇠 (chìa khóa)", "열쇠예요.", "Là chìa khóa."),
    ("g06", "여권 (hộ chiếu)", "여권이에요.", "Là hộ chiếu."),
    ("g07", "이것은 무엇이에요? (Rút gọn văn nói)", "이건 뭐예요?", "Cái này là cái gì?"),
    ("g08", "그것은 안경이에요. (Rút gọn văn nói)", "그건 안경이에요.", "Cái đó là kính mắt."),
    ("g09", "저것은 달력이에요. (Rút gọn văn nói)", "저건 달력이에요.", "Cái kia là tờ lịch."),
    ("g10", "이것이 휴대폰이에요. (Rút gọn với 이/가)", "이게 휴대폰이에요.", "Cái này là điện thoại."),
    ("g11", "저의 가방이에요. (Rút gọn sở hữu)", "제 가방이에요.", "Là cặp của tôi."),
    ("g12", "저의 열쇠예요. (Rút gọn sở hữu)", "제 열쇠예요.", "Là chìa khóa của tôi."),
    ("g13", "Đây là ảnh gia đình của anh Madu.", "마두 씨의 가족사진이에요.", "의 đọc là [에] — Sở hữu cách."),
    ("g14", "Bạn là người Việt Nam phải không?", "베트남 사람이에요?", "Lên giọng cuối câu để hỏi."),
    ("g15", "Chào ngày mai gặp lại ạ. (Trang trọng)", "내일 뵙겠습니다.", "[내일 뵙께씀니다]"),
]

# Tab 4: 14 câu bẫy phủ định '이 아니에요' vs '가 아니에요'
PARTICLE_ITEMS = [
    ("1", "이것은 가방 ( ? ).", "이 아니에요", "가방 có 받침 ㅇ -> dùng 이 아니에요. (Lưu ý viết đúng: 아니에요, không viết 아니예요)."),
    ("2", "그것은 휴지 ( ? ).", "가 아니에요", "휴지 không có 받침 -> dùng 가 아니에요."),
    ("3", "저것은 베개 ( ? ).", "가 아니에요", "베개 không có 받침 -> dùng 가 아니에요."),
    ("4", "이건 지갑 ( ? ).", "이 아니에요", "지갑 có 받침 ㅂ -> dùng 이 아니에요."),
    ("5", "그건 열쇠 ( ? ).", "가 아니에요", "열쇠 không có 받침 -> dùng 가 아니에요."),
    ("6", "저건 책상 ( ? ).", "이 아니에요", "책상 có 받침 ㅇ -> dùng 이 아니에요."),
    ("7", "저는 의사 ( ? ).", "가 아니에요", "의사 không có 받침 -> dùng 가 아니에요."),
    ("8", "다라 씨는 목수 ( ? ).", "가 아니에요", "목수 không có 받침 -> dùng 가 아니에요."),
    ("9", "저는 인도 사람 ( ? ).", "이 아니에요", "사람 có 받침 ㅁ -> dùng 이 아니에요."),
    ("10", "이건 제 여권 ( ? ).", "이 아니에요", "여권 có 받침 ㄴ -> dùng 이 아니에요."),
    ("11", "그건 화장품 ( ? ).", "이 아니에요", "화장품 có 받침 ㅁ -> dùng 이 아니에요."),
    ("12", "저건 의자 ( ? ).", "가 아니에요", "의자 không có 받침 -> dùng 가 아니에요."),
    ("13", "이건 수건 ( ? ).", "이 아니에요", "수건 có 받침 ㄴ -> dùng 이 아니에요."),
    ("14", "그건 칫솔 ( ? ).", "이 아니에요", "칫솔 có 받침 ㄹ -> dùng 이 아니에요."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "④ 우산입니다.", "Hình vẽ cái ô / dù -> Chọn ④ 우산입니다. (① cửa sổ, ② cái ghế, ③ giày da)."),
    ("2", "③ 연필입니다.", "Hình vẽ bút chì -> Chọn ③ 연필입니다. (① cái kéo, ② dao, ④ quyển sách)."),
    ("3", "② 물건", "가방 (cặp sách) là đồ vật -> Chọn ② 물건 (đồ vật)."),
    ("4", "② 달력이 아니에요.", "달력 có 받침 ㄱ nên dùng 이 아니에요 (① 지갑는->은, ③ 동생가->이, ④ 열쇠은->는)."),
    ("5", "① 중고 거래 플랫폼으로 새 물건을 구입할 수 있습니다.", "Đoạn văn nêu rõ: \"사용하지 않은 새 물건을 파는 경우도 있습니다.\" (Cũng có trường hợp bán đồ mới chưa qua sử dụng)."),
    ("6", "② 시계예요", "시계 không có 받침 nên chia với 예요 -> Chọn ② 시계예요."),
    ("7", "① 그건 제 열쇠가 아니에요.", "열쇠 không có 받침 dùng 가, và chính tả đúng là 아니에요 (không viết 아니예요) -> Chọn ①."),
    ("8", "② 전단지", "전단지 nghĩa là tờ rơi quảng cáo khuyến mãi (xem tờ rơi ở siêu thị lớn rồi mua hàng giảm giá) -> Chọn ②."),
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

    for idx, (code, kr, _phonetic, _vi, _grp) in enumerate(VOCAB_ITEMS, start=1):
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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 1 (BẢN MỚI) - BÀI 2: 생활용품 (ĐỒ DÙNG SINH HOẠT)", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 2", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE & PHÂN BIỆT TỪ VỰNG ĐỒ VẬT (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 56, 122])

    # Phần 2
    section_title(f"PHẦN 2: ĐỒ VĂN PHÒNG, ĐỒ SINH HOẠT & TỪ VỰNG EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, _phonetic, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 62, 72, 44])

    # Phần 3
    section_title("PHẦN 3: PHẢN XẠ '이에요 / 예요' & RÚT GỌN VĂN NÓI (15 THẺ)")
    rows_p3 = [
        (str(i), vi, f"{kr}\n{note}")
        for i, (_code, vi, kr, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Gợi ý / Chưa rút gọn", "Câu tiếng Hàn chuẩn & Giải thích"], rows_p3, [12, 72, 106])

    # Phần 4
    section_title("PHẦN 4: BẪY PHỦ ĐỊNH '이 아니에요' vs '가 아니에요' (14 CÂU)")
    rows_p4 = [(num, q, ans, exp) for num, q, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 64, 26, 88])

    # Phần 5
    section_title("PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích chi tiết"], rows_p5, [12, 74, 104])

    out_pdf = PDF_DIR / "Dap_an_Bai_2_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
