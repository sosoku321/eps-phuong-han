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

# Tab 1: 12 câu luyện nghe Hợp đồng & Phiếu lương
LISTENING_ITEMS = [
    ("q01", "수습 기간", "thời gian thử việc", "수습 기간 là thời gian thử việc, học việc (nhận 90% lương theo giáo trình)."),
    ("q02", "근로 계약 기간", "thời hạn hợp đồng lao động", "근로 계약 기간 là thời hạn hợp đồng lao động."),
    ("q03", "휴게 시간", "giờ nghỉ giải lao", "휴게 시간 là giờ nghỉ giải lao trong ngày làm việc."),
    ("q04", "임금 지급일", "ngày trả lương", "임금 지급일 là ngày trả lương hàng tháng."),
    ("q05", "기본급", "lương cơ bản", "기본급 là mức lương cơ bản chưa tính phụ cấp và tiền thưởng."),
    ("q06", "상여금", "tiền thưởng", "상여금 là tiền thưởng (ví dụ thưởng dịp Tết, Trung thu)."),
    ("q07", "식대", "tiền ăn", "식대 là tiền hỗ trợ ăn uống hàng tháng."),
    ("q08", "실수령액", "tiền thực nhận", "실수령액 là số tiền thực nhận về tay sau khi đã trừ thuế và bảo hiểm."),
    ("q09", "소득세", "thuế thu nhập", "소득세 là thuế thu nhập đánh trên tiền lương."),
    ("q10", "국민연금", "lương hưu quốc dân", "국민연금 là lương hưu quốc dân (trích đóng hàng tháng)."),
    ("q11", "건강보험", "bảo hiểm y tế", "건강보험 là bảo hiểm y tế."),
    ("q12", "고용보험", "bảo hiểm việc làm", "고용보험 là bảo hiểm việc làm."),
]

# Tab 2: 45 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; tuyệt đối không phiên âm ngoặc vuông)
VOCAB_ITEMS = [
    # Điều kiện lao động (18 thẻ)
    ("v01", "근로 조건", "điều kiện lao động", "Điều kiện lao động"),
    ("v02", "근로 계약 기간", "thời hạn hợp đồng lao động", "Điều kiện lao động"),
    ("v03", "수습 기간", "thời gian thử việc", "Điều kiện lao động"),
    ("v04", "근로 시간", "giờ làm việc", "Điều kiện lao động"),
    ("v05", "휴게 시간", "giờ nghỉ giải lao", "Điều kiện lao động"),
    ("v06", "임금", "tiền lương", "Điều kiện lao động"),
    ("v07", "임금 지급일", "ngày trả lương", "Điều kiện lao động"),
    ("v08", "지급 방법", "phương thức trả lương", "Điều kiện lao động"),
    ("v09", "업무 내용", "nội dung công việc", "Điều kiện lao động"),
    ("v10", "숙식", "ăn ở (chỗ ở và bữa ăn)", "Điều kiện lao động"),
    ("v11", "제공하다", "cung cấp", "Điều kiện lao động"),
    ("v12", "부담하다", "gánh chịu, chi trả", "Điều kiện lao động"),
    ("v13", "월급이 들어오다", "nhận được lương tháng", "Điều kiện lao động"),
    ("v14", "야간", "ban đêm", "Điều kiện lao động"),
    ("v15", "휴일", "ngày nghỉ", "Điều kiện lao động"),
    ("v16", "궁금하다", "tò mò, thắc mắc", "Điều kiện lao động"),
    ("v17", "기본", "cơ bản", "Điều kiện lao động"),
    ("v18", "수당", "phụ cấp", "Điều kiện lao động"),
    # Phiếu lương (15 thẻ)
    ("v19", "기본급", "lương cơ bản", "Phiếu lương"),
    ("v20", "연장 근로 수당", "phụ cấp làm thêm giờ", "Phiếu lương"),
    ("v21", "야간 근로 수당", "phụ cấp làm đêm", "Phiếu lương"),
    ("v22", "휴일 근로 수당", "phụ cấp làm ngày nghỉ", "Phiếu lương"),
    ("v23", "식대", "tiền ăn", "Phiếu lương"),
    ("v24", "상여금", "tiền thưởng", "Phiếu lương"),
    ("v25", "지급액 합계", "tổng số tiền được trả", "Phiếu lương"),
    ("v26", "소득세", "thuế thu nhập", "Phiếu lương"),
    ("v27", "주민세", "thuế cư trú", "Phiếu lương"),
    ("v28", "국민연금", "lương hưu quốc dân", "Phiếu lương"),
    ("v29", "건강보험", "bảo hiểm y tế", "Phiếu lương"),
    ("v30", "고용보험", "bảo hiểm việc làm", "Phiếu lương"),
    ("v31", "연말정산 환급", "hoàn thuế cuối năm", "Phiếu lương"),
    ("v32", "공제액 합계", "tổng tiền khấu trừ", "Phiếu lương"),
    ("v33", "실수령액", "tiền thực nhận", "Phiếu lương"),
    # Hợp đồng & Từ vựng EPS bổ sung (12 thẻ)
    ("v34", "근로기준법", "Luật Tiêu chuẩn Lao động", "Hợp đồng & Từ vựng EPS bổ sung"),
    ("v35", "표준근로계약서", "hợp đồng lao động tiêu chuẩn", "Hợp đồng & Từ vựng EPS bổ sung"),
    ("v36", "법정 근로 시간", "giờ làm việc theo luật định", "Hợp đồng & Từ vựng EPS bổ sung"),
    ("v37", "시간 외 근로", "làm việc ngoài giờ (tăng ca)", "Hợp đồng & Từ vựng EPS bổ sung"),
    ("v38", "통상 임금", "tiền lương thông thường", "Hợp đồng & Từ vựng EPS bổ sung"),
    ("v39", "부담액", "khoản tiền tự chi trả", "Hợp đồng & Từ vựng EPS bổ sung"),
    ("v40", "계약을 연장하다", "gia hạn hợp đồng", "Hợp đồng & Từ vựng EPS bổ sung"),
    ("v41", "고정적 수당", "phụ cấp cố định", "Hợp đồng & Từ vựng EPS bổ sung"),
    ("v42", "연말정산 환급금", "tiền hoàn thuế cuối năm", "Hợp đồng & Từ vựng EPS bổ sung"),
    ("v43", "공휴일", "ngày lễ quốc gia", "Hợp đồng & Từ vựng EPS bổ sung"),
    ("v44", "서명하다", "ký tên", "Hợp đồng & Từ vựng EPS bổ sung"),
    ("v45", "벌금", "tiền phạt", "Hợp đồng & Từ vựng EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '뿐만 아니라' & '-(으)면 좋겠다'
GRAMMAR_ITEMS = [
    ("g01", "Khi viết hợp đồng lao động chuẩn cần kiểm tra kỹ không chỉ tiền lương mà cả nội dung công việc. (임금)", "표준근로계약서를 쓸 때 임금뿐만 아니라 업무 내용도 잘 확인해야 돼요.", "Danh từ + 뿐만 아니라"),
    ("g02", "Ký túc xá công ty tôi không chỉ cơ sở vật chất tốt mà còn sạch sẽ. (좋다)", "우리 회사 기숙사는 시설이 좋을 뿐만 아니라 깨끗해요.", "Tính từ có 받침 -> 좋을 뿐만 아니라"),
    ("g03", "Khi nhiều việc thì không chỉ giờ làm cơ bản mà có thể làm cả ban đêm hay ngày nghỉ. (근로 시간)", "일이 많을 때는 기본 근로 시간뿐만 아니라 야간이나 휴일에도 일할 수 있어요.", "Danh từ + 뿐만 아니라"),
    ("g04", "Công ty cung cấp cho nhân viên không chỉ ký túc xá mà cả bữa trưa. (기숙사)", "회사에서 직원들에게 기숙사뿐만 아니라 점심 식사도 제공해 준다고 해요.", "Danh từ + 뿐만 아니라"),
    ("g05", "Trong khóa đào tạo trước xuất cảnh, chúng tôi học không chỉ tiếng Hàn mà cả an toàn lao động. (한국어 교육)", "사전 취업 교육에서 한국어 교육뿐만 아니라 산업안전 교육도 받아요.", "Danh từ + 뿐만 아니라"),
    ("g06", "Không chỉ đồng nghiệp mà cả cấp trên cũng quý anh Agung. (동료들)", "동료들뿐만 아니라 상사들도 아궁 씨를 좋아해요.", "Danh từ + 뿐만 아니라"),
    ("g07", "Để làm việc theo chế độ EPS cần thi không chỉ tiếng Hàn mà cả bài thi tay nghề. (한국어능력시험)", "고용허가제로 취업하기 위해서는 한국어능력시험뿐만 아니라 기능 시험도 봐야 돼요.", "Danh từ + 뿐만 아니라"),
    ("g08", "Mong rằng cuối tuần này không phải làm việc ngày nghỉ. (없다)", "이번 주말에는 휴일 근무가 없으면 좋겠어요.", "Có 받침 -> -으면 좋겠어요"),
    ("g09", "Ước gì tôi được xin vào làm công ty Hàn Quốc. (취업하다)", "한국 회사에 취업하면 좋겠어요.", "Không 받침 -> -면 좋겠어요"),
    ("g10", "Tôi mong kiếm được thật nhiều tiền. (벌다)", "저는 돈을 많이 벌면 좋겠어요.", "받침 ㄹ -> 벌면 좋겠어요"),
    ("g11", "Tiền sinh hoạt hết rồi, mong ngày lãnh lương đến nhanh. (오다)", "생활비가 떨어졌어요. 월급날이 빨리 오면 좋겠어요.", "Không 받침 -> 오면 좋겠어요"),
    ("g12", "Tháng sau có kỳ thi EPS-TOPIK, mong là sẽ thi đậu. (합격하다)", "다음 달에 한국어능력시험이 있어요. 시험에 합격하면 좋겠어요.", "Không 받침 -> 합격하면 좋겠어요"),
    ("g13", "Nhà xa công ty bất tiện quá, ước gì nhà gần công ty hơn. (가깝다)", "집이 회사에서 멀어서 불편해요. 집이 회사에서 가까우면 좋겠어요.", "Bất quy tắc ㅂ -> 가까우면 좋겠어요"),
    ("g14", "Tuần này phải đổ bê tông, mong trời quang đãng. (맑다)", "이번 주에 콘크리트 타설 작업을 해야 돼요. 날씨가 맑으면 좋겠어요.", "Có 받침 -> 맑으면 좋겠어요"),
    ("g15", "Giám đốc bị ốm, mong giám đốc mau khỏe lại. (건강해지다)", "사장님이 편찮으세요. 사장님이 건강해지시면 좋겠어요.", "Không 받침 -> -면 좋겠어요"),
]

# Tab 4: 14 câu bẫy '뿐만 아니라' vs '-(으)ㄹ 뿐만 아니라' vs '-(으)면 좋겠다'
PARTICLE_ITEMS = [
    ("1", "임금( ? ) 업무 내용도 잘 확인해야 돼요. [임금]", "뿐만 아니라", "[임금 - danh từ] Danh từ -> 임금뿐만 아니라."),
    ("2", "우리 회사 기숙사는 시설이 좋( ? ) 깨끗해요. [좋다]", "-(으)ㄹ 뿐만 아니라", "[좋다 - tính từ] Tính từ -> 좋을 뿐만 아니라."),
    ("3", "이번 주말에는 휴일 근무가 없( ? ). [없다]", "-(으)면 좋겠다", "[없다 - mong ước] Mong ước -> 없으면 좋겠어요."),
    ("4", "일이 많아서 야간 근무( ? ) 휴일 근무도 해야 돼요. [야간 근무]", "뿐만 아니라", "[야간 근무 - danh từ] Danh từ -> 야간 근무뿐만 아니라."),
    ("5", "월급날이 빨리 오( ? ). [오다]", "-(으)면 좋겠다", "[오다 - mong ước] Mong ước -> 오면 좋겠어요."),
    ("6", "작업장이 냄새가 심하( ? ) 시끄러워요. [심하다]", "-(으)ㄹ 뿐만 아니라", "[심하다 - tính từ] Tính từ -> 심할 뿐만 아니라."),
    ("7", "회사에서 기숙사( ? ) 점심 식사도 제공해 줘요. [기숙사]", "뿐만 아니라", "[기숙사 - danh từ] Danh từ -> 기숙사뿐만 아니라."),
    ("8", "다음 달 시험에 꼭 합격하( ? ). [합격하다]", "-(으)면 좋겠다", "[합격하다 - mong ước] Mong ước -> 합격하면 좋겠어요."),
    ("9", "동료들( ? ) 상사들도 아궁 씨를 좋아해요. [동료들]", "뿐만 아니라", "[동료들 - danh từ] Danh từ -> 동료들뿐만 아니라."),
    ("10", "한국어가 어렵( ? ) 재미있어요. [어렵다]", "-(으)ㄹ 뿐만 아니라", "[어렵다 - tính từ] Bất quy tắc ㅂ -> 어려울 뿐만 아니라."),
    ("11", "집이 회사에서 가깝( ? ). [가깝다]", "-(으)면 좋겠다", "[가깝다 - mong ước] Bất quy tắc ㅂ -> 가까우면 좋겠어요."),
    ("12", "사전 취업 교육에서 한국어 교육( ? ) 산업안전 교육도 받아요. [한국어 교육]", "뿐만 아니라", "[한국어 교육 - danh từ] Danh từ -> 한국어 교육뿐만 아니라."),
    ("13", "항상 월급이 많이 들어오( ? ). [들어오다]", "-(으)면 좋겠다", "[들어오다 - mong ước] Mong ước -> 들어오면 좋겠어요."),
    ("14", "마두 씨는 일을 잘하( ? ) 성격도 좋아요. [잘하다]", "-(으)ㄹ 뿐만 아니라", "[잘하다 - động từ] Động từ -> 잘할 뿐만 아니라."),
]

# Tab 5: 8 câu Thi thử Đọc hiểu EPS-TOPIK (khớp 100% với data.js)
READING_ITEMS = [
    ("1", "④ 이번 달에 월급이 더 들어왔어요.", "④ đúng: 이번 달에 월급이 더 들어왔어요 (tháng này nhận được nhiều lương hơn). (① phụ cấp và tiền thưởng là khoản cộng, không phải khấu trừ; ② phải dùng gửi tiền 보내다; ③ ký hợp đồng dùng 체결하다/쓰다)."),
    ("2", "② 수습 기간", "Trong 3 tháng vừa học việc vừa thích nghi với công ty (일을 배우면서 회사에 적응하다) -> ② 수습 기간 (thời gian thử việc)."),
    ("3", "④ 마두 씨는 법정 근로 시간 외에 일을 했습니다.", "④ đúng: trong bảng lương có 휴일 근로 수당 (179,640) và 야간 근로 수당 (266,220) nên anh Madu đã làm ngoài giờ quy định. (① đây là 급여 명세서; ② có khấu trừ 고용보험 18,540; ③ 207,910 là tổng tiền khấu trừ 공제액 합계)."),
    ("4", "② 임금", "Tiền mà người lao động nhận được do làm việc hoặc cung cấp dịch vụ (lương cơ bản, phụ cấp...) -> ② 임금 (tiền lương)."),
    ("5", "④ 기본급, 수당, 상여금의 세부 금액이 명시되어 있습니다.", "④ đúng: phải ghi rõ chi tiết 기본급, 고정적 수당, 상여금. (① có ghi 1일 평균 근로 시간; ② có ghi trả trực tiếp hay chuyển khoản; ③ chỉ ngành nông nghiệp, chăn nuôi, ngư nghiệp mới có thể ghi theo giờ làm tháng)."),
    ("6", "① 근로 조건뿐만 아니라 업무 내용도 중요해요.", "① đúng: danh từ 근로 조건 gắn trực tiếp 뿐만 아니라. (② thừa 을; ③ phải là 맑으면 좋겠다; ④ tính từ 좋다 phải là 좋을 뿐만 아니라)."),
    ("7", "① 공제액", "Tổng tiền chi trả trừ đi thuế, bảo hiểm... tức là khoản khấu trừ -> ① 공제액."),
    ("8", "① 면 좋겠어요", "Diễn tả mong ước dịp Tết này được về quê gặp gia đình -> ① 면 좋겠어요."),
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
            safe_text("EPS-TOPIK QUYỂN 2 — BÀI 58: 근로기준법 (LUẬT TIÊU CHUẨN LAO ĐỘNG)"),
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
    pdf_path = PDF_DIR / "Dap_an_Bai_58_EPS.pdf"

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
    pdf.cell(0, 10, safe_text("PHIẾU TỔNG HỢP ĐÁP ÁN BÀI 58: 근로기준법"), align="C", new_x="LMARGIN", new_y="NEXT")
    pdf.set_font("ArialVN", "", 10)
    pdf.set_text_color(71, 85, 105)
    pdf.cell(0, 6, safe_text("Đầy đủ 5 phần: Nghe - Từ vựng (45 thẻ) - Phản xạ - Bẫy 뿐만 아니라 / -(으)면 좋겠다 - Đọc hiểu CBT"), align="C", new_x="LMARGIN", new_y="NEXT")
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
    section_title("PHẦN 1: LUYỆN NGHE HỢP ĐỒNG & PHIẾU LƯƠNG (12 CÂU)")
    draw_table(
        ["Câu", "Đáp án đúng", "Giải thích"],
        [14, 62, 114],
        [(i + 1, f"{kr} ({vi})", exp) for i, (_, kr, vi, exp) in enumerate(LISTENING_ITEMS)],
    )

    # Phần 2
    section_title(f"PHẦN 2: ĐIỀU KIỆN LAO ĐỘNG, PHIẾU LƯƠNG & HỢP ĐỒNG ({len(VOCAB_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"],
        [12, 54, 68, 56],
        [(i + 1, kr, vi, grp) for i, (_, kr, vi, grp) in enumerate(VOCAB_ITEMS)],
        font_size=8.4,
    )

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '뿐만 아니라' & '-(으)면 좋겠다' ({len(GRAMMAR_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn & Giải thích"],
        [12, 72, 106],
        [(i + 1, vi, f"{kr}\n({note})") for i, (_, vi, kr, note) in enumerate(GRAMMAR_ITEMS)],
        font_size=8.4,
    )

    # Phần 4
    section_title("PHẦN 4: BẪY '뿐만 아니라' VS '-(으)ㄹ 뿐만 아니라' VS '-(으)면 좋겠다' (14 CÂU)")
    draw_table(
        ["Câu", "Câu hỏi", "Đáp án", "Giải thích"],
        [12, 68, 34, 76],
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
    print("DONE! Đã tạo đủ MP3 và PDF cho Bài 58.")


if __name__ == "__main__":
    main()
