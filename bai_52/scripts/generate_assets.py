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

# Tab 1: 12 câu luyện nghe Bảo quản thực phẩm & Dụng cụ bếp
LISTENING_ITEMS = [
    ("q01", "냉장 보관", "bảo quản lạnh (ngăn mát)", "냉장 보관 là bảo quản lạnh (ngăn mát), khác với 냉동 보관 (ngăn đá)."),
    ("q02", "냉동 보관", "bảo quản đông (ngăn đá)", "냉동 보관 là bảo quản đông (ngăn đá, từ -18℃ trở xuống)."),
    ("q03", "곡류", "ngũ cốc", "곡류 là nhóm ngũ cốc (gạo, đậu, lúa mạch...)."),
    ("q04", "해산물", "hải sản", "해산물 là nhóm hải sản (cá, tôm, ngao, sò...)."),
    ("q05", "육류", "thịt", "육류 là nhóm thịt (thịt bò, thịt heo, thịt gà...)."),
    ("q06", "유제품", "sản phẩm từ sữa", "유제품 là các sản phẩm làm từ sữa (sữa, phô mai, bơ...)."),
    ("q07", "밀폐용기", "hộp kín khí", "밀폐용기 là hộp kín khí dùng bảo quản thực phẩm tránh mùi và vi khuẩn."),
    ("q08", "지퍼백", "túi zip", "지퍼백 là túi zip có khóa kéo miệng túi."),
    ("q09", "비닐랩", "màng bọc thực phẩm", "비닐랩 là màng bọc thực phẩm, khác với 쿠킹호일 (giấy bạc nướng)."),
    ("q10", "강판", "bàn mài", "강판 là bàn mài dùng để mài nhỏ rau củ, trái cây."),
    ("q11", "국자", "vá múc canh", "국자 là vá / muôi sâu lòng dùng để múc canh."),
    ("q12", "뒤집개", "xẻng lật thức ăn", "뒤집개 là xẻng lật dùng khi chiên rán, khác với 주걱 (vá xới cơm)."),
]

# Tab 2: 57 thẻ từ vựng đơn lẻ (1 thẻ = 1 từ; tuyệt đối không phiên âm)
VOCAB_ITEMS = [
    # Quản lý nguyên liệu (24 thẻ)
    ("v01", "주문서를 확인하다", "kiểm tra đơn đặt hàng", "Quản lý nguyên liệu"),
    ("v02", "검수하다", "kiểm tra hàng nhập", "Quản lý nguyên liệu"),
    ("v03", "냉장 보관", "bảo quản lạnh (ngăn mát)", "Quản lý nguyên liệu"),
    ("v04", "냉동 보관", "bảo quản đông (ngăn đá)", "Quản lý nguyên liệu"),
    ("v05", "밀폐용기", "hộp kín khí", "Quản lý nguyên liệu"),
    ("v06", "소분하다", "chia nhỏ phần (từ Hán-Hàn)", "Quản lý nguyên liệu"),
    ("v07", "나누다", "chia ra (thuần Hàn)", "Quản lý nguyên liệu"),
    ("v08", "대용량", "dung tích / cỡ lớn", "Quản lý nguyên liệu"),
    ("v09", "소스", "nước xốt", "Quản lý nguyên liệu"),
    ("v10", "소비기한", "hạn sử dụng", "Quản lý nguyên liệu"),
    ("v11", "개봉하다", "mở nắp / mở bao bì", "Quản lý nguyên liệu"),
    ("v12", "통조림", "đồ hộp", "Quản lý nguyên liệu"),
    ("v13", "식자재", "nguyên liệu thực phẩm", "Quản lý nguyên liệu"),
    ("v14", "키친타월", "giấy ăn / khăn giấy bếp", "Quản lý nguyên liệu"),
    ("v15", "지퍼백", "túi zip", "Quản lý nguyên liệu"),
    ("v16", "비닐랩", "màng bọc thực phẩm", "Quản lý nguyên liệu"),
    ("v17", "위생백", "túi nilon vệ sinh thực phẩm", "Quản lý nguyên liệu"),
    ("v18", "망", "túi lưới", "Quản lý nguyên liệu"),
    ("v19", "쿠킹호일", "giấy bạc nướng", "Quản lý nguyên liệu"),
    ("v20", "썩다", "thối, úng", "Quản lý nguyên liệu"),
    ("v21", "시들다", "héo", "Quản lý nguyên liệu"),
    ("v22", "녹다", "tan chảy / rã đông", "Quản lý nguyên liệu"),
    ("v23", "싹이 나다", "nảy mầm", "Quản lý nguyên liệu"),
    ("v24", "신문지", "giấy báo", "Quản lý nguyên liệu"),
    # An toàn thực phẩm & Dụng cụ bếp (21 thẻ)
    ("v25", "곡류", "ngũ cốc", "An toàn thực phẩm & Dụng cụ bếp"),
    ("v26", "해산물", "hải sản", "An toàn thực phẩm & Dụng cụ bếp"),
    ("v27", "육류", "thịt", "An toàn thực phẩm & Dụng cụ bếp"),
    ("v28", "유제품", "sản phẩm từ sữa", "An toàn thực phẩm & Dụng cụ bếp"),
    ("v29", "실온", "nhiệt độ phòng", "An toàn thực phẩm & Dụng cụ bếp"),
    ("v30", "부패하다", "ôi thiu, hư hỏng (trang trọng)", "An toàn thực phẩm & Dụng cụ bếp"),
    ("v31", "상하다", "ôi thiu, hư hỏng (thông dụng)", "An toàn thực phẩm & Dụng cụ bếp"),
    ("v32", "핏물이 생기다", "chảy nước máu", "An toàn thực phẩm & Dụng cụ bếp"),
    ("v33", "냄새가 나다", "có mùi hôi", "An toàn thực phẩm & Dụng cụ bếp"),
    ("v34", "벌레가 생기다", "có mọt / sâu", "An toàn thực phẩm & Dụng cụ bếp"),
    ("v35", "곰팡이가 피다", "lên mốc", "An toàn thực phẩm & Dụng cụ bếp"),
    ("v36", "세균이 번식하다", "vi khuẩn sinh sôi", "An toàn thực phẩm & Dụng cụ bếp"),
    ("v37", "식중독에 걸리다", "bị ngộ độc thực phẩm", "An toàn thực phẩm & Dụng cụ bếp"),
    ("v38", "식칼", "dao bếp", "An toàn thực phẩm & Dụng cụ bếp"),
    ("v39", "도마", "thớt", "An toàn thực phẩm & Dụng cụ bếp"),
    ("v40", "국자", "vá múc canh", "An toàn thực phẩm & Dụng cụ bếp"),
    ("v41", "강판", "bàn mài", "An toàn thực phẩm & Dụng cụ bếp"),
    ("v42", "깎기", "dụng cụ gọt vỏ (thuần Hàn)", "An toàn thực phẩm & Dụng cụ bếp"),
    ("v43", "필러", "dụng cụ gọt vỏ (từ mượn tiếng Anh)", "An toàn thực phẩm & Dụng cụ bếp"),
    ("v44", "뒤집개", "xẻng lật thức ăn", "An toàn thực phẩm & Dụng cụ bếp"),
    ("v45", "주걱", "vá xới cơm", "An toàn thực phẩm & Dụng cụ bếp"),
    # K-Food & EPS bổ sung (12 thẻ)
    ("v46", "해동하다", "rã đông", "K-Food & EPS bổ sung"),
    ("v47", "손질하다", "sơ chế (cắt tỉa, làm sạch)", "K-Food & EPS bổ sung"),
    ("v48", "밀봉하다", "đóng kín, niêm phong kín", "K-Food & EPS bổ sung"),
    ("v49", "예방하다", "phòng ngừa", "K-Food & EPS bổ sung"),
    ("v50", "수출액", "kim ngạch xuất khẩu", "K-Food & EPS bổ sung"),
    ("v51", "돌파하다", "vượt mốc, phá kỷ lục", "K-Food & EPS bổ sung"),
    ("v52", "인기", "sự yêu thích, nổi tiếng", "K-Food & EPS bổ sung"),
    ("v53", "레토르트 식품", "thực phẩm túi ăn liền", "K-Food & EPS bổ sung"),
    ("v54", "가정간편식", "thực phẩm chế biến sẵn", "K-Food & EPS bổ sung"),
    ("v55", "건강식", "thực phẩm tốt cho sức khỏe", "K-Food & EPS bổ sung"),
    ("v56", "상온 보관", "bảo quản nhiệt độ thường", "K-Food & EPS bổ sung"),
    ("v57", "다듬다", "nhặt, gọt, tỉa (rau củ)", "K-Food & EPS bổ sung"),
]

# Tab 3: 15 thẻ phản xạ '-았어야/었어야 했는데' & '-(으)ㄴ 지'
GRAMMAR_ITEMS = [
    ("g01", "Đáng lẽ tôi phải lau trước rồi nhưng không có thời gian. (미리 닦다)", "미리 닦았어야 했는데 시간이 없었어요.", "닦다 nguyên âm ㅏ -> 닦았어야 했는데"),
    ("g02", "Đáng lẽ tôi phải kiểm tra kỹ hàng nhập nhưng đã không thấy. (꼼꼼히 검수하다)", "꼼꼼히 검수했어야 했는데 못 봤어요.", "하다 -> 했어야 했는데"),
    ("g03", "Đáng lẽ tôi phải ghi ngày mở nắp nhưng đã quên mất. (쓰다)", "개봉 날짜를 썼어야 했는데 잊어버렸어요.", "쓰다 -> 썼어야 했는데"),
    ("g04", "Đáng lẽ phải bọc trong khăn giấy bếp nhưng tôi đã quên khuấy đi. (싸다)", "키친타월에 쌌어야 했는데 깜빡했어요.", "싸다 nguyên âm ㅏ -> 쌌어야 했는데"),
    ("g05", "Đáng lẽ phải để ở chỗ tối nhưng tôi xin lỗi. (두다)", "어두운 곳에 뒀어야 했는데 죄송해요.", "두다 -> 뒀어야 했는데"),
    ("g06", "Đáng lẽ phải đặt hàng trước nhưng... (주문하다)", "미리 주문했어야 했는데...", "하다 -> 했어야 했는데"),
    ("g07", "Đáng lẽ phải kiểm tra ngày hạn sử dụng trước nhưng... (확인하다)", "미리 날짜를 확인했어야 했는데...", "하다 -> 했어야 했는데"),
    ("g08", "Đáng lẽ phải đi buổi gặp mặt nhưng người không khỏe nên không đi được. (가다)", "모임에 갔어야 했는데 몸이 안 좋아서 못 갔어요.", "가다 -> 갔어야 했는데"),
    ("g09", "Từ lúc ăn trưa đã qua 3 tiếng rồi. (먹다)", "점심을 먹은 지 세 시간이 지났습니다.", "먹다 có 받침 -> 먹은 지"),
    ("g10", "Từ khi đến Hàn Quốc đã được 2 tháng rồi. (오다)", "한국에 온 지 두 달이 됐습니다.", "오다 không 받침 -> 온 지"),
    ("g11", "Từ khi sống ở Busan đã hơn 2 năm rồi. (살다)", "부산에 산 지 이 년이 넘었습니다.", "살다 lược ㄹ -> 산 지"),
    ("g12", "Từ khi khử trùng dao và thớt đã được 20 phút. (소독하다)", "칼과 도마를 소독한 지 20분이 되었어요.", "소독하다 không 받침 -> 소독한 지"),
    ("g13", "Tôi bị ngộ độc thực phẩm phải nhập viện đã 2 ngày rồi. (입원하다)", "식중독에 걸려 병원에 입원한 지 이틀이 되었어요.", "입원하다 không 받침 -> 입원한 지"),
    ("g14", "Bánh gạo làm xong quá 2~3 ngày là bắt đầu hỏng. (만들다)", "떡은 만든 지 2~3일이 지나면 상하기 시작해요.", "만들다 lược ㄹ -> 만든 지"),
    ("g15", "Sữa bảo quản lạnh cũng mở nắp quá 10 ngày là bị hỏng. (개봉하다)", "냉장 보관한 우유도 개봉한 지 10일이 지나면 부패해요.", "개봉하다 không 받침 -> 개봉한 지"),
]

# Tab 4: 14 câu bẫy chia đuôi '-았어야 / -었어야 / -했어야 했는데'
PARTICLE_ITEMS = [
    ("1", "모임에 ( ? ) 몸이 안 좋아서 못 갔어요. (가다)", "-았어야 했는데", "가다 nguyên âm ㅏ -> 갔어야 했는데"),
    ("2", "선반을 미리 ( ? ) 시간이 없었어요. (닦다)", "-았어야 했는데", "닦다 nguyên âm ㅏ -> 닦았어야 했는데"),
    ("3", "키친타월에 ( ? ) 깜빡했어요. (싸다)", "-았어야 했는데", "싸다 nguyên âm ㅏ -> 쌌어야 했는데"),
    ("4", "미리 약속을 ( ? ) 늦었어요. (잡다)", "-았어야 했는데", "잡다 nguyên âm ㅏ -> 잡았어야 했는데"),
    ("5", "물을 많이 ( ? ) 못 마셨어요. (마시다)", "-었어야 했는데", "마시다 nguyên âm ㅣ -> 마셨어야 했는데"),
    ("6", "개봉 날짜를 ( ? ) 잊어버렸어요. (쓰다)", "-었어야 했는데", "쓰다 nguyên âm ㅡ -> 썼어야 했는데"),
    ("7", "어두운 곳에 ( ? ) 죄송해요. (두다)", "-었어야 했는데", "두다 nguyên âm ㅜ -> 뒀어야 했는데"),
    ("8", "아침을 ( ? ) 바빠서 못 먹었어요. (먹다)", "-었어야 했는데", "먹다 nguyên âm ㅓ -> 먹었어야 했는데"),
    ("9", "냉장고에 ( ? ) 밖에 뒀어요. (넣다)", "-었어야 했는데", "넣다 nguyên âm ㅓ -> 넣었어야 했는데"),
    ("10", "채소를 깨끗이 ( ? ) 시간이 없었어요. (씻다)", "-었어야 했는데", "씻다 nguyên âm ㅣ -> 씻었어야 했는데"),
    ("11", "주방을 미리 ( ? ) 못 했어요. (청소하다)", "-했어야 했는데", "하다 -> 청소했어야 했는데"),
    ("12", "식재료를 미리 ( ? ) 잊어버렸어요. (주문하다)", "-했어야 했는데", "하다 -> 주문했어야 했는데"),
    ("13", "배달된 채소를 꼼꼼히 ( ? ) 못 봤어요. (검수하다)", "-했어야 했는데", "하다 -> 검수했어야 했는데"),
    ("14", "소비기한을 미리 ( ? ) 못 했어요. (확인하다)", "-했어야 했는데", "하다 -> 확인했어야 했는데"),
]

# Tab 5: 8 câu Thi thử Đọc hiểu EPS-TOPIK (khớp 100% với data.js)
READING_ITEMS = [
    ("1", "① 강판 - 채소를 갈아요.", "Hình minh họa là bàn mài (강판) dùng để mài nhỏ rau củ, trái cây -> ① 강판 - 채소를 갈아요."),
    ("2", "③ 고기를 꺼내 놓은 지 10분이 지났어요.", "③ đúng (놓다 + -은 지). ① và ② sai thì (-는 지); ④ sai bất quy tắc ㄷ (듣다 -> 들은 지)."),
    ("3", "④ 유제품", "Phô mai và bơ làm từ sữa thuộc nhóm sản phẩm từ sữa -> ④ 유제품."),
    ("4", "① 냉동 보관", "Bảo quản thịt và cá từ -18℃ trở xuống để giữ tươi lâu là bảo quản đông (ngăn đá) -> ① 냉동 보관."),
    ("5", "④ 라면의 수출액은 2024년 전까지 10억 달러를 넘기지 못했습니다.", "Đoạn văn ghi năm 2024 kim ngạch xuất khẩu mì gói lần đầu tiên (처음으로) vượt mốc 1 tỷ USD -> ④ đúng."),
    ("6", "① 떡은 만든 지 2~3일이 지나면 상해요.", "① đúng (만들다 lược ㄹ -> 만든 지). ② giữ nguyên ㄹ là sai; ③ sai thì; ④ phải là 들은 지."),
    ("7", "① 뒀어야 했는데", "Khoai tây nảy mầm không dùng được nên nói lời hối tiếc đáng lẽ phải để ở chỗ tối -> ① 뒀어야 했는데."),
    ("8", "① 해동해야", "Thịt cần rã đông (해동하다) từ từ trong tủ lạnh để ngăn vi khuẩn sinh sôi -> ① 해동해야."),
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
            safe_text("EPS-TOPIK QUYỂN 2 — BÀI 52: 음식 조리 (CHẾ BIẾN MÓN ĂN)"),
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
    pdf_path = PDF_DIR / "Dap_an_Bai_52_EPS.pdf"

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
    pdf.cell(0, 10, safe_text("PHIẾU TỔNG HỢP ĐÁP ÁN BÀI 52: 음식 조리"), align="C", new_x="LMARGIN", new_y="NEXT")
    pdf.set_font("ArialVN", "", 10.5)
    pdf.set_text_color(71, 85, 105)
    pdf.cell(0, 6, safe_text("Đầy đủ 5 phần: Nghe - Từ vựng (57 thẻ) - Phản xạ - Bẫy -았어야/-었어야/-했어야 했는데 - Đọc hiểu CBT"), align="C", new_x="LMARGIN", new_y="NEXT")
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
    section_title("PHẦN 1: LUYỆN NGHE BẢO QUẢN THỰC PHẨM & DỤNG CỤ BẾP (12 CÂU)")
    draw_table(
        ["Câu", "Đáp án đúng", "Giải thích"],
        [14, 62, 114],
        [(i + 1, f"{kr} ({vi})", exp) for i, (_, kr, vi, exp) in enumerate(LISTENING_ITEMS)],
    )

    # Phần 2
    section_title(f"PHẦN 2: NGUYÊN LIỆU, AN TOÀN THỰC PHẨM & K-FOOD ({len(VOCAB_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Tiếng Hàn", "Nghĩa tiếng Việt", "Nhóm"],
        [12, 48, 72, 58],
        [(i + 1, kr, vi, grp) for i, (_, kr, vi, grp) in enumerate(VOCAB_ITEMS)],
        font_size=8.4,
    )

    # Phần 3
    section_title(f"PHẦN 3: PHẢN XẠ '-았어야/었어야 했는데' & '-(으)ㄴ 지' ({len(GRAMMAR_ITEMS)} THẺ)")
    draw_table(
        ["STT", "Gợi ý tiếng Việt", "Câu tiếng Hàn & Giải thích"],
        [12, 72, 106],
        [(i + 1, vi, f"{kr}\n({note})") for i, (_, vi, kr, note) in enumerate(GRAMMAR_ITEMS)],
        font_size=8.4,
    )

    # Phần 4
    section_title("PHẦN 4: BẪY CHIA ĐUÔI '-았어야 / -었어야 / -했어야 했는데' (14 CÂU)")
    draw_table(
        ["Câu", "Câu hỏi", "Đáp án", "Giải thích"],
        [12, 76, 32, 70],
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
    print("DONE! Đã tạo đủ MP3 và PDF cho Bài 52.")


if __name__ == "__main__":
    main()
