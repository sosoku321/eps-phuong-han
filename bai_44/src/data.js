const LESSON_DATA = {
  meta: {
    lessonNumber: 44,
    titleKr: "토목 시공",
    titleVi: "Thi công công trình dân dụng",
    pdfPath: "./assets/pdf/Dap_an_Bai_44_EPS.pdf",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai44"
  },

  // TAB 1: LUYỆN NGHE NẠO VÉT & THI CÔNG CẤP THOÁT NƯỚC (12 câu — phân bổ đều đáp án đúng 0/1/2/3)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Thao tác nạo vét",
      audio: "./assets/audio/q01.mp3",
      transcript: "퍼내다",
      translation: "múc ra, vét ra",
      answer: "퍼내다",
      options: ["퍼내다", "빨아들이다", "제거하다", "뿌리다"],
      correctIndex: 0,
      explanation: "퍼내다 là múc ra / vét ra (dùng máy xúc múc bùn đất), khác với 빨아들이다 (hút vào)."
    },
    {
      id: 2,
      level: "Cấp 1 — Thao tác nạo vét",
      audio: "./assets/audio/q02.mp3",
      transcript: "빨아들이다",
      translation: "hút vào",
      answer: "빨아들이다",
      options: ["퍼내다", "빨아들이다", "물을 빼다", "긁어내다"],
      correctIndex: 1,
      explanation: "빨아들이다 là hút vào (đồng nghĩa 흡입하다), dùng với ống hút."
    },
    {
      id: 3,
      level: "Cấp 1 — Thao tác nước",
      audio: "./assets/audio/q03.mp3",
      transcript: "물을 뿌리다",
      translation: "phun nước",
      answer: "물을 뿌리다",
      options: ["물을 빼다", "퍼내다", "물을 뿌리다", "쌓이다"],
      correctIndex: 2,
      explanation: "물을 뿌리다 là phun nước (để làm mềm đất cứng), trái nghĩa với 물을 빼다 (rút nước)."
    },
    {
      id: 4,
      level: "Cấp 1 — Thao tác nước",
      audio: "./assets/audio/q04.mp3",
      transcript: "물을 빼다",
      translation: "rút nước, thoát nước",
      answer: "물을 빼다",
      options: ["물을 뿌리다", "채우다", "메우다", "물을 빼다"],
      correctIndex: 3,
      explanation: "물을 빼다 là rút nước / thoát nước trước khi nạo vét."
    },
    {
      id: 5,
      level: "Cấp 2 — Cặp tính từ đối lập",
      audio: "./assets/audio/q05.mp3",
      transcript: "딱딱하다",
      translation: "cứng",
      answer: "딱딱하다",
      options: ["딱딱하다", "부드럽다", "굳다", "흐르다"],
      correctIndex: 0,
      explanation: "딱딱하다 là cứng, trái nghĩa với 부드럽다 (mềm)."
    },
    {
      id: 6,
      level: "Cấp 2 — Cặp tính từ đối lập",
      audio: "./assets/audio/q06.mp3",
      transcript: "부드럽다",
      translation: "mềm",
      answer: "부드럽다",
      options: ["딱딱하다", "부드럽다", "복잡하다", "심하다"],
      correctIndex: 1,
      explanation: "부드럽다 là mềm (sau khi phun nước lên đất khô cứng)."
    },
    {
      id: 7,
      level: "Cấp 2 — Thi công đào đắp",
      audio: "./assets/audio/q07.mp3",
      transcript: "땅을 파다",
      translation: "đào đất",
      answer: "땅을 파다",
      options: ["흙을 깎다", "흙을 쌓다", "땅을 파다", "다지다"],
      correctIndex: 2,
      explanation: "땅을 파다 (터파기) là đào đất, khác với 흙을 깎다 (bạt/gọt đất) và 흙을 쌓다 (đắp đất)."
    },
    {
      id: 8,
      level: "Cấp 2 — Thi công đào đắp",
      audio: "./assets/audio/q08.mp3",
      transcript: "흙을 깎다",
      translation: "bạt / gọt đất",
      answer: "흙을 깎다",
      options: ["흙을 쌓다", "땅을 파다", "메우다", "흙을 깎다"],
      correctIndex: 3,
      explanation: "흙을 깎다 (절토) là bạt / gọt đất, trái nghĩa với 흙을 쌓다 (성토 - đắp đất)."
    },
    {
      id: 9,
      level: "Cấp 3 — Quy trình lấp đất",
      audio: "./assets/audio/q09.mp3",
      transcript: "채우다",
      translation: "lấp đầy (bằng cát, sỏi)",
      answer: "채우다",
      options: ["채우다", "메우다", "다지다", "파다"],
      correctIndex: 0,
      explanation: "채우다 là lấp đầy xung quanh ống bằng cát và sỏi, trước khi lấp đất kín (메우다)."
    },
    {
      id: 10,
      level: "Cấp 3 — Quy trình lấp đất",
      audio: "./assets/audio/q10.mp3",
      transcript: "메우다",
      translation: "lấp kín (hố đất)",
      answer: "메우다",
      options: ["채우다", "메우다", "다지다", "연결하다"],
      correctIndex: 1,
      explanation: "메우다 là lấp kín lại hố đất sau khi đặt ống (되메우기)."
    },
    {
      id: 11,
      level: "Cấp 3 — Quy trình lấp đất",
      audio: "./assets/audio/q11.mp3",
      transcript: "다지다",
      translation: "đầm nén chặt",
      answer: "다지다",
      options: ["채우다", "메우다", "다지다", "긁어내다"],
      correctIndex: 2,
      explanation: "다지다 là đầm nén chặt đất (bằng 핸드 램머)."
    },
    {
      id: 12,
      level: "Cấp 3 — Sự cố đường ống",
      audio: "./assets/audio/q12.mp3",
      transcript: "누수가 발생하다",
      translation: "xảy ra rò rỉ nước",
      answer: "누수가 발생하다",
      options: ["균열이 생기다", "침전물이 쌓이다", "흙이 굳다", "누수가 발생하다"],
      correctIndex: 3,
      explanation: "누수가 발생하다 là xảy ra rò rỉ nước, khác với 균열이 생기다 (xuất hiện vết nứt)."
    }
  ],

  // TAB 2: FLASHCARD TỪ VỰNG ĐƠN LẺ (57 thẻ — 1 thẻ = 1 từ, không phiên âm ngoặc vuông)
  vocab: [
    // Nạo vét (blue - 28 thẻ)
    { id: 1, kr: "흙", vi: "đất", group: "Nạo vét", color: "blue", audio: "./assets/audio/v01.mp3" },
    { id: 2, kr: "토사", vi: "đất cát bồi lắng", group: "Nạo vét", color: "blue", audio: "./assets/audio/v02.mp3" },
    { id: 3, kr: "침전물", vi: "bùn lắng, cặn lắng", group: "Nạo vét", color: "blue", audio: "./assets/audio/v03.mp3" },
    { id: 4, kr: "수로", vi: "đường dẫn nước, kênh mương", group: "Nạo vét", color: "blue", audio: "./assets/audio/v04.mp3" },
    { id: 5, kr: "준설하다", vi: "nạo vét", group: "Nạo vét", color: "blue", audio: "./assets/audio/v05.mp3" },
    { id: 6, kr: "쌓이다", vi: "tích tụ, chất đống", group: "Nạo vét", color: "blue", audio: "./assets/audio/v06.mp3" },
    { id: 7, kr: "퍼내다", vi: "múc ra, vét ra", group: "Nạo vét", color: "blue", audio: "./assets/audio/v07.mp3" },
    { id: 8, kr: "빨아들이다", vi: "hút vào (thuần Hàn)", group: "Nạo vét", color: "blue", audio: "./assets/audio/v08.mp3" },
    { id: 9, kr: "흡입하다", vi: "hút vào (Hán Hàn)", group: "Nạo vét", color: "blue", audio: "./assets/audio/v09.mp3" },
    { id: 10, kr: "물을 뿌리다", vi: "phun nước", group: "Nạo vét", color: "blue", audio: "./assets/audio/v10.mp3" },
    { id: 11, kr: "물을 빼다", vi: "rút nước", group: "Nạo vét", color: "blue", audio: "./assets/audio/v11.mp3" },
    { id: 12, kr: "제거하다", vi: "loại bỏ", group: "Nạo vét", color: "blue", audio: "./assets/audio/v12.mp3" },
    { id: 13, kr: "긁어내다", vi: "cạo sạch", group: "Nạo vét", color: "blue", audio: "./assets/audio/v13.mp3" },
    { id: 14, kr: "토사를 처리하다", vi: "xử lý đất cát bồi lắng", group: "Nạo vét", color: "blue", audio: "./assets/audio/v14.mp3" },
    { id: 15, kr: "하천", vi: "suối, sông nhỏ", group: "Nạo vét", color: "blue", audio: "./assets/audio/v15.mp3" },
    { id: 16, kr: "고압", vi: "áp suất cao", group: "Nạo vét", color: "blue", audio: "./assets/audio/v16.mp3" },
    { id: 17, kr: "호스", vi: "ống mềm / vòi", group: "Nạo vét", color: "blue", audio: "./assets/audio/v17.mp3" },
    { id: 18, kr: "펌프", vi: "máy bơm", group: "Nạo vét", color: "blue", audio: "./assets/audio/v18.mp3" },
    { id: 19, kr: "딱딱하다", vi: "cứng", group: "Nạo vét", color: "blue", audio: "./assets/audio/v19.mp3" },
    { id: 20, kr: "부드럽다", vi: "mềm", group: "Nạo vét", color: "blue", audio: "./assets/audio/v20.mp3" },
    { id: 21, kr: "미루다", vi: "hoãn lại", group: "Nạo vét", color: "blue", audio: "./assets/audio/v21.mp3" },
    { id: 22, kr: "굳다", vi: "đông cứng", group: "Nạo vét", color: "blue", audio: "./assets/audio/v22.mp3" },
    { id: 23, kr: "구역", vi: "khu vực", group: "Nạo vét", color: "blue", audio: "./assets/audio/v23.mp3" },
    { id: 24, kr: "나누다", vi: "chia ra", group: "Nạo vét", color: "blue", audio: "./assets/audio/v24.mp3" },
    { id: 25, kr: "주문량", vi: "số lượng đơn hàng", group: "Nạo vét", color: "blue", audio: "./assets/audio/v25.mp3" },
    { id: 26, kr: "흐르다", vi: "chảy", group: "Nạo vét", color: "blue", audio: "./assets/audio/v26.mp3" },
    { id: 27, kr: "어서", vi: "mau, nhanh lên", group: "Nạo vét", color: "blue", audio: "./assets/audio/v27.mp3" },
    { id: 28, kr: "그동안", vi: "trong thời gian qua", group: "Nạo vét", color: "blue", audio: "./assets/audio/v28.mp3" },

    // Thi công cấp thoát nước (green - 17 thẻ)
    { id: 29, kr: "땅을 파다", vi: "đào đất", group: "Thi công cấp thoát nước", color: "green", audio: "./assets/audio/v29.mp3" },
    { id: 30, kr: "관을 배치하다", vi: "bố trí / đặt đường ống", group: "Thi công cấp thoát nước", color: "green", audio: "./assets/audio/v30.mp3" },
    { id: 31, kr: "관을 연결하다", vi: "nối đường ống", group: "Thi công cấp thoát nước", color: "green", audio: "./assets/audio/v31.mp3" },
    { id: 32, kr: "채우다", vi: "lấp đầy (bằng cát/sỏi)", group: "Thi công cấp thoát nước", color: "green", audio: "./assets/audio/v32.mp3" },
    { id: 33, kr: "메우다", vi: "lấp kín (hố đất)", group: "Thi công cấp thoát nước", color: "green", audio: "./assets/audio/v33.mp3" },
    { id: 34, kr: "다지다", vi: "đầm nén chặt", group: "Thi công cấp thoát nước", color: "green", audio: "./assets/audio/v34.mp3" },
    { id: 35, kr: "흙을 깎다", vi: "bạt / gọt đất", group: "Thi công cấp thoát nước", color: "green", audio: "./assets/audio/v35.mp3" },
    { id: 36, kr: "흙을 쌓다", vi: "đắp đất", group: "Thi công cấp thoát nước", color: "green", audio: "./assets/audio/v36.mp3" },
    { id: 37, kr: "균열이 생기다", vi: "xuất hiện vết nứt", group: "Thi công cấp thoát nước", color: "green", audio: "./assets/audio/v37.mp3" },
    { id: 38, kr: "누수가 발생하다", vi: "xảy ra rò rỉ nước", group: "Thi công cấp thoát nước", color: "green", audio: "./assets/audio/v38.mp3" },
    { id: 39, kr: "주위", vi: "xung quanh", group: "Thi công cấp thoát nước", color: "green", audio: "./assets/audio/v39.mp3" },
    { id: 40, kr: "가까이", vi: "gần", group: "Thi công cấp thoát nước", color: "green", audio: "./assets/audio/v40.mp3" },
    { id: 41, kr: "제자리", vi: "đúng vị trí", group: "Thi công cấp thoát nước", color: "green", audio: "./assets/audio/v41.mp3" },
    { id: 42, kr: "너비", vi: "bề rộng", group: "Thi công cấp thoát nước", color: "green", audio: "./assets/audio/v42.mp3" },
    { id: 43, kr: "되메우기", vi: "lấp đất lại", group: "Thi công cấp thoát nước", color: "green", audio: "./assets/audio/v43.mp3" },
    { id: 44, kr: "진행되다", vi: "được tiến hành", group: "Thi công cấp thoát nước", color: "green", audio: "./assets/audio/v44.mp3" },
    { id: 45, kr: "핸드 램머", vi: "máy đầm cầm tay", group: "Thi công cấp thoát nước", color: "green", audio: "./assets/audio/v45.mp3" },

    // Từ vựng EPS bổ sung (orange - 12 thẻ)
    { id: 46, kr: "상수도관", vi: "ống cấp nước", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v46.mp3" },
    { id: 47, kr: "진흙", vi: "bùn đất", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v47.mp3" },
    { id: 48, kr: "발파 작업", vi: "công việc nổ mìn / phá đá", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v48.mp3" },
    { id: 49, kr: "사회 기반 시설", vi: "cơ sở hạ tầng xã hội", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v49.mp3" },
    { id: 50, kr: "교량", vi: "cầu (đường bộ / đường sắt)", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v50.mp3" },
    { id: 51, kr: "간척하다", vi: "lấn biển, cải tạo đất ven biển", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v51.mp3" },
    { id: 52, kr: "사장교", vi: "cầu dây văng", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v52.mp3" },
    { id: 53, kr: "주탑", vi: "trụ chính (cầu)", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v53.mp3" },
    { id: 54, kr: "육상터널", vi: "hầm trên cạn", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v54.mp3" },
    { id: 55, kr: "해저침매터널", vi: "hầm dìm dưới đáy biển", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v55.mp3" },
    { id: 56, kr: "대수로", vi: "tuyến kênh dẫn nước lớn", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v56.mp3" },
    { id: 57, kr: "작업 절차", vi: "quy trình / trình tự làm việc", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v57.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-아야겠/어야겠-' & '-도록' (15 thẻ — mặt trước ẩn quy tắc)
  grammar: [
    {
      id: 1,
      branch: "ayaget",
      branchLabel: "Ý chí / Suy đoán -아야겠/어야겠-",
      audio: "./assets/audio/g01.mp3",
      prompt: "Thiếu người sắp xếp tồn kho nên tôi phải đi xem thử. (가 보다)",
      answer: "재고 정리할 사람이 부족하니까 제가 가 봐야겠어요.",
      note: "보다 nguyên âm ㅗ -> 봐야겠어요"
    },
    {
      id: 2,
      branch: "ayaget",
      branchLabel: "Ý chí / Suy đoán -아야겠/어야겠-",
      audio: "./assets/audio/g02.mp3",
      prompt: "Xưởng hơi nồng mùi nên chắc phải mở cửa sổ ra. (열다)",
      answer: "작업장에 냄새가 좀 심해서 창문을 열어야겠어요.",
      note: "열다 nguyên âm ㅕ -> 열어야겠어요"
    },
    {
      id: 3,
      branch: "ayaget",
      branchLabel: "Ý chí / Suy đoán -아야겠/어야겠-",
      audio: "./assets/audio/g03.mp3",
      prompt: "Yusuf à, trước khi đổ bê tông chắc phải buộc cốt thép. (결속하다)",
      answer: "유수프 씨, 콘크리트 타설 전에 철근을 결속해야겠어요.",
      note: "하다 -> 해야겠어요"
    },
    {
      id: 4,
      branch: "ayaget",
      branchLabel: "Ý chí / Suy đoán -아야겠/어야겠-",
      audio: "./assets/audio/g04.mp3",
      prompt: "Đáy hồ tích tụ nhiều bùn lắng ghê. Chắc phải dùng máy xúc múc ra. (퍼내다)",
      answer: "호수 바닥에 침전물이 많이 쌓였네요. 굴착기로 침전물을 퍼내야겠어요.",
      note: "퍼내다 nguyên âm ㅐ -> 퍼내야겠어요"
    },
    {
      id: 5,
      branch: "ayaget",
      branchLabel: "Ý chí / Suy đoán -아야겠/어야겠-",
      audio: "./assets/audio/g05.mp3",
      prompt: "Đáy suối cứng quá. Vậy chắc phải phun nước bằng vòi áp suất cao. (뿌리다)",
      answer: "하천 바닥이 너무 딱딱한데요. 그럼 고압 호스로 물을 뿌려야겠어요.",
      note: "뿌리다 -> 뿌려야겠어요"
    },
    {
      id: 6,
      branch: "ayaget",
      branchLabel: "Ý chí / Suy đoán -아야겠/어야겠-",
      audio: "./assets/audio/g06.mp3",
      prompt: "Nghe nói hôm nay trời mưa cả ngày. Vậy chắc phải hoãn đổ bê tông sang ngày mai. (미루다)",
      answer: "오늘 하루 종일 비가 온다고 해요. 그럼 콘크리트 타설을 내일로 미뤄야겠어요.",
      note: "미루다 -> 미뤄야겠어요"
    },
    {
      id: 7,
      branch: "ayaget",
      branchLabel: "Ý chí / Suy đoán -아야겠/어야겠-",
      audio: "./assets/audio/g07.mp3",
      prompt: "Đơn hàng nhiều nên chắc phải khẩn trương làm việc. (서두르다)",
      answer: "주문량이 많으니까 작업을 서둘러야겠어요.",
      note: "서두르다 bất quy tắc 르 -> 서둘러야겠어요"
    },
    {
      id: 8,
      branch: "ayaget",
      branchLabel: "Ý chí / Suy đoán -아야겠/어야겠-",
      audio: "./assets/audio/g08.mp3",
      prompt: "Nước không chảy tốt nên chắc phải nạo vét con suối. (준설하다)",
      answer: "물이 잘 흐르지 않으니까 하천을 준설해야겠어요.",
      note: "하다 -> 해야겠어요"
    },
    {
      id: 9,
      branch: "dorok",
      branchLabel: "Mục đích / Sao cho -도록",
      audio: "./assets/audio/g09.mp3",
      prompt: "Phải nối ống thật kỹ để không xảy ra rò rỉ nước. (생기지 않다)",
      answer: "누수가 생기지 않도록 관을 잘 연결해야 돼요.",
      note: "Phủ định -> -지 않도록"
    },
    {
      id: 10,
      branch: "dorok",
      branchLabel: "Mục đích / Sao cho -도록",
      audio: "./assets/audio/g10.mp3",
      prompt: "Đừng chất hàng cao trên xe nâng để có thể nhìn rõ phía trước. (보이다)",
      answer: "앞이 잘 보이도록 지게차에 물건을 높이 쌓지 마세요.",
      note: "Động từ + -도록"
    },
    {
      id: 11,
      branch: "dorok",
      branchLabel: "Mục đích / Sao cho -도록",
      audio: "./assets/audio/g11.mp3",
      prompt: "Tôi sẽ dọn quanh nơi làm việc để mọi người đi lại an toàn. (다니다)",
      answer: "사람들이 안전하게 다니도록 작업장 주위를 정리하겠습니다.",
      note: "Động từ + -도록"
    },
    {
      id: 12,
      branch: "dorok",
      branchLabel: "Mục đích / Sao cho -도록",
      audio: "./assets/audio/g12.mp3",
      prompt: "Chắc phải nạo vét suối để nước chảy thông thoáng. (흐르다)",
      answer: "물이 잘 흐르도록 하천을 준설해야겠어요.",
      note: "Động từ + -도록"
    },
    {
      id: 13,
      branch: "dorok",
      branchLabel: "Mục đích / Sao cho -도록",
      audio: "./assets/audio/g13.mp3",
      prompt: "Hãy chú ý quản lý nhiệt độ để sợi không bị biến màu. (변색되지 않다)",
      answer: "원사가 변색되지 않도록 온도 관리에 신경 쓰세요.",
      note: "Phủ định -> -지 않도록"
    },
    {
      id: 14,
      branch: "dorok",
      branchLabel: "Mục đích / Sao cho -도록",
      audio: "./assets/audio/g14.mp3",
      prompt: "Tôi sẽ mang vật tư tới trước để có thể bắt đầu làm đúng giờ. (시작할 수 있다)",
      answer: "제시간에 작업을 시작할 수 있도록 자재를 미리 갖다 놓을게요.",
      note: "Động từ + -도록"
    },
    {
      id: 15,
      branch: "dorok",
      branchLabel: "Mục đích / Sao cho -도록",
      audio: "./assets/audio/g15.mp3",
      prompt: "Phải đóng gói kỹ bằng vật liệu chống sốc để sản phẩm không bị hư hại. (손상되지 않다)",
      answer: "제품이 손상되지 않도록 완충재로 꼼꼼하게 포장해야 돼요.",
      note: "Phủ định -> -지 않도록"
    }
  ],

  // TAB 4: BẪY CHIA ĐUÔI '-아야겠 / -어야겠 / -해야겠-' (14 câu — 3 nút chọn lớn)
  particles: [
    {
      id: 1,
      sentence: "여기 땅을 좀 더 ( ? )겠어요.",
      hintVi: "파다",
      options: ["-아야겠", "-어야겠", "-해야겠"],
      answer: "-아야겠",
      explanation: "파다 nguyên âm ㅏ -> 파야겠어요."
    },
    {
      id: 2,
      sentence: "내일 새벽 출근이라 일찍 ( ? )겠네요.",
      hintVi: "자다",
      options: ["-아야겠", "-어야겠", "-해야겠"],
      answer: "-아야겠",
      explanation: "자다 nguyên âm ㅏ -> 자야겠네요."
    },
    {
      id: 3,
      sentence: "물이 새는 곳을 빨리 ( ? )겠어요.",
      hintVi: "막다",
      options: ["-아야겠", "-어야겠", "-해야겠"],
      answer: "-아야겠",
      explanation: "막다 nguyên âm ㅏ -> 막아야겠어요."
    },
    {
      id: 4,
      sentence: "시멘트와 모래를 잘 ( ? )겠어요.",
      hintVi: "섞다",
      options: ["-아야겠", "-어야겠", "-해야겠"],
      answer: "-어야겠",
      explanation: "섞다 nguyên âm ㅓ -> 섞어야겠어요."
    },
    {
      id: 5,
      sentence: "냄새가 심해서 창문을 ( ? )겠어요.",
      hintVi: "열다",
      options: ["-아야겠", "-어야겠", "-해야겠"],
      answer: "-어야겠",
      explanation: "열다 nguyên âm ㅕ -> 열어야겠어요."
    },
    {
      id: 6,
      sentence: "작업하기 힘들어서 물부터 ( ? )겠어요.",
      hintVi: "빼다",
      options: ["-아야겠", "-어야겠", "-해야겠"],
      answer: "-어야겠",
      explanation: "빼다 nguyên âm ㅐ -> 빼야겠어요."
    },
    {
      id: 7,
      sentence: "바닥이 딱딱해서 물을 ( ? )겠어요.",
      hintVi: "뿌리다",
      options: ["-아야겠", "-어야겠", "-해야겠"],
      answer: "-어야겠",
      explanation: "뿌리다 -> 뿌려야겠어요."
    },
    {
      id: 8,
      sentence: "주문량이 많아서 작업을 ( ? )겠어요.",
      hintVi: "서두르다",
      options: ["-아야겠", "-어야겠", "-해야겠"],
      answer: "-어야겠",
      explanation: "서두르다 bất quy tắc 르 -> 서둘러야겠어요."
    },
    {
      id: 9,
      sentence: "비가 와서 타설을 내일로 ( ? )겠어요.",
      hintVi: "미루다",
      options: ["-아야겠", "-어야겠", "-해야겠"],
      answer: "-어야겠",
      explanation: "미루다 -> 미뤄야겠어요."
    },
    {
      id: 10,
      sentence: "쌓여 있는 토사를 ( ? )겠어요.",
      hintVi: "처리하다",
      options: ["-아야겠", "-어야겠", "-해야겠"],
      answer: "-해야겠",
      explanation: "처리하다 -> 처리해야겠어요."
    },
    {
      id: 11,
      sentence: "수풀을 먼저 ( ? )겠어요.",
      hintVi: "제거하다",
      options: ["-아야겠", "-어야겠", "-해야겠"],
      answer: "-해야겠",
      explanation: "제거하다 -> 제거해야겠어요."
    },
    {
      id: 12,
      sentence: "타설 전에 철근을 ( ? )겠어요.",
      hintVi: "결속하다",
      options: ["-아야겠", "-어야겠", "-해야겠"],
      answer: "-해야겠",
      explanation: "결속하다 -> 결속해야겠어요."
    },
    {
      id: 13,
      sentence: "물이 안 흘러서 하천을 ( ? )겠어요.",
      hintVi: "준설하다",
      options: ["-아야겠", "-어야겠", "-해야겠"],
      answer: "-해야겠",
      explanation: "준설하다 -> 준설해야겠어요."
    },
    {
      id: 14,
      sentence: "제품이 손상되지 않게 완충재로 ( ? )겠어요.",
      hintVi: "포장하다",
      options: ["-아야겠", "-어야겠", "-해야겠"],
      answer: "-해야겠",
      explanation: "포장하다 -> 포장해야겠어요."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      type: "문장을 읽고 맞는 그림 고르기 (Trang 154)",
      prompt: "다음 내용을 보고 맞는 그림을 고르십시오.",
      passage: "굴착기입니다.",
      optionSvgTypes: ["forklift", "wheel_loader", "excavator", "dump_truck"],
      options: ["지게차", "로더", "굴착기", "덤프트럭"],
      correctIndex: 2,
      explanation: "굴착기 là máy xúc / máy đào đất (hình ③). Hình ① là 지게차 (xe nâng), ② là 로더 (máy xúc lật), ④ là 덤프트럭 (xe ben)."
    },
    {
      id: 2,
      type: "맞는 문장 고르기 (Trang 154)",
      prompt: "다음 중 밑줄 친 말의 쓰임이 맞는 문장을 고르십시오.",
      options: [
        "쌓여 있는 토사를 껐어요.",
        "고압 호스로 물을 뿌렸어요.",
        "원사 창고의 온도를 준비했어요.",
        "비가 와서 덮개로 자재를 뚫었어요."
      ],
      correctIndex: 1,
      explanation: "고압 호스로 물을 뿌렸어요 (phun nước bằng vòi áp suất cao) dùng từ đúng ngữ cảnh. Các câu còn lại kết hợp động từ không tự nhiên."
    },
    {
      id: 3,
      type: "빈칸에 들어갈 말 고르기 (Trang 154)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "상수도관에 ( ____ )이/가 발생했다고 합니다. 상수도관에 균열이 생겨서 물이 새는 것 같습니다.",
      options: ["소음", "먼지", "누수", "연기"],
      correctIndex: 2,
      explanation: "Do xuất hiện vết nứt nên nước bị chảy ra (물이 새는 것 같다) -> xảy ra rò rỉ nước (누수가 발생하다)."
    },
    {
      id: 4,
      type: "설명하는 작업 고르기 (Trang 154)",
      prompt: "다음 설명에 해당하는 작업을 고르십시오.",
      passage: "물속에 쌓인 모래나 진흙을 파내서 수로를 깨끗하고 깊게 만드는 작업입니다.",
      options: ["준설 작업", "도색 작업", "선반 작업", "발파 작업"],
      correctIndex: 0,
      explanation: "Múc cát hoặc bùn tích tụ dưới nước để làm kênh mương sạch và sâu là công việc nạo vét (준설 작업)."
    },
    {
      id: 5,
      type: "글을 읽고 내용과 같은 것 고르기 (Trang 154)",
      prompt: "다음 글의 내용과 같은 것을 고르십시오.",
      passage: "한국은 우수한 기술력을 바탕으로 국내외의 다양한 대규모 토목 공사를 수행해 오고 있습니다. 대표적인 예로 인천 앞바다에 있던 몇 개의 섬을 간척하여 건설한 '인천국제공항'을 들 수 있습니다. 그리고 한국에서 가장 거대한 사장교인 왕복 6차로의 '인천대교'와 총 길이 8.2km의 세계에서 가장 긴 해상 다리 중 하나인 '거가대교'가 있습니다. '사막의 녹색혁명'이라 불리는 리비아의 대수로 공사도 한국의 기술력을 잘 보여 주는 예입니다.",
      vocab: [
        { kr: "우수하다", vi: "xuất sắc, ưu tú" },
        { kr: "기술력", vi: "năng lực kỹ thuật" },
        { kr: "바탕으로", vi: "dựa trên, trên nền tảng" },
        { kr: "대규모 토목 공사", vi: "công trình dân dụng quy mô lớn" },
        { kr: "수행하다", vi: "thực hiện, thi công" },
        { kr: "간척하다", vi: "lấn biển, cải tạo đất ven biển" },
        { kr: "사장교", vi: "cầu dây văng" },
        { kr: "왕복 6차로", vi: "6 làn xe hai chiều" },
        { kr: "해상 다리", vi: "cầu trên biển" },
        { kr: "대수로", vi: "tuyến kênh dẫn nước lớn" }
      ],
      translation: "Dựa trên năng lực kỹ thuật xuất sắc, Hàn Quốc đã và đang thực hiện nhiều công trình dân dụng quy mô lớn trong và ngoài nước. Ví dụ tiêu biểu có thể kể đến 'Sân bay quốc tế Incheon' được xây dựng bằng cách lấn biển nối một số hòn đảo ngoài khơi Incheon. Ngoài ra còn có 'Cầu Incheon' 6 làn xe hai chiều — cây cầu dây văng đồ sộ nhất Hàn Quốc, và 'Cầu Geoga' tổng chiều dài 8,2 km — một trong những cây cầu trên biển dài nhất thế giới. Công trình đại kênh dẫn nước ở Libya được mệnh danh là 'Cuộc cách mạng xanh trên sa mạc' cũng là ví dụ cho thấy rõ năng lực kỹ thuật của Hàn Quốc.",
      options: [
        "거가대교는 왕복 6차로의 사장교입니다.",
        "인천국제공항은 사막 위에 세워졌습니다.",
        "인천대교는 세계에서 가장 긴 해상 다리입니다.",
        "리비아의 대수로 건설은 한국의 기술로 이루어졌습니다."
      ],
      correctIndex: 3,
      explanation: "Đoạn văn nêu rõ công trình đại kênh dẫn nước ở Libya (리비아의 대수로 공사) là ví dụ tiêu biểu cho năng lực kỹ thuật của Hàn Quốc."
    },
    {
      id: 6,
      type: "문법 확인 — '-아야겠/어야겠-' (Câu mở rộng)",
      prompt: "다음 중 문법적으로 맞는 문장을 고르십시오.",
      options: [
        "주문량이 많으니까 작업을 서두르아야겠어요.",
        "주문량이 많으니까 작업을 서둘러야겠어요.",
        "오늘 비가 와서 타설을 내일로 미루아야겠어요.",
        "하천 바닥에 물을 뿌리어야겠어요."
      ],
      correctIndex: 1,
      explanation: "서두르다 bất quy tắc 르 -> 서둘러야겠어요 (đúng). Các câu sai phải sửa thành 미뤄야겠어요, 뿌려야겠어요."
    },
    {
      id: 7,
      type: "빈칸 채우기 — '-도록' (Câu mở rộng)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "누수가 발생하지 ( ____ ) 관을 잘 연결해야 돼요.",
      options: ["기 전에", "대신에", "않도록", "거나"],
      correctIndex: 2,
      explanation: "Phải nối ống kỹ để không xảy ra rò rỉ nước -> -지 않도록 (누수가 발생하지 않도록)."
    },
    {
      id: 8,
      type: "어휘 확인 — Dụng cụ thi công (Câu mở rộng)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "수로가 좁아서 ( ____ )(으)로 땅을 다져야 합니다.",
      options: ["결속 핸들", "핸드 램머", "퍼티헤라", "고압 호스"],
      correctIndex: 1,
      explanation: "Thiết bị dùng để đầm nén chặt đất (땅을 다지다) trong rãnh/kênh hẹp là máy đầm cầm tay (핸드 램머)."
    }
  ]
};
