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

# Tab 1: 12 câu luyện nghe Văn hóa nhà ở & Ẩm thực
LISTENING_ITEMS = [
    ("q01", "대문", "cổng chính", "대문 nghĩa là cổng chính của nhà truyền thống 한옥, khác với 현관문 (cửa ra vào căn hộ)."),
    ("q02", "현관문", "cửa ra vào căn hộ", "현관문 nghĩa là cửa ra vào căn hộ chung cư 아파트."),
    ("q03", "마당", "sân nhà", "마당 là sân nhà (ngoài trời), khác với 마루 (sàn gỗ sinh hoạt chung)."),
    ("q04", "마루", "sàn gỗ sinh hoạt chung", "마루 là sàn gỗ sinh hoạt chung trong nhà truyền thống 한옥."),
    ("q05", "온돌", "hệ thống sưởi sàn truyền thống", "온돌 là hệ thống sưởi sàn truyền thống của Hàn Quốc."),
    ("q06", "난방", "sưởi ấm", "난방 là sưởi ấm (khi trời lạnh), trái nghĩa với 냉방 (làm mát)."),
    ("q07", "숟가락", "thìa / muỗng", "숟가락 là thìa/muỗng (dùng ăn cơm và canh), khác với 젓가락 (đũa)."),
    ("q08", "젓가락", "đũa", "젓가락 là đũa (dùng gắp món ăn kèm 반찬)."),
    ("q09", "생선구이", "cá nướng", "생선구이 là cá nướng, khác với 생선회 (cá sống)."),
    ("q10", "생선회", "cá sống", "생선회 là cá sống (gỏi cá)."),
    ("q11", "오곡밥", "cơm ngũ cốc", "오곡밥 là cơm ngũ cốc, thường ăn vào ngày rằm tháng Giêng (정월대보름)."),
    ("q12", "팥죽", "cháo đậu đỏ", "팥죽 là cháo đậu đỏ, thường ăn vào ngày Đông chí (동지)."),
]

# Tab 2: 54 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; không phiên âm [...])
VOCAB_ITEMS = [
    # Văn hóa nhà ở (18 thẻ)
    ("v01", "지붕", "mái nhà", "Văn hóa nhà ở"),
    ("v02", "담", "tường bao / hàng rào", "Văn hóa nhà ở"),
    ("v03", "대문", "cổng chính", "Văn hóa nhà ở"),
    ("v04", "마당", "sân nhà", "Văn hóa nhà ở"),
    ("v05", "마루", "sàn gỗ sinh hoạt chung", "Văn hóa nhà ở"),
    ("v06", "방문", "cửa phòng", "Văn hóa nhà ở"),
    ("v07", "방바닥", "nền / sàn phòng", "Văn hóa nhà ở"),
    ("v08", "온돌", "hệ thống sưởi sàn truyền thống", "Văn hóa nhà ở"),
    ("v09", "한옥", "nhà truyền thống Hàn Quốc", "Văn hóa nhà ở"),
    ("v10", "거실", "phòng khách", "Văn hóa nhà ở"),
    ("v11", "베란다", "ban công / hiên phơi đồ", "Văn hóa nhà ở"),
    ("v12", "현관", "lối vào nhà", "Văn hóa nhà ở"),
    ("v13", "현관문", "cửa ra vào căn hộ", "Văn hóa nhà ở"),
    ("v14", "답답하다", "ngột ngạt, bí bách", "Văn hóa nhà ở"),
    ("v15", "마음에 들다", "ưng ý, vừa lòng", "Văn hóa nhà ở"),
    ("v16", "난방", "sưởi ấm", "Văn hóa nhà ở"),
    ("v17", "둘러보다", "xem quanh, tham quan", "Văn hóa nhà ở"),
    ("v18", "아파트", "căn hộ chung cư", "Văn hóa nhà ở"),
    # Văn hóa ẩm thực (24 thẻ)
    ("v19", "한식", "món ăn Hàn Quốc", "Văn hóa ẩm thực"),
    ("v20", "밥", "cơm", "Văn hóa ẩm thực"),
    ("v21", "국", "canh", "Văn hóa ẩm thực"),
    ("v22", "반찬", "món ăn kèm", "Văn hóa ẩm thực"),
    ("v23", "깍두기", "kim chi củ cải", "Văn hóa ẩm thực"),
    ("v24", "김", "rong biển lá", "Văn hóa ẩm thực"),
    ("v25", "생선구이", "cá nướng", "Văn hóa ẩm thực"),
    ("v26", "숟가락", "thìa / muỗng", "Văn hóa ẩm thực"),
    ("v27", "젓가락", "đũa", "Văn hóa ẩm thực"),
    ("v28", "생일", "sinh nhật", "Văn hóa ẩm thực"),
    ("v29", "미역국", "canh rong biển", "Văn hóa ẩm thực"),
    ("v30", "정월대보름", "rằm tháng Giêng", "Văn hóa ẩm thực"),
    ("v31", "오곡밥", "cơm ngũ cốc", "Văn hóa ẩm thực"),
    ("v32", "동지", "Đông chí", "Văn hóa ẩm thực"),
    ("v33", "팥죽", "cháo đậu đỏ", "Văn hóa ẩm thực"),
    ("v34", "복날", "ngày nóng nhất mùa hè", "Văn hóa ẩm thực"),
    ("v35", "삼계탕", "gà hầm sâm", "Văn hóa ẩm thực"),
    ("v36", "예전", "ngày xưa", "Văn hóa ẩm thực"),
    ("v37", "포크", "nĩa", "Văn hóa ẩm thực"),
    ("v38", "특별하다", "đặc biệt", "Văn hóa ẩm thực"),
    ("v39", "날", "ngày", "Văn hóa ẩm thực"),
    ("v40", "생선회", "cá sống", "Văn hóa ẩm thực"),
    ("v41", "죽", "cháo", "Văn hóa ẩm thực"),
    ("v42", "대접하다", "chiêu đãi", "Văn hóa ẩm thực"),
    # Từ vựng EPS bổ sung (12 thẻ)
    ("v43", "식사 예절", "phép tắc khi ăn uống", "Từ vựng EPS bổ sung"),
    ("v44", "어른", "người lớn, bậc bề trên", "Từ vựng EPS bổ sung"),
    ("v45", "아랫사람", "người nhỏ tuổi hơn, bậc dưới", "Từ vựng EPS bổ sung"),
    ("v46", "배려하다", "quan tâm, nhường nhịn, chu đáo", "Từ vựng EPS bổ sung"),
    ("v47", "수저", "muỗng và đũa (nói chung)", "Từ vựng EPS bổ sung"),
    ("v48", "밥그릇", "bát / chén cơm", "Từ vựng EPS bổ sung"),
    ("v49", "국그릇", "bát / tô canh", "Từ vựng EPS bổ sung"),
    ("v50", "개인별", "theo từng cá nhân riêng biệt", "Từ vựng EPS bổ sung"),
    ("v51", "나눠 먹다", "ăn chung, chia nhau ăn", "Từ vựng EPS bổ sung"),
    ("v52", "덜어 먹다", "múc ra chén / đĩa riêng để ăn", "Từ vựng EPS bổ sung"),
    ("v53", "냉방", "làm mát", "Từ vựng EPS bổ sung"),
    ("v54", "예절에 어긋나다", "trái với phép tắc", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-아도/어도 되다' & '-는데/(으)ㄴ데'
GRAMMAR_ITEMS = [
    ("g01", "Tôi ngồi ở ghế này được không? (앉다)", "이 의자에 좀 앉아도 돼요?", "앉다 có nguyên âm ㅏ → + 아도 돼요."),
    ("g02", "Nếu trời tối thì bật đèn lên cũng được. (켜다)", "어두우면 불을 켜도 돼요.", "켜다 có nguyên âm ㅕ → + 어도 돼요."),
    ("g03", "Nếu lạnh thì đóng cửa sổ lại cũng được. (닫다)", "추우면 창문을 닫아도 돼요.", "닫다 có nguyên âm ㅏ → + 아도 돼요."),
    ("g04", "Nếu thấy ngột ngạt thì ra sân cũng được. (나가다)", "답답하면 마당에 나가도 돼요.", "나가다 có nguyên âm ㅏ → + 아도 돼요."),
    ("g05", "Nếu mệt thì nằm xuống sàn phòng cũng được. (눕다)", "피곤하면 방바닥에 누워도 돼요.", "눕다 bất quy tắc ㅂ đổi thành 우 → 누워도 돼요."),
    ("g06", "Hơi nóng một chút, mở cửa sổ được không? (열다)", "좀 더운데 창문을 열어도 돼요?", "열다 có nguyên âm ㅕ → + 어도 돼요."),
    ("g07", "Chụp ảnh trong rạp phim được không? (찍다)", "극장에서 사진을 찍어도 돼요?", "찍다 có nguyên âm ㅣ → + 어도 돼요."),
    ("g08", "Tôi tham quan nhà một chút được không? (구경하다)", "집 구경 좀 해도 돼요?", "Đuôi 하다 → 해도 돼요."),
    ("g09", "Sàn gỗ thì rộng nhưng phòng thì chật. (넓다)", "마루는 넓은데 방은 좁아요.", "넓다 là tính từ có 받침 → + 은데."),
    ("g10", "Tteokbokki cay nhưng kimbap không cay. (맵다)", "떡볶이는 매운데 김밥은 안 매워요.", "맵다 bất quy tắc ㅂ đổi thành 우 → 매운데."),
    ("g11", "Tuần này bận nhưng tuần sau rảnh. (바쁘다)", "이번 주는 바쁜데 다음 주는 한가해요.", "바쁘다 là tính từ không có 받침 → + ㄴ데."),
    ("g12", "Thứ Bảy đi làm nhưng Chủ nhật không đi làm. (출근하다)", "토요일은 출근하는데 일요일은 출근을 안 해요.", "출근하다 là động từ → + 는데."),
    ("g13", "Gà rán tôi thích nhưng canh gà hầm sâm tôi không thích. (좋아하다)", "치킨은 좋아하는데 삼계탕은 안 좋아해요.", "좋아하다 là động từ → + 는데."),
    ("g14", "Cá nướng tôi ăn nhưng cá sống tôi không ăn. (먹다)", "생선구이는 먹는데 생선회는 안 먹어요.", "먹다 là động từ → + 는데."),
    ("g15", "Ở Hàn Quốc rong biển rẻ nhưng ở quê tôi rong biển đắt. (싸다)", "한국에서는 김이 싼데 고향에서는 김이 비싸요.", "싸다 là tính từ không có 받침 → + ㄴ데."),
]

# Tab 4: 14 câu bẫy chia đuôi cho phép '-아도/어도/해도 되다'
PARTICLE_ITEMS = [
    ("1", "이 의자에 좀 ( ? ) 돼요? [앉다]", "-아도", "앉다 có nguyên âm ㅏ → 앉아도."),
    ("2", "사무실 앞에 ( ? ) 돼요? [주차하다]", "-해도", "주차하다 → 주차해도."),
    ("3", "극장에서 사진을 ( ? ) 돼요? [찍다]", "-어도", "찍다 có nguyên âm ㅣ → 찍어도."),
    ("4", "이 빵을 ( ? ) 돼요? [먹다]", "-어도", "먹다 có nguyên âm ㅓ → 먹어도."),
    ("5", "집 구경 좀 ( ? ) 돼요? [구경하다]", "-해도", "구경하다 → 구경해도."),
    ("6", "추우면 창문을 ( ? ) 돼요. [닫다]", "-아도", "닫다 có nguyên âm ㅏ → 닫아도."),
    ("7", "답답하면 마당에 ( ? ) 돼요. [나가다]", "-아도", "나가다 có nguyên âm ㅏ → 나가도."),
    ("8", "여기에서 담배를 ( ? ) 돼요? [피우다]", "-어도", "피우다 → 피워도."),
    ("9", "아파트를 ( ? ) 돼요? [둘러보다]", "-아도", "둘러보다 có nguyên âm ㅗ → 둘러봐도."),
    ("10", "마루에서 차를 ( ? ) 돼요? [마시다]", "-어도", "마시다 có nguyên âm ㅣ → 마셔도."),
    ("11", "소파에 ( ? ) 돼요. [앉다]", "-아도", "앉다 có nguyên âm ㅏ → 앉아도."),
    ("12", "교실에서 ( ? ) 돼요? [운동하다]", "-해도", "운동하다 → 운동해도."),
    ("13", "좀 더운데 창문을 ( ? ) 돼요? [열다]", "-어도", "열다 có nguyên âm ㅕ → 열어도."),
    ("14", "피곤하면 방바닥에 ( ? ) 돼요. [눕다]", "-어도", "눕다 bất quy tắc ㅂ → 누워도."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "④ 사용합니다", "④ 사용합니다 đúng — dùng/sử dụng đũa khi ăn món ăn kèm 반찬."),
    ("2", "① 난방", "① 난방 đúng — trời trở nên se lạnh (쌀쌀해지면) thì phải bật sưởi ấm (난방)."),
    ("3", "④ 극장에서 사진을 찍어도 돼요?", "④ đúng vì 찍다 có nguyên âm ㅣ cộng -어도 돼요. ① sai (앉아도), ② sai (주차해도), ③ sai (피워도)."),
    ("4", "① 마음에 듭니다", "① 마음에 듭니다 đúng — gần nhà mới có công viên để đi dạo và siêu thị cũng gần nên rất ưng ý ngôi nhà mới."),
    ("5", "② 그릇을 들고 먹는 것은 예절에 어긋납니다.", "② đúng vì đoạn văn nói không được cầm bát cơm hay tô canh lên tay để ăn (trái phép tắc). ① sai (người lớn ăn trước), ③ sai (cơm và canh ăn riêng), ④ sai (반찬 ăn bằng đũa)."),
    ("6", "① 미역국", "① 미역국 đúng — người Hàn Quốc ăn canh rong biển vào ngày sinh nhật (생일)."),
    ("7", "① 마루는 넓은데 방은 좁아요.", "① đúng vì 넓다 là tính từ có 받침 cộng -은데 → 넓은데. ③ sai (바쁘다 → 바쁜데), ④ sai (좋아하다 là động từ → 좋아하는데)."),
    ("8", "① 대문", "① 대문 đúng — nhà truyền thống 한옥 có cổng chính 대문, còn chung cư 아파트 có 현관문."),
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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 1 (BẢN MỚI) - BÀI 26: 한국의 주거 문화와 음식 문화", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 26", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE VĂN HÓA NHÀ Ở & ẨM THỰC (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 66, 112])

    # Phần 2
    section_title(f"PHẦN 2: TỪ VỰNG NHÀ Ở, ẨM THỰC & EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 54, 68, 56])

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-아도/어도 되다' & '-는데/(으)ㄴ데' ({len(GRAMMAR_ITEMS)} THẺ)")
    rows_p3 = [
        (str(i), prompt, kr_back, note)
        for i, (_code, prompt, kr_back, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn", "Giải thích"], rows_p3, [12, 60, 62, 56])

    # Phần 4
    section_title(f"PHẦN 4: BẪY CHIA ĐUÔI CHO PHÉP '-아도/어도/해도 되다' ({len(PARTICLE_ITEMS)} CÂU)")
    rows_p4 = [(num, sent, ans, exp) for num, sent, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 72, 22, 84])

    # Phần 5
    section_title(f"PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK ({len(READING_ITEMS)} CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p5, [12, 68, 110])

    out_pdf = PDF_DIR / "Dap_an_Bai_26_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
