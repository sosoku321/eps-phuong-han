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

# Tab 1: 12 câu luyện nghe Sơn thân tàu & Giàn giáo ống thép
LISTENING_ITEMS = [
    ("q01", "선수부", "mũi tàu", "선수부 là mũi tàu, khác với 중앙부 (giữa thân tàu) và 선미부 (đuôi tàu)."),
    ("q02", "선미부", "đuôi tàu", "선미부 là đuôi tàu (khu vực có chân vịt 프로펠러)."),
    ("q03", "조타실", "buồng lái", "조타실 là buồng lái, khác với 선원실 (phòng nghỉ của thuyền viên)."),
    ("q04", "선원실", "phòng thuyền viên", "선원실 là phòng thuyền viên trên tàu."),
    ("q05", "부식", "ăn mòn", "부식 là sự ăn mòn (kim loại bị gỉ), khác với 균열 (vết nứt) và 변색 (biến màu)."),
    ("q06", "균열", "vết nứt", "균열 là vết nứt trên bề mặt (금이 가다)."),
    ("q07", "에어리스 스프레이 건", "súng phun sơn áp lực cao", "에어리스 스프레이 건 là súng phun sơn không khí (áp lực cao) dùng để sơn diện tích rộng trong thời gian ngắn."),
    ("q08", "에어 스프레이 건", "súng phun sơn khí", "에어 스프레이 건 là súng phun sơn dùng khí nén."),
    ("q09", "띠장", "thanh giằng ngang", "띠장 là thanh giằng ngang (수평) gắn vào cột giàn giáo để đỡ sàn thao tác."),
    ("q10", "가새", "thanh giằng chéo", "가새 là thanh giằng chéo (대각선) giúp tăng độ ổn định cho giàn giáo."),
    ("q11", "비계기둥", "cột giàn giáo", "비계기둥 là cột giàn giáo dựng thẳng đứng (수직)."),
    ("q12", "밑둥잡이", "thanh giằng chân đáy", "밑둥잡이 là thanh giằng chân đáy, giữ cho cột giàn giáo không bị rung lắc."),
]

# Tab 2: 59 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; không phiên âm ngoặc vuông)
VOCAB_ITEMS = [
    # Sơn thân tàu (24 thẻ)
    ("v01", "선체", "thân tàu", "Sơn thân tàu"),
    ("v02", "갑판", "boong tàu", "Sơn thân tàu"),
    ("v03", "조타실", "buồng lái", "Sơn thân tàu"),
    ("v04", "선원실", "phòng thuyền viên", "Sơn thân tàu"),
    ("v05", "프로펠러", "chân vịt", "Sơn thân tàu"),
    ("v06", "선수부", "mũi tàu", "Sơn thân tàu"),
    ("v07", "중앙부", "giữa thân tàu", "Sơn thân tàu"),
    ("v08", "선미부", "đuôi tàu", "Sơn thân tàu"),
    ("v09", "변색", "biến màu, phai màu", "Sơn thân tàu"),
    ("v10", "균열", "vết nứt", "Sơn thân tàu"),
    ("v11", "금이 가다", "bị nứt", "Sơn thân tàu"),
    ("v12", "녹", "gỉ sắt", "Sơn thân tàu"),
    ("v13", "에어 스프레이 건", "súng phun sơn khí", "Sơn thân tàu"),
    ("v14", "에어리스 스프레이 건", "súng phun sơn áp lực cao", "Sơn thân tàu"),
    ("v15", "페인트 호스", "ống dẫn sơn (paint hose)", "Sơn thân tàu"),
    ("v16", "도료 호스", "ống dẫn sơn (doryo hose)", "Sơn thân tàu"),
    ("v17", "에어리스 스프레이 펌프", "máy bơm phun sơn không khí", "Sơn thân tàu"),
    ("v18", "분사하다", "phun, xịt sơn", "Sơn thân tàu"),
    ("v19", "물기", "hơi ẩm, nước đọng", "Sơn thân tàu"),
    ("v20", "부식", "ăn mòn", "Sơn thân tàu"),
    ("v21", "면적", "diện tích", "Sơn thân tàu"),
    ("v22", "매끄럽다", "trơn nhẵn", "Sơn thân tàu"),
    ("v23", "마무리하다", "hoàn thiện", "Sơn thân tàu"),
    ("v24", "골고루", "đều đặn", "Sơn thân tàu"),
    # Giàn giáo ống thép (23 thẻ)
    ("v25", "안전 로프", "dây an toàn", "Giàn giáo ống thép"),
    ("v26", "안전난간", "lan can an toàn", "Giàn giáo ống thép"),
    ("v27", "작업발판", "sàn thao tác", "Giàn giáo ống thép"),
    ("v28", "깔판", "ván lót chân", "Giàn giáo ống thép"),
    ("v29", "비계기둥", "cột giàn giáo", "Giàn giáo ống thép"),
    ("v30", "장선", "dầm ngang đỡ sàn", "Giàn giáo ống thép"),
    ("v31", "띠장", "thanh giằng ngang", "Giàn giáo ống thép"),
    ("v32", "가새", "thanh giằng chéo", "Giàn giáo ống thép"),
    ("v33", "밑둥잡이", "thanh giằng chân đáy", "Giàn giáo ống thép"),
    ("v34", "밑받침 철물", "đế sắt chân giàn giáo", "Giàn giáo ống thép"),
    ("v35", "수평", "nằm ngang", "Giàn giáo ống thép"),
    ("v36", "수직", "thẳng đứng", "Giàn giáo ống thép"),
    ("v37", "대각선", "đường chéo", "Giàn giáo ống thép"),
    ("v38", "안정성", "tính ổn định", "Giàn giáo ống thép"),
    ("v39", "지지대", "thanh chống đỡ", "Giàn giáo ống thép"),
    ("v40", "세우다", "dựng lên", "Giàn giáo ống thép"),
    ("v41", "임시로", "tạm thời", "Giàn giáo ống thép"),
    ("v42", "구조물", "kết cấu", "Giàn giáo ống thép"),
    ("v43", "능률", "hiệu suất", "Giàn giáo ống thép"),
    ("v44", "고객", "khách hàng", "Giàn giáo ống thép"),
    ("v45", "품질", "chất lượng", "Giàn giáo ống thép"),
    ("v46", "정기적", "định kỳ", "Giàn giáo ống thép"),
    ("v47", "고장", "hỏng hóc", "Giàn giáo ống thép"),
    # Từ vựng EPS bổ sung (12 thẻ)
    ("v48", "조선업", "ngành đóng tàu", "Từ vựng EPS bổ sung"),
    ("v49", "선박", "tàu thủy, tàu lớn", "Từ vựng EPS bổ sung"),
    ("v50", "건조하다", "đóng (tàu) / xây dựng", "Từ vựng EPS bổ sung"),
    ("v51", "특수 선박", "tàu chuyên dụng", "Từ vựng EPS bổ sung"),
    ("v52", "가스운반선", "tàu chở khí đốt (gas)", "Từ vựng EPS bổ sung"),
    ("v53", "유조선", "tàu chở dầu", "Từ vựng EPS bổ sung"),
    ("v54", "컨테이너선", "tàu chở container", "Từ vựng EPS bổ sung"),
    ("v55", "경쟁력", "năng lực cạnh tranh", "Từ vựng EPS bổ sung"),
    ("v56", "경기 침체", "suy thoái kinh tế", "Từ vựng EPS bổ sung"),
    ("v57", "기술 혁신", "đổi mới công nghệ", "Từ vựng EPS bổ sung"),
    ("v58", "작업 계획서", "kế hoạch làm việc", "Từ vựng EPS bổ sung"),
    ("v59", "야외 작업", "công việc ngoài trời", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-아지다/어지다' & '-는/(으)ㄴ 덕분에'
GRAMMAR_ITEMS = [
    ("g01", "Đơn hàng máy tiện tăng nên việc làm ca đêm nhiều lên rồi. (많다)", "선반 주문이 늘어서 야간 작업이 많아졌어요.", "많다 nguyên âm ㅏ -> 많아졌어요"),
    ("g02", "Nhờ sơn xong nên thân tàu đã trở nên sạch sẽ. (깨끗하다)", "도장 작업을 해서 선체가 깨끗해졌습니다.", "하다 -> 해지다"),
    ("g03", "Máy mới về nên tốc độ làm việc nhanh hơn rồi. (빠르다)", "새 기계가 들어와서 작업 속도가 빨라졌어요.", "빠르다 bất quy tắc ㅡ -> 빨라졌어요"),
    ("g04", "Vì loại bỏ gỉ sắt trên thân tàu nên bề mặt đã trơn nhẵn hơn. (매끄럽다)", "선체의 녹을 제거해서 표면이 매끄러워졌어요.", "매끄럽다 bất quy tắc ㅂ -> 매끄러워졌어요"),
    ("g05", "Làm việc sơn lâu nên không khí trong xưởng xấu đi rồi. (나쁘다)", "도장 작업을 오래 해서 작업장 공기가 나빠졌어요.", "나쁘다 bất quy tắc ㅡ -> 나빠졌어요"),
    ("g06", "Bây giờ tôi đã trở nên quen thuộc với cuộc sống Hàn Quốc. (익숙하다)", "이제 한국 생활에 익숙해졌어요.", "하다 -> 해지다"),
    ("g07", "Vì bề mặt sạch sẽ nên sơn được quét bám rất tốt. (칠하다)", "표면이 깨끗해서 페인트가 잘 칠해져요.", "Động từ + -어지다 -> 칠해져요"),
    ("g08", "Thân tàu được làm bằng thép tấm chống ăn mòn. (만들다)", "선체는 부식에 강한 철판으로 만들어져요.", "만들다 -> 만들어져요"),
    ("g09", "Nhờ giỏi tiếng Hàn nên cuộc sống ở Hàn thoải mái. (잘하다)", "한국어를 잘하는 덕분에 한국 생활이 편해요.", "Hiện tại động từ + -는 덕분에"),
    ("g10", "Nhờ lắp đặt giàn giáo chắc chắn nên có thể làm việc an toàn. (설치하다)", "비계를 튼튼하게 설치한 덕분에 안전하게 작업할 수 있습니다.", "Quá khứ không 받침 -> -ㄴ 덕분에"),
    ("g11", "Nhờ căn bằng phẳng tốt nên sàn thao tác được lắp chắc chắn. (맞추다)", "수평을 잘 맞춘 덕분에 발판이 튼튼하게 설치되었습니다.", "Quá khứ không 받침 -> -ㄴ 덕분에"),
    ("g12", "Nhờ sử dụng thiết bị mới nhất nên tốc độ làm việc nhanh lên. (사용하다)", "최신 장비를 사용한 덕분에 작업 속도가 빨라졌어요.", "Quá khứ không 받침 -> -ㄴ 덕분에"),
    ("g13", "Nhờ quản lý chất lượng tốt nên độ hài lòng khách hàng tăng lên. (잘하다)", "품질 관리를 잘한 덕분에 고객 만족도가 높아졌습니다.", "Quá khứ không 받침 -> -ㄴ 덕분에"),
    ("g14", "Nhờ lắp đặt dây an toàn nên đã phòng ngừa được tai nạn. (설치하다)", "안전 로프를 설치한 덕분에 사고를 예방할 수 있었습니다.", "Quá khứ không 받침 -> -ㄴ 덕분에"),
    ("g15", "Nhờ các công nhân giàu kinh nghiệm nên công việc xong sớm. (작업자들)", "경험이 많은 작업자들 덕분에 일이 빨리 끝났습니다.", "Danh từ + 덕분에"),
]

# Tab 4: 14 câu bẫy chọn đuôi '-아지다' vs '-어지다' vs '-해지다'
PARTICLE_ITEMS = [
    ("1", "야간 작업이 ( ? )어요. [많다]", "-아지다", "많다 nguyên âm ㅏ -> 많아졌어요."),
    ("2", "작업 속도가 ( ? )어요. [빠르다]", "-아지다", "빠르다 bất quy tắc ㅡ -> 빨라졌어요."),
    ("3", "작업장 공기가 ( ? )어요. [나쁘다]", "-아지다", "나쁘다 bất quy tắc ㅡ -> 나빠졌어요."),
    ("4", "작업 환경이 ( ? )어요. [좋다]", "-아지다", "좋다 nguyên âm ㅗ -> 좋아졌어요."),
    ("5", "여름이라서 낮이 ( ? )어요. [길다]", "-어지다", "길다 nguyên âm ㅣ -> 길어졌어요."),
    ("6", "표면이 ( ? )어요. [매끄럽다]", "-어지다", "매끄럽다 bất quy tắc ㅂ -> 매끄러워졌어요."),
    ("7", "페인트가 잘 ( ? ). [칠하다]", "-해지다", "하다 -> 해지다 (칠하다 + -아/어지다 rút gọn thành 칠해져요 — động từ diễn tả hành động tự xảy ra/bị động)."),
    ("8", "선체가 철판으로 ( ? ). [만들다]", "-어지다", "만들다 nguyên âm ㅡ -> 만들어져요."),
    ("9", "상자가 창고로 ( ? ). [옮기다]", "-어지다", "옮기다 nguyên âm ㅣ -> 옮겨져요."),
    ("10", "선체 표면이 ( ? )어요. [깨끗하다]", "-해지다", "하다 -> 깨끗해졌어요."),
    ("11", "균열 때문에 선체가 ( ? )어요. [약하다]", "-해지다", "하다 -> 약해졌어요."),
    ("12", "도장을 해서 부식에 ( ? ). [강하다]", "-해지다", "하다 -> 강해져요."),
    ("13", "한국 생활에 ( ? )어요. [익숙하다]", "-해지다", "하다 -> 익숙해졌어요."),
    ("14", "한국어가 늘어서 생활이 ( ? )어요. [편하다]", "-해지다", "하다 -> 편해졌어요."),
]

# Tab 5: 8 câu Thi thử Đọc hiểu EPS-TOPIK (khớp 100% với data.js)
READING_ITEMS = [
    ("1", "④ 도구", "도료 호스 (ống dẫn sơn) thuộc nhóm dụng cụ -> ④ 도구. (재료: vật liệu, 원료: nguyên liệu, 기계: máy móc)."),
    ("2", "② 선체 표면의 녹을 제거했어요.", "Câu đúng là ② '선체 표면의 녹을 제거했어요.' (Đã loại bỏ gỉ sắt trên bề mặt thân tàu)."),
    ("3", "① 창문", "Để thông gió (환기시키다) cho xưởng trước khi sơn thì cần mở cửa sổ -> ① 창문 (열다 = mở)."),
    ("4", "② 도장 작업", "Phun sơn bằng súng phun áp lực cao rồi hoàn thiện bằng cọ là công việc sơn phủ -> ② 도장 작업."),
    ("5", "④ 한국은 세계적으로 특수 선박 건조 분야에서 높은 기술력을 보유하고 있습니다.", "Đoạn văn nêu rõ '대형 선박 및 특수 선박 건조에서 높은 기술력을 갖추고 있습니다' -> đáp án đúng là ④."),
    ("6", "① 선체의 녹을 제거해서 표면이 매끄러워졌어요.", "매끄럽다 bất quy tắc ㅂ -> 매끄러워졌어요 (đúng ①). 빠르다 -> 빨라졌어요, 나쁘다 -> 나빠졌어요."),
    ("7", "① 설치한 덕분에", "Kết quả tích cực 'có thể làm việc an toàn' nhờ lắp đặt giàn giáo chắc chắn -> ① 설치한 덕분에."),
    ("8", "① 가새", "Ống lắp theo đường chéo (대각선) để tăng độ ổn định cho giàn giáo là thanh giằng chéo -> ① 가새."),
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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 2 — BÀI 48: 선체 건조 (ĐÓNG THÂN TÀU)", align="C", new_x="LMARGIN", new_y="NEXT")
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
    pdf_path = PDF_DIR / "Dap_an_Bai_48_EPS.pdf"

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
    pdf.cell(0, 10, safe_text("PHIẾU TỔNG HỢP ĐÁP ÁN BÀI 48: 선체 건조"), align="C", new_x="LMARGIN", new_y="NEXT")
    pdf.set_font("ArialVN", "", 10.5)
    pdf.set_text_color(71, 85, 105)
    pdf.cell(0, 6, safe_text("Đầy đủ 5 phần: Nghe - Từ vựng (59 thẻ) - Phản xạ - Bẫy -아지다 / -어지다 / -해지다 - Đọc hiểu CBT"), align="C", new_x="LMARGIN", new_y="NEXT")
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
    section_title("PHẦN 1: LUYỆN NGHE SƠN THÂN TÀU & GIÀN GIÁO ỐNG THÉP (12 CÂU)")
    draw_table(
        ["Câu", "Đáp án đúng", "Giải thích"],
        [14, 58, 118],
        [(i + 1, f"{kr} ({vi})", exp) for i, (_, kr, vi, exp) in enumerate(LISTENING_ITEMS)],
    )

    # Phần 2
    section_title(f"PHẦN 2: ĐÓNG TÀU, GIÀN GIÁO & TỪ VỰNG EPS ({len(VOCAB_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"],
        [12, 52, 72, 54],
        [(i + 1, kr, vi, grp) for i, (_, kr, vi, grp) in enumerate(VOCAB_ITEMS)],
        font_size=8.4,
    )

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-아지다/어지다' & '-는/(으)ㄴ 덕분에' ({len(GRAMMAR_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn & Giải thích"],
        [12, 72, 106],
        [(i + 1, vi, f"{kr}\n({note})") for i, (_, vi, kr, note) in enumerate(GRAMMAR_ITEMS)],
        font_size=8.4,
    )

    # Phần 4
    section_title("PHẦN 4: BẪY '-아지다' vs '-어지다' vs '-해지다' (14 CÂU)")
    draw_table(
        ["Câu", "Câu hỏi", "Đáp án", "Giải thích"],
        [12, 78, 22, 78],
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
    print("DONE! Đã tạo đủ MP3 và PDF cho Bài 48.")


if __name__ == "__main__":
    main()
