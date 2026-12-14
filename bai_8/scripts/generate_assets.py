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

# Tab 1: 12 câu luyện nghe gia đình, kính ngữ & tính cách
LISTENING_ITEMS = [
    ("q01", "할아버지", "ông nội / ông ngoại", "할아버지 nghĩa là ông nội / ông ngoại, khác với 할머니 (bà)."),
    ("q02", "형제", "anh em trai", "형제 nghĩa là anh em trai, mở đầu bằng phụ âm ㅎ."),
    ("q03", "자매", "chị em gái", "자매 nghĩa là chị em gái, mở đầu bằng phụ âm ㅈ."),
    ("q04", "성함", "tên / quý danh (kính ngữ)", "성함 là kính ngữ của 이름 (tên / quý danh)."),
    ("q05", "연세", "tuổi / tuổi tác (kính ngữ)", "연세 là kính ngữ của 나이 (tuổi / tuổi tác)."),
    ("q06", "계시다", "có / ở (kính ngữ)", "계시다 là kính ngữ của 있다 (có / ở)."),
    ("q07", "주무시다", "ngủ (kính ngữ)", "주무시다 là kính ngữ của 자다 (ngủ)."),
    ("q08", "편찮으시다", "đau / ốm (kính ngữ)", "편찮으시다 là kính ngữ của 아프다 (đau / ốm)."),
    ("q09", "활발하다", "hoạt bát, sôi nổi", "활발하다 nghĩa là hoạt bát, sôi nổi, trái nghĩa với 얌전하다 (điềm đạm)."),
    ("q10", "얌전하다", "điềm đạm, ít nói", "얌전하다 nghĩa là điềm đạm, ít nói, mở đầu bằng 얌."),
    ("q11", "부지런하다", "chăm chỉ, siêng năng", "부지런하다 nghĩa là chăm chỉ, siêng năng."),
    ("q12", "친절하다", "thân thiện, tử tế", "친절하다 nghĩa là thân thiện, tử tế."),
]

# Tab 2: 36 thẻ từ vựng đơn lẻ
VOCAB_ITEMS = [
    ("v01", "할아버지", "ông nội / ông ngoại", "Gia đình & Kính ngữ"),
    ("v02", "할머니", "bà nội / bà ngoại", "Gia đình & Kính ngữ"),
    ("v03", "부모님", "cha mẹ", "Gia đình & Kính ngữ"),
    ("v04", "아버지", "bố / ba", "Gia đình & Kính ngữ"),
    ("v05", "어머니", "mẹ / má", "Gia đình & Kính ngữ"),
    ("v06", "아내", "vợ", "Gia đình & Kính ngữ"),
    ("v07", "남편", "chồng", "Gia đình & Kính ngữ"),
    ("v08", "형", "anh trai (nam gọi)", "Gia đình & Kính ngữ"),
    ("v09", "오빠", "anh trai (nữ gọi)", "Gia đình & Kính ngữ"),
    ("v10", "누나", "chị gái (nam gọi)", "Gia đình & Kính ngữ"),
    ("v11", "언니", "chị gái (nữ gọi)", "Gia đình & Kính ngữ"),
    ("v12", "계시다", "có / ở (kính ngữ)", "Gia đình & Kính ngữ"),
    ("v13", "예쁘다", "xinh đẹp", "Ngoại hình & Tính cách"),
    ("v14", "잘생기다", "đẹp trai", "Ngoại hình & Tính cách"),
    ("v15", "멋있다", "ngầu, phong độ", "Ngoại hình & Tính cách"),
    ("v16", "귀엽다", "dễ thương", "Ngoại hình & Tính cách"),
    ("v17", "키가 크다", "cao", "Ngoại hình & Tính cách"),
    ("v18", "키가 작다", "thấp", "Ngoại hình & Tính cách"),
    ("v19", "머리가 길다", "tóc dài", "Ngoại hình & Tính cách"),
    ("v20", "머리가 짧다", "tóc ngắn", "Ngoại hình & Tính cách"),
    ("v21", "친절하다", "thân thiện, tử tế", "Ngoại hình & Tính cách"),
    ("v22", "착하다", "hiền lành, tốt bụng", "Ngoại hình & Tính cách"),
    ("v23", "부지런하다", "chăm chỉ, siêng năng", "Ngoại hình & Tính cách"),
    ("v24", "똑똑하다", "thông minh", "Ngoại hình & Tính cách"),
    ("v25", "높임말", "kính ngữ", "Từ vựng EPS bổ sung"),
    ("v26", "반말", "lối nói trống không / thân mật", "Từ vựng EPS bổ sung"),
    ("v27", "존중하다", "tôn trọng", "Từ vựng EPS bổ sung"),
    ("v28", "이분", "vị này (kính ngữ)", "Từ vựng EPS bổ sung"),
    ("v29", "외동아들", "con trai một", "Từ vựng EPS bổ sung"),
    ("v30", "외동딸", "con gái một", "Từ vựng EPS bổ sung"),
    ("v31", "쌍둥이", "anh/chị/em sinh đôi", "Từ vựng EPS bổ sung"),
    ("v32", "날씬하다", "thon thả, mảnh mai", "Từ vựng EPS bổ sung"),
    ("v33", "뚱뚱하다", "mập, béo", "Từ vựng EPS bổ sung"),
    ("v34", "성실하다", "chăm chỉ, cần cù", "Từ vựng EPS bổ sung"),
    ("v35", "명", "người (đơn vị đếm thông thường)", "Từ vựng EPS bổ sung"),
    ("v36", "분", "vị (đơn vị đếm kính ngữ)", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ chia kính ngữ -(으)시- & từ kính ngữ đặc biệt
GRAMMAR_ITEMS = [
    ("g01", "읽다 (đọc)", "읽으세요 / 읽으십니다", "Có 받침 ㄱ nên gắn -으세요 / -으십니다"),
    ("g02", "앉다 (ngồi)", "앉으세요 / 앉으십니다", "Có 받침 ㅈ nên gắn -으세요 / -으십니다"),
    ("g03", "찾다 (tìm)", "찾으세요 / 찾으십니다", "Có 받침 ㅈ nên gắn -으세요 / -으십니다"),
    ("g04", "입다 (mặc)", "입으세요 / 입으십니다", "Có 받침 ㅂ nên gắn -으세요 / -으십니다"),
    ("g05", "보다 (xem)", "보세요 / 보십니다", "Không có 받침 nên gắn -세요 / -십니다"),
    ("g06", "가다 (đi)", "가세요 / 가십니다", "Không có 받침 nên gắn -세요 / -십니다"),
    ("g07", "오다 (đến)", "오세요 / 오십니다", "Không có 받침 nên gắn -세요 / -십니다"),
    ("g08", "일하다 (làm việc)", "일하세요 / 일하십니다", "Không có 받침 nên gắn -세요 / -십니다"),
    ("g09", "만들다 (làm / nấu)", "만드세요 / 만드십니다", "Gốc kết thúc bằng ㄹ: lược bỏ ㄹ rồi gắn -세요 / -십니다"),
    ("g10", "살다 (sống)", "사세요 / 사십니다", "Gốc kết thúc bằng ㄹ: lược bỏ ㄹ rồi gắn -세요 / -십니다"),
    ("g11", "있다 (có / ở)", "계세요 / 계십니다", "Đổi sang từ kính ngữ 계시다"),
    ("g12", "먹다 (ăn)", "드세요 / 드십니다", "Đổi sang từ kính ngữ 드시다 / 잡수시다"),
    ("g13", "자다 (ngủ)", "주무세요 / 주무십니다", "Đổi sang từ kính ngữ 주무시다"),
    ("g14", "말하다 (nói)", "말씀하세요 / 말씀하십니다", "Đổi sang từ kính ngữ 말씀하시다"),
    ("g15", "아프다 (đau / ốm)", "편찮으세요 / 편찮으십니다", "Đổi sang từ kính ngữ 편찮으시다"),
]

# Tab 4: 14 câu bẫy ngữ pháp '-으시-' vs '-시-'
PARTICLE_ITEMS = [
    ("1", "할아버지께서 신문을 ( ? ). (읽다)", "-으세요 / -으십니다", "읽다 có 받침 ㄱ -> 읽으세요 / 읽으십니다."),
    ("2", "할머니께서 텔레비전을 ( ? ). (보다)", "-세요 / -십니다", "보다 không có 받침 -> 보세요 / 보십니다."),
    ("3", "어머니께서 음식을 ( ? ). (만들다)", "-세요 / -십니다", "만들다 có 받침 ㄹ: lược bỏ ㄹ rồi gắn -세요 / -십니다 -> 만드세요."),
    ("4", "아버지께서 회사에 ( ? ). (가다)", "-세요 / -십니다", "가다 không có 받침 -> 가세요 / 가십니다."),
    ("5", "부모님께서는 베트남에 ( ? ). (살다)", "-세요 / -십니다", "살다 có 받침 ㄹ: lược bỏ ㄹ rồi gắn -세요 / -십니다 -> 사세요."),
    ("6", "반장님께서 의자에 ( ? ). (앉다)", "-으세요 / -으십니다", "앉다 có 받침 -> 앉으세요 / 앉으십니다."),
    ("7", "선생님께서 책을 ( ? ). (쓰다)", "-세요 / -십니다", "쓰다 không có 받침 -> 쓰세요 / 쓰십니다."),
    ("8", "어머니께서 요리를 잘 ( ? ). (하다)", "-세요 / -십니다", "하다 không có 받침 -> 하세요 / 하십니다."),
    ("9", "할아버지께서 창문을 ( ? ). (닫다)", "-으세요 / -으십니다", "닫다 có 받침 ㄷ -> 닫으세요 / 닫으십니다."),
    ("10", "아버지께서 키가 ( ? ). (크다)", "-세요 / -십니다", "크다 không có 받침 -> 크세요 / 크십니다."),
    ("11", "어머니께서 가방을 ( ? ). (찾다)", "-으세요 / -으십니다", "찾다 có 받침 ㅈ -> 찾으세요 / 찾으십니다."),
    ("12", "할머니께서 문을 ( ? ). (열다)", "-세요 / -십니다", "열다 có 받침 ㄹ: lược bỏ ㄹ rồi gắn -세요 / -십니다 -> 여세요."),
    ("13", "사장님께서 옷을 ( ? ). (입다)", "-으세요 / -으십니다", "입다 có 받침 ㅂ -> 입으세요 / 입으십니다."),
    ("14", "아버지께서 멋 ( ? ). (있다)", "-으세요 / -으십니다", "멋있다 có 받침 ㅆ -> 멋있으세요 / 멋있으십니다."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "③ Tranh bà cụ", "할머니입니다 nghĩa là 'Là bà nội / bà ngoại', tương ứng với tranh ③ (Bà cụ)."),
    ("2", "② 나이", "연세 là kính ngữ của 나이 (tuổi / tuổi tác). 이름: tên, 고향: quê hương, 국적: quốc tịch."),
    ("3", "③ 얌전하다", "활발하다 (hoạt bát, sôi nổi) trái nghĩa với 얌전하다 (điềm đạm, ít nói)."),
    ("4", "① 어머니께서 청소를 하십니다.", "하다 không có 받침 -> 하십니다 (① đúng). ② 닦으십니다; ③ 만드십니다; ④ 크십니다."),
    ("5", "② 한국 사람은 상대의 나이에 따라 사용하는 말이 다릅니다.", "Người Hàn Quốc phân biệt cách dùng 높임말 và 반말 tùy theo tuổi tác và mức độ thân thiết của đối phương."),
    ("6", "① 계세요", "Động từ kính ngữ của 있다 (có / ở) là 계시다 -> chia đuôi kính ngữ là 계세요 (không dùng 있으세요)."),
    ("7", "① 제 동생은 키가 크고 친절해요.", "Liên từ -고 gắn trực tiếp vào gốc 크다 -> 크고 (① đúng). ③ 드십니다; ④ 주무십니다."),
    ("8", "① 외동아들", "Không có anh em trai (형제) hay chị em gái (자매) nghĩa là con trai một (외동아들)."),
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
        spoken = kr_back.replace(" / ", ", ")
        tasks.append((spoken, voice, AUDIO_DIR / f"{code}.mp3"))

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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 1 (BẢN MỚI) - BÀI 8: 가족과 친구 (GIA ĐÌNH VÀ BẠN BÈ)", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 8", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE GIA ĐÌNH, KÍNH NGỮ & TÍNH CÁCH (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 62, 116])

    # Phần 2
    section_title(f"PHẦN 2: TỪ VỰNG GIA ĐÌNH, NGOẠI HÌNH & TỪ EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 46, 82, 50])

    # Phần 3
    section_title(f"PHẦN 3: CHIA KÍNH NGỮ '-(으)시-' & TỪ KÍNH NGỮ ĐẶC BIỆT ({len(GRAMMAR_ITEMS)} THẺ)")
    rows_p3 = [
        (str(i), prompt, kr_back, note)
        for i, (_code, prompt, kr_back, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Từ gốc", "Dạng chia", "Quy tắc & Giải thích"], rows_p3, [12, 46, 54, 78])

    # Phần 4
    section_title("PHẦN 4: BẪY NGỮ PHÁP '-으시-' VS '-시-' (14 CÂU)")
    rows_p4 = [(num, q, ans, exp) for num, q, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 62, 46, 70])

    # Phần 5
    section_title("PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích chi tiết"], rows_p5, [12, 74, 104])

    out_pdf = PDF_DIR / "Dap_an_Bai_8_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
