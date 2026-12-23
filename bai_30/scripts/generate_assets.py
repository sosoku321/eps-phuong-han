# -*- coding: utf-8 -*-
import asyncio
import re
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

# Tab 1: 12 câu luyện nghe Thể thao & Làn sóng Hallyu
LISTENING_ITEMS = [
    ("q01", "관중", "khán giả (xem trực tiếp tại sân)", "관중 là khán giả (xem trực tiếp tại sân), khác với 관중석 (khán đài / ghế ngồi khán giả)."),
    ("q02", "관중석", "khán đài / ghế ngồi khán giả", "관중석 là khán đài / ghế ngồi dành cho khán giả."),
    ("q03", "응원단", "đội cổ vũ", "응원단 là đội cổ vũ, khác với 응원가 (bài hát cổ vũ)."),
    ("q04", "응원가", "bài hát cổ vũ", "응원가 là bài hát cổ vũ trong sân thi đấu."),
    ("q05", "입장권", "vé vào cửa", "입장권 là vé vào cửa xem thi đấu hoặc biểu diễn."),
    ("q06", "예매하다", "đặt vé trước", "예매하다 là đặt mua vé trước (qua ứng dụng hoặc trang web)."),
    ("q07", "K-팝", "nhạc pop Hàn Quốc", "K-팝 là nhạc pop Hàn Quốc, khác với K-댄스 (nhảy K-pop)."),
    ("q08", "K-댄스", "nhảy K-pop", "K-댄스 là điệu nhảy / vũ đạo K-pop."),
    ("q09", "K-뷰티", "làm đẹp / mỹ phẩm Hàn Quốc", "K-뷰티 là xu hướng làm đẹp và mỹ phẩm Hàn Quốc."),
    ("q10", "K-푸드", "ẩm thực Hàn Quốc", "K-푸드 là ẩm thực Hàn Quốc."),
    ("q11", "따라 추다", "nhảy theo", "따라 추다 là nhảy theo (động tác/vũ đạo), khác với 따라 부르다 (hát theo)."),
    ("q12", "따라 부르다", "hát theo", "따라 부르다 là hát theo (lời bài hát)."),
]

# Tab 2: 41 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; không phiên âm [...])
VOCAB_ITEMS = [
    # Xem thi đấu thể thao (13 thẻ)
    ("v01", "경기장", "sân vận động / sân thi đấu", "Xem thi đấu thể thao"),
    ("v02", "관람하다", "xem, thưởng thức (thi đấu, biểu diễn)", "Xem thi đấu thể thao"),
    ("v03", "관중", "khán giả (xem trực tiếp tại sân)", "Xem thi đấu thể thao"),
    ("v04", "관중석", "khán đài / ghế ngồi khán giả", "Xem thi đấu thể thao"),
    ("v05", "프로 팀", "đội tuyển chuyên nghiệp", "Xem thi đấu thể thao"),
    ("v06", "응원단", "đội cổ vũ", "Xem thi đấu thể thao"),
    ("v07", "응원가", "bài hát cổ vũ", "Xem thi đấu thể thao"),
    ("v08", "응원하다", "cổ vũ", "Xem thi đấu thể thao"),
    ("v09", "유니폼", "đồng phục thi đấu", "Xem thi đấu thể thao"),
    ("v10", "팬 클럽", "câu lạc bộ người hâm mộ", "Xem thi đấu thể thao"),
    ("v11", "입장권", "vé vào cửa", "Xem thi đấu thể thao"),
    ("v12", "예매하다", "đặt vé trước", "Xem thi đấu thể thao"),
    ("v13", "인기", "sự yêu thích / độ nổi tiếng", "Xem thi đấu thể thao"),
    # Làn sóng Hallyu (16 thẻ)
    ("v14", "K-팝", "nhạc pop Hàn Quốc", "Làn sóng Hallyu"),
    ("v15", "K-댄스", "nhảy K-pop", "Làn sóng Hallyu"),
    ("v16", "K-드라마", "phim truyền hình Hàn Quốc", "Làn sóng Hallyu"),
    ("v17", "K-푸드", "ẩm thực Hàn Quốc", "Làn sóng Hallyu"),
    ("v18", "K-뷰티", "làm đẹp / mỹ phẩm Hàn Quốc", "Làn sóng Hallyu"),
    ("v19", "K-웹툰", "truyện tranh mạng Hàn Quốc", "Làn sóng Hallyu"),
    ("v20", "K-예능", "chương trình giải trí Hàn Quốc", "Làn sóng Hallyu"),
    ("v21", "가수", "ca sĩ", "Làn sóng Hallyu"),
    ("v22", "아이돌", "thần tượng", "Làn sóng Hallyu"),
    ("v23", "배우", "diễn viên", "Làn sóng Hallyu"),
    ("v24", "인기를 끌다", "thu hút sự yêu thích / nổi tiếng", "Làn sóng Hallyu"),
    ("v25", "영향을 주다", "gây ảnh hưởng, tác động", "Làn sóng Hallyu"),
    ("v26", "따라 추다", "nhảy theo", "Làn sóng Hallyu"),
    ("v27", "따라 부르다", "hát theo", "Làn sóng Hallyu"),
    ("v28", "가사", "lời bài hát", "Làn sóng Hallyu"),
    ("v29", "단체", "nhóm, tập thể", "Làn sóng Hallyu"),
    # Từ vựng EPS bổ sung (12 thẻ)
    ("v30", "대중문화", "văn hóa đại chúng", "Từ vựng EPS bổ sung"),
    ("v31", "한류", "làn sóng Hàn Quốc (Hallyu)", "Từ vựng EPS bổ sung"),
    ("v32", "콘서트", "buổi hòa nhạc / concert", "Từ vựng EPS bổ sung"),
    ("v33", "안무", "vũ đạo, động tác nhảy", "Từ vựng EPS bổ sung"),
    ("v34", "화려한 무대", "sân khấu hoành tráng, rực rỡ", "Từ vựng EPS bổ sung"),
    ("v35", "해외", "nước ngoài, hải ngoại", "Từ vựng EPS bổ sung"),
    ("v36", "흥미진진하다", "hấp dẫn, kịch tính", "Từ vựng EPS bổ sung"),
    ("v37", "실감 나는 연기", "diễn xuất chân thực", "Từ vựng EPS bổ sung"),
    ("v38", "영상", "hình ảnh, video", "Từ vựng EPS bổ sung"),
    ("v39", "화장품", "mỹ phẩm", "Từ vựng EPS bổ sung"),
    ("v40", "구매하다", "mua sắm", "Từ vựng EPS bổ sung"),
    ("v41", "속상하다", "buồn bực, tiếc nuối", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-는/(으)ㄴ 것 같다' & '-기 쉽다/어렵다'
GRAMMAR_ITEMS = [
    ("g01", "Hình như bây giờ trời đang mưa. (오다)", "지금 비가 오는 것 같아요.", "오다 là động từ → + 는 것 같아요."),
    ("g02", "Có vẻ cầu thủ kia rất nổi tiếng. (인기가 많다)", "저 선수는 인기가 많은 것 같아요.", "많다 là tính từ có 받침 → + 은 것 같아요."),
    ("g03", "Dạo này có vẻ Jaya rất bận. (바쁘다)", "자야 씨가 요즘 많이 바쁜 것 같아요.", "바쁘다 là tính từ không có 받침 → + ㄴ 것 같아요."),
    ("g04", "Có vẻ giày hơi nhỏ một chút. (작다)", "신발이 조금 작은 것 같아요.", "작다 là tính từ có 받침 → + 은 것 같아요."),
    ("g05", "Chắc bây giờ anh ấy đang ngủ. (자다)", "지금 자는 것 같아요.", "자다 là động từ → + 는 것 같아요."),
    ("g06", "Hình như Dara hay mặc quần jean. (입다)", "다라 씨는 청바지를 자주 입는 것 같아요.", "입다 là động từ → + 는 것 같아요."),
    ("g07", "Có vẻ bóng chày chuyên nghiệp ở Hàn rất thú vị. (재미있다)", "한국의 프로 야구는 재미있는 것 같아요.", "재미있다 luôn cộng -는 것 같아요."),
    ("g08", "Có vẻ ở đó hơi xa. (멀다)", "거기는 조금 먼 것 같아요.", "멀다 là tính từ có 받침 ㄹ → bỏ ㄹ + ㄴ 것 같아요."),
    ("g09", "Khó tìm được nhà có tiền thuê tháng rẻ. (구하다)", "월세가 싼 집을 구하기 어려워요.", "Gắn -기 어렵다 trực tiếp sau gốc động từ 구하다."),
    ("g10", "Món ăn nào dễ làm vậy? (만들다)", "만들기 쉬운 음식이 뭐예요?", "Gắn -기 쉽다 sau gốc 만들다."),
    ("g11", "Bài hát này khó hát theo. (따라 부르다)", "이 노래는 따라 부르기 어려워요.", "Gắn -기 어려워요 sau gốc 부르다."),
    ("g12", "Điệu nhảy này dễ nhảy theo. (따라 추다)", "이 춤은 따라 추기 쉬워요.", "Gắn -기 쉬워요 sau gốc 추다."),
    ("g13", "Vì trời mưa nên khó lái xe. (운전하다)", "비가 와서 운전하기 어려워요.", "Gắn -기 어려워요 sau gốc 운전하다."),
    ("g14", "Vì nhà gần nên đi làm rất tiện. (출근하다)", "집이 가까워서 출근하기 편해요.", "Mở rộng -기 + 편하다 (tiện lợi)."),
    ("g15", "Công viên này rất thích hợp để đi dạo. (산책하다)", "이 공원은 산책하기 좋아요.", "Mở rộng -기 + 좋다 (tốt, thích hợp)."),
]

# Tab 4: 14 câu bẫy chia đuôi '-는/(으)ㄴ 것 같다'
PARTICLE_ITEMS = [
    ("1", "지금 비가 ( ? ). [오다]", "-는 것 같다", "오다 là động từ → 오는 것 같다."),
    ("2", "신발이 조금 ( ? ). [작다]", "-은 것 같다", "작다 là tính từ có 받침 → 작은 것 같다."),
    ("3", "자야 씨가 요즘 많이 ( ? ). [바쁘다]", "-ㄴ 것 같다", "바쁘다 là tính từ không có 받침 → 바쁜 것 같다."),
    ("4", "한국의 프로 야구는 정말 ( ? ). [재미있다]", "-는 것 같다", "재미있다 luôn cộng -는 것 같다."),
    ("5", "저 선수는 인기가 ( ? ). [많다]", "-은 것 같다", "많다 là tính từ có 받침 → 많은 것 같다."),
    ("6", "칼로 씨가 지금 ( ? ). [자다]", "-는 것 같다", "자다 là động từ → 자는 것 같다."),
    ("7", "이 옷이 아주 ( ? ). [예쁘다]", "-ㄴ 것 같다", "예쁘다 là tính từ không có 받침 → 예쁜 것 같다."),
    ("8", "다라 씨는 청바지를 자주 ( ? ). [입다]", "-는 것 같다", "입다 là động từ → 입는 것 같다."),
    ("9", "역에서 집이 조금 ( ? ). [멀다]", "-ㄴ 것 같다", "멀다 là tính từ có 받침 ㄹ → bỏ ㄹ + ㄴ → 먼 것 같다."),
    ("10", "자야 씨는 K-드라마를 자주 ( ? ). [보다]", "-는 것 같다", "보다 là động từ → 보는 것 같다."),
    ("11", "동료가 지금 기분이 ( ? ). [좋다]", "-은 것 같다", "좋다 là tính từ có 받침 → 좋은 것 같다."),
    ("12", "요즘 닛차난 씨는 K-팝 음악을 ( ? ). [듣다]", "-는 것 같다", "듣다 là động từ → 듣는 것 같다."),
    ("13", "김밥이 정말 ( ? ). [맛있다]", "-는 것 같다", "맛있다 luôn cộng -는 것 같다."),
    ("14", "오늘 날씨가 조금 ( ? ). [흐리다]", "-ㄴ 것 같다", "흐리다 là tính từ không có 받침 → 흐린 것 같다."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "④ 자야 씨는 K-드라마를 자주 보는 것 같아요.", "④ đúng vì 보다 là động từ → + -는 것 같아요. (① 와면 → 오면; ② 나쁘다 là tính từ không dùng -지 마세요; ③ 내년에 là tương lai nên không dùng -아/어 봤습니다)."),
    ("2", "① K-뷰티", "① K-뷰티 đúng — xu hướng làm đẹp và mỹ phẩm Hàn Quốc (nhiều người du lịch Hàn Quốc mua 화장품)."),
    ("3", "③ 표를 예매할 수 없었습니다", "③ 표를 예매할 수 없었습니다 đúng — không thể đặt mua vé trước nên không đi xem concert được và thấy tiếc nuối (속상했습니다)."),
    ("4", "④ 재미있는 것 같습니다", "④ 재미있는 것 같습니다 đúng — có vẻ rất thú vị (phù hợp với 즐거운 주말이었습니다)."),
    ("5", "④ 한류는 한국 문화의 매력을 세계에 알리고 있습니다.", "④ đúng — khớp câu đầu tiên của đoạn văn: 한류는 한국 문화의 다양성과 매력을 세계에 알리는 데 큰 역할을 합니다."),
    ("6", "① 따라 부르기", "① 따라 부르기 đúng — cấu trúc -기 쉽다/어렵다 (dễ hát theo)."),
    ("7", "① 월세가 싼 집을 구하기 어려워요.", "① đúng — 구하다 + -기 어려워요. (② sai cấu trúc; ③ 재미있다 → 재미있는; ④ 많다 → 많은)."),
    ("8", "① 관중", "① 관중 đúng — khán giả trong sân vận động mặc đồng phục và hát bài cổ vũ."),
]


def strip_parens(text: str) -> str:
    return re.sub(r"\s*\([^)]*\)", "", text).strip()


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
        tasks.append((strip_parens(kr), voice, AUDIO_DIR / f"{code}.mp3"))

    for idx, (code, kr, _vi, _grp) in enumerate(VOCAB_ITEMS, start=1):
        voice = VOICE_FEMALE if idx % 2 == 1 else VOICE_MALE
        tasks.append((strip_parens(kr), voice, AUDIO_DIR / f"{code}.mp3"))

    for idx, (code, _prompt, kr_back, _note) in enumerate(GRAMMAR_ITEMS, start=1):
        voice = VOICE_FEMALE if idx % 2 == 1 else VOICE_MALE
        tasks.append((strip_parens(kr_back), voice, AUDIO_DIR / f"{code}.mp3"))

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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 1 (BẢN MỚI) - BÀI 30: 한국의 대중문화", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 30", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE THỂ THAO & LÀN SÓNG HALLYU (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 74, 104])

    # Phần 2
    section_title(f"PHẦN 2: XEM THI ĐẤU THỂ THAO, LÀN SÓNG HALLYU & TỪ VỰNG EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 50, 76, 52])

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-는/(으)ㄴ 것 같다' & '-기 쉽다/어렵다' ({len(GRAMMAR_ITEMS)} THẺ)")
    rows_p3 = [
        (str(i), prompt, kr_back, note)
        for i, (_code, prompt, kr_back, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn", "Giải thích"], rows_p3, [12, 62, 62, 54])

    # Phần 4
    section_title(f"PHẦN 4: BẪY CHIA ĐUÔI '-는/(으)ㄴ 것 같다' ({len(PARTICLE_ITEMS)} CÂU)")
    rows_p4 = [(num, sent, ans, exp) for num, sent, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 70, 28, 80])

    # Phần 5
    section_title(f"PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK ({len(READING_ITEMS)} CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p5, [12, 68, 110])

    out_pdf = PDF_DIR / "Dap_an_Bai_30_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
