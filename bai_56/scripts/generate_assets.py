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

# Tab 1: 12 câu luyện nghe Thiết bị PCCC, Tai nạn & Sơ cứu
LISTENING_ITEMS = [
    ("q01", "소화기", "bình chữa cháy", "소화기 là bình chữa cháy cầm tay dùng để dập lửa ban đầu."),
    ("q02", "소방호스릴", "cuộn vòi chữa cháy", "소방호스릴 (소화전) là cuộn vòi / trụ nước chữa cháy nối với đường ống nước."),
    ("q03", "화재 경보기", "chuông báo cháy", "화재 경보기 là chuông báo cháy tự động hoặc nút nhấn báo cháy khi có hỏa hoạn."),
    ("q04", "방화문", "cửa chống cháy", "방화문 là cửa chống cháy được lắp đặt để ngăn lửa lan rộng."),
    ("q05", "삐다", "bị bong gân, trật khớp", "삐다 là bị bong gân, trật khớp (ví dụ: 발목을 삐다)."),
    ("q06", "베이다", "bị cắt, đứt tay", "베이다 là bị cắt / đứt tay do vật sắc nhọn (ví dụ: 손가락이 베이다)."),
    ("q07", "데다", "bị bỏng", "데다 là bị bỏng do lửa hoặc bề mặt nóng (ví dụ: 손을 데다)."),
    ("q08", "넘어지다", "bị trượt ngã, vấp ngã", "넘어지다 là bị trượt ngã, vấp ngã (ví dụ: 바닥이 미끄러워서 넘어지다)."),
    ("q09", "감전", "điện giật", "감전 là tai nạn điện giật, việc đầu tiên cần làm là ngắt điện (전원 차단)."),
    ("q10", "질식", "ngạt thở", "질식 là bị ngạt thở do thiếu oxy hoặc khí độc, cần dừng việc và sơ tán."),
    ("q11", "기계 재해", "tai nạn máy móc", "기계 재해 là tai nạn máy móc, cần dừng máy ngay lập tức (기계 정지)."),
    ("q12", "유해 물질 유출", "rò rỉ chất độc hại", "유해 물질 유출 là rò rỉ chất độc hại, cần khóa van (밸브 차단) và sơ tán."),
]

# Tab 2: 50 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; tuyệt đối không phiên âm ngoặc vuông)
VOCAB_ITEMS = [
    # Thiết bị PCCC & Tai nạn (26 thẻ)
    ("v01", "소화기", "bình chữa cháy", "Thiết bị PCCC & Tai nạn"),
    ("v02", "소방호스릴", "cuộn vòi chữa cháy", "Thiết bị PCCC & Tai nạn"),
    ("v03", "소화전", "trụ nước chữa cháy", "Thiết bị PCCC & Tai nạn"),
    ("v04", "소방 사다리", "thang chữa cháy", "Thiết bị PCCC & Tai nạn"),
    ("v05", "소방장비", "thiết bị chữa cháy", "Thiết bị PCCC & Tai nạn"),
    ("v06", "화재 경보기", "chuông báo cháy", "Thiết bị PCCC & Tai nạn"),
    ("v07", "화재 비상 전화", "điện thoại báo cháy", "Thiết bị PCCC & Tai nạn"),
    ("v08", "방화문", "cửa chống cháy", "Thiết bị PCCC & Tai nạn"),
    ("v09", "삐다", "bị bong gân, trật khớp", "Thiết bị PCCC & Tai nạn"),
    ("v10", "베이다", "bị cắt, đứt tay", "Thiết bị PCCC & Tai nạn"),
    ("v11", "데다", "bị bỏng", "Thiết bị PCCC & Tai nạn"),
    ("v12", "넘어지다", "bị ngã", "Thiết bị PCCC & Tai nạn"),
    ("v13", "감전", "điện giật", "Thiết bị PCCC & Tai nạn"),
    ("v14", "전원 차단", "ngắt nguồn điện", "Thiết bị PCCC & Tai nạn"),
    ("v15", "질식", "ngạt thở", "Thiết bị PCCC & Tai nạn"),
    ("v16", "작업 중지", "dừng công việc", "Thiết bị PCCC & Tai nạn"),
    ("v17", "대피", "sơ tán", "Thiết bị PCCC & Tai nạn"),
    ("v18", "기계 재해", "tai nạn máy móc", "Thiết bị PCCC & Tai nạn"),
    ("v19", "기계 정지", "dừng máy", "Thiết bị PCCC & Tai nạn"),
    ("v20", "유해 물질 유출", "rò rỉ chất độc hại", "Thiết bị PCCC & Tai nạn"),
    ("v21", "밸브 차단", "khóa van", "Thiết bị PCCC & Tai nạn"),
    ("v22", "화재", "hỏa hoạn, cháy", "Thiết bị PCCC & Tai nạn"),
    ("v23", "무너짐", "sập đổ", "Thiết bị PCCC & Tai nạn"),
    ("v24", "인화성 물질 유출", "rò rỉ chất dễ cháy", "Thiết bị PCCC & Tai nạn"),
    ("v25", "점화원 제거", "loại bỏ nguồn lửa", "Thiết bị PCCC & Tai nạn"),
    ("v26", "화기 사용 금지", "cấm dùng lửa", "Thiết bị PCCC & Tai nạn"),
    # Quy trình ứng phó khẩn cấp (12 thẻ)
    ("v27", "사고 발생", "xảy ra tai nạn", "Quy trình ứng phó khẩn cấp"),
    ("v28", "긴급 대피", "sơ tán khẩn cấp", "Quy trình ứng phó khẩn cấp"),
    ("v29", "응급조치", "xử lý khẩn cấp", "Quy trình ứng phó khẩn cấp"),
    ("v30", "외치다", "hét lên", "Quy trình ứng phó khẩn cấp"),
    ("v31", "화재 경보기 누르기", "nhấn chuông báo cháy", "Quy trình ứng phó khẩn cấp"),
    ("v32", "소화기로 진화하기", "dập lửa bằng bình chữa cháy", "Quy trình ứng phó khẩn cấp"),
    ("v33", "상태 파악하기", "nắm bắt tình trạng", "Quy trình ứng phó khẩn cấp"),
    ("v34", "도움 요청하기", "yêu cầu giúp đỡ", "Quy trình ứng phó khẩn cấp"),
    ("v35", "응급 처치하기", "thực hiện sơ cứu", "Quy trình ứng phó khẩn cấp"),
    ("v36", "소방서", "sở cứu hỏa (119)", "Quy trình ứng phó khẩn cấp"),
    ("v37", "경찰서", "đồn cảnh sát (112)", "Quy trình ứng phó khẩn cấp"),
    ("v38", "원인 조사", "điều tra nguyên nhân", "Quy trình ứng phó khẩn cấp"),
    # Sơ cứu & EPS bổ sung (12 thẻ)
    ("v39", "응급처치", "sơ cứu (y tế tạm thời)", "Sơ cứu & EPS bổ sung"),
    ("v40", "자동 심장 박동기", "máy khử rung tim tự động", "Sơ cứu & EPS bổ sung"),
    ("v41", "들것", "cáng cứu thương", "Sơ cứu & EPS bổ sung"),
    ("v42", "구급 가방", "túi sơ cứu", "Sơ cứu & EPS bổ sung"),
    ("v43", "산소 호흡기", "bình thở oxy", "Sơ cứu & EPS bổ sung"),
    ("v44", "비상 탈출용 호흡기", "mặt nạ thở thoát hiểm", "Sơ cứu & EPS bổ sung"),
    ("v45", "구명 부이", "phao tròn cứu sinh", "Sơ cứu & EPS bổ sung"),
    ("v46", "현장 보존", "bảo toàn hiện trường", "Sơ cứu & EPS bổ sung"),
    ("v47", "신고하다", "trình báo, gọi báo", "Sơ cứu & EPS bổ sung"),
    ("v48", "초기 진화", "dập lửa ban đầu", "Sơ cứu & EPS bổ sung"),
    ("v49", "관리감독자", "người giám sát quản lý", "Sơ cứu & EPS bổ sung"),
    ("v50", "누출되다", "bị rò rỉ", "Sơ cứu & EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-(으)ㄹ 뻔하다' & '-자마자'
GRAMMAR_ITEMS = [
    ("g01", "Vì kẹt xe nên tôi suýt nữa thì trễ. (늦다)", "길이 막혀서 늦을 뻔했어요.", "Có 받침 -> -을 뻔했어요"),
    ("g02", "Vì sàn trơn nên tôi suýt nữa thì ngã. (넘어지다)", "바닥이 미끄러워서 넘어질 뻔했어요.", "Không 받침 -> -ㄹ 뻔했어요"),
    ("g03", "Nếu không đeo kính bảo hộ thì suýt bị thương nặng. (다치다)", "보안경을 쓰지 않았으면 크게 다칠 뻔했어요.", "Không 받침 -> -ㄹ 뻔했어요"),
    ("g04", "Tôi suýt nữa thì bị đứt ngón tay. (베이다)", "손가락이 베일 뻔했어요.", "Không 받침 -> -ㄹ 뻔했어요"),
    ("g05", "Tôi suýt nữa thì bị bỏng tay. (데다)", "손을 델 뻔했어요.", "Không 받침 -> -ㄹ 뻔했어요"),
    ("g06", "Tôi suýt nữa thì bị bong gân mắt cá chân. (삐다)", "발목을 삘 뻔했어요.", "Không 받침 -> -ㄹ 뻔했어요"),
    ("g07", "Bạn cùng làm suýt chút nữa gây cháy khi đang hàn. (불을 내다)", "동료가 용접하다가 불을 낼 뻔했어요.", "Không 받침 -> -ㄹ 뻔했어요"),
    ("g08", "Gas suýt chút nữa thì bị rò rỉ. (누출되다)", "가스가 누출될 뻔했어요.", "Không 받침 -> -ㄹ 뻔했어요"),
    ("g09", "Tôi sẽ gọi điện ngay khi đến công ty. (도착하다)", "회사에 도착하자마자 전화할게요.", "Ngay sau khi -> -자마자"),
    ("g10", "Ngay khi cháy tôi đã gọi báo 119. (나다)", "불이 나자마자 119에 신고했어요.", "Ngay sau khi -> -자마자"),
    ("g11", "Ngay khi tai nạn xảy ra đã dừng công việc. (발생하다)", "사고가 발생하자마자 작업을 중지했어요.", "Ngay sau khi -> -자마자"),
    ("g12", "Vừa về đến nhà thì có điện thoại từ công ty gọi tới. (도착하다)", "집에 도착하자마자 회사에서 전화가 왔어요.", "Ngẫu nhiên -> chỉ dùng -자마자"),
    ("g13", "Ngay khi làm đổ nước vào phích cắm tôi đã ngắt nguồn điện. (쏟다)", "플러그에 물을 쏟자마자 전원을 차단했어요.", "Ngay sau khi -> -자마자"),
    ("g14", "Ngay khi găng tay bị kẹt vào máy tôi đã dừng máy. (끼이다)", "기계에 장갑이 끼이자마자 기계를 정지했어요.", "Ngay sau khi -> -자마자"),
    ("g15", "Ngay khi nhận lương tôi đã gửi tiền cho bố mẹ. (받다)", "월급을 받자마자 부모님께 송금했어요.", "Ngay sau khi -> -자마자"),
]

# Tab 4: 14 câu bẫy '-(으)ㄹ 뻔하다' vs '-자마자'
PARTICLE_ITEMS = [
    ("1", "바닥이 미끄러워서 넘어지( ? ).", "-(으)ㄹ 뻔하다", "Sàn trơn nên suýt ngã (thực tế chưa ngã) -> 넘어질 뻔했어요."),
    ("2", "불이 나( ? ) 119에 신고했어요.", "-자마자", "Vừa cháy liền gọi báo 119 ngay -> 나자마자."),
    ("3", "길이 막혀서 늦( ? ).", "-(으)ㄹ 뻔하다", "Kẹt xe nên suýt trễ (thực tế chưa trễ) -> 늦을 뻔했어요."),
    ("4", "사고가 발생하( ? ) 작업을 중지했어요.", "-자마자", "Ngay khi tai nạn xảy ra đã dừng việc ngay lập tức -> 발생하자마자."),
    ("5", "보안경을 안 썼으면 크게 다치( ? ).", "-(으)ㄹ 뻔하다", "Nếu không đeo kính bảo hộ thì suýt bị thương nặng (thực tế chưa bị) -> 다칠 뻔했어요."),
    ("6", "집에 도착하( ? ) 회사에서 전화가 왔어요.", "-자마자", "Vừa về đến nhà thì tình cờ có điện thoại từ công ty gọi tới -> 도착하자마자."),
    ("7", "가스 배관이 깨져서 가스가 누출되( ? ).", "-(으)ㄹ 뻔하다", "Ống gas vỡ nên gas suýt rò rỉ (phát hiện sớm) -> 누출될 뻔했어요."),
    ("8", "플러그에 물을 쏟( ? ) 전원을 차단했어요.", "-자마자", "Ngay khi làm đổ nước vào phích cắm đã ngắt điện ngay -> 쏟자마자."),
    ("9", "칼로 채소를 썰다가 손가락이 베이( ? ).", "-(으)ㄹ 뻔하다", "Thái rau suýt bị đứt ngón tay (thực tế chưa đứt) -> 베일 뻔했어요."),
    ("10", "월급을 받( ? ) 부모님께 송금했어요.", "-자마자", "Vừa nhận lương xong gửi tiền cho bố mẹ ngay -> 받자마자."),
    ("11", "철근에 걸려서 넘어지( ? ).", "-(으)ㄹ 뻔하다", "Vấp vào thanh sắt nên suýt ngã -> 넘어질 뻔했어요."),
    ("12", "기계에 장갑이 끼이( ? ) 기계를 정지했어요.", "-자마자", "Ngay khi găng tay bị kẹt vào máy đã dừng máy ngay -> 끼이자마자."),
    ("13", "용접하다가 불꽃이 튀어서 불을 내( ? ).", "-(으)ㄹ 뻔하다", "Tia lửa hàn bắn ra suýt gây cháy (chưa cháy lớn) -> 낼 뻔했어요."),
    ("14", "유해 물질이 유출되( ? ) 밖으로 대피했어요.", "-자마자", "Ngay khi chất độc hại bị rò rỉ đã sơ tán ra ngoài -> 유출되자마자."),
]

# Tab 5: 8 câu Thi thử Đọc hiểu EPS-TOPIK (khớp 100% với data.js)
READING_ITEMS = [
    ("1", "① 산소 호흡기입니다.", "Hình vẽ bình thở oxy dùng khi sơ cứu hoặc thoát hiểm -> ① 산소 호흡기입니다. (② túi sơ cứu, ③ cáng cứu thương, ④ máy khử rung tim tự động)."),
    ("2", "① 소방장비입니다.", "Hình vẽ thiết bị chữa cháy (bình chữa cháy, cuộn vòi, trụ nước) -> ① 소방장비입니다. (② cửa chống cháy, ③ chuông báo cháy, ④ điện thoại báo cháy)."),
    ("3", "① 신고", "119에 신고하다 = gọi trình báo cứu hỏa 119 -> ① 신고."),
    ("4", "④ 2층 회의실에서 화재 예방 교육을 합니다.", "④ đúng: buổi đào tạo tổ chức tại phòng họp tầng 2 (회의실, 2층 사무실 옆). (① Thứ Hai không phải cuối tuần; ② bắt đầu lúc 10 giờ; ③ nhân viên mới bắt buộc phải tham dự)."),
    ("5", "① 소화기", "Dụng cụ dập lửa có nạp hóa chất bên trong là bình chữa cháy -> ① 소화기."),
    ("6", "① 바닥이 미끄러워서 넘어질 뻔했어요.", "① đúng: -(으)ㄹ 뻔하다 luôn chia thì quá khứ (넘어질 뻔했어요). ② sai (dùng hiện tại); ③ sự việc ngẫu nhiên không dùng -는 대로 mà dùng -자마자; ④ sai cấu trúc (phải là 불이 나자마자)."),
    ("7", "① 현장 보존", "Để điều tra nguyên nhân tai nạn (사고 원인을 조사하다), không được dọn dẹp mà phải bảo toàn hiện trường -> ① 현장 보존."),
    ("8", "① 나자마자", "Ngay khi lửa cháy thì hét lớn '불이야!' và nhấn chuông báo cháy -> ① 나자마자."),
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
        "-af", "adelay=200|200,apad=pad_dur=0.25",
        "-c:a", "libmp3lame",
        "-b:a", "96k",
        str(output_path),
    ]
    subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)


async def synth_one(file_id: str, raw_text: str, voice: str) -> None:
    text = clean_tts_text(raw_text)
    raw_path = AUDIO_DIR / f"_{file_id}_raw.mp3"
    final_path = AUDIO_DIR / f"{file_id}.mp3"

    communicate = edge_tts.Communicate(text, voice, rate=RATE)
    await communicate.save(str(raw_path))
    pad_audio_with_ffmpeg(raw_path, final_path)
    if raw_path.exists():
        raw_path.unlink()
    print(f"[MP3] {final_path.name} ({voice}): {text}")


async def generate_all_audio() -> None:
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    jobs = []
    for idx, (fid, kr, _, _) in enumerate(LISTENING_ITEMS, start=1):
        jobs.append((fid, kr, VOICE_FEMALE if idx % 2 == 1 else VOICE_MALE))
    for idx, (fid, kr, _, _) in enumerate(VOCAB_ITEMS, start=1):
        jobs.append((fid, kr, VOICE_FEMALE if idx % 2 == 1 else VOICE_MALE))
    for idx, (fid, _, kr, _) in enumerate(GRAMMAR_ITEMS, start=1):
        jobs.append((fid, kr, VOICE_FEMALE if idx % 2 == 1 else VOICE_MALE))

    sem = asyncio.Semaphore(5)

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
            safe_text("EPS-TOPIK QUYỂN 2 — BÀI 56: 산업 재해 및 응급 처치 (TAI NẠN LAO ĐỘNG & SƠ CỨU)"),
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
         .replace("℃", "°C")
    )


def generate_pdf() -> None:
    PDF_DIR.mkdir(parents=True, exist_ok=True)
    pdf_path = PDF_DIR / "Dap_an_Bai_56_EPS.pdf"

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
    pdf.set_font("ArialVN", "B", 15)
    pdf.set_text_color(15, 23, 42)
    pdf.cell(0, 10, safe_text("PHIẾU TỔNG HỢP ĐÁP ÁN BÀI 56: 산업 재해 및 응급 처치"), align="C", new_x="LMARGIN", new_y="NEXT")
    pdf.set_font("ArialVN", "", 10)
    pdf.set_text_color(71, 85, 105)
    pdf.cell(0, 6, safe_text("Đầy đủ 5 phần: Nghe - Từ vựng (50 thẻ) - Phản xạ - Bẫy -(으)ㄹ 뻔하다 / -자마자 - Đọc hiểu CBT"), align="C", new_x="LMARGIN", new_y="NEXT")
    pdf.ln(5)

    def section_title(title: str):
        pdf.set_fill_color(239, 246, 255)
        pdf.set_text_color(30, 58, 138)
        pdf.set_font("ArialVN", "B", 11)
        pdf.cell(0, 8, f"  {safe_text(title)}", fill=True, new_x="LMARGIN", new_y="NEXT")
        pdf.ln(2)

    def draw_table(headers, col_widths, rows, font_size=8.6):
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
    section_title("PHẦN 1: LUYỆN NGHE THIẾT BỊ PCCC, TAI NẠN & SƠ CỨU (12 CÂU)")
    draw_table(
        ["Câu", "Đáp án đúng", "Giải thích"],
        [14, 62, 114],
        [(i + 1, f"{kr} ({vi})", exp) for i, (_, kr, vi, exp) in enumerate(LISTENING_ITEMS)],
    )

    # Phần 2
    section_title(f"PHẦN 2: PCCC, ỨNG PHÓ KHẨN CẤP & SƠ CỨU ({len(VOCAB_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"],
        [12, 54, 68, 56],
        [(i + 1, kr, vi, grp) for i, (_, kr, vi, grp) in enumerate(VOCAB_ITEMS)],
        font_size=8.4,
    )

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-(으)ㄹ 뻔하다' & '-자마자' ({len(GRAMMAR_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn & Giải thích"],
        [12, 72, 106],
        [(i + 1, vi, f"{kr}\n({note})") for i, (_, vi, kr, note) in enumerate(GRAMMAR_ITEMS)],
        font_size=8.4,
    )

    # Phần 4
    section_title("PHẦN 4: BẪY '-(으)ㄹ 뻔하다' VS '-자마자' (14 CÂU)")
    draw_table(
        ["Câu", "Câu hỏi", "Đáp án", "Giải thích"],
        [12, 74, 28, 76],
        PARTICLE_ITEMS,
        font_size=8.1,
    )

    # Phần 5
    section_title("PHẦN 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 CÂU)")
    draw_table(
        ["Câu", "Đáp án đúng", "Giải thích"],
        [12, 68, 110],
        READING_ITEMS,
        font_size=8.4,
    )

    pdf.output(str(pdf_path))
    print(f"[PDF] {pdf_path}")


def main():
    asyncio.run(generate_all_audio())
    generate_pdf()
    print("DONE! Đã tạo đủ MP3 và PDF cho Bài 56.")


if __name__ == "__main__":
    main()
