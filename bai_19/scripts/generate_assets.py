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

# Tab 1: 12 câu luyện nghe vị giác & cách chế biến
LISTENING_ITEMS = [
    ("q01", "짜다", "mặn", "짜다 nghĩa là mặn, trái nghĩa với 싱겁다 (nhạt)."),
    ("q02", "싱겁다", "nhạt", "싱겁다 nghĩa là nhạt, thiếu muối."),
    ("q03", "쓰다", "đắng", "쓰다 nghĩa là đắng, khác với 시다 (chua)."),
    ("q04", "시다", "chua", "시다 nghĩa là chua (như chanh 레몬)."),
    ("q05", "맵다", "cay", "맵다 nghĩa là cay (như 떡볶이)."),
    ("q06", "끓이다", "đun sôi (có nước dùng)", "끓이다 là đun sôi có nước dùng (canh, súp, mì)."),
    ("q07", "삶다", "luộc (trong nước)", "삶다 là luộc trong nước (như trứng luộc 계란)."),
    ("q08", "찌다", "hấp", "찌다 là hấp cách thủy (như há cảo 만두)."),
    ("q09", "볶다", "xào", "볶다 là xào trên chảo, khác với 튀기다 (chiên ngập dầu)."),
    ("q10", "튀기다", "chiên ngập dầu", "튀기다 là chiên ngập dầu."),
    ("q11", "소금", "muối", "소금 là muối ăn, khác với 설탕 (đường)."),
    ("q12", "설탕", "đường", "설탕 là đường ăn."),
]

# Tab 2: 50 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ)
VOCAB_ITEMS = [
    # Vị giác & Nấu ăn cơ bản (14 thẻ)
    ("v01", "맛이 좋다", "ngon miệng", "Vị giác & Nấu ăn cơ bản"),
    ("v02", "맵다", "cay", "Vị giác & Nấu ăn cơ bản"),
    ("v03", "달다", "ngọt", "Vị giác & Nấu ăn cơ bản"),
    ("v04", "짜다", "mặn", "Vị giác & Nấu ăn cơ bản"),
    ("v05", "싱겁다", "nhạt", "Vị giác & Nấu ăn cơ bản"),
    ("v06", "쓰다", "đắng", "Vị giác & Nấu ăn cơ bản"),
    ("v07", "시다", "chua", "Vị giác & Nấu ăn cơ bản"),
    ("v08", "고소하다", "bùi, thơm ngậy", "Vị giác & Nấu ăn cơ bản"),
    ("v09", "레몬", "quả chanh vàng", "Vị giác & Nấu ăn cơ bản"),
    ("v10", "한번", "một lần", "Vị giác & Nấu ăn cơ bản"),
    ("v11", "요리법", "công thức / cách nấu ăn", "Vị giác & Nấu ăn cơ bản"),
    ("v12", "요리 교실", "lớp học nấu ăn", "Vị giác & Nấu ăn cơ bản"),
    ("v13", "다니다", "đi lại, theo học", "Vị giác & Nấu ăn cơ bản"),
    ("v14", "떡볶이", "bánh gạo cay", "Vị giác & Nấu ăn cơ bản"),
    # Nguyên liệu & Chế biến (24 thẻ)
    ("v15", "소고기", "thịt bò", "Nguyên liệu & Chế biến"),
    ("v16", "돼지고기", "thịt lợn", "Nguyên liệu & Chế biến"),
    ("v17", "닭고기", "thịt gà", "Nguyên liệu & Chế biến"),
    ("v18", "생선", "cá", "Nguyên liệu & Chế biến"),
    ("v19", "파", "hành lá", "Nguyên liệu & Chế biến"),
    ("v20", "양파", "hành tây", "Nguyên liệu & Chế biến"),
    ("v21", "마늘", "tỏi", "Nguyên liệu & Chế biến"),
    ("v22", "당근", "cà rốt", "Nguyên liệu & Chế biến"),
    ("v23", "설탕", "đường", "Nguyên liệu & Chế biến"),
    ("v24", "소금", "muối", "Nguyên liệu & Chế biến"),
    ("v25", "후추", "tiêu", "Nguyên liệu & Chế biến"),
    ("v26", "간장", "nước tương", "Nguyên liệu & Chế biến"),
    ("v27", "깎다", "gọt vỏ", "Nguyên liệu & Chế biến"),
    ("v28", "썰다", "thái, cắt lát", "Nguyên liệu & Chế biến"),
    ("v29", "굽다", "nướng", "Nguyên liệu & Chế biến"),
    ("v30", "볶다", "xào", "Nguyên liệu & Chế biến"),
    ("v31", "튀기다", "chiên ngập dầu", "Nguyên liệu & Chế biến"),
    ("v32", "찌다", "hấp", "Nguyên liệu & Chế biến"),
    ("v33", "끓이다", "đun sôi (canh, súp, mì)", "Nguyên liệu & Chế biến"),
    ("v34", "삶다", "luộc (trong nước)", "Nguyên liệu & Chế biến"),
    ("v35", "만두", "há cảo", "Nguyên liệu & Chế biến"),
    ("v36", "데우다", "hâm nóng", "Nguyên liệu & Chế biến"),
    ("v37", "계란", "trứng", "Nguyên liệu & Chế biến"),
    ("v38", "떡", "bánh gạo", "Nguyên liệu & Chế biến"),
    # Từ vựng EPS bổ sung (12 thẻ)
    ("v39", "미역국", "canh rong biển", "Từ vựng EPS bổ sung"),
    ("v40", "삼계탕", "canh gà hầm sâm", "Từ vựng EPS bổ sung"),
    ("v41", "떡국", "canh bánh gạo", "Từ vựng EPS bổ sung"),
    ("v42", "복날", "ngày nóng nhất mùa hè", "Từ vựng EPS bổ sung"),
    ("v43", "인삼", "nhân sâm", "Từ vựng EPS bổ sung"),
    ("v44", "찹쌀", "gạo nếp", "Từ vựng EPS bổ sung"),
    ("v45", "멸치", "cá cơm khô", "Từ vựng EPS bổ sung"),
    ("v46", "은혜", "công ơn, ân huệ", "Từ vựng EPS bổ sung"),
    ("v47", "기운이 없다", "mất sức, không có sức lực", "Từ vựng EPS bổ sung"),
    ("v48", "힘이 나다", "lấy lại sức lực, có sức", "Từ vựng EPS bổ sung"),
    ("v49", "땀을 흘리다", "đổ mồ hôi", "Từ vựng EPS bổ sung"),
    ("v50", "덕담", "lời chúc tốt đẹp đầu năm", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-아/어 보다' & '-아서/어서'
GRAMMAR_ITEMS = [
    ("g01", "Đôi giày thể thao này nhẹ và tốt. Hãy đi thử xem. (신다)", "이 운동화가 가볍고 좋아요. 한번 신어 보세요.", "신다 có nguyên âm ㅣ -> + 어 보세요"),
    ("g02", "Trượt tuyết thú vị lắm. Hãy thử trượt xem. (타다)", "스키 타는 것이 재미있어요. 한번 타 보세요.", "타다 có nguyên âm ㅏ -> + 아 보세요"),
    ("g03", "Quyển sách này hay lắm. Hãy đọc thử xem. (읽다)", "이 책이 정말 재미있어요. 한번 읽어 보세요.", "읽다 có nguyên âm ㅣ -> + 어 보세요"),
    ("g04", "Mì gói mặn quá. Hãy thử cho một chút nước xem. (넣다)", "라면이 너무 짜요. 물을 조금 넣어 보세요.", "넣다 có nguyên âm ㅓ -> + 어 보세요"),
    ("g05", "Hãy dùng thử món pizza này đi ạ. (드시다)", "이 피자를 드셔 보세요.", "Kính ngữ 드시다 + 어 보세요 -> 드셔 보세요"),
    ("g06", "Hãy thử gọi điện đến văn phòng xem. (전화하다)", "사무실에 전화해 보세요.", "Đuôi 하다 đổi thành 해 보세요"),
    ("g07", "Hãy thử làm món canh tương xem. (만들다)", "된장찌개를 만들어 보세요.", "만들다 có nguyên âm ㅡ -> + 어 보세요"),
    ("g08", "Tôi đã về nhà rồi nghỉ ngơi. (오다)", "집에 와서 쉬었어요.", "오다 + 아서 -> 와서; trình tự hành động"),
    ("g09", "Tôi mua trái cây rồi ăn ở ký túc xá. (사다)", "과일을 사서 기숙사에서 먹어요.", "사다 + 아서 -> 사서"),
    ("g10", "Tôi đã hấp há cảo rồi ăn. (찌다)", "만두를 쪄서 먹었어요.", "찌다 + 어서 -> 쪄서"),
    ("g11", "Tôi đã hâm nóng canh rồi ăn. (데우다)", "찌개를 데워서 먹었어요.", "데우다 + 어서 -> 데워서"),
    ("g12", "Tôi đã luộc trứng rồi ăn. (삶다)", "계란을 삶아서 먹었어요.", "삶다 có nguyên âm ㅏ -> 삶아서"),
    ("g13", "Tôi đã nấu mì rồi ăn. (끓이다)", "라면을 끓여서 먹었어요.", "끓이다 + 어서 -> 끓여서"),
    ("g14", "Tôi đã làm kim-bap rồi cùng ăn với các bạn. (만들다)", "김밥을 만들어서 친구들하고 먹었어요.", "만들다 -> 만들어서; không chia quá khứ trước -아서/어서"),
    ("g15", "Khi đến nơi tôi sẽ gọi điện. (도착하다)", "도착해서 전화할게요.", "Đuôi 하다 đổi thành 해서"),
]

# Tab 4: 14 câu bẫy chia đuôi '-아서/어서' (-아서 / -어서 / -해서)
PARTICLE_ITEMS = [
    ("1", "과일을 사( ? ) 기숙사에서 먹어요. (사다)", "-아서", "사다 có nguyên âm ㅏ -> 사서"),
    ("2", "김밥을 만들( ? ) 먹었어요. (만들다)", "-어서", "만들다 có nguyên âm ㅡ -> 만들어서"),
    ("3", "만두를 찌( ? ) 먹었어요. (찌다)", "-어서", "찌다 có nguyên âm ㅣ -> 쪄서"),
    ("4", "공항에 도착( ? ) 전화했어요. (도착하다)", "-해서", "도착하다 có đuôi 하다 -> 도착해서"),
    ("5", "계란을 삶( ? ) 먹었어요. (삶다)", "-아서", "삶다 có nguyên âm ㅏ -> 삶아서"),
    ("6", "찌개를 데우( ? ) 먹었어요. (데우다)", "-어서", "데우다 có nguyên âm ㅜ -> 데워서"),
    ("7", "라면을 끓이( ? ) 먹었어요. (끓이다)", "-어서", "끓이다 có nguyên âm ㅣ -> 끓여서"),
    ("8", "회사에 가( ? ) 일해요. (가다)", "-아서", "가다 có nguyên âm ㅏ -> 가서"),
    ("9", "편지를 쓰( ? ) 친구에게 줬어요. (쓰다)", "-어서", "쓰다 lược ㅡ + 어서 -> 써서"),
    ("10", "불고기를 볶( ? ) 먹었어요. (볶다)", "-아서", "볶다 có nguyên âm ㅗ -> 볶아서"),
    ("11", "친구하고 요리( ? ) 먹었어요. (요리하다)", "-해서", "요리하다 có đuôi 하다 -> 요리해서"),
    ("12", "집에 오( ? ) 쉬었어요. (오다)", "-아서", "오다 có nguyên âm ㅗ -> 와서"),
    ("13", "버스에서 내리( ? ) 집까지 걸어가요. (내리다)", "-어서", "내리다 có nguyên âm ㅣ -> 내려서"),
    ("14", "공부를( ? ) 시험에 합격했어요. (공부하다)", "-해서", "공부하다 có đuôi 하다 -> 공부해서"),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "①", "Câu '당근을 썰고 있습니다.' nghĩa là 'Đang thái cà rốt.' -> ① đúng (dao đang thái cà rốt trên thớt). ② rửa cà rốt dưới vòi nước, ③ xào lát cà rốt trên chảo, ④ nấu/hầm cà rốt trong nồi trên bếp lửa."),
    ("2", "② 요리", "삶다 (luộc) là một cách chế biến thức ăn -> liên quan đến ② 요리 (nấu ăn)."),
    ("3", "④ 싱겁다", "짜다 (mặn) trái nghĩa với ④ 싱겁다 (nhạt)."),
    ("4", "④ 고향에 가서 부모님을 만났어요.", "④ 가서 đúng (가다 + 아서 -> 가서). ① sai (만들어서); ② sai (써서); ③ sai (일어나서)."),
    ("5", "② 한국 사람들은 삼계탕을 먹으면 기운이 난다고 생각합니다.", "Đoạn văn nêu rõ '기운이 없을 때 뜨거운 삼계탕을 먹으면 힘이 납니다.' -> ② đúng."),
    ("6", "① 드셔 보세요", "Mời người khác ăn thử dùng kính ngữ 드시다 + 어 보세요 -> ① 드셔 보세요."),
    ("7", "① 계란을 삶아서 먹었어요.", "① đúng (삶다 có nguyên âm ㅏ -> 삶아서). ② sai (쪄서); ③ sai (먹어서); ④ sai (끓여 보세요)."),
    ("8", "① 미역국", "Vào sáng ngày sinh nhật, người Hàn Quốc ăn ① 미역국 (canh rong biển) để nhớ công ơn sinh thành của mẹ."),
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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 1 (BẢN MỚI) - BÀI 19: 요리 (NẤU ĂN)", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 19", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE VỊ GIÁC & CÁCH CHẾ BIẾN (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 62, 116])

    # Phần 2
    section_title(f"PHẦN 2: TỪ VỰNG VỊ GIÁC, NGUYÊN LIỆU, CHẾ BIẾN & EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 46, 74, 58])

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-아/어 보다' & '-아서/어서' ({len(GRAMMAR_ITEMS)} THẺ)")
    rows_p3 = [
        (str(i), prompt, kr_back, note)
        for i, (_code, prompt, kr_back, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn", "Giải thích"], rows_p3, [12, 56, 62, 60])

    # Phần 4
    section_title("PHẦN 4: BẪY CHIA ĐUÔI '-아서/어서' (-아서 / -어서 / -해서 - 14 CÂU)")
    rows_p4 = [(num, q, ans, exp) for num, q, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 74, 22, 82])

    # Phần 5
    section_title("PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích chi tiết"], rows_p5, [12, 74, 104])

    out_pdf = PDF_DIR / "Dap_an_Bai_19_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
