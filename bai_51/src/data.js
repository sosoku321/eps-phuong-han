const LESSON_DATA = {
  meta: {
    lessonNumber: 51,
    titleKr: "숙박 서비스",
    titleVi: "Dịch vụ lưu trú",
    pdfPath: "./assets/pdf/Dap_an_Bai_51_EPS.pdf",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai51"
  },

  // TAB 1: LUYỆN NGHE VẬT DỤNG KHÁCH SẠN & DỌN PHÒNG (12 câu — phân bổ đều đáp án đúng 0/1/2/3)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Dụng cụ vệ sinh",
      audio: "./assets/audio/q01.mp3",
      transcript: "마른걸레",
      translation: "khăn / giẻ khô",
      answer: "마른걸레",
      options: ["마른걸레", "대걸레", "수건", "목욕가운"],
      correctIndex: 0,
      explanation: "마른걸레 là khăn / giẻ khô dùng lau sạch nước trên sàn nhà tắm hoặc bề mặt."
    },
    {
      id: 2,
      level: "Cấp 1 — Dụng cụ vệ sinh",
      audio: "./assets/audio/q02.mp3",
      transcript: "대걸레",
      translation: "cây lau nhà",
      answer: "대걸레",
      options: ["마른걸레", "대걸레", "시트", "방향제"],
      correctIndex: 1,
      explanation: "대걸레 là cây lau nhà có cán dài, khác với 마른걸레 (khăn/giẻ khô)."
    },
    {
      id: 3,
      level: "Cấp 1 — Thao tác điện đối lập",
      audio: "./assets/audio/q03.mp3",
      transcript: "플러그를 꽂다",
      translation: "cắm phích cắm",
      answer: "플러그를 꽂다",
      options: ["플러그를 빼다", "마스터키를 대다", "플러그를 꽂다", "스위치를 끄다"],
      correctIndex: 2,
      explanation: "플러그를 꽂다 là cắm phích cắm vào ổ điện."
    },
    {
      id: 4,
      level: "Cấp 1 — Thao tác điện đối lập",
      audio: "./assets/audio/q04.mp3",
      transcript: "플러그를 빼다",
      translation: "rút phích cắm",
      answer: "플러그를 빼다",
      options: ["플러그를 꽂다", "마스터키를 떼다", "커튼을 치다", "플러그를 빼다"],
      correctIndex: 3,
      explanation: "플러그를 빼다 là rút phích cắm ra khỏi ổ điện."
    },
    {
      id: 5,
      level: "Cấp 2 — Thao tác thẻ khóa đối lập",
      audio: "./assets/audio/q05.mp3",
      transcript: "마스터키를 대다",
      translation: "chạm / quẹt thẻ khóa chủ",
      answer: "마스터키를 대다",
      options: ["마스터키를 대다", "마스터키를 떼다", "플러그를 꽂다", "스위치를 켜다"],
      correctIndex: 0,
      explanation: "마스터키를 대다 là chạm / quẹt thẻ khóa chủ lên ổ khóa cửa."
    },
    {
      id: 6,
      level: "Cấp 2 — Thao tác thẻ khóa đối lập",
      audio: "./assets/audio/q06.mp3",
      transcript: "마스터키를 떼다",
      translation: "nhấc thẻ khóa chủ ra",
      answer: "마스터키를 떼다",
      options: ["마스터키를 대다", "마스터키를 떼다", "플러그를 빼다", "쓰레기를 줍다"],
      correctIndex: 1,
      explanation: "마스터키를 떼다 là nhấc thẻ khóa chủ ra khỏi ổ khóa."
    },
    {
      id: 7,
      level: "Cấp 2 — Thẻ treo cửa buồng phòng",
      audio: "./assets/audio/q07.mp3",
      transcript: "DND 카드",
      translation: "thẻ đừng làm phiền",
      answer: "DND 카드",
      options: ["메이크업 카드", "메이드 보고서", "DND 카드", "마스터키"],
      correctIndex: 2,
      explanation: "DND 카드 là thẻ đừng làm phiền (từ chối dọn phòng)."
    },
    {
      id: 8,
      level: "Cấp 2 — Thẻ treo cửa buồng phòng",
      audio: "./assets/audio/q08.mp3",
      transcript: "메이크업 카드",
      translation: "thẻ yêu cầu dọn phòng",
      answer: "메이크업 카드",
      options: ["DND 카드", "메이드 보고서", "미니바", "메이크업 카드"],
      correctIndex: 3,
      explanation: "메이크업 카드 là thẻ yêu cầu dọn dẹp phòng khách."
    },
    {
      id: 9,
      level: "Cấp 3 — Hồ sơ & Đồ vải buồng phòng",
      audio: "./assets/audio/q09.mp3",
      transcript: "메이드 보고서",
      translation: "báo cáo buồng phòng",
      answer: "메이드 보고서",
      options: ["메이드 보고서", "DND 카드", "메이크업 카드", "하우스키핑 카트"],
      correctIndex: 0,
      explanation: "메이드 보고서 là báo cáo buồng phòng ghi tên và số lượng đồ cần bổ sung."
    },
    {
      id: 10,
      level: "Cấp 3 — Đồ vải buồng phòng",
      audio: "./assets/audio/q10.mp3",
      transcript: "침대보",
      translation: "ga trải giường",
      answer: "침대보",
      options: ["이불보", "침대보", "목욕가운", "수건"],
      correctIndex: 1,
      explanation: "침대보 (시트) là ga trải giường, khác với 이불보 (vỏ chăn)."
    },
    {
      id: 11,
      level: "Cấp 3 — Đồ vải buồng phòng",
      audio: "./assets/audio/q11.mp3",
      transcript: "이불보",
      translation: "vỏ chăn",
      answer: "이불보",
      options: ["침대보", "시트", "이불보", "수건"],
      correctIndex: 2,
      explanation: "이불보 là vỏ bọc chăn trên giường khách sạn."
    },
    {
      id: 12,
      level: "Cấp 3 — Xe đẩy dọn phòng",
      audio: "./assets/audio/q12.mp3",
      transcript: "하우스키핑 카트",
      translation: "xe đẩy dọn phòng",
      answer: "하우스키핑 카트",
      options: ["청소도구함", "수거함", "미니바", "하우스키핑 카트"],
      correctIndex: 3,
      explanation: "하우스키핑 카트 là xe đẩy chở dụng cụ vệ sinh, khăn và nước suối đi dọn phòng."
    }
  ],

  // TAB 2: FLASHCARD ĐỒ DÙNG KHÁCH SẠN, DỌN PHÒNG & DU LỊCH (61 thẻ đơn lẻ, không phiên âm)
  vocab: [
    // Phòng vật tư khách sạn (29 thẻ) — blue
    { id: "v01", kr: "비품실", vi: "phòng vật tư", group: "Phòng vật tư khách sạn", color: "blue", audio: "./assets/audio/v01.mp3" },
    { id: "v02", kr: "린넨실", vi: "phòng đồ vải", group: "Phòng vật tư khách sạn", color: "blue", audio: "./assets/audio/v02.mp3" },
    { id: "v03", kr: "청소도구함", vi: "tủ dụng cụ vệ sinh", group: "Phòng vật tư khách sạn", color: "blue", audio: "./assets/audio/v03.mp3" },
    { id: "v04", kr: "방향제", vi: "nước / chai xịt khử mùi phòng", group: "Phòng vật tư khách sạn", color: "blue", audio: "./assets/audio/v04.mp3" },
    { id: "v05", kr: "마른걸레", vi: "khăn / giẻ khô", group: "Phòng vật tư khách sạn", color: "blue", audio: "./assets/audio/v05.mp3" },
    { id: "v06", kr: "대걸레", vi: "cây lau nhà", group: "Phòng vật tư khách sạn", color: "blue", audio: "./assets/audio/v06.mp3" },
    { id: "v07", kr: "목욕가운", vi: "áo choàng tắm", group: "Phòng vật tư khách sạn", color: "blue", audio: "./assets/audio/v07.mp3" },
    { id: "v08", kr: "수건", vi: "khăn tắm", group: "Phòng vật tư khách sạn", color: "blue", audio: "./assets/audio/v08.mp3" },
    { id: "v09", kr: "시트", vi: "ga trải giường", group: "Phòng vật tư khách sạn", color: "blue", audio: "./assets/audio/v09.mp3" },
    { id: "v10", kr: "생수", vi: "nước đóng chai", group: "Phòng vật tư khách sạn", color: "blue", audio: "./assets/audio/v10.mp3" },
    { id: "v11", kr: "하우스키핑 카트", vi: "xe đẩy dọn phòng", group: "Phòng vật tư khách sạn", color: "blue", audio: "./assets/audio/v11.mp3" },
    { id: "v12", kr: "소모품", vi: "đồ tiêu hao", group: "Phòng vật tư khách sạn", color: "blue", audio: "./assets/audio/v12.mp3" },
    { id: "v13", kr: "어메니티", vi: "đồ tiện nghi", group: "Phòng vật tư khách sạn", color: "blue", audio: "./assets/audio/v13.mp3" },
    { id: "v14", kr: "샴푸", vi: "dầu gội", group: "Phòng vật tư khách sạn", color: "blue", audio: "./assets/audio/v14.mp3" },
    { id: "v15", kr: "린스", vi: "dầu xả", group: "Phòng vật tư khách sạn", color: "blue", audio: "./assets/audio/v15.mp3" },
    { id: "v16", kr: "바디워시", vi: "sữa tắm", group: "Phòng vật tư khách sạn", color: "blue", audio: "./assets/audio/v16.mp3" },
    { id: "v17", kr: "비누", vi: "xà phòng", group: "Phòng vật tư khách sạn", color: "blue", audio: "./assets/audio/v17.mp3" },
    { id: "v18", kr: "치약", vi: "kem đánh răng", group: "Phòng vật tư khách sạn", color: "blue", audio: "./assets/audio/v18.mp3" },
    { id: "v19", kr: "칫솔", vi: "bàn chải đánh răng", group: "Phòng vật tư khách sạn", color: "blue", audio: "./assets/audio/v19.mp3" },
    { id: "v20", kr: "플러그를 꽂다", vi: "cắm phích cắm", group: "Phòng vật tư khách sạn", color: "blue", audio: "./assets/audio/v20.mp3" },
    { id: "v21", kr: "플러그를 빼다", vi: "rút phích cắm", group: "Phòng vật tư khách sạn", color: "blue", audio: "./assets/audio/v21.mp3" },
    { id: "v22", kr: "마스터키를 대다", vi: "chạm / quẹt thẻ khóa chủ", group: "Phòng vật tư khách sạn", color: "blue", audio: "./assets/audio/v22.mp3" },
    { id: "v23", kr: "마스터키를 떼다", vi: "nhấc thẻ khóa chủ ra", group: "Phòng vật tư khách sạn", color: "blue", audio: "./assets/audio/v23.mp3" },
    { id: "v24", kr: "손잡이", vi: "tay nắm cửa", group: "Phòng vật tư khách sạn", color: "blue", audio: "./assets/audio/v24.mp3" },
    { id: "v25", kr: "수거함", vi: "thùng thu gom", group: "Phòng vật tư khách sạn", color: "blue", audio: "./assets/audio/v25.mp3" },
    { id: "v26", kr: "전화선", vi: "dây điện thoại", group: "Phòng vật tư khách sạn", color: "blue", audio: "./assets/audio/v26.mp3" },
    { id: "v27", kr: "객실", vi: "phòng khách", group: "Phòng vật tư khách sạn", color: "blue", audio: "./assets/audio/v27.mp3" },
    { id: "v28", kr: "전동식", vi: "chạy điện", group: "Phòng vật tư khách sạn", color: "blue", audio: "./assets/audio/v28.mp3" },
    { id: "v29", kr: "커튼을 치다", vi: "kéo rèm", group: "Phòng vật tư khách sạn", color: "blue", audio: "./assets/audio/v29.mp3" },

    // Dọn dẹp phòng khách (20 thẻ) — green
    { id: "v30", kr: "스위치를 켜다", vi: "bật công tắc", group: "Dọn dẹp phòng khách", color: "green", audio: "./assets/audio/v30.mp3" },
    { id: "v31", kr: "스위치를 끄다", vi: "tắt công tắc", group: "Dọn dẹp phòng khách", color: "green", audio: "./assets/audio/v31.mp3" },
    { id: "v32", kr: "얼룩", vi: "vết bẩn, vết ố", group: "Dọn dẹp phòng khách", color: "green", audio: "./assets/audio/v32.mp3" },
    { id: "v33", kr: "전등", vi: "bóng đèn", group: "Dọn dẹp phòng khách", color: "green", audio: "./assets/audio/v33.mp3" },
    { id: "v34", kr: "침대보", vi: "ga trải giường (từ thuần Hàn)", group: "Dọn dẹp phòng khách", color: "green", audio: "./assets/audio/v34.mp3" },
    { id: "v35", kr: "이불보", vi: "vỏ chăn", group: "Dọn dẹp phòng khách", color: "green", audio: "./assets/audio/v35.mp3" },
    { id: "v36", kr: "시트를 교체하다", vi: "thay ga trải giường", group: "Dọn dẹp phòng khách", color: "green", audio: "./assets/audio/v36.mp3" },
    { id: "v37", kr: "객실 전화기", vi: "điện thoại phòng", group: "Dọn dẹp phòng khách", color: "green", audio: "./assets/audio/v37.mp3" },
    { id: "v38", kr: "화장대", vi: "bàn trang điểm", group: "Dọn dẹp phòng khách", color: "green", audio: "./assets/audio/v38.mp3" },
    { id: "v39", kr: "쓰레기를 줍다", vi: "nhặt rác", group: "Dọn dẹp phòng khách", color: "green", audio: "./assets/audio/v39.mp3" },
    { id: "v40", kr: "미니바", vi: "tủ lạnh nhỏ", group: "Dọn dẹp phòng khách", color: "green", audio: "./assets/audio/v40.mp3" },
    { id: "v41", kr: "리모컨", vi: "điều khiển từ xa", group: "Dọn dẹp phòng khách", color: "green", audio: "./assets/audio/v41.mp3" },
    { id: "v42", kr: "헤어드라이어", vi: "máy sấy tóc", group: "Dọn dẹp phòng khách", color: "green", audio: "./assets/audio/v42.mp3" },
    { id: "v43", kr: "슬리퍼", vi: "dép đi trong phòng", group: "Dọn dẹp phòng khách", color: "green", audio: "./assets/audio/v43.mp3" },
    { id: "v44", kr: "옷걸이", vi: "móc treo áo", group: "Dọn dẹp phòng khách", color: "green", audio: "./assets/audio/v44.mp3" },
    { id: "v45", kr: "스낵", vi: "đồ ăn vặt", group: "Dọn dẹp phòng khách", color: "green", audio: "./assets/audio/v45.mp3" },
    { id: "v46", kr: "DND 카드", vi: "thẻ đừng làm phiền", group: "Dọn dẹp phòng khách", color: "green", audio: "./assets/audio/v46.mp3" },
    { id: "v47", kr: "메이크업 카드", vi: "thẻ yêu cầu dọn phòng", group: "Dọn dẹp phòng khách", color: "green", audio: "./assets/audio/v47.mp3" },
    { id: "v48", kr: "메이드 보고서", vi: "báo cáo buồng phòng", group: "Dọn dẹp phòng khách", color: "green", audio: "./assets/audio/v48.mp3" },
    { id: "v49", kr: "가져다 놓다", vi: "đem đến đặt / để lại", group: "Dọn dẹp phòng khách", color: "green", audio: "./assets/audio/v49.mp3" },

    // Du lịch & EPS bổ sung (12 thẻ) — orange
    { id: "v50", kr: "관광지", vi: "địa điểm du lịch", group: "Du lịch & EPS bổ sung", color: "orange", audio: "./assets/audio/v50.mp3" },
    { id: "v51", kr: "문화유산", vi: "di sản văn hóa", group: "Du lịch & EPS bổ sung", color: "orange", audio: "./assets/audio/v51.mp3" },
    { id: "v52", kr: "자연 경관", vi: "cảnh quan thiên nhiên", group: "Du lịch & EPS bổ sung", color: "orange", audio: "./assets/audio/v52.mp3" },
    { id: "v53", kr: "관광객", vi: "khách du lịch", group: "Du lịch & EPS bổ sung", color: "orange", audio: "./assets/audio/v53.mp3" },
    { id: "v54", kr: "불국사", vi: "chùa Bulguksa", group: "Du lịch & EPS bổ sung", color: "orange", audio: "./assets/audio/v54.mp3" },
    { id: "v55", kr: "하회마을", vi: "làng cổ Hahoe", group: "Du lịch & EPS bổ sung", color: "orange", audio: "./assets/audio/v55.mp3" },
    { id: "v56", kr: "한옥마을", vi: "làng nhà cổ Hanok", group: "Du lịch & EPS bổ sung", color: "orange", audio: "./assets/audio/v56.mp3" },
    { id: "v57", kr: "한라산", vi: "núi Hallasan", group: "Du lịch & EPS bổ sung", color: "orange", audio: "./assets/audio/v57.mp3" },
    { id: "v58", kr: "등산로", vi: "đường leo núi", group: "Du lịch & EPS bổ sung", color: "orange", audio: "./assets/audio/v58.mp3" },
    { id: "v59", kr: "근대골목투어", vi: "tour hẻm phố lịch sử", group: "Du lịch & EPS bổ sung", color: "orange", audio: "./assets/audio/v59.mp3" },
    { id: "v60", kr: "객실 점검", vi: "kiểm tra buồng phòng", group: "Du lịch & EPS bổ sung", color: "orange", audio: "./assets/audio/v60.mp3" },
    { id: "v61", kr: "유니폼", vi: "đồng phục", group: "Du lịch & EPS bổ sung", color: "orange", audio: "./assets/audio/v61.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-았다가/었다가' & '반말' (15 thẻ)
  // Mặt trước tuyệt đối không ghi chú thích quy tắc ngữ pháp.
  grammar: [
    {
      id: "g01",
      branch: "atdaga",
      branchLabel: "-았다가/었다가 (Làm xong A rồi B)",
      prompt: "Hãy thử rút phích cắm ra rồi cắm lại xem. (빼다)",
      answer: "플러그를 뺐다가 다시 꽂아 보세요.",
      note: "빼다 -> 뺐다가",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: "g02",
      branch: "atdaga",
      branchLabel: "-았다가/었다가 (Làm xong A rồi B)",
      prompt: "Thẻ khóa chủ này chạm lên phía trên tay nắm cửa rồi nhấc ra là được. (대다)",
      answer: "이 마스터키는 손잡이 위쪽에 댔다가 떼면 돼요.",
      note: "대다 -> 댔다가",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: "g03",
      branch: "atdaga",
      branchLabel: "-았다가/었다가 (Làm xong A rồi B)",
      prompt: "Nếu kéo xe đẩy dọn phòng lại rồi đẩy đi thì sẽ di chuyển đấy. (당기다)",
      answer: "하우스키핑 카트를 당겼다가 밀면 움직일 거예요.",
      note: "당기다 -> 당겼다가",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: "g04",
      branch: "atdaga",
      branchLabel: "-았다가/었다가 (Làm xong A rồi B)",
      prompt: "Phải nhấn nút này rồi thả ra thì mới hoạt động. (누르다)",
      answer: "이 버튼을 눌렀다가 떼어야 작동해요.",
      note: "누르다 bất quy tắc ㅡ -> 눌렀다가",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: "g05",
      branch: "atdaga",
      branchLabel: "-았다가/었다가 (Làm xong A rồi B)",
      prompt: "Hãy thử tắt nguồn rồi bật lại xem. (끄다)",
      answer: "전원을 껐다가 다시 켜 보세요.",
      note: "끄다 -> 껐다가",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: "g06",
      branch: "atdaga",
      branchLabel: "-았다가/었다가 (Làm xong A rồi B)",
      prompt: "Tôi đã về quê rồi quay lại vào tuần trước. (가다)",
      answer: "고향에 갔다가 지난주에 돌아왔어요.",
      note: "가다 nguyên âm ㅏ -> 갔다가",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: "g07",
      branch: "atdaga",
      branchLabel: "-았다가/었다가 (Làm xong A rồi B)",
      prompt: "Vì lạnh nên mặc áo khoác vào rồi nóng quá lại cởi ra. (입다)",
      answer: "추워서 점퍼를 입었다가 더워서 다시 벗었어요.",
      note: "입다 nguyên âm ㅣ -> 입었다가",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: "g08",
      branch: "atdaga",
      branchLabel: "-았다가/었다가 (Làm xong A rồi B)",
      prompt: "Đã hẹn gặp Dara nhưng có việc gấp nên hủy rồi. (약속하다)",
      answer: "다라 씨와 만날 약속을 했다가 급한 일이 있어서 취소했어요.",
      note: "하다 -> 했다가",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: "g09",
      branch: "banmal",
      branchLabel: "반말 (Lối nói thân mật)",
      prompt: 'Thay ga trải giường bằng cái mới đi. ("교체하세요.")',
      answer: "시트를 새것으로 교체해.",
      note: "반말 mệnh lệnh -> -아/어",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: "g10",
      branch: "banmal",
      branchLabel: "반말 (Lối nói thân mật)",
      prompt: 'Ở đây là phòng vật tư đấy. ("비품실이에요.")',
      answer: "여기는 비품실이야.",
      note: "Danh từ có 받침 -> -이야",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: "g11",
      branch: "banmal",
      branchLabel: "반말 (Lối nói thân mật)",
      prompt: 'Cậu đã bật nguồn chưa? ("전원을 켰어요?")',
      answer: "전원을 켰어?",
      note: "반말 câu hỏi -> -아/어",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: "g12",
      branch: "banmal",
      branchLabel: "반말 (Lối nói thân mật)",
      prompt: 'Chưa, mình chưa bật. ("아니요, 안 켰어요.")',
      answer: "아니, 안 켰어.",
      note: "Đáp phủ định 반말 -> 아니",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: "g13",
      branch: "banmal",
      branchLabel: "반말 (Lối nói thân mật)",
      prompt: 'Để dép và áo choàng tắm ở đâu vậy? ("어디에 둡니까?")',
      answer: "슬리퍼와 목욕가운은 어디에 두니?",
      note: "반말 câu hỏi -> -니",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: "g14",
      branch: "banmal",
      branchLabel: "반말 (Lối nói thân mật)",
      prompt: 'Phải dọn dưới gầm giường nên cùng khiêng giường lên đi. ("같이 듭시다.")',
      answer: "침대 밑을 청소해야 하니까 침대를 같이 들자.",
      note: "반말 rủ rê -> -자",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: "g15",
      branch: "banmal",
      branchLabel: "반말 (Lối nói thân mật)",
      prompt: 'Dọn dẹp xong thì kéo rèm lại nhé. ("커튼을 치세요.")',
      answer: "청소가 끝나면 커튼을 쳐.",
      note: "반말 mệnh lệnh -> -아/어",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: BẪY CHIA ĐUÔI '-았다가 / -었다가 / -했다가' (14 câu, 3 nút chọn lớn)
  particles: [
    {
      id: 1,
      sentence: "고향에 ( ? ) 지난주에 돌아왔어요.",
      hintVi: "가다",
      options: ["-았다가", "-었다가", "-했다가"],
      answer: "-았다가",
      explanation: "가다 có nguyên âm cuối ㅏ -> 갔다가."
    },
    {
      id: 2,
      sentence: "아까 창고에 ( ? ) 지금 나왔어요.",
      hintVi: "오다",
      options: ["-았다가", "-었다가", "-했다가"],
      answer: "-았다가",
      explanation: "오다 có nguyên âm cuối ㅗ -> 왔다가."
    },
    {
      id: 3,
      sentence: "창문을 ( ? ) 다시 열었어요.",
      hintVi: "닫다",
      options: ["-았다가", "-었다가", "-했다가"],
      answer: "-았다가",
      explanation: "닫다 có nguyên âm cuối ㅏ -> 닫았다가."
    },
    {
      id: 4,
      sentence: "물고기를 ( ? ) 다시 놓아 주었어요.",
      hintVi: "잡다",
      options: ["-았다가", "-었다가", "-했다가"],
      answer: "-았다가",
      explanation: "잡다 có nguyên âm cuối ㅏ -> 잡았다가."
    },
    {
      id: 5,
      sentence: "플러그를 ( ? ) 다시 꽂아 보세요.",
      hintVi: "빼다",
      options: ["-았다가", "-었다가", "-했다가"],
      answer: "-었다가",
      explanation: "빼다 có nguyên âm cuối ㅐ -> 뺐다가."
    },
    {
      id: 6,
      sentence: "마스터키를 ( ? ) 떼면 돼요.",
      hintVi: "대다",
      options: ["-았다가", "-었다가", "-했다가"],
      answer: "-었다가",
      explanation: "대다 có nguyên âm cuối ㅐ -> 댔다가."
    },
    {
      id: 7,
      sentence: "카트를 살짝 ( ? ) 앞으로 미세요.",
      hintVi: "당기다",
      options: ["-았다가", "-었다가", "-했다가"],
      answer: "-었다가",
      explanation: "당기다 có nguyên âm cuối ㅣ -> 당겼다가."
    },
    {
      id: 8,
      sentence: "에어컨을 ( ? ) 다시 껐어요.",
      hintVi: "켜다",
      options: ["-았다가", "-었다가", "-했다가"],
      answer: "-었다가",
      explanation: "켜다 có nguyên âm cuối ㅕ -> 켰다가."
    },
    {
      id: 9,
      sentence: "문을 ( ? ) 다시 닫았어요.",
      hintVi: "열다",
      options: ["-았다가", "-었다가", "-했다가"],
      answer: "-었다가",
      explanation: "열다 có nguyên âm cuối ㅕ -> 열었다가."
    },
    {
      id: 10,
      sentence: "시트를 수거함에 ( ? ) 다시 꺼냈어요.",
      hintVi: "넣다",
      options: ["-았다가", "-었다가", "-했다가"],
      answer: "-었다가",
      explanation: "넣다 có nguyên âm cuối ㅓ -> 넣었다가."
    },
    {
      id: 11,
      sentence: "이 버튼을 ( ? ) 떼어야 작동해요.",
      hintVi: "누르다",
      options: ["-았다가", "-었다가", "-했다가"],
      answer: "-었다가",
      explanation: "누르다 bất quy tắc ㅡ -> 눌렀다가."
    },
    {
      id: 12,
      sentence: "다라 씨와 ( ? ) 취소했어요.",
      hintVi: "약속하다",
      options: ["-았다가", "-었다가", "-했다가"],
      answer: "-했다가",
      explanation: "Đuôi 하다 -> 약속했다가."
    },
    {
      id: 13,
      sentence: "테이블을 ( ? ) 다시 닦았어요.",
      hintVi: "청소하다",
      options: ["-았다가", "-었다가", "-했다가"],
      answer: "-했다가",
      explanation: "Đuôi 하다 -> 청소했다가."
    },
    {
      id: 14,
      sentence: "시트를 ( ? ) 얼룩이 있어 다시 바꿨어요.",
      hintVi: "교체하다",
      options: ["-았다가", "-었다가", "-했다가"],
      answer: "-했다가",
      explanation: "Đuôi 하다 -> 교체했다가."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      type: "Nhận diện tranh minh họa (Trang 224)",
      prompt: "다음 그림을 보고 맞는 문장을 고르십시오.",
      svgType: "change_sheet",
      passage: "",
      options: [
        "시트를 교체하고 있습니다.",
        "대걸레로 바닥을 닦고 있습니다.",
        "하우스키핑 카트를 밀고 있습니다.",
        "플러그를 꽂고 있습니다."
      ],
      correctIndex: 0,
      explanation: "Hình minh họa là người đang thay ga trải giường mới -> ① 시트를 교체하고 있습니다. (② đang lau sàn bằng cây lau, ③ đang đẩy xe dọn phòng, ④ đang cắm phích điện)."
    },
    {
      id: 2,
      type: "Điền vào chỗ trống (Trang 224)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "욕조나 세면대에 있는 ( ____ )이/가 지워지지 않을 때는 세제를 뿌립니다. 그리고 조금 후에 마른걸레로 닦으면 깨끗하게 지울 수 있습니다.",
      options: [
        "냄새",
        "얼룩",
        "물건",
        "칫솔"
      ],
      correctIndex: 1,
      explanation: "Trên bồn tắm hoặc bồn rửa mặt có vết bẩn/vết ố khó tẩy thì xịt chất tẩy rửa rồi lau bằng giẻ khô -> ② 얼룩."
    },
    {
      id: 3,
      type: "Điền vào chỗ trống (Trang 224)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "청소를 하기 전에 먼저 객실에 손님이 있는지 확인해야 합니다. 객실 문이 닫혀 있거나 DND 카드가 없으면 먼저 벨을 ( ____ ).",
      options: [
        "세워야 합니다",
        "눌러야 합니다",
        "요청해야 합니다",
        "확인해야 합니다"
      ],
      correctIndex: 1,
      explanation: "Trước khi dọn phòng nếu cửa đóng và không treo thẻ DND thì phải nhấn chuông trước -> ② 눌러야 합니다 (벨을 누르다)."
    },
    {
      id: 4,
      type: "Đọc hiểu định nghĩa dụng cụ (Trang 224)",
      prompt: "다음은 무엇에 대한 설명입니까?",
      passage: "객실 청소에 필요한 청소용품과 린넨류 등을 싣고 이동할 수 있는 작업 도구입니다.",
      options: [
        "수레",
        "경운기",
        "컨베이어 벨트",
        "하우스키핑 카트"
      ],
      correctIndex: 3,
      explanation: "Dụng cụ chở đồ vệ sinh và đồ vải cần cho việc dọn phòng khách sạn là xe đẩy dọn phòng -> ④ 하우스키핑 카트."
    },
    {
      id: 5,
      type: "Đọc hiểu đoạn văn (Nguyên văn trang 224)",
      prompt: "다음 글의 내용과 같은 것을 고르십시오.",
      passage: "한국의 대도시는 도시마다 다른 특색을 지니고 있습니다. 서울은 한국의 과거와 현대가 공존하는 곳이며 밤늦게까지 쇼핑을 즐길 수 있어 여행객이 가장 많이 찾는 도시입니다. 부산은 바다가 아름답고 맛집들이 많아 인기가 많습니다. 그리고 근대사의 흔적이 남아 있는 대구는 골목길을 따라 걷는 근대골목 투어가 관광객들의 발길을 끌고 있습니다.",
      vocab: [
        { kr: "대도시", vi: "thành phố lớn" },
        { kr: "특색을 지니다", vi: "mang nét đặc trưng" },
        { kr: "과거와 현대가 공존하다", vi: "quá khứ và hiện đại cùng tồn tại" },
        { kr: "밤늦게까지", vi: "đến khuya" },
        { kr: "여행객", vi: "du khách, khách du lịch" },
        { kr: "맛집", vi: "quán ăn ngon" },
        { kr: "인기가 많다", vi: "được yêu thích, nổi tiếng" },
        { kr: "근대사의 흔적", vi: "dấu tích lịch sử cận đại" },
        { kr: "골목길", vi: "con hẻm, ngõ nhỏ" },
        { kr: "근대골목 투어", vi: "tour hẻm phố lịch sử" },
        { kr: "발길을 끌다", vi: "thu hút bước chân (khách du lịch)" }
      ],
      translation: "Các thành phố lớn ở Hàn Quốc mỗi nơi đều mang một nét đặc trưng riêng. Seoul là nơi quá khứ và hiện đại của Hàn Quốc cùng tồn tại, đồng thời du khách có thể tận hưởng việc mua sắm đến tận khuya nên là thành phố được nhiều du khách tìm đến nhất. Busan rất được yêu thích vì có biển đẹp và nhiều quán ăn ngon. Còn Daegu, nơi còn lưu giữ dấu tích lịch sử cận đại, thu hút bước chân du khách bằng tour hẻm phố lịch sử đi dọc theo các con ngõ nhỏ.",
      options: [
        "한국의 대도시는 보통 분위기가 비슷합니다.",
        "서울에서는 근대골목투어를 즐길 수 있습니다.",
        "부산은 바다가 아름다워 여행객이 좋아합니다.",
        "맛집 여행을 하고 싶을 때는 대구에 가면 됩니다."
      ],
      correctIndex: 2,
      explanation: "Đoạn văn nói Busan có biển đẹp và nhiều quán ăn ngon nên được yêu thích -> ③ đúng. (① sai vì mỗi thành phố có đặc trưng khác nhau; ② và ④ nhầm lẫn giữa Seoul, Busan và Daegu)."
    },
    {
      id: 6,
      type: "Ngữ pháp -았다가/었다가 (Mở rộng)",
      prompt: "다음 중 문법적으로 올바른 문장을 고르십시오.",
      passage: "",
      options: [
        "플러그를 뺐다가 다시 꽂아 보세요.",
        "플러그를 빼었다가 다시 꽂아 보세요.",
        "하우스키핑 카트를 당기었다가 미세요.",
        "다라 씨와 약속았다가 취소했어요."
      ],
      correctIndex: 0,
      explanation: "① đúng (빼 + 었다가 rút gọn thành 뺐다가). ② và ③ chưa rút gọn đúng tự nhiên (phải là 뺐다가, 당겼다가). ④ sai vì đuôi 하다 phải đổi thành 했다가 (약속했다가)."
    },
    {
      id: 7,
      type: "Ngữ pháp 반말 (Mở rộng)",
      prompt: '다음 말에 대한 반말 대답으로 가장 알맞은 것을 고르십시오.\n"내일은 늦지 마세요."',
      passage: "",
      options: [
        "응, 일찍 올게.",
        "네, 일찍 올게요.",
        "아니, 일찍 오지 마.",
        "여기는 비품실이야."
      ],
      correctIndex: 0,
      explanation: '① đúng — là câu đáp lại thân mật (반말) tự nhiên cho lời nhắc "내일은 늦지 마세요." (Ngày mai đừng đi muộn nhé -> Ừ, mình sẽ đến sớm). ② là kính ngữ (-요); ③ và ④ không khớp ngữ cảnh.'
    },
    {
      id: 8,
      type: "Từ vựng thẻ treo cửa (Mở rộng)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "객실 청소나 서비스를 거절할 때 문에 걸어 두는 카드는 ( ____ )입니다.",
      options: [
        "DND 카드",
        "메이크업 카드",
        "메이드 보고서",
        "마스터키"
      ],
      correctIndex: 0,
      explanation: "Thẻ treo ở cửa khi từ chối dọn phòng hoặc dịch vụ khách sạn là thẻ đừng làm phiền -> ① DND 카드."
    }
  ]
};
