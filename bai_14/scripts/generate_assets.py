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

# Tab 1: 12 câu luyện nghe vị trí, phương hướng & di chuyển
LISTENING_ITEMS = [
    ("q01", "왼쪽", "bên trái", "왼쪽 nghĩa là bên trái, trái nghĩa với 오른쪽 (bên phải)."),
    ("q02", "오른쪽", "bên phải", "오른쪽 nghĩa là bên phải, mở đầu bằng 오."),
    ("q03", "건너편", "phía đối diện", "건너편 nghĩa là phía đối diện (tương đương 맞은편)."),
    ("q04", "올라가다", "đi lên", "올라가다 nghĩa là đi lên (hướng ra xa người nói)."),
    ("q05", "올라오다", "lên đây", "올라오다 nghĩa là lên đây (hướng về phía người nói)."),
    ("q06", "내려가다", "đi xuống", "내려가다 nghĩa là đi xuống (hướng ra xa người nói)."),
    ("q07", "내려오다", "xuống đây", "내려오다 nghĩa là xuống đây (hướng về phía người nói)."),
    ("q08", "들어가다", "đi vào", "들어가다 nghĩa là đi vào (hướng ra xa người nói)."),
    ("q09", "나가다", "đi ra ngoài", "나가다 nghĩa là đi ra ngoài (hướng ra xa người nói)."),
    ("q10", "횡단보도", "vạch kẻ sang đường", "횡단보도 là vạch kẻ đường dành cho người đi bộ băng qua."),
    ("q11", "육교", "cầu vượt đi bộ", "육교 là cầu vượt dành cho người đi bộ."),
    ("q12", "사거리", "ngã tư", "사거리 nghĩa là ngã tư."),
]

# Tab 2: 36 thẻ từ vựng đơn lẻ
VOCAB_ITEMS = [
    ("v01", "위", "ở trên", "Vị trí & Phương hướng"),
    ("v02", "아래", "ở dưới", "Vị trí & Phương hướng"),
    ("v03", "앞", "phía trước", "Vị trí & Phương hướng"),
    ("v04", "뒤", "phía sau", "Vị trí & Phương hướng"),
    ("v05", "안", "bên trong", "Vị trí & Phương hướng"),
    ("v06", "밖", "bên ngoài", "Vị trí & Phương hướng"),
    ("v07", "옆", "bên cạnh", "Vị trí & Phương hướng"),
    ("v08", "사이", "ở giữa", "Vị trí & Phương hướng"),
    ("v09", "왼쪽", "bên trái", "Vị trí & Phương hướng"),
    ("v10", "오른쪽", "bên phải", "Vị trí & Phương hướng"),
    ("v11", "건너편", "phía đối diện", "Vị trí & Phương hướng"),
    ("v12", "층", "tầng lầu", "Vị trí & Phương hướng"),
    ("v13", "올라가다", "đi lên (xa người nói)", "Di chuyển & Đường phố"),
    ("v14", "올라오다", "lên đây (về phía người nói)", "Di chuyển & Đường phố"),
    ("v15", "내려가다", "đi xuống (xa người nói)", "Di chuyển & Đường phố"),
    ("v16", "내려오다", "xuống đây (về phía người nói)", "Di chuyển & Đường phố"),
    ("v17", "들어가다", "đi vào (xa người nói)", "Di chuyển & Đường phố"),
    ("v18", "들어오다", "vào đây (về phía người nói)", "Di chuyển & Đường phố"),
    ("v19", "나가다", "đi ra (xa người nói)", "Di chuyển & Đường phố"),
    ("v20", "나오다", "ra đây (về phía người nói)", "Di chuyển & Đường phố"),
    ("v21", "건너가다", "băng qua, sang đường", "Di chuyển & Đường phố"),
    ("v22", "횡단보도", "vạch kẻ sang đường", "Di chuyển & Đường phố"),
    ("v23", "육교", "cầu vượt đi bộ", "Di chuyển & Đường phố"),
    ("v24", "사거리", "ngã tư", "Di chuyển & Đường phố"),
    ("v25", "도로명 주소", "địa chỉ tên đường", "Từ vựng EPS bổ sung"),
    ("v26", "건물 번호", "số tòa nhà / số nhà", "Từ vựng EPS bổ sung"),
    ("v27", "대로", "đại lộ (từ 8 làn xe trở lên)", "Từ vựng EPS bổ sung"),
    ("v28", "홀수", "số lẻ", "Từ vựng EPS bổ sung"),
    ("v29", "짝수", "số chẵn", "Từ vựng EPS bổ sung"),
    ("v30", "지하", "tầng hầm", "Từ vựng EPS bổ sung"),
    ("v31", "주차장", "bãi đỗ xe", "Từ vựng EPS bổ sung"),
    ("v32", "영화관", "rạp chiếu phim", "Từ vựng EPS bổ sung"),
    ("v33", "편의점", "cửa hàng tiện lợi", "Từ vựng EPS bổ sung"),
    ("v34", "환전하다", "đổi tiền", "Từ vựng EPS bổ sung"),
    ("v35", "신분증", "giấy tờ tùy thân", "Từ vựng EPS bổ sung"),
    ("v36", "문을 닫다", "đóng cửa", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '(으)로' & '-(으)세요'
GRAMMAR_ITEMS = [
    ("g01", "Hãy đi về phía bên phải ở ngã tư.", "사거리에서 오른쪽으로 가세요.", "오른쪽 có 받침 ㄱ -> 오른쪽으로"),
    ("g02", "Hãy đi về phía bên trái.", "왼쪽으로 가세요.", "왼쪽 có 받침 ㄱ -> 왼쪽으로"),
    ("g03", "Bây giờ phải đi về phía văn phòng. (사무실)", "지금 사무실로 가야 돼요.", "사무실 có 받침 ㄹ -> dùng 로 thành 사무실로"),
    ("g04", "Chuyến tàu này đi đến Seoul. (서울)", "이 기차는 서울로 가요.", "서울 có 받침 ㄹ -> dùng 로 thành 서울로"),
    ("g05", "Hãy đi xuống phía dưới. (아래)", "아래로 내려가세요.", "아래 không có 받침 -> 아래로"),
    ("g06", "Hãy đi vào trong tòa nhà.", "건물 안으로 들어가세요.", "안 có 받침 ㄴ -> 안으로"),
    ("g07", "Hãy băng qua vạch kẻ sang đường.", "횡단보도를 건너가세요.", "건너가다 không có 받침 -> 건너가세요"),
    ("g08", "Hãy đi lên tầng 3.", "3층으로 올라가세요.", "3층 có 받침 ㅇ -> 3층으로"),
    ("g09", "Hãy đi xuống tầng 2.", "2층으로 내려가세요.", "2층 có 받침 ㅇ -> 2층으로"),
    ("g10", "Hãy đẩy cửa ra. (밀다)", "문을 미세요.", "Gốc kết thúc bằng ㄹ: lược bỏ ㄹ rồi gắn -세요"),
    ("g11", "Hãy mở cửa sổ ra. (열다)", "창문을 여세요.", "Gốc kết thúc bằng ㄹ: lược bỏ ㄹ rồi gắn -세요"),
    ("g12", "Hãy lau cửa sổ. (닦다)", "창문을 닦으세요.", "닦다 có 받침 ㄲ -> + 으세요"),
    ("g13", "Hãy ngồi vào ghế này. (앉다)", "이 의자에 앉으세요.", "앉다 có 받침 -> + 으세요"),
    ("g14", "Ngày mai hãy đi làm sớm. (출근하다)", "내일은 일찍 출근하세요.", "하다 không có 받침 -> + 세요"),
    ("g15", "Xin phép cho tôi hỏi một chút ạ.", "말씀 좀 여쭙겠습니다.", "Câu mở lời lịch sự khi hỏi đường"),
]

# Tab 4: 14 câu bẫy tiểu từ chỉ hướng '으로' vs '로'
PARTICLE_ITEMS = [
    ("1", "지금 사무실 ( ? ) 가야 돼요.", "로", "사무실 có 받침 ㄹ -> dùng 로 thành 사무실로."),
    ("2", "사거리에서 오른쪽 ( ? ) 가세요.", "으로", "오른쪽 có 받침 ㄱ -> dùng 으로 thành 오른쪽으로."),
    ("3", "닛차난 씨는 어느 쪽 ( ? ) 갔어요?", "으로", "쪽 có 받침 ㄱ -> dùng 으로 thành 어느 쪽으로."),
    ("4", "마두 씨는 5층 ( ? ) 갔어요.", "으로", "5층 có 받침 ㅇ -> dùng 으로 thành 5층으로."),
    ("5", "칼로 씨는 아래 ( ? ) 갔어요.", "로", "아래 không có 받침 -> dùng 로 thành 아래로."),
    ("6", "기숙사 안 ( ? ) 들어가세요.", "으로", "안 có 받침 ㄴ -> dùng 으로 thành 안으로."),
    ("7", "이 기차는 서울 ( ? ) 가요.", "로", "서울 có 받침 ㄹ -> dùng 로 thành 서울로."),
    ("8", "프엉 씨 방은 왼쪽 ( ? ) 가야 돼요.", "으로", "왼쪽 có 받침 ㄱ -> dùng 으로 thành 왼쪽으로."),
    ("9", "휴게실 밖 ( ? ) 나가세요.", "으로", "밖 có 받침 ㄲ -> dùng 으로 thành 밖으로."),
    ("10", "병원 옆 ( ? ) 가세요.", "으로", "옆 có 받침 ㅍ -> dùng 으로 thành 옆으로."),
    ("11", "학생들은 교실 ( ? ) 올라갔어요.", "로", "교실 có 받침 ㄹ -> dùng 로 thành 교실로."),
    ("12", "지하 주차장 ( ? ) 내려가세요.", "으로", "주차장 có 받침 ㅇ -> dùng 으로 thành 주차장으로."),
    ("13", "위 ( ? ) 올라오세요.", "로", "위 không có 받침 -> dùng 로 thành 위로."),
    ("14", "엘리베이터가 지하 ( ? ) 내려가요.", "로", "지하 không có 받침 -> dùng 로 thành 지하로."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "② Người nói S ở dưới cầu thang, có người đi xuống về phía S", "내려와요 (내려오다) nghĩa là đi xuống về phía người nói S -> ② đúng."),
    ("2", "② Mũi tên đi sang trái (←)", "왼쪽으로 가요 nghĩa là đi về phía bên trái -> ② mũi tên sang trái (←) đúng."),
    ("3", "① 위치", "아래 (ở dưới) là từ chỉ vị trí -> ① 위치. ② 국적 (quốc tịch), ③ 취미 (sở thích), ④ 가족 (gia đình)."),
    ("4", "② 이 층으로 올라가세요.", "② đúng ngữ pháp. ① phải là 이름을; ③ phải là 손을; ④ phải là 안으로."),
    ("5", "④ 한국의 도로명 주소에는 건물의 번호가 가장 나중에 나옵니다.", "Đoạn văn nêu thứ tự '도시명, 구, 도로명, 건물 번호' nên số tòa nhà xuất hiện sau cùng -> ④ đúng."),
    ("6", "① 가세요", "가다 không có 받침 nên gắn -세요 thành ① 가세요 (hãy đi)."),
    ("7", "① 문이 안 열려요. 문을 미세요.", "① đúng vì 밀다 kết thúc bằng ㄹ -> lược bỏ ㄹ rồi gắn -세요 thành 미세요."),
    ("8", "① 건너편", "Phải băng qua vạch kẻ đường (횡단보도를 건너가세요) nghĩa là ngân hàng ở phía đối diện siêu thị -> ① 건너편."),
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
        spoken = kr_back.replace(" / ", ", ")
        tasks.append((spoken, voice, AUDIO_DIR / f"{code}.mp3"))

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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 1 (BẢN MỚI) - BÀI 14: 길 찾기 (TÌM ĐƯỜNG)", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 14", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE VỊ TRÍ, PHƯƠNG HƯỚNG & DI CHUYỂN (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 62, 116])

    # Phần 2
    section_title(f"PHẦN 2: TỪ VỰNG VỊ TRÍ, DI CHUYỂN & EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 50, 78, 50])

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '(으)로' & '-(으)세요' ({len(GRAMMAR_ITEMS)} THẺ)")
    rows_p3 = [
        (str(i), prompt, kr_back, note)
        for i, (_code, prompt, kr_back, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn", "Giải thích"], rows_p3, [12, 56, 62, 60])

    # Phần 4
    section_title("PHẦN 4: BẪY TIỂU TỪ CHỈ HƯỚNG '으로' vs '로' (14 CÂU)")
    rows_p4 = [(num, q, ans, exp) for num, q, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 64, 24, 90])

    # Phần 5
    section_title("PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích chi tiết"], rows_p5, [12, 74, 104])

    out_pdf = PDF_DIR / "Dap_an_Bai_14_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
