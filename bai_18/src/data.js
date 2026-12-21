const LESSON_DATA = {
  meta: {
    lessonNumber: 18,
    titleKr: "취미",
    titleVi: "Sở thích",
    pdfPath: "./assets/pdf/Dap_an_Bai_18_EPS.pdf",
    mqttTopicBase: "eps-phuong-han/bai18"
  },

  // TAB 1: LUYỆN NGHE SỞ THÍCH & THỂ THAO (12 câu)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Sở thích",
      audio: "./assets/audio/q01.mp3",
      transcript: "낚시하다",
      translation: "câu cá",
      answer: "낚시하다",
      options: ["낚시하다", "등산하다", "독서하다", "여행하다"],
      correctIndex: 0,
      explanation: "낚시하다 nghĩa là câu cá, khác với 등산하다 (leo núi)."
    },
    {
      id: 2,
      level: "Cấp 1 — Sở thích",
      audio: "./assets/audio/q02.mp3",
      transcript: "등산하다",
      translation: "leo núi",
      answer: "등산하다",
      options: ["낚시하다", "등산하다", "노래하다", "수영하다"],
      correctIndex: 1,
      explanation: "등산하다 nghĩa là leo núi (등산 = leo núi)."
    },
    {
      id: 3,
      level: "Cấp 1 — Nhạc cụ",
      audio: "./assets/audio/q03.mp3",
      transcript: "기타를 치다",
      translation: "chơi đàn guitar",
      answer: "기타를 치다",
      options: ["피아노를 치다", "사진을 찍다", "기타를 치다", "춤을 추다"],
      correctIndex: 2,
      explanation: "기타를 치다 nghĩa là chơi đàn guitar, mở đầu bằng 기타."
    },
    {
      id: 4,
      level: "Cấp 1 — Nhạc cụ",
      audio: "./assets/audio/q04.mp3",
      transcript: "피아노를 치다",
      translation: "chơi đàn piano",
      answer: "피아노를 치다",
      options: ["기타를 치다", "그림을 그리다", "노래하다", "피아노를 치다"],
      correctIndex: 3,
      explanation: "피아노를 치다 nghĩa là chơi đàn piano."
    },
    {
      id: 5,
      level: "Cấp 2 — Thể thao",
      audio: "./assets/audio/q05.mp3",
      transcript: "축구",
      translation: "bóng đá",
      answer: "축구",
      options: ["축구", "농구", "야구", "배구"],
      correctIndex: 0,
      explanation: "축구 nghĩa là bóng đá, khác với 농구 (bóng rổ) và 야구 (bóng chày)."
    },
    {
      id: 6,
      level: "Cấp 2 — Thể thao",
      audio: "./assets/audio/q06.mp3",
      transcript: "농구",
      translation: "bóng rổ",
      answer: "농구",
      options: ["축구", "농구", "야구", "조깅"],
      correctIndex: 1,
      explanation: "농구 nghĩa là bóng rổ, mở đầu bằng phụ âm ㄴ."
    },
    {
      id: 7,
      level: "Cấp 2 — Thể thao",
      audio: "./assets/audio/q07.mp3",
      transcript: "야구",
      translation: "bóng chày",
      answer: "야구",
      options: ["축구", "농구", "야구", "수영"],
      correctIndex: 2,
      explanation: "야구 nghĩa là bóng chày, mở đầu bằng 야."
    },
    {
      id: 8,
      level: "Cấp 2 — Thể thao",
      audio: "./assets/audio/q08.mp3",
      transcript: "테니스",
      translation: "quần vợt (tennis)",
      answer: "테니스",
      options: ["배드민턴", "볼링", "골프", "테니스"],
      correctIndex: 3,
      explanation: "테니스 là môn quần vợt (tennis)."
    },
    {
      id: 9,
      level: "Cấp 2 — Thể thao",
      audio: "./assets/audio/q09.mp3",
      transcript: "배드민턴",
      translation: "cầu lông",
      answer: "배드민턴",
      options: ["배드민턴", "테니스", "볼링", "조깅"],
      correctIndex: 0,
      explanation: "배드민턴 là môn cầu lông."
    },
    {
      id: 10,
      level: "Cấp 3 — Thể thao",
      audio: "./assets/audio/q10.mp3",
      transcript: "스케이트",
      translation: "trượt băng",
      answer: "스케이트",
      options: ["스키", "스케이트", "자전거", "수영"],
      correctIndex: 1,
      explanation: "스케이트 là trượt băng, khác với 스키 (trượt tuyết)."
    },
    {
      id: 11,
      level: "Cấp 3 — Thể thao",
      audio: "./assets/audio/q11.mp3",
      transcript: "스키",
      translation: "trượt tuyết",
      answer: "스키",
      options: ["스케이트", "골프", "스키", "볼링"],
      correctIndex: 2,
      explanation: "스키 là trượt tuyết."
    },
    {
      id: 12,
      level: "Cấp 3 — Sở thích",
      audio: "./assets/audio/q12.mp3",
      transcript: "콘서트를 보다",
      translation: "xem buổi hòa nhạc",
      answer: "콘서트를 보다",
      options: ["운동 경기를 보다", "영화를 보다", "그림을 그리다", "콘서트를 보다"],
      correctIndex: 3,
      explanation: "콘서트를 보다 nghĩa là xem buổi hòa nhạc."
    }
  ],

  // TAB 2: FLASHCARD SỞ THÍCH, THỂ THAO & TỪ VỰNG EPS (44 thẻ đơn lẻ)
  // 20 Sở thích trong nhà & ngoài trời (blue) + 12 Môn thể thao (green) + 12 Từ vựng EPS bổ sung (orange)
  vocab: [
    // Nhóm 1: Sở thích trong nhà & ngoài trời (blue — 20 thẻ)
    { id: 1, group: "blue", groupLabel: "Sở thích trong nhà & ngoài trời", meaning: "đọc sách", korean: "독서하다", audio: "./assets/audio/v01.mp3" },
    { id: 2, group: "blue", groupLabel: "Sở thích trong nhà & ngoài trời", meaning: "học ngoại ngữ", korean: "외국어를 배우다", audio: "./assets/audio/v02.mp3" },
    { id: 3, group: "blue", groupLabel: "Sở thích trong nhà & ngoài trời", meaning: "nghe nhạc", korean: "음악을 듣다", audio: "./assets/audio/v03.mp3" },
    { id: 4, group: "blue", groupLabel: "Sở thích trong nhà & ngoài trời", meaning: "hát", korean: "노래하다", audio: "./assets/audio/v04.mp3" },
    { id: 5, group: "blue", groupLabel: "Sở thích trong nhà & ngoài trời", meaning: "xem phim", korean: "영화를 보다", audio: "./assets/audio/v05.mp3" },
    { id: 6, group: "blue", groupLabel: "Sở thích trong nhà & ngoài trời", meaning: "vẽ tranh", korean: "그림을 그리다", audio: "./assets/audio/v06.mp3" },
    { id: 7, group: "blue", groupLabel: "Sở thích trong nhà & ngoài trời", meaning: "chơi đàn guitar", korean: "기타를 치다", audio: "./assets/audio/v07.mp3" },
    { id: 8, group: "blue", groupLabel: "Sở thích trong nhà & ngoài trời", meaning: "chơi đàn piano", korean: "피아노를 치다", audio: "./assets/audio/v08.mp3" },
    { id: 9, group: "blue", groupLabel: "Sở thích trong nhà & ngoài trời", meaning: "nhảy múa", korean: "춤을 추다", audio: "./assets/audio/v09.mp3" },
    { id: 10, group: "blue", groupLabel: "Sở thích trong nhà & ngoài trời", meaning: "câu cá", korean: "낚시하다", audio: "./assets/audio/v10.mp3" },
    { id: 11, group: "blue", groupLabel: "Sở thích trong nhà & ngoài trời", meaning: "đi du lịch", korean: "여행하다", audio: "./assets/audio/v11.mp3" },
    { id: 12, group: "blue", groupLabel: "Sở thích trong nhà & ngoài trời", meaning: "leo núi", korean: "등산하다", audio: "./assets/audio/v12.mp3" },
    { id: 13, group: "blue", groupLabel: "Sở thích trong nhà & ngoài trời", meaning: "chụp ảnh", korean: "사진을 찍다", audio: "./assets/audio/v13.mp3" },
    { id: 14, group: "blue", groupLabel: "Sở thích trong nhà & ngoài trời", meaning: "xem trận đấu thể thao", korean: "운동 경기를 보다", audio: "./assets/audio/v14.mp3" },
    { id: 15, group: "blue", groupLabel: "Sở thích trong nhà & ngoài trời", meaning: "xem buổi hòa nhạc", korean: "콘서트를 보다", audio: "./assets/audio/v15.mp3" },
    { id: 16, group: "blue", groupLabel: "Sở thích trong nhà & ngoài trời", meaning: "vất vả, khó khăn", korean: "힘들다", audio: "./assets/audio/v16.mp3" },
    { id: 17, group: "blue", groupLabel: "Sở thích trong nhà & ngoài trời", meaning: "sống", korean: "살다", audio: "./assets/audio/v17.mp3" },
    { id: 18, group: "blue", groupLabel: "Sở thích trong nhà & ngoài trời", meaning: "thường xuyên", korean: "자주", audio: "./assets/audio/v18.mp3" },
    { id: 19, group: "blue", groupLabel: "Sở thích trong nhà & ngoài trời", meaning: "mạng internet", korean: "인터넷", audio: "./assets/audio/v19.mp3" },
    { id: 20, group: "blue", groupLabel: "Sở thích trong nhà & ngoài trời", meaning: "chủ yếu", korean: "주로", audio: "./assets/audio/v20.mp3" },

    // Nhóm 2: Môn thể thao (green — 12 thẻ)
    { id: 21, group: "green", groupLabel: "Môn thể thao", meaning: "bóng đá", korean: "축구", audio: "./assets/audio/v21.mp3" },
    { id: 22, group: "green", groupLabel: "Môn thể thao", meaning: "bóng rổ", korean: "농구", audio: "./assets/audio/v22.mp3" },
    { id: 23, group: "green", groupLabel: "Môn thể thao", meaning: "bóng chày", korean: "야구", audio: "./assets/audio/v23.mp3" },
    { id: 24, group: "green", groupLabel: "Môn thể thao", meaning: "bơi lội", korean: "수영", audio: "./assets/audio/v24.mp3" },
    { id: 25, group: "green", groupLabel: "Môn thể thao", meaning: "chạy bộ nhẹ", korean: "조깅", audio: "./assets/audio/v25.mp3" },
    { id: 26, group: "green", groupLabel: "Môn thể thao", meaning: "quần vợt (tennis)", korean: "테니스", audio: "./assets/audio/v26.mp3" },
    { id: 27, group: "green", groupLabel: "Môn thể thao", meaning: "cầu lông", korean: "배드민턴", audio: "./assets/audio/v27.mp3" },
    { id: 28, group: "green", groupLabel: "Môn thể thao", meaning: "bowling", korean: "볼링", audio: "./assets/audio/v28.mp3" },
    { id: 29, group: "green", groupLabel: "Môn thể thao", meaning: "đánh gôn", korean: "골프", audio: "./assets/audio/v29.mp3" },
    { id: 30, group: "green", groupLabel: "Môn thể thao", meaning: "trượt băng", korean: "스케이트", audio: "./assets/audio/v30.mp3" },
    { id: 31, group: "green", groupLabel: "Môn thể thao", meaning: "trượt tuyết", korean: "스키", audio: "./assets/audio/v31.mp3" },
    { id: 32, group: "green", groupLabel: "Môn thể thao", meaning: "đi xe đạp", korean: "자전거", audio: "./assets/audio/v32.mp3" },

    // Nhóm 3: Từ vựng EPS bổ sung (orange — 12 thẻ)
    { id: 33, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "đời sống giải trí / thời gian rảnh", korean: "여가 생활", audio: "./assets/audio/v33.mp3" },
    { id: 34, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "chế độ làm việc linh hoạt giờ giấc", korean: "유연근무제", audio: "./assets/audio/v34.mp3" },
    { id: 35, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "trung bình", korean: "평균", audio: "./assets/audio/v35.mp3" },
    { id: 36, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "hài lòng", korean: "만족하다", audio: "./assets/audio/v36.mp3" },
    { id: 37, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "việc xem TV", korean: "TV 시청", audio: "./assets/audio/v37.mp3" },
    { id: 38, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "việc ăn ngoài (nhà hàng)", korean: "외식", audio: "./assets/audio/v38.mp3" },
    { id: 39, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "chỉnh sửa video", korean: "영상 편집", audio: "./assets/audio/v39.mp3" },
    { id: 40, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "cân bằng giữa công việc và cuộc sống", korean: "일과 삶의 균형", audio: "./assets/audio/v40.mp3" },
    { id: 41, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "câu lạc bộ", korean: "동호회", audio: "./assets/audio/v41.mp3" },
    { id: 42, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "sân vận động", korean: "경기장", audio: "./assets/audio/v42.mp3" },
    { id: 43, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "trong nhà", korean: "실내", audio: "./assets/audio/v43.mp3" },
    { id: 44, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "ngoài trời", korean: "실외", audio: "./assets/audio/v44.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-는 것' & '-(으)ㄹ까요?' (15 thẻ)
  // Mặt trước KHÔNG ghi chú thích quy tắc ngữ pháp.
  grammar: [
    { id: 1, branch: "neungeot", branchColor: "blue", branchLabel: "Danh từ hóa -는 것", promptVi: "Carlo thích việc nghe nhạc. (듣다)", korean: "칼로 씨는 음악 듣는 것을 좋아해요.", note: "Gắn -는 것 sau gốc động từ.", audio: "./assets/audio/g01.mp3" },
    { id: 2, branch: "neungeot", branchColor: "blue", branchLabel: "Danh từ hóa -는 것", promptVi: "Việc ủi quần áo rất khó. (다리다)", korean: "옷을 다리는 것이 너무 어려워요.", note: "Gắn -는 것 để danh từ hóa động từ.", audio: "./assets/audio/g02.mp3" },
    { id: 3, branch: "neungeot", branchColor: "blue", branchLabel: "Danh từ hóa -는 것", promptVi: "Tôi thấy việc nấu món Hàn rất thú vị. (만들다)", korean: "저는 한국 음식을 만드는 것이 재미있어요.", note: "만들다 có 받침 ㄹ: bỏ ㄹ trước -는 것.", audio: "./assets/audio/g03.mp3" },
    { id: 4, branch: "neungeot", branchColor: "blue", branchLabel: "Danh từ hóa -는 것", promptVi: "Tôi thích việc sống ở ký túc xá. (살다)", korean: "저는 기숙사에 사는 것이 좋아요.", note: "살다 có 받침 ㄹ: bỏ ㄹ trước -는 것.", audio: "./assets/audio/g04.mp3" },
    { id: 5, branch: "neungeot", branchColor: "blue", branchLabel: "Danh từ hóa -는 것", promptVi: "Tôi thích việc học ngoại ngữ. (배우다)", korean: "저는 외국어를 배우는 것을 좋아해요.", note: "Gắn -는 것 sau gốc động từ 배우다.", audio: "./assets/audio/g05.mp3" },
    { id: 6, branch: "neungeot", branchColor: "blue", branchLabel: "Danh từ hóa -는 것", promptVi: "Tôi không thích việc chụp ảnh. (찍다)", korean: "저는 사진 찍는 것을 안 좋아해요.", note: "Gắn -는 것 sau gốc động từ 찍다.", audio: "./assets/audio/g06.mp3" },
    { id: 7, branch: "neungeot", branchColor: "blue", branchLabel: "Danh từ hóa -는 것", promptVi: "Tôi thích việc đi du lịch cùng bạn. (여행하다)", korean: "저는 친구하고 여행하는 게 좋아요.", note: "Rút gọn văn nói: -는 것이 → -는 게.", audio: "./assets/audio/g07.mp3" },
    { id: 8, branch: "neungeot", branchColor: "blue", branchLabel: "Danh từ hóa -는 것", promptVi: "Tôi thích xem phim. (영화를 보다)", korean: "영화 보는 걸 좋아해요.", note: "Rút gọn văn nói: -는 것을 → -는 걸.", audio: "./assets/audio/g08.mp3" },
    { id: 9, branch: "lkkayo", branchColor: "green", branchLabel: "Đề nghị -(으)ㄹ까요?", promptVi: "Ngày mai chúng ta cùng ăn trưa nhé? (먹다)", korean: "내일 같이 점심 먹을까요?", note: "먹다 có 받침 ㄱ → + 을까요?", audio: "./assets/audio/g09.mp3" },
    { id: 10, branch: "lkkayo", branchColor: "green", branchLabel: "Đề nghị -(으)ㄹ까요?", promptVi: "Cuối tuần chúng ta cùng xem phim nhé? (보다)", korean: "주말에 같이 영화를 볼까요?", note: "보다 không có 받침 → + ㄹ까요?", audio: "./assets/audio/g10.mp3" },
    { id: 11, branch: "lkkayo", branchColor: "green", branchLabel: "Đề nghị -(으)ㄹ까요?", promptVi: "Chúng ta cùng nấu bữa tối nhé? (만들다)", korean: "같이 저녁을 만들까요?", note: "만들다 có 받침 ㄹ → giữ nguyên ㄹ + 까요?", audio: "./assets/audio/g11.mp3" },
    { id: 12, branch: "lkkayo", branchColor: "green", branchLabel: "Đề nghị -(으)ㄹ까요?", promptVi: "Ngày mai chúng ta cùng chơi bowling nhé? (치다)", korean: "내일 같이 볼링을 칠까요?", note: "치다 không có 받침 → + ㄹ까요?", audio: "./assets/audio/g12.mp3" },
    { id: 13, branch: "lkkayo", branchColor: "green", branchLabel: "Đề nghị -(으)ㄹ까요?", promptVi: "Chúng ta gặp nhau lúc mấy giờ nhé? (만나다)", korean: "우리 몇 시에 만날까요?", note: "만나다 không có 받침 → + ㄹ까요?", audio: "./assets/audio/g13.mp3" },
    { id: 14, branch: "lkkayo", branchColor: "green", branchLabel: "Đề nghị -(으)ㄹ까요?", promptVi: "Cuối tuần này chúng ta cùng đá bóng nhé? (축구하다)", korean: "이번 주말에 같이 축구할까요?", note: "하다 không có 받침 → + ㄹ까요?", audio: "./assets/audio/g14.mp3" },
    { id: 15, branch: "lkkayo", branchColor: "green", branchLabel: "Đề nghị -(으)ㄹ까요?", promptVi: "Vâng, được ạ. Chúng ta cùng ăn tối nhé. (먹다)", korean: "네, 좋아요. 같이 저녁을 먹어요.", note: "Dùng -아요/어요 để đồng ý / đề nghị cùng làm.", audio: "./assets/audio/g15.mp3" }
  ],

  // TAB 4: BẪY ĐỘNG TỪ THỂ THAO & NHẠC CỤ (하다 vs 치다 vs 타다) (14 câu)
  particles: [
    { id: 1, sentence: "주말에 친구하고 축구를 ( ? ).", hintVi: "đá bóng", options: ["하다", "치다", "타다"], answer: "하다", explanation: "축구 đi với động từ 하다." },
    { id: 2, sentence: "공원에서 배드민턴을 ( ? ).", hintVi: "chơi cầu lông", options: ["하다", "치다", "타다"], answer: "치다", explanation: "배드민턴 dùng vợt → đi với 치다." },
    { id: 3, sentence: "겨울에 스키를 ( ? ).", hintVi: "trượt tuyết", options: ["하다", "치다", "타다"], answer: "타다", explanation: "스키 là môn trượt → đi với 타다." },
    { id: 4, sentence: "집에서 기타를 ( ? ).", hintVi: "chơi đàn guitar", options: ["하다", "치다", "타다"], answer: "치다", explanation: "Nhạc cụ 기타 đi với động từ 치다." },
    { id: 5, sentence: "여름에 수영을 ( ? ).", hintVi: "bơi lội", options: ["하다", "치다", "타다"], answer: "하다", explanation: "수영 đi với động từ 하다." },
    { id: 6, sentence: "주말마다 볼링을 ( ? ).", hintVi: "chơi bowling", options: ["하다", "치다", "타다"], answer: "치다", explanation: "볼링 đi với động từ 치다." },
    { id: 7, sentence: "매일 아침 공원에서 조깅을 ( ? ).", hintVi: "chạy bộ nhẹ", options: ["하다", "치다", "타다"], answer: "하다", explanation: "조깅 đi với động từ 하다." },
    { id: 8, sentence: "공원에서 자전거를 ( ? ).", hintVi: "đi xe đạp", options: ["하다", "치다", "타다"], answer: "타다", explanation: "자전거 là phương tiện / môn đạp → đi với 타다." },
    { id: 9, sentence: "동생은 피아노를 ( ? ).", hintVi: "chơi đàn piano", options: ["하다", "치다", "타다"], answer: "치다", explanation: "Nhạc cụ 피아노 đi với động từ 치다." },
    { id: 10, sentence: "친구들과 농구를 ( ? ).", hintVi: "chơi bóng rổ", options: ["하다", "치다", "타다"], answer: "하다", explanation: "농구 đi với động từ 하다." },
    { id: 11, sentence: "아이스링크에서 스케이트를 ( ? ).", hintVi: "trượt băng", options: ["하다", "치다", "타다"], answer: "타다", explanation: "스케이트 là môn trượt băng → đi với 타다." },
    { id: 12, sentence: "주말에 테니스를 ( ? ).", hintVi: "chơi quần vợt", options: ["하다", "치다", "타다"], answer: "치다", explanation: "테니스 dùng vợt → đi với 치다." },
    { id: 13, sentence: "야구를 ( ? ) 것이 재미있어요.", hintVi: "chơi bóng chày", options: ["하다", "치다", "타다"], answer: "하다", explanation: "야구 đi với động từ 하다." },
    { id: 14, sentence: "아버지는 골프를 ( ? ).", hintVi: "chơi gôn", options: ["하다", "치다", "타다"], answer: "치다", explanation: "골프 dùng gậy → đi với 치다." }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      prompt: "[1] 다음 그림을 보고 맞는 문장을 고르십시오.",
      svgType: "hobby_movie",
      options: [
        "① 영화를 보고 있습니다.",
        "② 책을 읽고 있습니다.",
        "③ 낚시를 하고 있습니다.",
        "④ 기타를 치고 있습니다."
      ],
      correctIndex: 0,
      explanation: "Hình vẽ người đang ngồi xem phim trước màn hình lớn → ① 영화를 보고 있습니다. đúng. ② 책을 읽고 있습니다. (đang đọc sách), ③ 낚시를 하고 있습니다. (đang câu cá), ④ 기타를 치고 있습니다. (đang chơi đàn guitar)."
    },
    {
      id: 2,
      prompt: "[2] 다음 중 문법적으로 맞는 문장을 고르십시오.",
      options: [
        "① 동생이 피아노를 췄어요.",
        "② 주말에 배드민턴을 탔어요.",
        "③ 친구와 테니스를 들었어요.",
        "④ 바다가 예뻐서 사진을 찍었어요."
      ],
      correctIndex: 3,
      explanation: "④ 바다가 예뻐서 사진을 찍었어요. đúng (사진을 찍다 = chụp ảnh). ① sai (피아노를 치다); ② sai (배드민턴을 치다); ③ sai (테니스를 치다)."
    },
    {
      id: 3,
      prompt: "[3] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "제 취미는 (          )입니다. 그래서 저는 시간이 있을 때마다 바다에 가서 물고기를 잡습니다.",
      options: [
        "① 여행",
        "② 등산",
        "③ 낚시",
        "④ 독서"
      ],
      correctIndex: 2,
      explanation: "Mỗi khi rảnh đều ra biển bắt cá (물고기를 잡습니다) nên sở thích là ③ 낚시 (câu cá). ① 여행 (du lịch), ② 등산 (leo núi), ④ 독서 (đọc sách)."
    },
    {
      id: 4,
      prompt: "[4] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "저는 (          )을/를 좋아합니다. 주말마다 회사 동료들과 축구를 하거나 배드민턴을 칩니다.",
      options: [
        "① 운동",
        "② 음식",
        "③ 날씨",
        "④ 쇼핑"
      ],
      correctIndex: 0,
      explanation: "Cuối tuần đá bóng (축구) hoặc đánh cầu lông (배드민턴) → thích ① 운동 (thể thao). ② 음식 (đồ ăn), ③ 날씨 (thời tiết), ④ 쇼핑 (mua sắm)."
    },
    {
      id: 5,
      prompt: "[5] 다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "출퇴근 시간을 자유롭게 선택할 수 있는 유연근무제가 확대되면서 한국인의 여가 시간이 늘어나고 있습니다. 한국인의 평균 여가 시간은 평일에는 3.6시간이며, 주말에는 5.5시간입니다. 한국인들은 여가 시간에 텔레비전 시청을 가장 많이 하며, 모바일 콘텐츠를 보기도 합니다. 그리고 야외에서 산책이나 쇼핑을 하며 시간을 보내는 사람도 있습니다.",
      options: [
        "① 주말보다 평일 평균 여가 시간이 더 많습니다.",
        "② 유연근무제의 확대로 여가 시간이 줄어들었습니다.",
        "③ 한국 사람들은 야외에서 여가 활동을 하지 않습니다.",
        "④ 한국인들은 남는 시간에 텔레비전을 가장 많이 봅니다."
      ],
      correctIndex: 3,
      explanation: "Đoạn văn nêu rõ '여가 시간에 텔레비전 시청을 가장 많이 하며' → ④ đúng. ① sai (cuối tuần 5.5 giờ > ngày thường 3.6 giờ); ② sai (thời gian rảnh tăng lên); ③ sai (vẫn có người đi dạo/mua sắm ngoài trời)."
      ,
      vocab: [
        { kr: "유연근무제", vi: "chế độ làm việc linh hoạt giờ giấc" },
        { kr: "여가 시간", vi: "thời gian rảnh / giải trí" },
        { kr: "늘어나다", vi: "tăng lên" },
        { kr: "평균", vi: "trung bình" },
        { kr: "평일", vi: "ngày thường" },
        { kr: "시청", vi: "việc xem (TV)" },
        { kr: "모바일 콘텐츠", vi: "nội dung trên điện thoại" },
        { kr: "야외", vi: "ngoài trời" }
      ],
      translation: "Khi chế độ làm việc linh hoạt giờ giấc (cho phép tự chọn giờ đi làm và tan làm) được mở rộng, thời gian rảnh của người Hàn Quốc đang tăng lên. Thời gian rảnh trung bình của người Hàn Quốc là 3,6 giờ vào ngày thường và 5,5 giờ vào cuối tuần. Trong thời gian rảnh, người Hàn xem TV nhiều nhất và cũng xem nội dung trên điện thoại di động. Ngoài ra cũng có những người dành thời gian đi dạo hoặc mua sắm ngoài trời."
    },
    {
      id: 6,
      prompt: "[6] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "가: 이번 주말에 같이 저녁을 (          )?\n나: 네, 좋아요.",
      options: [
        "① 만들까요",
        "② 만들을까요",
        "③ 만드까요",
        "④ 만들었어요"
      ],
      correctIndex: 0,
      explanation: "만들다 có 받침 ㄹ → giữ nguyên ㄹ + 까요? = ① 만들까요 (rủ rê cùng nấu bữa tối)."
    },
    {
      id: 7,
      prompt: "[7] 다음 중 문법적으로 맞는 문장을 고르십시오.",
      options: [
        "① 저는 한국 음식을 만드는 것을 좋아해요.",
        "② 저는 한국 음식을 만들는 것을 좋아해요.",
        "③ 저는 주말에 축구를 치는 것을 좋아해요.",
        "④ 저는 기숙사에 살는 것이 좋아요."
      ],
      correctIndex: 0,
      explanation: "① đúng ngữ pháp (만들다 bỏ ㄹ trước -는 것 → 만드는 것). ② và ④ sai vì quên bỏ ㄹ trước -는 것 (phải là 만드는, 사는); ③ sai động từ (축구 đi với 하다)."
    },
    {
      id: 8,
      prompt: "[8] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "취미가 같은 사람들이 모여서 함께 활동하는 곳을 (          )라고 합니다.",
      options: [
        "① 동호회",
        "② 경기장",
        "③ 외식",
        "④ 실내"
      ],
      correctIndex: 0,
      explanation: "Nơi những người có cùng sở thích tụ họp và hoạt động chung gọi là ① 동호회 (câu lạc bộ). ② 경기장 (sân vận động), ③ 외식 (ăn ngoài), ④ 실내 (trong nhà)."
    }
  ]
};
