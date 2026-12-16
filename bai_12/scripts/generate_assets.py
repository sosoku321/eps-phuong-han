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

# Tab 1: 12 câu luyện nghe phương tiện & di chuyển
LISTENING_ITEMS = [
    ("q01", "마을버스", "xe buýt nội khu / xóm", "마을버스 là xe buýt nội khu / xóm, mở đầu bằng 마을."),
    ("q02", "시내버스", "xe buýt nội thành", "시내버스 là xe buýt chạy trong nội thành (시내 = nội thành)."),
    ("q03", "고속 열차", "tàu hỏa cao tốc", "고속 열차 là tàu hỏa cao tốc (như KTX, SRT), khác với 일반 열차 (tàu thường)."),
    ("q04", "지하철역", "ga tàu điện ngầm", "지하철역 là ga tàu điện ngầm, kết thúc bằng 역 (nhà ga)."),
    ("q05", "버스 정류장", "trạm dừng xe buýt", "버스 정류장 là trạm dừng xe buýt, khác với 버스 터미널 (bến xe khách liên tỉnh)."),
    ("q06", "갈아타다", "đổi tuyến, chuyển xe", "갈아타다 nghĩa là đổi tuyến, chuyển xe (tương đương 환승하다)."),
    ("q07", "내리다", "xuống xe", "내리다 nghĩa là xuống xe, trái nghĩa với 타다 (lên xe)."),
    ("q08", "걸어가다", "đi bộ (hướng đi)", "걸어가다 nghĩa là đi bộ (hướng đi xa người nói)."),
    ("q09", "출근 시간", "giờ đi làm", "출근 시간 là giờ đi làm buổi sáng, khác với 퇴근 시간 (giờ tan tầm)."),
    ("q10", "퇴근 시간", "giờ tan tầm", "퇴근 시간 là giờ tan làm buổi chiều tối."),
    ("q11", "차가 막히다", "kẹt xe, tắc đường", "차가 막히다 nghĩa là kẹt xe, tắc đường."),
    ("q12", "열차 승차권", "vé tàu hỏa", "열차 승차권 nghĩa là vé tàu hỏa."),
]

# Tab 2: 36 thẻ từ vựng đơn lẻ
VOCAB_ITEMS = [
    ("v01", "마을버스", "xe buýt nội khu / xóm", "Phương tiện & Bến bãi"),
    ("v02", "시내버스", "xe buýt nội thành", "Phương tiện & Bến bãi"),
    ("v03", "시외버스", "xe buýt liên tỉnh", "Phương tiện & Bến bãi"),
    ("v04", "고속버스", "xe buýt cao tốc", "Phương tiện & Bến bãi"),
    ("v05", "기차", "tàu hỏa (thường)", "Phương tiện & Bến bãi"),
    ("v06", "지하철", "tàu điện ngầm", "Phương tiện & Bến bãi"),
    ("v07", "비행기", "máy bay", "Phương tiện & Bến bãi"),
    ("v08", "배", "tàu thủy, thuyền", "Phương tiện & Bến bãi"),
    ("v09", "자전거", "xe đạp", "Phương tiện & Bến bãi"),
    ("v10", "오토바이", "xe máy", "Phương tiện & Bến bãi"),
    ("v11", "버스 정류장", "trạm xe buýt", "Phương tiện & Bến bãi"),
    ("v12", "버스 터미널", "bến xe khách", "Phương tiện & Bến bãi"),
    ("v13", "타고 가다", "đi bằng (xe...)", "Di chuyển & Giờ cao điểm"),
    ("v14", "타고 오다", "đến bằng (xe...)", "Di chuyển & Giờ cao điểm"),
    ("v15", "걸어가다", "đi bộ (đi)", "Di chuyển & Giờ cao điểm"),
    ("v16", "걸어오다", "đi bộ (đến)", "Di chuyển & Giờ cao điểm"),
    ("v17", "내리다", "xuống xe", "Di chuyển & Giờ cao điểm"),
    ("v18", "갈아타다", "đổi tuyến, chuyển xe", "Di chuyển & Giờ cao điểm"),
    ("v19", "환승하다", "chuyển tuyến (từ Hán Hàn)", "Di chuyển & Giờ cao điểm"),
    ("v20", "지나다", "đi qua, trôi qua", "Di chuyển & Giờ cao điểm"),
    ("v21", "출근 시간", "giờ đi làm", "Di chuyển & Giờ cao điểm"),
    ("v22", "퇴근 시간", "giờ tan tầm", "Di chuyển & Giờ cao điểm"),
    ("v23", "차가 막히다", "kẹt xe, tắc đường", "Di chuyển & Giờ cao điểm"),
    ("v24", "걸리다", "mất (thời gian)", "Di chuyển & Giờ cao điểm"),
    ("v25", "열차 승차권", "vé tàu hỏa", "Từ vựng EPS bổ sung"),
    ("v26", "승차 요금", "giá vé, cước phí lên tàu xe", "Từ vựng EPS bổ sung"),
    ("v27", "예매하다", "đặt vé trước", "Từ vựng EPS bổ sung"),
    ("v28", "노선", "tuyến đường xe chạy", "Từ vựng EPS bổ sung"),
    ("v29", "호선", "tuyến tàu điện ngầm số...", "Từ vựng EPS bổ sung"),
    ("v30", "심야 시간", "giờ đêm khuya", "Từ vựng EPS bổ sung"),
    ("v31", "고속 열차", "tàu cao tốc", "Từ vựng EPS bổ sung"),
    ("v32", "일반 열차", "tàu thường", "Từ vựng EPS bổ sung"),
    ("v33", "출발하다", "xuất phát, khởi hành", "Từ vựng EPS bổ sung"),
    ("v34", "도착하다", "đến nơi", "Từ vựng EPS bổ sung"),
    ("v35", "호차", "toa tàu", "Từ vựng EPS bổ sung"),
    ("v36", "좌석 번호", "số ghế ngồi", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '(으)로' & '-아서/어서'
GRAMMAR_ITEMS = [
    ("g01", "Tôi đi đến công ty bằng tàu điện ngầm. (지하철)", "회사에 지하철로 가요.", "지하철 có 받침 ㄹ nên dùng 로 -> 지하철로"),
    ("g02", "Tôi đi đến thị trấn bằng xe buýt. (버스)", "시내에 버스로 가요.", "버스 không có 받침 -> 버스로"),
    ("g03", "Tôi đã đến Hàn Quốc bằng máy bay. (비행기)", "한국에 비행기로 왔어요.", "비행기 không có 받침 -> 비행기로"),
    ("g04", "Tôi chở đồ bằng xe tải. (트럭)", "트럭으로 물건을 옮겨요.", "트럭 có 받침 ㄱ -> 트럭으로"),
    ("g05", "Từ Seoul đến Busan đi KTX mất 2 tiếng 40 phút.", "서울에서 부산까지 KTX로 2시간 40분 걸려요.", "Cấu trúc ~에서 ~까지 + Phương tiện(으)로"),
    ("g06", "Vì nhà gần nên tôi đã đi bộ đến. (가깝다)", "집이 가까워서 걸어왔어요.", "가깝다 chia bất quy tắc ㅂ thành 가까워서"),
    ("g07", "Vì nhà xa nên phải đi bằng xe. (멀다)", "집이 멀어서 차를 타고 가야 돼요.", "멀다 có nguyên âm ㅓ -> 멀어서"),
    ("g08", "Vì tắc đường nên tôi đã đến công ty muộn. (막히다)", "차가 막혀서 회사에 늦었어요.", "막히다: ㅣ + 어 gộp thành 막혀서"),
    ("g09", "Vì trời mưa nên tôi đã mua ô. (비가 오다)", "비가 와서 우산을 샀어요.", "오다: ㅗ + 아 gộp thành 와서"),
    ("g10", "Vì gặp bạn nên tôi rất vui. (만나다)", "친구를 만나서 즐거웠어요.", "만나다 trùng ㅏ rút gọn thành 만나서"),
    ("g11", "Vì hôm nay mệt nên tôi đã ngủ sớm. (피곤하다)", "오늘 피곤해서 일찍 잤어요.", "하다 đổi thành 해서 -> 피곤해서"),
    ("g12", "Vì thích cà phê nên tôi uống mỗi ngày. (좋아하다)", "커피를 좋아해서 매일 마셔요.", "하다 đổi thành 해서 -> 좋아해서"),
    ("g13", "Vì thời tiết tốt nên tôi đi xe đạp. (날씨가 좋다)", "날씨가 좋아서 자전거를 타고 가요.", "좋다 có nguyên âm ㅗ -> 좋아서"),
    ("g14", "Vì dưa hấu đắt quá nên tôi đã không mua. (비싸다)", "수박이 너무 비싸서 안 샀어요.", "비싸다 trùng ㅏ rút gọn thành 비싸서"),
    ("g15", "Xin lỗi vì tôi đã đến muộn. (늦다)", "늦어서 미안해요.", "늦다 có nguyên âm ㅡ -> 늦어서"),
]

# Tab 4: 14 câu bẫy tiểu từ phương tiện '으로' vs '로'
PARTICLE_ITEMS = [
    ("1", "회사에 지하철 ( ? ) 가요.", "로", "지하철 có 받침 ㄹ -> dùng 로 thành 지하철로."),
    ("2", "물건을 트럭 ( ? ) 옮겨요.", "으로", "트럭 có 받침 ㄱ -> dùng 으로 thành 트럭으로."),
    ("3", "공항까지 버스 ( ? ) 갔어요.", "로", "버스 không có 받침 -> dùng 로 thành 버스로."),
    ("4", "부산까지 기차 ( ? ) 얼마나 걸려요?", "로", "기차 không có 받침 -> dùng 로 thành 기차로."),
    ("5", "제주도에 비행기 ( ? ) 갔어요.", "로", "비행기 không có 받침 -> dùng 로 thành 비행기로."),
    ("6", "시장에 오토바이 ( ? ) 와요.", "로", "오토바이 không có 받침 -> dùng 로 thành 오토바이로."),
    ("7", "공원에 자전거 ( ? ) 가요.", "로", "자전거 không có 받침 -> dùng 로 thành 자전거로."),
    ("8", "한국에서 중국까지 배 ( ? ) 갔어요.", "로", "배 không có 받침 -> dùng 로 thành 배로."),
    ("9", "집에 택시 ( ? ) 돌아왔어요.", "로", "택시 không có 받침 -> dùng 로 thành 택시로."),
    ("10", "서울에서 대전까지 고속버스 ( ? ) 가요.", "로", "고속버스 không có 받침 -> dùng 로 thành 고속버스로."),
    ("11", "기숙사에서 회사까지 마을버스 ( ? ) 와요.", "로", "마을버스 không có 받침 -> dùng 로 thành 마을버스로."),
    ("12", "부산까지 KTX ( ? ) 2시간 반 걸려요.", "로", "KTX đọc là 케이티엑스, kết thúc bằng nguyên âm ㅡ -> dùng 로."),
    ("13", "한국 음식을 젓가락 ( ? ) 먹어요.", "으로", "젓가락 có 받침 ㄱ -> dùng 으로 thành 젓가락으로."),
    ("14", "이름을 볼펜 ( ? ) 쓰세요.", "으로", "볼펜 có 받침 ㄴ -> dùng 으로 thành 볼펜으로."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "③ Tranh xe buýt", "버스입니다 nghĩa là 'Đây là xe buýt', tương ứng với tranh ③. ① 자전거 (xe đạp), ② 배 (tàu thủy), ④ 비행기 (máy bay)."),
    ("2", "④ 눈이 많이 와서 차가 막혔어요.", "오다 + -아서 -> 와서 (④ đúng: Tuyết rơi nhiều nên bị tắc đường). ① sai (가까워서); ② sai (피곤해서); ③ sai (만나서)."),
    ("3", "② 가깝습니다", "Vì mỗi ngày đều đi bộ đi làm (걸어서 출근합니다) nên công ty rất gần nhà -> 가깝습니다 (② đúng)."),
    ("4", "② 화요일에 부산으로 가는 기차입니다.", "Vé ghi ngày 8/7/2025 (화 - thứ Ba), đi từ Seoul đến Busan -> ② đúng. ① sai vì 5호차 là toa số 5; ③ sai vì 14:30 là giờ đến; ④ sai vì giá vé 59,800 won."),
    ("5", "③ 모바일 앱을 이용해서 기차표를 살 수 있습니다.", "Đoạn văn nói có thể đặt mua vé tàu qua internet hoặc ứng dụng di động (③ đúng)."),
    ("6", "① 지하철로", "지하철 kết thúc bằng 받침 ㄹ nên gắn 로 -> 지하철로 (① đúng). Đi bộ dùng 걸어서."),
    ("7", "① 퇴근 시간이라서 차가 많이 막혔어요.", "① đúng ngữ pháp. ② sai (막혀서); ③ sai (가까워서); ④ sai (không chia thì quá khứ trước -아서/어서)."),
    ("8", "① 갈아탔습니다", "Đang đi xe buýt rồi giữa đường chuyển sang xe buýt khác dùng 갈아타다 -> 갈아탔습니다 (① đúng)."),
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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 1 (BẢN MỚI) - BÀI 12: 대중교통 (GIAO THÔNG CÔNG CỘNG)", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 12", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE PHƯƠNG TIỆN & DI CHUYỂN (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 62, 116])

    # Phần 2
    section_title(f"PHẦN 2: TỪ VỰNG PHƯƠNG TIỆN, DI CHUYỂN & EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 46, 82, 50])

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '(으)로' & '-아서/어서' ({len(GRAMMAR_ITEMS)} THẺ)")
    rows_p3 = [
        (str(i), prompt, kr_back, note)
        for i, (_code, prompt, kr_back, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn", "Giải thích"], rows_p3, [12, 56, 62, 60])

    # Phần 4
    section_title("PHẦN 4: BẪY TIỂU TỪ PHƯƠNG TIỆN '으로' vs '로' (14 CÂU)")
    rows_p4 = [(num, q, ans, exp) for num, q, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 70, 28, 80])

    # Phần 5
    section_title("PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích chi tiết"], rows_p5, [12, 74, 104])

    out_pdf = PDF_DIR / "Dap_an_Bai_12_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
