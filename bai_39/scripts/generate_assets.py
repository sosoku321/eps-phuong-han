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

# Tab 1: 12 câu luyện nghe Dụng cụ, Cắt & Hàn kim loại
LISTENING_ITEMS = [
    ("q01", "망치", "búa", "망치 là búa dùng để đóng đinh (못을 박다)."),
    ("q02", "쇠톱", "cưa sắt", "쇠톱 là cưa sắt dùng để cắt ống (파이프를 자르다)."),
    ("q03", "줄", "giũa", "줄 là giũa dùng để giũa/gọt kim loại (금속을 깎다)."),
    ("q04", "정", "đục", "정 là đục dùng để đục đá (돌을 쪼다)."),
    ("q05", "굵다", "to / dày (đường kính)", "굵다 là to/dày (đường kính), trái nghĩa với 가늘다 (nhỏ/mảnh)."),
    ("q06", "가늘다", "nhỏ / mảnh (đường kính)", "가늘다 là nhỏ/mảnh (đường kính)."),
    ("q07", "두껍다", "dày (bề dày tấm)", "두껍다 là dày (bề dày tấm), trái nghĩa với 얇다 (mỏng)."),
    ("q08", "얇다", "mỏng (bề dày tấm)", "얇다 là mỏng (bề dày tấm)."),
    ("q09", "판금 가위", "kéo cắt tôn", "판금 가위 là kéo cắt tôn dùng để cắt tấm kim loại mỏng."),
    ("q10", "전기 절단기", "máy cắt điện", "전기 절단기 là máy cắt điện dùng để cắt kim loại hoặc gỗ dày."),
    ("q11", "가스 용접기", "máy hàn hơi / hàn gas", "가스 용접기 là máy hàn hơi / hàn gas (phù hợp với tấm thép mỏng)."),
    ("q12", "토치", "mỏ hàn / đèn khò", "토치 là mỏ hàn / đèn khò, khác với 용접봉 (que hàn)."),
]

# Tab 2: 53 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; không phiên âm ngoặc vuông)
VOCAB_ITEMS = [
    # Dụng cụ & Cách dùng (16 thẻ)
    ("v01", "망치", "búa", "Dụng cụ & Cách dùng"),
    ("v02", "전기 드릴", "máy khoan điện", "Dụng cụ & Cách dùng"),
    ("v03", "쇠톱", "cưa sắt", "Dụng cụ & Cách dùng"),
    ("v04", "줄", "giũa", "Dụng cụ & Cách dùng"),
    ("v05", "정", "đục", "Dụng cụ & Cách dùng"),
    ("v06", "리머", "mũi doa", "Dụng cụ & Cách dùng"),
    ("v07", "금 긋기 바늘", "mũi vạch dấu", "Dụng cụ & Cách dùng"),
    ("v08", "바이스", "êtô (kẹp giữ)", "Dụng cụ & Cách dùng"),
    ("v09", "못을 박다", "đóng đinh", "Dụng cụ & Cách dùng"),
    ("v10", "구멍을 뚫다", "khoan lỗ", "Dụng cụ & Cách dùng"),
    ("v11", "파이프를 자르다", "cắt ống", "Dụng cụ & Cách dùng"),
    ("v12", "금속을 깎다", "giũa / gọt kim loại", "Dụng cụ & Cách dùng"),
    ("v13", "돌을 쪼다", "đục đá", "Dụng cụ & Cách dùng"),
    ("v14", "구멍을 다듬다", "doa / làm nhẵn lỗ", "Dụng cụ & Cách dùng"),
    ("v15", "금을 긋다", "vạch đường dấu", "Dụng cụ & Cách dùng"),
    ("v16", "물체를 고정하다", "cố định vật thể", "Dụng cụ & Cách dùng"),
    # Cắt & Hàn kim loại (25 thẻ)
    ("v17", "절단하다", "cắt", "Cắt & Hàn kim loại"),
    ("v18", "판금 가위", "kéo cắt tôn", "Cắt & Hàn kim loại"),
    ("v19", "절단기", "máy cắt", "Cắt & Hàn kim loại"),
    ("v20", "전기 절단기", "máy cắt điện", "Cắt & Hàn kim loại"),
    ("v21", "굵다", "to / dày (đường kính)", "Cắt & Hàn kim loại"),
    ("v22", "가늘다", "nhỏ / mảnh (đường kính)", "Cắt & Hàn kim loại"),
    ("v23", "두껍다", "dày (bề dày)", "Cắt & Hàn kim loại"),
    ("v24", "얇다", "mỏng (bề dày)", "Cắt & Hàn kim loại"),
    ("v25", "용접하다", "hàn", "Cắt & Hàn kim loại"),
    ("v26", "토치", "mỏ hàn / đèn khò", "Cắt & Hàn kim loại"),
    ("v27", "용접봉", "que hàn", "Cắt & Hàn kim loại"),
    ("v28", "가스 용접기", "máy hàn hơi / hàn gas", "Cắt & Hàn kim loại"),
    ("v29", "전기 용접기", "máy hàn điện", "Cắt & Hàn kim loại"),
    ("v30", "불꽃을 조절하다", "điều chỉnh ngọn lửa", "Cắt & Hàn kim loại"),
    ("v31", "불꽃이 튀다", "tia lửa bắn ra", "Cắt & Hàn kim loại"),
    ("v32", "두께", "độ dày", "Cắt & Hàn kim loại"),
    ("v33", "속도가 빠르다", "tốc độ nhanh", "Cắt & Hàn kim loại"),
    ("v34", "속도가 느리다", "tốc độ chậm", "Cắt & Hàn kim loại"),
    ("v35", "소화기", "bình chữa cháy", "Cắt & Hàn kim loại"),
    ("v36", "불꽃이 세다", "ngọn lửa mạnh", "Cắt & Hàn kim loại"),
    ("v37", "불꽃이 약하다", "ngọn lửa yếu", "Cắt & Hàn kim loại"),
    ("v38", "준비하다", "chuẩn bị", "Cắt & Hàn kim loại"),
    ("v39", "조절기", "bộ điều chỉnh", "Cắt & Hàn kim loại"),
    ("v40", "밀리미터", "milimét", "Cắt & Hàn kim loại"),
    ("v41", "가스가 새다", "bị rò rỉ gas", "Cắt & Hàn kim loại"),
    # Từ vựng EPS bổ sung (12 thẻ)
    ("v42", "그라인더", "máy mài", "Từ vựng EPS bổ sung"),
    ("v43", "상해", "thương tích, chấn thương", "Từ vựng EPS bổ sung"),
    ("v44", "보안경", "kính bảo hộ", "Từ vựng EPS bổ sung"),
    ("v45", "방진마스크", "khẩu trang chống bụi", "Từ vựng EPS bổ sung"),
    ("v46", "안전커버", "nắp che an toàn", "Từ vựng EPS bổ sung"),
    ("v47", "방호덮개", "vỏ / nắp bảo vệ", "Từ vựng EPS bổ sung"),
    ("v48", "과부하", "quá tải", "Từ vựng EPS bổ sung"),
    ("v49", "킥백", "hiện tượng giật ngược (kickback)", "Từ vựng EPS bổ sung"),
    ("v50", "비치하다", "trang bị, bố trí sẵn", "Từ vựng EPS bổ sung"),
    ("v51", "교체하다", "thay thế", "Từ vựng EPS bổ sung"),
    ("v52", "착용하다", "đeo, mặc (đồ bảo hộ)", "Từ vựng EPS bổ sung"),
    ("v53", "명심하다", "ghi nhớ kỹ", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-(으)라고 하다' & '-기 전에'
GRAMMAR_ITEMS = [
    ("g01", "Nitchanan bảo hãy phủ bạt lên vật tư. (덮다)", "닛차난 씨가 자재에 덮개를 덮으라고 했어요.", "덮다 có 받침 → -으라고 했어요"),
    ("g02", "Madhu bảo hãy dọn dẹp nơi làm việc. (청소하다)", "마두 씨가 작업장을 청소하라고 했어요.", "청소하다 không 받침 → -라고 했어요"),
    ("g03", "Tổ trưởng bảo hãy làm xong hết sản phẩm trước ngày mai. (만들다)", "반장님이 내일까지 제품을 다 만들라고 했어요.", "만들다 giữ nguyên ㄹ → -라고 했어요"),
    ("g04", "Agung dặn đừng đi làm muộn giờ. (늦다)", "아궁 씨가 출근 시간에 늦지 말라고 했어요.", "Lời cấm đoán → -지 말라고 했어요"),
    ("g05", "Jinsu bảo hãy vạch dấu vào chỗ cần cắt. (긋다)", "진수 씨가 자를 곳에 금을 그으라고 했어요.", "긋다 bất quy tắc ㅅ → 그으라고 했어요"),
    ("g06", "Jinsu bảo hãy đóng đinh. (박다)", "진수 씨가 못을 박으라고 했어요.", "박다 có 받침 → -으라고 했어요"),
    ("g07", "Jinsu bảo hãy cố định vật thể bằng êtô. (고정하다)", "진수 씨가 바이스로 물체를 고정하라고 했어요.", "고정하다 không 받침 → -라고 했어요"),
    ("g08", "Jinsu bảo hãy cắt ống. (자르다)", "진수 씨가 파이프를 자르라고 했어요.", "자르다 không 받침 → -라고 했어요"),
    ("g09", "Jinsu bảo hãy khoan lỗ bằng máy khoan điện. (뚫다)", "진수 씨가 전기 드릴로 구멍을 뚫으라고 했어요.", "뚫다 có 받침 ㅀ → -으라고 했어요"),
    ("g10", "Trước khi bắt đầu công việc thì mặc đồ bảo hộ trước. (시작하다)", "작업을 시작하기 전에 먼저 작업복을 입어요.", "Động từ + -기 전에"),
    ("g11", "Trước khi cho vào thùng hãy phân loại sản phẩm theo kích thước. (담다)", "상자에 담기 전에 제품을 크기별로 분류하세요.", "Động từ + -기 전에"),
    ("g12", "Trước khi dán nhãn thì niêm phong thùng. (붙이다)", "라벨을 붙이기 전에 상자를 밀봉합니다.", "Động từ + -기 전에"),
    ("g13", "Trước khi hàn thì điều chỉnh ngọn lửa. (용접하다)", "용접하기 전에 불꽃을 조절합니다.", "Động từ + -기 전에"),
    ("g14", "Trước khi cắt tấm thép dày thì vạch dấu vào chỗ cắt. (절단하다)", "두꺼운 철판을 절단하기 전에 자를 곳에 금을 긋습니다.", "Động từ + -기 전에"),
    ("g15", "Trước khi đặt hàng sản phẩm thì kiểm kê tồn kho. (주문하다)", "제품을 주문하기 전에 재고를 파악합니다.", "Động từ + -기 전에"),
]

# Tab 4: 14 câu bẫy chia đuôi '-(으)라고'
PARTICLE_ITEMS = [
    ("1", "점심을 빨리 먹( ? ) 했어요. (먹다)", "-으라고", "먹다 có 받침 ㄱ → 먹으라고."),
    ("2", "못을 단단하게 박( ? ) 했어요. (박다)", "-으라고", "박다 có 받침 ㄱ → 박으라고."),
    ("3", "작업장을 청소하( ? ) 했어요. (청소하다)", "-라고", "청소하다 không 받침 → 청소하라고."),
    ("4", "제품을 다 만들( ? ) 했어요. (만들다)", "-라고", "만들다 giữ nguyên ㄹ → 만들라고."),
    ("5", "자를 곳에 금을 긋( ? ) 했어요. (긋다)", "-으라고", "긋다 bất quy tắc ㅅ → 그으라고."),
    ("6", "공구가 미끄러우니까 잘 잡( ? ) 했어요. (잡다)", "-으라고", "잡다 có 받침 ㅂ → 잡으라고."),
    ("7", "파이프를 바르게 자르( ? ) 했어요. (자르다)", "-라고", "자르다 không 받침 → 자르라고."),
    ("8", "사용한 공구는 공구함에 넣( ? ) 했어요. (넣다)", "-으라고", "넣다 có 받침 ㅎ → 넣으라고."),
    ("9", "도면을 보고 부품을 가져오( ? ) 했어요. (가져오다)", "-라고", "가져오다 không 받침 → 가져오라고."),
    ("10", "자재에 덮개를 덮( ? ) 했어요. (덮다)", "-으라고", "덮다 có 받침 ㅍ → 덮으라고."),
    ("11", "바이스로 물체를 고정하( ? ) 했어요. (고정하다)", "-라고", "고정하다 không 받침 → 고정하라고."),
    ("12", "전기 드릴로 구멍을 뚫( ? ) 했어요. (뚫다)", "-으라고", "뚫다 có 받침 ㅀ → 뚫으라고."),
    ("13", "밀링 작업을 할 때 가죽 장갑을 끼( ? ) 했어요. (끼다)", "-라고", "끼다 không 받침 → 끼라고."),
    ("14", "줄로 금속 표면을 깎( ? ) 했어요. (깎다)", "-으라고", "깎다 có 받침 ㄲ → 깎으라고."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK (khớp 100% data.js)
READING_ITEMS = [
    ("1", "④ 쇠톱입니다.", "④ 쇠톱입니다. (là cái cưa sắt) — hình vẽ minh họa cái cưa sắt dùng để cắt ống kim loại (파이프를 자르다)."),
    ("2", "③ 절단하다", "③ 절단하다 (cắt) đồng nghĩa với 자르다."),
    ("3", "① 두께", "① 두께 (độ dày) — tấm thép có độ dày mỏng thì cắt bằng kéo cắt tôn, tấm dày thì cắt bằng máy cắt điện."),
    ("4", "② 고정해야 합니다", "② 고정해야 합니다 (phải cố định) — để ống không bị di chuyển khi cắt."),
    ("5", "② 그라인더로 작업할 때에는 보안경을 써야 합니다.", "② đúng — đoạn văn nêu rõ trước khi làm việc phải đeo đồ bảo hộ như kính bảo hộ (보안경) hoặc khẩu trang chống bụi (방진마스크)."),
    ("6", "① 진수 씨가 자를 곳에 금을 그으라고 했어요.", "① đúng — 긋다 (bất quy tắc ㅅ) → 그으라고 했어요. Sai: ② 긋으라고 → 그으라고; ③ 만들으라고 → 만들라고; ④ 말으라고 → 말라고."),
    ("7", "① 시작하기 전에", "① 시작하기 전에 (trước khi bắt đầu) — trước khi bắt đầu hàn nhất định phải kiểm tra xem gas có bị rò rỉ không."),
    ("8", "① 리머", "① 리머 (mũi doa) — dùng để doa / làm nhẵn lỗ sau khi khoan."),
]


def clean_tts_text(text: str) -> str:
    cleaned = re.sub(r"\s*\([^)]*\)", "", text).strip()
    return cleaned.lstrip("-")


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
        tasks.append((clean_tts_text(kr), voice, AUDIO_DIR / f"{code}.mp3"))

    for idx, (code, kr, _vi, _grp) in enumerate(VOCAB_ITEMS, start=1):
        voice = VOICE_FEMALE if idx % 2 == 1 else VOICE_MALE
        tasks.append((clean_tts_text(kr), voice, AUDIO_DIR / f"{code}.mp3"))

    for idx, (code, _prompt, kr_back, _note) in enumerate(GRAMMAR_ITEMS, start=1):
        voice = VOICE_FEMALE if idx % 2 == 1 else VOICE_MALE
        tasks.append((clean_tts_text(kr_back), voice, AUDIO_DIR / f"{code}.mp3"))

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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 2 (BẢN MỚI) - BÀI 39: 금속 가공", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 39", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE DỤNG CỤ, CẮT & HÀN KIM LOẠI (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 74, 104])

    # Phần 2
    section_title(f"PHẦN 2: DỤNG CỤ, CẮT/HÀN & TỪ VỰNG EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 46, 78, 54])

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-(으)라고 하다' & '-기 전에' ({len(GRAMMAR_ITEMS)} THẺ)")
    rows_p3 = [
        (str(i), prompt, kr_back, note)
        for i, (_code, prompt, kr_back, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn", "Giải thích"], rows_p3, [12, 62, 62, 54])

    # Phần 4
    section_title(f"PHẦN 4: BẪY CHIA ĐUÔI '-(으)라고' (-으라고 vs -라고) ({len(PARTICLE_ITEMS)} CÂU)")
    rows_p4 = [(num, sent, ans, exp) for num, sent, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 74, 24, 80])

    # Phần 5
    section_title(f"PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK ({len(READING_ITEMS)} CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p5, [12, 72, 106])

    out_pdf = PDF_DIR / "Dap_an_Bai_39_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
