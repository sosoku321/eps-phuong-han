const LESSON_DATA = {
  meta: {
    lessonNumber: 47,
    titleKr: "연안 어업과 양식",
    titleVi: "Đánh bắt ven bờ & Nuôi trồng thủy sản",
    pdfPath: "./assets/pdf/Dap_an_Bai_47_EPS.pdf",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai47"
  },

  // TAB 1: LUYỆN NGHE NGƯ CỤ & NUÔI TRỒNG THỦY SẢN (12 câu — phân bổ đều đáp án đúng 0/1/2/3)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Ngư cụ cơ bản",
      audio: "./assets/audio/q01.mp3",
      transcript: "그물",
      translation: "lưới đánh cá",
      answer: "그물",
      options: ["그물", "통발", "뜰채", "바구니"],
      correctIndex: 0,
      explanation: "그물 là lưới đánh cá, khác với 통발 (lồng/bẫy bắt cá) và 뜰채 (vợt vớt cá)."
    },
    {
      id: 2,
      level: "Cấp 1 — Ngư cụ cơ bản",
      audio: "./assets/audio/q02.mp3",
      transcript: "통발",
      translation: "lồng / bẫy bắt cá",
      answer: "통발",
      options: ["그물", "통발", "뜰채", "부표"],
      correctIndex: 1,
      explanation: "통발 là lồng/bẫy cá đặt dưới nước để bắt cá, tôm, cua."
    },
    {
      id: 3,
      level: "Cấp 1 — Ngư cụ cơ bản",
      audio: "./assets/audio/q03.mp3",
      transcript: "뜰채",
      translation: "vợt vớt cá",
      answer: "뜰채",
      options: ["그물", "통발", "뜰채", "바늘대"],
      correctIndex: 2,
      explanation: "뜰채 là vợt vớt cá cầm tay dùng trong ao/bể nuôi hoặc trên tàu."
    },
    {
      id: 4,
      level: "Cấp 2 — Thiết bị trên tàu",
      audio: "./assets/audio/q04.mp3",
      transcript: "양망기",
      translation: "máy kéo lưới",
      answer: "양망기",
      options: ["고압 분사기", "산소 공급기", "펌프", "양망기"],
      correctIndex: 3,
      explanation: "양망기 là máy kéo lưới, dùng khi thu lưới lên tàu."
    },
    {
      id: 5,
      level: "Cấp 2 — Thiết bị trên tàu",
      audio: "./assets/audio/q05.mp3",
      transcript: "고압 분사기",
      translation: "máy xịt rửa áp lực cao",
      answer: "고압 분사기",
      options: ["고압 분사기", "양망기", "온도계", "산소 공급기"],
      correctIndex: 0,
      explanation: "고압 분사기 là máy xịt rửa áp lực cao dùng để vệ sinh lưới (세척하다)."
    },
    {
      id: 6,
      level: "Cấp 2 — Dụng cụ đánh bắt",
      audio: "./assets/audio/q06.mp3",
      transcript: "부표",
      translation: "phao nổi",
      answer: "부표",
      options: ["닻", "부표", "차광막", "밧줄"],
      correctIndex: 1,
      explanation: "부표 là phao nổi dùng để đánh dấu vị trí lưới dưới biển."
    },
    {
      id: 7,
      level: "Cấp 2 — Dụng cụ đánh bắt",
      audio: "./assets/audio/q07.mp3",
      transcript: "닻",
      translation: "mỏ neo",
      answer: "닻",
      options: ["부표", "차광막", "닻", "바구니"],
      correctIndex: 2,
      explanation: "닻 là mỏ neo giúp giữ tàu đứng yên trên biển."
    },
    {
      id: 8,
      level: "Cấp 2 — Dụng cụ đánh bắt",
      audio: "./assets/audio/q08.mp3",
      transcript: "차광막",
      translation: "bạt che nắng",
      answer: "차광막",
      options: ["그물", "부표", "밧줄", "차광막"],
      correctIndex: 3,
      explanation: "차광막 là bạt/tấm lưới lớn dùng để che nắng."
    },
    {
      id: 9,
      level: "Cấp 3 — Dụng cụ sửa lưới & câu cá",
      audio: "./assets/audio/q09.mp3",
      transcript: "바늘대",
      translation: "kim đan / vá lưới",
      answer: "바늘대",
      options: ["바늘대", "낚시 바늘", "뜰채", "밧줄"],
      correctIndex: 0,
      explanation: "바늘대 là kim đan/vá lưới, khác với 낚시 바늘 (lưỡi câu)."
    },
    {
      id: 10,
      level: "Cấp 3 — Dụng cụ sửa lưới & câu cá",
      audio: "./assets/audio/q10.mp3",
      transcript: "낚시 바늘",
      translation: "lưỡi câu",
      answer: "낚시 바늘",
      options: ["바늘대", "낚시 바늘", "닻", "통발"],
      correctIndex: 1,
      explanation: "낚시 바늘 là lưỡi câu cá."
    },
    {
      id: 11,
      level: "Cấp 3 — Thiết bị nuôi trồng thủy sản",
      audio: "./assets/audio/q11.mp3",
      transcript: "산소 공급기",
      translation: "máy sục khí oxy",
      answer: "산소 공급기",
      options: ["온도계", "펌프", "산소 공급기", "양망기"],
      correctIndex: 2,
      explanation: "산소 공급기 là máy sục khí oxy giúp cung cấp oxy cho bể nuôi (수조)."
    },
    {
      id: 12,
      level: "Cấp 3 — Thiết bị nuôi trồng thủy sản",
      audio: "./assets/audio/q12.mp3",
      transcript: "온도계",
      translation: "nhiệt kế",
      answer: "온도계",
      options: ["산소 공급기", "펌프", "고압 분사기", "온도계"],
      correctIndex: 3,
      explanation: "온도계 là nhiệt kế dùng để kiểm tra nhiệt độ nước (수온)."
    }
  ],

  // TAB 2: FLASHCARD NGƯ CỤ, NUÔI TRỒNG & TỪ VỰNG EPS (51 thẻ đơn lẻ; không phiên âm ngoặc vuông)
  vocab: [
    // Nhóm xanh dương: Ngư cụ & Đánh bắt ven bờ (21 thẻ)
    { id: "v01", kr: "그물", vi: "lưới đánh cá", group: "Ngư cụ & Đánh bắt ven bờ", color: "blue", audio: "./assets/audio/v01.mp3" },
    { id: "v02", kr: "통발", vi: "lồng / bẫy bắt cá", group: "Ngư cụ & Đánh bắt ven bờ", color: "blue", audio: "./assets/audio/v02.mp3" },
    { id: "v03", kr: "양망기", vi: "máy kéo lưới", group: "Ngư cụ & Đánh bắt ven bờ", color: "blue", audio: "./assets/audio/v03.mp3" },
    { id: "v04", kr: "밧줄", vi: "dây thừng", group: "Ngư cụ & Đánh bắt ven bờ", color: "blue", audio: "./assets/audio/v04.mp3" },
    { id: "v05", kr: "차광막", vi: "bạt che nắng", group: "Ngư cụ & Đánh bắt ven bờ", color: "blue", audio: "./assets/audio/v05.mp3" },
    { id: "v06", kr: "닻", vi: "mỏ neo", group: "Ngư cụ & Đánh bắt ven bờ", color: "blue", audio: "./assets/audio/v06.mp3" },
    { id: "v07", kr: "부표", vi: "phao nổi", group: "Ngư cụ & Đánh bắt ven bờ", color: "blue", audio: "./assets/audio/v07.mp3" },
    { id: "v08", kr: "바늘대", vi: "kim đan / vá lưới", group: "Ngư cụ & Đánh bắt ven bờ", color: "blue", audio: "./assets/audio/v08.mp3" },
    { id: "v09", kr: "뜰채", vi: "vợt vớt cá", group: "Ngư cụ & Đánh bắt ven bờ", color: "blue", audio: "./assets/audio/v09.mp3" },
    { id: "v10", kr: "바구니", vi: "cái rổ / giỏ", group: "Ngư cụ & Đánh bắt ven bờ", color: "blue", audio: "./assets/audio/v10.mp3" },
    { id: "v11", kr: "낚시 바늘", vi: "lưỡi câu", group: "Ngư cụ & Đánh bắt ven bờ", color: "blue", audio: "./assets/audio/v11.mp3" },
    { id: "v12", kr: "고압 분사기", vi: "máy xịt rửa áp lực cao", group: "Ngư cụ & Đánh bắt ven bờ", color: "blue", audio: "./assets/audio/v12.mp3" },
    { id: "v13", kr: "끌어 올리다", vi: "kéo lên", group: "Ngư cụ & Đánh bắt ven bờ", color: "blue", audio: "./assets/audio/v13.mp3" },
    { id: "v14", kr: "세척하다", vi: "rửa sạch", group: "Ngư cụ & Đánh bắt ven bờ", color: "blue", audio: "./assets/audio/v14.mp3" },
    { id: "v15", kr: "건조하다", vi: "sấy khô", group: "Ngư cụ & Đánh bắt ven bờ", color: "blue", audio: "./assets/audio/v15.mp3" },
    { id: "v16", kr: "말리다", vi: "phơi khô", group: "Ngư cụ & Đánh bắt ven bờ", color: "blue", audio: "./assets/audio/v16.mp3" },
    { id: "v17", kr: "수선하다", vi: "vá / sửa lưới", group: "Ngư cụ & Đánh bắt ven bờ", color: "blue", audio: "./assets/audio/v17.mp3" },
    { id: "v18", kr: "갑판", vi: "boong tàu", group: "Ngư cụ & Đánh bắt ven bờ", color: "blue", audio: "./assets/audio/v18.mp3" },
    { id: "v19", kr: "흔들리다", vi: "rung lắc", group: "Ngư cụ & Đánh bắt ven bờ", color: "blue", audio: "./assets/audio/v19.mp3" },
    { id: "v20", kr: "찢어지다", vi: "bị rách", group: "Ngư cụ & Đánh bắt ven bờ", color: "blue", audio: "./assets/audio/v20.mp3" },
    { id: "v21", kr: "물고기", vi: "con cá", group: "Ngư cụ & Đánh bắt ven bờ", color: "blue", audio: "./assets/audio/v21.mp3" },

    // Nhóm xanh lá: Nuôi trồng thủy sản (18 thẻ)
    { id: "v22", kr: "양식장", vi: "trại nuôi trồng thủy sản", group: "Nuôi trồng thủy sản", color: "green", audio: "./assets/audio/v22.mp3" },
    { id: "v23", kr: "수조", vi: "bể nuôi", group: "Nuôi trồng thủy sản", color: "green", audio: "./assets/audio/v23.mp3" },
    { id: "v24", kr: "펌프", vi: "máy bơm", group: "Nuôi trồng thủy sản", color: "green", audio: "./assets/audio/v24.mp3" },
    { id: "v25", kr: "어류", vi: "cá (ngành thủy sản)", group: "Nuôi trồng thủy sản", color: "green", audio: "./assets/audio/v25.mp3" },
    { id: "v26", kr: "산소 공급기", vi: "máy sục khí oxy", group: "Nuôi trồng thủy sản", color: "green", audio: "./assets/audio/v26.mp3" },
    { id: "v27", kr: "온도계", vi: "nhiệt kế", group: "Nuôi trồng thủy sản", color: "green", audio: "./assets/audio/v27.mp3" },
    { id: "v28", kr: "어류 상태를 확인하다", vi: "kiểm tra tình trạng cá", group: "Nuôi trồng thủy sản", color: "green", audio: "./assets/audio/v28.mp3" },
    { id: "v29", kr: "사료를 주다", vi: "cho cá ăn", group: "Nuôi trồng thủy sản", color: "green", audio: "./assets/audio/v29.mp3" },
    { id: "v30", kr: "수질을 측정하다", vi: "đo chất lượng nước", group: "Nuôi trồng thủy sản", color: "green", audio: "./assets/audio/v30.mp3" },
    { id: "v31", kr: "어류를 선별하다", vi: "phân loại cá", group: "Nuôi trồng thủy sản", color: "green", audio: "./assets/audio/v31.mp3" },
    { id: "v32", kr: "추가하다", vi: "thêm vào", group: "Nuôi trồng thủy sản", color: "green", audio: "./assets/audio/v32.mp3" },
    { id: "v33", kr: "꼬이다", vi: "bị xoắn", group: "Nuôi trồng thủy sản", color: "green", audio: "./assets/audio/v33.mp3" },
    { id: "v34", kr: "접히다", vi: "bị gập", group: "Nuôi trồng thủy sản", color: "green", audio: "./assets/audio/v34.mp3" },
    { id: "v35", kr: "대비하다", vi: "chuẩn bị đối phó", group: "Nuôi trồng thủy sản", color: "green", audio: "./assets/audio/v35.mp3" },
    { id: "v36", kr: "유통기한", vi: "hạn sử dụng", group: "Nuôi trồng thủy sản", color: "green", audio: "./assets/audio/v36.mp3" },
    { id: "v37", kr: "예비용", vi: "loại dự phòng", group: "Nuôi trồng thủy sản", color: "green", audio: "./assets/audio/v37.mp3" },
    { id: "v38", kr: "산소 농도", vi: "nồng độ oxy", group: "Nuôi trồng thủy sản", color: "green", audio: "./assets/audio/v38.mp3" },
    { id: "v39", kr: "보고하다", vi: "báo cáo", group: "Nuôi trồng thủy sản", color: "green", audio: "./assets/audio/v39.mp3" },

    // Nhóm cam: Từ vựng EPS bổ sung (12 thẻ)
    { id: "v40", kr: "어구", vi: "ngư cụ", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v40.mp3" },
    { id: "v41", kr: "구명조끼", vi: "áo phao cứu sinh", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v41.mp3" },
    { id: "v42", kr: "선장", vi: "thuyền trưởng", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v42.mp3" },
    { id: "v43", kr: "수온", vi: "nhiệt độ nước", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v43.mp3" },
    { id: "v44", kr: "이물질", vi: "tạp chất, dị vật", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v44.mp3" },
    { id: "v45", kr: "조개류", vi: "loài nhuyễn thể có vỏ", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v45.mp3" },
    { id: "v46", kr: "해조류", vi: "rong biển, tảo biển", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v46.mp3" },
    { id: "v47", kr: "수산물", vi: "thủy sản, hải sản", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v47.mp3" },
    { id: "v48", kr: "굴", vi: "con hàu", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v48.mp3" },
    { id: "v49", kr: "새우", vi: "con tôm", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v49.mp3" },
    { id: "v50", kr: "고부가가치", vi: "giá trị gia tăng cao", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v50.mp3" },
    { id: "v51", kr: "선별 작업", vi: "công việc phân loại", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v51.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-는 동안에' & '-기로 하다' (15 thẻ — mặt trước ẩn quy tắc ngữ pháp)
  grammar: [
    {
      id: "g01",
      branch: "dongan",
      branchLabel: "-는 동안에 / 동안",
      prompt: "Trong lúc máy hoạt động có thể phát sinh tiếng ồn. (작동하다)",
      answer: "기계가 작동하는 동안에 소음이 발생할 수 있어요.",
      note: "Động từ + -는 동안에",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: "g02",
      branch: "dongan",
      branchLabel: "-는 동안에 / 동안",
      prompt: "Trong lúc tôi kéo dây thừng lên, hãy dọn các ngư cụ khác. (끌어올리다)",
      answer: "내가 밧줄을 끌어올리는 동안에 다른 어구들을 정리해 주세요.",
      note: "Động từ + -는 동안에",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: "g03",
      branch: "dongan",
      branchLabel: "-는 동안에 / 동안",
      prompt: "Trong lúc rửa lưới, anh Phukam hãy vào kho lấy dây thừng nhé. (세척하다)",
      answer: "그물을 세척하는 동안에 푸캄 씨는 창고에 가서 밧줄 좀 가져오세요.",
      note: "Động từ + -는 동안에",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: "g04",
      branch: "dongan",
      branchLabel: "-는 동안에 / 동안",
      prompt: "Tôi đã được đào tạo công việc trong suốt một tuần. (일주일)",
      answer: "일주일 동안 작업 교육을 받았어요.",
      note: "Danh từ chỉ thời gian + 동안",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: "g05",
      branch: "dongan",
      branchLabel: "-는 동안에 / 동안",
      prompt: "Trong lúc lắp đặt phao nổi hãy vệ sinh boong tàu. (설치하다)",
      answer: "부표를 설치하는 동안에 갑판을 청소하세요.",
      note: "Động từ + -는 동안에",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: "g06",
      branch: "dongan",
      branchLabel: "-는 동안에 / 동안",
      prompt: "Trong lúc sơn chắc sẽ có nhiều mùi lắm. (칠하다)",
      answer: "페인트를 칠하는 동안에 냄새가 많이 날 거예요.",
      note: "Động từ + -는 동안에",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: "g07",
      branch: "dongan",
      branchLabel: "-는 동안에 / 동안",
      prompt: "Trong lúc vá lưới này hãy chuẩn bị lưới khác để dùng. (수선하다)",
      answer: "이 그물을 수선하는 동안에 사용할 다른 그물을 준비해 주세요.",
      note: "Động từ + -는 동안에",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: "g08",
      branch: "dongan",
      branchLabel: "-는 동안에 / 동안",
      prompt: "Trong lúc rửa, hãy kiểm tra kỹ lưới xem có chỗ nào rách không. (세척하다)",
      answer: "세척하는 동안 찢어진 곳이 있는지 그물을 잘 살펴보세요.",
      note: "Có thể lược bỏ 에",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: "g09",
      branch: "giro",
      branchLabel: "-기로 하다",
      prompt: "Tôi đã quyết định sẽ vệ sinh bể nuôi. (청소하다)",
      answer: "제가 수조를 청소하기로 했어요.",
      note: "Quyết định -> -기로 했어요",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: "g10",
      branch: "giro",
      branchLabel: "-기로 하다",
      prompt: "Chúng tôi đã quyết định tuần sau sẽ lắp máy bơm. (설치하다)",
      answer: "다음 주에 펌프를 설치하기로 했습니다.",
      note: "Kế hoạch -> -기로 했습니다",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: "g11",
      branch: "giro",
      branchLabel: "-기로 하다",
      prompt: "Chúng tôi đã quyết định hôm nay sẽ kiểm tra máy sục khí oxy. (점검하다)",
      answer: "오늘 산소 공급기를 점검하기로 했습니다.",
      note: "Kế hoạch -> -기로 했습니다",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: "g12",
      branch: "giro",
      branchLabel: "-기로 하다",
      prompt: "Vì bể nuôi nhiều tạp chất nên chúng tôi đã thống nhất lát nữa sẽ cùng vệ sinh bể nuôi. (청소하다)",
      answer: "수조에 이물질이 많아서 이따가 같이 수조 청소를 하기로 했어요.",
      note: "Thỏa thuận -> -기로 했어요",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: "g13",
      branch: "giro",
      branchLabel: "-기로 하다",
      prompt: "Vì cá có vẻ đã lớn nhiều nên chúng tôi đã quyết định buổi chiều sẽ làm công việc phân loại. (선별 작업을 하다)",
      answer: "물고기들이 많이 자란 것 같아서 오후에 선별 작업을 하기로 했어요.",
      note: "Quyết định -> -기로 했어요",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: "g14",
      branch: "giro",
      branchLabel: "-기로 하다",
      prompt: "Vì nồng độ oxy thấp nên chúng tôi đã quyết định lắp thêm một máy sục khí oxy. (설치하다)",
      answer: "산소 농도가 낮아서 산소 공급기를 한 대 더 설치하기로 했어요.",
      note: "Quyết định -> -기로 했어요",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: "g15",
      branch: "giro",
      branchLabel: "-기로 하다",
      prompt: "Vì phát hiện máy bơm gặp trục trặc nên chúng tôi đã quyết định đem đi sửa. (맡기다)",
      answer: "펌프에 문제가 발견돼서 수리를 맡기기로 했어요.",
      note: "Quyết định -> -기로 했어요",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: BẪY CHỌN ĐUÔI '-는 동안에' vs '동안에' vs '-기로 했어요' (14 câu — 3 nút chọn lớn)
  particles: [
    {
      id: 1,
      sentence: "그물을 세척하( ? ) 밧줄을 가져오세요.",
      hintVi: "세척하다",
      options: ["-는 동안에", "동안에", "-기로 했어요"],
      answer: "-는 동안에",
      explanation: "Động từ + -는 동안에 -> 세척하는 동안에."
    },
    {
      id: 2,
      sentence: "일주일 ( ? ) 작업 교육을 받았어요.",
      hintVi: "일주일",
      options: ["-는 동안에", "동안에", "-기로 했어요"],
      answer: "동안에",
      explanation: "Danh từ chỉ thời gian + 동안에 (không gắn -는)."
    },
    {
      id: 3,
      sentence: "오늘 그물을 수선하( ? ).",
      hintVi: "수선하다",
      options: ["-는 동안에", "동안에", "-기로 했어요"],
      answer: "-기로 했어요",
      explanation: "Quyết định / kế hoạch đã chốt -> 수선하기로 했어요."
    },
    {
      id: 4,
      sentence: "통발을 설치하( ? ) 배가 흔들리지 않게 하세요.",
      hintVi: "설치하다",
      options: ["-는 동안에", "동안에", "-기로 했어요"],
      answer: "-는 동안에",
      explanation: "Động từ + -는 동안에 -> 설치하는 동안에."
    },
    {
      id: 5,
      sentence: "점심시간 ( ? ) 잠깐 쉬었어요.",
      hintVi: "점심시간",
      options: ["-는 동안에", "동안에", "-기로 했어요"],
      answer: "동안에",
      explanation: "Danh từ chỉ thời gian + 동안에 (không gắn -는)."
    },
    {
      id: 6,
      sentence: "다음 주에 새 펌프를 설치하( ? ).",
      hintVi: "설치하다",
      options: ["-는 동안에", "동안에", "-기로 했어요"],
      answer: "-기로 했어요",
      explanation: "Kế hoạch đã chốt -> 설치하기로 했어요."
    },
    {
      id: 7,
      sentence: "갑판을 청소하( ? ) 푸캄 씨는 밧줄을 정리하세요.",
      hintVi: "청소하다",
      options: ["-는 동안에", "동안에", "-기로 했어요"],
      answer: "-는 동안에",
      explanation: "Động từ + -는 동안에 -> 청소하는 동안에."
    },
    {
      id: 8,
      sentence: "두 시간 ( ? ) 수조를 청소했어요.",
      hintVi: "두 시간",
      options: ["-는 동안에", "동안에", "-기로 했어요"],
      answer: "동안에",
      explanation: "Danh từ chỉ thời gian + 동안에 (không gắn -는)."
    },
    {
      id: 9,
      sentence: "산소 농도가 낮아서 산소 공급기를 한 대 더 설치하( ? ).",
      hintVi: "설치하다",
      options: ["-는 동안에", "동안에", "-기로 했어요"],
      answer: "-기로 했어요",
      explanation: "Quyết định đã chốt -> 설치하기로 했어요."
    },
    {
      id: 10,
      sentence: "페인트를 칠하( ? ) 냄새가 많이 날 거예요.",
      hintVi: "칠하다",
      options: ["-는 동안에", "동안에", "-기로 했어요"],
      answer: "-는 동안에",
      explanation: "Động từ + -는 동안에 -> 칠하는 동안에."
    },
    {
      id: 11,
      sentence: "한 달 ( ? ) 양식장에서 일했어요.",
      hintVi: "한 달",
      options: ["-는 동안에", "동안에", "-기로 했어요"],
      answer: "동안에",
      explanation: "Danh từ chỉ thời gian + 동안에 (không gắn -는)."
    },
    {
      id: 12,
      sentence: "수조의 수온이 높아서 온도를 조절하( ? ).",
      hintVi: "조절하다",
      options: ["-는 동안에", "동안에", "-기로 했어요"],
      answer: "-기로 했어요",
      explanation: "Quyết định đã chốt -> 조절하기로 했어요."
    },
    {
      id: 13,
      sentence: "펌프가 작동하( ? ) 소음이 날 수 있어요.",
      hintVi: "작동하다",
      options: ["-는 동안에", "동안에", "-기로 했어요"],
      answer: "-는 동안에",
      explanation: "Động từ + -는 동안에 -> 작동하는 동안에."
    },
    {
      id: 14,
      sentence: "물고기 사료가 얼마 남지 않아서 오늘 주문하( ? ).",
      hintVi: "주문하다",
      options: ["-는 동안에", "동안에", "-기로 했어요"],
      answer: "-기로 했어요",
      explanation: "Quyết định đã chốt -> 주문하기로 했어요."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT — phân bổ đều đáp án đúng 0/1/2/3)
  reading: [
    {
      id: 1,
      type: "그림을 보고 맞는 문장 고르기 (Trang 184)",
      prompt: "다음 그림을 보고 맞는 단어나 문장을 고르십시오.",
      svgType: "tongbal",
      options: ["통발입니다.", "그물입니다.", "부표입니다.", "밧줄입니다."],
      correctIndex: 0,
      explanation: "Hình vẽ là lồng/bẫy bắt cá (통발) -> ① 통발입니다. Các đáp án khác: ② 그물 (lưới đánh cá), ③ 부표 (phao nổi), ④ 밧줄 (dây thừng)."
    },
    {
      id: 2,
      type: "빈칸에 들어갈 말 고르기 (Trang 184)",
      prompt: "빈칸에 들어갈 알맞은 것을 고르십시오.",
      passage: "젖은 그물은 햇빛에 ( ____ ) 후에 보관해야 합니다.",
      options: ["데운", "말린", "태운", "녹인"],
      correctIndex: 1,
      explanation: "Lưới bị ướt cần phải phơi khô (말린) dưới ánh nắng mặt trời rồi mới cất giữ. (데우다: hâm nóng, 태우다: đốt cháy, 녹이다: làm tan chảy)."
    },
    {
      id: 3,
      type: "빈칸에 들어갈 말 고르기 (Trang 184)",
      prompt: "빈칸에 들어갈 알맞은 것을 고르십시오.",
      passage: "지금 사용하는 펌프의 소음이 심합니다. 그래서 새로운 펌프를 ( ____ ).",
      options: ["청소하려고 합니다", "측정하려고 합니다", "보관하려고 합니다", "설치하려고 합니다"],
      correctIndex: 3,
      explanation: "Máy bơm đang dùng kêu rất ồn nên dự định lắp đặt (설치하려고 합니다) máy bơm mới."
    },
    {
      id: 4,
      type: "설명에 맞는 단어 고르기 (Trang 184)",
      prompt: "다음 설명에 알맞은 것을 고르십시오.",
      passage: "양식장에서 물고기를 크기와 건강 상태에 따라 분류하는 작업입니다.",
      options: ["제거 작업", "출하 작업", "선별 작업", "교체 작업"],
      correctIndex: 2,
      explanation: "Phân loại cá theo kích cỡ và tình trạng sức khỏe tại trại nuôi là công việc phân loại (선별 작업)."
    },
    {
      id: 5,
      type: "내용과 같은 것 고르기 (Trang 184 — Nguyên văn)",
      prompt: "다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "양식업은 조개, 해조류, 어류 등을 기르는 산업을 말합니다. 한국에서는 굴, 새우, 조개 등 다양한 수산물이 양식되고 있는데, 고부가가치의 수산물로 범위가 확대되고 있습니다. 한국의 양식업은 생산량을 기준으로 이미 어업의 생산량을 넘어섰으며, 다양한 기술을 도입하여 양식의 효율성을 높이고 있습니다.",
      vocab: [
        { kr: "양식업", vi: "ngành nuôi trồng thủy sản" },
        { kr: "조개", vi: "nghêu, sò, loài có vỏ" },
        { kr: "해조류", vi: "rong biển, tảo biển" },
        { kr: "어류", vi: "các loài cá" },
        { kr: "굴", vi: "con hàu" },
        { kr: "새우", vi: "con tôm" },
        { kr: "고부가가치", vi: "giá trị gia tăng cao" },
        { kr: "생산량", vi: "sản lượng" },
        { kr: "도입하다", vi: "áp dụng, đưa vào" },
        { kr: "효율성", vi: "tính hiệu quả" }
      ],
      translation: "Ngành nuôi trồng thủy sản là ngành nuôi các loài có vỏ, rong tảo biển, cá... Tại Hàn Quốc, nhiều loại thủy sản đa dạng như hàu, tôm, sò đang được nuôi trồng và phạm vi đang mở rộng sang các loại thủy sản có giá trị gia tăng cao. Tính theo sản lượng, ngành nuôi trồng thủy sản của Hàn Quốc đã vượt qua sản lượng khai thác đánh bắt, đồng thời đang áp dụng nhiều công nghệ đa dạng để nâng cao hiệu quả nuôi trồng.",
      options: [
        "한국에서는 조개를 양식하지 않습니다.",
        "한국은 양식업보다 어업의 생산량이 많습니다.",
        "한국에서 양식되는 수산물은 해조류에 한정됩니다.",
        "한국은 효율적인 양식을 위해 다양한 기술을 도입하고 있습니다."
      ],
      correctIndex: 3,
      explanation: "Đoạn văn nêu rõ '다양한 기술을 도입하여 양식의 효율성을 높이고 있습니다' (áp dụng nhiều công nghệ đa dạng để nâng cao hiệu quả nuôi trồng) -> đáp án đúng là ④."
    },
    {
      id: 6,
      type: "문법 확인: -는 동안에 / 동안 (Mở rộng)",
      prompt: "다음 중 문법적으로 맞는 문장을 고르십시오.",
      options: [
        "일주일 동안 작업 교육을 받았어요.",
        "일주일 는 동안 작업 교육을 받았어요.",
        "그물을 세척동안에 밧줄을 가져오세요.",
        "오늘 펌프를 점검하는 동안 했어요."
      ],
      correctIndex: 0,
      explanation: "Danh từ chỉ thời gian + 동안 -> ① 일주일 동안 작업 교육을 받았어요. (đúng). Câu ③ phải sửa thành 세척하는 동안에; câu ④ phải sửa thành 점검하기로 했어요."
    },
    {
      id: 7,
      type: "빈칸에 들어갈 말 고르기: -기로 하다 (Mở rộng)",
      prompt: "빈칸에 들어갈 알맞은 것을 고르십시오.",
      passage: "수조에 이물질이 많아서 오늘 수조 청소를 ( ____ ).",
      options: ["하는 동안에", "하기로 했어요", "하지 말고", "할 텐데"],
      correctIndex: 1,
      explanation: "Cấu trúc quyết định / kế hoạch đã chốt -기로 했어요 -> 'Vì bể nuôi nhiều tạp chất nên hôm nay chúng tôi quyết định vệ sinh bể nuôi'."
    },
    {
      id: 8,
      type: "빈칸에 들어갈 말 고르기: 어휘 (Mở rộng)",
      prompt: "빈칸에 들어갈 알맞은 것을 고르십시오.",
      passage: "호스가 꼬이거나 ( ____ ) 않도록 특별히 주의해야 돼요.",
      options: ["찢어지지", "흔들리지", "접히지", "말리지"],
      correctIndex: 2,
      explanation: "Khi kéo ống nước cần chú ý đặc biệt để ống không bị xoắn (꼬이다) hoặc bị gập (접히다) -> ③ 접히지."
    }
  ]
};
