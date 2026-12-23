const LESSON_DATA = {
  meta: {
    lessonNumber: 26,
    titleKr: "한국의 주거 문화와 음식 문화",
    titleVi: "Văn hóa nhà ở & Ẩm thực Hàn Quốc",
    pdfPath: "./assets/pdf/Dap_an_Bai_26_EPS.pdf",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai26"
  },

  // TAB 1: LUYỆN NGHE VĂN HÓA NHÀ Ở & ẨM THỰC (12 câu — phân bổ đều đáp án đúng 0/1/2/3)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Nhà truyền thống & chung cư",
      audio: "./assets/audio/q01.mp3",
      transcript: "대문",
      translation: "cổng chính",
      answer: "대문",
      options: ["대문", "현관문", "방문", "지붕"],
      correctIndex: 0,
      explanation: "대문 nghĩa là cổng chính của nhà truyền thống 한옥, khác với 현관문 (cửa ra vào căn hộ)."
    },
    {
      id: 2,
      level: "Cấp 1 — Nhà truyền thống & chung cư",
      audio: "./assets/audio/q02.mp3",
      transcript: "현관문",
      translation: "cửa ra vào căn hộ",
      answer: "현관문",
      options: ["대문", "현관문", "베란다", "거실"],
      correctIndex: 1,
      explanation: "현관문 nghĩa là cửa ra vào căn hộ chung cư 아파트."
    },
    {
      id: 3,
      level: "Cấp 1 — Không gian trong nhà",
      audio: "./assets/audio/q03.mp3",
      transcript: "마당",
      translation: "sân nhà",
      answer: "마당",
      options: ["마루", "베란다", "마당", "방바닥"],
      correctIndex: 2,
      explanation: "마당 là sân nhà (ngoài trời), khác với 마루 (sàn gỗ sinh hoạt chung)."
    },
    {
      id: 4,
      level: "Cấp 1 — Không gian trong nhà",
      audio: "./assets/audio/q04.mp3",
      transcript: "마루",
      translation: "sàn gỗ sinh hoạt chung",
      answer: "마루",
      options: ["마당", "온돌", "담", "마루"],
      correctIndex: 3,
      explanation: "마루 là sàn gỗ sinh hoạt chung trong nhà truyền thống 한옥."
    },
    {
      id: 5,
      level: "Cấp 2 — Sưởi ấm & làm mát",
      audio: "./assets/audio/q05.mp3",
      transcript: "온돌",
      translation: "hệ thống sưởi sàn truyền thống",
      answer: "온돌",
      options: ["온돌", "냉방", "난방", "거실"],
      correctIndex: 0,
      explanation: "온돌 là hệ thống sưởi sàn truyền thống của Hàn Quốc."
    },
    {
      id: 6,
      level: "Cấp 2 — Sưởi ấm & làm mát",
      audio: "./assets/audio/q06.mp3",
      transcript: "난방",
      translation: "sưởi ấm",
      answer: "난방",
      options: ["냉방", "난방", "온돌", "지붕"],
      correctIndex: 1,
      explanation: "난방 là sưởi ấm (khi trời lạnh), trái nghĩa với 냉방 (làm mát)."
    },
    {
      id: 7,
      level: "Cấp 2 — Dụng cụ ăn uống",
      audio: "./assets/audio/q07.mp3",
      transcript: "숟가락",
      translation: "thìa / muỗng",
      answer: "숟가락",
      options: ["젓가락", "포크", "숟가락", "수저"],
      correctIndex: 2,
      explanation: "숟가락 là thìa/muỗng (dùng ăn cơm và canh), khác với 젓가락 (đũa)."
    },
    {
      id: 8,
      level: "Cấp 2 — Dụng cụ ăn uống",
      audio: "./assets/audio/q08.mp3",
      transcript: "젓가락",
      translation: "đũa",
      answer: "젓가락",
      options: ["숟가락", "밥그릇", "국그릇", "젓가락"],
      correctIndex: 3,
      explanation: "젓가락 là đũa (dùng gắp món ăn kèm 반찬)."
    },
    {
      id: 9,
      level: "Cấp 3 — Món ăn Hàn Quốc",
      audio: "./assets/audio/q09.mp3",
      transcript: "생선구이",
      translation: "cá nướng",
      answer: "생선구이",
      options: ["생선구이", "생선회", "깍두기", "반찬"],
      correctIndex: 0,
      explanation: "생선구이 là cá nướng, khác với 생선회 (cá sống)."
    },
    {
      id: 10,
      level: "Cấp 3 — Món ăn Hàn Quốc",
      audio: "./assets/audio/q10.mp3",
      transcript: "생선회",
      translation: "cá sống",
      answer: "생선회",
      options: ["생선구이", "생선회", "미역국", "삼계탕"],
      correctIndex: 1,
      explanation: "생선회 là cá sống (gỏi cá)."
    },
    {
      id: 11,
      level: "Cấp 3 — Món ăn dịp lễ",
      audio: "./assets/audio/q11.mp3",
      transcript: "오곡밥",
      translation: "cơm ngũ cốc",
      answer: "오곡밥",
      options: ["팥죽", "미역국", "오곡밥", "삼계탕"],
      correctIndex: 2,
      explanation: "오곡밥 là cơm ngũ cốc, thường ăn vào ngày rằm tháng Giêng (정월대보름)."
    },
    {
      id: 12,
      level: "Cấp 3 — Món ăn dịp lễ",
      audio: "./assets/audio/q12.mp3",
      transcript: "팥죽",
      translation: "cháo đậu đỏ",
      answer: "팥죽",
      options: ["오곡밥", "미역국", "삼계탕", "팥죽"],
      correctIndex: 3,
      explanation: "팥죽 là cháo đậu đỏ, thường ăn vào ngày Đông chí (동지)."
    }
  ],

  // TAB 2: FLASHCARD NHÀ Ở, ẨM THỰC & TỪ VỰNG EPS (54 thẻ đơn lẻ, không phiên âm [...])
  vocab: [
    // Văn hóa nhà ở (18 thẻ) — blue
    { id: "v01", kr: "지붕", vi: "mái nhà", group: "Văn hóa nhà ở", color: "blue", audio: "./assets/audio/v01.mp3" },
    { id: "v02", kr: "담", vi: "tường bao / hàng rào", group: "Văn hóa nhà ở", color: "blue", audio: "./assets/audio/v02.mp3" },
    { id: "v03", kr: "대문", vi: "cổng chính", group: "Văn hóa nhà ở", color: "blue", audio: "./assets/audio/v03.mp3" },
    { id: "v04", kr: "마당", vi: "sân nhà", group: "Văn hóa nhà ở", color: "blue", audio: "./assets/audio/v04.mp3" },
    { id: "v05", kr: "마루", vi: "sàn gỗ sinh hoạt chung", group: "Văn hóa nhà ở", color: "blue", audio: "./assets/audio/v05.mp3" },
    { id: "v06", kr: "방문", vi: "cửa phòng", group: "Văn hóa nhà ở", color: "blue", audio: "./assets/audio/v06.mp3" },
    { id: "v07", kr: "방바닥", vi: "nền / sàn phòng", group: "Văn hóa nhà ở", color: "blue", audio: "./assets/audio/v07.mp3" },
    { id: "v08", kr: "온돌", vi: "hệ thống sưởi sàn truyền thống", group: "Văn hóa nhà ở", color: "blue", audio: "./assets/audio/v08.mp3" },
    { id: "v09", kr: "한옥", vi: "nhà truyền thống Hàn Quốc", group: "Văn hóa nhà ở", color: "blue", audio: "./assets/audio/v09.mp3" },
    { id: "v10", kr: "거실", vi: "phòng khách", group: "Văn hóa nhà ở", color: "blue", audio: "./assets/audio/v10.mp3" },
    { id: "v11", kr: "베란다", vi: "ban công / hiên phơi đồ", group: "Văn hóa nhà ở", color: "blue", audio: "./assets/audio/v11.mp3" },
    { id: "v12", kr: "현관", vi: "lối vào nhà", group: "Văn hóa nhà ở", color: "blue", audio: "./assets/audio/v12.mp3" },
    { id: "v13", kr: "현관문", vi: "cửa ra vào căn hộ", group: "Văn hóa nhà ở", color: "blue", audio: "./assets/audio/v13.mp3" },
    { id: "v14", kr: "답답하다", vi: "ngột ngạt, bí bách", group: "Văn hóa nhà ở", color: "blue", audio: "./assets/audio/v14.mp3" },
    { id: "v15", kr: "마음에 들다", vi: "ưng ý, vừa lòng", group: "Văn hóa nhà ở", color: "blue", audio: "./assets/audio/v15.mp3" },
    { id: "v16", kr: "난방", vi: "sưởi ấm", group: "Văn hóa nhà ở", color: "blue", audio: "./assets/audio/v16.mp3" },
    { id: "v17", kr: "둘러보다", vi: "xem quanh, tham quan", group: "Văn hóa nhà ở", color: "blue", audio: "./assets/audio/v17.mp3" },
    { id: "v18", kr: "아파트", vi: "căn hộ chung cư", group: "Văn hóa nhà ở", color: "blue", audio: "./assets/audio/v18.mp3" },

    // Văn hóa ẩm thực (24 thẻ) — green
    { id: "v19", kr: "한식", vi: "món ăn Hàn Quốc", group: "Văn hóa ẩm thực", color: "green", audio: "./assets/audio/v19.mp3" },
    { id: "v20", kr: "밥", vi: "cơm", group: "Văn hóa ẩm thực", color: "green", audio: "./assets/audio/v20.mp3" },
    { id: "v21", kr: "국", vi: "canh", group: "Văn hóa ẩm thực", color: "green", audio: "./assets/audio/v21.mp3" },
    { id: "v22", kr: "반찬", vi: "món ăn kèm", group: "Văn hóa ẩm thực", color: "green", audio: "./assets/audio/v22.mp3" },
    { id: "v23", kr: "깍두기", vi: "kim chi củ cải", group: "Văn hóa ẩm thực", color: "green", audio: "./assets/audio/v23.mp3" },
    { id: "v24", kr: "김", vi: "rong biển lá", group: "Văn hóa ẩm thực", color: "green", audio: "./assets/audio/v24.mp3" },
    { id: "v25", kr: "생선구이", vi: "cá nướng", group: "Văn hóa ẩm thực", color: "green", audio: "./assets/audio/v25.mp3" },
    { id: "v26", kr: "숟가락", vi: "thìa / muỗng", group: "Văn hóa ẩm thực", color: "green", audio: "./assets/audio/v26.mp3" },
    { id: "v27", kr: "젓가락", vi: "đũa", group: "Văn hóa ẩm thực", color: "green", audio: "./assets/audio/v27.mp3" },
    { id: "v28", kr: "생일", vi: "sinh nhật", group: "Văn hóa ẩm thực", color: "green", audio: "./assets/audio/v28.mp3" },
    { id: "v29", kr: "미역국", vi: "canh rong biển", group: "Văn hóa ẩm thực", color: "green", audio: "./assets/audio/v29.mp3" },
    { id: "v30", kr: "정월대보름", vi: "rằm tháng Giêng", group: "Văn hóa ẩm thực", color: "green", audio: "./assets/audio/v30.mp3" },
    { id: "v31", kr: "오곡밥", vi: "cơm ngũ cốc", group: "Văn hóa ẩm thực", color: "green", audio: "./assets/audio/v31.mp3" },
    { id: "v32", kr: "동지", vi: "Đông chí", group: "Văn hóa ẩm thực", color: "green", audio: "./assets/audio/v32.mp3" },
    { id: "v33", kr: "팥죽", vi: "cháo đậu đỏ", group: "Văn hóa ẩm thực", color: "green", audio: "./assets/audio/v33.mp3" },
    { id: "v34", kr: "복날", vi: "ngày nóng nhất mùa hè", group: "Văn hóa ẩm thực", color: "green", audio: "./assets/audio/v34.mp3" },
    { id: "v35", kr: "삼계탕", vi: "gà hầm sâm", group: "Văn hóa ẩm thực", color: "green", audio: "./assets/audio/v35.mp3" },
    { id: "v36", kr: "예전", vi: "ngày xưa", group: "Văn hóa ẩm thực", color: "green", audio: "./assets/audio/v36.mp3" },
    { id: "v37", kr: "포크", vi: "nĩa", group: "Văn hóa ẩm thực", color: "green", audio: "./assets/audio/v37.mp3" },
    { id: "v38", kr: "특별하다", vi: "đặc biệt", group: "Văn hóa ẩm thực", color: "green", audio: "./assets/audio/v38.mp3" },
    { id: "v39", kr: "날", vi: "ngày", group: "Văn hóa ẩm thực", color: "green", audio: "./assets/audio/v39.mp3" },
    { id: "v40", kr: "생선회", vi: "cá sống", group: "Văn hóa ẩm thực", color: "green", audio: "./assets/audio/v40.mp3" },
    { id: "v41", kr: "죽", vi: "cháo", group: "Văn hóa ẩm thực", color: "green", audio: "./assets/audio/v41.mp3" },
    { id: "v42", kr: "대접하다", vi: "chiêu đãi", group: "Văn hóa ẩm thực", color: "green", audio: "./assets/audio/v42.mp3" },

    // Từ vựng EPS bổ sung (12 thẻ) — orange
    { id: "v43", kr: "식사 예절", vi: "phép tắc khi ăn uống", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v43.mp3" },
    { id: "v44", kr: "어른", vi: "người lớn, bậc bề trên", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v44.mp3" },
    { id: "v45", kr: "아랫사람", vi: "người nhỏ tuổi hơn, bậc dưới", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v45.mp3" },
    { id: "v46", kr: "배려하다", vi: "quan tâm, nhường nhịn, chu đáo", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v46.mp3" },
    { id: "v47", kr: "수저", vi: "muỗng và đũa (nói chung)", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v47.mp3" },
    { id: "v48", kr: "밥그릇", vi: "bát / chén cơm", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v48.mp3" },
    { id: "v49", kr: "국그릇", vi: "bát / tô canh", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v49.mp3" },
    { id: "v50", kr: "개인별", vi: "theo từng cá nhân riêng biệt", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v50.mp3" },
    { id: "v51", kr: "나눠 먹다", vi: "ăn chung, chia nhau ăn", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v51.mp3" },
    { id: "v52", kr: "덜어 먹다", vi: "múc ra chén / đĩa riêng để ăn", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v52.mp3" },
    { id: "v53", kr: "냉방", vi: "làm mát", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v53.mp3" },
    { id: "v54", kr: "예절에 어긋나다", vi: "trái với phép tắc", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v54.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-아도/어도 되다' & '-는데/(으)ㄴ데' (15 thẻ)
  grammar: [
    {
      id: "g01",
      branch: "ado",
      branchLabel: "Cho phép / Xin phép -아도/어도 되다",
      prompt: "Tôi ngồi ở ghế này được không? (앉다)",
      answer: "이 의자에 좀 앉아도 돼요?",
      note: "앉다 có nguyên âm ㅏ → + 아도 돼요.",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: "g02",
      branch: "ado",
      branchLabel: "Cho phép / Xin phép -아도/어도 되다",
      prompt: "Nếu trời tối thì bật đèn lên cũng được. (켜다)",
      answer: "어두우면 불을 켜도 돼요.",
      note: "켜다 có nguyên âm ㅕ → + 어도 돼요.",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: "g03",
      branch: "ado",
      branchLabel: "Cho phép / Xin phép -아도/어도 되다",
      prompt: "Nếu lạnh thì đóng cửa sổ lại cũng được. (닫다)",
      answer: "추우면 창문을 닫아도 돼요.",
      note: "닫다 có nguyên âm ㅏ → + 아도 돼요.",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: "g04",
      branch: "ado",
      branchLabel: "Cho phép / Xin phép -아도/어도 되다",
      prompt: "Nếu thấy ngột ngạt thì ra sân cũng được. (나가다)",
      answer: "답답하면 마당에 나가도 돼요.",
      note: "나가다 có nguyên âm ㅏ → + 아도 돼요.",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: "g05",
      branch: "ado",
      branchLabel: "Cho phép / Xin phép -아도/어도 되다",
      prompt: "Nếu mệt thì nằm xuống sàn phòng cũng được. (눕다)",
      answer: "피곤하면 방바닥에 누워도 돼요.",
      note: "눕다 bất quy tắc ㅂ đổi thành 우 → 누워도 돼요.",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: "g06",
      branch: "ado",
      branchLabel: "Cho phép / Xin phép -아도/어도 되다",
      prompt: "Hơi nóng một chút, mở cửa sổ được không? (열다)",
      answer: "좀 더운데 창문을 열어도 돼요?",
      note: "열다 có nguyên âm ㅕ → + 어도 돼요.",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: "g07",
      branch: "ado",
      branchLabel: "Cho phép / Xin phép -아도/어도 되다",
      prompt: "Chụp ảnh trong rạp phim được không? (찍다)",
      answer: "극장에서 사진을 찍어도 돼요?",
      note: "찍다 có nguyên âm ㅣ → + 어도 돼요.",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: "g08",
      branch: "ado",
      branchLabel: "Cho phép / Xin phép -아도/어도 되다",
      prompt: "Tôi tham quan nhà một chút được không? (구경하다)",
      answer: "집 구경 좀 해도 돼요?",
      note: "Đuôi 하다 → 해도 돼요.",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: "g09",
      branch: "neunde",
      branchLabel: "Đối lập / So sánh -는데/(으)ㄴ데",
      prompt: "Sàn gỗ thì rộng nhưng phòng thì chật. (넓다)",
      answer: "마루는 넓은데 방은 좁아요.",
      note: "넓다 là tính từ có 받침 → + 은데.",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: "g10",
      branch: "neunde",
      branchLabel: "Đối lập / So sánh -는데/(으)ㄴ데",
      prompt: "Tteokbokki cay nhưng kimbap không cay. (맵다)",
      answer: "떡볶이는 매운데 김밥은 안 매워요.",
      note: "맵다 bất quy tắc ㅂ đổi thành 우 → 매운데.",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: "g11",
      branch: "neunde",
      branchLabel: "Đối lập / So sánh -는데/(으)ㄴ데",
      prompt: "Tuần này bận nhưng tuần sau rảnh. (바쁘다)",
      answer: "이번 주는 바쁜데 다음 주는 한가해요.",
      note: "바쁘다 là tính từ không có 받침 → + ㄴ데.",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: "g12",
      branch: "neunde",
      branchLabel: "Đối lập / So sánh -는데/(으)ㄴ데",
      prompt: "Thứ Bảy đi làm nhưng Chủ nhật không đi làm. (출근하다)",
      answer: "토요일은 출근하는데 일요일은 출근을 안 해요.",
      note: "출근하다 là động từ → + 는데.",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: "g13",
      branch: "neunde",
      branchLabel: "Đối lập / So sánh -는데/(으)ㄴ데",
      prompt: "Gà rán tôi thích nhưng canh gà hầm sâm tôi không thích. (좋아하다)",
      answer: "치킨은 좋아하는데 삼계탕은 안 좋아해요.",
      note: "좋아하다 là động từ → + 는데.",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: "g14",
      branch: "neunde",
      branchLabel: "Đối lập / So sánh -는데/(으)ㄴ데",
      prompt: "Cá nướng tôi ăn nhưng cá sống tôi không ăn. (먹다)",
      answer: "생선구이는 먹는데 생선회는 안 먹어요.",
      note: "먹다 là động từ → + 는데.",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: "g15",
      branch: "neunde",
      branchLabel: "Đối lập / So sánh -는데/(으)ㄴ데",
      prompt: "Ở Hàn Quốc rong biển rẻ nhưng ở quê tôi rong biển đắt. (싸다)",
      answer: "한국에서는 김이 싼데 고향에서는 김이 비싸요.",
      note: "싸다 là tính từ không có 받침 → + ㄴ데.",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: BẪY CHIA ĐUÔI CHO PHÉP '-아도/어도/해도 되다' (14 câu, 3 nút chọn lớn)
  particles: [
    {
      id: 1,
      sentence: "이 의자에 좀 ( ? ) 돼요?",
      hintVi: "앉다",
      options: ["-아도", "-어도", "-해도"],
      answer: "-아도",
      explanation: "앉다 có nguyên âm ㅏ → 앉아도."
    },
    {
      id: 2,
      sentence: "사무실 앞에 ( ? ) 돼요?",
      hintVi: "주차하다",
      options: ["-아도", "-어도", "-해도"],
      answer: "-해도",
      explanation: "주차하다 → 주차해도."
    },
    {
      id: 3,
      sentence: "극장에서 사진을 ( ? ) 돼요?",
      hintVi: "찍다",
      options: ["-아도", "-어도", "-해도"],
      answer: "-어도",
      explanation: "찍다 có nguyên âm ㅣ → 찍어도."
    },
    {
      id: 4,
      sentence: "이 빵을 ( ? ) 돼요?",
      hintVi: "먹다",
      options: ["-아도", "-어도", "-해도"],
      answer: "-어도",
      explanation: "먹다 có nguyên âm ㅓ → 먹어도."
    },
    {
      id: 5,
      sentence: "집 구경 좀 ( ? ) 돼요?",
      hintVi: "구경하다",
      options: ["-아도", "-어도", "-해도"],
      answer: "-해도",
      explanation: "구경하다 → 구경해도."
    },
    {
      id: 6,
      sentence: "추우면 창문을 ( ? ) 돼요.",
      hintVi: "닫다",
      options: ["-아도", "-어도", "-해도"],
      answer: "-아도",
      explanation: "닫다 có nguyên âm ㅏ → 닫아도."
    },
    {
      id: 7,
      sentence: "답답하면 마당에 ( ? ) 돼요.",
      hintVi: "나가다",
      options: ["-아도", "-어도", "-해도"],
      answer: "-아도",
      explanation: "나가다 có nguyên âm ㅏ → 나가도."
    },
    {
      id: 8,
      sentence: "여기에서 담배를 ( ? ) 돼요?",
      hintVi: "피우다",
      options: ["-아도", "-어도", "-해도"],
      answer: "-어도",
      explanation: "피우다 → 피워도."
    },
    {
      id: 9,
      sentence: "아파트를 ( ? ) 돼요?",
      hintVi: "둘러보다",
      options: ["-아도", "-어도", "-해도"],
      answer: "-아도",
      explanation: "둘러보다 có nguyên âm ㅗ → 둘러봐도."
    },
    {
      id: 10,
      sentence: "마루에서 차를 ( ? ) 돼요?",
      hintVi: "마시다",
      options: ["-아도", "-어도", "-해도"],
      answer: "-어도",
      explanation: "마시다 có nguyên âm ㅣ → 마셔도."
    },
    {
      id: 11,
      sentence: "소파에 ( ? ) 돼요.",
      hintVi: "앉다",
      options: ["-아도", "-어도", "-해도"],
      answer: "-아도",
      explanation: "앉다 có nguyên âm ㅏ → 앉아도."
    },
    {
      id: 12,
      sentence: "교실에서 ( ? ) 돼요?",
      hintVi: "운동하다",
      options: ["-아도", "-어도", "-해도"],
      answer: "-해도",
      explanation: "운동하다 → 운동해도."
    },
    {
      id: 13,
      sentence: "좀 더운데 창문을 ( ? ) 돼요?",
      hintVi: "열다",
      options: ["-아도", "-어도", "-해도"],
      answer: "-어도",
      explanation: "열다 có nguyên âm ㅕ → 열어도."
    },
    {
      id: 14,
      sentence: "피곤하면 방바닥에 ( ? ) 돼요.",
      hintVi: "눕다",
      options: ["-아도", "-어도", "-해도"],
      answer: "-어도",
      explanation: "눕다 bất quy tắc ㅂ → 누워도."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT — câu 1–5 trang 308 giáo trình)
  reading: [
    {
      id: 1,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "밥을 먹을 때에는 숟가락을 쓰고 반찬을 먹을 때는 젓가락을 ( &nbsp;&nbsp;&nbsp;&nbsp; ).",
      options: [
        "① 비교합니다",
        "② 정리합니다",
        "③ 포장합니다",
        "④ 사용합니다"
      ],
      correctIndex: 3,
      explanation: "④ 사용합니다 đúng — dùng/sử dụng đũa khi ăn món ăn kèm 반찬."
    },
    {
      id: 2,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "한국은 제 고향보다 춥습니다. 날씨가 쌀쌀해지면 ( &nbsp;&nbsp;&nbsp;&nbsp; )을/를 해야 됩니다.",
      vocab: [
        { kr: "고향", vi: "quê hương" },
        { kr: "쌀쌀해지다", vi: "trở nên se lạnh" },
        { kr: "난방", vi: "sưởi ấm" },
        { kr: "냉방", vi: "làm mát" }
      ],
      options: [
        "① 난방",
        "② 냉방",
        "③ 수리",
        "④ 교환"
      ],
      correctIndex: 0,
      explanation: "① 난방 đúng — trời trở nên se lạnh (쌀쌀해지면) thì phải bật sưởi ấm (난방)."
    },
    {
      id: 3,
      prompt: "다음 중 밑줄 친 부분이 맞는 문장을 고르십시오.",
      passage: "",
      options: [
        "① 이 의자에 좀 앉어도 돼요?",
        "② 사무실 앞에 주차하도 돼요?",
        "③ 여기에서 담배를 피우도 돼요?",
        "④ 극장에서 사진을 찍어도 돼요?"
      ],
      correctIndex: 3,
      explanation: "④ đúng vì 찍다 có nguyên âm ㅣ cộng -어도 돼요. ① sai (앉아도), ② sai (주차해도), ③ sai (피워도)."
    },
    {
      id: 4,
      prompt: "빈칸에 들어갈 알맞은 표현을 골라 문장을 완성하십시오.",
      passage: "나는 지난 주말에 이사를 했습니다. 새집 근처에는 공원이 있어서 산책을 할 수 있고 마트도 가깝습니다. 새집이 정말 ( &nbsp;&nbsp;&nbsp;&nbsp; ).",
      vocab: [
        { kr: "이사를 하다", vi: "chuyển nhà" },
        { kr: "근처", vi: "gần đây / xung quanh" },
        { kr: "산책을 하다", vi: "đi dạo" },
        { kr: "마음에 들다", vi: "ưng ý, vừa lòng" }
      ],
      options: [
        "① 마음에 듭니다",
        "② 넓고 깨끗합니다",
        "③ 교통이 편리합니다",
        "④ 보증금이 저렴합니다"
      ],
      correctIndex: 0,
      explanation: "① 마음에 듭니다 đúng — gần nhà mới có công viên để đi dạo và siêu thị cũng gần nên rất ưng ý ngôi nhà mới."
    },
    {
      id: 5,
      prompt: "다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "한국에서는 식사를 시작할 때는 어른이 먼저 음식을 드신 다음에 아랫사람이 먹습니다. 숟가락으로는 밥과 국을 먹고, 젓가락으로는 반찬을 먹습니다. 그러나 숟가락과 젓가락을 동시에 들지 말아야 하며, 밥그릇이나 국그릇을 손으로 들고 먹으면 안 됩니다. 보통 밥과 국은 개인별로 먹지만 반찬은 함께 나눠 먹습니다.",
      vocab: [
        { kr: "어른", vi: "người lớn, bậc bề trên" },
        { kr: "아랫사람", vi: "người nhỏ tuổi hơn" },
        { kr: "동시에 들다", vi: "cầm cùng lúc" },
        { kr: "개인별", vi: "theo từng cá nhân" },
        { kr: "나눠 먹다", vi: "ăn chung, chia nhau ăn" }
      ],
      translation: "Ở Hàn Quốc, khi bắt đầu bữa ăn, người lớn ăn trước rồi người nhỏ tuổi hơn mới ăn. Dùng thìa để ăn cơm và canh, dùng đũa để ăn món ăn kèm. Tuy nhiên, không được cầm cùng lúc cả thìa và đũa, và không được cầm bát cơm hay tô canh lên tay để ăn. Thông thường cơm và canh ăn riêng theo từng người, còn món ăn kèm thì chia nhau ăn chung.",
      options: [
        "① 밥을 먹을 때 어린 사람이 먼저 먹습니다.",
        "② 그릇을 들고 먹는 것은 예절에 어긋납니다.",
        "③ 보통 밥과 국을 사람들이 함께 나눠 먹습니다.",
        "④ 반찬은 숟가락이나 젓가락으로 먹으면 됩니다."
      ],
      correctIndex: 1,
      explanation: "② đúng vì đoạn văn nói không được cầm bát cơm hay tô canh lên tay để ăn (trái phép tắc). ① sai (người lớn ăn trước), ③ sai (cơm và canh ăn riêng), ④ sai (반찬 ăn bằng đũa)."
    },
    {
      id: 6,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "한국 사람들은 생일에 ( &nbsp;&nbsp;&nbsp;&nbsp; )을/를 먹는데 중국에서는 국수를 먹습니다.",
      options: [
        "① 미역국",
        "② 팥죽",
        "③ 오곡밥",
        "④ 삼계탕"
      ],
      correctIndex: 0,
      explanation: "① 미역국 đúng — người Hàn Quốc ăn canh rong biển vào ngày sinh nhật (생일)."
    },
    {
      id: 7,
      prompt: "다음 중 문법에 맞는 문장을 고르십시오. (Chọn câu ĐÚNG ngữ pháp)",
      passage: "",
      options: [
        "① 마루는 넓은데 방은 좁아요.",
        "② 마루는 넓는데 방은 좁아요.",
        "③ 이번 주는 바쁘는데 다음 주는 한가해요.",
        "④ 치킨은 좋아은데 삼계탕은 안 좋아해요."
      ],
      correctIndex: 0,
      explanation: "① đúng vì 넓다 là tính từ có 받침 cộng -은데 → 넓은데. ③ sai (바쁘다 → 바쁜데), ④ sai (좋아하다 là động từ → 좋아하는데)."
    },
    {
      id: 8,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "한옥에는 ( &nbsp;&nbsp;&nbsp;&nbsp; )이/가 있지만 아파트에는 현관문이 있습니다.",
      options: [
        "① 대문",
        "② 베란다",
        "③ 냉방",
        "④ 거실"
      ],
      correctIndex: 0,
      explanation: "① 대문 đúng — nhà truyền thống 한옥 có cổng chính 대문, còn chung cư 아파트 có 현관문."
    }
  ]
};
