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

# Tab 1: 12 câu luyện nghe Biển báo cảnh báo & Biển báo cấm
LISTENING_ITEMS = [
    ("q01", "추락", "ngã từ trên cao", "추락 là cảnh báo ngã từ trên cao xuống (떨어지면 허리나 머리를 다칠 수 있어요)."),
    ("q02", "낙하물", "vật rơi từ trên cao", "낙하물 là cảnh báo vật rơi từ trên cao xuống (위에서 물체가 떨어질 수 있어요)."),
    ("q03", "독성 물질", "chất độc hại", "독성 물질 là cảnh báo chất độc hại, cần cẩn thận khi xử lý."),
    ("q04", "인화 물질", "chất dễ cháy", "인화 물질 là cảnh báo chất dễ cháy (불이 붙을 수 있어요)."),
    ("q05", "미끄러운 표면", "bề mặt trơn trượt", "미끄러운 표면 là cảnh báo bề mặt trơn trượt (바닥이 미끄러워요)."),
    ("q06", "뜨거운 표면", "bề mặt nóng", "뜨거운 표면 là cảnh báo bề mặt nóng, cẩn thận bị bỏng (데다)."),
    ("q07", "통행 금지", "cấm đi lại / qua lại", "통행 금지 là biển cấm đi lại / qua lại (지나가지 마세요)."),
    ("q08", "지게차 접근 금지", "cấm xe nâng tiếp cận", "지게차 접근 금지 là biển cấm xe nâng và xe công nghiệp đi vào."),
    ("q09", "손 삽입 금지", "cấm thò tay vào", "손 삽입 금지 là biển cấm thò tay vào máy móc hoặc vật thể."),
    ("q10", "만지지 마시오", "cấm chạm vào", "만지지 마시오 là biển cấm chạm tay vào."),
    ("q11", "기대지 마시오", "cấm tựa vào", "기대지 마시오 là biển cấm tựa người vào."),
    ("q12", "물로 불을 끄지 마시오", "cấm dùng nước dập lửa", "물로 불을 끄지 마시오 là biển cấm dùng nước để dập lửa."),
]

# Tab 2: 46 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; tuyệt đối không phiên âm ngoặc vuông)
VOCAB_ITEMS = [
    # Biển báo cảnh báo (20 thẻ)
    ("v01", "일반 경고표지", "biển cảnh báo chung", "Biển báo cảnh báo"),
    ("v02", "방사능 물질", "chất phóng xạ", "Biển báo cảnh báo"),
    ("v03", "바닥면 장애물", "chướng ngại vật trên sàn", "Biển báo cảnh báo"),
    ("v04", "추락", "ngã từ trên cao", "Biển báo cảnh báo"),
    ("v05", "전기", "điện (nguy cơ điện giật)", "Biển báo cảnh báo"),
    ("v06", "미끄러운 표면", "bề mặt trơn trượt", "Biển báo cảnh báo"),
    ("v07", "생물학적 위해", "nguy hại sinh học", "Biển báo cảnh báo"),
    ("v08", "지게차와 산업용 운반기계", "xe nâng & máy vận chuyển công nghiệp", "Biển báo cảnh báo"),
    ("v09", "독성 물질", "chất độc hại", "Biển báo cảnh báo"),
    ("v10", "뜨거운 표면", "bề mặt nóng", "Biển báo cảnh báo"),
    ("v11", "인화 물질", "chất dễ cháy", "Biển báo cảnh báo"),
    ("v12", "낙하물", "vật rơi từ trên cao", "Biển báo cảnh báo"),
    ("v13", "미끄럽다", "trơn trượt", "Biển báo cảnh báo"),
    ("v14", "그냥", "chỉ, đơn thuần", "Biển báo cảnh báo"),
    ("v15", "위험하다", "nguy hiểm", "Biển báo cảnh báo"),
    ("v16", "상황", "tình huống", "Biển báo cảnh báo"),
    ("v17", "알리다", "thông báo, cho biết", "Biển báo cảnh báo"),
    ("v18", "취급하다", "xử lý, sử dụng", "Biển báo cảnh báo"),
    ("v19", "데다", "bị bỏng", "Biển báo cảnh báo"),
    ("v20", "떨어지다", "rơi xuống, ngã xuống", "Biển báo cảnh báo"),
    # Biển báo cấm (18 thẻ)
    ("v21", "일반적인 금지표지", "biển cấm chung", "Biển báo cấm"),
    ("v22", "금연", "cấm hút thuốc", "Biển báo cấm"),
    ("v23", "착화 금지", "cấm lửa / nguồn đánh lửa", "Biển báo cấm"),
    ("v24", "통행 금지", "cấm đi lại / qua lại", "Biển báo cấm"),
    ("v25", "장갑을 착용하지 마시오", "cấm đeo găng tay", "Biển báo cấm"),
    ("v26", "물로 불을 끄지 마시오", "cấm dùng nước dập lửa", "Biển báo cấm"),
    ("v27", "손 삽입 금지", "cấm thò tay vào", "Biển báo cấm"),
    ("v28", "지게차 접근 금지", "cấm xe nâng tiếp cận", "Biển báo cấm"),
    ("v29", "스위치 상태 변경 금지", "cấm đổi trạng thái công tắc", "Biển báo cấm"),
    ("v30", "휴대용 그라인더 사용 금지", "cấm dùng máy mài cầm tay", "Biển báo cấm"),
    ("v31", "승강기 승객용 사용 금지", "cấm dùng thang nâng cho người", "Biển báo cấm"),
    ("v32", "야외용 신발 금지", "cấm giày đi ngoài trời", "Biển báo cấm"),
    ("v33", "만지지 마시오", "cấm chạm vào", "Biển báo cấm"),
    ("v34", "기대지 마시오", "cấm tựa vào", "Biển báo cấm"),
    ("v35", "통로", "lối đi lại", "Biển báo cấm"),
    ("v36", "지나가다", "đi ngang qua", "Biển báo cấm"),
    ("v45", "사진 촬영 금지", "cấm chụp ảnh", "Biển báo cấm"),
    ("v46", "달리기 금지", "cấm chạy", "Biển báo cấm"),
    # Từ vựng EPS bổ sung (8 thẻ)
    ("v37", "안내 표지", "biển báo chỉ dẫn / thông báo", "Từ vựng EPS bổ sung"),
    ("v38", "지시 표지", "biển báo hiệu lệnh", "Từ vựng EPS bổ sung"),
    ("v39", "유출되다", "bị rò rỉ, thoát ra ngoài", "Từ vựng EPS bổ sung"),
    ("v40", "감전되다", "bị điện giật", "Từ vựng EPS bổ sung"),
    ("v41", "승강기", "thang máy / thang nâng hàng", "Từ vựng EPS bổ sung"),
    ("v42", "핸드카", "xe đẩy tay", "Từ vựng EPS bổ sung"),
    ("v43", "휴대폰 사용 금지", "cấm sử dụng điện thoại", "Từ vựng EPS bổ sung"),
    ("v44", "식음료 금지", "cấm ăn uống", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-았더니/었더니' & '-아/어 있다'
GRAMMAR_ITEMS = [
    ("g01", "Vào phòng nghỉ thì thấy tổ trưởng đang ở đó. (가다)", "휴게실에 갔더니 반장님이 계셨어요.", "가다 nguyên âm ㅏ -> 갔더니"),
    ("g02", "Giúp đồng nghiệp làm việc thì họ mời tôi ăn cơm. (도와주다)", "동료의 작업을 도와줬더니 밥을 사 줬어요.", "도와주다 -> 도와줬더니"),
    ("g03", "Uống thuốc cảm xong thì thấy buồn ngủ. (먹다)", "감기약을 먹었더니 졸려요.", "먹다 nguyên âm ㅓ -> 먹었더니"),
    ("g04", "Tôi gọi điện thoại thì nghe bảo đang bận. (전화하다)", "전화했더니 바쁘다고 해요.", "하다 -> 했더니"),
    ("g05", "Lau dọn bằng nước xong thì sàn rất trơn trượt. (물청소하다)", "물청소를 했더니 바닥이 아주 미끄러워요.", "하다 -> 했더니"),
    ("g06", "Đi tham gia tập huấn lao động nước ngoài thì họ phát sách cho. (가다)", "외국인 근로자 교육을 받으러 갔더니 책을 주더라고요.", "가다 -> 갔더니"),
    ("g07", "Chạy máy lâu quá thì máy nóng lên. (작동하다)", "기계를 오래 작동했더니 뜨거워졌어요.", "하다 -> 했더니"),
    ("g08", "Đeo găng tay an toàn xong thì an toàn hơn hẳn. (끼다)", "안전장갑을 꼈더니 훨씬 안전해요.", "끼다 nguyên âm ㅣ -> 꼈더니"),
    ("g09", "Hàng tồn kho vẫn còn lại. (남다)", "재고가 아직 남아 있어요.", "남다 tự động từ, nguyên âm ㅏ -> 남아 있다"),
    ("g10", "Cửa phòng nghỉ đang mở sẵn. (열리다)", "휴게실 문이 열려 있어요.", "열리다 tự động từ -> 열려 있다"),
    ("g11", "Ở đằng kia có dán biển báo cấm đi lại. (붙다)", "저기에 통행금지 표지가 붙어 있어요.", "붙다 tự động từ -> 붙어 있다"),
    ("g12", "Bây giờ hàng hóa đã đến nhà kho rồi. (도착하다)", "지금 창고에 물건이 도착해 있어요.", "도착하다 -> 도착해 있다"),
    ("g13", "Đèn ở xưởng làm việc đang bật sẵn. (켜지다)", "작업장 불이 켜져 있어요.", "켜지다 tự động từ -> 켜져 있다"),
    ("g14", "Trên sàn nhà có rơi nhiều rác. (떨어지다)", "바닥에 쓰레기가 많이 떨어져 있어요.", "떨어지다 tự động từ -> 떨어져 있다"),
    ("g15", "Cửa sổ đang đóng từ sáng nay. (닫히다)", "아침부터 창문이 닫혀 있어요.", "닫히다 tự động từ -> 닫혀 있다"),
]

# Tab 4: 14 câu bẫy chia đuôi '-았더니 / -었더니 / -했더니'
PARTICLE_ITEMS = [
    ("1", "휴게실에 ( ? ) 반장님이 계셨어요. (가다)", "-았더니", "가다 nguyên âm ㅏ -> 갔더니."),
    ("2", "공장에 일찍 ( ? ) 아무도 없었어요. (오다)", "-았더니", "오다 nguyên âm ㅗ -> 왔더니."),
    ("3", "바닥을 ( ? ) 아주 깨끗해요. (닦다)", "-았더니", "닦다 nguyên âm ㅏ -> 닦았더니."),
    ("4", "지게차를 ( ? ) 편하게 옮겼어요. (타다)", "-았더니", "타다 nguyên âm ㅏ -> 탔더니."),
    ("5", "감기약을 ( ? ) 졸려요. (먹다)", "-었더니", "먹다 nguyên âm ㅓ -> 먹었더니."),
    ("6", "동료를 ( ? ) 밥을 사 줬어요. (도와주다)", "-었더니", "도와주다 nguyên âm ㅜ -> 도와줬더니."),
    ("7", "안전장갑을 ( ? ) 안전해요. (끼다)", "-었더니", "끼다 nguyên âm ㅣ -> 꼈더니."),
    ("8", "창문을 ( ? ) 시원해요. (열다)", "-었더니", "열다 nguyên âm ㅕ -> 열었더니."),
    ("9", "안전 책을 ( ? ) 표지 의미를 알게 되었어요. (읽다)", "-었더니", "읽다 nguyên âm ㅣ -> 읽었더니."),
    ("10", "따뜻한 물을 ( ? ) 목이 편해요. (마시다)", "-었더니", "마시다 nguyên âm ㅣ -> 마셨더니."),
    ("11", "반장님께 ( ? ) 회의 중이래요. (전화하다)", "-했더니", "하다 -> 전화했더니."),
    ("12", "아침에 ( ? ) 바닥이 미끄러워요. (물청소하다)", "-했더니", "하다 -> 물청소했더니."),
    ("13", "기계를 오래 ( ? ) 표면이 뜨거워요. (작동하다)", "-했더니", "하다 -> 작동했더니."),
    ("14", "스위치를 미리 ( ? ) 문제가 없었어요. (점검하다)", "-했더니", "하다 -> 점검했더니."),
]

# Tab 5: 8 câu Thi thử Đọc hiểu EPS-TOPIK (khớp 100% với data.js)
READING_ITEMS = [
    ("1", "② 경고: 뜨거운 표면", "Biển tam giác vàng có ký hiệu hơi nóng bốc lên cảnh báo bề mặt nóng (뜨거운 표면) -> ② 경고: 뜨거운 표면."),
    ("2", "④ 통행 금지", "Biển tròn đỏ có dấu gạch ngang trắng là biển cấm đi lại / qua lại (통행 금지) -> ④ 통행 금지."),
    ("3", "③ 장갑을 끼면 안 됩니다.", "③ đúng (장갑을 끼면 안 됩니다 = không được đeo găng tay). ① phải là 담배를 피우다; ② 사진을 찍다; ④ 물로 불을 끄다."),
    ("4", "① 피우면", "Biển báo 금연 (cấm hút thuốc) -> 담배를 피우면 안 됩니다 -> ① 피우면."),
    ("5", "② 경고 표지", "Biển báo nhắc nhở chú ý trước để đề phòng nguy hiểm là biển báo cảnh báo (경고 표지) -> ② 경고 표지."),
    ("6", "④ 작업장 문이 열려 있어요.", "④ đúng (tự động từ 열리다 + -어 있다 -> 열려 있어요). ① dùng sai ngoại động từ; ②/③ sai cấu trúc."),
    ("7", "③ 붙어", "Chủ ngữ là 표지가 (tự động từ 붙다 = được dán sẵn) -> 붙어 있어요 -> ③ 붙어."),
    ("8", "① 취급", "독성 물질 (chất độc hại) cần cẩn thận khi xử lý / sử dụng (취급하다) -> ① 취급."),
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
            safe_text("EPS-TOPIK QUYỂN 2 — BÀI 53: 산업 안전 및 보건 표지 (BIỂN BÁO AN TOÀN & VỆ SINH LAO ĐỘNG)"),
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
         .replace("℃", "°C")
    )


def generate_pdf() -> None:
    PDF_DIR.mkdir(parents=True, exist_ok=True)
    pdf_path = PDF_DIR / "Dap_an_Bai_53_EPS.pdf"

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
    pdf.cell(0, 10, safe_text("PHIẾU TỔNG HỢP ĐÁP ÁN BÀI 53: 산업 안전 및 보건 표지"), align="C", new_x="LMARGIN", new_y="NEXT")
    pdf.set_font("ArialVN", "", 10)
    pdf.set_text_color(71, 85, 105)
    pdf.cell(0, 6, safe_text("Đầy đủ 5 phần: Nghe - Từ vựng (46 thẻ) - Phản xạ - Bẫy -았더니/-었더니/-했더니 - Đọc hiểu CBT"), align="C", new_x="LMARGIN", new_y="NEXT")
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
    section_title("PHẦN 1: LUYỆN NGHE BIỂN BÁO CẢNH BÁO & BIỂN BÁO CẤM (12 CÂU)")
    draw_table(
        ["Câu", "Đáp án đúng", "Giải thích"],
        [14, 62, 114],
        [(i + 1, f"{kr} ({vi})", exp) for i, (_, kr, vi, exp) in enumerate(LISTENING_ITEMS)],
    )

    # Phần 2
    section_title(f"PHẦN 2: BIỂN BÁO CẢNH BÁO, CẤM & AN TOÀN LAO ĐỘNG ({len(VOCAB_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"],
        [12, 54, 72, 52],
        [(i + 1, kr, vi, grp) for i, (_, kr, vi, grp) in enumerate(VOCAB_ITEMS)],
        font_size=8.4,
    )

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-았더니/었더니' & '-아/어 있다' ({len(GRAMMAR_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn & Giải thích"],
        [12, 72, 106],
        [(i + 1, vi, f"{kr}\n({note})") for i, (_, vi, kr, note) in enumerate(GRAMMAR_ITEMS)],
        font_size=8.4,
    )

    # Phần 4
    section_title("PHẦN 4: BẪY CHIA ĐUÔI '-았더니 / -었더니 / -했더니' (14 CÂU)")
    draw_table(
        ["Câu", "Câu hỏi", "Đáp án", "Giải thích"],
        [12, 82, 26, 70],
        PARTICLE_ITEMS,
        font_size=8.2,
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
    print("DONE! Đã tạo đủ MP3 và PDF cho Bài 53.")


if __name__ == "__main__":
    main()
