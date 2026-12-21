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

# Tab 1: 12 câu luyện nghe Internet & Smartphone
LISTENING_ITEMS = [
    ("q01", "회원 가입", "đăng ký thành viên", "회원 가입 nghĩa là đăng ký thành viên, trái nghĩa với 회원 탈퇴 (hủy tài khoản)."),
    ("q02", "회원 탈퇴", "hủy tài khoản thành viên", "회원 탈퇴 nghĩa là hủy tài khoản thành viên."),
    ("q03", "로그인", "đăng nhập", "로그인 là đăng nhập, trái nghĩa với 로그아웃 (đăng xuất)."),
    ("q04", "로그아웃", "đăng xuất", "로그아웃 là đăng xuất khỏi tài khoản."),
    ("q05", "아이디", "tên đăng nhập (ID)", "아이디 là tên đăng nhập (ID), khác với 비밀번호 (mật khẩu)."),
    ("q06", "비밀번호", "mật khẩu", "비밀번호 là mật khẩu (비밀 = bí mật, 번호 = số)."),
    ("q07", "채팅", "nhắn tin trò chuyện", "채팅 là nhắn tin trò chuyện bằng chữ, khác với 화상 채팅 (gọi video)."),
    ("q08", "화상 채팅", "gọi video trò chuyện", "화상 채팅 là gọi video trò chuyện (thấy hình ảnh)."),
    ("q09", "업로드하다", "tải lên", "업로드하다 là tải lên (đăng lên mạng), trái nghĩa với 다운로드하다 (tải xuống)."),
    ("q10", "다운로드하다", "tải xuống", "다운로드하다 là tải xuống về máy."),
    ("q11", "메시지를 보내다", "gửi tin nhắn", "메시지를 보내다 là gửi tin nhắn đi."),
    ("q12", "메시지를 확인하다", "kiểm tra tin nhắn", "메시지를 확인하다 là kiểm tra tin nhắn đã nhận."),
]

# Tab 2: 48 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ)
VOCAB_ITEMS = [
    # Internet & Tài khoản (18 thẻ)
    ("v01", "인터넷", "mạng internet", "Internet & Tài khoản"),
    ("v02", "웹사이트", "trang web", "Internet & Tài khoản"),
    ("v03", "홈페이지", "trang chủ", "Internet & Tài khoản"),
    ("v04", "블로그", "blog", "Internet & Tài khoản"),
    ("v05", "이메일", "thư điện tử (email)", "Internet & Tài khoản"),
    ("v06", "검색", "tìm kiếm", "Internet & Tài khoản"),
    ("v07", "채팅", "nhắn tin trò chuyện", "Internet & Tài khoản"),
    ("v08", "화상 채팅", "gọi video trò chuyện", "Internet & Tài khoản"),
    ("v09", "인터넷 카페", "hội nhóm / diễn đàn mạng", "Internet & Tài khoản"),
    ("v10", "회원 가입", "đăng ký thành viên", "Internet & Tài khoản"),
    ("v11", "회원 탈퇴", "hủy tài khoản thành viên", "Internet & Tài khoản"),
    ("v12", "아이디", "tên đăng nhập (ID)", "Internet & Tài khoản"),
    ("v13", "비밀번호", "mật khẩu", "Internet & Tài khoản"),
    ("v14", "로그인", "đăng nhập", "Internet & Tài khoản"),
    ("v15", "로그아웃", "đăng xuất", "Internet & Tài khoản"),
    ("v16", "글", "bài viết", "Internet & Tài khoản"),
    ("v17", "쓰다", "viết", "Internet & Tài khoản"),
    ("v18", "보내다", "gửi", "Internet & Tài khoản"),
    # Smartphone & Tương tác (18 thẻ)
    ("v19", "스마트폰", "điện thoại thông minh", "Smartphone & Tương tác"),
    ("v20", "애플리케이션", "ứng dụng (app)", "Smartphone & Tương tác"),
    ("v21", "에스엔에스", "mạng xã hội (SNS)", "Smartphone & Tương tác"),
    ("v22", "모바일 메신저", "ứng dụng nhắn tin", "Smartphone & Tương tác"),
    ("v23", "이모티콘", "biểu tượng cảm xúc", "Smartphone & Tương tác"),
    ("v24", "와이파이", "mạng Wi-Fi", "Smartphone & Tương tác"),
    ("v25", "메시지를 보내다", "gửi tin nhắn", "Smartphone & Tương tác"),
    ("v26", "메시지를 확인하다", "kiểm tra tin nhắn", "Smartphone & Tương tác"),
    ("v27", "댓글을 달다", "viết bình luận", "Smartphone & Tương tác"),
    ("v28", "저장하다", "lưu lại", "Smartphone & Tương tác"),
    ("v29", "올리다", "đăng tải / tải lên (Hàn)", "Smartphone & Tương tác"),
    ("v30", "업로드하다", "tải lên (upload)", "Smartphone & Tương tác"),
    ("v31", "내려받다", "tải về / tải xuống (Hàn)", "Smartphone & Tương tác"),
    ("v32", "다운로드하다", "tải xuống (download)", "Smartphone & Tương tác"),
    ("v33", "맛집", "quán ăn ngon nổi tiếng", "Smartphone & Tương tác"),
    ("v34", "가르치다", "chỉ, dạy", "Smartphone & Tương tác"),
    ("v35", "보이다", "cho thấy", "Smartphone & Tương tác"),
    ("v36", "이야기하다", "nói chuyện", "Smartphone & Tương tác"),
    # Từ vựng EPS bổ sung (12 thẻ)
    ("v37", "배달 앱", "ứng dụng giao đồ ăn", "Từ vựng EPS bổ sung"),
    ("v38", "배달시키다", "đặt giao đồ ăn", "Từ vựng EPS bổ sung"),
    ("v39", "평점", "điểm đánh giá (sao)", "Từ vựng EPS bổ sung"),
    ("v40", "리뷰", "bài đánh giá / nhận xét", "Từ vựng EPS bổ sung"),
    ("v41", "결제 수단", "phương thức thanh toán", "Từ vựng EPS bổ sung"),
    ("v42", "신용 카드", "thẻ tín dụng", "Từ vựng EPS bổ sung"),
    ("v43", "간편 결제", "thanh toán nhanh / tiện lợi", "Từ vựng EPS bổ sung"),
    ("v44", "할인하다", "giảm giá", "Từ vựng EPS bổ sung"),
    ("v45", "쿠폰", "phiếu giảm giá", "Từ vựng EPS bổ sung"),
    ("v46", "조리 중이다", "đang được chế biến", "Từ vựng EPS bổ sung"),
    ("v47", "접속하다", "truy cập", "Từ vựng EPS bổ sung"),
    ("v48", "취소하다", "hủy bỏ", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-고 있다' & '-(으)ㄹ래요'
GRAMMAR_ITEMS = [
    ("g01", "Tôi đang tìm kiếm khách sạn. (검색하다)", "호텔을 검색하고 있어요.", "Hành động đang diễn ra -> -고 있어요"),
    ("g02", "Tôi đang viết bài lên blog. (쓰다)", "블로그에 글을 쓰고 있어요.", "Hành động đang diễn ra -> -고 있어요"),
    ("g03", "Madu đang ăn trưa ở nhà hàng. (먹다)", "마두 씨가 식당에서 점심을 먹고 있어요.", "Hành động đang diễn ra -> -고 있어요"),
    ("g04", "Tôi đang tìm câu lạc bộ cầu lông trên diễn đàn. (찾다)", "인터넷 카페에서 배드민턴 동호회를 찾고 있어요.", "Gắn -고 있어요 sau gốc động từ 찾다"),
    ("g05", "Tôi đang mua sắm trên trang web mua sắm. (쇼핑하다)", "쇼핑 사이트에서 쇼핑하고 있어요.", "Gắn -고 있어요 sau gốc động từ 쇼핑하다"),
    ("g06", "Em trai tôi đang đi học ở trường. (다니다)", "동생은 학교에 다니고 있어요.", "Trạng thái lặp lại kéo dài trong hiện tại -> -고 있어요"),
    ("g07", "Tôi đang gọi video với gia đình. (화상 채팅을 하다)", "가족들하고 화상 채팅을 하고 있어요.", "Hành động đang diễn ra -> -고 있어요"),
    ("g08", "Tôi định đọc sách. (읽다)", "저는 책을 읽을래요.", "읽다 có 받침 -> + 을래요"),
    ("g09", "Vì mệt nên tôi định về nhà. (가다)", "피곤해서 집에 갈래요.", "가다 không có 받침 -> + ㄹ래요"),
    ("g10", "Tối nay cùng nấu món Hàn nhé? (만들다)", "저녁에 같이 한국 음식을 만들래요?", "만들다 có 받침 ㄹ -> giữ nguyên ㄹ + 래요"),
    ("g11", "Sáng mai bạn định ăn gì? (먹다)", "아침에 뭘 먹을래요?", "먹다 có 받침 ㄱ -> + 을래요"),
    ("g12", "Bạn định nghe nhạc cùng tôi không? (듣다)", "같이 음악을 들을래요?", "듣다 bất quy tắc ㄷ đổi thành ㄹ -> 들을래요"),
    ("g13", "Bạn định viết email không? (쓰다)", "이메일을 쓸래요?", "쓰다 không có 받침 -> + ㄹ래요"),
    ("g14", "Thứ Bảy này cùng xem phim nhé? (보다)", "이번 토요일에 영화 볼래요?", "보다 không có 받침 -> + ㄹ래요"),
    ("g15", "Bạn có thể cho tôi biết ID của bạn được không? (가르쳐 주다)", "아이디 좀 가르쳐 줄래요?", "주다 không có 받침 -> + ㄹ래요"),
]

# Tab 4: 14 câu bẫy chia đuôi '-(으)ㄹ래요' (-을래요 vs -ㄹ래요)
PARTICLE_ITEMS = [
    ("1", "아침에 뭘 먹( ? )? (먹다)", "-을래요", "먹다 có 받침 ㄱ -> 먹을래요"),
    ("2", "피곤해서 집에 가( ? ). (가다)", "-ㄹ래요", "가다 không có 받침 -> 갈래요"),
    ("3", "저녁에 같이 한국 음식을 만들( ? )? (만들다)", "-ㄹ래요", "만들다 có 받침 ㄹ -> 만들래요"),
    ("4", "저는 책을 읽( ? ). (읽다)", "-을래요", "읽다 có 받침 ㄺ -> 읽을래요"),
    ("5", "이메일을 쓰( ? )? (쓰다)", "-ㄹ래요", "쓰다 không có 받침 -> 쓸래요"),
    ("6", "같이 음악을 듣( ? )? (듣다)", "-을래요", "듣다 bất quy tắc ㄷ -> 들을래요"),
    ("7", "이번 토요일에 영화 보( ? )? (보다)", "-ㄹ래요", "보다 không có 받침 -> 볼래요"),
    ("8", "뭘 마시( ? )? (마시다)", "-ㄹ래요", "마시다 không có 받침 -> 마실래요"),
    ("9", "회사 근처 식당에서 밥을 먹( ? )? (먹다)", "-을래요", "먹다 có 받침 ㄱ -> 먹을래요"),
    ("10", "공원에서 같이 산책하( ? )? (산책하다)", "-ㄹ래요", "산책하다 không có 받침 -> 산책할래요"),
    ("11", "아이디 좀 가르쳐 주( ? )? (주다)", "-ㄹ래요", "주다 không có 받침 -> 줄래요"),
    ("12", "주말에 기숙사에서 쉬( ? ). (쉬다)", "-ㄹ래요", "쉬다 không có 받침 -> 쉴래요"),
    ("13", "같이 사진을 찍( ? )? (찍다)", "-을래요", "찍다 có 받침 ㄱ -> 찍을래요"),
    ("14", "기숙사에 살( ? ). (살다)", "-ㄹ래요", "살다 có 받침 ㄹ -> 살래요"),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "④ 회원 가입", "인터넷 카페 (hội nhóm / diễn đàn mạng) liên quan đến ④ 회원 가입 (đăng ký thành viên)."),
    ("2", "② 아침에 뭘 먹을래요?", "② đúng vì 먹다 có 받침 ㄱ nên cộng -을래요 -> 먹을래요. ① sai (쓰다 -> 쓸래요), ③ sai (만들다 giữ nguyên ㄹ -> 만들래요), ④ sai (듣다 bất quy tắc ㄷ -> 들을래요)."),
    ("3", "③ 블로그", "Viết bài giới thiệu cuộc sống hoặc văn hóa Hàn Quốc trên ③ 블로그 (blog)."),
    ("4", "② 마두 씨 SNS에 여행 사진이 있습니다.", "Madu nói '제 SNS에 여행 사진을 올렸으니까 보러 오세요.' -> ② đúng (Trên SNS của Madu có ảnh chuyến du lịch). ① sai (lần trước mưa, lần này thời tiết đẹp); ③ sai (지난번 = lần trước, không phải lần đầu); ④ sai (đồ ăn ngon)."),
    ("5", "④ 앱을 사용하면 배달 시간을 알 수 있습니다.", "Đoạn văn nêu rõ '음식이 언제 배달되는지 확인할 수도 있습니다.' -> ④ đúng (Có thể kiểm tra khi nào đồ ăn được giao). ① sai (vẫn thanh toán tiền mặt được); ② sai (có giảm giá và tặng coupon); ③ sai (dùng app tiện lợi hơn)."),
    ("6", "① 보내고 있어요", "Hỏi '지금 뭐 하고 있어요?' (Bây giờ đang làm gì?) nên trả lời bằng thì hiện tại tiếp diễn ① 보내고 있어요 (đang gửi)."),
    ("7", "① 이번 주말에 같이 영화를 볼래요?", "① đúng vì 보다 không có 받침 nên cộng -ㄹ래요 -> 볼래요. ② sai (không dùng -(으)ㄹ래요 cho quá khứ 어제); ③ sai (không chia quá khứ trước -고 있다 -> 듣고 있어요); ④ sai (놀다 có 받침 ㄹ -> 놀래요)."),
    ("8", "① 평점", "Khi đặt đồ ăn, người dùng xem ① 평점 (điểm đánh giá) và 리뷰 (bài nhận xét) để chọn món."),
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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 1 (BẢN MỚI) - BÀI 20: 인터넷과 스마트폰", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 20", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE INTERNET & SMARTPHONE (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 66, 112])

    # Phần 2
    section_title(f"PHẦN 2: TỪ VỰNG INTERNET, SMARTPHONE & EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 48, 72, 58])

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-고 있다' & '-(으)ㄹ래요' ({len(GRAMMAR_ITEMS)} THẺ)")
    rows_p3 = [
        (str(i), prompt, kr_back, note)
        for i, (_code, prompt, kr_back, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn", "Giải thích"], rows_p3, [12, 56, 62, 60])

    # Phần 4
    section_title("PHẦN 4: BẪY CHIA ĐUÔI '-(으)ㄹ래요' (-을래요 vs -ㄹ래요 - 14 CÂU)")
    rows_p4 = [(num, q, ans, exp) for num, q, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 74, 22, 82])

    # Phần 5
    section_title("PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích chi tiết"], rows_p5, [12, 74, 104])

    out_pdf = PDF_DIR / "Dap_an_Bai_20_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
