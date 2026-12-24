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

# Tab 1: 12 câu luyện nghe Bầu không khí & Quan hệ đồng nghiệp
LISTENING_ITEMS = [
    ("q01", "상사", "cấp trên", "상사 là cấp trên, trái nghĩa với 부하 (cấp dưới)."),
    ("q02", "부하", "cấp dưới", "부하 là cấp dưới trong công ty."),
    ("q03", "사이가 좋다", "mối quan hệ tốt", "사이가 좋다 là có mối quan hệ tốt."),
    ("q04", "사이가 나쁘다", "mối quan hệ xấu", "사이가 나쁘다 là có mối quan hệ xấu."),
    ("q05", "분위기가 좋다", "bầu không khí làm việc tốt", "분위기가 좋다 là bầu không khí làm việc tốt."),
    ("q06", "분위기가 나쁘다", "bầu không khí không tốt", "분위기가 나쁘다 là bầu không khí làm việc không tốt / căng thẳng."),
    ("q07", "자유롭다", "tự do, thoải mái", "자유롭다 là tự do, thoải mái; trái nghĩa với 규율이 엄격하다 (kỷ luật nghiêm khắc)."),
    ("q08", "규율이 엄격하다", "kỷ luật nghiêm khắc", "규율이 엄격하다 là kỷ luật / nội quy nghiêm khắc."),
    ("q09", "화를 내다", "nổi giận", "화를 내다 là nổi giận, khác với 짜증을 내다 (bực bội, cáu gắt)."),
    ("q10", "짜증을 내다", "bực bội, cáu gắt", "짜증을 내다 là bực bội, cáu gắt."),
    ("q11", "오해하다", "hiểu lầm", "오해하다 là hiểu lầm, khác với 사과하다 (xin lỗi) và 화해하다 (làm hòa)."),
    ("q12", "화해하다", "làm hòa", "화해하다 là làm hòa sau khi xảy ra mâu thuẫn / cãi vã."),
]

# Tab 2: 53 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; không phiên âm [...])
VOCAB_ITEMS = [
    # Bầu không khí nơi làm việc (19 thẻ)
    ("v01", "동료", "đồng nghiệp", "Bầu không khí nơi làm việc"),
    ("v02", "상사", "cấp trên", "Bầu không khí nơi làm việc"),
    ("v03", "부하", "cấp dưới", "Bầu không khí nơi làm việc"),
    ("v04", "사이가 좋다", "mối quan hệ tốt", "Bầu không khí nơi làm việc"),
    ("v05", "사이가 나쁘다", "mối quan hệ xấu", "Bầu không khí nơi làm việc"),
    ("v06", "가깝다", "gần gũi", "Bầu không khí nơi làm việc"),
    ("v07", "친하다", "thân thiết", "Bầu không khí nơi làm việc"),
    ("v08", "격려하다", "động viên, khích lệ", "Bầu không khí nơi làm việc"),
    ("v09", "서로 위해 주다", "quan tâm, giúp đỡ lẫn nhau", "Bầu không khí nơi làm việc"),
    ("v10", "분위기가 좋다", "bầu không khí tốt", "Bầu không khí nơi làm việc"),
    ("v11", "분위기가 나쁘다", "bầu không khí xấu", "Bầu không khí nơi làm việc"),
    ("v12", "자유롭다", "tự do, thoải mái", "Bầu không khí nơi làm việc"),
    ("v13", "규율이 엄격하다", "kỷ luật nghiêm khắc", "Bầu không khí nơi làm việc"),
    ("v14", "잘하다", "làm tốt", "Bầu không khí nơi làm việc"),
    ("v15", "힘내다", "cố lên", "Bầu không khí nơi làm việc"),
    ("v16", "정도", "mức độ", "Bầu không khí nơi làm việc"),
    ("v17", "지내다", "trải qua, sống", "Bầu không khí nơi làm việc"),
    ("v18", "모두", "tất cả", "Bầu không khí nơi làm việc"),
    ("v19", "윗분", "cấp trên / người lớn tuổi", "Bầu không khí nơi làm việc"),
    # Quan hệ đồng nghiệp (22 thẻ)
    ("v20", "믿다", "tin tưởng", "Quan hệ đồng nghiệp"),
    ("v21", "의지하다", "dựa vào, nương tựa", "Quan hệ đồng nghiệp"),
    ("v22", "아끼다", "quý mến, yêu thương", "Quan hệ đồng nghiệp"),
    ("v23", "따르다", "nghe theo, kính trọng", "Quan hệ đồng nghiệp"),
    ("v24", "화를 내다", "nổi giận", "Quan hệ đồng nghiệp"),
    ("v25", "짜증을 내다", "bực bội, cáu gắt", "Quan hệ đồng nghiệp"),
    ("v26", "말다툼을 하다", "cãi nhau", "Quan hệ đồng nghiệp"),
    ("v27", "소리를 지르다", "la hét, quát mắng", "Quan hệ đồng nghiệp"),
    ("v28", "오해하다", "hiểu lầm", "Quan hệ đồng nghiệp"),
    ("v29", "사과하다", "xin lỗi", "Quan hệ đồng nghiệp"),
    ("v30", "화해하다", "làm hòa", "Quan hệ đồng nghiệp"),
    ("v31", "에게", "cho, tới (dùng sau danh từ chỉ người - văn viết)", "Quan hệ đồng nghiệp"),
    ("v32", "한테", "cho, tới (dùng sau danh từ chỉ người - văn nói)", "Quan hệ đồng nghiệp"),
    ("v33", "자꾸", "cứ, liên tục", "Quan hệ đồng nghiệp"),
    ("v34", "부장", "trưởng phòng", "Quan hệ đồng nghiệp"),
    ("v35", "생각하다", "suy nghĩ", "Quan hệ đồng nghiệp"),
    ("v36", "놀리다", "trêu chọc", "Quan hệ đồng nghiệp"),
    ("v37", "잔소리하다", "cằn nhằn", "Quan hệ đồng nghiệp"),
    ("v38", "그래도", "tuy vậy, dù vậy", "Quan hệ đồng nghiệp"),
    ("v39", "가끔", "thỉnh thoảng", "Quan hệ đồng nghiệp"),
    ("v40", "무섭다", "đáng sợ", "Quan hệ đồng nghiệp"),
    ("v41", "사고가 나다", "xảy ra tai nạn", "Quan hệ đồng nghiệp"),
    # Từ vựng EPS bổ sung (12 thẻ)
    ("v42", "회식", "liên hoan công ty", "Từ vựng EPS bổ sung"),
    ("v43", "유대감", "sự gắn kết, tình cảm thân thiết", "Từ vựng EPS bổ sung"),
    ("v44", "친목", "tình hữu nghị, sự thân thiết", "Từ vựng EPS bổ sung"),
    ("v45", "팀워크", "tinh thần làm việc nhóm", "Từ vựng EPS bổ sung"),
    ("v46", "권유", "sự mời, sự khuyến khích", "Từ vựng EPS bổ sung"),
    ("v47", "거절하다", "từ chối", "Từ vựng EPS bổ sung"),
    ("v48", "음주", "việc uống rượu", "Từ vựng EPS bổ sung"),
    ("v49", "추세", "xu hướng", "Từ vựng EPS bổ sung"),
    ("v50", "성격", "tính cách", "Từ vựng EPS bổ sung"),
    ("v51", "딱딱하다", "cứng nhắc, không thoải mái", "Từ vựng EPS bổ sung"),
    ("v52", "까다롭다", "khó tính, khắt khe", "Từ vựng EPS bổ sung"),
    ("v53", "싸우다", "cãi nhau, đánh nhau", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-는/(으)ㄴ 편이다' & '-거든요'
GRAMMAR_ITEMS = [
    ("g01", "Tôi thuộc dạng hay về quê. (가다)", "저는 고향에 자주 가는 편이에요.", "가다 là động từ → + 는 편이에요"),
    ("g02", "Bầu không khí công ty tôi tương đối tốt. (좋다)", "우리 회사는 분위기가 좋은 편이에요.", "좋다 là tính từ có 받침 → + 은 편이에요"),
    ("g03", "Giá quán ăn này khá đắt nhỉ. (비싸다)", "이 식당은 값이 비싼 편이네요.", "비싸다 là tính từ không có 받침 → + ㄴ 편이네요"),
    ("g04", "Tôi thuộc dạng đọc nhiều sách. (읽다)", "저는 책을 많이 읽는 편이에요.", "읽다 là động từ → + 는 편이에요"),
    ("g05", "Công ty khá gần nhà. (가깝다)", "회사가 집에서 가까운 편이에요.", "가깝다 bất quy tắc ㅂ đổi thành 우 → 가까운 편이에요"),
    ("g06", "Quán cà phê này giá cà phê khá rẻ. (싸다)", "이 커피숍은 커피 값이 싼 편이에요.", "싸다 là tính từ không có 받침 → + ㄴ 편이에요"),
    ("g07", "Công việc của tôi thuộc dạng hơi vất vả. (힘들다)", "제 일은 좀 힘든 편이에요.", "힘들다 bỏ ㄹ + ㄴ → 힘든 편이에요"),
    ("g08", "Các đồng nghiệp tương đối thân nhau. (친하다)", "동료들이 서로 친한 편이에요.", "친하다 là tính từ không có 받침 → + ㄴ 편이에요"),
    ("g09", "Quán ăn này rất nổi tiếng. Tại đồ ăn rẻ và ngon mà. (맛있다)", "이 식당은 인기가 많아요. 음식이 싸고 맛있거든요.", "Gắn -거든요 giải thích lý do"),
    ("g10", "Các đồng nghiệp công ty ai cũng thích Agung. Vì tính cách Agung tốt mà. (좋다)", "회사 동료들이 모두 아궁 씨를 좋아해요. 아궁 씨가 성격이 좋거든요.", "Gắn -거든요 sau 좋다"),
    ("g11", "Vâng, sáng nay tôi đã dọn dẹp rồi đấy. (청소하다)", "네, 아침에 청소를 했거든요.", "Quá khứ -았/었- + -거든요"),
    ("g12", "Tôi thích công ty của mình. Vì bầu không khí tốt mà. (좋다)", "저는 우리 회사가 좋아요. 분위기가 좋거든요.", "Gắn -거든요 sau 좋다"),
    ("g13", "Tôi phải uống thuốc. Vì tôi bị cảm rồi mà. (감기에 걸리다)", "약을 먹어야 해요. 감기에 걸렸거든요.", "Quá khứ 걸렸- + -거든요"),
    ("g14", "Vì tôi đã hiểu lầm Dara mà. (오해하다)", "제가 다라 씨를 오해했거든요.", "Quá khứ 오해했- + -거든요"),
    ("g15", "Vâng, tại Madhu rất chăm chỉ mà. (성실하다)", "네, 마두 씨가 아주 성실하거든요.", "Gắn -거든요 sau 성실하다"),
]

# Tab 4: 14 câu bẫy chia đuôi '-는/(으)ㄴ 편이다'
PARTICLE_ITEMS = [
    ("1", "저는 고향에 자주 가( ? )이에요. [가다]", "-는 편", "가다 là động từ → 가는 편."),
    ("2", "우리 회사는 분위기가 좋( ? )이에요. [좋다]", "-은 편", "좋다 là tính từ có 받침 → 좋은 편."),
    ("3", "이 커피숍은 커피 값이 싸( ? )이에요. [싸다]", "-ㄴ 편", "싸다 là tính từ không có 받침 → 싼 편."),
    ("4", "저는 책을 많이 읽( ? )이에요. [읽다]", "-는 편", "읽다 là động từ → 읽는 편."),
    ("5", "회사가 집에서 가깝( ? )이에요. [가깝다]", "-ㄴ 편", "가깝다 bất quy tắc ㅂ → 가까운 편."),
    ("6", "이 농구 선수는 키가 작( ? )이에요. [작다]", "-은 편", "작다 là tính từ có 받침 → 작은 편."),
    ("7", "우리 회사는 일이 힘들( ? )이에요. [힘들다]", "-ㄴ 편", "힘들다 bỏ ㄹ + ㄴ → 힘든 편."),
    ("8", "저는 요리를 잘하( ? )이에요. [잘하다]", "-는 편", "잘하다 là động từ → 잘하는 편."),
    ("9", "이 식당은 음식이 맛있( ? )이에요. [맛있다]", "-는 편", "맛있다 luôn cộng -는 편."),
    ("10", "동료들이 서로 친하( ? )이에요. [친하다]", "-ㄴ 편", "친하다 là tính từ không có 받침 → 친한 편."),
    ("11", "오늘은 손님이 많( ? )이에요. [많다]", "-은 편", "많다 là tính từ có 받침 → 많은 편."),
    ("12", "우리 회사는 분위기가 자유롭( ? )이에요. [자유롭다]", "-ㄴ 편", "자유롭다 bất quy tắc ㅂ → 자유로운 편."),
    ("13", "제 방은 조금 크( ? )이에요. [크다]", "-ㄴ 편", "크다 là tính từ không có 받침 → 큰 편."),
    ("14", "저는 일찍 자( ? )이에요. [자다]", "-는 편", "자다 là động từ → 자는 편."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "① 나는 동료들과 사이가 좋아요.", "① 사이가 좋아요 (mối quan hệ tốt) dùng đúng. Sai: ② 규칙을 지키세요; ③ 짜증을 냈어요 / 소리를 질렀어요; ④ 지퍼를 올리세요."),
    ("2", "③ 자유롭습니다", "③ 자유롭습니다 (tự do, thoải mái) phù hợp với việc có thể mặc áo phông đi làm."),
    ("3", "① 두 사람은 어제 싸웠습니다.", "① đúng — cả hai đều xin lỗi vì hôm qua đã nổi giận với nhau."),
    ("4", "③ 화내는 일이 없어질 것입니다", "③ 화내는 일이 없어질 것입니다 (sẽ không còn chuyện nổi giận) đúng với ý tạo bầu không khí nơi làm việc tốt."),
    ("5", "③ 회식에서 반드시 술을 마셔야 하는 것은 아닙니다.", "③ đúng — trong bài nêu rõ: nếu không uống rượu thì có thể giữ phép lịch sự để từ chối (예의를 지켜 거절해도 됩니다)."),
    ("6", "① 성실하거든요", "① 성실하거든요 (vì rất chăm chỉ mà) dùng đúng để giải thích lý do ở cuối câu."),
    ("7", "① 회사가 집에서 가까운 편이에요.", "① 가깝다 bất quy tắc ㅂ đổi thành 우 → 가까운 편이에요. Sai: ② 가깝은 → 가까운; ③ 읽은 → 읽는 (động từ); ④ 힘들은 → 힘든 (bỏ ㄹ)."),
    ("8", "① 화해했습니다", "① 화해했습니다 (đã làm hòa) đúng với ngữ cảnh nói lời xin lỗi trước sau khi cãi nhau."),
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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 2 (BẢN MỚI) - BÀI 33: 동료와의 관계", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 33", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE BẦU KHÔNG KHÍ & QUAN HỆ ĐỒNG NGHIỆP (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 74, 104])

    # Phần 2
    section_title(f"PHẦN 2: BẦU KHÔNG KHÍ, QUAN HỆ ĐỒNG NGHIỆP & TỪ VỰNG EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 46, 78, 54])

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-는/(으)ㄴ 편이다' & '-거든요' ({len(GRAMMAR_ITEMS)} THẺ)")
    rows_p3 = [
        (str(i), prompt, kr_back, note)
        for i, (_code, prompt, kr_back, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn", "Giải thích"], rows_p3, [12, 62, 62, 54])

    # Phần 4
    section_title(f"PHẦN 4: BẪY CHIA ĐUÔI '-는/(으)ㄴ 편이다' ({len(PARTICLE_ITEMS)} CÂU)")
    rows_p4 = [(num, sent, ans, exp) for num, sent, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 74, 24, 80])

    # Phần 5
    section_title(f"PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK ({len(READING_ITEMS)} CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p5, [12, 72, 106])

    out_pdf = PDF_DIR / "Dap_an_Bai_33_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
