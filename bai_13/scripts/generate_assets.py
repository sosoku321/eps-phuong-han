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

# Tab 1: 12 câu luyện nghe hoạt động cuối tuần & tâm trạng
LISTENING_ITEMS = [
    ("q01", "탁구를 치다", "chơi bóng bàn", "탁구를 치다 nghĩa là chơi bóng bàn, mở đầu bằng phụ âm bật hơi ㅌ."),
    ("q02", "헬스를 하다", "tập thể hình (gym)", "헬스를 하다 nghĩa là tập thể hình (gym), mở đầu bằng 헬스."),
    ("q03", "낮잠을 자다", "ngủ trưa", "낮잠을 자다 nghĩa là ngủ trưa (낮잠 = giấc ngủ trưa)."),
    ("q04", "예불을 드리다", "lễ Phật (ở chùa)", "예불을 드리다 nghĩa là lễ Phật (ở chùa 절), khác với 예배를 드리다 (làm lễ ở nhà thờ Tin Lành)."),
    ("q05", "미사를 드리다", "dự thánh lễ (nhà thờ Công giáo)", "미사를 드리다 nghĩa là dự thánh lễ (ở nhà thờ Công giáo 성당)."),
    ("q06", "노래방", "quán hát karaoke", "노래방 là quán hát karaoke (노래 = bài hát), khác với 피시방 (quán nét)."),
    ("q07", "피시방", "quán internet / phòng máy tính", "피시방 là quán internet / phòng máy tính chơi game."),
    ("q08", "한가하다", "rảnh rỗi", "한가하다 nghĩa là rảnh rỗi, trái nghĩa với 바쁘다 (bận rộn)."),
    ("q09", "바쁘다", "bận rộn", "바쁘다 nghĩa là bận rộn, mở đầu bằng phụ âm ㅂ, khác với 기쁘다 (vui mừng)."),
    ("q10", "기쁘다", "vui mừng", "기쁘다 nghĩa là vui mừng, mở đầu bằng phụ âm ㄱ."),
    ("q11", "슬프다", "buồn bã", "슬프다 nghĩa là buồn bã, mở đầu bằng phụ âm ㅅ."),
    ("q12", "심심하다", "buồn chán, nhạt nhẽo", "심심하다 nghĩa là buồn chán, nhạt nhẽo (do không có việc gì làm), khác với 싱싱하다 (tươi ngon)."),
]

# Tab 2: 36 thẻ từ vựng đơn lẻ
VOCAB_ITEMS = [
    ("v01", "축구하다", "đá bóng", "Hoạt động cuối tuần"),
    ("v02", "헬스를 하다", "tập thể hình (gym)", "Hoạt động cuối tuần"),
    ("v03", "탁구를 치다", "chơi bóng bàn", "Hoạt động cuối tuần"),
    ("v04", "고향 사람을 만나다", "gặp người đồng hương", "Hoạt động cuối tuần"),
    ("v05", "고향 음식을 먹다", "ăn món ăn quê hương", "Hoạt động cuối tuần"),
    ("v06", "친구 집을 방문하다", "đến thăm nhà bạn", "Hoạt động cuối tuần"),
    ("v07", "교회에 가다", "đi nhà thờ Tin Lành", "Hoạt động cuối tuần"),
    ("v08", "절에 가다", "đi chùa", "Hoạt động cuối tuần"),
    ("v09", "사원에 가다", "đi thánh đường Hồi giáo", "Hoạt động cuối tuần"),
    ("v10", "기도를 하다", "cầu nguyện", "Hoạt động cuối tuần"),
    ("v11", "낮잠을 자다", "ngủ trưa", "Hoạt động cuối tuần"),
    ("v12", "노래방에서 노래를 부르다", "hát karaoke ở quán hát", "Hoạt động cuối tuần"),
    ("v13", "시간이 있다", "có thời gian", "Trạng thái & Tâm trạng"),
    ("v14", "시간이 없다", "không có thời gian", "Trạng thái & Tâm trạng"),
    ("v15", "일이 많다", "nhiều việc", "Trạng thái & Tâm trạng"),
    ("v16", "일이 적다", "ít việc", "Trạng thái & Tâm trạng"),
    ("v17", "약속이 있다", "có hẹn", "Trạng thái & Tâm trạng"),
    ("v18", "약속이 없다", "không có hẹn", "Trạng thái & Tâm trạng"),
    ("v19", "바쁘다", "bận rộn", "Trạng thái & Tâm trạng"),
    ("v20", "한가하다", "rảnh rỗi", "Trạng thái & Tâm trạng"),
    ("v21", "기쁘다", "vui mừng", "Trạng thái & Tâm trạng"),
    ("v22", "슬프다", "buồn bã", "Trạng thái & Tâm trạng"),
    ("v23", "즐겁다", "vui tươi, thích thú", "Trạng thái & Tâm trạng"),
    ("v24", "심심하다", "buồn chán", "Trạng thái & Tâm trạng"),
    ("v25", "개신교", "đạo Tin Lành", "Từ vựng EPS bổ sung"),
    ("v26", "불교", "đạo Phật / Phật giáo", "Từ vựng EPS bổ sung"),
    ("v27", "천주교", "đạo Thiên Chúa / Công giáo", "Từ vựng EPS bổ sung"),
    ("v28", "이슬람교", "đạo Hồi / Hồi giáo", "Từ vựng EPS bổ sung"),
    ("v29", "성당", "nhà thờ Công giáo", "Từ vựng EPS bổ sung"),
    ("v30", "예배를 드리다", "làm lễ (nhà thờ Tin Lành)", "Từ vựng EPS bổ sung"),
    ("v31", "미사를 드리다", "dự thánh lễ (nhà thờ Công giáo)", "Từ vựng EPS bổ sung"),
    ("v32", "신자", "tín đồ, người theo đạo", "Từ vựng EPS bổ sung"),
    ("v33", "부처님 오신 날", "Lễ Phật Đản", "Từ vựng EPS bổ sung"),
    ("v34", "고장이 나다", "bị hỏng, hư hỏng", "Từ vựng EPS bổ sung"),
    ("v35", "산책하다", "đi dạo", "Từ vựng EPS bổ sung"),
    ("v36", "취미", "sở thích", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-(으)ㄹ 거예요' & '못'
GRAMMAR_ITEMS = [
    ("g01", "Tôi sẽ chơi bóng bàn cùng bạn. (치다)", "친구하고 탁구를 칠 거예요.", "치다 không có 받침 -> gắn ㄹ 거예요."),
    ("g02", "Tôi sẽ ăn món ăn quê hương. (먹다)", "고향 음식을 먹을 거예요.", "먹다 có 받침 ㄱ -> gắn 을 거예요."),
    ("g03", "Tôi sẽ nấu món ăn quê hương. (만들다)", "고향 음식을 만들 거예요.", "만들다 có gốc ㄹ -> giữ nguyên ㄹ rồi gắn 거예요."),
    ("g04", "Tôi sẽ nghe nhạc ở ký túc xá. (듣다)", "기숙사에서 음악을 들을 거예요.", "듣다 chia bất quy tắc ㄷ -> đổi ㄷ thành ㄹ rồi gắn 을 거예요."),
    ("g05", "Tôi sẽ đi bộ ở công viên. (걷다)", "공원에서 걸을 거예요.", "걷다 chia bất quy tắc ㄷ -> đổi ㄷ thành ㄹ rồi gắn 을 거예요."),
    ("g06", "Phương chắc là đang ở công ty. (있다)", "프엉은 지금 회사에 있을 거예요.", "Chủ ngữ ngôi 3: -(으)ㄹ 거예요 diễn tả sự phỏng đoán."),
    ("g07", "Tôi không uống được rượu. (마시다)", "저는 술을 못 마셔요.", "마시다 là động từ thường -> đặt 못 phía trước."),
    ("g08", "Vì bận nên tôi không gặp bạn được. (만나다)", "바빠서 친구를 못 만나요.", "만나다 là động từ thường -> đặt 못 phía trước."),
    ("g09", "Em tôi không đọc được tiếng Hàn. (읽다)", "동생은 한국어를 못 읽어요.", "읽다 là động từ thường -> đặt 못 phía trước."),
    ("g10", "Anh trai tôi không ăn được thịt lợn. (먹다)", "형은 돼지고기를 못 먹어요.", "먹다 là động từ thường -> đặt 못 phía trước."),
    ("g11", "Bàn ủi bị hỏng nên không ủi quần áo được. (다리다)", "다리미가 고장이 나서 옷을 못 다려요.", "다리다 là động từ thường -> đặt 못 phía trước."),
    ("g12", "Vì không có thời gian nên không học bài được. (공부하다)", "시간이 없어서 공부 못 해요.", "공부하다 là Danh từ + 하다 -> tách đôi chèn 못 vào giữa."),
    ("g13", "Vì ốm nên tôi đã không đi làm được. (출근하다)", "아파서 회사에 출근 못 했어요.", "출근하다 là Danh từ + 하다 -> tách đôi chèn 못 vào giữa."),
    ("g14", "Vì trời mưa nên đã không đi dạo được. (산책하다)", "비가 와서 산책 못 했어요.", "산책하다 là Danh từ + 하다 -> tách đôi chèn 못 vào giữa."),
    ("g15", "Vì ngủ muộn nên tôi đã không dậy sớm được. (일어나다)", "늦게 자서 일찍 일어나지 못했어요.", "Dùng -지 못하다 gắn sau gốc động từ (dạng trang trọng hơn 못)."),
]

# Tab 4: 14 câu bẫy vị trí phủ định '못'
PARTICLE_ITEMS = [
    ("1", "저는 ( _______ ).", "술을 못 마셔요", "마시다 là động từ thường -> đặt 못 ngay trước động từ: 술을 못 마셔요."),
    ("2", "시간이 없어서 ( _______ ).", "공부 못 해요", "공부하다 là Danh từ + 하다 -> tách đôi chèn 못 vào giữa: 공부 못 해요."),
    ("3", "바빠서 ( _______ ).", "친구를 못 만나요", "만나다 là động từ thường -> đặt 못 ngay trước động từ: 친구를 못 만나요."),
    ("4", "아파서 회사에 ( _______ ).", "출근 못 했어요", "출근하다 là Danh từ + 하다 -> tách đôi chèn 못 vào giữa: 출근 못 했어요."),
    ("5", "형은 ( _______ ).", "돼지고기를 못 먹어요", "먹다 là động từ thường -> đặt 못 ngay trước động từ: 돼지고기를 못 먹어요."),
    ("6", "비가 와서 ( _______ ).", "산책 못 했어요", "산책하다 là Danh từ + 하다 -> tách đôi chèn 못 vào giữa: 산책 못 했어요."),
    ("7", "다리미가 고장이 나서 ( _______ ).", "옷을 못 다려요", "다리다 là động từ thường -> đặt 못 ngay trước động từ: 옷을 못 다려요."),
    ("8", "일이 많아서 ( _______ ).", "운동 못 해요", "운동하다 là Danh từ + 하다 -> tách đôi chèn 못 vào giữa: 운동 못 해요."),
    ("9", "동생은 ( _______ ).", "한국어를 못 읽어요", "읽다 là động từ thường -> đặt 못 ngay trước động từ: 한국어를 못 읽어요."),
    ("10", "청소기가 고장이 나서 ( _______ ).", "청소 못 했어요", "청소하다 là Danh từ + 하다 -> tách đôi chèn 못 vào giữa: 청소 못 했어요."),
    ("11", "표가 없어서 ( _______ ).", "영화를 못 봤어요", "보다 là động từ thường -> đặt 못 ngay trước động từ: 영화를 못 봤어요."),
    ("12", "너무 바빠서 ( _______ ).", "전화 못 했어요", "전화하다 là Danh từ + 하다 -> tách đôi chèn 못 vào giữa: 전화 못 했어요."),
    ("13", "돈이 없어서 ( _______ ).", "쇼핑 못 했어요", "쇼핑하다 là Danh từ + 하다 -> tách đôi chèn 못 vào giữa: 쇼핑 못 했어요."),
    ("14", "기숙사가 시끄러워서 ( _______ ).", "잠을 못 잤어요", "자다 là động từ thường -> đặt 못 ngay trước động từ: 잠을 못 잤어요."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "② Tranh đang chắp tay cầu nguyện", "기도를 하고 있습니다 nghĩa là 'Đang cầu nguyện', tương ứng với tranh ②."),
    ("2", "④ 기분", "슬프다 (buồn bã) là từ chỉ tâm trạng, cảm xúc -> liên quan đến ④ 기분 (tâm trạng)."),
    ("3", "③ 기숙사에서 음악을 들을 거예요.", "듣다 chia bất quy tắc ㄷ thành 들을 거예요 -> ③ đúng. ① sai (춥네요); ② sai (만드십니다); ④ sai (청소할게요)."),
    ("4", "① 바쁩니다", "Nhiều việc, ít thời gian nghỉ và rất mệt -> ① 바쁩니다 (bận rộn)."),
    ("5", "③ 종교가 없는 사람이 종교를 가진 사람보다 많습니다.", "Đoạn văn nêu rõ số người không theo tôn giáo nhiều hơn người có tôn giáo -> ③ đúng."),
    ("6", "① 칠 거예요", "치다 không có 받침 nên gắn ㄹ 거예요 -> ① 칠 거예요 (sẽ chơi)."),
    ("7", "① 시간이 없어서 숙제를 못 했어요.", "① đúng (숙제하다 tách đôi chèn 못). ② sai vị trí 못; ③ sai (걸을 거예요); ④ sai (không dùng 안 và 못 cùng lúc)."),
    ("8", "① 절", "Tín đồ Phật giáo (불교 신자) đi chùa (① 절) để lễ Phật (예불을 드리다)."),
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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 1 (BẢN MỚI) - BÀI 13: 주말 활동 (HOẠT ĐỘNG CUỐI TUẦN)", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 13", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE HOẠT ĐỘNG CUỐI TUẦN & TÂM TRẠNG (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 62, 116])

    # Phần 2
    section_title(f"PHẦN 2: TỪ VỰNG HOẠT ĐỘNG CUỐI TUẦN, TÂM TRẠNG & EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 50, 78, 50])

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-(으)ㄹ 거예요' & '못' ({len(GRAMMAR_ITEMS)} THẺ)")
    rows_p3 = [
        (str(i), prompt, kr_back, note)
        for i, (_code, prompt, kr_back, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn", "Giải thích"], rows_p3, [12, 56, 62, 60])

    # Phần 4
    section_title("PHẦN 4: BẪY VỊ TRÍ PHỦ ĐỊNH '못' (14 CÂU)")
    rows_p4 = [(num, q, ans, exp) for num, q, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 64, 44, 70])

    # Phần 5
    section_title("PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích chi tiết"], rows_p5, [12, 74, 104])

    out_pdf = PDF_DIR / "Dap_an_Bai_13_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
