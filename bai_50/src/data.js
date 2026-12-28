const LESSON_DATA = {
  meta: {
    lessonNumber: 50,
    titleKr: "산림자원 조성",
    titleVi: "Phát triển & Quản lý tài nguyên rừng",
    pdfPath: "./assets/pdf/Dap_an_Bai_50_EPS.pdf",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai50"
  },

  // TAB 1: LUYỆN NGHE BÓ BẦU CÂY & KHAI THÁC GỖ (12 câu — phân bổ đều đáp án đúng 0/1/2/3)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Bước khai thác gỗ",
      audio: "./assets/audio/q01.mp3",
      transcript: "벌목",
      translation: "đốn hạ cây",
      answer: "벌목",
      options: ["벌목", "조재", "집재", "운재"],
      correctIndex: 0,
      explanation: "벌목 là công việc đốn hạ cây trong rừng (숲의 나무를 베요)."
    },
    {
      id: 2,
      level: "Cấp 1 — Bước khai thác gỗ",
      audio: "./assets/audio/q02.mp3",
      transcript: "조재",
      translation: "cắt tỉa cành và cắt khúc gỗ",
      answer: "조재",
      options: ["벌목", "조재", "집재", "운재"],
      correctIndex: 1,
      explanation: "조재 là cắt tỉa cành và cắt khúc gỗ (나무를 다듬고 잘라요)."
    },
    {
      id: 3,
      level: "Cấp 1 — Bước khai thác gỗ",
      audio: "./assets/audio/q03.mp3",
      transcript: "집재",
      translation: "gom gỗ tròn về một chỗ",
      answer: "집재",
      options: ["벌목", "조재", "집재", "운재"],
      correctIndex: 2,
      explanation: "집재 là gom gỗ tròn về một chỗ (원목을 한곳에 모아요)."
    },
    {
      id: 4,
      level: "Cấp 1 — Bước khai thác gỗ",
      audio: "./assets/audio/q04.mp3",
      transcript: "운재",
      translation: "vận chuyển gỗ tròn sang nơi khác",
      answer: "운재",
      options: ["벌목", "조재", "집재", "운재"],
      correctIndex: 3,
      explanation: "운재 là vận chuyển gỗ tròn sang nơi khác (원목을 다른 곳으로 옮겨요)."
    },
    {
      id: 5,
      level: "Cấp 2 — Địa điểm khai thác",
      audio: "./assets/audio/q05.mp3",
      transcript: "벌채지",
      translation: "khu vực đốn hạ cây",
      answer: "벌채지",
      options: ["벌채지", "집재장", "양식장", "선탄장"],
      correctIndex: 0,
      explanation: "벌채지 là khu vực đốn hạ cây, khác với 집재장 (bãi tập kết gỗ)."
    },
    {
      id: 6,
      level: "Cấp 2 — Địa điểm khai thác",
      audio: "./assets/audio/q06.mp3",
      transcript: "집재장",
      translation: "bãi tập kết gỗ",
      answer: "집재장",
      options: ["벌채지", "집재장", "선탄장", "갱구"],
      correctIndex: 1,
      explanation: "집재장 là bãi tập kết gỗ sau khi khai thác."
    },
    {
      id: 7,
      level: "Cấp 2 — Dụng cụ bó bầu & cắt tỉa",
      audio: "./assets/audio/q07.mp3",
      transcript: "뿌리 가위",
      translation: "kéo cắt rễ",
      answer: "뿌리 가위",
      options: ["톱", "체인톱", "뿌리 가위", "마대"],
      correctIndex: 2,
      explanation: "뿌리 가위 là kéo cắt rễ dùng để tỉa rễ tơ (잔뿌리)."
    },
    {
      id: 8,
      level: "Cấp 2 — Dụng cụ bó bầu & cắt tỉa",
      audio: "./assets/audio/q08.mp3",
      transcript: "체인톱",
      translation: "cưa xích",
      answer: "체인톱",
      options: ["톱", "뿌리 가위", "말뚝", "체인톱"],
      correctIndex: 3,
      explanation: "체인톱 là cưa xích dùng để đốn hạ và cắt khúc cây lớn."
    },
    {
      id: 9,
      level: "Cấp 3 — Vật tư bó bầu cây",
      audio: "./assets/audio/q09.mp3",
      transcript: "마대",
      translation: "bao bố / vải bao tải",
      answer: "마대",
      options: ["마대", "밴드", "분", "말뚝"],
      correctIndex: 0,
      explanation: "마대 là bao bố / vải bao tải dùng để quấn bầu đất rễ cây một vòng trước khi buộc dây đai."
    },
    {
      id: 10,
      level: "Cấp 3 — Vật tư bó bầu cây",
      audio: "./assets/audio/q10.mp3",
      transcript: "밴드",
      translation: "dây đai buộc bầu",
      answer: "밴드",
      options: ["마대", "밴드", "잔뿌리", "말뚝"],
      correctIndex: 1,
      explanation: "밴드 là dây đai quấn nhiều vòng cố định bầu rễ cây (분)."
    },
    {
      id: 11,
      level: "Cấp 3 — Máy móc lâm nghiệp",
      audio: "./assets/audio/q11.mp3",
      transcript: "소형 굴착기",
      translation: "máy xúc nhỏ",
      answer: "소형 굴착기",
      options: ["하베스터", "톱", "소형 굴착기", "체인톱"],
      correctIndex: 2,
      explanation: "소형 굴착기 là máy xúc nhỏ dùng đào đất bứng cây (굴취)."
    },
    {
      id: 12,
      level: "Cấp 3 — Máy móc lâm nghiệp",
      audio: "./assets/audio/q12.mp3",
      transcript: "하베스터",
      translation: "máy khai thác gỗ liên hợp",
      answer: "하베스터",
      options: ["소형 굴착기", "체인톱", "마대", "하베스터"],
      correctIndex: 3,
      explanation: "하베스터 là máy khai thác gỗ liên hợp cỡ lớn."
    }
  ],

  // TAB 2: FLASHCARD BÓ BẦU, KHAI THÁC GỖ & TỪ VỰNG EPS (43 thẻ đơn lẻ, không phiên âm)
  vocab: [
    // Đào bứng & Bó bầu cây (18 thẻ) — blue
    { id: "v01", kr: "줄기", vi: "thân cây", group: "Đào bứng & Bó bầu cây", color: "blue", audio: "./assets/audio/v01.mp3" },
    { id: "v02", kr: "잎", vi: "lá cây", group: "Đào bứng & Bó bầu cây", color: "blue", audio: "./assets/audio/v02.mp3" },
    { id: "v03", kr: "가지", vi: "cành cây", group: "Đào bứng & Bó bầu cây", color: "blue", audio: "./assets/audio/v03.mp3" },
    { id: "v04", kr: "뿌리", vi: "rễ cây", group: "Đào bứng & Bó bầu cây", color: "blue", audio: "./assets/audio/v04.mp3" },
    { id: "v05", kr: "톱", vi: "cái cưa", group: "Đào bứng & Bó bầu cây", color: "blue", audio: "./assets/audio/v05.mp3" },
    { id: "v06", kr: "뿌리 가위", vi: "kéo cắt rễ", group: "Đào bứng & Bó bầu cây", color: "blue", audio: "./assets/audio/v06.mp3" },
    { id: "v07", kr: "마대", vi: "bao bố / vải bao tải quấn bầu", group: "Đào bứng & Bó bầu cây", color: "blue", audio: "./assets/audio/v07.mp3" },
    { id: "v08", kr: "소형 굴착기", vi: "máy xúc nhỏ", group: "Đào bứng & Bó bầu cây", color: "blue", audio: "./assets/audio/v08.mp3" },
    { id: "v09", kr: "밴드", vi: "dây đai buộc bầu", group: "Đào bứng & Bó bầu cây", color: "blue", audio: "./assets/audio/v09.mp3" },
    { id: "v10", kr: "아랫부분", vi: "phần dưới", group: "Đào bứng & Bó bầu cây", color: "blue", audio: "./assets/audio/v10.mp3" },
    { id: "v11", kr: "표시하다", vi: "đánh dấu", group: "Đào bứng & Bó bầu cây", color: "blue", audio: "./assets/audio/v11.mp3" },
    { id: "v12", kr: "잔뿌리", vi: "rễ tơ, rễ phụ", group: "Đào bứng & Bó bầu cây", color: "blue", audio: "./assets/audio/v12.mp3" },
    { id: "v13", kr: "분", vi: "bầu đất ở rễ cây", group: "Đào bứng & Bó bầu cây", color: "blue", audio: "./assets/audio/v13.mp3" },
    { id: "v14", kr: "둥글다", vi: "tròn", group: "Đào bứng & Bó bầu cây", color: "blue", audio: "./assets/audio/v14.mp3" },
    { id: "v15", kr: "감다", vi: "quấn, bọc", group: "Đào bứng & Bó bầu cây", color: "blue", audio: "./assets/audio/v15.mp3" },
    { id: "v16", kr: "쏟다", vi: "làm đổ, làm tràn", group: "Đào bứng & Bó bầu cây", color: "blue", audio: "./assets/audio/v16.mp3" },
    { id: "v17", kr: "풀리다", vi: "bị tuột, lỏng", group: "Đào bứng & Bó bầu cây", color: "blue", audio: "./assets/audio/v17.mp3" },
    { id: "v18", kr: "부러뜨리다", vi: "làm gãy", group: "Đào bứng & Bó bầu cây", color: "blue", audio: "./assets/audio/v18.mp3" },

    // Đốn hạ & Khai thác gỗ (13 thẻ) — green
    { id: "v19", kr: "벌목", vi: "đốn hạ cây", group: "Đốn hạ & Khai thác gỗ", color: "green", audio: "./assets/audio/v19.mp3" },
    { id: "v20", kr: "조재", vi: "cắt tỉa cành và cắt khúc gỗ", group: "Đốn hạ & Khai thác gỗ", color: "green", audio: "./assets/audio/v20.mp3" },
    { id: "v21", kr: "집재", vi: "gom gỗ về một chỗ", group: "Đốn hạ & Khai thác gỗ", color: "green", audio: "./assets/audio/v21.mp3" },
    { id: "v22", kr: "운재", vi: "vận chuyển gỗ sang nơi khác", group: "Đốn hạ & Khai thác gỗ", color: "green", audio: "./assets/audio/v22.mp3" },
    { id: "v23", kr: "체인톱", vi: "cưa xích", group: "Đốn hạ & Khai thác gỗ", color: "green", audio: "./assets/audio/v23.mp3" },
    { id: "v24", kr: "하베스터", vi: "máy khai thác gỗ liên hợp", group: "Đốn hạ & Khai thác gỗ", color: "green", audio: "./assets/audio/v24.mp3" },
    { id: "v25", kr: "가지를 치다", vi: "tỉa cành", group: "Đốn hạ & Khai thác gỗ", color: "green", audio: "./assets/audio/v25.mp3" },
    { id: "v26", kr: "토막을 내다", vi: "cắt thành từng khúc", group: "Đốn hạ & Khai thác gỗ", color: "green", audio: "./assets/audio/v26.mp3" },
    { id: "v27", kr: "챙기다", vi: "chuẩn bị, mang theo", group: "Đốn hạ & Khai thác gỗ", color: "green", audio: "./assets/audio/v27.mp3" },
    { id: "v28", kr: "말뚝", vi: "cọc gỗ", group: "Đốn hạ & Khai thác gỗ", color: "green", audio: "./assets/audio/v28.mp3" },
    { id: "v29", kr: "톱질하다", vi: "cưa gỗ", group: "Đốn hạ & Khai thác gỗ", color: "green", audio: "./assets/audio/v29.mp3" },
    { id: "v30", kr: "벌채지", vi: "khu vực đốn hạ cây", group: "Đốn hạ & Khai thác gỗ", color: "green", audio: "./assets/audio/v30.mp3" },
    { id: "v31", kr: "집재장", vi: "bãi tập kết gỗ", group: "Đốn hạ & Khai thác gỗ", color: "green", audio: "./assets/audio/v31.mp3" },

    // Tài nguyên rừng & EPS bổ sung (12 thẻ) — orange
    { id: "v32", kr: "굴취", vi: "đào bứng cây", group: "Tài nguyên rừng & EPS bổ sung", color: "orange", audio: "./assets/audio/v32.mp3" },
    { id: "v33", kr: "원목", vi: "gỗ tròn (gỗ nguyên cây)", group: "Tài nguyên rừng & EPS bổ sung", color: "orange", audio: "./assets/audio/v33.mp3" },
    { id: "v34", kr: "식목일", vi: "Ngày trồng cây (5/4)", group: "Tài nguyên rừng & EPS bổ sung", color: "orange", audio: "./assets/audio/v34.mp3" },
    { id: "v35", kr: "그린벨트", vi: "vành đai xanh", group: "Tài nguyên rừng & EPS bổ sung", color: "orange", audio: "./assets/audio/v35.mp3" },
    { id: "v36", kr: "산림보호구역", vi: "khu vực bảo vệ rừng", group: "Tài nguyên rừng & EPS bổ sung", color: "orange", audio: "./assets/audio/v36.mp3" },
    { id: "v37", kr: "산림청", vi: "Cục Lâm nghiệp", group: "Tài nguyên rừng & EPS bổ sung", color: "orange", audio: "./assets/audio/v37.mp3" },
    { id: "v38", kr: "목재", vi: "gỗ (vật liệu gỗ)", group: "Tài nguyên rừng & EPS bổ sung", color: "orange", audio: "./assets/audio/v38.mp3" },
    { id: "v39", kr: "임산물", vi: "lâm sản", group: "Tài nguyên rừng & EPS bổ sung", color: "orange", audio: "./assets/audio/v39.mp3" },
    { id: "v40", kr: "서식지", vi: "môi trường sống", group: "Tài nguyên rừng & EPS bổ sung", color: "orange", audio: "./assets/audio/v40.mp3" },
    { id: "v41", kr: "생물 다양성", vi: "đa dạng sinh học", group: "Tài nguyên rừng & EPS bổ sung", color: "orange", audio: "./assets/audio/v41.mp3" },
    { id: "v42", kr: "불법 벌목", vi: "chặt phá rừng trái phép", group: "Tài nguyên rừng & EPS bổ sung", color: "orange", audio: "./assets/audio/v42.mp3" },
    { id: "v43", kr: "산불", vi: "cháy rừng", group: "Tài nguyên rừng & EPS bổ sung", color: "orange", audio: "./assets/audio/v43.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-다가' & '간접 인용의 축약형' (15 thẻ)
  // Mặt trước tuyệt đối không ghi chú thích quy tắc ngữ pháp.
  grammar: [
    {
      id: "g01",
      branch: "daga",
      branchLabel: "-다가 (Đang làm dở)",
      prompt: "Đang đào đất bằng xẻng thì tôi nghỉ một lát. (파다)",
      answer: "삽으로 땅을 파다가 잠시 쉬고 있어요.",
      note: "Hành động đang làm dở dừng lại -> -다가",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: "g02",
      branch: "daga",
      branchLabel: "-다가 (Đang làm dở)",
      prompt: "Đang ăn trưa thì tôi nhận điện thoại của Dara. (먹다)",
      answer: "점심을 먹다가 다라 씨 전화를 받았어요.",
      note: "Đang làm việc này thì xảy ra việc khác -> -다가",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: "g03",
      branch: "daga",
      branchLabel: "-다가 (Đang làm dở)",
      prompt: "Đang tăng ca thì tôi đi ăn tối. (하다)",
      answer: "야근을 하다가 저녁을 먹었어요.",
      note: "Đổi hành động giữa chừng -> -다가",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: "g04",
      branch: "daga",
      branchLabel: "-다가 (Đang làm dở)",
      prompt: "Đang đi tới công ty thì gặp chị Zahara. (가다)",
      answer: "회사에 가다가 자하라 씨를 만났어요.",
      note: "Đang di chuyển thì gặp -> -다가",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: "g05",
      branch: "daga",
      branchLabel: "-다가 (Đang làm dở)",
      prompt: "Đang quét sơn thì làm đổ ra sàn nhà. (칠하다)",
      answer: "페인트를 칠하다가 바닥에 쏟았어요.",
      note: "Sự cố khi đang làm -> -다가",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: "g06",
      branch: "daga",
      branchLabel: "-다가 (Đang làm dở)",
      prompt: "Máy đang chạy tốt thì đột nhiên dừng lại. (작동하다)",
      answer: "기계가 잘 작동하다가 갑자기 멈췄어요.",
      note: "Trạng thái đang diễn ra đổi đột ngột -> -다가",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: "g07",
      branch: "daga",
      branchLabel: "-다가 (Đang làm dở)",
      prompt: "Đang bó bầu cây thì dây đai bị tuột. (감다)",
      answer: "분을 감다가 밴드가 풀렸어요.",
      note: "Sự cố khi đang làm -> -다가",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: "g08",
      branch: "daga",
      branchLabel: "-다가 (Đang làm dở)",
      prompt: "Đang tỉa rễ tơ thì làm gãy kéo cắt rễ. (정리하다)",
      answer: "잔뿌리를 정리하다가 뿌리 가위를 부러뜨렸어요.",
      note: "Sự cố khi đang làm -> -다가",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: "g09",
      branch: "quote",
      branchLabel: "간접 인용의 축약형",
      prompt: 'Nghe nói anh Yusuf ăn trưa ở căng tin. ("점심을 먹어요.")',
      answer: "유수프 씨는 구내식당에서 점심을 먹는대요.",
      note: "Câu kể rút gọn -> -는대요",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: "g10",
      branch: "quote",
      branchLabel: "간접 인용의 축약형",
      prompt: 'Anh Dara hỏi cuối tuần có bận không. ("주말에 바빠요?")',
      answer: "다라 씨가 주말에 바쁘녜요.",
      note: "Câu hỏi rút gọn -> -(으)녜요",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: "g11",
      branch: "quote",
      branchLabel: "간접 인용의 축약형",
      prompt: 'Anh Agung bảo hãy dọn dẹp xưởng làm việc. ("청소하세요.")',
      answer: "아궁 씨가 작업장을 청소하래요.",
      note: "Câu mệnh lệnh rút gọn -> -(으)래요",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: "g12",
      branch: "quote",
      branchLabel: "간접 인용의 축약형",
      prompt: 'Chị Phương rủ cùng đi vào kho. ("같이 갑시다.")',
      answer: "프엉 씨가 창고에 같이 가재요.",
      note: "Câu rủ rê rút gọn -> -재요",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: "g13",
      branch: "quote",
      branchLabel: "간접 인용의 축약형",
      prompt: 'Anh Youngho bảo anh ấy đang ở bãi tập kết gỗ. ("집재장에 있어요.")',
      answer: "영호 씨가 집재장에 있대요.",
      note: "Câu kể rút gọn -> -대요",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: "g14",
      branch: "quote",
      branchLabel: "간접 인용의 축약형",
      prompt: 'Anh Madu bảo hãy phân loại thùng theo kích cỡ. ("분류하세요.")',
      answer: "마두 씨가 상자를 크기별로 분류하래요.",
      note: "Câu mệnh lệnh rút gọn -> -(으)래요",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: "g15",
      branch: "quote",
      branchLabel: "간접 인용의 축약형",
      prompt: 'Anh Minminaung rủ dùng cưa xích tỉa cành. ("가지를 칩시다.")',
      answer: "민민아웅 씨가 체인톱으로 가지를 치재요.",
      note: "Câu rủ rê rút gọn -> -재요",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: BẪY CHỌN ĐUÔI '간접 인용의 축약형' (14 câu, 4 nút chọn lớn 2x2)
  particles: [
    {
      id: 1,
      sentence: '샤흐조드: "오후에 벌채지에 가요." → 샤흐조드 씨가 벌채지에 ( ? ).',
      hintVi: "가요 (Câu kể)",
      options: ["-(느)ㄴ대요/대요", "-(으)래요", "-재요", "-(으)녜요"],
      answer: "-(느)ㄴ대요/대요",
      explanation: "Câu kể động từ 가다 -> 간대요."
    },
    {
      id: 2,
      sentence: '영호: "집재장에 있어요." → 영호 씨가 집재장에 ( ? ).',
      hintVi: "있어요 (Câu kể)",
      options: ["-(느)ㄴ대요/대요", "-(으)래요", "-재요", "-(으)녜요"],
      answer: "-(느)ㄴ대요/대요",
      explanation: "Câu kể 있다 -> 있대요."
    },
    {
      id: 3,
      sentence: '유수프: "점심을 먹어요." → 유수프 씨가 점심을 ( ? ).',
      hintVi: "먹어요 (Câu kể)",
      options: ["-(느)ㄴ대요/대요", "-(으)래요", "-재요", "-(으)녜요"],
      answer: "-(느)ㄴ대요/대요",
      explanation: "Câu kể động từ 먹다 -> 먹는대요."
    },
    {
      id: 4,
      sentence: '영호: "벌목 작업이 끝났어요." → 벌목 작업이 ( ? ).',
      hintVi: "끝났어요 (Câu kể quá khứ)",
      options: ["-(느)ㄴ대요/대요", "-(으)래요", "-재요", "-(으)녜요"],
      answer: "-(느)ㄴ대요/대요",
      explanation: "Câu kể quá khứ -> 끝났대요."
    },
    {
      id: 5,
      sentence: '아궁: "작업장을 청소하세요." → 아궁 씨가 작업장을 ( ? ).',
      hintVi: "청소하세요 (Câu mệnh lệnh)",
      options: ["-(느)ㄴ대요/대요", "-(으)래요", "-재요", "-(으)녜요"],
      answer: "-(으)래요",
      explanation: "Câu mệnh lệnh -> 청소하래요."
    },
    {
      id: 6,
      sentence: '영호: "집재장으로 옮기세요." → 영호 씨가 집재장으로 ( ? ).',
      hintVi: "옮기세요 (Câu mệnh lệnh)",
      options: ["-(느)ㄴ대요/대요", "-(으)래요", "-재요", "-(으)녜요"],
      answer: "-(으)래요",
      explanation: "Câu mệnh lệnh -> 옮기래요."
    },
    {
      id: 7,
      sentence: '마두: "상자를 크기별로 분류하세요." → 마두 씨가 상자를 ( ? ).',
      hintVi: "분류하세요 (Câu mệnh lệnh)",
      options: ["-(느)ㄴ대요/대요", "-(으)래요", "-재요", "-(으)녜요"],
      answer: "-(으)래요",
      explanation: "Câu mệnh lệnh -> 분류하래요."
    },
    {
      id: 8,
      sentence: '영호: "체인톱을 가져오세요." → 영호 씨가 체인톱을 ( ? ).',
      hintVi: "가져오세요 (Câu mệnh lệnh)",
      options: ["-(느)ㄴ대요/대요", "-(으)래요", "-재요", "-(으)녜요"],
      answer: "-(으)래요",
      explanation: "Câu mệnh lệnh -> 가져오래요."
    },
    {
      id: 9,
      sentence: '프엉: "창고에 같이 갑시다." → 프엉 씨가 창고에 같이 ( ? ).',
      hintVi: "갑시다 (Câu rủ rê)",
      options: ["-(느)ㄴ대요/대요", "-(으)래요", "-재요", "-(으)녜요"],
      answer: "-재요",
      explanation: "Câu rủ rê -> 가재요."
    },
    {
      id: 10,
      sentence: '민민아웅: "체인톱으로 가지를 칩시다." → 가지를 ( ? ).',
      hintVi: "칩시다 (Câu rủ rê)",
      options: ["-(느)ㄴ대요/대요", "-(으)래요", "-재요", "-(으)녜요"],
      answer: "-재요",
      explanation: "Câu rủ rê -> 치재요."
    },
    {
      id: 11,
      sentence: '영호: "같이 조재 작업을 하러 갑시다." → 같이 ( ? ).',
      hintVi: "갑시다 (Câu rủ rê)",
      options: ["-(느)ㄴ대요/대요", "-(으)래요", "-재요", "-(으)녜요"],
      answer: "-재요",
      explanation: "Câu rủ rê -> 가재요."
    },
    {
      id: 12,
      sentence: '다라: "주말에 바빠요?" → 다라 씨가 주말에 ( ? ).',
      hintVi: "바빠요? (Câu hỏi)",
      options: ["-(느)ㄴ대요/대요", "-(으)래요", "-재요", "-(으)녜요"],
      answer: "-(으)녜요",
      explanation: "Câu hỏi -> 바쁘녜요."
    },
    {
      id: 13,
      sentence: '유수프: "비계 기둥을 다 세웠어요?" → 다 ( ? ).',
      hintVi: "세웠어요? (Câu hỏi)",
      options: ["-(느)ㄴ대요/대요", "-(으)래요", "-재요", "-(으)녜요"],
      answer: "-(으)녜요",
      explanation: "Câu hỏi -> 세웠녜요."
    },
    {
      id: 14,
      sentence: '반장님: "언제 벌채지에 도착해요?" → 언제 ( ? ).',
      hintVi: "도착해요? (Câu hỏi)",
      options: ["-(느)ㄴ대요/대요", "-(으)래요", "-재요", "-(으)녜요"],
      answer: "-(으)녜요",
      explanation: "Câu hỏi -> 도착하녜요."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      type: "Nhận diện hình ảnh dụng cụ (Trang 214)",
      prompt: "다음 그림을 보고 맞는 문장을 고르십시오.",
      svgType: "saw",
      passage: "",
      options: [
        "톱 - 나무를 잘라요.",
        "톱 - 구멍을 뚫어요.",
        "망치 - 나무를 잘라요.",
        "망치 - 구멍을 뚫어요."
      ],
      correctIndex: 0,
      explanation: "Hình minh họa là cái cưa (톱), dùng để cưa/cắt gỗ (나무를 잘라요) -> ①."
    },
    {
      id: 2,
      type: "Chọn câu đúng cách dùng từ vựng (Trang 214)",
      prompt: "다음 중 밑줄 친 말이나 문장의 쓰임이 맞는 것을 고르십시오.",
      passage: "",
      options: [
        "마대로 분을 뿌렸어요.",
        "굴착기로 땅을 팠어요.",
        "가지를 밴드로 잘랐어요.",
        "벌목한 나무의 가지를 켰어요."
      ],
      correctIndex: 1,
      explanation: "Đào đất bằng máy xúc -> ② 굴착기로 땅을 팠어요 là câu duy nhất đúng nghĩa."
    },
    {
      id: 3,
      type: "Điền vào chỗ trống (Trang 214)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "오늘 처음으로 ( ____ ) 작업을 했습니다. 삽으로 땅을 파고 나무를 뽑았습니다.",
      options: [
        "도색",
        "용접",
        "재단",
        "굴취"
      ],
      correctIndex: 3,
      explanation: "Đào đất bằng xẻng và nhổ cây lên là công việc đào bứng cây -> ④ 굴취. (도색: sơn, 용접: hàn, 재단: cắt vải/cắt rập)."
    },
    {
      id: 4,
      type: "Đọc hiểu định nghĩa công việc (Trang 214)",
      prompt: "다음은 무엇에 대한 설명입니까?",
      passage: "산림 내에서 얻은 나무를 운반하기 쉽도록 적당한 크기로 자르는 작업입니다.",
      options: [
        "벌목",
        "조재",
        "집재",
        "운재"
      ],
      correctIndex: 1,
      explanation: "Cắt cây đã khai thác thành kích thước vừa phải để dễ vận chuyển là công việc cắt tỉa/cắt khúc gỗ -> ② 조재."
    },
    {
      id: 5,
      type: "Đọc hiểu đoạn văn (Nguyên văn trang 214)",
      prompt: "다음 글의 내용과 같은 것을 고르십시오.",
      passage: "한국은 과거에 산림 자원이 부족했으나, 정부의 산림 보호 정책 덕분에 지금은 울창한 숲을 갖추게 되었습니다. 숲은 목재와 임산물을 제공하고 다양한 동식물의 서식지가 되어 생물 다양성을 증가시킵니다. 또한, 이산화탄소를 흡수해 기후 변화에 대응하게 해 줍니다. 최근에는 휴양과 관광, 스포츠 공간으로도 활용되고 있습니다.",
      vocab: [
        { kr: "산림 자원", vi: "tài nguyên rừng" },
        { kr: "산림 보호 정책", vi: "chính sách bảo vệ rừng" },
        { kr: "울창한 숲", vi: "khu rừng rậm rạp, xanh tốt" },
        { kr: "목재", vi: "gỗ (vật liệu gỗ)" },
        { kr: "임산물", vi: "lâm sản" },
        { kr: "서식지", vi: "môi trường sống" },
        { kr: "생물 다양성", vi: "đa dạng sinh học" },
        { kr: "이산화탄소", vi: "khí CO2 (carbon dioxide)" },
        { kr: "기후 변화에 대응하다", vi: "ứng phó với biến đổi khí hậu" },
        { kr: "휴양과 관광", vi: "nghỉ dưỡng và du lịch" }
      ],
      translation: "Hàn Quốc trước đây từng thiếu tài nguyên rừng, nhưng nhờ chính sách bảo vệ rừng của chính phủ nên hiện nay đã có những khu rừng rậm rạp xanh tốt. Rừng cung cấp gỗ và lâm sản, đồng thời trở thành môi trường sống cho nhiều loài động thực vật, giúp tăng cường đa dạng sinh học. Ngoài ra, rừng hấp thụ khí CO2 giúp ứng phó với biến đổi khí hậu. Gần đây, rừng còn được tận dụng làm không gian nghỉ dưỡng, du lịch và thể thao.",
      options: [
        "한국은 과거부터 산림 자원이 풍부했습니다.",
        "숲은 오래전부터 스포츠 공간으로 활용되어 왔습니다.",
        "정부는 산림 보호를 위해 특별한 정책을 시행했습니다.",
        "숲은 이산화탄소를 흡수하여 생물 다양성을 감소시킵니다."
      ],
      correctIndex: 2,
      explanation: "Đoạn văn nói nhờ chính sách bảo vệ rừng của chính phủ (정부의 산림 보호 정책 덕분에) nên Hàn Quốc có rừng xanh tốt -> ③ đúng."
    },
    {
      id: 6,
      type: "Ngữ pháp -다가 & 간접 인용의 축약형 (Mở rộng)",
      prompt: "다음 중 문법적으로 올바른 문장을 고르십시오.",
      passage: "",
      options: [
        "삽으로 땅을 파다가 잠시 쉬었어요.",
        "삽으로 땅을 파래요 잠시 쉬었어요.",
        "분을 감다가 밴드가 풀렸재요.",
        "영호 씨가 체인톱으로 가지를 치대요."
      ],
      correctIndex: 0,
      explanation: "① đúng (đang đào đất bằng xẻng thì nghỉ một lát). ③ sai vì không dùng -재요 cho câu kể/quá khứ (phải là 풀렸대요). ④ sai vì động từ 치다 hiện tại phải là 친대요, không phải 치대요."
    },
    {
      id: 7,
      type: "Ngữ pháp 간접 인용의 축약형 (Mở rộng)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "반장님이 벌채지에서는 가지치기만 하고 집재장에서 나머지 작업을 ( ____ ).",
      options: [
        "하랬어요",
        "할래요",
        "하느라고",
        "하던"
      ],
      correctIndex: 0,
      explanation: "Tổ trưởng bảo (mệnh lệnh gián tiếp) làm phần việc còn lại ở bãi tập kết gỗ -> ① 하랬어요. ② sai vì -(으)ㄹ래요 chỉ dùng cho ý định của ngôi thứ nhất; ③ và ④ không kết thúc câu được."
    },
    {
      id: 8,
      type: "Từ vựng bó bầu cây (Mở rộng)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "먼저 ( ____ )(으)로 분을 한 번 감은 후에 밴드로 여러 번 감습니다.",
      options: [
        "마대",
        "말뚝",
        "톱",
        "체인톱"
      ],
      correctIndex: 0,
      explanation: "Trước tiên quấn bầu đất một vòng bằng bao bố / vải bao tải -> ① 마대, sau đó buộc dây đai (밴드) nhiều vòng."
    }
  ]
};
