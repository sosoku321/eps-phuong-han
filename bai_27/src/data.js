const LESSON_DATA = {
  meta: {
    lessonNumber: 27,
    titleKr: "한국의 기념일",
    titleVi: "Các ngày kỷ niệm của Hàn Quốc",
    pdfPath: "./assets/pdf/Dap_an_Bai_27_EPS.pdf",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai27"
  },

  // TAB 1: LUYỆN NGHE NGÀY KỶ NIỆM & NGHI LỄ (12 câu — phân bổ đều đáp án đúng 0/1/2/3)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Ngày quốc lễ",
      audio: "./assets/audio/q01.mp3",
      transcript: "삼일절",
      translation: "Ngày Phong trào Độc lập (1/3)",
      answer: "삼일절",
      options: ["삼일절", "광복절", "개천절", "한글날"],
      correctIndex: 0,
      explanation: "삼일절 là Ngày Phong trào Độc lập (1/3)."
    },
    {
      id: 2,
      level: "Cấp 1 — Ngày quốc lễ",
      audio: "./assets/audio/q02.mp3",
      transcript: "광복절",
      translation: "Ngày Giải phóng / Độc lập (15/8)",
      answer: "광복절",
      options: ["삼일절", "광복절", "한글날", "개천절"],
      correctIndex: 1,
      explanation: "광복절 là Ngày Giải phóng / Độc lập (15/8)."
    },
    {
      id: 3,
      level: "Cấp 1 — Ngày quốc lễ",
      audio: "./assets/audio/q03.mp3",
      transcript: "개천절",
      translation: "Ngày Lập quốc (3/10)",
      answer: "개천절",
      options: ["한글날", "삼일절", "개천절", "광복절"],
      correctIndex: 2,
      explanation: "개천절 là Ngày Lập quốc (3/10)."
    },
    {
      id: 4,
      level: "Cấp 1 — Ngày quốc lễ",
      audio: "./assets/audio/q04.mp3",
      transcript: "한글날",
      translation: "Ngày Hangeul (9/10)",
      answer: "한글날",
      options: ["개천절", "광복절", "어린이날", "한글날"],
      correctIndex: 3,
      explanation: "한글날 là Ngày Hangeul (9/10)."
    },
    {
      id: 5,
      level: "Cấp 2 — Ngày kỷ niệm",
      audio: "./assets/audio/q05.mp3",
      transcript: "어린이날",
      translation: "Ngày Thiếu nhi (5/5)",
      answer: "어린이날",
      options: ["어린이날", "어버이날", "스승의 날", "근로자의 날"],
      correctIndex: 0,
      explanation: "어린이날 là Ngày Thiếu nhi (5/5)."
    },
    {
      id: 6,
      level: "Cấp 2 — Ngày kỷ niệm",
      audio: "./assets/audio/q06.mp3",
      transcript: "어버이날",
      translation: "Ngày Cha mẹ (8/5)",
      answer: "어버이날",
      options: ["어린이날", "어버이날", "스승의 날", "근로자의 날"],
      correctIndex: 1,
      explanation: "어버이날 là Ngày Cha mẹ (8/5)."
    },
    {
      id: 7,
      level: "Cấp 2 — Ngày kỷ niệm",
      audio: "./assets/audio/q07.mp3",
      transcript: "근로자의 날",
      translation: "Ngày Quốc tế Lao động (1/5)",
      answer: "근로자의 날",
      options: ["스승의 날", "어린이날", "근로자의 날", "어버이날"],
      correctIndex: 2,
      explanation: "근로자의 날 là Ngày Quốc tế Lao động (1/5)."
    },
    {
      id: 8,
      level: "Cấp 2 — Ngày kỷ niệm",
      audio: "./assets/audio/q08.mp3",
      transcript: "스승의 날",
      translation: "Ngày Nhà giáo (15/5)",
      answer: "스승의 날",
      options: ["어버이날", "어린이날", "근로자의 날", "스승의 날"],
      correctIndex: 3,
      explanation: "스승의 날 là Ngày Nhà giáo (15/5)."
    },
    {
      id: 9,
      level: "Cấp 3 — Tiền mừng & viếng",
      audio: "./assets/audio/q09.mp3",
      transcript: "축의금",
      translation: "tiền mừng cưới",
      answer: "축의금",
      options: ["축의금", "조의금", "결혼식", "장례식"],
      correctIndex: 0,
      explanation: "축의금 là tiền mừng cưới / hỷ sự, khác với 조의금 (tiền phúng điếu)."
    },
    {
      id: 10,
      level: "Cấp 3 — Tiền mừng & viếng",
      audio: "./assets/audio/q10.mp3",
      transcript: "조의금",
      translation: "tiền phúng điếu",
      answer: "조의금",
      options: ["축의금", "조의금", "돌잔치", "집들이"],
      correctIndex: 1,
      explanation: "조의금 là tiền phúng điếu trong đám tang."
    },
    {
      id: 11,
      level: "Cấp 3 — Động từ nghi lễ",
      audio: "./assets/audio/q11.mp3",
      transcript: "초대하다",
      translation: "mời",
      answer: "초대하다",
      options: ["초대를 받다", "참석하다", "초대하다", "축하하다"],
      correctIndex: 2,
      explanation: "초대하다 là mời (người khác đến dự), trái nghĩa với 초대를 받다 (được mời)."
    },
    {
      id: 12,
      level: "Cấp 3 — Động từ nghi lễ",
      audio: "./assets/audio/q12.mp3",
      transcript: "초대를 받다",
      translation: "được mời",
      answer: "초대를 받다",
      options: ["초대하다", "기념하다", "위로하다", "초대를 받다"],
      correctIndex: 3,
      explanation: "초대를 받다 là nhận được lời mời."
    }
  ],

  // TAB 2: FLASHCARD QUỐC LỄ, NGÀY ĐẶC BIỆT & TỪ VỰNG EPS (53 thẻ đơn lẻ — không phiên âm [...])
  vocab: [
    // Nhóm 1: Quốc lễ & Ngày kỷ niệm (Xanh dương - 20 thẻ)
    { id: "v01", vi: "Ngày Phong trào Độc lập (1/3)", kr: "삼일절", group: "Quốc lễ & Ngày kỷ niệm", color: "blue", audio: "./assets/audio/v01.mp3" },
    { id: "v02", vi: "Ngày Giải phóng / Độc lập (15/8)", kr: "광복절", group: "Quốc lễ & Ngày kỷ niệm", color: "blue", audio: "./assets/audio/v02.mp3" },
    { id: "v03", vi: "Ngày Lập quốc (3/10)", kr: "개천절", group: "Quốc lễ & Ngày kỷ niệm", color: "blue", audio: "./assets/audio/v03.mp3" },
    { id: "v04", vi: "Ngày Hangeul (9/10)", kr: "한글날", group: "Quốc lễ & Ngày kỷ niệm", color: "blue", audio: "./assets/audio/v04.mp3" },
    { id: "v05", vi: "Ngày Quốc tế Lao động (1/5)", kr: "근로자의 날", group: "Quốc lễ & Ngày kỷ niệm", color: "blue", audio: "./assets/audio/v05.mp3" },
    { id: "v06", vi: "Ngày Thiếu nhi (5/5)", kr: "어린이날", group: "Quốc lễ & Ngày kỷ niệm", color: "blue", audio: "./assets/audio/v06.mp3" },
    { id: "v07", vi: "Ngày Cha mẹ (8/5)", kr: "어버이날", group: "Quốc lễ & Ngày kỷ niệm", color: "blue", audio: "./assets/audio/v07.mp3" },
    { id: "v08", vi: "Ngày Nhà giáo (15/5)", kr: "스승의 날", group: "Quốc lễ & Ngày kỷ niệm", color: "blue", audio: "./assets/audio/v08.mp3" },
    { id: "v09", vi: "kỷ niệm", kr: "기념하다", group: "Quốc lễ & Ngày kỷ niệm", color: "blue", audio: "./assets/audio/v09.mp3" },
    { id: "v10", vi: "treo quốc kỳ", kr: "국기를 달다", group: "Quốc lễ & Ngày kỷ niệm", color: "blue", audio: "./assets/audio/v10.mp3" },
    { id: "v11", vi: "tổ chức sự kiện", kr: "행사를 하다", group: "Quốc lễ & Ngày kỷ niệm", color: "blue", audio: "./assets/audio/v11.mp3" },
    { id: "v12", vi: "cài hoa cho (bố mẹ/thầy cô)", kr: "꽃을 달아 드리다", group: "Quốc lễ & Ngày kỷ niệm", color: "blue", audio: "./assets/audio/v12.mp3" },
    { id: "v13", vi: "bày tỏ tấm lòng / sự biết ơn", kr: "마음을 전하다", group: "Quốc lễ & Ngày kỷ niệm", color: "blue", audio: "./assets/audio/v13.mp3" },
    { id: "v14", vi: "tặng quà (cho bạn/người nhỏ hơn)", kr: "선물을 주다", group: "Quốc lễ & Ngày kỷ niệm", color: "blue", audio: "./assets/audio/v14.mp3" },
    { id: "v15", vi: "biếu quà (cho người lớn)", kr: "선물을 드리다", group: "Quốc lễ & Ngày kỷ niệm", color: "blue", audio: "./assets/audio/v15.mp3" },
    { id: "v16", vi: "ngày này", kr: "이날", group: "Quốc lễ & Ngày kỷ niệm", color: "blue", audio: "./assets/audio/v16.mp3" },
    { id: "v17", vi: "sự biết ơn", kr: "감사", group: "Quốc lễ & Ngày kỷ niệm", color: "blue", audio: "./assets/audio/v17.mp3" },
    { id: "v18", vi: "nhỏ tuổi", kr: "어리다", group: "Quốc lễ & Ngày kỷ niệm", color: "blue", audio: "./assets/audio/v18.mp3" },
    { id: "v19", vi: "cháu (con của anh chị em)", kr: "조카", group: "Quốc lễ & Ngày kỷ niệm", color: "blue", audio: "./assets/audio/v19.mp3" },
    { id: "v20", vi: "độc lập", kr: "독립", group: "Quốc lễ & Ngày kỷ niệm", color: "blue", audio: "./assets/audio/v20.mp3" },

    // Nhóm 2: Ngày đặc biệt trong đời (Xanh lá - 21 thẻ)
    { id: "v21", vi: "thôi nôi (1 tuổi)", kr: "돌", group: "Ngày đặc biệt trong đời", color: "green", audio: "./assets/audio/v21.mp3" },
    { id: "v22", vi: "tiệc thôi nôi", kr: "돌잔치", group: "Ngày đặc biệt trong đời", color: "green", audio: "./assets/audio/v22.mp3" },
    { id: "v23", vi: "lễ mừng thọ 60 tuổi (từ phổ biến)", kr: "환갑", group: "Ngày đặc biệt trong đời", color: "green", audio: "./assets/audio/v23.mp3" },
    { id: "v24", vi: "lễ mừng thọ 60 tuổi (cách gọi khác)", kr: "회갑", group: "Ngày đặc biệt trong đời", color: "green", audio: "./assets/audio/v24.mp3" },
    { id: "v25", vi: "lễ mừng thọ 70 tuổi", kr: "칠순", group: "Ngày đặc biệt trong đời", color: "green", audio: "./assets/audio/v25.mp3" },
    { id: "v26", vi: "lễ cưới", kr: "결혼식", group: "Ngày đặc biệt trong đời", color: "green", audio: "./assets/audio/v26.mp3" },
    { id: "v27", vi: "tiền mừng cưới", kr: "축의금", group: "Ngày đặc biệt trong đời", color: "green", audio: "./assets/audio/v27.mp3" },
    { id: "v28", vi: "đám tang", kr: "장례식", group: "Ngày đặc biệt trong đời", color: "green", audio: "./assets/audio/v28.mp3" },
    { id: "v29", vi: "tiền phúng điếu", kr: "조의금", group: "Ngày đặc biệt trong đời", color: "green", audio: "./assets/audio/v29.mp3" },
    { id: "v30", vi: "mời", kr: "초대하다", group: "Ngày đặc biệt trong đời", color: "green", audio: "./assets/audio/v30.mp3" },
    { id: "v31", vi: "được mời", kr: "초대를 받다", group: "Ngày đặc biệt trong đời", color: "green", audio: "./assets/audio/v31.mp3" },
    { id: "v32", vi: "tham dự", kr: "참석하다", group: "Ngày đặc biệt trong đời", color: "green", audio: "./assets/audio/v32.mp3" },
    { id: "v33", vi: "chúc mừng", kr: "축하하다", group: "Ngày đặc biệt trong đời", color: "green", audio: "./assets/audio/v33.mp3" },
    { id: "v34", vi: "đồng nghiệp", kr: "동료", group: "Ngày đặc biệt trong đời", color: "green", audio: "./assets/audio/v34.mp3" },
    { id: "v35", vi: "tiệc, yến tiệc", kr: "잔치", group: "Ngày đặc biệt trong đời", color: "green", audio: "./assets/audio/v35.mp3" },
    { id: "v36", vi: "em bé", kr: "아기", group: "Ngày đặc biệt trong đời", color: "green", audio: "./assets/audio/v36.mp3" },
    { id: "v37", vi: "thứ nhất", kr: "첫 번째", group: "Ngày đặc biệt trong đời", color: "green", audio: "./assets/audio/v37.mp3" },
    { id: "v38", vi: "đồ chơi", kr: "장난감", group: "Ngày đặc biệt trong đời", color: "green", audio: "./assets/audio/v38.mp3" },
    { id: "v39", vi: "nhẫn vàng", kr: "금반지", group: "Ngày đặc biệt trong đời", color: "green", audio: "./assets/audio/v39.mp3" },
    { id: "v40", vi: "vẫn chưa", kr: "아직", group: "Ngày đặc biệt trong đời", color: "green", audio: "./assets/audio/v40.mp3" },
    { id: "v41", vi: "tiệc tân gia", kr: "집들이", group: "Ngày đặc biệt trong đời", color: "green", audio: "./assets/audio/v41.mp3" },

    // Nhóm 3: Từ vựng EPS bổ sung (Vàng cam - 12 thẻ)
    { id: "v42", vi: "ngày nghỉ lễ theo pháp luật", kr: "법정공휴일", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v42.mp3" },
    { id: "v43", vi: "lễ kỷ niệm", kr: "기념식", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v43.mp3" },
    { id: "v44", vi: "sự kiện / lễ chào mừng", kr: "경축 행사", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v44.mp3" },
    { id: "v45", vi: "treo quốc kỳ (từ trang trọng)", kr: "국기를 게양하다", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v45.mp3" },
    { id: "v46", vi: "nghi lễ vòng đời", kr: "일생의례", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v46.mp3" },
    { id: "v47", vi: "hôn lễ truyền thống", kr: "전통 혼례", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v47.mp3" },
    { id: "v48", vi: "lễ lạy chào nhà chồng sau lễ cưới", kr: "폐백", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v48.mp3" },
    { id: "v49", vi: "khách đến viếng đám tang", kr: "조문객", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v49.mp3" },
    { id: "v50", vi: "phút mặc niệm", kr: "묵념", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v50.mp3" },
    { id: "v51", vi: "an ủi, chia buồn", kr: "위로하다", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v51.mp3" },
    { id: "v52", vi: "ngày giỗ", kr: "기일", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v52.mp3" },
    { id: "v53", vi: "cúng giỗ", kr: "제사를 지내다", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v53.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-는' & '-아/어 봤다' (15 thẻ — mặt trước KHÔNG ghi chú thích quy tắc)
  grammar: [
    {
      id: "g01",
      branch: "neun",
      branchLabel: "Định ngữ động từ -는",
      prompt: "Người đang chụp ảnh ở đằng kia là Wangmin. (찍다)",
      answer: "저기에서 사진을 찍는 사람이 왕민 씨예요.",
      note: "찍다 là động từ → + 는.",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: "g02",
      branch: "neun",
      branchLabel: "Định ngữ động từ -는",
      prompt: "Ngày Nhà giáo là ngày bày tỏ lòng biết ơn tới thầy cô. (전하다)",
      answer: "스승의 날은 선생님께 감사의 마음을 전하는 날이에요.",
      note: "전하다 là động từ → + 는.",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: "g03",
      branch: "neun",
      branchLabel: "Định ngữ động từ -는",
      prompt: "Tôi làm công việc chế tạo đồ nội thất. (만들다)",
      answer: "저는 가구 만드는 일을 해요.",
      note: "만들다 có 받침 ㄹ → bỏ ㄹ + 는.",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: "g04",
      branch: "neun",
      branchLabel: "Định ngữ động từ -는",
      prompt: "Đây là công ty nơi Dara làm việc. (일하다)",
      answer: "여기는 다라 씨가 일하는 회사예요.",
      note: "일하다 là động từ → + 는.",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: "g05",
      branch: "neun",
      branchLabel: "Định ngữ động từ -는",
      prompt: "Bộ phim Phukham xem là phim Hàn Quốc. (보다)",
      answer: "푸캄 씨가 보는 영화는 한국 영화예요.",
      note: "보다 là động từ → + 는.",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: "g06",
      branch: "neun",
      branchLabel: "Định ngữ động từ -는",
      prompt: "Tôi sẽ gửi quà cho người bạn sống ở Việt Nam. (살다)",
      answer: "베트남에 사는 친구에게 선물을 보낼 거예요.",
      note: "살다 có 받침 ㄹ → bỏ ㄹ + 는.",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: "g07",
      branch: "neun",
      branchLabel: "Định ngữ động từ -는",
      prompt: "Bản nhạc đang nghe bây giờ là K-pop. (듣다)",
      answer: "지금 듣는 음악은 K-팝이에요.",
      note: "듣다 gặp ㄴ giữ nguyên ㄷ → 듣는.",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: "g08",
      branch: "batda",
      branchLabel: "Kinh nghiệm -아/어 봤다",
      prompt: "Tôi đã từng đi đám cưới của đồng nghiệp. (가다)",
      answer: "회사 동료의 결혼식에 가 봤어요.",
      note: "가다 có nguyên âm ㅏ → 가 봤어요.",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: "g09",
      branch: "batda",
      branchLabel: "Kinh nghiệm -아/어 봤다",
      prompt: "Tôi đã từng nhận tư vấn ở trung tâm hỗ trợ lao động nước ngoài. (받다)",
      answer: "외국인노동자지원센터에서 상담을 받아 봤어요.",
      note: "받다 có nguyên âm ㅏ → 받아 봤어요.",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: "g10",
      branch: "batda",
      branchLabel: "Kinh nghiệm -아/어 봤다",
      prompt: "Trước đây tôi từng dùng dịch vụ phiên dịch, rất tiện. (이용하다)",
      answer: "예전에 통역 서비스를 이용해 봤는데 정말 편리했어요.",
      note: "Đuôi 하다 → 이용해 봤는데.",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: "g11",
      branch: "batda",
      branchLabel: "Kinh nghiệm -아/어 봤다",
      prompt: "Bạn đã từng tham gia cuộc thi hát cho lao động nước ngoài chưa? (나가다)",
      answer: "외국인 근로자 노래자랑에 나가 봤어요?",
      note: "나가다 có nguyên âm ㅏ → 나가 봤어요.",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: "g12",
      branch: "batda",
      branchLabel: "Kinh nghiệm -아/어 봤다",
      prompt: "Lần đầu tiên ở Hàn tôi đã thử chơi bowling. (치다)",
      answer: "한국에서 처음 볼링을 쳐 봤어요.",
      note: "치다 có nguyên âm ㅣ → 쳐 봤어요.",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: "g13",
      branch: "batda",
      branchLabel: "Kinh nghiệm -아/어 봤다",
      prompt: "Tôi đã từng làm bulgogi ở ký túc xá. (만들다)",
      answer: "기숙사에서 불고기를 만들어 봤어요.",
      note: "만들다 có nguyên âm ㅡ → 만들어 봤어요.",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: "g14",
      branch: "batda",
      branchLabel: "Kinh nghiệm -아/어 봤다",
      prompt: "Tôi đã thử gửi tin nhắn bằng tiếng Hàn. (보내다)",
      answer: "한국어로 메시지를 보내 봤어요.",
      note: "보내다 có nguyên âm ㅐ → 보내 봤어요.",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: "g15",
      branch: "batda",
      branchLabel: "Kinh nghiệm -아/어 봤다",
      prompt: "Tôi chưa từng làm kim chi. (만들다)",
      answer: "아직 김치를 못 만들어 봤어요.",
      note: "Phủ định kinh nghiệm với 못 -아/어 봤다.",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: BẪY CHIA KINH NGHIỆM '-아/어/해 봤다' (14 câu — 3 nút chọn lớn)
  particles: [
    {
      id: 1,
      sentence: "한국에서 2년 동안 ( ? ).",
      hintVi: "살다",
      options: ["-아 봤다", "-어 봤다", "-해 봤다"],
      answer: "-아 봤다",
      explanation: "살다 có nguyên âm ㅏ → 살아 봤다."
    },
    {
      id: 2,
      sentence: "동료의 결혼식에 ( ? ).",
      hintVi: "가다",
      options: ["-아 봤다", "-어 봤다", "-해 봤다"],
      answer: "-아 봤다",
      explanation: "가다 có nguyên âm ㅏ → 가 봤다."
    },
    {
      id: 3,
      sentence: "한국어를 ( ? ).",
      hintVi: "배우다",
      options: ["-아 봤다", "-어 봤다", "-해 봤다"],
      answer: "-어 봤다",
      explanation: "배우다 có nguyên âm ㅜ → 배워 봤다."
    },
    {
      id: 4,
      sentence: "경복궁을 ( ? ).",
      hintVi: "구경하다",
      options: ["-아 봤다", "-어 봤다", "-해 봤다"],
      answer: "-해 봤다",
      explanation: "구경하다 → 구경해 봤다."
    },
    {
      id: 5,
      sentence: "통역 서비스를 ( ? ).",
      hintVi: "이용하다",
      options: ["-아 봤다", "-어 봤다", "-해 봤다"],
      answer: "-해 봤다",
      explanation: "이용하다 → 이용해 봤다."
    },
    {
      id: 6,
      sentence: "기숙사에서 불고기를 ( ? ).",
      hintVi: "만들다",
      options: ["-아 봤다", "-어 봤다", "-해 봤다"],
      answer: "-어 봤다",
      explanation: "만들다 có nguyên âm ㅡ → 만들어 봤다."
    },
    {
      id: 7,
      sentence: "한국에서 처음 볼링을 ( ? ).",
      hintVi: "치다",
      options: ["-아 봤다", "-어 봤다", "-해 봤다"],
      answer: "-어 봤다",
      explanation: "치다 có nguyên âm ㅣ → 쳐 봤다."
    },
    {
      id: 8,
      sentence: "상담센터에서 상담을 ( ? ).",
      hintVi: "받다",
      options: ["-아 봤다", "-어 봤다", "-해 봤다"],
      answer: "-아 봤다",
      explanation: "받다 có nguyên âm ㅏ → 받아 봤다."
    },
    {
      id: 9,
      sentence: "노래자랑 대회에 ( ? ).",
      hintVi: "나가다",
      options: ["-아 봤다", "-어 봤다", "-해 봤다"],
      answer: "-아 봤다",
      explanation: "나가다 có nguyên âm ㅏ → 나가 봤다."
    },
    {
      id: 10,
      sentence: "삼계탕을 ( ? ).",
      hintVi: "먹다",
      options: ["-아 봤다", "-어 봤다", "-해 봤다"],
      answer: "-어 봤다",
      explanation: "먹다 có nguyên âm ㅓ → 먹어 봤다."
    },
    {
      id: 11,
      sentence: "한국어로 메시지를 ( ? ).",
      hintVi: "보내다",
      options: ["-아 봤다", "-어 봤다", "-해 봤다"],
      answer: "-어 봤다",
      explanation: "보내다 có nguyên âm ㅐ → 보내 봤다."
    },
    {
      id: 12,
      sentence: "자원 봉사를 ( ? ).",
      hintVi: "하다",
      options: ["-아 봤다", "-어 봤다", "-해 봤다"],
      answer: "-해 봤다",
      explanation: "하다 → 해 봤다."
    },
    {
      id: 13,
      sentence: "친구 집에서 같이 ( ? ).",
      hintVi: "놀다",
      options: ["-아 봤다", "-어 봤다", "-해 봤다"],
      answer: "-아 봤다",
      explanation: "놀다 có nguyên âm ㅗ → 놀아 봤다."
    },
    {
      id: 14,
      sentence: "한복을 ( ? ).",
      hintVi: "입다",
      options: ["-아 봤다", "-어 봤다", "-해 봤다"],
      answer: "-어 봤다",
      explanation: "입다 có nguyên âm ㅣ → 입어 봤다."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT — câu 1–5 trang 318 giáo trình)
  reading: [
    {
      id: 1,
      prompt: "다음 단어와 관계있는 것은 무엇입니까?",
      passage: "한글날",
      options: [
        "① 집안일",
        "② 조리법",
        "③ 국경일",
        "④ 여행지"
      ],
      correctIndex: 2,
      explanation: "③ 국경일 đúng — 한글날 (Ngày Hangeul) là một ngày quốc lễ (국경일) của Hàn Quốc."
    },
    {
      id: 2,
      prompt: "다음 중 문법에 맞는 문장을 고르십시오.",
      passage: "",
      options: [
        "① 저는 따뜻하는 봄이 좋아요.",
        "② 자주 만들는 음식이 뭐예요?",
        "③ 제일 가깝은 약국이 어디예요?",
        "④ 지금 듣는 음악은 K-팝이에요."
      ],
      correctIndex: 3,
      explanation: "④ đúng vì 듣다 là động từ cộng -는 → 듣는. ① sai (따뜻한), ② sai (만드는), ③ sai (가까운)."
    },
    {
      id: 3,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "저는 얼마 전에 이사를 했습니다. 이제 집 정리가 끝나서 주말에 ( &nbsp;&nbsp;&nbsp;&nbsp; ) 동료들을 집으로 초대해서 즐거운 시간을 보내고 싶습니다.",
      vocab: [
        { kr: "얼마 전에", vi: "cách đây không lâu" },
        { kr: "집 정리가 끝나다", vi: "dọn dẹp nhà cửa xong" },
        { kr: "집들이", vi: "tiệc tân gia" },
        { kr: "초대하다", vi: "mời" }
      ],
      options: [
        "① 집에서 쉴 수 없습니다",
        "② 집들이를 하려고 합니다",
        "③ 청소해야 할 곳이 많습니다",
        "④ 이사할 집을 보러 갔습니다"
      ],
      correctIndex: 1,
      explanation: "② 집들이를 하려고 합니다 đúng — dọn xong nhà rồi nên cuối tuần định tổ chức tiệc tân gia (집들이) và mời đồng nghiệp tới chơi."
    },
    {
      id: 4,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "오늘은 어버이날입니다. 한국에서는 오늘 부모님께 꽃을 달아 드리고 선물도 드립니다. 부모님을 뵈러 가는 동료들을 보니 ( &nbsp;&nbsp;&nbsp;&nbsp; ).",
      vocab: [
        { kr: "어버이날", vi: "Ngày Cha mẹ" },
        { kr: "꽃을 달아 드리다", vi: "cài hoa cho (bố mẹ)" },
        { kr: "뵈러 가다", vi: "đi thăm (bề trên)" },
        { kr: "생각이 나다", vi: "nhớ đến, nghĩ đến" }
      ],
      options: [
        "① 선물을 사고 싶습니다",
        "② 열심히 일할 것 같습니다",
        "③ 부모님이 오시기로 했습니다",
        "④ 부모님 생각이 많이 났습니다"
      ],
      correctIndex: 3,
      explanation: "④ 부모님 생각이 많이 났습니다 đúng — nhìn đồng nghiệp đi thăm bố mẹ vào Ngày Cha mẹ nên nhớ đến bố mẹ rất nhiều."
    },
    {
      id: 5,
      prompt: "다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "국경일은 역사적으로 뜻깊은 날을 기념하거나 경축하기 위해 나라에서 정한 날입니다. 한국의 국경일에는 삼일절, 제헌절, 광복절, 개천절, 한글날이 있습니다. 제헌절을 제외한 다른 국경일은 법정공휴일로 지정되어 있으며, 각종 기념식과 경축 행사가 열립니다. 가정에서는 기쁨을 함께하기 위하여 국기를 게양합니다.",
      vocab: [
        { kr: "뜻깊다", vi: "sâu sắc, có ý nghĩa" },
        { kr: "경축하다", vi: "chào mừng, chúc mừng" },
        { kr: "제외하다", vi: "ngoại trừ" },
        { kr: "법정공휴일", vi: "ngày nghỉ lễ theo pháp luật" },
        { kr: "게양하다", vi: "treo (quốc kỳ)" }
      ],
      translation: "Ngày quốc lễ là ngày do nhà nước quy định nhằm kỷ niệm hoặc chào mừng những ngày có ý nghĩa sâu sắc về mặt lịch sử. Các ngày quốc lễ của Hàn Quốc gồm có 삼일절, 제헌절, 광복절, 개천절, 한글날. Ngoại trừ 제헌절, các ngày quốc lễ còn lại đều được quy định là ngày nghỉ lễ theo pháp luật, và nhiều lễ kỷ niệm cùng sự kiện chào mừng được tổ chức. Tại các gia đình, người ta treo quốc kỳ để cùng chung niềm vui.",
      options: [
        "① 국경일은 모두 공휴일입니다.",
        "② 한국에는 매달 국경일이 있습니다.",
        "③ 국경일은 개인이 정한 특별한 날입니다.",
        "④ 국경일을 기념하기 위해 경축 행사를 합니다."
      ],
      correctIndex: 3,
      explanation: "④ đúng vì đoạn văn nói để kỷ niệm các ngày quốc lễ, nhiều lễ kỷ niệm và sự kiện chào mừng (경축 행사) được tổ chức. ① sai (trừ 제헌절), ③ sai (do nhà nước quy định)."
    },
    {
      id: 6,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "동료의 아기 돌잔치에 ( &nbsp;&nbsp;&nbsp;&nbsp; ) 아주 재미있었습니다.",
      vocab: [
        { kr: "돌잔치", vi: "tiệc thôi nôi (1 tuổi)" }
      ],
      options: [
        "① 가 봤는데",
        "② 가는 데",
        "③ 갈 텐데",
        "④ 가면"
      ],
      correctIndex: 0,
      explanation: "① 가 봤는데 đúng — đã từng đi dự tiệc thôi nôi của con đồng nghiệp và thấy rất vui."
    },
    {
      id: 7,
      prompt: "다음 중 문법에 맞는 문장을 고르십시오.",
      passage: "",
      options: [
        "① 자주 만드는 음식이 뭐예요?",
        "② 베트남에 살는 친구에게 편지를 썼어요.",
        "③ 오늘은 날씨가 정말 춥는 날이에요.",
        "④ 저 사람은 예쁘는 옷을 입었어요."
      ],
      correctIndex: 0,
      explanation: "① đúng vì 만들다 bỏ ㄹ cộng -는 → 만드는. ② sai (살다 → 사는), ③ sai (춥다 là tính từ → 추운), ④ sai (예쁘다 là tính từ → 예쁜)."
    },
    {
      id: 8,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "한국에서는 결혼식에 갈 때 축하하는 마음으로 ( &nbsp;&nbsp;&nbsp;&nbsp; )을/를 준비합니다.",
      vocab: [
        { kr: "축하하다", vi: "chúc mừng" },
        { kr: "축의금", vi: "tiền mừng cưới" },
        { kr: "조의금", vi: "tiền phúng điếu" }
      ],
      options: [
        "① 축의금",
        "② 조의금",
        "③ 처방전",
        "④ 번호표"
      ],
      correctIndex: 0,
      explanation: "① 축의금 đúng — khi đi đám cưới (결혼식), người ta chuẩn bị tiền mừng cưới (축의금) để chúc mừng."
    }
  ]
};
