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

# Tab 1: 12 câu luyện nghe Ngày kỷ niệm & Nghi lễ
LISTENING_ITEMS = [
    ("q01", "삼일절", "Ngày Phong trào Độc lập (1/3)", "삼일절 là Ngày Phong trào Độc lập (1/3)."),
    ("q02", "광복절", "Ngày Giải phóng / Độc lập (15/8)", "광복절 là Ngày Giải phóng / Độc lập (15/8)."),
    ("q03", "개천절", "Ngày Lập quốc (3/10)", "개천절 là Ngày Lập quốc (3/10)."),
    ("q04", "한글날", "Ngày Hangeul (9/10)", "한글날 là Ngày Hangeul (9/10)."),
    ("q05", "어린이날", "Ngày Thiếu nhi (5/5)", "어린이날 là Ngày Thiếu nhi (5/5)."),
    ("q06", "어버이날", "Ngày Cha mẹ (8/5)", "어버이날 là Ngày Cha mẹ (8/5)."),
    ("q07", "근로자의 날", "Ngày Quốc tế Lao động (1/5)", "근로자의 날 là Ngày Quốc tế Lao động (1/5)."),
    ("q08", "스승의 날", "Ngày Nhà giáo (15/5)", "스승의 날 là Ngày Nhà giáo (15/5)."),
    ("q09", "축의금", "tiền mừng cưới", "축의금 là tiền mừng cưới / hỷ sự, khác với 조의금 (tiền phúng điếu)."),
    ("q10", "조의금", "tiền phúng điếu", "조의금 là tiền phúng điếu trong đám tang."),
    ("q11", "초대하다", "mời", "초대하다 là mời (người khác đến dự), trái nghĩa với 초대를 받다 (được mời)."),
    ("q12", "초대를 받다", "được mời", "초대를 받다 là nhận được lời mời."),
]

# Tab 2: 53 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; không phiên âm [...])
VOCAB_ITEMS = [
    # Quốc lễ & Ngày kỷ niệm (20 thẻ)
    ("v01", "삼일절", "Ngày Phong trào Độc lập (1/3)", "Quốc lễ & Ngày kỷ niệm"),
    ("v02", "광복절", "Ngày Giải phóng / Độc lập (15/8)", "Quốc lễ & Ngày kỷ niệm"),
    ("v03", "개천절", "Ngày Lập quốc (3/10)", "Quốc lễ & Ngày kỷ niệm"),
    ("v04", "한글날", "Ngày Hangeul (9/10)", "Quốc lễ & Ngày kỷ niệm"),
    ("v05", "근로자의 날", "Ngày Quốc tế Lao động (1/5)", "Quốc lễ & Ngày kỷ niệm"),
    ("v06", "어린이날", "Ngày Thiếu nhi (5/5)", "Quốc lễ & Ngày kỷ niệm"),
    ("v07", "어버이날", "Ngày Cha mẹ (8/5)", "Quốc lễ & Ngày kỷ niệm"),
    ("v08", "스승의 날", "Ngày Nhà giáo (15/5)", "Quốc lễ & Ngày kỷ niệm"),
    ("v09", "기념하다", "kỷ niệm", "Quốc lễ & Ngày kỷ niệm"),
    ("v10", "국기를 달다", "treo quốc kỳ", "Quốc lễ & Ngày kỷ niệm"),
    ("v11", "행사를 하다", "tổ chức sự kiện", "Quốc lễ & Ngày kỷ niệm"),
    ("v12", "꽃을 달아 드리다", "cài hoa cho (bố mẹ/thầy cô)", "Quốc lễ & Ngày kỷ niệm"),
    ("v13", "마음을 전하다", "bày tỏ tấm lòng / sự biết ơn", "Quốc lễ & Ngày kỷ niệm"),
    ("v14", "선물을 주다", "tặng quà (cho bạn/người nhỏ hơn)", "Quốc lễ & Ngày kỷ niệm"),
    ("v15", "선물을 드리다", "biếu quà (cho người lớn)", "Quốc lễ & Ngày kỷ niệm"),
    ("v16", "이날", "ngày này", "Quốc lễ & Ngày kỷ niệm"),
    ("v17", "감사", "sự biết ơn", "Quốc lễ & Ngày kỷ niệm"),
    ("v18", "어리다", "nhỏ tuổi", "Quốc lễ & Ngày kỷ niệm"),
    ("v19", "조카", "cháu (con của anh chị em)", "Quốc lễ & Ngày kỷ niệm"),
    ("v20", "독립", "độc lập", "Quốc lễ & Ngày kỷ niệm"),
    # Ngày đặc biệt trong đời (21 thẻ)
    ("v21", "돌", "thôi nôi (1 tuổi)", "Ngày đặc biệt trong đời"),
    ("v22", "돌잔치", "tiệc thôi nôi", "Ngày đặc biệt trong đời"),
    ("v23", "환갑", "lễ mừng thọ 60 tuổi (từ phổ biến)", "Ngày đặc biệt trong đời"),
    ("v24", "회갑", "lễ mừng thọ 60 tuổi (cách gọi khác)", "Ngày đặc biệt trong đời"),
    ("v25", "칠순", "lễ mừng thọ 70 tuổi", "Ngày đặc biệt trong đời"),
    ("v26", "결혼식", "lễ cưới", "Ngày đặc biệt trong đời"),
    ("v27", "축의금", "tiền mừng cưới", "Ngày đặc biệt trong đời"),
    ("v28", "장례식", "đám tang", "Ngày đặc biệt trong đời"),
    ("v29", "조의금", "tiền phúng điếu", "Ngày đặc biệt trong đời"),
    ("v30", "초대하다", "mời", "Ngày đặc biệt trong đời"),
    ("v31", "초대를 받다", "được mời", "Ngày đặc biệt trong đời"),
    ("v32", "참석하다", "tham dự", "Ngày đặc biệt trong đời"),
    ("v33", "축하하다", "chúc mừng", "Ngày đặc biệt trong đời"),
    ("v34", "동료", "đồng nghiệp", "Ngày đặc biệt trong đời"),
    ("v35", "잔치", "tiệc, yến tiệc", "Ngày đặc biệt trong đời"),
    ("v36", "아기", "em bé", "Ngày đặc biệt trong đời"),
    ("v37", "첫 번째", "thứ nhất", "Ngày đặc biệt trong đời"),
    ("v38", "장난감", "đồ chơi", "Ngày đặc biệt trong đời"),
    ("v39", "금반지", "nhẫn vàng", "Ngày đặc biệt trong đời"),
    ("v40", "아직", "vẫn chưa", "Ngày đặc biệt trong đời"),
    ("v41", "집들이", "tiệc tân gia", "Ngày đặc biệt trong đời"),
    # Từ vựng EPS bổ sung (12 thẻ)
    ("v42", "법정공휴일", "ngày nghỉ lễ theo pháp luật", "Từ vựng EPS bổ sung"),
    ("v43", "기념식", "lễ kỷ niệm", "Từ vựng EPS bổ sung"),
    ("v44", "경축 행사", "sự kiện / lễ chào mừng", "Từ vựng EPS bổ sung"),
    ("v45", "국기를 게양하다", "treo quốc kỳ (từ trang trọng)", "Từ vựng EPS bổ sung"),
    ("v46", "일생의례", "nghi lễ vòng đời", "Từ vựng EPS bổ sung"),
    ("v47", "전통 혼례", "hôn lễ truyền thống", "Từ vựng EPS bổ sung"),
    ("v48", "폐백", "lễ lạy chào nhà chồng sau lễ cưới", "Từ vựng EPS bổ sung"),
    ("v49", "조문객", "khách đến viếng đám tang", "Từ vựng EPS bổ sung"),
    ("v50", "묵념", "phút mặc niệm", "Từ vựng EPS bổ sung"),
    ("v51", "위로하다", "an ủi, chia buồn", "Từ vựng EPS bổ sung"),
    ("v52", "기일", "ngày giỗ", "Từ vựng EPS bổ sung"),
    ("v53", "제사를 지내다", "cúng giỗ", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-는' & '-아/어 봤다'
GRAMMAR_ITEMS = [
    ("g01", "Người đang chụp ảnh ở đằng kia là Wangmin. (찍다)", "저기에서 사진을 찍는 사람이 왕민 씨예요.", "찍다 là động từ → + 는."),
    ("g02", "Ngày Nhà giáo là ngày bày tỏ lòng biết ơn tới thầy cô. (전하다)", "스승의 날은 선생님께 감사의 마음을 전하는 날이에요.", "전하다 là động từ → + 는."),
    ("g03", "Tôi làm công việc chế tạo đồ nội thất. (만들다)", "저는 가구 만드는 일을 해요.", "만들다 có 받침 ㄹ → bỏ ㄹ + 는."),
    ("g04", "Đây là công ty nơi Dara làm việc. (일하다)", "여기는 다라 씨가 일하는 회사예요.", "일하다 là động từ → + 는."),
    ("g05", "Bộ phim Phukham xem là phim Hàn Quốc. (보다)", "푸캄 씨가 보는 영화는 한국 영화예요.", "보다 là động từ → + 는."),
    ("g06", "Tôi sẽ gửi quà cho người bạn sống ở Việt Nam. (살다)", "베트남에 사는 친구에게 선물을 보낼 거예요.", "살다 có 받침 ㄹ → bỏ ㄹ + 는."),
    ("g07", "Bản nhạc đang nghe bây giờ là K-pop. (듣다)", "지금 듣는 음악은 K-팝이에요.", "듣다 gặp ㄴ giữ nguyên ㄷ → 듣는."),
    ("g08", "Tôi đã từng đi đám cưới của đồng nghiệp. (가다)", "회사 동료의 결혼식에 가 봤어요.", "가다 có nguyên âm ㅏ → 가 봤어요."),
    ("g09", "Tôi đã từng nhận tư vấn ở trung tâm hỗ trợ lao động nước ngoài. (받다)", "외국인노동자지원센터에서 상담을 받아 봤어요.", "받다 có nguyên âm ㅏ → 받아 봤어요."),
    ("g10", "Trước đây tôi từng dùng dịch vụ phiên dịch, rất tiện. (이용하다)", "예전에 통역 서비스를 이용해 봤는데 정말 편리했어요.", "Đuôi 하다 → 이용해 봤는데."),
    ("g11", "Bạn đã từng tham gia cuộc thi hát cho lao động nước ngoài chưa? (나가다)", "외국인 근로자 노래자랑에 나가 봤어요?", "나가다 có nguyên âm ㅏ → 나가 봤어요."),
    ("g12", "Lần đầu tiên ở Hàn tôi đã thử chơi bowling. (치다)", "한국에서 처음 볼링을 쳐 봤어요.", "치다 có nguyên âm ㅣ → 쳐 봤어요."),
    ("g13", "Tôi đã từng làm bulgogi ở ký túc xá. (만들다)", "기숙사에서 불고기를 만들어 봤어요.", "만들다 có nguyên âm ㅡ → 만들어 봤어요."),
    ("g14", "Tôi đã thử gửi tin nhắn bằng tiếng Hàn. (보내다)", "한국어로 메시지를 보내 봤어요.", "보내다 có nguyên âm ㅐ → 보내 봤어요."),
    ("g15", "Tôi chưa từng làm kim chi. (만들다)", "아직 김치를 못 만들어 봤어요.", "Phủ định kinh nghiệm với 못 -아/어 봤다."),
]

# Tab 4: 14 câu bẫy chia kinh nghiệm '-아/어/해 봤다'
PARTICLE_ITEMS = [
    ("1", "한국에서 2년 동안 ( ? ). [살다]", "-아 봤다", "살다 có nguyên âm ㅏ → 살아 봤다."),
    ("2", "동료의 결혼식에 ( ? ). [가다]", "-아 봤다", "가다 có nguyên âm ㅏ → 가 봤다."),
    ("3", "한국어를 ( ? ). [배우다]", "-어 봤다", "배우다 có nguyên âm ㅜ → 배워 봤다."),
    ("4", "경복궁을 ( ? ). [구경하다]", "-해 봤다", "구경하다 → 구경해 봤다."),
    ("5", "통역 서비스를 ( ? ). [이용하다]", "-해 봤다", "이용하다 → 이용해 봤다."),
    ("6", "기숙사에서 불고기를 ( ? ). [만들다]", "-어 봤다", "만들다 có nguyên âm ㅡ → 만들어 봤다."),
    ("7", "한국에서 처음 볼링을 ( ? ). [치다]", "-어 봤다", "치다 có nguyên âm ㅣ → 쳐 봤다."),
    ("8", "상담센터에서 상담을 ( ? ). [받다]", "-아 봤다", "받다 có nguyên âm ㅏ → 받아 봤다."),
    ("9", "노래자랑 대회에 ( ? ). [나가다]", "-아 봤다", "나가다 có nguyên âm ㅏ → 나가 봤다."),
    ("10", "삼계탕을 ( ? ). [먹다]", "-어 봤다", "먹다 có nguyên âm ㅓ → 먹어 봤다."),
    ("11", "한국어로 메시지를 ( ? ). [보내다]", "-어 봤다", "보내다 có nguyên âm ㅐ → 보내 봤다."),
    ("12", "자원 봉사를 ( ? ). [하다]", "-해 봤다", "하다 → 해 봤다."),
    ("13", "친구 집에서 같이 ( ? ). [놀다]", "-아 봤다", "놀다 có nguyên âm ㅗ → 놀아 봤다."),
    ("14", "한복을 ( ? ). [입다]", "-어 봤다", "입다 có nguyên âm ㅣ → 입어 봤다."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "③ 국경일", "③ 국경일 đúng — 한글날 (Ngày Hangeul) là một ngày quốc lễ (국경일) của Hàn Quốc."),
    ("2", "④ 지금 듣는 음악은 K-팝이에요.", "④ đúng vì 듣다 là động từ cộng -는 → 듣는. ① sai (따뜻한), ② sai (만드는), ③ sai (가까운)."),
    ("3", "② 집들이를 하려고 합니다", "② 집들이를 하려고 합니다 đúng — dọn xong nhà rồi nên cuối tuần định tổ chức tiệc tân gia (집들이) và mời đồng nghiệp tới chơi."),
    ("4", "④ 부모님 생각이 많이 났습니다", "④ 부모님 생각이 많이 났습니다 đúng — nhìn đồng nghiệp đi thăm bố mẹ vào Ngày Cha mẹ nên nhớ đến bố mẹ rất nhiều."),
    ("5", "④ 국경일을 기념하기 위해 경축 행사를 합니다.", "④ đúng vì đoạn văn nói để kỷ niệm các ngày quốc lễ, nhiều lễ kỷ niệm và sự kiện chào mừng (경축 행사) được tổ chức. ① sai (trừ 제헌절), ③ sai (do nhà nước quy định)."),
    ("6", "① 가 봤는데", "① 가 봤는데 đúng — đã từng đi dự tiệc thôi nôi của con đồng nghiệp và thấy rất vui."),
    ("7", "① 자주 만드는 음식이 뭐예요?", "① đúng vì 만들다 bỏ ㄹ cộng -는 → 만드는. ② sai (살다 → 사는), ③ sai (춥다 là tính từ → 추운), ④ sai (예쁘다 là tính từ → 예쁜)."),
    ("8", "① 축의금", "① 축의금 đúng — khi đi đám cưới (결혼식), người ta chuẩn bị tiền mừng cưới (축의금) để chúc mừng."),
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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 1 (BẢN MỚI) - BÀI 27: 한국의 기념일", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 27", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE NGÀY KỶ NIỆM & NGHI LỄ (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 74, 104])

    # Phần 2
    section_title(f"PHẦN 2: QUỐC LỄ, NGÀY ĐẶC BIỆT & TỪ VỰNG EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 50, 72, 56])

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-는' & '-아/어 봤다' ({len(GRAMMAR_ITEMS)} THẺ)")
    rows_p3 = [
        (str(i), prompt, kr_back, note)
        for i, (_code, prompt, kr_back, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn", "Giải thích"], rows_p3, [12, 62, 62, 54])

    # Phần 4
    section_title(f"PHẦN 4: BẪY CHIA KINH NGHIỆM '-아/어/해 봤다' ({len(PARTICLE_ITEMS)} CÂU)")
    rows_p4 = [(num, sent, ans, exp) for num, sent, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 72, 24, 82])

    # Phần 5
    section_title(f"PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK ({len(READING_ITEMS)} CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p5, [12, 68, 110])

    out_pdf = PDF_DIR / "Dap_an_Bai_27_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
