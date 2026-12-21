# -*- coding: utf-8 -*-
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

# Tab 1: 12 câu luyện nghe trang phục & màu sắc
LISTENING_ITEMS = [
    ("q01", "청바지", "quần jean", "청바지 nghĩa là quần jean, mở đầu bằng 청, khác với 반바지 (quần đùi)."),
    ("q02", "반바지", "quần đùi, quần ngắn", "반바지 nghĩa là quần đùi / quần ngắn, mở đầu bằng 반."),
    ("q03", "구두", "giày tây / giày cao gót", "구두 nghĩa là giày tây / giày cao gót, khác với 장화 (ủng đi mưa)."),
    ("q04", "장화", "ủng đi mưa", "장화 nghĩa là ủng đi mưa, kết thúc bằng 화."),
    ("q05", "운동화", "giày thể thao", "운동화 nghĩa là giày thể thao."),
    ("q06", "안경", "kính mắt", "안경 nghĩa là kính mắt thường, khác với 선글라스 (kính râm)."),
    ("q07", "선글라스", "kính râm", "선글라스 nghĩa là kính râm (chống nắng)."),
    ("q08", "주황색", "màu cam", "주황색 là màu cam, mở đầu bằng 주황, khác với 노란색 (màu vàng)."),
    ("q09", "노란색", "màu vàng", "노란색 là màu vàng, mở đầu bằng 노."),
    ("q10", "하늘색", "màu xanh da trời", "하늘색 là màu xanh da trời nhạt (하늘 = bầu trời), khác với 파란색 (xanh dương đậm)."),
    ("q11", "파란색", "màu xanh dương", "파란색 là màu xanh dương."),
    ("q12", "까만색", "màu đen", "까만색 là màu đen (tương đương 검은색), khác với 하얀색 (màu trắng)."),
]

# Tab 2: 36 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ)
VOCAB_ITEMS = [
    ("v01", "청바지", "quần jean", "Trang phục & Phụ kiện"),
    ("v02", "티셔츠", "áo phông", "Trang phục & Phụ kiện"),
    ("v03", "잠바", "áo khoác", "Trang phục & Phụ kiện"),
    ("v04", "치마", "chân váy", "Trang phục & Phụ kiện"),
    ("v05", "반바지", "quần đùi, quần ngắn", "Trang phục & Phụ kiện"),
    ("v06", "원피스", "váy liền thân", "Trang phục & Phụ kiện"),
    ("v07", "운동화", "giày thể thao", "Trang phục & Phụ kiện"),
    ("v08", "슬리퍼", "dép lê", "Trang phục & Phụ kiện"),
    ("v09", "구두", "giày tây / giày cao gót", "Trang phục & Phụ kiện"),
    ("v10", "양말", "tất, vớ", "Trang phục & Phụ kiện"),
    ("v11", "장화", "ủng đi mưa", "Trang phục & Phụ kiện"),
    ("v12", "선글라스", "kính râm", "Trang phục & Phụ kiện"),
    ("v13", "빨간색", "màu đỏ", "Màu sắc & Đặc điểm"),
    ("v14", "주황색", "màu cam", "Màu sắc & Đặc điểm"),
    ("v15", "노란색", "màu vàng", "Màu sắc & Đặc điểm"),
    ("v16", "초록색", "màu xanh lá cây", "Màu sắc & Đặc điểm"),
    ("v17", "하늘색", "xanh da trời", "Màu sắc & Đặc điểm"),
    ("v18", "파란색", "xanh dương", "Màu sắc & Đặc điểm"),
    ("v19", "보라색", "màu tím", "Màu sắc & Đặc điểm"),
    ("v20", "분홍색", "màu hồng", "Màu sắc & Đặc điểm"),
    ("v21", "회색", "màu xám", "Màu sắc & Đặc điểm"),
    ("v22", "까만색", "màu đen", "Màu sắc & Đặc điểm"),
    ("v23", "하얀색", "màu trắng", "Màu sắc & Đặc điểm"),
    ("v24", "갈색", "màu nâu", "Màu sắc & Đặc điểm"),
    ("v25", "전통 의상", "trang phục truyền thống", "Từ vựng EPS bổ sung"),
    ("v26", "한복", "Hanbok (trang phục truyền thống Hàn Quốc)", "Từ vựng EPS bổ sung"),
    ("v27", "생활한복", "Hanbok cách tân", "Từ vựng EPS bổ sung"),
    ("v28", "저고리", "áo khoác ngắn truyền thống", "Từ vựng EPS bổ sung"),
    ("v29", "조끼", "áo ghi-lê / áo gile không tay", "Từ vựng EPS bổ sung"),
    ("v30", "평상복", "quần áo mặc thường ngày", "Từ vựng EPS bổ sung"),
    ("v31", "화려하다", "rực rỡ, lộng lẫy", "Từ vựng EPS bổ sung"),
    ("v32", "단순하다", "đơn giản", "Từ vựng EPS bổ sung"),
    ("v33", "실용적이다", "mang tính thực tế, tiện dụng", "Từ vựng EPS bổ sung"),
    ("v34", "어울리다", "hợp, phù hợp", "Từ vựng EPS bổ sung"),
    ("v35", "신랑", "chú rể", "Từ vựng EPS bổ sung"),
    ("v36", "신부", "cô dâu", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-고 있다' & '-(으)ㄴ'
GRAMMAR_ITEMS = [
    ("g01", "Minsu đang mặc quần jean. (입다)", "민수 씨는 청바지를 입고 있어요.", "Quần áo dùng 입다 + -고 있어요."),
    ("g02", "Em tôi đang đi giày thể thao. (신다)", "동생은 운동화를 신고 있어요.", "Giày tất dùng 신다 + -고 있어요."),
    ("g03", "Wangmin đang đội mũ. (쓰다)", "왕민 씨는 모자를 쓰고 있어요.", "Mũ, kính dùng 쓰다 + -고 있어요."),
    ("g04", "Bà đang đeo kính. (쓰다)", "할머니께서 안경을 쓰고 계세요.", "Người lớn tuổi dùng kính ngữ -고 계세요."),
    ("g05", "Ông đang mặc áo khoác. (입다)", "할아버지께서 잠바를 입고 계세요.", "Người lớn tuổi dùng kính ngữ -고 계세요."),
    ("g06", "Tôi đã mua một chiếc váy liền thân đẹp. (예쁘다)", "예쁜 원피스를 샀어요.", "예쁘다 không có 받침 -> 예쁜."),
    ("g07", "Tôi mặc chiếc áo khoác ấm áp. (따뜻하다)", "따뜻한 잠바를 입어요.", "따뜻하다 không có 받침 -> 따뜻한."),
    ("g08", "Trên bàn có chiếc túi nhỏ. (작다)", "책상 위에 작은 가방이 있어요.", "작다 có 받침 ㄱ -> 작은."),
    ("g09", "Tôi không thích chân váy ngắn. (짧다)", "저는 짧은 치마를 안 좋아해요.", "짧다 có 받침 -> 짧은."),
    ("g10", "Tôi đã mua chiếc quần dài. (길다)", "긴 바지를 샀어요.", "길다 có 받침 ㄹ: lược bỏ ㄹ rồi gắn ㄴ -> 긴."),
    ("g11", "Tôi thích màu sắc tươi sáng. (밝다)", "저는 밝은 색깔을 좋아해요.", "밝다 có 받침 -> 밝은."),
    ("g12", "Tôi đã mua táo ngon ở chợ. (맛있다)", "시장에서 맛있는 사과를 샀어요.", "Từ kết thúc bằng 있다/없다 bắt buộc gắn -는 -> 맛있는."),
    ("g13", "Tôi đang đọc cuốn sách thú vị. (재미있다)", "재미있는 책을 읽고 있어요.", "Từ kết thúc bằng 있다/없다 bắt buộc gắn -는 -> 재미있는."),
    ("g14", "Tôi không thích thời tiết nóng. (덥다)", "더운 날씨를 안 좋아해요.", "덥다 (bất quy tắc ㅂ): đổi ㅂ thành 우 rồi gắn ㄴ -> 더운."),
    ("g15", "Tôi không thích thời tiết lạnh. (춥다)", "추운 날씨를 안 좋아해요.", "춥다 (bất quy tắc ㅂ): đổi ㅂ thành 우 rồi gắn ㄴ -> 추운."),
]

# Tab 4: 14 câu bẫy chia định ngữ '-(으)ㄴ' vs '-는'
PARTICLE_ITEMS = [
    ("1", "책상 위에 작( ? ) 가방이 있어요. [작다]", "-은", "작다 có 받침 ㄱ -> 작은 가방."),
    ("2", "시장에서 맛있( ? ) 사과를 샀어요. [맛있다]", "-는", "맛있다 kết thúc bằng 있다 -> 맛있는 사과."),
    ("3", "예쁘( ? ) 원피스를 살 거예요. [예쁘다]", "-ㄴ", "예쁘다 không có 받침 -> 예쁜 원피스."),
    ("4", "저는 짧( ? ) 치마를 안 좋아해요. [짧다]", "-은", "짧다 có 받침 -> 짧은 치마."),
    ("5", "어제 재미있( ? ) 영화를 봤어요. [재미있다]", "-는", "재미있다 kết thúc bằng 있다 -> 재미있는 영화."),
    ("6", "저는 밝( ? ) 색깔을 좋아해요. [밝다]", "-은", "밝다 có 받침 -> 밝은 색깔."),
    ("7", "따뜻하( ? ) 잠바를 입어요. [따뜻하다]", "-ㄴ", "따뜻하다 không có 받침 -> 따뜻한 잠바."),
    ("8", "머리가 길( ? ) 사람이 제 친구예요. [길다]", "-ㄴ", "길다 có 받침 ㄹ: bỏ ㄹ rồi gắn -ㄴ -> 긴 사람."),
    ("9", "이 식당에는 맛없( ? ) 음식이 없어요. [맛없다]", "-는", "맛없다 kết thúc bằng 없다 -> 맛없는 음식."),
    ("10", "키가 크( ? ) 사람이 딜로바 씨예요. [크다]", "-ㄴ", "크다 không có 받침 -> 큰 사람."),
    ("11", "가방이 많( ? ) 사람이 유수프 씨예요. [많다]", "-은", "많다 có 받침 -> 많은 사람."),
    ("12", "멋있( ? ) 구두를 신고 있어요. [멋있다]", "-는", "멋있다 kết thúc bằng 있다 -> 멋있는 구두."),
    ("13", "날씨가 좋( ? ) 날에 산책했어요. [좋다]", "-은", "좋다 có 받침 ㅎ -> 좋은 날."),
    ("14", "저는 재미없( ? ) 책은 안 읽어요. [재미없다]", "-는", "재미없다 kết thúc bằng 없다 -> 재미없는 책."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "① Áo phông ngắn tay (티셔츠)", "티셔츠입니다 nghĩa là 'Là áo phông' -> ① hình áo phông ngắn tay đúng."),
    ("2", "② 예쁜 원피스를 살 거예요.", "② đúng ngữ pháp (예쁘다 không có 받침 -> 예쁜). ① phải là 맛있는; ③ phải là 더운; ④ phải là 짧은."),
    ("3", "① 입었어요", "Trời rất nóng nên đã mặc quần ngắn -> ① 입었어요 (đã mặc)."),
    ("4", "④ 쓰고 있어요", "Mũ (모자) đi với động từ 쓰다 + -고 있어요 -> ④ 쓰고 있어요 (đang đội)."),
    ("5", "③ 생활한복은 일상생활에서 편하게 입을 수 있습니다.", "Đoạn văn nêu rõ '생활한복은 디자인이 단순하고 실용적이어서 일상생활에서도 편하게 입을 수 있습니다' -> ③ đúng."),
    ("6", "① 쓰고 계세요", "Kính mắt (안경) đi với 쓰다, chủ ngữ là bà (할머니) nên dùng kính ngữ -고 계세요 -> ① 쓰고 계세요."),
    ("7", "① 시장에서 맛있는 사과를 샀어요.", "① đúng vì 맛있다 kết thúc bằng 있다 nên gắn -는 thành 맛있는. ② sai (맛있은); ③ sai (phải là 더운); ④ sai (phải là 긴)."),
    ("8", "① 한복", "Trong lễ cưới, mẹ chú rể mặc Hanbok xanh, mẹ cô dâu mặc Hanbok màu hồng -> ① 한복."),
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
        tasks.append((kr_back, voice, AUDIO_DIR / f"{code}.mp3"))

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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 1 (BẢN MỚI) - BÀI 15: 옷차림 (TRANG PHỤC)", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 15", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE TRANG PHỤC & MÀU SẮC (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 62, 116])

    # Phần 2
    section_title(f"PHẦN 2: TỪ VỰNG TRANG PHỤC, MÀU SẮC & EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 48, 80, 50])

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-고 있다' & '-(으)ㄴ' ({len(GRAMMAR_ITEMS)} THẺ)")
    rows_p3 = [
        (str(i), prompt, kr_back, note)
        for i, (_code, prompt, kr_back, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn", "Giải thích"], rows_p3, [12, 56, 62, 60])

    # Phần 4
    section_title("PHẦN 4: BẪY CHIA ĐỊNH NGỮ '-(으)ㄴ' vs '-는' (14 CÂU)")
    rows_p4 = [(num, q, ans, exp) for num, q, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 72, 22, 84])

    # Phần 5
    section_title("PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích chi tiết"], rows_p5, [12, 74, 104])

    out_pdf = PDF_DIR / "Dap_an_Bai_15_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
