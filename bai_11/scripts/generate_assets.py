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

# Tab 1: 12 câu luyện nghe phân loại rác & việc nhà
LISTENING_ITEMS = [
    ("q01", "일반쓰레기", "rác thải thông thường", "일반쓰레기 nghĩa là rác thải thông thường, mở đầu bằng 일반."),
    ("q02", "음식물쓰레기", "rác thải thực phẩm", "음식물쓰레기 nghĩa là rác thải thực phẩm, mở đầu bằng 음식물 (đồ ăn)."),
    ("q03", "재활용품", "đồ tái chế", "재활용품 nghĩa là đồ tái chế (thủy tinh, giấy, lon thiếc, nhựa)."),
    ("q04", "따로 버리다", "phân loại và vứt riêng từng loại", "따로 버리다 nghĩa là phân loại và vứt riêng từng loại."),
    ("q05", "빨래를 널다", "phơi quần áo", "빨래를 널다 nghĩa là phơi quần áo, trái nghĩa với 빨래를 걷다 (thu quần áo)."),
    ("q06", "빨래를 걷다", "thu quần áo", "빨래를 걷다 nghĩa là thu quần áo đã phơi vào."),
    ("q07", "옷을 다리다", "ủi / là quần áo", "옷을 다리다 nghĩa là ủi / là quần áo (dùng bàn ủi 다리미)."),
    ("q08", "옷을 개다", "gấp quần áo", "옷을 개다 nghĩa là gấp quần áo gọn gàng."),
    ("q09", "먼지를 털다", "phủi bụi", "먼지를 털다 nghĩa là phủi bụi (먼지 = bụi)."),
    ("q10", "청소기를 돌리다", "chạy máy hút bụi", "청소기를 돌리다 nghĩa là chạy máy hút bụi, khác với 세탁기를 돌리다 (chạy máy giặt)."),
    ("q11", "밥을 짓다", "nấu cơm", "밥을 짓다 nghĩa là nấu cơm (tương đương 밥을 하다)."),
    ("q12", "설거지를 하다", "rửa bát đĩa", "설거지를 하다 nghĩa là rửa bát đĩa."),
]

# Tab 2: 36 thẻ từ vựng đơn lẻ
VOCAB_ITEMS = [
    ("v01", "일반쓰레기", "rác thải thông thường", "Phân loại rác thải"),
    ("v02", "음식물쓰레기", "rác thải thực phẩm", "Phân loại rác thải"),
    ("v03", "재활용품", "đồ tái chế", "Phân loại rác thải"),
    ("v04", "헌 옷", "quần áo cũ", "Phân loại rác thải"),
    ("v05", "유리", "thủy tinh", "Phân loại rác thải"),
    ("v06", "종이", "giấy", "Phân loại rác thải"),
    ("v07", "캔", "lon thiếc", "Phân loại rác thải"),
    ("v08", "플라스틱", "nhựa", "Phân loại rác thải"),
    ("v09", "쓰레기봉투에 넣다", "bỏ vào túi đựng rác", "Phân loại rác thải"),
    ("v10", "따로 버리다", "vứt riêng từng loại", "Phân loại rác thải"),
    ("v11", "수거함에 버리다", "bỏ vào thùng thu gom", "Phân loại rác thải"),
    ("v12", "쓰레기를 버리다", "vứt rác", "Phân loại rác thải"),
    ("v13", "세탁기를 돌리다", "chạy máy giặt", "Việc nhà & Dụng cụ"),
    ("v14", "빨래를 널다", "phơi quần áo", "Việc nhà & Dụng cụ"),
    ("v15", "빨래를 걷다", "thu quần áo", "Việc nhà & Dụng cụ"),
    ("v16", "옷을 다리다", "ủi / là quần áo", "Việc nhà & Dụng cụ"),
    ("v17", "옷을 개다", "gấp quần áo", "Việc nhà & Dụng cụ"),
    ("v18", "먼지를 털다", "phủi bụi", "Việc nhà & Dụng cụ"),
    ("v19", "정리하다", "sắp xếp, dọn dẹp gọn gàng", "Việc nhà & Dụng cụ"),
    ("v20", "쓸다", "quét (nhà, sân)", "Việc nhà & Dụng cụ"),
    ("v21", "청소기를 돌리다", "chạy máy hút bụi", "Việc nhà & Dụng cụ"),
    ("v22", "닦다", "lau chùi", "Việc nhà & Dụng cụ"),
    ("v23", "밥을 짓다", "nấu cơm", "Việc nhà & Dụng cụ"),
    ("v24", "설거지를 하다", "rửa bát đĩa", "Việc nhà & Dụng cụ"),
    ("v25", "종량제 봉투", "túi đựng rác theo dung tích quy định", "Từ vựng EPS bổ sung"),
    ("v26", "대형 쓰레기", "rác thải cỡ lớn / cồng kềnh", "Từ vựng EPS bổ sung"),
    ("v27", "폐기물 스티커", "tem dán thu phí rác cỡ lớn", "Từ vựng EPS bổ sung"),
    ("v28", "의류 수거함", "thùng thu gom quần áo cũ", "Từ vựng EPS bổ sung"),
    ("v29", "행정복지센터", "trung tâm hành chính phúc lợi", "Từ vựng EPS bổ sung"),
    ("v30", "비닐", "túi ni-lông / nhựa mỏng", "Từ vựng EPS bổ sung"),
    ("v31", "빈 병", "chai rỗng", "Từ vựng EPS bổ sung"),
    ("v32", "물기를 제거하다", "loại bỏ nước / vắt ráo nước", "Từ vựng EPS bổ sung"),
    ("v33", "닭 뼈", "xương gà", "Từ vựng EPS bổ sung"),
    ("v34", "달걀 껍데기", "vỏ trứng", "Từ vựng EPS bổ sung"),
    ("v35", "담요", "cái chăn, mền", "Từ vựng EPS bổ sung"),
    ("v36", "정해진 날짜", "ngày đã được quy định sẵn", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-아야/어야 돼요' & '-(으)ㄹ게요'
GRAMMAR_ITEMS = [
    ("g01", "Lon thiếc và chai thủy tinh phải vứt riêng. (버리다)", "캔하고 유리병은 따로 버려야 돼요.", "버리다: ㅣ + 어 gộp thành 버려야 돼요"),
    ("g02", "Rác thông thường phải bỏ vào túi đựng rác. (넣다)", "일반 쓰레기는 쓰레기봉투에 넣어야 돼요.", "넣다 có nguyên âm ㅓ -> + 어야 돼요"),
    ("g03", "Quần áo cũ phải bỏ vào thùng thu gom. (버리다)", "헌 옷은 수거함에 버려야 돼요.", "버리다 -> 버려야 돼요"),
    ("g04", "Cuối tuần phải dọn dẹp phòng. (청소하다)", "주말에 방을 청소해야 돼요.", "하다 đổi thành 해야 돼요"),
    ("g05", "Bây giờ phải chạy máy giặt. (돌리다)", "지금 세탁기를 돌려야 돼요.", "돌리다: ㅣ + 어 gộp thành 돌려야 돼요"),
    ("g06", "Phải lau cửa sổ. (닦다)", "창문을 닦아야 돼요.", "닦다 có nguyên âm ㅏ -> + 아야 돼요"),
    ("g07", "Phải thu quần áo vào. (걷다)", "빨래를 걷어야 돼요.", "걷다 có nguyên âm ㅓ -> + 어야 돼요"),
    ("g08", "Tôi sẽ nấu cơm. (짓다)", "제가 밥을 지을게요.", "짓다 là bất quy tắc 'ㅅ': bỏ ㅅ rồi cộng 을게요 = 지을게요"),
    ("g09", "Tôi sẽ rửa trái cây. (씻다)", "제가 과일을 씻을게요.", "씻다 chia có quy tắc: giữ nguyên ㅅ rồi cộng 을게요 = 씻을게요"),
    ("g10", "Tôi sẽ thu quần áo giúp bạn. (걷다)", "제가 빨래를 걷을게요.", "걷다 có 받침 -> + 을게요"),
    ("g11", "Tôi sẽ lau cửa sổ. (닦다)", "제가 창문을 닦을게요.", "닦다 có 받침 -> + 을게요"),
    ("g12", "Tôi sẽ nấu món ăn. (만들다)", "제가 음식을 만들게요.", "만들다 có gốc ㄹ: giữ nguyên ㄹ rồi gắn 게요"),
    ("g13", "Tôi sẽ quét sàn nhà. (쓸다)", "제가 바닥을 쓸게요.", "쓸다 có gốc ㄹ: giữ nguyên ㄹ rồi gắn 게요"),
    ("g14", "Tôi sẽ rửa bát đĩa. (설거지하다)", "제가 설거지를 할게요.", "Không có 받침 -> + ㄹ게요"),
    ("g15", "Tôi sẽ gấp quần áo. (개다)", "제가 옷을 갤게요.", "Không có 받침 -> + ㄹ게요"),
]

# Tab 4: 14 câu bẫy chia đuôi hứa hẹn '-(으)ㄹ게요'
PARTICLE_ITEMS = [
    ("1", "제가 밥을 ( ? ). (짓다)", "-을게요", "짓다 là bất quy tắc 'ㅅ': bỏ ㅅ rồi cộng -을게요 -> 지을게요."),
    ("2", "제가 음식을 ( ? ). (만들다)", "-ㄹ게요", "만들다 có 받침 ㄹ -> gắn -ㄹ게요 thành 만들게요."),
    ("3", "제가 빨래를 ( ? ). (걷다)", "-을게요", "걷다 có 받침 ㄷ -> 걷을게요."),
    ("4", "제가 설거지를 ( ? ). (하다)", "-ㄹ게요", "하다 không có 받침 -> 할게요."),
    ("5", "제가 사과를 깨끗이 ( ? ). (씻다)", "-을게요", "씻다 chia có quy tắc, giữ nguyên ㅅ rồi cộng -을게요 -> 씻을게요."),
    ("6", "제가 바닥을 ( ? ). (쓸다)", "-ㄹ게요", "쓸다 có 받침 ㄹ -> 쓸게요."),
    ("7", "제가 창문을 ( ? ). (닦다)", "-을게요", "닦다 có 받침 ㄲ -> 닦을게요."),
    ("8", "제가 쓰레기봉투에 ( ? ). (넣다)", "-을게요", "넣다 có 받침 ㅎ -> 넣을게요."),
    ("9", "제가 방을 ( ? ). (정리하다)", "-ㄹ게요", "정리하다 không có 받침 -> 정리할게요."),
    ("10", "제가 창문을 ( ? ). (열다)", "-ㄹ게요", "열다 có 받침 ㄹ -> 열게요."),
    ("11", "제가 문을 ( ? ). (닫다)", "-을게요", "닫다 có 받침 ㄷ -> 닫을게요."),
    ("12", "제가 옷을 ( ? ). (개다)", "-ㄹ게요", "개다 không có 받침 -> 갤게요."),
    ("13", "제가 신발을 ( ? ). (벗다)", "-을게요", "벗다 chia có quy tắc, giữ nguyên ㅅ -> 벗을게요."),
    ("14", "제가 내일 일찍 ( ? ). (오다)", "-ㄹ게요", "오다 không có 받침 -> 올게요."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "③ Tranh nồi cơm điện", "전기밥솥입니다 nghĩa là 'Đây là nồi cơm điện', tương ứng với tranh ③. ① 프라이팬 (chảo rán), ② 냄비 (nồi nấu canh), ④ 다리미 (bàn ủi)."),
    ("2", "② Tranh đang rửa bát đĩa", "설거지를 하고 있습니다 nghĩa là 'Đang rửa bát đĩa', tương ứng với tranh ②. ① 바닥을 쓸다 (quét nhà), ③ 빨래를 널다 (phơi đồ), ④ 옷을 다리다 (ủi đồ)."),
    ("3", "④ 오전에 세탁기를 돌렸어요.", "세탁기를 돌렸어요 (đã chạy máy giặt) đúng ngữ nghĩa và ngữ pháp (④ đúng). ① sai (quần áo không đi với 읽다); ② sai (máy hút bụi đi với 돌리다); ③ sai (cửa sổ đi với 닦다)."),
    ("4", "② 버릴 겁니다", "Cụm từ đúng là 쓰레기를 버리다 (vứt rác) -> 버릴 겁니다 (② đúng)."),
    ("5", "② 쓰레기는 정해진 봉투에 넣어서 버려야 합니다.", "Đoạn văn nói rác thông thường phải bỏ vào 쓰레기봉투 và rác thực phẩm bỏ vào 음식물 쓰레기봉투 (② đúng)."),
    ("6", "① 따로 버려야 돼요", "Lon thiếc và chai thủy tinh là đồ tái chế nên phải phân loại vứt riêng (따로 버려야 돼요) -> ① đúng."),
    ("7", "① 제가 오늘 저녁에 밥을 지을게요.", "짓다 là bất quy tắc 'ㅅ' nên bỏ ㅅ trước -을게요 -> 지을게요 (① đúng). ③ sai ngôi; ④ sai câu hỏi."),
    ("8", "① 폐기물 스티커", "Khi vứt rác thải cỡ lớn (대형 쓰레기) như bàn, tủ lạnh thì phải dán tem thu phí rác cỡ lớn (폐기물 스티커) -> ① đúng."),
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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 1 (BẢN MỚI) - BÀI 11: 집안일 (VIỆC NHÀ)", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 11", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE PHÂN LOẠI RÁC & VIỆC NHÀ (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 62, 116])

    # Phần 2
    section_title(f"PHẦN 2: TỪ VỰNG PHÂN LOẠI RÁC, VIỆC NHÀ & EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 46, 82, 50])

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-아야/어야 돼요' & '-(으)ㄹ게요' ({len(GRAMMAR_ITEMS)} THẺ)")
    rows_p3 = [
        (str(i), prompt, kr_back, note)
        for i, (_code, prompt, kr_back, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn", "Giải thích"], rows_p3, [12, 56, 62, 60])

    # Phần 4
    section_title("PHẦN 4: BẪY CHIA ĐUÔI HỨA HẸN '-(으)ㄹ게요' (14 CÂU)")
    rows_p4 = [(num, q, ans, exp) for num, q, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 70, 28, 80])

    # Phần 5
    section_title("PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích chi tiết"], rows_p5, [12, 74, 104])

    out_pdf = PDF_DIR / "Dap_an_Bai_11_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
