const LESSON_DATA = {
  meta: {
    lessonNumber: 4,
    titleKr: "동작과 사물",
    titleVi: "Hành động và Đồ vật",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai4",
    pdfPath: "./assets/pdf/Dap_an_Bai_4_EPS.pdf"
  },

  // TAB 1: LUYỆN NGHE & PHÂN BIỆT TỪ VỰNG HÀNH ĐỘNG & ĐỒ VẬT (12 câu trắc nghiệm 4 đáp án)
  listening: [
    {
      id: 1,
      level: "Nghe phân biệt: Động từ sinh hoạt",
      audio: "./assets/audio/q01.mp3",
      transcript: "자다",
      translation: "Ngủ",
      answer: "자다",
      options: ["자다", "사다", "가다", "오다"],
      correctIndex: 0,
      explanation: "자다 (ngủ) bắt đầu bằng phụ âm ㅈ, khác với 사다 (mua) và 가다 (đi)."
    },
    {
      id: 2,
      level: "Nghe phân biệt: Động từ sinh hoạt",
      audio: "./assets/audio/q02.mp3",
      transcript: "쉬다",
      translation: "Nghỉ ngơi",
      answer: "쉬다",
      options: ["씻다", "쉬다", "쓰다", "읽다"],
      correctIndex: 1,
      explanation: "쉬다 (nghỉ ngơi) có nguyên âm đôi 위 và không có 받침, khác với 씻다 (rửa)."
    },
    {
      id: 3,
      level: "Nghe phân biệt: Động từ sinh hoạt",
      audio: "./assets/audio/q03.mp3",
      transcript: "읽다",
      translation: "Đọc",
      answer: "읽다",
      options: ["일하다", "있다", "읽다", "먹다"],
      correctIndex: 2,
      explanation: "읽다 (đọc) đọc là ik-tta (âm cuối căng), khác với 일하다 (làm việc)."
    },
    {
      id: 4,
      level: "Nghe phân biệt: Động từ sinh hoạt",
      audio: "./assets/audio/q04.mp3",
      transcript: "일하다",
      translation: "Làm việc",
      answer: "일하다",
      options: ["읽다", "요리하다", "운동하다", "일하다"],
      correctIndex: 3,
      explanation: "일하다 (làm việc) đọc nối âm ㄹ sang thành i-ra-da."
    },
    {
      id: 5,
      level: "Nghe phân biệt: Đồ ăn & Thức uống",
      audio: "./assets/audio/q05.mp3",
      transcript: "사과",
      translation: "Quả táo",
      answer: "사과",
      options: ["사과", "과자", "우유", "커피"],
      correctIndex: 0,
      explanation: "사과 (quả táo) mở đầu bằng 사, khác với 과자 (bánh quy/snack)."
    },
    {
      id: 6,
      level: "Nghe phân biệt: Đồ ăn & Thức uống",
      audio: "./assets/audio/q06.mp3",
      transcript: "과자",
      translation: "Bánh quy / Snack",
      answer: "과자",
      options: ["사과", "과자", "빵", "밥"],
      correctIndex: 1,
      explanation: "과자 (bánh quy/snack) mở đầu bằng nguyên âm đôi 과, khác với 사과 (quả táo)."
    },
    {
      id: 7,
      level: "Nghe phân biệt: Đồ ăn & Thức uống",
      audio: "./assets/audio/q07.mp3",
      transcript: "우유",
      translation: "Sữa",
      answer: "우유",
      options: ["영화", "주스", "우유", "커피"],
      correctIndex: 2,
      explanation: "우유 (sữa) gồm hai nguyên âm tròn môi 우 và 유."
    },
    {
      id: 8,
      level: "Nghe phân biệt: Giải trí & Đời sống",
      audio: "./assets/audio/q08.mp3",
      transcript: "영화",
      translation: "Phim",
      answer: "영화",
      options: ["우유", "전화", "쇼핑", "영화"],
      correctIndex: 3,
      explanation: "영화 (phim) có 받침 ㅇ ở âm tiết đầu 영."
    },
    {
      id: 9,
      level: "Nghe phân biệt: Động từ sinh hoạt",
      audio: "./assets/audio/q09.mp3",
      transcript: "요리하다",
      translation: "Nấu ăn",
      answer: "요리하다",
      options: ["요리하다", "운동하다", "전화하다", "공부하다"],
      correctIndex: 0,
      explanation: "요리하다 (nấu ăn) mở đầu bằng 요, khác với 운동하다 (tập thể dục)."
    },
    {
      id: 10,
      level: "Nghe phân biệt: Động từ sinh hoạt",
      audio: "./assets/audio/q10.mp3",
      transcript: "운동하다",
      translation: "Tập thể dục",
      answer: "운동하다",
      options: ["요리하다", "운동하다", "쇼핑하다", "공부하다"],
      correctIndex: 1,
      explanation: "운동하다 (tập thể dục) có 받침 ㄴ ở âm tiết đầu 운."
    },
    {
      id: 11,
      level: "Nghe phân biệt: Đồ vật & Sách báo",
      audio: "./assets/audio/q11.mp3",
      transcript: "신문",
      translation: "Tờ báo",
      answer: "신문",
      options: ["책", "빵", "신문", "물"],
      correctIndex: 2,
      explanation: "신문 (tờ báo) gồm hai âm tiết, kết thúc bằng 받침 ㄴ."
    },
    {
      id: 12,
      level: "Nghe phân biệt: Đồ ăn & Thức uống",
      audio: "./assets/audio/q12.mp3",
      transcript: "주스",
      translation: "Nước ép",
      answer: "주스",
      options: ["커피", "우유", "물", "주스"],
      correctIndex: 3,
      explanation: "주스 (nước ép) gồm hai âm tiết 주 và 스."
    }
  ],

  // TAB 2: FLASHCARD ĐỘNG TỪ, DANH TỪ & TỪ VỰNG EPS (41 thẻ — 1 từ / 1 thẻ)
  vocab: [
    // Nhóm 1: Động từ sinh hoạt (14 thẻ - Xanh dương)
    { id: "v01", group: "verb", groupColor: "blue", groupLabel: "Động từ sinh hoạt", meaning: "làm việc", korean: "일하다", audio: "./assets/audio/v01.mp3" },
    { id: "v02", group: "verb", groupColor: "blue", groupLabel: "Động từ sinh hoạt", meaning: "học tập", korean: "공부하다", audio: "./assets/audio/v02.mp3" },
    { id: "v03", group: "verb", groupColor: "blue", groupLabel: "Động từ sinh hoạt", meaning: "tập thể dục", korean: "운동하다", audio: "./assets/audio/v03.mp3" },
    { id: "v04", group: "verb", groupColor: "blue", groupLabel: "Động từ sinh hoạt", meaning: "gọi điện thoại", korean: "전화하다", audio: "./assets/audio/v04.mp3" },
    { id: "v05", group: "verb", groupColor: "blue", groupLabel: "Động từ sinh hoạt", meaning: "nấu ăn", korean: "요리하다", audio: "./assets/audio/v05.mp3" },
    { id: "v06", group: "verb", groupColor: "blue", groupLabel: "Động từ sinh hoạt", meaning: "mua sắm", korean: "쇼핑하다", audio: "./assets/audio/v06.mp3" },
    { id: "v07", group: "verb", groupColor: "blue", groupLabel: "Động từ sinh hoạt", meaning: "nghỉ ngơi", korean: "쉬다", audio: "./assets/audio/v07.mp3" },
    { id: "v08", group: "verb", groupColor: "blue", groupLabel: "Động từ sinh hoạt", meaning: "ngủ", korean: "자다", audio: "./assets/audio/v08.mp3" },
    { id: "v09", group: "verb", groupColor: "blue", groupLabel: "Động từ sinh hoạt", meaning: "đi", korean: "가다", audio: "./assets/audio/v09.mp3" },
    { id: "v10", group: "verb", groupColor: "blue", groupLabel: "Động từ sinh hoạt", meaning: "đến", korean: "오다", audio: "./assets/audio/v10.mp3" },
    { id: "v11", group: "verb", groupColor: "blue", groupLabel: "Động từ sinh hoạt", meaning: "ăn", korean: "먹다", audio: "./assets/audio/v11.mp3" },
    { id: "v12", group: "verb", groupColor: "blue", groupLabel: "Động từ sinh hoạt", meaning: "uống", korean: "마시다", audio: "./assets/audio/v12.mp3" },
    { id: "v13", group: "verb", groupColor: "blue", groupLabel: "Động từ sinh hoạt", meaning: "xem", korean: "보다", audio: "./assets/audio/v13.mp3" },
    { id: "v14", group: "verb", groupColor: "blue", groupLabel: "Động từ sinh hoạt", meaning: "đọc", korean: "읽다", audio: "./assets/audio/v14.mp3" },

    // Nhóm 2: Danh từ đi kèm (15 thẻ - Xanh lá)
    { id: "v15", group: "noun", groupColor: "green", groupLabel: "Danh từ đi kèm", meaning: "cơm", korean: "밥", audio: "./assets/audio/v15.mp3" },
    { id: "v16", group: "noun", groupColor: "green", groupLabel: "Danh từ đi kèm", meaning: "bánh mì", korean: "빵", audio: "./assets/audio/v16.mp3" },
    { id: "v17", group: "noun", groupColor: "green", groupLabel: "Danh từ đi kèm", meaning: "quả táo", korean: "사과", audio: "./assets/audio/v17.mp3" },
    { id: "v18", group: "noun", groupColor: "green", groupLabel: "Danh từ đi kèm", meaning: "bánh quy / snack", korean: "과자", audio: "./assets/audio/v18.mp3" },
    { id: "v19", group: "noun", groupColor: "green", groupLabel: "Danh từ đi kèm", meaning: "nước", korean: "물", audio: "./assets/audio/v19.mp3" },
    { id: "v20", group: "noun", groupColor: "green", groupLabel: "Danh từ đi kèm", meaning: "nước ép", korean: "주스", audio: "./assets/audio/v20.mp3" },
    { id: "v21", group: "noun", groupColor: "green", groupLabel: "Danh từ đi kèm", meaning: "sữa", korean: "우유", audio: "./assets/audio/v21.mp3" },
    { id: "v22", group: "noun", groupColor: "green", groupLabel: "Danh từ đi kèm", meaning: "cà phê", korean: "커피", audio: "./assets/audio/v22.mp3" },
    { id: "v23", group: "noun", groupColor: "green", groupLabel: "Danh từ đi kèm", meaning: "ti-vi", korean: "텔레비전", audio: "./assets/audio/v23.mp3" },
    { id: "v24", group: "noun", groupColor: "green", groupLabel: "Danh từ đi kèm", meaning: "phim", korean: "영화", audio: "./assets/audio/v24.mp3" },
    { id: "v25", group: "noun", groupColor: "green", groupLabel: "Danh từ đi kèm", meaning: "sách", korean: "책", audio: "./assets/audio/v25.mp3" },
    { id: "v26", group: "noun", groupColor: "green", groupLabel: "Danh từ đi kèm", meaning: "báo", korean: "신문", audio: "./assets/audio/v26.mp3" },
    { id: "v27", group: "noun", groupColor: "green", groupLabel: "Danh từ đi kèm", meaning: "bây giờ", korean: "지금", audio: "./assets/audio/v27.mp3" },
    { id: "v28", group: "noun", groupColor: "green", groupLabel: "Danh từ đi kèm", meaning: "hôm nay", korean: "오늘", audio: "./assets/audio/v28.mp3" },
    { id: "v29", group: "noun", groupColor: "green", groupLabel: "Danh từ đi kèm", meaning: "cái gì", korean: "뭐", audio: "./assets/audio/v29.mp3" },

    // Nhóm 3: Từ vựng EPS bổ sung (12 thẻ - Vàng cam)
    { id: "v30", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "văn hóa ngồi bệt trên sàn", korean: "좌식 문화", audio: "./assets/audio/v30.mp3" },
    { id: "v31", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "hệ thống sưởi dưới sàn nhà Hàn Quốc", korean: "온돌", audio: "./assets/audio/v31.mp3" },
    { id: "v32", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "sàn nhà, mặt sàn", korean: "바닥", audio: "./assets/audio/v32.mp3" },
    { id: "v33", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "cởi giày dép", korean: "신발을 벗다", audio: "./assets/audio/v33.mp3" },
    { id: "v34", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "mang / đi giày dép", korean: "신발을 신다", audio: "./assets/audio/v34.mp3" },
    { id: "v35", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "dùng bữa, ăn cơm", korean: "식사하다", audio: "./assets/audio/v35.mp3" },
    { id: "v36", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "nghỉ ngơi", korean: "휴식을 취하다", audio: "./assets/audio/v36.mp3" },
    { id: "v37", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "một chai", korean: "한 병", audio: "./assets/audio/v37.mp3" },
    { id: "v38", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "một ly / cốc", korean: "한 잔", audio: "./assets/audio/v38.mp3" },
    { id: "v39", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "nghe nhạc", korean: "음악을 듣다", audio: "./assets/audio/v39.mp3" },
    { id: "v40", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "viết thư", korean: "편지를 쓰다", audio: "./assets/audio/v40.mp3" },
    { id: "v41", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "chụp ảnh", korean: "사진을 찍다", audio: "./assets/audio/v41.mp3" }
  ],

  // TAB 3: FLASHCARD LUYỆN CHIA ĐUÔI '-아요 / 어요 / 해요' (15 thẻ)
  grammar: [
    { id: "g01", branch: "ayo", branchColor: "blue", branchLabel: "Đuôi -아요", promptVi: "가다 (đi)", korean: "가요", phonetic: "Trùng nguyên âm ㅏ nên lược bớt 1 ㅏ.", audio: "./assets/audio/g01.mp3" },
    { id: "g02", branch: "ayo", branchColor: "blue", branchLabel: "Đuôi -아요", promptVi: "자다 (ngủ)", korean: "자요", phonetic: "Trùng nguyên âm ㅏ nên lược bớt 1 ㅏ.", audio: "./assets/audio/g02.mp3" },
    { id: "g03", branch: "ayo", branchColor: "blue", branchLabel: "Đuôi -아요", promptVi: "오다 (đến)", korean: "와요", phonetic: "ㅗ + ㅏ gộp thành ㅘ.", audio: "./assets/audio/g03.mp3" },
    { id: "g04", branch: "ayo", branchColor: "blue", branchLabel: "Đuôi -아요", promptVi: "보다 (xem)", korean: "봐요", phonetic: "ㅗ + ㅏ gộp thành ㅘ.", audio: "./assets/audio/g04.mp3" },
    { id: "g05", branch: "eoyo", branchColor: "green", branchLabel: "Đuôi -어요", promptVi: "먹다 (ăn)", korean: "먹어요", phonetic: "Nguyên âm ㅓ → + 어요 (nối âm ㄱ sang 어).", audio: "./assets/audio/g05.mp3" },
    { id: "g06", branch: "eoyo", branchColor: "green", branchLabel: "Đuôi -어요", promptVi: "읽다 (đọc)", korean: "읽어요", phonetic: "Nguyên âm ㅣ → + 어요 (nối âm ㄱ sang 어).", audio: "./assets/audio/g06.mp3" },
    { id: "g07", branch: "eoyo", branchColor: "green", branchLabel: "Đuôi -어요", promptVi: "쉬다 (nghỉ ngơi)", korean: "쉬어요", phonetic: "Nguyên âm khác ㅏ/ㅗ → + 어요.", audio: "./assets/audio/g07.mp3" },
    { id: "g08", branch: "eoyo", branchColor: "green", branchLabel: "Đuôi -어요", promptVi: "마시다 (uống)", korean: "마셔요", phonetic: "ㅣ + ㅓ gộp thành ㅕ.", audio: "./assets/audio/g08.mp3" },
    { id: "g09", branch: "eoyo", branchColor: "green", branchLabel: "Đuôi -어요", promptVi: "쓰다 (viết / dùng)", korean: "써요", phonetic: "Lược bỏ nguyên âm ㅡ rồi cộng 어요.", audio: "./assets/audio/g09.mp3" },
    { id: "g10", branch: "haeyo", branchColor: "orange", branchLabel: "Đuôi -해요", promptVi: "일하다 (làm việc)", korean: "일해요", phonetic: "Động từ kết thúc bằng 하다 → đổi thành 해요.", audio: "./assets/audio/g10.mp3" },
    { id: "g11", branch: "haeyo", branchColor: "orange", branchLabel: "Đuôi -해요", promptVi: "공부하다 (học tập)", korean: "공부해요", phonetic: "Động từ kết thúc bằng 하다 → đổi thành 해요.", audio: "./assets/audio/g11.mp3" },
    { id: "g12", branch: "haeyo", branchColor: "orange", branchLabel: "Đuôi -해요", promptVi: "운동하다 (tập thể dục)", korean: "운동해요", phonetic: "하다 đổi thành 해요 (có thể tách: 운동을 해요).", audio: "./assets/audio/g12.mp3" },
    { id: "g13", branch: "haeyo", branchColor: "orange", branchLabel: "Đuôi -해요", promptVi: "전화하다 (gọi điện thoại)", korean: "전화해요", phonetic: "하다 đổi thành 해요 (có thể tách: 전화를 해요).", audio: "./assets/audio/g13.mp3" },
    { id: "g14", branch: "haeyo", branchColor: "orange", branchLabel: "Đuôi -해요", promptVi: "요리하다 (nấu ăn)", korean: "요리해요", phonetic: "하다 đổi thành 해요 (có thể tách: 요리를 해요).", audio: "./assets/audio/g14.mp3" },
    { id: "g15", branch: "haeyo", branchColor: "orange", branchLabel: "Đuôi -해요", promptVi: "쇼핑하다 (mua sắm)", korean: "쇼핑해요", phonetic: "Động từ kết thúc bằng 하다 → đổi thành 해요.", audio: "./assets/audio/g15.mp3" }
  ],

  // TAB 4: BẪY TIỂU TỪ TÂN NGỮ '을' vs '를' (14 câu)
  particles: [
    { id: 1, sentence: "왕민 씨는 밥 ( ? ) 먹어요.", answer: "을", explanation: "밥 có 받침 ㅂ → dùng 을." },
    { id: 2, sentence: "프엉 씨는 사과 ( ? ) 먹어요.", answer: "를", explanation: "사과 không có 받침 → dùng 를." },
    { id: 3, sentence: "자야 씨는 책 ( ? ) 읽어요.", answer: "을", explanation: "책 có 받침 ㄱ → dùng 을." },
    { id: 4, sentence: "민민아웅 씨는 영화 ( ? ) 봐요.", answer: "를", explanation: "영화 không có 받침 → dùng 를." },
    { id: 5, sentence: "저는 텔레비전 ( ? ) 봐요.", answer: "을", explanation: "텔레비전 có 받침 ㄴ → dùng 을." },
    { id: 6, sentence: "동생은 주스 ( ? ) 마셔요.", answer: "를", explanation: "주스 không có 받침 → dùng 를." },
    { id: 7, sentence: "아버지는 신문 ( ? ) 읽어요.", answer: "을", explanation: "신문 có 받침 ㄴ → dùng 을." },
    { id: 8, sentence: "어머니는 커피 ( ? ) 마셔요.", answer: "를", explanation: "커피 không có 받침 → dùng 를." },
    { id: 9, sentence: "칼로 씨는 빵 ( ? ) 먹어요.", answer: "을", explanation: "빵 có 받침 ㅇ → dùng 을." },
    { id: 10, sentence: "유수프 씨는 우유 ( ? ) 마셔요.", answer: "를", explanation: "우유 không có 받침 → dùng 를." },
    { id: 11, sentence: "아궁 씨는 물 ( ? ) 마셔요.", answer: "을", explanation: "물 có 받침 ㄹ → dùng 을." },
    { id: 12, sentence: "마두 씨는 과자 ( ? ) 먹어요.", answer: "를", explanation: "과자 không có 받침 → dùng 를." },
    { id: 13, sentence: "저는 오늘 사진 ( ? ) 찍어요.", answer: "을", explanation: "사진 có 받침 ㄴ → dùng 을." },
    { id: 14, sentence: "친구는 지금 편지 ( ? ) 써요.", answer: "를", explanation: "편지 không có 받침 → dùng 를." }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      prompt: "1. 다음 그림을 보고 맞는 문장을 고르십시오.",
      svgType: "cooking",
      box: "",
      passage: "",
      options: [
        "① 자고 있습니다.",
        "② 요리를 하고 있습니다.",
        "③ 공부를 하고 있습니다.",
        "④ 운동을 하고 있습니다."
      ],
      correctIndex: 1,
      explanation: "Hình vẽ người đang nấu ăn bên bếp → Chọn ② 요리를 하고 있습니다. (① đang ngủ, ③ đang học bài, ④ đang tập thể dục)."
    },
    {
      id: 2,
      prompt: "2. 다음 그림을 보고 맞는 문장을 고르십시오.",
      svgType: "studying",
      box: "",
      passage: "",
      options: [
        "① 전화를 하고 있습니다.",
        "② 일을 하고 있습니다.",
        "③ 공부를 하고 있습니다.",
        "④ 쇼핑을 하고 있습니다."
      ],
      correctIndex: 2,
      explanation: "Hình vẽ người đang ngồi bàn học đọc sách → Chọn ③ 공부를 하고 있습니다. (① đang gọi điện thoại, ② đang làm việc, ④ đang mua sắm)."
    },
    {
      id: 3,
      prompt: "3. 다음 중 문법적으로 맞는 문장을 고르십시오.",
      box: "",
      passage: "",
      options: [
        "① 책이 읽어요.",
        "② 물을 마셔요.",
        "③ 전화에 해요.",
        "④ 신문는 봐요."
      ],
      correctIndex: 1,
      explanation: "② \"물을 마셔요.\" đúng tiểu từ tân ngữ 을/를 (물 có 받침 ㄹ → 을). Các câu sai: ① 책을 읽어요, ③ 전화를 해요, ④ 신문을 봐요."
    },
    {
      id: 4,
      prompt: "4. 다음 중 동사 활용이 맞는 문장을 고르십시오.",
      box: "",
      passage: "",
      options: [
        "① 운동을 하요.",
        "② 회사에 가아요.",
        "③ 커피를 마시요.",
        "④ 텔레비전을 봐요."
      ],
      correctIndex: 3,
      explanation: "④ \"텔레비전을 봐요.\" chia đúng (보다 → 봐요). Các câu sai: ① 하요 → 해요, ② 가아요 → 가요, ③ 마시요 → 마셔요."
    },
    {
      id: 5,
      prompt: "5. 다음 글을 읽고 내용과 같은 것을 고르십시오.",
      box: "",
      passage: "한국인들은 대부분 집안에서 신발을 벗고 생활하며 바닥에 앉아서 식사를 하거나 TV를 보기도 합니다. 이러한 좌식 문화는 한국의 전통 생활 방식이지만 요즘에는 침대나 소파, 식탁을 사용하는 젊은 사람들도 많아졌습니다.",
      vocab: [
        { kr: "신발을 벗다", vi: "cởi giày dép" },
        { kr: "생활하다", vi: "sinh hoạt" },
        { kr: "바닥", vi: "sàn nhà" },
        { kr: "식사를 하다", vi: "dùng bữa, ăn cơm" },
        { kr: "좌식 문화", vi: "văn hóa ngồi bệt" },
        { kr: "전통 생활 방식", vi: "phương thức sinh hoạt truyền thống" },
        { kr: "젊은 사람들", vi: "người trẻ tuổi" }
      ],
      translation: "Phần lớn người Hàn Quốc cởi giày dép để sinh hoạt trong nhà và cũng thường ngồi trên sàn để dùng bữa hoặc xem TV. Văn hóa ngồi bệt này là phương thức sinh hoạt truyền thống của Hàn Quốc, nhưng ngày nay cũng có nhiều người trẻ sử dụng giường, ghế sô-pha và bàn ăn.",
      options: [
        "① 좌식 문화는 한국의 전통 생활 방식입니다.",
        "② 한국인들은 집안에서 신발을 신고 생활합니다.",
        "③ 한국인들은 바닥에 앉아서 식사하지 않습니다.",
        "④ 젊은 사람들은 좌식 문화에 익숙하지 않습니다."
      ],
      correctIndex: 0,
      explanation: "Đoạn văn nêu rõ: \"좌식 문화는 한국의 전통 생활 방식\" (Văn hóa ngồi bệt là phương thức sinh hoạt truyền thống của Hàn Quốc) → Chọn ①."
    },
    {
      id: 6,
      prompt: "6. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "가: 지금 뭐 해요?\n나: 친구한테 ( ____ ).",
      passage: "",
      options: [
        "① 전화해요",
        "② 전화하요",
        "③ 전화어요",
        "④ 전화아요"
      ],
      correctIndex: 0,
      explanation: "Động từ kết thúc bằng 하다 luôn chia thành 해요 → Chọn ① 전화해요."
    },
    {
      id: 7,
      prompt: "7. 다음 중 문법적으로 맞는 문장을 고르십시오.",
      box: "",
      passage: "",
      options: [
        "① 저는 신문을 읽어요.",
        "② 저는 신문를 읽어요.",
        "③ 동생이 주스을 마셔요.",
        "④ 왕민 씨는 빵를 먹어요."
      ],
      correctIndex: 0,
      explanation: "신문 có 받침 ㄴ nên dùng 을 → ① \"저는 신문을 읽어요.\" đúng. (② 신문를 → 신문을, ③ 주스을 → 주스를, ④ 빵를 → 빵을)."
    },
    {
      id: 8,
      prompt: "8. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "한국 집에서는 현관에서 ( ____ ) 들어가야 해요.",
      passage: "",
      options: [
        "① 신발을 신고",
        "② 신발을 벗고",
        "③ 사진을 찍고",
        "④ 음악을 듣고"
      ],
      correctIndex: 1,
      explanation: "Ở nhà Hàn Quốc phải cởi giày dép ở sảnh ra vào (현관) rồi mới bước vào nhà → Chọn ② 신발을 벗고."
    }
  ]
};
