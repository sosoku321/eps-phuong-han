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

# Tab 1: 12 câu luyện nghe Chăn nuôi, Thức ăn & Vệ sinh chuồng
LISTENING_ITEMS = [
    ("q01", "양우", "chăn nuôi bò", "양우 là ngành chăn nuôi bò (소)."),
    ("q02", "양돈", "chăn nuôi heo", "양돈 là ngành chăn nuôi heo (돼지)."),
    ("q03", "양계", "chăn nuôi gia cầm / gà", "양계 là ngành chăn nuôi gia cầm / gà (닭)."),
    ("q04", "양식", "nuôi trồng thủy sản", "양식 là ngành nuôi trồng thủy sản."),
    ("q05", "급이기", "máng ăn / máy cho ăn", "급이기 là máng ăn / máy cho ăn, khác với 급수기 (máng/máy uống nước)."),
    ("q06", "급수기", "máng nước / máy uống nước", "급수기 là máng nước / máy uống nước cho gia súc."),
    ("q07", "배합 사료", "thức ăn hỗn hợp", "배합 사료 là thức ăn hỗn hợp (cám công nghiệp), khác với 조사료 (thức ăn thô)."),
    ("q08", "조사료", "thức ăn thô", "조사료 là thức ăn thô (như rơm 짚, cỏ khô 건초)."),
    ("q09", "분뇨", "phân và nước tiểu gia súc", "분뇨 là phân và nước tiểu gia súc cần dọn khi vệ sinh chuồng."),
    ("q10", "톱밥", "mùn cưa lót chuồng", "톱밥 là mùn cưa rải lót sàn chuồng sau khi đã làm khô."),
    ("q11", "우방", "ô chuồng bò", "우방 là ô chuồng bò (khi dọn chuồng cần chuyển bò sang ô khác)."),
    ("q12", "소독약", "thuốc khử trùng", "소독약 là thuốc khử trùng phun bằng bình xịt để phòng bệnh cho gia súc."),
]

# Tab 2: 51 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; không phiên âm ngoặc vuông)
VOCAB_ITEMS = [
    # Cho gia súc ăn (22 thẻ)
    ("v01", "소", "bò", "Cho gia súc ăn"),
    ("v02", "양우", "chăn nuôi bò", "Cho gia súc ăn"),
    ("v03", "돼지", "heo", "Cho gia súc ăn"),
    ("v04", "양돈", "chăn nuôi heo", "Cho gia súc ăn"),
    ("v05", "닭", "gà", "Cho gia súc ăn"),
    ("v06", "양계", "chăn nuôi gia cầm", "Cho gia súc ăn"),
    ("v07", "양", "cừu", "Cho gia súc ăn"),
    ("v08", "오리", "vịt", "Cho gia súc ăn"),
    ("v09", "말", "ngựa", "Cho gia súc ăn"),
    ("v10", "토끼", "thỏ", "Cho gia súc ăn"),
    ("v11", "키우다", "nuôi dưỡng", "Cho gia súc ăn"),
    ("v12", "농장", "trang trại", "Cho gia súc ăn"),
    ("v13", "사료", "thức ăn chăn nuôi", "Cho gia súc ăn"),
    ("v14", "먹이", "thức ăn (vật nuôi)", "Cho gia súc ăn"),
    ("v15", "짚", "rơm rạ", "Cho gia súc ăn"),
    ("v16", "바가지", "gáo / ca xúc có cán", "Cho gia súc ăn"),
    ("v17", "급이기", "máng ăn / máy cho ăn", "Cho gia súc ăn"),
    ("v18", "사료조", "thùng / máng chứa thức ăn", "Cho gia súc ăn"),
    ("v19", "급수기", "máng nước / máy uống nước", "Cho gia súc ăn"),
    ("v20", "배합 사료", "thức ăn hỗn hợp", "Cho gia súc ăn"),
    ("v21", "조사료", "thức ăn thô", "Cho gia súc ăn"),
    ("v22", "계량컵", "cốc đong", "Cho gia súc ăn"),
    # Vệ sinh chuồng trại (17 thẻ)
    ("v23", "소 농장", "trang trại bò", "Vệ sinh chuồng trại"),
    ("v24", "소 축사", "chuồng bò", "Vệ sinh chuồng trại"),
    ("v25", "돼지 농장", "trang trại heo", "Vệ sinh chuồng trại"),
    ("v26", "돼지 축사", "chuồng heo", "Vệ sinh chuồng trại"),
    ("v27", "닭 농장", "trang trại gà", "Vệ sinh chuồng trại"),
    ("v28", "양계장", "chuồng gà", "Vệ sinh chuồng trại"),
    ("v29", "분뇨", "phân và nước tiểu gia súc", "Vệ sinh chuồng trại"),
    ("v30", "분뇨 탱크", "bể chứa phân", "Vệ sinh chuồng trại"),
    ("v31", "건초", "cỏ khô", "Vệ sinh chuồng trại"),
    ("v32", "트랙터", "máy kéo", "Vệ sinh chuồng trại"),
    ("v33", "톱밥", "mùn cưa lót chuồng", "Vệ sinh chuồng trại"),
    ("v34", "우방", "ô chuồng bò", "Vệ sinh chuồng trại"),
    ("v35", "이동시키다", "di chuyển sang chỗ khác", "Vệ sinh chuồng trại"),
    ("v36", "물청소를 하다", "dội nước rửa chuồng", "Vệ sinh chuồng trại"),
    ("v37", "분무기로 소독약을 뿌리다", "phun thuốc khử trùng bằng bình xịt", "Vệ sinh chuồng trại"),
    ("v38", "바닥을 말리다", "làm khô sàn chuồng", "Vệ sinh chuồng trại"),
    ("v39", "톱밥을 깔다", "rải mùn cưa mới", "Vệ sinh chuồng trại"),
    # Từ vựng EPS bổ sung (12 thẻ)
    ("v40", "축산업", "ngành chăn nuôi", "Từ vựng EPS bổ sung"),
    ("v41", "가축", "gia súc", "Từ vựng EPS bổ sung"),
    ("v42", "양식", "nuôi trồng thủy sản", "Từ vựng EPS bổ sung"),
    ("v43", "소독하다", "khử trùng, sát khuẩn", "Từ vựng EPS bổ sung"),
    ("v44", "육류", "thịt (nói chung)", "Từ vựng EPS bổ sung"),
    ("v45", "소비량", "lượng tiêu thụ", "Từ vựng EPS bổ sung"),
    ("v46", "삼겹살", "thịt ba chỉ", "Từ vựng EPS bổ sung"),
    ("v47", "한우", "bò Hàn Quốc", "Từ vựng EPS bổ sung"),
    ("v48", "식재료", "nguyên liệu thực phẩm", "Từ vựng EPS bổ sung"),
    ("v49", "채식주의자", "người ăn chay", "Từ vựng EPS bổ sung"),
    ("v50", "식물성 고기", "thịt thực vật", "Từ vựng EPS bổ sung"),
    ("v51", "작업 현황", "tình hình công việc", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-(으)ㄴ 적이 있다/없다' & '-게 하다'
GRAMMAR_ITEMS = [
    ("g01", "Tôi chưa từng ăn thử bánh gạo cay. (먹어 보다)", "떡볶이를 먹어 본 적이 없어요.", "보다 không 받침 -> 본 적이 없어요"),
    ("g02", "Ở quê tôi từng nuôi gà. (키우다)", "고향에서 닭을 키운 적이 있어요.", "키우다 không 받침 -> 키운 적이 있어요"),
    ("g03", "Tôi từng làm thử ở trang trại nuôi bò. (일해 보다)", "양우 농가에서 일해 본 적이 있어요.", "보다 không 받침 -> 본 적이 있어요"),
    ("g04", "Tôi đã từng cấy lúa thử. (해 보다)", "모내기를 해 본 적이 있어요.", "보다 không 받침 -> 본 적이 있어요"),
    ("g05", "Tôi chưa từng sử dụng máy hàn điện. (사용하다)", "전기 용접기를 사용한 적이 없어요.", "사용하다 không 받침 -> 사용한 적이 없어요"),
    ("g06", "Tôi từng làm việc ở trại gà. (일하다)", "양계장에서 일한 적이 있어요.", "일하다 không 받침 -> 일한 적이 있어요"),
    ("g07", "Bạn đã từng học cách vận hành máy cho ăn chưa? (배우다)", "급이기 작동 방법을 배운 적이 있어요?", "배우다 không 받침 -> 배운 적이 있어요"),
    ("g08", "Không, tôi chưa từng thử vệ sinh máy. (해 보다)", "아니요, 세척은 해 본 적이 없어요.", "보다 không 받침 -> 본 적이 없어요"),
    ("g09", "Hãy cho bò uống nước mát thường xuyên. (마시다)", "소가 시원한 물을 자주 마시게 하세요.", "Động từ + -게 하세요"),
    ("g10", "Chị Aziza đã bảo anh Dalindu chuyển thùng. (옮기다)", "아지자 씨가 다린두 씨에게 상자를 옮기게 했어요.", "Động từ + -게 했어요"),
    ("g11", "Anh Agung đã bảo anh Madu mang dụng cụ tới. (가져오다)", "아궁 씨가 마두 씨에게 공구를 가져오게 했어요.", "Động từ + -게 했어요"),
    ("g12", "Chị Phương đã bảo anh Dara bật quạt thông gió chuồng trại. (켜다)", "프엉 씨가 다라 씨에게 축사 송풍기를 켜게 했어요.", "Động từ + -게 했어요"),
    ("g13", "Chị Zahara đã bảo anh Madu phân loại thùng theo kích cỡ. (분류하다)", "자하라 씨가 마두 씨에게 상자를 크기별로 분류하게 했어요.", "Động từ + -게 했어요"),
    ("g14", "Chị Phương đã bảo anh Dara lấy thuốc khử trùng về. (가져오다)", "프엉 씨가 다라 씨에게 소독약을 가져오게 했어요.", "Động từ + -게 했어요"),
    ("g15", "Anh Agung đã bảo chị Zahara dán nhãn lên hộp. (붙이다)", "아궁 씨가 자하라 씨에게 박스에 라벨을 붙이게 했어요.", "Động từ + -게 했어요"),
]

# Tab 4: 14 câu bẫy chia đuôi '-은 적이' vs '-ㄴ 적이'
PARTICLE_ITEMS = [
    ("1", "한국에서 삼겹살을 먹( ? ) 있어요. [먹다]", "-은 적이", "먹다 có 받침 ㄱ -> 먹은 적이 있어요."),
    ("2", "이 책을 읽( ? ) 없어요. [읽다]", "-은 적이", "읽다 có 받침 ㄺ -> 읽은 적이 없어요."),
    ("3", "소독 전에 장화를 씻( ? ) 있어요. [씻다]", "-은 적이", "씻다 có 받침 ㅅ -> 씻은 적이 있어요."),
    ("4", "잃어버린 공구를 찾( ? ) 없어요. [찾다]", "-은 적이", "찾다 có 받침 ㅈ -> 찾은 적이 없어요."),
    ("5", "방제복을 입( ? ) 있어요. [입다]", "-은 적이", "입다 có 받침 ㅂ -> 입은 적이 있어요."),
    ("6", "낚시로 큰 물고기를 잡( ? ) 없어요. [잡다]", "-은 적이", "잡다 có 받침 ㅂ -> 잡은 적이 없어요."),
    ("7", "농장에서 사진을 찍( ? ) 있어요. [찍다]", "-은 적이", "찍다 có 받침 ㄱ -> 찍은 적이 있어요."),
    ("8", "대구 치맥 페스티벌에 가( ? ) 있어요. [가다]", "-ㄴ 적이", "가다 không 받침 -> 간 적이 있어요."),
    ("9", "배합 사료를 직접 만들( ? ) 없어요. [만들다]", "-ㄴ 적이", "만들다 lược ㄹ -> 만든 적이 없어요."),
    ("10", "고향에서 소를 키우( ? ) 있어요. [키우다]", "-ㄴ 적이", "키우다 không 받침 -> 키운 적이 있어요."),
    ("11", "급이기 작동 방법을 배우( ? ) 있어요. [배우다]", "-ㄴ 적이", "배우다 không 받침 -> 배운 적이 있어요."),
    ("12", "양계장에서 일하( ? ) 있어요. [일하다]", "-ㄴ 적이", "일하다 không 받침 -> 일한 적이 있어요."),
    ("13", "전기 용접기를 사용하( ? ) 없어요. [사용하다]", "-ㄴ 적이", "사용하다 không 받침 -> 사용한 적이 없어요."),
    ("14", "소에게 조사료를 줘 보( ? ) 없어요. [줘 보다]", "-ㄴ 적이", "보다 không 받침 -> 줘 본 적이 없어요."),
]

# Tab 5: 8 câu Thi thử Đọc hiểu EPS-TOPIK (khớp 100% với data.js)
READING_ITEMS = [
    ("1", "① 소입니다.", "Hình vẽ là con bò (소) -> ① 소입니다. Các đáp án khác: ② 닭 (con gà), ③ 돼지 (con heo), ④ 오리 (con vịt)."),
    ("2", "④ 분무기로 소독약을 뿌렸어요.", "④ 분무기로 소독약을 뿌렸어요 (phun thuốc khử trùng bằng bình xịt) là cách dùng từ đúng."),
    ("3", "① 소독", "Chuồng trại cần phải khử trùng (소독) mỗi tuần một lần để gia súc không bị bệnh."),
    ("4", "② 양계", "Nuôi gà để lấy thịt hoặc trứng là ngành chăn nuôi gia cầm (양계). Khác với 양우 (bò), 양돈 (heo), 양식 (thủy sản)."),
    ("5", "③ 한국인은 예전보다 고기를 많이 먹습니다.", "Đoạn văn nêu rõ '한국인의 육류 소비량은 예전에 비해 크게 늘었습니다' (lượng tiêu thụ thịt tăng mạnh so với trước đây) -> đáp án đúng là ③."),
    ("6", "① 배합 사료를 직접 만든 적이 없어요.", "만들다 lược ㄹ rồi cộng -ㄴ 적이 -> 만든 적이 없어요 (① đúng). Các câu sai phải sửa thành 사용한 적이, 일한 적이."),
    ("7", "① 마시게 하세요", "Cấu trúc sai bảo / cho phép -게 하세요 -> 'Hãy cho bò uống nước mát thường xuyên'."),
    ("8", "① 톱밥", "Sau khi dọn chuồng và làm khô sàn, người ta rải mùn cưa mới (톱밥을 깔다)."),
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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 2 — BÀI 46: 사육 관리 (QUẢN LÝ CHĂN NUÔI)", align="C", new_x="LMARGIN", new_y="NEXT")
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
    pdf_path = PDF_DIR / "Dap_an_Bai_46_EPS.pdf"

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
    pdf.cell(0, 10, safe_text("PHIẾU TỔNG HỢP ĐÁP ÁN BÀI 46: 사육 관리"), align="C", new_x="LMARGIN", new_y="NEXT")
    pdf.set_font("ArialVN", "", 10.5)
    pdf.set_text_color(71, 85, 105)
    pdf.cell(0, 6, safe_text("Đầy đủ 5 phần: Nghe - Từ vựng (51 thẻ) - Phản xạ - Bẫy -(으)ㄴ 적이 - Đọc hiểu CBT"), align="C", new_x="LMARGIN", new_y="NEXT")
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
    section_title("PHẦN 1: LUYỆN NGHE CHĂN NUÔI, THỨC ĂN & VỆ SINH CHUỒNG (12 CÂU)")
    draw_table(
        ["Câu", "Đáp án đúng", "Giải thích"],
        [14, 58, 118],
        [(i + 1, f"{kr} ({vi})", exp) for i, (_, kr, vi, exp) in enumerate(LISTENING_ITEMS)],
    )

    # Phần 2
    section_title(f"PHẦN 2: CHĂN NUÔI, CHUỒNG TRẠI & TỪ VỰNG EPS ({len(VOCAB_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"],
        [12, 52, 72, 54],
        [(i + 1, kr, vi, grp) for i, (_, kr, vi, grp) in enumerate(VOCAB_ITEMS)],
        font_size=8.4,
    )

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-(으)ㄴ 적이 있다/없다' & '-게 하다' ({len(GRAMMAR_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn & Giải thích"],
        [12, 72, 106],
        [(i + 1, vi, f"{kr}\n({note})") for i, (_, vi, kr, note) in enumerate(GRAMMAR_ITEMS)],
        font_size=8.4,
    )

    # Phần 4
    section_title("PHẦN 4: BẪY CHIA ĐUÔI '-은 적이' vs '-ㄴ 적이' (14 CÂU)")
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
    print("DONE! Đã tạo đủ MP3 và PDF cho Bài 46.")


if __name__ == "__main__":
    main()
