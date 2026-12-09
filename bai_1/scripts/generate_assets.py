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

# Tab 1: 12 câu luyện nghe & bắt âm từ vựng (q01..q12)
LISTENING_ITEMS = [
    ("q01", "태국", "Thái Lan", "태국 (Thái Lan) bật hơi âm đầu ㅌ, khác với 중국 (Trung Quốc) và 한국 (Hàn Quốc)."),
    ("q02", "중국", "Trung Quốc", "중국 (Trung Quốc) bắt đầu bằng phụ âm ㅈ [중]."),
    ("q03", "농부", "Nông dân", "농부 (nông dân) có âm mũi ㄴ ở đầu, khác với 어부 (ngư dân)."),
    ("q04", "어부", "Ngư dân", "어부 (ngư dân) mở đầu bằng nguyên âm 어, không có phụ âm đầu."),
    ("q05", "몽골", "Mông Cổ", "몽골 (Mông Cổ) có hai âm tròn môi ㅗ và 받침 ㅇ, ㄹ."),
    ("q06", "미얀마", "Myanmar", "미얀마 (Myanmar) có 3 âm tiết rõ nét [미-얀-마]."),
    ("q07", "목수", "Thợ mộc", "목수 (thợ mộc) đọc căng âm tiết thứ 2 thành [목쑤]."),
    ("q08", "기술자", "Kỹ thuật viên", "기술자 (kỹ thuật viên) đọc căng âm cuối thành [기술짜]."),
    ("q09", "방글라데시", "Bangladesh", "방글라데시 (Bangladesh) kết thúc bằng 시, khác với nhóm nước đuôi 스탄."),
    ("q10", "우즈베키스탄", "Uzbekistan", "우즈베키스탄 (Uzbekistan) bắt đầu bằng 우즈베."),
    ("q11", "간호사", "Y tá", "간호사 (y tá) có âm ㅎ nhẹ ở giữa [간호사]."),
    ("q12", "회사원", "Nhân viên công ty", "회사원 (nhân viên công ty) có nguyên âm đôi 회 [훼/회]."),
]

# Tab 2: 47 thẻ từ vựng Quốc gia, Nghề nghiệp & EPS bổ sung (v01..v47, 1 từ / 1 thẻ)
VOCAB_ITEMS = [
    ("v01", "한국", "[한국]", "Hàn Quốc", "Quốc gia"),
    ("v02", "베트남", "[베트남]", "Việt Nam", "Quốc gia"),
    ("v03", "네팔", "[네팔]", "Nepal", "Quốc gia"),
    ("v04", "동티모르", "[동티모르]", "Đông Timor", "Quốc gia"),
    ("v05", "라오스", "[라오스]", "Lào", "Quốc gia"),
    ("v06", "몽골", "[몽골]", "Mông Cổ", "Quốc gia"),
    ("v07", "미얀마", "[미얀마]", "Myanmar", "Quốc gia"),
    ("v08", "방글라데시", "[방글라데시]", "Bangladesh", "Quốc gia"),
    ("v09", "스리랑카", "[스리랑카]", "Sri Lanka", "Quốc gia"),
    ("v10", "우즈베키스탄", "[우즈베키스탄]", "Uzbekistan", "Quốc gia"),
    ("v11", "인도네시아", "[인도네시아]", "Indonesia", "Quốc gia"),
    ("v12", "중국", "[중국]", "Trung Quốc", "Quốc gia"),
    ("v13", "캄보디아", "[캄보디아]", "Campuchia", "Quốc gia"),
    ("v14", "키르기스스탄", "[키르기스스탄]", "Kyrgyzstan", "Quốc gia"),
    ("v15", "타지키스탄", "[타지키스탄]", "Tajikistan", "Quốc gia"),
    ("v16", "태국", "[태국]", "Thái Lan", "Quốc gia"),
    ("v17", "파키스탄", "[파키스탄]", "Pakistan", "Quốc gia"),
    ("v18", "필리핀", "[필리핀]", "Philippines", "Quốc gia"),
    ("v19", "학생", "[학쌩]", "học sinh, sinh viên", "Nghề nghiệp"),
    ("v20", "선생님", "[선생님]", "giáo viên", "Nghề nghiệp"),
    ("v21", "회사원", "[회사원]", "nhân viên công ty", "Nghề nghiệp"),
    ("v22", "근로자", "[글로자]", "người lao động", "Nghề nghiệp"),
    ("v23", "공무원", "[공무원]", "công chức nhà nước", "Nghề nghiệp"),
    ("v24", "점원", "[저뭔]", "nhân viên bán hàng", "Nghề nghiệp"),
    ("v25", "경찰관", "[경찰관]", "cảnh sát", "Nghề nghiệp"),
    ("v26", "소방관", "[소방관]", "lính cứu hỏa", "Nghề nghiệp"),
    ("v27", "의사", "[의사]", "bác sĩ", "Nghề nghiệp"),
    ("v28", "간호사", "[간호사]", "y tá", "Nghề nghiệp"),
    ("v29", "기술자", "[기술짜]", "kỹ thuật viên", "Nghề nghiệp"),
    ("v30", "목수", "[목쑤]", "thợ mộc", "Nghề nghiệp"),
    ("v31", "요리사", "[요리사]", "đầu bếp", "Nghề nghiệp"),
    ("v32", "운전기사", "[운전기사]", "tài xế, lái xe", "Nghề nghiệp"),
    ("v33", "농부", "[농부]", "nông dân", "Nghề nghiệp"),
    ("v34", "어부", "[어부]", "ngư dân", "Nghề nghiệp"),
    ("v35", "주부", "[주부]", "nội trợ", "Nghề nghiệp"),
    ("v36", "자영업자", "[자영업짜]", "kinh doanh tự do", "Nghề nghiệp"),
    ("v37", "외국인 등록증", "[외구긴 등녹쯩]", "Thẻ đăng ký người nước ngoài", "Từ vựng EPS bổ sung"),
    ("v38", "성명", "[성명]", "Họ và tên (trên giấy tờ)", "Từ vựng EPS bổ sung"),
    ("v39", "국적", "[국쩍]", "Quốc tịch", "Từ vựng EPS bổ sung"),
    ("v40", "국가", "[국까]", "Quốc gia (trên giấy tờ)", "Từ vựng EPS bổ sung"),
    ("v41", "체류자격", "[체류자격]", "Tư cách lưu trú", "Từ vựng EPS bổ sung"),
    ("v42", "발급일자", "[발그빌짜]", "Ngày cấp", "Từ vựng EPS bổ sung"),
    ("v43", "성별", "[성별]", "Giới tính", "Từ vựng EPS bổ sung"),
    ("v44", "나이", "[나이]", "Tuổi", "Từ vựng EPS bổ sung"),
    ("v45", "고향", "[고향]", "Quê hương", "Từ vựng EPS bổ sung"),
    ("v46", "반갑습니다", "[반갑씀니다]", "Rất vui được gặp", "Từ vựng EPS bổ sung"),
    ("v47", "실례지만", "[실례지만]", "Xin lỗi cho hỏi...", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '입니다 / 입니까?' (g01..g15)
GRAMMAR_ITEMS = [
    ("g01", "Tôi là người Việt Nam.", "저는 베트남 사람입니다.", "[저는 베트남 사라밈니다]"),
    ("g02", "Bạn là người nước nào?", "어느 나라 사람입니까?", "[어느 나라 사라밈니까]"),
    ("g03", "Tôi là người Hàn Quốc.", "저는 한국 사람입니다.", "[저는 한국 사라밈니다]"),
    ("g04", "Tôi là người lao động.", "저는 근로자입니다.", "[저는 글로자임니다]"),
    ("g05", "Bạn là nhân viên công ty phải không?", "회사원입니까?", "[회사워님니까]"),
    ("g06", "Không, tôi là kỹ thuật viên.", "아니요. 저는 기술자입니다.", "[아니요. 저는 기술짜임니다]"),
    ("g07", "Bạn Riri có phải là học sinh không?", "리리 씨는 학생입니까?", "[리리 씨는 학쌩임니까]"),
    ("g08", "Vâng, tôi là học sinh.", "네, 저는 학생입니다.", "[네, 저는 학쌩임니다]"),
    ("g09", "Ai vậy ạ?", "누구입니까?", "[누구임니까]"),
    ("g10", "Tôi là Tuan.", "저는 투안입니다.", "[저는 투아님니다]"),
    ("g11", "Anh Carlo là thợ mộc phải không?", "칼로 씨는 목수입니까?", "[칼로 씨는 목쑤임니까]"),
    ("g12", "Không, anh ấy là nông dân.", "아니요. 농부입니다.", "[아니요. 농부임니다]"),
    ("g13", "Rất hân hạnh được gặp lần đầu.", "처음 뵙겠습니다.", "[처음 뷥껟씀니다]"),
    ("g14", "Mong được giúp đỡ ạ.", "잘 부탁드립니다.", "[잘 부탁뜨림니다]"),
    ("g15", "Xin lỗi cho hỏi, bạn là người nước nào?", "실례지만 어느 나라 사람입니까?", "[실례지만 어느 나라 사라밈니까]"),
]

# Tab 4: 14 câu bẫy tiểu từ '은' vs '는'
PARTICLE_ITEMS = [
    ("1", "저 ( ? ) 베트남 사람입니다.", "는", "저 không có 받침 -> dùng 는."),
    ("2", "푸캄 ( ? ) 네팔 사람입니다.", "은", "푸캄 có 받침 ㅁ -> dùng 은."),
    ("3", "리리 ( ? ) 농부입니다.", "는", "리리 không có 받침 -> dùng 는."),
    ("4", "닛차난 ( ? ) 태국 사람입니다.", "은", "닛차난 có 받침 ㄴ -> dùng 은."),
    ("5", "지수 씨 ( ? ) 학생입니다.", "는", "씨 không có 받침 -> dùng 는."),
    ("6", "아궁 ( ? ) 동티모르 사람입니다.", "은", "아궁 có 받침 ㅇ -> dùng 은."),
    ("7", "카림 ( ? ) 어부입니다.", "은", "카림 có 받침 ㅁ -> dùng 은."),
    ("8", "수피카 ( ? ) 간호사입니다.", "는", "수피카 không có 받침 -> dùng 는."),
    ("9", "선생님 ( ? ) 한국 사람입니다.", "은", "선생님 có 받침 ㅁ -> dùng 은."),
    ("10", "자야 ( ? ) 몽골 사람입니다.", "는", "자야 không có 받침 -> dùng 는."),
    ("11", "의사 ( ? ) 병원(bệnh viện)에 있습니다.", "는", "의사 không có 받침 -> dùng 는."),
    ("12", "이름 ( ? ) 무엇입니까?", "은", "이름 có 받침 ㅁ -> dùng 은."),
    ("13", "국적 ( ? ) 베트남입니다.", "은", "국적 có 받침 ㄱ -> dùng 은."),
    ("14", "주부 ( ? ) 집에서 일합니다.", "는", "주부 không có 받침 -> dùng 는."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "① 네팔", "\"나라\" nghĩa là \"đất nước / quốc gia\" -> Chọn ① 네팔 (Nepal)."),
    ("2", "③ 농부", "\"직업\" là nghề nghiệp -> Chọn ③ 농부 (nông dân)."),
    ("3", "③ 베트남", "\"국적\" là quốc tịch -> Chọn ③ 베트남 (Việt Nam)."),
    ("4", "① 베트남 사람입니다.", "Trên thẻ ghi 국가: 베트남 -> ① \"베트남 사람입니다.\" đúng (2024.5.10 là ngày cấp, không phải ngày sinh)."),
    ("5", "④ 지위가 높은 사람과 악수할 때는 왼손으로 오른팔을 받칩니다.", "Trong đoạn văn: khi bắt tay với người lớn tuổi/chức vụ cao thì dùng tay trái đỡ cánh tay phải."),
    ("6", "② 입니까", "Đây là câu hỏi (có dấu ?) nên dùng đuôi nghi vấn 입니까 -> Chọn ②."),
    ("7", "① 저는 근로자입니다.", "저 không có 받침 dùng 는 và câu trần thuật dùng 입니다 (② 저은, ③ dấu chấm dùng 입니까, ④ 푸캄는 sai)."),
    ("8", "② 성명", "Nguyễn Văn Nam là họ và tên -> Trong hồ sơ là 성명 (Họ và tên) -> Chọn ②."),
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

    # Câu lẻ giọng nữ (ko-KR-SunHiNeural), câu chẵn giọng nam (ko-KR-InJoonNeural)
    for idx, (code, kr, _vi, _exp) in enumerate(LISTENING_ITEMS, start=1):
        voice = VOICE_FEMALE if idx % 2 == 1 else VOICE_MALE
        tasks.append((kr, voice, AUDIO_DIR / f"{code}.mp3"))

    for idx, (code, kr, _phonetic, _vi, _grp) in enumerate(VOCAB_ITEMS, start=1):
        voice = VOICE_FEMALE if idx % 2 == 1 else VOICE_MALE
        tts_text = kr.replace(" / ", ", ")
        tasks.append((tts_text, voice, AUDIO_DIR / f"{code}.mp3"))

    for idx, (code, _vi, kr, _phonetic) in enumerate(GRAMMAR_ITEMS, start=1):
        voice = VOICE_FEMALE if idx % 2 == 1 else VOICE_MALE
        tasks.append((kr, voice, AUDIO_DIR / f"{code}.mp3"))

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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 1 (BẢN MỚI) - BÀI 1: 자기소개 (TỰ GIỚI THIỆU)", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 1", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE & BẮT ÂM TỪ VỰNG (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 60, 118])

    # Phần 2
    section_title(f"PHẦN 2: QUỐC GIA, NGHỀ NGHIỆP & TỪ VỰNG EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), f"{kr} {phonetic}", vi, grp)
        for i, (_code, kr, phonetic, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn & Phiên âm", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 72, 62, 44])

    # Phần 3
    section_title("PHẦN 3: PHẢN XẠ '입니다 [임니다] / 입니까? [임니까]' (15 CÂU)")
    rows_p3 = [
        (str(i), vi, f"{kr}\n{phonetic}")
        for i, (_code, vi, kr, phonetic) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn chuẩn & Phiên âm"], rows_p3, [12, 72, 106])

    # Phần 4
    section_title("PHẦN 4: BẪY TIỂU TỪ CHỦ NGỮ '은' vs '는' (14 CÂU)")
    rows_p4 = [(num, q, ans, exp) for num, q, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 72, 18, 88])

    # Phần 5
    section_title("PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích chi tiết"], rows_p5, [12, 74, 104])

    out_pdf = PDF_DIR / "Dap_an_Bai_1_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
