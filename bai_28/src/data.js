const LESSON_DATA = {
  meta: {
    lessonNumber: 28,
    titleKr: "한국의 명절",
    titleVi: "Các ngày lễ truyền thống của Hàn Quốc",
    pdfPath: "./assets/pdf/Dap_an_Bai_28_EPS.pdf",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai28"
  },

  // TAB 1: LUYỆN NGHE LỄ TẾT 설날 & 추석 (12 câu — phân bổ đều đáp án đúng 0/1/2/3)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Hoạt động ngày Tết",
      audio: "./assets/audio/q01.mp3",
      transcript: "덕담을 하다",
      translation: "nói lời chúc tốt đẹp",
      answer: "덕담을 하다",
      options: ["덕담을 하다", "덕담을 듣다", "세배하다", "절하다"],
      correctIndex: 0,
      explanation: "덕담을 하다 là nói lời chúc tốt đẹp, khác với 덕담을 듣다 (nghe lời chúc tốt đẹp)."
    },
    {
      id: 2,
      level: "Cấp 1 — Hoạt động ngày Tết",
      audio: "./assets/audio/q02.mp3",
      transcript: "덕담을 듣다",
      translation: "nghe lời chúc tốt đẹp",
      answer: "덕담을 듣다",
      options: ["덕담을 하다", "덕담을 듣다", "세뱃돈을 받다", "소원을 빌다"],
      correctIndex: 1,
      explanation: "덕담을 듣다 là nghe lời chúc tốt đẹp từ người lớn."
    },
    {
      id: 3,
      level: "Cấp 1 — Tiền lì xì ngày Tết",
      audio: "./assets/audio/q03.mp3",
      transcript: "세뱃돈을 주다",
      translation: "cho / mừng tiền lì xì",
      answer: "세뱃돈을 주다",
      options: ["세뱃돈을 받다", "선물을 드리다", "세뱃돈을 주다", "축의금을 내다"],
      correctIndex: 2,
      explanation: "세뱃돈을 주다 là mừng/cho tiền lì xì, trái nghĩa với 세뱃돈을 받다 (nhận tiền lì xì)."
    },
    {
      id: 4,
      level: "Cấp 1 — Tiền lì xì ngày Tết",
      audio: "./assets/audio/q04.mp3",
      transcript: "세뱃돈을 받다",
      translation: "nhận tiền lì xì",
      answer: "세뱃돈을 받다",
      options: ["세뱃돈을 주다", "덕담을 듣다", "떡국을 먹다", "세뱃돈을 받다"],
      correctIndex: 3,
      explanation: "세뱃돈을 받다 là nhận tiền lì xì ngày Tết."
    },
    {
      id: 5,
      level: "Cấp 2 — Trò chơi dân gian",
      audio: "./assets/audio/q05.mp3",
      transcript: "윷놀이",
      translation: "trò chơi tung gậy Yunnori",
      answer: "윷놀이",
      options: ["윷놀이", "제기차기", "연날리기", "줄다리기"],
      correctIndex: 0,
      explanation: "윷놀이 là trò chơi tung gậy truyền thống ngày Tết 설날."
    },
    {
      id: 6,
      level: "Cấp 2 — Trò chơi dân gian",
      audio: "./assets/audio/q06.mp3",
      transcript: "제기차기",
      translation: "trò chơi đá cầu",
      answer: "제기차기",
      options: ["윷놀이", "제기차기", "연날리기", "강강술래"],
      correctIndex: 1,
      explanation: "제기차기 là trò chơi đá cầu ngày Tết 설날."
    },
    {
      id: 7,
      level: "Cấp 2 — Trò chơi dân gian",
      audio: "./assets/audio/q07.mp3",
      transcript: "연날리기",
      translation: "trò chơi thả diều",
      answer: "연날리기",
      options: ["제기차기", "윷놀이", "연날리기", "줄다리기"],
      correctIndex: 2,
      explanation: "연날리기 là trò chơi thả diều ngày Tết 설날."
    },
    {
      id: 8,
      level: "Cấp 2 — Nghi lễ tổ tiên",
      audio: "./assets/audio/q08.mp3",
      transcript: "차례를 지내다",
      translation: "cúng lễ tổ tiên",
      answer: "차례를 지내다",
      options: ["성묘하다", "차례상을 차리다", "세배하다", "차례를 지내다"],
      correctIndex: 3,
      explanation: "차례를 지내다 là cúng lễ tổ tiên tại nhà vào sáng ngày lễ."
    },
    {
      id: 9,
      level: "Cấp 3 — Nghi lễ tổ tiên",
      audio: "./assets/audio/q09.mp3",
      transcript: "성묘하다",
      translation: "tảo mộ, viếng mộ tổ tiên",
      answer: "성묘하다",
      options: ["성묘하다", "차례를 지내다", "절하다", "세배하다"],
      correctIndex: 0,
      explanation: "성묘하다 là đi tảo mộ, viếng mộ tổ tiên."
    },
    {
      id: 10,
      level: "Cấp 3 — Món ăn truyền thống",
      audio: "./assets/audio/q10.mp3",
      transcript: "떡국",
      translation: "canh bánh gạo",
      answer: "떡국",
      options: ["송편", "떡국", "오곡밥", "팥죽"],
      correctIndex: 1,
      explanation: "떡국 là canh bánh gạo, món ăn truyền thống ngày Tết 설날."
    },
    {
      id: 11,
      level: "Cấp 3 — Món ăn truyền thống",
      audio: "./assets/audio/q11.mp3",
      transcript: "송편",
      translation: "bánh bán nguyệt Songpyeon",
      answer: "송편",
      options: ["떡국", "미역국", "송편", "삼계탕"],
      correctIndex: 2,
      explanation: "송편 là bánh bán nguyệt, món ăn truyền thống dịp Trung thu 추석."
    },
    {
      id: 12,
      level: "Cấp 3 — Trò chơi Trung thu",
      audio: "./assets/audio/q12.mp3",
      transcript: "강강술래",
      translation: "trò chơi múa vòng tròn",
      answer: "강강술래",
      options: ["줄다리기", "윷놀이", "연날리기", "강강술래"],
      correctIndex: 3,
      explanation: "강강술래 là trò chơi múa vòng tròn dưới ánh trăng đêm Trung thu."
    }
  ],

  // TAB 2: FLASHCARD 설날, 추석 & TỪ VỰNG EPS (42 thẻ đơn lẻ — không phiên âm [...])
  vocab: [
    // Nhóm 1: Ngày Tết 설날 (Xanh dương - 16 thẻ)
    { id: "v01", vi: "mặc hanbok", kr: "한복을 입다", group: "Ngày Tết 설날", color: "blue", audio: "./assets/audio/v01.mp3" },
    { id: "v02", vi: "cúi lạy chúc Tết người lớn", kr: "세배하다", group: "Ngày Tết 설날", color: "blue", audio: "./assets/audio/v02.mp3" },
    { id: "v03", vi: "nói lời chúc tốt đẹp", kr: "덕담을 하다", group: "Ngày Tết 설날", color: "blue", audio: "./assets/audio/v03.mp3" },
    { id: "v04", vi: "nghe lời chúc tốt đẹp", kr: "덕담을 듣다", group: "Ngày Tết 설날", color: "blue", audio: "./assets/audio/v04.mp3" },
    { id: "v05", vi: "cúng lễ tổ tiên", kr: "차례를 지내다", group: "Ngày Tết 설날", color: "blue", audio: "./assets/audio/v05.mp3" },
    { id: "v06", vi: "ăn canh bánh gạo", kr: "떡국을 먹다", group: "Ngày Tết 설날", color: "blue", audio: "./assets/audio/v06.mp3" },
    { id: "v07", vi: "nấu canh bánh gạo", kr: "떡국을 끓이다", group: "Ngày Tết 설날", color: "blue", audio: "./assets/audio/v07.mp3" },
    { id: "v08", vi: "cho / mừng tiền lì xì", kr: "세뱃돈을 주다", group: "Ngày Tết 설날", color: "blue", audio: "./assets/audio/v08.mp3" },
    { id: "v09", vi: "nhận tiền lì xì", kr: "세뱃돈을 받다", group: "Ngày Tết 설날", color: "blue", audio: "./assets/audio/v09.mp3" },
    { id: "v10", vi: "cúi lạy", kr: "절하다", group: "Ngày Tết 설날", color: "blue", audio: "./assets/audio/v10.mp3" },
    { id: "v11", vi: "trò chơi Yunnori (tung gậy)", kr: "윷놀이", group: "Ngày Tết 설날", color: "blue", audio: "./assets/audio/v11.mp3" },
    { id: "v12", vi: "trò chơi đá cầu", kr: "제기차기", group: "Ngày Tết 설날", color: "blue", audio: "./assets/audio/v12.mp3" },
    { id: "v13", vi: "thả diều", kr: "연날리기", group: "Ngày Tết 설날", color: "blue", audio: "./assets/audio/v13.mp3" },
    { id: "v14", vi: "truyền thống", kr: "전통", group: "Ngày Tết 설날", color: "blue", audio: "./assets/audio/v14.mp3" },
    { id: "v15", vi: "kỳ nghỉ dài ngày", kr: "연휴", group: "Ngày Tết 설날", color: "blue", audio: "./assets/audio/v15.mp3" },
    { id: "v16", vi: "Chúc mừng năm mới", kr: "새해 복 많이 받으세요", group: "Ngày Tết 설날", color: "blue", audio: "./assets/audio/v16.mp3" },

    // Nhóm 2: Trung thu 추석 (Xanh lá - 14 thẻ)
    { id: "v17", vi: "về quê", kr: "고향에 내려가다", group: "Trung thu 추석", color: "green", audio: "./assets/audio/v17.mp3" },
    { id: "v18", vi: "về thăm bố mẹ", kr: "부모님을 찾아뵙다", group: "Trung thu 추석", color: "green", audio: "./assets/audio/v18.mp3" },
    { id: "v19", vi: "đến nhà họ hàng", kr: "친척집에 가다", group: "Trung thu 추석", color: "green", audio: "./assets/audio/v19.mp3" },
    { id: "v20", vi: "tảo mộ, viếng mộ tổ tiên", kr: "성묘하다", group: "Trung thu 추석", color: "green", audio: "./assets/audio/v20.mp3" },
    { id: "v21", vi: "chuẩn bị món ăn Trung thu", kr: "추석 음식을 장만하다", group: "Trung thu 추석", color: "green", audio: "./assets/audio/v21.mp3" },
    { id: "v22", vi: "làm bánh songpyeon", kr: "송편을 만들다", group: "Trung thu 추석", color: "green", audio: "./assets/audio/v22.mp3" },
    { id: "v23", vi: "bày mâm cúng tổ tiên", kr: "차례상을 차리다", group: "Trung thu 추석", color: "green", audio: "./assets/audio/v23.mp3" },
    { id: "v24", vi: "ngắm trăng rằm", kr: "보름달을 보다", group: "Trung thu 추석", color: "green", audio: "./assets/audio/v24.mp3" },
    { id: "v25", vi: "cầu nguyện, ước nguyện", kr: "소원을 빌다", group: "Trung thu 추석", color: "green", audio: "./assets/audio/v25.mp3" },
    { id: "v26", vi: "kéo co", kr: "줄다리기", group: "Trung thu 추석", color: "green", audio: "./assets/audio/v26.mp3" },
    { id: "v27", vi: "múa vòng tròn", kr: "강강술래", group: "Trung thu 추석", color: "green", audio: "./assets/audio/v27.mp3" },
    { id: "v28", vi: "hôm trước", kr: "전날", group: "Trung thu 추석", color: "green", audio: "./assets/audio/v28.mp3" },
    { id: "v29", vi: "tụ họp", kr: "모이다", group: "Trung thu 추석", color: "green", audio: "./assets/audio/v29.mp3" },
    { id: "v30", vi: "gặp (kính ngữ)", kr: "뵙다", group: "Trung thu 추석", color: "green", audio: "./assets/audio/v30.mp3" },

    // Nhóm 3: Từ vựng EPS bổ sung (Vàng cam - 12 thẻ)
    { id: "v31", vi: "âm lịch", kr: "음력", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v31.mp3" },
    { id: "v32", vi: "tổ tiên", kr: "조상", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v32.mp3" },
    { id: "v33", vi: "chia nhau ăn, cùng ăn", kr: "나눠 먹다", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v33.mp3" },
    { id: "v34", vi: "rau khô", kr: "말린 나물", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v34.mp3" },
    { id: "v35", vi: "các loại hạt có vỏ cứng", kr: "견과류", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v35.mp3" },
    { id: "v36", vi: "hạt cứng ăn rằm tháng Giêng", kr: "부럼", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v36.mp3" },
    { id: "v37", vi: "bệnh ngoài da", kr: "피부병", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v37.mp3" },
    { id: "v38", vi: "tên gọi khác của Trung thu", kr: "한가위", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v38.mp3" },
    { id: "v39", vi: "gạo mới thu hoạch", kr: "햅쌀", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v39.mp3" },
    { id: "v40", vi: "thu hoạch", kr: "수확하다", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v40.mp3" },
    { id: "v41", vi: "nấu, đun sôi", kr: "끓이다", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v41.mp3" },
    { id: "v42", vi: "ánh trăng", kr: "달빛", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v42.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-고 나서' & '-(으)ㄹ 줄 알다/모르다' (15 thẻ — mặt trước KHÔNG ghi chú thích quy tắc)
  grammar: [
    {
      id: "g01",
      branch: "gonaseo",
      branchLabel: "Trình tự hành động -고 나서",
      prompt: "Cúi lạy chúc Tết xong rồi tôi nghe lời chúc tốt đẹp. (세배하다)",
      answer: "세배를 하고 나서 덕담을 들었어요.",
      note: "Gắn -고 나서 trực tiếp sau gốc động từ.",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: "g02",
      branch: "gonaseo",
      branchLabel: "Trình tự hành động -고 나서",
      prompt: "Ăn cơm xong rồi tôi rửa bát. (먹다)",
      answer: "밥을 먹고 나서 설거지를 했어요.",
      note: "Gắn -고 나서 trực tiếp sau gốc 먹다.",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: "g03",
      branch: "gonaseo",
      branchLabel: "Trình tự hành động -고 나서",
      prompt: "Cúng tổ tiên xong rồi tôi ăn canh bánh gạo. (지내다)",
      answer: "차례를 지내고 나서 떡국을 먹었어요.",
      note: "Gắn -고 나서 trực tiếp sau gốc 지내다.",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: "g04",
      branch: "gonaseo",
      branchLabel: "Trình tự hành động -고 나서",
      prompt: "Chơi cầu lông xong rồi tôi đi tắm. (치다)",
      answer: "배드민턴을 치고 나서 샤워했어요.",
      note: "Gắn -고 나서 sau gốc 치다.",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: "g05",
      branch: "gonaseo",
      branchLabel: "Trình tự hành động -고 나서",
      prompt: "Tan làm xong rồi cùng đi dạo nhé. (퇴근하다)",
      answer: "퇴근하고 나서 같이 산책하러 가요.",
      note: "Gắn -고 나서 sau gốc 퇴근하다.",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: "g06",
      branch: "gonaseo",
      branchLabel: "Trình tự hành động -고 나서",
      prompt: "Đến nhà xong rồi tôi sẽ gọi điện. (도착하다)",
      answer: "집에 도착하고 나서 전화할게요.",
      note: "Gắn -고 나서 sau gốc 도착하다.",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: "g07",
      branch: "gonaseo",
      branchLabel: "Trình tự hành động -고 나서",
      prompt: "Xem phim xong rồi tôi đi mua sắm. (보다)",
      answer: "영화를 보고 나서 쇼핑했어요.",
      note: "Gắn -고 나서 sau gốc 보다.",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: "g08",
      branch: "jul",
      branchLabel: "Khả năng -(으)ㄹ 줄 알다/모르다",
      prompt: "Tôi biết chơi trò Yunnori. (하다)",
      answer: "윷놀이를 할 줄 알아요.",
      note: "하다 không có 받침 → + ㄹ 줄 알아요.",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: "g09",
      branch: "jul",
      branchLabel: "Khả năng -(으)ㄹ 줄 알다/모르다",
      prompt: "Tôi không biết trượt băng. (타다)",
      answer: "스케이트를 탈 줄 몰라요.",
      note: "타다 không có 받침 → + ㄹ 줄 몰라요.",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: "g10",
      branch: "jul",
      branchLabel: "Khả năng -(으)ㄹ 줄 알다/모르다",
      prompt: "Bạn có biết làm bánh gạo cay tteokbokki không? (만들다)",
      answer: "떡볶이를 만들 줄 알아요?",
      note: "만들다 có 받침 ㄹ → giữ nguyên ㄹ + 줄 알아요.",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: "g11",
      branch: "jul",
      branchLabel: "Khả năng -(으)ㄹ 줄 알다/모르다",
      prompt: "Tôi không biết làm bánh songpyeon. (만들다)",
      answer: "송편을 만들 줄 몰라요.",
      note: "만들다 giữ nguyên ㄹ + 줄 몰라요.",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: "g12",
      branch: "jul",
      branchLabel: "Khả năng -(으)ㄹ 줄 알다/모르다",
      prompt: "Tôi biết nấu canh bánh gạo. (끓이다)",
      answer: "떡국을 끓일 줄 알아요.",
      note: "끓이다 không có 받침 → + ㄹ 줄 알아요.",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: "g13",
      branch: "jul",
      branchLabel: "Khả năng -(으)ㄹ 줄 알다/모르다",
      prompt: "Tôi biết mặc hanbok. (입다)",
      answer: "한복을 입을 줄 알아요.",
      note: "입다 có 받침 ㅂ → + 을 줄 알아요.",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: "g14",
      branch: "jul",
      branchLabel: "Khả năng -(으)ㄹ 줄 알다/모르다",
      prompt: "Tôi biết ăn kim chi. (먹다)",
      answer: "김치를 먹을 줄 알아요.",
      note: "먹다 có 받침 ㄱ → + 을 줄 알아요.",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: "g15",
      branch: "jul",
      branchLabel: "Khả năng -(으)ㄹ 줄 알다/모르다",
      prompt: "Tôi không biết cúi lạy chúc Tết. (세배하다)",
      answer: "세배를 할 줄 몰라요.",
      note: "하다 không có 받침 → + ㄹ 줄 몰라요.",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: BẪY CHIA ĐUÔI '-(으)ㄹ 줄 알다/모르다' (14 câu — 2 nút chọn lớn: -을 줄 vs -ㄹ 줄)
  particles: [
    {
      id: 1,
      sentence: "한복을 입( ? ) 알아요.",
      hintVi: "입다",
      options: ["-을 줄", "-ㄹ 줄"],
      answer: "-을 줄",
      explanation: "입다 có 받침 ㅂ → 입을 줄."
    },
    {
      id: 2,
      sentence: "윷놀이를 하( ? ) 알아요.",
      hintVi: "하다",
      options: ["-을 줄", "-ㄹ 줄"],
      answer: "-ㄹ 줄",
      explanation: "하다 không có 받침 → 할 줄."
    },
    {
      id: 3,
      sentence: "떡국을 끓이( ? ) 알아요.",
      hintVi: "끓이다",
      options: ["-을 줄", "-ㄹ 줄"],
      answer: "-ㄹ 줄",
      explanation: "끓이다 không có 받침 → 끓일 줄."
    },
    {
      id: 4,
      sentence: "불고기를 만들( ? ) 몰라요.",
      hintVi: "만들다",
      options: ["-을 줄", "-ㄹ 줄"],
      answer: "-ㄹ 줄",
      explanation: "만들다 có 받침 ㄹ → giữ nguyên ㄹ → 만들 줄."
    },
    {
      id: 5,
      sentence: "김치를 먹( ? ) 알아요.",
      hintVi: "먹다",
      options: ["-을 줄", "-ㄹ 줄"],
      answer: "-을 줄",
      explanation: "먹다 có 받침 ㄱ → 먹을 줄."
    },
    {
      id: 6,
      sentence: "스케이트를 타( ? ) 몰라요.",
      hintVi: "타다",
      options: ["-을 줄", "-ㄹ 줄"],
      answer: "-ㄹ 줄",
      explanation: "타다 không có 받침 → 탈 줄."
    },
    {
      id: 7,
      sentence: "한국어 책을 읽( ? ) 알아요.",
      hintVi: "읽다",
      options: ["-을 줄", "-ㄹ 줄"],
      answer: "-을 줄",
      explanation: "읽다 có 받침 ㄺ → 읽을 줄."
    },
    {
      id: 8,
      sentence: "송편을 만들( ? ) 알아요.",
      hintVi: "만들다",
      options: ["-을 줄", "-ㄹ 줄"],
      answer: "-ㄹ 줄",
      explanation: "만들다 giữ nguyên ㄹ → 만들 줄."
    },
    {
      id: 9,
      sentence: "볼링을 치( ? ) 알아요.",
      hintVi: "치다",
      options: ["-을 줄", "-ㄹ 줄"],
      answer: "-ㄹ 줄",
      explanation: "치다 không có 받침 → 칠 줄."
    },
    {
      id: 10,
      sentence: "사진을 찍( ? ) 알아요.",
      hintVi: "찍다",
      options: ["-을 줄", "-ㄹ 줄"],
      answer: "-을 줄",
      explanation: "찍다 có 받침 ㄱ → 찍을 줄."
    },
    {
      id: 11,
      sentence: "자전거를 타( ? ) 알아요.",
      hintVi: "타다",
      options: ["-을 줄", "-ㄹ 줄"],
      answer: "-ㄹ 줄",
      explanation: "타다 không có 받침 → 탈 줄."
    },
    {
      id: 12,
      sentence: "길을 찾( ? ) 알아요.",
      hintVi: "찾다",
      options: ["-을 줄", "-ㄹ 줄"],
      answer: "-을 줄",
      explanation: "찾다 có 받침 ㅈ → 찾을 줄."
    },
    {
      id: 13,
      sentence: "영어를 하( ? ) 몰라요.",
      hintVi: "하다",
      options: ["-을 줄", "-ㄹ 줄"],
      answer: "-ㄹ 줄",
      explanation: "하다 không có 받침 → 할 줄."
    },
    {
      id: 14,
      sentence: "손을 씻( ? ) 알아요.",
      hintVi: "씻다",
      options: ["-을 줄", "-ㄹ 줄"],
      answer: "-을 줄",
      explanation: "씻다 có 받침 ㅅ → 씻을 줄."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT — câu 1–5 trang 328 giáo trình)
  reading: [
    {
      id: 1,
      prompt: "다음 중 문법에 맞는 문장을 고르십시오.",
      passage: "",
      options: [
        "① 한복을 입을 줄 알아요.",
        "② 떡국을 끓이을 줄 알아요.",
        "③ 윷놀이를 하을 줄 알아요.",
        "④ 불고기를 만들을 줄 알아요."
      ],
      correctIndex: 0,
      explanation: "① đúng vì 입다 có 받침 ㅂ cộng -을 줄 알아요. ② sai (끓일 줄), ③ sai (할 줄), ④ sai (만들 줄)."
    },
    {
      id: 2,
      prompt: "다음 중 단어의 쓰임이 맞는 문장을 고르십시오.",
      passage: "",
      options: [
        "① 할아버지께 덕담을 빌었어요.",
        "② 설날 아침에 떡국을 입었어요.",
        "③ 보름달을 보고 소원을 들었어요.",
        "④ 가족들하고 같이 차례를 지냈어요."
      ],
      correctIndex: 3,
      explanation: "④ đúng vì 차례를 지내다 là cúng lễ tổ tiên. ① sai (덕담을 듣다/하다), ② sai (떡국을 먹다), ③ sai (소원을 빌다)."
    },
    {
      id: 3,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "설날에 대리님이 회사 사람들을 대리님 집에 초대했습니다. 대리님이 직접 떡국을 ( &nbsp;&nbsp;&nbsp;&nbsp; ).",
      vocab: [
        { kr: "초대하다", vi: "mời" },
        { kr: "직접", vi: "trực tiếp, tự tay" },
        { kr: "떡국을 끓이다", vi: "nấu canh bánh gạo" }
      ],
      options: [
        "① 팔았습니다",
        "② 끓였습니다",
        "③ 끝냈습니다",
        "④ 읽었습니다"
      ],
      correctIndex: 1,
      explanation: "② 끓였습니다 đúng — nấu canh bánh gạo (떡국을 끓이다)."
    },
    {
      id: 4,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "이번 추석 연휴에는 고향 친구들하고 같이 집에서 고향 음식을 만들어 먹었습니다. 그리고 저녁에는 보름달을 보고 소원을 ( &nbsp;&nbsp;&nbsp;&nbsp; ).",
      vocab: [
        { kr: "연휴", vi: "kỳ nghỉ dài ngày" },
        { kr: "보름달", vi: "trăng rằm" },
        { kr: "소원을 빌다", vi: "cầu nguyện, ước nguyện" }
      ],
      options: [
        "① 빌었습니다",
        "② 차렸습니다",
        "③ 장만했습니다",
        "④ 만들었습니다"
      ],
      correctIndex: 0,
      explanation: "① 빌었습니다 đúng — ngắm trăng rằm và cầu nguyện điều ước (소원을 빌다)."
    },
    {
      id: 5,
      prompt: "다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "음력 8월 15일은 추석입니다. 추석 전날에는 가족들이 모여 송편을 만들고, 아침이 되면 조상들께 차례를 지내고 성묘를 합니다. 추석에는 그해 새로 수확한 쌀로 밥을 지어 먹습니다. 밤에는 달을 보며 소원을 빕니다. 예전에는 추석날 밤에 여성들이 손을 잡고 노래를 부르며 도는 놀이인 '강강술래'를 하기도 했습니다.",
      vocab: [
        { kr: "음력", vi: "âm lịch" },
        { kr: "전날", vi: "hôm trước" },
        { kr: "조상", vi: "tổ tiên" },
        { kr: "성묘하다", vi: "tảo mộ, viếng mộ tổ tiên" },
        { kr: "수확하다", vi: "thu hoạch" },
        { kr: "강강술래", vi: "múa vòng tròn đêm Trung thu" }
      ],
      translation: "Ngày 15 tháng 8 âm lịch là Trung thu (Chuseok). Hôm trước Trung thu, cả gia đình tụ họp làm bánh songpyeon, và đến sáng thì cúng lễ tổ tiên rồi đi tảo mộ. Vào dịp Trung thu, người ta nấu cơm bằng gạo mới thu hoạch trong năm đó để ăn. Buổi tối, mọi người ngắm trăng và cầu nguyện. Ngày xưa, vào đêm Trung thu phụ nữ còn nắm tay nhau hát và xoay vòng chơi trò chơi 'Ganggangsullae'.",
      options: [
        "① 추석 전날에 가족들이 성묘를 하러 갑니다.",
        "② 추석에는 새로 수확한 쌀로 밥을 짓습니다.",
        "③ 추석날 밤에 송편을 먹으면서 소원을 빕니다.",
        "④ 추석날 아침에는 여성들이 강강술래를 합니다."
      ],
      correctIndex: 1,
      explanation: "② đúng vì đoạn văn viết 추석에는 그해 새로 수확한 쌀로 밥을 지어 먹습니다. ① sai (đi tảo mộ vào sáng ngày lễ), ③ sai (làm songpyeon hôm trước), ④ sai (múa vòng tròn vào ban đêm)."
    },
    {
      id: 6,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "설날에는 어른들께 세배를 ( &nbsp;&nbsp;&nbsp;&nbsp; ) 덕담을 듣고 세뱃돈을 받습니다.",
      vocab: [
        { kr: "세배하다", vi: "cúi lạy chúc Tết người lớn" },
        { kr: "덕담을 듣다", vi: "nghe lời chúc tốt đẹp" },
        { kr: "세뱃돈", vi: "tiền lì xì" }
      ],
      options: [
        "① 하고 나서",
        "② 할 줄",
        "③ 하려고",
        "④ 하거나"
      ],
      correctIndex: 0,
      explanation: "① 하고 나서 đúng — cúi lạy chúc Tết xong rồi nghe lời chúc tốt đẹp và nhận tiền lì xì."
    },
    {
      id: 7,
      prompt: "다음 중 문법에 맞는 문장을 고르십시오.",
      passage: "",
      options: [
        "① 스케이트를 타을 줄 몰라요.",
        "② 떡국을 끓일 줄 알아요.",
        "③ 송편을 만들을 줄 몰라요.",
        "④ 김치를 먹ㄹ 줄 알아요."
      ],
      correctIndex: 1,
      explanation: "② đúng vì 끓이다 không có 받침 cộng -ㄹ 줄 알아요. ① sai (탈 줄), ③ sai (만들 줄), ④ sai (먹을 줄)."
    },
    {
      id: 8,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "정월대보름에는 피부병이 생기지 않도록 땅콩이나 호두 같은 ( &nbsp;&nbsp;&nbsp;&nbsp; )을/를 깨물어 먹습니다.",
      vocab: [
        { kr: "정월대보름", vi: "rằm tháng Giêng âm lịch" },
        { kr: "피부병", vi: "bệnh ngoài da" },
        { kr: "부럼", vi: "hạt cứng ăn rằm tháng Giêng" }
      ],
      options: [
        "① 부럼",
        "② 떡국",
        "③ 송편",
        "④ 미역국"
      ],
      correctIndex: 0,
      explanation: "① 부럼 đúng — hạt cứng ăn vào rằm tháng Giêng (정월대보름) để phòng tránh bệnh ngoài da."
    }
  ]
};
