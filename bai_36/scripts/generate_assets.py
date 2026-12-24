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

# Tab 1: 12 câu luyện nghe Đóng gói, Bốc xếp & Xuất hàng
LISTENING_ITEMS = [
    ("q01", "입고하다", "nhập kho", "입고하다 là nhập hàng vào kho, trái nghĩa với 출고하다 (xuất hàng ra khỏi kho)."),
    ("q02", "출고하다", "xuất kho", "출고하다 là xuất hàng ra khỏi kho."),
    ("q03", "싣다", "chất hàng lên xe", "싣다 là chất hàng lên xe, trái nghĩa với 내리다 (dỡ hàng xuống)."),
    ("q04", "내리다", "dỡ hàng xuống", "내리다 là dỡ hàng xuống khỏi xe."),
    ("q05", "지게차", "xe nâng", "지게차 là xe nâng có động cơ dùng để nâng và vận chuyển hàng nặng."),
    ("q06", "핸드 파렛트", "xe nâng tay kéo pallet", "핸드 파렛트 là xe nâng tay kéo pallet."),
    ("q07", "핸드 카트", "xe đẩy hàng 2 bánh", "핸드 카트 là xe đẩy hàng 2 bánh, khác với 대차 (xe đẩy sàn 4 bánh)."),
    ("q08", "대차", "xe đẩy sàn 4 bánh", "대차 là xe đẩy sàn 4 bánh."),
    ("q09", "완충재", "vật liệu chống sốc / xốp hơi", "완충재 là vật liệu chống sốc / xốp hơi bảo vệ hàng khỏi hư hỏng."),
    ("q10", "방청지", "giấy chống gỉ sét", "방청지 là giấy chống gỉ sét dùng để bọc các sản phẩm kim loại."),
    ("q11", "묶다", "buộc, cột", "묶다 là buộc/cột (bằng dây 밧줄), khác với 밀봉하다 (dán kín/niêm phong)."),
    ("q12", "출하하다", "xuất hàng", "출하하다 là xuất hàng (đưa hàng đi giao), còn 납품하다 là bàn giao hàng tận nơi cho đối tác."),
]

# Tab 2: 59 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; không phiên âm ngoặc vuông)
VOCAB_ITEMS = [
    # Đóng gói & Bốc xếp (25 thẻ)
    ("v01", "싸다", "bọc, gói", "Đóng gói & Bốc xếp"),
    ("v02", "포장하다", "đóng gói", "Đóng gói & Bốc xếp"),
    ("v03", "담다", "đựng, cho vào", "Đóng gói & Bốc xếp"),
    ("v04", "넣다", "bỏ vào", "Đóng gói & Bốc xếp"),
    ("v05", "분류하다", "phân loại", "Đóng gói & Bốc xếp"),
    ("v06", "묶다", "buộc, cột", "Đóng gói & Bốc xếp"),
    ("v07", "밀봉하다", "dán kín, niêm phong", "Đóng gói & Bốc xếp"),
    ("v08", "라벨을 붙이다", "dán nhãn", "Đóng gói & Bốc xếp"),
    ("v09", "나르다", "khuân vác, vận chuyển", "Đóng gói & Bốc xếp"),
    ("v10", "쌓다", "chất, xếp chồng lên nhau", "Đóng gói & Bốc xếp"),
    ("v11", "포장 기준서", "bảng tiêu chuẩn đóng gói", "Đóng gói & Bốc xếp"),
    ("v12", "완충재", "vật liệu chống sốc / xốp hơi", "Đóng gói & Bốc xếp"),
    ("v13", "방청지", "giấy chống gỉ sét", "Đóng gói & Bốc xếp"),
    ("v14", "파렛트", "tấm kê hàng (pallet)", "Đóng gói & Bốc xếp"),
    ("v15", "깨지다", "bị vỡ", "Đóng gói & Bốc xếp"),
    ("v16", "녹슬다", "bị gỉ sét", "Đóng gói & Bốc xếp"),
    ("v17", "업체", "công ty đối tác", "Đóng gói & Bốc xếp"),
    ("v18", "지시하다", "chỉ thị", "Đóng gói & Bốc xếp"),
    ("v19", "갖다 놓다", "mang để vào", "Đóng gói & Bốc xếp"),
    ("v20", "꼼꼼하다", "tỉ mỉ", "Đóng gói & Bốc xếp"),
    ("v21", "운송하다", "vận chuyển", "Đóng gói & Bốc xếp"),
    ("v22", "손상되다", "bị hư hỏng", "Đóng gói & Bốc xếp"),
    ("v23", "신경을 쓰다", "chú ý, để tâm", "Đóng gói & Bốc xếp"),
    ("v24", "크기", "kích thước", "Đóng gói & Bốc xếp"),
    ("v59", "-별", "theo từng loại", "Đóng gói & Bốc xếp"),
    # Quản lý xuất hàng (22 thẻ)
    ("v25", "입고하다", "nhập kho", "Quản lý xuất hàng"),
    ("v26", "출고하다", "xuất kho", "Quản lý xuất hàng"),
    ("v27", "검수하다", "kiểm hàng, kiểm nhận", "Quản lý xuất hàng"),
    ("v28", "운반하다", "vận chuyển, di chuyển", "Quản lý xuất hàng"),
    ("v29", "싣다", "chất lên xe", "Quản lý xuất hàng"),
    ("v30", "적재하다", "chất xếp hàng", "Quản lý xuất hàng"),
    ("v31", "내리다", "dỡ hàng xuống", "Quản lý xuất hàng"),
    ("v32", "출하하다", "xuất hàng", "Quản lý xuất hàng"),
    ("v33", "납품하다", "giao hàng (cho đối tác)", "Quản lý xuất hàng"),
    ("v34", "지게차", "xe nâng", "Quản lý xuất hàng"),
    ("v35", "핸드 파렛트", "xe nâng tay kéo pallet", "Quản lý xuất hàng"),
    ("v36", "핸드 카트", "xe đẩy hàng 2 bánh", "Quản lý xuất hàng"),
    ("v37", "대차", "xe đẩy sàn 4 bánh", "Quản lý xuất hàng"),
    ("v38", "출하량", "lượng hàng xuất", "Quản lý xuất hàng"),
    ("v39", "수량", "số lượng", "Quản lý xuất hàng"),
    ("v40", "빠짐없이", "không thiếu sót", "Quản lý xuất hàng"),
    ("v41", "수고하다", "vất vả, nỗ lực", "Quản lý xuất hàng"),
    ("v42", "맞추다", "điều chỉnh cho khớp", "Quản lý xuất hàng"),
    ("v43", "떨어지다", "rơi xuống", "Quản lý xuất hàng"),
    ("v44", "밧줄", "dây thừng", "Quản lý xuất hàng"),
    ("v45", "중량", "trọng lượng", "Quản lý xuất hàng"),
    ("v46", "주의하다", "chú ý, cẩn thận", "Quản lý xuất hàng"),
    # Từ vựng EPS bổ sung (12 thẻ)
    ("v47", "이물질", "dị vật, tạp chất lạ", "Từ vựng EPS bổ sung"),
    ("v48", "적재 중량", "tải trọng chất xếp", "Từ vựng EPS bổ sung"),
    ("v49", "무역", "thương mại, ngoại thương", "Từ vựng EPS bổ sung"),
    ("v50", "수출", "xuất khẩu", "Từ vựng EPS bổ sung"),
    ("v51", "수입", "nhập khẩu", "Từ vựng EPS bổ sung"),
    ("v52", "천연자원", "tài nguyên thiên nhiên", "Từ vựng EPS bổ sung"),
    ("v53", "내수 시장", "thị trường nội địa", "Từ vựng EPS bổ sung"),
    ("v54", "원자재", "nguyên vật liệu thô", "Từ vựng EPS bổ sung"),
    ("v55", "반도체", "chất bán dẫn", "Từ vựng EPS bổ sung"),
    ("v56", "자유무역협정", "hiệp định thương mại tự do (FTA)", "Từ vựng EPS bổ sung"),
    ("v57", "무역 장벽", "rào cản thương mại", "Từ vựng EPS bổ sung"),
    ("v58", "시장 진출", "thâm nhập / mở rộng thị trường", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-(으)ㄴ' & '-겠-'
GRAMMAR_ITEMS = [
    ("g01", "Hãy đưa cho tôi sản phẩm đã bọc bằng vật liệu chống sốc. (싸다)", "완충재로 싼 제품은 저한테 주세요.", "싸다 không 받침 → + ㄴ 제품"),
    ("g02", "Bạn có thấy bảng tiêu chuẩn đóng gói tôi đã để ở đây không? (두다)", "제가 여기에 둔 포장 기준서 못 봤어요?", "두다 không 받침 → + ㄴ"),
    ("g03", "Hãy chuyển hàng đã xếp sẵn trên pallet vào kho. (쌓아 놓다)", "파렛트에 쌓아 놓은 물건을 창고로 옮기세요.", "놓다 có 받침 → + 은 물건"),
    ("g04", "Những thùng đã dán nhãn hãy xếp chồng ở đây giúp tôi. (붙이다)", "라벨을 붙인 상자는 여기에 쌓아 주세요.", "붙이다 không 받침 → + ㄴ 상자"),
    ("g05", "Trước buổi chiều phải đóng gói những món hàng đã nhận đơn. (받다)", "오후까지 주문을 받은 물건을 포장해야 돼요.", "받다 có 받침 → + 은 물건"),
    ("g06", "Buổi sáng tôi đã gửi sản phẩm đã làm ở nhà máy cho công ty đặt hàng. (만들다)", "오전에 공장에서 만든 제품을 주문 업체에 보냈어요.", "만들다 bỏ ㄹ + ㄴ → 만든"),
    ("g07", "Hãy mang vật tư vừa mới đến để vào nơi làm việc. (도착하다)", "방금 도착한 자재를 작업장에 갖다 놓으세요.", "도착하다 không 받침 → + ㄴ 자재"),
    ("g08", "Tôi đã chất hàng tồn kho đã cho vào thùng lên xe. (담다)", "상자에 담은 재고 상품을 차에 실었어요.", "담다 có 받침 → + 은 재고 상품"),
    ("g09", "Từ lần sau tôi sẽ đến công ty sớm. (오다)", "다음부터 회사에 일찍 오겠습니다.", "Ý chí ngôi thứ 1 + -겠습니다"),
    ("g10", "Tôi sẽ phân loại thùng hàng theo kích thước. (분류하다)", "상자를 크기별로 분류하겠습니다.", "Ý chí ngôi thứ 1 + -겠습니다"),
    ("g11", "Tôi sẽ ra ngoài phủ sẵn bằng tấm bạt ngay. (덮어 놓다)", "바로 나가서 덮개로 덮어 놓겠습니다.", "Ý chí ngôi thứ 1 + -겠습니다"),
    ("g12", "Tôi sẽ mang vật liệu chống sốc tới. (가지고 오다)", "제가 완충재를 가지고 오겠습니다.", "Ý chí ngôi thứ 1 + -겠습니다"),
    ("g13", "Tôi sẽ chất hàng lên xe tải. (싣다)", "물건을 트럭에 싣겠습니다.", "Ý chí ngôi thứ 1 + -겠습니다"),
    ("g14", "Nhờ sắp xếp hàng tồn kho tốt nên việc kiểm kê chắc sẽ dễ dàng. (쉽다)", "재고 정리를 잘해서 재고 파악이 쉽겠어요.", "Phỏng đoán ngôi thứ 3 + -겠어요"),
    ("g15", "Anh/chị Agung ơi, giúp tôi một chút được không ạ? (도와주다)", "아궁 씨, 좀 도와주시겠습니까?", "Cách hỏi lịch sự, nhã nhặn + -겠습니까?"),
]

# Tab 4: 14 câu bẫy chia đuôi định ngữ quá khứ '-(으)ㄴ' (-은 vs -ㄴ)
PARTICLE_ITEMS = [
    ("1", "완충재로 싸( ? ) 제품은 저한테 주세요. (싸다)", "-ㄴ", "싸다 không 받침 → 싼."),
    ("2", "제가 여기에 두( ? ) 포장 기준서 못 봤어요? (두다)", "-ㄴ", "두다 không 받침 → 둔."),
    ("3", "파렛트에 쌓아 놓( ? ) 물건을 창고로 옮기세요. (쌓아 놓다)", "-은", "놓다 có 받침 ㅎ → 쌓아 놓은."),
    ("4", "라벨을 붙이( ? ) 상자는 여기에 쌓아 주세요. (붙이다)", "-ㄴ", "붙이다 không 받침 → 붙인."),
    ("5", "오후까지 주문을 받( ? ) 물건을 포장해야 돼요. (받다)", "-은", "받다 có 받침 ㄷ → 받은."),
    ("6", "오전에 공장에서 만들( ? ) 제품을 보냈어요. (만들다)", "-ㄴ", "만들다 bỏ ㄹ + ㄴ → 만든."),
    ("7", "어제 작업장을 정리하( ? ) 사람은 닛차난 씨예요. (정리하다)", "-ㄴ", "정리하다 không 받침 → 정리한."),
    ("8", "상자에 담( ? ) 재고 상품을 차에 실었어요. (담다)", "-은", "담다 có 받침 ㅁ → 담은."),
    ("9", "문을 닫( ? ) 사람은 먼저 퇴근했어요. (닫다)", "-은", "닫다 có 받침 ㄷ → 닫은."),
    ("10", "포장이 끝나( ? ) 상자는 크기별로 분류하세요. (끝나다)", "-ㄴ", "끝나다 không 받침 → 끝난."),
    ("11", "어제 먹( ? ) 음식이 아주 맛있었어요. (먹다)", "-은", "먹다 có 받침 ㄱ → 먹은."),
    ("12", "제가 어제 읽( ? ) 책을 책상에 놓았어요. (읽다)", "-은", "읽다 có 받침 ㄺ → 읽은."),
    ("13", "거래처에 보내( ? ) 물건을 다시 확인하세요. (보내다)", "-ㄴ", "보내다 không 받침 → 보낸."),
    ("14", "반장님이 지시하시( ? ) 작업을 아직 못 했어요. (지시하시다)", "-ㄴ", "지시하시다 không 받침 → 지시하신."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "④ (Hình minh họa 지게차)", "④ 지게차 (xe nâng có động cơ). ① 대차 (xe đẩy sàn 4 bánh), ② 핸드 카트 (xe đẩy hàng 2 bánh), ③ 핸드 파렛트 (xe nâng tay kéo pallet)."),
    ("2", "② 포장한 상자에 라벨을 붙여요.", "② 포장한 상자에 라벨을 붙여요 (dán nhãn lên thùng đã đóng gói)."),
    ("3", "③ 분류", "③ 분류 (phân loại theo kích thước) — cái lớn để riêng với cái lớn, cái nhỏ để riêng với cái nhỏ."),
    ("4", "④ 완충재", "④ 완충재 (vật liệu chống sốc / xốp hơi) — dùng để bảo vệ sản phẩm không bị hư hỏng trong lúc vận chuyển."),
    ("5", "③ 한국은 무역 시장을 넓히기 위해 노력하고 있습니다.", "③ đúng — đoạn văn nêu rõ Hàn Quốc ký FTA để giảm rào cản thương mại và nỗ lực tiến vào thị trường mới (새로운 시장으로 진출하고자 노력하고 있습니다)."),
    ("6", "① 오전에 공장에서 만든 제품을 보냈어요.", "① 만들다 bỏ ㄹ + ㄴ → 만든. Sai: ② 만들은 → 만든; ③ 담ㄴ → 담은; ④ 붙이은 → 붙인."),
    ("7", "① 실어 놓겠습니다", "① 실어 놓겠습니다 — diễn tả ý chí chủ động của người nói sẽ chất thùng hàng lên xe kịp giờ xuất hàng."),
    ("8", "① 방청지", "① 방청지 (giấy chống gỉ sét) — dùng để bọc sản phẩm tránh bị gỉ sét (녹슬다)."),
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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 2 (BẢN MỚI) - BÀI 36: 출하 관리", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 36", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE ĐÓNG GÓI, BỐC XẾP & XUẤT HÀNG (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 74, 104])

    # Phần 2
    section_title(f"PHẦN 2: ĐÓNG GÓI, XUẤT HÀNG & TỪ VỰNG EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 46, 78, 54])

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-(으)ㄴ' & '-겠-' ({len(GRAMMAR_ITEMS)} THẺ)")
    rows_p3 = [
        (str(i), prompt, kr_back, note)
        for i, (_code, prompt, kr_back, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn", "Giải thích"], rows_p3, [12, 62, 62, 54])

    # Phần 4
    section_title(f"PHẦN 4: BẪY CHIA ĐUÔI ĐỊNH NGỮ QUÁ KHỨ '-(으)ㄴ' (-은 vs -ㄴ) ({len(PARTICLE_ITEMS)} CÂU)")
    rows_p4 = [(num, sent, ans, exp) for num, sent, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 74, 24, 80])

    # Phần 5
    section_title(f"PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK ({len(READING_ITEMS)} CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p5, [12, 72, 106])

    out_pdf = PDF_DIR / "Dap_an_Bai_36_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
