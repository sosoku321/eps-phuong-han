const LESSON_DATA = {
  meta: {
    lessonNumber: 32,
    titleKr: "회사 시설 이용",
    titleVi: "Sử dụng cơ sở vật chất công ty",
    pdfPath: "./assets/pdf/Dap_an_Bai_32_EPS.pdf",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai32"
  },

  // TAB 1: LUYỆN NGHE KÝ TÚC XÁ & NHÀ ĂN CÔNG TY (12 câu — phân bổ đều đáp án đúng 0/1/2/3)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Tuân thủ nội quy",
      audio: "./assets/audio/q01.mp3",
      transcript: "규칙을 지키다",
      translation: "tuân thủ nội quy",
      answer: "규칙을 지키다",
      options: ["규칙을 지키다", "규칙을 어기다", "관리인", "공용"],
      correctIndex: 0,
      explanation: "규칙을 지키다 là tuân thủ nội quy, trái nghĩa với 규칙을 어기다 (vi phạm nội quy)."
    },
    {
      id: 2,
      level: "Cấp 1 — Vi phạm nội quy",
      audio: "./assets/audio/q02.mp3",
      transcript: "규칙을 어기다",
      translation: "vi phạm nội quy",
      answer: "규칙을 어기다",
      options: ["규칙을 지키다", "규칙을 어기다", "출입문", "복도"],
      correctIndex: 1,
      explanation: "규칙을 어기다 là vi phạm nội quy, không tuân theo quy định."
    },
    {
      id: 3,
      level: "Cấp 1 — Phòng giặt",
      audio: "./assets/audio/q03.mp3",
      transcript: "세탁실",
      translation: "phòng giặt",
      answer: "세탁실",
      options: ["샤워실", "조리실", "세탁실", "체력단련실"],
      correctIndex: 2,
      explanation: "세탁실 là phòng giặt, khác với 샤워실 (phòng tắm) và 조리실 (phòng nấu ăn)."
    },
    {
      id: 4,
      level: "Cấp 1 — Phòng tắm",
      audio: "./assets/audio/q04.mp3",
      transcript: "샤워실",
      translation: "phòng tắm",
      answer: "샤워실",
      options: ["세탁실", "조리실", "방", "샤워실"],
      correctIndex: 3,
      explanation: "샤워실 là phòng tắm."
    },
    {
      id: 5,
      level: "Cấp 2 — Phòng nấu ăn",
      audio: "./assets/audio/q05.mp3",
      transcript: "조리실",
      translation: "phòng nấu ăn",
      answer: "조리실",
      options: ["조리실", "세탁실", "샤워실", "구내식당"],
      correctIndex: 0,
      explanation: "조리실 là phòng nấu ăn chung trong ký túc xá."
    },
    {
      id: 6,
      level: "Cấp 2 — Hành lang",
      audio: "./assets/audio/q06.mp3",
      transcript: "복도",
      translation: "hành lang",
      answer: "복도",
      options: ["계단", "복도", "출입문", "방"],
      correctIndex: 1,
      explanation: "복도 là hành lang, khác với 계단 (cầu thang)."
    },
    {
      id: 7,
      level: "Cấp 2 — Quầy phát thức ăn",
      audio: "./assets/audio/q07.mp3",
      transcript: "배식대",
      translation: "quầy phát / lấy thức ăn",
      answer: "배식대",
      options: ["식수대", "퇴식구", "배식대", "식판"],
      correctIndex: 2,
      explanation: "배식대 là quầy phát / lấy thức ăn trong nhà ăn công ty."
    },
    {
      id: 8,
      level: "Cấp 2 — Khu lấy nước uống",
      audio: "./assets/audio/q08.mp3",
      transcript: "식수대",
      translation: "khu vực lấy nước uống",
      answer: "식수대",
      options: ["배식대", "퇴식구", "식권", "식수대"],
      correctIndex: 3,
      explanation: "식수대 là khu vực lấy nước uống."
    },
    {
      id: 9,
      level: "Cấp 3 — Nơi trả khay ăn",
      audio: "./assets/audio/q09.mp3",
      transcript: "퇴식구",
      translation: "nơi trả khay ăn",
      answer: "퇴식구",
      options: ["퇴식구", "배식대", "식수대", "식단표"],
      correctIndex: 0,
      explanation: "퇴식구 là nơi trả khay ăn sau khi ăn xong."
    },
    {
      id: 10,
      level: "Cấp 3 — Phiếu ăn",
      audio: "./assets/audio/q10.mp3",
      transcript: "식권",
      translation: "phiếu ăn",
      answer: "식권",
      options: ["식판", "식권", "식단표", "도시락"],
      correctIndex: 1,
      explanation: "식권 là phiếu ăn mua trước để dùng tại nhà ăn công ty."
    },
    {
      id: 11,
      level: "Cấp 3 — Khay đựng cơm",
      audio: "./assets/audio/q11.mp3",
      transcript: "식판",
      translation: "khay đựng cơm",
      answer: "식판",
      options: ["식권", "식단표", "식판", "배식대"],
      correctIndex: 2,
      explanation: "식판 là khay đựng cơm (đựng cơm, canh và món ăn kèm)."
    },
    {
      id: 12,
      level: "Cấp 3 — Bảng thực đơn",
      audio: "./assets/audio/q12.mp3",
      transcript: "식단표",
      translation: "bảng thực đơn",
      answer: "식단표",
      options: ["식권", "식판", "게시판", "식단표"],
      correctIndex: 3,
      explanation: "식단표 là bảng thực đơn theo ngày/tuần."
    }
  ],

  // TAB 2: FLASHCARD KÝ TÚC XÁ, NHÀ ĂN & TỪ VỰNG EPS (42 thẻ đơn lẻ — không phiên âm [...])
  vocab: [
    // Ký túc xá (14 thẻ) — Xanh dương
    { id: "v01", vi: "phòng", kr: "방", group: "Ký túc xá", color: "blue", audio: "./assets/audio/v01.mp3" },
    { id: "v02", vi: "hành lang", kr: "복도", group: "Ký túc xá", color: "blue", audio: "./assets/audio/v02.mp3" },
    { id: "v03", vi: "cầu thang", kr: "계단", group: "Ký túc xá", color: "blue", audio: "./assets/audio/v03.mp3" },
    { id: "v04", vi: "cửa ra vào", kr: "출입문", group: "Ký túc xá", color: "blue", audio: "./assets/audio/v04.mp3" },
    { id: "v05", vi: "phòng giặt", kr: "세탁실", group: "Ký túc xá", color: "blue", audio: "./assets/audio/v05.mp3" },
    { id: "v06", vi: "phòng tắm", kr: "샤워실", group: "Ký túc xá", color: "blue", audio: "./assets/audio/v06.mp3" },
    { id: "v07", vi: "phòng nấu ăn", kr: "조리실", group: "Ký túc xá", color: "blue", audio: "./assets/audio/v07.mp3" },
    { id: "v08", vi: "dùng chung", kr: "공용", group: "Ký túc xá", color: "blue", audio: "./assets/audio/v08.mp3" },
    { id: "v09", vi: "người quản lý", kr: "관리인", group: "Ký túc xá", color: "blue", audio: "./assets/audio/v09.mp3" },
    { id: "v10", vi: "tuân thủ nội quy", kr: "규칙을 지키다", group: "Ký túc xá", color: "blue", audio: "./assets/audio/v10.mp3" },
    { id: "v11", vi: "vi phạm nội quy", kr: "규칙을 어기다", group: "Ký túc xá", color: "blue", audio: "./assets/audio/v11.mp3" },
    { id: "v12", vi: "khác", kr: "다른", group: "Ký túc xá", color: "blue", audio: "./assets/audio/v12.mp3" },
    { id: "v13", vi: "dẫn ai tới", kr: "데려오다", group: "Ký túc xá", color: "blue", audio: "./assets/audio/v13.mp3" },
    { id: "v14", vi: "một mình", kr: "혼자", group: "Ký túc xá", color: "blue", audio: "./assets/audio/v14.mp3" },

    // Nhà ăn công ty (16 thẻ) — Xanh lá
    { id: "v15", vi: "nhà ăn công ty", kr: "구내식당", group: "Nhà ăn công ty", color: "green", audio: "./assets/audio/v15.mp3" },
    { id: "v16", vi: "quầy phát / lấy thức ăn", kr: "배식대", group: "Nhà ăn công ty", color: "green", audio: "./assets/audio/v16.mp3" },
    { id: "v17", vi: "khu vực lấy nước uống", kr: "식수대", group: "Nhà ăn công ty", color: "green", audio: "./assets/audio/v17.mp3" },
    { id: "v18", vi: "nơi trả khay ăn", kr: "퇴식구", group: "Nhà ăn công ty", color: "green", audio: "./assets/audio/v18.mp3" },
    { id: "v19", vi: "bảng thực đơn", kr: "식단표", group: "Nhà ăn công ty", color: "green", audio: "./assets/audio/v19.mp3" },
    { id: "v20", vi: "phiếu ăn", kr: "식권", group: "Nhà ăn công ty", color: "green", audio: "./assets/audio/v20.mp3" },
    { id: "v21", vi: "khay đựng cơm", kr: "식판", group: "Nhà ăn công ty", color: "green", audio: "./assets/audio/v21.mp3" },
    { id: "v22", vi: "múc vào, gắp vào (khay/bát)", kr: "담다", group: "Nhà ăn công ty", color: "green", audio: "./assets/audio/v22.mp3" },
    { id: "v23", vi: "đặt / để", kr: "놓다", group: "Nhà ăn công ty", color: "green", audio: "./assets/audio/v23.mp3" },
    { id: "v24", vi: "hộp cơm", kr: "도시락", group: "Nhà ăn công ty", color: "green", audio: "./assets/audio/v24.mp3" },
    { id: "v25", vi: "trước", kr: "미리", group: "Nhà ăn công ty", color: "green", audio: "./assets/audio/v25.mp3" },
    { id: "v26", vi: "được giảm giá", kr: "할인되다", group: "Nhà ăn công ty", color: "green", audio: "./assets/audio/v26.mp3" },
    { id: "v27", vi: "ra món", kr: "나오다", group: "Nhà ăn công ty", color: "green", audio: "./assets/audio/v27.mp3" },
    { id: "v28", vi: "sử dụng", kr: "쓰다", group: "Nhà ăn công ty", color: "green", audio: "./assets/audio/v28.mp3" },
    { id: "v29", vi: "cùng nhau (trong nhóm)", kr: "끼리", group: "Nhà ăn công ty", color: "green", audio: "./assets/audio/v29.mp3" },
    { id: "v30", vi: "có / mang", kr: "가지다", group: "Nhà ăn công ty", color: "green", audio: "./assets/audio/v30.mp3" },

    // Từ vựng EPS bổ sung (12 thẻ) — Vàng cam
    { id: "v31", vi: "cơ sở vật chất công ty", kr: "회사 시설", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v31.mp3" },
    { id: "v32", vi: "quy tắc sử dụng", kr: "사용 수칙", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v32.mp3" },
    { id: "v33", vi: "tiện ích / cơ sở tiện nghi", kr: "편의 시설", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v33.mp3" },
    { id: "v34", vi: "phòng tập thể lực / phòng gym", kr: "체력단련실", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v34.mp3" },
    { id: "v35", vi: "cảm giác khó chịu", kr: "불쾌감", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v35.mp3" },
    { id: "v36", vi: "đeo tai nghe", kr: "이어폰을 끼다", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v36.mp3" },
    { id: "v37", vi: "bóng đèn, đèn chiếu sáng", kr: "전등", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v37.mp3" },
    { id: "v38", vi: "máy điều hòa nóng lạnh", kr: "냉·난방기", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v38.mp3" },
    { id: "v39", vi: "sạch sẽ, vệ sinh", kr: "청결하다", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v39.mp3" },
    { id: "v40", vi: "bảng thông báo", kr: "게시판", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v40.mp3" },
    { id: "v41", vi: "dọn dẹp", kr: "치우다", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v41.mp3" },
    { id: "v42", vi: "nền tảng văn hóa", kr: "문화적 배경", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v42.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-잖아요' & '-아/어 놓다' (15 thẻ — mặt trước ẩn quy tắc)
  grammar: [
    {
      id: "g01",
      branch: "janayo",
      branchLabel: "Nhắc điều đã biết -잖아요",
      prompt: "Đêm đừng chạy máy giặt. Ồn ào lắm mà. (시끄럽다)",
      answer: "밤에는 세탁기를 돌리지 마세요. 시끄럽잖아요.",
      note: "Gắn trực tiếp -잖아요 sau gốc tính từ 시끄럽다.",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: "g02",
      branch: "janayo",
      branchLabel: "Nhắc điều đã biết -잖아요",
      prompt: "Lát nữa hãy ra ngoài nhé? Giờ tan làm đông người mà. (많다)",
      answer: "좀 이따 나갈까요? 퇴근 시간에는 사람이 많잖아요.",
      note: "Gắn -잖아요 sau gốc 많다.",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: "g03",
      branch: "janayo",
      branchLabel: "Nhắc điều đã biết -잖아요",
      prompt: "Lúc nãy tổ trưởng vào kho rồi mà. (가시다)",
      answer: "아까 반장님이 창고에 가셨잖아요.",
      note: "Quá khứ -셨- kết hợp -잖아요.",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: "g04",
      branch: "janayo",
      branchLabel: "Nhắc điều đã biết -잖아요",
      prompt: "Phải chuẩn bị thêm đồ ăn. Hôm nay đông khách mà. (많다)",
      answer: "음식을 더 준비해야 돼요. 오늘은 손님이 많잖아요.",
      note: "Gắn -잖아요 sau 많다.",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: "g05",
      branch: "janayo",
      branchLabel: "Nhắc điều đã biết -잖아요",
      prompt: "Hãy mặc quần áo ấm vào. Trời lạnh mà. (춥다)",
      answer: "옷을 따뜻하게 입으세요. 날씨가 춥잖아요.",
      note: "Gắn trực tiếp -잖아요 sau gốc 춥다.",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: "g06",
      branch: "janayo",
      branchLabel: "Nhắc điều đã biết -잖아요",
      prompt: "Không được đâu. Có phòng nấu ăn chung mà. (있다)",
      answer: "안 돼요. 공용 조리실이 있잖아요.",
      note: "Gắn -잖아요 sau 있다.",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: "g07",
      branch: "janayo",
      branchLabel: "Nhắc điều đã biết -잖아요",
      prompt: "Nghỉ sớm đi. Sáng sớm đi làm mà. (출근하다)",
      answer: "얼른 쉬세요. 아침 일찍 출근하잖아요.",
      note: "Gắn -잖아요 sau 출근하다.",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: "g08",
      branch: "janayo",
      branchLabel: "Nhắc điều đã biết -잖아요",
      prompt: "Nếu đến muộn thì phải gọi điện, đúng không? (되다)",
      answer: "늦으면 전화해야 되잖아요?",
      note: "Dùng câu hỏi -잖아요? để tìm sự đồng tình.",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: "g09",
      branch: "nohda",
      branchLabel: "Làm sẵn -아/어 놓다",
      prompt: "Sau khi ăn cơm tôi đã lau sẵn bàn ăn rồi. (닦다)",
      answer: "밥을 먹은 후에 식탁을 닦아 놓았어요.",
      note: "닦다 có nguyên âm ㅏ → + 아 놓았어요.",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: "g10",
      branch: "nohda",
      branchLabel: "Làm sẵn -아/어 놓다",
      prompt: "Ăn xong hãy mở sẵn cửa sổ nhé. (열다)",
      answer: "식사 후에는 창문을 좀 열어 놓으세요.",
      note: "열다 có nguyên âm ㅕ → + 어 놓으세요.",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: "g11",
      branch: "nohda",
      branchLabel: "Làm sẵn -아/어 놓다",
      prompt: "Tôi đã đặt sẵn vé máy bay để về quê rồi. (예약하다)",
      answer: "고향에 가려고 비행기 표를 예약해 놓았어요.",
      note: "Đuôi 하다 → 해 놓았어요.",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: "g12",
      branch: "nohda",
      branchLabel: "Làm sẵn -아/어 놓다",
      prompt: "Tôi đã mua sẵn giấy vệ sinh và bột giặt rồi. (사다)",
      answer: "휴지하고 세제를 사 놓았어요.",
      note: "사다 lược ㅏ trùng → 사 놓았어요.",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: "g13",
      branch: "nohda",
      branchLabel: "Làm sẵn -아/어 놓다",
      prompt: "Tôi đã cho sẵn đồ bảo hộ của Carlo vào trong túi rồi. (넣다)",
      answer: "칼로 씨 작업복은 가방 안에 넣어 놓았어요.",
      note: "넣다 có nguyên âm ㅓ → + 어 놓았어요.",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: "g14",
      branch: "nohda",
      branchLabel: "Làm sẵn -아/어 놓다",
      prompt: "Bên ngoài nhiều bụi nên tôi đã đóng sẵn cửa sổ rồi. (닫다)",
      answer: "밖에 먼지가 많아서 창문을 닫아 놓았어요.",
      note: "닫다 có nguyên âm ㅏ → + 아 놓았어요.",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: "g15",
      branch: "nohda",
      branchLabel: "Làm sẵn -아/어 놓다",
      prompt: "Hôm nay tôi đến sớm nên đã dọn dẹp sẵn xưởng rồi. (청소하다)",
      answer: "오늘 좀 일찍 와서 작업장을 청소해 놓았어요.",
      note: "Đuôi 하다 → 해 놓았어요.",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: BẪY CHIA ĐUÔI '-아/어/해 놓다' (14 câu — câu 12 đổi sang 담다 tự nhiên hơn)
  particles: [
    {
      id: 1,
      sentence: "구내식당 식권을 미리 ( ? ).",
      hintVi: "사다",
      options: ["-아 놓다", "-어 놓다", "-해 놓다"],
      answer: "-아 놓다",
      explanation: "사다 lược ㅏ trùng → 사 놓았어요."
    },
    {
      id: 2,
      sentence: "식사 후에는 창문을 좀 ( ? ).",
      hintVi: "열다",
      options: ["-아 놓다", "-어 놓다", "-해 놓다"],
      answer: "-어 놓다",
      explanation: "열다 có nguyên âm ㅕ → 열어 놓았어요."
    },
    {
      id: 3,
      sentence: "밥을 먹은 후에 식탁을 깨끗하게 ( ? ).",
      hintVi: "닦다",
      options: ["-아 놓다", "-어 놓다", "-해 놓다"],
      answer: "-아 놓다",
      explanation: "닦다 có nguyên âm ㅏ → 닦아 놓았어요."
    },
    {
      id: 4,
      sentence: "고향에 가려고 비행기 표를 ( ? ).",
      hintVi: "예약하다",
      options: ["-아 놓다", "-어 놓다", "-해 놓다"],
      answer: "-해 놓다",
      explanation: "예약하다 → 예약해 놓았어요."
    },
    {
      id: 5,
      sentence: "작업복을 가방 안에 ( ? ).",
      hintVi: "넣다",
      options: ["-아 놓다", "-어 놓다", "-해 놓다"],
      answer: "-어 놓다",
      explanation: "넣다 có nguyên âm ㅓ → 넣어 놓았어요."
    },
    {
      id: 6,
      sentence: "밖에 먼지가 많아서 창문을 ( ? ).",
      hintVi: "닫다",
      options: ["-아 놓다", "-어 놓다", "-해 놓다"],
      answer: "-아 놓다",
      explanation: "닫다 có nguyên âm ㅏ → 닫아 놓았어요."
    },
    {
      id: 7,
      sentence: "오늘 좀 일찍 와서 작업장을 ( ? ).",
      hintVi: "청소하다",
      options: ["-아 놓다", "-어 놓다", "-해 놓다"],
      answer: "-해 놓다",
      explanation: "청소하다 → 청소해 놓았어요."
    },
    {
      id: 8,
      sentence: "식당 아주머니가 식단표를 게시판에 ( ? ).",
      hintVi: "붙이다",
      options: ["-아 놓다", "-어 놓다", "-해 놓다"],
      answer: "-어 놓다",
      explanation: "붙이다 → 붙여 놓았어요."
    },
    {
      id: 9,
      sentence: "오늘 점심은 맛있는 불고기를 ( ? ).",
      hintVi: "준비하다",
      options: ["-아 놓다", "-어 놓다", "-해 놓다"],
      answer: "-해 놓다",
      explanation: "준비하다 → 준비해 놓았어요."
    },
    {
      id: 10,
      sentence: "다른 사람을 위해 자리를 깨끗이 ( ? ).",
      hintVi: "치우다",
      options: ["-아 놓다", "-어 놓다", "-해 놓다"],
      answer: "-어 놓다",
      explanation: "치우다 → 치워 놓았어요."
    },
    {
      id: 11,
      sentence: "창고에 물건을 많이 ( ? ).",
      hintVi: "쌓다",
      options: ["-아 놓다", "-어 놓다", "-해 놓다"],
      answer: "-아 놓다",
      explanation: "쌓다 có nguyên âm ㅏ → 쌓아 놓았어요."
    },
    {
      id: 12,
      sentence: "반찬을 그릇에 ( ? ).",
      hintVi: "담다",
      options: ["-아 놓다", "-어 놓다", "-해 놓다"],
      answer: "-아 놓다",
      explanation: "담다 có nguyên âm ㅏ → 담아 놓았어요."
    },
    {
      id: 13,
      sentence: "작업 도구를 상자 안에 ( ? ).",
      hintVi: "정리하다",
      options: ["-아 놓다", "-어 놓다", "-해 놓다"],
      answer: "-해 놓다",
      explanation: "정리하다 → 정리해 놓았어요."
    },
    {
      id: 14,
      sentence: "메모지에 전화번호를 ( ? ).",
      hintVi: "적다",
      options: ["-아 놓다", "-어 놓다", "-해 놓다"],
      answer: "-어 놓다",
      explanation: "적다 có nguyên âm ㅓ → 적어 놓았어요."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT — Câu 1–2 dùng 4 hình SVG trực tiếp)
  reading: [
    {
      id: 1,
      type: "Chọn hình đúng (Trang 34)",
      prompt: "[1~2] 다음 내용과 관계있는 그림을 고르십시오.<br/><strong>퇴식구입니다.</strong>",
      passage: "",
      imageChoices: [
        "./assets/images/q1_1_baesikdae.jpg",
        "./assets/images/q1_2_toesikgu.jpg",
        "./assets/images/q1_3_jorisil.jpg",
        "./assets/images/q1_4_siksudae.jpg"
      ],
      options: ["①", "②", "③", "④"],
      correctIndex: 1,
      explanation: "② 퇴식구 (nơi trả khay ăn) đúng. (① 배식대: quầy phát thức ăn; ③ 조리실: phòng nấu ăn; ④ 식수대: khu lấy nước uống)."
    },
    {
      id: 2,
      type: "Chọn hình đúng (Trang 34)",
      prompt: "[1~2] 다음 내용과 관계있는 그림을 고르십시오.<br/><strong>그릇에 반찬을 담고 있습니다.</strong>",
      passage: "",
      imageChoices: [
        "./assets/images/q2_1_damda.jpg",
        "./assets/images/q2_2_cook_soup.jpg",
        "./assets/images/q2_3_wipe_table.jpg",
        "./assets/images/q2_4_eat_meal.jpg"
      ],
      options: ["①", "②", "③", "④"],
      correctIndex: 0,
      explanation: "① đúng — đang múc/gắp món ăn kèm vào bát (그릇에 반찬을 담고 있습니다)."
    },
    {
      id: 3,
      type: "Chọn câu đúng ngữ pháp (Trang 34)",
      prompt: "다음 중 밑줄 친 부분이 맞는 문장을 고르십시오.",
      passage: "",
      options: [
        "① 기차표를 <u>예약해 놓았어요</u>.",
        "② 구내식당 식권을 <u>사아 놓았어요</u>.",
        "③ 식사 후에 창문을 <u>열아 놓았어요</u>.",
        "④ 밥을 먹기 전에 식탁을 <u>닦어 놓았어요</u>."
      ],
      correctIndex: 0,
      explanation: "① 예약해 놓았어요 đúng (예약하다 → 예약해 놓았어요). Sai: ② 사아 → 사; ③ 열아 → 열어; ④ 닦어 → 닦아."
    },
    {
      id: 4,
      type: "Điền vào chỗ trống (Trang 34)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "여러 사람이 함께 생활하는 기숙사에서는 규칙을 잘 ( &nbsp;&nbsp;&nbsp;&nbsp; ) 다른 사람들에게 피해를 주면 안 됩니다.",
      options: [
        "① 보내야 합니다",
        "② 치워야 합니다",
        "③ 지켜야 합니다",
        "④ 사용해야 합니다"
      ],
      correctIndex: 2,
      explanation: "③ 지켜야 합니다 (phải tuân thủ) đúng — ở ký túc xá chung phải tuân thủ nội quy để không làm phiền người khác."
    },
    {
      id: 5,
      type: "Đọc hiểu đoạn văn (Trang 34)",
      prompt: "다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "휴게실은 여러 사람이 함께 이용하는 공간이므로 이어폰을 끼지 않고 스마트폰으로 방송을 보면 안 됩니다. 그리고 사람이 없을 때는 전등과 냉·난방기를 꺼야 합니다. 기숙사에서도 지켜야 할 규칙이 있습니다. 늦은 시간에는 방에서 텔레비전을 볼 때 소리를 작게 하고 세탁실과 샤워실은 사용하지 않는 것이 좋습니다.",
      vocab: [
        { kr: "휴게실", vi: "phòng nghỉ" },
        { kr: "공간", vi: "không gian" },
        { kr: "이어폰을 끼다", vi: "đeo tai nghe" },
        { kr: "전등", vi: "đèn điện" },
        { kr: "냉·난방기", vi: "máy điều hòa nóng lạnh" },
        { kr: "소리를 작게 하다", vi: "giảm nhỏ âm thanh" }
      ],
      translation: "Phòng nghỉ là không gian nhiều người cùng sử dụng nên không được xem chương trình trên điện thoại mà không đeo tai nghe. Và khi không có người thì phải tắt đèn và máy điều hòa nóng lạnh. Trong ký túc xá cũng có nội quy cần tuân thủ. Vào giờ muộn, khi xem TV trong phòng hãy vặn nhỏ âm lượng và không nên sử dụng phòng giặt, phòng tắm.",
      options: [
        "① 기숙사 방에서는 큰 소리로 텔레비전을 봐도 됩니다.",
        "② 기숙사에서는 늦은 시간에 세탁실을 사용해야 합니다.",
        "③ 다른 사람을 위해 휴게실의 불은 항상 켜 두어야 합니다.",
        "④ 휴게실에서 스마트폰을 사용할 때는 이어폰을 껴야 합니다."
      ],
      correctIndex: 3,
      explanation: "④ đúng — khớp câu đầu đoạn văn: 이어폰을 끼지 않고 스마트폰으로 방송을 보면 안 됩니다 (phải đeo tai nghe khi xem trên điện thoại)."
    },
    {
      id: 6,
      type: "Câu mở rộng (-잖아요)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "밤에는 세탁기를 돌리지 마세요. 다른 사람들이 자니까 ( &nbsp;&nbsp;&nbsp;&nbsp; ).",
      options: [
        "① 시끄럽잖아요",
        "② 시끄럽지 않아요",
        "③ 조용하잖아요",
        "④ 편하잖아요"
      ],
      correctIndex: 0,
      explanation: "① 시끄럽잖아요 (ồn ào lắm mà) đúng — lý do ban đêm không nên chạy máy giặt."
    },
    {
      id: 7,
      type: "Câu mở rộng (-아/어 놓다)",
      prompt: "다음 중 문법적으로 맞는 문장을 고르십시오.",
      passage: "",
      options: [
        "① 식권을 미리 사 놓았어요.",
        "② 식권을 미리 사아 놓았어요.",
        "③ 창문을 닫어 놓았어요.",
        "④ 작업복을 가방에 넣아 놓았어요."
      ],
      correctIndex: 0,
      explanation: "① 사 놓았어요 đúng (사다 lược ㅏ trùng). Sai: ② 사아 → 사; ③ 닫어 → 닫아; ④ 넣아 → 넣어."
    },
    {
      id: 8,
      type: "Câu mở rộng (구내식당)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "밥을 다 먹은 후에 식판을 ( &nbsp;&nbsp;&nbsp;&nbsp; )에 놓으세요.",
      options: [
        "① 퇴식구",
        "② 식수대",
        "③ 식단표",
        "④ 조리실"
      ],
      correctIndex: 0,
      explanation: "① 퇴식구 (nơi trả khay ăn) đúng — ăn xong phải mang khay ăn ra đặt ở 퇴식구."
    }
  ]
};
