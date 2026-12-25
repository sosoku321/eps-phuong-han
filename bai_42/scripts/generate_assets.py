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

# Tab 1: 12 câu luyện nghe Dụng cụ mộc & Quy trình sơn
LISTENING_ITEMS = [
    ("q01", "대패", "cái bào gỗ", "대패 là cái bào gỗ dùng để làm nhẵn bề mặt gỗ."),
    ("q02", "끌", "cái đục gỗ", "끌 là cái đục gỗ dùng để khoét rãnh (홈을 파다)."),
    ("q03", "클램프", "cái kẹp gỗ", "클램프 là cái kẹp gỗ dùng để cố định gỗ khi làm việc."),
    ("q04", "테이블톱", "máy cưa bàn", "테이블톱 là máy cưa bàn dùng để cắt gỗ nguyên khối."),
    ("q05", "길이", "chiều dài", "길이 là chiều dài, khác với 폭 (chiều rộng/khổ) và 두께 (độ dày)."),
    ("q06", "폭", "chiều rộng / khổ", "폭 là chiều rộng / khổ của tấm gỗ."),
    ("q07", "사포", "giấy nhám", "사포 là giấy nhám dùng để chà nhám (사포질을 하다)."),
    ("q08", "퍼티", "bột trét", "퍼티 là bột trét dùng để lấp đầy rãnh gỗ (홈을 메우다)."),
    ("q09", "젯소", "sơn lót", "젯소 là sơn lót (초벌재), khác với 바니시 (sơn phủ bóng - 마감재)."),
    ("q10", "바니시", "sơn bóng", "바니시 là sơn bóng / sơn phủ bảo vệ bề mặt (마감재)."),
    ("q11", "롤러", "con lăn sơn", "롤러 là con lăn sơn, khác với 붓 (cọ sơn) và 스프레이 건 (súng phun)."),
    ("q12", "열풍기", "quạt sấy nóng", "열풍기 là quạt sấy nóng dùng để sấy khô đồ gỗ sau khi sơn."),
]

# Tab 2: 54 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; không phiên âm ngoặc vuông)
VOCAB_ITEMS = [
    # Chuẩn bị làm đồ gỗ (17 thẻ)
    ("v01", "원목", "gỗ nguyên khối", "Chuẩn bị làm đồ gỗ"),
    ("v02", "목재", "gỗ (vật liệu)", "Chuẩn bị làm đồ gỗ"),
    ("v03", "센티미터", "xăng-ti-mét (cm)", "Chuẩn bị làm đồ gỗ"),
    ("v04", "밀리미터", "mi-li-mét (mm)", "Chuẩn bị làm đồ gỗ"),
    ("v05", "인치", "inch", "Chuẩn bị làm đồ gỗ"),
    ("v06", "길이", "chiều dài", "Chuẩn bị làm đồ gỗ"),
    ("v07", "폭", "chiều rộng / khổ", "Chuẩn bị làm đồ gỗ"),
    ("v08", "두께", "độ dày", "Chuẩn bị làm đồ gỗ"),
    ("v09", "테이블톱", "máy cưa bàn", "Chuẩn bị làm đồ gỗ"),
    ("v10", "날물", "lưỡi cưa", "Chuẩn bị làm đồ gỗ"),
    ("v11", "그라인더", "máy mài", "Chuẩn bị làm đồ gỗ"),
    ("v12", "대패", "cái bào gỗ", "Chuẩn bị làm đồ gỗ"),
    ("v13", "끌", "cái đục gỗ", "Chuẩn bị làm đồ gỗ"),
    ("v14", "클램프", "cái kẹp gỗ", "Chuẩn bị làm đồ gỗ"),
    ("v15", "메모하다", "ghi chép lại", "Chuẩn bị làm đồ gỗ"),
    ("v16", "홈을 파다", "khoét rãnh", "Chuẩn bị làm đồ gỗ"),
    ("v54", "-짜리", "loại có cỡ / giá trị... (25mm짜리)", "Chuẩn bị làm đồ gỗ"),
    # Chà nhám & Sơn phủ (25 thẻ)
    ("v17", "분무기", "bình xịt", "Chà nhám & Sơn phủ"),
    ("v18", "물을 뿌리다", "phun / xịt nước", "Chà nhám & Sơn phủ"),
    ("v19", "사포", "giấy nhám", "Chà nhám & Sơn phủ"),
    ("v20", "샌딩을 하다", "chà nhám (sanding)", "Chà nhám & Sơn phủ"),
    ("v21", "사포질을 하다", "chà nhám (dùng giấy nhám)", "Chà nhám & Sơn phủ"),
    ("v22", "홈", "rãnh, vết lõm", "Chà nhám & Sơn phủ"),
    ("v23", "퍼티", "bột trét", "Chà nhám & Sơn phủ"),
    ("v24", "퍼티헤라", "dao trét bột", "Chà nhám & Sơn phủ"),
    ("v25", "홈을 메우다", "trét đầy rãnh", "Chà nhám & Sơn phủ"),
    ("v26", "젯소", "sơn lót (gesso)", "Chà nhám & Sơn phủ"),
    ("v27", "롤러", "con lăn sơn", "Chà nhám & Sơn phủ"),
    ("v28", "초벌재를 칠하다", "quét / lăn sơn lót", "Chà nhám & Sơn phủ"),
    ("v29", "초벌재를 바르다", "bôi sơn lót", "Chà nhám & Sơn phủ"),
    ("v30", "페인트", "sơn", "Chà nhám & Sơn phủ"),
    ("v31", "붓", "cọ sơn", "Chà nhám & Sơn phủ"),
    ("v32", "페인트를 칠하다", "sơn màu", "Chà nhám & Sơn phủ"),
    ("v33", "바니시", "sơn bóng (varnish)", "Chà nhám & Sơn phủ"),
    ("v34", "마감재를 칠하다", "sơn phủ bóng (lớp hoàn thiện)", "Chà nhám & Sơn phủ"),
    ("v35", "페인트를 섞다", "pha sơn", "Chà nhám & Sơn phủ"),
    ("v36", "페인트를 혼합하다", "trộn sơn", "Chà nhám & Sơn phủ"),
    ("v37", "스프레이 건", "súng phun sơn", "Chà nhám & Sơn phủ"),
    ("v38", "열풍기", "quạt sấy nóng", "Chà nhám & Sơn phủ"),
    ("v39", "말리다", "làm khô / phơi khô", "Chà nhám & Sơn phủ"),
    ("v40", "건조시키다", "sấy khô", "Chà nhám & Sơn phủ"),
    ("v41", "도색", "việc sơn màu", "Chà nhám & Sơn phủ"),
    # Từ vựng EPS bổ sung (12 thẻ)
    ("v42", "재단하다", "cắt, xẻ (gỗ theo kích thước)", "Từ vựng EPS bổ sung"),
    ("v43", "파다", "khoét, đào (rãnh gỗ)", "Từ vựng EPS bổ sung"),
    ("v44", "다듬다", "gọt giũa, làm nhẵn bề mặt", "Từ vựng EPS bổ sung"),
    ("v45", "선명하다", "rõ nét, tươi sáng (màu sơn)", "Từ vựng EPS bổ sung"),
    ("v46", "굳다", "bị đông cứng, khô cứng (sơn)", "Từ vựng EPS bổ sung"),
    ("v47", "뚜껑", "nắp đậy", "Từ vựng EPS bổ sung"),
    ("v48", "붙박이 가구", "đồ nội thất gắn tường", "Từ vựng EPS bổ sung"),
    ("v49", "수납장", "tủ đựng đồ", "Từ vựng EPS bổ sung"),
    ("v50", "철거하다", "tháo dỡ, phá dỡ", "Từ vựng EPS bổ sung"),
    ("v51", "견고하다", "chắc chắn, bền vững", "Từ vựng EPS bổ sung"),
    ("v52", "안정적", "ổn định", "Từ vựng EPS bổ sung"),
    ("v53", "실용적", "thiết thực, tiện dụng", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-(으)ㄹ까 봐' & '-느냐고/(으)냐고 하다'
GRAMMAR_ITEMS = [
    ("g01", "Sợ bị thương ở tay nên tôi đeo găng tay chà nhám. (다치다)", "손을 다칠까 봐 장갑을 끼고 사포질을 했어요.", "다치다 không 받침 → -ㄹ까 봐"),
    ("g02", "Sợ gỗ nguyên khối bị ướt mưa nên tôi phủ bạt. (젖다)", "원목이 비에 젖을까 봐 덮개를 덮었어요.", "젖다 có 받침 ㅈ → -을까 봐"),
    ("g03", "Lo lắng sợ mắc lỗi trong lúc làm việc. (실수하다)", "작업 중에 실수를 할까 봐 걱정돼요.", "실수하다 không 받침 → -ㄹ까 봐"),
    ("g04", "Dậy muộn sợ trễ giờ làm nên tôi đã bắt taxi. (지각하다)", "늦게 일어나서 회사에 지각할까 봐 택시를 탔어요.", "지각하다 không 받침 → -ㄹ까 봐"),
    ("g05", "Sợ gỗ mỏng bị gãy nên tôi làm bằng giấy nhám. (부러지다)", "원목이 얇아서 부러질까 봐 사포로 작업을 했어요.", "부러지다 không 받침 → -ㄹ까 봐"),
    ("g06", "Xưởng ồn sợ không nghe thấy lời tôi nên tôi nói lớn. (못 듣다)", "작업장이 시끄러워서 내 말을 못 들을까 봐 크게 말했어요.", "듣다 bất quy tắc ㄷ → 들을까 봐"),
    ("g07", "Sợ gỗ bị rung lắc nên tôi kẹp cảo rồi mới làm. (흔들리다)", "원목이 흔들릴까 봐 클램프를 끼우고 작업해요.", "흔들리다 không 받침 → -ㄹ까 봐"),
    ("g08", "Sợ không kịp số lượng đơn hàng nên hôm nay tôi tăng ca. (못 맞추다)", "주문량을 못 맞출까 봐 오늘은 야근해요.", "맞추다 không 받침 → -ㄹ까 봐"),
    ("g09", "Agung hỏi tôi khi nào về quê. (가다)", "아궁 씨가 나한테 언제 고향에 가냐고 물었어요.", "Văn nói rút gọn → -냐고"),
    ("g10", "Phương hỏi bây giờ đang ở đâu. (있다)", "프엉 씨가 지금 어디에 있느냐고 했어요.", "있다 → -느냐고"),
    ("g11", "Agung hỏi khi nào đặt mua sơn bóng. (주문하다)", "아궁 씨가 바니시를 언제 주문하느냐고 물었어요.", "Động từ → -느냐고"),
    ("g12", "Tổ trưởng hỏi đã thổi hết bụi trên gỗ chưa. (털다)", "반장님께서 목재의 먼지를 다 털었느냐고 하셨어요.", "Quá khứ → -았/었느냐고 (털다 → 털었느냐고)"),
    ("g13", "Họ hỏi trét rãnh bằng cái gì. (메우다)", "홈을 무엇으로 메우느냐고 했어요.", "Động từ → -느냐고"),
    ("g14", "Họ hỏi phải bôi sơn bóng ở đâu. (바르다)", "바니시를 어디에 발라야 하느냐고 했어요.", "Động từ → -느냐고"),
    ("g15", "Họ hỏi khi nào bắt đầu công việc sơn màu. (시작하다)", "도색 작업을 언제 시작하느냐고 했어요.", "Động từ → -느냐고"),
]

# Tab 4: 14 câu bẫy chia đuôi '-(으)ㄹ까 봐' (-을까 봐 vs -ㄹ까 봐)
PARTICLE_ITEMS = [
    ("1", "점심을 너무 많이 먹( ? ) 걱정돼요. [먹다]", "-을까 봐", "먹다 có 받침 ㄱ → 먹을까 봐."),
    ("2", "비에 목재가 젖( ? ) 덮개를 덮었어요. [젖다]", "-을까 봐", "젖다 có 받침 ㅈ → 젖을까 봐."),
    ("3", "시끄러워서 내 말을 못 듣( ? ) 크게 말했어요. [듣다]", "-을까 봐", "듣다 bất quy tắc ㄷ → 들을까 봐."),
    ("4", "손을 다치( ? ) 장갑을 끼고 작업했어요. [다치다]", "-ㄹ까 봐", "다치다 không 받침 → 다칠까 봐."),
    ("5", "원목이 얇아서 부러지( ? ) 조심했어요. [부러지다]", "-ㄹ까 봐", "부러지다 không 받침 → 부러질까 봐."),
    ("6", "원목이 흔들리( ? ) 클램프로 고정했어요. [흔들리다]", "-ㄹ까 봐", "흔들리다 không 받침 → 흔들릴까 봐."),
    ("7", "회사에 지각하( ? ) 택시를 탔어요. [지각하다]", "-ㄹ까 봐", "지각하다 không 받침 → 지각할까 봐."),
    ("8", "작업 중에 실수하( ? ) 메모해 두었어요. [실수하다]", "-ㄹ까 봐", "실수하다 không 받침 → 실수할까 봐."),
    ("9", "친구가 오래 기다리( ? ) 미리 연락했어요. [기다리다]", "-ㄹ까 봐", "기다리다 không 받침 → 기다릴까 봐."),
    ("10", "중요한 내용을 잊( ? ) 수첩에 적었어요. [잊다]", "-을까 봐", "잊다 có 받침 ㅈ → 잊을까 봐."),
    ("11", "문이 닫( ? ) 서둘러서 갔어요. [닫다]", "-을까 봐", "닫다 có 받침 ㄷ → 닫을까 봐."),
    ("12", "출근 시간에 늦( ? ) 일찍 출발했어요. [늦다]", "-을까 봐", "늦다 có 받침 ㅈ → 늦을까 봐."),
    ("13", "바람에 공구가 돌( ? ) 꽉 잡았어요. [돌다]", "-ㄹ까 봐", "돌다 có 받침 ㄹ → 돌까 봐."),
    ("14", "기계를 꼼꼼하게 점검하지 않으면 고장 나( ? ) 걱정돼요. [고장 나다]", "-ㄹ까 봐", "고장 나다 không 받침 → 고장 날까 봐."),
]

# Tab 5: 8 câu Thi thử Đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "② 원목을 재단하고 있어요.", "đang cắt / xẻ gỗ nguyên khối trên máy cưa bàn 테이블톱."),
    ("2", "② 언제 퇴근을 했느냐고 했어요.", "trích dẫn câu hỏi dùng -느냐고 하다; các câu khác dùng sai đuôi."),
    ("3", "② 메웠어요", "gỗ có rãnh nên dùng bột trét (퍼티) để lấp đầy rãnh (홈을 메우다)."),
    ("4", "① 도장 작업", "công đoạn sơn phủ — bôi sơn lót (젯소) để màu sơn lên rõ nét hơn."),
    ("5", "④ 빌트인 가구는 공간을 효율적으로 사용하게 해 줍니다.", "đúng theo đoạn văn tr. 134: 공간을 효율적으로 활용할 수는 있지만..."),
    ("6", "① 들을까 봐", "듣다 bất quy tắc ㄷ khi cộng -을까 봐 đổi thành 들을까 봐."),
    ("7", "① 반장님이 오늘까지 작업을 끝낼 수 있느냐고 하셨어요.", "trích dẫn câu hỏi với 있다 dùng -느냐고 하다."),
    ("8", "① 대패", "cái bào gỗ dùng để bào nhẵn, gọt giũa bề mặt gỗ nguyên khối."),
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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 2 — BÀI 42: 가구 제작 (SẢN XUẤT NỘI THẤT)", align="C", new_x="LMARGIN", new_y="NEXT")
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
    pdf_path = PDF_DIR / "Dap_an_Bai_42_EPS.pdf"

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
    pdf.cell(0, 10, safe_text("PHIẾU TỔNG HỢP ĐÁP ÁN BÀI 42: 가구 제작"), align="C", new_x="LMARGIN", new_y="NEXT")
    pdf.set_font("ArialVN", "", 10.5)
    pdf.set_text_color(71, 85, 105)
    pdf.cell(0, 6, safe_text("Đầy đủ 5 phần: Nghe - Từ vựng (54 thẻ) - Phản xạ - Bẫy -(으)ㄹ까 봐 - Đọc hiểu CBT"), align="C", new_x="LMARGIN", new_y="NEXT")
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
    section_title("PHẦN 1: LUYỆN NGHE DỤNG CỤ MỘC & QUY TRÌNH SƠN (12 CÂU)")
    draw_table(
        ["Câu", "Đáp án đúng", "Giải thích"],
        [14, 58, 118],
        [(i + 1, f"{kr} ({vi})", exp) for i, (_, kr, vi, exp) in enumerate(LISTENING_ITEMS)],
    )

    # Phần 2
    section_title(f"PHẦN 2: ĐỒ GỖ, SƠN PHỦ & TỪ VỰNG EPS ({len(VOCAB_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"],
        [12, 48, 78, 52],
        [(i + 1, kr, vi, grp) for i, (_, kr, vi, grp) in enumerate(VOCAB_ITEMS)],
        font_size=8.4,
    )

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-(으)ㄹ까 봐' & '-느냐고/(으)냐고 하다' ({len(GRAMMAR_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn & Giải thích"],
        [12, 72, 106],
        [(i + 1, vi, f"{kr}\n({note})") for i, (_, vi, kr, note) in enumerate(GRAMMAR_ITEMS)],
        font_size=8.4,
    )

    # Phần 4
    section_title("PHẦN 4: BẪY CHIA ĐUÔI '-을까 봐' vs '-ㄹ까 봐' (14 CÂU)")
    draw_table(
        ["Câu", "Câu hỏi", "Đáp án", "Giải thích"],
        [12, 82, 26, 70],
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
    print("DONE! Đã tạo đủ MP3 và PDF cho Bài 42.")


if __name__ == "__main__":
    main()
