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

# Tab 1: 12 câu luyện nghe Ngân hàng & Giao dịch ATM
LISTENING_ITEMS = [
    ("q01", "입금", "nạp / gửi tiền vào", "입금 nghĩa là nạp/gửi tiền vào (đồng nghĩa với 돈을 넣다), trái nghĩa với 출금 (rút tiền ra)."),
    ("q02", "출금", "rút tiền ra", "출금 nghĩa là rút tiền ra (đồng nghĩa với 돈을 찾다)."),
    ("q03", "송금", "chuyển tiền đi", "송금 nghĩa là chuyển tiền đi (đồng nghĩa với 돈을 보내다)."),
    ("q04", "계좌 이체", "chuyển khoản nội địa", "계좌 이체 là chuyển khoản giữa các tài khoản ngân hàng."),
    ("q05", "잔액 조회", "kiểm tra số dư", "잔액 조회 là kiểm tra số dư còn lại trong tài khoản."),
    ("q06", "통장 정리", "cập nhật sổ ngân hàng", "통장 정리 là cập nhật lịch sử giao dịch vào sổ ngân hàng."),
    ("q07", "환율이 오르다", "tỷ giá tăng lên", "환율이 오르다 nghĩa là tỷ giá tăng lên, trái nghĩa với 환율이 내리다 (tỷ giá giảm xuống)."),
    ("q08", "환율이 내리다", "tỷ giá giảm xuống", "환율이 내리다 nghĩa là tỷ giá giảm xuống."),
    ("q09", "예금주", "chủ tài khoản", "예금주 nghĩa là tên chủ tài khoản ghi trên sổ ngân hàng."),
    ("q10", "계좌 번호", "số tài khoản", "계좌 번호 nghĩa là số tài khoản ngân hàng."),
    ("q11", "도장", "con dấu", "도장 là con dấu cá nhân, khác với 서명 (chữ ký tay)."),
    ("q12", "서명", "chữ ký tay", "서명 là chữ ký tay dùng khi làm thủ tục ngân hàng."),
]

# Tab 2: 52 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; không phiên âm [...])
VOCAB_ITEMS = [
    # Tài khoản & Quầy giao dịch (22 thẻ)
    ("v01", "은행", "ngân hàng", "Tài khoản & Quầy giao dịch"),
    ("v02", "창구", "quầy giao dịch", "Tài khoản & Quầy giao dịch"),
    ("v03", "번호표를 뽑다", "rút phiếu số thứ tự", "Tài khoản & Quầy giao dịch"),
    ("v04", "신청서", "đơn đăng ký", "Tài khoản & Quầy giao dịch"),
    ("v05", "작성하다", "điền vào", "Tài khoản & Quầy giao dịch"),
    ("v06", "체크 카드", "thẻ ghi nợ / thẻ thanh toán", "Tài khoản & Quầy giao dịch"),
    ("v07", "거주지", "nơi cư trú", "Tài khoản & Quầy giao dịch"),
    ("v08", "증명", "chứng minh", "Tài khoản & Quầy giao dịch"),
    ("v09", "모바일 뱅킹", "ngân hàng di động", "Tài khoản & Quầy giao dịch"),
    ("v10", "서류", "giấy tờ", "Tài khoản & Quầy giao dịch"),
    ("v11", "신청하다", "đăng ký", "Tài khoản & Quầy giao dịch"),
    ("v12", "준비하다", "chuẩn bị", "Tài khoản & Quầy giao dịch"),
    ("v13", "이용하다", "sử dụng", "Tài khoản & Quầy giao dịch"),
    ("v14", "통장", "sổ ngân hàng", "Tài khoản & Quầy giao dịch"),
    ("v15", "예금주", "chủ tài khoản", "Tài khoản & Quầy giao dịch"),
    ("v16", "계좌 번호", "số tài khoản", "Tài khoản & Quầy giao dịch"),
    ("v17", "도장", "con dấu", "Tài khoản & Quầy giao dịch"),
    ("v18", "서명", "chữ ký", "Tài khoản & Quầy giao dịch"),
    ("v19", "거래 날짜", "ngày giao dịch", "Tài khoản & Quầy giao dịch"),
    ("v20", "찾으신 금액", "số tiền đã rút", "Tài khoản & Quầy giao dịch"),
    ("v21", "맡기신 금액", "số tiền đã gửi vào", "Tài khoản & Quầy giao dịch"),
    ("v22", "남은 금액", "số tiền còn lại / số dư", "Tài khoản & Quầy giao dịch"),
    # ATM & Nghiệp vụ ngân hàng (18 thẻ)
    ("v23", "현금 인출기", "máy rút tiền tự động (ATM)", "ATM & Nghiệp vụ ngân hàng"),
    ("v24", "버튼을 누르다", "bấm nút", "ATM & Nghiệp vụ ngân hàng"),
    ("v25", "입금", "nạp / gửi tiền vào", "ATM & Nghiệp vụ ngân hàng"),
    ("v26", "돈을 넣다", "bỏ / nạp tiền vào", "ATM & Nghiệp vụ ngân hàng"),
    ("v27", "출금", "rút tiền ra", "ATM & Nghiệp vụ ngân hàng"),
    ("v28", "돈을 찾다", "rút tiền ra (cụm động từ)", "ATM & Nghiệp vụ ngân hàng"),
    ("v29", "계좌 이체", "chuyển khoản nội địa", "ATM & Nghiệp vụ ngân hàng"),
    ("v30", "잔액 조회", "kiểm tra số dư", "ATM & Nghiệp vụ ngân hàng"),
    ("v31", "송금", "chuyển tiền", "ATM & Nghiệp vụ ngân hàng"),
    ("v32", "돈을 보내다", "gửi tiền (cụm động từ)", "ATM & Nghiệp vụ ngân hàng"),
    ("v33", "통장 정리", "cập nhật sổ ngân hàng", "ATM & Nghiệp vụ ngân hàng"),
    ("v34", "환전하다", "đổi ngoại tệ", "ATM & Nghiệp vụ ngân hàng"),
    ("v35", "달러", "đô la", "ATM & Nghiệp vụ ngân hàng"),
    ("v36", "환율이 오르다", "tỷ giá tăng", "ATM & Nghiệp vụ ngân hàng"),
    ("v37", "환율이 내리다", "tỷ giá giảm", "ATM & Nghiệp vụ ngân hàng"),
    ("v38", "거래 내역", "lịch sử giao dịch", "ATM & Nghiệp vụ ngân hàng"),
    ("v39", "외국인 등록증", "thẻ đăng ký người nước ngoài", "ATM & Nghiệp vụ ngân hàng"),
    ("v40", "예금하다", "gửi tiết kiệm / gửi tiền", "ATM & Nghiệp vụ ngân hàng"),
    # Từ vựng EPS bổ sung (12 thẻ)
    ("v41", "임금", "tiền lương", "Từ vựng EPS bổ sung"),
    ("v42", "외환 거래", "giao dịch ngoại hối", "Từ vựng EPS bổ sung"),
    ("v43", "금융 서비스", "dịch vụ tài chính", "Từ vựng EPS bổ sung"),
    ("v44", "임대 계약서", "hợp đồng thuê nhà", "Từ vựng EPS bổ sung"),
    ("v45", "공과금 청구서", "hóa đơn tiền điện, nước, ga", "Từ vựng EPS bổ sung"),
    ("v46", "영업점", "phòng giao dịch / chi nhánh", "Từ vựng EPS bổ sung"),
    ("v47", "고객센터", "trung tâm chăm sóc khách hàng", "Từ vựng EPS bổ sung"),
    ("v48", "인터넷전문은행", "ngân hàng thuần trực tuyến", "Từ vựng EPS bổ sung"),
    ("v49", "영업하다", "mở cửa hoạt động / kinh doanh", "Từ vựng EPS bổ sung"),
    ("v50", "수수료", "phí giao dịch", "Từ vựng EPS bổ sung"),
    ("v51", "비밀번호를 누르다", "bấm mật khẩu (PIN)", "Từ vựng EPS bổ sung"),
    ("v52", "명세표", "hóa đơn / biên lai giao dịch ATM", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-(으)려고' & '-(으)면 되다'
GRAMMAR_ITEMS = [
    ("g01", "Tôi đến để làm sổ ngân hàng và thẻ thanh toán. (만들다)", "통장하고 체크 카드를 만들려고 왔어요.", "만들다 có 받침 ㄹ -> giữ nguyên ㄹ + 려고"),
    ("g02", "Tôi mua quần áo để mặc vào kỳ nghỉ. (입다)", "휴가 때 입으려고 옷을 샀어요.", "입다 có 받침 ㅂ -> + 으려고"),
    ("g03", "Tôi mở cửa sổ để dọn dẹp phòng. (청소를 하다)", "방 청소를 하려고 창문을 열었어요.", "하다 không có 받침 -> + 려고"),
    ("g04", "Tôi định đi trung tâm thành phố để chơi với bạn. (놀다)", "친구와 놀려고 시내에 갈 거예요.", "놀다 có 받침 ㄹ -> giữ nguyên ㄹ + 려고"),
    ("g05", "Tôi chụp ảnh để làm thẻ căn cước. (만들다)", "신분증을 만들려고 사진을 찍었어요.", "만들다 giữ nguyên ㄹ + 려고"),
    ("g06", "Tôi tải ứng dụng đó để đăng ký ngân hàng di động. (신청하다)", "모바일 뱅킹을 신청하려고 그 앱을 다운로드했어요.", "신청하다 không có 받침 -> + 려고"),
    ("g07", "Tôi đến để đổi tiền xu sang tiền giấy. (바꾸다)", "동전을 지폐로 바꾸려고 왔어요.", "바꾸다 không có 받침 -> + 려고"),
    ("g08", "Tôi mượn sách để đọc ở nhà. (읽다)", "집에서 읽으려고 책을 빌렸어요.", "읽다 có 받침 ㄺ -> + 으려고"),
    ("g09", "Nếu canh nhạt thì cho muối vào là được. (넣다)", "국이 싱거우면 소금을 넣으면 돼요.", "넣다 có 받침 ㅎ -> + 으면 돼요"),
    ("g10", "Nếu muốn gặp Jaya thì đến văn phòng là được. (가다)", "자야 씨를 만나고 싶으면 사무실로 가면 돼요.", "가다 không có 받침 -> + 면 돼요"),
    ("g11", "Nếu không có thẻ thanh toán thì làm là được. (만들다)", "체크 카드가 없으면 만들면 돼요.", "만들다 giữ nguyên ㄹ + 면 돼요"),
    ("g12", "Nếu không có con dấu thì ký tên là được. (서명을 하다)", "도장이 없으면 서명을 하면 돼요.", "하다 không có 받침 -> + 면 돼요"),
    ("g13", "Nếu không có thẻ người nước ngoài thì xuất trình/cho xem hộ chiếu là được. (보여 주다)", "외국인 등록증이 없으면 여권을 보여 주면 돼요.", "주다 không có 받침 -> + 면 돼요"),
    ("g14", "Nếu muốn rút tiền thì dùng máy ATM là được. (이용하다)", "돈을 찾고 싶으면 현금 인출기를 이용하면 돼요.", "이용하다 không có 받침 -> + 면 돼요"),
    ("g15", "Ngày mai chỉ cần đến muộn nhất là 8 giờ 30 phút là được. (오다)", "내일은 8시 30분까지 오면 돼요.", "오다 không có 받침 -> + 면 돼요"),
]

# Tab 4: 14 câu bẫy chia đuôi mục đích '-(으)려고' (-으려고 vs -려고)
PARTICLE_ITEMS = [
    ("1", "통장을 만들( ? ) 은행에 왔어요. [만들다]", "-려고", "만들다 có 받침 ㄹ -> giữ nguyên ㄹ + 려고 -> 만들려고."),
    ("2", "책을 읽( ? ) 도서관에 갔어요. [읽다]", "-으려고", "읽다 có 받침 ㄺ -> + 으려고 -> 읽으려고."),
    ("3", "커피를 마시( ? ) 카페에 갔어요. [마시다]", "-려고", "마시다 không có 받침 -> + 려고 -> 마시려고."),
    ("4", "휴가 때 입( ? ) 옷을 샀어요. [입다]", "-으려고", "입다 có 받침 ㅂ -> + 으려고 -> 입으려고."),
    ("5", "친구와 놀( ? ) 시내에 갈 거예요. [놀다]", "-려고", "놀다 có 받침 ㄹ -> giữ nguyên ㄹ + 려고 -> 놀려고."),
    ("6", "돈을 찾( ? ) 현금 인출기에 갔어요. [찾다]", "-으려고", "찾다 có 받침 ㅈ -> + 으려고 -> 찾으려고."),
    ("7", "방 청소를 하( ? ) 창문을 열었어요. [하다]", "-려고", "하다 không có 받침 -> + 려고 -> 하려고."),
    ("8", "동전을 지폐로 바꾸( ? ) 왔어요. [바꾸다]", "-려고", "바꾸다 không có 받침 -> + 려고 -> 바꾸려고."),
    ("9", "점심을 먹( ? ) 식당에 갔어요. [먹다]", "-으려고", "먹다 có 받침 ㄱ -> + 으려고 -> 먹으려고."),
    ("10", "모바일 뱅킹을 신청하( ? ) 앱을 깔았어요. [신청하다]", "-려고", "신청하다 không có 받침 -> + 려고 -> 신청하려고."),
    ("11", "친구한테 선물로 주( ? ) 케이크를 샀어요. [주다]", "-려고", "주다 không có 받침 -> + 려고 -> 주려고."),
    ("12", "음악을 ( ? ) 이어폰을 샀어요. [듣다]", "-으려고", "듣다 bất quy tắc ㄷ (ㄷ -> ㄹ) -> + 으려고 -> 들으려고."),
    ("13", "한국에서 살( ? ) 한국어를 배워요. [살다]", "-려고", "살다 có 받침 ㄹ -> giữ nguyên ㄹ + 려고 -> 살려고."),
    ("14", "손을 씻( ? ) 화장실에 갔어요. [씻다]", "-으려고", "씻다 có 받침 ㅅ -> + 으려고 -> 씻으려고."),
]

# Tab 5: 8 câu đọc hiểu EPS-TOPIK
READING_ITEMS = [
    ("1", "② 통장", "Từ liên quan đến 은행 (ngân hàng) là ② 통장 (sổ ngân hàng). ① 소포 (bưu kiện), ③ 메뉴판 (thực đơn), ④ 처방전 (đơn thuốc)."),
    ("2", "④ 현금 인출기", "Khi rút tiền hoặc gửi tiền, cho thẻ vào và bấm nút là ④ 현금 인출기 (máy rút tiền tự động ATM)."),
    ("3", "③ 환전", "Đổi tiền nước mình sang tiền Hàn Quốc là ③ 환전 (đổi ngoại tệ). ① 송금 (chuyển tiền), ② 입금 (nạp tiền), ④ 예금 (gửi tiết kiệm)."),
    ("4", "① 예금주는 민민아웅입니다.", "① đúng vì trên sổ ghi rõ 예금주: 민민아웅 님. ② sai (trên sổ đóng con dấu đỏ 도장, không phải chữ ký 서명), ③ sai (ngày 20250926 có rút 50,000 won), ④ sai (067-1236-4185 là số tài khoản 계좌번호, không phải số điện thoại)."),
    ("5", "④ 스마트폰으로 은행 업무를 보는 직장인이 많습니다.", "④ đúng theo câu 2 đoạn văn (người đi làm thường dùng ATM hoặc smartphone để giao dịch ngân hàng). ① sai (인터넷전문은행 không có 영업점), ② sai (cuối tuần ngân hàng đóng cửa), ③ sai (lượng khách hàng sử dụng ngày càng tăng)."),
    ("6", "① 하면 돼요", "① đúng: 하다 không có 받침 cộng -면 돼요 -> 하면 돼요 (chỉ cần ký tên là được)."),
    ("7", "① 통장을 만들려고 은행에 갔어요.", "① đúng vì 만들다 có 받침 ㄹ nên giữ nguyên ㄹ + 려고 -> 만들려고. ② sai (không thêm 으 sau ㄹ), ③ sai (입다 -> 입으려고), ④ sai (읽다 -> 읽으려고)."),
    ("8", "① 통장 정리", "Muốn kiểm tra và cập nhật lịch sử giao dịch vào sổ ngân hàng thì bấm nút ① 통장 정리. ② 출금 (rút tiền), ③ 환전 (đổi tiền), ④ 송금 (chuyển tiền)."),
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
        self.cell(0, 8, "EPS-TOPIK QUYỂN 1 (BẢN MỚI) - BÀI 24: 은행", ln=True, align="C")
        self.set_draw_color(203, 213, 225)
        self.line(10, self.get_y() + 1, 200, self.get_y() + 1)
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("ArialVN", "", 8.5)
        self.set_text_color(100, 116, 139)
        self.cell(0, 8, f"Trang {self.page_no()}/{{nb}} — Tài liệu tổng hợp đáp án Bài 24", align="C")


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
    section_title("PHẦN 1: LUYỆN NGHE NGÂN HÀNG & GIAO DỊCH ATM (12 CÂU)")
    rows_p1 = [
        (str(i), f"{kr} ({vi})", exp)
        for i, (_code, kr, vi, exp) in enumerate(LISTENING_ITEMS, start=1)
    ]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p1, [12, 66, 112])

    # Phần 2
    section_title(f"PHẦN 2: TỪ VỰNG TÀI KHOẢN, ATM & EPS ({len(VOCAB_ITEMS)} THẺ)")
    rows_p2 = [
        (str(i), kr, vi, grp)
        for i, (_code, kr, vi, grp) in enumerate(VOCAB_ITEMS, start=1)
    ]
    add_table(["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"], rows_p2, [12, 48, 72, 58])

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-(으)려고' & '-(으)면 되다' ({len(GRAMMAR_ITEMS)} THẺ)")
    rows_p3 = [
        (str(i), prompt, kr_back, note)
        for i, (_code, prompt, kr_back, note) in enumerate(GRAMMAR_ITEMS, start=1)
    ]
    add_table(["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn", "Giải thích"], rows_p3, [12, 60, 62, 56])

    # Phần 4
    section_title(f"PHẦN 4: BẪY CHIA ĐUÔI MỤC ĐÍCH '-(으)려고' ({len(PARTICLE_ITEMS)} CÂU)")
    rows_p4 = [(num, sent, ans, exp) for num, sent, ans, exp in PARTICLE_ITEMS]
    add_table(["Câu", "Câu hỏi", "Đáp án", "Giải thích"], rows_p4, [12, 72, 22, 84])

    # Phần 5
    section_title(f"PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK ({len(READING_ITEMS)} CÂU)")
    rows_p5 = [(num, ans, exp) for num, ans, exp in READING_ITEMS]
    add_table(["Câu", "Đáp án đúng", "Giải thích"], rows_p5, [12, 68, 110])

    out_pdf = PDF_DIR / "Dap_an_Bai_24_EPS.pdf"
    pdf.output(str(out_pdf))
    print(f"Generated PDF: {out_pdf}")


if __name__ == "__main__":
    asyncio.run(generate_all_audio())
    generate_pdf()
