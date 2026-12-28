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

# Tab 1: 12 câu luyện nghe Vật dụng khách sạn & Dọn phòng
LISTENING_ITEMS = [
    ("q01", "마른걸레", "khăn / giẻ khô", "마른걸레 là khăn / giẻ khô dùng lau sạch nước trên sàn nhà tắm hoặc bề mặt."),
    ("q02", "대걸레", "cây lau nhà", "대걸레 là cây lau nhà có cán dài, khác với 마른걸레 (khăn/giẻ khô)."),
    ("q03", "플러그를 꽂다", "cắm phích cắm", "플러그를 꽂다 là cắm phích cắm vào ổ điện."),
    ("q04", "플러그를 빼다", "rút phích cắm", "플러그를 빼다 là rút phích cắm ra khỏi ổ điện."),
    ("q05", "마스터키를 대다", "chạm / quẹt thẻ khóa chủ", "마스터키를 대다 là chạm / quẹt thẻ khóa chủ lên ổ khóa cửa."),
    ("q06", "마스터키를 떼다", "nhấc thẻ khóa chủ ra", "마스터키를 떼다 là nhấc thẻ khóa chủ ra khỏi ổ khóa."),
    ("q07", "DND 카드", "thẻ đừng làm phiền", "DND 카드 là thẻ đừng làm phiền (từ chối dọn phòng)."),
    ("q08", "메이크업 카드", "thẻ yêu cầu dọn phòng", "메이크업 카드 là thẻ yêu cầu dọn dẹp phòng khách."),
    ("q09", "메이드 보고서", "báo cáo buồng phòng", "메이드 보고서 là báo cáo buồng phòng ghi tên và số lượng đồ cần bổ sung."),
    ("q10", "침대보", "ga trải giường", "침대보 (시트) là ga trải giường, khác với 이불보 (vỏ chăn)."),
    ("q11", "이불보", "vỏ chăn", "이불보 là vỏ bọc chăn trên giường khách sạn."),
    ("q12", "하우스키핑 카트", "xe đẩy dọn phòng", "하우스키핑 카트 là xe đẩy chở dụng cụ vệ sinh, khăn và nước suối đi dọn phòng."),
]

# Tab 2: 61 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; tuyệt đối không phiên âm)
VOCAB_ITEMS = [
    # Phòng vật tư khách sạn (29 thẻ)
    ("v01", "비품실", "phòng vật tư", "Phòng vật tư khách sạn"),
    ("v02", "린넨실", "phòng đồ vải", "Phòng vật tư khách sạn"),
    ("v03", "청소도구함", "tủ dụng cụ vệ sinh", "Phòng vật tư khách sạn"),
    ("v04", "방향제", "nước / chai xịt khử mùi phòng", "Phòng vật tư khách sạn"),
    ("v05", "마른걸레", "khăn / giẻ khô", "Phòng vật tư khách sạn"),
    ("v06", "대걸레", "cây lau nhà", "Phòng vật tư khách sạn"),
    ("v07", "목욕가운", "áo choàng tắm", "Phòng vật tư khách sạn"),
    ("v08", "수건", "khăn tắm", "Phòng vật tư khách sạn"),
    ("v09", "시트", "ga trải giường", "Phòng vật tư khách sạn"),
    ("v10", "생수", "nước đóng chai", "Phòng vật tư khách sạn"),
    ("v11", "하우스키핑 카트", "xe đẩy dọn phòng", "Phòng vật tư khách sạn"),
    ("v12", "소모품", "đồ tiêu hao", "Phòng vật tư khách sạn"),
    ("v13", "어메니티", "đồ tiện nghi", "Phòng vật tư khách sạn"),
    ("v14", "샴푸", "dầu gội", "Phòng vật tư khách sạn"),
    ("v15", "린스", "dầu xả", "Phòng vật tư khách sạn"),
    ("v16", "바디워시", "sữa tắm", "Phòng vật tư khách sạn"),
    ("v17", "비누", "xà phòng", "Phòng vật tư khách sạn"),
    ("v18", "치약", "kem đánh răng", "Phòng vật tư khách sạn"),
    ("v19", "칫솔", "bàn chải đánh răng", "Phòng vật tư khách sạn"),
    ("v20", "플러그를 꽂다", "cắm phích cắm", "Phòng vật tư khách sạn"),
    ("v21", "플러그를 빼다", "rút phích cắm", "Phòng vật tư khách sạn"),
    ("v22", "마스터키를 대다", "chạm / quẹt thẻ khóa chủ", "Phòng vật tư khách sạn"),
    ("v23", "마스터키를 떼다", "nhấc thẻ khóa chủ ra", "Phòng vật tư khách sạn"),
    ("v24", "손잡이", "tay nắm cửa", "Phòng vật tư khách sạn"),
    ("v25", "수거함", "thùng thu gom", "Phòng vật tư khách sạn"),
    ("v26", "전화선", "dây điện thoại", "Phòng vật tư khách sạn"),
    ("v27", "객실", "phòng khách", "Phòng vật tư khách sạn"),
    ("v28", "전동식", "chạy điện", "Phòng vật tư khách sạn"),
    ("v29", "커튼을 치다", "kéo rèm", "Phòng vật tư khách sạn"),
    # Dọn dẹp phòng khách (20 thẻ)
    ("v30", "스위치를 켜다", "bật công tắc", "Dọn dẹp phòng khách"),
    ("v31", "스위치를 끄다", "tắt công tắc", "Dọn dẹp phòng khách"),
    ("v32", "얼룩", "vết bẩn, vết ố", "Dọn dẹp phòng khách"),
    ("v33", "전등", "bóng đèn", "Dọn dẹp phòng khách"),
    ("v34", "침대보", "ga trải giường (từ thuần Hàn)", "Dọn dẹp phòng khách"),
    ("v35", "이불보", "vỏ chăn", "Dọn dẹp phòng khách"),
    ("v36", "시트를 교체하다", "thay ga trải giường", "Dọn dẹp phòng khách"),
    ("v37", "객실 전화기", "điện thoại phòng", "Dọn dẹp phòng khách"),
    ("v38", "화장대", "bàn trang điểm", "Dọn dẹp phòng khách"),
    ("v39", "쓰레기를 줍다", "nhặt rác", "Dọn dẹp phòng khách"),
    ("v40", "미니바", "tủ lạnh nhỏ", "Dọn dẹp phòng khách"),
    ("v41", "리모컨", "điều khiển từ xa", "Dọn dẹp phòng khách"),
    ("v42", "헤어드라이어", "máy sấy tóc", "Dọn dẹp phòng khách"),
    ("v43", "슬리퍼", "dép đi trong phòng", "Dọn dẹp phòng khách"),
    ("v44", "옷걸이", "móc treo áo", "Dọn dẹp phòng khách"),
    ("v45", "스낵", "đồ ăn vặt", "Dọn dẹp phòng khách"),
    ("v46", "DND 카드", "thẻ đừng làm phiền", "Dọn dẹp phòng khách"),
    ("v47", "메이크업 카드", "thẻ yêu cầu dọn phòng", "Dọn dẹp phòng khách"),
    ("v48", "메이드 보고서", "báo cáo buồng phòng", "Dọn dẹp phòng khách"),
    ("v49", "가져다 놓다", "đem đến đặt / để lại", "Dọn dẹp phòng khách"),
    # Du lịch & EPS bổ sung (12 thẻ)
    ("v50", "관광지", "địa điểm du lịch", "Du lịch & EPS bổ sung"),
    ("v51", "문화유산", "di sản văn hóa", "Du lịch & EPS bổ sung"),
    ("v52", "자연 경관", "cảnh quan thiên nhiên", "Du lịch & EPS bổ sung"),
    ("v53", "관광객", "khách du lịch", "Du lịch & EPS bổ sung"),
    ("v54", "불국사", "chùa Bulguksa", "Du lịch & EPS bổ sung"),
    ("v55", "하회마을", "làng cổ Hahoe", "Du lịch & EPS bổ sung"),
    ("v56", "한옥마을", "làng nhà cổ Hanok", "Du lịch & EPS bổ sung"),
    ("v57", "한라산", "núi Hallasan", "Du lịch & EPS bổ sung"),
    ("v58", "등산로", "đường leo núi", "Du lịch & EPS bổ sung"),
    ("v59", "근대골목투어", "tour hẻm phố lịch sử", "Du lịch & EPS bổ sung"),
    ("v60", "객실 점검", "kiểm tra buồng phòng", "Du lịch & EPS bổ sung"),
    ("v61", "유니폼", "đồng phục", "Du lịch & EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-았다가/었다가' & '반말'
GRAMMAR_ITEMS = [
    ("g01", "Hãy thử rút phích cắm ra rồi cắm lại xem. (빼다)", "플러그를 뺐다가 다시 꽂아 보세요.", "빼다 -> 뺐다가"),
    ("g02", "Thẻ khóa chủ này chạm lên phía trên tay nắm cửa rồi nhấc ra là được. (대다)", "이 마스터키는 손잡이 위쪽에 댔다가 떼면 돼요.", "대다 -> 댔다가"),
    ("g03", "Nếu kéo xe đẩy dọn phòng lại rồi đẩy đi thì sẽ di chuyển đấy. (당기다)", "하우스키핑 카트를 당겼다가 밀면 움직일 거예요.", "당기다 -> 당겼다가"),
    ("g04", "Phải nhấn nút này rồi thả ra thì mới hoạt động. (누르다)", "이 버튼을 눌렀다가 떼어야 작동해요.", "누르다 bất quy tắc ㅡ -> 눌렀다가"),
    ("g05", "Hãy thử tắt nguồn rồi bật lại xem. (끄다)", "전원을 껐다가 다시 켜 보세요.", "끄다 -> 껐다가"),
    ("g06", "Tôi đã về quê rồi quay lại vào tuần trước. (가다)", "고향에 갔다가 지난주에 돌아왔어요.", "가다 nguyên âm ㅏ -> 갔다가"),
    ("g07", "Vì lạnh nên mặc áo khoác vào rồi nóng quá lại cởi ra. (입다)", "추워서 점퍼를 입었다가 더워서 다시 벗었어요.", "입다 nguyên âm ㅣ -> 입었다가"),
    ("g08", "Đã hẹn gặp Dara nhưng có việc gấp nên hủy rồi. (약속하다)", "다라 씨와 만날 약속을 했다가 급한 일이 있어서 취소했어요.", "하다 -> 했다가"),
    ("g09", 'Thay ga trải giường bằng cái mới đi. ("교체하세요.")', "시트를 새것으로 교체해.", "반말 mệnh lệnh -> -아/어"),
    ("g10", 'Ở đây là phòng vật tư đấy. ("비품실이에요.")', "여기는 비품실이야.", "Danh từ có 받침 -> -이야"),
    ("g11", 'Cậu đã bật nguồn chưa? ("전원을 켰어요?")', "전원을 켰어?", "반말 câu hỏi -> -아/어"),
    ("g12", 'Chưa, mình chưa bật. ("아니요, 안 켰어요.")', "아니, 안 켰어.", "Đáp phủ định 반말 -> 아니"),
    ("g13", 'Để dép và áo choàng tắm ở đâu vậy? ("어디에 둡니까?")', "슬리퍼와 목욕가운은 어디에 두니?", "반말 câu hỏi -> -니"),
    ("g14", 'Phải dọn dưới gầm giường nên cùng khiêng giường lên đi. ("같이 듭시다.")', "침대 밑을 청소해야 하니까 침대를 같이 들자.", "반말 rủ rê -> -자"),
    ("g15", 'Dọn dẹp xong thì kéo rèm lại nhé. ("커튼을 치세요.")', "청소가 끝나면 커튼을 쳐.", "반말 mệnh lệnh -> -아/어"),
]

# Tab 4: 14 câu bẫy chia đuôi '-았다가 / -었다가 / -했다가'
PARTICLE_ITEMS = [
    ("1", "고향에 ( ? ) 지난주에 돌아왔어요. (가다)", "-았다가", "가다 có nguyên âm cuối ㅏ -> 갔다가."),
    ("2", "아까 창고에 ( ? ) 지금 나왔어요. (오다)", "-았다가", "오다 có nguyên âm cuối ㅗ -> 왔다가."),
    ("3", "창문을 ( ? ) 다시 열었어요. (닫다)", "-았다가", "닫다 có nguyên âm cuối ㅏ -> 닫았다가."),
    ("4", "물고기를 ( ? ) 다시 놓아 주었어요. (잡다)", "-았다가", "잡다 có nguyên âm cuối ㅏ -> 잡았다가."),
    ("5", "플러그를 ( ? ) 다시 꽂아 보세요. (빼다)", "-었다가", "빼다 có nguyên âm cuối ㅐ -> 뺐다가."),
    ("6", "마스터키를 ( ? ) 떼면 돼요. (대다)", "-었다가", "대다 có nguyên âm cuối ㅐ -> 댔다가."),
    ("7", "카트를 살짝 ( ? ) 앞으로 미세요. (당기다)", "-었다가", "당기다 có nguyên âm cuối ㅣ -> 당겼다가."),
    ("8", "에어컨을 ( ? ) 다시 껐어요. (켜다)", "-었다가", "켜다 có nguyên âm cuối ㅕ -> 켰다가."),
    ("9", "문을 ( ? ) 다시 닫았어요. (열다)", "-었다가", "열다 có nguyên âm cuối ㅕ -> 열었다가."),
    ("10", "시트를 수거함에 ( ? ) 다시 꺼냈어요. (넣다)", "-었다가", "넣다 có nguyên âm cuối ㅓ -> 넣었다가."),
    ("11", "이 버튼을 ( ? ) 떼어야 작동해요. (누르다)", "-었다가", "누르다 bất quy tắc ㅡ -> 눌렀다가."),
    ("12", "다라 씨와 ( ? ) 취소했어요. (약속하다)", "-했다가", "Đuôi 하다 -> 약속했다가."),
    ("13", "테이블을 ( ? ) 다시 닦았어요. (청소하다)", "-했다가", "Đuôi 하다 -> 청소했다가."),
    ("14", "시트를 ( ? ) 얼룩이 있어 다시 바꿨어요. (교체하다)", "-했다가", "Đuôi 하다 -> 교체했다가."),
]

# Tab 5: 8 câu Thi thử Đọc hiểu EPS-TOPIK (khớp 100% với data.js)
READING_ITEMS = [
    ("1", "① 시트를 교체하고 있습니다.", "Hình minh họa là người đang thay ga trải giường mới -> ① 시트를 교체하고 있습니다."),
    ("2", "② 얼룩", "Trên bồn tắm hoặc bồn rửa mặt có vết bẩn/vết ố khó tẩy thì xịt chất tẩy rửa rồi lau bằng giẻ khô -> ② 얼룩."),
    ("3", "② 눌러야 합니다", "Trước khi dọn phòng nếu cửa đóng và không treo thẻ DND thì phải nhấn chuông trước -> ② 눌러야 합니다 (벨을 누르다)."),
    ("4", "④ 하우스키핑 카트", "Dụng cụ chở đồ vệ sinh và đồ vải cần cho việc dọn phòng khách sạn là xe đẩy dọn phòng -> ④ 하우스키핑 카트."),
    ("5", "③ 부산은 바다가 아름다워 여행객이 좋아합니다.", "Đoạn văn nói Busan có biển đẹp và nhiều quán ăn ngon nên được yêu thích -> ③ đúng."),
    ("6", "① 플러그를 뺐다가 다시 꽂아 보세요.", "① đúng (빼 + 었다가 rút gọn thành 뺐다가). ② và ③ chưa rút gọn tự nhiên; ④ sai vì đuôi 하다 phải đổi thành 했다가."),
    ("7", "① 응, 일찍 올게.", '① đúng — là câu đáp lại thân mật (반말) tự nhiên cho lời nhắc "내일은 늦지 마세요." ② là kính ngữ (-요); ③ và ④ không khớp ngữ cảnh.'),
    ("8", "① DND 카드", "Thẻ treo ở cửa khi từ chối dọn phòng hoặc dịch vụ khách sạn là thẻ đừng làm phiền -> ① DND 카드."),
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
            safe_text("EPS-TOPIK QUYỂN 2 — BÀI 51: 숙박 서비스 (DỊCH VỤ LƯU TRÚ)"),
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
    pdf_path = PDF_DIR / "Dap_an_Bai_51_EPS.pdf"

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
    pdf.cell(0, 10, safe_text("PHIẾU TỔNG HỢP ĐÁP ÁN BÀI 51: 숙박 서비스"), align="C", new_x="LMARGIN", new_y="NEXT")
    pdf.set_font("ArialVN", "", 10.5)
    pdf.set_text_color(71, 85, 105)
    pdf.cell(0, 6, safe_text("Đầy đủ 5 phần: Nghe - Từ vựng (61 thẻ) - Phản xạ - Bẫy -았다가/-었다가/-했다가 - Đọc hiểu CBT"), align="C", new_x="LMARGIN", new_y="NEXT")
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
    section_title("PHẦN 1: LUYỆN NGHE VẬT DỤNG KHÁCH SẠN & DỌN PHÒNG (12 CÂU)")
    draw_table(
        ["Câu", "Đáp án đúng", "Giải thích"],
        [14, 62, 114],
        [(i + 1, f"{kr} ({vi})", exp) for i, (_, kr, vi, exp) in enumerate(LISTENING_ITEMS)],
    )

    # Phần 2
    section_title(f"PHẦN 2: ĐỒ DÙNG KHÁCH SẠN, DỌN PHÒNG & DU LỊCH ({len(VOCAB_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"],
        [12, 50, 72, 56],
        [(i + 1, kr, vi, grp) for i, (_, kr, vi, grp) in enumerate(VOCAB_ITEMS)],
        font_size=8.4,
    )

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-았다가/었다가' & '반말' ({len(GRAMMAR_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn & Giải thích"],
        [12, 72, 106],
        [(i + 1, vi, f"{kr}\n({note})") for i, (_, vi, kr, note) in enumerate(GRAMMAR_ITEMS)],
        font_size=8.4,
    )

    # Phần 4
    section_title("PHẦN 4: BẪY CHIA ĐUÔI '-았다가 / -었다가 / -했다가' (14 CÂU)")
    draw_table(
        ["Câu", "Câu hỏi", "Đáp án", "Giải thích"],
        [12, 82, 26, 70],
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
    print("DONE! Đã tạo đủ MP3 và PDF cho Bài 51.")


if __name__ == "__main__":
    main()
