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

# Tab 1: 12 câu luyện nghe Phép tắc nơi công cộng & Ứng xử
LISTENING_ITEMS = [
    ("q01", "흡연 구역", "khu vực được hút thuốc", "흡연 구역 là khu vực được phép hút thuốc, trái nghĩa với 금연 구역 (khu vực cấm hút thuốc)."),
    ("q02", "금연 구역", "khu vực cấm hút thuốc", "금연 구역 là khu vực cấm hút thuốc."),
    ("q03", "떠들다", "làm ồn, nói chuyện lớn tiếng", "떠들다 là làm ồn, nói chuyện lớn tiếng; khác với 뛰어다니다 (chạy nhảy lung tung)."),
    ("q04", "뛰어다니다", "chạy nhảy lung tung", "뛰어다니다 là chạy nhảy lung tung ở nơi công cộng."),
    ("q05", "무단 횡단을 하다", "sang đường không đúng nơi quy định", "무단 횡단을 하다 là sang đường không đúng nơi quy định (không đi qua vạch kẻ đường 횡단보도)."),
    ("q06", "신호를 위반하다", "vi phạm tín hiệu đèn giao thông", "신호를 위반하다 là vi phạm tín hiệu đèn giao thông."),
    ("q07", "음식물을 반입하다", "mang đồ ăn thức uống vào trong", "음식물을 반입하다 là mang đồ ăn thức uống vào trong (như thư viện, bảo tàng)."),
    ("q08", "전시품을 만지다", "sờ vào hiện vật trưng bày", "전시품을 만지다 là sờ tay vào hiện vật trưng bày."),
    ("q09", "반말을 하다", "nói trống không (không kính ngữ)", "반말을 하다 là nói trống không, không dùng kính ngữ."),
    ("q10", "이름을 부르다", "gọi thẳng tên (người lớn)", "이름을 부르다 là gọi thẳng tên (không nên làm với người lớn tuổi)."),
    ("q11", "코를 풀다", "xì mũi", "코를 풀다 là xì mũi (hành động thất lễ trên bàn ăn ở Hàn Quốc)."),
    ("q12", "소리를 내다", "phát ra tiếng động lớn", "소리를 내다 là phát ra tiếng động lớn (khi nhai hoặc ăn uống)."),
]

# Tab 2: 45 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; không phiên âm [...])
VOCAB_ITEMS = [
    # Phép tắc nơi công cộng (18 thẻ)
    ("v01", "떠들다", "làm ồn, nói chuyện lớn tiếng", "Phép tắc nơi công cộng"),
    ("v02", "뛰어다니다", "chạy nhảy lung tung", "Phép tắc nơi công cộng"),
    ("v03", "새치기하다", "chen lấn, chen hàng", "Phép tắc nơi công cộng"),
    ("v04", "침을 뱉다", "khạc nhổ", "Phép tắc nơi công cộng"),
    ("v05", "담배를 피우다", "hút thuốc lá", "Phép tắc nơi công cộng"),
    ("v06", "담배꽁초를 버리다", "vứt tàn thuốc lá", "Phép tắc nơi công cộng"),
    ("v07", "무단 횡단을 하다", "sang đường không đúng chỗ", "Phép tắc nơi công cộng"),
    ("v08", "신호를 위반하다", "vi phạm tín hiệu giao thông", "Phép tắc nơi công cộng"),
    ("v09", "주차 금지 구역에 주차하다", "đỗ xe ở nơi cấm đỗ", "Phép tắc nơi công cộng"),
    ("v10", "음식물을 반입하다", "mang đồ ăn thức uống vào", "Phép tắc nơi công cộng"),
    ("v11", "전시품을 만지다", "sờ vào hiện vật trưng bày", "Phép tắc nơi công cộng"),
    ("v12", "도서관", "thư viện", "Phép tắc nơi công cộng"),
    ("v13", "박물관", "bảo tàng", "Phép tắc nơi công cộng"),
    ("v14", "잠깐", "một lát, chốc lát", "Phép tắc nơi công cộng"),
    ("v15", "먼저", "trước", "Phép tắc nơi công cộng"),
    ("v16", "길", "con đường", "Phép tắc nơi công cộng"),
    ("v17", "흡연 구역", "khu vực được hút thuốc", "Phép tắc nơi công cộng"),
    ("v18", "금연 구역", "khu vực cấm hút thuốc", "Phép tắc nơi công cộng"),
    # Hành động thất lễ & Từ kèm (15 thẻ)
    ("v19", "손을 흔들다", "vẫy tay (với người lớn)", "Hành động thất lễ & Từ kèm"),
    ("v20", "반말을 하다", "nói trống không (không kính ngữ)", "Hành động thất lễ & Từ kèm"),
    ("v21", "다리를 꼬고 앉다", "ngồi vắt chéo chân", "Hành động thất lễ & Từ kèm"),
    ("v22", "이름을 부르다", "gọi thẳng tên (người lớn)", "Hành động thất lễ & Từ kèm"),
    ("v23", "한 손으로 물건을 주다", "đưa đồ bằng một tay", "Hành động thất lễ & Từ kèm"),
    ("v24", "소리를 내다", "phát ra tiếng động (khi ăn)", "Hành động thất lễ & Từ kèm"),
    ("v25", "밥그릇을 들고 먹다", "bưng bát cơm lên ăn", "Hành động thất lễ & Từ kèm"),
    ("v26", "코를 풀다", "xì mũi (trong bàn ăn)", "Hành động thất lễ & Từ kèm"),
    ("v27", "수저를 같이 들다", "cầm chung cả muỗng và đũa", "Hành động thất lễ & Từ kèm"),
    ("v28", "어른보다 먼저 식사하다", "ăn trước người lớn", "Hành động thất lễ & Từ kèm"),
    ("v29", "인사하다", "chào hỏi", "Hành động thất lễ & Từ kèm"),
    ("v30", "또", "lại, nữa", "Hành động thất lễ & Từ kèm"),
    ("v31", "실수", "lỗi lầm, sai sót", "Hành động thất lễ & Từ kèm"),
    ("v32", "지키다", "tuân thủ, giữ (quy tắc)", "Hành động thất lễ & Từ kèm"),
    ("v33", "자리", "chỗ ngồi, vị trí", "Hành động thất lễ & Từ kèm"),
    # Từ vựng EPS bổ sung (12 thẻ)
    ("v34", "피해를 주다", "gây phiền hà, ảnh hưởng xấu", "Từ vựng EPS bổ sung"),
    ("v35", "대중교통", "giao thông công cộng", "Từ vựng EPS bổ sung"),
    ("v36", "교통 약자", "đối tượng ưu tiên giao thông", "Từ vựng EPS bổ sung"),
    ("v37", "다리를 벌리고 앉다", "ngồi dạng chân", "Từ vựng EPS bổ sung"),
    ("v38", "공동 주택", "nhà ở chung (chung cư, nhà trọ)", "Từ vựng EPS bổ sung"),
    ("v39", "이웃", "hàng xóm", "Từ vựng EPS bổ sung"),
    ("v40", "공공시설", "cơ sở / công trình công cộng", "Từ vựng EPS bổ sung"),
    ("v41", "차례를 지키다", "giữ trật tự, xếp hàng đúng lượt", "Từ vựng EPS bổ sung"),
    ("v42", "임산부", "phụ nữ mang thai", "Từ vựng EPS bổ sung"),
    ("v43", "과태료", "tiền phạt hành chính", "Từ vựng EPS bổ sung"),
    ("v44", "횡단보도", "vạch kẻ đường cho người đi bộ", "Từ vựng EPS bổ sung"),
    ("v45", "쓰레기통", "thùng rác", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-(으)ㄹ 수 있다/없다' & '-(으)면 안 되다'
GRAMMAR_ITEMS = [
    ("g01", "Không thể chụp ảnh trong bảo tàng. (찍다)", "박물관에서 사진을 찍을 수 없어요.", "찍다 có 받침 ㄱ → + 을 수 없어요."),
    ("g02", "Có thể nấu ăn trong ký túc xá. (만들다)", "기숙사에서 음식을 만들 수 있어요.", "만들다 có 받침 ㄹ → giữ nguyên ㄹ + 수 있어요."),
    ("g03", "Cổ họng sưng nên tôi không nói chuyện được. (말을 하다)", "목이 부어서 말을 할 수 없어요.", "하다 không có 받침 → + ㄹ 수 없어요."),
    ("g04", "Không được mang đồ ăn thức uống vào thư viện. (반입하다)", "도서관에 음식물을 반입할 수 없습니다.", "반입하다 không có 받침 → + ㄹ 수 없습니다."),
    ("g05", "Không được hút thuốc ở khu vực cấm hút thuốc. (피우다)", "금연 구역에서 담배를 피울 수 없습니다.", "피우다 không có 받침 → + ㄹ 수 없습니다."),
    ("g06", "Hôm nay tôi uống rượu nên không thể lái xe. (운전하다)", "오늘 술을 마셔서 운전할 수 없어요.", "하다 không có 받침 → + ㄹ 수 없어요."),
    ("g07", "Bạn có thể hút thuốc ở khu vực hút thuốc. (피우다)", "흡연 구역에서 담배를 피울 수 있어요.", "피우다 không có 받침 → + ㄹ 수 있어요."),
    ("g08", "Không được chụp ảnh ở đây. (찍다)", "여기에서 사진을 찍으면 안 돼요.", "찍다 có 받침 ㄱ → + 으면 안 돼요."),
    ("g09", "Không được mang giày vào trong nhà. (들어가다)", "집 안에 신발을 신고 들어가면 안 돼요.", "가다 không có 받침 → + 면 안 돼요."),
    ("g10", "Không được sử dụng điện thoại trong giờ làm việc. (사용하다)", "작업 시간에 휴대폰을 사용하면 안 됩니다.", "하다 không có 받침 → + 면 안 됩니다."),
    ("g11", "Không được ngồi vắt chéo chân trước mặt người lớn. (앉다)", "어른 앞에서 다리를 꼬고 앉으면 안 돼요.", "앉다 có 받침 ㄵ → + 으면 안 돼요."),
    ("g12", "Ở Hàn Quốc khi ăn không được bưng bát cơm lên. (먹다)", "한국에서는 식사할 때 밥그릇을 들고 먹으면 안 돼요.", "먹다 có 받침 ㄱ → + 으면 안 돼요."),
    ("g13", "Không được nói trống không với người lớn. (반말을 하다)", "어른들께 반말을 하면 안 돼요.", "하다 không có 받침 → + 면 안 돼요."),
    ("g14", "Khi ăn không được xì mũi. (코를 풀다)", "식사할 때 코를 풀면 안 돼요.", "풀다 có 받침 ㄹ → giữ nguyên ㄹ + 면 안 돼요."),
    ("g15", "Tôi cần gọi điện, tôi mượn điện thoại của Madhu một chút được không? (쓰다)", "전화를 해야 하는데 마두 씨 휴대폰을 좀 쓰면 안 돼요?", "Dùng -(으)면 안 돼요? để xin phép lịch sự."),
]

# Tab 4: 14 câu bẫy chia đuôi khả năng '-(으)ㄹ 수 있다/없다'
PARTICLE_ITEMS = [
    ("1", "박물관에서 사진을 찍( ? ) 없어요. [찍다]", "-을 수", "찍다 có 받침 ㄱ → 찍을 수."),
    ("2", "기숙사에서 음식을 만들( ? ) 있어요. [만들다]", "-ㄹ 수", "만들다 có 받침 ㄹ → giữ nguyên ㄹ → 만들 수."),
    ("3", "금연 구역에서 담배를 피우( ? ) 없어요. [피우다]", "-ㄹ 수", "피우다 không có 받침 → 피울 수."),
    ("4", "도서관에 음식물을 반입하( ? ) 없어요. [반입하다]", "-ㄹ 수", "반입하다 không có 받침 → 반입할 수."),
    ("5", "시끄러워서 책을 읽( ? ) 없어요. [읽다]", "-을 수", "읽다 có 받침 ㄺ → 읽을 수."),
    ("6", "매운 음식을 먹( ? ) 있어요. [먹다]", "-을 수", "먹다 có 받침 ㄱ → 먹을 수."),
    ("7", "술을 마셔서 운전하( ? ) 없어요. [운전하다]", "-ㄹ 수", "운전하다 không có 받침 → 운전할 수."),
    ("8", "박물관에서 음료수를 마시( ? ) 없어요. [마시다]", "-ㄹ 수", "마시다 không có 받침 → 마실 수."),
    ("9", "이 자리에 앉( ? ) 없어요. [앉다]", "-을 수", "앉다 có 받침 ㄵ → 앉을 수."),
    ("10", "자전거를 타( ? ) 있어요. [타다]", "-ㄹ 수", "타다 không có 받침 → 탈 수."),
    ("11", "창문을 닫( ? ) 있어요. [닫다]", "-을 수", "닫다 có 받침 ㄷ thường → 닫을 수."),
    ("12", "전시품을 만지( ? ) 없어요. [만지다]", "-ㄹ 수", "만지다 không có 받침 → 만질 수."),
    ("13", "택시를 잡( ? ) 없어요. [잡다]", "-을 수", "잡다 có 받침 ㅂ → 잡을 수."),
    ("14", "목이 부어서 말을 하( ? ) 없어요. [말을 하다]", "-ㄹ 수", "하다 không có 받침 → 할 수."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK (khớp thứ tự xáo đều trong data.js)
READING_ITEMS = [
    ("1", "④ 박물관에 음식물을 반입할 수 없어요.", "④ đúng — diễn tả quy định cấm/không được mang đồ ăn thức uống vào bảo tàng."),
    ("2", "① 버렸습니다", "① 버렸습니다 đúng — vứt tàn thuốc vào thùng rác."),
    ("3", "③ 떠들어서", "③ 떠들어서 đúng — vì làm ồn nên không thể đọc sách."),
    ("4", "② 반말을 하는", "② 반말을 하는 đúng — nói trống không với người lớn."),
    ("5", "④ 공동주택에서는 밤 시간을 피해서 청소기를 사용해야 됩니다.", "④ đúng vì đoạn văn nêu không được dùng máy hút bụi/máy giặt vào đêm khuya hoặc sáng sớm ở chung cư/phòng trọ."),
    ("6", "① 식사하면", "① 식사하면 đúng — không được ăn trước người lớn."),
    ("7", "② 기숙사에서 음식을 만들 수 있어요.", "② đúng vì 만들다 có 받침 ㄹ nên giữ nguyên ㄹ + 수 있어요. ① sai (만들 수), ③ sai (앉으면), ④ sai (찍을 수)."),
    ("8", "③ 무단 횡단", "③ 무단 횡단 đúng — sang đường không đúng nơi quy định (sang đường trái phép)."),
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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 1 (BẢN MỚI) - BÀI 29: 한국의 예절", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 29", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE PHÉP TẮC NƠI CÔNG CỘNG & ỨNG XỬ (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 74, 104])

    # Phần 2
    section_title(f"PHẦN 2: PHÉP TẮC CÔNG CỘNG, HÀNH ĐỘNG THẤT LỄ & TỪ KÈM, TỪ VỰNG EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 54, 68, 56])

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-(으)ㄹ 수 있다/없다' & '-(으)면 안 되다' ({len(GRAMMAR_ITEMS)} THẺ)")
    rows_p3 = [
        (str(i), prompt, kr_back, note)
        for i, (_code, prompt, kr_back, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn", "Giải thích"], rows_p3, [12, 62, 62, 54])

    # Phần 4
    section_title(f"PHẦN 4: BẪY CHIA ĐUÔI '-(으)ㄹ 수 있다/없다' ({len(PARTICLE_ITEMS)} CÂU)")
    rows_p4 = [(num, sent, ans, exp) for num, sent, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 72, 24, 82])

    # Phần 5
    section_title(f"PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK ({len(READING_ITEMS)} CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p5, [12, 68, 110])

    out_pdf = PDF_DIR / "Dap_an_Bai_29_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
