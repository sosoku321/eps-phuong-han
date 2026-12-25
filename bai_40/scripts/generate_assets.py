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

# Tab 1: 12 câu luyện nghe Pha trộn, Đo lường & Lỗi sản phẩm
LISTENING_ITEMS = [
    ("q01", "접시 저울", "cân đĩa", "접시 저울 là cân đĩa, khác với 전자 저울 (cân điện tử)."),
    ("q02", "전자 저울", "cân điện tử", "전자 저울 là cân điện tử cho kết quả đo trọng lượng chính xác."),
    ("q03", "줄자", "thước dây / thước cuộn", "줄자 là thước dây / thước cuộn dùng đo chiều dài."),
    ("q04", "버니어 캘리퍼스", "thước kẹp vernier", "버니어 캘리퍼스 là thước kẹp vernier dùng đo kích thước chính xác."),
    ("q05", "가로", "chiều ngang / rộng", "가로 là chiều ngang / rộng, trái nghĩa với 세로 (chiều dọc / dài)."),
    ("q06", "세로", "chiều dọc / dài", "세로 là chiều dọc / dài."),
    ("q07", "휘다", "bị cong, bị vênh", "휘다 là bị cong, bị vênh."),
    ("q08", "깨지다", "bị vỡ, bị nứt", "깨지다 là bị vỡ, bị nứt."),
    ("q09", "성형이 덜 되다", "đúc chưa hoàn chỉnh", "성형이 덜 되다 là đúc chưa hoàn chỉnh (thiếu nhựa/cao su)."),
    ("q10", "압력을 낮추다", "giảm áp suất", "압력을 낮추다 là giảm áp suất, trái nghĩa với 압력을 높이다 (tăng áp suất)."),
    ("q11", "온도를 높이다", "tăng nhiệt độ", "온도를 높이다 là tăng nhiệt độ, trái nghĩa với 온도를 낮추다 (giảm nhiệt độ)."),
    ("q12", "첨가제", "chất phụ gia", "첨가제 là chất phụ gia cho vào khi pha trộn cùng 원재료 (nguyên liệu thô)."),
]

# Tab 2: 50 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; không phiên âm ngoặc vuông)
VOCAB_ITEMS = [
    # Pha trộn & Đo lường (17 thẻ)
    ("v01", "혼합하다", "trộn, pha trộn", "Pha trộn & Đo lường"),
    ("v02", "원재료", "nguyên liệu thô", "Pha trộn & Đo lường"),
    ("v03", "첨가제", "chất phụ gia", "Pha trộn & Đo lường"),
    ("v04", "혼합기", "máy trộn", "Pha trộn & Đo lường"),
    ("v05", "비율", "tỷ lệ", "Pha trộn & Đo lường"),
    ("v06", "투입하다", "đưa vào, nạp vào", "Pha trộn & Đo lường"),
    ("v07", "측정하다", "đo đạc, đo lường", "Pha trộn & Đo lường"),
    ("v08", "접시 저울", "cân đĩa", "Pha trộn & Đo lường"),
    ("v09", "전자 저울", "cân điện tử", "Pha trộn & Đo lường"),
    ("v10", "무게를 재다", "cân trọng lượng", "Pha trộn & Đo lường"),
    ("v11", "중량을 측정하다", "đo khối lượng", "Pha trộn & Đo lường"),
    ("v12", "가로", "chiều ngang / rộng", "Pha trộn & Đo lường"),
    ("v13", "세로", "chiều dọc / dài", "Pha trộn & Đo lường"),
    ("v14", "자", "thước thẳng", "Pha trộn & Đo lường"),
    ("v15", "줄자", "thước dây / thước cuộn", "Pha trộn & Đo lường"),
    ("v16", "버니어 캘리퍼스", "thước kẹp vernier", "Pha trộn & Đo lường"),
    ("v17", "길이를 측정하다", "đo chiều dài", "Pha trộn & Đo lường"),
    # Lỗi sản phẩm & Xử lý (21 thẻ)
    ("v18", "검사하다", "kiểm tra", "Lỗi sản phẩm & Xử lý"),
    ("v19", "불량품", "sản phẩm lỗi", "Lỗi sản phẩm & Xử lý"),
    ("v20", "불량품이 나오다", "xuất hiện sản phẩm lỗi", "Lỗi sản phẩm & Xử lý"),
    ("v21", "휘다", "bị cong, bị vênh", "Lỗi sản phẩm & Xử lý"),
    ("v22", "성형이 덜 되다", "đúc chưa hoàn chỉnh", "Lỗi sản phẩm & Xử lý"),
    ("v23", "깨지다", "bị vỡ, bị nứt", "Lỗi sản phẩm & Xử lý"),
    ("v24", "검은 점이 생기다", "xuất hiện đốm đen", "Lỗi sản phẩm & Xử lý"),
    ("v25", "검은 줄이 생기다", "xuất hiện vệt đen", "Lỗi sản phẩm & Xử lý"),
    ("v26", "작동을 중지하다", "dừng hoạt động", "Lỗi sản phẩm & Xử lý"),
    ("v27", "살펴보다", "xem xét, kiểm tra kỹ", "Lỗi sản phẩm & Xử lý"),
    ("v28", "압력", "áp suất", "Lỗi sản phẩm & Xử lý"),
    ("v29", "압력을 낮추다", "giảm áp suất", "Lỗi sản phẩm & Xử lý"),
    ("v30", "압력을 높이다", "tăng áp suất", "Lỗi sản phẩm & Xử lý"),
    ("v31", "온도를 조절하다", "điều chỉnh nhiệt độ", "Lỗi sản phẩm & Xử lý"),
    ("v32", "온도를 낮추다", "giảm nhiệt độ", "Lỗi sản phẩm & Xử lý"),
    ("v33", "온도를 높이다", "tăng nhiệt độ", "Lỗi sản phẩm & Xử lý"),
    ("v34", "제품", "sản phẩm", "Lỗi sản phẩm & Xử lý"),
    ("v35", "이상이 있다", "có vấn đề / bất thường", "Lỗi sản phẩm & Xử lý"),
    ("v36", "표면", "bề mặt", "Lỗi sản phẩm & Xử lý"),
    ("v37", "원인", "nguyên nhân", "Lỗi sản phẩm & Xử lý"),
    ("v38", "조치를 취하다", "thực hiện biện pháp xử lý", "Lỗi sản phẩm & Xử lý"),
    # Từ vựng EPS bổ sung (12 thẻ)
    ("v39", "섞다", "trộn, pha trộn", "Từ vựng EPS bổ sung"),
    ("v40", "소모품", "vật tư tiêu hao", "Từ vựng EPS bổ sung"),
    ("v41", "신제품", "sản phẩm mới", "Từ vựng EPS bổ sung"),
    ("v42", "생산품", "sản phẩm sản xuất", "Từ vựng EPS bổ sung"),
    ("v43", "화석 연료", "nhiên liệu hóa thạch", "Từ vựng EPS bổ sung"),
    ("v44", "환경 파괴", "tàn phá môi trường", "Từ vựng EPS bổ sung"),
    ("v45", "기후 변화", "biến đổi khí hậu", "Từ vựng EPS bổ sung"),
    ("v46", "태양광 에너지", "năng lượng mặt trời", "Từ vựng EPS bổ sung"),
    ("v47", "풍력 에너지", "năng lượng gió", "Từ vựng EPS bổ sung"),
    ("v48", "수력 에너지", "năng lượng thủy điện", "Từ vựng EPS bổ sung"),
    ("v49", "온실가스", "khí nhà kính", "Từ vựng EPS bổ sung"),
    ("v50", "탄소 배출", "phát thải carbon", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-는 대신에' & '-나/(으)ㄴ가 보다'
GRAMMAR_ITEMS = [
    ("g01", "Thay vì gõ bằng búa thì hãy thử vặn bằng tuốc nơ vít. (두드리다)", "망치로 두드리는 대신에 드라이버로 조여 보세요.", "Động từ + -는 대신에"),
    ("g02", "Thay vì đo bằng thước thẳng hãy đo bằng thước kẹp vernier. (재다)", "자로 재는 대신에 버니어 캘리퍼스로 측정하세요.", "Động từ + -는 대신에"),
    ("g03", "Thay vì chuyển bằng xe đẩy tay thì hãy vận chuyển bằng xe nâng. (옮기다)", "핸드 카트로 옮기는 대신에 지게차로 운반하세요.", "Động từ + -는 대신에"),
    ("g04", "Thay vì đóng bằng búa thì phải vặn bằng tuốc nơ vít. (박다)", "망치로 박는 대신에 드라이버로 조여야 돼요.", "Động từ + -는 대신에"),
    ("g05", "Thay vì cân đĩa hãy cân trọng lượng bằng cân điện tử. (접시 저울)", "접시 저울 대신에 전자 저울로 중량을 재세요.", "Danh từ + 대신에"),
    ("g06", "Thay vì kéo cắt hãy thử dùng máy cắt điện. (절단 가위)", "절단 가위 대신에 전기 절단기를 사용해 보세요.", "Danh từ + 대신에"),
    ("g07", "Thay vì đi về quê vào kỳ nghỉ tôi định đi du lịch cùng đồng nghiệp. (가다)", "휴가 때 고향에 가는 대신에 동료들과 여행을 가려고 합니다.", "Động từ + -는 대신에"),
    ("g08", "9 giờ tối rồi mà mọi người vẫn làm việc thì phải. (일하다)", "밤 9시인데 아직도 사람들이 일하나 봐요.", "Động từ → -나 봐요"),
    ("g09", "Hình như nhiệt độ cao quá. Phải hạ nhiệt độ xuống thôi. (높다)", "온도가 높은가 봐요. 온도를 낮춰야겠어요.", "Tính từ có 받침 → -은가 봐요"),
    ("g10", "Hình như áp suất thấp quá. Phải tăng áp suất lên thôi. (낮다)", "압력이 낮은가 봐요. 압력을 높여야겠어요.", "Tính từ có 받침 → -은가 봐요"),
    ("g11", "Hình như máy có vấn đề. Phải dừng hoạt động thôi. (있다)", "기계에 이상이 있나 봐요. 작동을 중지해야겠어요.", "있다 luôn cộng -나 봐요"),
    ("g12", "Hôm nay cũng tăng ca à? Chắc là nhiều việc lắm. (많다)", "오늘도 야근을 해요? 일이 많은가 봐요.", "Tính từ có 받침 → -은가 봐요"),
    ("g13", "Carlo hôm nay cũng không đi làm. Chắc là ốm nặng rồi. (아프다)", "칼로 씨가 오늘도 출근을 안 했어요. 많이 아픈가 봐요.", "Tính từ không 받침 → -ㄴ가 봐요"),
    ("g14", "Mọi người vẫn chưa tan làm. Hình như hôm nay tăng ca. (야근을 하다)", "사람들이 아직 퇴근을 안 했네요. 오늘 야근을 하나 봐요.", "Động từ → -나 봐요"),
    ("g15", "Bàn làm việc sạch sẽ ghê. Hình như Amina đã dọn dẹp rồi. (정리했다)", "작업대가 깨끗하네요. 아미나 씨가 정리했나 봐요.", "Quá khứ → -았/었나 봐요"),
]

# Tab 4: 14 câu bẫy chia đuôi '-나 / -은가 / -ㄴ가 보다'
PARTICLE_ITEMS = [
    ("1", "밤 9시인데 아직도 사람들이 일하( ? ) 봐요. (일하다)", "-나", "일하다 là động từ → 일하나 봐요."),
    ("2", "온도가 너무 높( ? ) 봐요. (높다)", "-은가", "높다 là tính từ có 받침 ㅍ → 높은가 봐요."),
    ("3", "압력이 낮( ? ) 봐요. 압력을 높여야겠어요. (낮다)", "-은가", "낮다 là tính từ có 받침 ㅈ → 낮은가 봐요."),
    ("4", "기계에 이상이 있( ? ) 봐요. (있다)", "-나", "있다 luôn cộng -나 → 있나 봐요."),
    ("5", "요즘 일이 많( ? ) 봐요. (많다)", "-은가", "많다 là tính từ có 받침 ㄶ → 많은가 봐요."),
    ("6", "칼로 씨가 많이 아프( ? ) 봐요. (아프다)", "-ㄴ가", "아프다 là tính từ không 받침 → 아픈가 봐요."),
    ("7", "디안 씨 기분이 안 좋( ? ) 봐요. (좋다)", "-은가", "좋다 là tính từ có 받침 ㅎ → 좋은가 봐요."),
    ("8", "반장님이 요즘 많이 바쁘( ? ) 봐요. (바쁘다)", "-ㄴ가", "바쁘다 là tính từ không 받침 → 바쁜가 봐요."),
    ("9", "오늘 작업이 힘들( ? ) 봐요. (힘들다)", "-ㄴ가", "힘들다 là tính từ có 받침 ㄹ → 힘든가 봐요."),
    ("10", "사람들이 지금 점심을 먹( ? ) 봐요. (먹다)", "-나", "먹다 là động từ → 먹나 봐요."),
    ("11", "창고에 완충재가 없( ? ) 봐요. (없다)", "-나", "없다 luôn cộng -나 → 없나 봐요."),
    ("12", "아미나 씨가 작업대를 정리했( ? ) 봐요. (정리했다)", "-나", "Thì quá khứ -았/었- → -나 봐요."),
    ("13", "작업장이 넓어서 쓰기 편하( ? ) 봐요. (편하다)", "-ㄴ가", "편하다 là tính từ không 받침 → 편한가 봐요."),
    ("14", "페인트 작업을 해서 냄새가 심하( ? ) 봐요. (심하다)", "-ㄴ가", "심하다 là tính từ không 받침 → 심한가 봐요."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK (khớp 100% data.js)
READING_ITEMS = [
    ("1", "① 저울 - 무게를 재요.", "① 저울 - 무게를 재요. (đúng — hình vẽ minh họa cân đĩa 접시 저울 dùng để cân trọng lượng)."),
    ("2", "③ 섞다", "③ 섞다 (trộn, pha trộn) đồng nghĩa với 혼합하다."),
    ("3", "② 기계의 압력을 조절해요.", "② 기계의 압력을 조절해요. (điều chỉnh áp suất của máy) là cách dùng từ đúng."),
    ("4", "④ 불량품", "④ 불량품 (sản phẩm lỗi) — xuất hiện sản phẩm lỗi thì phải dừng sản xuất và tìm nguyên nhân."),
    ("5", "③ 친환경 에너지 사용으로 온실가스를 줄일 수 있습니다.", "③ đúng — đoạn văn nêu rõ năng lượng thân thiện môi trường giúp ngăn cạn kiệt nhiên liệu hóa thạch và giảm khí nhà kính (온실가스를 줄여)."),
    ("6", "① 대신에", "① 대신에 (thay vì) — thay vì đo bằng thước thẳng thì hãy đo bằng thước kẹp vernier."),
    ("7", "① 기계에 이상이 있나 봐요.", "① đúng — 있다 luôn cộng -나 봐요. Sai: ② 있은가 봐요 → 있나 봐요; ③ 높나 봐요 → 높은가 봐요; ④ 낮나 봐요 → 낮은가 봐요."),
    ("8", "① 깨졌어요", "① 깨졌어요 (bị vỡ/nứt) — sản phẩm chịu áp suất quá cao nên bị vỡ/nứt, cần giảm áp suất."),
]


def clean_tts_text(text: str) -> str:
    cleaned = re.sub(r"\s*\([^)]*\)", "", text).strip()
    return cleaned.lstrip("-")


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
        tasks.append((clean_tts_text(kr), voice, AUDIO_DIR / f"{code}.mp3"))

    for idx, (code, kr, _vi, _grp) in enumerate(VOCAB_ITEMS, start=1):
        voice = VOICE_FEMALE if idx % 2 == 1 else VOICE_MALE
        tasks.append((clean_tts_text(kr), voice, AUDIO_DIR / f"{code}.mp3"))

    for idx, (code, _prompt, kr_back, _note) in enumerate(GRAMMAR_ITEMS, start=1):
        voice = VOICE_FEMALE if idx % 2 == 1 else VOICE_MALE
        tasks.append((clean_tts_text(kr_back), voice, AUDIO_DIR / f"{code}.mp3"))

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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 2 (BẢN MỚI) - BÀI 40: 플라스틱 고무 성형", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 40", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE PHA TRỘN, ĐO LƯỜNG & LỖI SẢN PHẨM (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 74, 104])

    # Phần 2
    section_title(f"PHẦN 2: PHA TRỘN, LỖI SẢN PHẨM & TỪ VỰNG EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 46, 78, 54])

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-는 대신에' & '-나/(으)ㄴ가 보다' ({len(GRAMMAR_ITEMS)} THẺ)")
    rows_p3 = [
        (str(i), prompt, kr_back, note)
        for i, (_code, prompt, kr_back, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn", "Giải thích"], rows_p3, [12, 62, 62, 54])

    # Phần 4
    section_title(f"PHẦN 4: BẪY CHIA ĐUÔI '-나 / -은가 / -ㄴ가 보다' ({len(PARTICLE_ITEMS)} CÂU)")
    rows_p4 = [(num, sent, ans, exp) for num, sent, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 74, 24, 80])

    # Phần 5
    section_title(f"PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK ({len(READING_ITEMS)} CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p5, [12, 72, 106])

    out_pdf = PDF_DIR / "Dap_an_Bai_40_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
