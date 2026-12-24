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

# Tab 1: 12 câu luyện nghe Vệ sinh xưởng & Quản lý kho
LISTENING_ITEMS = [
    ("q01", "더럽다", "bẩn", "더럽다 là bẩn, trái nghĩa với 깨끗하다 (sạch sẽ)."),
    ("q02", "깨끗하다", "sạch sẽ", "깨끗하다 là sạch sẽ."),
    ("q03", "엉망이다", "bừa bộn, lộn xộn", "엉망이다 là bừa bộn, lộn xộn; trái nghĩa với 쾌적하다 (thoáng mát, dễ chịu)."),
    ("q04", "쾌적하다", "thoáng mát, dễ chịu", "쾌적하다 là thoáng mát, dễ chịu."),
    ("q05", "쓸다", "quét (bằng chổi)", "쓸다 là quét (bằng chổi 빗자루), khác với 닦다 (lau bằng giẻ 걸레)."),
    ("q06", "닦다", "lau, chùi (bằng giẻ)", "닦다 là lau, chùi (bằng giẻ lau)."),
    ("q07", "정리하다", "sắp xếp, thu dọn gọn gàng", "정리하다 là sắp xếp, thu dọn gọn gàng."),
    ("q08", "치우다", "dọn dẹp, cất dọn đi", "치우다 là dọn dẹp, cất dọn đồ đạc đi chỗ khác."),
    ("q09", "냉장 창고", "kho mát / kho lạnh", "냉장 창고 là kho mát / kho lạnh bảo quản thực phẩm."),
    ("q10", "냉동 창고", "kho đông lạnh", "냉동 창고 là kho đông lạnh (nhiệt độ âm sâu như -30℃)."),
    ("q11", "재고를 파악하다", "kiểm kê hàng tồn kho", "재고를 파악하다 là kiểm kê số lượng hàng tồn kho."),
    ("q12", "온도를 유지하다", "duy trì nhiệt độ", "온도를 유지하다 là duy trì nhiệt độ ổn định."),
]

# Tab 2: 49 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; không phiên âm ngoặc vuông)
VOCAB_ITEMS = [
    # Môi trường làm việc (17 thẻ)
    ("v01", "더럽다", "bẩn", "Môi trường làm việc"),
    ("v02", "엉망이다", "bừa bộn, lộn xộn", "Môi trường làm việc"),
    ("v03", "깨끗하다", "sạch sẽ", "Môi trường làm việc"),
    ("v04", "쾌적하다", "thoáng mát, dễ chịu", "Môi trường làm việc"),
    ("v05", "냄새가 심하다", "mùi hôi nặng / nồng nặc", "Môi trường làm việc"),
    ("v06", "소음이 심하다", "tiếng ồn lớn", "Môi trường làm việc"),
    ("v07", "정리하다", "sắp xếp, thu dọn gọn gàng", "Môi trường làm việc"),
    ("v08", "치우다", "dọn dẹp, cất dọn đi", "Môi trường làm việc"),
    ("v09", "쓸다", "quét (bằng chổi)", "Môi trường làm việc"),
    ("v10", "닦다", "lau, chùi (bằng giẻ)", "Môi trường làm việc"),
    ("v11", "환기하다", "thông gió", "Môi trường làm việc"),
    ("v12", "버리다", "vứt bỏ", "Môi trường làm việc"),
    ("v13", "작업장", "nơi làm việc", "Môi trường làm việc"),
    ("v14", "작업대", "bàn làm việc", "Môi trường làm việc"),
    ("v15", "열다", "mở", "Môi trường làm việc"),
    ("v16", "먼저", "trước tiên", "Môi trường làm việc"),
    ("v17", "도구", "dụng cụ", "Môi trường làm việc"),
    # Quản lý kho vật tư (20 thẻ)
    ("v18", "창고", "nhà kho", "Quản lý kho vật tư"),
    ("v19", "물류 창고", "kho logistics / kho hàng hóa", "Quản lý kho vật tư"),
    ("v20", "냉장 창고", "kho mát / kho lạnh", "Quản lý kho vật tư"),
    ("v21", "냉동 창고", "kho đông lạnh", "Quản lý kho vật tư"),
    ("v22", "컨테이너", "công-te-nơ", "Quản lý kho vật tư"),
    ("v23", "창고 관리", "quản lý kho", "Quản lý kho vật tư"),
    ("v24", "자재", "vật tư, nguyên vật liệu", "Quản lý kho vật tư"),
    ("v25", "관리하다", "quản lý", "Quản lý kho vật tư"),
    ("v26", "재고를 파악하다", "kiểm kê hàng tồn kho", "Quản lý kho vật tư"),
    ("v27", "보관하다", "bảo quản", "Quản lý kho vật tư"),
    ("v28", "저장하다", "lưu trữ", "Quản lý kho vật tư"),
    ("v29", "온도를 유지하다", "duy trì nhiệt độ", "Quản lý kho vật tư"),
    ("v30", "덮개를 덮다", "phủ tấm bạt / nắp che", "Quản lý kho vật tư"),
    ("v31", "중요하다", "quan trọng", "Quản lý kho vật tư"),
    ("v32", "두다", "đặt, để", "Quản lý kho vật tư"),
    ("v33", "담당자", "người phụ trách", "Quản lý kho vật tư"),
    ("v34", "옮기다", "di chuyển, dời đi", "Quản lý kho vật tư"),
    ("v35", "특히", "đặc biệt", "Quản lý kho vật tư"),
    ("v36", "적정 온도", "nhiệt độ thích hợp", "Quản lý kho vật tư"),
    ("v37", "곧", "sắp, ngay", "Quản lý kho vật tư"),
    # Từ vựng EPS bổ sung (12 thẻ)
    ("v38", "걸레", "giẻ lau", "Từ vựng EPS bổ sung"),
    ("v39", "빗자루", "chổi quét", "Từ vựng EPS bổ sung"),
    ("v40", "쓰레받기", "đồ hót rác", "Từ vựng EPS bổ sung"),
    ("v41", "환풍기", "quạt thông gió", "Từ vựng EPS bổ sung"),
    ("v42", "오염되다", "bị ô nhiễm", "Từ vựng EPS bổ sung"),
    ("v43", "점검하다", "kiểm tra, bảo dưỡng", "Từ vựng EPS bổ sung"),
    ("v44", "산업 구조", "cơ cấu ngành công nghiệp", "Từ vựng EPS bổ sung"),
    ("v45", "제조업", "ngành chế tạo / sản xuất", "Từ vựng EPS bổ sung"),
    ("v46", "서비스업", "ngành dịch vụ", "Từ vựng EPS bổ sung"),
    ("v47", "경쟁력", "năng lực cạnh tranh", "Từ vựng EPS bổ sung"),
    ("v48", "조선", "đóng tàu", "Từ vựng EPS bổ sung"),
    ("v49", "분류하다", "phân loại", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-(으)ㅂ시다' & '-(으)ㄹ'
GRAMMAR_ITEMS = [
    ("g01", "Khi làm xong thì hãy cùng sắp xếp gọn gàng nơi làm việc nhé. (정리하다)", "작업이 끝나면 작업장을 정리합시다.", "정리하다 không 받침 → + ㅂ시다"),
    ("g02", "Khi làm việc nhất định hãy cùng mặc đồ bảo hộ nhé. (입다)", "작업할 때는 반드시 작업복을 입읍시다.", "입다 có 받침 ㅂ → + 읍시다"),
    ("g03", "Cuối tuần mọi người cùng làm món ăn quê hương ăn nhé. (먹다)", "주말에 다 같이 고향 음식을 만들어 먹읍시다.", "먹다 có 받침 ㄱ → + 읍시다"),
    ("g04", "Mùi nặng quá. Hãy cùng mở cửa sổ và thông gió nhé. (환기하다)", "냄새가 심해요. 창문을 열고 환기합시다.", "환기하다 không 받침 → + ㅂ시다"),
    ("g05", "Sàn bẩn quá. Hãy cùng quét sàn đi. (쓸다)", "바닥이 더러워요. 바닥을 씁시다.", "쓸다 bỏ ㄹ + ㅂ시다 → 씁시다"),
    ("g06", "Hôm nay hãy cùng lau sạch bàn làm việc nhé. (닦다)", "오늘 작업대를 깨끗하게 닦읍시다.", "닦다 có 받침 ㄱ → + 읍시다"),
    ("g07", "Ký túc xá là nơi sinh hoạt chung nên hãy cùng giữ nội quy nhé. (지키다)", "기숙사는 함께 생활하는 곳이니까 규칙을 지킵시다.", "지키다 không 받침 → + ㅂ시다"),
    ("g08", "Vâng, bây giờ chúng ta nghỉ tay tan làm thôi. (퇴근하다)", "네, 이제 그만 퇴근합시다.", "Đáp lại câu hỏi -(으)ㄹ까요?"),
    ("g09", "Tôi cần thùng để đựng sản phẩm. (담다)", "제품을 담을 상자가 필요해요.", "담다 có 받침 ㅁ → + 을 상자"),
    ("g10", "Hãy mang dụng cụ sẽ dùng trong công việc tới. (사용하다)", "작업에 사용할 공구를 가져오세요.", "사용하다 không 받침 → + ㄹ 공구"),
    ("g11", "Tôi đang tìm nhà để ở cùng em. (살다)", "동생과 같이 살 집을 찾고 있어요.", "살다 giữ nguyên ㄹ → 살 집"),
    ("g12", "Madhu là người phụ trách sẽ quản lý kho từ ngày mai. (관리하다)", "내일부터 창고를 관리할 담당자는 마두 씨예요.", "관리하다 không 받침 → + ㄹ 담당자"),
    ("g13", "Nitchanan là người sẽ sắp xếp dụng cụ làm việc. (정리하다)", "작업 도구를 정리할 사람은 닛차난 씨예요.", "정리하다 không 받침 → + ㄹ 사람"),
    ("g14", "Agung là người sẽ lau cửa kính. (닦다)", "유리창을 닦을 사람은 아궁 씨예요.", "닦다 có 받침 ㄱ → + 을 사람"),
    ("g15", "Amina là người sẽ vứt rác. (버리다)", "쓰레기를 버릴 사람은 아미나 씨예요.", "버리다 không 받침 → + ㄹ 사람"),
]

# Tab 4: 14 câu bẫy chia đuôi định ngữ tương lai '-(으)ㄹ' (-을 vs -ㄹ)
PARTICLE_ITEMS = [
    ("1", "제품을 담( ? ) 상자가 필요해요. [담다]", "-을", "담다 có 받침 ㅁ → 담을."),
    ("2", "작업에 사용하( ? ) 공구를 가져오세요. [사용하다]", "-ㄹ", "사용하다 không 받침 → 사용할."),
    ("3", "유리창을 닦( ? ) 사람은 아궁 씨예요. [닦다]", "-을", "닦다 có 받침 ㄱ → 닦을."),
    ("4", "작업 도구를 정리하( ? ) 사람은 닛차난 씨예요. [정리하다]", "-ㄹ", "정리하다 không 받침 → 정리할."),
    ("5", "자재를 덮( ? ) 덮개를 가져옵시다. [덮다]", "-을", "덮다 có 받침 ㅍ → 덮을."),
    ("6", "동생과 같이 살( ? ) 집을 찾고 있어요. [살다]", "-ㄹ", "살다 giữ nguyên ㄹ → 살."),
    ("7", "내일부터 창고를 관리하( ? ) 담당자는 마두 씨예요. [관리하다]", "-ㄹ", "관리하다 không 받침 → 관리할."),
    ("8", "바닥을 쓸( ? ) 사람은 마두 씨예요. [쓸다]", "-ㄹ", "쓸다 giữ nguyên ㄹ → 쓸."),
    ("9", "쓰레기를 버리( ? ) 사람은 아미나 씨예요. [버리다]", "-ㄹ", "버리다 không 받침 → 버릴."),
    ("10", "점심에 먹( ? ) 도시락을 준비했어요. [먹다]", "-을", "먹다 có 받침 ㄱ → 먹을."),
    ("11", "친구에게 주( ? ) 선물을 샀어요. [주다]", "-ㄹ", "주다 không 받침 → 줄."),
    ("12", "주말에 만들( ? ) 음식을 정했어요. [만들다]", "-ㄹ", "만들다 giữ nguyên ㄹ → 만들."),
    ("13", "출근 전에 읽( ? ) 메모를 놓았어요. [읽다]", "-을", "읽다 có 받침 ㄺ → 읽을."),
    ("14", "창고 문을 닫( ? ) 시간이에요. [닫다]", "-을", "닫다 có 받침 ㄷ → 닫을."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "④ 덮개를 덮고 있습니다.", "④ 덮개를 덮고 있습니다 (đang phủ tấm bạt che hàng)."),
    ("2", "② 빗자루", "② 빗자루 (chổi quét) — dùng để quét sàn (바닥을 쓸다)."),
    ("3", "① 열고", "① 열고 (mở cửa sổ) — mở cửa sổ để thông gió khi xưởng có mùi nặng."),
    ("4", "③ 재고를 파악하는 것입니다", "③ 재고를 파악하는 것입니다 (kiểm kê hàng tồn kho) — mỗi ngày phải đếm và kiểm tra hàng ra vào."),
    ("5", "④ 한국의 K-pop과 드라마는 세계적으로 인기를 얻고 있습니다.", "④ đúng — đoạn văn nêu rõ: 한국의 K-pop, 드라마, 영화 등의 세계적 인기에 힘입어 문화 콘텐츠 산업도 큰 주목을 받고 있습니다."),
    ("6", "① 바닥이 더러워요. 바닥을 씁시다.", "① 쓸다 bỏ ㄹ + ㅂ시다 → 씁시다. Sai: ② 쓸읍시다 → 씁시다; ③ 입ㅂ시다 → 입읍시다; ④ 먹ㅂ시다 → 먹읍시다."),
    ("7", "① 온도 유지", "① 온도 유지 (duy trì nhiệt độ) — kho đông lạnh cần giữ nhiệt độ âm ổn định."),
    ("8", "① 옮길", "① 옮길 — 곧 (sắp) chỉ việc sắp xảy ra nên dùng định ngữ tương lai -(으)ㄹ. 옮기다 không 받침 → 옮길 + 자재."),
]


def strip_parens(text: str) -> str:
    return re.sub(r"\s*\([^)]*\)", "", text).strip()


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
        tasks.append((strip_parens(kr), voice, AUDIO_DIR / f"{code}.mp3"))

    for idx, (code, kr, _vi, _grp) in enumerate(VOCAB_ITEMS, start=1):
        voice = VOICE_FEMALE if idx % 2 == 1 else VOICE_MALE
        tasks.append((strip_parens(kr), voice, AUDIO_DIR / f"{code}.mp3"))

    for idx, (code, _prompt, kr_back, _note) in enumerate(GRAMMAR_ITEMS, start=1):
        voice = VOICE_FEMALE if idx % 2 == 1 else VOICE_MALE
        tasks.append((strip_parens(kr_back), voice, AUDIO_DIR / f"{code}.mp3"))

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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 2 (BẢN MỚI) - BÀI 35: 작업장 관리", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 35", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE VỆ SINH XƯỞNG & QUẢN LÝ KHO (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 74, 104])

    # Phần 2
    section_title(f"PHẦN 2: MÔI TRƯỜNG LÀM VIỆC, KHO VẬT TƯ & TỪ VỰNG EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 46, 78, 54])

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-(으)ㅂ시다' & '-(으)ㄹ' ({len(GRAMMAR_ITEMS)} THẺ)")
    rows_p3 = [
        (str(i), prompt, kr_back, note)
        for i, (_code, prompt, kr_back, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn", "Giải thích"], rows_p3, [12, 62, 62, 54])

    # Phần 4
    section_title(f"PHẦN 4: BẪY CHIA ĐUÔI ĐỊNH NGỮ TƯƠNG LAI '-(으)ㄹ' (-을 vs -ㄹ) ({len(PARTICLE_ITEMS)} CÂU)")
    rows_p4 = [(num, sent, ans, exp) for num, sent, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 74, 24, 80])

    # Phần 5
    section_title(f"PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK ({len(READING_ITEMS)} CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p5, [12, 72, 106])

    out_pdf = PDF_DIR / "Dap_an_Bai_35_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
