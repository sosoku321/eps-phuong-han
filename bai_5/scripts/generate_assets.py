import asyncio
import os
import subprocess
from pathlib import Path
import edge_tts
from gtts import gTTS
import imageio_ffmpeg
from fpdf import FPDF

BASE_DIR = Path(__file__).resolve().parent.parent
AUDIO_DIR = BASE_DIR / "assets" / "audio"
PDF_DIR = BASE_DIR / "assets" / "pdf"

VOICE_FEMALE = "ko-KR-SunHiNeural"
VOICE_MALE = "ko-KR-InJoonNeural"
RATE = "-10%"

LISTENING_ITEMS = [
    ("q01", "유월, 십사일.", "6월 14일", "[유월 십싸일]", "Tháng 6 đọc rút gọn là [유월], 14일 đọc là [십싸일]."),
    ("q02", "시월, 이십오일.", "10월 25일", "[시월 이시보일]", "Tháng 10 đọc rút gọn là [시월], 25일 nối âm là [이시보일]."),
    ("q03", "일월, 이일.", "1월 2일", "[이뤌 이일]", "1월 nối âm thành [이뤌] (có âm ㄹ), khác với 2월 [이월]."),
    ("q04", "구월, 삼일.", "9월 3일", "[구월 사밀]", "3일 nối âm thành [사밀], khác với 4일 [사일]."),
    ("q05", "팔월, 십오일.", "8월 15일", "[파뤌 시보일]", "8월 15일 đọc nối âm là [파뤌 시보일]."),
    ("q06", "십일월, 사일.", "11월 4일", "[시비뤌 사일]", "11월 nối âm liên tiếp thành [시비뤌]."),
    ("q07", "유월, 육일.", "6월 6일", "[유월 유길]", "Tháng 6 đọc là [유월], còn ngày 6 nối âm thành [유길]."),
    ("q08", "삼월, 십육일.", "3월 16일", "[사뭘 심뉴길]", "16일 biến âm đặc biệt thành [심뉴길]."),
    ("q09", "십이월, 이십사일.", "12월 24일", "[시비월 이십싸일]", "12월 24일 đọc là [시비월 이십싸일]."),
    ("q10", "사월, 팔일.", "4월 8일", "[사월 파릴]", "8일 nối âm thành [파릴]."),
    ("q11", "칠월, 칠일.", "7월 7일", "[치뤌 치릴]", "7월 7일 đọc nối âm là [치뤌 치릴]."),
    ("q12", "오월, 이십일.", "5월 20일", "[오월 이시빌]", "20일 nối âm thành [이시빌]."),
]

PARTICLE_ITEMS = [
    ("1", "월요일 ( ? ) 일해요.", "에", "Thứ trong tuần là mốc cố định -> dùng 에"),
    ("2", "그저께 ( ? ) 영화를 봤어요.", "X", "그저께 (hôm kia) không đi với 에"),
    ("3", "매일 ( ? ) 한국어를 공부해요.", "X", "매일 (hàng ngày) mang nghĩa tần suất -> không dùng 에"),
    ("4", "주말 ( ? ) 집에서 쉬어요.", "에", "주말 (cuối tuần) có dùng 에"),
    ("5", "모레 ( ? ) 병원에 갈 거예요.", "X", "모레 (ngày kia) không đi với 에"),
    ("6", "매달 ( ? ) 고향에 돈을 보내요.", "X", "매달 (hàng tháng) có chữ 매 -> không dùng 에"),
    ("7", "작년 ( ? ) 한국에 왔어요.", "에", "작년 (năm ngoái) có dùng 에"),
    ("8", "주마다 ( ? ) 운동해요.", "X", "Từ có đuôi 마다 không đi với 에"),
    ("9", "10월 1일 ( ? ) 친구가 와요.", "에", "Ngày tháng cụ thể có dùng 에"),
    ("10", "해마다 ( ? ) 설날에 고향에 가요.", "X", "해마다 (hàng năm) có đuôi 마다 -> không dùng 에"),
    ("11", "어제 ( ? ) 시장에 갔어요.", "X", "어제 (hôm qua) không đi với 에"),
    ("12", "다음 주 ( ? ) 시험을 봐요.", "에", "다음 주 (tuần sau) có dùng 에"),
    ("13", "날마다 ( ? ) 일해요.", "X", "날마다 (mỗi ngày) không đi với 에"),
    ("14", "매월 ( ? ) 월급을 받아요.", "X", "매월 (hàng tháng) không đi với 에"),
]

PAST_VERB_ITEMS = [
    ("v01", "자다", "잤어요", "đã ngủ", "Nhánh 1 (ㅏ/ㅗ + 았어요)"),
    ("v02", "가다", "갔어요", "đã đi", "Nhánh 1 (ㅏ/ㅗ + 았어요)"),
    ("v03", "오다", "왔어요", "đã đến (ㅗ + 았 = 왔)", "Nhánh 1 (ㅏ/ㅗ + 았어요)"),
    ("v04", "보다", "봤어요", "đã xem (ㅗ + 았 = 봤)", "Nhánh 1 (ㅏ/ㅗ + 았어요)"),
    ("v05", "만나다", "만났어요", "đã gặp", "Nhánh 1 (ㅏ/ㅗ + 았어요)"),
    ("v06", "일하다", "일했어요", "đã làm việc", "Nhánh 2 (하다 -> 했어요)"),
    ("v07", "운동하다", "운동했어요", "đã tập thể dục", "Nhánh 2 (하다 -> 했어요)"),
    ("v08", "요리하다", "요리했어요", "đã nấu ăn", "Nhánh 2 (하다 -> 했어요)"),
    ("v09", "공부하다", "공부했어요", "đã học", "Nhánh 2 (하다 -> 했어요)"),
    ("v10", "쇼핑하다", "쇼핑했어요", "đã mua sắm", "Nhánh 2 (하다 -> 했어요)"),
    ("v11", "먹다", "먹었어요", "đã ăn", "Nhánh 3 (Khác + 었어요)"),
    ("v12", "쉬다", "쉬었어요", "đã nghỉ ngơi", "Nhánh 3 (Khác + 었어요)"),
    ("v13", "읽다", "읽었어요", "đã đọc (nối âm [일거써요])", "Nhánh 3 (Khác + 었어요)"),
    ("v14", "마시다", "마셨어요", "đã uống (ㅣ + ㅓ = ㅕ)", "Nhánh 3 (Khác + 었어요)"),
]

READING_ITEMS = [
    ("1", '7월 15일 -> ③ 날짜', "Ngày 15 tháng 7 là ngày tháng (날짜)."),
    ("2", '토요일, 일요일 -> ③ 주말', "Thứ Bảy và Chủ nhật là cuối tuần (주말)."),
    ("3", '④ 선생님은 한국 사람입니다.', "Chủ ngữ kết thúc bằng phụ âm (님) đi với 은; ① 옷장이, ② 농부가, ③ 텔레비전을."),
    ("4", '② 어제 신문을 읽었어요.', "읽다 chia quá khứ là 읽었어요; ① 일했어요, ③ 왔어요, ④ 갔어요."),
    ("5", '③ 음력으로 생일을 기념하는 사람도 있습니다.', "Có người kỷ niệm sinh nhật theo âm lịch (음력)."),
    ("6", '③ 그저께 (( ____ ) 영화를 봤어요.)', "봤어요 là quá khứ nên chọn 그저께 (hôm kia) và không cần tiểu từ 에."),
    ("7", '③ 주말마다 쉬어요.', "Từ có đuôi 마다 không đi với 에; ① 매일, ② 어제, ④ 모레 đều không dùng 에."),
    ("8", '② 왔어요 (작년에 한국에 ( ____ ).)', "작년 (năm ngoái) đi với thì quá khứ: 오다 -> 왔어요."),
]


def pad_audio(raw_path: Path, out_path: Path, tempo: float = 1.0):
    ffmpeg_exe = imageio_ffmpeg.get_ffmpeg_exe()
    af_parts = []
    if tempo != 1.0:
        af_parts.append(f"atempo={tempo}")
    af_parts.append("adelay=200:all=1")
    af_parts.append("apad=pad_dur=0.60")
    subprocess.run(
        [
            ffmpeg_exe,
            "-y",
            "-i", str(raw_path),
            "-af", ",".join(af_parts),
            "-ar", "24000",
            "-ab", "64k",
            str(out_path),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    raw_path.unlink(missing_ok=True)


def synth_gtts(text: str, out_path: Path):
    raw_path = out_path.with_suffix(".raw.mp3")
    gTTS(text=text, lang="ko").save(str(raw_path))
    pad_audio(raw_path, out_path, tempo=0.92)


async def synth_one(text: str, voice: str, out_path: Path):
    raw_path = out_path.with_suffix(".raw.mp3")
    communicate = edge_tts.Communicate(text=text, voice=voice, rate=RATE)
    await communicate.save(str(raw_path))
    pad_audio(raw_path, out_path, tempo=1.0)


async def generate_all_audio():
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    for code, tts_text, *_rest in LISTENING_ITEMS:
        synth_gtts(tts_text, AUDIO_DIR / f"{code}.mp3")

    for code, base, past, *_rest in PAST_VERB_ITEMS:
        tts_text = f"{base}, {past}"
        synth_gtts(tts_text, AUDIO_DIR / f"{code}.mp3")

    print(f"Generated {len(LISTENING_ITEMS) + len(PAST_VERB_ITEMS)} MP3 files in {AUDIO_DIR}")


class AnswerPDF(FPDF):
    def header(self):
        self.set_font("ArialVN", "B", 13)
        self.set_text_color(30, 64, 175)
        self.cell(0, 8, "EPS-TOPIK QUYỂN 1 (BẢN MỚI) - BÀI 5: 날짜와 요일 (NGÀY VÀ THỨ)", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 5", align="C")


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

        pdf.set_font("ArialVN", "", 9.2)
        for r_idx, row in enumerate(rows):
            if r_idx % 2 == 1:
                pdf.set_fill_color(248, 250, 252)
            else:
                pdf.set_fill_color(255, 255, 255)

            # Calculate max height needed
            line_counts = []
            for text, w in zip(row, col_widths):
                lines = pdf.multi_cell(w - 2, 5.2, str(text), split_only=True)
                line_counts.append(max(1, len(lines)))
            row_h = max(line_counts) * 5.2 + 2

            if pdf.get_y() + row_h > 280:
                pdf.add_page()
                pdf.set_font("ArialVN", "B", 9.5)
                pdf.set_fill_color(226, 232, 240)
                for h, w in zip(headers, col_widths):
                    pdf.cell(w, 7.5, h, border=1, align="C", fill=True)
                pdf.ln()
                pdf.set_font("ArialVN", "", 9.2)

            y_start = pdf.get_y()
            x_start = pdf.get_x()
            for idx, (text, w) in enumerate(zip(row, col_widths)):
                x_cur = x_start + sum(col_widths[:idx])
                pdf.set_xy(x_cur, y_start)
                pdf.rect(x_cur, y_start, w, row_h, style="DF" if r_idx % 2 == 1 else "D")
                pdf.set_xy(x_cur + 1, y_start + 1)
                align = "C" if idx == 0 else "L"
                pdf.multi_cell(w - 2, 5.2, str(text), align=align)
            pdf.set_y(y_start + row_h)

    pdf.add_page()

    # Phần 1
    section_title("PHẦN 1: LUYỆN NGHE NGÀY & THÁNG (12 CÂU)")
    rows_p1 = [
        (str(i), ans, pron, exp)
        for i, (_code, _tts, ans, pron, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án", "Phiên âm chuẩn", "Giải thích"], rows_p1, [14, 30, 42, 104])

    # Phần 2
    section_title("PHẦN 2: BẪY TIỂU TỪ '에' (14 CÂU)")
    rows_p2 = [(num, q, ans, exp) for num, q, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p2, [14, 68, 18, 90])

    # Phần 3
    section_title(f"PHẦN 3: CHIA THÌ QUÁ KHỨ '-았/었-' ({len(PAST_VERB_ITEMS)} ĐỘNG TỪ)")
    rows_p3 = [
        (str(i), base, past, f"{meaning} — {rule}")
        for i, (_code, base, past, meaning, rule) in enumerate(PAST_VERB_ITEMS, start=1)
    ]
    add_table(["STT", "Nguyên thể", "Quá khứ", "Nghĩa & Quy tắc"], rows_p3, [14, 34, 36, 106])

    # Phần 4
    section_title("PHẦN 4: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 CÂU)")
    rows_p4 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích chi tiết"], rows_p4, [14, 72, 104])

    out_pdf = PDF_DIR / "Dap_an_Bai_5_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
