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

# Tab 1: 12 câu luyện nghe Trang phục & Thái độ làm việc
LISTENING_ITEMS = [
    ("q01", "단추를 잠그다", "cài cúc áo", "단추를 잠그다 là cài cúc áo, trái nghĩa với 단추를 풀다 (tháo/cởi cúc áo)."),
    ("q02", "단추를 풀다", "tháo / cởi cúc áo", "단추를 풀다 là tháo/cởi cúc áo."),
    ("q03", "지퍼를 올리다", "kéo khóa lên", "지퍼를 올리다 là kéo khóa lên, trái nghĩa với 지퍼를 내리다 (kéo khóa xuống)."),
    ("q04", "지퍼를 내리다", "kéo khóa xuống", "지퍼를 내리다 là kéo khóa xuống."),
    ("q05", "넥타이를 매다", "thắt cà vạt", "넥타이를 매다 là thắt cà vạt (không dùng động từ 잠그다)."),
    ("q06", "넥타이를 풀다", "tháo cà vạt", "넥타이를 풀다 là tháo cà vạt."),
    ("q07", "예의가 있다", "lễ phép, lịch sự", "예의가 있다 là lễ phép, lịch sự; trái nghĩa với 예의가 없다 (vô lễ)."),
    ("q08", "예의가 없다", "vô lễ, thiếu phép tắc", "예의가 없다 là vô lễ, thiếu phép tắc."),
    ("q09", "반말을 하다", "nói trống không", "반말을 하다 là nói trống không, trái nghĩa với 존댓말을 하다 (nói kính ngữ)."),
    ("q10", "존댓말을 하다", "nói kính ngữ", "존댓말을 하다 là nói chuyện dùng kính ngữ."),
    ("q11", "긍정적이다", "tích cực", "긍정적이다 là có thái độ tích cực, trái nghĩa với 부정적이다 (tiêu cực)."),
    ("q12", "부정적이다", "tiêu cực", "부정적이다 là có thái độ tiêu cực."),
]

# Tab 2: 54 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; không phiên âm [...])
VOCAB_ITEMS = [
    # Trang phục làm việc (19 thẻ)
    ("v01", "작업복", "đồ bảo hộ / đồng phục lao động", "Trang phục làm việc"),
    ("v02", "유니폼", "đồng phục", "Trang phục làm việc"),
    ("v03", "정장", "trang phục lịch sự / lễ phục", "Trang phục làm việc"),
    ("v04", "양복", "bộ vest / âu phục", "Trang phục làm việc"),
    ("v05", "갈아입다", "thay quần áo", "Trang phục làm việc"),
    ("v06", "벗다", "cởi ra (quần áo, giày dép)", "Trang phục làm việc"),
    ("v07", "단추를 잠그다", "cài cúc áo", "Trang phục làm việc"),
    ("v08", "단추를 풀다", "tháo / cởi cúc áo", "Trang phục làm việc"),
    ("v09", "지퍼를 올리다", "kéo khóa lên", "Trang phục làm việc"),
    ("v10", "지퍼를 내리다", "kéo khóa xuống", "Trang phục làm việc"),
    ("v11", "넥타이를 매다", "thắt cà vạt", "Trang phục làm việc"),
    ("v12", "넥타이를 풀다", "tháo cà vạt", "Trang phục làm việc"),
    ("v13", "단정하다", "gọn gàng, chỉnh tề", "Trang phục làm việc"),
    ("v14", "새", "mới", "Trang phục làm việc"),
    ("v15", "예전", "cũ / trước đây", "Trang phục làm việc"),
    ("v16", "그렇다", "như vậy", "Trang phục làm việc"),
    ("v17", "작업하다", "làm việc", "Trang phục làm việc"),
    ("v18", "안전하다", "an toàn", "Trang phục làm việc"),
    ("v19", "익숙해지다", "trở nên quen thuộc", "Trang phục làm việc"),
    # Thái độ làm việc (23 thẻ)
    ("v20", "예의가 있다", "lễ phép", "Thái độ làm việc"),
    ("v21", "예의가 없다", "vô lễ", "Thái độ làm việc"),
    ("v22", "반말을 하다", "nói trống không", "Thái độ làm việc"),
    ("v23", "존댓말을 하다", "nói kính ngữ", "Thái độ làm việc"),
    ("v24", "칭찬하다", "khen ngợi", "Thái độ làm việc"),
    ("v25", "존중하다", "tôn trọng", "Thái độ làm việc"),
    ("v26", "배려하다", "quan tâm, nhường nhịn", "Thái độ làm việc"),
    ("v27", "성실하다", "chăm chỉ, chân thành", "Thái độ làm việc"),
    ("v28", "긍정적이다", "tích cực", "Thái độ làm việc"),
    ("v29", "부정적이다", "tiêu cực", "Thái độ làm việc"),
    ("v30", "함부로 하다", "làm bừa, đối xử tùy tiện", "Thái độ làm việc"),
    ("v31", "피해를 주다", "gây hại, làm phiền", "Thái độ làm việc"),
    ("v32", "무시하다", "phớt lờ, coi thường", "Thái độ làm việc"),
    ("v33", "불쾌하다", "khó chịu, không vui", "Thái độ làm việc"),
    ("v34", "서로", "lẫn nhau", "Thái độ làm việc"),
    ("v35", "의견", "ý kiến", "Thái độ làm việc"),
    ("v36", "사용하다", "sử dụng", "Thái độ làm việc"),
    ("v37", "공장", "nhà máy, xưởng", "Thái độ làm việc"),
    ("v38", "공장장", "quản đốc / giám đốc nhà máy", "Thái độ làm việc"),
    ("v39", "다행", "may mắn", "Thái độ làm việc"),
    ("v40", "참", "thật sự, rất", "Thái độ làm việc"),
    ("v41", "항상", "luôn luôn", "Thái độ làm việc"),
    ("v42", "앞으로", "sau này, từ nay về sau", "Thái độ làm việc"),
    # Từ vựng EPS bổ sung (12 thẻ)
    ("v43", "복장", "trang phục", "Từ vựng EPS bổ sung"),
    ("v44", "근무 태도", "thái độ làm việc", "Từ vựng EPS bổ sung"),
    ("v45", "직위", "chức vụ, vị trí", "Từ vựng EPS bổ sung"),
    ("v46", "직책", "chức trách", "Từ vựng EPS bổ sung"),
    ("v47", "호칭", "cách xưng hô, danh xưng", "Từ vựng EPS bổ sung"),
    ("v48", "직장 상사", "cấp trên ở nơi làm việc", "Từ vựng EPS bổ sung"),
    ("v49", "후배", "hậu bối, người vào làm sau", "Từ vựng EPS bổ sung"),
    ("v50", "선배님", "tiền bối, anh/chị đi trước", "Từ vựng EPS bổ sung"),
    ("v51", "정중하다", "lịch sự, trang trọng", "Từ vựng EPS bổ sung"),
    ("v52", "바람직하다", "đúng đắn, đáng khích lệ", "Từ vựng EPS bổ sung"),
    ("v53", "친근함", "sự thân thiện, gần gũi", "Từ vựng EPS bổ sung"),
    ("v54", "사과", "lời xin lỗi", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-아/어 보이다' & '-게'
GRAMMAR_ITEMS = [
    ("g01", "Tâm trạng trông có vẻ tốt nhỉ. (좋다)", "기분이 좋아 보여요.", "좋다 có nguyên âm ㅗ → + 아 보여요."),
    ("g02", "Món bulgogi trông rất ngon. (맛있다)", "불고기가 아주 맛있어 보여요.", "맛있다 có nguyên âm ㅣ → + 어 보여요."),
    ("g03", "Jinsu trông có vẻ rất mệt mỏi. (피곤하다)", "진수 씨가 너무 피곤해 보여요.", "Đuôi 하다 → 해 보여요."),
    ("g04", "Cái thùng trông có vẻ nặng, tôi khiêng giúp nhé? (무겁다)", "상자가 무거워 보여요. 같이 들어 줄까요?", "무겁다 bất quy tắc ㅂ đổi thành 우 → 무거워 보여요."),
    ("g05", "Jaya trông có vẻ không khỏe/bị ốm. (아프다)", "자야 씨가 아파 보여요.", "아프다 lược ㅡ gặp 아 → 아파 보여요."),
    ("g06", "Đồ bảo hộ trông hơi chật một chút. (작다)", "작업복이 좀 작아 보여요.", "작다 có nguyên âm ㅏ → + 아 보여요."),
    ("g07", "Dọn bớt đồ không dùng nên phòng trông rộng rãi. (넓다)", "안 쓰는 물건을 치우니까 방이 넓어 보여요.", "넓다 có nguyên âm ㅓ → + 어 보여요."),
    ("g08", "Cài cúc áo vào trông rất gọn gàng. (단정하다)", "단추를 잠그니까 단정해 보여요.", "Đuôi 하다 → 해 보여요."),
    ("g09", "Carlo lúc nào cũng làm việc chăm chỉ. (성실하다)", "칼로 씨는 항상 성실하게 일하네요.", "Gắn -게 trực tiếp sau tính từ."),
    ("g10", "Vì đói nên tôi ăn trưa rất ngon miệng. (맛있다)", "배가 고파서 점심을 아주 맛있게 먹었어요.", "Gắn -게 sau 맛있다."),
    ("g11", "Vì trời nóng nên tôi đã cắt tóc ngắn. (짧다)", "날씨가 더워서 머리를 짧게 잘랐어요.", "Gắn -게 sau 짧다."),
    ("g12", "Carlo kể chuyện rất thú vị. (재미있다)", "칼로 씨는 이야기를 재미있게 해요.", "Gắn -게 sau 재미있다."),
    ("g13", "Madhu lúc nào cũng ăn mặc gọn gàng. (단정하다)", "마두 씨는 항상 옷을 단정하게 입어요.", "Gắn -게 sau 단정하다."),
    ("g14", "Ra chợ có thể mua quần áo rẻ. (싸다)", "시장에 가면 옷을 싸게 살 수 있어요.", "Gắn -게 sau 싸다."),
    ("g15", "Tôi đã mặc quần áo ấm rồi. (따뜻하다)", "옷을 따뜻하게 입었어요.", "Gắn -게 sau 따뜻하다."),
]

# Tab 4: 14 câu bẫy chia đuôi '-아/어/해 보이다'
PARTICLE_ITEMS = [
    ("1", "오늘 기분이 정말 ( ? ). [좋다]", "-아 보여요", "좋다 có nguyên âm ㅗ → 좋아 보여요."),
    ("2", "작업복이 좀 ( ? ). [작다]", "-아 보여요", "작다 có nguyên âm ㅏ → 작아 보여요."),
    ("3", "불고기가 아주 ( ? ). [맛있다]", "-어 보여요", "맛있다 có nguyên âm ㅣ → 맛있어 보여요."),
    ("4", "단추를 잠그니까 ( ? ). [단정하다]", "-해 보여요", "단정하다 → 단정해 보여요."),
    ("5", "방을 치우니까 아주 ( ? ). [넓다]", "-어 보여요", "넓다 có nguyên âm ㅓ → 넓어 보여요."),
    ("6", "어제 늦게 자서 너무 ( ? ). [피곤하다]", "-해 보여요", "피곤하다 → 피곤해 보여요."),
    ("7", "상자가 많이 ( ? ). [무겁다]", "-어 보여요", "무겁다 bất quy tắc ㅂ → 무거워 보여요."),
    ("8", "감기에 걸려서 얼굴이 ( ? ). [아프다]", "-아 보여요", "아프다 lược ㅡ → 아파 보여요."),
    ("9", "이 의자가 아주 ( ? ). [편하다]", "-해 보여요", "편하다 → 편해 보여요."),
    ("10", "새 유니폼이 파란색이라서 ( ? ). [시원하다]", "-해 보여요", "시원하다 → 시원해 보여요."),
    ("11", "가방이 좀 ( ? ). [크다]", "-어 보여요", "크다 lược ㅡ → 커 보여요."),
    ("12", "요즘 일이 많아서 ( ? ). [바쁘다]", "-아 보여요", "바쁘다 lược ㅡ → 바빠 보여요."),
    ("13", "작업복이 하얀색이라서 ( ? ). [깔끔하다]", "-해 보여요", "깔끔하다 → 깔끔해 보여요."),
    ("14", "그 신발은 좀 ( ? ). [불편하다]", "-해 보여요", "불편하다 → 불편해 보여요."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "② 풀다", "② 풀다 (tháo/cởi cúc) là từ trái nghĩa với 잠그다 (cài cúc)."),
    ("2", "④ 날씨가 더워서 작업복 단추를 풀었어요.", "④ đúng — 단추를 풀다 = tháo cúc áo. (① 넥타이를 매다; ② 지퍼를 내리다/올리다; ③ 유니폼으로 갈아입다)."),
    ("3", "③ 칭찬", "③ 칭찬 (lời khen ngợi) đúng — nghe lời khen vì luôn làm việc chăm chỉ nên thấy vui và muốn cố gắng hơn."),
    ("4", "③ 갈아입고", "③ 갈아입고 đúng — thay sang đồ bảo hộ rồi bắt đầu làm việc."),
    ("5", "④ 같은 직책인 사람이 여러 명이면 직책 앞에 성을 붙여 부릅니다.", "④ đúng — khớp nguyên văn: 만약 '과장님'이 여러 명이라면 구분을 위해 '김 과장님', '이민주 과장님'과 같이 이름이나 성을 붙여 부르면 됩니다."),
    ("6", "① 단정하게", "① 단정하게 đúng — phó từ hóa -게 (mặc quần áo gọn gàng)."),
    ("7", "① 상자가 너무 무거워 보여요.", "① đúng — 무겁다 bất quy tắc ㅂ → 무거워 보여요. (③ 성실하게; ④ 맛있어 보여요)."),
    ("8", "① 피해를 주면", "① 피해를 주면 đúng — không được gây phiền/ảnh hưởng xấu cho đồng nghiệp đang làm việc."),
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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 2 (BẢN MỚI) - BÀI 31: 복장과 근무 태도", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 31", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE TRANG PHỤC & THÁI ĐỘ LÀM VIỆC (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 74, 104])

    # Phần 2
    section_title(f"PHẦN 2: TRANG PHỤC, THÁI ĐỘ & TỪ VỰNG EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 50, 76, 52])

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-아/어 보이다' & '-게' ({len(GRAMMAR_ITEMS)} THẺ)")
    rows_p3 = [
        (str(i), prompt, kr_back, note)
        for i, (_code, prompt, kr_back, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn", "Giải thích"], rows_p3, [12, 62, 62, 54])

    # Phần 4
    section_title(f"PHẦN 4: BẪY CHIA ĐUÔI '-아/어/해 보이다' ({len(PARTICLE_ITEMS)} CÂU)")
    rows_p4 = [(num, sent, ans, exp) for num, sent, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 70, 28, 80])

    # Phần 5
    section_title(f"PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK ({len(READING_ITEMS)} CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p5, [12, 68, 110])

    out_pdf = PDF_DIR / "Dap_an_Bai_31_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
