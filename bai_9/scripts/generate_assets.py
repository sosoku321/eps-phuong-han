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

# Tab 1: 12 câu luyện nghe món ăn & đơn vị đếm
LISTENING_ITEMS = [
    ("q01", "비빔밥", "cơm trộn Hàn Quốc", "비빔밥 nghĩa là cơm trộn Hàn Quốc, gồm 3 âm tiết rõ nét, khác với 김밥 (cơm cuộn)."),
    ("q02", "김치찌개", "canh kim chi", "김치찌개 nghĩa là canh kim chi, mở đầu bằng 김치, khác với 된장찌개 (canh tương đậu)."),
    ("q03", "된장찌개", "canh tương đậu", "된장찌개 nghĩa là canh tương đậu, mở đầu bằng 된장."),
    ("q04", "불고기", "thịt bò xào ngọt", "불고기 nghĩa là thịt bò xào ngọt, kết thúc bằng 고기 (thịt)."),
    ("q05", "돈가스", "thịt lợn chiên xù", "돈가스 nghĩa là thịt lợn chiên xù, mở đầu bằng 돈."),
    ("q06", "자장면", "mì tương đen", "자장면 nghĩa là mì tương đen, mở đầu bằng 자장."),
    ("q07", "탕수육", "thịt lợn xào chua ngọt", "탕수육 nghĩa là thịt lợn xào chua ngọt, gồm 3 âm tiết."),
    ("q08", "맛있다", "ngon", "맛있다 nghĩa là ngon, trái nghĩa với 맛없다 (không ngon)."),
    ("q09", "밥 한 공기", "một bát cơm", "공기 là đơn vị đếm bát cơm (밥 한 공기 = một bát cơm)."),
    ("q10", "커피 두 잔", "hai ly cà phê", "두 잔 nghĩa là hai ly / hai cốc (둘 rút gọn thành 두 trước đơn vị 잔)."),
    ("q11", "빵 세 개", "ba cái bánh mì", "세 개 nghĩa là ba cái (셋 rút gọn thành 세 trước đơn vị 개)."),
    ("q12", "젓가락", "đôi đũa", "젓가락 nghĩa là đôi đũa, mở đầu bằng phụ âm ㅈ, khác với 숟가락 (cái thìa)."),
]

# Tab 2: 36 thẻ từ vựng đơn lẻ
VOCAB_ITEMS = [
    ("v01", "비빔밥", "cơm trộn Hàn Quốc", "Món ăn & Vị giác"),
    ("v02", "김밥", "cơm cuộn rong biển", "Món ăn & Vị giác"),
    ("v03", "우동", "mì Udon", "Món ăn & Vị giác"),
    ("v04", "라면", "mì gói / mì cay", "Món ăn & Vị giác"),
    ("v05", "김치찌개", "canh kim chi", "Món ăn & Vị giác"),
    ("v06", "된장찌개", "canh tương đậu", "Món ăn & Vị giác"),
    ("v07", "불고기", "thịt bò xào ngọt", "Món ăn & Vị giác"),
    ("v08", "돈가스", "thịt lợn chiên xù", "Món ăn & Vị giác"),
    ("v09", "자장면", "mì tương đen", "Món ăn & Vị giác"),
    ("v10", "탕수육", "thịt lợn xào chua ngọt", "Món ăn & Vị giác"),
    ("v11", "맛있다", "ngon", "Món ăn & Vị giác"),
    ("v12", "맛없다", "không ngon", "Món ăn & Vị giác"),
    ("v13", "하나", "số 1 (Thuần Hàn)", "Số Thuần Hàn & Đơn vị"),
    ("v14", "둘", "số 2 (Thuần Hàn)", "Số Thuần Hàn & Đơn vị"),
    ("v15", "셋", "số 3 (Thuần Hàn)", "Số Thuần Hàn & Đơn vị"),
    ("v16", "넷", "số 4 (Thuần Hàn)", "Số Thuần Hàn & Đơn vị"),
    ("v17", "다섯", "số 5 (Thuần Hàn)", "Số Thuần Hàn & Đơn vị"),
    ("v18", "개", "cái, chiếc, quả (đơn vị đồ vật)", "Số Thuần Hàn & Đơn vị"),
    ("v19", "명", "người (đơn vị đếm người thường)", "Số Thuần Hàn & Đơn vị"),
    ("v20", "분", "vị (đơn vị đếm người kính ngữ)", "Số Thuần Hàn & Đơn vị"),
    ("v21", "공기", "bát cơm (đơn vị đếm cơm)", "Số Thuần Hàn & Đơn vị"),
    ("v22", "그릇", "tô, bát lớn (đơn vị đựng canh/mì)", "Số Thuần Hàn & Đơn vị"),
    ("v23", "접시", "đĩa (đơn vị đĩa thức ăn)", "Số Thuần Hàn & Đơn vị"),
    ("v24", "잔", "cốc, ly (đơn vị đồ uống)", "Số Thuần Hàn & Đơn vị"),
    ("v25", "반찬", "món ăn kèm, đồ ăn phụ", "Từ vựng EPS bổ sung"),
    ("v26", "국", "canh", "Từ vựng EPS bổ sung"),
    ("v27", "주식", "lương thực chính, món chính", "Từ vựng EPS bổ sung"),
    ("v28", "외식", "việc ăn ngoài hàng", "Từ vựng EPS bổ sung"),
    ("v29", "키오스크", "máy gọi món / thanh toán tự động", "Từ vựng EPS bổ sung"),
    ("v30", "영수증", "hóa đơn, biên lai", "Từ vựng EPS bổ sung"),
    ("v31", "무료", "miễn phí", "Từ vựng EPS bổ sung"),
    ("v32", "메뉴", "thực đơn", "Từ vựng EPS bổ sung"),
    ("v33", "주문하다", "đặt món, gọi món", "Từ vựng EPS bổ sung"),
    ("v34", "계산하다", "tính tiền", "Từ vựng EPS bổ sung"),
    ("v35", "젓가락", "đôi đũa", "Từ vựng EPS bổ sung"),
    ("v36", "숟가락", "cái thìa, muỗng", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ đếm số lượng & gọi món '주세요'
GRAMMAR_ITEMS = [
    ("g01", "Cho tôi 1 ly cà phê.", "커피 한 잔 주세요.", "하나 đổi thành 한 trước 잔"),
    ("g02", "Cho tôi 2 ly cà phê.", "커피 두 잔 주세요.", "둘 đổi thành 두 trước 잔"),
    ("g03", "Cho tôi 3 cái bánh mì.", "빵 세 개 주세요.", "셋 đổi thành 세 trước 개"),
    ("g04", "Cho tôi 4 chai nước.", "물 네 병 주세요.", "넷 đổi thành 네 trước 병"),
    ("g05", "Cho tôi 5 quả táo.", "사과 다섯 개 주세요.", "Số 5 giữ nguyên 다섯"),
    ("g06", "Cho tôi 1 bát cơm.", "밥 한 공기 주세요.", "Đơn vị bát cơm dùng 공기"),
    ("g07", "Cho tôi 1 tô cơm trộn.", "비빔밥 한 그릇 주세요.", "Đơn vị tô cơm trộn dùng 그릇"),
    ("g08", "Cho tôi 2 tô canh kim chi.", "김치찌개 두 그릇 주세요.", "Đơn vị tô canh dùng 그릇"),
    ("g09", "Cho tôi 1 đĩa thịt bò xào ngọt.", "불고기 한 접시 주세요.", "Đơn vị đĩa thức ăn dùng 접시"),
    ("g10", "Cho tôi 2 đĩa thịt lợn xào chua ngọt.", "탕수육 두 접시 주세요.", "둘 đổi thành 두 trước 접시"),
    ("g11", "Làm ơn cho tôi xin chút nước.", "물 좀 주세요.", "좀 làm câu yêu cầu mềm mại, lịch sự hơn"),
    ("g12", "Cho tôi 2 ly cà phê và 1 cái bánh kem.", "커피 두 잔하고 케이크 한 개 주세요.", "Dùng 하고 nối hai món trong văn nói"),
    ("g13", "Có 4 học sinh.", "학생 네 명이 있어요.", "넷 đổi thành 네 trước đơn vị 명"),
    ("g14", "Xin mời vào. Quý khách dùng gì ạ?", "어서 오세요. 뭐 드시겠어요?", "Câu chào hỏi quen thuộc ở quán ăn"),
    ("g15", "Chúc ngon miệng ạ.", "맛있게 드세요.", "Lời chúc lịch sự trước khi dùng bữa"),
]

# Tab 4: 14 câu bẫy tiểu từ nối '과' vs '와'
PARTICLE_ITEMS = [
    ("1", "빵 ( ? ) 우유를 샀어요.", "과", "빵 có 받침 ㅇ -> dùng 과."),
    ("2", "주스 ( ? ) 우유를 마셔요.", "와", "주스 không có 받침 -> dùng 와."),
    ("3", "편의점 ( ? ) 식당이 있어요.", "과", "편의점 có 받침 ㅁ -> dùng 과."),
    ("4", "날씨 ( ? ) 계절을 공부해요.", "와", "날씨 không có 받침 -> dùng 와."),
    ("5", "김밥 ( ? ) 라면을 주문했어요.", "과", "김밥 có 받침 ㅂ -> dùng 과."),
    ("6", "피자 ( ? ) 치킨이 맛있어요.", "와", "피자 không có 받침 -> dùng 와."),
    ("7", "비빔밥 ( ? ) 불고기를 좋아해요.", "과", "비빔밥 có 받침 ㅂ -> dùng 과."),
    ("8", "우동 ( ? ) 자장면을 먹어요.", "과", "우동 có 받침 ㅇ -> dùng 과."),
    ("9", "사과 ( ? ) 과자를 샀어요.", "와", "사과 không có 받침 -> dùng 와."),
    ("10", "숟가락 ( ? ) 젓가락을 주세요.", "과", "숟가락 có 받침 ㄱ -> dùng 과."),
    ("11", "의자 ( ? ) 책상이 있어요.", "와", "의자 không có 받침 -> dùng 와."),
    ("12", "가방 ( ? ) 우산이 있어요.", "과", "가방 có 받침 ㅇ -> dùng 과."),
    ("13", "어머니 ( ? ) 아버지께서 계세요.", "와", "어머니 không có 받침 -> dùng 와."),
    ("14", "할아버지 ( ? ) 할머니께서 집에 계세요.", "와", "할아버지 không có 받침 -> dùng 와."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "③ Tranh cơm cuộn rong biển", "김밥입니다 nghĩa là 'Đây là cơm cuộn rong biển', tương ứng với tranh ③."),
    ("2", "③ 음식", "김치찌개 (canh kim chi) thuộc nhóm 음식 (món ăn). 날씨: thời tiết, 가구: đồ nội thất, 도시: thành phố."),
    ("3", "③ 편의점과 식당이 있어요.", "편의점 có 받침 ㅁ -> dùng 과 (편의점과 식당이 있어요, ③ đúng). ① 주스와; ② 김밥과; ④ 우동과."),
    ("4", "③ 잔", "Đơn vị đếm ly / cốc cà phê là 잔 (한 잔 = 1 ly). 명: người, 권: quyển sách, 개: cái (đồ vật)."),
    ("5", "② 키오스크를 이용하면 주문이 편리합니다.", "Đoạn văn nói dùng 키오스크 rất tiện lợi (편리합니다) nên ② đúng."),
    ("6", "① 한 그릇", "하나 rút gọn thành 한 trước đơn vị 그릇 (tô/bát lớn) -> 비빔밥 한 그릇 주세요 (① đúng)."),
    ("7", "① 물 네 병하고 빵 두 개 주세요.", "넷 rút gọn thành 네 (네 병) và 둘 rút gọn thành 두 (두 개) nên ① đúng."),
    ("8", "① 반찬", "Kim chi (김치) và rau trộn (나물) là các món ăn kèm (반찬) thường được phục vụ miễn phí ở quán ăn Hàn Quốc."),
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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 1 (BẢN MỚI) - BÀI 9: 음식 주문 (GỌI MÓN ĂN)", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 9", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE MÓN ĂN & ĐƠN VỊ ĐẾM (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 62, 116])

    # Phần 2
    section_title(f"PHẦN 2: TỪ VỰNG MÓN ĂN, SỐ THUẦN HÀN & ĐƠN VỊ ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 46, 82, 50])

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ ĐẾM SỐ LƯỢNG & GỌI MÓN '주세요' ({len(GRAMMAR_ITEMS)} THẺ)")
    rows_p3 = [
        (str(i), prompt, kr_back, note)
        for i, (_code, prompt, kr_back, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn", "Giải thích"], rows_p3, [12, 56, 62, 60])

    # Phần 4
    section_title("PHẦN 4: BẪY TIỂU TỪ NỐI '과' VS '와' (14 CÂU)")
    rows_p4 = [(num, q, ans, exp) for num, q, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 74, 24, 80])

    # Phần 5
    section_title("PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích chi tiết"], rows_p5, [12, 74, 104])

    out_pdf = PDF_DIR / "Dap_an_Bai_9_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
