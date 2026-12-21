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

# Tab 1: 12 câu luyện nghe du lịch & địa điểm
LISTENING_ITEMS = [
    ("q01", "짐을 싸다", "đóng gói hành lý", "짐을 싸다 nghĩa là đóng gói hành lý, trái nghĩa với 짐을 풀다 (mở/dỡ hành lý)."),
    ("q02", "짐을 풀다", "mở / dỡ hành lý", "짐을 풀다 nghĩa là mở / dỡ hành lý sau khi đến nơi."),
    ("q03", "출발하다", "xuất phát, khởi hành", "출발하다 nghĩa là xuất phát, khởi hành, trái nghĩa với 도착하다 (đến nơi)."),
    ("q04", "도착하다", "đến nơi", "도착하다 nghĩa là đến nơi."),
    ("q05", "구경하다", "ngắm cảnh, dạo xem", "구경하다 nghĩa là ngắm cảnh, dạo xem ngoài trời; khác với 관람하다 (tham quan bảo tàng, triển lãm)."),
    ("q06", "관람하다", "tham quan, thưởng lãm", "관람하다 nghĩa là tham quan, thưởng lãm (như bảo tàng 박물관)."),
    ("q07", "콘도", "khu nghỉ dưỡng (condo)", "콘도 là khu nghỉ dưỡng (condo)."),
    ("q08", "펜션", "nhà gỗ / biệt thự nghỉ dưỡng", "펜션 là nhà gỗ / biệt thự nghỉ dưỡng."),
    ("q09", "민박", "nhà nghỉ bình dân / homestay", "민박 là nhà nghỉ bình dân / homestay của người dân."),
    ("q10", "유적지", "khu di tích lịch sử", "유적지 là khu di tích lịch sử."),
    ("q11", "민속촌", "làng dân tộc truyền thống", "민속촌 là làng dân tộc truyền thống."),
    ("q12", "온천", "suối nước nóng", "온천 là suối nước nóng, khác với 해수욕장 (bãi tắm biển)."),
]

# Tab 2: 45 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ)
VOCAB_ITEMS = [
    # Du lịch & Lưu trú (17 thẻ — khớp Mục 1 file học viên)
    ("v01", "여행을 계획하다", "lên kế hoạch du lịch", "Du lịch & Lưu trú"),
    ("v02", "표를 사다", "mua vé", "Du lịch & Lưu trú"),
    ("v03", "숙소를 예약하다", "đặt chỗ ở trước", "Du lịch & Lưu trú"),
    ("v04", "짐을 싸다", "đóng gói hành lý", "Du lịch & Lưu trú"),
    ("v05", "출발하다", "xuất phát, khởi hành", "Du lịch & Lưu trú"),
    ("v06", "도착하다", "đến nơi", "Du lịch & Lưu trú"),
    ("v07", "짐을 풀다", "mở / dỡ hành lý", "Du lịch & Lưu trú"),
    ("v08", "숙소", "nơi lưu trú, chỗ ở", "Du lịch & Lưu trú"),
    ("v09", "호텔", "khách sạn", "Du lịch & Lưu trú"),
    ("v10", "콘도", "khu nghỉ dưỡng (condo)", "Du lịch & Lưu trú"),
    ("v11", "펜션", "nhà gỗ / biệt thự nghỉ dưỡng", "Du lịch & Lưu trú"),
    ("v12", "민박", "nhà nghỉ bình dân / homestay", "Du lịch & Lưu trú"),
    ("v13", "유스 호스텔", "nhà nghỉ thanh niên", "Du lịch & Lưu trú"),
    ("v14", "묵다", "lưu trú, ở lại qua đêm", "Du lịch & Lưu trú"),
    ("v15", "휴가", "kỳ nghỉ", "Du lịch & Lưu trú"),
    # Điểm đến & Hoạt động (16 thẻ)
    ("v16", "산", "núi", "Điểm đến & Hoạt động"),
    ("v17", "호수", "hồ", "Điểm đến & Hoạt động"),
    ("v18", "강", "sông", "Điểm đến & Hoạt động"),
    ("v19", "바다", "biển", "Điểm đến & Hoạt động"),
    ("v20", "섬", "hòn đảo", "Điểm đến & Hoạt động"),
    ("v21", "온천", "suối nước nóng", "Điểm đến & Hoạt động"),
    ("v22", "유적지", "khu di tích", "Điểm đến & Hoạt động"),
    ("v23", "민속촌", "làng dân tộc truyền thống", "Điểm đến & Hoạt động"),
    ("v24", "놀이공원", "công viên giải trí", "Điểm đến & Hoạt động"),
    ("v25", "해수욕장", "bãi tắm biển", "Điểm đến & Hoạt động"),
    ("v26", "아름답다", "đẹp, xinh đẹp", "Điểm đến & Hoạt động"),
    ("v27", "유명하다", "nổi tiếng", "Điểm đến & Hoạt động"),
    ("v28", "경치가 좋다", "phong cảnh đẹp", "Điểm đến & Hoạt động"),
    ("v29", "구경하다", "ngắm cảnh, dạo xem", "Điểm đến & Hoạt động"),
    ("v30", "관람하다", "tham quan, thưởng lãm", "Điểm đến & Hoạt động"),
    ("v31", "등산", "leo núi", "Điểm đến & Hoạt động"),
    # Tiếp nối nhóm Du lịch & Lưu trú
    ("v32", "이번", "lần này", "Du lịch & Lưu trú"),
    ("v33", "그래요?", "vậy à? / thế sao?", "Du lịch & Lưu trú"),
    # Từ vựng EPS bổ sung (12 thẻ)
    ("v34", "문화유산", "di sản văn hóa", "Từ vựng EPS bổ sung"),
    ("v35", "궁궐", "cung điện", "Từ vựng EPS bổ sung"),
    ("v36", "보존되어 있다", "được bảo tồn nguyên vẹn", "Từ vựng EPS bổ sung"),
    ("v37", "관광객", "khách du lịch", "Từ vựng EPS bổ sung"),
    ("v38", "불상", "tượng Phật", "Từ vựng EPS bổ sung"),
    ("v39", "전통 가옥", "nhà ở truyền thống", "Từ vựng EPS bổ sung"),
    ("v40", "박물관", "viện bảo tàng", "Từ vựng EPS bổ sung"),
    ("v41", "수영하다", "bơi lội", "Từ vựng EPS bổ sung"),
    ("v42", "여름휴가", "kỳ nghỉ hè", "Từ vựng EPS bổ sung"),
    ("v43", "여행사", "công ty du lịch", "Từ vựng EPS bổ sung"),
    ("v44", "불교문화", "văn hóa Phật giáo", "Từ vựng EPS bổ sung"),
    ("v45", "유교 문화", "văn hóa Nho giáo", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-(으)ㄹ 때' & '-(으)려고 하다'
GRAMMAR_ITEMS = [
    ("g01", "Khi có thời gian tôi đi du lịch. (있다)", "시간이 있을 때 여행을 가요.", "있다 có 받침 → + 을 때"),
    ("g02", "Khi đi đảo Jeju tôi đi máy bay. (가다)", "제주도에 갈 때 비행기를 타요.", "가다 không có 받침 → + ㄹ 때"),
    ("g03", "Khi nấu ăn tâm trạng tôi rất vui. (만들다)", "음식을 만들 때 기분이 좋아요.", "만들다 có 받침 ㄹ → giữ ㄹ + 때"),
    ("g04", "Khi mệt tôi uống cà phê. (피곤하다)", "피곤할 때 커피를 마셔요.", "피곤하다 không có 받침 → + ㄹ 때"),
    ("g05", "Khi rảnh rỗi tôi nghỉ ngơi ở phòng nghỉ. (한가하다)", "한가할 때 휴게실에서 쉬어요.", "한가하다 không có 받침 → + ㄹ 때"),
    ("g06", "Khi thời tiết quang đãng tôi tập thể dục ở công viên. (맑다)", "날씨가 맑을 때 공원에서 운동해요.", "맑다 có 받침 → + 을 때"),
    ("g07", "Khi ăn cơm tôi không xem điện thoại. (먹다)", "밥을 먹을 때 휴대폰을 안 봐요.", "먹다 có 받침 ㄱ → + 을 때"),
    ("g08", "Kỳ nghỉ tôi sẽ đi Busan. (휴가)", "휴가 때 부산에 갈 거예요.", "Danh từ thời gian 휴가 + 때; không dùng với 주말, 요일, 오전, 오후"),
    ("g09", "Kỳ nghỉ tôi định đọc nhiều sách. (읽다)", "저는 휴가 때 책을 많이 읽으려고 해요.", "읽다 có 받침 → + 으려고 해요"),
    ("g10", "Năm sau tôi định chuyển nhà. (이사하다)", "저는 내년에 이사하려고 해요.", "이사하다 không có 받침 → + 려고 해요"),
    ("g11", "Buổi tối tôi định làm món Bulgogi. (만들다)", "저녁에 불고기를 만들려고 해요.", "만들다 có 받침 ㄹ → giữ nguyên ㄹ + 려고 해요"),
    ("g12", "Cuối tuần tôi định gặp bạn. (만나다)", "주말에 친구를 만나려고 해요.", "만나다 không có 받침 → + 려고 해요"),
    ("g13", "Tôi định đi đảo Jeju. (가다)", "제주도에 가려고 해요.", "가다 không có 받침 → + 려고 해요"),
    ("g14", "Tôi định ở lại khách sạn Hanok. (묵다)", "한옥 호텔에서 묵으려고 해요.", "묵다 có 받침 ㄱ → + 으려고 해요"),
    ("g15", "Tôi định tham quan khu di tích ở Gyeongju. (구경하다)", "경주에서 유적지를 구경하려고 해요.", "구경하다 không có 받침 → + 려고 해요"),
]

# Tab 4: 14 câu bẫy chia đuôi thời điểm '-(으)ㄹ 때' (-을 때 vs -ㄹ 때)
PARTICLE_ITEMS = [
    ("1", "시간이 있( ? ) 여행을 가요. [있다]", "-을 때", "있다 có 받침 ㅆ → 있을 때."),
    ("2", "제주도에 가( ? ) 비행기를 타요. [가다]", "-ㄹ 때", "가다 không có 받침 → 갈 때."),
    ("3", "음식을 만들( ? ) 기분이 좋아요. [만들다]", "-ㄹ 때", "만들다 có 받침 ㄹ → giữ nguyên ㄹ + 때 = 만들 때."),
    ("4", "밥을 먹( ? ) 이야기하지 마세요. [먹다]", "-을 때", "먹다 có 받침 ㄱ → 먹을 때."),
    ("5", "피곤하( ? ) 커피를 마셔요. [피곤하다]", "-ㄹ 때", "피곤하다 không có 받침 → 피곤할 때."),
    ("6", "날씨가 맑( ? ) 공원에서 운동해요. [맑다]", "-을 때", "맑다 có 받침 ㄺ → 맑을 때."),
    ("7", "책을 읽( ? ) 안경을 써요. [읽다]", "-을 때", "읽다 có 받침 ㄺ → 읽을 때."),
    ("8", "한가하( ? ) 낮잠을 자요. [한가하다]", "-ㄹ 때", "한가하다 không có 받침 → 한가할 때."),
    ("9", "부산에 오( ? ) KTX를 탔어요. [오다]", "-ㄹ 때", "오다 không có 받침 → 올 때."),
    ("10", "음악을 듣( ? ) 기분이 좋아요. [듣다]", "-을 때", "듣다 chia bất quy tắc ㄷ (đã học ở Bài 13): đổi ㄷ thành ㄹ rồi cộng -을 때 → 들을 때."),
    ("11", "기숙사에서 살( ? ) 편했어요. [살다]", "-ㄹ 때", "살다 có 받침 ㄹ → giữ nguyên ㄹ + 때 = 살 때."),
    ("12", "숙소를 찾( ? ) 인터넷을 봐요. [찾다]", "-을 때", "찾다 có 받침 ㅈ → 찾을 때."),
    ("13", "기분이 좋( ? ) 노래를 불러요. [좋다]", "-을 때", "좋다 có 받침 ㅎ → 좋을 때."),
    ("14", "친구하고 놀( ? ) 재미있어요. [놀다]", "-ㄹ 때", "놀다 có 받침 ㄹ → giữ nguyên ㄹ + 때 = 놀 때."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "② 짐을 싸고 있습니다.", "Hình vẽ người đang xếp quần áo vào vali kéo → ② đúng. ① đang dỡ hành lý, ③ đang mua vé, ④ đang đặt chỗ ở."),
    ("2", "② 숙소", "펜션 (nhà gỗ / biệt thự nghỉ dưỡng) là một loại hình nơi lưu trú → ② 숙소 đúng."),
    ("3", "② 쓰레기는 봉투에 넣어야 해요.", "② đúng ngữ pháp. ① sai (아름다울 거예요); ③ sai (만들려고 해요); ④ sai (열어야 돼요)."),
    ("4", "④ 예약했습니다", "Thấy có khách sạn rẻ và tốt nên hôm nay đã đặt trước → ④ 예약했습니다."),
    ("5", "④ 서울은 조선 시대의 궁궐과 현대적 빌딩이 잘 어우러진 도시입니다.", "Seoul có cung điện thời Joseon hòa quyện cùng các tòa nhà hiện đại → ④ đúng."),
    ("6", "① 가려고 해요", "가다 không có 받침 → cộng -려고 해요 = ① 가려고 해요."),
    ("7", "① 시간이 있을 때 여행을 가려고 해요.", "① đúng. ② ③ sai (không dùng 때 sau 주말, 오후); ④ sai (만들다 → 만들 때)."),
    ("8", "① 유적지", "불국사 (chùa Bulguksa) là khu di tích lịch sử ở Gyeongju → ① 유적지 đúng."),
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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 1 (BẢN MỚI) - BÀI 17: 휴가 (KỲ NGHỈ)", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 17", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE DU LỊCH & ĐỊA ĐIỂM (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 62, 116])

    # Phần 2
    section_title(f"PHẦN 2: TỪ VỰNG DU LỊCH, ĐIỂM ĐẾN & EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 46, 78, 54])

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-(으)ㄹ 때' & '-(으)려고 하다' ({len(GRAMMAR_ITEMS)} THẺ)")
    rows_p3 = [
        (str(i), prompt, kr_back, note)
        for i, (_code, prompt, kr_back, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn", "Giải thích"], rows_p3, [12, 56, 62, 60])

    # Phần 4
    section_title("PHẦN 4: BẪY CHIA ĐUÔI THỜI ĐIỂM '-(으)ㄹ 때' (14 CÂU)")
    rows_p4 = [(num, q, ans, exp) for num, q, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 68, 24, 86])

    # Phần 5
    section_title("PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích chi tiết"], rows_p5, [12, 74, 104])

    out_pdf = PDF_DIR / "Dap_an_Bai_17_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
