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

# Tab 1: 12 câu luyện nghe Ngành nghề & Quy trình EPS
LISTENING_ITEMS = [
    ("q01", "제조업", "ngành sản xuất (chế tạo)", "제조업 là ngành sản xuất, chế tạo trong nhà máy."),
    ("q02", "건설업", "ngành xây dựng", "건설업 là ngành xây dựng công trình, nhà cửa."),
    ("q03", "농업", "ngành nông nghiệp", "농업 là ngành nông nghiệp trồng trọt ngũ cốc, rau củ, trái cây."),
    ("q04", "축산업", "ngành chăn nuôi", "축산업 là ngành chăn nuôi gia súc, gia cầm."),
    ("q05", "어업", "ngành ngư nghiệp", "어업 là ngành ngư nghiệp, đánh bắt thủy hải sản."),
    ("q06", "조선업", "ngành đóng tàu", "조선업 là ngành đóng tàu (배를 만드는 업종)."),
    ("q07", "임업", "ngành lâm nghiệp", "임업 là ngành lâm nghiệp, trồng và khai thác rừng."),
    ("q08", "광업", "ngành khai khoáng", "광업 là ngành khai khoáng (đào mỏ, khoáng sản)."),
    ("q09", "기능 시험", "thi kiểm tra tay nghề / thể lực", "기능 시험 là vòng 2 đánh giá tay nghề cơ bản, thể lực và phỏng vấn."),
    ("q10", "구직자 명부 작성 및 송부", "lập & gửi danh sách người tìm việc", "구직자 명부 작성 및 송부 là lập và gửi danh sách người tìm việc đã đỗ sang Hàn Quốc."),
    ("q11", "표준근로계약 체결", "ký hợp đồng lao động chuẩn", "표준근로계약 체결 là ký hợp đồng lao động chuẩn với công ty tại Hàn Quốc."),
    ("q12", "사전 취업 교육", "đào tạo trước khi xuất cảnh", "사전 취업 교육 là khóa đào tạo trước khi xuất cảnh sang Hàn Quốc."),
]

# Tab 2: 38 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; tuyệt đối không phiên âm ngoặc vuông)
VOCAB_ITEMS = [
    # Ngành nghề EPS (13 thẻ)
    ("v01", "제조업", "ngành sản xuất (chế tạo)", "Ngành nghề EPS"),
    ("v02", "건설업", "ngành xây dựng", "Ngành nghề EPS"),
    ("v03", "농업", "ngành nông nghiệp", "Ngành nghề EPS"),
    ("v04", "축산업", "ngành chăn nuôi", "Ngành nghề EPS"),
    ("v05", "어업", "ngành ngư nghiệp", "Ngành nghề EPS"),
    ("v06", "조선업", "ngành đóng tàu", "Ngành nghề EPS"),
    ("v07", "임업", "ngành lâm nghiệp", "Ngành nghề EPS"),
    ("v08", "광업", "ngành khai khoáng", "Ngành nghề EPS"),
    ("v09", "서비스업", "ngành dịch vụ", "Ngành nghề EPS"),
    ("v10", "호텔·콘도업", "ngành khách sạn & căn hộ nghỉ dưỡng", "Ngành nghề EPS"),
    ("v11", "음식서비스업", "ngành dịch vụ ăn uống", "Ngành nghề EPS"),
    ("v12", "업종", "loại ngành nghề", "Ngành nghề EPS"),
    ("v13", "가산점", "điểm cộng", "Ngành nghề EPS"),
    # Quy trình tuyển dụng (13 thẻ)
    ("v14", "1차 평가", "đánh giá vòng 1", "Quy trình tuyển dụng"),
    ("v15", "한국어능력시험", "kỳ thi năng lực tiếng Hàn", "Quy trình tuyển dụng"),
    ("v16", "2차 평가", "đánh giá vòng 2", "Quy trình tuyển dụng"),
    ("v17", "기능 시험", "thi kiểm tra tay nghề / thể lực", "Quy trình tuyển dụng"),
    ("v18", "구직자 명부 작성 및 송부", "lập & gửi danh sách người tìm việc", "Quy trình tuyển dụng"),
    ("v19", "표준근로계약 체결", "ký hợp đồng lao động chuẩn", "Quy trình tuyển dụng"),
    ("v20", "사전 취업 교육", "đào tạo trước khi xuất cảnh", "Quy trình tuyển dụng"),
    ("v21", "입국 및 취업 교육", "đào tạo sau khi nhập cảnh", "Quy trình tuyển dụng"),
    ("v22", "사업장 배치", "bố trí / phân công nơi làm việc", "Quy trình tuyển dụng"),
    ("v23", "비자", "thị thực (visa)", "Quy trình tuyển dụng"),
    ("v24", "신입 사원", "nhân viên mới", "Quy trình tuyển dụng"),
    ("v25", "공지", "thông báo", "Quy trình tuyển dụng"),
    ("v26", "훨씬", "hơn hẳn, nhiều hơn", "Quy trình tuyển dụng"),
    # Chế độ & Từ vựng EPS bổ sung (12 thẻ)
    ("v27", "고용노동부", "Bộ Việc làm và Lao động", "Chế độ & Từ vựng EPS bổ sung"),
    ("v28", "한국산업인력공단", "Cơ quan Phát triển Nguồn nhân lực Hàn Quốc (HRD Korea)", "Chế độ & Từ vựng EPS bổ sung"),
    ("v29", "재고용", "tái tuyển dụng (gia hạn hợp đồng)", "Chế độ & Từ vựng EPS bổ sung"),
    ("v30", "재입국 특례", "diện đặc lệ tái nhập cảnh", "Chế độ & Từ vựng EPS bổ sung"),
    ("v31", "사업장 변경", "chuyển nơi làm việc", "Chế độ & Từ vựng EPS bổ sung"),
    ("v32", "고용복지플러스센터", "Trung tâm Việc làm và Phúc lợi", "Chế độ & Từ vựng EPS bổ sung"),
    ("v33", "임금 체불", "nợ lương, chậm trả lương", "Chế độ & Từ vựng EPS bổ sung"),
    ("v34", "휴업", "tạm ngừng hoạt động (công ty)", "Chế độ & Từ vựng EPS bổ sung"),
    ("v35", "폐업", "đóng cửa / giải thể (công ty)", "Chế độ & Từ vựng EPS bổ sung"),
    ("v36", "선발 시험", "kỳ thi tuyển chọn", "Chế độ & Từ vựng EPS bổ sung"),
    ("v37", "합격하다", "thi đậu, trúng tuyển", "Chế độ & Từ vựng EPS bổ sung"),
    ("v38", "떨어지다", "thi rớt, trượt", "Chế độ & Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-는/(으)ㄴ 줄 알았다, 몰랐다' & '-게 되다'
GRAMMAR_ITEMS = [
    ("g01", "Tôi không biết việc giao hàng được tính vào ngành dịch vụ. (포함되다)", "택배 일이 서비스업에 포함되는 줄 몰랐어요.", "Động từ hiện tại -> -는 줄 몰랐어요"),
    ("g02", "Tôi cứ tưởng anh Carlo đăng ký ngành đóng tàu. (신청하다)", "칼로 씨가 조선업을 신청한 줄 알았어요.", "Động từ quá khứ -> -ㄴ 줄 알았어요"),
    ("g03", "Tôi không biết mùa hè Hàn Quốc nóng đến thế. (덥다)", "한국의 여름이 이렇게 더운 줄 몰랐어요.", "Tính từ bất quy tắc ㅂ -> 더운 줄 몰랐어요"),
    ("g04", "Mải làm việc nên tôi không biết đã đến giờ ăn trưa rồi. (되다)", "일하느라고 벌써 점심시간이 된 줄 몰랐어요.", "Quá khứ -> 된 줄 몰랐어요"),
    ("g05", "Lúc nãy ồn quá nên tôi không biết tổ trưởng gọi mình. (부르다)", "아까는 너무 시끄러워서 반장님이 저를 부르는 줄 몰랐어요.", "Hiện tại -> 부르는 줄 몰랐어요"),
    ("g06", "Không thấy bạn Aziza nên tôi tưởng hôm nay bạn về sớm. (퇴근하다)", "아지자 씨가 안 보여서 오늘은 일찍 퇴근한 줄 알았어요.", "Quá khứ -> 퇴근한 줄 알았어요"),
    ("g07", "Thùng không to lắm nên tôi không biết nó nặng thế này. (무겁다)", "상자가 크지 않아서 이렇게 무거운 줄 몰랐어요.", "Tính từ bất quy tắc ㅂ -> 무거운 줄 몰랐어요"),
    ("g08", "Tôi không biết trong danh sách có cả ngành xây dựng. (있다)", "건설업이 있는 줄 몰랐어요.", "있다 -> 있는 줄 몰랐어요"),
    ("g09", "Tôi đã chuyển sang sống ở phòng cạnh bạn Dian. (살다)", "디안 씨 옆 방에서 살게 되었어요.", "Thay đổi khách quan -> -게 되었어요"),
    ("g10", "Tôi được làm việc cùng công ty với bạn Phương. (일하다)", "프엉 씨하고 같은 회사에서 일하게 되었어요.", "Thay đổi khách quan -> -게 되었어요"),
    ("g11", "Sau khi đến Hàn Quốc tôi hiểu biết thêm nhiều về Hàn Quốc. (알다)", "한국에 온 후 한국에 대해 더 많이 알게 되었습니다.", "Thay đổi khách quan -> -게 되었습니다"),
    ("g12", "Khóa đào tạo trước xuất cảnh xong nên tôi bắt đầu làm việc. (시작하다)", "사전 취업 교육이 모두 끝나서 일을 시작하게 되었어요.", "Thay đổi khách quan -> -게 되었어요"),
    ("g13", "Nhờ học đào tạo an toàn ở công ty nên tôi đã biết quy tắc an toàn. (알다)", "회사에서 안전 교육을 받아서 안전 수칙을 알게 되었어요.", "Thay đổi khách quan -> -게 되었어요"),
    ("g14", "Bạn cùng phòng về quê nên tôi ở phòng một mình. (쓰다)", "룸메이트가 고향으로 돌아가서 혼자 방을 쓰게 되었어요.", "Thay đổi khách quan -> -게 되었어요"),
    ("g15", "Đậu kỳ thi EPS-TOPIK nên tôi có cơ hội làm việc ở Hàn Quốc. (얻다)", "한국어능력시험에 합격해서 한국에서 일할 기회를 얻게 되었어요.", "Thay đổi khách quan -> -게 되었어요"),
]

# Tab 4: 14 câu bẫy '-는 줄' vs '-(으)ㄴ 줄'
PARTICLE_ITEMS = [
    ("1", "지금 밖에 비가 오( ? ) 몰랐어요. [오다]", "-는 줄", "[오다 - hiện tại] Động từ hiện tại -> 오는 줄."),
    ("2", "건설업이 있( ? ) 몰랐어요. [있다]", "-는 줄", "[있다] 있다 -> 있는 줄."),
    ("3", "택배 일이 서비스업에 포함되( ? ) 몰랐어요. [포함되다]", "-는 줄", "[포함되다 - hiện tại] Động từ hiện tại -> 포함되는 줄."),
    ("4", "반장님이 저를 부르( ? ) 몰랐어요. [부르다]", "-는 줄", "[부르다 - hiện tại] Động từ hiện tại -> 부르는 줄."),
    ("5", "요즘 조선업에서 사람을 많이 뽑( ? ) 몰랐어요. [뽑다]", "-는 줄", "[뽑다 - hiện tại] Động từ hiện tại -> 뽑는 줄."),
    ("6", "친구가 아직 집에 없( ? ) 몰랐어요. [없다]", "-는 줄", "[없다] 없다 -> 없는 줄."),
    ("7", "칼로 씨가 조선업을 신청하( ? ) 알았어요. [신청하다]", "-(으)ㄴ 줄", "[신청하다 - quá khứ] Động từ quá khứ -> 신청한 줄."),
    ("8", "벌써 점심시간이 되( ? ) 몰랐어요. [되다]", "-(으)ㄴ 줄", "[되다 - quá khứ] Động từ quá khứ -> 된 줄."),
    ("9", "아지자 씨가 일찍 퇴근하( ? ) 알았어요. [퇴근하다]", "-(으)ㄴ 줄", "[퇴근하다 - quá khứ] Động từ quá khứ -> 퇴근한 줄."),
    ("10", "한국의 여름이 이렇게 덥( ? ) 몰랐어요. [덥다]", "-(으)ㄴ 줄", "[덥다 - tính từ] Bất quy tắc ㅂ -> 더운 줄."),
    ("11", "상자가 이렇게 무겁( ? ) 몰랐어요. [무겁다]", "-(으)ㄴ 줄", "[무겁다 - tính từ] Bất quy tắc ㅂ -> 무거운 줄."),
    ("12", "작업장이 이렇게 더럽( ? ) 몰랐어요. [더럽다]", "-(으)ㄴ 줄", "[더럽다 - tính từ] Bất quy tắc ㅂ -> 더러운 줄."),
    ("13", "왕민 씨가 키가 작( ? ) 몰랐어요. [작다]", "-(으)ㄴ 줄", "[작다 - tính từ] Tính từ có 받침 -> 작은 줄."),
    ("14", "기숙사가 회사에서 멀( ? ) 알았어요. [멀다]", "-(으)ㄴ 줄", "[멀다 - tính từ] Lược ㄹ -> 먼 줄."),
]

# Tab 5: 8 câu Thi thử Đọc hiểu EPS-TOPIK (khớp 100% với data.js)
READING_ITEMS = [
    ("1", "② 지금 밖에 비가 오는 줄 몰랐어요.", "② đúng: động từ hiện tại 오다 -> 오는 줄 몰랐어요. (① 더럽다 bất quy tắc ㅂ phải là 더러운 줄; ③ quá khứ phải là 된 줄; ④ tính từ 작다 phải là 작은 줄)."),
    ("2", "② 조선업", "배를 만드는 회사 (công ty đóng tàu) -> ② 조선업."),
    ("3", "③ 이 시험은 사흘 동안 접수가 가능합니다.", "③ đúng: thời gian đăng ký từ 13/9 đến 15/9 (13, 14, 15 = 사흘 / 3 ngày). (① 23/9 là ngày thông báo; ② thi ở Trung Quốc; ④ 26/9 là ngày thi)."),
    ("4", "② 농업", "Ngành trồng trọt ngũ cốc, rau củ, trái cây (곡식이나 채소, 과일을 재배하는 업종) -> ② 농업."),
    ("5", "③ 지원자들은 시험에 통과해야 한국에서 일할 기회를 얻을 수 있습니다.", "③ đúng: ứng viên phải vượt qua kỳ thi tuyển chọn (선발 시험을 통과한 지원자) mới có thể ký hợp đồng và nhận visa làm việc tại Hàn Quốc. (① ký hợp đồng trước khi nhận visa/nhập cảnh; ② tuyển lao động từ nước sở tại; ④ được bảo vệ quyền lợi bình đẳng với người Hàn)."),
    ("6", "① 한국에 일하러 가게 되었어요.", "① đúng: cấu trúc -게 되다 (được đi làm ở Hàn Quốc). (② sai vì phải là -게; ③ bất quy tắc ㅂ phải là 더운 줄; ④ lược ㄹ phải là 먼 줄)."),
    ("7", "① 일을 시작", "Kết thúc khóa đào tạo trước xuất cảnh thì từ tuần sau bắt đầu làm việc -> ① 일을 시작하게 되었어요."),
    ("8", "① 사업장 변경", "Khi công ty tạm ngừng hoạt động hoặc đóng cửa nên khó làm việc bình thường thì có thể đăng ký chuyển nơi làm việc -> ① 사업장 변경."),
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
        "-af", "adelay=200|200,apad=pad_dur=0.25",
        "-c:a", "libmp3lame",
        "-b:a", "96k",
        str(output_path),
    ]
    subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)


async def synth_one(file_id: str, raw_text: str, voice: str) -> None:
    text = clean_tts_text(raw_text)
    raw_path = AUDIO_DIR / f"_{file_id}_raw.mp3"
    final_path = AUDIO_DIR / f"{file_id}.mp3"

    communicate = edge_tts.Communicate(text, voice, rate=RATE)
    await communicate.save(str(raw_path))
    pad_audio_with_ffmpeg(raw_path, final_path)
    if raw_path.exists():
        raw_path.unlink()
    print(f"[MP3] {final_path.name} ({voice}): {text}")


async def generate_all_audio() -> None:
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    jobs = []
    for idx, (fid, kr, _, _) in enumerate(LISTENING_ITEMS, start=1):
        jobs.append((fid, kr, VOICE_FEMALE if idx % 2 == 1 else VOICE_MALE))
    for idx, (fid, kr, _, _) in enumerate(VOCAB_ITEMS, start=1):
        jobs.append((fid, kr, VOICE_FEMALE if idx % 2 == 1 else VOICE_MALE))
    for idx, (fid, _, kr, _) in enumerate(GRAMMAR_ITEMS, start=1):
        jobs.append((fid, kr, VOICE_FEMALE if idx % 2 == 1 else VOICE_MALE))

    sem = asyncio.Semaphore(5)

    async def runner(item):
        async with sem:
            await synth_one(*item)

    await asyncio.gather(*(runner(j) for j in jobs))


class LessonPDF(FPDF):
    def header(self):
        self.set_font("ArialVN", "B", 11)
        self.set_text_color(29, 78, 216)
        self.cell(
            0, 8,
            safe_text("EPS-TOPIK QUYỂN 2 — BÀI 57: 고용허가제 (HỆ THỐNG CẤP PHÉP LAO ĐỘNG)"),
            align="C", new_x="LMARGIN", new_y="NEXT",
        )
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
         .replace("·", "/")
         .replace("℃", "°C")
    )


def generate_pdf() -> None:
    PDF_DIR.mkdir(parents=True, exist_ok=True)
    pdf_path = PDF_DIR / "Dap_an_Bai_57_EPS.pdf"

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
    pdf.set_font("ArialVN", "B", 15)
    pdf.set_text_color(15, 23, 42)
    pdf.cell(0, 10, safe_text("PHIẾU TỔNG HỢP ĐÁP ÁN BÀI 57: 고용허가제"), align="C", new_x="LMARGIN", new_y="NEXT")
    pdf.set_font("ArialVN", "", 10)
    pdf.set_text_color(71, 85, 105)
    pdf.cell(0, 6, safe_text("Đầy đủ 5 phần: Nghe - Từ vựng (38 thẻ) - Phản xạ - Bẫy -는 줄 / -(으)ㄴ 줄 - Đọc hiểu CBT"), align="C", new_x="LMARGIN", new_y="NEXT")
    pdf.ln(5)

    def section_title(title: str):
        pdf.set_fill_color(239, 246, 255)
        pdf.set_text_color(30, 58, 138)
        pdf.set_font("ArialVN", "B", 11)
        pdf.cell(0, 8, f"  {safe_text(title)}", fill=True, new_x="LMARGIN", new_y="NEXT")
        pdf.ln(2)

    def draw_table(headers, col_widths, rows, font_size=8.6):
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
    section_title("PHẦN 1: LUYỆN NGHE NGÀNH NGHỀ & QUY TRÌNH EPS (12 CÂU)")
    draw_table(
        ["Câu", "Đáp án đúng", "Giải thích"],
        [14, 62, 114],
        [(i + 1, f"{kr} ({vi})", exp) for i, (_, kr, vi, exp) in enumerate(LISTENING_ITEMS)],
    )

    # Phần 2
    section_title(f"PHẦN 2: NGÀNH NGHỀ, QUY TRÌNH & CHẾ ĐỘ EPS ({len(VOCAB_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"],
        [12, 54, 68, 56],
        [(i + 1, kr, vi, grp) for i, (_, kr, vi, grp) in enumerate(VOCAB_ITEMS)],
        font_size=8.4,
    )

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-는/(으)ㄴ 줄 알았다, 몰랐다' & '-게 되다' ({len(GRAMMAR_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn & Giải thích"],
        [12, 72, 106],
        [(i + 1, vi, f"{kr}\n({note})") for i, (_, vi, kr, note) in enumerate(GRAMMAR_ITEMS)],
        font_size=8.4,
    )

    # Phần 4
    section_title("PHẦN 4: BẪY '-는 줄' VS '-(으)ㄴ 줄' (14 CÂU)")
    draw_table(
        ["Câu", "Câu hỏi", "Đáp án", "Giải thích"],
        [12, 74, 24, 80],
        PARTICLE_ITEMS,
        font_size=8.1,
    )

    # Phần 5
    section_title("PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 CÂU)")
    draw_table(
        ["Câu", "Đáp án đúng", "Giải thích"],
        [12, 68, 110],
        READING_ITEMS,
        font_size=8.4,
    )

    pdf.output(str(pdf_path))
    print(f"[PDF] {pdf_path}")


def main():
    asyncio.run(generate_all_audio())
    generate_pdf()
    print("DONE! Đã tạo đủ MP3 và PDF cho Bài 57.")


if __name__ == "__main__":
    main()
