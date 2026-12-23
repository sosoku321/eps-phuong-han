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

# Tab 1: 12 câu luyện nghe Bưu điện & Gửi hàng
LISTENING_ITEMS = [
    ("q01", "보내는 사람", "người gửi", "보내는 사람 nghĩa là người gửi (đồng nghĩa với 발신인), trái nghĩa với 받는 사람 (người nhận)."),
    ("q02", "받는 사람", "người nhận", "받는 사람 nghĩa là người nhận (đồng nghĩa với 수취인)."),
    ("q03", "일반 우편", "thư thường", "일반 우편 là thư thường, khác với 등기 우편 (thư bảo đảm có ký nhận)."),
    ("q04", "등기 우편", "thư bảo đảm", "등기 우편 là thư bảo đảm, có xác nhận chữ ký khi nhận."),
    ("q05", "항공 우편", "đường hàng không", "항공 우편 là gửi bằng đường hàng không (máy bay), nhanh hơn 선박 우편 (đường biển)."),
    ("q06", "선박 우편", "đường biển", "선박 우편 là gửi bằng đường biển (tàu thủy), cước rẻ hơn đường hàng không."),
    ("q07", "이틀", "hai ngày", "이틀 nghĩa là 2 ngày (하루 = 1 ngày, 사흘 = 3 ngày, 나흘 = 4 ngày)."),
    ("q08", "사흘", "ba ngày", "사흘 nghĩa là 3 ngày."),
    ("q09", "포장하다", "đóng gói", "포장하다 là đóng gói hộp/kiện hàng trước khi gửi."),
    ("q10", "배송하다", "giao hàng, vận chuyển", "배송하다 là giao hàng, vận chuyển hàng tới người nhận."),
    ("q11", "무게를 재다", "cân trọng lượng", "무게를 재다 là cân trọng lượng kiện hàng."),
    ("q12", "요금을 내다", "thanh toán cước phí", "요금을 내다 là thanh toán cước phí vận chuyển."),
]

# Tab 2: 46 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; bỏ phần trong ngoặc khi đọc audio)
VOCAB_ITEMS = [
    # Bưu phẩm & Loại hình gửi (25 thẻ)
    ("v01", "보내는 사람", "người gửi (thuần Hàn)", "Bưu phẩm & Loại hình gửi"),
    ("v02", "발신인", "người gửi (Hán Hàn)", "Bưu phẩm & Loại hình gửi"),
    ("v03", "받는 사람", "người nhận (thuần Hàn)", "Bưu phẩm & Loại hình gửi"),
    ("v04", "수취인", "người nhận (Hán Hàn)", "Bưu phẩm & Loại hình gửi"),
    ("v05", "주소", "địa chỉ", "Bưu phẩm & Loại hình gửi"),
    ("v06", "우편번호", "mã bưu chính", "Bưu phẩm & Loại hình gửi"),
    ("v07", "우표", "tem thư", "Bưu phẩm & Loại hình gửi"),
    ("v08", "우편물", "bưu phẩm", "Bưu phẩm & Loại hình gửi"),
    ("v09", "편지 봉투", "phong bì thư", "Bưu phẩm & Loại hình gửi"),
    ("v10", "우체통", "hòm thư", "Bưu phẩm & Loại hình gửi"),
    ("v11", "일반 우편", "thư thường", "Bưu phẩm & Loại hình gửi"),
    ("v12", "등기 우편", "thư bảo đảm", "Bưu phẩm & Loại hình gửi"),
    ("v13", "국내 소포", "bưu kiện nội địa", "Bưu phẩm & Loại hình gửi"),
    ("v14", "국제 우편", "bưu phẩm quốc tế", "Bưu phẩm & Loại hình gửi"),
    ("v15", "택배", "dịch vụ chuyển phát nhanh", "Bưu phẩm & Loại hình gửi"),
    ("v16", "일반 소포", "bưu kiện thường", "Bưu phẩm & Loại hình gửi"),
    ("v17", "등기 소포", "bưu kiện bảo đảm", "Bưu phẩm & Loại hình gửi"),
    ("v18", "익일 특급", "giao nhanh ngày hôm sau", "Bưu phẩm & Loại hình gửi"),
    ("v19", "항공 우편", "đường hàng không", "Bưu phẩm & Loại hình gửi"),
    ("v20", "선박 우편", "đường biển", "Bưu phẩm & Loại hình gửi"),
    ("v21", "국제 특급 우편(EMS)", "chuyển phát nhanh quốc tế (EMS)", "Bưu phẩm & Loại hình gửi"),
    ("v22", "하루", "một ngày", "Bưu phẩm & Loại hình gửi"),
    ("v23", "이틀", "hai ngày", "Bưu phẩm & Loại hình gửi"),
    ("v24", "사흘", "ba ngày", "Bưu phẩm & Loại hình gửi"),
    ("v25", "나흘", "bốn ngày", "Bưu phẩm & Loại hình gửi"),
    # Thao tác tại bưu điện (9 thẻ)
    ("v26", "주소를 쓰다", "viết địa chỉ", "Thao tác tại bưu điện"),
    ("v27", "포장하다", "đóng gói", "Thao tác tại bưu điện"),
    ("v28", "저울에 올리다", "đặt lên bàn cân", "Thao tác tại bưu điện"),
    ("v29", "무게를 재다", "cân trọng lượng", "Thao tác tại bưu điện"),
    ("v30", "킬로그램(kg)", "ki-lô-gam", "Thao tác tại bưu điện"),
    ("v31", "요금을 내다", "thanh toán cước phí", "Thao tác tại bưu điện"),
    ("v32", "부치다", "gửi (thư, bưu phẩm)", "Thao tác tại bưu điện"),
    ("v33", "배송하다", "giao hàng, vận chuyển", "Thao tác tại bưu điện"),
    ("v34", "받다", "nhận (thư, bưu phẩm)", "Thao tác tại bưu điện"),
    # Từ vựng EPS bổ sung (12 thẻ)
    ("v35", "수령 확인", "xác nhận đã nhận hàng", "Từ vựng EPS bổ sung"),
    ("v36", "서명하다", "ký tên", "Từ vựng EPS bổ sung"),
    ("v37", "실시간", "thời gian thực", "Từ vựng EPS bổ sung"),
    ("v38", "배송 조회", "tra cứu hành trình giao hàng", "Từ vựng EPS bổ sung"),
    ("v39", "현금", "tiền mặt", "Từ vựng EPS bổ sung"),
    ("v40", "인화성 물질", "chất dễ cháy", "Từ vựng EPS bổ sung"),
    ("v41", "폭발물", "chất nổ", "Từ vựng EPS bổ sung"),
    ("v42", "고가의 물품", "hàng hóa giá trị cao", "Từ vựng EPS bổ sung"),
    ("v43", "계좌를 개설하다", "mở tài khoản ngân hàng", "Từ vựng EPS bổ sung"),
    ("v44", "보험에 가입하다", "tham gia bảo hiểm", "Từ vựng EPS bổ sung"),
    ("v45", "적금에 가입하다", "mở sổ tiết kiệm gửi góp", "Từ vựng EPS bổ sung"),
    ("v46", "공과금을 납부하다", "đóng hóa đơn công ích", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-는데/(으)ㄴ데' & '-지요?'
GRAMMAR_ITEMS = [
    ("g01", "Hôm nay tôi bận nên ngày mai gặp nhau nhé? (바쁘다)", "오늘은 바쁜데 내일 만날까요?", "바쁘다 là tính từ không có 받침 -> + ㄴ데"),
    ("g02", "Bây giờ tôi đang chuẩn bị bữa tối, ăn cùng nhé? (준비하다)", "지금 저녁을 준비하는데 같이 먹을래요?", "준비하다 là động từ -> + 는데"),
    ("g03", "Tôi muốn gửi chuyển phát nhanh thì phải làm sao? (보내고 싶다)", "택배를 보내고 싶은데 어떻게 해야 돼요?", "-고 싶다 kết hợp dạng tính từ có 받침 -> + 은데"),
    ("g04", "Tôi tan làm thì trời mưa. (퇴근하다)", "퇴근하는데 비가 왔어요.", "퇴근하다 là động từ -> + 는데"),
    ("g05", "Tôi đau bụng, có thuốc không? (아프다)", "배가 아픈데 약이 있어요?", "아프다 là tính từ không có 받침 -> + ㄴ데"),
    ("g06", "Hôm nay nóng nên ngày mai gặp nhé? (덥다)", "오늘은 더운데 내일 만날까요?", "덥다 là tính từ bất quy tắc ㅂ -> 더운데"),
    ("g07", "Tôi không biết địa chỉ thì phải làm sao? (모르다)", "주소를 모르는데 어떻게 해요?", "모르다 là động từ -> + 는데"),
    ("g08", "Hàng hóa nhiều quá nên không thể gửi hết. (많다)", "물건이 많은데 다 못 보내요.", "많다 là tính từ có 받침 -> + 은데"),
    ("g09", "Thứ hai mà không đi làm à? (월요일)", "월요일인데 회사에 안 가요?", "Danh từ + 인데"),
    ("g10", "Bạn thích đồ ăn cay phải không? (좋아하다)", "매운 음식을 좋아하지요?", "Gắn -지요? trực tiếp sau gốc động từ"),
    ("g11", "Mùa đông Hàn Quốc lạnh đúng không? (춥다)", "한국은 겨울에 춥지요?", "Gắn -지요? trực tiếp sau gốc tính từ"),
    ("g12", "Tháng sau bạn về quê phải không? (가다)", "다음 달에 고향에 가지요?", "Gắn -지요? hỏi xác nhận thông tin"),
    ("g13", "Trên phong bì cũng phải viết số điện thoại phải không? (써야 하다)", "봉투에 전화번호도 써야 하지요?", "Gắn -지요? sau gốc 하다"),
    ("g14", "Gửi bưu kiện bằng đường biển thì rẻ đúng không? (싸다)", "소포를 배로 보내면 싸지요?", "Gắn -지요? sau tính từ 싸다"),
    ("g15", "Gửi bằng thư bảo đảm thì ngày mai đến nơi nhỉ? (도착하다)", "등기 우편으로 보내면 내일 도착하죠?", "-죠? là dạng rút gọn trong văn nói của -지요?"),
]

# Tab 4: 14 câu bẫy chia đuôi '-는데 / -(으)ㄴ데' (-는데 vs -은데 vs -ㄴ데)
PARTICLE_ITEMS = [
    ("1", "퇴근하( ? ) 비가 왔어요. [퇴근하다]", "-는데", "퇴근하다 là động từ nên luôn đi với -는데 -> 퇴근하는데."),
    ("2", "배가 아프( ? ) 약이 있어요? [아프다]", "-ㄴ데", "아프다 là tính từ không có 받침 -> 아픈데."),
    ("3", "주소를 모르( ? ) 어떻게 해요? [모르다]", "-는데", "모르다 là động từ nên luôn đi với -는데 -> 모르는데."),
    ("4", "사람이 많( ? ) 좀 기다리세요. [많다]", "-은데", "많다 là tính từ có 받침 -> 많은데."),
    ("5", "시간이 있( ? ) 같이 갈래요? [있다]", "-는데", "있다 / 없다 luôn đi với -는데 -> 있는데."),
    ("6", "오늘은 바쁘( ? ) 내일 만날까요? [바쁘다]", "-ㄴ데", "바쁘다 là tính từ không có 받침 -> 바쁜데."),
    ("7", "상자가 크( ? ) 잘 포장하세요. [크다]", "-ㄴ데", "크다 là tính từ không có 받침 -> 큰데."),
    ("8", "밥을 먹( ? ) 전화가 왔어요. [먹다]", "-는데", "먹다 là động từ nên luôn đi với -는데 -> 먹는데."),
    ("9", "설명이 길( ? ) 잘 들어 보세요. [길다]", "-ㄴ데", "길다 là tính từ có 받침 ㄹ: bỏ ㄹ + ㄴ데 -> 긴데."),
    ("10", "우체국에 가( ? ) 소포를 부칠 거예요. [가다]", "-는데", "가다 là động từ nên luôn đi với -는데 -> 가는데."),
    ("11", "소포가 작( ? ) 요금이 싸요. [작다]", "-은데", "작다 là tính từ có 받침 -> 작은데."),
    ("12", "돈이 없( ? ) 못 샀어요. [없다]", "-는데", "있다 / 없다 luôn đi với -는데 -> 없는데."),
    ("13", "기분이 좋( ? ) 노래를 불러요. [좋다]", "-은데", "좋다 là tính từ có 받침 -> 좋은데."),
    ("14", "저녁을 준비하( ? ) 같이 먹을래요? [준비하다]", "-는데", "준비하다 là động từ nên luôn đi với -는데 -> 준비하는데."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK (phân bổ đều ①/②/③/④)
READING_ITEMS = [
    ("1", "② 주소를 모르는데 어떻게 해요?", "② đúng vì 모르다 là động từ cộng -는데 -> 모르는데. ① sai (아프다 -> 아픈데), ③ sai (가다 -> 가는데), ④ sai (덥다 bất quy tắc ㅂ -> 더운데)."),
    ("2", "① 항공", "Vì gửi bằng máy bay (비행기로 보내기 때문에) nên đáp án đúng là ① 항공 (항공 우편 = đường hàng không)."),
    ("3", "③ 받을 겁니다", "Hôm qua tôi đã gửi quà qua bưu kiện thường, nên 3 ngày sau bạn tôi sẽ nhận được: ③ 받을 겁니다."),
    ("4", "④ 포장해야 합니다", "Trước khi gửi hàng phải đóng gói hộp cẩn thận để đồ bên trong không bị vỡ: ④ 포장해야 합니다."),
    ("5", "② 등기는 국내 우편물을 안전하게 보낼 수 있는 방법입니다.", "② đúng theo câu cuối đoạn văn: trong nước gửi bằng 등기 (bảo đảm) sẽ an toàn và có dịch vụ xác nhận người nhận. ① sai (등기 có cung cấp 수령 확인), ③ sai (EMS không gửi được 음식, 약, 현금), ④ sai (EMS có thể tra cứu online theo thời gian thực)."),
    ("6", "③ 도착하지요", "③ đúng: 도착하다 + -지요? -> 도착하지요 (giao nhanh ngày hôm sau thì mai sẽ đến đúng không / nhé)."),
    ("7", "① 오늘은 바쁜데 내일 만날까요?", "① đúng vì 바쁘다 là tính từ không có 받침 -> 바쁜데. ② sai (바쁘다 là tính từ nên không dùng -는데), ③ sai (덥다 bất quy tắc ㅂ -> 더운데), ④ sai (가다 là động từ -> 가는데)."),
    ("8", "④ 음식", "Theo quy định EMS, thư (편지), quần áo (옷), sách (책) gửi được; còn thức ăn (음식), tiền mặt, chất dễ cháy không được gửi -> ④ 음식."),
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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 1 (BẢN MỚI) - BÀI 23: 우체국", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 23", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE BƯU ĐIỆN & GỬI HÀNG (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 66, 112])

    # Phần 2
    section_title(f"PHẦN 2: TỪ VỰNG BƯU PHẨM, THAO TÁC & EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 48, 72, 58])

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-는데/(으)ㄴ데' & '-지요?' ({len(GRAMMAR_ITEMS)} THẺ)")
    rows_p3 = [
        (str(i), prompt, kr_back, note)
        for i, (_code, prompt, kr_back, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn", "Giải thích"], rows_p3, [12, 60, 62, 56])

    # Phần 4
    section_title(f"PHẦN 4: BẪY CHIA ĐUÔI '-는데 / -(으)ㄴ데' ({len(PARTICLE_ITEMS)} CÂU)")
    rows_p4 = [(num, sent, ans, exp) for num, sent, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 72, 22, 84])

    # Phần 5
    section_title(f"PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK ({len(READING_ITEMS)} CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p5, [12, 68, 110])

    out_pdf = PDF_DIR / "Dap_an_Bai_23_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
