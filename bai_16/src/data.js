const LESSON_DATA = {
  meta: {
    lessonNumber: 16,
    titleKr: "집 구하기",
    titleVi: "Tìm nhà",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai16",
    pdfPath: "./assets/pdf/Dap_an_Bai_16_EPS.pdf"
  },

  // TAB 1: LUYỆN NGHE NHÀ Ở & MÔI TRƯỜNG SỐNG (12 câu trắc nghiệm 4 đáp án)
  listening: [
    {
      id: 1,
      level: "Nghe phân biệt: Thuê nhà",
      audio: "./assets/audio/q01.mp3",
      transcript: "월세",
      translation: "tiền thuê nhà hàng tháng",
      answer: "월세",
      options: ["월세", "보증금", "계약금", "월급"],
      correctIndex: 0,
      explanation: "월세 nghĩa là tiền thuê nhà trả hàng tháng, khác với 보증금 (tiền đặt cọc)."
    },
    {
      id: 2,
      level: "Nghe phân biệt: Thuê nhà",
      audio: "./assets/audio/q02.mp3",
      transcript: "보증금",
      translation: "tiền đặt cọc",
      answer: "보증금",
      options: ["월세", "보증금", "계약금", "월급"],
      correctIndex: 1,
      explanation: "보증금 nghĩa là tiền đặt cọc lớn khi thuê nhà."
    },
    {
      id: 3,
      level: "Nghe phân biệt: Thuê nhà",
      audio: "./assets/audio/q03.mp3",
      transcript: "계약금",
      translation: "tiền đặt cọc giữ chỗ",
      answer: "계약금",
      options: ["보증금", "월세", "계약금", "세금"],
      correctIndex: 2,
      explanation: "계약금 nghĩa là tiền đặt cọc giữ chỗ khi ký hợp đồng."
    },
    {
      id: 4,
      level: "Nghe phân biệt: Loại hình nhà ở",
      audio: "./assets/audio/q04.mp3",
      transcript: "오피스텔",
      translation: "căn hộ kết hợp văn phòng",
      answer: "오피스텔",
      options: ["아파트", "기숙사", "고시원", "오피스텔"],
      correctIndex: 3,
      explanation: "오피스텔 là căn hộ kết hợp văn phòng."
    },
    {
      id: 5,
      level: "Nghe phân biệt: Loại hình nhà ở",
      audio: "./assets/audio/q05.mp3",
      transcript: "고시원",
      translation: "phòng trọ siêu nhỏ",
      answer: "고시원",
      options: ["고시원", "기숙사", "원룸", "주택"],
      correctIndex: 0,
      explanation: "고시원 là phòng trọ siêu nhỏ thường dành cho sinh viên hoặc người đi làm."
    },
    {
      id: 6,
      level: "Nghe phân biệt: Môi trường sống",
      audio: "./assets/audio/q06.mp3",
      transcript: "넓다",
      translation: "rộng rãi",
      answer: "넓다",
      options: ["좁다", "넓다", "많다", "낮다"],
      correctIndex: 1,
      explanation: "넓다 nghĩa là rộng rãi, trái nghĩa với 좁다 (chật hẹp)."
    },
    {
      id: 7,
      level: "Nghe phân biệt: Môi trường sống",
      audio: "./assets/audio/q07.mp3",
      transcript: "좁다",
      translation: "chật hẹp",
      answer: "좁다",
      options: ["넓다", "좋다", "좁다", "덥다"],
      correctIndex: 2,
      explanation: "좁다 nghĩa là chật hẹp, mở đầu bằng phụ âm ㅈ."
    },
    {
      id: 8,
      level: "Nghe phân biệt: Môi trường sống",
      audio: "./assets/audio/q08.mp3",
      transcript: "조용하다",
      translation: "yên tĩnh",
      answer: "조용하다",
      options: ["시끄럽다", "깨끗하다", "편리하다", "조용하다"],
      correctIndex: 3,
      explanation: "조용하다 nghĩa là yên tĩnh, trái nghĩa với 시끄럽다 (ồn ào)."
    },
    {
      id: 9,
      level: "Nghe phân biệt: Môi trường sống",
      audio: "./assets/audio/q09.mp3",
      transcript: "시끄럽다",
      translation: "ồn ào",
      answer: "시끄럽다",
      options: ["시끄럽다", "조용하다", "더럽다", "부끄럽다"],
      correctIndex: 0,
      explanation: "시끄럽다 nghĩa là ồn ào."
    },
    {
      id: 10,
      level: "Nghe phân biệt: Môi trường sống",
      audio: "./assets/audio/q10.mp3",
      transcript: "깨끗하다",
      translation: "sạch sẽ",
      answer: "깨끗하다",
      options: ["더럽다", "깨끗하다", "조용하다", "부족하다"],
      correctIndex: 1,
      explanation: "깨끗하다 nghĩa là sạch sẽ, trái nghĩa với 더럽다 (bẩn thỉu)."
    },
    {
      id: 11,
      level: "Nghe phân biệt: Môi trường sống",
      audio: "./assets/audio/q11.mp3",
      transcript: "편리하다",
      translation: "tiện lợi",
      answer: "편리하다",
      options: ["불편하다", "편하다", "편리하다", "피곤하다"],
      correctIndex: 2,
      explanation: "편리하다 nghĩa là tiện lợi, trái nghĩa với 불편하다 (bất tiện)."
    },
    {
      id: 12,
      level: "Nghe phân biệt: Môi trường sống",
      audio: "./assets/audio/q12.mp3",
      transcript: "부족하다",
      translation: "thiếu thốn",
      answer: "부족하다",
      options: ["많다", "편하다", "복잡하다", "부족하다"],
      correctIndex: 3,
      explanation: "부족하다 nghĩa là thiếu thốn, trái nghĩa với 많다 (nhiều)."
    }
  ],

  // TAB 2: FLASHCARD NHÀ Ở, MÔI TRƯỜNG SỐNG & TỪ VỰNG EPS (47 thẻ đơn lẻ, 1 thẻ = 1 từ)
  vocab: [
    // Nhóm 1 (blue): Loại hình nhà ở & Thuê nhà (19 thẻ)
    { id: "v01", korean: "아파트", meaning: "chung cư cao tầng", group: "blue", groupLabel: "Loại hình nhà ở & Thuê nhà", audio: "./assets/audio/v01.mp3" },
    { id: "v02", korean: "빌라", meaning: "chung cư nhỏ / nhà nhiều hộ", group: "blue", groupLabel: "Loại hình nhà ở & Thuê nhà", audio: "./assets/audio/v02.mp3" },
    { id: "v03", korean: "주택", meaning: "nhà riêng / nhà biệt lập", group: "blue", groupLabel: "Loại hình nhà ở & Thuê nhà", audio: "./assets/audio/v03.mp3" },
    { id: "v04", korean: "오피스텔", meaning: "căn hộ kết hợp văn phòng", group: "blue", groupLabel: "Loại hình nhà ở & Thuê nhà", audio: "./assets/audio/v04.mp3" },
    { id: "v05", korean: "기숙사", meaning: "ký túc xá", group: "blue", groupLabel: "Loại hình nhà ở & Thuê nhà", audio: "./assets/audio/v05.mp3" },
    { id: "v06", korean: "원룸", meaning: "phòng trọ khép kín (studio)", group: "blue", groupLabel: "Loại hình nhà ở & Thuê nhà", audio: "./assets/audio/v06.mp3" },
    { id: "v07", korean: "고시원", meaning: "phòng trọ nhỏ", group: "blue", groupLabel: "Loại hình nhà ở & Thuê nhà", audio: "./assets/audio/v07.mp3" },
    { id: "v08", korean: "부동산에 가다", meaning: "đến văn phòng môi giới nhà đất", group: "blue", groupLabel: "Loại hình nhà ở & Thuê nhà", audio: "./assets/audio/v08.mp3" },
    { id: "v09", korean: "집을 알아보다", meaning: "tìm hiểu thông tin nhà", group: "blue", groupLabel: "Loại hình nhà ở & Thuê nhà", audio: "./assets/audio/v09.mp3" },
    { id: "v10", korean: "집을 보다", meaning: "đi xem nhà trực tiếp", group: "blue", groupLabel: "Loại hình nhà ở & Thuê nhà", audio: "./assets/audio/v10.mp3" },
    { id: "v11", korean: "계약하다", meaning: "ký hợp đồng thuê nhà", group: "blue", groupLabel: "Loại hình nhà ở & Thuê nhà", audio: "./assets/audio/v11.mp3" },
    { id: "v12", korean: "계약금을 내다", meaning: "nộp tiền đặt cọc giữ chỗ", group: "blue", groupLabel: "Loại hình nhà ở & Thuê nhà", audio: "./assets/audio/v12.mp3" },
    { id: "v13", korean: "이사하다", meaning: "chuyển nhà", group: "blue", groupLabel: "Loại hình nhà ở & Thuê nhà", audio: "./assets/audio/v13.mp3" },
    { id: "v14", korean: "월세", meaning: "tiền thuê nhà hàng tháng", group: "blue", groupLabel: "Loại hình nhà ở & Thuê nhà", audio: "./assets/audio/v14.mp3" },
    { id: "v15", korean: "보증금", meaning: "tiền đặt cọc", group: "blue", groupLabel: "Loại hình nhà ở & Thuê nhà", audio: "./assets/audio/v15.mp3" },
    { id: "v16", korean: "구하다", meaning: "tìm kiếm", group: "blue", groupLabel: "Loại hình nhà ở & Thuê nhà", audio: "./assets/audio/v16.mp3" },
    { id: "v17", korean: "계약금", meaning: "tiền đặt cọc giữ chỗ", group: "blue", groupLabel: "Loại hình nhà ở & Thuê nhà", audio: "./assets/audio/v17.mp3" },
    { id: "v18", korean: "부탁", meaning: "sự nhờ vả", group: "blue", groupLabel: "Loại hình nhà ở & Thuê nhà", audio: "./assets/audio/v18.mp3" },
    { id: "v19", korean: "끝나다", meaning: "kết thúc, hết hạn", group: "blue", groupLabel: "Loại hình nhà ở & Thuê nhà", audio: "./assets/audio/v19.mp3" },

    // Nhóm 2 (green): Môi trường sống (16 thẻ)
    { id: "v20", korean: "넓다", meaning: "rộng rãi", group: "green", groupLabel: "Môi trường sống", audio: "./assets/audio/v20.mp3" },
    { id: "v21", korean: "좁다", meaning: "chật hẹp", group: "green", groupLabel: "Môi trường sống", audio: "./assets/audio/v21.mp3" },
    { id: "v22", korean: "깨끗하다", meaning: "sạch sẽ", group: "green", groupLabel: "Môi trường sống", audio: "./assets/audio/v22.mp3" },
    { id: "v23", korean: "더럽다", meaning: "bẩn thỉu", group: "green", groupLabel: "Môi trường sống", audio: "./assets/audio/v23.mp3" },
    { id: "v24", korean: "조용하다", meaning: "yên tĩnh", group: "green", groupLabel: "Môi trường sống", audio: "./assets/audio/v24.mp3" },
    { id: "v25", korean: "시끄럽다", meaning: "ồn ào", group: "green", groupLabel: "Môi trường sống", audio: "./assets/audio/v25.mp3" },
    { id: "v26", korean: "편리하다", meaning: "tiện lợi", group: "green", groupLabel: "Môi trường sống", audio: "./assets/audio/v26.mp3" },
    { id: "v27", korean: "불편하다", meaning: "bất tiện", group: "green", groupLabel: "Môi trường sống", audio: "./assets/audio/v27.mp3" },
    { id: "v28", korean: "좋다", meaning: "tốt, đẹp", group: "green", groupLabel: "Môi trường sống", audio: "./assets/audio/v28.mp3" },
    { id: "v29", korean: "나쁘다", meaning: "xấu, tệ", group: "green", groupLabel: "Môi trường sống", audio: "./assets/audio/v29.mp3" },
    { id: "v30", korean: "많다", meaning: "nhiều", group: "green", groupLabel: "Môi trường sống", audio: "./assets/audio/v30.mp3" },
    { id: "v31", korean: "부족하다", meaning: "thiếu thốn", group: "green", groupLabel: "Môi trường sống", audio: "./assets/audio/v31.mp3" },
    { id: "v32", korean: "교통", meaning: "giao thông", group: "green", groupLabel: "Môi trường sống", audio: "./assets/audio/v32.mp3" },
    { id: "v33", korean: "편하다", meaning: "thoải mái, tiện lợi", group: "green", groupLabel: "Môi trường sống", audio: "./assets/audio/v33.mp3" },
    { id: "v34", korean: "집", meaning: "nhà", group: "green", groupLabel: "Môi trường sống", audio: "./assets/audio/v34.mp3" },
    { id: "v35", korean: "방", meaning: "phòng", group: "green", groupLabel: "Môi trường sống", audio: "./assets/audio/v35.mp3" },

    // Nhóm 3 (orange): Từ vựng EPS bổ sung (12 thẻ)
    { id: "v36", korean: "주거 형태", meaning: "loại hình nhà ở", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v36.mp3" },
    { id: "v37", korean: "보안 시스템", meaning: "hệ thống an ninh / bảo mật", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v37.mp3" },
    { id: "v38", korean: "편의 시설", meaning: "tiện ích xung quanh", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v38.mp3" },
    { id: "v39", korean: "1인 가구", meaning: "hộ gia đình 1 người", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v39.mp3" },
    { id: "v40", korean: "단독 주택", meaning: "nhà ở riêng lẻ / nhà biệt lập", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v40.mp3" },
    { id: "v41", korean: "전원주택", meaning: "nhà vườn / nhà ngoại ô", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v41.mp3" },
    { id: "v42", korean: "다세대주택", meaning: "nhà tập thể nhiều hộ", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v42.mp3" },
    { id: "v43", korean: "가전제품", meaning: "thiết bị điện gia dụng", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v43.mp3" },
    { id: "v44", korean: "구비되어 있다", meaning: "được trang bị sẵn", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v44.mp3" },
    { id: "v45", korean: "전망", meaning: "tầm nhìn, cảnh quan", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v45.mp3" },
    { id: "v46", korean: "지상 주차장", meaning: "bãi đỗ xe mặt đất", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v46.mp3" },
    { id: "v47", korean: "공사하다", meaning: "thi công, sửa chữa công trình", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v47.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-고 싶다' & '-지만' (15 thẻ — ẩn gợi ý quy tắc ở mặt trước)
  grammar: [
    {
      id: "g01",
      branch: "wish1",
      branchColor: "blue",
      branchLabel: "-고 싶다 (Ngôi 1, 2)",
      promptVi: "Tôi muốn sống ở phòng trọ khép kín. (살다)",
      korean: "원룸에서 살고 싶어요.",
      note: "Chủ ngữ ngôi 1 -> dùng -고 싶어요.",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: "g02",
      branch: "wish1",
      branchColor: "blue",
      branchLabel: "-고 싶다 (Ngôi 1, 2)",
      promptVi: "Cuối tuần tôi muốn nghỉ ngơi ở nhà. (쉬다)",
      korean: "주말에 집에서 쉬고 싶어요.",
      note: "Chủ ngữ ngôi 1 -> dùng -고 싶어요.",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: "g03",
      branch: "wish1",
      branchColor: "blue",
      branchLabel: "-고 싶다 (Ngôi 1, 2)",
      promptVi: "Tôi muốn tìm căn nhà có tiền cọc rẻ. (구하다)",
      korean: "보증금이 싼 집을 구하고 싶어요.",
      note: "Chủ ngữ ngôi 1 -> dùng -고 싶어요.",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: "g04",
      branch: "wish1",
      branchColor: "blue",
      branchLabel: "-고 싶다 (Ngôi 1, 2)",
      promptVi: "Bạn muốn sống ở đâu? (살다)",
      korean: "어디에서 살고 싶어요?",
      note: "Câu hỏi ngôi 2 -> dùng -고 싶어요.",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: "g05",
      branch: "wish3",
      branchColor: "orange",
      branchLabel: "-고 싶어 하다 (Ngôi 3)",
      promptVi: "Vợ tôi muốn sống ở quê hương. (살다)",
      korean: "아내는 고향에서 살고 싶어 해요.",
      note: "Chủ ngữ ngôi 3 -> dùng -고 싶어 해요.",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: "g06",
      branch: "wish3",
      branchColor: "orange",
      branchLabel: "-고 싶어 하다 (Ngôi 3)",
      promptVi: "Jaya muốn chuyển nhà vì tiền thuê đắt. (이사하다)",
      korean: "자야 씨는 월세가 비싸서 이사하고 싶어 해요.",
      note: "Chủ ngữ ngôi 3 -> dùng -고 싶어 해요.",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: "g07",
      branch: "wish3",
      branchColor: "orange",
      branchLabel: "-고 싶어 하다 (Ngôi 3)",
      promptVi: "Em trai tôi muốn đi xem nhà vào buổi tối. (집을 보다)",
      korean: "동생은 저녁에 집을 보고 싶어 해요.",
      note: "Chủ ngữ ngôi 3 -> dùng -고 싶어 해요.",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: "g08",
      branch: "jiman",
      branchColor: "green",
      branchLabel: "Liên từ -지만",
      promptVi: "Phòng hơi chật nhưng sạch sẽ. (좁다)",
      korean: "방이 좁지만 깨끗해요.",
      note: "Nối hai vế đối lập bằng -지만.",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: "g09",
      branch: "jiman",
      branchColor: "green",
      branchLabel: "Liên từ -지만",
      promptVi: "Nhà tôi tiền thuê đắt nhưng tầm nhìn đẹp. (비싸다)",
      korean: "우리 집은 월세가 비싸지만 전망이 좋아요.",
      note: "Gắn -지만 trực tiếp sau gốc tính từ.",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: "g10",
      branch: "jiman",
      branchColor: "green",
      branchLabel: "Liên từ -지만",
      promptVi: "Giao thông bất tiện nhưng tầm nhìn đẹp. (불편하다)",
      korean: "교통이 불편하지만 전망이 좋아요.",
      note: "Gắn -지만 trực tiếp sau gốc tính từ.",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: "g11",
      branch: "jiman",
      branchColor: "green",
      branchLabel: "Liên từ -지만",
      promptVi: "Phòng ký túc xá yên tĩnh nhưng văn phòng ồn ào. (조용하다)",
      korean: "기숙사 방은 조용하지만 사무실은 시끄러워요.",
      note: "Nối hai vế đối lập bằng -지만.",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: "g12",
      branch: "jiman",
      branchColor: "green",
      branchLabel: "Liên từ -지만",
      promptVi: "Từ ký túc xá ra cửa hàng tiện lợi gần nhưng chợ thì xa. (가깝다)",
      korean: "기숙사에서 편의점은 가깝지만 시장은 멀어요.",
      note: "Gắn -지만 trực tiếp sau gốc tính từ.",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: "g13",
      branch: "jiman",
      branchColor: "green",
      branchLabel: "Liên từ -지만",
      promptVi: "Hôm qua bận nhưng hôm nay rảnh. (바쁘다)",
      korean: "어제는 바빴지만 오늘은 한가해요.",
      note: "Chia quá khứ trực tiếp trước -지만.",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: "g14",
      branch: "jiman",
      branchColor: "green",
      branchLabel: "Liên từ -지만",
      promptVi: "Dù là Chủ nhật nhưng tôi phải đi làm. (일요일이다)",
      korean: "일요일이지만 출근해야 돼요.",
      note: "Danh từ + 이지만.",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: "g15",
      branch: "jiman",
      branchColor: "green",
      branchLabel: "Liên từ -지만",
      promptVi: "Ga tàu điện ngầm xa nhưng trạm xe buýt gần. (멀다)",
      korean: "지하철역은 멀지만 버스 정류장은 가까워요.",
      note: "Gắn -지만 trực tiếp sau gốc tính từ.",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: BẪY CHỦ NGỮ '-고 싶다' vs '-고 싶어 하다' (14 câu, 2 nút chọn lớn)
  particles: [
    { id: 1, sentence: "저는 원룸에서 살( ? ).", options: ["-고 싶다", "-고 싶어 하다"], answer: "-고 싶다", explanation: "Chủ ngữ ngôi 1 저는 -> dùng -고 싶다 (저는 원룸에서 살고 싶어요)." },
    { id: 2, sentence: "아내는 고향에서 살( ? ).", options: ["-고 싶다", "-고 싶어 하다"], answer: "-고 싶어 하다", explanation: "Chủ ngữ ngôi 3 아내는 -> dùng -고 싶어 하다 (아내는 고향에서 살고 싶어 해요)." },
    { id: 3, sentence: "주말에 집에서 쉬( ? ).", options: ["-고 싶다", "-고 싶어 하다"], answer: "-고 싶다", explanation: "Ngôi 1 tự nói về mong muốn của mình -> dùng -고 싶다 (주말에 집에서 쉬고 싶어요)." },
    { id: 4, sentence: "프엉 씨는 어디에서 살( ? )?", options: ["-고 싶다", "-고 싶어 하다"], answer: "-고 싶다", explanation: "Câu hỏi trực tiếp ngôi 2 -> dùng -고 싶다 (프엉 씨는 어디에서 살고 싶어요?)." },
    { id: 5, sentence: "자야 씨는 월세가 비싸서 이사하( ? ).", options: ["-고 싶다", "-고 싶어 하다"], answer: "-고 싶어 하다", explanation: "Chủ ngữ ngôi 3 자야 씨는 -> dùng -고 싶어 하다 (자야 씨는 월세가 비싸서 이사하고 싶어 해요)." },
    { id: 6, sentence: "동생은 아파트에서 살( ? ).", options: ["-고 싶다", "-고 싶어 하다"], answer: "-고 싶어 하다", explanation: "Chủ ngữ ngôi 3 동생은 -> dùng -고 싶어 하다 (동생은 아파트에서 살고 싶어 해요)." },
    { id: 7, sentence: "보증금이 싼 집을 구하( ? ).", options: ["-고 싶다", "-고 싶어 하다"], answer: "-고 싶다", explanation: "Ngôi 1 nói về mong muốn của mình -> dùng -고 싶다 (보증금이 싼 집을 구하고 싶어요)." },
    { id: 8, sentence: "친구는 한국 회사에서 일하( ? ).", options: ["-고 싶다", "-고 싶어 하다"], answer: "-고 싶어 하다", explanation: "Chủ ngữ ngôi 3 친구는 -> dùng -고 싶어 하다 (친구는 한국 회사에서 일하고 싶어 해요)." },
    { id: 9, sentence: "저녁에 부동산에 가서 집을 보( ? ).", options: ["-고 싶다", "-고 싶어 하다"], answer: "-고 싶다", explanation: "Ngôi 1 nói về mong muốn của mình -> dùng -고 싶다 (저녁에 부동산에 가서 집을 보고 싶어요)." },
    { id: 10, sentence: "칼로 씨는 조용한 주택을 알아보( ? ).", options: ["-고 싶다", "-고 싶어 하다"], answer: "-고 싶어 하다", explanation: "Chủ ngữ ngôi 3 칼로 씨는 -> dùng -고 싶어 하다 (칼로 씨는 조용한 주택을 알아보고 싶어 해요)." },
    { id: 11, sentence: "다음 주에 새 집으로 이사하( ? ).", options: ["-고 싶다", "-고 싶어 하다"], answer: "-고 싶다", explanation: "Ngôi 1 nói về mong muốn của mình -> dùng -고 싶다 (다음 주에 새 집으로 이사하고 싶어요)." },
    { id: 12, sentence: "마두 씨는 전망이 좋은 오피스텔을 구하( ? ).", options: ["-고 싶다", "-고 싶어 하다"], answer: "-고 싶어 하다", explanation: "Chủ ngữ ngôi 3 마두 씨는 -> dùng -고 싶어 하다 (마두 씨는 전망이 좋은 오피스텔을 구하고 싶어 해요)." },
    { id: 13, sentence: "오늘 저녁에 무슨 음식을 먹( ? )?", options: ["-고 싶다", "-고 싶어 하다"], answer: "-고 싶다", explanation: "Câu hỏi trực tiếp ngôi 2 -> dùng -고 싶다 (오늘 저녁에 무슨 음식을 먹고 싶어요?)." },
    { id: 14, sentence: "유수프 씨는 주말에 푹 쉬( ? ).", options: ["-고 싶다", "-고 싶어 하다"], answer: "-고 싶어 하다", explanation: "Chủ ngữ ngôi 3 유수프 씨는 -> dùng -고 싶어 하다 (유수프 씨는 주말에 푹 쉬고 싶어 해요)." }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      prompt: "1. 다음 단어와 반대말을 고르십시오.",
      box: "조용하다",
      options: [
        "① 크다",
        "② 나쁘다",
        "③ 시끄럽다",
        "④ 부족하다"
      ],
      correctIndex: 2,
      explanation: "조용하다 (yên tĩnh) trái nghĩa với ③ 시끄럽다 (ồn ào)."
    },
    {
      id: 2,
      prompt: "2. 다음 단어와 반대말을 고르십시오.",
      box: "넓다",
      options: [
        "① 많다",
        "② 좁다",
        "③ 깨끗하다",
        "④ 불편하다"
      ],
      correctIndex: 1,
      explanation: "넓다 (rộng rãi) trái nghĩa với ② 좁다 (chật hẹp)."
    },
    {
      id: 3,
      prompt: "3. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "다음 달에 원룸 계약이 끝납니다. 그래서 부동산에 가서 집을 ( ____ ).",
      options: [
        "① 소개해야 합니다",
        "② 청소해야 합니다",
        "③ 정리해야 합니다",
        "④ 알아봐야 합니다"
      ],
      correctIndex: 3,
      explanation: "Tháng sau hết hạn hợp đồng phòng trọ nên phải đến văn phòng môi giới tìm hiểu nhà -> ④ 알아봐야 합니다."
    },
    {
      id: 4,
      prompt: "4. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "집에서 지하철역이 가깝습니다. 그리고 편의 시설도 많아서 ( ____ ).",
      options: [
        "① 바쁩니다",
        "② 편리합니다",
        "③ 시원합니다",
        "④ 재미있습니다"
      ],
      correctIndex: 1,
      explanation: "Gần ga tàu điện ngầm và có nhiều tiện ích xung quanh nên rất tiện lợi -> ② 편리합니다."
    },
    {
      id: 5,
      prompt: "5. 다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "한국에서는 많은 사람들이 아파트에 살고 있습니다. 아파트는 근처에 편의 시설이 많아서 생활이 편리합니다. 그리고 보안 시스템이 잘 갖추어져 있어서 많은 한국 사람들이 좋아합니다. 한국에는 아파트 외에도 주택, 빌라, 원룸, 오피스텔 등 다양한 주거 형태가 있습니다. 최근에는 1인 가구가 증가하면서 원룸이나 오피스텔에 사는 젊은 사람들이 늘고 있습니다.",
      vocab: [
        { kr: "편의 시설", vi: "tiện ích xung quanh" },
        { kr: "생활이 편리하다", vi: "sinh hoạt tiện lợi" },
        { kr: "보안 시스템", vi: "hệ thống an ninh / bảo mật" },
        { kr: "갖추어져 있다", vi: "được trang bị sẵn" },
        { kr: "주거 형태", vi: "loại hình nhà ở" },
        { kr: "1인 가구", vi: "hộ gia đình 1 người" },
        { kr: "증가하다 / 늘다", vi: "tăng lên" },
        { kr: "감소하다 / 줄어들다", vi: "giảm đi" }
      ],
      translation: "Ở Hàn Quốc, có nhiều người đang sống trong chung cư (아파트). Chung cư có nhiều tiện ích xung quanh nên sinh hoạt rất tiện lợi. Ngoài ra, hệ thống an ninh được trang bị tốt nên nhiều người Hàn Quốc rất thích. Ở Hàn Quốc, ngoài chung cư còn có nhiều loại hình nhà ở đa dạng khác như nhà riêng (주택), nhà nhiều hộ (빌라), phòng trọ khép kín (원룸), căn hộ kết hợp văn phòng (오피스텔). Gần đây, khi số hộ gia đình 1 người tăng lên, người trẻ sống ở phòng trọ khép kín hoặc căn hộ văn phòng cũng đang tăng theo.",
      options: [
        "① 1인 가구의 수가 점점 줄어들고 있습니다.",
        "② 한국에는 아파트에 사는 사람이 많습니다.",
        "③ 원룸에 사는 젊은 사람들이 감소하고 있습니다.",
        "④ 아파트의 보안 시스템에는 부족한 점이 많이 있습니다."
      ],
      correctIndex: 1,
      explanation: "Câu đầu tiên nêu rõ '한국에서는 많은 사람들이 아파트에 살고 있습니다' -> ② đúng (có nhiều người sống ở chung cư)."
    },
    {
      id: 6,
      prompt: "6. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "가: 이 오피스텔은 어때요?\n나: 방은 조금 좁지만 ( ____ ).",
      options: [
        "① 월세가 싸요",
        "② 월세가 비싸요",
        "③ 방이 시끄러워요",
        "④ 교통이 불편해요"
      ],
      correctIndex: 0,
      explanation: "Liên từ -지만 nối hai ý trái ngược: phòng hơi chật (tiêu cực) nhưng tiền thuê rẻ (tích cực) -> ① 월세가 싸요."
    },
    {
      id: 7,
      prompt: "7. 다음 중 문법적으로 맞는 문장을 고르십시오.",
      options: [
        "① 아내는 조용한 주택에서 살고 싶어 해요.",
        "② 아내는 조용한 주택에서 살고 싶어요.",
        "③ 어제는 바쁘지만 오늘은 한가했어요.",
        "④ 집이 가깝지만 학교까지 멀지 않아요."
      ],
      correctIndex: 0,
      explanation: "① đúng vì chủ ngữ ngôi 3 아내는 dùng -고 싶어 해요. ② sai (-고 싶어요 chỉ dùng ngôi 1, 2); ③ sai thì; ④ sai logic."
    },
    {
      id: 8,
      prompt: "8. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "이 원룸은 한 달에 내는 ( ____ )가 50만 원입니다.",
      options: [
        "① 월세",
        "② 보증금",
        "③ 계약금",
        "④ 월급"
      ],
      correctIndex: 0,
      explanation: "Tiền thuê nhà phải trả hàng tháng (한 달에 내는) là ① 월세."
    }
  ]
};
