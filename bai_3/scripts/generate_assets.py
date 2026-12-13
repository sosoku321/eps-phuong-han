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

# Tab 1: 12 câu luyện nghe & phân biệt từ vựng đồ dùng & địa điểm (q01..q12)
LISTENING_ITEMS = [
    ("q01", "식탁", "Bàn ăn", "식탁 (bàn ăn) kết thúc bằng phụ âm bật hơi ㅌ, khác với 식당 (nhà hàng)."),
    ("q02", "식당", "Nhà hàng", "식당 (nhà hàng) kết thúc bằng 받침 ㅇ ở âm tiết thứ hai, khác với 식탁 (bàn ăn)."),
    ("q03", "침대", "Cái giường", "침대 (cái giường) bắt đầu bằng phụ âm bật hơi ㅊ và có 받침 ㅁ."),
    ("q04", "옷장", "Tủ quần áo", "옷장 (tủ quần áo) bắt đầu bằng nguyên âm 오 và 받침 ㅅ."),
    ("q05", "약국", "Hiệu thuốc", "약국 (hiệu thuốc) bắt đầu bằng nguyên âm 야 và kết thúc bằng 받침 ㄱ."),
    ("q06", "우체국", "Bưu điện", "우체국 (bưu điện) mở đầu bằng nguyên âm tròn môi 우, gồm 3 âm tiết."),
    ("q07", "거실", "Phòng khách", "거실 (phòng khách) mở đầu bằng 거, khác với 화장실 (nhà vệ sinh)."),
    ("q08", "부엌", "Nhà bếp", "부엌 (nhà bếp) có âm tiết thứ hai là 엌 với 받침 ㅋ."),
    ("q09", "세탁기", "Máy giặt", "세탁기 (máy giặt) bắt đầu bằng 세탁 (giặt giũ) + 기 (máy)."),
    ("q10", "냉장고", "Tủ lạnh", "냉장고 (tủ lạnh) kết thúc bằng âm 고, khác với 에어컨 (máy điều hòa)."),
    ("q11", "미용실", "Tiệm làm tóc / salon", "미용실 (tiệm làm tóc/salon) có phụ âm đầu ㅁ, khác với 이용실 (tiệm cắt tóc nam)."),
    ("q12", "편의점", "Cửa hàng tiện lợi", "편의점 (cửa hàng tiện lợi) có âm đầu bật hơi ㅍ, khác với 백화점 (trung tâm thương mại)."),
]

# Tab 2: 46 thẻ từ vựng Đồ nội thất, Địa điểm & EPS bổ sung (v01..v46, 1 từ / 1 thẻ)
VOCAB_ITEMS = [
    ("v01", "에어컨", "máy điều hòa", "Đồ nội thất & Điện tử"),
    ("v02", "침대", "cái giường", "Đồ nội thất & Điện tử"),
    ("v03", "의자", "cái ghế", "Đồ nội thất & Điện tử"),
    ("v04", "책상", "bàn học, bàn làm việc", "Đồ nội thất & Điện tử"),
    ("v05", "옷장", "tủ quần áo", "Đồ nội thất & Điện tử"),
    ("v06", "소파", "ghế sô-pha", "Đồ nội thất & Điện tử"),
    ("v07", "텔레비전", "ti-vi", "Đồ nội thất & Điện tử"),
    ("v08", "전자레인지", "lò vi sóng", "Đồ nội thất & Điện tử"),
    ("v09", "세탁기", "máy giặt", "Đồ nội thất & Điện tử"),
    ("v10", "냉장고", "tủ lạnh", "Đồ nội thất & Điện tử"),
    ("v11", "청소기", "máy hút bụi", "Đồ nội thất & Điện tử"),
    ("v12", "식탁", "bàn ăn", "Đồ nội thất & Điện tử"),
    ("v13", "여기", "ở đây (gần người nói)", "Địa điểm & Chỉ định"),
    ("v14", "거기", "ở đó (gần người nghe)", "Địa điểm & Chỉ định"),
    ("v15", "저기", "ở kia (xa cả hai)", "Địa điểm & Chỉ định"),
    ("v16", "어디", "ở đâu", "Địa điểm & Chỉ định"),
    ("v17", "회사", "công ty", "Địa điểm & Chỉ định"),
    ("v18", "사무실", "văn phòng", "Địa điểm & Chỉ định"),
    ("v19", "식당", "nhà hàng, quán ăn", "Địa điểm & Chỉ định"),
    ("v20", "은행", "ngân hàng", "Địa điểm & Chỉ định"),
    ("v21", "커피숍", "quán cà phê", "Địa điểm & Chỉ định"),
    ("v22", "편의점", "cửa hàng tiện lợi", "Địa điểm & Chỉ định"),
    ("v23", "시장", "chợ", "Địa điểm & Chỉ định"),
    ("v24", "미용실", "tiệm làm tóc, salon", "Địa điểm & Chỉ định"),
    ("v25", "슈퍼마켓", "siêu thị", "Địa điểm & Chỉ định"),
    ("v26", "약국", "hiệu thuốc", "Địa điểm & Chỉ định"),
    ("v27", "병원", "bệnh viện", "Địa điểm & Chỉ định"),
    ("v28", "우체국", "bưu điện", "Địa điểm & Chỉ định"),
    ("v29", "집", "nhà", "Địa điểm & Chỉ định"),
    ("v30", "방", "phòng", "Địa điểm & Chỉ định"),
    ("v31", "화장실", "nhà vệ sinh", "Địa điểm & Chỉ định"),
    ("v32", "거실", "phòng khách", "Địa điểm & Chỉ định"),
    ("v33", "부엌", "nhà bếp", "Địa điểm & Chỉ định"),
    ("v34", "기숙사", "ký túc xá", "Địa điểm & Chỉ định"),
    ("v35", "선풍기", "quạt máy", "Từ vựng EPS bổ sung"),
    ("v36", "이용실", "tiệm cắt tóc nam", "Từ vựng EPS bổ sung"),
    ("v37", "근처", "vùng lân cận, gần đây", "Từ vựng EPS bổ sung"),
    ("v38", "수도권", "vùng thủ đô (Seoul-Incheon-Gyeonggi)", "Từ vựng EPS bổ sung"),
    ("v39", "공업 도시", "thành phố công nghiệp", "Từ vựng EPS bổ sung"),
    ("v40", "국제공항", "sân bay quốc tế", "Từ vựng EPS bổ sung"),
    ("v41", "항구", "bến cảng", "Từ vựng EPS bổ sung"),
    ("v42", "세탁실", "phòng giặt ủi (trong ký túc xá)", "Từ vựng EPS bổ sung"),
    ("v43", "화장대", "bàn trang điểm", "Từ vựng EPS bổ sung"),
    ("v44", "신발장", "tủ giày", "Từ vựng EPS bổ sung"),
    ("v45", "가스레인지", "bếp ga", "Từ vựng EPS bổ sung"),
    ("v46", "전기밥솥", "nồi cơm điện", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '이/가 있어요, 없어요' & Hỏi vị trí (g01..g15)
GRAMMAR_ITEMS = [
    ("g01", "Có cái giường.", "침대가 있어요.", "침대 không có 받침 -> 가 있어요."),
    ("g02", "Không có tủ quần áo.", "옷장이 없어요.", "옷장 có 받침 ㅇ -> 이 없어요."),
    ("g03", "Có máy điều hòa không?", "에어컨이 있어요?", "Lên giọng cuối câu để hỏi."),
    ("g04", "Không, không có máy điều hòa.", "아니요, 에어컨이 없어요.", "에어컨 có 받침 ㄴ -> 이 없어요."),
    ("g05", "Trong phòng có bàn. Cũng có cả ghế nữa.", "방에 책상이 있어요. 의자도 있어요.", "Tiểu từ 도 (cũng) thay thế cho 이/가."),
    ("g06", "Wangmin đang ở trong văn phòng.", "왕민은 사무실에 있어요.", "에 chỉ nơi tồn tại của người / vật."),
    ("g07", "Ở phòng khách có ghế sô-pha.", "거실에 소파가 있어요.", "[Địa điểm]에 [Đồ vật]이/가 있어요."),
    ("g08", "Ở nhà bếp có tủ lạnh.", "부엌에 냉장고가 있어요.", "냉장고 không có 받침 -> 가 있어요."),
    ("g09", "Bạn Nitchanan đang ở đâu?", "닛차난 씨는 어디에 있어요?", "Hỏi vị trí: 어디에 있어요?"),
    ("g10", "Bạn ấy đang ở bệnh viện.", "병원에 있어요.", "Trả lời ngắn gọn: [Địa điểm]에 있어요."),
    ("g11", "Ở ký túc xá có máy giặt không?", "기숙사에 세탁기가 있어요?", "세탁기 không có 받침 -> 가 있어요."),
    ("g12", "Ở cửa hàng tiện lợi có lò vi sóng.", "편의점에 전자레인지가 있어요.", "전자레인지 không có 받침 -> 가 있어요."),
    ("g13", "Đây là đâu vậy?", "여기는 어디예요?", "Dùng 여기 cho địa điểm (khác với 이것)."),
    ("g14", "Đây là phòng giặt ủi.", "여기는 세탁실이에요.", "세탁실 có 받침 ㄹ -> 이에요."),
    ("g15", "Vâng, tổ trưởng. Tôi đã hiểu rồi ạ.", "네, 반장님. 알겠습니다.", "Câu phản hồi chuẩn khi nhận chỉ thị ở công xưởng."),
]

# Tab 4: 14 câu bẫy tiểu từ '이' vs '가' trước '있어요 / 없어요'
PARTICLE_ITEMS = [
    ("1", "방에 책상 ( ? ).", "이 있어요/없어요", "책상 có 받침 ㅇ -> dùng 이 있어요/없어요."),
    ("2", "거실에 소파 ( ? ).", "가 있어요/없어요", "소파 không có 받침 -> dùng 가 있어요/없어요."),
    ("3", "부엌에 냉장고 ( ? ).", "가 있어요/없어요", "냉장고 không có 받침 -> dùng 가 있어요/없어요."),
    ("4", "방에 옷장 ( ? ).", "이 있어요/없어요", "옷장 có 받침 ㅇ -> dùng 이 있어요/없어요."),
    ("5", "거실에 텔레비전 ( ? ).", "이 있어요/없어요", "텔레비전 có 받침 ㄴ -> dùng 이 있어요/없어요."),
    ("6", "기숙사에 침대 ( ? ).", "가 있어요/없어요", "침대 không có 받침 -> dùng 가 있어요/없어요."),
    ("7", "사무실에 에어컨 ( ? ).", "이 있어요/없어요", "에어컨 có 받침 ㄴ -> dùng 이 있어요/없어요."),
    ("8", "편의점에 전자레인지 ( ? ).", "가 있어요/없어요", "전자레인지 không có 받침 -> dùng 가 있어요/없어요."),
    ("9", "집에 세탁기 ( ? ).", "가 있어요/없어요", "세탁기 không có 받침 -> dùng 가 있어요/없어요."),
    ("10", "부엌에 식탁 ( ? ).", "이 있어요/없어요", "식탁 có 받침 ㄱ -> dùng 이 있어요/없어요."),
    ("11", "방에 선풍기 ( ? ).", "가 있어요/없어요", "선풍기 không có 받침 -> dùng 가 있어요/없어요."),
    ("12", "부엌에 전기밥솥 ( ? ).", "이 있어요/없어요", "전기밥솥 có 받침 ㅌ -> dùng 이 있어요/없어요."),
    ("13", "사무실에 의자 ( ? ).", "가 있어요/없어요", "의자 không có 받침 -> dùng 가 있어요/없어요."),
    ("14", "근처에 약국 ( ? ).", "이 있어요/없어요", "약국 có 받침 ㄱ -> dùng 이 있어요/없어요."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "① 의자입니다.", "Hình vẽ cái ghế -> Chọn ① 의자입니다. (② cái bàn, ③ cái giường, ④ tủ quần áo)."),
    ("2", "③ 가구", "소파 (ghế sô-pha) là đồ nội thất -> Chọn ③ 가구 (đồ nội thất)."),
    ("3", "③ 다라 씨는 회사에 있어요.", "에 đi với 있어요 chỉ vị trí tồn tại. (① 옷장가->이, ② 농부이->가, ④ 식당에 밥을->식당에서)."),
    ("4", "④ 미용실", "Tóc quá dài, ngày mai đi cắt tóc (머리를 자르러) thì đến tiệm làm tóc -> Chọn ④ 미용실."),
    ("5", "③ 관광객들은 아름다운 해변을 보려고 부산을 찾습니다.", "Đoạn văn nêu rõ Busan có bãi biển đẹp và nhiều khách du lịch tìm đến."),
    ("6", "① 가 없어요", "냉장고 không có 받침 nên dùng tiểu từ 가 trước 없어요 -> Chọn ① 가 없어요."),
    ("7", "① 부엌에 식탁이 있어요.", "식탁 có 받침 ㄱ nên dùng 이 있어요 -> Chọn ①. (② 식탁가->이, ③ 사무실예요->이에요, ④ 선풍기이->가)."),
    ("8", "① 선풍기", "Trời nóng (더워서) nên bật quạt máy (선풍기) và điều hòa (에어컨) -> Chọn ① 선풍기."),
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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 1 (BẢN MỚI) - BÀI 3: 위치와 장소 (VỊ TRÍ VÀ ĐỊA ĐIỂM)", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 3", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE & PHÂN BIỆT TỪ VỰNG ĐỒ DÙNG & ĐỊA ĐIỂM (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 56, 122])

    # Phần 2
    section_title(f"PHẦN 2: ĐỒ NỘI THẤT, ĐỊA ĐIỂM & TỪ VỰNG EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 52, 76, 50])

    # Phần 3
    section_title("PHẦN 3: PHẢN XẠ '이/가 있어요, 없어요' & HỎI VỊ TRÍ (15 THẺ)")
    rows_p3 = [
        (str(i), vi, f"{kr}\n{note}")
        for i, (_code, vi, kr, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Gợi ý / Tình huống", "Câu tiếng Hàn chuẩn & Giải thích"], rows_p3, [12, 72, 106])

    # Phần 4
    section_title("PHẦN 4: BẪY TIỂU TỪ '이' vs '가' (TRƯỚC 있어요/없어요) (14 CÂU)")
    rows_p4 = [(num, q, ans, exp) for num, q, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 58, 36, 84])

    # Phần 5
    section_title("PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích chi tiết"], rows_p5, [12, 74, 104])

    out_pdf = PDF_DIR / "Dap_an_Bai_3_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
