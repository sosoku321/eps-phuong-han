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

# Tab 1: 12 câu luyện nghe Triệu chứng, Thuốc & Sơ cứu
LISTENING_ITEMS = [
    ("q01", "해열제", "thuốc hạ sốt", "해열제 nghĩa là thuốc hạ sốt (dùng khi bị sốt 열이 나다)."),
    ("q02", "진통제", "thuốc giảm đau", "진통제 nghĩa là thuốc giảm đau (đau đầu, đau răng)."),
    ("q03", "소화제", "thuốc tiêu hóa", "소화제 nghĩa là thuốc tiêu hóa (dùng khi khó tiêu 소화가 안 되다)."),
    ("q04", "지사제", "thuốc cầm tiêu chảy", "지사제 nghĩa là thuốc cầm tiêu chảy (설사)."),
    ("q05", "어지럽다", "chóng mặt, hoa mắt", "어지럽다 nghĩa là chóng mặt, hoa mắt, khác với 가렵다 (ngứa)."),
    ("q06", "가렵다", "ngứa ngáy", "가렵다 nghĩa là ngứa ngáy."),
    ("q07", "연고를 바르다", "bôi thuốc mỡ", "연고를 바르다 là bôi thuốc mỡ ngoài da."),
    ("q08", "파스를 붙이다", "dán cao giảm đau", "파스를 붙이다 là dán cao giảm đau cơ, khớp."),
    ("q09", "붕대를 감다", "quấn băng gạc", "붕대를 감다 là quấn băng gạc quanh vết thương."),
    ("q10", "배탈이 나다", "đau bụng, rối loạn tiêu hóa", "배탈이 나다 là đau bụng, rối loạn tiêu hóa."),
    ("q11", "뼈가 부러지다", "bị gãy xương", "뼈가 부러지다 là bị gãy xương."),
    ("q12", "손이 베이다", "bị đứt tay", "손이 베이다 là bị đứt tay."),
]

# Tab 2: 45 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ)
VOCAB_ITEMS = [
    # Triệu chứng 2 (17 thẻ)
    ("v01", "열이 나다", "bị sốt (nổi sốt)", "Triệu chứng 2"),
    ("v02", "열이 있다", "có sốt / bị sốt", "Triệu chứng 2"),
    ("v03", "콧물이 나다", "sổ mũi, chảy nước mũi", "Triệu chứng 2"),
    ("v04", "목이 붓다", "sưng / đau cổ họng", "Triệu chứng 2"),
    ("v05", "기침을 하다", "ho", "Triệu chứng 2"),
    ("v06", "어지럽다", "chóng mặt, hoa mắt", "Triệu chứng 2"),
    ("v07", "가렵다", "ngứa ngáy", "Triệu chứng 2"),
    ("v08", "소화가 안 되다", "khó tiêu, đầy bụng", "Triệu chứng 2"),
    ("v09", "배탈이 나다", "đau bụng, rối loạn tiêu hóa", "Triệu chứng 2"),
    ("v10", "설사를 하다", "bị tiêu chảy", "Triệu chứng 2"),
    ("v11", "토하다", "nôn mửa", "Triệu chứng 2"),
    ("v12", "뼈가 부러지다", "gãy xương", "Triệu chứng 2"),
    ("v13", "손이 베이다", "bị đứt tay", "Triệu chứng 2"),
    ("v14", "마스크", "khẩu trang", "Triệu chứng 2"),
    ("v15", "비상약", "thuốc dự phòng / khẩn cấp", "Triệu chứng 2"),
    ("v16", "졸리다", "buồn ngủ", "Triệu chứng 2"),
    ("v17", "보관하다", "bảo quản", "Triệu chứng 2"),
    # Thuốc & Sơ cứu (16 thẻ)
    ("v18", "알약", "thuốc viên", "Thuốc & Sơ cứu"),
    ("v19", "영양제", "thuốc bổ / thực phẩm chức năng", "Thuốc & Sơ cứu"),
    ("v20", "붕대", "băng gạc", "Thuốc & Sơ cứu"),
    ("v21", "소독약", "thuốc sát trùng", "Thuốc & Sơ cứu"),
    ("v22", "연고", "thuốc mỡ bôi ngoài da", "Thuốc & Sơ cứu"),
    ("v23", "파스", "cao dán giảm đau", "Thuốc & Sơ cứu"),
    ("v24", "밴드", "băng dán cá nhân", "Thuốc & Sơ cứu"),
    ("v25", "반창고", "băng dính y tế", "Thuốc & Sơ cứu"),
    ("v26", "약을 먹다", "uống thuốc", "Thuốc & Sơ cứu"),
    ("v27", "약을 뿌리다", "xịt thuốc", "Thuốc & Sơ cứu"),
    ("v28", "소독을 하다", "sát trùng vết thương", "Thuốc & Sơ cứu"),
    ("v29", "연고를 바르다", "bôi thuốc mỡ", "Thuốc & Sơ cứu"),
    ("v30", "밴드를 붙이다", "dán băng cá nhân", "Thuốc & Sơ cứu"),
    ("v31", "파스를 붙이다", "dán cao giảm đau", "Thuốc & Sơ cứu"),
    ("v32", "찜질을 하다", "chườm nóng / lạnh", "Thuốc & Sơ cứu"),
    ("v33", "붕대를 감다", "quấn băng gạc", "Thuốc & Sơ cứu"),
    # Từ vựng EPS bổ sung (12 thẻ)
    ("v34", "해열제", "thuốc hạ sốt", "Từ vựng EPS bổ sung"),
    ("v35", "진통제", "thuốc giảm đau", "Từ vựng EPS bổ sung"),
    ("v36", "감기약", "thuốc cảm", "Từ vựng EPS bổ sung"),
    ("v37", "소화제", "thuốc tiêu hóa", "Từ vựng EPS bổ sung"),
    ("v38", "지사제", "thuốc cầm tiêu chảy", "Từ vựng EPS bổ sung"),
    ("v39", "약 봉투", "túi / bao đựng thuốc", "Từ vựng EPS bổ sung"),
    ("v40", "복용법", "cách dùng thuốc", "Từ vựng EPS bổ sung"),
    ("v41", "주의사항", "lưu ý khi sử dụng", "Từ vựng EPS bổ sung"),
    ("v42", "안전상비의약품", "thuốc thiết yếu an toàn", "Từ vựng EPS bổ sung"),
    ("v43", "휴일지킴이약국", "hiệu thuốc trực lễ / cuối tuần", "Từ vựng EPS bổ sung"),
    ("v44", "식전", "trước bữa ăn", "Từ vựng EPS bổ sung"),
    ("v45", "식후", "sau bữa ăn", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-(으)니까' & '-(으)ㄴ 후에'
GRAMMAR_ITEMS = [
    ("g01", "Vì sốt nhiều nên hãy nghỉ ở ký túc xá. (열이 나다)", "열이 많이 나니까 기숙사에서 쉬세요.", "나다 không có 받침 -> + 니까; vế sau dùng mệnh lệnh -으세요"),
    ("g02", "Vì hôm nay mệt nên mai gặp nhau nhé? (피곤하다)", "오늘은 피곤하니까 내일 만날까요?", "피곤하다 không có 받침 -> + 니까; vế sau dùng rủ rê -(으)ㄹ까요?"),
    ("g03", "Vì văn phòng nóng nên bật điều hòa nhé? (덥다)", "사무실이 더우니까 에어컨을 켤까요?", "덥다 bất quy tắc ㅂ đổi thành 우 -> 더우니까"),
    ("g04", "Vì hộp nặng nên hãy cẩn thận. (무겁다)", "상자가 무거우니까 조심하세요.", "무겁다 bất quy tắc ㅂ đổi thành 우 -> 무거우니까"),
    ("g05", "Vì sống ở ký túc xá nên tiện lợi. (살다)", "기숙사에 사니까 편해요.", "살다 có 받침 ㄹ -> bỏ ㄹ + 니까"),
    ("g06", "Vì nghe nhạc nên tâm trạng rất vui. (듣다)", "음악을 들으니까 기분이 좋아요.", "듣다 bất quy tắc ㄷ đổi thành ㄹ -> 들으니까"),
    ("g07", "Vì thuốc này buồn ngủ nên đừng lái xe. (졸리다)", "이 약은 졸리니까 운전하지 마세요.", "졸리다 không có 받침 -> + 니까"),
    ("g08", "Vì thuốc cảm cũng có bán ở cửa hàng tiện lợi nên hãy thử ghé cửa hàng tiện lợi xem. (팔다)", "감기약은 편의점에서도 파니까 편의점에 가 보세요.", "팔다 bỏ ㄹ + 니까 -> 파니까"),
    ("g09", "Thuốc này hãy uống sau khi ăn cơm. (먹다)", "이 약은 밥을 먹은 후에 드세요.", "먹다 có 받침 ㄱ -> + 은 후에"),
    ("g10", "Sau khi đọc sách tôi đi ngủ. (읽다)", "책을 읽은 후에 잠을 자요.", "읽다 có 받침 ㄺ -> + 은 후에"),
    ("g11", "Sau khi tan làm tôi sẽ đi chợ. (퇴근하다)", "퇴근한 후에 장을 볼 거예요.", "퇴근하다 không có 받침 -> + ㄴ 후에"),
    ("g12", "Sau khi chườm thì dán cao giảm đau. (찜질하다)", "찜질을 한 후에 파스를 붙여요.", "찜질하다 không có 받침 -> + ㄴ 후에"),
    ("g13", "Sau khi được khám bệnh thì tôi đã nhận đơn thuốc. (받다)", "진료를 받은 후에 약을 처방받았어요.", "받다 có 받침 ㄷ -> + 은 후에"),
    ("g14", "Sau khi chơi ở công viên thì tôi đã về nhà. (놀다)", "공원에서 논 후에 집에 왔어요.", "놀다 có 받침 ㄹ -> bỏ ㄹ + ㄴ 후에"),
    ("g15", "Sau khi ăn 30 phút thì uống thuốc. (식사)", "식사 후에 30분 지나서 약을 드세요.", "Danh từ thời gian 식사 + 후에"),
]

# Tab 4: 14 câu bẫy chia đuôi lý do '-(으)니까' (-으니까 vs -니까)
PARTICLE_ITEMS = [
    ("1", "밥을 먹( ? ) 배가 불러요. [먹다]", "-으니까", "먹다 có 받침 ㄱ -> 먹으니까"),
    ("2", "열이 나( ? ) 병원에 가 보세요. [나다]", "-니까", "나다 không có 받침 -> 나니까"),
    ("3", "기숙사에 살( ? ) 편해요. [살다]", "-니까", "살다 bỏ ㄹ + 니까 -> 사니까"),
    ("4", "비상약이 있( ? ) 먹고 좀 쉬세요. [있다]", "-으니까", "있다 có 받침 ㅆ -> 있으니까"),
    ("5", "제주도가 유명하( ? ) 가 보세요. [유명하다]", "-니까", "유명하다 không có 받침 -> 유명하니까"),
    ("6", "음식을 만들( ? ) 시간이 걸려요. [만들다]", "-니까", "만들다 bỏ ㄹ + 니까 -> 만드니까"),
    ("7", "그 옷을 입( ? ) 멋있어요. [입다]", "-으니까", "입다 có 받침 ㅂ thường -> 입으니까"),
    ("8", "물건 값이 비싸( ? ) 다른 가게에 갈까요? [비싸다]", "-니까", "비싸다 không có 받침 -> 비싸니까"),
    ("9", "음악을 듣( ? ) 기분이 좋아요. [듣다]", "-으니까", "듣다 bất quy tắc ㄷ -> 들으니까"),
    ("10", "오늘은 피곤하( ? ) 내일 만날까요? [피곤하다]", "-니까", "피곤하다 không có 받침 -> 피곤하니까"),
    ("11", "편의점에서도 팔( ? ) 가 보세요. [팔다]", "-니까", "팔다 bỏ ㄹ + 니까 -> 파니까"),
    ("12", "설사를 하( ? ) 찬 음식은 드시지 마세요. [하다]", "-니까", "하다 không có 받침 -> 하니까"),
    ("13", "약을 받( ? ) 설명을 들으세요. [받다]", "-으니까", "받다 có 받침 ㄷ thường -> 받으니까"),
    ("14", "손을 씻( ? ) 밥을 먹어요. [씻다]", "-으니까", "씻다 có 받침 ㅅ -> 씻으니까"),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "④ 제주도가 유명하니까 가 보세요.", "④ đúng vì 유명하다 không có 받침 cộng -니까 -> 유명하니까. ① sai (살다 bỏ ㄹ -> 사니까), ② sai (무겁다 bất quy tắc ㅂ -> 무거우니까), ③ sai (듣다 bất quy tắc ㄷ -> 들으니까)."),
    ("2", "③ 해열제", "Bị sốt (열이 나다) nên ra hiệu thuốc mua ③ 해열제 (thuốc hạ sốt). 지사제 = cầm tiêu chảy, 소화제 = tiêu hóa, 진통제 = giảm đau."),
    ("3", "① 배탈이 났습니다", "Uống nhiều đồ lạnh nên bị đau bụng, rối loạn tiêu hóa: ① 배탈이 났습니다."),
    ("4", "③ 약은 이틀 동안 먹을 수 있습니다.", "③ đúng vì 2일분 = phần thuốc uống trong 2 ngày (이틀). ① sai (유지호 là dược sĩ, 아궁 là người bệnh/mua thuốc); ② sai (아궁 28세 = 스물여덟 살); ④ sai (uống thuốc trước hoặc sau bữa ăn 30 phút)."),
    ("5", "① 편의점에서 진통제를 살 수 있습니다.", "① đúng theo câu cuối của đoạn văn: có thể mua thuốc cầm tiêu chảy, thuốc giảm đau tại cửa hàng tiện lợi không cần đơn bác sĩ. ② sai (có hiệu thuốc mở đêm khuya); ③ sai (không cần đơn bác sĩ); ④ sai (mở cả đêm khuya, ngày lễ và cuối tuần)."),
    ("6", "① 한 후에", "① đúng: 식사를 한 후에 (sau khi ăn cơm). 하다 không có 받침 cộng -ㄴ 후에 -> 한 후에."),
    ("7", "① 사무실이 더우니까 에어컨을 켤까요?", "① đúng vì 덥다 bất quy tắc ㅂ đổi thành 우 -> 더우니까. ② sai (덥으니까), ③ sai (살다 bỏ ㄹ -> 사니까), ④ sai (듣다 bất quy tắc ㄷ -> 들으니까)."),
    ("8", "① 밴드", "Đứt ngón tay chảy máu, sau khi sát trùng thì dán băng cá nhân: ① 밴드를 붙이세요."),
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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 1 (BẢN MỚI) - BÀI 22: 약국", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 22", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE TRIỆU CHỨNG, THUỐC & SƠ CỨU (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 66, 112])

    # Phần 2
    section_title(f"PHẦN 2: TỪ VỰNG TRIỆU CHỨNG 2, THUỐC, SƠ CỨU & EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 48, 72, 58])

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-(으)니까' & '-(으)ㄴ 후에' ({len(GRAMMAR_ITEMS)} THẺ)")
    rows_p3 = [
        (str(i), prompt, kr_back, note)
        for i, (_code, prompt, kr_back, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn", "Giải thích"], rows_p3, [12, 56, 62, 60])

    # Phần 4
    section_title("PHẦN 4: BẪY CHIA ĐUÔI LÝ DO '-(으)니까' (-으니까 vs -니까 - 14 CÂU)")
    rows_p4 = [(num, q, ans, exp) for num, q, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 74, 22, 82])

    # Phần 5
    section_title("PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích chi tiết"], rows_p5, [12, 74, 104])

    out_pdf = PDF_DIR / "Dap_an_Bai_22_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
