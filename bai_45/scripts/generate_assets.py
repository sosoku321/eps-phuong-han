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

# Tab 1: 12 câu luyện nghe Nông cụ & Thao tác trồng trọt
LISTENING_ITEMS = [
    ("q01", "삽", "cái xẻng", "삽 là cái xẻng dùng để xúc / đào đất."),
    ("q02", "호미", "cuốc nhỏ / liềm cào đất", "호미 là cuốc nhỏ / liềm cào đất dùng đào khoai, nhổ cỏ."),
    ("q03", "곡괭이", "cuốc chim", "곡괭이 là cuốc chim dùng để cuốc đất cứng."),
    ("q04", "낫", "cái liềm", "낫 là cái liềm dùng để gặt lúa (벼를 베다)."),
    ("q05", "예초기", "máy cắt cỏ", "예초기 là máy cắt cỏ dùng để dọn cỏ dại (잡초를 제거하다)."),
    ("q06", "따다", "hái (quả / rau trên cây)", "따다 là hái quả/rau mọc trên cây (고추, 오이, 복숭아)."),
    ("q07", "뽑다", "nhổ (cả cây / rễ)", "뽑다 là nhổ lên cả cây/rễ (배추, 무, 잡초)."),
    ("q08", "캐다", "đào củ (dưới đất)", "캐다 là đào củ dưới đất (감자, 고구마)."),
    ("q09", "벼를 베다", "gặt lúa", "벼를 베다 là gặt lúa, khác với 모내기를 하다 (cấy lúa)."),
    ("q10", "모내기를 하다", "cấy lúa", "모내기를 하다 là cấy lúa ở ruộng nước (논)."),
    ("q11", "봉지를 씌우다", "bọc túi cho trái cây", "봉지를 씌우다 là bọc túi cho trái cây để tránh thuốc trừ sâu và chim ăn."),
    ("q12", "농약을 뿌리다", "phun thuốc trừ sâu", "농약을 뿌리다 là phun thuốc trừ sâu, khác với 거름을 주다 (bón phân)."),
]

# Tab 2: 74 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; không phiên âm ngoặc vuông)
VOCAB_ITEMS = [
    # Trồng trọt trên ruộng (36 thẻ)
    ("v01", "논", "ruộng lúa (nước)", "Trồng trọt trên ruộng"),
    ("v02", "밭", "ruộng cạn / vườn", "Trồng trọt trên ruộng"),
    ("v03", "비닐하우스", "nhà kính / nhà màng nilon", "Trồng trọt trên ruộng"),
    ("v04", "모판", "khay mạ", "Trồng trọt trên ruộng"),
    ("v05", "모내기를 하다", "cấy lúa", "Trồng trọt trên ruộng"),
    ("v06", "파종 상자", "khay gieo hạt", "Trồng trọt trên ruộng"),
    ("v07", "육모 상자", "khay ươm cây", "Trồng trọt trên ruộng"),
    ("v08", "지주대", "cọc chống cây", "Trồng trọt trên ruộng"),
    ("v09", "울타리망을 설치하다", "lắp đặt hàng rào lưới", "Trồng trọt trên ruộng"),
    ("v10", "울타리망을 치다", "dựng / giăng hàng rào lưới", "Trồng trọt trên ruộng"),
    ("v11", "씨앗을 뿌리다", "gieo hạt giống", "Trồng trọt trên ruộng"),
    ("v12", "모종을 심다", "trồng cây con", "Trồng trọt trên ruộng"),
    ("v13", "비료", "phân bón", "Trồng trọt trên ruộng"),
    ("v14", "거름을 주다", "bón phân", "Trồng trọt trên ruộng"),
    ("v15", "호스로 물을 대다", "tưới nước bằng vòi", "Trồng trọt trên ruộng"),
    ("v16", "경운기", "máy cày", "Trồng trọt trên ruộng"),
    ("v17", "트랙터", "máy kéo", "Trồng trọt trên ruộng"),
    ("v18", "호미", "cuốc nhỏ / liềm cào đất", "Trồng trọt trên ruộng"),
    ("v19", "삽", "cái xẻng", "Trồng trọt trên ruộng"),
    ("v20", "곡괭이", "cuốc chim", "Trồng trọt trên ruộng"),
    ("v21", "낫", "cái liềm", "Trồng trọt trên ruộng"),
    ("v22", "벼를 베다", "gặt lúa", "Trồng trọt trên ruộng"),
    ("v23", "고추", "ớt", "Trồng trọt trên ruộng"),
    ("v24", "오이", "dưa leo", "Trồng trọt trên ruộng"),
    ("v25", "호박", "bí ngô", "Trồng trọt trên ruộng"),
    ("v26", "배추", "cải thảo", "Trồng trọt trên ruộng"),
    ("v27", "무", "củ cải trắng", "Trồng trọt trên ruộng"),
    ("v28", "고구마", "khoai lang", "Trồng trọt trên ruộng"),
    ("v29", "감자", "khoai tây", "Trồng trọt trên ruộng"),
    ("v30", "따다", "hái", "Trồng trọt trên ruộng"),
    ("v31", "뽑다", "nhổ", "Trồng trọt trên ruộng"),
    ("v32", "캐다", "đào củ", "Trồng trọt trên ruộng"),
    ("v33", "고라니", "hươu nước", "Trồng trọt trên ruộng"),
    ("v34", "잎사귀", "lá cây", "Trồng trọt trên ruộng"),
    ("v35", "나뭇가지", "cành cây", "Trồng trọt trên ruộng"),
    ("v36", "케이블타이", "dây rút", "Trồng trọt trên ruộng"),
    # Trồng cây ăn quả (26 thẻ)
    ("v37", "과수원", "vườn cây ăn quả", "Trồng cây ăn quả"),
    ("v38", "과일", "trái cây", "Trồng cây ăn quả"),
    ("v39", "봉지를 씌우다", "bọc túi (cho quả)", "Trồng cây ăn quả"),
    ("v40", "마스크를 쓰다", "đeo khẩu trang", "Trồng cây ăn quả"),
    ("v41", "장갑을 끼다", "đeo găng tay", "Trồng cây ăn quả"),
    ("v42", "수확하다", "thu hoạch", "Trồng cây ăn quả"),
    ("v43", "사다리", "cái thang", "Trồng cây ăn quả"),
    ("v44", "나르다", "khuân vác, chở", "Trồng cây ăn quả"),
    ("v45", "모으다", "gom lại", "Trồng cây ăn quả"),
    ("v46", "농약을 뿌리다", "phun thuốc trừ sâu", "Trồng cây ăn quả"),
    ("v47", "예초기", "máy cắt cỏ", "Trồng cây ăn quả"),
    ("v48", "잡초를 제거하다", "nhổ cỏ dại", "Trồng cây ăn quả"),
    ("v49", "상자에 담다", "xếp / cho vào thùng", "Trồng cây ăn quả"),
    ("v50", "트럭에 싣다", "chất lên xe tải", "Trồng cây ăn quả"),
    ("v51", "복숭아", "đào", "Trồng cây ăn quả"),
    ("v52", "참외", "dưa vàng", "Trồng cây ăn quả"),
    ("v53", "배", "lê", "Trồng cây ăn quả"),
    ("v54", "감", "hồng", "Trồng cây ăn quả"),
    ("v55", "귤", "quýt", "Trồng cây ăn quả"),
    ("v56", "블루베리", "việt quất", "Trồng cây ăn quả"),
    ("v57", "포도", "nho", "Trồng cây ăn quả"),
    ("v58", "살짝", "nhẹ nhàng, khẽ", "Trồng cây ăn quả"),
    ("v59", "익다", "chín (trái cây)", "Trồng cây ăn quả"),
    ("v60", "붉다", "đỏ", "Trồng cây ăn quả"),
    ("v61", "변하다", "biến đổi, thay đổi", "Trồng cây ăn quả"),
    ("v62", "손자국이 남다", "để lại vết tay", "Trồng cây ăn quả"),
    # Từ vựng EPS bổ sung (12 thẻ)
    ("v63", "영양분", "chất dinh dưỡng", "Từ vựng EPS bổ sung"),
    ("v64", "낙엽", "lá rụng", "Từ vựng EPS bổ sung"),
    ("v65", "방지하다", "phòng ngừa, ngăn chặn", "Từ vựng EPS bổ sung"),
    ("v66", "모종삽", "xẻng nhỏ trồng cây", "Từ vựng EPS bổ sung"),
    ("v67", "스마트팜", "nông trại thông minh", "Từ vựng EPS bổ sung"),
    ("v68", "생산성", "năng suất", "Từ vựng EPS bổ sung"),
    ("v69", "노동력", "sức lao động", "Từ vựng EPS bổ sung"),
    ("v70", "절감하다", "tiết kiệm, cắt giảm", "Từ vựng EPS bổ sung"),
    ("v71", "수확량", "sản lượng thu hoạch", "Từ vựng EPS bổ sung"),
    ("v72", "품질", "chất lượng", "Từ vựng EPS bổ sung"),
    ("v73", "최적화하다", "tối ưu hóa", "Từ vựng EPS bổ sung"),
    ("v74", "보급", "phổ biến, nhân rộng", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-(으)ㄹ까 하다' & '-지 말고'
GRAMMAR_ITEMS = [
    ("g01", "Thời tiết lạnh nên hôm nay tôi định ăn món gì ấm nóng. (먹다)", "날씨가 추우니까 오늘은 따뜻한 음식을 먹을까 해요.", "먹다 có 받침 ㄱ -> -을까 해요"),
    ("g02", "Ngày mai tôi tính gieo hạt ngoài ruộng. (뿌리다)", "내일은 밭에 씨앗을 뿌릴까 해요.", "뿌리다 không 받침 -> -ㄹ까 해요"),
    ("g03", "Tôi định dọn dẹp xưởng làm việc. (하다)", "저는 작업장 청소를 할까 해요.", "하다 không 받침 -> -ㄹ까 해요"),
    ("g04", "Buổi chiều tôi tính hái dưa leo. (따다)", "오후에 오이를 딸까 해요.", "따다 không 받침 -> -ㄹ까 해요"),
    ("g05", "Ngày mai tôi định trồng cây con ngoài ruộng. (심다)", "내일은 밭에 모종을 심을까 해요.", "심다 có 받침 ㅁ -> -을까 해요"),
    ("g06", "Tôi tính mua khay gieo hạt. (사다)", "파종 상자를 살까 해요.", "사다 không 받침 -> -ㄹ까 해요"),
    ("g07", "Cuối tuần tôi định lắp nhà kính. (설치하다)", "주말에 비닐하우스를 설치할까 해요.", "설치하다 không 받침 -> -ㄹ까 해요"),
    ("g08", "Tôi tính chở phân bón bằng xe đẩy. (옮기다)", "비료를 수레로 옮길까 해요.", "옮기다 không 받침 -> -ㄹ까 해요"),
    ("g09", "Đừng cho táo vào thùng mà hãy phân loại trước đi. (담다)", "사과를 상자에 담지 말고 분류 작업부터 하세요.", "Động từ + -지 말고"),
    ("g10", "Hôm nay lạnh quá nên đừng làm việc mà nghỉ thôi. (하다)", "오늘은 너무 추우니까 작업을 하지 말고 쉽시다.", "Động từ + -지 말고"),
    ("g11", "Vì nóng nên đừng tắt điều hòa mà hãy bật để đó. (끄다)", "더우니까 에어컨을 끄지 말고 켜 두세요.", "Động từ + -지 말고"),
    ("g12", "Đừng để dưa vàng ở đó mà hãy chuyển sang bên kia đi. (두다)", "참외를 거기에 두지 말고 저쪽으로 옮기세요.", "Động từ + -지 말고"),
    ("g13", "Đừng trèo lên thang mà hãy đứng ở dưới hái. (올라가다)", "사다리에 올라가지 말고 아래에서 따세요.", "Động từ + -지 말고"),
    ("g14", "Rễ sâu nên đừng nhổ bằng tay mà hãy dùng cuốc nhỏ. (뽑다)", "뿌리가 깊으니까 손으로 뽑지 말고 호미를 사용하세요.", "Động từ + -지 말고"),
    ("g15", "Đừng hái đào xanh mà chỉ hái đào đỏ thôi. (따다)", "초록색 복숭아는 따지 말고 붉은 복숭아만 따세요.", "Động từ + -지 말고"),
]

# Tab 4: 14 câu bẫy chia đuôi '-을까 하다' vs '-ㄹ까 하다'
PARTICLE_ITEMS = [
    ("1", "집에서 책을 좀 읽( ? ) 해요. [읽다]", "-을까 하다", "읽다 có 받침 ㄺ -> 읽을까 해요."),
    ("2", "오늘은 따뜻한 음식을 먹( ? ) 해요. [먹다]", "-을까 하다", "먹다 có 받침 ㄱ -> 먹을까 해요."),
    ("3", "내일은 밭에 모종을 심( ? ) 해요. [심다]", "-을까 하다", "심다 có 받침 ㅁ -> 심을까 해요."),
    ("4", "오전에는 배추를 뽑( ? ) 해요. [뽑다]", "-을까 하다", "뽑다 có 받침 ㅂ -> 뽑을까 해요."),
    ("5", "과일을 먼저 물로 씻( ? ) 해요. [씻다]", "-을까 하다", "씻다 có 받침 ㅅ -> 씻을까 해요."),
    ("6", "바람이 불어서 문을 닫( ? ) 해요. [닫다]", "-을까 하다", "닫다 có 받침 ㄷ -> 닫을까 해요."),
    ("7", "상자에 귤을 넣( ? ) 해요. [넣다]", "-을까 하다", "넣다 có 받침 ㅎ -> 넣을까 해요."),
    ("8", "피곤해서 일찍 자( ? ) 해요. [자다]", "-ㄹ까 하다", "자다 không 받침 -> 잘까 해요."),
    ("9", "더워서 창문을 열( ? ) 해요. [열다]", "-ㄹ까 하다", "열다 có 받침 ㄹ -> 열까 해요."),
    ("10", "오후에는 오이를 따( ? ) 해요. [따다]", "-ㄹ까 하다", "따다 không 받침 -> 딸까 해요."),
    ("11", "파종 상자를 더 사( ? ) 해요. [사다]", "-ㄹ까 하다", "사다 không 받침 -> 살까 해요."),
    ("12", "호미로 감자를 캐( ? ) 해요. [캐다]", "-ㄹ까 하다", "캐다 không 받침 -> 캘까 해요."),
    ("13", "낫으로 벼를 베( ? ) 해요. [베다]", "-ㄹ까 하다", "베다 không 받침 -> 벨까 해요."),
    ("14", "곧 모내기를 해서 논에 물을 대( ? ) 해요. [대다]", "-ㄹ까 하다", "대다 không 받침 -> 댈까 해요."),
]

# Tab 5: 8 câu Thi thử Đọc hiểu EPS-TOPIK (khớp 100% với data.js)
READING_ITEMS = [
    ("1", "② 고추를 따고 있습니다.", "고추를 따고 있습니다 là đang hái ớt (hình 2). Hình 1 là đang phủ bạt nilon, 3 là đang nhổ cải thảo, 4 là đang phun thuốc trừ sâu."),
    ("2", "③ 거름", "Để đất có nhiều chất dinh dưỡng (영양분) giúp cây con lớn khỏe mạnh trước khi trồng, người ta bón phân (거름을 뿌리다)."),
    ("3", "③ 씌우면", "Nếu bọc túi cho nho (포도에 봉지를 씌우면) thì thuốc trừ sâu không dính vào nho, tránh mưa và ngăn chim ăn."),
    ("4", "② 호미", "Dụng cụ cầm tay dùng ở ruộng để đào khoai lang (고구마를 캐다) hoặc nhổ rễ cỏ dại (잡초의 뿌리를 제거하다) là cuốc nhỏ (호미)."),
    ("5", "④ 스마트팜은 농작물의 성장을 위해 인공지능 기술을 활용합니다.", "Đoạn văn nêu rõ nông trại thông minh sử dụng dữ liệu lớn và công nghệ trí tuệ nhân tạo (인공지능 기술) để tối ưu hóa điều kiện sinh trưởng của nông sản."),
    ("6", "① 내일은 밭에 모종을 심을까 해요.", "심다 có 받침 ㅁ -> 심을까 해요 (đúng). Các câu sai phải sửa thành 딸까 해요, 살까 해요."),
    ("7", "① 따지 말고", "Đừng hái đào xanh mà chỉ hái đào đỏ thôi -> 따지 말고."),
    ("8", "① 낫", "Ở ruộng lúa nước (논), người ta dùng cái liềm (낫) để gặt lúa (벼를 베다)."),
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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 2 — BÀI 45: 농작물 재배 (TRỒNG TRỌT NÔNG SẢN)", align="C", new_x="LMARGIN", new_y="NEXT")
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
    pdf_path = PDF_DIR / "Dap_an_Bai_45_EPS.pdf"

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
    pdf.cell(0, 10, safe_text("PHIẾU TỔNG HỢP ĐÁP ÁN BÀI 45: 농작물 재배"), align="C", new_x="LMARGIN", new_y="NEXT")
    pdf.set_font("ArialVN", "", 10.5)
    pdf.set_text_color(71, 85, 105)
    pdf.cell(0, 6, safe_text("Đầy đủ 5 phần: Nghe - Từ vựng (74 thẻ) - Phản xạ - Bẫy -(으)ㄹ까 하다 - Đọc hiểu CBT"), align="C", new_x="LMARGIN", new_y="NEXT")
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
    section_title("PHẦN 1: LUYỆN NGHE NÔNG CỤ & THAO TÁC TRỒNG TRỌT (12 CÂU)")
    draw_table(
        ["Câu", "Đáp án đúng", "Giải thích"],
        [14, 58, 118],
        [(i + 1, f"{kr} ({vi})", exp) for i, (_, kr, vi, exp) in enumerate(LISTENING_ITEMS)],
    )

    # Phần 2
    section_title(f"PHẦN 2: TRỒNG TRỌT, VƯỜN QUẢ & TỪ VỰNG EPS ({len(VOCAB_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"],
        [12, 48, 74, 56],
        [(i + 1, kr, vi, grp) for i, (_, kr, vi, grp) in enumerate(VOCAB_ITEMS)],
        font_size=8.4,
    )

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-(으)ㄹ까 하다' & '-지 말고' ({len(GRAMMAR_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn & Giải thích"],
        [12, 72, 106],
        [(i + 1, vi, f"{kr}\n({note})") for i, (_, vi, kr, note) in enumerate(GRAMMAR_ITEMS)],
        font_size=8.4,
    )

    # Phần 4
    section_title("PHẦN 4: BẪY CHIA ĐUÔI '-을까 하다' vs '-ㄹ까 하다' (14 CÂU)")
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
    print("DONE! Đã tạo đủ MP3 và PDF cho Bài 45.")


if __name__ == "__main__":
    main()
