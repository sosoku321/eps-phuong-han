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

# Tab 1: 12 câu luyện nghe Ngư cụ & Nuôi trồng thủy sản
LISTENING_ITEMS = [
    ("q01", "그물", "lưới đánh cá", "그물 là lưới đánh cá, khác với 통발 (lồng/bẫy bắt cá) và 뜰채 (vợt vớt cá)."),
    ("q02", "통발", "lồng / bẫy bắt cá", "통발 là lồng/bẫy cá đặt dưới nước để bắt cá, tôm, cua."),
    ("q03", "뜰채", "vợt vớt cá", "뜰채 là vợt vớt cá cầm tay dùng trong ao/bể nuôi hoặc trên tàu."),
    ("q04", "양망기", "máy kéo lưới", "양망기 là máy kéo lưới, dùng khi thu lưới lên tàu."),
    ("q05", "고압 분사기", "máy xịt rửa áp lực cao", "고압 분사기 là máy xịt rửa áp lực cao dùng để vệ sinh lưới (세척하다)."),
    ("q06", "부표", "phao nổi", "부표 là phao nổi dùng để đánh dấu vị trí lưới dưới biển."),
    ("q07", "닻", "mỏ neo", "닻 là mỏ neo giúp giữ tàu đứng yên trên biển."),
    ("q08", "차광막", "bạt che nắng", "차광막 là bạt/tấm lưới lớn dùng để che nắng."),
    ("q09", "바늘대", "kim đan / vá lưới", "바늘대 là kim đan/vá lưới, khác với 낚시 바늘 (lưỡi câu)."),
    ("q10", "낚시 바늘", "lưỡi câu", "낚시 바늘 là lưỡi câu cá."),
    ("q11", "산소 공급기", "máy sục khí oxy", "산소 공급기 là máy sục khí oxy giúp cung cấp oxy cho bể nuôi (수조)."),
    ("q12", "온도계", "nhiệt kế", "온도계 là nhiệt kế dùng để kiểm tra nhiệt độ nước (수온)."),
]

# Tab 2: 51 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; không phiên âm ngoặc vuông)
VOCAB_ITEMS = [
    # Ngư cụ & Đánh bắt ven bờ (21 thẻ)
    ("v01", "그물", "lưới đánh cá", "Ngư cụ & Đánh bắt ven bờ"),
    ("v02", "통발", "lồng / bẫy bắt cá", "Ngư cụ & Đánh bắt ven bờ"),
    ("v03", "양망기", "máy kéo lưới", "Ngư cụ & Đánh bắt ven bờ"),
    ("v04", "밧줄", "dây thừng", "Ngư cụ & Đánh bắt ven bờ"),
    ("v05", "차광막", "bạt che nắng", "Ngư cụ & Đánh bắt ven bờ"),
    ("v06", "닻", "mỏ neo", "Ngư cụ & Đánh bắt ven bờ"),
    ("v07", "부표", "phao nổi", "Ngư cụ & Đánh bắt ven bờ"),
    ("v08", "바늘대", "kim đan / vá lưới", "Ngư cụ & Đánh bắt ven bờ"),
    ("v09", "뜰채", "vợt vớt cá", "Ngư cụ & Đánh bắt ven bờ"),
    ("v10", "바구니", "cái rổ / giỏ", "Ngư cụ & Đánh bắt ven bờ"),
    ("v11", "낚시 바늘", "lưỡi câu", "Ngư cụ & Đánh bắt ven bờ"),
    ("v12", "고압 분사기", "máy xịt rửa áp lực cao", "Ngư cụ & Đánh bắt ven bờ"),
    ("v13", "끌어 올리다", "kéo lên", "Ngư cụ & Đánh bắt ven bờ"),
    ("v14", "세척하다", "rửa sạch", "Ngư cụ & Đánh bắt ven bờ"),
    ("v15", "건조하다", "sấy khô", "Ngư cụ & Đánh bắt ven bờ"),
    ("v16", "말리다", "phơi khô", "Ngư cụ & Đánh bắt ven bờ"),
    ("v17", "수선하다", "vá / sửa lưới", "Ngư cụ & Đánh bắt ven bờ"),
    ("v18", "갑판", "boong tàu", "Ngư cụ & Đánh bắt ven bờ"),
    ("v19", "흔들리다", "rung lắc", "Ngư cụ & Đánh bắt ven bờ"),
    ("v20", "찢어지다", "bị rách", "Ngư cụ & Đánh bắt ven bờ"),
    ("v21", "물고기", "con cá", "Ngư cụ & Đánh bắt ven bờ"),
    # Nuôi trồng thủy sản (18 thẻ)
    ("v22", "양식장", "trại nuôi trồng thủy sản", "Nuôi trồng thủy sản"),
    ("v23", "수조", "bể nuôi", "Nuôi trồng thủy sản"),
    ("v24", "펌프", "máy bơm", "Nuôi trồng thủy sản"),
    ("v25", "어류", "cá (ngành thủy sản)", "Nuôi trồng thủy sản"),
    ("v26", "산소 공급기", "máy sục khí oxy", "Nuôi trồng thủy sản"),
    ("v27", "온도계", "nhiệt kế", "Nuôi trồng thủy sản"),
    ("v28", "어류 상태를 확인하다", "kiểm tra tình trạng cá", "Nuôi trồng thủy sản"),
    ("v29", "사료를 주다", "cho cá ăn", "Nuôi trồng thủy sản"),
    ("v30", "수질을 측정하다", "đo chất lượng nước", "Nuôi trồng thủy sản"),
    ("v31", "어류를 선별하다", "phân loại cá", "Nuôi trồng thủy sản"),
    ("v32", "추가하다", "thêm vào", "Nuôi trồng thủy sản"),
    ("v33", "꼬이다", "bị xoắn", "Nuôi trồng thủy sản"),
    ("v34", "접히다", "bị gập", "Nuôi trồng thủy sản"),
    ("v35", "대비하다", "chuẩn bị đối phó", "Nuôi trồng thủy sản"),
    ("v36", "유통기한", "hạn sử dụng", "Nuôi trồng thủy sản"),
    ("v37", "예비용", "loại dự phòng", "Nuôi trồng thủy sản"),
    ("v38", "산소 농도", "nồng độ oxy", "Nuôi trồng thủy sản"),
    ("v39", "보고하다", "báo cáo", "Nuôi trồng thủy sản"),
    # Từ vựng EPS bổ sung (12 thẻ)
    ("v40", "어구", "ngư cụ", "Từ vựng EPS bổ sung"),
    ("v41", "구명조끼", "áo phao cứu sinh", "Từ vựng EPS bổ sung"),
    ("v42", "선장", "thuyền trưởng", "Từ vựng EPS bổ sung"),
    ("v43", "수온", "nhiệt độ nước", "Từ vựng EPS bổ sung"),
    ("v44", "이물질", "tạp chất, dị vật", "Từ vựng EPS bổ sung"),
    ("v45", "조개류", "loài nhuyễn thể có vỏ", "Từ vựng EPS bổ sung"),
    ("v46", "해조류", "rong biển, tảo biển", "Từ vựng EPS bổ sung"),
    ("v47", "수산물", "thủy sản, hải sản", "Từ vựng EPS bổ sung"),
    ("v48", "굴", "con hàu", "Từ vựng EPS bổ sung"),
    ("v49", "새우", "con tôm", "Từ vựng EPS bổ sung"),
    ("v50", "고부가가치", "giá trị gia tăng cao", "Từ vựng EPS bổ sung"),
    ("v51", "선별 작업", "công việc phân loại", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-는 동안에' & '-기로 하다'
GRAMMAR_ITEMS = [
    ("g01", "Trong lúc máy hoạt động có thể phát sinh tiếng ồn. (작동하다)", "기계가 작동하는 동안에 소음이 발생할 수 있어요.", "Động từ + -는 동안에"),
    ("g02", "Trong lúc tôi kéo dây thừng lên, hãy dọn các ngư cụ khác. (끌어올리다)", "내가 밧줄을 끌어올리는 동안에 다른 어구들을 정리해 주세요.", "Động từ + -는 동안에"),
    ("g03", "Trong lúc rửa lưới, anh Phukam hãy vào kho lấy dây thừng nhé. (세척하다)", "그물을 세척하는 동안에 푸캄 씨는 창고에 가서 밧줄 좀 가져오세요.", "Động từ + -는 동안에"),
    ("g04", "Tôi đã được đào tạo công việc trong suốt một tuần. (일주일)", "일주일 동안 작업 교육을 받았어요.", "Danh từ chỉ thời gian + 동안"),
    ("g05", "Trong lúc lắp đặt phao nổi hãy vệ sinh boong tàu. (설치하다)", "부표를 설치하는 동안에 갑판을 청소하세요.", "Động từ + -는 동안에"),
    ("g06", "Trong lúc sơn chắc sẽ có nhiều mùi lắm. (칠하다)", "페인트를 칠하는 동안에 냄새가 많이 날 거예요.", "Động từ + -는 동안에"),
    ("g07", "Trong lúc vá lưới này hãy chuẩn bị lưới khác để dùng. (수선하다)", "이 그물을 수선하는 동안에 사용할 다른 그물을 준비해 주세요.", "Động từ + -는 동안에"),
    ("g08", "Trong lúc rửa, hãy kiểm tra kỹ lưới xem có chỗ nào rách không. (세척하다)", "세척하는 동안 찢어진 곳이 있는지 그물을 잘 살펴보세요.", "Có thể lược bỏ 에"),
    ("g09", "Tôi đã quyết định sẽ vệ sinh bể nuôi. (청소하다)", "제가 수조를 청소하기로 했어요.", "Quyết định -> -기로 했어요"),
    ("g10", "Chúng tôi đã quyết định tuần sau sẽ lắp máy bơm. (설치하다)", "다음 주에 펌프를 설치하기로 했습니다.", "Kế hoạch -> -기로 했습니다"),
    ("g11", "Chúng tôi đã quyết định hôm nay sẽ kiểm tra máy sục khí oxy. (점검하다)", "오늘 산소 공급기를 점검하기로 했습니다.", "Kế hoạch -> -기로 했습니다"),
    ("g12", "Vì bể nuôi nhiều tạp chất nên chúng tôi đã thống nhất lát nữa sẽ cùng vệ sinh bể nuôi. (청소하다)", "수조에 이물질이 많아서 이따가 같이 수조 청소를 하기로 했어요.", "Thỏa thuận -> -기로 했어요"),
    ("g13", "Vì cá có vẻ đã lớn nhiều nên chúng tôi đã quyết định buổi chiều sẽ làm công việc phân loại. (선별 작업을 하다)", "물고기들이 많이 자란 것 같아서 오후에 선별 작업을 하기로 했어요.", "Quyết định -> -기로 했어요"),
    ("g14", "Vì nồng độ oxy thấp nên chúng tôi đã quyết định lắp thêm một máy sục khí oxy. (설치하다)", "산소 농도가 낮아서 산소 공급기를 한 대 더 설치하기로 했어요.", "Quyết định -> -기로 했어요"),
    ("g15", "Vì phát hiện máy bơm gặp trục trặc nên chúng tôi đã quyết định đem đi sửa. (맡기다)", "펌프에 문제가 발견돼서 수리를 맡기기로 했어요.", "Quyết định -> -기로 했어요"),
]

# Tab 4: 14 câu bẫy chọn đuôi '-는 동안에' vs '동안에' vs '-기로 했어요'
PARTICLE_ITEMS = [
    ("1", "그물을 세척하( ? ) 밧줄을 가져오세요. (세척하다)", "-는 동안에", "Động từ + -는 동안에 -> 세척하는 동안에."),
    ("2", "일주일 ( ? ) 작업 교육을 받았어요. (일주일)", "동안에", "Danh từ chỉ thời gian + 동안에 (không gắn -는)."),
    ("3", "오늘 그물을 수선하( ? ). (수선하다)", "-기로 했어요", "Quyết định / kế hoạch đã chốt -> 수선하기로 했어요."),
    ("4", "통발을 설치하( ? ) 배가 흔들리지 않게 하세요. (설치하다)", "-는 동안에", "Động từ + -는 동안에 -> 설치하는 동안에."),
    ("5", "점심시간 ( ? ) 잠깐 쉬었어요. (점심시간)", "동안에", "Danh từ chỉ thời gian + 동안에 (không gắn -는)."),
    ("6", "다음 주에 새 펌프를 설치하( ? ). (설치하다)", "-기로 했어요", "Kế hoạch đã chốt -> 설치하기로 했어요."),
    ("7", "갑판을 청소하( ? ) 푸캄 씨는 밧줄을 정리하세요. (청소하다)", "-는 동안에", "Động từ + -는 동안에 -> 청소하는 동안에."),
    ("8", "두 시간 ( ? ) 수조를 청소했어요. (두 시간)", "동안에", "Danh từ chỉ thời gian + 동안에 (không gắn -는)."),
    ("9", "산소 농도가 낮아서 산소 공급기를 한 대 더 설치하( ? ). (설치하다)", "-기로 했어요", "Quyết định đã chốt -> 설치하기로 했어요."),
    ("10", "페인트를 칠하( ? ) 냄새가 많이 날 거예요. (칠하다)", "-는 동안에", "Động từ + -는 동안에 -> 칠하는 동안에."),
    ("11", "한 달 ( ? ) 양식장에서 일했어요. (한 달)", "동안에", "Danh từ chỉ thời gian + 동안에 (không gắn -는)."),
    ("12", "수조의 수온이 높아서 온도를 조절하( ? ). (조절하다)", "-기로 했어요", "Quyết định đã chốt -> 조절하기로 했어요."),
    ("13", "펌프가 작동하( ? ) 소음이 날 수 있어요. (작동하다)", "-는 동안에", "Động từ + -는 동안에 -> 작동하는 동안에."),
    ("14", "물고기 사료가 얼마 남지 않아서 오늘 주문하( ? ). (주문하다)", "-기로 했어요", "Quyết định đã chốt -> 주문하기로 했어요."),
]

# Tab 5: 8 câu Thi thử Đọc hiểu EPS-TOPIK (khớp 100% với data.js)
READING_ITEMS = [
    ("1", "① 통발입니다.", "Hình vẽ là lồng/bẫy bắt cá (통발) -> ① 통발입니다. Các đáp án khác: ② 그물 (lưới đánh cá), ③ 부표 (phao nổi), ④ 밧줄 (dây thừng)."),
    ("2", "② 말린", "Lưới bị ướt cần phải phơi khô (말린) dưới ánh nắng mặt trời rồi mới cất giữ. (데우다: hâm nóng, 태우다: đốt cháy, 녹이다: làm tan chảy)."),
    ("3", "④ 설치하려고 합니다", "Máy bơm đang dùng kêu rất ồn nên dự định lắp đặt (설치하려고 합니다) máy bơm mới."),
    ("4", "③ 선별 작업", "Phân loại cá theo kích cỡ và tình trạng sức khỏe tại trại nuôi là công việc phân loại (선별 작업)."),
    ("5", "④ 한국은 효율적인 양식을 위해 다양한 기술을 도입하고 있습니다.", "Đoạn văn nêu rõ '다양한 기술을 도입하여 양식의 효율성을 높이고 있습니다' (áp dụng nhiều công nghệ đa dạng để nâng cao hiệu quả nuôi trồng) -> đáp án đúng là ④."),
    ("6", "① 일주일 동안 작업 교육을 받았어요.", "Danh từ chỉ thời gian + 동안 -> ① 일주일 동안 작업 교육을 받았어요. (đúng). Câu ③ phải sửa thành 세척하는 동안에; câu ④ phải sửa thành 점검하기로 했어요."),
    ("7", "② 하기로 했어요", "Cấu trúc quyết định / kế hoạch đã chốt -기로 했어요 -> 'Vì bể nuôi nhiều tạp chất nên hôm nay chúng tôi quyết định vệ sinh bể nuôi'."),
    ("8", "③ 접히지", "Khi kéo ống nước cần chú ý đặc biệt để ống không bị xoắn (꼬이다) hoặc bị gập (접히다) -> ③ 접히지."),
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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 2 — BÀI 47: 연안 어업과 양식 (ĐÁNH BẮT VEN BỜ & NUÔI TRỒNG THỦY SẢN)", align="C", new_x="LMARGIN", new_y="NEXT")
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
    pdf_path = PDF_DIR / "Dap_an_Bai_47_EPS.pdf"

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
    pdf.cell(0, 10, safe_text("PHIẾU TỔNG HỢP ĐÁP ÁN BÀI 47: 연안 어업과 양식"), align="C", new_x="LMARGIN", new_y="NEXT")
    pdf.set_font("ArialVN", "", 10.5)
    pdf.set_text_color(71, 85, 105)
    pdf.cell(0, 6, safe_text("Đầy đủ 5 phần: Nghe - Từ vựng (51 thẻ) - Phản xạ - Bẫy -는 동안에 / 동안에 / -기로 했어요 - Đọc hiểu CBT"), align="C", new_x="LMARGIN", new_y="NEXT")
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
    section_title("PHẦN 1: LUYỆN NGHE NGƯ CỤ & NUÔI TRỒNG THỦY SẢN (12 CÂU)")
    draw_table(
        ["Câu", "Đáp án đúng", "Giải thích"],
        [14, 58, 118],
        [(i + 1, f"{kr} ({vi})", exp) for i, (_, kr, vi, exp) in enumerate(LISTENING_ITEMS)],
    )

    # Phần 2
    section_title(f"PHẦN 2: NGƯ CỤ, NUÔI TRỒNG & TỪ VỰNG EPS ({len(VOCAB_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"],
        [12, 52, 72, 54],
        [(i + 1, kr, vi, grp) for i, (_, kr, vi, grp) in enumerate(VOCAB_ITEMS)],
        font_size=8.4,
    )

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-는 동안에' & '-기로 하다' ({len(GRAMMAR_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn & Giải thích"],
        [12, 72, 106],
        [(i + 1, vi, f"{kr}\n({note})") for i, (_, vi, kr, note) in enumerate(GRAMMAR_ITEMS)],
        font_size=8.4,
    )

    # Phần 4
    section_title("PHẦN 4: BẪY '-는 동안에' vs '동안에' vs '-기로 했어요' (14 CÂU)")
    draw_table(
        ["Câu", "Câu hỏi", "Đáp án", "Giải thích"],
        [12, 82, 28, 68],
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
    print("DONE! Đã tạo đủ MP3 và PDF cho Bài 47.")


if __name__ == "__main__":
    main()
