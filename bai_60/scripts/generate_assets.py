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

# Tab 1: 12 câu luyện nghe 8 loại bảo hiểm & thuật ngữ bồi thường
LISTENING_ITEMS = [
    ("q01", "국민연금", "lương hưu quốc dân", "국민연금 là lương hưu quốc dân (cả chủ và người lao động cùng đóng)."),
    ("q02", "건강보험", "bảo hiểm y tế", "건강보험 là bảo hiểm y tế hỗ trợ chi phí khám chữa bệnh."),
    ("q03", "고용보험", "bảo hiểm việc làm", "고용보험 là bảo hiểm việc làm hỗ trợ khi thất nghiệp tạm thời."),
    ("q04", "산재보험", "bảo hiểm tai nạn lao động", "산재보험 là bảo hiểm tai nạn lao động (chỉ chủ sử dụng lao động đóng)."),
    ("q05", "출국만기보험", "bảo hiểm thôi việc khi hết hạn hợp đồng", "출국만기보험 là bảo hiểm thôi việc khi hết hạn hợp đồng (chủ đóng)."),
    ("q06", "임금체불보증보험", "bảo hiểm bảo lãnh nợ lương", "임금체불보증보험 là bảo hiểm bảo lãnh nợ lương (chủ đóng)."),
    ("q07", "귀국비용보험", "bảo hiểm chi phí về nước", "귀국비용보험 là bảo hiểm chi phí về nước (người lao động nước ngoài tự đóng)."),
    ("q08", "상해보험", "bảo hiểm thương tật ngoài giờ làm việc", "상해보험 là bảo hiểm thương tật ngoài giờ làm việc (người lao động nước ngoài tự đóng)."),
    ("q09", "휴업 급여", "trợ cấp nghỉ việc điều trị", "휴업 급여 là trợ cấp nghỉ việc điều trị khi bị tai nạn lao động."),
    ("q10", "장해 보상금", "tiền bồi thường thương tật/khuyết tật", "장해 보상금 là tiền bồi thường thương tật/khuyết tật sau tai nạn."),
    ("q11", "퇴직금", "tiền trợ cấp thôi việc", "퇴직금 là tiền trợ cấp thôi việc khi làm việc trên 1 năm."),
    ("q12", "체불 임금", "tiền lương bị nợ / chưa thanh toán", "체불 임금 là tiền lương bị công ty nợ / chưa thanh toán."),
]

# Tab 2: 52 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; tuyệt đối không phiên âm ngoặc vuông)
VOCAB_ITEMS = [
    # Bảo hiểm xã hội & Quy trình (21 thẻ)
    ("v01", "보험에 가입하다", "tham gia bảo hiểm", "Bảo hiểm xã hội & Quy trình"),
    ("v02", "보험료를 내다", "đóng phí bảo hiểm", "Bảo hiểm xã hội & Quy trình"),
    ("v03", "보험료를 납입하다", "nộp phí bảo hiểm", "Bảo hiểm xã hội & Quy trình"),
    ("v04", "보험금을 청구하다", "yêu cầu chi trả bảo hiểm", "Bảo hiểm xã hội & Quy trình"),
    ("v05", "지급 심사를 받다", "thẩm định chi trả", "Bảo hiểm xã hội & Quy trình"),
    ("v06", "보험금을 받다", "nhận tiền bảo hiểm", "Bảo hiểm xã hội & Quy trình"),
    ("v07", "보험금을 타다", "lãnh tiền bảo hiểm", "Bảo hiểm xã hội & Quy trình"),
    ("v08", "휴업 급여", "trợ cấp nghỉ việc điều trị", "Bảo hiểm xã hội & Quy trình"),
    ("v09", "장해 보상금", "tiền bồi thường thương tật", "Bảo hiểm xã hội & Quy trình"),
    ("v10", "국민연금", "lương hưu quốc dân", "Bảo hiểm xã hội & Quy trình"),
    ("v11", "건강보험", "bảo hiểm y tế", "Bảo hiểm xã hội & Quy trình"),
    ("v12", "고용보험", "bảo hiểm việc làm", "Bảo hiểm xã hội & Quy trình"),
    ("v13", "산재보험", "bảo hiểm tai nạn lao động", "Bảo hiểm xã hội & Quy trình"),
    ("v14", "입증", "sự chứng minh", "Bảo hiểm xã hội & Quy trình"),
    ("v15", "혜택", "quyền lợi, ưu đãi", "Bảo hiểm xã hội & Quy trình"),
    ("v16", "의료비", "chi phí y tế", "Bảo hiểm xã hội & Quy trình"),
    ("v17", "병원비", "viện phí", "Bảo hiểm xã hội & Quy trình"),
    ("v18", "누구나", "bất cứ ai", "Bảo hiểm xã hội & Quy trình"),
    ("v19", "사업주", "chủ sử dụng lao động", "Bảo hiểm xã hội & Quy trình"),
    ("v20", "체하다", "bị đầy bụng, khó tiêu", "Bảo hiểm xã hội & Quy trình"),
    ("v21", "입원하다", "nhập viện", "Bảo hiểm xã hội & Quy trình"),
    # Bảo hiểm lao động NN & Rủi ro (19 thẻ)
    ("v22", "질병", "bệnh tật", "Bảo hiểm lao động NN & Rủi ro"),
    ("v23", "상해", "thương tích", "Bảo hiểm lao động NN & Rủi ro"),
    ("v24", "장애", "khuyết tật", "Bảo hiểm lao động NN & Rủi ro"),
    ("v25", "사망", "tử vong", "Bảo hiểm lao động NN & Rủi ro"),
    ("v26", "재해", "tai nạn, thảm họa", "Bảo hiểm lao động NN & Rủi ro"),
    ("v27", "벌금", "tiền phạt", "Bảo hiểm lao động NN & Rủi ro"),
    ("v28", "체불 임금", "tiền lương bị nợ", "Bảo hiểm lao động NN & Rủi ro"),
    ("v29", "퇴직금", "tiền trợ cấp thôi việc", "Bảo hiểm lao động NN & Rủi ro"),
    ("v30", "출국만기보험", "bảo hiểm thôi việc", "Bảo hiểm lao động NN & Rủi ro"),
    ("v31", "임금체불보증보험", "bảo hiểm bảo lãnh nợ lương", "Bảo hiểm lao động NN & Rủi ro"),
    ("v32", "귀국비용보험", "bảo hiểm chi phí về nước", "Bảo hiểm lao động NN & Rủi ro"),
    ("v33", "상해보험", "bảo hiểm thương tật ngoài giờ", "Bảo hiểm lao động NN & Rủi ro"),
    ("v34", "일시금", "tiền trả một lần", "Bảo hiểm lao động NN & Rủi ro"),
    ("v35", "진단서", "giấy chẩn đoán y khoa", "Bảo hiểm lao động NN & Rủi ro"),
    ("v36", "보험 약정", "hợp đồng bảo hiểm", "Bảo hiểm lao động NN & Rủi ro"),
    ("v37", "체결하다", "ký kết", "Bảo hiểm lao động NN & Rủi ro"),
    ("v38", "부담없다", "không bị áp lực, nhẹ gánh", "Bảo hiểm lao động NN & Rủi ro"),
    ("v39", "사고 입증 서류", "giấy tờ chứng minh tai nạn", "Bảo hiểm lao động NN & Rủi ro"),
    ("v40", "출국예정사실 확인서", "giấy xác nhận dự kiến xuất cảnh", "Bảo hiểm lao động NN & Rủi ro"),
    # Từ vựng EPS bổ sung (12 thẻ)
    ("v41", "4대 사회보험", "4 loại bảo hiểm xã hội bắt buộc", "Từ vựng EPS bổ sung"),
    ("v42", "보험료", "phí bảo hiểm (đóng định kỳ)", "Từ vựng EPS bổ sung"),
    ("v43", "보험금", "tiền bảo hiểm (nhận chi trả)", "Từ vựng EPS bổ sung"),
    ("v44", "보상금", "tiền bồi thường", "Từ vựng EPS bổ sung"),
    ("v45", "실업급여", "trợ cấp thất nghiệp", "Từ vựng EPS bổ sung"),
    ("v46", "밀린 월급", "tiền lương bị nợ / trả chậm", "Từ vựng EPS bổ sung"),
    ("v47", "통장 사본", "bản sao sổ tài khoản ngân hàng", "Từ vựng EPS bổ sung"),
    ("v48", "출국예정신고", "khai báo dự kiến xuất cảnh", "Từ vựng EPS bổ sung"),
    ("v49", "외국인력상담센터", "trung tâm tư vấn lao động nước ngoài", "Từ vựng EPS bổ sung"),
    ("v50", "업무상 재해", "tai nạn trong khi làm việc", "Từ vựng EPS bổ sung"),
    ("v51", "노령", "tuổi già", "Từ vựng EPS bổ sung"),
    ("v52", "실직", "mất việc, thất nghiệp", "Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-는 바람에' & '-(으)려면'
GRAMMAR_ITEMS = [
    ("g01", "Vì không mang giày bảo hộ nên tôi bị trượt chân trên sàn. (안 신다)", "안전화를 안 신는 바람에 바닥에 미끄러졌어요.", "Nguyên nhân xấu -> -는 바람에"),
    ("g02", "Vì trời mưa to quá nên không làm được việc buổi chiều. (많이 오다)", "비가 너무 많이 오는 바람에 오후 작업을 못 했어요.", "Nguyên nhân xấu -> -는 바람에"),
    ("g03", "Vì bị cảm nên tôi không đi du lịch được. (걸리다)", "감기에 걸리는 바람에 여행을 못 갔어요.", "Nguyên nhân xấu -> -는 바람에"),
    ("g04", "Vì ăn cơm nhanh quá nên hình như bị đầy bụng rồi. (먹다)", "밥을 너무 빨리 먹는 바람에 체한 것 같아요.", "Nguyên nhân xấu -> -는 바람에"),
    ("g05", "Vì bị ngã ở cầu thang nên tôi bị thương ở chân. (넘어지다)", "계단에서 넘어지는 바람에 다리를 다쳤어요.", "Nguyên nhân xấu -> -는 바람에"),
    ("g06", "Vì để quên thẻ cư trú ở ký túc xá nên không đăng ký bảo hiểm được. (놓고 가다)", "외국인 등록증을 기숙사에 놓고 가는 바람에 보험 가입을 못 했어요.", "Nguyên nhân xấu -> -는 바람에"),
    ("g07", "Vì máy bất ngờ bị hỏng nên hôm qua tôi tan làm muộn. (고장이 나다)", "기계가 갑자기 고장이 나는 바람에 늦게 퇴근했어요.", "Nguyên nhân xấu -> -는 바람에"),
    ("g08", "Nếu muốn ăn trưa thì đến nhà ăn công ty là được. (먹다)", "점심을 먹으려면 구내식당으로 가면 돼요.", "Có 받침 -> -으려면"),
    ("g09", "Nếu muốn đăng ký tiền bảo hiểm thương tật thì cần giấy chẩn đoán bệnh viện. (신청하다)", "보험금을 신청하려면 병원 진단서가 필요합니다.", "Không 받침 -> -려면"),
    ("g10", "Nếu muốn giỏi tiếng Hàn thì luyện tập mỗi ngày là được. (잘하다)", "한국어를 잘하려면 매일 연습하면 돼요.", "Không 받침 -> -려면"),
    ("g11", "Nếu muốn sử dụng dịch vụ thông dịch thì gọi trung tâm tư vấn lao động nước ngoài. (이용하다)", "통역 서비스를 이용하려면 외국인력상담센터에 전화하면 돼요.", "Không 받침 -> -려면"),
    ("g12", "Nếu muốn yêu cầu chi trả bảo hiểm thương tật thì cần giấy chứng minh tai nạn. (청구하다)", "상해보험을 청구하려면 사고를 입증할 수 있는 서류가 필요해요.", "Không 받침 -> -려면"),
    ("g13", "Nếu muốn nhận tiền bảo hiểm chi phí về nước thì phải nộp giấy xác nhận dự kiến xuất cảnh. (받다)", "귀국비용보험금을 받으려면 출국예정사실 확인서를 제출해야 돼요.", "Có 받침 -> -으려면"),
    ("g14", "Nếu muốn làm việc ở Hàn Quốc bằng visa E-9 thì phải đỗ kỳ thi EPS-TOPIK. (취업하다)", "E-9 비자로 한국에서 취업하려면 한국어능력시험에 합격해야 돼요.", "Không 받침 -> -려면"),
    ("g15", "Nếu muốn chuyển xưởng thì phải tìm công ty mới cùng ngành nghề. (옮기다)", "작업장을 옮기려면 같은 업종에서 새 회사를 찾아야 돼요.", "Không 받침 -> -려면"),
]

# Tab 4: 14 câu bẫy '-는 바람에' vs '-(으)려면'
PARTICLE_ITEMS = [
    ("1", "안전화를 안 신( ? ) 바닥에 미끄러졌어요. (안 신다)", "-는 바람에", "[안 신다 - nguyên nhân xấu] Vì không mang -> 신는 바람에."),
    ("2", "점심을 먹( ? ) 구내식당으로 가면 돼요. (먹다)", "-(으)려면", "[먹다 - điều kiện mục đích] Nếu muốn ăn -> 먹으려면."),
    ("3", "비가 너무 많이 오( ? ) 오후 작업을 못 했어요. (오다)", "-는 바람에", "[오다 - nguyên nhân xấu] Vì mưa to -> 오는 바람에."),
    ("4", "보험금을 받( ? ) 통장 사본을 주셔야 해요. (받다)", "-(으)려면", "[받다 - điều kiện mục đích] Nếu muốn nhận -> 받으려면."),
    ("5", "밥을 너무 빨리 먹( ? ) 체한 것 같아요. (먹다)", "-는 바람에", "[먹다 - nguyên nhân xấu] Vì ăn nhanh -> 먹는 바람에."),
    ("6", "상해보험을 청구하( ? ) 진단서가 필요해요. (청구하다)", "-(으)려면", "[청구하다 - điều kiện mục đích] Nếu muốn yêu cầu -> 청구하려면."),
    ("7", "계단에서 넘어지( ? ) 다리를 다쳤어요. (넘어지다)", "-는 바람에", "[넘어지다 - nguyên nhân xấu] Vì bị ngã -> 넘어지는 바람에."),
    ("8", "한국어를 잘하( ? ) 매일 연습해야 돼요. (잘하다)", "-(으)려면", "[잘하다 - điều kiện mục đích] Nếu muốn giỏi -> 잘하려면."),
    ("9", "기계가 갑자기 고장이 나( ? ) 늦게 퇴근했어요. (고장이 나다)", "-는 바람에", "[고장이 나다 - nguyên nhân xấu] Vì máy hỏng -> 나는 바람에."),
    ("10", "작업장을 옮기( ? ) 같은 업종에서 찾아야 돼요. (옮기다)", "-(으)려면", "[옮기다 - điều kiện mục đích] Nếu muốn chuyển -> 옮기려면."),
    ("11", "사다리에서 떨어지( ? ) 허리를 다쳤어요. (떨어지다)", "-는 바람에", "[떨어지다 - nguyên nhân xấu] Vì rơi từ thang -> 떨어지는 바람에."),
    ("12", "벼를 베( ? ) 낫이 있어야 돼요. (베다)", "-(으)려면", "[베다 - điều kiện mục đích] Nếu muốn cắt lúa -> 베려면."),
    ("13", "외국인 등록증을 놓고 가( ? ) 가입을 못 했어요. (놓고 가다)", "-는 바람에", "[놓고 가다 - nguyên nhân xấu] Vì để quên -> 놓고 가는 바람에."),
    ("14", "체류 기간을 연장하( ? ) 신청서를 내야 돼요. (연장하다)", "-(으)려면", "[연장하다 - điều kiện mục đích] Nếu muốn gia hạn -> 연장하려면."),
]

# Tab 5: 8 câu Thi thử Đọc hiểu EPS-TOPIK (khớp 100% với data.js)
READING_ITEMS = [
    ("1", "④ 보험금을 받으려면 통장 사본을 주셔야 해요.", "④ đúng: 받다 có 받침 (trừ ㄹ) nên gắn -으려면 -> 받으려면. (① 베려면; ② 펴려면; ③ 연장하려면)."),
    ("2", "② 휴업급여", "② 휴업급여 (trợ cấp nghỉ việc điều trị khi bị tai nạn lao động)."),
    ("3", "③ 자야 씨는 보험금 신청서를 준비해야 합니다.", "③ đúng: 자야 씨는 보험금 신청서를 준비해야 합니다. (Jaya phải chuẩn bị đơn xin tiền bảo hiểm)."),
    ("4", "② 보험료", "② đúng: 보험료 (phí bảo hiểm đóng hàng tháng)."),
    ("5", "② 사업주는 4대 사회보험 모두 가입해야 합니다.", "② đúng: 사업주는 4대 사회보험 모두 가입해야 합니다. (Chủ sử dụng phải tham gia cả 4 loại bảo hiểm xã hội)."),
    ("6", "① 비가 많이 오는 바람에 작업을 못 했어요.", "① đúng: -는 바람에 chỉ gắn vào gốc động từ không chia thì quá khứ -> 오는 바람에. (② không dùng 왔는; ③ tính từ 덥다 không dùng -는 바람에; ④ phải dùng 받으려면)."),
    ("7", "① 출국만기보험", "① 출국만기보험 là bảo hiểm thôi việc khi hết hạn hợp đồng do chủ sử dụng lao động đóng."),
    ("8", "① 임금체불보증보험", "① 임금체불보증보험 là bảo hiểm bảo lãnh nợ lương do chủ đóng."),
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
            safe_text("EPS-TOPIK QUYỂN 2 — BÀI 60: 근로자 보험 (BẢO HIỂM NGƯỜI LAO ĐỘNG)"),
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
    pdf_path = PDF_DIR / "Dap_an_Bai_60_EPS.pdf"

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
    pdf.cell(0, 10, safe_text("PHIẾU TỔNG HỢP ĐÁP ÁN BÀI 60: 근로자 보험"), align="C", new_x="LMARGIN", new_y="NEXT")
    pdf.set_font("ArialVN", "", 10)
    pdf.set_text_color(71, 85, 105)
    pdf.cell(0, 6, safe_text("Đầy đủ 5 phần: Nghe - Từ vựng (52 thẻ) - Phản xạ (15 thẻ) - Bẫy -는 바람에 / -(으)려면 - Đọc hiểu CBT"), align="C", new_x="LMARGIN", new_y="NEXT")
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
    section_title("PHẦN 1: LUYỆN NGHE 8 LOẠI BẢO HIỂM & THUẬT NGỮ BỒI THƯỜNG (12 CÂU)")
    draw_table(
        ["Câu", "Đáp án đúng", "Giải thích"],
        [14, 62, 114],
        [(i + 1, f"{kr} ({vi})", exp) for i, (_, kr, vi, exp) in enumerate(LISTENING_ITEMS)],
    )

    # Phần 2
    section_title(f"PHẦN 2: BẢO HIỂM, RỦI RO & TỪ VỰNG EPS ({len(VOCAB_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"],
        [12, 54, 68, 56],
        [(i + 1, kr, vi, grp) for i, (_, kr, vi, grp) in enumerate(VOCAB_ITEMS)],
        font_size=8.4,
    )

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-는 바람에' & '-(으)려면' ({len(GRAMMAR_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn & Giải thích"],
        [12, 72, 106],
        [(i + 1, vi, f"{kr}\n({note})") for i, (_, vi, kr, note) in enumerate(GRAMMAR_ITEMS)],
        font_size=8.4,
    )

    # Phần 4
    section_title("PHẦN 4: BẪY '-는 바람에' VS '-(으)려면' (14 CÂU)")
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
    print("DONE! Đã tạo đủ MP3 và PDF cho Bài 60.")


if __name__ == "__main__":
    main()
