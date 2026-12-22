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

# Tab 1: 12 câu luyện nghe Bệnh viện & Bộ phận cơ thể
LISTENING_ITEMS = [
    ("q01", "진료를 받다", "được bác sĩ khám bệnh", "진료를 받다 nghĩa là được bác sĩ khám bệnh, khác với 치료를 받다 (được điều trị)."),
    ("q02", "치료를 받다", "được điều trị", "치료를 받다 nghĩa là được điều trị vết thương/bệnh."),
    ("q03", "주사를 맞다", "được/bị tiêm thuốc", "주사를 맞다 nghĩa là được/bị tiêm thuốc (phía bệnh nhân)."),
    ("q04", "수술을 받다", "được phẫu thuật/mổ", "수술을 받다 là được phẫu thuật/mổ."),
    ("q05", "처방전", "đơn thuốc", "처방전 là đơn thuốc do bác sĩ kê để ra hiệu thuốc mua thuốc."),
    ("q06", "신분증", "giấy tờ tùy thân / thẻ căn cước", "신분증 là giấy tờ tùy thân / thẻ căn cước."),
    ("q07", "손목", "cổ tay", "손목 nghĩa là cổ tay (손 = tay, 목 = cổ), khác với 발목 (cổ chân)."),
    ("q08", "발목", "cổ chân", "발목 nghĩa là cổ chân (발 = chân, 목 = cổ)."),
    ("q09", "허리", "thắt lưng", "허리 nghĩa là thắt lưng, khác với 다리 (chân) và 머리 (đầu)."),
    ("q10", "다리", "cẳng chân", "다리 nghĩa là cẳng chân."),
    ("q11", "이", "răng", "이 nghĩa là răng, khác với 귀 (tai)."),
    ("q12", "귀", "tai", "귀 nghĩa là tai."),
]

# Tab 2: 63 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ)
VOCAB_ITEMS = [
    # Đăng ký & Khám chữa bệnh (23 thẻ)
    ("v01", "접수를 하다", "làm thủ tục đăng ký", "Đăng ký & Khám chữa bệnh"),
    ("v02", "기다리다", "chờ đợi", "Đăng ký & Khám chữa bệnh"),
    ("v03", "체온을 재다", "đo thân nhiệt", "Đăng ký & Khám chữa bệnh"),
    ("v04", "엑스레이를 찍다", "chụp X-quang", "Đăng ký & Khám chữa bệnh"),
    ("v05", "약", "thuốc", "Đăng ký & Khám chữa bệnh"),
    ("v06", "처방전", "đơn thuốc", "Đăng ký & Khám chữa bệnh"),
    ("v07", "신분증", "giấy tờ tùy thân / thẻ căn cước", "Đăng ký & Khám chữa bệnh"),
    ("v08", "진료를 하다", "khám bệnh (bác sĩ)", "Đăng ký & Khám chữa bệnh"),
    ("v09", "진료를 받다", "được khám bệnh (bệnh nhân)", "Đăng ký & Khám chữa bệnh"),
    ("v10", "치료를 하다", "điều trị (bác sĩ)", "Đăng ký & Khám chữa bệnh"),
    ("v11", "치료를 받다", "được điều trị (bệnh nhân)", "Đăng ký & Khám chữa bệnh"),
    ("v12", "주사를 놓다", "tiêm thuốc (bác sĩ/y tá)", "Đăng ký & Khám chữa bệnh"),
    ("v13", "주사를 맞다", "được/bị tiêm thuốc (bệnh nhân)", "Đăng ký & Khám chữa bệnh"),
    ("v14", "수술을 하다", "phẫu thuật (bác sĩ)", "Đăng ký & Khám chữa bệnh"),
    ("v15", "수술을 받다", "được phẫu thuật (bệnh nhân)", "Đăng ký & Khám chữa bệnh"),
    ("v16", "처방을 하다", "kê đơn thuốc (bác sĩ)", "Đăng ký & Khám chữa bệnh"),
    ("v17", "처방을 받다", "nhận đơn thuốc (bệnh nhân)", "Đăng ký & Khám chữa bệnh"),
    ("v18", "저희", "chúng tôi (khiêm nhường)", "Đăng ký & Khám chữa bệnh"),
    ("v19", "처음", "lần đầu", "Đăng ký & Khám chữa bệnh"),
    ("v20", "전화번호", "số điện thoại", "Đăng ký & Khám chữa bệnh"),
    ("v21", "보호자", "người bảo hộ", "Đăng ký & Khám chữa bệnh"),
    ("v22", "진료실", "phòng khám", "Đăng ký & Khám chữa bệnh"),
    ("v23", "부르다", "gọi", "Đăng ký & Khám chữa bệnh"),
    # Cơ thể & Triệu chứng (28 thẻ)
    ("v24", "머리", "đầu", "Cơ thể & Triệu chứng"),
    ("v25", "얼굴", "mặt", "Cơ thể & Triệu chứng"),
    ("v26", "눈", "mắt", "Cơ thể & Triệu chứng"),
    ("v27", "귀", "tai", "Cơ thể & Triệu chứng"),
    ("v28", "코", "mũi", "Cơ thể & Triệu chứng"),
    ("v29", "입", "miệng", "Cơ thể & Triệu chứng"),
    ("v30", "이", "răng", "Cơ thể & Triệu chứng"),
    ("v31", "가슴", "ngực", "Cơ thể & Triệu chứng"),
    ("v32", "어깨", "vai", "Cơ thể & Triệu chứng"),
    ("v33", "팔", "cánh tay", "Cơ thể & Triệu chứng"),
    ("v34", "손", "bàn tay", "Cơ thể & Triệu chứng"),
    ("v35", "손목", "cổ tay", "Cơ thể & Triệu chứng"),
    ("v36", "손가락", "ngón tay", "Cơ thể & Triệu chứng"),
    ("v37", "허리", "thắt lưng", "Cơ thể & Triệu chứng"),
    ("v38", "배", "bụng", "Cơ thể & Triệu chứng"),
    ("v39", "몸", "cơ thể", "Cơ thể & Triệu chứng"),
    ("v40", "다리", "chân", "Cơ thể & Triệu chứng"),
    ("v41", "무릎", "đầu gối", "Cơ thể & Triệu chứng"),
    ("v42", "발목", "cổ chân", "Cơ thể & Triệu chứng"),
    ("v43", "발", "bàn chân", "Cơ thể & Triệu chứng"),
    ("v44", "감기에 걸리다", "bị cảm lạnh", "Cơ thể & Triệu chứng"),
    ("v45", "머리가 아프다", "đau đầu", "Cơ thể & Triệu chứng"),
    ("v46", "배가 아프다", "đau bụng", "Cơ thể & Triệu chứng"),
    ("v47", "다리를 다치다", "bị thương ở chân", "Cơ thể & Triệu chứng"),
    ("v48", "눈병이 나다", "bị đau mắt", "Cơ thể & Triệu chứng"),
    ("v49", "환자", "bệnh nhân", "Cơ thể & Triệu chứng"),
    ("v50", "운전하다", "lái xe", "Cơ thể & Triệu chứng"),
    ("v51", "차다", "lạnh (đồ uống, nước...)", "Cơ thể & Triệu chứng"),
    # Từ vựng EPS bổ sung (12 thẻ)
    ("v52", "내과", "khoa nội", "Từ vựng EPS bổ sung"),
    ("v53", "정형외과", "khoa chỉnh hình / xương khớp", "Từ vựng EPS bổ sung"),
    ("v54", "치과", "khoa răng / nha khoa", "Từ vựng EPS bổ sung"),
    ("v55", "안과", "khoa mắt", "Từ vựng EPS bổ sung"),
    ("v56", "이비인후과", "khoa tai mũi họng", "Từ vựng EPS bổ sung"),
    ("v57", "피부과", "khoa da liễu", "Từ vựng EPS bổ sung"),
    ("v58", "산부인과", "khoa sản phụ khoa", "Từ vựng EPS bổ sung"),
    ("v59", "소아청소년과", "khoa nhi", "Từ vựng EPS bổ sung"),
    ("v60", "한의원", "phòng khám Đông y", "Từ vựng EPS bổ sung"),
    ("v61", "진료 의뢰서", "giấy chuyển viện", "Từ vựng EPS bổ sung"),
    ("v62", "건강보험증", "thẻ bảo hiểm y tế", "Từ vựng EPS bổ sung"),
    ("v63", "보건소", "trạm y tế địa phương", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-(으)면' & '-지 마세요'
GRAMMAR_ITEMS = [
    ("g01", "Nếu có thời gian thì đá bóng ở công viên. (있다)", "시간이 있으면 공원에서 축구해요.", "있다 có 받침 -> + 으면"),
    ("g02", "Nếu nhận lương thì tôi sẽ khao bữa tối. (받다)", "월급을 받으면 제가 저녁을 살게요.", "받다 có 받침 ㄷ -> + 으면"),
    ("g03", "Nếu đến văn phòng thì hãy gọi điện cho tôi. (도착하다)", "사무실에 도착하면 전화해 주세요.", "도착하다 không có 받침 -> + 면"),
    ("g04", "Nếu gió thổi nhiều thì hãy đóng cửa lại. (불다)", "바람이 많이 불면 문을 닫으세요.", "불다 có 받침 ㄹ -> giữ nguyên ㄹ + 면"),
    ("g05", "Nếu biết số điện thoại Aziza thì cho tôi biết nhé. (알다)", "아지자 씨 전화번호를 알면 가르쳐 주세요.", "알다 có 받침 ㄹ -> giữ nguyên ㄹ + 면"),
    ("g06", "Nếu sống ở ký túc xá thì tiện lợi. (살다)", "기숙사에 살면 편해요.", "살다 có 받침 ㄹ -> giữ nguyên ㄹ + 면"),
    ("g07", "Nếu trời nóng thì hãy mở cửa sổ. (덥다)", "더우면 창문을 여세요.", "덥다 bất quy tắc ㅂ đổi thành 우 -> 더우면"),
    ("g08", "Nếu mệt nhiều thì hãy nghỉ ngơi một chút. (피곤하다)", "많이 피곤하면 좀 쉬세요.", "피곤하다 không có 받침 -> + 면"),
    ("g09", "Đừng ngồi ở đây. (앉다)", "여기에 앉지 마세요.", "Gắn -지 마세요 trực tiếp sau gốc động từ"),
    ("g10", "Đừng đi giày vào trong phòng. (들어가다)", "신발을 신고 방에 들어가지 마세요.", "Gắn -지 마세요 trực tiếp sau gốc động từ"),
    ("g11", "Nếu tuyết rơi nhiều thì đừng đi leo núi. (등산하다)", "눈이 많이 오면 등산하지 마세요.", "Kết hợp -(으)면 với -지 마세요"),
    ("g12", "Nếu đau họng thì đừng nói nhiều. (말을 많이 하다)", "목이 아프면 말을 많이 하지 마세요.", "Kết hợp -(으)면 với -지 마세요"),
    ("g13", "Nếu đau bụng thì đừng ăn đồ cay. (먹다)", "배가 아프면 매운 음식을 먹지 마세요.", "Gắn -지 마세요 sau gốc 먹다"),
    ("g14", "Nếu đau mắt thì đừng xem tivi. (보다)", "눈이 아프면 텔레비전을 보지 마세요.", "Gắn -지 마세요 sau gốc 보다"),
    ("g15", "Nếu hôm nay đã uống rượu rồi thì đừng lái xe. (운전하다)", "오늘 술을 마셨으면 운전하지 마세요.", "Quá khứ 마셨- + -으면 -> 마셨으면; gắn -지 마세요 sau gốc 운전하다"),
]

# Tab 4: 14 câu bẫy chia đuôi điều kiện '-(으)면' (-으면 vs -면)
PARTICLE_ITEMS = [
    ("1", "시간이 있( ? ) 공원에서 축구해요. (있다)", "-으면", "있다 có 받침 ㅆ -> 있으면"),
    ("2", "월급을 받( ? ) 제가 저녁을 살게요. (받다)", "-으면", "받다 có 받침 ㄷ -> 받으면"),
    ("3", "기숙사에 살( ? ) 편해요. (살다)", "-면", "살다 có 받침 ㄹ -> 살면"),
    ("4", "많이 아프( ? ) 병원에 가세요. (아프다)", "-면", "아프다 không có 받침 -> 아프면"),
    ("5", "바람이 많이 불( ? ) 문을 닫으세요. (불다)", "-면", "불다 có 받침 ㄹ -> 불면"),
    ("6", "사무실에 도착하( ? ) 전화해 주세요. (도착하다)", "-면", "도착하다 không có 받침 -> 도착하면"),
    ("7", "밥을 먹( ? ) 약을 드세요. (먹다)", "-으면", "먹다 có 받침 ㄱ -> 먹으면"),
    ("8", "전화번호를 알( ? ) 가르쳐 주세요. (알다)", "-면", "알다 có 받침 ㄹ -> 알면"),
    ("9", "신분증이 없( ? ) 접수를 못 해요. (없다)", "-으면", "없다 có 받침 ㅄ -> 없으면"),
    ("10", "비가 오( ? ) 우산을 쓰세요. (오다)", "-면", "오다 không có 받침 -> 오면"),
    ("11", "책을 읽( ? ) 안경을 쓰세요. (읽다)", "-으면", "읽다 có 받침 ㄺ -> 읽으면"),
    ("12", "기분이 좋( ? ) 노래를 불러요. (좋다)", "-으면", "좋다 có 받침 ㅎ -> 좋으면"),
    ("13", "한국에 가( ? ) 일하고 싶어요. (가다)", "-면", "가다 không có 받침 -> 가면"),
    ("14", "손을 씻( ? ) 밥을 먹어요. (씻다)", "-으면", "씻다 có 받침 ㅅ -> 씻으면"),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "② 가슴", "신체 (cơ thể) liên quan đến ② 가슴 (ngực, bộ phận cơ thể)."),
    ("2", "② 많이 아프면 병원에 가세요.", "② đúng vì 아프다 không có 받침 cộng -면 -> 아프면. ① sai (살다 có 받침 ㄹ -> 살면), ③ sai (덥다 bất quy tắc ㅂ -> 더우면), ④ sai (있다 có 받침 ㅆ -> 있으면)."),
    ("3", "③ 받으려고 합니다", "Chân bị thương và đau nên đến bệnh viện để được điều trị: 치료를 ③ 받으려고 합니다."),
    ("4", "④ 보여 줘야 합니다", "Lần đầu đến bệnh viện ở Hàn Quốc phải xuất trình giấy tờ tùy thân: 신분증을 ④ 보여 줘야 합니다."),
    ("5", "④ 3차 의료기관의 의료비는 의원보다 더 비쌉니다.", "Đoạn văn nêu rõ bệnh viện tuyến 1 gồm phòng khám khu phố (동네 의원) và trạm y tế (보건소), từ tuyến 2 trở lên chi phí y tế đắt hơn tuyến 1 -> ④ đúng. ① sai (동네 의원 là tuyến 1); ② sai (tuyến 2 có từ 30 giường bệnh trở lên); ③ sai (đến trạm y tế tuyến 1 không cần đặt lịch trước)."),
    ("6", "① 하지 마세요", "Đối phương nói đau họng nhiều nên khuyên đừng nói nhiều: 말을 많이 ① 하지 마세요."),
    ("7", "① 방이 더우면 창문을 여세요.", "① đúng vì 덥다 bất quy tắc ㅂ đổi thành 우 -> 더우면. ② sai (덥으면), ③ sai (살다 có 받침 ㄹ -> 살면), ④ sai (phải là 보지 마세요)."),
    ("8", "① 치과", "Đột nhiên đau răng nhiều thì đi ① 치과 (nha khoa / khoa răng). 안과 = khoa mắt, 피부과 = khoa da liễu, 내과 = khoa nội."),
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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 1 (BẢN MỚI) - BÀI 21: 병원", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 21", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE BỆNH VIỆN & BỘ PHẬN CƠ THỂ (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 66, 112])

    # Phần 2
    section_title(f"PHẦN 2: TỪ VỰNG BỆNH VIỆN, CƠ THỂ, TRIỆU CHỨNG & EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 48, 72, 58])

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-(으)면' & '-지 마세요' ({len(GRAMMAR_ITEMS)} THẺ)")
    rows_p3 = [
        (str(i), prompt, kr_back, note)
        for i, (_code, prompt, kr_back, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn", "Giải thích"], rows_p3, [12, 56, 62, 60])

    # Phần 4
    section_title("PHẦN 4: BẪY CHIA ĐUÔI ĐIỀU KIỆN '-(으)면' (-으면 vs -면 - 14 CÂU)")
    rows_p4 = [(num, q, ans, exp) for num, q, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 74, 22, 82])

    # Phần 5
    section_title("PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích chi tiết"], rows_p5, [12, 74, 104])

    out_pdf = PDF_DIR / "Dap_an_Bai_21_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
