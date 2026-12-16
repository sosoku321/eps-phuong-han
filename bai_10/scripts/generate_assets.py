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

# Tab 1: 12 câu luyện nghe trạng thái & mua sắm
LISTENING_ITEMS = [
    ("q01", "싱싱하다", "tươi ngon", "싱싱하다 nghĩa là tươi ngon (trái cây, rau củ), trái nghĩa với 상하다 (bị hỏng)."),
    ("q02", "상하다", "bị hỏng, ôi thiu", "상하다 nghĩa là bị hỏng, ôi thiu, mở đầu bằng 상."),
    ("q03", "가볍다", "nhẹ", "가볍다 nghĩa là nhẹ, trái nghĩa với 무겁다 (nặng)."),
    ("q04", "무겁다", "nặng", "무겁다 nghĩa là nặng, mở đầu bằng 무."),
    ("q05", "교환하다", "đổi hàng", "교환하다 nghĩa là đổi hàng (tương đương 바꾸다), mở đầu bằng 교."),
    ("q06", "환불하다", "hoàn tiền, trả lại hàng", "환불하다 nghĩa là hoàn tiền, trả lại hàng, mở đầu bằng 환."),
    ("q07", "포장하다", "đóng gói, gói quà", "포장하다 nghĩa là đóng gói, gói quà, mở đầu bằng 포."),
    ("q08", "계산하다", "tính tiền, thanh toán", "계산하다 nghĩa là tính tiền, thanh toán."),
    ("q09", "값을 깎다", "mặc cả, giảm giá", "값을 깎다 nghĩa là mặc cả, giảm giá."),
    ("q10", "사만 오천 원", "45.000 won", "사만 오천 원 là 45.000 won (사만 = 40.000, 오천 = 5.000)."),
    ("q11", "이만 삼천 원", "23.000 won", "이만 삼천 원 là 23.000 won (이만 = 20.000, 삼천 = 3.000)."),
    ("q12", "신용카드", "thẻ tín dụng", "신용카드 nghĩa là thẻ tín dụng, khác với 현금 (tiền mặt) và 상품권 (phiếu quà tặng)."),
]

# Tab 2: 36 thẻ từ vựng đơn lẻ
VOCAB_ITEMS = [
    ("v01", "크다", "to, lớn", "Trạng thái & Kích thước"),
    ("v02", "작다", "nhỏ, bé", "Trạng thái & Kích thước"),
    ("v03", "많다", "nhiều", "Trạng thái & Kích thước"),
    ("v04", "적다", "ít", "Trạng thái & Kích thước"),
    ("v05", "가볍다", "nhẹ", "Trạng thái & Kích thước"),
    ("v06", "무겁다", "nặng", "Trạng thái & Kích thước"),
    ("v07", "싱싱하다", "tươi ngon", "Trạng thái & Kích thước"),
    ("v08", "상하다", "bị hỏng, ôi thiu", "Trạng thái & Kích thước"),
    ("v09", "싸다", "rẻ", "Trạng thái & Kích thước"),
    ("v10", "비싸다", "đắt, mắc", "Trạng thái & Kích thước"),
    ("v11", "길다", "dài", "Trạng thái & Kích thước"),
    ("v12", "짧다", "ngắn", "Trạng thái & Kích thước"),
    ("v13", "지폐", "tiền giấy", "Tiền tệ & Mua sắm"),
    ("v14", "동전", "tiền xu", "Tiền tệ & Mua sắm"),
    ("v15", "현금", "tiền mặt", "Tiền tệ & Mua sắm"),
    ("v16", "신용카드", "thẻ tín dụng", "Tiền tệ & Mua sắm"),
    ("v17", "상품권", "phiếu quà tặng", "Tiền tệ & Mua sắm"),
    ("v18", "가격", "giá cả", "Tiền tệ & Mua sắm"),
    ("v19", "값을 깎다", "mặc cả, giảm giá", "Tiền tệ & Mua sắm"),
    ("v20", "계산하다", "tính tiền", "Tiền tệ & Mua sắm"),
    ("v21", "넣다", "bỏ vào", "Tiền tệ & Mua sắm"),
    ("v22", "포장하다", "đóng gói", "Tiền tệ & Mua sắm"),
    ("v23", "교환하다", "đổi hàng", "Tiền tệ & Mua sắm"),
    ("v24", "환불하다", "hoàn tiền, trả hàng", "Tiền tệ & Mua sắm"),
    ("v25", "무인 판매점", "cửa hàng không người bán", "Từ vựng EPS bổ sung"),
    ("v26", "무인결제기", "máy thanh toán tự động", "Từ vựng EPS bổ sung"),
    ("v27", "할인 행사", "chương trình giảm giá, khuyến mãi", "Từ vựng EPS bổ sung"),
    ("v28", "생필품", "nhu yếu phẩm hàng ngày", "Từ vựng EPS bổ sung"),
    ("v29", "컵라면", "mì ly, mì cốc", "Từ vựng EPS bổ sung"),
    ("v30", "포도", "quả nho", "Từ vựng EPS bổ sung"),
    ("v31", "상자", "thùng, hộp", "Từ vựng EPS bổ sung"),
    ("v32", "한 벌", "một bộ (đơn vị đếm quần áo)", "Từ vựng EPS bổ sung"),
    ("v33", "티셔츠", "áo phông, áo thun", "Từ vựng EPS bổ sung"),
    ("v34", "운동화", "giày thể thao", "Từ vựng EPS bổ sung"),
    ("v35", "모바일 결제", "thanh toán di động", "Từ vựng EPS bổ sung"),
    ("v36", "사전 결제", "thanh toán trước", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-네요' & '-아/어/해 주세요'
GRAMMAR_ITEMS = [
    ("g01", "Quả dưa hấu to thật đấy! (크다)", "수박이 정말 크네요.", "Gắn -네요 trực tiếp sau gốc tính từ"),
    ("g02", "Trái cây tươi ngon quá nhỉ! (싱싱하다)", "과일이 싱싱하네요.", "Gắn -네요 trực tiếp sau gốc tính từ"),
    ("g03", "Chiếc quần hơi dài nhỉ! (길다)", "바지가 좀 기네요.", "Gốc kết thúc bằng ㄹ: lược bỏ ㄹ rồi gắn -네요"),
    ("g04", "Nấu món ăn Hàn Quốc giỏi quá! (만들다)", "한국 음식을 잘 만드네요.", "Gốc kết thúc bằng ㄹ: lược bỏ ㄹ rồi gắn -네요"),
    ("g05", "Hôm nay gió thổi nhiều quá! (불다)", "오늘 바람이 많이 부네요.", "Gốc kết thúc bằng ㄹ: lược bỏ ㄹ rồi gắn -네요"),
    ("g06", "Quả dưa hấu này đắt quá nhỉ! (비싸다)", "이 수박은 비싸네요.", "Gắn -네요 sau gốc tính từ"),
    ("g07", "Làm ơn giảm giá một chút giúp tôi. (깎다)", "좀 깎아 주세요.", "깎다 có nguyên âm ㅏ -> + 아 주세요"),
    ("g08", "Hãy đóng cửa sổ giúp tôi. (닫다)", "창문을 닫아 주세요.", "닫다 có nguyên âm ㅏ -> + 아 주세요"),
    ("g09", "Hãy bỏ vào túi giấy giúp tôi. (넣다)", "종이 가방에 넣어 주세요.", "넣다 có nguyên âm ㅓ -> + 어 주세요"),
    ("g10", "Hãy rửa dâu tây giúp tôi một chút. (씻다)", "딸기를 좀 씻어 주세요.", "씻다 có nguyên âm ㅣ -> + 어 주세요"),
    ("g11", "Chiếc hộp nặng. Hãy cầm giúp tôi một chút. (들다)", "상자가 무거워요. 좀 들어 주세요.", "들다 có nguyên âm ㅡ -> + 어 주세요"),
    ("g12", "Quần nhỏ. Hãy đổi giúp tôi. (바꾸다)", "바지가 작아요. 바꿔 주세요.", "바꾸다: ㅜ + ㅓ gộp thành 바꿔 주세요"),
    ("g13", "Hãy đóng gói giúp tôi. (포장하다)", "포장해 주세요.", "Đuôi 하다 đổi thành 해 주세요"),
    ("g14", "Hãy đổi hàng giúp tôi. (교환하다)", "교환해 주세요.", "Đuôi 하다 đổi thành 해 주세요"),
    ("g15", "Hãy tính tiền giúp tôi. (계산하다)", "계산해 주세요.", "Đuôi 하다 đổi thành 해 주세요"),
]

# Tab 4: 14 câu bẫy đuôi nhờ vả
PARTICLE_ITEMS = [
    ("1", "값이 비싸요. 좀 ( ? ). [깎다]", "-아 주세요", "깎다 có nguyên âm ㅏ -> 깎아 주세요."),
    ("2", "종이 가방에 신발을 ( ? ). [넣다]", "-어 주세요", "넣다 có nguyên âm ㅓ -> 넣어 주세요."),
    ("3", "이 선물을 예쁘게 ( ? ). [포장하다]", "-해 주세요", "포장하다 có đuôi 하다 -> 포장해 주세요."),
    ("4", "날씨가 추워요. 창문을 ( ? ). [닫다]", "-아 주세요", "닫다 có nguyên âm ㅏ -> 닫아 주세요."),
    ("5", "상자가 무거워요. 상자를 좀 ( ? ). [들다]", "-어 주세요", "들다 có nguyên âm ㅡ -> 들어 주세요."),
    ("6", "신발이 작아요. 다른 신발로 ( ? ). [교환하다]", "-해 주세요", "교환하다 có đuôi 하다 -> 교환해 주세요."),
    ("7", "사과를 먹기 전에 물로 ( ? ). [씻다]", "-어 주세요", "씻다 có nguyên âm ㅣ -> 씻어 주세요."),
    ("8", "오렌지가 정말 싸네요. 이것으로 ( ? ). [계산하다]", "-해 주세요", "계산하다 có đuôi 하다 -> 계산해 주세요."),
    ("9", "사무실이 어지러워요. 사무실을 좀 ( ? ). [청소하다]", "-해 주세요", "청소하다 có đuôi 하다 -> 청소해 주세요."),
    ("10", "이 책을 천천히 ( ? ). [읽다]", "-어 주세요", "읽다 có nguyên âm ㅣ -> 읽어 주세요."),
    ("11", "바지가 마음에 안 들어요. 환불 ( ? ). [하다]", "-해 주세요", "환불하다 có đuôi 하다 -> 환불해 주세요."),
    ("12", "방이 너무 더워요. 문을 좀 ( ? ). [열다]", "-어 주세요", "열다 có nguyên âm ㅕ -> 열어 주세요."),
    ("13", "지금은 일해요. 오후에 다시 ( ? ). [전화하다]", "-해 주세요", "전화하다 có đuôi 하다 -> 전화해 주세요."),
    ("14", "사과가 상했어요. 싱싱한 사과로 ( ? ). [바꾸다]", "-어 주세요", "바꾸다 có nguyên âm ㅜ: 바꾸 + 어 주세요 = 바꿔 주세요."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "③ Tranh đồng tiền xu 100 won", "동전입니다 nghĩa là 'Đây là tiền xu', tương ứng với tranh ③ (đồng tiền xu 100 won)."),
    ("2", "② 과일", "딸기 (dâu tây) thuộc nhóm 과일 (trái cây) nên ② đúng. 교통: giao thông, 음료수: đồ uống, 기념일: ngày kỷ niệm."),
    ("3", "④ 한국 음식을 잘 만드네요.", "만들다 có phụ âm cuối ㄹ nên bỏ ㄹ trước -네요 -> 만드네요 (④ đúng)."),
    ("4", "④ 콜라는 한 병을 사면 한 병을 더 줍니다.", "Tờ rơi ghi 콜라 2,900원 (1+1) nghĩa là mua 1 chai tặng thêm 1 chai nên ④ đúng."),
    ("5", "③ 밤에도 무인 판매점에서 물건을 살 수 있습니다.", "Đoạn văn nói cửa hàng mở cửa 24 giờ nên ban đêm vẫn mua đồ được (③ đúng)."),
    ("6", "① 깎아 주세요", "Động từ 깎다 có nguyên âm ㅏ nên chia nhờ vả là 깎아 주세요 (làm ơn giảm giá giúp tôi) -> ① đúng."),
    ("7", "① 바지가 좀 기네요.", "길다 có phụ âm cuối ㄹ nên bỏ ㄹ trước -네요 -> 바지가 좀 기네요 (① đúng)."),
    ("8", "① 무인결제기", "Tại cửa hàng không người bán, khách hàng tự thanh toán bằng máy thanh toán tự động (무인결제기) -> ① đúng."),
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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 1 (BẢN MỚI) - BÀI 10: 물건 구입 (MUA SẮM ĐỒ VẬT)", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 10", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE TRẠNG THÁI & MUA SẮM (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 62, 116])

    # Phần 2
    section_title(f"PHẦN 2: TỪ VỰNG TRẠNG THÁI, MUA SẮM & EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 46, 82, 50])

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-네요' & '-아/어/해 주세요' ({len(GRAMMAR_ITEMS)} THẺ)")
    rows_p3 = [
        (str(i), prompt, kr_back, note)
        for i, (_code, prompt, kr_back, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn", "Giải thích"], rows_p3, [12, 56, 62, 60])

    # Phần 4
    section_title("PHẦN 4: BẪY CHIA ĐUÔI NHỜ VẢ '-아/어/해 주세요' (14 CÂU)")
    rows_p4 = [(num, q, ans, exp) for num, q, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 70, 28, 80])

    # Phần 5
    section_title("PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích chi tiết"], rows_p5, [12, 74, 104])

    out_pdf = PDF_DIR / "Dap_an_Bai_10_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
