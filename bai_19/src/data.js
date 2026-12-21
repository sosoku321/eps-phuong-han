const LESSON_DATA = {
  meta: {
    lessonNumber: 19,
    titleKr: "요리",
    titleVi: "Nấu ăn",
    pdfPath: "./assets/pdf/Dap_an_Bai_19_EPS.pdf",
    mqttTopicBase: "eps-phuong-han/bai19"
  },

  // TAB 1: LUYỆN NGHE VỊ GIÁC & CÁCH CHẾ BIẾN (12 câu)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Vị giác",
      audio: "./assets/audio/q01.mp3",
      transcript: "짜다",
      translation: "mặn",
      answer: "짜다",
      options: ["짜다", "싱겁다", "쓰다", "시다"],
      correctIndex: 0,
      explanation: "짜다 nghĩa là mặn, trái nghĩa với 싱겁다 (nhạt)."
    },
    {
      id: 2,
      level: "Cấp 1 — Vị giác",
      audio: "./assets/audio/q02.mp3",
      transcript: "싱겁다",
      translation: "nhạt",
      answer: "싱겁다",
      options: ["짜다", "싱겁다", "맵다", "달다"],
      correctIndex: 1,
      explanation: "싱겁다 nghĩa là nhạt, thiếu muối."
    },
    {
      id: 3,
      level: "Cấp 1 — Vị giác",
      audio: "./assets/audio/q03.mp3",
      transcript: "쓰다",
      translation: "đắng",
      answer: "쓰다",
      options: ["시다", "짜다", "쓰다", "달다"],
      correctIndex: 2,
      explanation: "쓰다 nghĩa là đắng, khác với 시다 (chua)."
    },
    {
      id: 4,
      level: "Cấp 1 — Vị giác",
      audio: "./assets/audio/q04.mp3",
      transcript: "시다",
      translation: "chua",
      answer: "시다",
      options: ["쓰다", "맵다", "고소하다", "시다"],
      correctIndex: 3,
      explanation: "시다 nghĩa là chua (như chanh 레몬)."
    },
    {
      id: 5,
      level: "Cấp 1 — Vị giác",
      audio: "./assets/audio/q05.mp3",
      transcript: "맵다",
      translation: "cay",
      answer: "맵다",
      options: ["맵다", "달다", "짜다", "싱겁다"],
      correctIndex: 0,
      explanation: "맵다 nghĩa là cay (như 떡볶이)."
    },
    {
      id: 6,
      level: "Cấp 2 — Cách chế biến",
      audio: "./assets/audio/q06.mp3",
      transcript: "끓이다",
      translation: "đun sôi (có nước dùng)",
      answer: "끓이다",
      options: ["삶다", "끓이다", "찌다", "볶다"],
      correctIndex: 1,
      explanation: "끓이다 là đun sôi có nước dùng (canh, súp, mì)."
    },
    {
      id: 7,
      level: "Cấp 2 — Cách chế biến",
      audio: "./assets/audio/q07.mp3",
      transcript: "삶다",
      translation: "luộc (trong nước)",
      answer: "삶다",
      options: ["끓이다", "찌다", "삶다", "튀기다"],
      correctIndex: 2,
      explanation: "삶다 là luộc trong nước (như trứng luộc 계란)."
    },
    {
      id: 8,
      level: "Cấp 2 — Cách chế biến",
      audio: "./assets/audio/q08.mp3",
      transcript: "찌다",
      translation: "hấp",
      answer: "찌다",
      options: ["삶다", "굽다", "볶다", "찌다"],
      correctIndex: 3,
      explanation: "찌다 là hấp cách thủy (như há cảo 만두)."
    },
    {
      id: 9,
      level: "Cấp 2 — Cách chế biến",
      audio: "./assets/audio/q09.mp3",
      transcript: "볶다",
      translation: "xào",
      answer: "볶다",
      options: ["볶다", "튀기다", "굽다", "썰다"],
      correctIndex: 0,
      explanation: "볶다 là xào trên chảo, khác với 튀기다 (chiên ngập dầu)."
    },
    {
      id: 10,
      level: "Cấp 2 — Cách chế biến",
      audio: "./assets/audio/q10.mp3",
      transcript: "튀기다",
      translation: "chiên ngập dầu",
      answer: "튀기다",
      options: ["볶다", "튀기다", "굽다", "데우다"],
      correctIndex: 1,
      explanation: "튀기다 là chiên ngập dầu."
    },
    {
      id: 11,
      level: "Cấp 3 — Gia vị",
      audio: "./assets/audio/q11.mp3",
      transcript: "소금",
      translation: "muối",
      answer: "소금",
      options: ["설탕", "후추", "소금", "간장"],
      correctIndex: 2,
      explanation: "소금 là muối ăn, khác với 설탕 (đường)."
    },
    {
      id: 12,
      level: "Cấp 3 — Gia vị",
      audio: "./assets/audio/q12.mp3",
      transcript: "설탕",
      translation: "đường",
      answer: "설탕",
      options: ["소금", "마늘", "양파", "설탕"],
      correctIndex: 3,
      explanation: "설탕 là đường ăn."
    }
  ],

  // TAB 2: FLASHCARD TỪ VỰNG ĐƠN LẺ (50 thẻ: 1 thẻ = 1 từ)
  vocab: [
    // Vị giác & Nấu ăn cơ bản (14 thẻ) — Xanh dương
    { id: "v01", korean: "맛이 좋다", meaning: "ngon miệng", group: "blue", groupLabel: "Vị giác & Nấu ăn cơ bản", audio: "./assets/audio/v01.mp3" },
    { id: "v02", korean: "맵다", meaning: "cay", group: "blue", groupLabel: "Vị giác & Nấu ăn cơ bản", audio: "./assets/audio/v02.mp3" },
    { id: "v03", korean: "달다", meaning: "ngọt", group: "blue", groupLabel: "Vị giác & Nấu ăn cơ bản", audio: "./assets/audio/v03.mp3" },
    { id: "v04", korean: "짜다", meaning: "mặn", group: "blue", groupLabel: "Vị giác & Nấu ăn cơ bản", audio: "./assets/audio/v04.mp3" },
    { id: "v05", korean: "싱겁다", meaning: "nhạt", group: "blue", groupLabel: "Vị giác & Nấu ăn cơ bản", audio: "./assets/audio/v05.mp3" },
    { id: "v06", korean: "쓰다", meaning: "đắng", group: "blue", groupLabel: "Vị giác & Nấu ăn cơ bản", audio: "./assets/audio/v06.mp3" },
    { id: "v07", korean: "시다", meaning: "chua", group: "blue", groupLabel: "Vị giác & Nấu ăn cơ bản", audio: "./assets/audio/v07.mp3" },
    { id: "v08", korean: "고소하다", meaning: "bùi, thơm ngậy", group: "blue", groupLabel: "Vị giác & Nấu ăn cơ bản", audio: "./assets/audio/v08.mp3" },
    { id: "v09", korean: "레몬", meaning: "quả chanh vàng", group: "blue", groupLabel: "Vị giác & Nấu ăn cơ bản", audio: "./assets/audio/v09.mp3" },
    { id: "v10", korean: "한번", meaning: "một lần", group: "blue", groupLabel: "Vị giác & Nấu ăn cơ bản", audio: "./assets/audio/v10.mp3" },
    { id: "v11", korean: "요리법", meaning: "công thức / cách nấu ăn", group: "blue", groupLabel: "Vị giác & Nấu ăn cơ bản", audio: "./assets/audio/v11.mp3" },
    { id: "v12", korean: "요리 교실", meaning: "lớp học nấu ăn", group: "blue", groupLabel: "Vị giác & Nấu ăn cơ bản", audio: "./assets/audio/v12.mp3" },
    { id: "v13", korean: "다니다", meaning: "đi lại, theo học", group: "blue", groupLabel: "Vị giác & Nấu ăn cơ bản", audio: "./assets/audio/v13.mp3" },
    { id: "v14", korean: "떡볶이", meaning: "bánh gạo cay", group: "blue", groupLabel: "Vị giác & Nấu ăn cơ bản", audio: "./assets/audio/v14.mp3" },

    // Nguyên liệu & Chế biến (24 thẻ) — Xanh lá
    { id: "v15", korean: "소고기", meaning: "thịt bò", group: "green", groupLabel: "Nguyên liệu & Chế biến", audio: "./assets/audio/v15.mp3" },
    { id: "v16", korean: "돼지고기", meaning: "thịt lợn", group: "green", groupLabel: "Nguyên liệu & Chế biến", audio: "./assets/audio/v16.mp3" },
    { id: "v17", korean: "닭고기", meaning: "thịt gà", group: "green", groupLabel: "Nguyên liệu & Chế biến", audio: "./assets/audio/v17.mp3" },
    { id: "v18", korean: "생선", meaning: "cá", group: "green", groupLabel: "Nguyên liệu & Chế biến", audio: "./assets/audio/v18.mp3" },
    { id: "v19", korean: "파", meaning: "hành lá", group: "green", groupLabel: "Nguyên liệu & Chế biến", audio: "./assets/audio/v19.mp3" },
    { id: "v20", korean: "양파", meaning: "hành tây", group: "green", groupLabel: "Nguyên liệu & Chế biến", audio: "./assets/audio/v20.mp3" },
    { id: "v21", korean: "마늘", meaning: "tỏi", group: "green", groupLabel: "Nguyên liệu & Chế biến", audio: "./assets/audio/v21.mp3" },
    { id: "v22", korean: "당근", meaning: "cà rốt", group: "green", groupLabel: "Nguyên liệu & Chế biến", audio: "./assets/audio/v22.mp3" },
    { id: "v23", korean: "설탕", meaning: "đường", group: "green", groupLabel: "Nguyên liệu & Chế biến", audio: "./assets/audio/v23.mp3" },
    { id: "v24", korean: "소금", meaning: "muối", group: "green", groupLabel: "Nguyên liệu & Chế biến", audio: "./assets/audio/v24.mp3" },
    { id: "v25", korean: "후추", meaning: "tiêu", group: "green", groupLabel: "Nguyên liệu & Chế biến", audio: "./assets/audio/v25.mp3" },
    { id: "v26", korean: "간장", meaning: "nước tương", group: "green", groupLabel: "Nguyên liệu & Chế biến", audio: "./assets/audio/v26.mp3" },
    { id: "v27", korean: "깎다", meaning: "gọt vỏ", group: "green", groupLabel: "Nguyên liệu & Chế biến", audio: "./assets/audio/v27.mp3" },
    { id: "v28", korean: "썰다", meaning: "thái, cắt lát", group: "green", groupLabel: "Nguyên liệu & Chế biến", audio: "./assets/audio/v28.mp3" },
    { id: "v29", korean: "굽다", meaning: "nướng", group: "green", groupLabel: "Nguyên liệu & Chế biến", audio: "./assets/audio/v29.mp3" },
    { id: "v30", korean: "볶다", meaning: "xào", group: "green", groupLabel: "Nguyên liệu & Chế biến", audio: "./assets/audio/v30.mp3" },
    { id: "v31", korean: "튀기다", meaning: "chiên ngập dầu", group: "green", groupLabel: "Nguyên liệu & Chế biến", audio: "./assets/audio/v31.mp3" },
    { id: "v32", korean: "찌다", meaning: "hấp", group: "green", groupLabel: "Nguyên liệu & Chế biến", audio: "./assets/audio/v32.mp3" },
    { id: "v33", korean: "끓이다", meaning: "đun sôi (canh, súp, mì)", group: "green", groupLabel: "Nguyên liệu & Chế biến", audio: "./assets/audio/v33.mp3" },
    { id: "v34", korean: "삶다", meaning: "luộc (trong nước)", group: "green", groupLabel: "Nguyên liệu & Chế biến", audio: "./assets/audio/v34.mp3" },
    { id: "v35", korean: "만두", meaning: "há cảo", group: "green", groupLabel: "Nguyên liệu & Chế biến", audio: "./assets/audio/v35.mp3" },
    { id: "v36", korean: "데우다", meaning: "hâm nóng", group: "green", groupLabel: "Nguyên liệu & Chế biến", audio: "./assets/audio/v36.mp3" },
    { id: "v37", korean: "계란", meaning: "trứng", group: "green", groupLabel: "Nguyên liệu & Chế biến", audio: "./assets/audio/v37.mp3" },
    { id: "v38", korean: "떡", meaning: "bánh gạo", group: "green", groupLabel: "Nguyên liệu & Chế biến", audio: "./assets/audio/v38.mp3" },

    // Từ vựng EPS bổ sung (12 thẻ) — Vàng cam
    { id: "v39", korean: "미역국", meaning: "canh rong biển", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v39.mp3" },
    { id: "v40", korean: "삼계탕", meaning: "canh gà hầm sâm", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v40.mp3" },
    { id: "v41", korean: "떡국", meaning: "canh bánh gạo", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v41.mp3" },
    { id: "v42", korean: "복날", meaning: "ngày nóng nhất mùa hè", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v42.mp3" },
    { id: "v43", korean: "인삼", meaning: "nhân sâm", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v43.mp3" },
    { id: "v44", korean: "찹쌀", meaning: "gạo nếp", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v44.mp3" },
    { id: "v45", korean: "멸치", meaning: "cá cơm khô", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v45.mp3" },
    { id: "v46", korean: "은혜", meaning: "công ơn, ân huệ", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v46.mp3" },
    { id: "v47", korean: "기운이 없다", meaning: "mất sức, không có sức lực", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v47.mp3" },
    { id: "v48", korean: "힘이 나다", meaning: "lấy lại sức lực, có sức", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v48.mp3" },
    { id: "v49", korean: "땀을 흘리다", meaning: "đổ mồ hôi", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v49.mp3" },
    { id: "v50", korean: "덕담", meaning: "lời chúc tốt đẹp đầu năm", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v50.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-아/어 보다' & '-아서/어서' (15 thẻ)
  // Mặt trước tuyệt đối KHÔNG ghi chú thích quy tắc ngữ pháp
  grammar: [
    { id: "g01", branch: "boda", branchColor: "blue", branchLabel: "Thử làm -아/어 보세요", promptVi: "Đôi giày thể thao này nhẹ và tốt. Hãy đi thử xem. (신다)", korean: "이 운동화가 가볍고 좋아요. 한번 신어 보세요.", note: "신다 có nguyên âm ㅣ -> + 어 보세요", audio: "./assets/audio/g01.mp3" },
    { id: "g02", branch: "boda", branchColor: "blue", branchLabel: "Thử làm -아/어 보세요", promptVi: "Trượt tuyết thú vị lắm. Hãy thử trượt xem. (타다)", korean: "스키 타는 것이 재미있어요. 한번 타 보세요.", note: "타다 có nguyên âm ㅏ -> + 아 보세요", audio: "./assets/audio/g02.mp3" },
    { id: "g03", branch: "boda", branchColor: "blue", branchLabel: "Thử làm -아/어 보세요", promptVi: "Quyển sách này hay lắm. Hãy đọc thử xem. (읽다)", korean: "이 책이 정말 재미있어요. 한번 읽어 보세요.", note: "읽다 có nguyên âm ㅣ -> + 어 보세요", audio: "./assets/audio/g03.mp3" },
    { id: "g04", branch: "boda", branchColor: "blue", branchLabel: "Thử làm -아/어 보세요", promptVi: "Mì gói mặn quá. Hãy thử cho một chút nước xem. (넣다)", korean: "라면이 너무 짜요. 물을 조금 넣어 보세요.", note: "넣다 có nguyên âm ㅓ -> + 어 보세요", audio: "./assets/audio/g04.mp3" },
    { id: "g05", branch: "boda", branchColor: "blue", branchLabel: "Thử làm -아/어 보세요", promptVi: "Hãy dùng thử món pizza này đi ạ. (드시다)", korean: "이 피자를 드셔 보세요.", note: "Kính ngữ 드시다 + 어 보세요 -> 드셔 보세요", audio: "./assets/audio/g05.mp3" },
    { id: "g06", branch: "boda", branchColor: "blue", branchLabel: "Thử làm -아/어 보세요", promptVi: "Hãy thử gọi điện đến văn phòng xem. (전화하다)", korean: "사무실에 전화해 보세요.", note: "Đuôi 하다 đổi thành 해 보세요", audio: "./assets/audio/g06.mp3" },
    { id: "g07", branch: "boda", branchColor: "blue", branchLabel: "Thử làm -아/어 보세요", promptVi: "Hãy thử làm món canh tương xem. (만들다)", korean: "된장찌개를 만들어 보세요.", note: "만들다 có nguyên âm ㅡ -> + 어 보세요", audio: "./assets/audio/g07.mp3" },

    { id: "g08", branch: "seoseo", branchColor: "green", branchLabel: "Trình tự -아서/어서", promptVi: "Tôi đã về nhà rồi nghỉ ngơi. (오다)", korean: "집에 와서 쉬었어요.", note: "오다 + 아서 -> 와서; trình tự hành động", audio: "./assets/audio/g08.mp3" },
    { id: "g09", branch: "seoseo", branchColor: "green", branchLabel: "Trình tự -아서/어서", promptVi: "Tôi mua trái cây rồi ăn ở ký túc xá. (사다)", korean: "과일을 사서 기숙사에서 먹어요.", note: "사다 + 아서 -> 사서", audio: "./assets/audio/g09.mp3" },
    { id: "g10", branch: "seoseo", branchColor: "green", branchLabel: "Trình tự -아서/어서", promptVi: "Tôi đã hấp há cảo rồi ăn. (찌다)", korean: "만두를 쪄서 먹었어요.", note: "찌다 + 어서 -> 쪄서", audio: "./assets/audio/g10.mp3" },
    { id: "g11", branch: "seoseo", branchColor: "green", branchLabel: "Trình tự -아서/어서", promptVi: "Tôi đã hâm nóng canh rồi ăn. (데우다)", korean: "찌개를 데워서 먹었어요.", note: "데우다 + 어서 -> 데워서", audio: "./assets/audio/g11.mp3" },
    { id: "g12", branch: "seoseo", branchColor: "green", branchLabel: "Trình tự -아서/어서", promptVi: "Tôi đã luộc trứng rồi ăn. (삶다)", korean: "계란을 삶아서 먹었어요.", note: "삶다 có nguyên âm ㅏ -> 삶아서", audio: "./assets/audio/g12.mp3" },
    { id: "g13", branch: "seoseo", branchColor: "green", branchLabel: "Trình tự -아서/어서", promptVi: "Tôi đã nấu mì rồi ăn. (끓이다)", korean: "라면을 끓여서 먹었어요.", note: "끓이다 + 어서 -> 끓여서", audio: "./assets/audio/g13.mp3" },
    { id: "g14", branch: "seoseo", branchColor: "green", branchLabel: "Trình tự -아서/어서", promptVi: "Tôi đã làm kim-bap rồi cùng ăn với các bạn. (만들다)", korean: "김밥을 만들어서 친구들하고 먹었어요.", note: "만들다 -> 만들어서; không chia quá khứ trước -아서/어서", audio: "./assets/audio/g14.mp3" },
    { id: "g15", branch: "seoseo", branchColor: "green", branchLabel: "Trình tự -아서/어서", promptVi: "Khi đến nơi tôi sẽ gọi điện. (도착하다)", korean: "도착해서 전화할게요.", note: "Đuôi 하다 đổi thành 해서", audio: "./assets/audio/g15.mp3" }
  ],

  // TAB 4: BẪY CHIA ĐUÔI '-아서/어서' (-아서 vs -어서 vs -해서) (14 câu)
  particles: [
    { id: 1, sentence: "과일을 사( ? ) 기숙사에서 먹어요.", hintVi: "사다", options: ["-아서", "-어서", "-해서"], answer: "-아서", explanation: "사다 có nguyên âm ㅏ -> 사서" },
    { id: 2, sentence: "김밥을 만들( ? ) 먹었어요.", hintVi: "만들다", options: ["-아서", "-어서", "-해서"], answer: "-어서", explanation: "만들다 có nguyên âm ㅡ -> 만들어서" },
    { id: 3, sentence: "만두를 찌( ? ) 먹었어요.", hintVi: "찌다", options: ["-아서", "-어서", "-해서"], answer: "-어서", explanation: "찌다 có nguyên âm ㅣ -> 쪄서" },
    { id: 4, sentence: "공항에 도착( ? ) 전화했어요.", hintVi: "도착하다", options: ["-아서", "-어서", "-해서"], answer: "-해서", explanation: "도착하다 có đuôi 하다 -> 도착해서" },
    { id: 5, sentence: "계란을 삶( ? ) 먹었어요.", hintVi: "삶다", options: ["-아서", "-어서", "-해서"], answer: "-아서", explanation: "삶다 có nguyên âm ㅏ -> 삶아서" },
    { id: 6, sentence: "찌개를 데우( ? ) 먹었어요.", hintVi: "데우다", options: ["-아서", "-어서", "-해서"], answer: "-어서", explanation: "데우다 có nguyên âm ㅜ -> 데워서" },
    { id: 7, sentence: "라면을 끓이( ? ) 먹었어요.", hintVi: "끓이다", options: ["-아서", "-어서", "-해서"], answer: "-어서", explanation: "끓이다 có nguyên âm ㅣ -> 끓여서" },
    { id: 8, sentence: "회사에 가( ? ) 일해요.", hintVi: "가다", options: ["-아서", "-어서", "-해서"], answer: "-아서", explanation: "가다 có nguyên âm ㅏ -> 가서" },
    { id: 9, sentence: "편지를 쓰( ? ) 친구에게 줬어요.", hintVi: "쓰다", options: ["-아서", "-어서", "-해서"], answer: "-어서", explanation: "쓰다 lược ㅡ + 어서 -> 써서" },
    { id: 10, sentence: "불고기를 볶( ? ) 먹었어요.", hintVi: "볶다", options: ["-아서", "-어서", "-해서"], answer: "-아서", explanation: "볶다 có nguyên âm ㅗ -> 볶아서" },
    { id: 11, sentence: "친구하고 요리( ? ) 먹었어요.", hintVi: "요리하다", options: ["-아서", "-어서", "-해서"], answer: "-해서", explanation: "요리하다 có đuôi 하다 -> 요리해서" },
    { id: 12, sentence: "집에 오( ? ) 쉬었어요.", hintVi: "오다", options: ["-아서", "-어서", "-해서"], answer: "-아서", explanation: "오다 có nguyên âm ㅗ -> 와서" },
    { id: 13, sentence: "버스에서 내리( ? ) 집까지 걸어가요.", hintVi: "내리다", options: ["-아서", "-어서", "-해서"], answer: "-어서", explanation: "내리다 có nguyên âm ㅣ -> 내려서" },
    { id: 14, sentence: "공부를( ? ) 시험에 합격했어요.", hintVi: "공부하다", options: ["-아서", "-어서", "-해서"], answer: "-해서", explanation: "공부하다 có đuôi 하다 -> 공부해서" }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      prompt: "[1] 다음 내용과 관계있는 그림을 고르십시오.",
      box: "당근을 썰고 있습니다.",
      svgType: "carrot_slice_4",
      options: [
        "①",
        "②",
        "③",
        "④"
      ],
      correctIndex: 0,
      explanation: "Câu '당근을 썰고 있습니다.' nghĩa là 'Đang thái cà rốt.' → ① đúng (dao đang thái cà rốt trên thớt). ② đang rửa cà rốt dưới vòi nước, ③ đang xào lát cà rốt trên chảo, ④ đang nấu/hầm cà rốt trong nồi trên bếp lửa."
    },
    {
      id: 2,
      prompt: "[2] 다음 단어와 관계있는 것은 무엇입니까?",
      box: "삶다",
      options: [
        "① 여행",
        "② 요리",
        "③ 운동",
        "④ 취미"
      ],
      correctIndex: 1,
      explanation: "삶다 (luộc) là một cách chế biến thức ăn → liên quan đến ② 요리 (nấu ăn). ① 여행 (du lịch), ③ 운동 (thể thao), ④ 취미 (sở thích)."
    },
    {
      id: 3,
      prompt: "[3] 다음 단어의 반대말은 무엇입니까?",
      box: "짜다",
      options: [
        "① 덥다",
        "② 쉽다",
        "③ 차갑다",
        "④ 싱겁다"
      ],
      correctIndex: 3,
      explanation: "짜다 (mặn) trái nghĩa với ④ 싱겁다 (nhạt). ① 덥다 (nóng), ② 쉽다 (dễ), ③ 차갑다 (lạnh)."
    },
    {
      id: 4,
      prompt: "[4] 밑줄 친 부분이 맞는 것을 고르십시오.",
      options: [
        "① 불고기를 <u>만들아서</u> 먹었어요.",
        "② 편지를 <u>쓰서</u> 친구에게 줬어요.",
        "③ 아침에 <u>일어났어서</u> 운동했어요.",
        "④ 고향에 <u>가서</u> 부모님을 만났어요."
      ],
      correctIndex: 3,
      explanation: "④ 가서 đúng (가다 + 아서 → 가서). ① sai (phải là 만들어서); ② sai (쓰다 lược ㅡ → 써서); ③ sai (không chia quá khứ trước -아서/어서 → 일어나서)."
    },
    {
      id: 5,
      prompt: "[5] 다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "한국 사람들은 여름 중 가장 더운 복날에 삼계탕을 먹습니다. 삼계탕은 닭과 함께 건강에 좋은 재료인 인삼, 찹쌀, 밤, 마늘 등을 넣고 푹 끓인 음식입니다. 여름에 땀을 많이 흘려 기운이 없을 때 뜨거운 삼계탕을 먹으면 힘이 납니다.",
      options: [
        "① 삼계탕은 한국 사람들이 여름에 먹는 시원한 음식입니다.",
        "② 한국 사람들은 삼계탕을 먹으면 기운이 난다고 생각합니다.",
        "③ 삼계탕은 닭과 몸에 좋은 재료를 볶아서 만드는 음식입니다.",
        "④ 한국 사람들은 여름 중 가장 시원한 날에 삼계탕을 먹습니다."
      ],
      correctIndex: 1,
      explanation: "Đoạn văn nêu rõ '기운이 없을 때 뜨거운 삼계탕을 먹으면 힘이 납니다.' → ② đúng. ① sai (món nóng, không phải món mát); ③ sai (푹 끓인 = hầm/đun kỹ, không phải xào); ④ sai (복날 là ngày nóng nhất mùa hè, không phải mát nhất).",
      vocab: [
        { kr: "복날", vi: "ngày nóng nhất mùa hè" },
        { kr: "삼계탕", vi: "canh gà hầm sâm" },
        { kr: "재료", vi: "nguyên liệu" },
        { kr: "인삼", vi: "nhân sâm" },
        { kr: "찹쌀", vi: "gạo nếp" },
        { kr: "밤", vi: "hạt dẻ" },
        { kr: "마늘", vi: "tỏi" },
        { kr: "푹 끓이다", vi: "đun / hầm kỹ" },
        { kr: "땀을 흘리다", vi: "đổ mồ hôi" },
        { kr: "기운이 없다", vi: "mất sức, không có sức lực" },
        { kr: "힘이 나다", vi: "lấy lại sức lực, có sức" }
      ],
      translation: "Người Hàn Quốc ăn canh gà hầm sâm (삼계탕) vào ngày 복날 — ngày nóng nhất trong mùa hè. 삼계탕 là món ăn được hầm kỹ cùng với gà và các nguyên liệu tốt cho sức khỏe như nhân sâm, gạo nếp, hạt dẻ, tỏi... Vào mùa hè, khi đổ nhiều mồ hôi và mất sức, nếu ăn canh gà hầm sâm nóng hổi thì sẽ lấy lại được sức lực."
    },
    {
      id: 6,
      prompt: "[6] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "가: 이 된장찌개가 어때요?\n나: 조금 맵지만 맛있어요. 한번 (          ).",
      options: [
        "① 드셔 보세요",
        "② 드시 보세요",
        "③ 드사 보세요",
        "④ 드셔 봤어요"
      ],
      correctIndex: 0,
      explanation: "Mời người khác ăn thử dùng kính ngữ 드시다 + 어 보세요 → ① 드셔 보세요. ②, ③ chia sai; ④ là thì quá khứ (đã ăn thử)."
    },
    {
      id: 7,
      prompt: "[7] 다음 중 문법적으로 맞는 문장을 고르십시오.",
      options: [
        "① 계란을 삶아서 먹었어요.",
        "② 만두를 찌아서 먹었어요.",
        "③ 아침에 밥을 먹었어서 출근했어요.",
        "④ 라면을 끓아 보세요."
      ],
      correctIndex: 0,
      explanation: "① đúng (삶다 có nguyên âm ㅏ → 삶아서). ② sai (찌다 → 쪄서); ③ sai (không chia quá khứ trước -아서/어서 → 먹어서); ④ sai (끓이다 → 끓여 보세요)."
    },
    {
      id: 8,
      prompt: "[8] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "한국 사람들은 생일날 아침에 어머니의 은혜를 기억하며 (          )을/를 먹습니다.",
      options: [
        "① 미역국",
        "② 떡국",
        "③ 삼계탕",
        "④ 떡볶이"
      ],
      correctIndex: 0,
      explanation: "Vào sáng ngày sinh nhật, người Hàn Quốc ăn ① 미역국 (canh rong biển) để nhớ công ơn sinh thành của mẹ. ② 떡국 (canh bánh gạo ăn Tết), ③ 삼계탕 (ăn vào 복날), ④ 떡볶이 (bánh gạo cay)."
    }
  ]
};
