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

# Tab 1: 12 câu luyện nghe Quy tắc an toàn & bảo hộ lao động
LISTENING_ITEMS = [
    ("q01", "화학물질", "hóa chất", "화학물질 là hóa chất (cần bật thông gió, cấm ăn uống/hút thuốc và tắm rửa sau khi làm)."),
    ("q02", "석면", "amiăng", "석면 là amiăng, khi tháo dỡ phải đeo đồ bảo hộ cá nhân và tránh nơi cấm."),
    ("q03", "소음", "tiếng ồn", "소음 là tiếng ồn lớn tại nơi làm việc (cần đeo nút bịt tai 귀마개)."),
    ("q04", "밀폐공간", "không gian kín", "밀폐공간 là không gian kín, dễ thiếu oxy và có khí độc hại."),
    ("q05", "안전모", "mũ bảo hộ", "안전모 là mũ bảo hộ chống ngã và vật rơi từ trên cao."),
    ("q06", "안전대", "dây đai an toàn", "안전대 là dây đai an toàn dùng khi làm việc ở nơi có nguy cơ ngã cao."),
    ("q07", "안전화", "giày bảo hộ", "안전화 là giày bảo hộ chống vật rơi vào chân hoặc bị kẹp chân."),
    ("q08", "귀마개", "nút bịt tai", "귀마개 là nút bịt tai bảo vệ thính giác ở khu vực có tiếng ồn."),
    ("q09", "비상구", "lối thoát hiểm", "비상구 là lối thoát hiểm dùng để nhanh chóng ra ngoài khi có sự cố/hỏa hoạn."),
    ("q10", "비상 망치", "búa thoát hiểm", "비상 망치 là búa thoát hiểm dùng để đập vỡ kính thoát ra ngoài."),
    ("q11", "탈출 사다리", "thang thoát hiểm", "탈출 사다리 là thang thoát hiểm dùng khi có tình huống nguy hiểm."),
    ("q12", "전원 차단", "ngắt nguồn điện", "전원 차단 là ngắt nguồn điện khi kiểm tra, sửa chữa máy móc."),
]

# Tab 2: 42 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; tuyệt đối không phiên âm ngoặc vuông)
VOCAB_ITEMS = [
    # Quy tắc an toàn & vệ sinh (14 thẻ)
    ("v01", "화학물질", "hóa chất", "Quy tắc an toàn & vệ sinh"),
    ("v02", "석면", "amiăng", "Quy tắc an toàn & vệ sinh"),
    ("v03", "소음", "tiếng ồn", "Quy tắc an toàn & vệ sinh"),
    ("v04", "밀폐공간", "không gian kín", "Quy tắc an toàn & vệ sinh"),
    ("v05", "산소 부족", "thiếu oxy", "Quy tắc an toàn & vệ sinh"),
    ("v06", "수칙을 지키다", "tuân thủ quy tắc", "Quy tắc an toàn & vệ sinh"),
    ("v07", "수칙을 어기다", "vi phạm quy tắc", "Quy tắc an toàn & vệ sinh"),
    ("v08", "흡연이나 음식물 섭취를 하지 않다", "không hút thuốc hay ăn uống", "Quy tắc an toàn & vệ sinh"),
    ("v09", "환기 장치를 켜다", "bật thiết bị thông gió", "Quy tắc an toàn & vệ sinh"),
    ("v10", "작업 후에 샤워하다", "tắm rửa sau khi làm việc", "Quy tắc an toàn & vệ sinh"),
    ("v11", "개인 보호구를 착용하다", "đeo / mặc đồ bảo hộ cá nhân", "Quy tắc an toàn & vệ sinh"),
    ("v12", "출입 금지 장소에 들어가지 않다", "không vào nơi cấm vào", "Quy tắc an toàn & vệ sinh"),
    ("v13", "귀마개를 착용하다", "đeo nút bịt tai", "Quy tắc an toàn & vệ sinh"),
    ("v14", "산소 부족 시 작업을 중단하고 대피하다", "khi thiếu oxy thì dừng việc và sơ tán", "Quy tắc an toàn & vệ sinh"),
    # Phòng ngừa tai nạn lao động (16 thẻ)
    ("v15", "안전보건교육 실시", "thực hiện đào tạo an toàn vệ sinh", "Phòng ngừa tai nạn lao động"),
    ("v16", "점검 수리 중 전원 차단", "ngắt điện khi kiểm tra, sửa chữa", "Phòng ngừa tai nạn lao động"),
    ("v17", "스위치 잠금장치 설치", "lắp khóa công tắc", "Phòng ngừa tai nạn lao động"),
    ("v18", "작업 수칙 준수", "tuân thủ quy tắc làm việc", "Phòng ngừa tai nạn lao động"),
    ("v19", "작업 발판", "sàn thao tác", "Phòng ngừa tai nạn lao động"),
    ("v20", "안전 난간", "lan can an toàn", "Phòng ngừa tai nạn lao động"),
    ("v21", "개구부 방호덮개 설치", "lắp nắp che lỗ hở", "Phòng ngừa tai nạn lao động"),
    ("v22", "방호장치 해체 금지", "cấm tháo thiết bị bảo vệ", "Phòng ngừa tai nạn lao động"),
    ("v23", "동작 중인 기계에 접촉 금지", "cấm chạm vào máy đang hoạt động", "Phòng ngừa tai nạn lao động"),
    ("v24", "안전모", "mũ bảo hộ", "Phòng ngừa tai nạn lao động"),
    ("v25", "안전대", "dây đai an toàn", "Phòng ngừa tai nạn lao động"),
    ("v26", "안전화", "giày bảo hộ", "Phòng ngừa tai nạn lao động"),
    ("v27", "사고를 막다", "ngăn chặn tai nạn", "Phòng ngừa tai nạn lao động"),
    ("v28", "사고를 줄이다", "giảm thiểu tai nạn", "Phòng ngừa tai nạn lao động"),
    ("v29", "조작하다", "vận hành, thao tác", "Phòng ngừa tai nạn lao động"),
    ("v30", "반드시", "nhất định, bắt buộc", "Phòng ngừa tai nạn lao động"),
    # Thoát hiểm & EPS bổ sung (12 thẻ)
    ("v31", "비상구", "lối thoát hiểm", "Thoát hiểm & EPS bổ sung"),
    ("v32", "대피로", "lối sơ tán / đường thoát nạn", "Thoát hiểm & EPS bổ sung"),
    ("v33", "비상 망치", "búa thoát hiểm (phá kính)", "Thoát hiểm & EPS bổ sung"),
    ("v34", "탈출 사다리", "thang thoát hiểm", "Thoát hiểm & EPS bổ sung"),
    ("v35", "구조 창문", "cửa sổ cứu hộ", "Thoát hiểm & EPS bổ sung"),
    ("v36", "미닫이 문", "cửa trượt / cửa lùa", "Thoát hiểm & EPS bổ sung"),
    ("v37", "질식 위험", "nguy cơ ngạt thở", "Thoát hiểm & EPS bổ sung"),
    ("v38", "공기호흡기", "bình thở khí / dưỡng khí", "Thoát hiểm & EPS bổ sung"),
    ("v39", "송기마스크", "mặt nạ cấp khí", "Thoát hiểm & EPS bổ sung"),
    ("v40", "관계자 외 출입 금지", "người không phận sự cấm vào", "Thoát hiểm & EPS bổ sung"),
    ("v41", "긴급 상황", "tình huống khẩn cấp", "Thoát hiểm & EPS bổ sung"),
    ("v42", "유해가스", "khí độc hại", "Thoát hiểm & EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-도록 하다' & '-기 위해'
GRAMMAR_ITEMS = [
    ("g01", "Khi làm việc hãy đeo đầy đủ bảo hộ cá nhân. (착용하다)", "작업을 할 때는 개인 보호구를 착용하도록 하세요.", "Lời nhắc khẳng định -> -도록 하세요"),
    ("g02", "Hãy tuân thủ quy tắc an toàn. (지키다)", "안전 규칙을 지키도록 하세요.", "Lời nhắc khẳng định -> -도록 하세요"),
    ("g03", "Nếu tiếng ồn lớn hãy đeo nút bịt tai. (착용하다)", "소음이 심하면 귀마개를 착용하도록 하세요.", "Lời nhắc khẳng định -> -도록 하세요"),
    ("g04", "Dụng cụ làm việc dùng xong hãy cất gọn ngay. (바로 정리하다)", "작업 도구는 사용하고 나서 바로 정리하도록 하세요.", "Lời nhắc khẳng định -> -도록 하세요"),
    ("g05", "Trước khi vào hãy đo nồng độ oxy. (측정하다)", "출입 전에 산소 농도를 측정하도록 하세요.", "Lời nhắc khẳng định -> -도록 하세요"),
    ("g06", "Đừng đi vào nơi này nhé. (들어가다)", "이곳에는 들어가지 않도록 하세요.", "Lời nhắc phủ định -> -지 않도록 하세요"),
    ("g07", "Đừng để đi làm trễ giờ nhé. (늦다)", "출근 시간에 늦지 않도록 하세요.", "Lời nhắc phủ định -> -지 않도록 하세요"),
    ("g08", "Trong xưởng đừng hút thuốc nhé. (피우다)", "작업장에서는 담배를 피우지 않도록 하세요.", "Lời nhắc phủ định -> -지 않도록 하세요"),
    ("g09", "Tôi định đi Hàn Quốc để kiếm tiền. (벌다)", "돈을 벌기 위해 한국에 가려고 해요.", "Mục đích động từ -> -기 위해"),
    ("g10", "Tôi đã mở cửa sổ để thông gió. (하다)", "환기를 하기 위해 창문을 열었습니다.", "Mục đích động từ -> -기 위해"),
    ("g11", "Tôi đã đóng gói để giao hàng sản phẩm. (납품하다)", "제품을 납품하기 위해 포장을 했습니다.", "Mục đích động từ -> -기 위해"),
    ("g12", "Tôi sẽ đi ngân hàng để gửi tiền về quê. (송금하다)", "고향으로 송금하기 위해 은행에 갈 겁니다.", "Mục đích động từ -> -기 위해"),
    ("g13", "Lắp nắp bảo vệ để ngăn chặn tai nạn kẹp tay chân. (막다)", "끼임 사고를 막기 위해 방호덮개를 설치합니다.", "Mục đích động từ -> -기 위해"),
    ("g14", "Lắp lan can an toàn để phòng ngừa tai nạn ngã cao. (방지하다)", "추락 사고를 방지하기 위해 안전 난간을 설치합니다.", "Mục đích động từ -> -기 위해"),
    ("g15", "Tôi đã mua nhân sâm biếu vì sức khỏe của bố mẹ. (건강)", "부모님의 건강을 위해 인삼을 사 드렸어요.", "Mục đích danh từ -> 을/를 위해 (không dùng 기)"),
]

# Tab 4: 14 câu bẫy '-도록 하다' vs '-지 않도록 하다' vs '-기 위해'
PARTICLE_ITEMS = [
    ("1", "작업을 시작하기 전에 환기 장치를 켜( ? )세요. (켜다)", "-도록 하다", "Lời nhắc khẳng định -> 켜도록 하세요 (hãy bật thiết bị thông gió)."),
    ("2", "이곳은 위험하니까 들어가( ? )세요. (들어가다)", "-지 않도록 하다", "Lời nhắc phủ định (đừng vào) -> 들어가지 않도록 하세요."),
    ("3", "추락 사고를 예방하( ? ) 안전대를 착용합니다. (예방하다)", "-기 위해", "Mục đích (để phòng ngừa tai nạn ngã cao) -> 예방하기 위해."),
    ("4", "남은 음식은 냉장고에 보관하( ? )세요. (보관하다)", "-도록 하다", "Lời nhắc khẳng định -> 보관하도록 하세요 (hãy bảo quản trong tủ lạnh)."),
    ("5", "출근 시간에 늦( ? )세요. (늦다)", "-지 않도록 하다", "Lời nhắc phủ định (đừng trễ giờ) -> 늦지 않도록 하세요."),
    ("6", "환기를 하( ? ) 창문을 열었습니다. (하다)", "-기 위해", "Mục đích (để thông gió) -> 하기 위해."),
    ("7", "화학물질 작업 후에는 서둘러 샤워하( ? )세요. (샤워하다)", "-도록 하다", "Lời nhắc khẳng định -> 샤워하도록 하세요 (hãy nhanh chóng tắm rửa)."),
    ("8", "동작 중인 기계에 가까이 접근하( ? )세요. (접근하다)", "-지 않도록 하다", "Lời nhắc phủ định (đừng đến gần) -> 접근하지 않도록 하세요."),
    ("9", "끼임 사고를 막( ? ) 방호덮개를 설치했습니다. (막다)", "-기 위해", "Mục đích (để ngăn tai nạn kẹp) -> 막기 위해."),
    ("10", "구조 작업을 할 때 공기호흡기를 착용하( ? )세요. (착용하다)", "-도록 하다", "Lời nhắc khẳng định -> 착용하도록 하세요 (hãy đeo bình thở khí)."),
    ("11", "작업장에서 담배를 피우( ? )세요. (피우다)", "-지 않도록 하다", "Lời nhắc phủ định (đừng hút thuốc) -> 피우지 않도록 하세요."),
    ("12", "돈을 벌( ? ) 한국에 가려고 해요. (벌다)", "-기 위해", "Mục đích (để kiếm tiền) -> 벌기 위해."),
    ("13", "작업이 끝나면 바로 도구를 정리하( ? )세요. (정리하다)", "-도록 하다", "Lời nhắc khẳng định -> 정리하도록 하세요 (hãy cất gọn dụng cụ ngay)."),
    ("14", "다른 사람이 스위치를 켜( ? ) 잠금장치를 설치하세요. (켜다)", "-지 않도록 하다", "Phủ định (để người khác không bật). Dạng nối tự nhiên: 켜지 않도록 (không thêm -세요)."),
]

# Tab 5: 8 câu Thi thử Đọc hiểu EPS-TOPIK (khớp 100% với data.js)
READING_ITEMS = [
    ("1", "② 음식물 섭취 금지 표지", "\"음식물을 먹지 마십시오.\" = Xin đừng ăn uống thực phẩm -> ② biển cấm ăn uống (음식물 섭취 금지)."),
    ("2", "③ 안전을 위해 수칙을 지키세요.", "③ đúng (tuân thủ quy tắc vì an toàn). ① 점검하다/수리하다; ② 귀마개를 착용하다; ④ 환기 장치를 켜다."),
    ("3", "④ 귀마개", "소음이 심하다 (tiếng ồn lớn) -> phải đeo nút bịt tai (귀마개) -> ④ 귀마개."),
    ("4", "① 보호구를 반드시 착용해야 합니다.", "Bảng nội quy ghi '안전모 착용' (đeo mũ bảo hộ) -> phải đeo đồ bảo hộ -> ① đúng."),
    ("5", "④ 비상구의 위치를 알아 두면 빨리 나갈 수 있습니다.", "Đoạn văn nói biết sẵn vị trí lối thoát hiểm sẽ tiết kiệm thời gian / ra ngoài nhanh -> ④ đúng."),
    ("6", "① 출입 금지 장소에 들어가지 않도록 하세요.", "① đúng (phủ định -지 않도록 하다). ② không dùng 안; ③/④ danh từ dùng 을/를 위해."),
    ("7", "③ 차단", "Khi kiểm tra hoặc sửa chữa máy móc, bắt buộc phải ngắt nguồn điện (전원을 차단하다) -> ③ 차단."),
    ("8", "② 안전대", "Làm việc ở nơi cao có nguy cơ ngã (떨어질 위험) nên phải đeo dây đai an toàn (안전대) -> ② 안전대."),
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
            safe_text("EPS-TOPIK QUYỂN 2 — BÀI 54: 산업 안전 및 보건 수칙 (QUY TẮC AN TOÀN & VỆ SINH LAO ĐỘNG)"),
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
    pdf_path = PDF_DIR / "Dap_an_Bai_54_EPS.pdf"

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
    pdf.cell(0, 10, safe_text("PHIẾU TỔNG HỢP ĐÁP ÁN BÀI 54: 산업 안전 및 보건 수칙"), align="C", new_x="LMARGIN", new_y="NEXT")
    pdf.set_font("ArialVN", "", 10)
    pdf.set_text_color(71, 85, 105)
    pdf.cell(0, 6, safe_text("Đầy đủ 5 phần: Nghe - Từ vựng (42 thẻ) - Phản xạ - Bẫy -도록 하다/-지 않도록 하다/-기 위해 - Đọc hiểu CBT"), align="C", new_x="LMARGIN", new_y="NEXT")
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
    section_title("PHẦN 1: LUYỆN NGHE QUY TẮC AN TOÀN & BẢO HỘ LAO ĐỘNG (12 CÂU)")
    draw_table(
        ["Câu", "Đáp án đúng", "Giải thích"],
        [14, 62, 114],
        [(i + 1, f"{kr} ({vi})", exp) for i, (_, kr, vi, exp) in enumerate(LISTENING_ITEMS)],
    )

    # Phần 2
    section_title(f"PHẦN 2: AN TOÀN, PHÒNG NGỪA TAI NẠN & THOÁT HIỂM ({len(VOCAB_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"],
        [12, 58, 68, 52],
        [(i + 1, kr, vi, grp) for i, (_, kr, vi, grp) in enumerate(VOCAB_ITEMS)],
        font_size=8.4,
    )

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-도록 하다' & '-기 위해' ({len(GRAMMAR_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn & Giải thích"],
        [12, 72, 106],
        [(i + 1, vi, f"{kr}\n({note})") for i, (_, vi, kr, note) in enumerate(GRAMMAR_ITEMS)],
        font_size=8.4,
    )

    # Phần 4
    section_title("PHẦN 4: BẪY '-도록 하다' VS '-지 않도록 하다' VS '-기 위해' (14 CÂU)")
    draw_table(
        ["Câu", "Câu hỏi", "Đáp án", "Giải thích"],
        [12, 78, 30, 70],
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
    print("DONE! Đã tạo đủ MP3 và PDF cho Bài 54.")


if __name__ == "__main__":
    main()
