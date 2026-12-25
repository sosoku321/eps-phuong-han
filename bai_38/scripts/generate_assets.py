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

# Tab 1: 12 câu luyện nghe Dụng cụ & Lắp ráp máy móc
LISTENING_ITEMS = [
    ("q01", "플라이어", "kìm thường", "플라이어 là kìm thường, khác với 롱 노즈 플라이어 (kìm mũi nhọn)."),
    ("q02", "롱 노즈 플라이어", "kìm mũi nhọn", "롱 노즈 플라이어 là kìm mũi nhọn dùng ở vị trí nhỏ hẹp."),
    ("q03", "펜치", "kìm điện / kìm cắt dây", "펜치 là kìm điện / kìm cắt dây."),
    ("q04", "니퍼", "kìm cắt / kìm bấm", "니퍼 là kìm cắt / kìm bấm."),
    ("q05", "스패너", "cờ lê", "스패너 là cờ lê thường, khác với 멍키 스패너 (mỏ lết điều chỉnh cỡ)."),
    ("q06", "멍키 스패너", "mỏ lết (điều chỉnh cỡ)", "멍키 스패너 là mỏ lết có thể điều chỉnh độ mở theo kích thước bu lông/đai ốc."),
    ("q07", "토크 렌치", "cần siết lực", "토크 렌치 là cần siết lực dùng để siết bu lông đúng lực quy định."),
    ("q08", "육각 렌치", "lục giác", "육각 렌치 là cây lục giác (dùng cho ốc đầu lục giác)."),
    ("q09", "파이프 렌치", "kìm nước / mỏ lết răng", "파이프 렌치 là kìm nước / mỏ lết răng dùng để siết ống."),
    ("q10", "조이다", "siết chặt", "조이다 là siết chặt, trái nghĩa với 풀다 (nới lỏng / tháo ra)."),
    ("q11", "풀다", "nới lỏng / tháo", "풀다 là nới lỏng hoặc tháo ốc vít ra."),
    ("q12", "일자 드라이버", "tuốc nơ vít dẹt", "일자 드라이버 là tuốc nơ vít dẹt, khác với 십자드라이버 (tuốc nơ vít 4 cạnh)."),
]

# Tab 2: 58 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; không phiên âm ngoặc vuông)
VOCAB_ITEMS = [
    # Dụng cụ & Linh kiện (25 thẻ)
    ("v01", "플라이어", "kìm thường", "Dụng cụ & Linh kiện"),
    ("v02", "롱 노즈 플라이어", "kìm mũi nhọn", "Dụng cụ & Linh kiện"),
    ("v03", "펜치", "kìm điện / kìm cắt dây", "Dụng cụ & Linh kiện"),
    ("v04", "니퍼", "kìm cắt / kìm bấm", "Dụng cụ & Linh kiện"),
    ("v05", "스패너", "cờ lê", "Dụng cụ & Linh kiện"),
    ("v06", "멍키 스패너", "mỏ lết (điều chỉnh cỡ)", "Dụng cụ & Linh kiện"),
    ("v07", "토크 렌치", "cần siết lực", "Dụng cụ & Linh kiện"),
    ("v08", "육각 렌치", "lục giác", "Dụng cụ & Linh kiện"),
    ("v09", "파이프 렌치", "kìm nước / mỏ lết răng", "Dụng cụ & Linh kiện"),
    ("v10", "볼트", "bu lông", "Dụng cụ & Linh kiện"),
    ("v11", "너트", "đai ốc", "Dụng cụ & Linh kiện"),
    ("v12", "나사못", "đinh vít", "Dụng cụ & Linh kiện"),
    ("v13", "조이다", "siết chặt", "Dụng cụ & Linh kiện"),
    ("v14", "풀다", "nới lỏng / tháo", "Dụng cụ & Linh kiện"),
    ("v15", "상태", "trạng thái", "Dụng cụ & Linh kiện"),
    ("v16", "확인하다", "xác nhận", "Dụng cụ & Linh kiện"),
    ("v17", "조립하다", "lắp ráp", "Dụng cụ & Linh kiện"),
    ("v18", "단단하다", "chắc chắn", "Dụng cụ & Linh kiện"),
    ("v19", "파손되다", "bị hư hại", "Dụng cụ & Linh kiện"),
    ("v20", "느슨하다", "lỏng lẻo", "Dụng cụ & Linh kiện"),
    ("v21", "고정하다", "cố định", "Dụng cụ & Linh kiện"),
    ("v22", "조절하다", "điều chỉnh", "Dụng cụ & Linh kiện"),
    ("v23", "철사", "dây thép", "Dụng cụ & Linh kiện"),
    ("v24", "힘", "lực, sức mạnh", "Dụng cụ & Linh kiện"),
    ("v25", "분해하다", "tháo rời", "Dụng cụ & Linh kiện"),
    # Lắp ráp & Tháo rời (21 thẻ)
    ("v26", "일자 드라이버", "tuốc nơ vít dẹt", "Lắp ráp & Tháo rời"),
    ("v27", "십자드라이버", "tuốc nơ vít 4 cạnh", "Lắp ráp & Tháo rời"),
    ("v28", "베어링", "vòng bi", "Lắp ráp & Tháo rời"),
    ("v29", "기어", "bánh răng", "Lắp ráp & Tháo rời"),
    ("v30", "코일 스프링", "lò xo xoắn", "Lắp ráp & Tháo rời"),
    ("v31", "풀러", "cảo tháo vòng bi", "Lắp ráp & Tháo rời"),
    ("v32", "수준기", "thước thủy (đo độ thăng bằng)", "Lắp ráp & Tháo rời"),
    ("v33", "육각형", "hình lục giác", "Lắp ráp & Tháo rời"),
    ("v34", "사각형", "hình tứ giác / chữ nhật", "Lắp ráp & Tháo rời"),
    ("v35", "원형", "hình tròn", "Lắp ráp & Tháo rời"),
    ("v36", "마모되다", "bị mài mòn", "Lắp ráp & Tháo rời"),
    ("v37", "교체하다", "thay thế", "Lắp ráp & Tháo rời"),
    ("v38", "생기다", "phát sinh, xuất hiện", "Lắp ráp & Tháo rời"),
    ("v39", "없어지다", "biến mất", "Lắp ráp & Tháo rời"),
    ("v40", "경사", "độ nghiêng / dốc", "Lắp ráp & Tháo rời"),
    ("v41", "해결", "giải quyết", "Lắp ráp & Tháo rời"),
    ("v42", "자석", "nam châm", "Lắp ráp & Tháo rời"),
    ("v43", "가져오다", "mang lại, lấy tới", "Lắp ráp & Tháo rời"),
    ("v44", "평평하다", "bằng phẳng", "Lắp ráp & Tháo rời"),
    ("v45", "축", "trục", "Lắp ráp & Tháo rời"),
    ("v46", "돌아가다", "quay, xoay", "Lắp ráp & Tháo rời"),
    # Từ vựng EPS bổ sung (12 thẻ)
    ("v47", "공구함", "hộp đựng dụng cụ", "Từ vựng EPS bổ sung"),
    ("v48", "작업 순서", "trình tự / thứ tự công việc", "Từ vựng EPS bổ sung"),
    ("v49", "재작업", "làm lại (do lỗi)", "Từ vựng EPS bổ sung"),
    ("v50", "측정하다", "đo đạc", "Từ vựng EPS bổ sung"),
    ("v51", "분리하다", "tách rời, tháo rời", "Từ vựng EPS bổ sung"),
    ("v52", "제거하다", "loại bỏ, gỡ bỏ", "Từ vựng EPS bổ sung"),
    ("v53", "부러지다", "bị gãy", "Từ vựng EPS bổ sung"),
    ("v54", "치수", "kích thước, thông số", "Từ vựng EPS bổ sung"),
    ("v55", "전기차", "xe điện (EV)", "Từ vựng EPS bổ sung"),
    ("v56", "수소차", "xe chạy bằng hydro", "Từ vựng EPS bổ sung"),
    ("v57", "친환경", "thân thiện với môi trường", "Từ vựng EPS bổ sung"),
    ("v58", "자율주행", "tự lái (ô tô tự hành)", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-(으)면서' & '-는 중이다'
GRAMMAR_ITEMS = [
    ("g01", "Madhu luôn vừa cười vừa nói chuyện. (웃다)", "마두 씨는 항상 웃으면서 이야기를 해요.", "웃다 có 받침 ㅅ → 웃으면서"),
    ("g02", "Nguy hiểm nên đừng vừa làm việc vừa nói chuyện. (작업하다)", "위험하니까 작업하면서 이야기하지 마세요.", "작업하다 không 받침 → 작업하면서"),
    ("g03", "Vừa dọn hộp dụng cụ vừa kiểm tra tình trạng dụng cụ nhé. (정리하다)", "공구함을 정리하면서 공구 상태를 꼭 확인하세요.", "정리하다 không 받침 → 정리하면서"),
    ("g04", "Phải vừa kéo cờ lê về phía trước vừa xoay thì lắp ráp mới tốt. (당기다)", "스패너를 앞쪽으로 당기면서 돌려야 조립이 잘돼요.", "당기다 không 받침 → 당기면서"),
    ("g05", "Ở nơi làm việc phải vừa giúp đỡ nhau vừa làm việc hòa thuận. (돕다)", "직장에서는 서로 도우면서 사이좋게 일해야 돼요.", "돕다 bất quy tắc ㅂ → 도우면서"),
    ("g06", "Vừa kiểm tra bản vẽ vừa lắp ráp linh kiện để không phải làm lại. (확인하다)", "재작업하지 않게 작업 도면을 확인하면서 부품을 조립하세요.", "확인하다 không 받침 → 확인하면서"),
    ("g07", "Hãy vừa giữ quy tắc an toàn vừa làm việc. (지키다)", "안전 규칙을 지키면서 작업하세요.", "지키다 không 받침 → 지키면서"),
    ("g08", "Vừa xem bản vẽ vừa kiểm tra trình tự công việc. (보다)", "작업 도면을 보면서 작업 순서를 확인하세요.", "보다 không 받침 → 보면서"),
    ("g09", "Bây giờ tôi đang chất sản phẩm lên xe tải. (싣다)", "지금 트럭에 제품을 싣는 중입니다.", "Động từ + -는 중입니다"),
    ("g10", "Tổ trưởng đang nói chuyện với giám đốc. (나누다)", "반장님은 지금 사장님과 이야기를 나누는 중이에요.", "Động từ + -는 중이에요"),
    ("g11", "Do lắp ráp sai nên bây giờ tôi đang tháo rời sản phẩm. (분해하다)", "조립이 잘못되어서 지금 제품을 분해하는 중입니다.", "Động từ + -는 중입니다"),
    ("g12", "Bây giờ tôi đang dùng cờ lê siết chặt đai ốc. (조이다)", "지금 스패너로 너트를 단단하게 조이는 중입니다.", "Động từ + -는 중입니다"),
    ("g13", "Tôi đang dùng tuốc nơ vít dẹt để tháo đinh vít. (풀다)", "일자 드라이버로 나사못을 푸는 중입니다.", "풀다 bỏ ㄹ + -는 중입니다"),
    ("g14", "Tôi đang mang linh kiện cần lắp ráp từ kho tới. (가져오다)", "조립할 부품을 창고에서 가져오는 중입니다.", "Động từ + -는 중입니다"),
    ("g15", "Khi máy đang hoạt động thì đừng tắt nguồn điện. (작동)", "기계가 작동 중일 때는 전원을 끄지 마세요.", "Danh từ + 중일 때"),
]

# Tab 4: 14 câu bẫy chia đuôi '-(으)면서'
PARTICLE_ITEMS = [
    ("1", "의자에 앉( ? ) 쉬세요. (앉다)", "-으면서", "앉다 có 받침 ㄵ → 앉으면서."),
    ("2", "작업하( ? ) 이야기하지 마세요. (작업하다)", "-면서", "작업하다 không 받침 → 작업하면서."),
    ("3", "밥을 먹( ? ) 텔레비전을 봐요. (먹다)", "-으면서", "먹다 có 받침 ㄱ → 먹으면서."),
    ("4", "제품을 만들( ? ) 도면을 보세요. (만들다)", "-면서", "만들다 giữ nguyên ㄹ → 만들면서."),
    ("5", "서로 돕( ? ) 사이좋게 일해야 돼요. (돕다)", "-면서", "돕다 bất quy tắc ㅂ → 도우면서."),
    ("6", "항상 웃( ? ) 이야기를 해요. (웃다)", "-으면서", "웃다 có 받침 ㅅ → 웃으면서."),
    ("7", "도면을 보( ? ) 부품을 조립하세요. (보다)", "-면서", "보다 không 받침 → 보면서."),
    ("8", "스패너를 앞쪽으로 당기( ? ) 돌리세요. (당기다)", "-면서", "당기다 không 받침 → 당기면서."),
    ("9", "설명서를 읽( ? ) 기계를 점검하세요. (읽다)", "-으면서", "읽다 có 받침 ㄺ → 읽으면서."),
    ("10", "공구함을 정리하( ? ) 상태를 확인하세요. (정리하다)", "-면서", "정리하다 không 받침 → 정리하면서."),
    ("11", "음악을 듣( ? ) 운동해요. (듣다)", "-으면서", "듣다 bất quy tắc ㄷ → 들으면서."),
    ("12", "너트를 조이( ? ) 힘을 조절하세요. (조이다)", "-면서", "조이다 không 받침 → 조이면서."),
    ("13", "창문을 닫( ? ) 불을 끄세요. (닫다)", "-으면서", "닫다 có 받침 ㄷ → 닫으면서."),
    ("14", "나사를 풀( ? ) 부품을 분리하세요. (풀다)", "-면서", "풀다 giữ nguyên ㄹ → 풀면서."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK (khớp 100% đáp án đã xáo trong data.js)
READING_ITEMS = [
    ("1", "③ 드라이버", "③ 드라이버 (tuốc nơ vít) — hình vẽ minh họa cái tuốc nơ vít dùng để vặn ốc vít (드라이버입니다.)."),
    ("2", "② 공구", "② 공구 (dụng cụ) — 스패너 (cờ lê) là một loại dụng cụ cầm tay."),
    ("3", "④ 드라이버로 나사를 돌려요.", "④ đúng — 드라이버로 나사를 돌려요 (dùng tuốc nơ vít vặn ốc vít)."),
    ("4", "① 점검", "① 점검 (kiểm tra, bảo dưỡng) — kiểm tra xem máy có hoạt động đúng cách không."),
    ("5", "② 2023년 한국의 자동차 시장 점유율은 세계에서 다섯 번째로 높습니다.", "② đúng — đoạn văn nêu rõ tính đến năm 2023, thị phần ô tô Hàn Quốc đứng thứ 5 thế giới (sau Nhật Bản, châu Âu, Trung Quốc và Mỹ)."),
    ("6", "③ 직장에서는 서로 도우면서 일해야 돼요.", "③ đúng — 돕다 (bất quy tắc ㅂ) + -(으)면서 → 도우면서. Sai: ① 돕으면서 → 도우면서; ② 만들으면서 → 만들면서; ④ 풀으면서 → 풀면서."),
    ("7", "① 푸는 중입니다", "① 푸는 중입니다 — 풀다 bỏ ㄹ + -는 중입니다 → 푸는 중입니다."),
    ("8", "④ 풀러", "④ 풀러 (cảo tháo vòng bi) — dùng để tháo tách các bộ phận được cố định chắc chắn."),
]


def clean_tts_text(text: str) -> str:
    cleaned = re.sub(r"\s*\([^)]*\)", "", text).strip()
    return cleaned.lstrip("-")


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
        tasks.append((clean_tts_text(kr), voice, AUDIO_DIR / f"{code}.mp3"))

    for idx, (code, kr, _vi, _grp) in enumerate(VOCAB_ITEMS, start=1):
        voice = VOICE_FEMALE if idx % 2 == 1 else VOICE_MALE
        tasks.append((clean_tts_text(kr), voice, AUDIO_DIR / f"{code}.mp3"))

    for idx, (code, _prompt, kr_back, _note) in enumerate(GRAMMAR_ITEMS, start=1):
        voice = VOICE_FEMALE if idx % 2 == 1 else VOICE_MALE
        tasks.append((clean_tts_text(kr_back), voice, AUDIO_DIR / f"{code}.mp3"))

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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 2 (BẢN MỚI) - BÀI 38: 기계 조립", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 38", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE DỤNG CỤ & LẮP RÁP MÁY MÓC (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 74, 104])

    # Phần 2
    section_title(f"PHẦN 2: DỤNG CỤ, LẮP RÁP & TỪ VỰNG EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 46, 78, 54])

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-(으)면서' & '-는 중이다' ({len(GRAMMAR_ITEMS)} THẺ)")
    rows_p3 = [
        (str(i), prompt, kr_back, note)
        for i, (_code, prompt, kr_back, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn", "Giải thích"], rows_p3, [12, 62, 62, 54])

    # Phần 4
    section_title(f"PHẦN 4: BẪY CHIA ĐUÔI '-(으)면서' (-으면서 vs -면서) ({len(PARTICLE_ITEMS)} CÂU)")
    rows_p4 = [(num, sent, ans, exp) for num, sent, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 74, 24, 80])

    # Phần 5
    section_title(f"PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK ({len(READING_ITEMS)} CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p5, [12, 72, 106])

    out_pdf = PDF_DIR / "Dap_an_Bai_38_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
