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

# Tab 1: 12 câu luyện nghe Chương trình & Hỗ trợ lao động
LISTENING_ITEMS = [
    ("q01", "모집 기간", "thời gian tuyển sinh / chiêu sinh", "모집 기간 nghĩa là thời gian tuyển sinh / chiêu sinh, khác với 교육 기간 (thời gian đào tạo)."),
    ("q02", "교육 기간", "thời gian đào tạo", "교육 기간 nghĩa là thời gian diễn ra khóa học/đào tạo."),
    ("q03", "방문 접수", "đăng ký trực tiếp", "방문 접수 là đăng ký trực tiếp tại trung tâm, khác với 전화 접수 (qua điện thoại)."),
    ("q04", "전화 접수", "đăng ký qua điện thoại", "전화 접수 là đăng ký qua điện thoại."),
    ("q05", "법률 교육", "giáo dục pháp luật", "법률 교육 là giáo dục pháp luật, khác với 안전 교육 (giáo dục an toàn)."),
    ("q06", "안전 교육", "giáo dục an toàn lao động", "안전 교육 là giáo dục an toàn lao động."),
    ("q07", "직업 훈련", "đào tạo nghề", "직업 훈련 là đào tạo nghề."),
    ("q08", "문화 체험", "trải nghiệm văn hóa", "문화 체험 là trải nghiệm văn hóa (như làm kim chi 김치 체험)."),
    ("q09", "상담을 받다", "nhận tư vấn", "상담을 받다 là nhận tư vấn."),
    ("q10", "무료 진료를 받다", "khám bệnh miễn phí", "무료 진료를 받다 là được khám bệnh miễn phí."),
    ("q11", "행사에 참여하다", "tham gia sự kiện", "행사에 참여하다 là tham gia sự kiện."),
    ("q12", "자원 봉사를 하다", "làm công việc tình nguyện", "자원 봉사를 하다 là làm công việc tình nguyện."),
]

# Tab 2: 44 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; không phiên âm [...])
VOCAB_ITEMS = [
    # Chương trình giáo dục (19 thẻ)
    ("v01", "한국어 교육", "giáo dục tiếng Hàn", "Chương trình giáo dục", ""),
    ("v02", "컴퓨터 교육", "giáo dục máy tính", "Chương trình giáo dục", ""),
    ("v03", "법률 교육", "giáo dục pháp luật", "Chương trình giáo dục", ""),
    ("v04", "직업 훈련", "đào tạo nghề", "Chương trình giáo dục", ""),
    ("v05", "안전 교육", "giáo dục an toàn", "Chương trình giáo dục", ""),
    ("v06", "문화 체험", "trải nghiệm văn hóa", "Chương trình giáo dục", ""),
    ("v07", "모집", "tuyển sinh", "Chương trình giáo dục", ""),
    ("v08", "모집 기간", "thời gian tuyển sinh", "Chương trình giáo dục", ""),
    ("v09", "교육 기간", "thời gian đào tạo", "Chương trình giáo dục", ""),
    ("v10", "교육 내용", "nội dung khóa học", "Chương trình giáo dục", ""),
    ("v11", "신청 방법", "phương thức đăng ký", "Chương trình giáo dục", ""),
    ("v12", "방문 접수", "đăng ký trực tiếp", "Chương trình giáo dục", ""),
    ("v13", "전화 접수", "đăng ký qua điện thoại", "Chương trình giáo dục", ""),
    ("v14", "문의", "hỏi đáp / liên hệ", "Chương trình giáo dục", ""),
    ("v15", "상담", "tư vấn", "Chương trình giáo dục", ""),
    ("v16", "맞다", "đúng, chính xác", "Chương trình giáo dục", ""),
    ("v17", "여러", "nhiều, vài", "Chương trình giáo dục", ""),
    ("v18", "다", "tất cả", "Chương trình giáo dục", ""),
    ("v44", "초/중/고급 회화", "hội thoại sơ/trung/cao cấp", "Chương trình giáo dục", ""),
    # Tham gia & Hỗ trợ (13 thẻ)
    ("v19", "수업을 듣다", "tham gia lớp học / học bài", "Tham gia & Hỗ trợ", ""),
    ("v20", "상담을 받다", "nhận tư vấn", "Tham gia & Hỗ trợ", ""),
    ("v21", "통역 서비스를 이용하다", "dùng dịch vụ phiên dịch", "Tham gia & Hỗ trợ", ""),
    ("v22", "행사에 참여하다", "tham gia sự kiện", "Tham gia & Hỗ trợ", ""),
    ("v23", "무료 진료를 받다", "khám bệnh miễn phí", "Tham gia & Hỗ trợ", ""),
    ("v24", "자원 봉사를 하다", "làm tình nguyện", "Tham gia & Hỗ trợ", ""),
    ("v25", "떨리다", "hồi hộp, run", "Tham gia & Hỗ trợ", ""),
    ("v26", "걱정하다", "lo lắng", "Tham gia & Hỗ trợ", ""),
    ("v27", "갖다주다", "mang đến cho", "Tham gia & Hỗ trợ", ""),
    ("v28", "듣다", "nghe / học", "Tham gia & Hỗ trợ", "Bất quy tắc ㄷ → 들었어요 / 들으러"),
    ("v29", "닫다", "đóng", "Tham gia & Hỗ trợ", "Quy tắc thường → 닫아요 / 닫으러"),
    ("v30", "받다", "nhận", "Tham gia & Hỗ trợ", "Quy tắc thường → 받아요 / 받으러"),
    ("v31", "묻다", "chôn", "Tham gia & Hỗ trợ", "Quy tắc thường (nghĩa chôn đất) → 묻어요"),
    # Từ vựng EPS bổ sung (12 thẻ)
    ("v32", "참가 대상", "đối tượng tham gia", "Từ vựng EPS bổ sung", ""),
    ("v33", "접수 기간", "thời gian tiếp nhận hồ sơ", "Từ vựng EPS bổ sung", ""),
    ("v34", "접수 방법", "cách thức đăng ký", "Từ vựng EPS bổ sung", ""),
    ("v35", "인터넷 접수", "đăng ký qua mạng internet", "Từ vựng EPS bổ sung", ""),
    ("v36", "시상 내용", "nội dung trao giải", "Từ vựng EPS bổ sung", ""),
    ("v37", "참가 분야", "lĩnh vực / hạng mục dự thi", "Từ vựng EPS bổ sung", ""),
    ("v38", "고용허가제", "chế độ cấp phép lao động (EPS)", "Từ vựng EPS bổ sung", ""),
    ("v39", "사업주", "chủ sử dụng lao động", "Từ vựng EPS bổ sung", ""),
    ("v40", "체류", "cư trú, lưu trú", "Từ vựng EPS bổ sung", ""),
    ("v41", "귀국", "về nước", "Từ vựng EPS bổ sung", ""),
    ("v42", "권익 보호", "bảo vệ quyền lợi", "Từ vựng EPS bổ sung", ""),
    ("v43", "언어소통", "giao tiếp ngôn ngữ", "Từ vựng EPS bổ sung", ""),
]

# Tab 3: 15 thẻ phản xạ '-(으)러' & '-기 때문에'
GRAMMAR_ITEMS = [
    ("g01", "Tôi đến để đăng ký lớp học tiếng Hàn. (신청하다)", "한국어 수업을 신청하러 왔어요.", "신청하다 không có 받침 → + 러; đi với động từ di chuyển 오다."),
    ("g02", "Tôi đến trung tâm để nhận tư vấn. (받다)", "상담을 받으러 상담센터에 갔어요.", "받다 có 받침 ㄷ thường → + 으러."),
    ("g03", "Tôi đến trung tâm để học tiếng Hàn. (배우다)", "한국어를 배우러 센터에 다녀요.", "배우다 không có 받침 → + 러."),
    ("g04", "Ngày mai tôi phải đến tòa thị chính để làm hộ chiếu. (만들다)", "내일은 여권을 만들러 시청에 가야 해요.", "만들다 có 받침 ㄹ → giữ nguyên ㄹ + 러."),
    ("g05", "Tôi đến để nghe buổi giáo dục pháp luật. (듣다)", "법률 교육을 들으러 왔습니다.", "듣다 bất quy tắc ㄷ đổi thành ㄹ → 들으러."),
    ("g06", "Tôi đi Hàn Quốc để làm việc ở công ty Hàn Quốc. (일하다)", "한국 회사에서 일하러 한국에 가요.", "일하다 không có 받침 → + 러."),
    ("g07", "Tôi ra công viên để đánh cầu lông. (치다)", "배드민턴을 치러 공원에 가요.", "치다 không có 받침 → + 러."),
    ("g08", "Tôi vào phòng nghỉ để xem tivi. (보다)", "텔레비전을 보러 휴게실에 가요.", "보다 không có 받침 → + 러."),
    ("g09", "Vì hôm nay tuyết rơi nên đường sẽ đông. (오다)", "오늘은 눈이 오기 때문에 길이 복잡할 거예요.", "Gắn -기 때문에 trực tiếp sau gốc động từ 오다."),
    ("g10", "Vì ngày mai khám sức khỏe nên tôi không ăn tối. (받다)", "내일 건강 검진을 받기 때문에 저녁을 안 먹어요.", "Gắn -기 때문에 trực tiếp sau gốc 받다."),
    ("g11", "Vì tiếng Hàn chưa giỏi nên tôi đã đăng ký lớp tiếng Hàn. (못하다)", "한국어를 잘 못하기 때문에 한국어 수업을 신청했어요.", "Gắn -기 때문에 trực tiếp sau gốc 못하다."),
    ("g12", "Vì cảm cúm nên tôi đã không thể đi làm. (감기)", "감기 때문에 회사에 못 갔어요.", "Danh từ 감기 + 때문에."),
    ("g13", "Vì có hẹn nên tôi phải đi một mình. (있다)", "약속이 있기 때문에 나 혼자 가야 해요.", "Gắn -기 때문에 trực tiếp sau gốc 있다."),
    ("g14", "Vì làm tình nguyện nên cuối tuần hơi bận. (하다)", "자원 봉사를 하기 때문에 주말에 좀 바빠요.", "Gắn -기 때문에 trực tiếp sau gốc 하다."),
    ("g15", "Vì có kỳ thi TOPIK nên phải học chăm chỉ. (있다)", "토픽 시험이 있기 때문에 공부를 열심히 해야 돼요.", "Gắn -기 때문에 trực tiếp sau gốc 있다."),
]

# Tab 4: 14 câu bẫy chia đuôi mục đích di chuyển '-(으)러' (-으러 vs -러)
PARTICLE_ITEMS = [
    ("1", "한국어 수업을 신청하( ? ) 왔어요. [신청하다]", "-러", "신청하다 không có 받침 → 신청하러."),
    ("2", "법률 교육을 받( ? ) 센터에 가요. [받다]", "-으러", "받다 có 받침 ㄷ thường → 받으러."),
    ("3", "여권을 만들( ? ) 시청에 가야 해요. [만들다]", "-러", "만들다 có 받침 ㄹ → giữ nguyên ㄹ + 러 → 만들러."),
    ("4", "법률 교육을 듣( ? ) 왔습니다. [듣다]", "-으러", "듣다 bất quy tắc ㄷ (ㄷ → ㄹ) → 들으러."),
    ("5", "점심을 먹( ? ) 식당에 가요. [먹다]", "-으러", "먹다 có 받침 ㄱ → 먹으러."),
    ("6", "한국어를 배우( ? ) 센터에 다녀요. [배우다]", "-러", "배우다 không có 받침 → 배우러."),
    ("7", "책을 읽( ? ) 도서관에 가요. [읽다]", "-으러", "읽다 có 받침 ㄺ → 읽으러."),
    ("8", "친구와 놀( ? ) 공원에 가요. [놀다]", "-러", "놀다 có 받침 ㄹ → giữ nguyên ㄹ + 러 → 놀러."),
    ("9", "배드민턴을 치( ? ) 체육관에 가요. [치다]", "-러", "치다 không có 받침 → 치러."),
    ("10", "돈을 찾( ? ) 은행에 가요. [찾다]", "-으러", "찾다 có 받침 ㅈ → 찾으러."),
    ("11", "텔레비전을 보( ? ) 휴게실에 가요. [보다]", "-러", "보다 không có 받침 → 보러."),
    ("12", "소포를 부치( ? ) 우체국에 가요. [부치다]", "-러", "부치다 không có 받침 → 부치러."),
    ("13", "옷을 입( ? ) 방에 갔어요. [입다]", "-으러", "입다 có 받침 ㅂ → 입으러."),
    ("14", "한국에서 일하( ? ) 왔어요. [일하다]", "-러", "일하다 không có 받침 → 일하러."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "① 인터넷 접수", "신청 방법 (phương thức đăng ký) phải đi với ① 인터넷 접수 (đăng ký qua mạng internet). ② là nội dung khóa học, ③ là thời gian, ④ là lịch học."),
    ("2", "① 나가기 때문에", "대회에 나가다 (tham gia cuộc thi) → ① 나가기 때문에 (vì Phương tham gia cuộc thi hát nên cả công ty định đi xem/cổ vũ)."),
    ("3", "④ 원하는 수업을 신청하면 됩니다", "Vì chỉ có thể đăng ký trực tuyến (인터넷으로만 신청할 수 있습니다) nên trong thời gian tuyển sinh chỉ cần lên trang web trung tâm đăng ký khóa học mình muốn → ④ 원하는 수업을 신청하면 됩니다."),
    ("4", "② 오전에는 축구 경기를 합니다.", "② đúng vì 10:00 sáng (오전) có trận đấu bóng đá (축구 경기). ① sai (chỉ diễn ra 1 ngày 27/10), ③ sai (14:00 bắt đầu thi hát), ④ sai (축하 공연 13:00 trước 시상식 16:00)."),
    ("5", "② 외국인력상담센터는 주말에도 서비스를 제공합니다.", "② đúng vì đoạn văn ghi 매일 (mỗi ngày, tức cả cuối tuần) từ 9:00 đến 18:00. ① sai (cả 한국 생활 lẫn 사업장 문제), ③ sai (18 ngôn ngữ), ④ sai (phục vụ tất cả lao động nước ngoài, không riêng thành phố vừa và nhỏ)."),
    ("6", "① 들으러", "듣다 là động từ bất quy tắc ㄷ (ㄷ → ㄹ) khi gặp nguyên âm -으러 → ① 들으러."),
    ("7", "① 밥을 먹으려고 손을 씻어요.", "① đúng vì 손을 씻다 không phải động từ di chuyển nên dùng -(으)려고. ② sai (-(으)러 chỉ đi với động từ di chuyển), ③ sai (만들다 → 만들러), ④ sai (danh từ 감기 + 때문에, không thêm 기)."),
    ("8", "① 감기", "Trước 때문에 dùng trực tiếp danh từ → ① 감기 (감기 때문에: vì bị cảm cúm)."),
]


def strip_parens(text: str) -> str:
    return re.sub(r"\s*\([^)]*\)", "", text).strip()


def tts_text_for_vocab(kr: str) -> str:
    # Thay "/" bằng khoảng nghỉ đọc tự nhiên cho "초/중/고급 회화"
    return strip_parens(kr).replace("/", ", ")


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

    for idx, (code, kr, _vi, _grp, _note) in enumerate(VOCAB_ITEMS, start=1):
        voice = VOICE_FEMALE if idx % 2 == 1 else VOICE_MALE
        tasks.append((tts_text_for_vocab(kr), voice, AUDIO_DIR / f"{code}.mp3"))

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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 1 (BẢN MỚI) - BÀI 25: 외국인 근로자 지원기관", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 25", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE CHƯƠNG TRÌNH & HỖ TRỢ LAO ĐỘNG (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 66, 112])

    # Phần 2
    section_title(f"PHẦN 2: TỪ VỰNG GIÁO DỤC, HỖ TRỢ & EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), f"{kr} ({note})" if note else kr, vi, grp)
        for i, (_code, kr, vi, grp, note) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 54, 68, 56])

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-(으)러' & '-기 때문에' ({len(GRAMMAR_ITEMS)} THẺ)")
    rows_p3 = [
        (str(i), prompt, kr_back, note)
        for i, (_code, prompt, kr_back, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn", "Giải thích"], rows_p3, [12, 60, 62, 56])

    # Phần 4
    section_title(f"PHẦN 4: BẪY CHIA ĐUÔI MỤC ĐÍCH DI CHUYỂN '-(으)러' ({len(PARTICLE_ITEMS)} CÂU)")
    rows_p4 = [(num, sent, ans, exp) for num, sent, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 72, 22, 84])

    # Phần 5
    section_title(f"PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK ({len(READING_ITEMS)} CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p5, [12, 68, 110])

    out_pdf = PDF_DIR / "Dap_an_Bai_25_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
