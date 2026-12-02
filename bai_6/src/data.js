const LESSON_DATA = {
  meta: {
    lessonNumber: 6,
    titleKr: "하루 일과",
    titleVi: "Sinh hoạt hàng ngày",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai6",
    pdfPath: "./assets/pdf/Dap_an_Bai_6_EPS.pdf"
  },

  // TAB 1: LUYỆN NGHE ĐỒNG HỒ KIM CHUẨN CBT (12 câu — Nghe audio chọn 1 trong 4 đồng hồ SVG)
  clock: [
    {
      id: 1,
      level: "Cấp độ 1: Nghe cụm giờ",
      timeText: "1:00",
      audio: "./assets/audio/q01.mp3",
      transcript: "한 시 정각입니다.",
      translation: "Là đúng 1 giờ.",
      answer: "1:00 (한 시 정각)",
      clocks: [
        { hour: 12, minute: 0 },
        { hour: 1, minute: 0 },
        { hour: 2, minute: 0 },
        { hour: 11, minute: 0 }
      ],
      correctIndex: 1,
      explanation: "한 시 là 1 giờ (Thuần Hàn), 정각 là đúng giờ → Đồng hồ ② chỉ 1:00."
    },
    {
      id: 2,
      level: "Cấp độ 1: Nghe cụm giờ",
      timeText: "3:20",
      audio: "./assets/audio/q02.mp3",
      transcript: "세 시 이십 분입니다.",
      translation: "Là 3 giờ 20 phút.",
      answer: "3:20 (세 시 이십 분)",
      clocks: [
        { hour: 3, minute: 20 },
        { hour: 3, minute: 4 },
        { hour: 4, minute: 15 },
        { hour: 3, minute: 25 }
      ],
      correctIndex: 0,
      explanation: "세 시 là 3 giờ, 이십 분 là 20 phút (kim phút chỉ số 4) → Đồng hồ ①. Coi chừng bẫy nhìn nhầm 3:04 hoặc 4:15."
    },
    {
      id: 3,
      level: "Cấp độ 1: Nghe cụm giờ",
      timeText: "5:30",
      audio: "./assets/audio/q03.mp3",
      transcript: "다섯 시 반입니다.",
      translation: "Là 5 giờ rưỡi.",
      answer: "5:30 (다섯 시 반)",
      clocks: [
        { hour: 5, minute: 0 },
        { hour: 5, minute: 15 },
        { hour: 5, minute: 30 },
        { hour: 6, minute: 30 }
      ],
      correctIndex: 2,
      explanation: "다섯 시 là 5 giờ, 반 là 30 phút (rưỡi) → Đồng hồ ③ chỉ 5:30."
    },
    {
      id: 4,
      level: "Cấp độ 1: Nghe cụm giờ",
      timeText: "4:45",
      audio: "./assets/audio/q04.mp3",
      transcript: "네 시 사십오 분입니다.",
      translation: "Là 4 giờ 45 phút.",
      answer: "4:45 (네 시 사십오 분)",
      clocks: [
        { hour: 3, minute: 45 },
        { hour: 4, minute: 40 },
        { hour: 5, minute: 45 },
        { hour: 4, minute: 45 }
      ],
      correctIndex: 3,
      explanation: "네 시 là 4 giờ (kim giờ gần số 5), 사십오 분 là 45 phút (kim phút chỉ số 9) → Đồng hồ ④."
    },
    {
      id: 5,
      level: "Cấp độ 1: Nghe cụm giờ",
      timeText: "6:10",
      audio: "./assets/audio/q05.mp3",
      transcript: "여섯 시 십 분입니다.",
      translation: "Là 6 giờ 10 phút.",
      answer: "6:10 (여섯 시 십 분)",
      clocks: [
        { hour: 7, minute: 10 },
        { hour: 6, minute: 10 },
        { hour: 6, minute: 20 },
        { hour: 6, minute: 2 }
      ],
      correctIndex: 1,
      explanation: "여섯 시 là 6 giờ, 십 분 là 10 phút (kim phút chỉ số 2) → Đồng hồ ②."
    },
    {
      id: 6,
      level: "Cấp độ 1: Nghe cụm giờ",
      timeText: "11:55",
      audio: "./assets/audio/q06.mp3",
      transcript: "열한 시 오십오 분입니다.",
      translation: "Là 11 giờ 55 phút.",
      answer: "11:55 (열한 시 오십오 분)",
      clocks: [
        { hour: 11, minute: 55 },
        { hour: 12, minute: 55 },
        { hour: 1, minute: 55 },
        { hour: 11, minute: 45 }
      ],
      correctIndex: 0,
      explanation: "열한 시 là 11 giờ (cẩn thận nhầm với 열두 시 12 giờ), 오십오 분 là 55 phút → Đồng hồ ①."
    },
    {
      id: 7,
      level: "Cấp độ 2: Hội thoại CBT",
      timeText: "2:15",
      audio: "./assets/audio/q07.mp3",
      transcript: "가: 지금 몇 시입니까? / 나: 두 시 십오 분입니다.",
      translation: "Bây giờ là mấy giờ? — Là 2 giờ 15 phút.",
      answer: "2:15 (두 시 십오 분)",
      clocks: [
        { hour: 2, minute: 30 },
        { hour: 3, minute: 15 },
        { hour: 2, minute: 15 },
        { hour: 2, minute: 3 }
      ],
      correctIndex: 2,
      explanation: "두 시 (2 giờ) + 십오 분 (15 phút, kim phút chỉ số 3) → Đồng hồ ③."
    },
    {
      id: 8,
      level: "Cấp độ 2: Hội thoại CBT",
      timeText: "8:00",
      audio: "./assets/audio/q08.mp3",
      transcript: "가: 몇 시에 출근합니까? / 나: 아침 여덟 시에 출근합니다.",
      translation: "Mấy giờ bạn đi làm? — Tôi đi làm lúc 8 giờ sáng.",
      answer: "8:00 (여덟 시)",
      clocks: [
        { hour: 7, minute: 0 },
        { hour: 9, minute: 0 },
        { hour: 6, minute: 0 },
        { hour: 8, minute: 0 }
      ],
      correctIndex: 3,
      explanation: "여덟 시 [여덜씨] là 8 giờ → Đồng hồ ④."
    },
    {
      id: 9,
      level: "Cấp độ 2: Hội thoại CBT",
      timeText: "12:30",
      audio: "./assets/audio/q09.mp3",
      transcript: "가: 몇 시에 점심을 먹었습니까? / 나: 열두 시 반에 먹었습니다.",
      translation: "Bạn đã ăn trưa lúc mấy giờ? — Tôi đã ăn lúc 12 giờ rưỡi.",
      answer: "12:30 (열두 시 반)",
      clocks: [
        { hour: 11, minute: 30 },
        { hour: 12, minute: 30 },
        { hour: 12, minute: 0 },
        { hour: 1, minute: 30 }
      ],
      correctIndex: 1,
      explanation: "열두 시 반 là 12 giờ 30 phút (kim giờ nằm giữa 12 và 1, kim phút chỉ số 6) → Đồng hồ ②."
    },
    {
      id: 10,
      level: "Cấp độ 2: Hội thoại CBT",
      timeText: "7:25",
      audio: "./assets/audio/q10.mp3",
      transcript: "가: 몇 시에 운동합니까? / 나: 일곱 시 이십오 분에 운동합니다.",
      translation: "Bạn tập thể dục lúc mấy giờ? — Tôi tập lúc 7 giờ 25 phút.",
      answer: "7:25 (일곱 시 이십오 분)",
      clocks: [
        { hour: 7, minute: 25 },
        { hour: 7, minute: 15 },
        { hour: 6, minute: 25 },
        { hour: 5, minute: 35 }
      ],
      correctIndex: 0,
      explanation: "일곱 시 là 7 giờ, 이십오 분 là 25 phút (kim phút chỉ số 5) → Đồng hồ ①."
    },
    {
      id: 11,
      level: "Cấp độ 2: Hội thoại CBT",
      timeText: "9:40",
      audio: "./assets/audio/q11.mp3",
      transcript: "가: 보통 몇 시에 집에 갑니까? / 나: 아홉 시 사십 분에 갑니다.",
      translation: "Thường mấy giờ bạn về nhà? — Tôi về lúc 9 giờ 40 phút.",
      answer: "9:40 (아홉 시 사십 분)",
      clocks: [
        { hour: 9, minute: 30 },
        { hour: 10, minute: 40 },
        { hour: 9, minute: 40 },
        { hour: 8, minute: 40 }
      ],
      correctIndex: 2,
      explanation: "아홉 시 là 9 giờ, 사십 분 là 40 phút (kim phút chỉ số 8) → Đồng hồ ③."
    },
    {
      id: 12,
      level: "Cấp độ 2: Hội thoại CBT",
      timeText: "10:00",
      audio: "./assets/audio/q12.mp3",
      transcript: "가: 오늘 몇 시까지 야근했습니까? / 나: 밤 열 시까지 했습니다.",
      translation: "Hôm nay bạn tăng ca đến mấy giờ? — Tôi làm đến 10 giờ đêm.",
      answer: "10:00 (열 시)",
      clocks: [
        { hour: 11, minute: 0 },
        { hour: 9, minute: 0 },
        { hour: 12, minute: 0 },
        { hour: 10, minute: 0 }
      ],
      correctIndex: 3,
      explanation: "열 시 là 10 giờ → Đồng hồ ④."
    }
  ],

  // TAB 2: TỪ VỰNG SINH HOẠT & THI EPS (20 thẻ + câu ví dụ + đáp án nhiễu luyện tập)
  vocab: [
    { id: "v01", group: "core", groupColor: "blue", groupLabel: "Từ vựng Giáo trình", meaning: "thức dậy", korean: "일어나다", phonetic: "[이러나다]", exampleKr: "아침 6시에 일어납니다.", exampleVi: "Tôi thức dậy lúc 6 giờ sáng.", distractors: ["일하다", "출근하다", "산책하다"], audio: "./assets/audio/v01.mp3" },
    { id: "v02", group: "core", groupColor: "blue", groupLabel: "Từ vựng Giáo trình", meaning: "rửa (mặt, tay chân)", korean: "씻다", phonetic: "[씯따]", exampleKr: "일어난 후에 얼굴을 씻습니다.", exampleVi: "Sau khi dậy tôi rửa mặt.", distractors: ["이를 닦다", "샤워하다", "청소하다"], audio: "./assets/audio/v02.mp3" },
    { id: "v03", group: "core", groupColor: "blue", groupLabel: "Từ vựng Giáo trình", meaning: "đánh răng", korean: "이를 닦다", phonetic: "[이를 닥따]", exampleKr: "식사 후에 이를 닦습니다.", exampleVi: "Sau bữa ăn tôi đánh răng.", distractors: ["씻다", "샤워하다", "설거지하다"], audio: "./assets/audio/v03.mp3" },
    { id: "v04", group: "core", groupColor: "blue", groupLabel: "Từ vựng Giáo trình", meaning: "dùng bữa, ăn cơm", korean: "식사하다", phonetic: "[식싸하다]", exampleKr: "12시에 구내식당에서 식사합니다.", exampleVi: "12 giờ tôi ăn cơm ở nhà ăn công ty.", distractors: ["회식하다", "구내식당", "장을 보다"], audio: "./assets/audio/v04.mp3" },
    { id: "v05", group: "core", groupColor: "blue", groupLabel: "Từ vựng Giáo trình", meaning: "đi làm", korean: "출근하다", phonetic: "[출근하다]", exampleKr: "아침 8시에 공장에 출근합니다.", exampleVi: "Tôi đi làm ở nhà máy lúc 8 giờ sáng.", distractors: ["퇴근하다", "야근하다", "지각하다"], audio: "./assets/audio/v05.mp3" },
    { id: "v06", group: "core", groupColor: "blue", groupLabel: "Từ vựng Giáo trình", meaning: "tan làm", korean: "퇴근하다", phonetic: "[퇴근하다]", exampleKr: "저녁 6시에 집으로 퇴근합니다.", exampleVi: "Tôi tan làm về nhà lúc 6 giờ tối.", distractors: ["출근하다", "야근하다", "지각하다"], audio: "./assets/audio/v06.mp3" },
    { id: "v07", group: "core", groupColor: "blue", groupLabel: "Từ vựng Giáo trình", meaning: "dọn dẹp, quét dọn", korean: "청소하다", phonetic: "[청소하다]", exampleKr: "주말에 기숙사를 청소합니다.", exampleVi: "Cuối tuần tôi dọn dẹp ký túc xá.", distractors: ["설거지하다", "빨래하다", "장을 보다"], audio: "./assets/audio/v07.mp3" },
    { id: "v08", group: "core", groupColor: "blue", groupLabel: "Từ vựng Giáo trình", meaning: "đi chợ (mua thực phẩm)", korean: "장을 보다", phonetic: "[장을 보다]", exampleKr: "퇴근 후에 마트에서 장을 봅니다.", exampleVi: "Sau khi tan làm tôi đi chợ ở siêu thị.", distractors: ["산책하다", "청소하다", "식사하다"], audio: "./assets/audio/v08.mp3" },
    { id: "v09", group: "core", groupColor: "blue", groupLabel: "Từ vựng Giáo trình", meaning: "đi dạo", korean: "산책하다", phonetic: "[산채카다]", exampleKr: "저녁에 공원에서 산책합니다.", exampleVi: "Buổi tối tôi đi dạo ở công viên.", distractors: ["장을 보다", "게임하다", "출근하다"], audio: "./assets/audio/v09.mp3" },
    { id: "v10", group: "core", groupColor: "blue", groupLabel: "Từ vựng Giáo trình", meaning: "tắm vòi sen", korean: "샤워하다", phonetic: "[샤워하다]", exampleKr: "운동한 후에 샤워합니다.", exampleVi: "Sau khi tập thể dục tôi tắm vòi sen.", distractors: ["씻다", "이를 닦다", "일어나다"], audio: "./assets/audio/v10.mp3" },
    { id: "v11", group: "core", groupColor: "blue", groupLabel: "Từ vựng Giáo trình", meaning: "gặp bạn bè", korean: "친구를 만나다", phonetic: "[친구를 만나다]", exampleKr: "카페에서 친구를 만납니다.", exampleVi: "Tôi gặp bạn bè ở quán cà phê.", distractors: ["회식하다", "게임하다", "산책하다"], audio: "./assets/audio/v11.mp3" },
    { id: "v12", group: "core", groupColor: "blue", groupLabel: "Từ vựng Giáo trình", meaning: "chơi game", korean: "게임하다", phonetic: "[게임하다]", exampleKr: "휴일에 방에서 게임합니다.", exampleVi: "Ngày nghỉ tôi chơi game trong phòng.", distractors: ["산책하다", "친구를 만나다", "식사하다"], audio: "./assets/audio/v12.mp3" },
    { id: "v13", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "đúng giờ (VD: 9시 정각)", korean: "정각", phonetic: "[정각]", exampleKr: "9시 정각에 일을 시작합니다.", exampleVi: "Bắt đầu làm việc lúc 9 giờ đúng.", distractors: ["지각하다", "휴게 시간", "점심시간"], audio: "./assets/audio/v13.mp3" },
    { id: "v14", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "giờ nghỉ giải lao", korean: "휴게 시간", phonetic: "[휴게 시간]", exampleKr: "휴게 시간에 휴게실에서 쉽니다.", exampleVi: "Giờ giải lao tôi nghỉ ở phòng nghỉ.", distractors: ["점심시간", "정각", "구내식당"], audio: "./assets/audio/v14.mp3" },
    { id: "v15", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "giờ nghỉ trưa", korean: "점심시간", phonetic: "[점심씨간]", exampleKr: "점심시간은 12시부터 1시까지입니다.", exampleVi: "Giờ nghỉ trưa là từ 12 giờ đến 1 giờ.", distractors: ["휴게 시간", "구내식당", "식사하다"], audio: "./assets/audio/v15.mp3" },
    { id: "v16", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "tăng ca đêm", korean: "야근하다", phonetic: "[야근하다]", exampleKr: "일이 많아서 밤 10시까지 야근합니다.", exampleVi: "Vì nhiều việc nên tôi tăng ca đến 10 giờ đêm.", distractors: ["지각하다", "출근하다", "퇴근하다"], audio: "./assets/audio/v16.mp3" },
    { id: "v17", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "đi làm muộn", korean: "지각하다", phonetic: "[지가카다]", exampleKr: "늦게 일어나서 회사에 지각했습니다.", exampleVi: "Vì dậy muộn nên tôi đã đi làm muộn.", distractors: ["야근하다", "출근하다", "퇴근하다"], audio: "./assets/audio/v17.mp3" },
    { id: "v18", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "nhà ăn công ty", korean: "구내식당", phonetic: "[구내식땅]", exampleKr: "점심은 보통 구내식당에서 먹습니다.", exampleVi: "Bữa trưa thường ăn ở nhà ăn công ty.", distractors: ["점심시간", "휴게 시간", "회식하다"], audio: "./assets/audio/v18.mp3" },
    { id: "v19", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "liên hoan công ty", korean: "회식하다", phonetic: "[회시카다]", exampleKr: "퇴근 후에 동료들과 회식합니다.", exampleVi: "Sau khi tan làm tôi đi liên hoan với đồng nghiệp.", distractors: ["식사하다", "친구를 만나다", "구내식당"], audio: "./assets/audio/v19.mp3" },
    { id: "v20", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "rửa bát, rửa chén", korean: "설거지하다", phonetic: "[설거지하다]", exampleKr: "저녁을 먹은 후에 설거지합니다.", exampleVi: "Sau khi ăn tối tôi rửa bát.", distractors: ["빨래하다", "청소하다", "씻다"], audio: "./assets/audio/v20.mp3" },
    { id: "v21", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "giặt quần áo", korean: "빨래하다", phonetic: "[빨래하다]", exampleKr: "일요일에 기숙사에서 빨래합니다.", exampleVi: "Chủ nhật tôi giặt quần áo ở ký túc xá.", distractors: ["설거지하다", "청소하다", "샤워하다"], audio: "./assets/audio/v21.mp3" },
    { id: "v22", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "việc đi làm và tan làm", korean: "출퇴근", phonetic: "[출퇴근]", exampleKr: "출퇴근 시간에는 교통이 복잡합니다.", exampleVi: "Vào giờ đi làm và tan làm giao thông rất đông đúc.", distractors: ["출근하다", "퇴근하다", "대중교통"], audio: "./assets/audio/v22.mp3" },
    { id: "v23", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "rửa mặt", korean: "세수하다", phonetic: "[세수하다]", exampleKr: "아침에 일어나서 세수합니다.", exampleVi: "Buổi sáng thức dậy tôi rửa mặt.", distractors: ["씻다", "이를 닦다", "샤워하다"], audio: "./assets/audio/v23.mp3" },
    { id: "v24", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "phương tiện giao thông công cộng", korean: "대중교통", phonetic: "[대중교통]", exampleKr: "출근할 때 주로 대중교통을 이용합니다.", exampleVi: "Khi đi làm tôi chủ yếu sử dụng phương tiện giao thông công cộng.", distractors: ["출퇴근", "구내식당", "휴게실"], audio: "./assets/audio/v24.mp3" },
    { id: "v25", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "phòng nghỉ", korean: "휴게실", phonetic: "[휴게실]", exampleKr: "휴게 시간에 휴게실에서 쉽니다.", exampleVi: "Giờ giải lao tôi nghỉ ở phòng nghỉ.", distractors: ["휴게 시간", "구내식당", "점심시간"], audio: "./assets/audio/v25.mp3" }
  ],

  // TAB 3: FLASHCARD CHIA ĐUÔI TRANG TRỌNG '-(스)ㅂ니다 / -(스)ㅂ니까?' (15 thẻ)
  grammar: [
    { id: "g01", branch: 1, branchColor: "blue", branchLabel: "Nhóm 1: Có 받침 → -습니다 / -습니까?", base: "먹다", meaning: "ăn", statement: "먹습니다", question: "먹습니까?", note: "Có 받침 ㄱ → +습니다 / +습니까?", audio: "./assets/audio/g01.mp3" },
    { id: "g02", branch: 1, branchColor: "blue", branchLabel: "Nhóm 1: Có 받침 → -습니다 / -습니까?", base: "읽다", meaning: "đọc", statement: "읽습니다", question: "읽습니까?", note: "Có 받침 ㄺ → đọc là [익씀니다 / 익씀니까]", audio: "./assets/audio/g02.mp3" },
    { id: "g03", branch: 1, branchColor: "blue", branchLabel: "Nhóm 1: Có 받침 → -습니다 / -습니까?", base: "씻다", meaning: "rửa", statement: "씻습니다", question: "씻습니까?", note: "Có 받침 ㅅ → đọc là [씯씀니다 / 씯씀니까]", audio: "./assets/audio/g03.mp3" },

    { id: "g04", branch: 2, branchColor: "green", branchLabel: "Nhóm 2: Không 받침 → -ㅂ니다 / -ㅂ니까?", base: "가다", meaning: "đi", statement: "갑니다", question: "갑니까?", note: "Không 받침 → gắn trực tiếp -ㅂ니다 / -ㅂ니까?", audio: "./assets/audio/g04.mp3" },
    { id: "g05", branch: 2, branchColor: "green", branchLabel: "Nhóm 2: Không 받침 → -ㅂ니다 / -ㅂ니까?", base: "보다", meaning: "xem", statement: "봅니다", question: "봅니까?", note: "Không 받침 → 봅니다 / 봅니까?", audio: "./assets/audio/g05.mp3" },
    { id: "g06", branch: 2, branchColor: "green", branchLabel: "Nhóm 2: Không 받침 → -ㅂ니다 / -ㅂ니까?", base: "오다", meaning: "đến", statement: "옵니다", question: "옵니까?", note: "Không 받침 → 옵니다 / 옵니까?", audio: "./assets/audio/g06.mp3" },
    { id: "g07", branch: 2, branchColor: "green", branchLabel: "Nhóm 2: Không 받침 → -ㅂ니다 / -ㅂ니까?", base: "자다", meaning: "ngủ", statement: "잡니다", question: "잡니까?", note: "Không 받침 → 잡니다 / 잡니까?", audio: "./assets/audio/g07.mp3" },
    { id: "g08", branch: 2, branchColor: "green", branchLabel: "Nhóm 2: Không 받침 → -ㅂ니다 / -ㅂ니까?", base: "마시다", meaning: "uống", statement: "마십니다", question: "마십니까?", note: "Không 받침 → 마십니다 / 마십니까?", audio: "./assets/audio/g08.mp3" },
    { id: "g09", branch: 2, branchColor: "green", branchLabel: "Nhóm 2: Không 받침 → -ㅂ니다 / -ㅂ니까?", base: "출근하다", meaning: "đi làm", statement: "출근합니다", question: "출근합니까?", note: "Đuôi 하다 không có 받침 → 출근합니다 / 출근합니까?", audio: "./assets/audio/g09.mp3" },
    { id: "g12", branch: 2, branchColor: "green", branchLabel: "Nhóm 2: Không 받침 → -ㅂ니다 / -ㅂ니까?", base: "일하다", meaning: "làm việc", statement: "일합니다", question: "일합니까?", note: "Lưu ý: gốc 하 không có 받침 ㄹ → 일합니다 / 일합니까?", audio: "./assets/audio/g12.mp3" },

    { id: "g10", branch: 3, branchColor: "orange", branchLabel: "Nhóm 3: Bẫy bỏ ㄹ & Quá khứ trang trọng", base: "살다", meaning: "sống", statement: "삽니다", question: "삽니까?", note: "Bẫy bỏ ㄹ: 살 → 사 + -ㅂ니다 → 삽니다 / 삽니까?", audio: "./assets/audio/g10.mp3" },
    { id: "g11", branch: 3, branchColor: "orange", branchLabel: "Nhóm 3: Bẫy bỏ ㄹ & Quá khứ trang trọng", base: "만들다", meaning: "làm, chế tạo", statement: "만듭니다", question: "만듭니까?", note: "Bẫy bỏ ㄹ: 만들 → 만드 + -ㅂ니다 → 만듭니다 / 만듭니까?", audio: "./assets/audio/g11.mp3" },
    { id: "g13", branch: 3, branchColor: "orange", branchLabel: "Nhóm 3: Bẫy bỏ ㄹ & Quá khứ trang trọng", base: "먹었다", meaning: "đã ăn (quá khứ)", statement: "먹었습니다", question: "먹었습니까?", note: "Quá khứ 었 có 받침 ㅆ → +습니다 / +습니까?", audio: "./assets/audio/g13.mp3" },
    { id: "g14", branch: 3, branchColor: "orange", branchLabel: "Nhóm 3: Bẫy bỏ ㄹ & Quá khứ trang trọng", base: "갔다", meaning: "đã đi (quá khứ)", statement: "갔습니다", question: "갔습니까?", note: "Quá khứ 았 có 받침 ㅆ → +습니다 / +습니까?", audio: "./assets/audio/g14.mp3" },
    { id: "g15", branch: 3, branchColor: "orange", branchLabel: "Nhóm 3: Bẫy bỏ ㄹ & Quá khứ trang trọng", base: "야근했다", meaning: "đã tăng ca (quá khứ)", statement: "야근했습니다", question: "야근했습니까?", note: "Quá khứ 했 có 받침 ㅆ → +습니다 / +습니까?", audio: "./assets/audio/g15.mp3" }
  ],

  // TAB 4: BẪY TIỂU TỪ ĐỊA ĐIỂM '에' vs '에서' (14 câu)
  particles: [
    { id: 1, sentence: "회사 ( ? ) 갑니다.", answer: "에", explanation: "가다 là động từ di chuyển chỉ đích đến (đến công ty) → dùng 에." },
    { id: 2, sentence: "회사 ( ? ) 일합니다.", answer: "에서", explanation: "일하다 là hành động làm việc diễn ra tại công ty → dùng 에서." },
    { id: 3, sentence: "휴게실 ( ? ) 있습니다.", answer: "에", explanation: "있다 chỉ sự tồn tại tĩnh tại một địa điểm (ở phòng nghỉ) → dùng 에." },
    { id: 4, sentence: "휴게실 ( ? ) 쉽니다.", answer: "에서", explanation: "쉬다 là hành động nghỉ ngơi diễn ra tại phòng nghỉ → dùng 에서." },
    { id: 5, sentence: "구내식당 ( ? ) 점심을 먹습니다.", answer: "에서", explanation: "Ăn trưa là hành động diễn ra tại nhà ăn công ty → dùng 에서." },
    { id: 6, sentence: "기숙사 ( ? ) 삽니다.", answer: "에", explanation: "살다 (cư trú, sinh sống tại đâu) thường dùng với 에." },
    { id: 7, sentence: "어제 마트 ( ? ) 장을 봤습니다.", answer: "에서", explanation: "Đi chợ/mua sắm là hành động diễn ra tại siêu thị → dùng 에서." },
    { id: 8, sentence: "아침 8시에 공장 ( ? ) 출근합니다.", answer: "에", explanation: "출근하다 mang hướng di chuyển đến nhà máy → dùng 에." },
    { id: 9, sentence: "공원 ( ? ) 산책합니다.", answer: "에서", explanation: "Đi dạo là hành động diễn ra trong công viên → dùng 에서." },
    { id: 10, sentence: "반장님은 사무실 ( ? ) 없습니다.", answer: "에", explanation: "없다 chỉ sự không có mặt tại văn phòng → dùng 에." },
    { id: 11, sentence: "카페 ( ? ) 친구를 만났습니다.", answer: "에서", explanation: "Gặp bạn là hành động diễn ra tại quán cà phê → dùng 에서." },
    { id: 12, sentence: "6시에 집 ( ? ) 퇴근합니다.", answer: "에", explanation: "Về đến nhà (chỉ đích đến) → dùng 에." },
    { id: 13, sentence: "편의점 ( ? ) 주스를 삽니다.", answer: "에서", explanation: "Mua nước là hành động diễn ra tại cửa hàng tiện lợi → dùng 에서." },
    { id: 14, sentence: "방 ( ? ) 텔레비전을 봅니다.", answer: "에서", explanation: "Xem TV là hành động diễn ra trong phòng → dùng 에서." }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu)
  reading: [
    {
      id: 1,
      prompt: "1. 다음 내용과 관계있는 그림을 고르십시오.",
      box: "게임을 하고 있습니다.",
      passage: "",
      options: [
        "① 😴 Tranh đang ngủ",
        "② 🖥️ Tranh đang chơi máy tính (game)",
        "③ 📖 Tranh đang đọc sách",
        "④ 🍚 Tranh đang ăn cơm"
      ],
      correctIndex: 1,
      explanation: "\"게임을 하고 있습니다.\" nghĩa là \"Đang chơi game\" → Chọn tranh ② (người đang chơi game trên máy tính)."
    },
    {
      id: 2,
      prompt: "2. 다음 내용과 관계있는 그림을 고르십시오.",
      box: "밥을 먹고 있습니다.",
      passage: "",
      options: [
        "① 🍚 Tranh đang ăn cơm",
        "② 🪥 Tranh đang đánh răng",
        "③ 🧼 Tranh đang rửa mặt",
        "④ 🚶 Tranh đang đi dạo"
      ],
      correctIndex: 0,
      explanation: "\"밥을 먹고 있습니다.\" nghĩa là \"Đang ăn cơm\" → Chọn tranh ①."
    },
    {
      id: 3,
      prompt: "3. 다음 중 밑줄 친 부분이 맞는 문장을 고르십시오.",
      box: "",
      passage: "",
      options: [
        "① 휴게실에서 쉬습니다.",
        "② 기숙사에서 청소하습니다.",
        "③ 시장에서 과일을 사습니다.",
        "④ 식당에서 점심을 먹습니다."
      ],
      correctIndex: 3,
      explanation: "먹다 có 받침 nên chia thành 먹습니다 (Đúng). Các câu sai: ① 쉬다 → 쉽니다, ② 청소하다 → 청소합니다, ③ 사다 → 삽니다."
    },
    {
      id: 4,
      prompt: "4. 다음 중 밑줄 친 부분이 맞는 문장을 고르십시오.",
      box: "",
      passage: "",
      options: [
        "① 주말에 장에 봤습니다.",
        "② 어제 친구가 만났습니다.",
        "③ 일곱 시에 퇴근했습니다.",
        "④ 아침에 빵를 먹었습니다."
      ],
      correctIndex: 2,
      explanation: "\"일곱 시에 퇴근했습니다.\" dùng đúng tiểu từ thời gian 에. Các câu sai: ① 장을, ② 친구를, ④ 빵을."
    },
    {
      id: 5,
      prompt: "5. 다음 글을 읽고 내용과 같은 것을 고르십시오.",
      box: "",
      passage: "한국의 직장인들은 출근할 때 주로 대중교통이나 개인 승용차를 이용합니다. 점심시간은 보통 12시부터 1시까지로 회사 동료들과 함께 먹는 경우가 많습니다. 퇴근은 대부분 6시에 하지만 일을 다 끝내지 못했을 때는 야근을 하기도 합니다. 퇴근 후에는 팀워크를 다지기 위해 상사나 동료들과 회식을 할 때도 있습니다.",
      vocab: [
        { kr: "직장인", vi: "nhân viên văn phòng, người đi làm" },
        { kr: "대중교통", vi: "giao thông công cộng" },
        { kr: "개인 승용차", vi: "xe ô tô cá nhân" },
        { kr: "회사 동료", vi: "đồng nghiệp công ty" },
        { kr: "야근을 하다", vi: "tăng ca đêm" },
        { kr: "팀워크를 다지다", vi: "gắn kết tinh thần đồng đội" },
        { kr: "상사", vi: "cấp trên" },
        { kr: "회식을 하다", vi: "liên hoan công ty" }
      ],
      translation: "Người đi làm ở Hàn Quốc khi đi làm chủ yếu sử dụng giao thông công cộng hoặc xe ô tô cá nhân. Giờ nghỉ trưa thường từ 12 giờ đến 1 giờ và có nhiều trường hợp ăn cùng các đồng nghiệp công ty. Tan làm phần lớn vào lúc 6 giờ nhưng khi chưa làm xong việc thì cũng có lúc tăng ca đêm. Sau khi tan làm, để gắn kết tinh thần đồng đội, đôi khi cũng đi liên hoan cùng cấp trên hoặc đồng nghiệp.",
      options: [
        "① 직장인들은 퇴근 시간이 자유로운 경우가 많습니다.",
        "② 직장인들은 근무 시간 중에 동료들과 회식을 합니다.",
        "③ 직장인들은 출근할 때 버스나 지하철을 타지 않습니다.",
        "④ 직장인들은 대부분 회사 동료들과 함께 점심을 먹습니다."
      ],
      correctIndex: 3,
      explanation: "Đoạn văn nêu rõ: \"점심시간은 보통 12시부터 1시까지로 회사 동료들과 함께 먹는 경우가 많습니다.\" (Phần lớn ăn trưa cùng đồng nghiệp công ty)."
    },
    {
      id: 6,
      prompt: "6. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "아침 ( ____ )에 출근합니다.",
      passage: "",
      options: [
        "① 팔 시",
        "② 여덟 시",
        "③ 여덟 분",
        "④ 팔 분"
      ],
      correctIndex: 1,
      explanation: "Đếm giờ (시) bắt buộc dùng số Thuần Hàn: 8 giờ là 여덟 시 (không dùng 팔 시)."
    },
    {
      id: 7,
      prompt: "7. 다음 중 문법적으로 맞는 문장을 고르십시오.",
      box: "",
      passage: "",
      options: [
        "① 서울에 삽니다.",
        "② 서울에서 있습니다.",
        "③ 공장에서 갑니다.",
        "④ 시장에 과일을 샀습니다."
      ],
      correctIndex: 0,
      explanation: "살다 (sống tại đâu) đi với tiểu từ 에 → \"서울에 삽니다.\" là đúng. Các câu sai: ② 서울에 있습니다, ③ 공장에 갑니다, ④ 시장에서 과일을 샀습니다."
    },
    {
      id: 8,
      prompt: "8. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "오늘 일이 많아서 밤 10시까지 ( ____ ).",
      passage: "",
      options: [
        "① 야근했습니다",
        "② 세수했습니다",
        "③ 설거지했습니다",
        "④ 지각했습니다"
      ],
      correctIndex: 0,
      explanation: "\"Hôm nay nhiều việc nên đến 10 giờ đêm đã tăng ca (야근했습니다).\""
    }
  ]
};
