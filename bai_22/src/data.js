const LESSON_DATA = {
  meta: {
    lessonNumber: 22,
    titleKr: "약국",
    titleVi: "Hiệu thuốc",
    pdfPath: "./assets/pdf/Dap_an_Bai_22_EPS.pdf",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai22"
  },

  // TAB 1: LUYỆN NGHE TRIỆU CHỨNG, THUỐC & SƠ CỨU (12 câu)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Các loại thuốc",
      audio: "./assets/audio/q01.mp3",
      transcript: "해열제",
      translation: "thuốc hạ sốt",
      answer: "해열제",
      options: ["해열제", "진통제", "소화제", "지사제"],
      correctIndex: 0,
      explanation: "해열제 nghĩa là thuốc hạ sốt (dùng khi bị sốt 열이 나다)."
    },
    {
      id: 2,
      level: "Cấp 1 — Các loại thuốc",
      audio: "./assets/audio/q02.mp3",
      transcript: "진통제",
      translation: "thuốc giảm đau",
      answer: "진통제",
      options: ["해열제", "진통제", "감기약", "지사제"],
      correctIndex: 1,
      explanation: "진통제 nghĩa là thuốc giảm đau (đau đầu, đau răng)."
    },
    {
      id: 3,
      level: "Cấp 1 — Các loại thuốc",
      audio: "./assets/audio/q03.mp3",
      transcript: "소화제",
      translation: "thuốc tiêu hóa",
      answer: "소화제",
      options: ["지사제", "해열제", "소화제", "영양제"],
      correctIndex: 2,
      explanation: "소화제 nghĩa là thuốc tiêu hóa (dùng khi khó tiêu 소화가 안 되다)."
    },
    {
      id: 4,
      level: "Cấp 1 — Các loại thuốc",
      audio: "./assets/audio/q04.mp3",
      transcript: "지사제",
      translation: "thuốc cầm tiêu chảy",
      answer: "지사제",
      options: ["소화제", "진통제", "소독약", "지사제"],
      correctIndex: 3,
      explanation: "지사제 nghĩa là thuốc cầm tiêu chảy (설사)."
    },
    {
      id: 5,
      level: "Cấp 2 — Triệu chứng dễ nhầm âm",
      audio: "./assets/audio/q05.mp3",
      transcript: "어지럽다",
      translation: "chóng mặt, hoa mắt",
      answer: "어지럽다",
      options: ["어지럽다", "가렵다", "졸리다", "부럽다"],
      correctIndex: 0,
      explanation: "어지럽다 nghĩa là chóng mặt, hoa mắt, khác với 가렵다 (ngứa)."
    },
    {
      id: 6,
      level: "Cấp 2 — Triệu chứng dễ nhầm âm",
      audio: "./assets/audio/q06.mp3",
      transcript: "가렵다",
      translation: "ngứa ngáy",
      answer: "가렵다",
      options: ["어지럽다", "가렵다", "아쉽다", "어렵다"],
      correctIndex: 1,
      explanation: "가렵다 nghĩa là ngứa ngáy."
    },
    {
      id: 7,
      level: "Cấp 3 — Thao tác sơ cứu",
      audio: "./assets/audio/q07.mp3",
      transcript: "연고를 바르다",
      translation: "bôi thuốc mỡ",
      answer: "연고를 바르다",
      options: ["파스를 붙이다", "밴드를 붙이다", "연고를 바르다", "붕대를 감다"],
      correctIndex: 2,
      explanation: "연고를 바르다 là bôi thuốc mỡ ngoài da."
    },
    {
      id: 8,
      level: "Cấp 3 — Thao tác sơ cứu",
      audio: "./assets/audio/q08.mp3",
      transcript: "파스를 붙이다",
      translation: "dán cao giảm đau",
      answer: "파스를 붙이다",
      options: ["연고를 바르다", "약을 뿌리다", "찜질을 하다", "파스를 붙이다"],
      correctIndex: 3,
      explanation: "파스를 붙이다 là dán cao giảm đau cơ, khớp."
    },
    {
      id: 9,
      level: "Cấp 3 — Thao tác sơ cứu",
      audio: "./assets/audio/q09.mp3",
      transcript: "붕대를 감다",
      translation: "quấn băng gạc",
      answer: "붕대를 감다",
      options: ["붕대를 감다", "밴드를 붙이다", "소독을 하다", "약을 먹다"],
      correctIndex: 0,
      explanation: "붕대를 감다 là quấn băng gạc quanh vết thương."
    },
    {
      id: 10,
      level: "Cấp 4 — Triệu chứng tiêu hóa & chấn thương",
      audio: "./assets/audio/q10.mp3",
      transcript: "배탈이 나다",
      translation: "đau bụng, rối loạn tiêu hóa",
      answer: "배탈이 나다",
      options: ["설사를 하다", "배탈이 나다", "열이 나다", "콧물이 나다"],
      correctIndex: 1,
      explanation: "배탈이 나다 là đau bụng, rối loạn tiêu hóa."
    },
    {
      id: 11,
      level: "Cấp 4 — Triệu chứng tiêu hóa & chấn thương",
      audio: "./assets/audio/q11.mp3",
      transcript: "뼈가 부러지다",
      translation: "bị gãy xương",
      answer: "뼈가 부러지다",
      options: ["손이 베이다", "목이 붓다", "뼈가 부러지다", "기침을 하다"],
      correctIndex: 2,
      explanation: "뼈가 부러지다 là bị gãy xương."
    },
    {
      id: 12,
      level: "Cấp 4 — Triệu chứng tiêu hóa & chấn thương",
      audio: "./assets/audio/q12.mp3",
      transcript: "손이 베이다",
      translation: "bị đứt tay",
      answer: "손이 베이다",
      options: ["뼈가 부러지다", "다리를 다치다", "토하다", "손이 베이다"],
      correctIndex: 3,
      explanation: "손이 베이다 là bị đứt tay."
    }
  ],

  // TAB 2: FLASHCARD TRIỆU CHỨNG 2, THUỐC, SƠ CỨU & TỪ VỰNG EPS (45 thẻ đơn lẻ)
  vocab: [
    // Nhóm 1: Triệu chứng 2 (17 thẻ - Xanh dương)
    { id: "v01", korean: "열이 나다", meaning: "bị sốt (nổi sốt)", group: "blue", groupLabel: "Triệu chứng 2", audio: "./assets/audio/v01.mp3" },
    { id: "v02", korean: "열이 있다", meaning: "có sốt / bị sốt", group: "blue", groupLabel: "Triệu chứng 2", audio: "./assets/audio/v02.mp3" },
    { id: "v03", korean: "콧물이 나다", meaning: "sổ mũi, chảy nước mũi", group: "blue", groupLabel: "Triệu chứng 2", audio: "./assets/audio/v03.mp3" },
    { id: "v04", korean: "목이 붓다", meaning: "sưng / đau cổ họng", group: "blue", groupLabel: "Triệu chứng 2", audio: "./assets/audio/v04.mp3" },
    { id: "v05", korean: "기침을 하다", meaning: "ho", group: "blue", groupLabel: "Triệu chứng 2", audio: "./assets/audio/v05.mp3" },
    { id: "v06", korean: "어지럽다", meaning: "chóng mặt, hoa mắt", group: "blue", groupLabel: "Triệu chứng 2", audio: "./assets/audio/v06.mp3" },
    { id: "v07", korean: "가렵다", meaning: "ngứa ngáy", group: "blue", groupLabel: "Triệu chứng 2", audio: "./assets/audio/v07.mp3" },
    { id: "v08", korean: "소화가 안 되다", meaning: "khó tiêu, đầy bụng", group: "blue", groupLabel: "Triệu chứng 2", audio: "./assets/audio/v08.mp3" },
    { id: "v09", korean: "배탈이 나다", meaning: "đau bụng, rối loạn tiêu hóa", group: "blue", groupLabel: "Triệu chứng 2", audio: "./assets/audio/v09.mp3" },
    { id: "v10", korean: "설사를 하다", meaning: "bị tiêu chảy", group: "blue", groupLabel: "Triệu chứng 2", audio: "./assets/audio/v10.mp3" },
    { id: "v11", korean: "토하다", meaning: "nôn mửa", group: "blue", groupLabel: "Triệu chứng 2", audio: "./assets/audio/v11.mp3" },
    { id: "v12", korean: "뼈가 부러지다", meaning: "gãy xương", group: "blue", groupLabel: "Triệu chứng 2", audio: "./assets/audio/v12.mp3" },
    { id: "v13", korean: "손이 베이다", meaning: "bị đứt tay", group: "blue", groupLabel: "Triệu chứng 2", audio: "./assets/audio/v13.mp3" },
    { id: "v14", korean: "마스크", meaning: "khẩu trang", group: "blue", groupLabel: "Triệu chứng 2", audio: "./assets/audio/v14.mp3" },
    { id: "v15", korean: "비상약", meaning: "thuốc dự phòng / khẩn cấp", group: "blue", groupLabel: "Triệu chứng 2", audio: "./assets/audio/v15.mp3" },
    { id: "v16", korean: "졸리다", meaning: "buồn ngủ", group: "blue", groupLabel: "Triệu chứng 2", audio: "./assets/audio/v16.mp3" },
    { id: "v17", korean: "보관하다", meaning: "bảo quản", group: "blue", groupLabel: "Triệu chứng 2", audio: "./assets/audio/v17.mp3" },

    // Nhóm 2: Thuốc & Sơ cứu (16 thẻ - Xanh lá)
    { id: "v18", korean: "알약", meaning: "thuốc viên", group: "green", groupLabel: "Thuốc & Sơ cứu", audio: "./assets/audio/v18.mp3" },
    { id: "v19", korean: "영양제", meaning: "thuốc bổ / thực phẩm chức năng", group: "green", groupLabel: "Thuốc & Sơ cứu", audio: "./assets/audio/v19.mp3" },
    { id: "v20", korean: "붕대", meaning: "băng gạc", group: "green", groupLabel: "Thuốc & Sơ cứu", audio: "./assets/audio/v20.mp3" },
    { id: "v21", korean: "소독약", meaning: "thuốc sát trùng", group: "green", groupLabel: "Thuốc & Sơ cứu", audio: "./assets/audio/v21.mp3" },
    { id: "v22", korean: "연고", meaning: "thuốc mỡ bôi ngoài da", group: "green", groupLabel: "Thuốc & Sơ cứu", audio: "./assets/audio/v22.mp3" },
    { id: "v23", korean: "파스", meaning: "cao dán giảm đau", group: "green", groupLabel: "Thuốc & Sơ cứu", audio: "./assets/audio/v23.mp3" },
    { id: "v24", korean: "밴드", meaning: "băng dán cá nhân", group: "green", groupLabel: "Thuốc & Sơ cứu", audio: "./assets/audio/v24.mp3" },
    { id: "v25", korean: "반창고", meaning: "băng dính y tế", group: "green", groupLabel: "Thuốc & Sơ cứu", audio: "./assets/audio/v25.mp3" },
    { id: "v26", korean: "약을 먹다", meaning: "uống thuốc", group: "green", groupLabel: "Thuốc & Sơ cứu", audio: "./assets/audio/v26.mp3" },
    { id: "v27", korean: "약을 뿌리다", meaning: "xịt thuốc", group: "green", groupLabel: "Thuốc & Sơ cứu", audio: "./assets/audio/v27.mp3" },
    { id: "v28", korean: "소독을 하다", meaning: "sát trùng vết thương", group: "green", groupLabel: "Thuốc & Sơ cứu", audio: "./assets/audio/v28.mp3" },
    { id: "v29", korean: "연고를 바르다", meaning: "bôi thuốc mỡ", group: "green", groupLabel: "Thuốc & Sơ cứu", audio: "./assets/audio/v29.mp3" },
    { id: "v30", korean: "밴드를 붙이다", meaning: "dán băng cá nhân", group: "green", groupLabel: "Thuốc & Sơ cứu", audio: "./assets/audio/v30.mp3" },
    { id: "v31", korean: "파스를 붙이다", meaning: "dán cao giảm đau", group: "green", groupLabel: "Thuốc & Sơ cứu", audio: "./assets/audio/v31.mp3" },
    { id: "v32", korean: "찜질을 하다", meaning: "chườm nóng / lạnh", group: "green", groupLabel: "Thuốc & Sơ cứu", audio: "./assets/audio/v32.mp3" },
    { id: "v33", korean: "붕대를 감다", meaning: "quấn băng gạc", group: "green", groupLabel: "Thuốc & Sơ cứu", audio: "./assets/audio/v33.mp3" },

    // Nhóm 3: Từ vựng EPS bổ sung (12 thẻ - Vàng cam)
    { id: "v34", korean: "해열제", meaning: "thuốc hạ sốt", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v34.mp3" },
    { id: "v35", korean: "진통제", meaning: "thuốc giảm đau", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v35.mp3" },
    { id: "v36", korean: "감기약", meaning: "thuốc cảm", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v36.mp3" },
    { id: "v37", korean: "소화제", meaning: "thuốc tiêu hóa", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v37.mp3" },
    { id: "v38", korean: "지사제", meaning: "thuốc cầm tiêu chảy", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v38.mp3" },
    { id: "v39", korean: "약 봉투", meaning: "túi / bao đựng thuốc", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v39.mp3" },
    { id: "v40", korean: "복용법", meaning: "cách dùng thuốc", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v40.mp3" },
    { id: "v41", korean: "주의사항", meaning: "lưu ý khi sử dụng", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v41.mp3" },
    { id: "v42", korean: "안전상비의약품", meaning: "thuốc thiết yếu an toàn", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v42.mp3" },
    { id: "v43", korean: "휴일지킴이약국", meaning: "hiệu thuốc trực lễ / cuối tuần", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v43.mp3" },
    { id: "v44", korean: "식전", meaning: "trước bữa ăn", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v44.mp3" },
    { id: "v45", korean: "식후", meaning: "sau bữa ăn", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v45.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-(으)니까' & '-(으)ㄴ 후에' (15 thẻ)
  // Mặt trước chỉ ghi tình huống tiếng Việt + từ gốc trong ngoặc (không ghi chú thích quy tắc)
  grammar: [
    {
      id: "g01",
      branch: "nikka",
      branchColor: "blue",
      branchLabel: "Lý do -(으)니까",
      promptVi: "Vì sốt nhiều nên hãy nghỉ ở ký túc xá. (열이 나다)",
      korean: "열이 많이 나니까 기숙사에서 쉬세요.",
      note: "나다 không có 받침 -> + 니까; vế sau dùng mệnh lệnh -으세요",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: "g02",
      branch: "nikka",
      branchColor: "blue",
      branchLabel: "Lý do -(으)니까",
      promptVi: "Vì hôm nay mệt nên mai gặp nhau nhé? (피곤하다)",
      korean: "오늘은 피곤하니까 내일 만날까요?",
      note: "피곤하다 không có 받침 -> + 니까; vế sau dùng rủ rê -(으)ㄹ까요?",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: "g03",
      branch: "nikka",
      branchColor: "blue",
      branchLabel: "Lý do -(으)니까",
      promptVi: "Vì văn phòng nóng nên bật điều hòa nhé? (덥다)",
      korean: "사무실이 더우니까 에어컨을 켤까요?",
      note: "덥다 bất quy tắc ㅂ đổi thành 우 -> 더우니까",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: "g04",
      branch: "nikka",
      branchColor: "blue",
      branchLabel: "Lý do -(으)니까",
      promptVi: "Vì hộp nặng nên hãy cẩn thận. (무겁다)",
      korean: "상자가 무거우니까 조심하세요.",
      note: "무겁다 bất quy tắc ㅂ đổi thành 우 -> 무거우니까",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: "g05",
      branch: "nikka",
      branchColor: "blue",
      branchLabel: "Lý do -(으)니까",
      promptVi: "Vì sống ở ký túc xá nên tiện lợi. (살다)",
      korean: "기숙사에 사니까 편해요.",
      note: "살다 có 받침 ㄹ -> bỏ ㄹ + 니까",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: "g06",
      branch: "nikka",
      branchColor: "blue",
      branchLabel: "Lý do -(으)니까",
      promptVi: "Vì nghe nhạc nên tâm trạng rất vui. (듣다)",
      korean: "음악을 들으니까 기분이 좋아요.",
      note: "듣다 bất quy tắc ㄷ đổi thành ㄹ -> 들으니까",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: "g07",
      branch: "nikka",
      branchColor: "blue",
      branchLabel: "Lý do -(으)니까",
      promptVi: "Vì thuốc này buồn ngủ nên đừng lái xe. (졸리다)",
      korean: "이 약은 졸리니까 운전하지 마세요.",
      note: "졸리다 không có 받침 -> + 니까",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: "g08",
      branch: "nikka",
      branchColor: "blue",
      branchLabel: "Lý do -(으)니까",
      promptVi: "Vì thuốc cảm cũng có bán ở cửa hàng tiện lợi nên hãy thử ghé cửa hàng tiện lợi xem. (팔다)",
      korean: "감기약은 편의점에서도 파니까 편의점에 가 보세요.",
      note: "팔다 bỏ ㄹ + 니까 -> 파니까",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: "g09",
      branch: "hue",
      branchColor: "green",
      branchLabel: "Sau khi -(으)ㄴ 후에",
      promptVi: "Thuốc này hãy uống sau khi ăn cơm. (먹다)",
      korean: "이 약은 밥을 먹은 후에 드세요.",
      note: "먹다 có 받침 ㄱ -> + 은 후에",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: "g10",
      branch: "hue",
      branchColor: "green",
      branchLabel: "Sau khi -(으)ㄴ 후에",
      promptVi: "Sau khi đọc sách tôi đi ngủ. (읽다)",
      korean: "책을 읽은 후에 잠을 자요.",
      note: "읽다 có 받침 ㄺ -> + 은 후에",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: "g11",
      branch: "hue",
      branchColor: "green",
      branchLabel: "Sau khi -(으)ㄴ 후에",
      promptVi: "Sau khi tan làm tôi sẽ đi chợ. (퇴근하다)",
      korean: "퇴근한 후에 장을 볼 거예요.",
      note: "퇴근하다 không có 받침 -> + ㄴ 후에",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: "g12",
      branch: "hue",
      branchColor: "green",
      branchLabel: "Sau khi -(으)ㄴ 후에",
      promptVi: "Sau khi chườm thì dán cao giảm đau. (찜질하다)",
      korean: "찜질을 한 후에 파스를 붙여요.",
      note: "찜질하다 không có 받침 -> + ㄴ 후에",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: "g13",
      branch: "hue",
      branchColor: "green",
      branchLabel: "Sau khi -(으)ㄴ 후에",
      promptVi: "Sau khi được khám bệnh thì tôi đã nhận đơn thuốc. (받다)",
      korean: "진료를 받은 후에 약을 처방받았어요.",
      note: "받다 có 받침 ㄷ -> + 은 후에",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: "g14",
      branch: "hue",
      branchColor: "green",
      branchLabel: "Sau khi -(으)ㄴ 후에",
      promptVi: "Sau khi chơi ở công viên thì tôi đã về nhà. (놀다)",
      korean: "공원에서 논 후에 집에 왔어요.",
      note: "놀다 có 받침 ㄹ -> bỏ ㄹ + ㄴ 후에",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: "g15",
      branch: "hue",
      branchColor: "green",
      branchLabel: "Sau khi -(으)ㄴ 후에",
      promptVi: "Sau khi ăn 30 phút thì uống thuốc. (식사)",
      korean: "식사 후에 30분 지나서 약을 드세요.",
      note: "Danh từ thời gian 식사 + 후에",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: BẪY CHIA ĐUÔI LÝ DO '-(으)니까' (-으니까 vs -니까) (14 câu)
  particles: [
    { id: 1, sentence: "밥을 먹( ? ) 배가 불러요.", hintVi: "먹다", options: ["-으니까", "-니까"], answer: "-으니까", explanation: "먹다 có 받침 ㄱ -> 먹으니까" },
    { id: 2, sentence: "열이 나( ? ) 병원에 가 보세요.", hintVi: "나다", options: ["-으니까", "-니까"], answer: "-니까", explanation: "나다 không có 받침 -> 나니까" },
    { id: 3, sentence: "기숙사에 살( ? ) 편해요.", hintVi: "살다", options: ["-으니까", "-니까"], answer: "-니까", explanation: "살다 bỏ ㄹ + 니까 -> 사니까" },
    { id: 4, sentence: "비상약이 있( ? ) 먹고 좀 쉬세요.", hintVi: "있다", options: ["-으니까", "-니까"], answer: "-으니까", explanation: "있다 có 받침 ㅆ -> 있으니까" },
    { id: 5, sentence: "제주도가 유명하( ? ) 가 보세요.", hintVi: "유명하다", options: ["-으니까", "-니까"], answer: "-니까", explanation: "유명하다 không có 받침 -> 유명하니까" },
    { id: 6, sentence: "음식을 만들( ? ) 시간이 걸려요.", hintVi: "만들다", options: ["-으니까", "-니까"], answer: "-니까", explanation: "만들다 bỏ ㄹ + 니까 -> 만드니까" },
    { id: 7, sentence: "그 옷을 입( ? ) 멋있어요.", hintVi: "입다", options: ["-으니까", "-니까"], answer: "-으니까", explanation: "입다 có 받침 ㅂ thường -> 입으니까" },
    { id: 8, sentence: "물건 값이 비싸( ? ) 다른 가게에 갈까요?", hintVi: "비싸다", options: ["-으니까", "-니까"], answer: "-니까", explanation: "비싸다 không có 받침 -> 비싸니까" },
    { id: 9, sentence: "음악을 듣( ? ) 기분이 좋아요.", hintVi: "듣다", options: ["-으니까", "-니까"], answer: "-으니까", explanation: "듣다 bất quy tắc ㄷ -> 들으니까" },
    { id: 10, sentence: "오늘은 피곤하( ? ) 내일 만날까요?", hintVi: "피곤하다", options: ["-으니까", "-니까"], answer: "-니까", explanation: "피곤하다 không có 받침 -> 피곤하니까" },
    { id: 11, sentence: "편의점에서도 팔( ? ) 가 보세요.", hintVi: "팔다", options: ["-으니까", "-니까"], answer: "-니까", explanation: "팔다 bỏ ㄹ + 니까 -> 파니까" },
    { id: 12, sentence: "설사를 하( ? ) 찬 음식은 드시지 마세요.", hintVi: "하다", options: ["-으니까", "-니까"], answer: "-니까", explanation: "하다 không có 받침 -> 하니까" },
    { id: 13, sentence: "약을 받( ? ) 설명을 들으세요.", hintVi: "받다", options: ["-으니까", "-니까"], answer: "-으니까", explanation: "받다 có 받침 ㄷ thường -> 받으니까" },
    { id: 14, sentence: "손을 씻( ? ) 밥을 먹어요.", hintVi: "씻다", options: ["-으니까", "-니까"], answer: "-으니까", explanation: "씻다 có 받침 ㅅ -> 씻으니까" }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      prompt: "1. 다음 중 밑줄 친 부분이 맞는 문장을 고르십시오.",
      options: [
        "① 기숙사에 <u>살니까</u> 편해요.",
        "② 상자가 <u>무겁우니까</u> 조심하세요.",
        "③ 음악을 <u>듣으니까</u> 기분이 좋아요.",
        "④ 제주도가 <u>유명하니까</u> 가 보세요."
      ],
      correctIndex: 3,
      explanation: "④ đúng vì 유명하다 không có 받침 cộng -니까 -> 유명하니까. ① sai (살다 bỏ ㄹ -> 사니까), ② sai (무겁다 bất quy tắc ㅂ -> 무거우니까), ③ sai (듣다 bất quy tắc ㄷ -> 들으니까)."
    },
    {
      id: 2,
      prompt: "2. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "아침부터 열이 났습니다. 그래서 약국에 가서 (        )를 샀습니다.",
      options: [
        "① 지사제",
        "② 소화제",
        "③ 해열제",
        "④ 진통제"
      ],
      correctIndex: 2,
      explanation: "Bị sốt (열이 나다) nên ra hiệu thuốc mua ③ 해열제 (thuốc hạ sốt). 지사제 = cầm tiêu chảy, 소화제 = tiêu hóa, 진통제 = giảm đau."
    },
    {
      id: 3,
      prompt: "3. 빈칸에 들어갈 알맞은 표현을 골라 문장을 완성하십시오.",
      passage: "차가운 음료수를 많이 마셔서 (                ). 그래서 집에 있는 약을 먹었습니다. 약을 먹은 후에도 계속 배가 아프면 병원에 가려고 합니다.",
      vocab: [
        { kr: "차가운 음료수", vi: "đồ uống lạnh" },
        { kr: "계속", vi: "liên tục, tiếp tục" },
        { kr: "배가 아프다", vi: "đau bụng" }
      ],
      translation: "Vì đã uống nhiều đồ uống lạnh nên (tôi bị đau bụng / rối loạn tiêu hóa). Vì vậy tôi đã uống thuốc có ở nhà. Sau khi uống thuốc mà vẫn tiếp tục đau bụng thì tôi định đi bệnh viện.",
      options: [
        "① 배탈이 났습니다",
        "② 기침을 했습니다",
        "③ 눈병이 났습니다",
        "④ 다리를 다쳤습니다"
      ],
      correctIndex: 0,
      explanation: "Uống nhiều đồ lạnh nên bị đau bụng, rối loạn tiêu hóa: ① 배탈이 났습니다."
    },
    {
      id: 4,
      prompt: "4. 다음 글을 읽고 내용과 같은 것을 고르십시오.",
      svgType: "medicine_envelope",
      vocab: [
        { kr: "약 봉투", vi: "túi / bao đựng thuốc" },
        { kr: "1일 3회 2일분", vi: "1 ngày 3 lần, đủ cho 2 ngày" },
        { kr: "식사 (전·후) 30분 복용", vi: "uống trước/sau bữa ăn 30 phút" },
        { kr: "약사", vi: "dược sĩ" }
      ],
      translation: "Anh Agung (28 tuổi, nam) | Ngày 3 lần, phần thuốc 2 ngày | Uống trước hoặc sau bữa ăn 30 phút | 31/01/2025 | Hiệu thuốc Woori — Dược sĩ Yoo Ji-ho.",
      options: [
        "① 유지호 씨가 약을 샀습니다.",
        "② 아궁 씨는 스물다섯 살입니다.",
        "③ 약은 이틀 동안 먹을 수 있습니다.",
        "④ 약을 먹고 30분 후에 밥을 먹어야 합니다."
      ],
      correctIndex: 2,
      explanation: "③ đúng vì 2일분 = phần thuốc uống trong 2 ngày (이틀). ① sai (유지호 là dược sĩ, 아궁 là người bệnh/mua thuốc); ② sai (아궁 28세 = 스물여덟 살); ④ sai (uống thuốc trước hoặc sau bữa ăn 30 phút)."
    },
    {
      id: 5,
      prompt: "5. 다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "늦은 밤이나 주말에 약을 살 수 있는 약국은 ‘휴일지킴이약국’ 사이트에서 찾을 수 있습니다. 이 사이트에서는 지역별, 시간대별로 문을 여는 약국을 손쉽게 검색할 수 있습니다. 하지만 집 근처에 가까운 ‘휴일지킴이약국’이 없다면 지사제, 진통제 같은 약은 의사의 처방 없이도 편의점에서 살 수 있습니다.",
      vocab: [
        { kr: "늦은 밤", vi: "đêm khuya" },
        { kr: "휴일지킴이약국", vi: "hiệu thuốc trực lễ / cuối tuần" },
        { kr: "지역별 / 시간대별", vi: "theo khu vực / theo khung giờ" },
        { kr: "손쉽게 검색하다", vi: "tìm kiếm dễ dàng" },
        { kr: "의사의 처방 없이", vi: "không cần đơn bác sĩ" }
      ],
      translation: "Hiệu thuốc có thể mua thuốc vào đêm khuya hoặc cuối tuần có thể tìm trên trang '휴일지킴이약국'. Trên trang này có thể dễ dàng tìm kiếm hiệu thuốc mở cửa theo khu vực và khung giờ. Tuy nhiên nếu gần nhà không có '휴일지킴이약국' nào thì các loại thuốc như thuốc cầm tiêu chảy, thuốc giảm đau có thể mua ở cửa hàng tiện lợi mà không cần đơn bác sĩ.",
      options: [
        "① 편의점에서 진통제를 살 수 있습니다.",
        "② 늦은 밤에는 약을 파는 곳이 없습니다.",
        "③ 지사제를 사려면 처방전이 있어야 합니다.",
        "④ ‘휴일지킴이약국’은 주말에만 문을 엽니다."
      ],
      correctIndex: 0,
      explanation: "① đúng theo câu cuối của đoạn văn: có thể mua thuốc cầm tiêu chảy, thuốc giảm đau tại cửa hàng tiện lợi không cần đơn bác sĩ. ② sai (có hiệu thuốc mở đêm khuya); ③ sai (không cần đơn bác sĩ); ④ sai (mở cả đêm khuya, ngày lễ và cuối tuần)."
    },
    {
      id: 6,
      prompt: "6. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "가: 이 약은 언제 먹어야 해요?\n나: 식사를 (        ) 드세요.",
      options: [
        "① 한 후에",
        "② 할 후에",
        "③ 하니까",
        "④ 하고 나서면"
      ],
      correctIndex: 0,
      explanation: "① đúng: 식사를 한 후에 (sau khi ăn cơm). 하다 không có 받침 cộng -ㄴ 후에 -> 한 후에."
    },
    {
      id: 7,
      prompt: "7. 다음 중 밑줄 친 부분이 맞는 문장을 고르십시오.",
      options: [
        "① 사무실이 <u>더우니까</u> 에어컨을 켤까요?",
        "② 사무실이 <u>덥으니까</u> 에어컨을 켤까요?",
        "③ 기숙사에 <u>살니까</u> 편해요.",
        "④ 음악을 <u>듣으니까</u> 기분이 좋아요."
      ],
      correctIndex: 0,
      explanation: "① đúng vì 덥다 bất quy tắc ㅂ đổi thành 우 -> 더우니까. ② sai (덥으니까), ③ sai (살다 bỏ ㄹ -> 사니까), ④ sai (듣다 bất quy tắc ㄷ -> 들으니까)."
    },
    {
      id: 8,
      prompt: "8. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "손가락이 칼에 베여서 피가 납니다. 소독을 한 후에 (        )를 붙이세요.",
      options: [
        "① 밴드",
        "② 붕대",
        "③ 알약",
        "④ 소화제"
      ],
      correctIndex: 0,
      explanation: "Đứt ngón tay chảy máu, sau khi sát trùng thì dán băng cá nhân: ① 밴드를 붙이세요."
    }
  ]
};
