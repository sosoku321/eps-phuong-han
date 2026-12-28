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

# Tab 1: 12 câu luyện nghe Thiết bị an toàn & vệ sinh lao động
LISTENING_ITEMS = [
    ("q01", "방진 마스크", "khẩu trang chống bụi", "방진 마스크 là khẩu trang chống bụi dùng ở nơi nhiều bụi bẩn (먼지)."),
    ("q02", "방독 마스크", "mặt nạ phòng độc", "방독 마스크 là mặt nạ phòng độc dùng ở nơi có hóa chất hoặc khí độc."),
    ("q03", "송기 마스크", "mặt nạ cấp khí", "송기 마스크 là mặt nạ cấp khí dùng trong không gian kín hoặc nơi thiếu oxy."),
    ("q04", "귀마개", "nút bịt tai", "귀마개 là nút bịt tai nhỏ nhét vào trong tai chống tiếng ồn."),
    ("q05", "귀덮개", "chụp tai chống ồn", "귀덮개 là chụp tai chống ồn đeo trùm bên ngoài hai tai."),
    ("q06", "보안경", "kính bảo hộ", "보안경 là kính bảo hộ bảo vệ mắt khỏi bụi hoặc mảnh bắn."),
    ("q07", "용접면", "mặt nạ hàn", "용접면 là mặt nạ hàn dùng riêng khi làm công việc hàn (용접 작업)."),
    ("q08", "안면 보호구", "tấm che mặt bảo hộ", "안면 보호구 là tấm che mặt bảo hộ trong suốt."),
    ("q09", "절연 장갑", "găng tay cách điện", "절연 장갑 là găng tay cách điện dùng khi làm việc liên quan đến điện."),
    ("q10", "방열장갑", "găng tay chịu nhiệt", "방열장갑 là găng tay chịu nhiệt dùng trong công việc nhiệt độ cao (열처리 작업)."),
    ("q11", "절단방지 장갑", "găng tay chống cắt", "절단방지 장갑 là găng tay chống cắt khi cầm vật sắc nhọn."),
    ("q12", "위생장갑", "găng tay vệ sinh", "위생장갑 là găng tay vệ sinh dùng trong chế biến, đóng gói thực phẩm."),
]

# Tab 2: 50 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; tuyệt đối không phiên âm ngoặc vuông)
VOCAB_ITEMS = [
    # Bảo hộ chung & cơ bản (16 thẻ)
    ("v01", "안전장갑", "găng tay bảo hộ", "Bảo hộ chung & cơ bản"),
    ("v02", "안전화", "giày bảo hộ", "Bảo hộ chung & cơ bản"),
    ("v03", "안전모", "mũ bảo hộ", "Bảo hộ chung & cơ bản"),
    ("v04", "안전대", "dây đai an toàn", "Bảo hộ chung & cơ bản"),
    ("v05", "작업복", "quần áo bảo hộ lao động", "Bảo hộ chung & cơ bản"),
    ("v06", "보안경", "kính bảo hộ", "Bảo hộ chung & cơ bản"),
    ("v07", "귀마개", "nút bịt tai", "Bảo hộ chung & cơ bản"),
    ("v08", "귀덮개", "chụp tai chống ồn", "Bảo hộ chung & cơ bản"),
    ("v09", "농약 방제복", "đồ bảo hộ phun thuốc trừ sâu", "Bảo hộ chung & cơ bản"),
    ("v10", "축산 작업복", "đồ bảo hộ chăn nuôi", "Bảo hộ chung & cơ bản"),
    ("v11", "안면 보호구", "tấm che mặt bảo hộ", "Bảo hộ chung & cơ bản"),
    ("v12", "용접면", "mặt nạ hàn", "Bảo hộ chung & cơ bản"),
    ("v13", "방진 마스크", "khẩu trang chống bụi", "Bảo hộ chung & cơ bản"),
    ("v14", "방독 마스크", "mặt nạ phòng độc", "Bảo hộ chung & cơ bản"),
    ("v15", "송기 마스크", "mặt nạ cấp khí", "Bảo hộ chung & cơ bản"),
    ("v16", "진행하다", "tiến hành", "Bảo hộ chung & cơ bản"),
    # Bảo hộ chuyên dụng & vệ sinh (22 thẻ)
    ("v17", "무릎보호대", "miếng bảo vệ đầu gối", "Bảo hộ chuyên dụng & vệ sinh"),
    ("v18", "구명조끼", "áo phao cứu sinh", "Bảo hộ chuyên dụng & vệ sinh"),
    ("v19", "오븐 장갑", "găng tay lò nướng", "Bảo hộ chuyên dụng & vệ sinh"),
    ("v20", "절단방지 장갑", "găng tay chống cắt", "Bảo hộ chuyên dụng & vệ sinh"),
    ("v21", "방수 앞치마", "tạp dề chống thấm", "Bảo hộ chuyên dụng & vệ sinh"),
    ("v22", "LED 램프", "đèn LED đội đầu", "Bảo hộ chuyên dụng & vệ sinh"),
    ("v23", "절연 안전모", "mũ bảo hộ cách điện", "Bảo hộ chuyên dụng & vệ sinh"),
    ("v24", "절연 장화", "ủng cách điện", "Bảo hộ chuyên dụng & vệ sinh"),
    ("v25", "절연 장갑", "găng tay cách điện", "Bảo hộ chuyên dụng & vệ sinh"),
    ("v26", "방열두건", "mũ trùm chịu nhiệt", "Bảo hộ chuyên dụng & vệ sinh"),
    ("v27", "방열상의", "áo chịu nhiệt", "Bảo hộ chuyên dụng & vệ sinh"),
    ("v28", "방열하의", "quần chịu nhiệt", "Bảo hộ chuyên dụng & vệ sinh"),
    ("v29", "방열장갑", "găng tay chịu nhiệt", "Bảo hộ chuyên dụng & vệ sinh"),
    ("v30", "방열장화", "ủng chịu nhiệt", "Bảo hộ chuyên dụng & vệ sinh"),
    ("v31", "위생복", "quần áo vệ sinh", "Bảo hộ chuyên dụng & vệ sinh"),
    ("v32", "위생모", "mũ vệ sinh", "Bảo hộ chuyên dụng & vệ sinh"),
    ("v33", "위생장갑", "găng tay vệ sinh", "Bảo hộ chuyên dụng & vệ sinh"),
    ("v34", "위생장화", "ủng vệ sinh", "Bảo hộ chuyên dụng & vệ sinh"),
    ("v35", "위생마스크", "khẩu trang vệ sinh", "Bảo hộ chuyên dụng & vệ sinh"),
    ("v36", "열처리 작업", "công việc xử lý nhiệt", "Bảo hộ chuyên dụng & vệ sinh"),
    ("v37", "화상을 입다", "bị bỏng (lửa, nhiệt)", "Bảo hộ chuyên dụng & vệ sinh"),
    ("v38", "평소", "bình thường, thường ngày", "Bảo hộ chuyên dụng & vệ sinh"),
    # Biển chỉ dẫn & EPS bổ sung (12 thẻ)
    ("v39", "지시 표지", "biển báo chỉ dẫn / hiệu lệnh", "Biển chỉ dẫn & EPS bổ sung"),
    ("v40", "강제행동 표지", "biển báo hành động bắt buộc", "Biển chỉ dẫn & EPS bổ sung"),
    ("v41", "반사 조끼", "áo phản quang", "Biển chỉ dẫn & EPS bổ sung"),
    ("v42", "청력", "thính lực (khả năng nghe)", "Biển chỉ dẫn & EPS bổ sung"),
    ("v43", "호흡용 보호구", "thiết bị bảo vệ đường hô hấp", "Biển chỉ dẫn & EPS bổ sung"),
    ("v44", "생명", "tính mạng", "Biển chỉ dẫn & EPS bổ sung"),
    ("v45", "고온", "nhiệt độ cao", "Biển chỉ dẫn & EPS bổ sung"),
    ("v46", "먼지", "bụi bẩn", "Biển chỉ dẫn & EPS bổ sung"),
    ("v47", "발생하다", "phát sinh, xảy ra", "Biển chỉ dẫn & EPS bổ sung"),
    ("v48", "경적", "còi báo / còi xe", "Biển chỉ dẫn & EPS bổ sung"),
    ("v49", "손잡이", "tay vịn / tay cầm", "Biển chỉ dẫn & EPS bổ sung"),
    ("v50", "콘센트", "ổ cắm điện", "Biển chỉ dẫn & EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-는/(으)ㄴ 대로' & '-(으)ㄹ 테니까'
GRAMMAR_ITEMS = [
    ("g01", "Hãy làm theo đúng như tổ trưởng đang làm. (하다)", "반장님이 하는 대로 따라 하세요.", "Động từ hiện tại -> -는 대로"),
    ("g02", "Hãy đeo đồ bảo hộ theo đúng như đã học trong buổi đào tạo an toàn. (배우다)", "안전 교육 시간에 배운 대로 보호구를 착용하세요.", "Quá khứ không 받침 -> -ㄴ 대로"),
    ("g03", "Đúng như đã nghe trong cuộc họp sáng nay thì hôm nay nhiều việc lắm. (듣다)", "아침 회의 시간에 들은 대로 오늘은 작업할 게 많네요.", "듣다 bất quy tắc ㄷ -> 들은 대로"),
    ("g04", "Hãy tiến hành công việc theo đúng như trưởng nhóm đã chỉ thị. (지시하다)", "팀장님이 지시한 대로 작업을 진행하세요.", "Quá khứ -> -ㄴ 대로"),
    ("g05", "Tôi đã làm việc đúng như đã ghi trong phiếu chỉ thị công việc. (나와 있다)", "작업 지시서에 나와 있는 대로 작업을 했습니다.", "있다 hiện tại -> -는 대로"),
    ("g06", "Tôi đã làm theo đúng sách hướng dẫn. (설명서)", "설명서대로 만들었어요.", "Danh từ -> 명사 + 대로"),
    ("g07", "Hãy làm đúng như lời tôi đã nói. (말하다)", "제가 말한 대로 하세요.", "Quá khứ -> -ㄴ 대로"),
    ("g08", "Hãy kiểm tra kỹ theo đúng bản kế hoạch. (계획서)", "계획서대로 꼼꼼히 확인하세요.", "Danh từ -> 명사 + 대로"),
    ("g09", "Tôi sẽ dọn dụng cụ làm việc nên anh Madhu hãy lau dọn xưởng nhé. (정리하다)", "내가 작업 도구를 정리할 테니까 마두 씨는 작업장을 청소해 주세요.", "Ý định ngôi 1 -> -ㄹ 테니까"),
    ("g10", "Chiều nay tôi sẽ kiểm kê hàng tồn nên anh Minminaung hãy sắp xếp kho nhé. (파악하다)", "제가 오후에 재고를 파악할 테니까 민민아웅 씨가 창고를 정리해 주세요.", "Ý định ngôi 1 -> -ㄹ 테니까"),
    ("g11", "Chắc trời sẽ mưa nên bạn hãy mang theo ô nhé. (오다)", "비가 올 테니까 우산을 가지고 가세요.", "Phỏng đoán ngôi 3 -> -ㄹ 테니까"),
    ("g12", "Tôi sẽ giúp đỡ nên đừng lo lắng nhé. (도와주다)", "내가 도와줄 테니까 걱정하지 마세요.", "Ý định ngôi 1 -> -ㄹ 테니까"),
    ("g13", "Tôi sẽ lấy từ kho ra nên bạn hãy đợi một lát nhé. (가져오다)", "내가 창고에서 가져올 테니까 잠시만 기다리세요.", "Ý định ngôi 1 -> -ㄹ 테니까"),
    ("g14", "Tôi sẽ kiểm tra máy móc nên anh Agung hãy làm việc khác trước nhé. (점검하다)", "내가 점검할 테니까 아궁 씨는 다른 일부터 하세요.", "Ý định ngôi 1 -> -ㄹ 테니까"),
    ("g15", "Hàng đặt chắc sẽ sớm tới nên hãy dọn kho chuẩn bị trước nhé. (도착하다)", "주문한 물건이 곧 도착할 테니까 창고를 미리 정리하세요.", "Phỏng đoán ngôi 3 -> -ㄹ 테니까"),
]

# Tab 4: 14 câu bẫy '-는 대로' vs '-(으)ㄴ 대로' vs '명사+대로' (đã xáo trộn, khớp 100% data.js)
PARTICLE_ITEMS = [
    ("1", "안전 교육 시간에 배우( ? ) 보호구를 착용하세요.", "-(으)ㄴ 대로", "배우다 (quá khứ, không 받침) -> 배운 대로 (hãy đeo đồ bảo hộ đúng như đã học)."),
    ("2", "설명서( ? ) 기계를 조립했어요.", "명사+대로", "설명서 (danh từ) -> 설명서대로 (đã lắp ráp máy theo đúng sách hướng dẫn)."),
    ("3", "반장님이 하( ? ) 따라 하세요.", "-는 대로", "하다 (động từ hiện tại) -> 하는 대로 (hãy làm theo đúng như tổ trưởng đang làm)."),
    ("4", "아침 회의 시간에 들( ? ) 오늘 일이 많네요.", "-(으)ㄴ 대로", "듣다 (quá khứ, bất quy tắc ㄷ -> 들) -> 들은 대로 (đúng như đã nghe trong cuộc họp sáng)."),
    ("5", "계획서( ? ) 작업을 진행합시다.", "명사+대로", "계획서 (danh từ) -> 계획서대로 (hãy tiến hành công việc theo đúng bản kế hoạch)."),
    ("6", "작업 지시서에 나와 있( ? ) 작업을 했습니다.", "-는 대로", "있다 (hiện tại) -> 나와 있는 대로 (đã làm đúng như ghi trong phiếu chỉ thị công việc)."),
    ("7", "공간이 좁( ? ) 깔끔하게 정리해서 사용해야 해요.", "-(으)ㄴ 대로", "좁다 (tính từ có 받침) -> 좁은 대로 (không gian chật thế nào thì cứ sắp xếp gọn gàng theo đúng tình trạng đó mà dùng)."),
    ("8", "지시서( ? ) 제품을 분류했습니다.", "명사+대로", "지시서 (danh từ) -> 지시서대로 (đã phân loại sản phẩm theo đúng phiếu chỉ thị)."),
    ("9", "내가 말하( ? ) 적으세요.", "-는 대로", "말하다 (động từ hiện tại) -> 말하는 대로 (hãy ghi lại đúng như lời tôi nói)."),
    ("10", "팀장님이 지시하( ? ) 진행하세요.", "-(으)ㄴ 대로", "지시하다 (quá khứ, không 받침) -> 지시한 대로 (hãy tiến hành đúng như trưởng nhóm đã chỉ thị)."),
    ("11", "교육 자료( ? ) 보호구를 정리하세요.", "명사+대로", "교육 자료 (danh từ) -> 교육 자료대로 (hãy sắp xếp đồ bảo hộ theo đúng tài liệu đào tạo)."),
    ("12", "선생님이 쓰( ? ) 따라 쓰세요.", "-는 대로", "쓰다 (động từ hiện tại) -> 쓰는 대로 (hãy viết theo đúng như thầy cô đang viết)."),
    ("13", "책을 읽( ? ) 설명해 주세요.", "-(으)ㄴ 대로", "읽다 (quá khứ, có 받침) -> 읽은 대로 (hãy giải thích lại đúng như đã đọc trong sách)."),
    ("14", "비싸( ? ) 품질이 좋아요.", "-(으)ㄴ 대로", "비싸다 (tính từ không 받침) -> 비싼 대로 (đắt tiền thì chất lượng cũng tốt tương xứng)."),
]

# Tab 5: 8 câu Thi thử Đọc hiểu EPS-TOPIK (khớp 100% với data.js)
READING_ITEMS = [
    ("1", "③ 마스크 착용 표지", "\"마스크를 착용하시오.\" = Hãy đeo khẩu trang -> ③ Biển báo đeo khẩu trang (① kính bảo hộ, ② chụp tai chống ồn, ④ mũ bảo hộ)."),
    ("2", "① 높은 곳에서 작업할 때는 안전대를 착용하세요.", "① đúng: 안전대를 착용하세요 (đeo dây đai an toàn). ② 귀마개 -> 착용하세요/끼세요; ③ 장갑 -> 끼세요/착용하세요; ④ 마스크 -> 쓰세요/착용하세요."),
    ("3", "④ 신어야", "안전화 (giày bảo hộ) đi với động từ 신다 (đi/mang giày) -> ④ 신어야."),
    ("4", "① 작업이 끝나면", "Phải tắt nguồn điện của máy khi công việc kết thúc -> ① 작업이 끝나면."),
    ("5", "① 방열 보호구는 고온으로부터 작업자를 보호합니다.", "① đúng theo câu cuối đoạn văn: 고온에서 작업할 때는 방열 보호구를 착용해야 합니다. (②/③ ghép sai thiết bị; ④ phải là bắt buộc chứ không phải tự chọn)."),
    ("6", "① 아침 회의 시간에 들은 대로 오늘은 일이 많네요.", "① đúng: 듣다 bất quy tắc ㄷ -> 들은 대로. ② sai (듣은); ③ danh từ -> 설명서대로; ④ tương lai/ý định -> 도와줄 테니까."),
    ("7", "① 올 테니까", "Chủ ngữ ngôi thứ nhất (내가) thể hiện ý định để yêu cầu/nhờ người nghe chờ -> ① 올 테니까."),
    ("8", "① 절연", "전기 작업 (công việc điện) phải dùng găng tay và ủng cách điện -> ① 절연."),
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
            safe_text("EPS-TOPIK QUYỂN 2 — BÀI 55: 산업 안전 및 위생 장비 (THIẾT BỊ AN TOÀN & VỆ SINH LAO ĐỘNG)"),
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
    pdf_path = PDF_DIR / "Dap_an_Bai_55_EPS.pdf"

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
    pdf.cell(0, 10, safe_text("PHIẾU TỔNG HỢP ĐÁP ÁN BÀI 55: 산업 안전 및 위생 장비"), align="C", new_x="LMARGIN", new_y="NEXT")
    pdf.set_font("ArialVN", "", 10)
    pdf.set_text_color(71, 85, 105)
    pdf.cell(0, 6, safe_text("Đầy đủ 5 phần: Nghe - Từ vựng (50 thẻ) - Phản xạ - Bẫy -는 대로/-(으)ㄴ 대로/명사+대로 - Đọc hiểu CBT"), align="C", new_x="LMARGIN", new_y="NEXT")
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
    section_title("PHẦN 1: LUYỆN NGHE THIẾT BỊ AN TOÀN & VỆ SINH LAO ĐỘNG (12 CÂU)")
    draw_table(
        ["Câu", "Đáp án đúng", "Giải thích"],
        [14, 62, 114],
        [(i + 1, f"{kr} ({vi})", exp) for i, (_, kr, vi, exp) in enumerate(LISTENING_ITEMS)],
    )

    # Phần 2
    section_title(f"PHẦN 2: BẢO HỘ CHUNG, CHUYÊN DỤNG & BIỂN CHỈ DẪN ({len(VOCAB_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"],
        [12, 54, 68, 56],
        [(i + 1, kr, vi, grp) for i, (_, kr, vi, grp) in enumerate(VOCAB_ITEMS)],
        font_size=8.4,
    )

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-는/(으)ㄴ 대로' & '-(으)ㄹ 테니까' ({len(GRAMMAR_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn & Giải thích"],
        [12, 72, 106],
        [(i + 1, vi, f"{kr}\n({note})") for i, (_, vi, kr, note) in enumerate(GRAMMAR_ITEMS)],
        font_size=8.4,
    )

    # Phần 4
    section_title("PHẦN 4: BẪY '-는 대로' VS '-(으)ㄴ 대로' VS '명사+대로' (14 CÂU)")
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
    print("DONE! Đã tạo đủ MP3 và PDF cho Bài 55.")


if __name__ == "__main__":
    main()
