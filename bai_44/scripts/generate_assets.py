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

# Tab 1: 12 câu luyện nghe Nạo vét & Thi công cấp thoát nước
LISTENING_ITEMS = [
    ("q01", "퍼내다", "múc ra, vét ra", "퍼내다 là múc ra / vét ra (dùng máy xúc múc bùn đất), khác với 빨아들이다 (hút vào)."),
    ("q02", "빨아들이다", "hút vào", "빨아들이다 là hút vào (đồng nghĩa 흡입하다), dùng với ống hút."),
    ("q03", "물을 뿌리다", "phun nước", "물을 뿌리다 là phun nước (để làm mềm đất cứng), trái nghĩa với 물을 빼다 (rút nước)."),
    ("q04", "물을 빼다", "rút nước, thoát nước", "물을 빼다 là rút nước / thoát nước trước khi nạo vét."),
    ("q05", "딱딱하다", "cứng", "딱딱하다 là cứng, trái nghĩa với 부드럽다 (mềm)."),
    ("q06", "부드럽다", "mềm", "부드럽다 là mềm (sau khi phun nước lên đất khô cứng)."),
    ("q07", "땅을 파다", "đào đất", "땅을 파다 (터파기) là đào đất, khác với 흙을 깎다 (bạt/gọt đất) và 흙을 쌓다 (đắp đất)."),
    ("q08", "흙을 깎다", "bạt / gọt đất", "흙을 깎다 (절토) là bạt / gọt đất, trái nghĩa với 흙을 쌓다 (성토 - đắp đất)."),
    ("q09", "채우다", "lấp đầy (bằng cát, sỏi)", "채우다 là lấp đầy xung quanh ống bằng cát và sỏi, trước khi lấp đất kín (메우다)."),
    ("q10", "메우다", "lấp kín (hố đất)", "메우다 là lấp kín lại hố đất sau khi đặt ống (되메우기)."),
    ("q11", "다지다", "đầm nén chặt", "다지다 là đầm nén chặt đất (bằng 핸드 램머)."),
    ("q12", "누수가 발생하다", "xảy ra rò rỉ nước", "누수가 발생하다 là xảy ra rò rỉ nước, khác với 균열이 생기다 (xuất hiện vết nứt)."),
]

# Tab 2: 57 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; không phiên âm ngoặc vuông)
VOCAB_ITEMS = [
    # Nạo vét (28 thẻ)
    ("v01", "흙", "đất", "Nạo vét"),
    ("v02", "토사", "đất cát bồi lắng", "Nạo vét"),
    ("v03", "침전물", "bùn lắng, cặn lắng", "Nạo vét"),
    ("v04", "수로", "đường dẫn nước, kênh mương", "Nạo vét"),
    ("v05", "준설하다", "nạo vét", "Nạo vét"),
    ("v06", "쌓이다", "tích tụ, chất đống", "Nạo vét"),
    ("v07", "퍼내다", "múc ra, vét ra", "Nạo vét"),
    ("v08", "빨아들이다", "hút vào (thuần Hàn)", "Nạo vét"),
    ("v09", "흡입하다", "hút vào (Hán Hàn)", "Nạo vét"),
    ("v10", "물을 뿌리다", "phun nước", "Nạo vét"),
    ("v11", "물을 빼다", "rút nước", "Nạo vét"),
    ("v12", "제거하다", "loại bỏ", "Nạo vét"),
    ("v13", "긁어내다", "cạo sạch", "Nạo vét"),
    ("v14", "토사를 처리하다", "xử lý đất cát bồi lắng", "Nạo vét"),
    ("v15", "하천", "suối, sông nhỏ", "Nạo vét"),
    ("v16", "고압", "áp suất cao", "Nạo vét"),
    ("v17", "호스", "ống mềm / vòi", "Nạo vét"),
    ("v18", "펌프", "máy bơm", "Nạo vét"),
    ("v19", "딱딱하다", "cứng", "Nạo vét"),
    ("v20", "부드럽다", "mềm", "Nạo vét"),
    ("v21", "미루다", "hoãn lại", "Nạo vét"),
    ("v22", "굳다", "đông cứng", "Nạo vét"),
    ("v23", "구역", "khu vực", "Nạo vét"),
    ("v24", "나누다", "chia ra", "Nạo vét"),
    ("v25", "주문량", "số lượng đơn hàng", "Nạo vét"),
    ("v26", "흐르다", "chảy", "Nạo vét"),
    ("v27", "어서", "mau, nhanh lên", "Nạo vét"),
    ("v28", "그동안", "trong thời gian qua", "Nạo vét"),
    # Thi công cấp thoát nước (17 thẻ)
    ("v29", "땅을 파다", "đào đất", "Thi công cấp thoát nước"),
    ("v30", "관을 배치하다", "bố trí / đặt đường ống", "Thi công cấp thoát nước"),
    ("v31", "관을 연결하다", "nối đường ống", "Thi công cấp thoát nước"),
    ("v32", "채우다", "lấp đầy (bằng cát/sỏi)", "Thi công cấp thoát nước"),
    ("v33", "메우다", "lấp kín (hố đất)", "Thi công cấp thoát nước"),
    ("v34", "다지다", "đầm nén chặt", "Thi công cấp thoát nước"),
    ("v35", "흙을 깎다", "bạt / gọt đất", "Thi công cấp thoát nước"),
    ("v36", "흙을 쌓다", "đắp đất", "Thi công cấp thoát nước"),
    ("v37", "균열이 생기다", "xuất hiện vết nứt", "Thi công cấp thoát nước"),
    ("v38", "누수가 발생하다", "xảy ra rò rỉ nước", "Thi công cấp thoát nước"),
    ("v39", "주위", "xung quanh", "Thi công cấp thoát nước"),
    ("v40", "가까이", "gần", "Thi công cấp thoát nước"),
    ("v41", "제자리", "đúng vị trí", "Thi công cấp thoát nước"),
    ("v42", "너비", "bề rộng", "Thi công cấp thoát nước"),
    ("v43", "되메우기", "lấp đất lại", "Thi công cấp thoát nước"),
    ("v44", "진행되다", "được tiến hành", "Thi công cấp thoát nước"),
    ("v45", "핸드 램머", "máy đầm cầm tay", "Thi công cấp thoát nước"),
    # Từ vựng EPS bổ sung (12 thẻ)
    ("v46", "상수도관", "ống cấp nước", "Từ vựng EPS bổ sung"),
    ("v47", "진흙", "bùn đất", "Từ vựng EPS bổ sung"),
    ("v48", "발파 작업", "công việc nổ mìn / phá đá", "Từ vựng EPS bổ sung"),
    ("v49", "사회 기반 시설", "cơ sở hạ tầng xã hội", "Từ vựng EPS bổ sung"),
    ("v50", "교량", "cầu (đường bộ / đường sắt)", "Từ vựng EPS bổ sung"),
    ("v51", "간척하다", "lấn biển, cải tạo đất ven biển", "Từ vựng EPS bổ sung"),
    ("v52", "사장교", "cầu dây văng", "Từ vựng EPS bổ sung"),
    ("v53", "주탑", "trụ chính (cầu)", "Từ vựng EPS bổ sung"),
    ("v54", "육상터널", "hầm trên cạn", "Từ vựng EPS bổ sung"),
    ("v55", "해저침매터널", "hầm dìm dưới đáy biển", "Từ vựng EPS bổ sung"),
    ("v56", "대수로", "tuyến kênh dẫn nước lớn", "Từ vựng EPS bổ sung"),
    ("v57", "작업 절차", "quy trình / trình tự làm việc", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-아야겠/어야겠-' & '-도록'
GRAMMAR_ITEMS = [
    ("g01", "Thiếu người sắp xếp tồn kho nên tôi phải đi xem thử. (가 보다)", "재고 정리할 사람이 부족하니까 제가 가 봐야겠어요.", "보다 nguyên âm ㅗ -> 봐야겠어요"),
    ("g02", "Xưởng hơi nồng mùi nên chắc phải mở cửa sổ ra. (열다)", "작업장에 냄새가 좀 심해서 창문을 열어야겠어요.", "열다 nguyên âm ㅕ -> 열어야겠어요"),
    ("g03", "Yusuf à, trước khi đổ bê tông chắc phải buộc cốt thép. (결속하다)", "유수프 씨, 콘크리트 타설 전에 철근을 결속해야겠어요.", "하다 -> 해야겠어요"),
    ("g04", "Đáy hồ tích tụ nhiều bùn lắng ghê. Chắc phải dùng máy xúc múc ra. (퍼내다)", "호수 바닥에 침전물이 많이 쌓였네요. 굴착기로 침전물을 퍼내야겠어요.", "퍼내다 nguyên âm ㅐ -> 퍼내야겠어요"),
    ("g05", "Đáy suối cứng quá. Vậy chắc phải phun nước bằng vòi áp suất cao. (뿌리다)", "하천 바닥이 너무 딱딱한데요. 그럼 고압 호스로 물을 뿌려야겠어요.", "뿌리다 -> 뿌려야겠어요"),
    ("g06", "Nghe nói hôm nay trời mưa cả ngày. Vậy chắc phải hoãn đổ bê tông sang ngày mai. (미루다)", "오늘 하루 종일 비가 온다고 해요. 그럼 콘크리트 타설을 내일로 미뤄야겠어요.", "미루다 -> 미뤄야겠어요"),
    ("g07", "Đơn hàng nhiều nên chắc phải khẩn trương làm việc. (서두르다)", "주문량이 많으니까 작업을 서둘러야겠어요.", "서두르다 bất quy tắc 르 -> 서둘러야겠어요"),
    ("g08", "Nước không chảy tốt nên chắc phải nạo vét con suối. (준설하다)", "물이 잘 흐르지 않으니까 하천을 준설해야겠어요.", "하다 -> 해야겠어요"),
    ("g09", "Phải nối ống thật kỹ để không xảy ra rò rỉ nước. (생기지 않다)", "누수가 생기지 않도록 관을 잘 연결해야 돼요.", "Phủ định -> -지 않도록"),
    ("g10", "Đừng chất hàng cao trên xe nâng để có thể nhìn rõ phía trước. (보이다)", "앞이 잘 보이도록 지게차에 물건을 높이 쌓지 마세요.", "Động từ + -도록"),
    ("g11", "Tôi sẽ dọn quanh nơi làm việc để mọi người đi lại an toàn. (다니다)", "사람들이 안전하게 다니도록 작업장 주위를 정리하겠습니다.", "Động từ + -도록"),
    ("g12", "Chắc phải nạo vét suối để nước chảy thông thoáng. (흐르다)", "물이 잘 흐르도록 하천을 준설해야겠어요.", "Động từ + -도록"),
    ("g13", "Hãy chú ý quản lý nhiệt độ để sợi không bị biến màu. (변색되지 않다)", "원사가 변색되지 않도록 온도 관리에 신경 쓰세요.", "Phủ định -> -지 않도록"),
    ("g14", "Tôi sẽ mang vật tư tới trước để có thể bắt đầu làm đúng giờ. (시작할 수 있다)", "제시간에 작업을 시작할 수 있도록 자재를 미리 갖다 놓을게요.", "Động từ + -도록"),
    ("g15", "Phải đóng gói kỹ bằng vật liệu chống sốc để sản phẩm không bị hư hại. (손상되지 않다)", "제품이 손상되지 않도록 완충재로 꼼꼼하게 포장해야 돼요.", "Phủ định -> -지 않도록"),
]

# Tab 4: 14 câu bẫy chia đuôi '-아야겠 / -어야겠 / -해야겠-'
PARTICLE_ITEMS = [
    ("1", "여기 땅을 좀 더 ( ? )겠어요. [파다]", "-아야겠", "파다 nguyên âm ㅏ -> 파야겠어요."),
    ("2", "내일 새벽 출근이라 일찍 ( ? )겠네요. [자다]", "-아야겠", "자다 nguyên âm ㅏ -> 자야겠네요."),
    ("3", "물이 새는 곳을 빨리 ( ? )겠어요. [막다]", "-아야겠", "막다 nguyên âm ㅏ -> 막아야겠어요."),
    ("4", "시멘트와 모래를 잘 ( ? )겠어요. [섞다]", "-어야겠", "섞다 nguyên âm ㅓ -> 섞어야겠어요."),
    ("5", "냄새가 심해서 창문을 ( ? )겠어요. [열다]", "-어야겠", "열다 nguyên âm ㅕ -> 열어야겠어요."),
    ("6", "작업하기 힘들어서 물부터 ( ? )겠어요. [빼다]", "-어야겠", "빼다 nguyên âm ㅐ -> 빼야겠어요."),
    ("7", "바닥이 딱딱해서 물을 ( ? )겠어요. [뿌리다]", "-어야겠", "뿌리다 -> 뿌려야겠어요."),
    ("8", "주문량이 많아서 작업을 ( ? )겠어요. [서두르다]", "-어야겠", "서두르다 bất quy tắc 르 -> 서둘러야겠어요."),
    ("9", "비가 와서 타설을 내일로 ( ? )겠어요. [미루다]", "-어야겠", "미루다 -> 미뤄야겠어요."),
    ("10", "쌓여 있는 토사를 ( ? )겠어요. [처리하다]", "-해야겠", "처리하다 -> 처리해야겠어요."),
    ("11", "수풀을 먼저 ( ? )겠어요. [제거하다]", "-해야겠", "제거하다 -> 제거해야겠어요."),
    ("12", "타설 전에 철근을 ( ? )겠어요. [결속하다]", "-해야겠", "결속하다 -> 결속해야겠어요."),
    ("13", "물이 안 흘러서 하천을 ( ? )겠어요. [준설하다]", "-해야겠", "준설하다 -> 준설해야겠어요."),
    ("14", "제품이 손상되지 않게 완충재로 ( ? )겠어요. [포장하다]", "-해야겠", "포장하다 -> 포장해야겠어요."),
]

# Tab 5: 8 câu Thi thử Đọc hiểu EPS-TOPIK (khớp 100% với data.js)
READING_ITEMS = [
    ("1", "③ 굴착기", "굴착기 là máy xúc / máy đào đất (hình 3). Hình 1 là 지게차 (xe nâng), 2 là 로더 (máy xúc lật), 4 là 덤프트럭 (xe ben)."),
    ("2", "② 고압 호스로 물을 뿌렸어요.", "고압 호스로 물을 뿌렸어요 (phun nước bằng vòi áp suất cao) dùng từ đúng ngữ cảnh."),
    ("3", "③ 누수", "Do xuất hiện vết nứt nên nước bị chảy ra (물이 새는 것 같다) -> xảy ra rò rỉ nước (누수가 발생하다)."),
    ("4", "① 준설 작업", "Múc cát hoặc bùn tích tụ dưới nước để làm kênh mương sạch và sâu là công việc nạo vét (준설 작업)."),
    ("5", "④ 리비아의 대수로 건설은 한국의 기술로 이루어졌습니다.", "Đoạn văn nêu rõ công trình đại kênh dẫn nước ở Libya là ví dụ tiêu biểu cho năng lực kỹ thuật của Hàn Quốc."),
    ("6", "② 주문량이 많으니까 작업을 서둘러야겠어요.", "서두르다 bất quy tắc 르 -> 서둘러야겠어요. Các câu sai phải sửa thành 미뤄야겠어요, 뿌려야겠어요."),
    ("7", "③ 않도록", "Phải nối ống kỹ để không xảy ra rò rỉ nước -> -지 않도록 (누수가 발생하지 않도록)."),
    ("8", "② 핸드 램머", "Thiết bị dùng để đầm nén chặt đất (땅을 다지다) trong rãnh/kênh hẹp là máy đầm cầm tay (핸드 램머)."),
]


def clean_tts_text(text: str) -> str:
    text = re.sub(r"\([^)]*\)", "", text)
    text = re.sub(r"\[[^\]]*\]", "", text)
    text = text.lstrip("-").strip()
    return text.strip()


def pad_audio_with_ffmpeg(input_path: Path, output_path: Path) -> None:
    ffmpeg_exe = imageio_ffmpeg.get_ffmpeg_exe()
    cmd = [
        ffmpeg_exe, "-y",
        "-i", str(input_path),
        "-af", "adelay=200|200,apad=pad_dur=0.4",
        "-codec:a", "libmp3lame",
        "-b:a", "128k",
        str(output_path),
    ]
    subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)


async def synth_one(name: str, text: str, voice: str) -> None:
    raw_path = AUDIO_DIR / f"_raw_{name}.mp3"
    final_path = AUDIO_DIR / f"{name}.mp3"
    spoken = clean_tts_text(text)
    communicate = edge_tts.Communicate(spoken, voice=voice, rate=RATE)
    await communicate.save(str(raw_path))
    pad_audio_with_ffmpeg(raw_path, final_path)
    if raw_path.exists():
        raw_path.unlink()
    print(f"[AUDIO] {final_path.name} ({voice}) <- {spoken}")


async def generate_all_audio() -> None:
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    jobs = []
    for idx, (qid, text, _, _) in enumerate(LISTENING_ITEMS, start=1):
        voice = VOICE_FEMALE if idx % 2 == 1 else VOICE_MALE
        jobs.append((qid, text, voice))
    for idx, (vid, kr, _, _) in enumerate(VOCAB_ITEMS, start=1):
        voice = VOICE_FEMALE if idx % 2 == 1 else VOICE_MALE
        jobs.append((vid, kr, voice))
    for idx, (gid, _, kr, _) in enumerate(GRAMMAR_ITEMS, start=1):
        voice = VOICE_FEMALE if idx % 2 == 1 else VOICE_MALE
        jobs.append((gid, kr, voice))

    sem = asyncio.Semaphore(4)

    async def runner(item):
        async with sem:
            await synth_one(*item)

    await asyncio.gather(*(runner(j) for j in jobs))


class LessonPDF(FPDF):
    def header(self):
        self.set_font("ArialVN", "B", 11)
        self.set_text_color(29, 78, 216)
        self.cell(0, 8, "EPS-TOPIK QUYỂN 2 — BÀI 44: 토목 시공 (THI CÔNG CÔNG TRÌNH DÂN DỤNG)", align="C", new_x="LMARGIN", new_y="NEXT")
        self.set_draw_color(203, 213, 225)
        self.line(10, 17, 200, 17)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 9)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu đáp án lớp học Phương Hàn", align="C")


def safe_text(s: str) -> str:
    return (
        s.replace("→", "->")
         .replace("①", "1.")
         .replace("②", "2.")
         .replace("③", "3.")
         .replace("④", "4.")
         .replace("—", "-")
         .replace("–", "-")
         .replace("•", "-")
         .replace("“", '"')
         .replace("”", '"')
         .replace("’", "'")
    )


def generate_pdf() -> None:
    PDF_DIR.mkdir(parents=True, exist_ok=True)
    pdf_path = PDF_DIR / "Dap_an_Bai_44_EPS.pdf"

    pdf = LessonPDF(orientation="P", unit="mm", format="A4")
    pdf.alias_nb_pages()
    pdf.set_auto_page_break(auto=True, margin=15)

    win_fonts = Path("C:/Windows/Fonts")
    pdf.add_font("ArialVN", "", str(win_fonts / "arial.ttf"))
    pdf.add_font("ArialVN", "B", str(win_fonts / "arialbd.ttf"))
    pdf.add_font("MalgunKR", "", str(win_fonts / "malgun.ttf"))
    pdf.add_font("MalgunKR", "B", str(win_fonts / "malgunbd.ttf"))
    pdf.set_fallback_fonts(["MalgunKR"])

    pdf.add_page()
    pdf.set_font("ArialVN", "B", 16)
    pdf.set_text_color(15, 23, 42)
    pdf.cell(0, 10, safe_text("PHIẾU TỔNG HỢP ĐÁP ÁN BÀI 44: 토목 시공"), align="C", new_x="LMARGIN", new_y="NEXT")
    pdf.set_font("ArialVN", "", 10.5)
    pdf.set_text_color(71, 85, 105)
    pdf.cell(0, 6, safe_text("Đầy đủ 5 phần: Nghe - Từ vựng (57 thẻ) - Phản xạ - Bẫy -아야겠/어야겠/해야겠 - Đọc hiểu CBT"), align="C", new_x="LMARGIN", new_y="NEXT")
    pdf.ln(5)

    def section_title(title: str):
        pdf.set_fill_color(239, 246, 255)
        pdf.set_text_color(30, 58, 138)
        pdf.set_font("ArialVN", "B", 11.5)
        pdf.cell(0, 8, f"  {safe_text(title)}", fill=True, new_x="LMARGIN", new_y="NEXT")
        pdf.ln(2)

    def draw_table(headers, col_widths, rows, font_size=8.8):
        pdf.set_font("ArialVN", "B", font_size)
        pdf.set_fill_color(241, 245, 249)
        pdf.set_text_color(15, 23, 42)
        for h, w in zip(headers, col_widths):
            pdf.cell(w, 7, safe_text(h), border=1, fill=True, align="C")
        pdf.ln()

        pdf.set_font("ArialVN", "", font_size)
        line_h = 4.9
        for row in rows:
            texts = [safe_text(str(c)) for c in row]
            max_lines = 1
            for t, w in zip(texts, col_widths):
                lines = pdf.multi_cell(w - 2, line_h, t, dry_run=True, output="LINES")
                max_lines = max(max_lines, len(lines))
            row_h = max(6.4, max_lines * line_h + 1.6)

            if pdf.get_y() + row_h > 282:
                pdf.add_page()
                pdf.set_font("ArialVN", "B", font_size)
                pdf.set_fill_color(241, 245, 249)
                for h, w in zip(headers, col_widths):
                    pdf.cell(w, 7, safe_text(h), border=1, fill=True, align="C")
                pdf.ln()
                pdf.set_font("ArialVN", "", font_size)

            x0 = pdf.get_x()
            y0 = pdf.get_y()
            cur_x = x0
            for idx, (t, w) in enumerate(zip(texts, col_widths)):
                pdf.rect(cur_x, y0, w, row_h)
                pdf.set_xy(cur_x + 1, y0 + 0.8)
                align = "C" if idx == 0 else "L"
                pdf.multi_cell(w - 2, line_h, t, border=0, align=align)
                cur_x += w
            pdf.set_xy(x0, y0 + row_h)
        pdf.ln(4)

    # Phần 1
    section_title("PHẦN 1: LUYỆN NGHE NẠO VÉT & THI CÔNG CẤP THOÁT NƯỚC (12 CÂU)")
    draw_table(
        ["Câu", "Đáp án đúng", "Giải thích"],
        [14, 58, 118],
        [(i + 1, f"{kr} ({vi})", exp) for i, (_, kr, vi, exp) in enumerate(LISTENING_ITEMS)],
    )

    # Phần 2
    section_title(f"PHẦN 2: NẠO VÉT, CẤP THOÁT NƯỚC & TỪ VỰNG EPS ({len(VOCAB_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"],
        [12, 48, 74, 56],
        [(i + 1, kr, vi, grp) for i, (_, kr, vi, grp) in enumerate(VOCAB_ITEMS)],
        font_size=8.4,
    )

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-아야겠/어야겠-' & '-도록' ({len(GRAMMAR_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn & Giải thích"],
        [12, 72, 106],
        [(i + 1, vi, f"{kr}\n({note})") for i, (_, vi, kr, note) in enumerate(GRAMMAR_ITEMS)],
        font_size=8.4,
    )

    # Phần 4
    section_title("PHẦN 4: BẪY CHIA ĐUÔI '-아야겠' vs '-어야겠' vs '-해야겠' (14 CÂU)")
    draw_table(
        ["Câu", "Câu hỏi", "Đáp án", "Giải thích"],
        [12, 82, 26, 70],
        PARTICLE_ITEMS,
        font_size=8.4,
    )

    # Phần 5
    section_title("PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 CÂU)")
    draw_table(
        ["Câu", "Đáp án đúng", "Giải thích"],
        [12, 78, 100],
        READING_ITEMS,
        font_size=8.4,
    )

    pdf.output(str(pdf_path))
    print(f"[PDF] {pdf_path}")


def main():
    asyncio.run(generate_all_audio())
    generate_pdf()
    print("DONE! Đã tạo đủ MP3 và PDF cho Bài 44.")


if __name__ == "__main__":
    main()
