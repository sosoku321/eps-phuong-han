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

# Tab 1: 12 câu luyện nghe Bảo quản sợi & Gia công nhuộm
LISTENING_ITEMS = [
    ("q01", "습하다", "ẩm ướt", "습하다 là ẩm ướt, trái nghĩa với 건조하다 (khô ráo)."),
    ("q02", "건조하다", "khô ráo / sấy khô", "건조하다 là khô ráo (hoặc sấy khô)."),
    ("q03", "조절하다", "điều chỉnh", "조절하다 là điều chỉnh (nhiệt độ/độ ẩm), khác với 측정하다 (đo đạc)."),
    ("q04", "측정하다", "đo đạc", "측정하다 là đo đạc (bằng 온습도계)."),
    ("q05", "유지하다", "duy trì", "유지하다 là duy trì (nhiệt độ, độ ẩm ổn định)."),
    ("q06", "변색되다", "bị biến màu, phai màu", "변색되다 là bị biến màu/phai màu, khác với 오염되다 (bị nhiễm bẩn/ô nhiễm)."),
    ("q07", "오염되다", "bị nhiễm bẩn, ô nhiễm", "오염되다 là bị nhiễm bẩn, ô nhiễm."),
    ("q08", "천연 섬유", "sợi tự nhiên", "천연 섬유 là sợi tự nhiên (gồm 면, 모, 견)."),
    ("q09", "합성 섬유", "sợi tổng hợp", "합성 섬유 là sợi tổng hợp (gồm 나일론, 아크릴, 폴리에스터)."),
    ("q10", "표백하다", "tẩy trắng", "표백하다 là tẩy trắng vải (làm vải trắng lên)."),
    ("q11", "염색하다", "nhuộm màu", "염색하다 là nhuộm màu cho vải."),
    ("q12", "세척하다", "giặt, rửa sạch", "세척하다 là giặt, rửa sạch vải sau khi nhuộm."),
]

# Tab 2: 57 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; không phiên âm ngoặc vuông)
VOCAB_ITEMS = [
    # Bảo quản & quản lý sợi (20 thẻ)
    ("v01", "원사", "sợi (nguyên liệu)", "Bảo quản & quản lý sợi"),
    ("v02", "습도", "độ ẩm", "Bảo quản & quản lý sợi"),
    ("v03", "습하다", "ẩm ướt", "Bảo quản & quản lý sợi"),
    ("v04", "건조하다", "khô ráo / sấy khô", "Bảo quản & quản lý sợi"),
    ("v05", "조절하다", "điều chỉnh", "Bảo quản & quản lý sợi"),
    ("v06", "측정하다", "đo đạc", "Bảo quản & quản lý sợi"),
    ("v07", "유지하다", "duy trì", "Bảo quản & quản lý sợi"),
    ("v08", "일정하다", "ổn định, đều đặn", "Bảo quản & quản lý sợi"),
    ("v09", "직사광선을 피하다", "tránh ánh nắng trực tiếp", "Bảo quản & quản lý sợi"),
    ("v10", "통풍이 잘되다", "thông gió tốt", "Bảo quản & quản lý sợi"),
    ("v11", "변색되다", "bị biến màu, phai màu", "Bảo quản & quản lý sợi"),
    ("v12", "오염되다", "bị nhiễm bẩn, ô nhiễm", "Bảo quản & quản lý sợi"),
    ("v13", "약해지다", "trở nên yếu đi", "Bảo quản & quản lý sợi"),
    ("v14", "장마철", "mùa mưa", "Bảo quản & quản lý sợi"),
    ("v15", "민감하다", "nhạy cảm", "Bảo quản & quản lý sợi"),
    ("v16", "주기적", "định kỳ", "Bảo quản & quản lý sợi"),
    ("v17", "관리 대장", "sổ quản lý", "Bảo quản & quản lý sợi"),
    ("v18", "온습도계", "ẩm kế / nhiệt kế", "Bảo quản & quản lý sợi"),
    ("v19", "적정", "thích hợp", "Bảo quản & quản lý sợi"),
    ("v20", "벌레", "côn trùng, sâu bọ", "Bảo quản & quản lý sợi"),
    # Gia công nhuộm (25 thẻ)
    ("v21", "천연 섬유", "sợi tự nhiên", "Gia công nhuộm"),
    ("v22", "면", "bông (cotton)", "Gia công nhuộm"),
    ("v23", "모", "len (wool)", "Gia công nhuộm"),
    ("v24", "견", "lụa (silk)", "Gia công nhuộm"),
    ("v25", "합성 섬유", "sợi tổng hợp", "Gia công nhuộm"),
    ("v26", "나일론", "ni-lông", "Gia công nhuộm"),
    ("v27", "아크릴", "acrylic", "Gia công nhuộm"),
    ("v28", "폴리에스터", "polyester", "Gia công nhuộm"),
    ("v29", "원단을 넣다", "cho vải vào", "Gia công nhuộm"),
    ("v30", "약품을 넣다", "cho hóa chất vào", "Gia công nhuộm"),
    ("v31", "표백하다", "tẩy trắng", "Gia công nhuộm"),
    ("v32", "원단을 펴다", "trải phẳng vải", "Gia công nhuộm"),
    ("v33", "염료를 섞다", "pha thuốc nhuộm", "Gia công nhuộm"),
    ("v34", "염색하다", "nhuộm màu", "Gia công nhuộm"),
    ("v35", "세척하다", "giặt, rửa sạch", "Gia công nhuộm"),
    ("v36", "말리다", "phơi khô", "Gia công nhuộm"),
    ("v37", "하얗다", "trắng", "Gia công nhuộm"),
    ("v38", "불순물", "tạp chất", "Gia công nhuộm"),
    ("v39", "제거하다", "loại bỏ", "Gia công nhuộm"),
    ("v40", "탈수", "vắt nước, tách nước", "Gia công nhuộm"),
    ("v41", "서두르다", "vội vàng, khẩn trương", "Gia công nhuộm"),
    ("v42", "고르다", "đều, phẳng", "Gia công nhuộm"),
    ("v43", "엉키다", "bị rối", "Gia công nhuộm"),
    ("v44", "막대기", "que, gậy khuấy", "Gia công nhuộm"),
    ("v45", "젓다", "khuấy", "Gia công nhuộm"),
    # Từ vựng EPS bổ sung (12 thẻ)
    ("v46", "헹구다", "xả, giũ sạch (bằng nước)", "Từ vựng EPS bổ sung"),
    ("v47", "작업 지시서", "phiếu chỉ thị công việc", "Từ vựng EPS bổ sung"),
    ("v48", "방직 산업", "ngành kéo sợi / dệt vải", "Từ vựng EPS bổ sung"),
    ("v49", "화학섬유", "sợi hóa học", "Từ vựng EPS bổ sung"),
    ("v50", "편직물", "vải dệt kim", "Từ vựng EPS bổ sung"),
    ("v51", "기능성 섬유", "sợi chức năng", "Từ vựng EPS bổ sung"),
    ("v52", "고품질", "chất lượng cao", "Từ vựng EPS bổ sung"),
    ("v53", "소재", "chất liệu, vật liệu", "Từ vựng EPS bổ sung"),
    ("v54", "원료", "nguyên liệu", "Từ vựng EPS bổ sung"),
    ("v55", "가공하다", "gia công", "Từ vựng EPS bổ sung"),
    ("v56", "의류", "quần áo, hàng may mặc", "Từ vựng EPS bổ sung"),
    ("v57", "기록하다", "ghi chép", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-거나' & '-아야/어야'
GRAMMAR_ITEMS = [
    ("g01", "Ở nơi làm việc không được hét lớn hoặc cáu gắt. (소리를 지르다)", "작업장에서 소리를 지르거나 짜증을 내면 안 돼요.", "Động từ + -거나"),
    ("g02", "Nếu thời tiết quá nóng hoặc lạnh thì không thể làm việc bên ngoài. (덥다)", "날씨가 너무 덥거나 추우면 밖에서 작업할 수 없어요.", "Tính từ + -거나"),
    ("g03", "Nếu thùng quá to hoặc nặng thì đừng bê một mình. (크다)", "상자가 너무 크거나 무거우면 혼자 들지 마세요.", "Tính từ + -거나"),
    ("g04", "Nếu sợi bị biến màu hoặc nhiễm bẩn thì không thể sử dụng. (변색되다)", "원사가 변색되거나 오염되면 사용할 수 없어요.", "Động từ + -거나"),
    ("g05", "Nếu mở cúc áo bảo hộ hoặc kéo khóa xuống thì nhìn không gọn gàng. (풀다)", "작업복 단추를 풀거나 지퍼를 내리면 단정해 보이지 않아요.", "Động từ + -거나"),
    ("g06", "Nếu bàn làm việc không được dọn gọn gàng thì có thể bị công cụ làm thương tay hoặc chân. (손)", "작업대가 정리되어 있지 않으면 공구에 손이나 발을 다칠 수 있어요.", "Danh từ có 받침 + -이나"),
    ("g07", "Vì trời mưa nên trong nhà chơi bóng bàn thôi đi. (탁구)", "비가 오니까 실내에서 탁구나 치자.", "Danh từ không 받침 + -나"),
    ("g08", "Phải có quan hệ tốt với đồng nghiệp thì mới có thể có cuộc sống công ty vui vẻ. (좋다)", "동료들과 사이가 좋아야 회사 생활을 즐겁게 할 수 있어요.", "좋다 nguyên âm ㅗ → 좋아야"),
    ("g09", "Phải khẩn trương làm việc thì mới có thể hoàn thành trước giờ xuất hàng. (서두르다)", "작업을 서둘러야 출하 시간 전까지 끝낼 수 있어요.", "서두르다 bất quy tắc 르 → 서둘러야"),
    ("g10", "Phải xuất phát bây giờ thì mới không bị muộn đến công ty. (출발하다)", "지금 출발해야 회사에 늦지 않을 거예요.", "하다 → 해야"),
    ("g11", "Phải trải phẳng vải ra thì vải mới nhuộm đều được. (펴 주다)", "원단을 펴 줘야 원단이 고르게 염색돼요.", "펴 주다 → 펴 줘야"),
    ("g12", "Máy trộn phải sạch thì mới ra màu mong muốn. (깨끗하다)", "혼합기가 깨끗해야 원하는 색이 나와요.", "하다 → 해야"),
    ("g13", "Phải chuẩn bị sẵn công việc trước thì mới có thể bắt đầu công việc ngay. (해 놓다)", "작업 준비를 미리 해 놓아야 작업을 바로 시작할 수 있어요.", "놓다 nguyên âm ㅗ → 놓아야"),
    ("g14", "Phải để dụng cụ về chỗ cũ thì lần sau khi cần mới có thể dễ tìm. (두다)", "공구를 제자리에 둬야 다음에 필요할 때 쉽게 찾을 수 있어요.", "두다 → 둬야"),
    ("g15", "Phải tìm từ nguyên nhân lỗi thì mới giải quyết được vấn đề. (찾다)", "불량의 원인부터 찾아야 문제를 해결할 수 있어요.", "찾다 nguyên âm ㅏ → 찾아야"),
]

# Tab 4: 14 câu bẫy chia đuôi '-아야 / -어야 / -해야'
PARTICLE_ITEMS = [
    ("1", "제품이 상자에 잘 ( ? ) 안전해요. (담다)", "-아야", "담다 nguyên âm ㅏ → 담아야."),
    ("2", "동료들과 사이가 ( ? ) 즐겁게 일해요. (좋다)", "-아야", "좋다 nguyên âm ㅗ → 좋아야."),
    ("3", "작업을 ( ? ) 출하 시간 전까지 끝낼 수 있어요. (서두르다)", "-어야", "서두르다 bất quy tắc 르 → 서둘러야."),
    ("4", "지금 ( ? ) 회사에 늦지 않을 거예요. (출발하다)", "-해야", "출발하다 → 출발해야."),
    ("5", "원단을 ( ? ) 고르게 염색돼요. (펴 주다)", "-어야", "펴 주다 → 펴 줘야."),
    ("6", "혼합기가 ( ? ) 원하는 색이 나와요. (깨끗하다)", "-해야", "깨끗하다 → 깨끗해야."),
    ("7", "준비를 미리 해 ( ? ) 바로 시작할 수 있어요. (놓다)", "-아야", "놓다 nguyên âm ㅗ → 놓아야."),
    ("8", "공구를 제자리에 ( ? ) 쉽게 찾을 수 있어요. (두다)", "-어야", "두다 → 둬야."),
    ("9", "불량의 원인부터 ( ? ) 문제를 해결해요. (찾다)", "-아야", "찾다 nguyên âm ㅏ → 찾아야."),
    ("10", "제품을 꼼꼼하게 ( ? ) 출하할 수 있어요. (검사하다)", "-해야", "검사하다 → 검사해야."),
    ("11", "불순물을 ( ? ) 염색이 잘돼요. (제거하다)", "-해야", "제거하다 → 제거해야."),
    ("12", "정확한 도면을 ( ? ) 실수가 없어요. (만들다)", "-어야", "만들다 → 만들어야."),
    ("13", "설명서를 잘 ( ? ) 기계를 다룰 수 있어요. (읽다)", "-어야", "읽다 → 읽어야."),
    ("14", "방청지로 꼼꼼하게 ( ? ) 녹슬지 않아요. (싸다)", "-아야", "싸다 nguyên âm ㅏ → 싸야."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK (khớp 100% data.js)
READING_ITEMS = [
    ("1", "② 온도를 측정하고 있어요.", "② 온도를 측정하고 있어요. (đang đo nhiệt độ — hình nhiệt kế hiển thị 24.0℃)."),
    ("2", "① 원사 창고의 습도를 조절해요.", "① 원사 창고의 습도를 조절해요. (điều chỉnh độ ẩm kho sợi) là cách dùng từ đúng."),
    ("3", "③ 펴 줘야 합니다", "③ 펴 줘야 합니다 (phải trải phẳng vải ra) — dùng gậy khuấy để trải phẳng vải thì nhuộm mới đều."),
    ("4", "② 세척 작업", "② 세척 작업 (công đoạn giặt/rửa sạch) — sau khi nhuộm xong xả vải bằng nước để loại bỏ thuốc nhuộm còn sót."),
    ("5", "④ 한국의 섬유 산업은 한국의 산업화 시기에 시작됐습니다.", "④ đúng — câu đầu đoạn văn nêu rõ ngành sợi và dệt vải Hàn Quốc bắt đầu vào thời kỳ công nghiệp hóa tái thiết kinh tế sau chiến tranh Triều Tiên (산업화 시기에 시작되었습니다)."),
    ("6", "③ 변색되거나", "③ 변색되거나 (động từ + -거나) — sợi bị biến màu hoặc nhiễm bẩn thì không thể sử dụng."),
    ("7", "④ 작업을 서둘러야 시간 안에 끝낼 수 있어요.", "④ đúng — 서두르다 bất quy tắc 르 → 서둘러야. Sai: ① 서두르아야 → 서둘러야; ② 깨끗아야 → 깨끗해야; ③ 두아야 → 둬야."),
    ("8", "① 습도", "① 습도 (độ ẩm) — sợi rất nhạy cảm với độ ẩm nên phải tránh ánh nắng trực tiếp."),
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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 2 (BẢN MỚI) - BÀI 41: 섬유 제조", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 41", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE BẢO QUẢN SỢI & GIA CÔNG NHUỘM (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 74, 104])

    # Phần 2
    section_title(f"PHẦN 2: BẢO QUẢN SỢI, NHUỘM & TỪ VỰNG EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 46, 78, 54])

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-거나' & '-아야/어야/해야' ({len(GRAMMAR_ITEMS)} THẺ)")
    rows_p3 = [
        (str(i), prompt, kr_back, note)
        for i, (_code, prompt, kr_back, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn", "Giải thích"], rows_p3, [12, 62, 62, 54])

    # Phần 4
    section_title(f"PHẦN 4: BẪY CHIA ĐUÔI '-아야 / -어야 / -해야' ({len(PARTICLE_ITEMS)} CÂU)")
    rows_p4 = [(num, sent, ans, exp) for num, sent, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 74, 24, 80])

    # Phần 5
    section_title(f"PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK ({len(READING_ITEMS)} CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p5, [12, 72, 106])

    out_pdf = PDF_DIR / "Dap_an_Bai_41_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
