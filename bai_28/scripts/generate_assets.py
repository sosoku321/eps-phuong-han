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

# Tab 1: 12 câu luyện nghe Lễ Tết 설날 & 추석
LISTENING_ITEMS = [
    ("q01", "덕담을 하다", "nói lời chúc tốt đẹp", "덕담을 하다 là nói lời chúc tốt đẹp, khác với 덕담을 듣다 (nghe lời chúc tốt đẹp)."),
    ("q02", "덕담을 듣다", "nghe lời chúc tốt đẹp", "덕담을 듣다 là nghe lời chúc tốt đẹp từ người lớn."),
    ("q03", "세뱃돈을 주다", "cho / mừng tiền lì xì", "세뱃돈을 주다 là mừng/cho tiền lì xì, trái nghĩa với 세뱃돈을 받다 (nhận tiền lì xì)."),
    ("q04", "세뱃돈을 받다", "nhận tiền lì xì", "세뱃돈을 받다 là nhận tiền lì xì ngày Tết."),
    ("q05", "윷놀이", "trò chơi tung gậy Yunnori", "윷놀이 là trò chơi tung gậy truyền thống ngày Tết 설날."),
    ("q06", "제기차기", "trò chơi đá cầu", "제기차기 là trò chơi đá cầu ngày Tết 설날."),
    ("q07", "연날리기", "trò chơi thả diều", "연날리기 là trò chơi thả diều ngày Tết 설날."),
    ("q08", "차례를 지내다", "cúng lễ tổ tiên", "차례를 지내다 là cúng lễ tổ tiên tại nhà vào sáng ngày lễ."),
    ("q09", "성묘하다", "tảo mộ, viếng mộ tổ tiên", "성묘하다 là đi tảo mộ, viếng mộ tổ tiên."),
    ("q10", "떡국", "canh bánh gạo", "떡국 là canh bánh gạo, món ăn truyền thống ngày Tết 설날."),
    ("q11", "송편", "bánh bán nguyệt Songpyeon", "송편 là bánh bán nguyệt, món ăn truyền thống dịp Trung thu 추석."),
    ("q12", "강강술래", "trò chơi múa vòng tròn", "강강술래 là trò chơi múa vòng tròn dưới ánh trăng đêm Trung thu."),
]

# Tab 2: 42 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; không phiên âm [...])
VOCAB_ITEMS = [
    # Ngày Tết 설날 (16 thẻ)
    ("v01", "한복을 입다", "mặc hanbok", "Ngày Tết 설날"),
    ("v02", "세배하다", "cúi lạy chúc Tết người lớn", "Ngày Tết 설날"),
    ("v03", "덕담을 하다", "nói lời chúc tốt đẹp", "Ngày Tết 설날"),
    ("v04", "덕담을 듣다", "nghe lời chúc tốt đẹp", "Ngày Tết 설날"),
    ("v05", "차례를 지내다", "cúng lễ tổ tiên", "Ngày Tết 설날"),
    ("v06", "떡국을 먹다", "ăn canh bánh gạo", "Ngày Tết 설날"),
    ("v07", "떡국을 끓이다", "nấu canh bánh gạo", "Ngày Tết 설날"),
    ("v08", "세뱃돈을 주다", "cho / mừng tiền lì xì", "Ngày Tết 설날"),
    ("v09", "세뱃돈을 받다", "nhận tiền lì xì", "Ngày Tết 설날"),
    ("v10", "절하다", "cúi lạy", "Ngày Tết 설날"),
    ("v11", "윷놀이", "trò chơi Yunnori (tung gậy)", "Ngày Tết 설날"),
    ("v12", "제기차기", "trò chơi đá cầu", "Ngày Tết 설날"),
    ("v13", "연날리기", "thả diều", "Ngày Tết 설날"),
    ("v14", "전통", "truyền thống", "Ngày Tết 설날"),
    ("v15", "연휴", "kỳ nghỉ dài ngày", "Ngày Tết 설날"),
    ("v16", "새해 복 많이 받으세요", "Chúc mừng năm mới", "Ngày Tết 설날"),
    # Trung thu 추석 (14 thẻ)
    ("v17", "고향에 내려가다", "về quê", "Trung thu 추석"),
    ("v18", "부모님을 찾아뵙다", "về thăm bố mẹ", "Trung thu 추석"),
    ("v19", "친척집에 가다", "đến nhà họ hàng", "Trung thu 추석"),
    ("v20", "성묘하다", "tảo mộ, viếng mộ tổ tiên", "Trung thu 추석"),
    ("v21", "추석 음식을 장만하다", "chuẩn bị món ăn Trung thu", "Trung thu 추석"),
    ("v22", "송편을 만들다", "làm bánh songpyeon", "Trung thu 추석"),
    ("v23", "차례상을 차리다", "bày mâm cúng tổ tiên", "Trung thu 추석"),
    ("v24", "보름달을 보다", "ngắm trăng rằm", "Trung thu 추석"),
    ("v25", "소원을 빌다", "cầu nguyện, ước nguyện", "Trung thu 추석"),
    ("v26", "줄다리기", "kéo co", "Trung thu 추석"),
    ("v27", "강강술래", "múa vòng tròn", "Trung thu 추석"),
    ("v28", "전날", "hôm trước", "Trung thu 추석"),
    ("v29", "모이다", "tụ họp", "Trung thu 추석"),
    ("v30", "뵙다", "gặp (kính ngữ)", "Trung thu 추석"),
    # Từ vựng EPS bổ sung (12 thẻ)
    ("v31", "음력", "âm lịch", "Từ vựng EPS bổ sung"),
    ("v32", "조상", "tổ tiên", "Từ vựng EPS bổ sung"),
    ("v33", "나눠 먹다", "chia nhau ăn, cùng ăn", "Từ vựng EPS bổ sung"),
    ("v34", "말린 나물", "rau khô", "Từ vựng EPS bổ sung"),
    ("v35", "견과류", "các loại hạt có vỏ cứng", "Từ vựng EPS bổ sung"),
    ("v36", "부럼", "hạt cứng ăn rằm tháng Giêng", "Từ vựng EPS bổ sung"),
    ("v37", "피부병", "bệnh ngoài da", "Từ vựng EPS bổ sung"),
    ("v38", "한가위", "tên gọi khác của Trung thu", "Từ vựng EPS bổ sung"),
    ("v39", "햅쌀", "gạo mới thu hoạch", "Từ vựng EPS bổ sung"),
    ("v40", "수확하다", "thu hoạch", "Từ vựng EPS bổ sung"),
    ("v41", "끓이다", "nấu, đun sôi", "Từ vựng EPS bổ sung"),
    ("v42", "달빛", "ánh trăng", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-고 나서' & '-(으)ㄹ 줄 알다/모르다'
GRAMMAR_ITEMS = [
    ("g01", "Cúi lạy chúc Tết xong rồi tôi nghe lời chúc tốt đẹp. (세배하다)", "세배를 하고 나서 덕담을 들었어요.", "Gắn -고 나서 trực tiếp sau gốc động từ."),
    ("g02", "Ăn cơm xong rồi tôi rửa bát. (먹다)", "밥을 먹고 나서 설거지를 했어요.", "Gắn -고 나서 trực tiếp sau gốc 먹다."),
    ("g03", "Cúng tổ tiên xong rồi tôi ăn canh bánh gạo. (지내다)", "차례를 지내고 나서 떡국을 먹었어요.", "Gắn -고 나서 trực tiếp sau gốc 지내다."),
    ("g04", "Chơi cầu lông xong rồi tôi đi tắm. (치다)", "배드민턴을 치고 나서 샤워했어요.", "Gắn -고 나서 sau gốc 치다."),
    ("g05", "Tan làm xong rồi cùng đi dạo nhé. (퇴근하다)", "퇴근하고 나서 같이 산책하러 가요.", "Gắn -고 나서 sau gốc 퇴근하다."),
    ("g06", "Đến nhà xong rồi tôi sẽ gọi điện. (도착하다)", "집에 도착하고 나서 전화할게요.", "Gắn -고 나서 sau gốc 도착하다."),
    ("g07", "Xem phim xong rồi tôi đi mua sắm. (보다)", "영화를 보고 나서 쇼핑했어요.", "Gắn -고 나서 sau gốc 보다."),
    ("g08", "Tôi biết chơi trò Yunnori. (하다)", "윷놀이를 할 줄 알아요.", "하다 không có 받침 → + ㄹ 줄 알아요."),
    ("g09", "Tôi không biết trượt băng. (타다)", "스케이트를 탈 줄 몰라요.", "타다 không có 받침 → + ㄹ 줄 몰라요."),
    ("g10", "Bạn có biết làm bánh gạo cay tteokbokki không? (만들다)", "떡볶이를 만들 줄 알아요?", "만들다 có 받침 ㄹ → giữ nguyên ㄹ + 줄 알아요."),
    ("g11", "Tôi không biết làm bánh songpyeon. (만들다)", "송편을 만들 줄 몰라요.", "만들다 giữ nguyên ㄹ + 줄 몰라요."),
    ("g12", "Tôi biết nấu canh bánh gạo. (끓이다)", "떡국을 끓일 줄 알아요.", "끓이다 không có 받침 → + ㄹ 줄 알아요."),
    ("g13", "Tôi biết mặc hanbok. (입다)", "한복을 입을 줄 알아요.", "입다 có 받침 ㅂ → + 을 줄 알아요."),
    ("g14", "Tôi biết ăn kim chi. (먹다)", "김치를 먹을 줄 알아요.", "먹다 có 받침 ㄱ → + 을 줄 알아요."),
    ("g15", "Tôi không biết cúi lạy chúc Tết. (세배하다)", "세배를 할 줄 몰라요.", "하다 không có 받침 → + ㄹ 줄 몰라요."),
]

# Tab 4: 14 câu bẫy chia đuôi '-(으)ㄹ 줄 알다/모르다'
PARTICLE_ITEMS = [
    ("1", "한복을 입( ? ) 알아요. [입다]", "-을 줄", "입다 có 받침 ㅂ → 입을 줄."),
    ("2", "윷놀이를 하( ? ) 알아요. [하다]", "-ㄹ 줄", "하다 không có 받침 → 할 줄."),
    ("3", "떡국을 끓이( ? ) 알아요. [끓이다]", "-ㄹ 줄", "끓이다 không có 받침 → 끓일 줄."),
    ("4", "불고기를 만들( ? ) 몰라요. [만들다]", "-ㄹ 줄", "만들다 có 받침 ㄹ → giữ nguyên ㄹ → 만들 줄."),
    ("5", "김치를 먹( ? ) 알아요. [먹다]", "-을 줄", "먹다 có 받침 ㄱ → 먹을 줄."),
    ("6", "스케이트를 타( ? ) 몰라요. [타다]", "-ㄹ 줄", "타다 không có 받침 → 탈 줄."),
    ("7", "한국어 책을 읽( ? ) 알아요. [읽다]", "-을 줄", "읽다 có 받침 ㄺ → 읽을 줄."),
    ("8", "송편을 만들( ? ) 알아요. [만들다]", "-ㄹ 줄", "만들다 giữ nguyên ㄹ → 만들 줄."),
    ("9", "볼링을 치( ? ) 알아요. [치다]", "-ㄹ 줄", "치다 không có 받침 → 칠 줄."),
    ("10", "사진을 찍( ? ) 알아요. [찍다]", "-을 줄", "찍다 có 받침 ㄱ → 찍을 줄."),
    ("11", "자전거를 타( ? ) 알아요. [타다]", "-ㄹ 줄", "타다 không có 받침 → 탈 줄."),
    ("12", "길을 찾( ? ) 알아요. [찾다]", "-을 줄", "찾다 có 받침 ㅈ → 찾을 줄."),
    ("13", "영어를 하( ? ) 몰라요. [하다]", "-ㄹ 줄", "하다 không có 받침 → 할 줄."),
    ("14", "손을 씻( ? ) 알아요. [씻다]", "-을 줄", "씻다 có 받침 ㅅ → 씻을 줄."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "① 한복을 입을 줄 알아요.", "① đúng vì 입다 có 받침 ㅂ cộng -을 줄 알아요. ② sai (끓일 줄), ③ sai (할 줄), ④ sai (만들 줄)."),
    ("2", "④ 가족들하고 같이 차례를 지냈어요.", "④ đúng vì 차례를 지내다 là cúng lễ tổ tiên. ① sai (덕담을 듣다/하다), ② sai (떡국을 먹다), ③ sai (소원을 빌다)."),
    ("3", "② 끓였습니다", "② 끓였습니다 đúng — nấu canh bánh gạo (떡국을 끓이다)."),
    ("4", "① 빌었습니다", "① 빌었습니다 đúng — ngắm trăng rằm và cầu nguyện điều ước (소원을 빌다)."),
    ("5", "② 추석에는 새로 수확한 쌀로 밥을 짓습니다.", "② đúng vì đoạn văn viết 추석에는 그해 새로 수확한 쌀로 밥을 지어 먹습니다. ① sai (đi tảo mộ vào sáng ngày lễ), ③ sai (làm songpyeon hôm trước), ④ sai (múa vòng tròn vào ban đêm)."),
    ("6", "① 하고 나서", "① 하고 나서 đúng — cúi lạy chúc Tết xong rồi nghe lời chúc tốt đẹp và nhận tiền lì xì."),
    ("7", "② 떡국을 끓일 줄 알아요.", "② đúng vì 끓이다 không có 받침 cộng -ㄹ 줄 알아요. ① sai (탈 줄), ③ sai (만들 줄), ④ sai (먹을 줄)."),
    ("8", "① 부럼", "① 부럼 đúng — hạt cứng ăn vào rằm tháng Giêng (정월대보름) để phòng tránh bệnh ngoài da."),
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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 1 (BẢN MỚI) - BÀI 28: 한국의 명절", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 28", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE LỄ TẾT 설날 & 추석 (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 74, 104])

    # Phần 2
    section_title(f"PHẦN 2: NGÀY TẾT 설날, TRUNG THU 추석 & TỪ VỰNG EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 50, 72, 56])

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-고 나서' & '-(으)ㄹ 줄 알다/모르다' ({len(GRAMMAR_ITEMS)} THẺ)")
    rows_p3 = [
        (str(i), prompt, kr_back, note)
        for i, (_code, prompt, kr_back, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn", "Giải thích"], rows_p3, [12, 62, 62, 54])

    # Phần 4
    section_title(f"PHẦN 4: BẪY CHIA ĐUÔI '-(으)ㄹ 줄 알다/모르다' ({len(PARTICLE_ITEMS)} CÂU)")
    rows_p4 = [(num, sent, ans, exp) for num, sent, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 72, 24, 82])

    # Phần 5
    section_title(f"PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK ({len(READING_ITEMS)} CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p5, [12, 68, 110])

    out_pdf = PDF_DIR / "Dap_an_Bai_28_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
