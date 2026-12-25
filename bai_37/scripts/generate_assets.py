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

# Tab 1: 12 câu luyện nghe Vận hành máy & Gia công
LISTENING_ITEMS = [
    ("q01", "전원을 켜다", "bật nguồn điện", "전원을 켜다 là bật nguồn điện, trái nghĩa với 전원을 끄다 (tắt nguồn)."),
    ("q02", "전원을 끄다", "tắt nguồn điện", "전원을 끄다 là tắt nguồn điện."),
    ("q03", "스위치를 올리다", "bật công tắc lên", "스위치를 올리다 là bật công tắc lên, trái nghĩa với 스위치를 내리다 (tắt công tắc xuống)."),
    ("q04", "스위치를 내리다", "tắt công tắc xuống", "스위치를 내리다 là tắt công tắc xuống."),
    ("q05", "레버를 당기다", "kéo cần gạt", "레버를 당기다 là kéo cần gạt, trái nghĩa với 레버를 밀다 (đẩy cần gạt)."),
    ("q06", "레버를 밀다", "đẩy cần gạt", "레버를 밀다 là đẩy cần gạt."),
    ("q07", "부품을 끼우다", "lắp/gắn linh kiện vào", "부품을 끼우다 là lắp/gắn linh kiện vào, trái nghĩa với 부품을 빼다 (tháo/rút linh kiện ra)."),
    ("q08", "부품을 빼다", "tháo/rút linh kiện ra", "부품을 빼다 là tháo/rút linh kiện ra."),
    ("q09", "밀링 머신", "máy phay", "밀링 머신 là máy phay dùng để gia công chính xác chi tiết."),
    ("q10", "선반 기계", "máy tiện", "선반 기계 là máy tiện dùng để mài/tiện phôi gia công (공작물을 갈다)."),
    ("q11", "프레스 기계", "máy dập/ép", "프레스 기계 là máy dập/ép dùng để uốn hoặc dập tấm thép."),
    ("q12", "드릴링머신", "máy khoan", "드릴링머신 là máy khoan dùng để khoan lỗ (구멍을 뚫다)."),
]

# Tab 2: 60 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; không phiên âm ngoặc vuông)
VOCAB_ITEMS = [
    # Vận hành máy móc (27 thẻ)
    ("v01", "작동하다", "vận hành", "Vận hành máy móc"),
    ("v02", "멈추다", "dừng lại", "Vận hành máy móc"),
    ("v03", "전원을 켜다", "bật nguồn", "Vận hành máy móc"),
    ("v04", "전원을 끄다", "tắt nguồn", "Vận hành máy móc"),
    ("v05", "스위치를 올리다", "bật công tắc", "Vận hành máy móc"),
    ("v06", "스위치를 내리다", "tắt công tắc", "Vận hành máy móc"),
    ("v07", "레버를 당기다", "kéo cần gạt", "Vận hành máy móc"),
    ("v08", "레버를 밀다", "đẩy cần gạt", "Vận hành máy móc"),
    ("v09", "부품을 장착하다", "lắp linh kiện (trang bị)", "Vận hành máy móc"),
    ("v10", "부품을 끼우다", "lắp/gắn linh kiện vào", "Vận hành máy móc"),
    ("v11", "부품을 해체하다", "tháo rời linh kiện", "Vận hành máy móc"),
    ("v12", "부품을 빼다", "rút/tháo linh kiện ra", "Vận hành máy móc"),
    ("v13", "버튼을 누르다", "bấm nút", "Vận hành máy móc"),
    ("v14", "핸들을 돌리다", "xoay tay quay", "Vận hành máy móc"),
    ("v15", "좌", "trái", "Vận hành máy móc"),
    ("v16", "우", "phải", "Vận hành máy móc"),
    ("v17", "상", "trên / lên", "Vận hành máy móc"),
    ("v18", "하", "dưới / xuống", "Vận hành máy móc"),
    ("v19", "회전", "quay, xoay tròn", "Vận hành máy móc"),
    ("v20", "밀리다", "bị dồn / bị trễ", "Vận hành máy móc"),
    ("v21", "우선", "trước hết, đầu tiên", "Vận hành máy móc"),
    ("v22", "이물질", "dị vật", "Vận hành máy móc"),
    ("v23", "끼다", "bị kẹt", "Vận hành máy móc"),
    ("v24", "제대로", "đúng cách, cẩn thận", "Vận hành máy móc"),
    ("v25", "점검하다", "kiểm tra", "Vận hành máy móc"),
    ("v26", "아무리", "dù thế nào", "Vận hành máy móc"),
    ("v27", "환풍기", "quạt thông gió", "Vận hành máy móc"),
    # Dụng cụ & Công dụng (21 thẻ)
    ("v28", "밀링 머신", "máy phay", "Dụng cụ & Công dụng"),
    ("v29", "선반 기계", "máy tiện", "Dụng cụ & Công dụng"),
    ("v30", "프레스 기계", "máy dập / ép", "Dụng cụ & Công dụng"),
    ("v31", "드릴링머신", "máy khoan", "Dụng cụ & Công dụng"),
    ("v32", "전동커터기", "máy cắt điện cầm tay", "Dụng cụ & Công dụng"),
    ("v33", "에어컴프레서", "máy nén khí", "Dụng cụ & Công dụng"),
    ("v34", "공작물을 갈다", "mài phôi gia công", "Dụng cụ & Công dụng"),
    ("v35", "도려내다", "khoét, cắt khoét", "Dụng cụ & Công dụng"),
    ("v36", "철판을 구부리다", "uốn tấm thép", "Dụng cụ & Công dụng"),
    ("v37", "철판을 찍어 내다", "dập tấm thép", "Dụng cụ & Công dụng"),
    ("v38", "깎다", "gọt, bào", "Dụng cụ & Công dụng"),
    ("v39", "압축하다", "nén, ép", "Dụng cụ & Công dụng"),
    ("v40", "자르다", "cắt", "Dụng cụ & Công dụng"),
    ("v41", "먼지를 떨다", "thổi / phủi bụi", "Dụng cụ & Công dụng"),
    ("v42", "구멍을 내다", "tạo lỗ", "Dụng cụ & Công dụng"),
    ("v43", "구멍을 뚫다", "khoan lỗ", "Dụng cụ & Công dụng"),
    ("v44", "칩", "mạt kim loại", "Dụng cụ & Công dụng"),
    ("v45", "도면", "bản vẽ", "Dụng cụ & Công dụng"),
    ("v46", "정확하다", "chính xác", "Dụng cụ & Công dụng"),
    ("v47", "양", "số lượng", "Dụng cụ & Công dụng"),
    ("v48", "낫다", "tốt hơn, khá hơn", "Dụng cụ & Công dụng"),
    # Từ vựng EPS bổ sung (12 thẻ)
    ("v49", "수리하다", "sửa chữa", "Từ vựng EPS bổ sung"),
    ("v50", "설명서", "sách hướng dẫn sử dụng", "Từ vựng EPS bổ sung"),
    ("v51", "전기 절단기", "máy cắt điện", "Từ vựng EPS bổ sung"),
    ("v52", "교체하다", "thay thế", "Từ vựng EPS bổ sung"),
    ("v53", "방심하다", "lơ là, mất cảnh giác", "Từ vựng EPS bổ sung"),
    ("v54", "다칠 뻔하다", "suýt bị thương", "Từ vựng EPS bổ sung"),
    ("v55", "가전제품", "thiết bị điện gia dụng", "Từ vựng EPS bổ sung"),
    ("v56", "시장 점유율", "thị phần", "Từ vựng EPS bổ sung"),
    ("v57", "사물인터넷", "Internet vạn vật (IoT)", "Từ vựng EPS bổ sung"),
    ("v58", "원격 제어", "điều khiển từ xa", "Từ vựng EPS bổ sung"),
    ("v59", "유통 기한", "hạn sử dụng", "Từ vựng EPS bổ sung"),
    ("v60", "최신 기능", "chức năng mới nhất", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-아도/어도' & '-자고 하다'
GRAMMAR_ITEMS = [
    ("g01", "Dù bật nguồn thì máy vẫn không chạy. (켜다)", "전원을 켜도 기계가 작동하지 않아요.", "켜다 → 켜도"),
    ("g02", "Dù bấm nút thì máy vẫn không hoạt động. (누르다)", "버튼을 눌러도 작동하지 않아요.", "누르다 bất quy tắc 르 → 눌러도"),
    ("g03", "Dù tắt nguồn thì máy vẫn không dừng lại. (끄다)", "전원을 꺼도 기계가 멈추지 않아요.", "끄다 lược ㅡ → 꺼도"),
    ("g04", "Dù bật công tắc lên thì vẫn không chạy. (올리다)", "스위치를 올려도 작동이 안 돼요.", "올리다 → 올려도"),
    ("g05", "Dù mở cửa sổ thì mùi vẫn còn. (열다)", "창문을 열어도 냄새가 나요.", "열다 → 열어도"),
    ("g06", "Sau khi tăng ca, dù ngủ nướng vẫn thấy mệt. (자다)", "잔업 후에는 늦잠을 자도 피곤해요.", "자다 có nguyên âm ㅏ → 자도"),
    ("g07", "Dù có bận đến mấy cũng phải kiểm tra máy kỹ. (바쁘다)", "아무리 바빠도 기계를 꼼꼼하게 점검해야 돼요.", "바쁘다 lược ㅡ → 바빠도"),
    ("g08", "Dù đọc sách hướng dẫn nhiều lần vẫn không hiểu. (읽다)", "설명서를 여러 번 읽어도 이해하지 못했어요.", "읽다 → 읽어도"),
    ("g09", "Minmin Aung rủ tối nay cùng tan làm. (퇴근하다)", "민민아웅 씨가 오늘 저녁에 같이 퇴근하자고 했어요.", "Thuật lại lời rủ rê → -자고 했어요"),
    ("g10", "Phương rủ xong việc buổi sáng thì cùng đi ăn trưa. (먹다)", "프엉 씨가 오전에 작업이 끝나면 같이 점심을 먹자고 했어요.", "Gắn trực tiếp -자고 했어요"),
    ("g11", "Tổ trưởng bảo tuần sau cùng liên hoan. (회식을 하다)", "반장님께서 다음 주에 회식을 하자고 하셨어요.", "Kính ngữ → -자고 하셨어요"),
    ("g12", "Carlo rủ cùng kiểm tra máy trước khi làm. (점검하다)", "칼로 씨가 작업 전에 기계를 점검하자고 했어요.", "Gắn trực tiếp -자고 했어요"),
    ("g13", "Agung rủ cùng nghe buổi đào tạo an toàn. (듣다)", "아궁 씨가 안전 교육을 같이 듣자고 했어요.", "Gắn trực tiếp -자고 했어요"),
    ("g14", "Dara rủ dùng xong dụng cụ thì để về chỗ cũ. (두다)", "다라 씨가 공구를 사용한 후에 제자리에 두자고 했어요.", "Gắn trực tiếp -자고 했어요"),
    ("g15", "Yujin rủ dọn sạch mạt kim loại quanh máy. (정리하다)", "유진 씨가 기계 주변에 있는 칩을 정리하자고 했어요.", "Gắn trực tiếp -자고 했어요"),
]

# Tab 4: 14 câu bẫy chia đuôi '-아도 / -어도 / -해도'
PARTICLE_ITEMS = [
    ("1", "잔업 후에는 늦잠을 ( ? ) 피곤해요. (자다)", "-아도", "자다 có nguyên âm ㅏ → 자도."),
    ("2", "전원 버튼을 ( ? ) 기계가 작동하지 않아요. (누르다)", "-어도", "누르다 bất quy tắc 르 → 눌러도."),
    ("3", "전원을 ( ? ) 기계가 멈추지 않아요. (끄다)", "-어도", "끄다 lược ㅡ → 꺼도."),
    ("4", "스위치를 ( ? ) 작동이 안 돼요. (올리다)", "-어도", "올리다 → 올려도."),
    ("5", "창문을 ( ? ) 냄새가 계속 나요. (열다)", "-어도", "열다 → 열어도."),
    ("6", "작업이 끝나면 ( ? ) 작업장 정리를 해야 해요. (피곤하다)", "-해도", "피곤하다 → 피곤해도."),
    ("7", "비가 안 ( ? ) 덮개를 덮으세요. (오다)", "-아도", "오다 có nguyên âm ㅗ → 와도."),
    ("8", "설명서를 여러 번 ( ? ) 이해하지 못했어요. (읽다)", "-어도", "읽다 → 읽어도."),
    ("9", "아무리 ( ? ) 작업 전에 점검해야 돼요. (바쁘다)", "-아도", "바쁘다 lược ㅡ → 바빠도."),
    ("10", "늦은 밤이라서 계속 ( ? ) 받지 않아요. (전화하다)", "-해도", "전화하다 → 전화해도."),
    ("11", "오랫동안 ( ? ) 냄새가 없어지지 않아요. (환기하다)", "-해도", "환기하다 → 환기해도."),
    ("12", "조금 ( ? ) 계속 피곤해요. (쉬다)", "-어도", "쉬다 → 쉬어도."),
    ("13", "전원을 ( ? ) 기계가 작동되지 않아요. (켜다)", "-어도", "켜다 → 켜도."),
    ("14", "열심히 ( ? ) 시간이 모자라요. (일하다)", "-해도", "일하다 → 일해도."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "③ 프레스 기계 - 철판을 구부려요.", "③ 프레스 기계 (máy dập/ép) dùng để uốn hoặc dập tấm thép (철판을 구부리다/찍어 내다). Còn mài phôi gia công (공작물을 갈다) là công dụng của 선반 기계 (máy tiện)."),
    ("2", "① 기계 가공", "① 기계 가공 (gia công máy móc) — 선반 기계 (máy tiện) là thiết bị dùng trong gia công máy móc."),
    ("3", "② 비가 안 와도 덮개를 덮으세요.", "② đúng — 오다 + -아도 → 와도. Các câu sai: ① 끄도 → 꺼도; ③ 열도 → 열어도; ④ 올리도 → 올려도."),
    ("4", "① 핸들", "① 핸들 (tay quay) — xoay tay quay (핸들을 돌리다) để điều chỉnh độ cao máy."),
    ("5", "① 한국의 가전제품은 세계 여러 나라에서 인기가 있습니다.", "① đúng — đoạn văn nêu rõ thiết bị điện gia dụng Hàn Quốc được người dân thế giới yêu thích và chiếm tới 40% thị phần tại thị trường Mỹ năm 2023."),
    ("6", "① 버튼을 눌러도 작동하지 않아요.", "① đúng — 누르다 (bất quy tắc 르) + -어도 → 눌러도. Sai: ② 누르도 → 눌러도; ③ 올리도 → 올려도; ④ 열도 → 열어도."),
    ("7", "① 뚫자고", "① 뚫자고 — thuật lại lời rủ rê/đề nghị cùng làm (-자고 하다)."),
    ("8", "① 이물질", "① 이물질 (dị vật) — dị vật bị kẹt trong máy nên máy không chạy tốt."),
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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 2 (BẢN MỚI) - BÀI 37: 기계 가공", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 37", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE VẬN HÀNH MÁY & GIA CÔNG (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 74, 104])

    # Phần 2
    section_title(f"PHẦN 2: VẬN HÀNH MÁY, DỤNG CỤ & TỪ VỰNG EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 46, 78, 54])

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-아도/어도' & '-자고 하다' ({len(GRAMMAR_ITEMS)} THẺ)")
    rows_p3 = [
        (str(i), prompt, kr_back, note)
        for i, (_code, prompt, kr_back, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn", "Giải thích"], rows_p3, [12, 62, 62, 54])

    # Phần 4
    section_title(f"PHẦN 4: BẪY CHIA ĐUÔI '-아도 / -어도 / -해도' ({len(PARTICLE_ITEMS)} CÂU)")
    rows_p4 = [(num, sent, ans, exp) for num, sent, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 74, 24, 80])

    # Phần 5
    section_title(f"PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK ({len(READING_ITEMS)} CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p5, [12, 72, 106])

    out_pdf = PDF_DIR / "Dap_an_Bai_37_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
