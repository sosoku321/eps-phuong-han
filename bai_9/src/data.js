const LESSON_DATA = {
  meta: {
    lessonNumber: 9,
    titleKr: "음식 주문",
    titleVi: "Gọi món ăn",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai9",
    pdfPath: "./assets/pdf/Dap_an_Bai_9_EPS.pdf"
  },

  // TAB 1: LUYỆN NGHE MÓN ĂN & ĐƠN VỊ ĐẾM (12 câu trắc nghiệm 4 đáp án)
  listening: [
    {
      id: 1,
      level: "Nghe phân biệt: Món ăn",
      audio: "./assets/audio/q01.mp3",
      transcript: "비빔밥",
      translation: "cơm trộn Hàn Quốc",
      answer: "비빔밥",
      options: ["비빔밥", "김밥", "볶음밥", "불고기"],
      correctIndex: 0,
      explanation: "비빔밥 nghĩa là cơm trộn Hàn Quốc, gồm 3 âm tiết rõ nét, khác với 김밥 (cơm cuộn)."
    },
    {
      id: 2,
      level: "Nghe phân biệt: Món ăn",
      audio: "./assets/audio/q02.mp3",
      transcript: "김치찌개",
      translation: "canh kim chi",
      answer: "김치찌개",
      options: ["된장찌개", "김치찌개", "미역국", "부대찌개"],
      correctIndex: 1,
      explanation: "김치찌개 nghĩa là canh kim chi, mở đầu bằng 김치, khác với 된장찌개 (canh tương đậu)."
    },
    {
      id: 3,
      level: "Nghe phân biệt: Món ăn",
      audio: "./assets/audio/q03.mp3",
      transcript: "된장찌개",
      translation: "canh tương đậu",
      answer: "된장찌개",
      options: ["김치찌개", "돈가스", "된장찌개", "탕수육"],
      correctIndex: 2,
      explanation: "된장찌개 nghĩa là canh tương đậu, mở đầu bằng 된장."
    },
    {
      id: 4,
      level: "Nghe phân biệt: Món ăn",
      audio: "./assets/audio/q04.mp3",
      transcript: "불고기",
      translation: "thịt bò xào ngọt",
      answer: "불고기",
      options: ["돈가스", "탕수육", "자장면", "불고기"],
      correctIndex: 3,
      explanation: "불고기 nghĩa là thịt bò xào ngọt, kết thúc bằng 고기 (thịt)."
    },
    {
      id: 5,
      level: "Nghe phân biệt: Món ăn",
      audio: "./assets/audio/q05.mp3",
      transcript: "돈가스",
      translation: "thịt lợn chiên xù",
      answer: "돈가스",
      options: ["돈가스", "탕수육", "불고기", "치킨"],
      correctIndex: 0,
      explanation: "돈가스 nghĩa là thịt lợn chiên xù, mở đầu bằng 돈."
    },
    {
      id: 6,
      level: "Nghe phân biệt: Món ăn",
      audio: "./assets/audio/q06.mp3",
      transcript: "자장면",
      translation: "mì tương đen",
      answer: "자장면",
      options: ["라면", "자장면", "우동", "냉면"],
      correctIndex: 1,
      explanation: "자장면 nghĩa là mì tương đen, mở đầu bằng 자장."
    },
    {
      id: 7,
      level: "Nghe phân biệt: Món ăn",
      audio: "./assets/audio/q07.mp3",
      transcript: "탕수육",
      translation: "thịt lợn xào chua ngọt",
      answer: "탕수육",
      options: ["돈가스", "치킨", "탕수육", "피자"],
      correctIndex: 2,
      explanation: "탕수육 nghĩa là thịt lợn xào chua ngọt, gồm 3 âm tiết."
    },
    {
      id: 8,
      level: "Nghe phân biệt: Vị giác",
      audio: "./assets/audio/q08.mp3",
      transcript: "맛있다",
      translation: "ngon",
      answer: "맛있다",
      options: ["맛없다", "멋있다", "재미있다", "맛있다"],
      correctIndex: 3,
      explanation: "맛있다 nghĩa là ngon, trái nghĩa với 맛없다 (không ngon)."
    },
    {
      id: 9,
      level: "Nghe phân biệt: Số & Đơn vị đếm",
      audio: "./assets/audio/q09.mp3",
      transcript: "밥 한 공기",
      translation: "một bát cơm",
      answer: "밥 한 공기",
      options: ["밥 한 공기", "비빔밥 한 그릇", "불고기 한 접시", "물 한 병"],
      correctIndex: 0,
      explanation: "공기 là đơn vị đếm bát cơm (밥 한 공기 = một bát cơm)."
    },
    {
      id: 10,
      level: "Nghe phân biệt: Số & Đơn vị đếm",
      audio: "./assets/audio/q10.mp3",
      transcript: "커피 두 잔",
      translation: "hai ly cà phê",
      answer: "커피 두 잔",
      options: ["커피 한 잔", "커피 두 잔", "커피 세 잔", "커피 네 잔"],
      correctIndex: 1,
      explanation: "두 잔 nghĩa là hai ly / hai cốc (둘 rút gọn thành 두 trước đơn vị 잔)."
    },
    {
      id: 11,
      level: "Nghe phân biệt: Số & Đơn vị đếm",
      audio: "./assets/audio/q11.mp3",
      transcript: "빵 세 개",
      translation: "ba cái bánh mì",
      answer: "빵 세 개",
      options: ["빵 네 개", "빵 두 개", "빵 세 개", "빵 한 개"],
      correctIndex: 2,
      explanation: "세 개 nghĩa là ba cái (셋 rút gọn thành 세 trước đơn vị 개)."
    },
    {
      id: 12,
      level: "Nghe phân biệt: Dụng cụ ăn uống",
      audio: "./assets/audio/q12.mp3",
      transcript: "젓가락",
      translation: "đôi đũa",
      answer: "젓가락",
      options: ["숟가락", "영수증", "키오스크", "젓가락"],
      correctIndex: 3,
      explanation: "젓가락 nghĩa là đôi đũa, mở đầu bằng phụ âm ㅈ, khác với 숟가락 (cái thìa)."
    }
  ],

  // TAB 2: FLASHCARD MÓN ĂN, SỐ THUẦN HÀN, ĐƠN VỊ & TỪ EPS (36 thẻ đơn lẻ)
  vocab: [
    // Nhóm 1: Món ăn & Vị giác (12 thẻ)
    { id: 1, group: "food", groupLabel: "Món ăn & Vị giác", groupColor: "blue", meaning: "cơm trộn Hàn Quốc", korean: "비빔밥", audio: "./assets/audio/v01.mp3" },
    { id: 2, group: "food", groupLabel: "Món ăn & Vị giác", groupColor: "blue", meaning: "cơm cuộn rong biển", korean: "김밥", audio: "./assets/audio/v02.mp3" },
    { id: 3, group: "food", groupLabel: "Món ăn & Vị giác", groupColor: "blue", meaning: "mì Udon", korean: "우동", audio: "./assets/audio/v03.mp3" },
    { id: 4, group: "food", groupLabel: "Món ăn & Vị giác", groupColor: "blue", meaning: "mì gói / mì cay", korean: "라면", audio: "./assets/audio/v04.mp3" },
    { id: 5, group: "food", groupLabel: "Món ăn & Vị giác", groupColor: "blue", meaning: "canh kim chi", korean: "김치찌개", audio: "./assets/audio/v05.mp3" },
    { id: 6, group: "food", groupLabel: "Món ăn & Vị giác", groupColor: "blue", meaning: "canh tương đậu", korean: "된장찌개", audio: "./assets/audio/v06.mp3" },
    { id: 7, group: "food", groupLabel: "Món ăn & Vị giác", groupColor: "blue", meaning: "thịt bò xào ngọt", korean: "불고기", audio: "./assets/audio/v07.mp3" },
    { id: 8, group: "food", groupLabel: "Món ăn & Vị giác", groupColor: "blue", meaning: "thịt lợn chiên xù", korean: "돈가스", audio: "./assets/audio/v08.mp3" },
    { id: 9, group: "food", groupLabel: "Món ăn & Vị giác", groupColor: "blue", meaning: "mì tương đen", korean: "자장면", audio: "./assets/audio/v09.mp3" },
    { id: 10, group: "food", groupLabel: "Món ăn & Vị giác", groupColor: "blue", meaning: "thịt lợn xào chua ngọt", korean: "탕수육", audio: "./assets/audio/v10.mp3" },
    { id: 11, group: "food", groupLabel: "Món ăn & Vị giác", groupColor: "blue", meaning: "ngon", korean: "맛있다", audio: "./assets/audio/v11.mp3" },
    { id: 12, group: "food", groupLabel: "Món ăn & Vị giác", groupColor: "blue", meaning: "không ngon", korean: "맛없다", audio: "./assets/audio/v12.mp3" },

    // Nhóm 2: Số Thuần Hàn & Đơn vị (12 thẻ)
    { id: 13, group: "number", groupLabel: "Số Thuần Hàn & Đơn vị", groupColor: "green", meaning: "số 1 (Thuần Hàn)", korean: "하나", audio: "./assets/audio/v13.mp3" },
    { id: 14, group: "number", groupLabel: "Số Thuần Hàn & Đơn vị", groupColor: "green", meaning: "số 2 (Thuần Hàn)", korean: "둘", audio: "./assets/audio/v14.mp3" },
    { id: 15, group: "number", groupLabel: "Số Thuần Hàn & Đơn vị", groupColor: "green", meaning: "số 3 (Thuần Hàn)", korean: "셋", audio: "./assets/audio/v15.mp3" },
    { id: 16, group: "number", groupLabel: "Số Thuần Hàn & Đơn vị", groupColor: "green", meaning: "số 4 (Thuần Hàn)", korean: "넷", audio: "./assets/audio/v16.mp3" },
    { id: 17, group: "number", groupLabel: "Số Thuần Hàn & Đơn vị", groupColor: "green", meaning: "số 5 (Thuần Hàn)", korean: "다섯", audio: "./assets/audio/v17.mp3" },
    { id: 18, group: "number", groupLabel: "Số Thuần Hàn & Đơn vị", groupColor: "green", meaning: "cái, chiếc, quả (đơn vị đồ vật)", korean: "개", audio: "./assets/audio/v18.mp3" },
    { id: 19, group: "number", groupLabel: "Số Thuần Hàn & Đơn vị", groupColor: "green", meaning: "người (đơn vị đếm người thường)", korean: "명", audio: "./assets/audio/v19.mp3" },
    { id: 20, group: "number", groupLabel: "Số Thuần Hàn & Đơn vị", groupColor: "green", meaning: "vị (đơn vị đếm người kính ngữ)", korean: "분", audio: "./assets/audio/v20.mp3" },
    { id: 21, group: "number", groupLabel: "Số Thuần Hàn & Đơn vị", groupColor: "green", meaning: "bát cơm (đơn vị đếm cơm)", korean: "공기", audio: "./assets/audio/v21.mp3" },
    { id: 22, group: "number", groupLabel: "Số Thuần Hàn & Đơn vị", groupColor: "green", meaning: "tô, bát lớn (đơn vị đựng canh/mì)", korean: "그릇", audio: "./assets/audio/v22.mp3" },
    { id: 23, group: "number", groupLabel: "Số Thuần Hàn & Đơn vị", groupColor: "green", meaning: "đĩa (đơn vị đĩa thức ăn)", korean: "접시", audio: "./assets/audio/v23.mp3" },
    { id: 24, group: "number", groupLabel: "Số Thuần Hàn & Đơn vị", groupColor: "green", meaning: "cốc, ly (đơn vị đồ uống)", korean: "잔", audio: "./assets/audio/v24.mp3" },

    // Nhóm 3: Từ vựng EPS bổ sung (12 thẻ)
    { id: 25, group: "eps", groupLabel: "Từ vựng EPS bổ sung", groupColor: "orange", meaning: "món ăn kèm, đồ ăn phụ", korean: "반찬", audio: "./assets/audio/v25.mp3" },
    { id: 26, group: "eps", groupLabel: "Từ vựng EPS bổ sung", groupColor: "orange", meaning: "canh", korean: "국", audio: "./assets/audio/v26.mp3" },
    { id: 27, group: "eps", groupLabel: "Từ vựng EPS bổ sung", groupColor: "orange", meaning: "lương thực chính, món chính", korean: "주식", audio: "./assets/audio/v27.mp3" },
    { id: 28, group: "eps", groupLabel: "Từ vựng EPS bổ sung", groupColor: "orange", meaning: "việc ăn ngoài hàng", korean: "외식", audio: "./assets/audio/v28.mp3" },
    { id: 29, group: "eps", groupLabel: "Từ vựng EPS bổ sung", groupColor: "orange", meaning: "máy gọi món / thanh toán tự động", korean: "키오스크", audio: "./assets/audio/v29.mp3" },
    { id: 30, group: "eps", groupLabel: "Từ vựng EPS bổ sung", groupColor: "orange", meaning: "hóa đơn, biên lai", korean: "영수증", audio: "./assets/audio/v30.mp3" },
    { id: 31, group: "eps", groupLabel: "Từ vựng EPS bổ sung", groupColor: "orange", meaning: "miễn phí", korean: "무료", audio: "./assets/audio/v31.mp3" },
    { id: 32, group: "eps", groupLabel: "Từ vựng EPS bổ sung", groupColor: "orange", meaning: "thực đơn", korean: "메뉴", audio: "./assets/audio/v32.mp3" },
    { id: 33, group: "eps", groupLabel: "Từ vựng EPS bổ sung", groupColor: "orange", meaning: "đặt món, gọi món", korean: "주문하다", audio: "./assets/audio/v33.mp3" },
    { id: 34, group: "eps", groupLabel: "Từ vựng EPS bổ sung", groupColor: "orange", meaning: "tính tiền", korean: "계산하다", audio: "./assets/audio/v34.mp3" },
    { id: 35, group: "eps", groupLabel: "Từ vựng EPS bổ sung", groupColor: "orange", meaning: "đôi đũa", korean: "젓가락", audio: "./assets/audio/v35.mp3" },
    { id: 36, group: "eps", groupLabel: "Từ vựng EPS bổ sung", groupColor: "orange", meaning: "cái thìa, muỗng", korean: "숟가락", audio: "./assets/audio/v36.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ ĐẾM SỐ LƯỢNG & GỌI MÓN '주세요' (15 thẻ)
  grammar: [
    {
      id: 1,
      branch: "short",
      branchLabel: "Số rút gọn (한, 두, 세, 네, 다섯)",
      branchColor: "blue",
      promptVi: "Cho tôi 1 ly cà phê.",
      korean: "커피 한 잔 주세요.",
      note: "하나 đổi thành 한 trước 잔",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: 2,
      branch: "short",
      branchLabel: "Số rút gọn (한, 두, 세, 네, 다섯)",
      branchColor: "blue",
      promptVi: "Cho tôi 2 ly cà phê.",
      korean: "커피 두 잔 주세요.",
      note: "둘 đổi thành 두 trước 잔",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: 3,
      branch: "short",
      branchLabel: "Số rút gọn (한, 두, 세, 네, 다섯)",
      branchColor: "blue",
      promptVi: "Cho tôi 3 cái bánh mì.",
      korean: "빵 세 개 주세요.",
      note: "셋 đổi thành 세 trước 개",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: 4,
      branch: "short",
      branchLabel: "Số rút gọn (한, 두, 세, 네, 다섯)",
      branchColor: "blue",
      promptVi: "Cho tôi 4 chai nước.",
      korean: "물 네 병 주세요.",
      note: "넷 đổi thành 네 trước 병",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: 5,
      branch: "short",
      branchLabel: "Số rút gọn (한, 두, 세, 네, 다섯)",
      branchColor: "blue",
      promptVi: "Cho tôi 5 quả táo.",
      korean: "사과 다섯 개 주세요.",
      note: "Số 5 giữ nguyên 다섯",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: 6,
      branch: "unit",
      branchLabel: "Đơn vị món ăn (공기, 그릇, 접시)",
      branchColor: "green",
      promptVi: "Cho tôi 1 bát cơm.",
      korean: "밥 한 공기 주세요.",
      note: "Đơn vị bát cơm dùng 공기",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: 7,
      branch: "unit",
      branchLabel: "Đơn vị món ăn (공기, 그릇, 접시)",
      branchColor: "green",
      promptVi: "Cho tôi 1 tô cơm trộn.",
      korean: "비빔밥 한 그릇 주세요.",
      note: "Đơn vị tô cơm trộn dùng 그릇",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: 8,
      branch: "unit",
      branchLabel: "Đơn vị món ăn (공기, 그릇, 접시)",
      branchColor: "green",
      promptVi: "Cho tôi 2 tô canh kim chi.",
      korean: "김치찌개 두 그릇 주세요.",
      note: "Đơn vị tô canh dùng 그릇",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: 9,
      branch: "unit",
      branchLabel: "Đơn vị món ăn (공기, 그릇, 접시)",
      branchColor: "green",
      promptVi: "Cho tôi 1 đĩa thịt bò xào ngọt.",
      korean: "불고기 한 접시 주세요.",
      note: "Đơn vị đĩa thức ăn dùng 접시",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: 10,
      branch: "unit",
      branchLabel: "Đơn vị món ăn (공기, 그릇, 접시)",
      branchColor: "green",
      promptVi: "Cho tôi 2 đĩa thịt lợn xào chua ngọt.",
      korean: "탕수육 두 접시 주세요.",
      note: "둘 đổi thành 두 trước 접시",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: 11,
      branch: "phrase",
      branchLabel: "Mẫu câu gọi món & giao tiếp",
      branchColor: "orange",
      promptVi: "Làm ơn cho tôi xin chút nước.",
      korean: "물 좀 주세요.",
      note: "좀 làm câu yêu cầu mềm mại, lịch sự hơn",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: 12,
      branch: "phrase",
      branchLabel: "Mẫu câu gọi món & giao tiếp",
      branchColor: "orange",
      promptVi: "Cho tôi 2 ly cà phê và 1 cái bánh kem.",
      korean: "커피 두 잔하고 케이크 한 개 주세요.",
      note: "Dùng 하고 nối hai món trong văn nói",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: 13,
      branch: "phrase",
      branchLabel: "Mẫu câu gọi món & giao tiếp",
      branchColor: "orange",
      promptVi: "Có 4 học sinh.",
      korean: "학생 네 명이 있어요.",
      note: "넷 đổi thành 네 trước đơn vị 명",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: 14,
      branch: "phrase",
      branchLabel: "Mẫu câu gọi món & giao tiếp",
      branchColor: "orange",
      promptVi: "Xin mời vào. Quý khách dùng gì ạ?",
      korean: "어서 오세요. 뭐 드시겠어요?",
      note: "Câu chào hỏi quen thuộc ở quán ăn",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: 15,
      branch: "phrase",
      branchLabel: "Mẫu câu gọi món & giao tiếp",
      branchColor: "orange",
      promptVi: "Chúc ngon miệng ạ.",
      korean: "맛있게 드세요.",
      note: "Lời chúc lịch sự trước khi dùng bữa",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: BẪY TIỂU TỪ NỐI '과' vs '와' (14 câu)
  particles: [
    {
      id: 1,
      sentence: "빵 ( ? ) 우유를 샀어요.",
      hintVi: "Tôi đã mua bánh mì và sữa.",
      options: ["과", "와"],
      answer: "과",
      explanation: "빵 có 받침 ㅇ → dùng 과."
    },
    {
      id: 2,
      sentence: "주스 ( ? ) 우유를 마셔요.",
      hintVi: "Tôi uống nước ép và sữa.",
      options: ["과", "와"],
      answer: "와",
      explanation: "주스 không có 받침 → dùng 와."
    },
    {
      id: 3,
      sentence: "편의점 ( ? ) 식당이 있어요.",
      hintVi: "Có cửa hàng tiện lợi và nhà hàng.",
      options: ["과", "와"],
      answer: "과",
      explanation: "편의점 có 받침 ㅁ → dùng 과."
    },
    {
      id: 4,
      sentence: "날씨 ( ? ) 계절을 공부해요.",
      hintVi: "Tôi học về thời tiết và các mùa.",
      options: ["과", "와"],
      answer: "와",
      explanation: "날씨 không có 받침 → dùng 와."
    },
    {
      id: 5,
      sentence: "김밥 ( ? ) 라면을 주문했어요.",
      hintVi: "Tôi đã gọi cơm cuộn và mì gói.",
      options: ["과", "와"],
      answer: "과",
      explanation: "김밥 có 받침 ㅂ → dùng 과."
    },
    {
      id: 6,
      sentence: "피자 ( ? ) 치킨이 맛있어요.",
      hintVi: "Pizza và gà rán rất ngon.",
      options: ["과", "와"],
      answer: "와",
      explanation: "피자 không có 받침 → dùng 와."
    },
    {
      id: 7,
      sentence: "비빔밥 ( ? ) 불고기를 좋아해요.",
      hintVi: "Tôi thích cơm trộn và thịt bò xào ngọt.",
      options: ["과", "와"],
      answer: "과",
      explanation: "비빔밥 có 받침 ㅂ → dùng 과."
    },
    {
      id: 8,
      sentence: "우동 ( ? ) 자장면을 먹어요.",
      hintVi: "Tôi ăn mì Udon và mì tương đen.",
      options: ["과", "와"],
      answer: "과",
      explanation: "우동 có 받침 ㅇ → dùng 과."
    },
    {
      id: 9,
      sentence: "사과 ( ? ) 과자를 샀어요.",
      hintVi: "Tôi đã mua táo và bánh kẹo.",
      options: ["과", "와"],
      answer: "와",
      explanation: "사과 không có 받침 → dùng 와."
    },
    {
      id: 10,
      sentence: "숟가락 ( ? ) 젓가락을 주세요.",
      hintVi: "Làm ơn cho tôi thìa và đũa.",
      options: ["과", "와"],
      answer: "과",
      explanation: "숟가락 có 받침 ㄱ → dùng 과."
    },
    {
      id: 11,
      sentence: "의자 ( ? ) 책상이 있어요.",
      hintVi: "Có cái ghế và cái bàn.",
      options: ["과", "와"],
      answer: "와",
      explanation: "의자 không có 받침 → dùng 와."
    },
    {
      id: 12,
      sentence: "가방 ( ? ) 우산이 있어요.",
      hintVi: "Có cặp sách và cái ô.",
      options: ["과", "와"],
      answer: "과",
      explanation: "가방 có 받침 ㅇ → dùng 과."
    },
    {
      id: 13,
      sentence: "어머니 ( ? ) 아버지께서 계세요.",
      hintVi: "Có mẹ và bố ở nhà.",
      options: ["과", "와"],
      answer: "와",
      explanation: "어머니 không có 받침 → dùng 와."
    },
    {
      id: 14,
      sentence: "할아버지 ( ? ) 할머니께서 집에 계세요.",
      hintVi: "Có ông và bà ở nhà.",
      options: ["과", "와"],
      answer: "와",
      explanation: "할아버지 không có 받침 → dùng 와."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      prompt: "1. 다음 문장과 관계있는 그림을 고르십시오.",
      svgType: "food_q1",
      box: "김밥입니다.",
      options: [
        "① Tranh cơm trộn",
        "② Tranh canh kim chi",
        "③ Tranh cơm cuộn rong biển",
        "④ Tranh mì gói"
      ],
      correctIndex: 2,
      explanation: "김밥입니다 nghĩa là 'Đây là cơm cuộn rong biển', tương ứng với tranh ③."
    },
    {
      id: 2,
      prompt: "2. 다음 단어와 관계있는 것은 무엇입니까?",
      box: "김치찌개",
      options: [
        "① 날씨",
        "② 가구",
        "③ 음식",
        "④ 도시"
      ],
      correctIndex: 2,
      explanation: "김치찌개 (canh kim chi) thuộc nhóm 음식 (món ăn). 날씨: thời tiết, 가구: đồ nội thất, 도시: thành phố."
    },
    {
      id: 3,
      prompt: "3. 다음 중 문법적으로 맞는 문장을 고르십시오.",
      options: [
        "① 주스과 우유를 마셔요.",
        "② 김밥와 라면을 주세요.",
        "③ 편의점과 식당이 있어요.",
        "④ 우동와 돈가스를 먹어요."
      ],
      correctIndex: 2,
      explanation: "편의점 có 받침 ㅁ → dùng 과 (편의점과 식당이 있어요, ③ đúng). ① 주스 không có 받침 → 주스와; ② 김밥 có 받침 ㅂ → 김밥과; ④ 우동 có 받침 ㅇ → 우동과."
    },
    {
      id: 4,
      prompt: "4. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "커피숍에 갔어요. 커피를 한 ( ____ ) 마셨어요.",
      options: [
        "① 명",
        "② 권",
        "③ 잔",
        "④ 개"
      ],
      correctIndex: 2,
      explanation: "Đơn vị đếm ly / cốc cà phê là 잔 (한 잔 = 1 ly). 명: người, 권: quyển sách, 개: cái (đồ vật)."
    },
    {
      id: 5,
      prompt: "5. 다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "최근에는 키오스크를 이용해 음식을 주문하는 가게가 많아지고 있습니다. 키오스크는 화면을 보면서 원하는 메뉴를 직접 선택하고 카드로 계산할 수 있어서 아주 편리합니다. 하지만 아직 키오스크가 없는 작은 식당도 있습니다.",
      vocab: [
        { kr: "최근", vi: "gần đây" },
        { kr: "키오스크", vi: "máy gọi món tự động" },
        { kr: "이용하다", vi: "sử dụng" },
        { kr: "메뉴를 선택하다", vi: "chọn thực đơn / món" },
        { kr: "계산하다", vi: "tính tiền, thanh toán" },
        { kr: "편리하다", vi: "tiện lợi" }
      ],
      translation: "Gần đây, các cửa hàng sử dụng máy gọi món tự động (kiosk) để đặt đồ ăn ngày càng nhiều. Với máy kiosk, bạn có thể nhìn màn hình để tự chọn món mình muốn và thanh toán bằng thẻ nên rất tiện lợi. Tuy nhiên, vẫn có những quán ăn nhỏ chưa có máy kiosk.",
      options: [
        "① 키오스크는 현금 결제만 가능합니다.",
        "② 키오스크를 이용하면 주문이 편리합니다.",
        "③ 키오스크에서는 메뉴를 선택할 수 없습니다.",
        "④ 키오스크를 모든 가게에서 이용할 수 있습니다."
      ],
      correctIndex: 1,
      explanation: "Đoạn văn nói dùng 키오스크 rất tiện lợi (편리합니다) nên ② đúng. ① sai vì thanh toán bằng thẻ (카드); ③ sai vì tự chọn được menu; ④ sai vì vẫn có quán nhỏ chưa có."
    },
    {
      id: 6,
      prompt: "6. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "가: 뭐 드시겠어요?\n나: 비빔밥 ( ____ ) 주세요.",
      options: [
        "① 한 그릇",
        "② 하나 그릇",
        "③ 한 명",
        "④ 한 권"
      ],
      correctIndex: 0,
      explanation: "하나 rút gọn thành 한 trước đơn vị 그릇 (tô/bát lớn) → 비빔밥 한 그릇 주세요 (① đúng)."
    },
    {
      id: 7,
      prompt: "7. 다음 중 문법적으로 맞는 문장을 고르십시오.",
      options: [
        "① 물 네 병하고 빵 두 개 주세요.",
        "② 물 넷 병하고 빵 둘 개 주세요.",
        "③ 불고기 하나 접시 주세요.",
        "④ 학생 세 잔이 있어요."
      ],
      correctIndex: 0,
      explanation: "넷 rút gọn thành 네 (네 병) và 둘 rút gọn thành 두 (두 개) nên ① đúng. ③ phải là 한 접시; ④ đơn vị đếm học sinh là 명 (세 명), không dùng 잔."
    },
    {
      id: 8,
      prompt: "8. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "한국 식당에서는 김치나 나물 같은 ( ____ )을 무료로 줍니다.",
      options: [
        "① 반찬",
        "② 영수증",
        "③ 키오스크",
        "④ 젓가락"
      ],
      correctIndex: 0,
      explanation: "Kim chi (김치) và rau trộn (나물) là các món ăn kèm (반찬) thường được phục vụ miễn phí ở quán ăn Hàn Quốc. 영수증: hóa đơn, 키오스크: máy gọi món, 젓가락: đũa."
    }
  ]
};
