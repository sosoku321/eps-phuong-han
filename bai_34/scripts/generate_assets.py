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

# Tab 1: 12 câu luyện nghe Phòng chống quấy rối & Xử lý
LISTENING_ITEMS = [
    ("q01", "가해자", "thủ phạm / người gây hại", "가해자 là thủ phạm / người gây hại, trái nghĩa với 피해자 (nạn nhân)."),
    ("q02", "피해자", "nạn nhân", "피해자 là nạn nhân bị quấy rối hoặc gây hại."),
    ("q03", "증거", "bằng chứng", "증거 là bằng chứng (để trình báo), khác với 증인 (nhân chứng)."),
    ("q04", "증인", "nhân chứng", "증인 là nhân chứng (người chứng kiến sự việc)."),
    ("q05", "불쾌감", "cảm giác khó chịu", "불쾌감 là cảm giác khó chịu, bực bội khi nghe/thấy điều không đúng mực."),
    ("q06", "수치심", "cảm giác xấu hổ, nhục nhã", "수치심 là cảm giác xấu hổ, nhục nhã."),
    ("q07", "거부감", "cảm giác khó chịu, bài xích", "거부감 là cảm giác bài xích, khó chịu và không muốn tiếp nhận."),
    ("q08", "성적 농담", "lời đùa nhạy cảm về tình dục", "성적 농담 là lời đùa nhạy cảm về tình dục."),
    ("q09", "음담패설", "lời nói tục tĩu, dâm ô", "음담패설 là lời nói tục tĩu, dâm ô."),
    ("q10", "음란물", "ấn phẩm, hình ảnh khiêu dâm", "음란물 là ấn phẩm, hình ảnh hoặc video khiêu dâm."),
    ("q11", "신고하다", "khai báo, trình báo", "신고하다 là khai báo, trình báo sự việc với cơ quan chức năng hoặc công ty."),
    ("q12", "요구하다", "yêu cầu", "요구하다 là yêu cầu (ví dụ: yêu cầu xin lỗi)."),
]

# Tab 2: 52 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; không phiên âm [...])
VOCAB_ITEMS = [
    # Quấy rối tình dục (20 thẻ)
    ("v01", "불쾌감", "cảm giác khó chịu", "Quấy rối tình dục"),
    ("v02", "수치심", "cảm giác xấu hổ, nhục nhã", "Quấy rối tình dục"),
    ("v03", "거부감", "cảm giác khó chịu, bài xích", "Quấy rối tình dục"),
    ("v04", "성적 농담", "lời đùa nhạy cảm về tình dục", "Quấy rối tình dục"),
    ("v05", "성차별적 언어", "ngôn ngữ phân biệt giới tính", "Quấy rối tình dục"),
    ("v06", "성희롱", "quấy rối tình dục", "Quấy rối tình dục"),
    ("v07", "신체 접촉", "đụng chạm cơ thể", "Quấy rối tình dục"),
    ("v08", "음담패설", "lời nói tục tĩu, dâm ô", "Quấy rối tình dục"),
    ("v09", "음란물", "ấn phẩm / hình ảnh khiêu dâm", "Quấy rối tình dục"),
    ("v10", "느끼다", "cảm thấy", "Quấy rối tình dục"),
    ("v11", "상대방", "đối phương", "Quấy rối tình dục"),
    ("v12", "심하다", "nghiêm trọng, quá mức", "Quấy rối tình dục"),
    ("v13", "아까", "lúc nãy", "Quấy rối tình dục"),
    ("v14", "표정", "nét mặt, biểu cảm", "Quấy rối tình dục"),
    ("v15", "깜짝", "giật mình", "Quấy rối tình dục"),
    ("v16", "놀라다", "ngạc nhiên, hốt hoảng", "Quấy rối tình dục"),
    ("v17", "의도", "ý định", "Quấy rối tình dục"),
    ("v18", "예민하다", "nhạy cảm", "Quấy rối tình dục"),
    ("v19", "문제", "vấn đề", "Quấy rối tình dục"),
    ("v20", "조심하다", "cẩn thận", "Quấy rối tình dục"),
    # Phòng chống & Xử lý (20 thẻ)
    ("v21", "성 인지 감수성", "nhận thức nhạy cảm về giới", "Phòng chống & Xử lý"),
    ("v22", "양성평등", "bình đẳng giới", "Phòng chống & Xử lý"),
    ("v23", "성별 차이", "sự khác biệt giới tính", "Phòng chống & Xử lý"),
    ("v24", "가해자", "thủ phạm / người gây hại", "Phòng chống & Xử lý"),
    ("v25", "피해자", "nạn nhân", "Phòng chống & Xử lý"),
    ("v26", "증거", "bằng chứng", "Phòng chống & Xử lý"),
    ("v27", "증인", "nhân chứng", "Phòng chống & Xử lý"),
    ("v28", "의사를 표현하다", "bày tỏ ý kiến / thái độ", "Phòng chống & Xử lý"),
    ("v29", "신고하다", "khai báo, trình báo", "Phòng chống & Xử lý"),
    ("v30", "요구하다", "yêu cầu", "Phòng chống & Xử lý"),
    ("v31", "발생하다", "xảy ra, phát sinh", "Phòng chống & Xử lý"),
    ("v32", "이해하다", "hiểu", "Phòng chống & Xử lý"),
    ("v33", "행동하다", "hành động", "Phòng chống & Xử lý"),
    ("v34", "상황", "tình huống", "Phòng chống & Xử lý"),
    ("v35", "알아차리다", "nhận ra", "Phòng chống & Xử lý"),
    ("v36", "분명하다", "rõ ràng", "Phòng chống & Xử lý"),
    ("v37", "당하다", "bị, chịu (điều không hay)", "Phòng chống & Xử lý"),
    ("v38", "확보하다", "thu thập, bảo đảm", "Phòng chống & Xử lý"),
    ("v39", "성범죄", "tội phạm tình dục", "Phòng chống & Xử lý"),
    ("v40", "성추행", "xâm hại tình dục", "Phòng chống & Xử lý"),
    # Từ vựng EPS bổ sung (12 thẻ)
    ("v41", "예방 교육", "buổi tập huấn phòng ngừa", "Từ vựng EPS bổ sung"),
    ("v42", "굴욕감", "cảm giác nhục nhã, bị sỉ nhục", "Từ vựng EPS bổ sung"),
    ("v43", "불이익", "sự bất lợi, thiệt thòi", "Từ vựng EPS bổ sung"),
    ("v44", "강요하다", "ép buộc, cưỡng ép", "Từ vựng EPS bổ sung"),
    ("v45", "보호하다", "bảo vệ", "Từ vựng EPS bổ sung"),
    ("v46", "형사 처벌", "hình phạt hình sự", "Từ vựng EPS bổ sung"),
    ("v47", "손해배상", "bồi thường thiệt hại", "Từ vựng EPS bổ sung"),
    ("v48", "경고", "cảnh cáo", "Từ vựng EPS bổ sung"),
    ("v49", "감봉", "cắt / trừ lương", "Từ vựng EPS bổ sung"),
    ("v50", "해고", "sa thải", "Từ vựng EPS bổ sung"),
    ("v51", "정신적 고통", "nỗi đau / tổn thương tinh thần", "Từ vựng EPS bổ sung"),
    ("v52", "근무 환경", "môi trường làm việc", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-던데요' & '-(느)ㄴ다고/다고 하다'
GRAMMAR_ITEMS = [
    ("g01", "Bộ phim xem hôm qua thú vị lắm đấy. (재미있다)", "어제 본 영화가 재미있던데요.", "Kể lại trải nghiệm trực tiếp + -던데요"),
    ("g02", "Sáng nay tôi thấy Agung mặc vest đấy. (입고 있다)", "오전에 아궁 씨를 봤는데 정장을 입고 있던데요.", "Hành động đang diễn ra đã nhìn thấy + -던데요"),
    ("g03", "Nét mặt của Nitchanan trông tối sầm lại đấy. (어둡다)", "닛차난 씨의 표정이 어둡던데요.", "Gắn -던데요 trực tiếp sau 어둡다"),
    ("g04", "Hôm qua tôi lần đầu ăn thử canh kim chi rồi, không cay lắm đâu. (맵지 않다)", "어제 김치찌개를 처음 먹어 봤는데 별로 맵지 않던데요.", "Gắn -던데요 sau 맵지 않- → 맵지 않던데요"),
    ("g05", "Tôi đã đến thử ký túc xá nơi Amina đang sống, cơ sở vật chất tốt lắm đấy. (좋다)", "아미나 씨가 살고 있는 기숙사에 가 봤는데 시설이 좋던데요.", "Gắn -던데요 sau 좋다"),
    ("g06", "Thứ sáu tôi đi karaoke với Carlo, anh ấy hát hay lắm đấy. (잘하다)", "금요일에 칼로 씨하고 노래방에 갔는데 노래를 잘하던데요.", "Gắn -던데요 sau 잘하다"),
    ("g07", "Cảnh sắc đảo Jeju đẹp thật sự đấy. (아름답다)", "제주도 경치가 정말 아름답던데요.", "Gắn -던데요 trực tiếp sau 아름답다"),
    ("g08", "Carlo nói tháng sau sẽ chuyển nhà. (이사하다)", "칼로 씨가 다음 달에 이사한다고 해요.", "이사하다 động từ không 받침 → -ㄴ다고 해요"),
    ("g09", "Amina nói ngày mai sẽ tham gia buổi tập huấn phòng chống quấy rối tình dục. (듣다)", "아미나 씨가 내일 성희롱 예방 교육을 듣는다고 해요.", "듣다 động từ có 받침 → -는다고 해요"),
    ("g10", "Phương nói không nên đùa quá trớn đâu. (좋다)", "프엉 씨가 심한 농담은 안 하는 게 좋다고 해요.", "좋다 tính từ → -다고 해요"),
    ("g11", "Jinsu nói ngày mai là sinh nhật của Madhu. (생일)", "진수 씨가 내일이 마두 씨 생일이라고 해요.", "Danh từ 생일 → -(이)라고 해요"),
    ("g12", "Madhu nói dạo này xưởng nhiều việc lắm. (많다)", "마두 씨가 요즘 공장에 일이 많다고 해요.", "많다 tính từ → -다고 해요"),
    ("g13", "Nghe nói ngày mai tất cả đều phải tham gia buổi tập huấn phòng chống quấy rối tình dục. (받아야 하다)", "내일 모두 성희롱 예방 교육을 받아야 한다고 해요.", "Động từ 하다 → -ㄴ다고 해요"),
    ("g14", "Nghe nói hôm qua Phương không ngủ được. (못 자다)", "어제 프엉 씨가 잠을 못 잤다고 해요.", "Thì quá khứ -았/었- → -다고 해요"),
    ("g15", "Nghe nói lời đùa nhạy cảm về tình dục là vấn đề rất nhạy cảm. (문제)", "성적 농담은 아주 예민한 문제라고 해요.", "Danh từ 문제 không 받침 → -라고 해요"),
]

# Tab 4: 14 câu bẫy chia trích dẫn gián tiếp ('-는다고' vs '-ㄴ다고' vs '-다고')
PARTICLE_ITEMS = [
    ("1", "칼로 씨가 점심을 먹( ? ) 해요. [먹다]", "-는다고", "먹다 động từ có 받침 → 먹는다고."),
    ("2", "진수 씨가 내일 오( ? ) 해요. [오다]", "-ㄴ다고", "오다 động từ không 받침 → 온다고."),
    ("3", "이 식당 불고기가 정말 맛있( ? ) 해요. [맛있다]", "-다고", "맛있다 tính từ → 맛있다고."),
    ("4", "아미나 씨가 예방 교육을 듣( ? ) 해요. [듣다]", "-는다고", "듣다 động từ có 받침 → 듣는다고."),
    ("5", "유수프 씨가 요즘 많이 바쁘( ? ) 해요. [바쁘다]", "-다고", "바쁘다 tính từ → 바쁘다고."),
    ("6", "마두 씨가 불고기를 만들( ? ) 해요. [만들다]", "-ㄴ다고", "만들다 bỏ ㄹ + ㄴ다고 → 만든다고."),
    ("7", "오늘 성희롱 예방 교육이 있( ? ) 해요. [있다]", "-다고", "있다 luôn cộng -다고 → 있다고."),
    ("8", "마두 씨가 다음 달에 이사하( ? ) 해요. [이사하다]", "-ㄴ다고", "이사하다 động từ không 받침 → 이사한다고."),
    ("9", "상대방이 불쾌감을 느낄 수 있( ? ) 해요. [있다]", "-다고", "-(으)ㄹ 수 있다 → 있다고."),
    ("10", "요즘 공장에 일이 많( ? ) 해요. [많다]", "-다고", "많다 tính từ → 많다고."),
    ("11", "아궁 씨가 책을 읽( ? ) 해요. [읽다]", "-는다고", "읽다 động từ có 받침 → 읽는다고."),
    ("12", "성 인지 감수성이 필요하( ? ) 해요. [필요하다]", "-다고", "필요하다 tính từ → 필요하다고."),
    ("13", "프엉 씨가 어제 잠을 못 잤( ? ) 해요. [못 잤다]", "-다고", "Thì quá khứ -았/었- → -다고."),
    ("14", "반장님이 지금 회사에 가( ? ) 해요. [가다]", "-ㄴ다고", "가다 động từ không 받침 → 간다고."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "③ 나의 농담에 상대방은 불쾌감을 느낄 수 있다고 합니다.", "③ -(으)ㄹ 수 있다 + -다고 합니다 dùng đúng. Sai: ① 있는다고 → 있다고; ② 안되는다고 → 안 된다고; ④ 필요한다고 → 필요하다고."),
    ("2", "② 농담", "② 농담 (lời đùa) khiến đối phương cảm thấy khó chịu là điều không được làm."),
    ("3", "③ 증거", "③ 증거 (bằng chứng) — khi bị quấy rối tình dục phải thu thập bằng chứng và trình báo."),
    ("4", "① 빨리 사과했습니다.", "① 빨리 사과했습니다 (đã nhanh chóng xin lỗi) phù hợp khi đồng nghiệp thấy khó chịu vì lời đùa."),
    ("5", "② 성희롱은 피해자에게 큰 정신적 고통을 줄 수 있다.", "② đúng — đoạn văn nêu rõ: 성희롱은 피해자에게 심각한 정신적 고통을 줄 수 있으며 (có thể gây tổn thương tinh thần nghiêm trọng cho nạn nhân)."),
    ("6", "① 어둡던데요", "① 어둡던데요 (trông tối sầm lại đấy) dùng đúng để kể lại điều trực tiếp nhìn thấy. ② 어둡는다고 해요 sai ngữ pháp (tính từ không cộng -는다고)."),
    ("7", "① 아미나 씨가 내일 교육을 듣는다고 해요.", "① 듣다 là động từ có 받침 → 듣는다고 해요. Sai: ② 듣다고 → 듣는다고; ③ 많는다고 → 많다고; ④ 재미있ㄴ다고 → 재미있다고."),
    ("8", "① 양성평등", "① 양성평등 (bình đẳng giới) — để phòng chống quấy rối tình dục nơi làm việc cần hiểu rõ bình đẳng giới."),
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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 2 (BẢN MỚI) - BÀI 34: 성희롱 및 성추행 예방", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 34", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE PHÒNG CHỐNG QUẤY RỐI & XỬ LÝ (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 74, 104])

    # Phần 2
    section_title(f"PHẦN 2: QUẤY RỐI TÌNH DỤC, PHÒNG CHỐNG & TỪ VỰNG EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 46, 78, 54])

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-던데요' & '-(느)ㄴ다고/다고 하다' ({len(GRAMMAR_ITEMS)} THẺ)")
    rows_p3 = [
        (str(i), prompt, kr_back, note)
        for i, (_code, prompt, kr_back, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn", "Giải thích"], rows_p3, [12, 62, 62, 54])

    # Phần 4
    section_title(f"PHẦN 4: BẪY CHIA TRÍCH DẪN GIÁN TIẾP ('-는다고' vs '-ㄴ다고' vs '-다고') ({len(PARTICLE_ITEMS)} CÂU)")
    rows_p4 = [(num, sent, ans, exp) for num, sent, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 74, 24, 80])

    # Phần 5
    section_title(f"PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK ({len(READING_ITEMS)} CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p5, [12, 72, 106])

    out_pdf = PDF_DIR / "Dap_an_Bai_34_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
