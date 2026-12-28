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
RATE_WORD = "-10%"
RATE_LETTER = "+0%"

CONSONANTS = [
    "ㄱ", "ㄲ", "ㄴ", "ㄷ", "ㄸ", "ㄹ", "ㅁ", "ㅂ", "ㅃ",
    "ㅅ", "ㅆ", "ㅇ", "ㅈ", "ㅉ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ"
]

# Tên đọc chuẩn tiếng Hàn của từng phụ âm để TTS phát âm rõ ràng, tự nhiên
CONSONANT_NAMES = {
    "ㄱ": "기역", "ㄲ": "쌍기역", "ㄴ": "니은", "ㄷ": "디귿", "ㄸ": "쌍디귿",
    "ㄹ": "리을", "ㅁ": "미음", "ㅂ": "비읍", "ㅃ": "쌍비읍",
    "ㅅ": "시옷", "ㅆ": "쌍시옷", "ㅇ": "이응", "ㅈ": "지읒", "ㅉ": "쌍지읒",
    "ㅊ": "치읓", "ㅋ": "키읔", "ㅌ": "티읕", "ㅍ": "피읖", "ㅎ": "히읗"
}

BASIC_VOWELS = [
    ("ㅏ", "아", "a"),
    ("ㅑ", "야", "ya"),
    ("ㅓ", "어", "o"),
    ("ㅕ", "여", "yo"),
    ("ㅣ", "이", "i"),
    ("ㅗ", "오", "ô"),
    ("ㅛ", "요", "yô"),
    ("ㅜ", "우", "u"),
    ("ㅠ", "유", "yu"),
    ("ㅡ", "으", "ư"),
]

COMPOUND_VOWELS = [
    ("ㅐ", "애", "ae"),
    ("ㅒ", "얘", "yae"),
    ("ㅔ", "에", "ê"),
    ("ㅖ", "예", "yê"),
    ("ㅘ", "와", "ua"),
    ("ㅙ", "왜", "uae"),
    ("ㅚ", "외", "uê"),
    ("ㅝ", "워", "uo"),
    ("ㅞ", "웨", "uê"),
    ("ㅟ", "위", "uy"),
    ("ㅢ", "의", "ưi"),
]

CONSONANT_TRIPLETS = [
    ("ㄱ", "ㅋ", "ㄲ", "k – kh – kk"),
    ("ㄷ", "ㅌ", "ㄸ", "t – th – tt"),
    ("ㅂ", "ㅍ", "ㅃ", "p – ph – pp"),
    ("ㅈ", "ㅊ", "ㅉ", "ch – chh – chch"),
]

OTHER_CONSONANTS = [
    ("ㄴ", "n"),
    ("ㄹ", "r / l"),
    ("ㅁ", "m"),
    ("ㅅ", "s"),
    ("ㅆ", "ss"),
    ("ㅇ", "âm câm (đầu) / ng (cuối)"),
    ("ㅎ", "h"),
]

VOWEL_CODE = {
    "ㅏ": 0, "ㅐ": 1, "ㅑ": 2, "ㅒ": 3, "ㅓ": 4, "ㅔ": 5, "ㅕ": 6, "ㅖ": 7, "ㅗ": 8, "ㅘ": 9,
    "ㅙ": 10, "ㅚ": 11, "ㅛ": 12, "ㅜ": 13, "ㅝ": 14, "ㅞ": 15, "ㅟ": 16, "ㅠ": 17, "ㅡ": 18, "ㅢ": 19, "ㅣ": 20,
}

BATCHIM_RULES = [
    ("bat_01", ["ㄱ", "ㅋ", "ㄲ"], "[k]", "부엌 (nhà bếp)", "부엌"),
    ("bat_02", ["ㄴ"], "[n]", "눈 (con mắt)", "눈"),
    ("bat_03", ["ㄷ", "ㅅ", "ㅆ", "ㅈ", "ㅊ", "ㅌ", "ㅎ"], "[t]", "꽃 (hoa)", "꽃"),
    ("bat_04", ["ㄹ"], "[l]", "물 (nước)", "물"),
    ("bat_05", ["ㅁ"], "[m]", "밤 (ban đêm)", "밤"),
    ("bat_06", ["ㅂ", "ㅍ"], "[p]", "밥 (cơm)", "밥"),
    ("bat_07", ["ㅇ"], "[ng]", "공 (quả bóng)", "공"),
]

GROUP_LABELS = {
    "basic_vowel": "Nguyên âm cơ bản",
    "consonant": "Phụ âm",
    "compound_vowel": "Nguyên âm ghép",
    "tense_consonant": "Phụ âm căng",
    "batchim": "Batchim",
    "double_batchim": "Batchim kép",
}

VOCAB_ITEMS = [
    ("voc_01", "아우", "em trai", "basic_vowel"),
    ("voc_02", "아이", "đứa trẻ", "basic_vowel"),
    ("voc_03", "여우", "con cáo", "basic_vowel"),
    ("voc_04", "오이", "quả dưa chuột", "basic_vowel"),
    ("voc_05", "오", "số năm", "basic_vowel"),
    ("voc_06", "우유", "sữa", "basic_vowel"),
    ("voc_07", "이", "số hai", "basic_vowel"),
    ("voc_08", "가구", "đồ nội thất", "consonant"),
    ("voc_09", "나라", "đất nước", "consonant"),
    ("voc_10", "다리", "chân", "consonant"),
    ("voc_11", "라디오", "radio", "consonant"),
    ("voc_12", "어머니", "mẹ", "consonant"),
    ("voc_13", "바나나", "quả chuối", "consonant"),
    ("voc_14", "사과", "quả táo", "consonant"),
    ("voc_15", "아버지", "cha, bố", "consonant"),
    ("voc_16", "자두", "quả mận", "consonant"),
    ("voc_17", "차", "xe hơi", "consonant"),
    ("voc_18", "카메라", "máy ảnh", "consonant"),
    ("voc_19", "타조", "con đà điểu", "consonant"),
    ("voc_20", "파도", "sóng", "consonant"),
    ("voc_21", "하마", "con hà mã", "consonant"),
    ("voc_22", "새", "con chim", "compound_vowel"),
    ("voc_23", "얘기하다", "nói chuyện", "compound_vowel"),
    ("voc_24", "예의", "lễ nghĩa", "compound_vowel"),
    ("voc_25", "과자", "bánh ngọt, bánh quy", "compound_vowel"),
    ("voc_26", "돼지", "con lợn", "compound_vowel"),
    ("voc_27", "덥다", "nóng", "batchim"),
    ("voc_28", "웨이터", "người phục vụ", "compound_vowel"),
    ("voc_29", "가위", "cây kéo", "compound_vowel"),
    ("voc_30", "의사", "bác sĩ", "compound_vowel"),
    ("voc_31", "까치", "chim ác là", "tense_consonant"),
    ("voc_32", "머리띠", "cài tóc", "tense_consonant"),
    ("voc_33", "아빠", "bố", "tense_consonant"),
    ("voc_34", "싸다", "rẻ", "tense_consonant"),
    ("voc_35", "짜다", "mặn", "tense_consonant"),
    ("voc_36", "눈", "con mắt", "batchim"),
    ("voc_37", "숟가락", "cái thìa", "batchim"),
    ("voc_38", "젓가락", "đôi đũa", "batchim"),
    ("voc_39", "물", "nước", "batchim"),
    ("voc_40", "부엌", "nhà bếp", "batchim"),
    ("voc_41", "밥", "cơm", "batchim"),
    ("voc_42", "낮잠", "ngủ trưa", "batchim"),
    ("voc_43", "꽃", "hoa", "batchim"),
    ("voc_44", "낚시", "câu cá", "batchim"),
    ("voc_45", "많다", "nhiều", "double_batchim"),
    ("voc_46", "앉다", "ngồi", "double_batchim"),
    ("voc_47", "값", "giá", "double_batchim"),
    ("voc_48", "닭", "con gà", "double_batchim"),
    ("voc_49", "여덟", "số tám", "double_batchim"),
]

QUIZ_ITEMS = [
    ("1", "Phụ âm cuối của chữ '꽃' (hoa) được phát âm giống phụ âm nào?", "[t]", "Nhóm batchim ㄷ, ㅅ, ㅆ, ㅈ, ㅊ, ㅌ, ㅎ đều quy về âm đọc [t]."),
    ("2", "Từ '부엌에' (ở nhà bếp) khi đọc nối âm sẽ phát âm như thế nào?", "[부어케]", "Phụ âm cuối ㅋ nối thẳng lên vị trí âm câm ㅇ phía sau thành 케."),
    ("3", "Từ '값이' (giá cả) khi đọc nối âm sẽ phát âm như thế nào?", "[갑시]", "Batchim kép ㅄ giữ lại ㅂ ở âm trước và đá ㅅ sang thay chỗ cho ㅇ thành [갑시]."),
    ("4", "Từ '여덟' (số tám) được đọc là gì?", "[여덜]", "Trong từ 여덟, batchim kép ㄼ chỉ phát âm âm ㄹ nên đọc là [여덜]."),
    ("5", "Trật tự câu chuẩn trong tiếng Hàn là gì?", "Chủ ngữ + Tân ngữ + Động từ", "Ví dụ: 메이가 (Chủ ngữ) 밥을 (Tân ngữ) 먹습니다 (Động từ)."),
]


def hex_code(ch: str) -> str:
    return f"{ord(ch):X}"


def combine_hangul(ci: int, vi: int) -> str:
    return chr(0xAC00 + ci * 21 * 28 + vi * 28)


def pad_audio(raw_path: Path, out_path: Path):
    ffmpeg_exe = imageio_ffmpeg.get_ffmpeg_exe()
    subprocess.run(
        [
            ffmpeg_exe,
            "-y",
            "-i", str(raw_path),
            "-af", "adelay=120:all=1,apad=pad_dur=0.35",
            "-ar", "24000",
            "-ab", "64k",
            str(out_path),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    raw_path.unlink(missing_ok=True)


async def synth_one(text: str, voice: str, out_path: Path, rate: str = RATE_WORD):
    if out_path.exists() and out_path.stat().st_size > 1000:
        return
    raw_path = out_path.with_suffix(".raw.mp3")
    communicate = edge_tts.Communicate(text=text, voice=voice, rate=rate)
    await communicate.save(str(raw_path))
    pad_audio(raw_path, out_path)


async def generate_all_audio():
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    tasks = {}

    # 1. 19 phụ âm (luôn dùng giọng nữ SunHiNeural +0% để phát âm tên chữ rõ nét, đồng đều)
    for ch in CONSONANTS:
        out = AUDIO_DIR / f"con_{hex_code(ch)}.mp3"
        tasks[out] = (CONSONANT_NAMES[ch], VOICE_FEMALE, out, RATE_LETTER)

    # 2. 21 âm tiết nguyên âm (luôn dùng SunHiNeural +0% tránh bị méo tiếng/ngắt cụt)
    all_vowels = BASIC_VOWELS + COMPOUND_VOWELS
    for _ch, syl, _rom in all_vowels:
        out = AUDIO_DIR / f"syl_{hex_code(syl)}.mp3"
        tasks[out] = (syl, VOICE_FEMALE, out, RATE_LETTER)

    # 3. 190 tổ hợp ghép âm cơ bản (19 phụ âm x 10 nguyên âm cơ bản — SunHiNeural +0%)
    for ci, _c in enumerate(CONSONANTS):
        for v_ch, _syl, _rom in BASIC_VOWELS:
            syl = combine_hangul(ci, VOWEL_CODE[v_ch])
            out = AUDIO_DIR / f"syl_{hex_code(syl)}.mp3"
            if out not in tasks:
                tasks[out] = (syl, VOICE_FEMALE, out, RATE_LETTER)

    # 4. 7 ví dụ Batchim (từ đơn âm tiết -> SunHiNeural +0% rõ nhất)
    for code, _letters, _pron, _ex, kr in BATCHIM_RULES:
        out = AUDIO_DIR / f"{code}.mp3"
        tasks[out] = (kr, VOICE_FEMALE, out, RATE_LETTER)

    # 5. 49 từ vựng (từ 1 âm tiết dùng SunHiNeural +0%, từ nhiều âm tiết xen kẽ nữ/nam -10%)
    for idx, (code, kr, _vi, _grp) in enumerate(VOCAB_ITEMS):
        out = AUDIO_DIR / f"{code}.mp3"
        if len(kr) == 1:
            tasks[out] = (kr, VOICE_FEMALE, out, RATE_LETTER)
        else:
            voice = VOICE_FEMALE if idx % 2 == 0 else VOICE_MALE
            tasks[out] = (kr, voice, out, RATE_WORD)

    sem = asyncio.Semaphore(8)

    async def worker(text, voice, out_path, rate):
        async with sem:
            await synth_one(text, voice, out_path, rate)

    all_jobs = list(tasks.values())
    await asyncio.gather(*(worker(t, v, o, r) for t, v, o, r in all_jobs))
    print(f"Ensured {len(all_jobs)} MP3 files in {AUDIO_DIR}")


class AnswerPDF(FPDF):
    def header(self):
        self.set_font("ArialVN", "B", 13)
        self.set_text_color(30, 64, 175)
        self.cell(0, 8, "EPS-TOPIK (NHẬP MÔN) - BÀI 0: 한글 (HỆ THỐNG CHỮ VIẾT HANGEUL)", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp & đáp án Bài 0 (Hangeul)", align="C")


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

    pdf.add_font("ArialVN", "", find_font(["arial.ttf"]))
    pdf.add_font("ArialVN", "B", find_font(["arialbd.ttf"]))
    pdf.add_font("MalgunKR", "", find_font(["malgun.ttf"]))
    pdf.add_font("MalgunKR", "B", find_font(["malgunbd.ttf"]))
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
            pdf.set_fill_color(248, 250, 252) if r_idx % 2 == 1 else pdf.set_fill_color(255, 255, 255)
            line_counts = [
                max(1, len(pdf.multi_cell(w - 2, 5.0, str(text), split_only=True)))
                for text, w in zip(row, col_widths)
            ]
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
                pdf.multi_cell(w - 2, 5.0, str(text), align="C" if idx == 0 else "L")
            pdf.set_y(y_start + row_h)

    pdf.add_page()

    # Phần 1: Bảng chữ cái
    section_title("PHẦN 1: BẢNG CHỮ CÁI HANGEUL (40 CHỮ)")
    alpha_rows = [
        ("Nguyên âm cơ bản (10)", "  ·  ".join(f"{ch} ({rom})" for ch, _s, rom in BASIC_VOWELS)),
        ("Nguyên âm ghép (11)", "  ·  ".join(f"{ch} ({rom})" for ch, _s, rom in COMPOUND_VOWELS)),
        ("Bộ ba phụ âm (12)", "  ·  ".join(f"{p}/{a}/{t} ({s})" for p, a, t, s in CONSONANT_TRIPLETS)),
        ("Phụ âm còn lại (7)", "  ·  ".join(f"{ch} ({s})" for ch, s in OTHER_CONSONANTS)),
    ]
    add_table(["Nhóm chữ", "Danh sách chữ cái"], alpha_rows, [52, 138])

    # Phần 2: Batchim
    section_title("PHẦN 2: QUY TẮC PHÁT ÂM 7 NHÓM BATCHIM")
    bat_rows = [
        (str(i), " · ".join(letters), pron, ex)
        for i, (_code, letters, pron, ex, _kr) in enumerate(BATCHIM_RULES, start=1)
    ]
    add_table(["STT", "Nhóm phụ âm cuối", "Âm đọc", "Ví dụ"], bat_rows, [12, 76, 26, 76])

    # Phần 3: Từ vựng
    section_title(f"PHẦN 3: TỪ VỰNG LUYỆN ĐỌC HANGEUL ({len(VOCAB_ITEMS)} TỪ)")
    voc_rows = [
        (str(i), kr, vi, GROUP_LABELS[grp])
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], voc_rows, [12, 48, 82, 48])

    # Phần 4: Quiz
    section_title("PHẦN 4: ĐÁP ÁN TRẮC NGHIỆM (5 CÂU)")
    quiz_rows = [(num, q, ans, exp) for num, q, ans, exp in QUIZ_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], quiz_rows, [12, 66, 34, 78])

    out_pdf = PDF_DIR / "Dap_an_Bai_0_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
