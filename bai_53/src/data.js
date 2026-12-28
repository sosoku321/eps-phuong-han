const LESSON_DATA = {
  meta: {
    lessonNumber: 53,
    titleKr: "산업 안전 및 보건 표지",
    titleVi: "Biển báo an toàn & vệ sinh lao động",
    pdfPath: "./assets/pdf/Dap_an_Bai_53_EPS.pdf",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai53"
  },

  // TAB 1: LUYỆN NGHE BIỂN BÁO CẢNH BÁO & BIỂN BÁO CẤM (12 câu — phân bổ đều đáp án đúng 0/1/2/3)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Biển báo cảnh báo",
      audio: "./assets/audio/q01.mp3",
      transcript: "추락",
      translation: "ngã từ trên cao",
      answer: "추락",
      options: ["추락", "낙하물", "바닥면 장애물", "미끄러운 표면"],
      correctIndex: 0,
      explanation: "추락 là cảnh báo ngã từ trên cao xuống (떨어지면 허리나 머리를 다칠 수 있어요)."
    },
    {
      id: 2,
      level: "Cấp 1 — Biển báo cảnh báo",
      audio: "./assets/audio/q02.mp3",
      transcript: "낙하물",
      translation: "vật rơi từ trên cao",
      answer: "낙하물",
      options: ["추락", "낙하물", "바닥면 장애물", "전기"],
      correctIndex: 1,
      explanation: "낙하물 là cảnh báo vật rơi từ trên cao xuống (위에서 물체가 떨어질 수 있어요)."
    },
    {
      id: 3,
      level: "Cấp 1 — Biển báo cảnh báo",
      audio: "./assets/audio/q03.mp3",
      transcript: "독성 물질",
      translation: "chất độc hại",
      answer: "독성 물질",
      options: ["인화 물질", "방사능 물질", "독성 물질", "생물학적 위해"],
      correctIndex: 2,
      explanation: "독성 물질 là cảnh báo chất độc hại, cần cẩn thận khi xử lý."
    },
    {
      id: 4,
      level: "Cấp 1 — Biển báo cảnh báo",
      audio: "./assets/audio/q04.mp3",
      transcript: "인화 물질",
      translation: "chất dễ cháy",
      answer: "인화 물질",
      options: ["독성 물질", "뜨거운 표면", "방사능 물질", "인화 물질"],
      correctIndex: 3,
      explanation: "인화 물질 là cảnh báo chất dễ cháy (불이 붙을 수 있어요)."
    },
    {
      id: 5,
      level: "Cấp 2 — Biển báo cảnh báo",
      audio: "./assets/audio/q05.mp3",
      transcript: "미끄러운 표면",
      translation: "bề mặt trơn trượt",
      answer: "미끄러운 표면",
      options: ["뜨거운 표면", "바닥면 장애물", "미끄러운 표면", "추락"],
      correctIndex: 2,
      explanation: "미끄러운 표면 là cảnh báo bề mặt trơn trượt (바닥이 미끄러워요)."
    },
    {
      id: 6,
      level: "Cấp 2 — Biển báo cảnh báo",
      audio: "./assets/audio/q06.mp3",
      transcript: "뜨거운 표면",
      translation: "bề mặt nóng",
      answer: "뜨거운 표면",
      options: ["미끄러운 표면", "뜨거운 표면", "인화 물질", "전기"],
      correctIndex: 1,
      explanation: "뜨거운 표면 là cảnh báo bề mặt nóng, cẩn thận bị bỏng (데다)."
    },
    {
      id: 7,
      level: "Cấp 2 — Biển báo cấm",
      audio: "./assets/audio/q07.mp3",
      transcript: "통행 금지",
      translation: "cấm đi lại / qua lại",
      answer: "통행 금지",
      options: ["지게차 접근 금지", "금연", "착화 금지", "통행 금지"],
      correctIndex: 3,
      explanation: "통행 금지 là biển cấm đi lại / qua lại (지나가지 마세요)."
    },
    {
      id: 8,
      level: "Cấp 2 — Biển báo cấm",
      audio: "./assets/audio/q08.mp3",
      transcript: "지게차 접근 금지",
      translation: "cấm xe nâng tiếp cận",
      answer: "지게차 접근 금지",
      options: ["지게차 접근 금지", "통행 금지", "승강기 승객용 사용 금지", "야외용 신발 금지"],
      correctIndex: 0,
      explanation: "지게차 접근 금지 là biển cấm xe nâng và xe công nghiệp đi vào."
    },
    {
      id: 9,
      level: "Cấp 3 — Biển báo cấm",
      audio: "./assets/audio/q09.mp3",
      transcript: "손 삽입 금지",
      translation: "cấm thò tay vào",
      answer: "손 삽입 금지",
      options: ["만지지 마시오", "손 삽입 금지", "기대지 마시오", "장갑을 착용하지 마시오"],
      correctIndex: 1,
      explanation: "손 삽입 금지 là biển cấm thò tay vào máy móc hoặc vật thể."
    },
    {
      id: 10,
      level: "Cấp 3 — Biển báo cấm",
      audio: "./assets/audio/q10.mp3",
      transcript: "만지지 마시오",
      translation: "cấm chạm vào",
      answer: "만지지 마시오",
      options: ["손 삽입 금지", "기대지 마시오", "스위치 상태 변경 금지", "만지지 마시오"],
      correctIndex: 3,
      explanation: "만지지 마시오 là biển cấm chạm tay vào."
    },
    {
      id: 11,
      level: "Cấp 3 — Biển báo cấm",
      audio: "./assets/audio/q11.mp3",
      transcript: "기대지 마시오",
      translation: "cấm tựa vào",
      answer: "기대지 마시오",
      options: ["기대지 마시오", "만지지 마시오", "손 삽입 금지", "통행 금지"],
      correctIndex: 0,
      explanation: "기대지 마시오 là biển cấm tựa người vào."
    },
    {
      id: 12,
      level: "Cấp 3 — Biển báo cấm",
      audio: "./assets/audio/q12.mp3",
      transcript: "물로 불을 끄지 마시오",
      translation: "cấm dùng nước dập lửa",
      answer: "물로 불을 끄지 마시오",
      options: ["착화 금지", "금연", "물로 불을 끄지 마시오", "독성 물질"],
      correctIndex: 2,
      explanation: "물로 불을 끄지 마시오 là biển cấm dùng nước để dập lửa."
    }
  ],

  // TAB 2: FLASHCARD CẢNH BÁO, CẤM & AN TOÀN LAO ĐỘNG (46 thẻ đơn lẻ — không phiên âm ngoặc vuông)
  // 3 nhóm màu: blue (Biển báo cảnh báo - Xanh dương), red (Biển báo cấm - Đỏ cam), amber (Từ vựng EPS bổ sung - Vàng hổ phách)
  vocab: [
    // Biển báo cảnh báo (20 thẻ — Xanh dương)
    { id: "v01", kr: "일반 경고표지", vi: "biển cảnh báo chung", group: "Biển báo cảnh báo", color: "blue", audio: "./assets/audio/v01.mp3" },
    { id: "v02", kr: "방사능 물질", vi: "chất phóng xạ", group: "Biển báo cảnh báo", color: "blue", audio: "./assets/audio/v02.mp3" },
    { id: "v03", kr: "바닥면 장애물", vi: "chướng ngại vật trên sàn", group: "Biển báo cảnh báo", color: "blue", audio: "./assets/audio/v03.mp3" },
    { id: "v04", kr: "추락", vi: "ngã từ trên cao", group: "Biển báo cảnh báo", color: "blue", audio: "./assets/audio/v04.mp3" },
    { id: "v05", kr: "전기", vi: "điện (nguy cơ điện giật)", group: "Biển báo cảnh báo", color: "blue", audio: "./assets/audio/v05.mp3" },
    { id: "v06", kr: "미끄러운 표면", vi: "bề mặt trơn trượt", group: "Biển báo cảnh báo", color: "blue", audio: "./assets/audio/v06.mp3" },
    { id: "v07", kr: "생물학적 위해", vi: "nguy hại sinh học", group: "Biển báo cảnh báo", color: "blue", audio: "./assets/audio/v07.mp3" },
    { id: "v08", kr: "지게차와 산업용 운반기계", vi: "xe nâng & máy vận chuyển công nghiệp", group: "Biển báo cảnh báo", color: "blue", audio: "./assets/audio/v08.mp3" },
    { id: "v09", kr: "독성 물질", vi: "chất độc hại", group: "Biển báo cảnh báo", color: "blue", audio: "./assets/audio/v09.mp3" },
    { id: "v10", kr: "뜨거운 표면", vi: "bề mặt nóng", group: "Biển báo cảnh báo", color: "blue", audio: "./assets/audio/v10.mp3" },
    { id: "v11", kr: "인화 물질", vi: "chất dễ cháy", group: "Biển báo cảnh báo", color: "blue", audio: "./assets/audio/v11.mp3" },
    { id: "v12", kr: "낙하물", vi: "vật rơi từ trên cao", group: "Biển báo cảnh báo", color: "blue", audio: "./assets/audio/v12.mp3" },
    { id: "v13", kr: "미끄럽다", vi: "trơn trượt", group: "Biển báo cảnh báo", color: "blue", audio: "./assets/audio/v13.mp3" },
    { id: "v14", kr: "그냥", vi: "chỉ, đơn thuần", group: "Biển báo cảnh báo", color: "blue", audio: "./assets/audio/v14.mp3" },
    { id: "v15", kr: "위험하다", vi: "nguy hiểm", group: "Biển báo cảnh báo", color: "blue", audio: "./assets/audio/v15.mp3" },
    { id: "v16", kr: "상황", vi: "tình huống", group: "Biển báo cảnh báo", color: "blue", audio: "./assets/audio/v16.mp3" },
    { id: "v17", kr: "알리다", vi: "thông báo, cho biết", group: "Biển báo cảnh báo", color: "blue", audio: "./assets/audio/v17.mp3" },
    { id: "v18", kr: "취급하다", vi: "xử lý, sử dụng", group: "Biển báo cảnh báo", color: "blue", audio: "./assets/audio/v18.mp3" },
    { id: "v19", kr: "데다", vi: "bị bỏng", group: "Biển báo cảnh báo", color: "blue", audio: "./assets/audio/v19.mp3" },
    { id: "v20", kr: "떨어지다", vi: "rơi xuống, ngã xuống", group: "Biển báo cảnh báo", color: "blue", audio: "./assets/audio/v20.mp3" },

    // Biển báo cấm (18 thẻ — Đỏ cam, bao gồm 2 từ bổ sung v45, v46)
    { id: "v21", kr: "일반적인 금지표지", vi: "biển cấm chung", group: "Biển báo cấm", color: "red", audio: "./assets/audio/v21.mp3" },
    { id: "v22", kr: "금연", vi: "cấm hút thuốc", group: "Biển báo cấm", color: "red", audio: "./assets/audio/v22.mp3" },
    { id: "v23", kr: "착화 금지", vi: "cấm lửa / nguồn đánh lửa", group: "Biển báo cấm", color: "red", audio: "./assets/audio/v23.mp3" },
    { id: "v24", kr: "통행 금지", vi: "cấm đi lại / qua lại", group: "Biển báo cấm", color: "red", audio: "./assets/audio/v24.mp3" },
    { id: "v25", kr: "장갑을 착용하지 마시오", vi: "cấm đeo găng tay", group: "Biển báo cấm", color: "red", audio: "./assets/audio/v25.mp3" },
    { id: "v26", kr: "물로 불을 끄지 마시오", vi: "cấm dùng nước dập lửa", group: "Biển báo cấm", color: "red", audio: "./assets/audio/v26.mp3" },
    { id: "v27", kr: "손 삽입 금지", vi: "cấm thò tay vào", group: "Biển báo cấm", color: "red", audio: "./assets/audio/v27.mp3" },
    { id: "v28", kr: "지게차 접근 금지", vi: "cấm xe nâng tiếp cận", group: "Biển báo cấm", color: "red", audio: "./assets/audio/v28.mp3" },
    { id: "v29", kr: "스위치 상태 변경 금지", vi: "cấm đổi trạng thái công tắc", group: "Biển báo cấm", color: "red", audio: "./assets/audio/v29.mp3" },
    { id: "v30", kr: "휴대용 그라인더 사용 금지", vi: "cấm dùng máy mài cầm tay", group: "Biển báo cấm", color: "red", audio: "./assets/audio/v30.mp3" },
    { id: "v31", kr: "승강기 승객용 사용 금지", vi: "cấm dùng thang nâng cho người", group: "Biển báo cấm", color: "red", audio: "./assets/audio/v31.mp3" },
    { id: "v32", kr: "야외용 신발 금지", vi: "cấm giày đi ngoài trời", group: "Biển báo cấm", color: "red", audio: "./assets/audio/v32.mp3" },
    { id: "v33", kr: "만지지 마시오", vi: "cấm chạm vào", group: "Biển báo cấm", color: "red", audio: "./assets/audio/v33.mp3" },
    { id: "v34", kr: "기대지 마시오", vi: "cấm tựa vào", group: "Biển báo cấm", color: "red", audio: "./assets/audio/v34.mp3" },
    { id: "v35", kr: "통로", vi: "lối đi lại", group: "Biển báo cấm", color: "red", audio: "./assets/audio/v35.mp3" },
    { id: "v36", kr: "지나가다", vi: "đi ngang qua", group: "Biển báo cấm", color: "red", audio: "./assets/audio/v36.mp3" },
    { id: "v45", kr: "사진 촬영 금지", vi: "cấm chụp ảnh", group: "Biển báo cấm", color: "red", audio: "./assets/audio/v45.mp3" },
    { id: "v46", kr: "달리기 금지", vi: "cấm chạy", group: "Biển báo cấm", color: "red", audio: "./assets/audio/v46.mp3" },

    // Từ vựng EPS bổ sung (8 thẻ — Vàng hổ phách)
    { id: "v37", kr: "안내 표지", vi: "biển báo chỉ dẫn / thông báo", group: "Từ vựng EPS bổ sung", color: "amber", audio: "./assets/audio/v37.mp3" },
    { id: "v38", kr: "지시 표지", vi: "biển báo hiệu lệnh", group: "Từ vựng EPS bổ sung", color: "amber", audio: "./assets/audio/v38.mp3" },
    { id: "v39", kr: "유출되다", vi: "bị rò rỉ, thoát ra ngoài", group: "Từ vựng EPS bổ sung", color: "amber", audio: "./assets/audio/v39.mp3" },
    { id: "v40", kr: "감전되다", vi: "bị điện giật", group: "Từ vựng EPS bổ sung", color: "amber", audio: "./assets/audio/v40.mp3" },
    { id: "v41", kr: "승강기", vi: "thang máy / thang nâng hàng", group: "Từ vựng EPS bổ sung", color: "amber", audio: "./assets/audio/v41.mp3" },
    { id: "v42", kr: "핸드카", vi: "xe đẩy tay", group: "Từ vựng EPS bổ sung", color: "amber", audio: "./assets/audio/v42.mp3" },
    { id: "v43", kr: "휴대폰 사용 금지", vi: "cấm sử dụng điện thoại", group: "Từ vựng EPS bổ sung", color: "amber", audio: "./assets/audio/v43.mp3" },
    { id: "v44", kr: "식음료 금지", vi: "cấm ăn uống", group: "Từ vựng EPS bổ sung", color: "amber", audio: "./assets/audio/v44.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-았더니/었더니' & '-아/어 있다' (15 thẻ — ẩn gợi ý quy tắc ở mặt trước)
  grammar: [
    {
      id: "g01",
      branch: "atdeoni",
      branchLabel: "-았더니/었더니",
      prompt: "Vào phòng nghỉ thì thấy tổ trưởng đang ở đó. (가다)",
      answer: "휴게실에 갔더니 반장님이 계셨어요.",
      note: "가다 nguyên âm ㅏ -> 갔더니",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: "g02",
      branch: "atdeoni",
      branchLabel: "-았더니/었더니",
      prompt: "Giúp đồng nghiệp làm việc thì họ mời tôi ăn cơm. (도와주다)",
      answer: "동료의 작업을 도와줬더니 밥을 사 줬어요.",
      note: "도와주다 -> 도와줬더니",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: "g03",
      branch: "atdeoni",
      branchLabel: "-았더니/었더니",
      prompt: "Uống thuốc cảm xong thì thấy buồn ngủ. (먹다)",
      answer: "감기약을 먹었더니 졸려요.",
      note: "먹다 nguyên âm ㅓ -> 먹었더니",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: "g04",
      branch: "atdeoni",
      branchLabel: "-았더니/었더니",
      prompt: "Tôi gọi điện thoại thì nghe bảo đang bận. (전화하다)",
      answer: "전화했더니 바쁘다고 해요.",
      note: "하다 -> 했더니",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: "g05",
      branch: "atdeoni",
      branchLabel: "-았더니/었더니",
      prompt: "Lau dọn bằng nước xong thì sàn rất trơn trượt. (물청소하다)",
      answer: "물청소를 했더니 바닥이 아주 미끄러워요.",
      note: "하다 -> 했더니",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: "g06",
      branch: "atdeoni",
      branchLabel: "-았더니/었더니",
      prompt: "Đi tham gia tập huấn lao động nước ngoài thì họ phát sách cho. (가다)",
      answer: "외국인 근로자 교육을 받으러 갔더니 책을 주더라고요.",
      note: "가다 -> 갔더니",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: "g07",
      branch: "atdeoni",
      branchLabel: "-았더니/었더니",
      prompt: "Chạy máy lâu quá thì máy nóng lên. (작동하다)",
      answer: "기계를 오래 작동했더니 뜨거워졌어요.",
      note: "하다 -> 했더니",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: "g08",
      branch: "atdeoni",
      branchLabel: "-았더니/었더니",
      prompt: "Đeo găng tay an toàn xong thì an toàn hơn hẳn. (끼다)",
      answer: "안전장갑을 꼈더니 훨씬 안전해요.",
      note: "끼다 nguyên âm ㅣ -> 꼈더니",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: "g09",
      branch: "aeoitta",
      branchLabel: "-아/어 있다",
      prompt: "Hàng tồn kho vẫn còn lại. (남다)",
      answer: "재고가 아직 남아 있어요.",
      note: "남다 tự động từ, nguyên âm ㅏ -> 남아 있다",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: "g10",
      branch: "aeoitta",
      branchLabel: "-아/어 있다",
      prompt: "Cửa phòng nghỉ đang mở sẵn. (열리다)",
      answer: "휴게실 문이 열려 있어요.",
      note: "열리다 tự động từ -> 열려 있다",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: "g11",
      branch: "aeoitta",
      branchLabel: "-아/어 있다",
      prompt: "Ở đằng kia có dán biển báo cấm đi lại. (붙다)",
      answer: "저기에 통행금지 표지가 붙어 있어요.",
      note: "붙다 tự động từ -> 붙어 있다",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: "g12",
      branch: "aeoitta",
      branchLabel: "-아/어 있다",
      prompt: "Bây giờ hàng hóa đã đến nhà kho rồi. (도착하다)",
      answer: "지금 창고에 물건이 도착해 있어요.",
      note: "도착하다 -> 도착해 있다",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: "g13",
      branch: "aeoitta",
      branchLabel: "-아/어 있다",
      prompt: "Đèn ở xưởng làm việc đang bật sẵn. (켜지다)",
      answer: "작업장 불이 켜져 있어요.",
      note: "켜지다 tự động từ -> 켜져 있다",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: "g14",
      branch: "aeoitta",
      branchLabel: "-아/어 있다",
      prompt: "Trên sàn nhà có rơi nhiều rác. (떨어지다)",
      answer: "바닥에 쓰레기가 많이 떨어져 있어요.",
      note: "떨어지다 tự động từ -> 떨어져 있다",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: "g15",
      branch: "aeoitta",
      branchLabel: "-아/어 있다",
      prompt: "Cửa sổ đang đóng từ sáng nay. (닫히다)",
      answer: "아침부터 창문이 닫혀 있어요.",
      note: "닫히다 tự động từ -> 닫혀 있다",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: BẪY CHIA ĐUÔI '-았더니 / -었더니 / -했더니' (14 câu — 3 nút chọn lớn)
  particles: [
    {
      id: 1,
      sentence: "휴게실에 ( ? ) 반장님이 계셨어요.",
      hintVi: "가다",
      options: ["-았더니", "-었더니", "-했더니"],
      answer: "-았더니",
      explanation: "가다 nguyên âm ㅏ -> 갔더니."
    },
    {
      id: 2,
      sentence: "공장에 일찍 ( ? ) 아무도 없었어요.",
      hintVi: "오다",
      options: ["-았더니", "-었더니", "-했더니"],
      answer: "-았더니",
      explanation: "오다 nguyên âm ㅗ -> 왔더니."
    },
    {
      id: 3,
      sentence: "바닥을 ( ? ) 아주 깨끗해요.",
      hintVi: "닦다",
      options: ["-았더니", "-었더니", "-했더니"],
      answer: "-았더니",
      explanation: "닦다 nguyên âm ㅏ -> 닦았더니."
    },
    {
      id: 4,
      sentence: "지게차를 ( ? ) 편하게 옮겼어요.",
      hintVi: "타다",
      options: ["-았더니", "-었더니", "-했더니"],
      answer: "-았더니",
      explanation: "타다 nguyên âm ㅏ -> 탔더니."
    },
    {
      id: 5,
      sentence: "감기약을 ( ? ) 졸려요.",
      hintVi: "먹다",
      options: ["-았더니", "-었더니", "-했더니"],
      answer: "-었더니",
      explanation: "먹다 nguyên âm ㅓ -> 먹었더니."
    },
    {
      id: 6,
      sentence: "동료를 ( ? ) 밥을 사 줬어요.",
      hintVi: "도와주다",
      options: ["-았더니", "-었더니", "-했더니"],
      answer: "-었더니",
      explanation: "도와주다 nguyên âm ㅜ -> 도와줬더니."
    },
    {
      id: 7,
      sentence: "안전장갑을 ( ? ) 안전해요.",
      hintVi: "끼다",
      options: ["-았더니", "-었더니", "-했더니"],
      answer: "-었더니",
      explanation: "끼다 nguyên âm ㅣ -> 꼈더니."
    },
    {
      id: 8,
      sentence: "창문을 ( ? ) 시원해요.",
      hintVi: "열다",
      options: ["-았더니", "-었더니", "-했더니"],
      answer: "-었더니",
      explanation: "열다 nguyên âm ㅕ -> 열었더니."
    },
    {
      id: 9,
      sentence: "안전 책을 ( ? ) 표지 의미를 알게 되었어요.",
      hintVi: "읽다",
      options: ["-았더니", "-었더니", "-했더니"],
      answer: "-었더니",
      explanation: "읽다 nguyên âm ㅣ -> 읽었더니."
    },
    {
      id: 10,
      sentence: "따뜻한 물을 ( ? ) 목이 편해요.",
      hintVi: "마시다",
      options: ["-았더니", "-었더니", "-했더니"],
      answer: "-었더니",
      explanation: "마시다 nguyên âm ㅣ -> 마셨더니."
    },
    {
      id: 11,
      sentence: "반장님께 ( ? ) 회의 중이래요.",
      hintVi: "전화하다",
      options: ["-았더니", "-었더니", "-했더니"],
      answer: "-했더니",
      explanation: "하다 -> 전화했더니."
    },
    {
      id: 12,
      sentence: "아침에 ( ? ) 바닥이 미끄러워요.",
      hintVi: "물청소하다",
      options: ["-았더니", "-었더니", "-했더니"],
      answer: "-했더니",
      explanation: "하다 -> 물청소했더니."
    },
    {
      id: 13,
      sentence: "기계를 오래 ( ? ) 표면이 뜨거워요.",
      hintVi: "작동하다",
      options: ["-았더니", "-었더니", "-했더니"],
      answer: "-했더니",
      explanation: "하다 -> 작동했더니."
    },
    {
      id: 14,
      sentence: "스위치를 미리 ( ? ) 문제가 없었어요.",
      hintVi: "점검하다",
      options: ["-았더니", "-었더니", "-했더니"],
      answer: "-했더니",
      explanation: "하다 -> 점검했더니."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT — phân bổ đều đáp án 0/1/2/3, có SVG biển báo câu 1 & 2)
  reading: [
    {
      id: 1,
      prompt: "1. 다음 표지를 보고 맞는 것을 고르십시오.",
      svgType: "sign-hot-surface",
      options: [
        "경고: 미끄러운 표면",
        "경고: 뜨거운 표면",
        "경고: 전기",
        "경고: 낙하물"
      ],
      correctIndex: 1,
      explanation: "Biển tam giác vàng có ký hiệu hơi nóng bốc lên cảnh báo bề mặt nóng (뜨거운 표면), nhắc cẩn thận kẻo bị bỏng -> ② 경고: 뜨거운 표면."
    },
    {
      id: 2,
      prompt: "2. 다음 표지를 보고 맞는 것을 고르십시오.",
      svgType: "sign-no-entry",
      options: [
        "금연",
        "착화 금지",
        "손 삽입 금지",
        "통행 금지"
      ],
      correctIndex: 3,
      explanation: "Biển tròn đỏ có dấu gạch ngang trắng là biển cấm đi lại / qua lại (통행 금지) -> ④ 통행 금지."
    },
    {
      id: 3,
      prompt: "3. 다음 중 단어의 쓰임이 맞는 문장을 고르십시오.",
      options: [
        "담배를 마시면 안 됩니다.",
        "사진을 뿌리면 안 됩니다.",
        "장갑을 끼면 안 됩니다.",
        "물로 불을 켜면 안 됩니다."
      ],
      correctIndex: 2,
      explanation: "③ đúng (장갑을 끼면 안 됩니다 = không được đeo găng tay). ① phải là 담배를 피우다; ② 사진을 찍다; ④ 물로 불을 끄다."
    },
    {
      id: 4,
      prompt: "4. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "우리 회사에는 작업장 밖에도 금연 표지가 붙어 있습니다. 작업장 밖에서도 담배를 ( ____ ) 안 됩니다.",
      options: [
        "피우면",
        "바꾸면",
        "옮기면",
        "만들면"
      ],
      correctIndex: 0,
      explanation: "Biển báo 금연 (cấm hút thuốc) -> 담배를 피우면 안 됩니다 (không được hút thuốc) -> ① 피우면."
    },
    {
      id: 5,
      prompt: "5. 다음 설명은 어떤 표지를 말합니까?",
      passage: "위험한 것을 조심할 수 있도록 미리 주의를 주기 위하여 만든 표지입니다.",
      options: [
        "안내 표지",
        "경고 표지",
        "지시 표지",
        "금지 표지"
      ],
      correctIndex: 1,
      explanation: "Biển báo nhắc nhở chú ý trước để đề phòng nguy hiểm là biển báo cảnh báo (경고 표지) -> ② 경고 표지."
    },
    {
      id: 6,
      prompt: "6. 다음 중 문법이 맞는 문장을 고르십시오.",
      options: [
        "작업장 문을 열어 있었어요.",
        "휴게실에 갔다가 반장님이 계셨어요.",
        "물청소를 하더니 바닥이 미끄러워요.",
        "작업장 문이 열려 있어요."
      ],
      correctIndex: 3,
      explanation: "④ đúng (tự động từ 열리다 + -어 있다 -> 열려 있어요). ① dùng sai ngoại động từ; ②/③ sai cấu trúc so với -았더니/었더니."
    },
    {
      id: 7,
      prompt: "7. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "저기에 지게차 통행금지 표지가 ( ____ ) 있으니까 지나가면 안 돼요.",
      options: [
        "붙여",
        "붙는",
        "붙어",
        "붙인"
      ],
      correctIndex: 2,
      explanation: "Chủ ngữ là 표지가 (tự động từ 붙다 = được dán sẵn) -> 붙어 있어요 -> ③ 붙어."
    },
    {
      id: 8,
      prompt: "8. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "여기는 독성 물질이 있으니까 ( ____ )할 때 조심해야 됩니다.",
      options: [
        "취급",
        "착화",
        "추락",
        "통행"
      ],
      correctIndex: 0,
      explanation: "독성 물질 (chất độc hại) cần cẩn thận khi xử lý / sử dụng (취급하다) -> ① 취급."
    }
  ]
};
