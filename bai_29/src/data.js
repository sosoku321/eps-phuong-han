const LESSON_DATA = {
  meta: {
    lessonNumber: 29,
    titleKr: "한국의 예절",
    titleVi: "Phép tắc / Lễ nghi của Hàn Quốc",
    pdfPath: "./assets/pdf/Dap_an_Bai_29_EPS.pdf",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai29"
  },

  // TAB 1: LUYỆN NGHE PHÉP TẮC NƠI CÔNG CỘNG & ỨNG XỬ (12 câu — phân bổ đều đáp án đúng 0/1/2/3)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Khu vực hút thuốc",
      audio: "./assets/audio/q01.mp3",
      transcript: "흡연 구역",
      translation: "khu vực được hút thuốc",
      answer: "흡연 구역",
      options: ["흡연 구역", "금연 구역", "주차 금지 구역", "도서관"],
      correctIndex: 0,
      explanation: "흡연 구역 là khu vực được phép hút thuốc, trái nghĩa với 금연 구역 (khu vực cấm hút thuốc)."
    },
    {
      id: 2,
      level: "Cấp 1 — Khu vực cấm hút thuốc",
      audio: "./assets/audio/q02.mp3",
      transcript: "금연 구역",
      translation: "khu vực cấm hút thuốc",
      answer: "금연 구역",
      options: ["흡연 구역", "금연 구역", "박물관", "공공시설"],
      correctIndex: 1,
      explanation: "금연 구역 là khu vực cấm hút thuốc."
    },
    {
      id: 3,
      level: "Cấp 1 — Trật tự nơi công cộng",
      audio: "./assets/audio/q03.mp3",
      transcript: "떠들다",
      translation: "làm ồn, nói chuyện lớn tiếng",
      answer: "떠들다",
      options: ["뛰어다니다", "새치기하다", "떠들다", "침을 뱉다"],
      correctIndex: 2,
      explanation: "떠들다 là làm ồn, nói chuyện lớn tiếng; khác với 뛰어다니다 (chạy nhảy lung tung)."
    },
    {
      id: 4,
      level: "Cấp 1 — Trật tự nơi công cộng",
      audio: "./assets/audio/q04.mp3",
      transcript: "뛰어다니다",
      translation: "chạy nhảy lung tung",
      answer: "뛰어다니다",
      options: ["떠들다", "담배를 피우다", "반말을 하다", "뛰어다니다"],
      correctIndex: 3,
      explanation: "뛰어다니다 là chạy nhảy lung tung ở nơi công cộng."
    },
    {
      id: 5,
      level: "Cấp 2 — Phép tắc giao thông",
      audio: "./assets/audio/q05.mp3",
      transcript: "무단 횡단을 하다",
      translation: "sang đường không đúng nơi quy định",
      answer: "무단 횡단을 하다",
      options: ["무단 횡단을 하다", "신호를 위반하다", "새치기하다", "주차하다"],
      correctIndex: 0,
      explanation: "무단 횡단을 하다 là sang đường không đúng nơi quy định (không đi qua vạch kẻ đường 횡단보도)."
    },
    {
      id: 6,
      level: "Cấp 2 — Phép tắc giao thông",
      audio: "./assets/audio/q06.mp3",
      transcript: "신호를 위반하다",
      translation: "vi phạm tín hiệu đèn giao thông",
      answer: "신호를 위반하다",
      options: ["무단 횡단을 하다", "신호를 위반하다", "침을 뱉다", "담배꽁초를 버리다"],
      correctIndex: 1,
      explanation: "신호를 위반하다 là vi phạm tín hiệu đèn giao thông."
    },
    {
      id: 7,
      level: "Cấp 2 — Quy định bảo tàng & thư viện",
      audio: "./assets/audio/q07.mp3",
      transcript: "음식물을 반입하다",
      translation: "mang đồ ăn thức uống vào trong",
      answer: "음식물을 반입하다",
      options: ["전시품을 만지다", "담배를 피우다", "음식물을 반입하다", "코를 풀다"],
      correctIndex: 2,
      explanation: "음식물을 반입하다 là mang đồ ăn thức uống vào trong (như thư viện, bảo tàng)."
    },
    {
      id: 8,
      level: "Cấp 2 — Quy định bảo tàng & thư viện",
      audio: "./assets/audio/q08.mp3",
      transcript: "전시품을 만지다",
      translation: "sờ vào hiện vật trưng bày",
      answer: "전시품을 만지다",
      options: ["음식물을 반입하다", "사진을 찍다", "차례를 지키다", "전시품을 만지다"],
      correctIndex: 3,
      explanation: "전시품을 만지다 là sờ tay vào hiện vật trưng bày."
    },
    {
      id: 9,
      level: "Cấp 3 — Ứng xử với người lớn",
      audio: "./assets/audio/q09.mp3",
      transcript: "반말을 하다",
      translation: "nói trống không (không kính ngữ)",
      answer: "반말을 하다",
      options: ["반말을 하다", "이름을 부르다", "손을 흔들다", "인사하다"],
      correctIndex: 0,
      explanation: "반말을 하다 là nói trống không, không dùng kính ngữ."
    },
    {
      id: 10,
      level: "Cấp 3 — Ứng xử với người lớn",
      audio: "./assets/audio/q10.mp3",
      transcript: "이름을 부르다",
      translation: "gọi thẳng tên (người lớn)",
      answer: "이름을 부르다",
      options: ["반말을 하다", "이름을 부르다", "다리를 꼬고 앉다", "한 손으로 주다"],
      correctIndex: 1,
      explanation: "이름을 부르다 là gọi thẳng tên (không nên làm với người lớn tuổi)."
    },
    {
      id: 11,
      level: "Cấp 3 — Phép tắc bàn ăn",
      audio: "./assets/audio/q11.mp3",
      transcript: "코를 풀다",
      translation: "xì mũi",
      answer: "코를 풀다",
      options: ["소리를 내다", "수저를 같이 들다", "코를 풀다", "밥그릇을 들고 먹다"],
      correctIndex: 2,
      explanation: "코를 풀다 là xì mũi (hành động thất lễ trên bàn ăn ở Hàn Quốc)."
    },
    {
      id: 12,
      level: "Cấp 3 — Phép tắc bàn ăn",
      audio: "./assets/audio/q12.mp3",
      transcript: "소리를 내다",
      translation: "phát ra tiếng động lớn",
      answer: "소리를 내다",
      options: ["코를 풀다", "떠들다", "피해를 주다", "소리를 내다"],
      correctIndex: 3,
      explanation: "소리를 내다 là phát ra tiếng động lớn (khi nhai hoặc ăn uống)."
    }
  ],

  // TAB 2: FLASHCARD PHÉP TẮC CÔNG CỘNG, HÀNH ĐỘNG THẤT LỄ & TỪ KÈM, TỪ VỰNG EPS (45 thẻ đơn lẻ — không phiên âm)
  vocab: [
    // Nhóm 1: Phép tắc nơi công cộng (Xanh dương - 18 thẻ)
    { id: "v01", vi: "làm ồn, nói chuyện lớn tiếng", kr: "떠들다", group: "Phép tắc nơi công cộng", color: "blue", audio: "./assets/audio/v01.mp3" },
    { id: "v02", vi: "chạy nhảy lung tung", kr: "뛰어다니다", group: "Phép tắc nơi công cộng", color: "blue", audio: "./assets/audio/v02.mp3" },
    { id: "v03", vi: "chen lấn, chen hàng", kr: "새치기하다", group: "Phép tắc nơi công cộng", color: "blue", audio: "./assets/audio/v03.mp3" },
    { id: "v04", vi: "khạc nhổ", kr: "침을 뱉다", group: "Phép tắc nơi công cộng", color: "blue", audio: "./assets/audio/v04.mp3" },
    { id: "v05", vi: "hút thuốc lá", kr: "담배를 피우다", group: "Phép tắc nơi công cộng", color: "blue", audio: "./assets/audio/v05.mp3" },
    { id: "v06", vi: "vứt tàn thuốc lá", kr: "담배꽁초를 버리다", group: "Phép tắc nơi công cộng", color: "blue", audio: "./assets/audio/v06.mp3" },
    { id: "v07", vi: "sang đường không đúng chỗ", kr: "무단 횡단을 하다", group: "Phép tắc nơi công cộng", color: "blue", audio: "./assets/audio/v07.mp3" },
    { id: "v08", vi: "vi phạm tín hiệu giao thông", kr: "신호를 위반하다", group: "Phép tắc nơi công cộng", color: "blue", audio: "./assets/audio/v08.mp3" },
    { id: "v09", vi: "đỗ xe ở nơi cấm đỗ", kr: "주차 금지 구역에 주차하다", group: "Phép tắc nơi công cộng", color: "blue", audio: "./assets/audio/v09.mp3" },
    { id: "v10", vi: "mang đồ ăn thức uống vào", kr: "음식물을 반입하다", group: "Phép tắc nơi công cộng", color: "blue", audio: "./assets/audio/v10.mp3" },
    { id: "v11", vi: "sờ vào hiện vật trưng bày", kr: "전시품을 만지다", group: "Phép tắc nơi công cộng", color: "blue", audio: "./assets/audio/v11.mp3" },
    { id: "v12", vi: "thư viện", kr: "도서관", group: "Phép tắc nơi công cộng", color: "blue", audio: "./assets/audio/v12.mp3" },
    { id: "v13", vi: "bảo tàng", kr: "박물관", group: "Phép tắc nơi công cộng", color: "blue", audio: "./assets/audio/v13.mp3" },
    { id: "v14", vi: "một lát, chốc lát", kr: "잠깐", group: "Phép tắc nơi công cộng", color: "blue", audio: "./assets/audio/v14.mp3" },
    { id: "v15", vi: "trước", kr: "먼저", group: "Phép tắc nơi công cộng", color: "blue", audio: "./assets/audio/v15.mp3" },
    { id: "v16", vi: "con đường", kr: "길", group: "Phép tắc nơi công cộng", color: "blue", audio: "./assets/audio/v16.mp3" },
    { id: "v17", vi: "khu vực được hút thuốc", kr: "흡연 구역", group: "Phép tắc nơi công cộng", color: "blue", audio: "./assets/audio/v17.mp3" },
    { id: "v18", vi: "khu vực cấm hút thuốc", kr: "금연 구역", group: "Phép tắc nơi công cộng", color: "blue", audio: "./assets/audio/v18.mp3" },

    // Nhóm 2: Hành động thất lễ & Từ kèm (Xanh lá - 15 thẻ)
    { id: "v19", vi: "vẫy tay (với người lớn)", kr: "손을 흔들다", group: "Hành động thất lễ & Từ kèm", color: "green", audio: "./assets/audio/v19.mp3" },
    { id: "v20", vi: "nói trống không (không kính ngữ)", kr: "반말을 하다", group: "Hành động thất lễ & Từ kèm", color: "green", audio: "./assets/audio/v20.mp3" },
    { id: "v21", vi: "ngồi vắt chéo chân", kr: "다리를 꼬고 앉다", group: "Hành động thất lễ & Từ kèm", color: "green", audio: "./assets/audio/v21.mp3" },
    { id: "v22", vi: "gọi thẳng tên (người lớn)", kr: "이름을 부르다", group: "Hành động thất lễ & Từ kèm", color: "green", audio: "./assets/audio/v22.mp3" },
    { id: "v23", vi: "đưa đồ bằng một tay", kr: "한 손으로 물건을 주다", group: "Hành động thất lễ & Từ kèm", color: "green", audio: "./assets/audio/v23.mp3" },
    { id: "v24", vi: "phát ra tiếng động (khi ăn)", kr: "소리를 내다", group: "Hành động thất lễ & Từ kèm", color: "green", audio: "./assets/audio/v24.mp3" },
    { id: "v25", vi: "bưng bát cơm lên ăn", kr: "밥그릇을 들고 먹다", group: "Hành động thất lễ & Từ kèm", color: "green", audio: "./assets/audio/v25.mp3" },
    { id: "v26", vi: "xì mũi (trong bàn ăn)", kr: "코를 풀다", group: "Hành động thất lễ & Từ kèm", color: "green", audio: "./assets/audio/v26.mp3" },
    { id: "v27", vi: "cầm chung cả muỗng và đũa", kr: "수저를 같이 들다", group: "Hành động thất lễ & Từ kèm", color: "green", audio: "./assets/audio/v27.mp3" },
    { id: "v28", vi: "ăn trước người lớn", kr: "어른보다 먼저 식사하다", group: "Hành động thất lễ & Từ kèm", color: "green", audio: "./assets/audio/v28.mp3" },
    { id: "v29", vi: "chào hỏi", kr: "인사하다", group: "Hành động thất lễ & Từ kèm", color: "green", audio: "./assets/audio/v29.mp3" },
    { id: "v30", vi: "lại, nữa", kr: "또", group: "Hành động thất lễ & Từ kèm", color: "green", audio: "./assets/audio/v30.mp3" },
    { id: "v31", vi: "lỗi lầm, sai sót", kr: "실수", group: "Hành động thất lễ & Từ kèm", color: "green", audio: "./assets/audio/v31.mp3" },
    { id: "v32", vi: "tuân thủ, giữ (quy tắc)", kr: "지키다", group: "Hành động thất lễ & Từ kèm", color: "green", audio: "./assets/audio/v32.mp3" },
    { id: "v33", vi: "chỗ ngồi, vị trí", kr: "자리", group: "Hành động thất lễ & Từ kèm", color: "green", audio: "./assets/audio/v33.mp3" },

    // Nhóm 3: Từ vựng EPS bổ sung (Vàng cam - 12 thẻ)
    { id: "v34", vi: "gây phiền hà, ảnh hưởng xấu", kr: "피해를 주다", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v34.mp3" },
    { id: "v35", vi: "giao thông công cộng", kr: "대중교통", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v35.mp3" },
    { id: "v36", vi: "đối tượng ưu tiên giao thông", kr: "교통 약자", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v36.mp3" },
    { id: "v37", vi: "ngồi dạng chân", kr: "다리를 벌리고 앉다", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v37.mp3" },
    { id: "v38", vi: "nhà ở chung (chung cư, nhà trọ)", kr: "공동 주택", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v38.mp3" },
    { id: "v39", vi: "hàng xóm", kr: "이웃", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v39.mp3" },
    { id: "v40", vi: "cơ sở / công trình công cộng", kr: "공공시설", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v40.mp3" },
    { id: "v41", vi: "giữ trật tự, xếp hàng đúng lượt", kr: "차례를 지키다", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v41.mp3" },
    { id: "v42", vi: "phụ nữ mang thai", kr: "임산부", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v42.mp3" },
    { id: "v43", vi: "tiền phạt hành chính", kr: "과태료", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v43.mp3" },
    { id: "v44", vi: "vạch kẻ đường cho người đi bộ", kr: "횡단보도", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v44.mp3" },
    { id: "v45", vi: "thùng rác", kr: "쓰레기통", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v45.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-(으)ㄹ 수 있다/없다' & '-(으)면 안 되다' (15 thẻ — mặt trước KHÔNG ghi chú thích quy tắc)
  grammar: [
    {
      id: "g01",
      branch: "su",
      branchLabel: "Khả năng -(으)ㄹ 수 있다/없다",
      prompt: "Không thể chụp ảnh trong bảo tàng. (찍다)",
      answer: "박물관에서 사진을 찍을 수 없어요.",
      note: "찍다 có 받침 ㄱ → + 을 수 없어요.",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: "g02",
      branch: "su",
      branchLabel: "Khả năng -(으)ㄹ 수 있다/없다",
      prompt: "Có thể nấu ăn trong ký túc xá. (만들다)",
      answer: "기숙사에서 음식을 만들 수 있어요.",
      note: "만들다 có 받침 ㄹ → giữ nguyên ㄹ + 수 있어요.",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: "g03",
      branch: "su",
      branchLabel: "Khả năng -(으)ㄹ 수 있다/없다",
      prompt: "Cổ họng sưng nên tôi không nói chuyện được. (말을 하다)",
      answer: "목이 부어서 말을 할 수 없어요.",
      note: "하다 không có 받침 → + ㄹ 수 없어요.",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: "g04",
      branch: "su",
      branchLabel: "Khả năng -(으)ㄹ 수 있다/없다",
      prompt: "Không được mang đồ ăn thức uống vào thư viện. (반입하다)",
      answer: "도서관에 음식물을 반입할 수 없습니다.",
      note: "반입하다 không có 받침 → + ㄹ 수 없습니다.",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: "g05",
      branch: "su",
      branchLabel: "Khả năng -(으)ㄹ 수 있다/없다",
      prompt: "Không được hút thuốc ở khu vực cấm hút thuốc. (피우다)",
      answer: "금연 구역에서 담배를 피울 수 없습니다.",
      note: "피우다 không có 받침 → + ㄹ 수 없습니다.",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: "g06",
      branch: "su",
      branchLabel: "Khả năng -(으)ㄹ 수 있다/없다",
      prompt: "Hôm nay tôi uống rượu nên không thể lái xe. (운전하다)",
      answer: "오늘 술을 마셔서 운전할 수 없어요.",
      note: "하다 không có 받침 → + ㄹ 수 없어요.",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: "g07",
      branch: "su",
      branchLabel: "Khả năng -(으)ㄹ 수 있다/없다",
      prompt: "Bạn có thể hút thuốc ở khu vực hút thuốc. (피우다)",
      answer: "흡연 구역에서 담배를 피울 수 있어요.",
      note: "피우다 không có 받침 → + ㄹ 수 있어요.",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: "g08",
      branch: "myeon",
      branchLabel: "Cấm đoán -(으)면 안 되다",
      prompt: "Không được chụp ảnh ở đây. (찍다)",
      answer: "여기에서 사진을 찍으면 안 돼요.",
      note: "찍다 có 받침 ㄱ → + 으면 안 돼요.",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: "g09",
      branch: "myeon",
      branchLabel: "Cấm đoán -(으)면 안 되다",
      prompt: "Không được mang giày vào trong nhà. (들어가다)",
      answer: "집 안에 신발을 신고 들어가면 안 돼요.",
      note: "가다 không có 받침 → + 면 안 돼요.",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: "g10",
      branch: "myeon",
      branchLabel: "Cấm đoán -(으)면 안 되다",
      prompt: "Không được sử dụng điện thoại trong giờ làm việc. (사용하다)",
      answer: "작업 시간에 휴대폰을 사용하면 안 됩니다.",
      note: "하다 không có 받침 → + 면 안 됩니다.",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: "g11",
      branch: "myeon",
      branchLabel: "Cấm đoán -(으)면 안 되다",
      prompt: "Không được ngồi vắt chéo chân trước mặt người lớn. (앉다)",
      answer: "어른 앞에서 다리를 꼬고 앉으면 안 돼요.",
      note: "앉다 có 받침 ㄵ → + 으면 안 돼요.",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: "g12",
      branch: "myeon",
      branchLabel: "Cấm đoán -(으)면 안 되다",
      prompt: "Ở Hàn Quốc khi ăn không được bưng bát cơm lên. (먹다)",
      answer: "한국에서는 식사할 때 밥그릇을 들고 먹으면 안 돼요.",
      note: "먹다 có 받침 ㄱ → + 으면 안 돼요.",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: "g13",
      branch: "myeon",
      branchLabel: "Cấm đoán -(으)면 안 되다",
      prompt: "Không được nói trống không với người lớn. (반말을 하다)",
      answer: "어른들께 반말을 하면 안 돼요.",
      note: "하다 không có 받침 → + 면 안 돼요.",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: "g14",
      branch: "myeon",
      branchLabel: "Cấm đoán -(으)면 안 되다",
      prompt: "Khi ăn không được xì mũi. (코를 풀다)",
      answer: "식사할 때 코를 풀면 안 돼요.",
      note: "풀다 có 받침 ㄹ → giữ nguyên ㄹ + 면 안 돼요.",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: "g15",
      branch: "myeon",
      branchLabel: "Cấm đoán -(으)면 안 되다",
      prompt: "Tôi cần gọi điện, tôi mượn điện thoại của Madhu một chút được không? (쓰다)",
      answer: "전화를 해야 하는데 마두 씨 휴대폰을 좀 쓰면 안 돼요?",
      note: "Dùng -(으)면 안 돼요? để xin phép lịch sự.",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: BẪY CHIA ĐUÔI KHẢ NĂNG '-(으)ㄹ 수 있다/없다' (14 câu — 2 nút chọn lớn: -을 수 vs -ㄹ 수)
  particles: [
    {
      id: 1,
      sentence: "박물관에서 사진을 찍( ? ) 없어요.",
      hintVi: "찍다",
      options: ["-을 수", "-ㄹ 수"],
      answer: "-을 수",
      explanation: "찍다 có 받침 ㄱ → 찍을 수."
    },
    {
      id: 2,
      sentence: "기숙사에서 음식을 만들( ? ) 있어요.",
      hintVi: "만들다",
      options: ["-을 수", "-ㄹ 수"],
      answer: "-ㄹ 수",
      explanation: "만들다 có 받침 ㄹ → giữ nguyên ㄹ → 만들 수."
    },
    {
      id: 3,
      sentence: "금연 구역에서 담배를 피우( ? ) 없어요.",
      hintVi: "피우다",
      options: ["-을 수", "-ㄹ 수"],
      answer: "-ㄹ 수",
      explanation: "피우다 không có 받침 → 피울 수."
    },
    {
      id: 4,
      sentence: "도서관에 음식물을 반입하( ? ) 없어요.",
      hintVi: "반입하다",
      options: ["-을 수", "-ㄹ 수"],
      answer: "-ㄹ 수",
      explanation: "반입하다 không có 받침 → 반입할 수."
    },
    {
      id: 5,
      sentence: "시끄러워서 책을 읽( ? ) 없어요.",
      hintVi: "읽다",
      options: ["-을 수", "-ㄹ 수"],
      answer: "-을 수",
      explanation: "읽다 có 받침 ㄺ → 읽을 수."
    },
    {
      id: 6,
      sentence: "매운 음식을 먹( ? ) 있어요.",
      hintVi: "먹다",
      options: ["-을 수", "-ㄹ 수"],
      answer: "-을 수",
      explanation: "먹다 có 받침 ㄱ → 먹을 수."
    },
    {
      id: 7,
      sentence: "술을 마셔서 운전하( ? ) 없어요.",
      hintVi: "운전하다",
      options: ["-을 수", "-ㄹ 수"],
      answer: "-ㄹ 수",
      explanation: "운전하다 không có 받침 → 운전할 수."
    },
    {
      id: 8,
      sentence: "박물관에서 음료수를 마시( ? ) 없어요.",
      hintVi: "마시다",
      options: ["-을 수", "-ㄹ 수"],
      answer: "-ㄹ 수",
      explanation: "마시다 không có 받침 → 마실 수."
    },
    {
      id: 9,
      sentence: "이 자리에 앉( ? ) 없어요.",
      hintVi: "앉다",
      options: ["-을 수", "-ㄹ 수"],
      answer: "-을 수",
      explanation: "앉다 có 받침 ㄵ → 앉을 수."
    },
    {
      id: 10,
      sentence: "자전거를 타( ? ) 있어요.",
      hintVi: "타다",
      options: ["-을 수", "-ㄹ 수"],
      answer: "-ㄹ 수",
      explanation: "타다 không có 받침 → 탈 수."
    },
    {
      id: 11,
      sentence: "창문을 닫( ? ) 있어요.",
      hintVi: "닫다",
      options: ["-을 수", "-ㄹ 수"],
      answer: "-을 수",
      explanation: "닫다 có 받침 ㄷ thường → 닫을 수."
    },
    {
      id: 12,
      sentence: "전시품을 만지( ? ) 없어요.",
      hintVi: "만지다",
      options: ["-을 수", "-ㄹ 수"],
      answer: "-ㄹ 수",
      explanation: "만지다 không có 받침 → 만질 수."
    },
    {
      id: 13,
      sentence: "택시를 잡( ? ) 없어요.",
      hintVi: "잡다",
      options: ["-을 수", "-ㄹ 수"],
      answer: "-을 수",
      explanation: "잡다 có 받침 ㅂ → 잡을 수."
    },
    {
      id: 14,
      sentence: "목이 부어서 말을 하( ? ) 없어요.",
      hintVi: "말을 하다",
      options: ["-을 수", "-ㄹ 수"],
      answer: "-ㄹ 수",
      explanation: "하다 không có 받침 → 할 수."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT — phân bổ đều đáp án đúng 0/1/2/3; câu 1 chữ thường)
  reading: [
    {
      id: 1,
      prompt: "다음 중 문법에 맞는 문장을 고르십시오.",
      passage: "",
      options: [
        "① 버스를 타서 회사에 출근해요.",
        "② 술을 마셔서 운전할 줄 몰라요.",
        "③ 한국어를 배우려고 센터에 가세요.",
        "④ 박물관에 음식물을 반입할 수 없어요."
      ],
      correctIndex: 3,
      explanation: "④ đúng — diễn tả quy định cấm/không được mang đồ ăn thức uống vào bảo tàng."
    },
    {
      id: 2,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "동료와 쉬는 시간에 담배를 피웠습니다. 담배를 피운 후에 담배꽁초를 쓰레기통에 ( &nbsp;&nbsp;&nbsp;&nbsp; ).",
      vocab: [
        { kr: "담배꽁초", vi: "tàn thuốc lá" },
        { kr: "쓰레기통", vi: "thùng rác" },
        { kr: "버리다", vi: "vứt bỏ" }
      ],
      options: [
        "① 버렸습니다",
        "② 내렸습니다",
        "③ 걸렸습니다",
        "④ 빌렸습니다"
      ],
      correctIndex: 0,
      explanation: "① 버렸습니다 đúng — vứt tàn thuốc vào thùng rác."
    },
    {
      id: 3,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "지난 주말에 친구와 도서관에 갔습니다. 그런데 학생 두 명이 큰소리로 ( &nbsp;&nbsp;&nbsp;&nbsp; ) 책을 읽을 수 없었습니다.",
      vocab: [
        { kr: "도서관", vi: "thư viện" },
        { kr: "큰소리", vi: "tiếng lớn" },
        { kr: "떠들다", vi: "làm ồn, nói chuyện lớn tiếng" }
      ],
      options: [
        "① 들어서",
        "② 풀어서",
        "③ 떠들어서",
        "④ 흔들어서"
      ],
      correctIndex: 2,
      explanation: "③ 떠들어서 đúng — vì làm ồn nên không thể đọc sách."
    },
    {
      id: 4,
      prompt: "빈칸에 들어갈 알맞은 표현을 골라 문장을 완성하십시오.",
      passage: "동료는 한국어를 잘 못합니다. 그래서 어른들께 ( &nbsp;&nbsp;&nbsp;&nbsp; ) 실수를 자주 합니다. 저는 동료에게 어른들께 사용하는 말을 가르치고 있습니다.",
      vocab: [
        { kr: "어른", vi: "người lớn" },
        { kr: "반말을 하다", vi: "nói trống không (không kính ngữ)" },
        { kr: "실수", vi: "lỗi lầm, sai sót" }
      ],
      options: [
        "① 절을 하는",
        "② 반말을 하는",
        "③ 손을 흔드는",
        "④ 인사를 하는"
      ],
      correctIndex: 1,
      explanation: "② 반말을 하는 đúng — nói trống không với người lớn."
    },
    {
      id: 5,
      prompt: "다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "한국에서 대중교통을 이용할 때는 큰 소리로 이야기하거나 시끄럽게 전화 통화를 해서는 안 됩니다. 아파트나 원룸에 사는 경우에는 늦은 밤이나 이른 아침에 청소기나 세탁기를 사용해서는 안 됩니다. 공공시설을 이용할 때는 항상 차례를 지켜 줄을 서야 합니다.",
      vocab: [
        { kr: "대중교통", vi: "giao thông công cộng" },
        { kr: "시끄럽게", vi: "ồn ào" },
        { kr: "청소기", vi: "máy hút bụi" },
        { kr: "세탁기", vi: "máy giặt" },
        { kr: "공공시설", vi: "cơ sở / công trình công cộng" },
        { kr: "차례를 지키다", vi: "giữ trật tự, xếp hàng đúng lượt" }
      ],
      translation: "Ở Hàn Quốc, khi sử dụng giao thông công cộng không được nói chuyện lớn tiếng hay gọi điện thoại ồn ào. Trường hợp sống ở căn hộ chung cư hoặc phòng trọ một phòng thì không được dùng máy hút bụi hay máy giặt vào đêm khuya hoặc sáng sớm. Khi sử dụng các cơ sở công cộng thì luôn phải giữ trật tự và xếp hàng đúng lượt.",
      options: [
        "① 대중교통을 이용할 때 이야기를 하면 안 됩니다.",
        "② 버스나 지하철에서 시끄럽게 전화 통화를 해도 됩니다.",
        "③ 공동주택에 사는 경우 새벽에 세탁기를 사용해도 됩니다.",
        "④ 공동주택에서는 밤 시간을 피해서 청소기를 사용해야 됩니다."
      ],
      correctIndex: 3,
      explanation: "④ đúng vì đoạn văn nêu không được dùng máy hút bụi/máy giặt vào đêm khuya hoặc sáng sớm ở chung cư/phòng trọ."
    },
    {
      id: 6,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "한국에서는 식사할 때 어른보다 먼저 ( &nbsp;&nbsp;&nbsp;&nbsp; ) 안 됩니다.",
      vocab: [
        { kr: "식사하다", vi: "dùng bữa, ăn cơm" },
        { kr: "어른보다 먼저", vi: "trước người lớn" }
      ],
      options: [
        "① 식사하면",
        "② 식사하러",
        "③ 식사할 줄",
        "④ 식사하고"
      ],
      correctIndex: 0,
      explanation: "① 식사하면 đúng — không được ăn trước người lớn."
    },
    {
      id: 7,
      prompt: "다음 중 문법에 맞는 문장을 고르십시오.",
      passage: "",
      options: [
        "① 기숙사에서 음식을 만들을 수 있어요.",
        "② 기숙사에서 음식을 만들 수 있어요.",
        "③ 어른 앞에서 다리를 꼬고 앉면 안 돼요.",
        "④ 박물관에서 사진을 찍ㄹ 수 없어요."
      ],
      correctIndex: 1,
      explanation: "② đúng vì 만들다 có 받침 ㄹ nên giữ nguyên ㄹ + 수 있어요. ① sai (만들 수), ③ sai (앉으면), ④ sai (찍을 수)."
    },
    {
      id: 8,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "차가 안 온다고 횡단보도가 아닌 곳으로 건너는 것은 위험합니다. ( &nbsp;&nbsp;&nbsp;&nbsp; )을/를 하면 안 됩니다.",
      vocab: [
        { kr: "횡단보도", vi: "vạch kẻ đường cho người đi bộ" },
        { kr: "건너다", vi: "băng qua, sang đường" },
        { kr: "위험하다", vi: "nguy hiểm" }
      ],
      options: [
        "① 새치기",
        "② 흡연",
        "③ 무단 횡단",
        "④ 주차"
      ],
      correctIndex: 2,
      explanation: "③ 무단 횡단 đúng — sang đường không đúng nơi quy định (sang đường trái phép)."
    }
  ]
};
