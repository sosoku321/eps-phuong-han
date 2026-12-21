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

# Tab 1: 12 câu luyện nghe sở thích & thể thao
LISTENING_ITEMS = [
    ("q01", "낚시하다", "câu cá", "낚시하다 nghĩa là câu cá, khác với 등산하다 (leo núi)."),
    ("q02", "등산하다", "leo núi", "등산하다 nghĩa là leo núi (등산 = leo núi)."),
    ("q03", "기타를 치다", "chơi đàn guitar", "기타를 치다 nghĩa là chơi đàn guitar, mở đầu bằng 기타."),
    ("q04", "피아노를 치다", "chơi đàn piano", "피아노를 치다 nghĩa là chơi đàn piano."),
    ("q05", "축구", "bóng đá", "축구 nghĩa là bóng đá, khác với 농구 (bóng rổ) và 야구 (bóng chày)."),
    ("q06", "농구", "bóng rổ", "농구 nghĩa là bóng rổ, mở đầu bằng phụ âm ㄴ."),
    ("q07", "야구", "bóng chày", "야구 nghĩa là bóng chày, mở đầu bằng 야."),
    ("q08", "테니스", "quần vợt (tennis)", "테니스 là môn quần vợt (tennis)."),
    ("q09", "배드민턴", "cầu lông", "배드민턴 là môn cầu lông."),
    ("q10", "스케이트", "trượt băng", "스케이트 là trượt băng, khác với 스키 (trượt tuyết)."),
    ("q11", "스키", "trượt tuyết", "스키 là trượt tuyết."),
    ("q12", "콘서트를 보다", "xem buổi hòa nhạc", "콘서트를 보다 nghĩa là xem buổi hòa nhạc."),
]

# Tab 2: 44 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ)
VOCAB_ITEMS = [
    # Sở thích trong nhà & ngoài trời (20 thẻ)
    ("v01", "독서하다", "đọc sách", "Sở thích trong nhà & ngoài trời"),
    ("v02", "외국어를 배우다", "học ngoại ngữ", "Sở thích trong nhà & ngoài trời"),
    ("v03", "음악을 듣다", "nghe nhạc", "Sở thích trong nhà & ngoài trời"),
    ("v04", "노래하다", "hát", "Sở thích trong nhà & ngoài trời"),
    ("v05", "영화를 보다", "xem phim", "Sở thích trong nhà & ngoài trời"),
    ("v06", "그림을 그리다", "vẽ tranh", "Sở thích trong nhà & ngoài trời"),
    ("v07", "기타를 치다", "chơi đàn guitar", "Sở thích trong nhà & ngoài trời"),
    ("v08", "피아노를 치다", "chơi đàn piano", "Sở thích trong nhà & ngoài trời"),
    ("v09", "춤을 추다", "nhảy múa", "Sở thích trong nhà & ngoài trời"),
    ("v10", "낚시하다", "câu cá", "Sở thích trong nhà & ngoài trời"),
    ("v11", "여행하다", "đi du lịch", "Sở thích trong nhà & ngoài trời"),
    ("v12", "등산하다", "leo núi", "Sở thích trong nhà & ngoài trời"),
    ("v13", "사진을 찍다", "chụp ảnh", "Sở thích trong nhà & ngoài trời"),
    ("v14", "운동 경기를 보다", "xem trận đấu thể thao", "Sở thích trong nhà & ngoài trời"),
    ("v15", "콘서트를 보다", "xem buổi hòa nhạc", "Sở thích trong nhà & ngoài trời"),
    ("v16", "힘들다", "vất vả, khó khăn", "Sở thích trong nhà & ngoài trời"),
    ("v17", "살다", "sống", "Sở thích trong nhà & ngoài trời"),
    ("v18", "자주", "thường xuyên", "Sở thích trong nhà & ngoài trời"),
    ("v19", "인터넷", "mạng internet", "Sở thích trong nhà & ngoài trời"),
    ("v20", "주로", "chủ yếu", "Sở thích trong nhà & ngoài trời"),
    # Môn thể thao (12 thẻ)
    ("v21", "축구", "bóng đá", "Môn thể thao"),
    ("v22", "농구", "bóng rổ", "Môn thể thao"),
    ("v23", "야구", "bóng chày", "Môn thể thao"),
    ("v24", "수영", "bơi lội", "Môn thể thao"),
    ("v25", "조깅", "chạy bộ nhẹ", "Môn thể thao"),
    ("v26", "테니스", "quần vợt (tennis)", "Môn thể thao"),
    ("v27", "배드민턴", "cầu lông", "Môn thể thao"),
    ("v28", "볼링", "bowling", "Môn thể thao"),
    ("v29", "골프", "đánh gôn", "Môn thể thao"),
    ("v30", "스케이트", "trượt băng", "Môn thể thao"),
    ("v31", "스키", "trượt tuyết", "Môn thể thao"),
    ("v32", "자전거", "đi xe đạp", "Môn thể thao"),
    # Từ vựng EPS bổ sung (12 thẻ)
    ("v33", "여가 생활", "đời sống giải trí / thời gian rảnh", "Từ vựng EPS bổ sung"),
    ("v34", "유연근무제", "chế độ làm việc linh hoạt giờ giấc", "Từ vựng EPS bổ sung"),
    ("v35", "평균", "trung bình", "Từ vựng EPS bổ sung"),
    ("v36", "만족하다", "hài lòng", "Từ vựng EPS bổ sung"),
    ("v37", "TV 시청", "việc xem TV", "Từ vựng EPS bổ sung"),
    ("v38", "외식", "việc ăn ngoài (nhà hàng)", "Từ vựng EPS bổ sung"),
    ("v39", "영상 편집", "chỉnh sửa video", "Từ vựng EPS bổ sung"),
    ("v40", "일과 삶의 균형", "cân bằng giữa công việc và cuộc sống", "Từ vựng EPS bổ sung"),
    ("v41", "동호회", "câu lạc bộ", "Từ vựng EPS bổ sung"),
    ("v42", "경기장", "sân vận động", "Từ vựng EPS bổ sung"),
    ("v43", "실내", "trong nhà", "Từ vựng EPS bổ sung"),
    ("v44", "실외", "ngoài trời", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-는 것' & '-(으)ㄹ까요?'
GRAMMAR_ITEMS = [
    ("g01", "Carlo thích việc nghe nhạc. (듣다)", "칼로 씨는 음악 듣는 것을 좋아해요.", "Gắn -는 것 sau gốc động từ."),
    ("g02", "Việc ủi quần áo rất khó. (다리다)", "옷을 다리는 것이 너무 어려워요.", "Gắn -는 것 để danh từ hóa động từ."),
    ("g03", "Tôi thấy việc nấu món Hàn rất thú vị. (만들다)", "저는 한국 음식을 만드는 것이 재미있어요.", "만들다 có 받침 ㄹ: bỏ ㄹ trước -는 것."),
    ("g04", "Tôi thích việc sống ở ký túc xá. (살다)", "저는 기숙사에 사는 것이 좋아요.", "살다 có 받침 ㄹ: bỏ ㄹ trước -는 것."),
    ("g05", "Tôi thích việc học ngoại ngữ. (배우다)", "저는 외국어를 배우는 것을 좋아해요.", "Gắn -는 것 sau gốc động từ 배우다."),
    ("g06", "Tôi không thích việc chụp ảnh. (찍다)", "저는 사진 찍는 것을 안 좋아해요.", "Gắn -는 것 sau gốc động từ 찍다."),
    ("g07", "Tôi thích việc đi du lịch cùng bạn. (여행하다)", "저는 친구하고 여행하는 게 좋아요.", "Rút gọn văn nói: -는 것이 → -는 게."),
    ("g08", "Tôi thích xem phim. (영화를 보다)", "영화 보는 걸 좋아해요.", "Rút gọn văn nói: -는 것을 → -는 걸."),
    ("g09", "Ngày mai chúng ta cùng ăn trưa nhé? (먹다)", "내일 같이 점심 먹을까요?", "먹다 có 받침 ㄱ → + 을까요?"),
    ("g10", "Cuối tuần chúng ta cùng xem phim nhé? (보다)", "주말에 같이 영화를 볼까요?", "보다 không có 받침 → + ㄹ까요?"),
    ("g11", "Chúng ta cùng nấu bữa tối nhé? (만들다)", "같이 저녁을 만들까요?", "만들다 có 받침 ㄹ → giữ nguyên ㄹ + 까요?"),
    ("g12", "Ngày mai chúng ta cùng chơi bowling nhé? (치다)", "내일 같이 볼링을 칠까요?", "치다 không có 받침 → + ㄹ까요?"),
    ("g13", "Chúng ta gặp nhau lúc mấy giờ nhé? (만나다)", "우리 몇 시에 만날까요?", "만나다 không có 받침 → + ㄹ까요?"),
    ("g14", "Cuối tuần này chúng ta cùng đá bóng nhé? (축구하다)", "이번 주말에 같이 축구할까요?", "하다 không có 받침 → + ㄹ까요?"),
    ("g15", "Vâng, được ạ. Chúng ta cùng ăn tối nhé. (먹다)", "네, 좋아요. 같이 저녁을 먹어요.", "Dùng -아요/어요 để đồng ý / đề nghị cùng làm."),
]

# Tab 4: 14 câu bẫy động từ thể thao & nhạc cụ (하다 vs 치다 vs 타다)
PARTICLE_ITEMS = [
    ("1", "주말에 친구하고 축구를 ( ? ).", "하다", "축구 đi với động từ 하다."),
    ("2", "공원에서 배드민턴을 ( ? ).", "치다", "배드민턴 dùng vợt → đi với 치다."),
    ("3", "겨울에 스키를 ( ? ).", "타다", "스키 là môn trượt → đi với 타다."),
    ("4", "집에서 기타를 ( ? ).", "치다", "Nhạc cụ 기타 đi với động từ 치다."),
    ("5", "여름에 수영을 ( ? ).", "하다", "수영 đi với động từ 하다."),
    ("6", "주말마다 볼링을 ( ? ).", "치다", "볼링 đi với động từ 치다."),
    ("7", "매일 아침 공원에서 조깅을 ( ? ).", "하다", "조깅 đi với động từ 하다."),
    ("8", "공원에서 자전거를 ( ? ).", "타다", "자전거 là phương tiện / môn đạp → đi với 타다."),
    ("9", "동생은 피아노를 ( ? ).", "치다", "Nhạc cụ 피아노 đi với động từ 치다."),
    ("10", "친구들과 농구를 ( ? ).", "하다", "농구 đi với động từ 하다."),
    ("11", "아이스링크에서 스케이트를 ( ? ).", "타다", "스케이트 là môn trượt băng → đi với 타다."),
    ("12", "주말에 테니스를 ( ? ).", "치다", "테니스 dùng vợt → đi với 치다."),
    ("13", "야구를 ( ? ) 것이 재미있어요.", "하다", "야구 đi với động từ 하다."),
    ("14", "아버지는 골프를 ( ? ).", "치다", "골프 dùng gậy → đi với 치다."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "① 영화를 보고 있습니다.", "Hình vẽ người đang ngồi xem phim trước màn hình lớn → ① đúng. ② đang đọc sách, ③ đang câu cá, ④ đang chơi đàn guitar."),
    ("2", "④ 바다가 예뻐서 사진을 찍었어요.", "④ đúng (사진을 찍다 = chụp ảnh). ① ② ③ sai động từ (phải dùng 치다)."),
    ("3", "③ 낚시", "Mỗi khi rảnh đều ra biển bắt cá nên sở thích là ③ 낚시 (câu cá)."),
    ("4", "① 운동", "Cuối tuần đá bóng hoặc đánh cầu lông → thích ① 운동 (thể thao)."),
    ("5", "④ 한국인들은 남는 시간에 텔레비전을 가장 많이 봅니다.", "Đoạn văn nêu rõ người Hàn xem TV nhiều nhất trong thời gian rảnh → ④ đúng."),
    ("6", "① 만들까요", "만들다 có 받침 ㄹ → giữ nguyên ㄹ + 까요? = ① 만들까요."),
    ("7", "① 저는 한국 음식을 만드는 것을 좋아해요.", "① đúng (만들다 bỏ ㄹ trước -는 것). ② ④ sai (quên bỏ ㄹ); ③ sai động từ (축구하다)."),
    ("8", "① 동호회", "Nơi những người cùng sở thích tụ họp hoạt động chung gọi là ① 동호회 (câu lạc bộ)."),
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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 1 (BẢN MỚI) - BÀI 18: 취미 (SỞ THÍCH)", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 18", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE SỞ THÍCH & THỂ THAO (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 62, 116])

    # Phần 2
    section_title(f"PHẦN 2: TỪ VỰNG SỞ THÍCH, THỂ THAO & EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 46, 74, 58])

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-는 것' & '-(으)ㄹ까요?' ({len(GRAMMAR_ITEMS)} THẺ)")
    rows_p3 = [
        (str(i), prompt, kr_back, note)
        for i, (_code, prompt, kr_back, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn", "Giải thích"], rows_p3, [12, 56, 62, 60])

    # Phần 4
    section_title("PHẦN 4: BẪY ĐỘNG TỪ THỂ THAO & NHẠC CỤ (하다 / 치다 / 타다 - 14 CÂU)")
    rows_p4 = [(num, q, ans, exp) for num, q, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 68, 22, 88])

    # Phần 5
    section_title("PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích chi tiết"], rows_p5, [12, 74, 104])

    out_pdf = PDF_DIR / "Dap_an_Bai_18_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
