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

# Tab 1: 12 câu luyện nghe Ký túc xá & Nhà ăn công ty
LISTENING_ITEMS = [
    ("q01", "규칙을 지키다", "tuân thủ nội quy", "규칙을 지키다 là tuân thủ nội quy, trái nghĩa với 규칙을 어기다 (vi phạm nội quy)."),
    ("q02", "규칙을 어기다", "vi phạm nội quy", "규칙을 어기다 là vi phạm nội quy, không tuân theo quy định."),
    ("q03", "세탁실", "phòng giặt", "세탁실 là phòng giặt, khác với 샤워실 (phòng tắm) và 조리실 (phòng nấu ăn)."),
    ("q04", "샤워실", "phòng tắm", "샤워실 là phòng tắm."),
    ("q05", "조리실", "phòng nấu ăn", "조리실 là phòng nấu ăn chung trong ký túc xá."),
    ("q06", "복도", "hành lang", "복도 là hành lang, khác với 계단 (cầu thang)."),
    ("q07", "배식대", "quầy phát / lấy thức ăn", "배식대 là quầy phát / lấy thức ăn trong nhà ăn công ty."),
    ("q08", "식수대", "khu vực lấy nước uống", "식수대 là khu vực lấy nước uống."),
    ("q09", "퇴식구", "nơi trả khay ăn", "퇴식구 là nơi trả khay ăn sau khi ăn xong."),
    ("q10", "식권", "phiếu ăn", "식권 là phiếu ăn mua trước để dùng tại nhà ăn công ty."),
    ("q11", "식판", "khay đựng cơm", "식판 là khay đựng cơm (đựng cơm, canh và món ăn kèm)."),
    ("q12", "식단표", "bảng thực đơn", "식단표 là bảng thực đơn theo ngày/tuần."),
]

# Tab 2: 42 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; không phiên âm [...])
VOCAB_ITEMS = [
    # Ký túc xá (14 thẻ)
    ("v01", "방", "phòng", "Ký túc xá"),
    ("v02", "복도", "hành lang", "Ký túc xá"),
    ("v03", "계단", "cầu thang", "Ký túc xá"),
    ("v04", "출입문", "cửa ra vào", "Ký túc xá"),
    ("v05", "세탁실", "phòng giặt", "Ký túc xá"),
    ("v06", "샤워실", "phòng tắm", "Ký túc xá"),
    ("v07", "조리실", "phòng nấu ăn", "Ký túc xá"),
    ("v08", "공용", "dùng chung", "Ký túc xá"),
    ("v09", "관리인", "người quản lý", "Ký túc xá"),
    ("v10", "규칙을 지키다", "tuân thủ nội quy", "Ký túc xá"),
    ("v11", "규칙을 어기다", "vi phạm nội quy", "Ký túc xá"),
    ("v12", "다른", "khác", "Ký túc xá"),
    ("v13", "데려오다", "dẫn ai tới", "Ký túc xá"),
    ("v14", "혼자", "một mình", "Ký túc xá"),
    # Nhà ăn công ty (16 thẻ)
    ("v15", "구내식당", "nhà ăn công ty", "Nhà ăn công ty"),
    ("v16", "배식대", "quầy phát / lấy thức ăn", "Nhà ăn công ty"),
    ("v17", "식수대", "khu vực lấy nước uống", "Nhà ăn công ty"),
    ("v18", "퇴식구", "nơi trả khay ăn", "Nhà ăn công ty"),
    ("v19", "식단표", "bảng thực đơn", "Nhà ăn công ty"),
    ("v20", "식권", "phiếu ăn", "Nhà ăn công ty"),
    ("v21", "식판", "khay đựng cơm", "Nhà ăn công ty"),
    ("v22", "담다", "múc vào, gắp vào (khay/bát)", "Nhà ăn công ty"),
    ("v23", "놓다", "đặt / để", "Nhà ăn công ty"),
    ("v24", "도시락", "hộp cơm", "Nhà ăn công ty"),
    ("v25", "미리", "trước", "Nhà ăn công ty"),
    ("v26", "할인되다", "được giảm giá", "Nhà ăn công ty"),
    ("v27", "나오다", "ra món", "Nhà ăn công ty"),
    ("v28", "쓰다", "sử dụng", "Nhà ăn công ty"),
    ("v29", "끼리", "cùng nhau (trong nhóm)", "Nhà ăn công ty"),
    ("v30", "가지다", "có / mang", "Nhà ăn công ty"),
    # Từ vựng EPS bổ sung (12 thẻ)
    ("v31", "회사 시설", "cơ sở vật chất công ty", "Từ vựng EPS bổ sung"),
    ("v32", "사용 수칙", "quy tắc sử dụng", "Từ vựng EPS bổ sung"),
    ("v33", "편의 시설", "tiện ích / cơ sở tiện nghi", "Từ vựng EPS bổ sung"),
    ("v34", "체력단련실", "phòng tập thể lực / phòng gym", "Từ vựng EPS bổ sung"),
    ("v35", "불쾌감", "cảm giác khó chịu", "Từ vựng EPS bổ sung"),
    ("v36", "이어폰을 끼다", "đeo tai nghe", "Từ vựng EPS bổ sung"),
    ("v37", "전등", "bóng đèn, đèn chiếu sáng", "Từ vựng EPS bổ sung"),
    ("v38", "냉·난방기", "máy điều hòa nóng lạnh", "Từ vựng EPS bổ sung"),
    ("v39", "청결하다", "sạch sẽ, vệ sinh", "Từ vựng EPS bổ sung"),
    ("v40", "게시판", "bảng thông báo", "Từ vựng EPS bổ sung"),
    ("v41", "치우다", "dọn dẹp", "Từ vựng EPS bổ sung"),
    ("v42", "문화적 배경", "nền tảng văn hóa", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-잖아요' & '-아/어 놓다'
GRAMMAR_ITEMS = [
    ("g01", "Đêm đừng chạy máy giặt. Ồn ào lắm mà. (시끄럽다)", "밤에는 세탁기를 돌리지 마세요. 시끄럽잖아요.", "Gắn trực tiếp -잖아요 sau gốc tính từ 시끄럽다."),
    ("g02", "Lát nữa hãy ra ngoài nhé? Giờ tan làm đông người mà. (많다)", "좀 이따 나갈까요? 퇴근 시간에는 사람이 많잖아요.", "Gắn -잖아요 sau gốc 많다."),
    ("g03", "Lúc nãy tổ trưởng vào kho rồi mà. (가시다)", "아까 반장님이 창고에 가셨잖아요.", "Quá khứ -셨- kết hợp -잖아요."),
    ("g04", "Phải chuẩn bị thêm đồ ăn. Hôm nay đông khách mà. (많다)", "음식을 더 준비해야 돼요. 오늘은 손님이 많잖아요.", "Gắn -잖아요 sau 많다."),
    ("g05", "Hãy mặc quần áo ấm vào. Trời lạnh mà. (춥다)", "옷을 따뜻하게 입으세요. 날씨가 춥잖아요.", "Gắn trực tiếp -잖아요 sau gốc 춥다."),
    ("g06", "Không được đâu. Có phòng nấu ăn chung mà. (있다)", "안 돼요. 공용 조리실이 있잖아요.", "Gắn -잖아요 sau 있다."),
    ("g07", "Nghỉ sớm đi. Sáng sớm đi làm mà. (출근하다)", "얼른 쉬세요. 아침 일찍 출근하잖아요.", "Gắn -잖아요 sau 출근하다."),
    ("g08", "Nếu đến muộn thì phải gọi điện, đúng không? (되다)", "늦으면 전화해야 되잖아요?", "Dùng câu hỏi -잖아요? để tìm sự đồng tình."),
    ("g09", "Sau khi ăn cơm tôi đã lau sẵn bàn ăn rồi. (닦다)", "밥을 먹은 후에 식탁을 닦아 놓았어요.", "닦다 có nguyên âm ㅏ → + 아 놓았어요."),
    ("g10", "Ăn xong hãy mở sẵn cửa sổ nhé. (열다)", "식사 후에는 창문을 좀 열어 놓으세요.", "열다 có nguyên âm ㅕ → + 어 놓으세요."),
    ("g11", "Tôi đã đặt sẵn vé máy bay để về quê rồi. (예약하다)", "고향에 가려고 비행기 표를 예약해 놓았어요.", "Đuôi 하다 → 해 놓았어요."),
    ("g12", "Tôi đã mua sẵn giấy vệ sinh và bột giặt rồi. (사다)", "휴지하고 세제를 사 놓았어요.", "사다 lược ㅏ trùng → 사 놓았어요."),
    ("g13", "Tôi đã cho sẵn đồ bảo hộ của Carlo vào trong túi rồi. (넣다)", "칼로 씨 작업복은 가방 안에 넣어 놓았어요.", "넣다 có nguyên âm ㅓ → + 어 놓았어요."),
    ("g14", "Bên ngoài nhiều bụi nên tôi đã đóng sẵn cửa sổ rồi. (닫다)", "밖에 먼지가 많아서 창문을 닫아 놓았어요.", "닫다 có nguyên âm ㅏ → + 아 놓았어요."),
    ("g15", "Hôm nay tôi đến sớm nên đã dọn dẹp sẵn xưởng rồi. (청소하다)", "오늘 좀 일찍 와서 작업장을 청소해 놓았어요.", "Đuôi 하다 → 해 놓았어요."),
]

# Tab 4: 14 câu bẫy chia đuôi '-아/어/해 놓다'
PARTICLE_ITEMS = [
    ("1", "구내식당 식권을 미리 ( ? ). [사다]", "-아 놓다", "사다 lược ㅏ trùng → 사 놓았어요."),
    ("2", "식사 후에는 창문을 좀 ( ? ). [열다]", "-어 놓다", "열다 có nguyên âm ㅕ → 열어 놓았어요."),
    ("3", "밥을 먹은 후에 식탁을 깨끗하게 ( ? ). [닦다]", "-아 놓다", "닦다 có nguyên âm ㅏ → 닦아 놓았어요."),
    ("4", "고향에 가려고 비행기 표를 ( ? ). [예약하다]", "-해 놓다", "예약하다 → 예약해 놓았어요."),
    ("5", "작업복을 가방 안에 ( ? ). [넣다]", "-어 놓다", "넣다 có nguyên âm ㅓ → 넣어 놓았어요."),
    ("6", "밖에 먼지가 많아서 창문을 ( ? ). [닫다]", "-아 놓다", "닫다 có nguyên âm ㅏ → 닫아 놓았어요."),
    ("7", "오늘 좀 일찍 와서 작업장을 ( ? ). [청소하다]", "-해 놓다", "청소하다 → 청소해 놓았어요."),
    ("8", "식당 아주머니가 식단표를 게시판에 ( ? ). [붙이다]", "-어 놓다", "붙이다 → 붙여 놓았어요."),
    ("9", "오늘 점심은 맛있는 불고기를 ( ? ). [준비하다]", "-해 놓다", "준비하다 → 준비해 놓았어요."),
    ("10", "다른 사람을 위해 자리를 깨끗이 ( ? ). [치우다]", "-어 놓다", "치우다 → 치워 놓았어요."),
    ("11", "창고에 물건을 많이 ( ? ). [쌓다]", "-아 놓다", "쌓다 có nguyên âm ㅏ → 쌓아 놓았어요."),
    ("12", "반찬을 그릇에 ( ? ). [담다]", "-아 놓다", "담다 có nguyên âm ㅏ → 담아 놓았어요."),
    ("13", "작업 도구를 상자 안에 ( ? ). [정리하다]", "-해 놓다", "정리하다 → 정리해 놓았어요."),
    ("14", "메모지에 전화번호를 ( ? ). [적다]", "-어 놓다", "적다 có nguyên âm ㅓ → 적어 놓았어요."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "② (Hình minh họa: 퇴식구)", "② 퇴식구 (nơi trả khay ăn) đúng. (① 배식대: quầy phát thức ăn; ③ 조리실: phòng nấu ăn; ④ 식수대: khu lấy nước uống)."),
    ("2", "① (Hình minh họa: 반찬을 담다)", "① đúng — đang múc/gắp món ăn kèm vào bát (그릇에 반찬을 담고 있습니다)."),
    ("3", "① 기차표를 예약해 놓았어요.", "① 예약해 놓았어요 đúng (예약하다 → 예약해 놓았어요). Sai: ② 사아 → 사; ③ 열아 → 열어; ④ 닦어 → 닦아."),
    ("4", "③ 지켜야 합니다", "③ 지켜야 합니다 (phải tuân thủ) đúng — ở ký túc xá chung phải tuân thủ nội quy để không làm phiền người khác."),
    ("5", "④ 휴게실에서 스마트폰을 사용할 때는 이어폰을 껴야 합니다.", "④ đúng — khớp câu đầu đoạn văn: 이어폰을 끼지 않고 스마트폰으로 방송을 보면 안 됩니다."),
    ("6", "① 시끄럽잖아요", "① 시끄럽잖아요 (ồn ào lắm mà) đúng — lý do ban đêm không nên chạy máy giặt."),
    ("7", "① 식권을 미리 사 놓았어요.", "① 사 놓았어요 đúng (사다 lược ㅏ trùng). Sai: ② 사아 → 사; ③ 닫어 → 닫아; ④ 넣아 → 넣어."),
    ("8", "① 퇴식구", "① 퇴식구 (nơi trả khay ăn) đúng — ăn xong phải mang khay ăn ra đặt ở 퇴식구."),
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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 2 (BẢN MỚI) - BÀI 32: 회사 시설 이용", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 32", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE KÝ TÚC XÁ & NHÀ ĂN CÔNG TY (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 74, 104])

    # Phần 2
    section_title(f"PHẦN 2: KÝ TÚC XÁ, NHÀ ĂN & TỪ VỰNG EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 50, 76, 52])

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-잖아요' & '-아/어 놓다' ({len(GRAMMAR_ITEMS)} THẺ)")
    rows_p3 = [
        (str(i), prompt, kr_back, note)
        for i, (_code, prompt, kr_back, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn", "Giải thích"], rows_p3, [12, 62, 62, 54])

    # Phần 4
    section_title(f"PHẦN 4: BẪY CHIA ĐUÔI '-아/어/해 놓다' ({len(PARTICLE_ITEMS)} CÂU)")
    rows_p4 = [(num, sent, ans, exp) for num, sent, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 70, 28, 80])

    # Phần 5
    section_title(f"PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK ({len(READING_ITEMS)} CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p5, [12, 68, 110])

    out_pdf = PDF_DIR / "Dap_an_Bai_32_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
