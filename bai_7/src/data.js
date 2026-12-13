const LESSON_DATA = {
  meta: {
    lessonNumber: 7,
    titleKr: "계절과 날씨",
    titleVi: "Mùa và Thời tiết",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai7",
    pdfPath: "./assets/pdf/Dap_an_Bai_7_EPS.pdf"
  },

  // TAB 1: LUYỆN NGHE THỜI TIẾT & BỐN MÙA (12 câu trắc nghiệm 4 đáp án)
  listening: [
    {
      id: 1,
      level: "Nghe phân biệt: Hiện tượng thời tiết",
      audio: "./assets/audio/q01.mp3",
      transcript: "맑다",
      translation: "trong xanh, nắng đẹp",
      answer: "맑다",
      options: ["맑다", "많다", "덥다", "춥다"],
      correctIndex: 0,
      explanation: "맑다 nghĩa là trời trong xanh, nắng đẹp, khác với 많다 (nhiều)."
    },
    {
      id: 2,
      level: "Nghe phân biệt: Hiện tượng thời tiết",
      audio: "./assets/audio/q02.mp3",
      transcript: "흐리다",
      translation: "âm u, nhiều mây",
      answer: "흐리다",
      options: ["그치다", "흐리다", "맑다", "춥다"],
      correctIndex: 1,
      explanation: "흐리다 nghĩa là trời âm u, nhiều mây, mở đầu bằng phụ âm ㅎ."
    },
    {
      id: 3,
      level: "Nghe phân biệt: Mưa & Tuyết",
      audio: "./assets/audio/q03.mp3",
      transcript: "비가 그치다",
      translation: "tạnh mưa",
      answer: "비가 그치다",
      options: ["비가 오다", "눈이 그치다", "비가 그치다", "바람이 불다"],
      correctIndex: 2,
      explanation: "비가 그치다 nghĩa là tạnh mưa (그치다 = ngừng, tạnh)."
    },
    {
      id: 4,
      level: "Nghe phân biệt: Mưa & Tuyết",
      audio: "./assets/audio/q04.mp3",
      transcript: "눈이 오다",
      translation: "tuyết rơi",
      answer: "눈이 오다",
      options: ["비가 오다", "눈이 그치다", "날씨가 좋다", "눈이 오다"],
      correctIndex: 3,
      explanation: "눈이 오다 nghĩa là tuyết rơi (눈 = tuyết)."
    },
    {
      id: 5,
      level: "Nghe phân biệt: Bốn mùa",
      audio: "./assets/audio/q05.mp3",
      transcript: "가을",
      translation: "mùa thu",
      answer: "가을",
      options: ["가을", "겨울", "여름", "봄"],
      correctIndex: 0,
      explanation: "가을 là mùa thu, mở đầu bằng phụ âm ㄱ và nguyên âm 아."
    },
    {
      id: 6,
      level: "Nghe phân biệt: Bốn mùa",
      audio: "./assets/audio/q06.mp3",
      transcript: "겨울",
      translation: "mùa đông",
      answer: "겨울",
      options: ["가을", "겨울", "여름", "계절"],
      correctIndex: 1,
      explanation: "겨울 là mùa đông, có nguyên âm đôi 여 ở âm tiết thứ nhất."
    },
    {
      id: 7,
      level: "Nghe phân biệt: Cảm giác thời tiết",
      audio: "./assets/audio/q07.mp3",
      transcript: "덥다",
      translation: "nóng (thời tiết)",
      answer: "덥다",
      options: ["춥다", "쉽다", "덥다", "어렵다"],
      correctIndex: 2,
      explanation: "덥다 nghĩa là nóng (dùng cho thời tiết), mở đầu bằng phụ âm ㄷ."
    },
    {
      id: 8,
      level: "Nghe phân biệt: Cảm giác thời tiết",
      audio: "./assets/audio/q08.mp3",
      transcript: "춥다",
      translation: "lạnh (thời tiết)",
      answer: "춥다",
      options: ["덥다", "차갑다", "뜨겁다", "춥다"],
      correctIndex: 3,
      explanation: "춥다 nghĩa là lạnh (dùng cho thời tiết), mở đầu bằng phụ âm bật hơi ㅊ."
    },
    {
      id: 9,
      level: "Nghe phân biệt: Cảm giác đồ vật",
      audio: "./assets/audio/q09.mp3",
      transcript: "뜨겁다",
      translation: "nóng, bỏng (đồ vật)",
      answer: "뜨겁다",
      options: ["뜨겁다", "차갑다", "덥다", "어렵다"],
      correctIndex: 0,
      explanation: "뜨겁다 nghĩa là nóng, bỏng (dùng cho đồ ăn, thức uống, đồ vật)."
    },
    {
      id: 10,
      level: "Nghe phân biệt: Cảm giác đồ vật",
      audio: "./assets/audio/q10.mp3",
      transcript: "차갑다",
      translation: "lạnh, buốt (đồ vật)",
      answer: "차갑다",
      options: ["뜨겁다", "차갑다", "춥다", "쉽다"],
      correctIndex: 1,
      explanation: "차갑다 nghĩa là lạnh, buốt (dùng cho đồ uống, đồ vật)."
    },
    {
      id: 11,
      level: "Nghe phân biệt: Thời tiết dễ chịu",
      audio: "./assets/audio/q11.mp3",
      transcript: "따뜻하다",
      translation: "ấm áp",
      answer: "따뜻하다",
      options: ["시원하다", "깨끗하다", "따뜻하다", "피곤하다"],
      correctIndex: 2,
      explanation: "따뜻하다 nghĩa là ấm áp (thời tiết mùa xuân)."
    },
    {
      id: 12,
      level: "Nghe phân biệt: Thời tiết dễ chịu",
      audio: "./assets/audio/q12.mp3",
      transcript: "시원하다",
      translation: "mát mẻ",
      answer: "시원하다",
      options: ["따뜻하다", "맑다", "흐리다", "시원하다"],
      correctIndex: 3,
      explanation: "시원하다 nghĩa là mát mẻ (thời tiết mùa thu)."
    }
  ],

  // TAB 2: FLASHCARD BỐN MÙA, THỜI TIẾT & TỪ VỰNG EPS (36 thẻ đơn lẻ)
  vocab: [
    { id: 1, korean: "봄", meaning: "mùa xuân", group: "seasons", groupLabel: "Bốn mùa & Tính từ", groupColor: "blue", audio: "./assets/audio/v01.mp3" },
    { id: 2, korean: "여름", meaning: "mùa hè", group: "seasons", groupLabel: "Bốn mùa & Tính từ", groupColor: "blue", audio: "./assets/audio/v02.mp3" },
    { id: 3, korean: "가을", meaning: "mùa thu", group: "seasons", groupLabel: "Bốn mùa & Tính từ", groupColor: "blue", audio: "./assets/audio/v03.mp3" },
    { id: 4, korean: "겨울", meaning: "mùa đông", group: "seasons", groupLabel: "Bốn mùa & Tính từ", groupColor: "blue", audio: "./assets/audio/v04.mp3" },
    { id: 5, korean: "따뜻하다", meaning: "ấm áp", group: "seasons", groupLabel: "Bốn mùa & Tính từ", groupColor: "blue", audio: "./assets/audio/v05.mp3" },
    { id: 6, korean: "덥다", meaning: "nóng (thời tiết)", group: "seasons", groupLabel: "Bốn mùa & Tính từ", groupColor: "blue", audio: "./assets/audio/v06.mp3" },
    { id: 7, korean: "시원하다", meaning: "mát mẻ", group: "seasons", groupLabel: "Bốn mùa & Tính từ", groupColor: "blue", audio: "./assets/audio/v07.mp3" },
    { id: 8, korean: "춥다", meaning: "lạnh (thời tiết)", group: "seasons", groupLabel: "Bốn mùa & Tính từ", groupColor: "blue", audio: "./assets/audio/v08.mp3" },
    { id: 9, korean: "쉽다", meaning: "dễ", group: "seasons", groupLabel: "Bốn mùa & Tính từ", groupColor: "blue", audio: "./assets/audio/v09.mp3" },
    { id: 10, korean: "어렵다", meaning: "khó", group: "seasons", groupLabel: "Bốn mùa & Tính từ", groupColor: "blue", audio: "./assets/audio/v10.mp3" },
    { id: 11, korean: "차갑다", meaning: "lạnh, buốt (đồ vật)", group: "seasons", groupLabel: "Bốn mùa & Tính từ", groupColor: "blue", audio: "./assets/audio/v11.mp3" },
    { id: 12, korean: "뜨겁다", meaning: "nóng, bỏng (đồ vật)", group: "seasons", groupLabel: "Bốn mùa & Tính từ", groupColor: "blue", audio: "./assets/audio/v12.mp3" },

    { id: 13, korean: "날씨", meaning: "thời tiết", group: "weather", groupLabel: "Hiện tượng thời tiết", groupColor: "green", audio: "./assets/audio/v13.mp3" },
    { id: 14, korean: "날씨가 좋다", meaning: "thời tiết tốt / đẹp", group: "weather", groupLabel: "Hiện tượng thời tiết", groupColor: "green", audio: "./assets/audio/v14.mp3" },
    { id: 15, korean: "날씨가 나쁘다", meaning: "thời tiết xấu", group: "weather", groupLabel: "Hiện tượng thời tiết", groupColor: "green", audio: "./assets/audio/v15.mp3" },
    { id: 16, korean: "맑다", meaning: "trong xanh, nắng đẹp", group: "weather", groupLabel: "Hiện tượng thời tiết", groupColor: "green", audio: "./assets/audio/v16.mp3" },
    { id: 17, korean: "흐리다", meaning: "âm u, nhiều mây", group: "weather", groupLabel: "Hiện tượng thời tiết", groupColor: "green", audio: "./assets/audio/v17.mp3" },
    { id: 18, korean: "비가 오다", meaning: "trời mưa", group: "weather", groupLabel: "Hiện tượng thời tiết", groupColor: "green", audio: "./assets/audio/v18.mp3" },
    { id: 19, korean: "비가 그치다", meaning: "tạnh mưa", group: "weather", groupLabel: "Hiện tượng thời tiết", groupColor: "green", audio: "./assets/audio/v19.mp3" },
    { id: 20, korean: "눈이 오다", meaning: "tuyết rơi", group: "weather", groupLabel: "Hiện tượng thời tiết", groupColor: "green", audio: "./assets/audio/v20.mp3" },
    { id: 21, korean: "눈이 그치다", meaning: "ngừng tuyết rơi", group: "weather", groupLabel: "Hiện tượng thời tiết", groupColor: "green", audio: "./assets/audio/v21.mp3" },
    { id: 22, korean: "바람이 불다", meaning: "gió thổi", group: "weather", groupLabel: "Hiện tượng thời tiết", groupColor: "green", audio: "./assets/audio/v22.mp3" },
    { id: 23, korean: "정말", meaning: "thật sự", group: "weather", groupLabel: "Hiện tượng thời tiết", groupColor: "green", audio: "./assets/audio/v23.mp3" },
    { id: 24, korean: "별로", meaning: "không ... lắm", group: "weather", groupLabel: "Hiện tượng thời tiết", groupColor: "green", audio: "./assets/audio/v24.mp3" },

    { id: 25, korean: "사계절", meaning: "bốn mùa", group: "eps", groupLabel: "Từ vựng EPS bổ sung", groupColor: "orange", audio: "./assets/audio/v25.mp3" },
    { id: 26, korean: "벚꽃", meaning: "hoa anh đào", group: "eps", groupLabel: "Từ vựng EPS bổ sung", groupColor: "orange", audio: "./assets/audio/v26.mp3" },
    { id: 27, korean: "꽃구경", meaning: "ngắm hoa", group: "eps", groupLabel: "Từ vựng EPS bổ sung", groupColor: "orange", audio: "./assets/audio/v27.mp3" },
    { id: 28, korean: "장마", meaning: "mùa mưa dầm", group: "eps", groupLabel: "Từ vựng EPS bổ sung", groupColor: "orange", audio: "./assets/audio/v28.mp3" },
    { id: 29, korean: "무더위", meaning: "nắng nóng oi bức", group: "eps", groupLabel: "Từ vựng EPS bổ sung", groupColor: "orange", audio: "./assets/audio/v29.mp3" },
    { id: 30, korean: "열대야", meaning: "đêm nhiệt đới (nóng ban đêm)", group: "eps", groupLabel: "Từ vựng EPS bổ sung", groupColor: "orange", audio: "./assets/audio/v30.mp3" },
    { id: 31, korean: "단풍", meaning: "lá phong, lá đỏ mùa thu", group: "eps", groupLabel: "Từ vựng EPS bổ sung", groupColor: "orange", audio: "./assets/audio/v31.mp3" },
    { id: 32, korean: "영하", meaning: "âm độ / dưới 0 độ", group: "eps", groupLabel: "Từ vựng EPS bổ sung", groupColor: "orange", audio: "./assets/audio/v32.mp3" },
    { id: 33, korean: "일기예보", meaning: "dự báo thời tiết", group: "eps", groupLabel: "Từ vựng EPS bổ sung", groupColor: "orange", audio: "./assets/audio/v33.mp3" },
    { id: 34, korean: "계속", meaning: "liên tục", group: "eps", groupLabel: "Từ vựng EPS bổ sung", groupColor: "orange", audio: "./assets/audio/v34.mp3" },
    { id: 35, korean: "휴가", meaning: "kỳ nghỉ mát", group: "eps", groupLabel: "Từ vựng EPS bổ sung", groupColor: "orange", audio: "./assets/audio/v35.mp3" },
    { id: 36, korean: "바다", meaning: "biển", group: "eps", groupLabel: "Từ vựng EPS bổ sung", groupColor: "orange", audio: "./assets/audio/v36.mp3" }
  ],

  // TAB 3: FLASHCARD BẤT QUY TẮC 'ㅂ' & CÁC NGOẠI LỆ (15 thẻ)
  grammar: [
    {
      id: 1,
      branch: "irregular",
      branchLabel: "Bất quy tắc 'ㅂ' → 워요",
      branchColor: "blue",
      promptVi: "덥다 (nóng — thời tiết)",
      korean: "더워요",
      note: "Bỏ ㅂ thêm 우 + 어요 = 더워요",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: 2,
      branch: "irregular",
      branchLabel: "Bất quy tắc 'ㅂ' → 워요",
      branchColor: "blue",
      promptVi: "춥다 (lạnh — thời tiết)",
      korean: "추워요",
      note: "Bỏ ㅂ thêm 우 + 어요 = 추워요",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: 3,
      branch: "irregular",
      branchLabel: "Bất quy tắc 'ㅂ' → 워요",
      branchColor: "blue",
      promptVi: "쉽다 (dễ)",
      korean: "쉬워요",
      note: "Bỏ ㅂ thêm 우 + 어요 = 쉬워요",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: 4,
      branch: "irregular",
      branchLabel: "Bất quy tắc 'ㅂ' → 워요",
      branchColor: "blue",
      promptVi: "어렵다 (khó)",
      korean: "어려워요",
      note: "Bỏ ㅂ thêm 우 + 어요 = 어려워요",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: 5,
      branch: "irregular",
      branchLabel: "Bất quy tắc 'ㅂ' → 워요",
      branchColor: "blue",
      promptVi: "차갑다 (lạnh, buốt — đồ vật)",
      korean: "차가워요",
      note: "Bỏ ㅂ thêm 우 + 어요 = 차가워요",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: 6,
      branch: "irregular",
      branchLabel: "Bất quy tắc 'ㅂ' → 워요",
      branchColor: "blue",
      promptVi: "뜨겁다 (nóng, bỏng — đồ vật)",
      korean: "뜨거워요",
      note: "Bỏ ㅂ thêm 우 + 어요 = 뜨거워요",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: 7,
      branch: "irregular",
      branchLabel: "Bất quy tắc 'ㅂ' → 워요",
      branchColor: "blue",
      promptVi: "맵다 (cay)",
      korean: "매워요",
      note: "Bỏ ㅂ thêm 우 + 어요 = 매워요",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: 8,
      branch: "irregular",
      branchLabel: "Bất quy tắc 'ㅂ' → 워요",
      branchColor: "blue",
      promptVi: "무겁다 (nặng)",
      korean: "무거워요",
      note: "Bỏ ㅂ thêm 우 + 어요 = 무거워요",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: 9,
      branch: "irregular",
      branchLabel: "Bất quy tắc 'ㅂ' → 워요",
      branchColor: "blue",
      promptVi: "가볍다 (nhẹ)",
      korean: "가벼워요",
      note: "Bỏ ㅂ thêm 우 + 어요 = 가벼워요",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: 10,
      branch: "irregular",
      branchLabel: "Bất quy tắc 'ㅂ' → 워요",
      branchColor: "blue",
      promptVi: "고맙다 (cảm ơn)",
      korean: "고마워요",
      note: "Bỏ ㅂ thêm 우 + 어요 = 고마워요",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: 11,
      branch: "exception",
      branchLabel: "Ngoại lệ 'ㅂ' → 와요",
      branchColor: "orange",
      promptVi: "돕다 (giúp đỡ)",
      korean: "도와요",
      note: "Ngoại lệ 1: ㅂ đổi thành 오 + 아요 = 도와요",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: 12,
      branch: "exception",
      branchLabel: "Ngoại lệ 'ㅂ' → 와요",
      branchColor: "orange",
      promptVi: "곱다 (đẹp, xinh xắn)",
      korean: "고와요",
      note: "Ngoại lệ 2: ㅂ đổi thành 오 + 아요 = 고와요",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: 13,
      branch: "regular",
      branchLabel: "Chia CÓ quy tắc",
      branchColor: "green",
      promptVi: "입다 (mặc)",
      korean: "입어요",
      note: "Chia có quy tắc: giữ nguyên ㅂ + 어요 = 입어요",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: 14,
      branch: "regular",
      branchLabel: "Chia CÓ quy tắc",
      branchColor: "green",
      promptVi: "잡다 (nắm, bắt)",
      korean: "잡아요",
      note: "Chia có quy tắc: giữ nguyên ㅂ + 아요 = 잡아요",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: 15,
      branch: "regular",
      branchLabel: "Chia CÓ quy tắc",
      branchColor: "green",
      promptVi: "좁다 (chật, hẹp)",
      korean: "좁아요",
      note: "Chia có quy tắc: giữ nguyên ㅂ + 아요 = 좁아요",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: BẪY VỊ TRÍ PHỦ ĐỊNH '안' (14 câu — chọn trực tiếp cụm tiếng Hàn đúng)
  particles: [
    {
      id: 1,
      sentence: "오늘 ( ____ ).",
      hintVi: "Hôm nay trời không mưa",
      options: ["비가 안 와요", "안 비가 와요"],
      answer: "비가 안 와요",
      explanation: "오다 là động từ thường → đặt 안 ngay trước động từ: 비가 안 와요 (không đặt trước danh từ 비가)."
    },
    {
      id: 2,
      sentence: "오늘은 ( ____ ).",
      hintVi: "Hôm nay không làm việc",
      options: ["안 일해요", "일 안 해요"],
      answer: "일 안 해요",
      explanation: "일하다 là Danh từ + 하다 → tách 안 vào giữa: 일 안 해요."
    },
    {
      id: 3,
      sentence: "서울은 별로 ( ____ ).",
      hintVi: "Seoul không nóng lắm",
      options: ["안 더워요", "더워 안 요"],
      answer: "안 더워요",
      explanation: "덥다 là tính từ → đặt 안 phía trước: 안 더워요."
    },
    {
      id: 4,
      sentence: "주말에 ( ____ ).",
      hintVi: "Cuối tuần không tập thể dục",
      options: ["운동 안 해요", "안 운동해요"],
      answer: "운동 안 해요",
      explanation: "운동하다 là Danh từ + 하다 → tách 안 vào giữa: 운동 안 해요."
    },
    {
      id: 5,
      sentence: "어제 저녁에 ( ____ ).",
      hintVi: "Tối qua không học bài",
      options: ["안 공부했어요", "공부 안 했어요"],
      answer: "공부 안 했어요",
      explanation: "공부하다 là Danh từ + 하다 → tách 안 vào giữa: 공부 안 했어요."
    },
    {
      id: 6,
      sentence: "오늘 ( ____ ).",
      hintVi: "Hôm nay thời tiết không đẹp",
      options: ["날씨가 안 좋아요", "안 날씨가 좋아요"],
      answer: "날씨가 안 좋아요",
      explanation: "좋다 là tính từ → đặt 안 ngay trước tính từ: 날씨가 안 좋아요."
    },
    {
      id: 7,
      sentence: "저는 아침에 ( ____ ).",
      hintVi: "Buổi sáng tôi không ăn cơm",
      options: ["안 밥을 먹어요", "밥을 안 먹어요"],
      answer: "밥을 안 먹어요",
      explanation: "먹다 là động từ thường → đặt 안 ngay trước động từ: 밥을 안 먹어요."
    },
    {
      id: 8,
      sentence: "어제 ( ____ ).",
      hintVi: "Hôm qua không dọn dẹp",
      options: ["청소 안 했어요", "안 청소했어요"],
      answer: "청소 안 했어요",
      explanation: "청소하다 là Danh từ + 하다 → tách 안 vào giữa: 청소 안 했어요."
    },
    {
      id: 9,
      sentence: "오늘 ( ____ ).",
      hintVi: "Hôm nay gió không thổi",
      options: ["바람이 안 불어요", "안 바람이 불어요"],
      answer: "바람이 안 불어요",
      explanation: "불다 là động từ thường → đặt 안 ngay trước động từ: 바람이 안 불어요."
    },
    {
      id: 10,
      sentence: "동생은 ( ____ ).",
      hintVi: "Em không nấu ăn",
      options: ["안 요리해요", "요리 안 해요"],
      answer: "요리 안 해요",
      explanation: "요리하다 là Danh từ + 하다 → tách 안 vào giữa: 요리 안 해요."
    },
    {
      id: 11,
      sentence: "커피가 ( ____ ).",
      hintVi: "Cà phê không nóng",
      options: ["안 뜨거워요", "뜨거워 안 요"],
      answer: "안 뜨거워요",
      explanation: "뜨겁다 là tính từ → đặt 안 phía trước: 안 뜨거워요."
    },
    {
      id: 12,
      sentence: "친구한테 ( ____ ).",
      hintVi: "Đã không gọi điện cho bạn",
      options: ["전화 안 했어요", "안 전화했어요"],
      answer: "전화 안 했어요",
      explanation: "전화하다 là Danh từ + 하다 → tách 안 vào giữa: 전화 안 했어요."
    },
    {
      id: 13,
      sentence: "어제 ( ____ ).",
      hintVi: "Hôm qua không đi mua sắm",
      options: ["안 쇼핑했어요", "쇼핑 안 했어요"],
      answer: "쇼핑 안 했어요",
      explanation: "쇼핑하다 là Danh từ + 하다 → tách 안 vào giữa: 쇼핑 안 했어요."
    },
    {
      id: 14,
      sentence: "기숙사 방이 ( ____ ).",
      hintVi: "Phòng ký túc xá không lạnh",
      options: ["안 추워요", "추워 안 요"],
      answer: "안 추워요",
      explanation: "춥다 là tính từ → đặt 안 phía trước: 안 추워요."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      prompt: "1. 다음 단어와 관계있는 것은 무엇입니까?",
      box: "여름",
      options: [
        "① 계절",
        "② 여행",
        "③ 장소",
        "④ 명절"
      ],
      correctIndex: 0,
      explanation: "여름 (mùa hè) thuộc nhóm 계절 (mùa). 여행: du lịch, 장소: địa điểm, 명절: ngày lễ."
    },
    {
      id: 2,
      prompt: "2. 다음 중 밑줄 친 부분이 맞는 문장을 고르십시오.",
      options: [
        "① 집까지 걸어서 20분쯤 <u>들어요</u>.",
        "② 퇴근 시간에는 차가 많이 <u>걸려요</u>.",
        "③ 생일에 친구들을 집으로 <u>건너갔어요</u>.",
        "④ 아침에 비가 왔는데 지금은 <u>그쳤어요</u>."
      ],
      correctIndex: 3,
      explanation: "비가 그쳤어요 (mưa đã tạnh) dùng đúng động từ 그치다. Câu ① phải là 걸려요, câu ② là 밀려요/막혀요, câu ③ là 초대했어요."
    },
    {
      id: 3,
      prompt: "3. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "김치찌개가 너무 ( ____ ). 조심해서 천천히 드세요.",
      options: [
        "① 적습니다",
        "② 비쌉니다",
        "③ 맛있습니다",
        "④ 뜨겁습니다"
      ],
      correctIndex: 3,
      explanation: "Vì canh kim chi quá nóng (뜨겁습니다) nên phải cẩn thận ăn từ từ (조심해서 천천히 드세요)."
    },
    {
      id: 4,
      prompt: "4. 빈칸에 들어갈 알맞은 표현을 골라 문장을 완성하십시오.",
      box: "제 고향은 ( ____ ). 저는 한국에 와서 처음 겨울을 경험했습니다. 너무 추워서 깜짝 놀랐습니다.",
      options: [
        "① 바람이 많이 붑니다",
        "② 비가 자주 옵니다",
        "③ 날씨가 항상 따뜻합니다",
        "④ 날씨가 너무 춥습니다"
      ],
      correctIndex: 2,
      explanation: "Quê hương thời tiết luôn ấm áp (날씨가 항상 따뜻합니다) nên sang Hàn Quốc mới lần đầu trải qua mùa đông và giật mình vì quá lạnh."
    },
    {
      id: 5,
      prompt: "5. 다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "한국은 사계절이 뚜렷한 나라입니다. 따뜻한 봄이 되면 사람들은 꽃구경을 갑니다. 여름에는 덥고 비가 많이 오며, 장마가 끝나면 무더위가 시작됩니다. 가을은 날씨가 좋아서 축제 등과 같은 행사가 많이 열립니다. 겨울은 매우 춥지만 스키 등 겨울 스포츠를 즐기는 사람들이 많습니다.",
      vocab: [
        { kr: "사계절이 뚜렷하다", vi: "bốn mùa rõ rệt" },
        { kr: "꽃구경을 가다", vi: "đi ngắm hoa" },
        { kr: "장마", vi: "mùa mưa dầm" },
        { kr: "무더위", vi: "nắng nóng oi bức" },
        { kr: "축제", vi: "lễ hội" },
        { kr: "열리다", vi: "được tổ chức" }
      ],
      translation: "Hàn Quốc là đất nước có bốn mùa rõ rệt. Khi mùa xuân ấm áp đến, mọi người đi ngắm hoa. Vào mùa hè trời nóng và mưa nhiều, khi mùa mưa dầm kết thúc thì đợt nắng nóng oi bức bắt đầu. Mùa thu thời tiết đẹp nên có nhiều sự kiện như lễ hội được tổ chức. Mùa đông rất lạnh nhưng có nhiều người tận hưởng các môn thể thao mùa đông như trượt tuyết.",
      options: [
        "① 한국은 계절의 변화가 뚜렷하지 않습니다.",
        "② 축제는 날씨가 좋은 가을에 많이 열립니다.",
        "③ 무더위가 끝나면 비가 많이 오는 장마가 시작됩니다.",
        "④ 겨울에는 너무 추워서 사람들이 야외 활동을 하지 않습니다."
      ],
      correctIndex: 1,
      explanation: "Trong đoạn văn: '가을은 날씨가 좋아서 축제 등과 같은 행사가 많이 열립니다.' (Lễ hội được tổ chức nhiều vào mùa thu thời tiết đẹp)."
    },
    {
      id: 6,
      prompt: "6. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "가: 한국어 공부가 어때요?\n나: 조금 ( ____ ).",
      options: [
        "① 어려워요",
        "② 어렵어요",
        "③ 어려와요",
        "④ 어렵아요"
      ],
      correctIndex: 0,
      explanation: "어렵다 chia bất quy tắc 'ㅂ': bỏ ㅂ thêm 우 + 어요 → 어려워요."
    },
    {
      id: 7,
      prompt: "7. 다음 중 문법적으로 맞는 문장을 고르십시오.",
      options: [
        "① 오늘 날씨가 맑아서 일 안 해요.",
        "② 오늘 날씨가 맑아서 안 일해요.",
        "③ 새 바지를 이웠어요.",
        "④ 친구를 도워요."
      ],
      correctIndex: 0,
      explanation: "일하다 tách giữa thành 일 안 해요 (① đúng). ② sai vị trí 안; ③ 입다 chia có quy tắc → 입었어요; ④ 돕다 là ngoại lệ → 도와요."
    },
    {
      id: 8,
      prompt: "8. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "가을에는 산에 ( ____ )을 보러 가는 사람들이 많습니다.",
      options: [
        "① 벚꽃",
        "② 단풍",
        "③ 장마",
        "④ 열대야"
      ],
      correctIndex: 1,
      explanation: "Vào mùa thu (가을), nhiều người lên núi ngắm lá phong/lá đỏ (단풍). 벚꽃: hoa anh đào (mùa xuân), 장마/열대야: mùa hè."
    }
  ]
};
