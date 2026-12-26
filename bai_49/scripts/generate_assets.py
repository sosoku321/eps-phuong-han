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

# Tab 1: 12 câu luyện nghe Hầm lò & Khai thác khoáng sản
LISTENING_ITEMS = [
    ("q01", "갱구", "cửa hầm", "갱구 là cửa hầm (lối ra vào đường hầm), khác với 갱도 (đường hầm)."),
    ("q02", "막장", "gương lò", "막장 (채광장) là gương lò / khu vực khai thác sâu nhất trong hầm."),
    ("q03", "수갱", "hầm / giếng đứng", "수갱 là hầm / giếng đứng trong mỏ."),
    ("q04", "사갱", "hầm nghiêng", "사갱 là hầm nghiêng dẫn xuống các tầng khai thác."),
    ("q05", "수평갱", "hầm ngang", "수평갱 là đường hầm nằm ngang trong lòng đất."),
    ("q06", "권양기", "tời nâng / hạ", "권양기 là tời nâng / hạ dùng để di chuyển trong giếng đứng (수갱)."),
    ("q07", "인차", "xe chở công nhân trong hầm", "인차 là xe chở công nhân đi vào hầm làm việc."),
    ("q08", "광차", "xe goòng chở quặng", "광차 là xe goòng dùng để chở quặng, than đá."),
    ("q09", "선탄장", "xưởng tuyển rửa than", "선탄장 là xưởng tuyển rửa than (đập nhỏ, lọc tạp chất, rửa than)."),
    ("q10", "티플링실", "buồng đổ / lật quặng", "티플링실 là buồng đổ / lật quặng trong hầm mỏ."),
    ("q11", "착암기", "máy khoan đá", "착암기 là máy khoan đá dùng để khoan lỗ vào vách đá trước khi đặt thuốc nổ."),
    ("q12", "스크레이퍼", "gầu cạo / xúc quặng", "스크레이퍼 là gầu cạo / xúc quặng."),
]

# Tab 2: 47 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; tuyệt đối không phiên âm)
VOCAB_ITEMS = [
    # Công trình hầm lò (17 thẻ)
    ("v01", "막장", "gương lò", "Công trình hầm lò"),
    ("v02", "채광장", "nơi khai thác", "Công trình hầm lò"),
    ("v03", "광부", "thợ mỏ", "Công trình hầm lò"),
    ("v04", "갱도", "đường hầm", "Công trình hầm lò"),
    ("v05", "갱구", "cửa hầm", "Công trình hầm lò"),
    ("v06", "선탄장", "xưởng tuyển rửa than", "Công trình hầm lò"),
    ("v07", "수갱", "hầm / giếng đứng", "Công trình hầm lò"),
    ("v08", "사갱", "hầm nghiêng", "Công trình hầm lò"),
    ("v09", "수평갱", "hầm ngang", "Công trình hầm lò"),
    ("v10", "권양기", "tời nâng / hạ", "Công trình hầm lò"),
    ("v11", "인차", "xe chở công nhân trong hầm", "Công trình hầm lò"),
    ("v12", "광차", "xe goòng chở quặng", "Công trình hầm lò"),
    ("v13", "티플링실", "buồng đổ / lật quặng", "Công trình hầm lò"),
    ("v14", "일손", "nhân công, tay làm", "Công trình hầm lò"),
    ("v15", "탄광", "mỏ than", "Công trình hầm lò"),
    ("v16", "석탄", "than đá", "Công trình hầm lò"),
    ("v17", "석회석", "đá vôi", "Công trình hầm lò"),
    # Khai thác & Vận chuyển quặng (18 thẻ)
    ("v18", "바위에 구멍을 뚫다", "khoan lỗ vào đá", "Khai thác & Vận chuyển quặng"),
    ("v19", "폭약을 설치하다", "đặt thuốc nổ", "Khai thác & Vận chuyển quặng"),
    ("v20", "발파하다", "nổ mìn phá đá", "Khai thác & Vận chuyển quặng"),
    ("v21", "폭파하다", "nổ mìn phá đá", "Khai thác & Vận chuyển quặng"),
    ("v22", "버력을 골라내다", "nhặt bỏ đá thải", "Khai thác & Vận chuyển quặng"),
    ("v23", "지주를 세우다", "dựng cột chống lò", "Khai thác & Vận chuyển quặng"),
    ("v24", "레일을 깔다", "lắp đặt đường ray", "Khai thác & Vận chuyển quặng"),
    ("v25", "석탄을 부수다", "đập vỡ than đá", "Khai thác & Vận chuyển quặng"),
    ("v26", "석탄을 깨다", "đập vỡ than đá", "Khai thác & Vận chuyển quặng"),
    ("v27", "석탄을 퍼 올리다", "xúc / múc than lên", "Khai thác & Vận chuyển quặng"),
    ("v28", "착암기", "máy khoan đá", "Khai thác & Vận chuyển quặng"),
    ("v29", "함마", "búa tạ", "Khai thác & Vận chuyển quặng"),
    ("v30", "해머", "búa tạ", "Khai thác & Vận chuyển quặng"),
    ("v31", "컨베이어", "băng tải", "Khai thác & Vận chuyển quặng"),
    ("v32", "스크레이퍼", "gầu cạo", "Khai thác & Vận chuyển quặng"),
    ("v33", "덩어리", "cục, khối", "Khai thác & Vận chuyển quặng"),
    ("v34", "채탄", "khai thác than", "Khai thác & Vận chuyển quặng"),
    ("v35", "간격", "khoảng cách", "Khai thác & Vận chuyển quặng"),
    # Đấu nối điện & EPS bổ sung (12 thẻ)
    ("v36", "전선", "dây điện", "Đấu nối điện & EPS bổ sung"),
    ("v37", "안전장갑", "găng tay bảo hộ", "Đấu nối điện & EPS bổ sung"),
    ("v38", "롱노즈 플라이어", "kìm mũi nhọn", "Đấu nối điện & EPS bổ sung"),
    ("v39", "전원", "nguồn điện", "Đấu nối điện & EPS bổ sung"),
    ("v40", "감전 사고", "tai nạn điện giật", "Đấu nối điện & EPS bổ sung"),
    ("v41", "피복을 벗기다", "tuốt vỏ cách điện", "Đấu nối điện & EPS bổ sung"),
    ("v42", "구리선", "dây đồng", "Đấu nối điện & EPS bổ sung"),
    ("v43", "트위스트 방식", "kiểu xoắn (nối dây)", "Đấu nối điện & EPS bổ sung"),
    ("v44", "촘촘하게", "sát nhau, khít nhau", "Đấu nối điện & EPS bổ sung"),
    ("v45", "전선 접속", "đấu nối dây điện", "Đấu nối điện & EPS bổ sung"),
    ("v46", "전선 절단", "cắt dây điện", "Đấu nối điện & EPS bổ sung"),
    ("v47", "불순물", "tạp chất", "Đấu nối điện & EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-던' & '-느라고'
GRAMMAR_ITEMS = [
    ("g01", "Cái kìm lúc nãy ở trên bàn làm việc không thấy nữa. (있다)", "작업대 위에 있던 플라이어가 안 보여요.", "있다 + -던 -> 있던"),
    ("g02", "Máy mới hoạt động tốt hơn cái trước đây từng dùng. (쓰다)", "새 기계는 전에 쓰던 것보다 작동이 잘 돼요.", "쓰다 + -던 -> 쓰던"),
    ("g03", "Giám đốc gọi nên tôi dừng việc đang làm rồi đi đến văn phòng. (하다)", "사장님이 부르셔서 하던 일을 멈추고 사무실로 갔어요.", "하다 + -던 -> 하던"),
    ("g04", "Người lúc nãy đang chất than lên xe goòng ở gương lò là tổ trưởng. (싣다)", "막장에서 광차에 석탄을 싣던 분이 반장님이에요.", "싣다 + -던 -> 싣던"),
    ("g05", "Kia là mỏ than mà tôi từng làm việc. (일하다)", "저기가 제가 일하던 탄광이에요.", "일하다 + -던 -> 일하던"),
    ("g06", "Quạt điện lúc trước để ở phòng nghỉ mang đi đâu rồi? (있다)", "휴게실에 있던 선풍기는 어디로 가져갔어요?", "있다 + -던 -> 있던"),
    ("g07", "Máy tính này là cái trước đây anh Agung từng dùng. (사용하다)", "이 컴퓨터는 아궁 씨가 사용하던 거예요.", "사용하다 + -던 -> 사용하던"),
    ("g08", "Người lúc nãy đang đi tời nâng xuống là tổ trưởng. (내려가다)", "권양기를 타고 내려가던 사람이 반장님이에요.", "내려가다 + -던 -> 내려가던"),
    ("g09", "Vì mải dọn xưởng nên tôi tan làm hơi muộn. (정리하다)", "작업장을 정리하느라고 조금 늦게 퇴근했어요.", "Lý do tiêu cực -> -느라고"),
    ("g10", "Sáng nay mải sửa thiết bị nên tôi không làm được việc khác. (고치다)", "오전에는 장비를 고치느라고 다른 일을 못 했어요.", "Lý do tiêu cực -> -느라고"),
    ("g11", "Chị Aziza chắc đang bận nhổ cỏ ngoài ruộng. (뽑다)", "아지자 씨는 밭에서 잡초를 뽑느라고 바쁜 것 같아요.", "Lý do tiêu cực -> -느라고"),
    ("g12", "Hôm qua mải giúp chị Phương nên tôi tan làm muộn. (도와주다)", "어제는 프엉 씨를 도와주느라고 늦게 퇴근했어요.", "Lý do tiêu cực -> -느라고"),
    ("g13", "Mải đập tảng than lớn nên không nghe thấy anh Wangmin gọi. (깨다)", "큰 석탄을 깨느라고 왕민 씨가 부르는 걸 못 들었어요.", "Lý do tiêu cực -> -느라고"),
    ("g14", "Sáng nay mải học an toàn nên tôi không làm việc được. (받다)", "오전에는 안전 교육을 받느라고 일을 못 했어요.", "Lý do tiêu cực -> -느라고"),
    ("g15", "Anh Wangmin chắc đang bận lắp đặt đường ray. (깔다)", "왕민 씨는 지금 레일을 까느라고 바쁜 것 같아요.", "깔다 lược ㄹ -> 까느라고"),
]

# Tab 4: 14 câu bẫy chọn đuôi '-느라고' vs '-는 덕분에' vs '-던'
PARTICLE_ITEMS = [
    ("1", "작업장을 정리하( ? ) 조금 늦게 퇴근했어요. [정리하다]", "-느라고", "Kết quả tiêu cực (tan làm muộn) -> -느라고."),
    ("2", "작업대 위에 있( ? ) 플라이어가 안 보여요. [있다]", "-던", "Hồi tưởng vật từng ở trên bàn -> -던."),
    ("3", "한국어를 잘하( ? ) 한국 생활이 편해요. [잘하다]", "-는 덕분에", "Kết quả tích cực (sống thoải mái) -> -는 덕분에."),
    ("4", "오전에는 안전 교육을 받( ? ) 일을 못 했어요. [받다]", "-느라고", "Kết quả tiêu cực (không làm việc được) -> -느라고."),
    ("5", "새 기계는 전에 쓰( ? ) 것보다 작동이 잘 돼요. [쓰다]", "-던", "Hồi tưởng cái máy từng dùng trước đây -> -던."),
    ("6", "왕민 씨는 레일을 까( ? ) 바쁜 것 같아요. [깔다]", "-느라고", "깔다 lược ㄹ -> 까느라고 (bận lắp đường ray)."),
    ("7", "반장님이 잘 가르쳐 주시( ? ) 빨리 배웠어요. [가르쳐 주시다]", "-는 덕분에", "Kết quả tích cực (học nhanh) -> -는 덕분에."),
    ("8", "사장님이 부르셔서 하( ? ) 일을 멈추고 갔어요. [하다]", "-던", "Việc đang làm dở thì dừng lại -> -던."),
    ("9", "큰 석탄을 깨( ? ) 부르는 소리를 못 들었어요. [깨다]", "-느라고", "Kết quả tiêu cực (không nghe thấy) -> -느라고."),
    ("10", "저기가 제가 일하( ? ) 탄광이에요. [일하다]", "-던", "Hồi tưởng mỏ than từng làm -> -던."),
    ("11", "최신 장비를 사용하( ? ) 속도가 빨라졌어요. [사용하다]", "-는 덕분에", "Kết quả tích cực (tốc độ nhanh lên) -> -는 덕분에."),
    ("12", "지주를 다시 설치하( ? ) 점심을 못 드셨대요. [설치하다]", "-느라고", "Kết quả tiêu cực (không ăn trưa được) -> -느라고."),
    ("13", "휴게실에 있( ? ) 선풍기는 어디로 갔어요? [있다]", "-던", "Hồi tưởng vật lúc trước ở phòng nghỉ -> -던."),
    ("14", "매일 열심히 연습하시( ? ) 합격할 수 있을 거예요. [연습하시다]", "-는 덕분에", "Kết quả tích cực (có thể thi đậu) -> -는 덕분에."),
]

# Tab 5: 8 câu Thi thử Đọc hiểu EPS-TOPIK (khớp 100% với data.js)
READING_ITEMS = [
    ("1", "③ 스크레이퍼", "Hình minh họa là gầu cạo / xúc quặng -> ③ 스크레이퍼. (함마: búa tạ, 스트리퍼: kìm tuốt dây, 자: thước kẻ)."),
    ("2", "① 착암기 - 바위를 뚫어요.", "Hình minh họa là máy khoan đá (착암기), dùng để khoan lỗ vào đá (바위를 뚫어요) -> ①."),
    ("3", "① 버력", "Sau khi nổ mìn (발파 작업), trước hết phải nhặt bỏ đá thải/tạp chất không dùng làm than được -> ① 버력."),
    ("4", "② 부수면", "Tảng than lớn không xúc lên băng tải được thì dùng búa tạ để đập vỡ -> ② 부수면 (부수다 = đập vỡ)."),
    ("5", "① 전선 접속 방법", "Đoạn văn hướng dẫn cách buộc nối 2 lõi dây đồng bằng kìm mũi nhọn -> ① 전선 접속 방법 (cách đấu nối dây điện)."),
    ("6", "① 왕민 씨는 레일을 까느라고 바빠요.", "깔다 gặp -느라고 phải lược ㄹ thành 까느라고 -> ① đúng."),
    ("7", "① 하던", "Việc đang làm dở thì dừng lại để vào văn phòng -> ① 하던."),
    ("8", "① 권양기", "Thiết bị dùng để di chuyển trong giếng đứng (수갱) là tời nâng / hạ -> ① 권양기."),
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
        self.cell(
            0, 8,
            safe_text("EPS-TOPIK QUYỂN 2 — BÀI 49: 광물 자원 개발 생산 (KHAI THÁC & SẢN XUẤT KHOÁNG SẢN)"),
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
    )


def generate_pdf() -> None:
    PDF_DIR.mkdir(parents=True, exist_ok=True)
    pdf_path = PDF_DIR / "Dap_an_Bai_49_EPS.pdf"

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
    pdf.cell(0, 10, safe_text("PHIẾU TỔNG HỢP ĐÁP ÁN BÀI 49: 광물 자원 개발 생산"), align="C", new_x="LMARGIN", new_y="NEXT")
    pdf.set_font("ArialVN", "", 10.5)
    pdf.set_text_color(71, 85, 105)
    pdf.cell(0, 6, safe_text("Đầy đủ 5 phần: Nghe - Từ vựng (47 thẻ) - Phản xạ - Bẫy -느라고 / -는 덕분에 / -던 - Đọc hiểu CBT"), align="C", new_x="LMARGIN", new_y="NEXT")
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
    section_title("PHẦN 1: LUYỆN NGHE HẦM LÒ & KHAI THÁC KHOÁNG SẢN (12 CÂU)")
    draw_table(
        ["Câu", "Đáp án đúng", "Giải thích"],
        [14, 58, 118],
        [(i + 1, f"{kr} ({vi})", exp) for i, (_, kr, vi, exp) in enumerate(LISTENING_ITEMS)],
    )

    # Phần 2
    section_title(f"PHẦN 2: HẦM LÒ, KHAI THÁC & ĐẤU NỐI ĐIỆN ({len(VOCAB_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"],
        [12, 52, 72, 54],
        [(i + 1, kr, vi, grp) for i, (_, kr, vi, grp) in enumerate(VOCAB_ITEMS)],
        font_size=8.4,
    )

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-던' & '-느라고' ({len(GRAMMAR_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn & Giải thích"],
        [12, 72, 106],
        [(i + 1, vi, f"{kr}\n({note})") for i, (_, vi, kr, note) in enumerate(GRAMMAR_ITEMS)],
        font_size=8.4,
    )

    # Phần 4
    section_title("PHẦN 4: BẪY '-느라고' vs '-는 덕분에' vs '-던' (14 CÂU)")
    draw_table(
        ["Câu", "Câu hỏi", "Đáp án", "Giải thích"],
        [12, 78, 24, 76],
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
    print("DONE! Đã tạo đủ MP3 và PDF cho Bài 49.")


if __name__ == "__main__":
    main()
