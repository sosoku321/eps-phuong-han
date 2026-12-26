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

# Tab 1: 12 câu luyện nghe Cốt thép, Cốp pha & Máy công trình
LISTENING_ITEMS = [
    ("q01", "배근하다", "đan / bố trí cốt thép", "배근하다 là đan / bố trí cốt thép, trước bước buộc thép (결속하다)."),
    ("q02", "결속하다", "buộc cốt thép", "결속하다 là buộc cốt thép tại các giao điểm (교차점)."),
    ("q03", "타설하다", "đổ bê tông", "타설하다 là đổ bê tông vào khuôn cốp pha đã lắp."),
    ("q04", "결속선", "dây buộc thép", "결속선 là dây buộc thép, dùng cùng 결속 핸들 (tay buộc thép)."),
    ("q05", "결속 핸들", "tay buộc thép / móc buộc dây thép", "결속 핸들 là tay buộc thép / móc buộc dây thép."),
    ("q06", "거푸집", "cốp pha", "거푸집 là cốp pha (khuôn đổ bê tông)."),
    ("q07", "플랫 타이", "thanh giằng phẳng", "플랫 타이 là thanh giằng phẳng dùng cố định hai tấm cốp pha đối diện."),
    ("q08", "웨지핀", "chốt nêm", "웨지핀 là chốt nêm dùng khóa chặt cốp pha ở hai bên."),
    ("q09", "굴착기", "máy xúc / máy đào đất", "굴착기 là máy xúc / máy đào đất, khác với 불도저 (xe ủi)."),
    ("q10", "불도저", "xe ủi", "불도저 là xe ủi dùng để gạt hoặc san phẳng đất."),
    ("q11", "덤프트럭", "xe ben", "덤프트럭 là xe ben chuyên chở đất, sỏi, đá."),
    ("q12", "콘크리트 믹서 트럭", "xe bồn trộn bê tông", "콘크리트 믹서 트럭 là xe bồn trộn và vận chuyển bê tông."),
]

# Tab 2: 48 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; không phiên âm ngoặc vuông)
VOCAB_ITEMS = [
    # Buộc cốt thép & Bê tông (23 thẻ)
    ("v01", "철근", "cốt thép", "Buộc cốt thép & Bê tông"),
    ("v02", "배근하다", "đan / bố trí cốt thép", "Buộc cốt thép & Bê tông"),
    ("v03", "물", "nước", "Buộc cốt thép & Bê tông"),
    ("v04", "모래", "cát", "Buộc cốt thép & Bê tông"),
    ("v05", "결속선", "dây buộc thép", "Buộc cốt thép & Bê tông"),
    ("v06", "결속하다", "buộc thép", "Buộc cốt thép & Bê tông"),
    ("v07", "시멘트", "xi măng", "Buộc cốt thép & Bê tông"),
    ("v08", "자갈", "đá dăm, sỏi", "Buộc cốt thép & Bê tông"),
    ("v09", "결속 핸들", "tay buộc thép (móc buộc)", "Buộc cốt thép & Bê tông"),
    ("v10", "콘크리트", "bê tông", "Buộc cốt thép & Bê tông"),
    ("v11", "콘크리트 믹서 트럭", "xe trộn bê tông", "Buộc cốt thép & Bê tông"),
    ("v12", "타설하다", "đổ bê tông", "Buộc cốt thép & Bê tông"),
    ("v13", "필요하다", "cần thiết", "Buộc cốt thép & Bê tông"),
    ("v14", "완료하다", "hoàn thành", "Buộc cốt thép & Bê tông"),
    ("v15", "가져가다", "mang đi", "Buộc cốt thép & Bê tông"),
    ("v16", "손전등", "đèn pin", "Buộc cốt thép & Bê tông"),
    ("v17", "움직이다", "di chuyển, dịch chuyển", "Buộc cốt thép & Bê tông"),
    ("v18", "교차점", "giao điểm (chỗ thép giao nhau)", "Buộc cốt thép & Bê tông"),
    ("v19", "꽉", "chặt, khít", "Buộc cốt thép & Bê tông"),
    ("v20", "부탁하다", "nhờ vả", "Buộc cốt thép & Bê tông"),
    ("v21", "복잡하다", "lộn xộn, phức tạp", "Buộc cốt thép & Bê tông"),
    ("v22", "다녀오다", "đi rồi quay lại", "Buộc cốt thép & Bê tông"),
    ("v23", "충분히", "đầy đủ", "Buộc cốt thép & Bê tông"),
    # Lắp đặt cốp pha (13 thẻ)
    ("v24", "건물을 짓다", "xây dựng tòa nhà", "Lắp đặt cốp pha"),
    ("v25", "공사장", "công trường xây dựng", "Lắp đặt cốp pha"),
    ("v26", "거푸집", "cốp pha (khuôn đổ bê tông)", "Lắp đặt cốp pha"),
    ("v27", "거푸집을 설치하다", "lắp đặt cốp pha", "Lắp đặt cốp pha"),
    ("v28", "플랫 타이", "thanh giằng phẳng", "Lắp đặt cốp pha"),
    ("v29", "웨지핀", "chốt nêm", "Lắp đặt cốp pha"),
    ("v30", "체결하다", "chốt chặt, kẹp chặt", "Lắp đặt cốp pha"),
    ("v31", "하중을 받다", "chịu tải trọng / áp lực", "Lắp đặt cốp pha"),
    ("v32", "기둥", "cột", "Lắp đặt cốp pha"),
    ("v33", "사라지다", "biến mất", "Lắp đặt cốp pha"),
    ("v34", "철거하다", "tháo dỡ", "Lắp đặt cốp pha"),
    ("v35", "마주", "đối diện", "Lắp đặt cốp pha"),
    ("v36", "양", "hai phía / cả hai", "Lắp đặt cốp pha"),
    # Thiết bị cơ giới EPS bổ sung (12 thẻ)
    ("v37", "중장비", "thiết bị cơ giới hạng nặng", "Thiết bị cơ giới EPS bổ sung"),
    ("v38", "불도저", "xe ủi", "Thiết bị cơ giới EPS bổ sung"),
    ("v39", "크레인", "cần cẩu", "Thiết bị cơ giới EPS bổ sung"),
    ("v40", "굴착기", "máy xúc, máy đào", "Thiết bị cơ giới EPS bổ sung"),
    ("v41", "스크레이퍼", "máy cạo / san đường", "Thiết bị cơ giới EPS bổ sung"),
    ("v42", "로더", "máy xúc lật", "Thiết bị cơ giới EPS bổ sung"),
    ("v43", "덤프트럭", "xe ben", "Thiết bị cơ giới EPS bổ sung"),
    ("v44", "트랙터", "xe đầu kéo", "Thiết bị cơ giới EPS bổ sung"),
    ("v45", "그레이더", "máy san đất", "Thiết bị cơ giới EPS bổ sung"),
    ("v46", "롤러", "xe lu", "Thiết bị cơ giới EPS bổ sung"),
    ("v47", "콘크리트 펌프 트럭", "xe bơm bê tông", "Thiết bị cơ giới EPS bổ sung"),
    ("v48", "아스팔트 살포기", "máy rải nhựa đường", "Thiết bị cơ giới EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-(으)ㄹ 텐데' & '-(으)ㄹ걸요'
GRAMMAR_ITEMS = [
    ("g01", "Ngày mai chắc nhiều việc đổ bê tông lắm, kiểm tra trước tình trạng đan thép nhé. (많다)", "내일은 타설 작업이 많을 텐데 미리 배근 상태를 확인해 봅시다.", "많다 có 받침 ㄶ -> -을 텐데"),
    ("g02", "Chỗ để dây buộc thép chắc Amina biết đấy, thử hỏi cô ấy xem. (알다)", "결속선을 두는 곳은 아미나 씨가 알 텐데 한번 물어보세요.", "알다 giữ nguyên ㄹ -> -ㄹ 텐데"),
    ("g03", "Thời tiết chắc lạnh lắm nên hãy mặc ấm rồi đi. (춥다)", "날씨가 추울 텐데 옷을 따뜻하게 입고 가세요.", "춥다 bất quy tắc ㅂ -> 추울 텐데"),
    ("g04", "Sau khi sơn chắc mùi nồng lắm, nhớ thông gió xưởng nhé. (심하다)", "도장 작업 후에는 냄새가 심할 텐데 꼭 작업장을 환기시키세요.", "심하다 không 받침 -> -ㄹ 텐데"),
    ("g05", "Hôm nay làm nhiều việc chắc mệt lắm, tan làm sớm nghỉ ngơi đi. (힘들다)", "오늘 작업을 많이 해서 힘들 텐데 일찍 퇴근해서 쉬세요.", "힘들다 giữ nguyên ㄹ -> -ㄹ 텐데"),
    ("g06", "Kho chắc tối lắm nên hãy mang đèn pin theo. (어둡다)", "창고가 어두울 텐데 손전등을 가져가세요.", "어둡다 bất quy tắc ㅂ -> 어두울 텐데"),
    ("g07", "Buổi chiều chắc có việc buộc cốt thép, hãy mang đủ dây buộc thép đi. (하다)", "오후에 철근 결속 작업을 할 텐데 결속선을 충분히 가져가세요.", "하다 không 받침 -> -ㄹ 텐데"),
    ("g08", "Trong kho lộn xộn chắc khó tìm lắm, để tôi đi lấy cho. (힘들다)", "창고 안이 복잡해서 찾기 힘들 텐데 내가 다녀올게요.", "힘들다 giữ nguyên ㄹ -> -ㄹ 텐데"),
    ("g09", "Hàng làm hôm nay chắc sáng mai sẽ xuất kho đấy. (출고하다)", "오늘 작업한 상품은 내일 오전에 출고할걸요.", "출고하다 không 받침 -> -ㄹ걸요"),
    ("g10", "Vừa nhuộm xong nên xưởng chắc là bẩn đấy. (더럽다)", "방금 염색 작업이 끝나서 작업장이 더러울걸요.", "더럽다 bất quy tắc ㅂ -> 더러울걸요"),
    ("g11", "Chắc là còn thừa trong kho đấy, để tôi ra kiểm tra xem. (있다)", "아마 남은 게 있을걸요. 창고에 가서 확인해 볼게요.", "있다 có 받침 ㅆ -> -을걸요"),
    ("g12", "Xuất phát từ sáng chắc sắp tới nơi rồi đấy. (도착하다)", "오전에 출발했으니까 곧 도착할걸요.", "도착하다 không 받침 -> -ㄹ걸요"),
    ("g13", "Làm một mình chắc mất lâu lắm đấy, làm cùng Yusuf đi. (걸리다)", "혼자 하면 오래 걸릴걸요. 유수프 씨하고 같이 하세요.", "걸리다 không 받침 -> -ㄹ걸요"),
    ("g14", "Chắc phải chờ khoảng một hai ngày đấy. (기다리다)", "하루 이틀 정도는 기다려야 할걸요.", "하다 không 받침 -> -ㄹ걸요"),
    ("g15", "Biết thế đi làm sớm hơn một chút. (출근하다)", "조금 더 일찍 출근할걸.", "Không có 요: sắc thái tiếc nuối nhẹ"),
]

# Tab 4: 14 câu bẫy chia đuôi '-(으)ㄹ 텐데' (-을 텐데 vs -ㄹ 텐데)
PARTICLE_ITEMS = [
    ("1", "공구함에 공구를 넣( ? ) 확인해 보세요. [넣다]", "-을 텐데", "넣다 có 받침 ㅎ -> 넣을 텐데."),
    ("2", "내일은 타설 작업이 많( ? ) 미리 준비합시다. [많다]", "-을 텐데", "많다 có 받침 ㄶ -> 많을 텐데."),
    ("3", "창고에 결속선이 있( ? ) 제가 확인해 볼게요. [있다]", "-을 텐데", "있다 có 받침 ㅆ -> 있을 텐데."),
    ("4", "냉동 창고에 들어가면 춥( ? ) 옷을 따뜻하게 입으세요. [춥다]", "-을 텐데", "춥다 bất quy tắc ㅂ -> 추울 텐데."),
    ("5", "창고가 어둡( ? ) 손전등을 가져가세요. [어둡다]", "-을 텐데", "어둡다 bất quy tắc ㅂ -> 어두울 텐데."),
    ("6", "바닥을 깨끗하게 닦( ? ) 조심해서 걸어가세요. [닦다]", "-을 텐데", "닦다 có 받침 ㄲ -> 닦을 텐데."),
    ("7", "점심을 많이 먹( ? ) 좀 쉬었다가 일하세요. [먹다]", "-을 텐데", "먹다 có 받침 ㄱ -> 먹을 텐데."),
    ("8", "작업대를 미리 치우( ? ) 정리하고 가세요. [치우다]", "-ㄹ 텐데", "치우다 không 받침 -> 치울 텐데."),
    ("9", "거푸집을 만들( ? ) 자재를 준비해 두세요. [만들다]", "-ㄹ 텐데", "만들다 giữ nguyên ㄹ -> 만들 텐데."),
    ("10", "결속선을 두는 곳은 아미나 씨가 알( ? ) 물어보세요. [알다]", "-ㄹ 텐데", "알다 giữ nguyên ㄹ -> 알 텐데."),
    ("11", "오늘 작업을 많이 해서 힘들( ? ) 일찍 퇴근하세요. [힘들다]", "-ㄹ 텐데", "힘들다 giữ nguyên ㄹ -> 힘들 텐데."),
    ("12", "저녁에 비가 오( ? ) 시멘트를 창고로 옮깁시다. [오다]", "-ㄹ 텐데", "오다 không 받침 -> 올 텐데."),
    ("13", "도장 작업 후에는 냄새가 심하( ? ) 환기시키세요. [심하다]", "-ㄹ 텐데", "심하다 không 받침 -> 심할 텐데."),
    ("14", "웨지핀이 더 필요하( ? ) 창고에서 가져오세요. [필요하다]", "-ㄹ 텐데", "필요하다 không 받침 -> 필요할 텐데."),
]

# Tab 5: 8 câu Thi thử Đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "④ 콘크리트 믹서 - 콘크리트를 운반해요.", "Hình vẽ là xe bồn trộn bê tông (콘크리트 믹서 트럭), dùng để vận chuyển bê tông."),
    ("2", "④ 거푸집", "플랫 타이 và 웨지핀 là phụ kiện dùng để lắp đặt cốp pha (거푸집을 설치하다)."),
    ("3", "① 타설하는", "Xe bồn trộn bê tông sắp tới công trường vì hôm nay là ngày đổ bê tông (콘크리트를 타설하는 날)."),
    ("4", "① 묶어야 고정할 수 있습니다", "Phải dùng dây buộc thép (결속선) và tay buộc thép (결속 핸들) buộc chặt lại."),
    ("5", "① 큰 공사 현장에서는 다양한 중장비를 사용합니다.", "Đúng theo đoạn văn tr. 144: 대규모의 공사 현장에서는 다양한 중장비가 사용됩니다."),
    ("6", "① 창고가 어두울 텐데 손전등을 가져가세요.", "어둡다 bất quy tắc ㅂ -> 어두울 텐데. Các câu khác chia sai."),
    ("7", "① 도착할걸요", "Câu phỏng đoán kết thúc câu dùng -(으)ㄹ걸요 -> 도착할걸요."),
    ("8", "① 불도저", "Thiết bị dùng để gạt hoặc san phẳng đất là xe ủi (불도저)."),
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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 2 — BÀI 43: 건축 시공 (THI CÔNG XÂY DỰNG)", align="C", new_x="LMARGIN", new_y="NEXT")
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
    pdf_path = PDF_DIR / "Dap_an_Bai_43_EPS.pdf"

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
    pdf.cell(0, 10, safe_text("PHIẾU TỔNG HỢP ĐÁP ÁN BÀI 43: 건축 시공"), align="C", new_x="LMARGIN", new_y="NEXT")
    pdf.set_font("ArialVN", "", 10.5)
    pdf.set_text_color(71, 85, 105)
    pdf.cell(0, 6, safe_text("Đầy đủ 5 phần: Nghe - Từ vựng (48 thẻ) - Phản xạ - Bẫy -(으)ㄹ 텐데 - Đọc hiểu CBT"), align="C", new_x="LMARGIN", new_y="NEXT")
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
    section_title("PHẦN 1: LUYỆN NGHE CỐT THÉP, CỐP PHA & MÁY CÔNG TRÌNH (12 CÂU)")
    draw_table(
        ["Câu", "Đáp án đúng", "Giải thích"],
        [14, 58, 118],
        [(i + 1, f"{kr} ({vi})", exp) for i, (_, kr, vi, exp) in enumerate(LISTENING_ITEMS)],
    )

    # Phần 2
    section_title(f"PHẦN 2: THI CÔNG XÂY DỰNG & THIẾT BỊ CƠ GIỚI ({len(VOCAB_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"],
        [12, 48, 74, 56],
        [(i + 1, kr, vi, grp) for i, (_, kr, vi, grp) in enumerate(VOCAB_ITEMS)],
        font_size=8.4,
    )

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-(으)ㄹ 텐데' & '-(으)ㄹ걸요' ({len(GRAMMAR_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn & Giải thích"],
        [12, 72, 106],
        [(i + 1, vi, f"{kr}\n({note})") for i, (_, vi, kr, note) in enumerate(GRAMMAR_ITEMS)],
        font_size=8.4,
    )

    # Phần 4
    section_title("PHẦN 4: BẪY CHIA ĐUÔI '-을 텐데' vs '-ㄹ 텐데' (14 CÂU)")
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
    print("DONE! Đã tạo đủ MP3 và PDF cho Bài 43.")


if __name__ == "__main__":
    main()
