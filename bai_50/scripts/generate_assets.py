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

# Tab 1: 12 câu luyện nghe Bó bầu cây & Khai thác gỗ
LISTENING_ITEMS = [
    ("q01", "벌목", "đốn hạ cây", "벌목 là công việc đốn hạ cây trong rừng (숲의 나무를 베요)."),
    ("q02", "조재", "cắt tỉa cành và cắt khúc gỗ", "조재 là cắt tỉa cành và cắt khúc gỗ (나무를 다듬고 잘라요)."),
    ("q03", "집재", "gom gỗ tròn về một chỗ", "집재 là gom gỗ tròn về một chỗ (원목을 한곳에 모아요)."),
    ("q04", "운재", "vận chuyển gỗ tròn sang nơi khác", "운재 là vận chuyển gỗ tròn sang nơi khác (원목을 다른 곳으로 옮겨요)."),
    ("q05", "벌채지", "khu vực đốn hạ cây", "벌채지 là khu vực đốn hạ cây, khác với 집재장 (bãi tập kết gỗ)."),
    ("q06", "집재장", "bãi tập kết gỗ", "집재장 là bãi tập kết gỗ sau khi khai thác."),
    ("q07", "뿌리 가위", "kéo cắt rễ", "뿌리 가위 là kéo cắt rễ dùng để tỉa rễ tơ (잔뿌리)."),
    ("q08", "체인톱", "cưa xích", "체인톱 là cưa xích dùng để đốn hạ và cắt khúc cây lớn."),
    ("q09", "마대", "bao bố / vải bao tải", "마대 là bao bố / vải bao tải dùng để quấn bầu đất rễ cây một vòng trước khi buộc dây đai."),
    ("q10", "밴드", "dây đai buộc bầu", "밴드 là dây đai quấn nhiều vòng cố định bầu rễ cây (분)."),
    ("q11", "소형 굴착기", "máy xúc nhỏ", "소형 굴착기 là máy xúc nhỏ dùng đào đất bứng cây (굴취)."),
    ("q12", "하베스터", "máy khai thác gỗ liên hợp", "하베스터 là máy khai thác gỗ liên hợp cỡ lớn."),
]

# Tab 2: 43 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; tuyệt đối không phiên âm)
VOCAB_ITEMS = [
    # Đào bứng & Bó bầu cây (18 thẻ)
    ("v01", "줄기", "thân cây", "Đào bứng & Bó bầu cây"),
    ("v02", "잎", "lá cây", "Đào bứng & Bó bầu cây"),
    ("v03", "가지", "cành cây", "Đào bứng & Bó bầu cây"),
    ("v04", "뿌리", "rễ cây", "Đào bứng & Bó bầu cây"),
    ("v05", "톱", "cái cưa", "Đào bứng & Bó bầu cây"),
    ("v06", "뿌리 가위", "kéo cắt rễ", "Đào bứng & Bó bầu cây"),
    ("v07", "마대", "bao bố / vải bao tải quấn bầu", "Đào bứng & Bó bầu cây"),
    ("v08", "소형 굴착기", "máy xúc nhỏ", "Đào bứng & Bó bầu cây"),
    ("v09", "밴드", "dây đai buộc bầu", "Đào bứng & Bó bầu cây"),
    ("v10", "아랫부분", "phần dưới", "Đào bứng & Bó bầu cây"),
    ("v11", "표시하다", "đánh dấu", "Đào bứng & Bó bầu cây"),
    ("v12", "잔뿌리", "rễ tơ, rễ phụ", "Đào bứng & Bó bầu cây"),
    ("v13", "분", "bầu đất ở rễ cây", "Đào bứng & Bó bầu cây"),
    ("v14", "둥글다", "tròn", "Đào bứng & Bó bầu cây"),
    ("v15", "감다", "quấn, bọc", "Đào bứng & Bó bầu cây"),
    ("v16", "쏟다", "làm đổ, làm tràn", "Đào bứng & Bó bầu cây"),
    ("v17", "풀리다", "bị tuột, lỏng", "Đào bứng & Bó bầu cây"),
    ("v18", "부러뜨리다", "làm gãy", "Đào bứng & Bó bầu cây"),
    # Đốn hạ & Khai thác gỗ (13 thẻ)
    ("v19", "벌목", "đốn hạ cây", "Đốn hạ & Khai thác gỗ"),
    ("v20", "조재", "cắt tỉa cành và cắt khúc gỗ", "Đốn hạ & Khai thác gỗ"),
    ("v21", "집재", "gom gỗ về một chỗ", "Đốn hạ & Khai thác gỗ"),
    ("v22", "운재", "vận chuyển gỗ sang nơi khác", "Đốn hạ & Khai thác gỗ"),
    ("v23", "체인톱", "cưa xích", "Đốn hạ & Khai thác gỗ"),
    ("v24", "하베스터", "máy khai thác gỗ liên hợp", "Đốn hạ & Khai thác gỗ"),
    ("v25", "가지를 치다", "tỉa cành", "Đốn hạ & Khai thác gỗ"),
    ("v26", "토막을 내다", "cắt thành từng khúc", "Đốn hạ & Khai thác gỗ"),
    ("v27", "챙기다", "chuẩn bị, mang theo", "Đốn hạ & Khai thác gỗ"),
    ("v28", "말뚝", "cọc gỗ", "Đốn hạ & Khai thác gỗ"),
    ("v29", "톱질하다", "cưa gỗ", "Đốn hạ & Khai thác gỗ"),
    ("v30", "벌채지", "khu vực đốn hạ cây", "Đốn hạ & Khai thác gỗ"),
    ("v31", "집재장", "bãi tập kết gỗ", "Đốn hạ & Khai thác gỗ"),
    # Tài nguyên rừng & EPS bổ sung (12 thẻ)
    ("v32", "굴취", "đào bứng cây", "Tài nguyên rừng & EPS bổ sung"),
    ("v33", "원목", "gỗ tròn (gỗ nguyên cây)", "Tài nguyên rừng & EPS bổ sung"),
    ("v34", "식목일", "Ngày trồng cây (5/4)", "Tài nguyên rừng & EPS bổ sung"),
    ("v35", "그린벨트", "vành đai xanh", "Tài nguyên rừng & EPS bổ sung"),
    ("v36", "산림보호구역", "khu vực bảo vệ rừng", "Tài nguyên rừng & EPS bổ sung"),
    ("v37", "산림청", "Cục Lâm nghiệp", "Tài nguyên rừng & EPS bổ sung"),
    ("v38", "목재", "gỗ (vật liệu gỗ)", "Tài nguyên rừng & EPS bổ sung"),
    ("v39", "임산물", "lâm sản", "Tài nguyên rừng & EPS bổ sung"),
    ("v40", "서식지", "môi trường sống", "Tài nguyên rừng & EPS bổ sung"),
    ("v41", "생물 다양성", "đa dạng sinh học", "Tài nguyên rừng & EPS bổ sung"),
    ("v42", "불법 벌목", "chặt phá rừng trái phép", "Tài nguyên rừng & EPS bổ sung"),
    ("v43", "산불", "cháy rừng", "Tài nguyên rừng & EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-다가' & '간접 인용의 축약형'
GRAMMAR_ITEMS = [
    ("g01", "Đang đào đất bằng xẻng thì tôi nghỉ một lát. (파다)", "삽으로 땅을 파다가 잠시 쉬고 있어요.", "Hành động đang làm dở dừng lại -> -다가"),
    ("g02", "Đang ăn trưa thì tôi nhận điện thoại của Dara. (먹다)", "점심을 먹다가 다라 씨 전화를 받았어요.", "Đang làm việc này thì xảy ra việc khác -> -다가"),
    ("g03", "Đang tăng ca thì tôi đi ăn tối. (하다)", "야근을 하다가 저녁을 먹었어요.", "Đổi hành động giữa chừng -> -다가"),
    ("g04", "Đang đi tới công ty thì gặp chị Zahara. (가다)", "회사에 가다가 자하라 씨를 만났어요.", "Đang di chuyển thì gặp -> -다가"),
    ("g05", "Đang quét sơn thì làm đổ ra sàn nhà. (칠하다)", "페인트를 칠하다가 바닥에 쏟았어요.", "Sự cố khi đang làm -> -다가"),
    ("g06", "Máy đang chạy tốt thì đột nhiên dừng lại. (작동하다)", "기계가 잘 작동하다가 갑자기 멈췄어요.", "Trạng thái đang diễn ra đổi đột ngột -> -다가"),
    ("g07", "Đang bó bầu cây thì dây đai bị tuột. (감다)", "분을 감다가 밴드가 풀렸어요.", "Sự cố khi đang làm -> -다가"),
    ("g08", "Đang tỉa rễ tơ thì làm gãy kéo cắt rễ. (정리하다)", "잔뿌리를 정리하다가 뿌리 가위를 부러뜨렸어요.", "Sự cố khi đang làm -> -다가"),
    ("g09", 'Nghe nói anh Yusuf ăn trưa ở căng tin. ("점심을 먹어요.")', "유수프 씨는 구내식당에서 점심을 먹는대요.", "Câu kể rút gọn -> -는대요"),
    ("g10", 'Anh Dara hỏi cuối tuần có bận không. ("주말에 바빠요?")', "다라 씨가 주말에 바쁘녜요.", "Câu hỏi rút gọn -> -(으)녜요"),
    ("g11", 'Anh Agung bảo hãy dọn dẹp xưởng làm việc. ("청소하세요.")', "아궁 씨가 작업장을 청소하래요.", "Câu mệnh lệnh rút gọn -> -(으)래요"),
    ("g12", 'Chị Phương rủ cùng đi vào kho. ("같이 갑시다.")', "프엉 씨가 창고에 같이 가재요.", "Câu rủ rê rút gọn -> -재요"),
    ("g13", 'Anh Youngho bảo anh ấy đang ở bãi tập kết gỗ. ("집재장에 있어요.")', "영호 씨가 집재장에 있대요.", "Câu kể rút gọn -> -대요"),
    ("g14", 'Anh Madu bảo hãy phân loại thùng theo kích cỡ. ("분류하세요.")', "마두 씨가 상자를 크기별로 분류하래요.", "Câu mệnh lệnh rút gọn -> -(으)래요"),
    ("g15", 'Anh Minminaung rủ dùng cưa xích tỉa cành. ("가지를 칩시다.")', "민민아웅 씨가 체인톱으로 가지를 치재요.", "Câu rủ rê rút gọn -> -재요"),
]

# Tab 4: 14 câu bẫy chọn đuôi '간접 인용의 축약형'
PARTICLE_ITEMS = [
    ("1", '샤흐조드: "오후에 벌채지에 가요." → 샤흐조드 씨가 벌채지에 ( ? ).', "-(느)ㄴ대요/대요", "Câu kể động từ 가다 -> 간대요."),
    ("2", '영호: "집재장에 있어요." → 영호 씨가 집재장에 ( ? ).', "-(느)ㄴ대요/대요", "Câu kể 있다 -> 있대요."),
    ("3", '유수프: "점심을 먹어요." → 유수프 씨가 점심을 ( ? ).', "-(느)ㄴ대요/대요", "Câu kể động từ 먹다 -> 먹는대요."),
    ("4", '영호: "벌목 작업이 끝났어요." → 벌목 작업이 ( ? ).', "-(느)ㄴ대요/대요", "Câu kể quá khứ -> 끝났대요."),
    ("5", '아궁: "작업장을 청소하세요." → 아궁 씨가 작업장을 ( ? ).', "-(으)래요", "Câu mệnh lệnh -> 청소하래요."),
    ("6", '영호: "집재장으로 옮기세요." → 영호 씨가 집재장으로 ( ? ).', "-(으)래요", "Câu mệnh lệnh -> 옮기래요."),
    ("7", '마두: "상자를 크기별로 분류하세요." → 마두 씨가 상자를 ( ? ).', "-(으)래요", "Câu mệnh lệnh -> 분류하래요."),
    ("8", '영호: "체인톱을 가져오세요." → 영호 씨가 체인톱을 ( ? ).', "-(으)래요", "Câu mệnh lệnh -> 가져오래요."),
    ("9", '프엉: "창고에 같이 갑시다." → 프엉 씨가 창고에 같이 ( ? ).', "-재요", "Câu rủ rê -> 가재요."),
    ("10", '민민아웅: "체인톱으로 가지를 칩시다." → 가지를 ( ? ).', "-재요", "Câu rủ rê -> 치재요."),
    ("11", '영호: "같이 조재 작업을 하러 갑시다." → 같이 ( ? ).', "-재요", "Câu rủ rê -> 가재요."),
    ("12", '다라: "주말에 바빠요?" → 다라 씨가 주말에 ( ? ).', "-(으)녜요", "Câu hỏi -> 바쁘녜요."),
    ("13", '유수프: "비계 기둥을 다 세웠어요?" → 다 ( ? ).', "-(으)녜요", "Câu hỏi -> 세웠녜요."),
    ("14", '반장님: "언제 벌채지에 도착해요?" → 언제 ( ? ).', "-(으)녜요", "Câu hỏi -> 도착하녜요."),
]

# Tab 5: 8 câu Thi thử Đọc hiểu EPS-TOPIK (khớp 100% với data.js)
READING_ITEMS = [
    ("1", "① 톱 - 나무를 잘라요.", "Hình minh họa là cái cưa (톱), dùng để cưa/cắt gỗ (나무를 잘라요) -> ①."),
    ("2", "② 굴착기로 땅을 팠어요.", "Đào đất bằng máy xúc -> ② 굴착기로 땅을 팠어요 là câu duy nhất đúng nghĩa."),
    ("3", "④ 굴취", "Đào đất bằng xẻng và nhổ cây lên là công việc đào bứng cây -> ④ 굴취."),
    ("4", "② 조재", "Cắt cây đã khai thác thành kích thước vừa phải để dễ vận chuyển là công việc cắt tỉa/cắt khúc gỗ -> ② 조재."),
    ("5", "③ 정부는 산림 보호를 위해 특별한 정책을 시행했습니다.", "Đoạn văn nói nhờ chính sách bảo vệ rừng của chính phủ (정부의 산림 보호 정책 덕분에) nên Hàn Quốc có rừng xanh tốt -> ③ đúng."),
    ("6", "① 삽으로 땅을 파다가 잠시 쉬었어요.", "① đúng. ③ sai vì không dùng -재요 cho câu kể/quá khứ (phải là 풀렸대요). ④ sai vì động từ 치다 hiện tại phải là 친대요, không phải 치대요."),
    ("7", "① 하랬어요", "Tổ trưởng bảo làm phần việc còn lại ở bãi tập kết gỗ -> ① 하랬어요. ② sai vì -(으)ㄹ래요 chỉ dùng cho ngôi thứ nhất; ③ và ④ không kết thúc câu được."),
    ("8", "① 마대", "Trước tiên quấn bầu đất một vòng bằng bao bố / vải bao tải -> ① 마대, sau đó buộc dây đai (밴드) nhiều vòng."),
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
        self.cell(
            0, 8,
            safe_text("EPS-TOPIK QUYỂN 2 — BÀI 50: 산림자원 조성 (PHÁT TRIỂN & QUẢN LÝ TÀI NGUYÊN RỪNG)"),
            align="C", new_x="LMARGIN", new_y="NEXT",
        )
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
    pdf_path = PDF_DIR / "Dap_an_Bai_50_EPS.pdf"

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
    pdf.cell(0, 10, safe_text("PHIẾU TỔNG HỢP ĐÁP ÁN BÀI 50: 산림자원 조성"), align="C", new_x="LMARGIN", new_y="NEXT")
    pdf.set_font("ArialVN", "", 10.5)
    pdf.set_text_color(71, 85, 105)
    pdf.cell(0, 6, safe_text("Đầy đủ 5 phần: Nghe - Từ vựng (43 thẻ) - Phản xạ - Bẫy 간접 인용의 축약형 - Đọc hiểu CBT"), align="C", new_x="LMARGIN", new_y="NEXT")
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
    section_title("PHẦN 1: LUYỆN NGHE BÓ BẦU CÂY & KHAI THÁC GỖ (12 CÂU)")
    draw_table(
        ["Câu", "Đáp án đúng", "Giải thích"],
        [14, 58, 118],
        [(i + 1, f"{kr} ({vi})", exp) for i, (_, kr, vi, exp) in enumerate(LISTENING_ITEMS)],
    )

    # Phần 2
    section_title(f"PHẦN 2: BÓ BẦU, KHAI THÁC GỖ & TỪ VỰNG EPS ({len(VOCAB_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"],
        [12, 50, 72, 56],
        [(i + 1, kr, vi, grp) for i, (_, kr, vi, grp) in enumerate(VOCAB_ITEMS)],
        font_size=8.4,
    )

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-다가' & '간접 인용의 축약형' ({len(GRAMMAR_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn & Giải thích"],
        [12, 72, 106],
        [(i + 1, vi, f"{kr}\n({note})") for i, (_, vi, kr, note) in enumerate(GRAMMAR_ITEMS)],
        font_size=8.4,
    )

    # Phần 4
    section_title("PHẦN 4: BẪY CHỌN ĐUÔI '간접 인용의 축약형' (14 CÂU)")
    draw_table(
        ["Câu", "Câu hỏi", "Đáp án", "Giải thích"],
        [12, 82, 32, 64],
        PARTICLE_ITEMS,
        font_size=8.2,
    )

    # Phần 5
    section_title("PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 CÂU)")
    draw_table(
        ["Câu", "Đáp án đúng", "Giải thích"],
        [12, 76, 102],
        READING_ITEMS,
        font_size=8.4,
    )

    pdf.output(str(pdf_path))
    print(f"[PDF] {pdf_path}")


def main():
    asyncio.run(generate_all_audio())
    generate_pdf()
    print("DONE! Đã tạo đủ MP3 và PDF cho Bài 50.")


if __name__ == "__main__":
    main()
