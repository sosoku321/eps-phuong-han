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

# Tab 1: 12 câu luyện nghe nhà ở & môi trường sống
LISTENING_ITEMS = [
    ("q01", "월세", "tiền thuê nhà hàng tháng", "월세 nghĩa là tiền thuê nhà trả hàng tháng, khác với 보증금 (tiền đặt cọc)."),
    ("q02", "보증금", "tiền đặt cọc", "보증금 nghĩa là tiền đặt cọc lớn khi thuê nhà."),
    ("q03", "계약금", "tiền đặt cọc giữ chỗ", "계약금 nghĩa là tiền đặt cọc giữ chỗ khi ký hợp đồng."),
    ("q04", "오피스텔", "căn hộ kết hợp văn phòng", "오피스텔 là căn hộ kết hợp văn phòng."),
    ("q05", "고시원", "phòng trọ siêu nhỏ", "고시원 là phòng trọ siêu nhỏ thường dành cho sinh viên hoặc người đi làm."),
    ("q06", "넓다", "rộng rãi", "넓다 nghĩa là rộng rãi, trái nghĩa với 좁다 (chật hẹp)."),
    ("q07", "좁다", "chật hẹp", "좁다 nghĩa là chật hẹp, mở đầu bằng phụ âm ㅈ."),
    ("q08", "조용하다", "yên tĩnh", "조용하다 nghĩa là yên tĩnh, trái nghĩa với 시끄럽다 (ồn ào)."),
    ("q09", "시끄럽다", "ồn ào", "시끄럽다 nghĩa là ồn ào."),
    ("q10", "깨끗하다", "sạch sẽ", "깨끗하다 nghĩa là sạch sẽ, trái nghĩa với 더럽다 (bẩn thỉu)."),
    ("q11", "편리하다", "tiện lợi", "편리하다 nghĩa là tiện lợi, trái nghĩa với 불편하다 (bất tiện)."),
    ("q12", "부족하다", "thiếu thốn", "부족하다 nghĩa là thiếu thốn, trái nghĩa với 많다 (nhiều)."),
]

# Tab 2: 47 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ)
VOCAB_ITEMS = [
    # Loại hình nhà ở & Thuê nhà (19 thẻ)
    ("v01", "아파트", "chung cư cao tầng", "Loại hình nhà ở & Thuê nhà"),
    ("v02", "빌라", "chung cư nhỏ / nhà nhiều hộ", "Loại hình nhà ở & Thuê nhà"),
    ("v03", "주택", "nhà riêng / nhà biệt lập", "Loại hình nhà ở & Thuê nhà"),
    ("v04", "오피스텔", "căn hộ kết hợp văn phòng", "Loại hình nhà ở & Thuê nhà"),
    ("v05", "기숙사", "ký túc xá", "Loại hình nhà ở & Thuê nhà"),
    ("v06", "원룸", "phòng trọ khép kín (studio)", "Loại hình nhà ở & Thuê nhà"),
    ("v07", "고시원", "phòng trọ nhỏ", "Loại hình nhà ở & Thuê nhà"),
    ("v08", "부동산에 가다", "đến văn phòng môi giới nhà đất", "Loại hình nhà ở & Thuê nhà"),
    ("v09", "집을 알아보다", "tìm hiểu thông tin nhà", "Loại hình nhà ở & Thuê nhà"),
    ("v10", "집을 보다", "đi xem nhà trực tiếp", "Loại hình nhà ở & Thuê nhà"),
    ("v11", "계약하다", "ký hợp đồng thuê nhà", "Loại hình nhà ở & Thuê nhà"),
    ("v12", "계약금을 내다", "nộp tiền đặt cọc giữ chỗ", "Loại hình nhà ở & Thuê nhà"),
    ("v13", "이사하다", "chuyển nhà", "Loại hình nhà ở & Thuê nhà"),
    ("v14", "월세", "tiền thuê nhà hàng tháng", "Loại hình nhà ở & Thuê nhà"),
    ("v15", "보증금", "tiền đặt cọc", "Loại hình nhà ở & Thuê nhà"),
    ("v16", "구하다", "tìm kiếm", "Loại hình nhà ở & Thuê nhà"),
    ("v17", "계약금", "tiền đặt cọc giữ chỗ", "Loại hình nhà ở & Thuê nhà"),
    ("v18", "부탁", "sự nhờ vả", "Loại hình nhà ở & Thuê nhà"),
    ("v19", "끝나다", "kết thúc, hết hạn", "Loại hình nhà ở & Thuê nhà"),
    # Môi trường sống (16 thẻ)
    ("v20", "넓다", "rộng rãi", "Môi trường sống"),
    ("v21", "좁다", "chật hẹp", "Môi trường sống"),
    ("v22", "깨끗하다", "sạch sẽ", "Môi trường sống"),
    ("v23", "더럽다", "bẩn thỉu", "Môi trường sống"),
    ("v24", "조용하다", "yên tĩnh", "Môi trường sống"),
    ("v25", "시끄럽다", "ồn ào", "Môi trường sống"),
    ("v26", "편리하다", "tiện lợi", "Môi trường sống"),
    ("v27", "불편하다", "bất tiện", "Môi trường sống"),
    ("v28", "좋다", "tốt, đẹp", "Môi trường sống"),
    ("v29", "나쁘다", "xấu, tệ", "Môi trường sống"),
    ("v30", "많다", "nhiều", "Môi trường sống"),
    ("v31", "부족하다", "thiếu thốn", "Môi trường sống"),
    ("v32", "교통", "giao thông", "Môi trường sống"),
    ("v33", "편하다", "thoải mái, tiện lợi", "Môi trường sống"),
    ("v34", "집", "nhà", "Môi trường sống"),
    ("v35", "방", "phòng", "Môi trường sống"),
    # Từ vựng EPS bổ sung (12 thẻ)
    ("v36", "주거 형태", "loại hình nhà ở", "Từ vựng EPS bổ sung"),
    ("v37", "보안 시스템", "hệ thống an ninh / bảo mật", "Từ vựng EPS bổ sung"),
    ("v38", "편의 시설", "tiện ích xung quanh", "Từ vựng EPS bổ sung"),
    ("v39", "1인 가구", "hộ gia đình 1 người", "Từ vựng EPS bổ sung"),
    ("v40", "단독 주택", "nhà ở riêng lẻ / nhà biệt lập", "Từ vựng EPS bổ sung"),
    ("v41", "전원주택", "nhà vườn / nhà ngoại ô", "Từ vựng EPS bổ sung"),
    ("v42", "다세대주택", "nhà tập thể nhiều hộ", "Từ vựng EPS bổ sung"),
    ("v43", "가전제품", "thiết bị điện gia dụng", "Từ vựng EPS bổ sung"),
    ("v44", "구비되어 있다", "được trang bị sẵn", "Từ vựng EPS bổ sung"),
    ("v45", "전망", "tầm nhìn, cảnh quan", "Từ vựng EPS bổ sung"),
    ("v46", "지상 주차장", "bãi đỗ xe mặt đất", "Từ vựng EPS bổ sung"),
    ("v47", "공사하다", "thi công, sửa chữa công trình", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-고 싶다' & '-지만'
GRAMMAR_ITEMS = [
    ("g01", "Tôi muốn sống ở phòng trọ khép kín. (살다)", "원룸에서 살고 싶어요.", "Chủ ngữ ngôi 1 -> dùng -고 싶어요."),
    ("g02", "Cuối tuần tôi muốn nghỉ ngơi ở nhà. (쉬다)", "주말에 집에서 쉬고 싶어요.", "Chủ ngữ ngôi 1 -> dùng -고 싶어요."),
    ("g03", "Tôi muốn tìm căn nhà có tiền cọc rẻ. (구하다)", "보증금이 싼 집을 구하고 싶어요.", "Chủ ngữ ngôi 1 -> dùng -고 싶어요."),
    ("g04", "Bạn muốn sống ở đâu? (살다)", "어디에서 살고 싶어요?", "Câu hỏi ngôi 2 -> dùng -고 싶어요."),
    ("g05", "Vợ tôi muốn sống ở quê hương. (살다)", "아내는 고향에서 살고 싶어 해요.", "Chủ ngữ ngôi 3 -> dùng -고 싶어 해요."),
    ("g06", "Jaya muốn chuyển nhà vì tiền thuê đắt. (이사하다)", "자야 씨는 월세가 비싸서 이사하고 싶어 해요.", "Chủ ngữ ngôi 3 -> dùng -고 싶어 해요."),
    ("g07", "Em trai tôi muốn đi xem nhà vào buổi tối. (집을 보다)", "동생은 저녁에 집을 보고 싶어 해요.", "Chủ ngữ ngôi 3 -> dùng -고 싶어 해요."),
    ("g08", "Phòng hơi chật nhưng sạch sẽ. (좁다)", "방이 좁지만 깨끗해요.", "Nối hai vế đối lập bằng -지만."),
    ("g09", "Nhà tôi tiền thuê đắt nhưng tầm nhìn đẹp. (비싸다)", "우리 집은 월세가 비싸지만 전망이 좋아요.", "Gắn -지만 trực tiếp sau gốc tính từ."),
    ("g10", "Giao thông bất tiện nhưng tầm nhìn đẹp. (불편하다)", "교통이 불편하지만 전망이 좋아요.", "Gắn -지만 trực tiếp sau gốc tính từ."),
    ("g11", "Phòng ký túc xá yên tĩnh nhưng văn phòng ồn ào. (조용하다)", "기숙사 방은 조용하지만 사무실은 시끄러워요.", "Nối hai vế đối lập bằng -지만."),
    ("g12", "Từ ký túc xá ra cửa hàng tiện lợi gần nhưng chợ thì xa. (가깝다)", "기숙사에서 편의점은 가깝지만 시장은 멀어요.", "Gắn -지만 trực tiếp sau gốc tính từ."),
    ("g13", "Hôm qua bận nhưng hôm nay rảnh. (바쁘다)", "어제는 바빴지만 오늘은 한가해요.", "Chia quá khứ trực tiếp trước -지만."),
    ("g14", "Dù là Chủ nhật nhưng tôi phải đi làm. (일요일이다)", "일요일이지만 출근해야 돼요.", "Danh từ + 이지만."),
    ("g15", "Ga tàu điện ngầm xa nhưng trạm xe buýt gần. (멀다)", "지하철역은 멀지만 버스 정류장은 가까워요.", "Gắn -지만 trực tiếp sau gốc tính từ."),
]

# Tab 4: 14 câu bẫy chủ ngữ '-고 싶다' vs '-고 싶어 하다'
PARTICLE_ITEMS = [
    ("1", "저는 원룸에서 살( ? ).", "-고 싶다", "Chủ ngữ ngôi 1 저는 -> dùng -고 싶다 (저는 원룸에서 살고 싶어요)."),
    ("2", "아내는 고향에서 살( ? ).", "-고 싶어 하다", "Chủ ngữ ngôi 3 아내는 -> dùng -고 싶어 하다 (아내는 고향에서 살고 싶어 해요)."),
    ("3", "주말에 집에서 쉬( ? ).", "-고 싶다", "Ngôi 1 tự nói về mong muốn của mình -> dùng -고 싶다 (주말에 집에서 쉬고 싶어요)."),
    ("4", "프엉 씨는 어디에서 살( ? )?", "-고 싶다", "Câu hỏi trực tiếp ngôi 2 -> dùng -고 싶다 (프엉 씨는 어디에서 살고 싶어요?)."),
    ("5", "자야 씨는 월세가 비싸서 이사하( ? ).", "-고 싶어 하다", "Chủ ngữ ngôi 3 자야 씨는 -> dùng -고 싶어 하다 (자야 씨는 월세가 비싸서 이사하고 싶어 해요)."),
    ("6", "동생은 아파트에서 살( ? ).", "-고 싶어 하다", "Chủ ngữ ngôi 3 동생은 -> dùng -고 싶어 하다 (동생은 아파트에서 살고 싶어 해요)."),
    ("7", "보증금이 싼 집을 구하( ? ).", "-고 싶다", "Ngôi 1 nói về mong muốn của mình -> dùng -고 싶다 (보증금이 싼 집을 구하고 싶어요)."),
    ("8", "친구는 한국 회사에서 일하( ? ).", "-고 싶어 하다", "Chủ ngữ ngôi 3 친구는 -> dùng -고 싶어 하다 (친구는 한국 회사에서 일하고 싶어 해요)."),
    ("9", "저녁에 부동산에 가서 집을 보( ? ).", "-고 싶다", "Ngôi 1 nói về mong muốn của mình -> dùng -고 싶다 (저녁에 부동산에 가서 집을 보고 싶어요)."),
    ("10", "칼로 씨는 조용한 주택을 알아보( ? ).", "-고 싶어 하다", "Chủ ngữ ngôi 3 칼로 씨는 -> dùng -고 싶어 하다 (칼로 씨는 조용한 주택을 알아보고 싶어 해요)."),
    ("11", "다음 주에 새 집으로 이사하( ? ).", "-고 싶다", "Ngôi 1 nói về mong muốn của mình -> dùng -고 싶다 (다음 주에 새 집으로 이사하고 싶어요)."),
    ("12", "마두 씨는 전망이 좋은 오피스텔을 구하( ? ).", "-고 싶어 하다", "Chủ ngữ ngôi 3 마두 씨는 -> dùng -고 싶어 하다 (마두 씨는 전망이 좋은 오피스텔을 구하고 싶어 해요)."),
    ("13", "오늘 저녁에 무슨 음식을 먹( ? )?", "-고 싶다", "Câu hỏi trực tiếp ngôi 2 -> dùng -고 싶다 (오늘 저녁에 무슨 음식을 먹고 싶어요?)."),
    ("14", "유수프 씨는 주말에 푹 쉬( ? ).", "-고 싶어 하다", "Chủ ngữ ngôi 3 유수프 씨는 -> dùng -고 싶어 하다 (유수프 씨는 주말에 푹 쉬고 싶어 해요)."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "③ 시끄럽다", "조용하다 (yên tĩnh) trái nghĩa với ③ 시끄럽다 (ồn ào)."),
    ("2", "② 좁다", "넓다 (rộng rãi) trái nghĩa với ② 좁다 (chật hẹp)."),
    ("3", "④ 알아봐야 합니다", "Tháng sau hết hạn hợp đồng phòng trọ nên phải đến văn phòng môi giới tìm hiểu nhà -> ④ 알아봐야 합니다."),
    ("4", "② 편리합니다", "Gần ga tàu điện ngầm và có nhiều tiện ích xung quanh nên rất tiện lợi -> ② 편리합니다."),
    ("5", "② 한국에는 아파트에 사는 사람이 많습니다.", "Câu đầu tiên nêu rõ '한국에서는 많은 사람들이 아파트에 살고 있습니다' -> ② đúng (có nhiều người sống ở chung cư)."),
    ("6", "① 월세가 싸요", "Liên từ -지만 nối hai ý trái ngược: phòng hơi chật (tiêu cực) nhưng tiền thuê rẻ (tích cực) -> ① 월세가 싸요."),
    ("7", "① 아내는 조용한 주택에서 살고 싶어 해요.", "① đúng vì chủ ngữ ngôi 3 아내는 dùng -고 싶어 해요. ② sai (-고 싶어요 chỉ dùng ngôi 1, 2); ③ sai thì; ④ sai logic."),
    ("8", "① 월세", "Tiền thuê nhà phải trả hàng tháng (한 달에 내는) là ① 월세."),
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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 1 (BẢN MỚI) - BÀI 16: 집 구하기 (TÌM NHÀ)", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 16", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE NHÀ Ở & MÔI TRƯỜNG SỐNG (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 62, 116])

    # Phần 2
    section_title(f"PHẦN 2: TỪ VỰNG NHÀ Ở, MÔI TRƯỜNG SỐNG & EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 46, 78, 54])

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-고 싶다' & '-지만' ({len(GRAMMAR_ITEMS)} THẺ)")
    rows_p3 = [
        (str(i), prompt, kr_back, note)
        for i, (_code, prompt, kr_back, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn", "Giải thích"], rows_p3, [12, 56, 62, 60])

    # Phần 4
    section_title("PHẦN 4: BẪY CHỦ NGỮ '-고 싶다' vs '-고 싶어 하다' (14 CÂU)")
    rows_p4 = [(num, q, ans, exp) for num, q, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 68, 30, 80])

    # Phần 5
    section_title("PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích chi tiết"], rows_p5, [12, 74, 104])

    out_pdf = PDF_DIR / "Dap_an_Bai_16_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
