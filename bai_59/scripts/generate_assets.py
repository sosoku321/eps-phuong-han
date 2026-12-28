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

# Tab 1: 12 câu luyện nghe Giấy tờ & Thủ tục Xuất nhập cảnh
LISTENING_ITEMS = [
    ("q01", "통합신청서", "đơn đăng ký tổng hợp", "통합신청서 là đơn đăng ký tổng hợp (dùng khi đăng ký người nước ngoài, gia hạn hoặc đổi tư cách cư trú)."),
    ("q02", "마약 검사 확인서", "giấy xác nhận kiểm tra chất gây nghiện", "마약 검사 확인서 là giấy xác nhận kiểm tra chất gây nghiện tại bệnh viện do Bộ Tư pháp chỉ định."),
    ("q03", "임대차 계약서", "hợp đồng thuê nhà", "임대차 계약서 là hợp đồng thuê nhà (nộp khi tự thuê nhà bên ngoài)."),
    ("q04", "거주/숙소제공확인서", "giấy xác nhận cung cấp nơi ở / ký túc xá", "거주/숙소제공확인서 là giấy xác nhận cung cấp nơi ở/ký túc xá do công ty cấp."),
    ("q05", "사업자등록증 사본", "bản sao giấy phép đăng ký kinh doanh", "사업자등록증 사본 là bản sao giấy phép đăng ký kinh doanh của công ty (do chủ sử dụng lao động chuẩn bị)."),
    ("q06", "구직등록필증", "giấy xác nhận đăng ký tìm việc", "구직등록필증 là giấy xác nhận đăng ký tìm việc (khi muốn chuyển xưởng)."),
    ("q07", "자진 출국 각서", "bản cam kết tự nguyện xuất cảnh", "자진 출국 각서 là bản cam kết tự nguyện xuất cảnh."),
    ("q08", "체류 기간 만료일", "ngày hết hạn thời hạn cư trú", "체류 기간 만료일 là ngày hết hạn thời hạn cư trú."),
    ("q09", "체류 가능 기간", "tổng thời gian được phép cư trú", "체류 가능 기간 là tổng thời gian được phép cư trú (3 năm + 1 năm 10 tháng = 4 năm 10 tháng)."),
    ("q10", "수수료", "lệ phí làm thủ tục", "수수료 là lệ phí khi làm thủ tục hành chính."),
    ("q11", "서류를 제출하다", "nộp hồ sơ, giấy tờ", "서류를 제출하다 là nộp hồ sơ, giấy tờ tại văn phòng xuất nhập cảnh."),
    ("q12", "연장하다", "gia hạn", "연장하다 là gia hạn (ví dụ: 체류 기간을 연장하다)."),
]

# Tab 2: 52 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; tuyệt đối không phiên âm ngoặc vuông)
VOCAB_ITEMS = [
    # Đăng ký người nước ngoài (22 thẻ)
    ("v01", "통합신청서", "đơn đăng ký tổng hợp", "Đăng ký người nước ngoài"),
    ("v02", "마약 검사 확인서", "giấy xác nhận khám chất gây nghiện", "Đăng ký người nước ngoài"),
    ("v03", "체류지 입증 서류", "giấy tờ chứng minh nơi ở", "Đăng ký người nước ngoài"),
    ("v04", "거주/숙소제공확인서", "giấy xác nhận nơi ở / ký túc xá", "Đăng ký người nước ngoài"),
    ("v05", "임대차 계약서", "hợp đồng thuê nhà", "Đăng ký người nước ngoài"),
    ("v06", "사업자등록증 사본", "bản sao giấy phép kinh doanh", "Đăng ký người nước ngoài"),
    ("v07", "여권", "hộ chiếu", "Đăng ký người nước ngoài"),
    ("v08", "여권용 사진", "ảnh hộ chiếu", "Đăng ký người nước ngoài"),
    ("v09", "수수료", "lệ phí làm thủ tục", "Đăng ký người nước ngoài"),
    ("v10", "서류를 작성하다", "điền vào mẫu đơn", "Đăng ký người nước ngoài"),
    ("v11", "방문 예약을 신청하다", "đặt lịch hẹn đến nộp", "Đăng ký người nước ngoài"),
    ("v12", "출입국·외국인사무소에 방문하다", "đến văn phòng xuất nhập cảnh", "Đăng ký người nước ngoài"),
    ("v13", "서류를 제출하다", "nộp hồ sơ, giấy tờ", "Đăng ký người nước ngoài"),
    ("v14", "체류허가 신청 확인서를 받다", "nhận giấy xác nhận nộp hồ sơ cư trú", "Đăng ký người nước ngoài"),
    ("v15", "외국인 등록증을 발급받다", "được cấp thẻ đăng ký người nước ngoài", "Đăng ký người nước ngoài"),
    ("v16", "외국인 등록증을 수령하다", "nhận thẻ đăng ký người nước ngoài", "Đăng ký người nước ngoài"),
    ("v17", "반복하다", "lặp lại", "Đăng ký người nước ngoài"),
    ("v18", "목록", "danh sách", "Đăng ký người nước ngoài"),
    ("v19", "비회원", "không phải thành viên", "Đăng ký người nước ngoài"),
    ("v20", "이내", "trong vòng", "Đăng ký người nước ngoài"),
    ("v21", "고치다", "sửa lại", "Đăng ký người nước ngoài"),
    ("v22", "정확히", "chính xác", "Đăng ký người nước ngoài"),
    # Gia hạn thời hạn cư trú (18 thẻ)
    ("v23", "체류하다", "cư trú, lưu trú", "Gia hạn thời hạn cư trú"),
    ("v24", "체류 기간", "thời hạn cư trú", "Gia hạn thời hạn cư trú"),
    ("v25", "체류 가능 기간", "thời gian được phép cư trú", "Gia hạn thời hạn cư trú"),
    ("v26", "체류 기간 만료일", "ngày hết hạn cư trú", "Gia hạn thời hạn cư trú"),
    ("v27", "구직자", "người tìm việc", "Gia hạn thời hạn cư trú"),
    ("v28", "구직등록필증", "giấy xác nhận đăng ký tìm việc", "Gia hạn thời hạn cư trú"),
    ("v29", "자진 출국 각서", "bản cam kết tự nguyện xuất cảnh", "Gia hạn thời hạn cư trú"),
    ("v30", "사업장 변경 가능 횟수", "số lần được phép chuyển xưởng", "Gia hạn thời hạn cư trú"),
    ("v31", "연장하다", "gia hạn", "Gia hạn thời hạn cư trú"),
    ("v32", "허가를 받다", "nhận được giấy phép", "Gia hạn thời hạn cư trú"),
    ("v33", "이직하다", "chuyển việc", "Gia hạn thời hạn cư trú"),
    ("v34", "귀국하다", "về nước", "Gia hạn thời hạn cư trú"),
    ("v35", "만료되다", "hết hạn", "Gia hạn thời hạn cư trú"),
    ("v36", "연락", "liên lạc", "Gia hạn thời hạn cư trú"),
    ("v37", "소식", "tin tức", "Gia hạn thời hạn cư trú"),
    ("v38", "여유", "rảnh, dư thời gian", "Gia hạn thời hạn cư trú"),
    ("v39", "지방고용노동관서", "cơ quan lao động địa phương", "Gia hạn thời hạn cư trú"),
    ("v40", "불만", "sự bất mãn", "Gia hạn thời hạn cư trú"),
    # Luật & Từ vựng EPS bổ sung (12 thẻ)
    ("v41", "출입국관리법", "Luật Quản lý Xuất nhập cảnh", "Luật & Từ vựng EPS bổ sung"),
    ("v42", "외국인 등록증", "thẻ đăng ký người nước ngoài", "Luật & Từ vựng EPS bổ sung"),
    ("v43", "출입국·외국인사무소", "Văn phòng Xuất nhập cảnh", "Luật & Từ vựng EPS bổ sung"),
    ("v44", "방문 예약", "đặt lịch hẹn đến làm thủ tục", "Luật & Từ vựng EPS bổ sung"),
    ("v45", "불법 체류", "cư trú bất hợp pháp", "Luật & Từ vựng EPS bổ sung"),
    ("v46", "처벌을 받다", "bị xử phạt", "Luật & Từ vựng EPS bổ sung"),
    ("v47", "신분증", "giấy tờ tùy thân", "Luật & Từ vựng EPS bổ sung"),
    ("v48", "법무부", "Bộ Tư pháp", "Luật & Từ vựng EPS bổ sung"),
    ("v49", "지정하다", "chỉ định", "Luật & Từ vựng EPS bổ sung"),
    ("v50", "초과하다", "vượt quá", "Luật & Từ vựng EPS bổ sung"),
    ("v51", "신고하다", "khai báo, trình báo", "Luật & Từ vựng EPS bổ sung"),
    ("v52", "하이코리아", "trang web HiKorea", "Luật & Từ vựng EPS bổ sung"),
]

# Tab 3: 16 thẻ phản xạ '-더라도' & '-는지/(으)ㄴ지'
GRAMMAR_ITEMS = [
    ("g01", "Cho dù xưởng nóng thì vẫn nhớ đội mũ bảo hộ nhé. (덥다)", "작업장이 덥더라도 안전모를 꼭 쓰세요.", "Nhượng bộ -> -더라도"),
    ("g02", "Dù ý kiến khác nhau vẫn phải tôn trọng đối phương. (다르다)", "서로 의견이 다르더라도 상대방을 존중해야 해요.", "Nhượng bộ -> -더라도"),
    ("g03", "Dù có bận thì tháng này vẫn nhất định phải đăng ký nhé. (바쁘다)", "바쁘더라도 이번 달에 꼭 하세요.", "Nhượng bộ -> -더라도"),
    ("g04", "Dù ban đầu công việc có khó thì lặp lại rồi sẽ quen ngay. (어렵다)", "일이 처음에는 어렵더라도 반복하면 곧 익숙해질 거예요.", "Nhượng bộ -> -더라도"),
    ("g05", "Cho dù có trễ một chút thì cũng hãy đi cho an toàn nhé. (늦다)", "조금 늦더라도 안전하게 갑시다.", "Nhượng bộ -> -더라도"),
    ("g06", "Dù không có tài khoản vẫn có thể đặt lịch với tư cách không thành viên. (없다)", "아이디가 없더라도 비회원으로 신청할 수 있어요.", "Nhượng bộ -> -더라도"),
    ("g07", "Cho dù có mất thẻ cư trú vẫn có thể xin cấp lại được. (잃어버리다)", "외국인 등록증을 잃어버리더라도 다시 발급받을 수 있어요.", "Nhượng bộ -> -더라도"),
    ("g08", "Chắc giờ anh Agung đang làm việc nên không nghe máy. (일하다)", "아궁 씨가 지금 일하는지 전화를 안 받네요.", "Động từ suy đoán -> -는지"),
    ("g09", "Chắc bạn Zahra đang vui nên nét mặt rạng rỡ. (좋다)", "자하라 씨가 기분이 좋은지 표정이 밝아요.", "Tính từ có 받침 -> -은지"),
    ("g10", "Chắc bạn Dilova bị ốm nên bị sốt và ho. (아프다)", "딜로바 씨가 아픈지 열이 나고 기침을 해요.", "Tính từ không 받침 -> -ㄴ지"),
    ("g11", "Chắc gió thổi mạnh nên cửa sổ rung lên. (불다)", "바람이 강하게 부는지 창문이 흔들려요.", "Động từ lược ㄹ -> 부는지"),
    ("g12", "Chắc anh Madhu làm tốt nên đồng nghiệp hay hỏi anh ấy. (잘하다)", "마두 씨가 일을 잘하는지 동료들이 마두 씨에게 물어요.", "Động từ suy đoán -> -는지"),
    ("g13", "Chắc nhiều người muốn đến văn phòng XNC nên kín lịch hẹn tuần sau rồi. (많다)", "출입국·외국인사무소에 방문하려는 사람이 많은지 다음 주까지 예약이 다 찼어요.", "Tính từ có 받침 -> -은지"),
    ("g14", "Chắc dạo này bạn bận lắm nên không thấy liên lạc. (바쁘다)", "요즘 너무 바쁜지 연락이 없어요.", "Tính từ không 받침 -> -ㄴ지"),
    ("g15", "Chắc bạn ấy hài lòng với điều kiện làm việc và lương nên làm việc rất tốt. (마음에 들다)", "근로 조건하고 임금이 마음에 드는지 잘 다니고 있어요.", "Động từ lược ㄹ -> 드는지"),
    ("g16", "Chắc tốn nhiều thời gian nên thẻ vẫn chưa ra. (걸리다)", "시간이 오래 걸리는지 아직 안 나왔어요.", "Động từ suy đoán -> -는지"),
]

# Tab 4: 14 câu bẫy '-는지' vs '-(으)ㄴ지' vs '-더라도'
PARTICLE_ITEMS = [
    ("1", "아궁 씨가 지금 일하( ? ) 전화를 안 받네요. (일하다)", "-는지", "[일하다 - động từ suy đoán] Động từ suy đoán -> 일하는지."),
    ("2", "자하라 씨가 기분이 좋( ? ) 표정이 밝아요. (좋다)", "-(으)ㄴ지", "[좋다 - tính từ suy đoán] Tính từ có 받침 -> 좋은지."),
    ("3", "작업장이 덥( ? ) 안전모를 꼭 쓰세요. (덥다)", "-더라도", "[덥다 - nhượng bộ] Cho dù nóng vẫn... -> 덥더라도."),
    ("4", "바람이 강하게 불( ? ) 창문이 흔들려요. (불다)", "-는지", "[불다 - động từ suy đoán] Lược ㄹ -> 부는지."),
    ("5", "딜로바 씨가 아프( ? ) 열이 나고 기침을 해요. (아프다)", "-(으)ㄴ지", "[아프다 - tính từ suy đoán] Tính từ không 받침 -> 아픈지."),
    ("6", "바쁘( ? ) 이번 달에 꼭 등록하세요. (바쁘다)", "-더라도", "[바쁘다 - nhượng bộ] Cho dù bận vẫn... -> 바쁘더라도."),
    ("7", "마두 씨가 일을 잘하( ? ) 동료들이 자주 물어요. (잘하다)", "-는지", "[잘하다 - động từ suy đoán] Động từ -> 잘하는지."),
    ("8", "방문하려는 사람이 많( ? ) 예약이 다 찼어요. (많다)", "-(으)ㄴ지", "[많다 - tính từ suy đoán] Tính từ có 받침 -> 많은지."),
    ("9", "조금 늦( ? ) 안전하게 갑시다. (늦다)", "-더라도", "[늦다 - nhượng bộ] Cho dù trễ vẫn... -> 늦더라도."),
    ("10", "요즘 너무 바쁘( ? ) 연락이 없어요. (바쁘다)", "-(으)ㄴ지", "[바쁘다 - tính từ suy đoán] Tính từ không 받침 -> 바쁜지."),
    ("11", "아이디가 없( ? ) 비회원으로 신청할 수 있어요. (없다)", "-더라도", "[없다 - nhượng bộ] Cho dù không có vẫn... -> 없더라도."),
    ("12", "공장에 문제가 있( ? ) 작업장을 옮겼대요. (있다)", "-는지", "[있다 - suy đoán] 있다/없다 suy đoán -> 있는지."),
    ("13", "처음에는 어렵( ? ) 반복하면 익숙해질 거예요. (어렵다)", "-더라도", "[어렵다 - nhượng bộ] Cho dù khó vẫn... -> 어렵더라도."),
    ("14", "그 식당이 유명하( ? ) 사람이 항상 많아요. (유명하다)", "-(으)ㄴ지", "[유명하다 - tính từ suy đoán] Tính từ không 받침 -> 유명한지."),
]

# Tab 5: 8 câu Thi thử Đọc hiểu EPS-TOPIK (khớp 100% với data.js)
READING_ITEMS = [
    ("1", "④ 외국인 등록증을 잃어버리더라도 다시 발급받을 수 있어요.", "④ đúng: 외국인 등록증을 잃어버리더라도 다시 발급받을 수 있어요. (Cho dù mất thẻ đăng ký người nước ngoài vẫn có thể xin cấp lại được)."),
    ("2", "① 제출했습니다", "① 제출했습니다 (đã nộp). Các từ khác: 혼합했습니다 (đã trộn), 절단했습니다 (đã cắt), 조절했습니다 (đã điều chỉnh)."),
    ("3", "③ 유수프 씨는 체류 기간 연장을 신청하려고 해요.", "③ đúng: 유수프 씨는 체류 기간 연장을 신청하려고 해요. ① còn 5 tháng nữa mới hết hạn; ② biết rõ ngày hết hạn; ④ chỉ nộp trước 4 tháng nên giờ chưa nộp được."),
    ("4", "④ 체류 기간 연장 허가", "④ đúng: 체류 기간 연장 허가 (giấy phép gia hạn thời hạn cư trú)."),
    ("5", "④ 출입국·외국인사무소에 방문하기 전에 미리 예약해야 됩니다.", "④ đúng: phải đặt lịch hẹn trước khi đến Văn phòng Xuất nhập cảnh. ①② nộp hồ sơ và nhận thẻ phải đến trực tiếp; ③ chỉ bắt buộc khi cư trú vượt quá 90 ngày."),
    ("6", "① 요즘 너무 바쁜지 친구한테 연락이 없어요.", "① đúng: tính từ 바쁘다 không có 받침 dùng -ㄴ지 -> 바쁜지. (② tính từ không dùng -는지; ③ 힘들다 phải lược ㄹ -> 힘든지; ④ ở ký túc xá nộp 거주/숙소제공확인서)."),
    ("7", "① 숙소 제공 확인서", "① 숙소 제공 확인서 là giấy xác nhận cung cấp ký túc xá/nơi ở do công ty cấp."),
    ("8", "① 15일", "① 15일: theo thông tin văn hóa trang 303, thay đổi quốc tịch/hộ chiếu/nơi ở phải khai báo trong vòng 15 ngày."),
]


def clean_tts_text(text: str) -> str:
    text = re.sub(r"\([^)]*\)", "", text)
    text = re.sub(r"\[[^\]]*\]", "", text)
    text = text.replace("·", " ").replace("/", ", ")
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
            safe_text("EPS-TOPIK QUYỂN 2 — BÀI 59: 출입국관리법 (LUẬT QUẢN LÝ XUẤT NHẬP CẢNH)"),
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
         .replace("·", "/")
         .replace("℃", "°C")
    )


def generate_pdf() -> None:
    PDF_DIR.mkdir(parents=True, exist_ok=True)
    pdf_path = PDF_DIR / "Dap_an_Bai_59_EPS.pdf"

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
    pdf.cell(0, 10, safe_text("PHIẾU TỔNG HỢP ĐÁP ÁN BÀI 59: 출입국관리법"), align="C", new_x="LMARGIN", new_y="NEXT")
    pdf.set_font("ArialVN", "", 10)
    pdf.set_text_color(71, 85, 105)
    pdf.cell(0, 6, safe_text("Đầy đủ 5 phần: Nghe - Từ vựng (52 thẻ) - Phản xạ (16 thẻ) - Bẫy -는지 / -(으)ㄴ지 / -더라도 - Đọc hiểu CBT"), align="C", new_x="LMARGIN", new_y="NEXT")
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
    section_title("PHẦN 1: LUYỆN NGHE GIẤY TỜ & THỦ TỤC XUẤT NHẬP CẢNH (12 CÂU)")
    draw_table(
        ["Câu", "Đáp án đúng", "Giải thích"],
        [14, 62, 114],
        [(i + 1, f"{kr} ({vi})", exp) for i, (_, kr, vi, exp) in enumerate(LISTENING_ITEMS)],
    )

    # Phần 2
    section_title(f"PHẦN 2: ĐĂNG KÝ, GIA HẠN CƯ TRÚ & XUẤT NHẬP CẢNH ({len(VOCAB_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"],
        [12, 54, 68, 56],
        [(i + 1, kr, vi, grp) for i, (_, kr, vi, grp) in enumerate(VOCAB_ITEMS)],
        font_size=8.4,
    )

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-더라도' & '-는지/(으)ㄴ지' ({len(GRAMMAR_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn & Giải thích"],
        [12, 72, 106],
        [(i + 1, vi, f"{kr}\n({note})") for i, (_, vi, kr, note) in enumerate(GRAMMAR_ITEMS)],
        font_size=8.4,
    )

    # Phần 4
    section_title("PHẦN 4: BẪY '-는지' VS '-(으)ㄴ지' VS '-더라도' (14 CÂU)")
    draw_table(
        ["Câu", "Câu hỏi", "Đáp án", "Giải thích"],
        [12, 68, 30, 80],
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
    print("DONE! Đã tạo đủ MP3 và PDF cho Bài 59.")


if __name__ == "__main__":
    main()
