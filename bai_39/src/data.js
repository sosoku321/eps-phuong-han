const LESSON_DATA = {
  meta: {
    lessonNumber: 39,
    titleKr: "금속 가공",
    titleVi: "Gia công kim loại",
    pdfPath: "./assets/pdf/Dap_an_Bai_39_EPS.pdf",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai39"
  },

  // TAB 1: LUYỆN NGHE DỤNG CỤ, CẮT & HÀN KIM LOẠI (12 câu — phân bổ đều đáp án đúng 0/1/2/3)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Dụng cụ gia công kim loại",
      audio: "./assets/audio/q01.mp3",
      transcript: "망치",
      translation: "búa",
      answer: "망치",
      options: ["망치", "쇠톱", "줄", "정"],
      correctIndex: 0,
      explanation: "망치 là búa dùng để đóng đinh (못을 박다)."
    },
    {
      id: 2,
      level: "Cấp 1 — Dụng cụ gia công kim loại",
      audio: "./assets/audio/q02.mp3",
      transcript: "쇠톱",
      translation: "cưa sắt",
      answer: "쇠톱",
      options: ["망치", "쇠톱", "줄", "리머"],
      correctIndex: 1,
      explanation: "쇠톱 là cưa sắt dùng để cắt ống (파이프를 자르다)."
    },
    {
      id: 3,
      level: "Cấp 1 — Dụng cụ gia công kim loại",
      audio: "./assets/audio/q03.mp3",
      transcript: "줄",
      translation: "giũa",
      answer: "줄",
      options: ["정", "리머", "줄", "바이스"],
      correctIndex: 2,
      explanation: "줄 là giũa dùng để giũa/gọt kim loại (금속을 깎다)."
    },
    {
      id: 4,
      level: "Cấp 1 — Dụng cụ gia công kim loại",
      audio: "./assets/audio/q04.mp3",
      transcript: "정",
      translation: "đục",
      answer: "정",
      options: ["줄", "리머", "금 긋기 바늘", "정"],
      correctIndex: 3,
      explanation: "정 là đục dùng để đục đá (돌을 쪼다)."
    },
    {
      id: 5,
      level: "Cấp 2 — Kích thước & độ dày đối lập",
      audio: "./assets/audio/q05.mp3",
      transcript: "굵다",
      translation: "to / dày (đường kính)",
      answer: "굵다",
      options: ["굵다", "가늘다", "두껍다", "얇다"],
      correctIndex: 0,
      explanation: "굵다 là to/dày (đường kính), trái nghĩa với 가늘다 (nhỏ/mảnh)."
    },
    {
      id: 6,
      level: "Cấp 2 — Kích thước & độ dày đối lập",
      audio: "./assets/audio/q06.mp3",
      transcript: "가늘다",
      translation: "nhỏ / mảnh (đường kính)",
      answer: "가늘다",
      options: ["굵다", "가늘다", "두껍다", "얇다"],
      correctIndex: 1,
      explanation: "가늘다 là nhỏ/mảnh (đường kính)."
    },
    {
      id: 7,
      level: "Cấp 2 — Kích thước & độ dày đối lập",
      audio: "./assets/audio/q07.mp3",
      transcript: "두껍다",
      translation: "dày (bề dày tấm)",
      answer: "두껍다",
      options: ["얇다", "굵다", "두껍다", "가늘다"],
      correctIndex: 2,
      explanation: "두껍다 là dày (bề dày tấm), trái nghĩa với 얇다 (mỏng)."
    },
    {
      id: 8,
      level: "Cấp 2 — Kích thước & độ dày đối lập",
      audio: "./assets/audio/q08.mp3",
      transcript: "얇다",
      translation: "mỏng (bề dày tấm)",
      answer: "얇다",
      options: ["두껍다", "굵다", "가늘다", "얇다"],
      correctIndex: 3,
      explanation: "얇다 là mỏng (bề dày tấm)."
    },
    {
      id: 9,
      level: "Cấp 3 — Thiết bị cắt & hàn kim loại",
      audio: "./assets/audio/q09.mp3",
      transcript: "판금 가위",
      translation: "kéo cắt tôn",
      answer: "판금 가위",
      options: ["판금 가위", "전기 절단기", "절단기", "쇠톱"],
      correctIndex: 0,
      explanation: "판금 가위 là kéo cắt tôn dùng để cắt tấm kim loại mỏng."
    },
    {
      id: 10,
      level: "Cấp 3 — Thiết bị cắt & hàn kim loại",
      audio: "./assets/audio/q10.mp3",
      transcript: "전기 절단기",
      translation: "máy cắt điện",
      answer: "전기 절단기",
      options: ["판금 가위", "전기 절단기", "가스 용접기", "전기 용접기"],
      correctIndex: 1,
      explanation: "전기 절단기 là máy cắt điện dùng để cắt kim loại hoặc gỗ dày."
    },
    {
      id: 11,
      level: "Cấp 3 — Thiết bị cắt & hàn kim loại",
      audio: "./assets/audio/q11.mp3",
      transcript: "가스 용접기",
      translation: "máy hàn hơi / hàn gas",
      answer: "가스 용접기",
      options: ["전기 용접기", "토치", "가스 용접기", "용접봉"],
      correctIndex: 2,
      explanation: "가스 용접기 là máy hàn hơi / hàn gas (phù hợp với tấm thép mỏng)."
    },
    {
      id: 12,
      level: "Cấp 3 — Thiết bị cắt & hàn kim loại",
      audio: "./assets/audio/q12.mp3",
      transcript: "토치",
      translation: "mỏ hàn / đèn khò",
      answer: "토치",
      options: ["용접봉", "소화기", "조절기", "토치"],
      correctIndex: 3,
      explanation: "토치 là mỏ hàn / đèn khò, khác với 용접봉 (que hàn)."
    }
  ],

  // TAB 2: FLASHCARD TỪ VỰNG ĐƠN LẺ (53 thẻ — 1 thẻ = 1 từ duy nhất, không phiên âm ngoặc vuông)
  vocab: [
    // Dụng cụ & Cách dùng (16 thẻ - blue)
    { id: "v01", color: "blue", group: "Dụng cụ & Cách dùng", vi: "búa", kr: "망치", audio: "./assets/audio/v01.mp3" },
    { id: "v02", color: "blue", group: "Dụng cụ & Cách dùng", vi: "máy khoan điện", kr: "전기 드릴", audio: "./assets/audio/v02.mp3" },
    { id: "v03", color: "blue", group: "Dụng cụ & Cách dùng", vi: "cưa sắt", kr: "쇠톱", audio: "./assets/audio/v03.mp3" },
    { id: "v04", color: "blue", group: "Dụng cụ & Cách dùng", vi: "giũa", kr: "줄", audio: "./assets/audio/v04.mp3" },
    { id: "v05", color: "blue", group: "Dụng cụ & Cách dùng", vi: "đục", kr: "정", audio: "./assets/audio/v05.mp3" },
    { id: "v06", color: "blue", group: "Dụng cụ & Cách dùng", vi: "mũi doa", kr: "리머", audio: "./assets/audio/v06.mp3" },
    { id: "v07", color: "blue", group: "Dụng cụ & Cách dùng", vi: "mũi vạch dấu", kr: "금 긋기 바늘", audio: "./assets/audio/v07.mp3" },
    { id: "v08", color: "blue", group: "Dụng cụ & Cách dùng", vi: "êtô (kẹp giữ)", kr: "바이스", audio: "./assets/audio/v08.mp3" },
    { id: "v09", color: "blue", group: "Dụng cụ & Cách dùng", vi: "đóng đinh", kr: "못을 박다", audio: "./assets/audio/v09.mp3" },
    { id: "v10", color: "blue", group: "Dụng cụ & Cách dùng", vi: "khoan lỗ", kr: "구멍을 뚫다", audio: "./assets/audio/v10.mp3" },
    { id: "v11", color: "blue", group: "Dụng cụ & Cách dùng", vi: "cắt ống", kr: "파이프를 자르다", audio: "./assets/audio/v11.mp3" },
    { id: "v12", color: "blue", group: "Dụng cụ & Cách dùng", vi: "giũa / gọt kim loại", kr: "금속을 깎다", audio: "./assets/audio/v12.mp3" },
    { id: "v13", color: "blue", group: "Dụng cụ & Cách dùng", vi: "đục đá", kr: "돌을 쪼다", audio: "./assets/audio/v13.mp3" },
    { id: "v14", color: "blue", group: "Dụng cụ & Cách dùng", vi: "doa / làm nhẵn lỗ", kr: "구멍을 다듬다", audio: "./assets/audio/v14.mp3" },
    { id: "v15", color: "blue", group: "Dụng cụ & Cách dùng", vi: "vạch đường dấu", kr: "금을 긋다", audio: "./assets/audio/v15.mp3" },
    { id: "v16", color: "blue", group: "Dụng cụ & Cách dùng", vi: "cố định vật thể", kr: "물체를 고정하다", audio: "./assets/audio/v16.mp3" },

    // Cắt & Hàn kim loại (25 thẻ - green)
    { id: "v17", color: "green", group: "Cắt & Hàn kim loại", vi: "cắt", kr: "절단하다", audio: "./assets/audio/v17.mp3" },
    { id: "v18", color: "green", group: "Cắt & Hàn kim loại", vi: "kéo cắt tôn", kr: "판금 가위", audio: "./assets/audio/v18.mp3" },
    { id: "v19", color: "green", group: "Cắt & Hàn kim loại", vi: "máy cắt", kr: "절단기", audio: "./assets/audio/v19.mp3" },
    { id: "v20", color: "green", group: "Cắt & Hàn kim loại", vi: "máy cắt điện", kr: "전기 절단기", audio: "./assets/audio/v20.mp3" },
    { id: "v21", color: "green", group: "Cắt & Hàn kim loại", vi: "to / dày (đường kính)", kr: "굵다", audio: "./assets/audio/v21.mp3" },
    { id: "v22", color: "green", group: "Cắt & Hàn kim loại", vi: "nhỏ / mảnh (đường kính)", kr: "가늘다", audio: "./assets/audio/v22.mp3" },
    { id: "v23", color: "green", group: "Cắt & Hàn kim loại", vi: "dày (bề dày)", kr: "두껍다", audio: "./assets/audio/v23.mp3" },
    { id: "v24", color: "green", group: "Cắt & Hàn kim loại", vi: "mỏng (bề dày)", kr: "얇다", audio: "./assets/audio/v24.mp3" },
    { id: "v25", color: "green", group: "Cắt & Hàn kim loại", vi: "hàn", kr: "용접하다", audio: "./assets/audio/v25.mp3" },
    { id: "v26", color: "green", group: "Cắt & Hàn kim loại", vi: "mỏ hàn / đèn khò", kr: "토치", audio: "./assets/audio/v26.mp3" },
    { id: "v27", color: "green", group: "Cắt & Hàn kim loại", vi: "que hàn", kr: "용접봉", audio: "./assets/audio/v27.mp3" },
    { id: "v28", color: "green", group: "Cắt & Hàn kim loại", vi: "máy hàn hơi / hàn gas", kr: "가스 용접기", audio: "./assets/audio/v28.mp3" },
    { id: "v29", color: "green", group: "Cắt & Hàn kim loại", vi: "máy hàn điện", kr: "전기 용접기", audio: "./assets/audio/v29.mp3" },
    { id: "v30", color: "green", group: "Cắt & Hàn kim loại", vi: "điều chỉnh ngọn lửa", kr: "불꽃을 조절하다", audio: "./assets/audio/v30.mp3" },
    { id: "v31", color: "green", group: "Cắt & Hàn kim loại", vi: "tia lửa bắn ra", kr: "불꽃이 튀다", audio: "./assets/audio/v31.mp3" },
    { id: "v32", color: "green", group: "Cắt & Hàn kim loại", vi: "độ dày", kr: "두께", audio: "./assets/audio/v32.mp3" },
    { id: "v33", color: "green", group: "Cắt & Hàn kim loại", vi: "tốc độ nhanh", kr: "속도가 빠르다", audio: "./assets/audio/v33.mp3" },
    { id: "v34", color: "green", group: "Cắt & Hàn kim loại", vi: "tốc độ chậm", kr: "속도가 느리다", audio: "./assets/audio/v34.mp3" },
    { id: "v35", color: "green", group: "Cắt & Hàn kim loại", vi: "bình chữa cháy", kr: "소화기", audio: "./assets/audio/v35.mp3" },
    { id: "v36", color: "green", group: "Cắt & Hàn kim loại", vi: "ngọn lửa mạnh", kr: "불꽃이 세다", audio: "./assets/audio/v36.mp3" },
    { id: "v37", color: "green", group: "Cắt & Hàn kim loại", vi: "ngọn lửa yếu", kr: "불꽃이 약하다", audio: "./assets/audio/v37.mp3" },
    { id: "v38", color: "green", group: "Cắt & Hàn kim loại", vi: "chuẩn bị", kr: "준비하다", audio: "./assets/audio/v38.mp3" },
    { id: "v39", color: "green", group: "Cắt & Hàn kim loại", vi: "bộ điều chỉnh", kr: "조절기", audio: "./assets/audio/v39.mp3" },
    { id: "v40", color: "green", group: "Cắt & Hàn kim loại", vi: "milimét", kr: "밀리미터", audio: "./assets/audio/v40.mp3" },
    { id: "v41", color: "green", group: "Cắt & Hàn kim loại", vi: "bị rò rỉ gas", kr: "가스가 새다", audio: "./assets/audio/v41.mp3" },

    // Từ vựng EPS bổ sung (12 thẻ - orange)
    { id: "v42", color: "orange", group: "Từ vựng EPS bổ sung", vi: "máy mài", kr: "그라인더", audio: "./assets/audio/v42.mp3" },
    { id: "v43", color: "orange", group: "Từ vựng EPS bổ sung", vi: "thương tích, chấn thương", kr: "상해", audio: "./assets/audio/v43.mp3" },
    { id: "v44", color: "orange", group: "Từ vựng EPS bổ sung", vi: "kính bảo hộ", kr: "보안경", audio: "./assets/audio/v44.mp3" },
    { id: "v45", color: "orange", group: "Từ vựng EPS bổ sung", vi: "khẩu trang chống bụi", kr: "방진마스크", audio: "./assets/audio/v45.mp3" },
    { id: "v46", color: "orange", group: "Từ vựng EPS bổ sung", vi: "nắp che an toàn", kr: "안전커버", audio: "./assets/audio/v46.mp3" },
    { id: "v47", color: "orange", group: "Từ vựng EPS bổ sung", vi: "vỏ / nắp bảo vệ", kr: "방호덮개", audio: "./assets/audio/v47.mp3" },
    { id: "v48", color: "orange", group: "Từ vựng EPS bổ sung", vi: "quá tải", kr: "과부하", audio: "./assets/audio/v48.mp3" },
    { id: "v49", color: "orange", group: "Từ vựng EPS bổ sung", vi: "hiện tượng giật ngược (kickback)", kr: "킥백", audio: "./assets/audio/v49.mp3" },
    { id: "v50", color: "orange", group: "Từ vựng EPS bổ sung", vi: "trang bị, bố trí sẵn", kr: "비치하다", audio: "./assets/audio/v50.mp3" },
    { id: "v51", color: "orange", group: "Từ vựng EPS bổ sung", vi: "thay thế", kr: "교체하다", audio: "./assets/audio/v51.mp3" },
    { id: "v52", color: "orange", group: "Từ vựng EPS bổ sung", vi: "đeo, mặc (đồ bảo hộ)", kr: "착용하다", audio: "./assets/audio/v52.mp3" },
    { id: "v53", color: "orange", group: "Từ vựng EPS bổ sung", vi: "ghi nhớ kỹ", kr: "명심하다", audio: "./assets/audio/v53.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-(으)라고 하다' & '-기 전에' (15 thẻ — mặt trước ẩn ghi chú quy tắc)
  grammar: [
    {
      id: "g01",
      branch: "rago",
      branchLabel: "Mệnh lệnh -(으)라고 하다",
      prompt: "Nitchanan bảo hãy phủ bạt lên vật tư. (덮다)",
      answer: "닛차난 씨가 자재에 덮개를 덮으라고 했어요.",
      note: "덮다 có 받침 → -으라고 했어요",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: "g02",
      branch: "rago",
      branchLabel: "Mệnh lệnh -(으)라고 하다",
      prompt: "Madhu bảo hãy dọn dẹp nơi làm việc. (청소하다)",
      answer: "마두 씨가 작업장을 청소하라고 했어요.",
      note: "청소하다 không 받침 → -라고 했어요",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: "g03",
      branch: "rago",
      branchLabel: "Mệnh lệnh -(으)라고 하다",
      prompt: "Tổ trưởng bảo hãy làm xong hết sản phẩm trước ngày mai. (만들다)",
      answer: "반장님이 내일까지 제품을 다 만들라고 했어요.",
      note: "만들다 giữ nguyên ㄹ → -라고 했어요",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: "g04",
      branch: "rago",
      branchLabel: "Mệnh lệnh -(으)라고 하다",
      prompt: "Agung dặn đừng đi làm muộn giờ. (늦다)",
      answer: "아궁 씨가 출근 시간에 늦지 말라고 했어요.",
      note: "Lời cấm đoán → -지 말라고 했어요",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: "g05",
      branch: "rago",
      branchLabel: "Mệnh lệnh -(으)라고 하다",
      prompt: "Jinsu bảo hãy vạch dấu vào chỗ cần cắt. (긋다)",
      answer: "진수 씨가 자를 곳에 금을 그으라고 했어요.",
      note: "긋다 bất quy tắc ㅅ → 그으라고 했어요",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: "g06",
      branch: "rago",
      branchLabel: "Mệnh lệnh -(으)라고 하다",
      prompt: "Jinsu bảo hãy đóng đinh. (박다)",
      answer: "진수 씨가 못을 박으라고 했어요.",
      note: "박다 có 받침 → -으라고 했어요",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: "g07",
      branch: "rago",
      branchLabel: "Mệnh lệnh -(으)라고 하다",
      prompt: "Jinsu bảo hãy cố định vật thể bằng êtô. (고정하다)",
      answer: "진수 씨가 바이스로 물체를 고정하라고 했어요.",
      note: "고정하다 không 받침 → -라고 했어요",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: "g08",
      branch: "rago",
      branchLabel: "Mệnh lệnh -(으)라고 하다",
      prompt: "Jinsu bảo hãy cắt ống. (자르다)",
      answer: "진수 씨가 파이프를 자르라고 했어요.",
      note: "자르다 không 받침 → -라고 했어요",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: "g09",
      branch: "rago",
      branchLabel: "Mệnh lệnh -(으)라고 하다",
      prompt: "Jinsu bảo hãy khoan lỗ bằng máy khoan điện. (뚫다)",
      answer: "진수 씨가 전기 드릴로 구멍을 뚫으라고 했어요.",
      note: "뚫다 có 받침 ㅀ → -으라고 했어요",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: "g10",
      branch: "gijeone",
      branchLabel: "Trước khi -기 전에",
      prompt: "Trước khi bắt đầu công việc thì mặc đồ bảo hộ trước. (시작하다)",
      answer: "작업을 시작하기 전에 먼저 작업복을 입어요.",
      note: "Động từ + -기 전에",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: "g11",
      branch: "gijeone",
      branchLabel: "Trước khi -기 전에",
      prompt: "Trước khi cho vào thùng hãy phân loại sản phẩm theo kích thước. (담다)",
      answer: "상자에 담기 전에 제품을 크기별로 분류하세요.",
      note: "Động từ + -기 전에",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: "g12",
      branch: "gijeone",
      branchLabel: "Trước khi -기 전에",
      prompt: "Trước khi dán nhãn thì niêm phong thùng. (붙이다)",
      answer: "라벨을 붙이기 전에 상자를 밀봉합니다.",
      note: "Động từ + -기 전에",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: "g13",
      branch: "gijeone",
      branchLabel: "Trước khi -기 전에",
      prompt: "Trước khi hàn thì điều chỉnh ngọn lửa. (용접하다)",
      answer: "용접하기 전에 불꽃을 조절합니다.",
      note: "Động từ + -기 전에",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: "g14",
      branch: "gijeone",
      branchLabel: "Trước khi -기 전에",
      prompt: "Trước khi cắt tấm thép dày thì vạch dấu vào chỗ cắt. (절단하다)",
      answer: "두꺼운 철판을 절단하기 전에 자를 곳에 금을 긋습니다.",
      note: "Động từ + -기 전에",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: "g15",
      branch: "gijeone",
      branchLabel: "Trước khi -기 전에",
      prompt: "Trước khi đặt hàng sản phẩm thì kiểm kê tồn kho. (주문하다)",
      answer: "제품을 주문하기 전에 재고를 파악합니다.",
      note: "Động từ + -기 전에",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: BẪY CHIA ĐUÔI '-(으)라고' (-으라고 vs -라고) (14 câu)
  particles: [
    {
      id: 1,
      sentence: "점심을 빨리 먹( ? ) 했어요.",
      hintVi: "먹다",
      options: ["-으라고", "-라고"],
      answer: "-으라고",
      explanation: "먹다 có 받침 ㄱ → 먹으라고."
    },
    {
      id: 2,
      sentence: "못을 단단하게 박( ? ) 했어요.",
      hintVi: "박다",
      options: ["-으라고", "-라고"],
      answer: "-으라고",
      explanation: "박다 có 받침 ㄱ → 박으라고."
    },
    {
      id: 3,
      sentence: "작업장을 청소하( ? ) 했어요.",
      hintVi: "청소하다",
      options: ["-으라고", "-라고"],
      answer: "-라고",
      explanation: "청소하다 không 받침 → 청소하라고."
    },
    {
      id: 4,
      sentence: "제품을 다 만들( ? ) 했어요.",
      hintVi: "만들다",
      options: ["-으라고", "-라고"],
      answer: "-라고",
      explanation: "만들다 giữ nguyên ㄹ → 만들라고."
    },
    {
      id: 5,
      sentence: "자를 곳에 금을 긋( ? ) 했어요.",
      hintVi: "긋다",
      options: ["-으라고", "-라고"],
      answer: "-으라고",
      explanation: "긋다 bất quy tắc ㅅ → 그으라고."
    },
    {
      id: 6,
      sentence: "공구가 미끄러우니까 잘 잡( ? ) 했어요.",
      hintVi: "잡다",
      options: ["-으라고", "-라고"],
      answer: "-으라고",
      explanation: "잡다 có 받침 ㅂ → 잡으라고."
    },
    {
      id: 7,
      sentence: "파이프를 바르게 자르( ? ) 했어요.",
      hintVi: "자르다",
      options: ["-으라고", "-라고"],
      answer: "-라고",
      explanation: "자르다 không 받침 → 자르라고."
    },
    {
      id: 8,
      sentence: "사용한 공구는 공구함에 넣( ? ) 했어요.",
      hintVi: "넣다",
      options: ["-으라고", "-라고"],
      answer: "-으라고",
      explanation: "넣다 có 받침 ㅎ → 넣으라고."
    },
    {
      id: 9,
      sentence: "도면을 보고 부품을 가져오( ? ) 했어요.",
      hintVi: "가져오다",
      options: ["-으라고", "-라고"],
      answer: "-라고",
      explanation: "가져오다 không 받침 → 가져오라고."
    },
    {
      id: 10,
      sentence: "자재에 덮개를 덮( ? ) 했어요.",
      hintVi: "덮다",
      options: ["-으라고", "-라고"],
      answer: "-으라고",
      explanation: "덮다 có 받침 ㅍ → 덮으라고."
    },
    {
      id: 11,
      sentence: "바이스로 물체를 고정하( ? ) 했어요.",
      hintVi: "고정하다",
      options: ["-으라고", "-라고"],
      answer: "-라고",
      explanation: "고정하다 không 받침 → 고정하라고."
    },
    {
      id: 12,
      sentence: "전기 드릴로 구멍을 뚫( ? ) 했어요.",
      hintVi: "뚫다",
      options: ["-으라고", "-라고"],
      answer: "-으라고",
      explanation: "뚫다 có 받침 ㅀ → 뚫으라고."
    },
    {
      id: 13,
      sentence: "밀링 작업을 할 때 가죽 장갑을 끼( ? ) 했어요.",
      hintVi: "끼다",
      options: ["-으라고", "-라고"],
      answer: "-라고",
      explanation: "끼다 không 받침 → 끼라고."
    },
    {
      id: 14,
      sentence: "줄로 금속 표면을 깎( ? ) 했어요.",
      hintVi: "깎다",
      options: ["-으라고", "-라고"],
      answer: "-으라고",
      explanation: "깎다 có 받침 ㄲ → 깎으라고."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      type: "Chọn từ đúng theo tranh (Trang 104)",
      prompt: "다음 그림을 보고 맞는 것을 고르십시오.",
      svgType: "hacksaw",
      passage: "",
      options: [
        "① 줄입니다.",
        "② 전기 드릴입니다.",
        "③ 니퍼입니다.",
        "④ 쇠톱입니다."
      ],
      correctIndex: 3,
      explanation: "④ 쇠톱입니다. (là cái cưa sắt) — hình vẽ minh họa cái cưa sắt dùng để cắt ống kim loại (파이프를 자르다)."
    },
    {
      id: 2,
      type: "Từ đồng nghĩa (Trang 104)",
      prompt: "다음 단어와 비슷한 말은 무엇입니까?",
      passage: "자르다",
      options: [
        "① 조립하다",
        "② 혼합하다",
        "③ 절단하다",
        "④ 조절하다"
      ],
      correctIndex: 2,
      explanation: "③ 절단하다 (cắt) đồng nghĩa với 자르다."
    },
    {
      id: 3,
      type: "Điền vào chỗ trống (Trang 104)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "( &nbsp;&nbsp;&nbsp;&nbsp; )가 얇은 철판은 판금 가위로 자르면 됩니다. 그러나 두꺼운 철판은 전기 절단기로 잘라야 합니다.",
      options: [
        "① 두께",
        "② 깊이",
        "③ 길이",
        "④ 무게"
      ],
      correctIndex: 0,
      explanation: "① 두께 (độ dày) — tấm thép có độ dày mỏng thì cắt bằng kéo cắt tôn, tấm dày thì cắt bằng máy cắt điện."
    },
    {
      id: 4,
      type: "Điền vào chỗ trống (Trang 104)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "파이프가 움직이면 자르기 힘듭니다. 움직이지 않게 파이프를 ( &nbsp;&nbsp;&nbsp;&nbsp; ).",
      options: [
        "① 깎아야 합니다",
        "② 고정해야 합니다",
        "③ 끊어야 합니다",
        "④ 측정해야 합니다"
      ],
      correctIndex: 1,
      explanation: "② 고정해야 합니다 (phải cố định) — để ống không bị di chuyển khi cắt."
    },
    {
      id: 5,
      type: "Đọc hiểu đoạn văn (Trang 104)",
      prompt: "다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "그라인더로 작업할 때는 큰 상해를 입을 수 있으므로 조심해야 합니다. 그라인더의 날을 교체할 때에는 반드시 전원을 꺼야 합니다. 그리고 바닥에 물체를 놓아두고 절단 작업을 할 때는 그라인더의 날이 안쪽(왼쪽)으로 향하게 잡아야 합니다. 또한 작업 전에는 보안경이나 방진마스크 등과 같은 보호구를 착용해야 합니다.",
      options: [
        "① 그라인더의 날은 전원을 켠 상태에서 교체합니다.",
        "② 그라인더로 작업할 때에는 보안경을 써야 합니다.",
        "③ 그라인더로 작업할 때에 마스크는 쓰지 않아도 됩니다.",
        "④ 물체를 바닥에 놓고 작업할 때에는 날이 밖으로 향해야 합니다."
      ],
      correctIndex: 1,
      explanation: "② đúng — đoạn văn nêu rõ trước khi làm việc phải đeo đồ bảo hộ như kính bảo hộ (보안경) hoặc khẩu trang chống bụi (방진마스크).",
      translation: "Khi làm việc bằng máy mài có thể bị thương tích lớn nên phải cẩn thận. Khi thay lưỡi máy mài nhất định phải tắt nguồn điện. Và khi đặt vật thể trên sàn để cắt thì phải cầm sao cho lưỡi máy mài hướng vào phía trong (bên trái). Ngoài ra trước khi làm việc phải đeo đồ bảo hộ như kính bảo hộ hoặc khẩu trang chống bụi.",
      vocab: [
        { kr: "그라인더", vi: "máy mài" },
        { kr: "상해", vi: "thương tích, chấn thương" },
        { kr: "날", vi: "lưỡi (cắt / mài)" },
        { kr: "교체하다", vi: "thay thế" },
        { kr: "전원을 끄다", vi: "tắt nguồn điện" },
        { kr: "향하다", vi: "hướng về phía" },
        { kr: "보안경", vi: "kính bảo hộ" },
        { kr: "방진마스크", vi: "khẩu trang chống bụi" },
        { kr: "착용하다", vi: "đeo, mặc (đồ bảo hộ)" }
      ]
    },
    {
      id: 6,
      type: "Câu mở rộng (Ngữ pháp -(으)라고 하다)",
      prompt: "다음 중 문법적으로 맞는 문장을 고르십시오.",
      passage: "",
      options: [
        "① 진수 씨가 자를 곳에 금을 그으라고 했어요.",
        "② 진수 씨가 자를 곳에 금을 긋으라고 했어요.",
        "③ 반장님이 제품을 만들으라고 했어요.",
        "④ 아궁 씨가 늦지 말으라고 했어요."
      ],
      correctIndex: 0,
      explanation: "① đúng — 긋다 (bất quy tắc ㅅ) → 그으라고 했어요. Sai: ② 긋으라고 → 그으라고; ③ 만들으라고 → 만들라고; ④ 말으라고 → 말라고."
    },
    {
      id: 7,
      type: "Câu mở rộng (Ngữ pháp -기 전에)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "용접을 ( &nbsp;&nbsp;&nbsp;&nbsp; ) 가스가 새는지 꼭 확인하세요.",
      options: [
        "① 시작하기 전에",
        "② 시작한 후에",
        "③ 시작하는 중이다",
        "④ 시작하자고 했어요"
      ],
      correctIndex: 0,
      explanation: "① 시작하기 전에 (trước khi bắt đầu) — trước khi bắt đầu hàn nhất định phải kiểm tra xem gas có bị rò rỉ không."
    },
    {
      id: 8,
      type: "Câu mở rộng (Từ vựng Bài 39)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "구멍을 뚫은 후에는 ( &nbsp;&nbsp;&nbsp;&nbsp; )(으)로 구멍을 다듬습니다.",
      options: [
        "① 리머",
        "② 망치",
        "③ 쇠톱",
        "④ 바이스"
      ],
      correctIndex: 0,
      explanation: "① 리머 (mũi doa) — dùng để doa / làm nhẵn lỗ sau khi khoan."
    }
  ]
};
