const LESSON_DATA = {
  meta: {
    lessonId: "bai_55",
    titleKr: "산업 안전 및 위생 장비",
    titleVi: "Thiết bị an toàn & vệ sinh lao động",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai55",
    pdfPath: "./assets/pdf/Dap_an_Bai_55_EPS.pdf"
  },

  // TAB 1: LUYỆN NGHE THIẾT BỊ AN TOÀN & VỆ SINH LAO ĐỘNG (12 câu)
  listening: [
    {
      id: 1,
      level: "Mặt nạ / Khẩu trang",
      audio: "./assets/audio/q01.mp3",
      transcript: "방진 마스크",
      answer: "방진 마스크",
      translation: "khẩu trang chống bụi",
      options: ["방진 마스크", "방독 마스크", "송기 마스크", "위생마스크"],
      correctIndex: 0,
      explanation: "방진 마스크 là khẩu trang chống bụi dùng ở nơi nhiều bụi bẩn (먼지)."
    },
    {
      id: 2,
      level: "Mặt nạ / Khẩu trang",
      audio: "./assets/audio/q02.mp3",
      transcript: "방독 마스크",
      answer: "방독 마스크",
      translation: "mặt nạ phòng độc",
      options: ["방진 마스크", "방독 마스크", "송기 마스크", "보안경"],
      correctIndex: 1,
      explanation: "방독 마스크 là mặt nạ phòng độc dùng ở nơi có hóa chất hoặc khí độc."
    },
    {
      id: 3,
      level: "Mặt nạ / Khẩu trang",
      audio: "./assets/audio/q03.mp3",
      transcript: "송기 마스크",
      answer: "송기 마스크",
      translation: "mặt nạ cấp khí",
      options: ["방진 마스크", "방독 마스크", "송기 마스크", "귀덮개"],
      correctIndex: 2,
      explanation: "송기 마스크 là mặt nạ cấp khí dùng trong không gian kín hoặc nơi thiếu oxy."
    },
    {
      id: 4,
      level: "Bảo vệ thính giác",
      audio: "./assets/audio/q04.mp3",
      transcript: "귀마개",
      answer: "귀마개",
      translation: "nút bịt tai",
      options: ["귀덮개", "보안경", "안전모", "귀마개"],
      correctIndex: 3,
      explanation: "귀마개 là nút bịt tai nhỏ nhét vào trong tai chống tiếng ồn."
    },
    {
      id: 5,
      level: "Bảo vệ thính giác",
      audio: "./assets/audio/q05.mp3",
      transcript: "귀덮개",
      answer: "귀덮개",
      translation: "chụp tai chống ồn",
      options: ["귀덮개", "귀마개", "안전모", "용접면"],
      correctIndex: 0,
      explanation: "귀덮개 là chụp tai chống ồn đeo trùm bên ngoài hai tai."
    },
    {
      id: 6,
      level: "Bảo vệ mắt & mặt",
      audio: "./assets/audio/q06.mp3",
      transcript: "보안경",
      answer: "보안경",
      translation: "kính bảo hộ",
      options: ["용접면", "보안경", "안면 보호구", "방진 마스크"],
      correctIndex: 1,
      explanation: "보안경 là kính bảo hộ bảo vệ mắt khỏi bụi hoặc mảnh bắn."
    },
    {
      id: 7,
      level: "Bảo vệ mắt & mặt",
      audio: "./assets/audio/q07.mp3",
      transcript: "용접면",
      answer: "용접면",
      translation: "mặt nạ hàn",
      options: ["보안경", "안면 보호구", "용접면", "안전모"],
      correctIndex: 2,
      explanation: "용접면 là mặt nạ hàn dùng riêng khi làm công việc hàn (용접 작업)."
    },
    {
      id: 8,
      level: "Bảo vệ mắt & mặt",
      audio: "./assets/audio/q08.mp3",
      transcript: "안면 보호구",
      answer: "안면 보호구",
      translation: "tấm che mặt bảo hộ",
      options: ["용접면", "보안경", "방열두건", "안면 보호구"],
      correctIndex: 3,
      explanation: "안면 보호구 là tấm che mặt bảo hộ trong suốt."
    },
    {
      id: 9,
      level: "Găng tay bảo hộ",
      audio: "./assets/audio/q09.mp3",
      transcript: "절연 장갑",
      answer: "절연 장갑",
      translation: "găng tay cách điện",
      options: ["절연 장갑", "방열장갑", "절단방지 장갑", "위생장갑"],
      correctIndex: 0,
      explanation: "절연 장갑 là găng tay cách điện dùng khi làm việc liên quan đến điện."
    },
    {
      id: 10,
      level: "Găng tay bảo hộ",
      audio: "./assets/audio/q10.mp3",
      transcript: "방열장갑",
      answer: "방열장갑",
      translation: "găng tay chịu nhiệt",
      options: ["절연 장갑", "방열장갑", "절단방지 장갑", "오븐 장갑"],
      correctIndex: 1,
      explanation: "방열장갑 là găng tay chịu nhiệt dùng trong công việc nhiệt độ cao (열처리 작업)."
    },
    {
      id: 11,
      level: "Găng tay bảo hộ",
      audio: "./assets/audio/q11.mp3",
      transcript: "절단방지 장갑",
      answer: "절단방지 장갑",
      translation: "găng tay chống cắt",
      options: ["절연 장갑", "방열장갑", "절단방지 장갑", "위생장갑"],
      correctIndex: 2,
      explanation: "절단방지 장갑 là găng tay chống cắt khi cầm vật sắc nhọn."
    },
    {
      id: 12,
      level: "Găng tay bảo hộ",
      audio: "./assets/audio/q12.mp3",
      transcript: "위생장갑",
      answer: "위생장갑",
      translation: "găng tay vệ sinh",
      options: ["절연 장갑", "방열장갑", "안전장갑", "위생장갑"],
      correctIndex: 3,
      explanation: "위생장갑 là găng tay vệ sinh dùng trong chế biến, đóng gói thực phẩm."
    }
  ],

  // TAB 2: FLASHCARD 50 TỪ ĐƠN LẺ (1 thẻ = 1 từ, không phiên âm ngoặc vuông)
  vocab: [
    // Bảo hộ chung & cơ bản (16 thẻ - blue)
    { id: "v01", vi: "găng tay bảo hộ", kr: "안전장갑", group: "Bảo hộ chung & cơ bản", color: "blue", audio: "./assets/audio/v01.mp3" },
    { id: "v02", vi: "giày bảo hộ", kr: "안전화", group: "Bảo hộ chung & cơ bản", color: "blue", audio: "./assets/audio/v02.mp3" },
    { id: "v03", vi: "mũ bảo hộ", kr: "안전모", group: "Bảo hộ chung & cơ bản", color: "blue", audio: "./assets/audio/v03.mp3" },
    { id: "v04", vi: "dây đai an toàn", kr: "안전대", group: "Bảo hộ chung & cơ bản", color: "blue", audio: "./assets/audio/v04.mp3" },
    { id: "v05", vi: "quần áo bảo hộ lao động", kr: "작업복", group: "Bảo hộ chung & cơ bản", color: "blue", audio: "./assets/audio/v05.mp3" },
    { id: "v06", vi: "kính bảo hộ", kr: "보안경", group: "Bảo hộ chung & cơ bản", color: "blue", audio: "./assets/audio/v06.mp3" },
    { id: "v07", vi: "nút bịt tai", kr: "귀마개", group: "Bảo hộ chung & cơ bản", color: "blue", audio: "./assets/audio/v07.mp3" },
    { id: "v08", vi: "chụp tai chống ồn", kr: "귀덮개", group: "Bảo hộ chung & cơ bản", color: "blue", audio: "./assets/audio/v08.mp3" },
    { id: "v09", vi: "đồ bảo hộ phun thuốc trừ sâu", kr: "농약 방제복", group: "Bảo hộ chung & cơ bản", color: "blue", audio: "./assets/audio/v09.mp3" },
    { id: "v10", vi: "đồ bảo hộ chăn nuôi", kr: "축산 작업복", group: "Bảo hộ chung & cơ bản", color: "blue", audio: "./assets/audio/v10.mp3" },
    { id: "v11", vi: "tấm che mặt bảo hộ", kr: "안면 보호구", group: "Bảo hộ chung & cơ bản", color: "blue", audio: "./assets/audio/v11.mp3" },
    { id: "v12", vi: "mặt nạ hàn", kr: "용접면", group: "Bảo hộ chung & cơ bản", color: "blue", audio: "./assets/audio/v12.mp3" },
    { id: "v13", vi: "khẩu trang chống bụi", kr: "방진 마스크", group: "Bảo hộ chung & cơ bản", color: "blue", audio: "./assets/audio/v13.mp3" },
    { id: "v14", vi: "mặt nạ phòng độc", kr: "방독 마스크", group: "Bảo hộ chung & cơ bản", color: "blue", audio: "./assets/audio/v14.mp3" },
    { id: "v15", vi: "mặt nạ cấp khí", kr: "송기 마스크", group: "Bảo hộ chung & cơ bản", color: "blue", audio: "./assets/audio/v15.mp3" },
    { id: "v16", vi: "tiến hành", kr: "진행하다", group: "Bảo hộ chung & cơ bản", color: "blue", audio: "./assets/audio/v16.mp3" },

    // Bảo hộ chuyên dụng & vệ sinh (22 thẻ - green)
    { id: "v17", vi: "miếng bảo vệ đầu gối", kr: "무릎보호대", group: "Bảo hộ chuyên dụng & vệ sinh", color: "green", audio: "./assets/audio/v17.mp3" },
    { id: "v18", vi: "áo phao cứu sinh", kr: "구명조끼", group: "Bảo hộ chuyên dụng & vệ sinh", color: "green", audio: "./assets/audio/v18.mp3" },
    { id: "v19", vi: "găng tay lò nướng", kr: "오븐 장갑", group: "Bảo hộ chuyên dụng & vệ sinh", color: "green", audio: "./assets/audio/v19.mp3" },
    { id: "v20", vi: "găng tay chống cắt", kr: "절단방지 장갑", group: "Bảo hộ chuyên dụng & vệ sinh", color: "green", audio: "./assets/audio/v20.mp3" },
    { id: "v21", vi: "tạp dề chống thấm", kr: "방수 앞치마", group: "Bảo hộ chuyên dụng & vệ sinh", color: "green", audio: "./assets/audio/v21.mp3" },
    { id: "v22", vi: "đèn LED đội đầu", kr: "LED 램프", group: "Bảo hộ chuyên dụng & vệ sinh", color: "green", audio: "./assets/audio/v22.mp3" },
    { id: "v23", vi: "mũ bảo hộ cách điện", kr: "절연 안전모", group: "Bảo hộ chuyên dụng & vệ sinh", color: "green", audio: "./assets/audio/v23.mp3" },
    { id: "v24", vi: "ủng cách điện", kr: "절연 장화", group: "Bảo hộ chuyên dụng & vệ sinh", color: "green", audio: "./assets/audio/v24.mp3" },
    { id: "v25", vi: "găng tay cách điện", kr: "절연 장갑", group: "Bảo hộ chuyên dụng & vệ sinh", color: "green", audio: "./assets/audio/v25.mp3" },
    { id: "v26", vi: "mũ trùm chịu nhiệt", kr: "방열두건", group: "Bảo hộ chuyên dụng & vệ sinh", color: "green", audio: "./assets/audio/v26.mp3" },
    { id: "v27", vi: "áo chịu nhiệt", kr: "방열상의", group: "Bảo hộ chuyên dụng & vệ sinh", color: "green", audio: "./assets/audio/v27.mp3" },
    { id: "v28", vi: "quần chịu nhiệt", kr: "방열하의", group: "Bảo hộ chuyên dụng & vệ sinh", color: "green", audio: "./assets/audio/v28.mp3" },
    { id: "v29", vi: "găng tay chịu nhiệt", kr: "방열장갑", group: "Bảo hộ chuyên dụng & vệ sinh", color: "green", audio: "./assets/audio/v29.mp3" },
    { id: "v30", vi: "ủng chịu nhiệt", kr: "방열장화", group: "Bảo hộ chuyên dụng & vệ sinh", color: "green", audio: "./assets/audio/v30.mp3" },
    { id: "v31", vi: "quần áo vệ sinh", kr: "위생복", group: "Bảo hộ chuyên dụng & vệ sinh", color: "green", audio: "./assets/audio/v31.mp3" },
    { id: "v32", vi: "mũ vệ sinh", kr: "위생모", group: "Bảo hộ chuyên dụng & vệ sinh", color: "green", audio: "./assets/audio/v32.mp3" },
    { id: "v33", vi: "găng tay vệ sinh", kr: "위생장갑", group: "Bảo hộ chuyên dụng & vệ sinh", color: "green", audio: "./assets/audio/v33.mp3" },
    { id: "v34", vi: "ủng vệ sinh", kr: "위생장화", group: "Bảo hộ chuyên dụng & vệ sinh", color: "green", audio: "./assets/audio/v34.mp3" },
    { id: "v35", vi: "khẩu trang vệ sinh", kr: "위생마스크", group: "Bảo hộ chuyên dụng & vệ sinh", color: "green", audio: "./assets/audio/v35.mp3" },
    { id: "v36", vi: "công việc xử lý nhiệt", kr: "열처리 작업", group: "Bảo hộ chuyên dụng & vệ sinh", color: "green", audio: "./assets/audio/v36.mp3" },
    { id: "v37", vi: "bị bỏng (lửa, nhiệt)", kr: "화상을 입다", group: "Bảo hộ chuyên dụng & vệ sinh", color: "green", audio: "./assets/audio/v37.mp3" },
    { id: "v38", vi: "bình thường, thường ngày", kr: "평소", group: "Bảo hộ chuyên dụng & vệ sinh", color: "green", audio: "./assets/audio/v38.mp3" },

    // Biển chỉ dẫn & EPS bổ sung (12 thẻ - orange)
    { id: "v39", vi: "biển báo chỉ dẫn / hiệu lệnh", kr: "지시 표지", group: "Biển chỉ dẫn & EPS bổ sung", color: "orange", audio: "./assets/audio/v39.mp3" },
    { id: "v40", vi: "biển báo hành động bắt buộc", kr: "강제행동 표지", group: "Biển chỉ dẫn & EPS bổ sung", color: "orange", audio: "./assets/audio/v40.mp3" },
    { id: "v41", vi: "áo phản quang", kr: "반사 조끼", group: "Biển chỉ dẫn & EPS bổ sung", color: "orange", audio: "./assets/audio/v41.mp3" },
    { id: "v42", vi: "thính lực (khả năng nghe)", kr: "청력", group: "Biển chỉ dẫn & EPS bổ sung", color: "orange", audio: "./assets/audio/v42.mp3" },
    { id: "v43", vi: "thiết bị bảo vệ đường hô hấp", kr: "호흡용 보호구", group: "Biển chỉ dẫn & EPS bổ sung", color: "orange", audio: "./assets/audio/v43.mp3" },
    { id: "v44", vi: "tính mạng", kr: "생명", group: "Biển chỉ dẫn & EPS bổ sung", color: "orange", audio: "./assets/audio/v44.mp3" },
    { id: "v45", vi: "nhiệt độ cao", kr: "고온", group: "Biển chỉ dẫn & EPS bổ sung", color: "orange", audio: "./assets/audio/v45.mp3" },
    { id: "v46", vi: "bụi bẩn", kr: "먼지", group: "Biển chỉ dẫn & EPS bổ sung", color: "orange", audio: "./assets/audio/v46.mp3" },
    { id: "v47", vi: "phát sinh, xảy ra", kr: "발생하다", group: "Biển chỉ dẫn & EPS bổ sung", color: "orange", audio: "./assets/audio/v47.mp3" },
    { id: "v48", vi: "còi báo / còi xe", kr: "경적", group: "Biển chỉ dẫn & EPS bổ sung", color: "orange", audio: "./assets/audio/v48.mp3" },
    { id: "v49", vi: "tay vịn / tay cầm", kr: "손잡이", group: "Biển chỉ dẫn & EPS bổ sung", color: "orange", audio: "./assets/audio/v49.mp3" },
    { id: "v50", vi: "ổ cắm điện", kr: "콘센트", group: "Biển chỉ dẫn & EPS bổ sung", color: "orange", audio: "./assets/audio/v50.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-는/(으)ㄴ 대로' & '-(으)ㄹ 테니까' (15 thẻ)
  grammar: [
    {
      id: "g01",
      branch: "daero",
      branchLabel: "-는/(으)ㄴ 대로",
      prompt: "Hãy làm theo đúng như tổ trưởng đang làm. (하다)",
      answer: "반장님이 하는 대로 따라 하세요.",
      note: "Động từ hiện tại → -는 대로",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: "g02",
      branch: "daero",
      branchLabel: "-는/(으)ㄴ 대로",
      prompt: "Hãy đeo đồ bảo hộ theo đúng như đã học trong buổi đào tạo an toàn. (배우다)",
      answer: "안전 교육 시간에 배운 대로 보호구를 착용하세요.",
      note: "Quá khứ không 받침 → -ㄴ 대로",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: "g03",
      branch: "daero",
      branchLabel: "-는/(으)ㄴ 대로",
      prompt: "Đúng như đã nghe trong cuộc họp sáng nay thì hôm nay nhiều việc lắm. (듣다)",
      answer: "아침 회의 시간에 들은 대로 오늘은 작업할 게 많네요.",
      note: "듣다 bất quy tắc ㄷ → 들은 대로",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: "g04",
      branch: "daero",
      branchLabel: "-는/(으)ㄴ 대로",
      prompt: "Hãy tiến hành công việc theo đúng như trưởng nhóm đã chỉ thị. (지시하다)",
      answer: "팀장님이 지시한 대로 작업을 진행하세요.",
      note: "Quá khứ → -ㄴ 대로",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: "g05",
      branch: "daero",
      branchLabel: "-는/(으)ㄴ 대로",
      prompt: "Tôi đã làm việc đúng như đã ghi trong phiếu chỉ thị công việc. (나와 있다)",
      answer: "작업 지시서에 나와 있는 대로 작업을 했습니다.",
      note: "있다 hiện tại → -는 대로",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: "g06",
      branch: "daero",
      branchLabel: "-는/(으)ㄴ 대로",
      prompt: "Tôi đã làm theo đúng sách hướng dẫn. (설명서)",
      answer: "설명서대로 만들었어요.",
      note: "Danh từ → 명사 + 대로",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: "g07",
      branch: "daero",
      branchLabel: "-는/(으)ㄴ 대로",
      prompt: "Hãy làm đúng như lời tôi đã nói. (말하다)",
      answer: "제가 말한 대로 하세요.",
      note: "Quá khứ → -ㄴ 대로",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: "g08",
      branch: "daero",
      branchLabel: "-는/(으)ㄴ 대로",
      prompt: "Hãy kiểm tra kỹ theo đúng bản kế hoạch. (계획서)",
      answer: "계획서대로 꼼꼼히 확인하세요.",
      note: "Danh từ → 명사 + 대로",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: "g09",
      branch: "tenikka",
      branchLabel: "-(으)ㄹ 테니까",
      prompt: "Tôi sẽ dọn dụng cụ làm việc nên anh Madhu hãy lau dọn xưởng nhé. (정리하다)",
      answer: "내가 작업 도구를 정리할 테니까 마두 씨는 작업장을 청소해 주세요.",
      note: "Ý định ngôi 1 → -ㄹ 테니까",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: "g10",
      branch: "tenikka",
      branchLabel: "-(으)ㄹ 테니까",
      prompt: "Chiều nay tôi sẽ kiểm kê hàng tồn nên anh Minminaung hãy sắp xếp kho nhé. (파악하다)",
      answer: "제가 오후에 재고를 파악할 테니까 민민아웅 씨가 창고를 정리해 주세요.",
      note: "Ý định ngôi 1 → -ㄹ 테니까",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: "g11",
      branch: "tenikka",
      branchLabel: "-(으)ㄹ 테니까",
      prompt: "Chắc trời sẽ mưa nên bạn hãy mang theo ô nhé. (오다)",
      answer: "비가 올 테니까 우산을 가지고 가세요.",
      note: "Phỏng đoán ngôi 3 → -ㄹ 테니까",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: "g12",
      branch: "tenikka",
      branchLabel: "-(으)ㄹ 테니까",
      prompt: "Tôi sẽ giúp đỡ nên đừng lo lắng nhé. (도와주다)",
      answer: "내가 도와줄 테니까 걱정하지 마세요.",
      note: "Ý định ngôi 1 → -ㄹ 테니까",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: "g13",
      branch: "tenikka",
      branchLabel: "-(으)ㄹ 테니까",
      prompt: "Tôi sẽ lấy từ kho ra nên bạn hãy đợi một lát nhé. (가져오다)",
      answer: "내가 창고에서 가져올 테니까 잠시만 기다리세요.",
      note: "Ý định ngôi 1 → -ㄹ 테니까",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: "g14",
      branch: "tenikka",
      branchLabel: "-(으)ㄹ 테니까",
      prompt: "Tôi sẽ kiểm tra máy móc nên anh Agung hãy làm việc khác trước nhé. (점검하다)",
      answer: "내가 점검할 테니까 아궁 씨는 다른 일부터 하세요.",
      note: "Ý định ngôi 1 → -ㄹ 테니까",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: "g15",
      branch: "tenikka",
      branchLabel: "-(으)ㄹ 테니까",
      prompt: "Hàng đặt chắc sẽ sớm tới nên hãy dọn kho chuẩn bị trước nhé. (도착하다)",
      answer: "주문한 물건이 곧 도착할 테니까 창고를 미리 정리하세요.",
      note: "Phỏng đoán ngôi 3 → -ㄹ 테니까",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: BẪY CHỌN ĐUÔI '-는 대로' vs '-(으)ㄴ 대로' vs '명사+대로' (14 câu — ĐÃ XÁO TRỘN, ẩn nhãn thì/loại từ trước khi chọn)
  particles: [
    {
      id: 1,
      sentence: "안전 교육 시간에 배우( ? ) 보호구를 착용하세요.",
      options: ["-는 대로", "-(으)ㄴ 대로", "명사+대로"],
      answer: "-(으)ㄴ 대로",
      explanation: "배우다 (quá khứ, không 받침) → 배운 대로 (hãy đeo đồ bảo hộ đúng như đã học)."
    },
    {
      id: 2,
      sentence: "설명서( ? ) 기계를 조립했어요.",
      options: ["-는 대로", "-(으)ㄴ 대로", "명사+대로"],
      answer: "명사+대로",
      explanation: "설명서 (danh từ) → 설명서대로 (đã lắp ráp máy theo đúng sách hướng dẫn)."
    },
    {
      id: 3,
      sentence: "반장님이 하( ? ) 따라 하세요.",
      options: ["-는 대로", "-(으)ㄴ 대로", "명사+대로"],
      answer: "-는 대로",
      explanation: "하다 (động từ hiện tại) → 하는 대로 (hãy làm theo đúng như tổ trưởng đang làm)."
    },
    {
      id: 4,
      sentence: "아침 회의 시간에 들( ? ) 오늘 일이 많네요.",
      options: ["-는 대로", "-(으)ㄴ 대로", "명사+대로"],
      answer: "-(으)ㄴ 대로",
      explanation: "듣다 (quá khứ, bất quy tắc ㄷ → 들) → 들은 대로 (đúng như đã nghe trong cuộc họp sáng)."
    },
    {
      id: 5,
      sentence: "계획서( ? ) 작업을 진행합시다.",
      options: ["-는 대로", "-(으)ㄴ 대로", "명사+대로"],
      answer: "명사+대로",
      explanation: "계획서 (danh từ) → 계획서대로 (hãy tiến hành công việc theo đúng bản kế hoạch)."
    },
    {
      id: 6,
      sentence: "작업 지시서에 나와 있( ? ) 작업을 했습니다.",
      options: ["-는 대로", "-(으)ㄴ 대로", "명사+대로"],
      answer: "-는 대로",
      explanation: "있다 (hiện tại) → 나와 있는 대로 (đã làm đúng như ghi trong phiếu chỉ thị công việc)."
    },
    {
      id: 7,
      sentence: "공간이 좁( ? ) 깔끔하게 정리해서 사용해야 해요.",
      options: ["-는 대로", "-(으)ㄴ 대로", "명사+대로"],
      answer: "-(으)ㄴ 대로",
      explanation: "좁다 (tính từ có 받침) → 좁은 대로 (không gian chật thế nào thì cứ sắp xếp gọn gàng theo đúng tình trạng đó mà dùng)."
    },
    {
      id: 8,
      sentence: "지시서( ? ) 제품을 분류했습니다.",
      options: ["-는 대로", "-(으)ㄴ 대로", "명사+대로"],
      answer: "명사+대로",
      explanation: "지시서 (danh từ) → 지시서대로 (đã phân loại sản phẩm theo đúng phiếu chỉ thị)."
    },
    {
      id: 9,
      sentence: "내가 말하( ? ) 적으세요.",
      options: ["-는 대로", "-(으)ㄴ 대로", "명사+대로"],
      answer: "-는 대로",
      explanation: "말하다 (động từ hiện tại) → 말하는 대로 (hãy ghi lại đúng như lời tôi nói)."
    },
    {
      id: 10,
      sentence: "팀장님이 지시하( ? ) 진행하세요.",
      options: ["-는 대로", "-(으)ㄴ 대로", "명사+대로"],
      answer: "-(으)ㄴ 대로",
      explanation: "지시하다 (quá khứ, không 받침) → 지시한 대로 (hãy tiến hành đúng như trưởng nhóm đã chỉ thị)."
    },
    {
      id: 11,
      sentence: "교육 자료( ? ) 보호구를 정리하세요.",
      options: ["-는 대로", "-(으)ㄴ 대로", "명사+대로"],
      answer: "명사+대로",
      explanation: "교육 자료 (danh từ) → 교육 자료대로 (hãy sắp xếp đồ bảo hộ theo đúng tài liệu đào tạo)."
    },
    {
      id: 12,
      sentence: "선생님이 쓰( ? ) 따라 쓰세요.",
      options: ["-는 대로", "-(으)ㄴ 대로", "명사+대로"],
      answer: "-는 대로",
      explanation: "쓰다 (động từ hiện tại) → 쓰는 대로 (hãy viết theo đúng như thầy cô đang viết)."
    },
    {
      id: 13,
      sentence: "책을 읽( ? ) 설명해 주세요.",
      options: ["-는 대로", "-(으)ㄴ 대로", "명사+대로"],
      answer: "-(으)ㄴ 대로",
      explanation: "읽다 (quá khứ, có 받침) → 읽은 대로 (hãy giải thích lại đúng như đã đọc trong sách)."
    },
    {
      id: 14,
      sentence: "비싸( ? ) 품질이 좋아요.",
      options: ["-는 대로", "-(으)ㄴ 대로", "명사+대로"],
      answer: "-(으)ㄴ 대로",
      explanation: "비싸다 (tính từ không 받침) → 비싼 대로 (đắt tiền thì chất lượng cũng tốt tương xứng)."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      prompt: "1. 다음 내용과 관계있는 그림을 고르십시오.",
      quoteBox: "마스크를 착용하시오.",
      optionSvgs: ["sign-goggles", "sign-earmuffs", "sign-mask", "sign-helmet"],
      options: [
        "보안경 착용 표지",
        "귀덮개 착용 표지",
        "마스크 착용 표지",
        "안전모 착용 표지"
      ],
      correctIndex: 2,
      explanation: "\"마스크를 착용하시오.\" = Hãy đeo khẩu trang → ③ Biển báo đeo khẩu trang (① kính bảo hộ, ② chụp tai chống ồn, ④ mũ bảo hộ)."
    },
    {
      id: 2,
      prompt: "2. 다음 중 밑줄 친 부분이 맞는 문장을 고르십시오.",
      options: [
        "높은 곳에서 작업할 때는 안전대를 <u>착용하세요</u>.",
        "오늘 작업은 소음이 심하니까 귀마개를 <u>지키세요</u>.",
        "날카로운 물건을 만질 때는 안전 장갑을 <u>끼우세요</u>.",
        "작업장 안에는 공기가 좋지 않으니까 마스크를 <u>입으세요</u>."
      ],
      correctIndex: 0,
      explanation: "① đúng: 안전대를 착용하세요 (đeo dây đai an toàn). ② 귀마개 → 착용하세요/끼세요; ③ 장갑 → 끼세요/착용하세요; ④ 마스크 → 쓰세요/착용하세요."
    },
    {
      id: 3,
      prompt: "3. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "무거운 물건을 옮길 때는 안전화를 ( ________ ) 안전사고를 예방할 수 있습니다.",
      options: ["닦아야", "받아야", "잡아야", "신어야"],
      correctIndex: 3,
      explanation: "안전화 (giày bảo hộ) đi với động từ 신다 (đi/mang giày) → ④ 신어야."
    },
    {
      id: 4,
      prompt: "4. 빈칸에 들어갈 알맞은 표현을 골라 문장을 완성하십시오.",
      passage: "기계 작업을 할 때에는 안전 장갑과 보안경을 반드시 착용해야 합니다. 작업 전에는 기계를 점검하고, 기계가 작동 중일 때는 기계에 가까이 가지 않도록 주의해야 합니다. ( ________ ) 기계의 전원을 반드시 꺼야 안전사고를 예방할 수 있습니다.",
      options: ["작업이 끝나면", "작업이 필요하면", "기계가 설치되면", "기계가 작동하면"],
      correctIndex: 0,
      vocab: [
        { kr: "작동 중", vi: "đang hoạt động" },
        { kr: "가까이 가다", vi: "lại gần" },
        { kr: "주의하다", vi: "chú ý, cẩn thận" },
        { kr: "전원을 끄다", vi: "tắt nguồn điện" }
      ],
      translation: "Khi làm việc với máy móc, nhất định phải đeo găng tay an toàn và kính bảo hộ. Trước khi làm việc cần kiểm tra máy, và khi máy đang hoạt động phải chú ý không đến gần máy. (Khi công việc kết thúc) nhất định phải tắt nguồn điện của máy mới có thể phòng ngừa tai nạn lao động.",
      explanation: "Phải tắt nguồn điện của máy khi công việc kết thúc → ① 작업이 끝나면."
    },
    {
      id: 5,
      prompt: "5. 다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "작업 현장에서 안전 장비를 착용하는 것은 작업자의 생명과 건강을 지키기 위해 반드시 필요합니다. 소음이 심한 환경에서는 귀마개나 귀덮개를 사용하여 청력을 보호해야 합니다. 또한 화학 물질이나 먼지가 많은 환경에서는 방독 마스크나 송기 마스크를 반드시 착용해야 하며, 고온에서 작업할 때는 방열 보호구를 착용해야 합니다.",
      options: [
        "방열 보호구는 고온으로부터 작업자를 보호합니다.",
        "소음이 심한 작업장에서는 방독 마스크를 써야 합니다.",
        "작업장에 화학 물질이 있으면 귀덮개를 착용해야 합니다.",
        "작업 현장에서 안전 장비를 착용하는 것은 선택 사항입니다."
      ],
      correctIndex: 0,
      vocab: [
        { kr: "작업 현장", vi: "hiện trường / nơi làm việc" },
        { kr: "생명과 건강", vi: "tính mạng và sức khỏe" },
        { kr: "청력", vi: "thính lực (khả năng nghe)" },
        { kr: "화학 물질", vi: "hóa chất" },
        { kr: "고온", vi: "nhiệt độ cao" },
        { kr: "방열 보호구", vi: "đồ bảo hộ chịu nhiệt" }
      ],
      translation: "Việc đeo thiết bị an toàn tại nơi làm việc là điều bắt buộc cần thiết để bảo vệ tính mạng và sức khỏe của người lao động. Trong môi trường có tiếng ồn lớn phải sử dụng nút bịt tai hoặc chụp tai chống ồn để bảo vệ thính lực. Ngoài ra, trong môi trường có hóa chất hoặc nhiều bụi bẩn phải nhất định đeo mặt nạ phòng độc hoặc mặt nạ cấp khí, và khi làm việc ở nhiệt độ cao phải đeo đồ bảo hộ chịu nhiệt.",
      explanation: "① đúng theo câu cuối đoạn văn: 고온에서 작업할 때는 방열 보호구를 착용해야 합니다. (②/③ ghép sai thiết bị; ④ phải là bắt buộc chứ không phải tự chọn)."
    },
    {
      id: 6,
      prompt: "6. 다음 중 문법적으로 맞는 문장을 고르십시오.",
      options: [
        "아침 회의 시간에 들은 대로 오늘은 일이 많네요.",
        "아침 회의 시간에 듣은 대로 오늘은 일이 많네요.",
        "설명서하는 대로 기계를 만들었어요.",
        "내가 도와주는 테니까 걱정하지 마세요."
      ],
      correctIndex: 0,
      explanation: "① đúng: 듣다 bất quy tắc ㄷ → 들은 대로. ② sai (듣은); ③ danh từ → 설명서대로; ④ tương lai/ý định → 도와줄 테니까."
    },
    {
      id: 7,
      prompt: "7. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "내가 방열두건을 가지고 ( ________ ) 잠시만 기다리세요.",
      options: ["올 테니까", "온 대로", "오느라고", "오다가"],
      correctIndex: 0,
      explanation: "Chủ ngữ ngôi thứ nhất (내가) thể hiện ý định để yêu cầu/nhờ người nghe chờ → ① 올 테니까."
    },
    {
      id: 8,
      prompt: "8. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "전기 작업을 할 때에는 전원을 차단하고 ( ________ ) 장갑과 장화를 꼭 착용해야 합니다.",
      options: ["절연", "방열", "위생", "농약"],
      correctIndex: 0,
      explanation: "전기 작업 (công việc điện) phải dùng găng tay và ủng cách điện → ① 절연."
    }
  ]
};
