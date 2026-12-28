const LESSON_DATA = {
  meta: {
    lessonId: "bai_59",
    titleKr: "출입국관리법",
    titleVi: "Luật Quản lý Xuất nhập cảnh",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai59",
    pdfPath: "./assets/pdf/Dap_an_Bai_59_EPS.pdf"
  },

  // TAB 1: LUYỆN NGHE GIẤY TỜ & THỦ TỤC XUẤT NHẬP CẢNH (12 câu)
  listening: [
    {
      id: 1,
      level: "Đăng ký người nước ngoài",
      audio: "./assets/audio/q01.mp3",
      transcript: "통합신청서",
      answer: "통합신청서",
      translation: "đơn đăng ký tổng hợp",
      options: ["통합신청서", "마약 검사 확인서", "임대차 계약서", "사업자등록증 사본"],
      correctIndex: 0,
      explanation: "통합신청서 là đơn đăng ký tổng hợp (dùng khi đăng ký người nước ngoài, gia hạn hoặc đổi tư cách cư trú)."
    },
    {
      id: 2,
      level: "Đăng ký người nước ngoài",
      audio: "./assets/audio/q02.mp3",
      transcript: "마약 검사 확인서",
      answer: "마약 검사 확인서",
      translation: "giấy xác nhận kiểm tra chất gây nghiện",
      options: ["통합신청서", "마약 검사 확인서", "거주/숙소제공확인서", "구직등록필증"],
      correctIndex: 1,
      explanation: "마약 검사 확인서 là giấy xác nhận kiểm tra chất gây nghiện tại bệnh viện do Bộ Tư pháp chỉ định."
    },
    {
      id: 3,
      level: "Đăng ký người nước ngoài",
      audio: "./assets/audio/q03.mp3",
      transcript: "임대차 계약서",
      answer: "임대차 계약서",
      translation: "hợp đồng thuê nhà",
      options: ["거주/숙소제공확인서", "사업자등록증 사본", "임대차 계약서", "통합신청서"],
      correctIndex: 2,
      explanation: "임대차 계약서 là hợp đồng thuê nhà (nộp khi tự thuê nhà bên ngoài)."
    },
    {
      id: 4,
      level: "Đăng ký người nước ngoài",
      audio: "./assets/audio/q04.mp3",
      transcript: "거주/숙소제공확인서",
      answer: "거주/숙소제공확인서",
      translation: "giấy xác nhận cung cấp nơi ở / ký túc xá",
      options: ["임대차 계약서", "마약 검사 확인서", "자진 출국 각서", "거주/숙소제공확인서"],
      correctIndex: 3,
      explanation: "거주/숙소제공확인서 là giấy xác nhận cung cấp nơi ở/ký túc xá do công ty cấp."
    },
    {
      id: 5,
      level: "Đăng ký người nước ngoài",
      audio: "./assets/audio/q05.mp3",
      transcript: "사업자등록증 사본",
      answer: "사업자등록증 사본",
      translation: "bản sao giấy phép đăng ký kinh doanh",
      options: ["사업자등록증 사본", "구직등록필증", "통합신청서", "체류허가 신청 확인서"],
      correctIndex: 0,
      explanation: "사업자등록증 사본 là bản sao giấy phép đăng ký kinh doanh của công ty (do chủ sử dụng lao động chuẩn bị)."
    },
    {
      id: 6,
      level: "Gia hạn thời hạn cư trú",
      audio: "./assets/audio/q06.mp3",
      transcript: "구직등록필증",
      answer: "구직등록필증",
      translation: "giấy xác nhận đăng ký tìm việc",
      options: ["사업자등록증 사본", "구직등록필증", "자진 출국 각서", "마약 검사 확인서"],
      correctIndex: 1,
      explanation: "구직등록필증 là giấy xác nhận đăng ký tìm việc (khi muốn chuyển xưởng)."
    },
    {
      id: 7,
      level: "Gia hạn thời hạn cư trú",
      audio: "./assets/audio/q07.mp3",
      transcript: "자진 출국 각서",
      answer: "자진 출국 각서",
      translation: "bản cam kết tự nguyện xuất cảnh",
      options: ["구직등록필증", "통합신청서", "자진 출국 각서", "임대차 계약서"],
      correctIndex: 2,
      explanation: "자진 출국 각서 là bản cam kết tự nguyện xuất cảnh."
    },
    {
      id: 8,
      level: "Gia hạn thời hạn cư trú",
      audio: "./assets/audio/q08.mp3",
      transcript: "체류 기간 만료일",
      answer: "체류 기간 만료일",
      translation: "ngày hết hạn thời hạn cư trú",
      options: ["체류 가능 기간", "방문 예약", "수수료", "체류 기간 만료일"],
      correctIndex: 3,
      explanation: "체류 기간 만료일 là ngày hết hạn thời hạn cư trú."
    },
    {
      id: 9,
      level: "Gia hạn thời hạn cư trú",
      audio: "./assets/audio/q09.mp3",
      transcript: "체류 가능 기간",
      answer: "체류 가능 기간",
      translation: "tổng thời gian được phép cư trú",
      options: ["체류 가능 기간", "체류 기간 만료일", "불법 체류", "사업장 변경 가능 횟수"],
      correctIndex: 0,
      explanation: "체류 가능 기간 là tổng thời gian được phép cư trú (3 năm + 1 năm 10 tháng = 4 năm 10 tháng)."
    },
    {
      id: 10,
      level: "Thủ tục xuất nhập cảnh",
      audio: "./assets/audio/q10.mp3",
      transcript: "수수료",
      answer: "수수료",
      translation: "lệ phí làm thủ tục",
      options: ["신분증", "수수료", "목록", "여유"],
      correctIndex: 1,
      explanation: "수수료 là lệ phí khi làm thủ tục hành chính."
    },
    {
      id: 11,
      level: "Thủ tục xuất nhập cảnh",
      audio: "./assets/audio/q11.mp3",
      transcript: "서류를 제출하다",
      answer: "서류를 제출하다",
      translation: "nộp hồ sơ, giấy tờ",
      options: ["서류를 작성하다", "발급받다", "서류를 제출하다", "연장하다"],
      correctIndex: 2,
      explanation: "서류를 제출하다 là nộp hồ sơ, giấy tờ tại văn phòng xuất nhập cảnh."
    },
    {
      id: 12,
      level: "Thủ tục xuất nhập cảnh",
      audio: "./assets/audio/q12.mp3",
      transcript: "연장하다",
      answer: "연장하다",
      translation: "gia hạn",
      options: ["만료되다", "이직하다", "귀국하다", "연장하다"],
      correctIndex: 3,
      explanation: "연장하다 là gia hạn (ví dụ: 체류 기간을 연장하다)."
    }
  ],

  // TAB 2: FLASHCARD ĐĂNG KÝ, GIA HẠN CƯ TRÚ & XUẤT NHẬP CẢNH (52 thẻ đơn lẻ)
  vocab: [
    // Đăng ký người nước ngoài (22 thẻ - blue)
    { id: "v01", group: "Đăng ký người nước ngoài", color: "blue", vi: "đơn đăng ký tổng hợp", kr: "통합신청서", audio: "./assets/audio/v01.mp3" },
    { id: "v02", group: "Đăng ký người nước ngoài", color: "blue", vi: "giấy xác nhận khám chất gây nghiện", kr: "마약 검사 확인서", audio: "./assets/audio/v02.mp3" },
    { id: "v03", group: "Đăng ký người nước ngoài", color: "blue", vi: "giấy tờ chứng minh nơi ở", kr: "체류지 입증 서류", audio: "./assets/audio/v03.mp3" },
    { id: "v04", group: "Đăng ký người nước ngoài", color: "blue", vi: "giấy xác nhận nơi ở / ký túc xá", kr: "거주/숙소제공확인서", audio: "./assets/audio/v04.mp3" },
    { id: "v05", group: "Đăng ký người nước ngoài", color: "blue", vi: "hợp đồng thuê nhà", kr: "임대차 계약서", audio: "./assets/audio/v05.mp3" },
    { id: "v06", group: "Đăng ký người nước ngoài", color: "blue", vi: "bản sao giấy phép kinh doanh", kr: "사업자등록증 사본", audio: "./assets/audio/v06.mp3" },
    { id: "v07", group: "Đăng ký người nước ngoài", color: "blue", vi: "hộ chiếu", kr: "여권", audio: "./assets/audio/v07.mp3" },
    { id: "v08", group: "Đăng ký người nước ngoài", color: "blue", vi: "ảnh hộ chiếu", kr: "여권용 사진", audio: "./assets/audio/v08.mp3" },
    { id: "v09", group: "Đăng ký người nước ngoài", color: "blue", vi: "lệ phí làm thủ tục", kr: "수수료", audio: "./assets/audio/v09.mp3" },
    { id: "v10", group: "Đăng ký người nước ngoài", color: "blue", vi: "điền vào mẫu đơn", kr: "서류를 작성하다", audio: "./assets/audio/v10.mp3" },
    { id: "v11", group: "Đăng ký người nước ngoài", color: "blue", vi: "đặt lịch hẹn đến nộp", kr: "방문 예약을 신청하다", audio: "./assets/audio/v11.mp3" },
    { id: "v12", group: "Đăng ký người nước ngoài", color: "blue", vi: "đến văn phòng xuất nhập cảnh", kr: "출입국·외국인사무소에 방문하다", audio: "./assets/audio/v12.mp3" },
    { id: "v13", group: "Đăng ký người nước ngoài", color: "blue", vi: "nộp hồ sơ, giấy tờ", kr: "서류를 제출하다", audio: "./assets/audio/v13.mp3" },
    { id: "v14", group: "Đăng ký người nước ngoài", color: "blue", vi: "nhận giấy xác nhận nộp hồ sơ cư trú", kr: "체류허가 신청 확인서를 받다", audio: "./assets/audio/v14.mp3" },
    { id: "v15", group: "Đăng ký người nước ngoài", color: "blue", vi: "được cấp thẻ đăng ký người nước ngoài", kr: "외국인 등록증을 발급받다", audio: "./assets/audio/v15.mp3" },
    { id: "v16", group: "Đăng ký người nước ngoài", color: "blue", vi: "nhận thẻ đăng ký người nước ngoài", kr: "외국인 등록증을 수령하다", audio: "./assets/audio/v16.mp3" },
    { id: "v17", group: "Đăng ký người nước ngoài", color: "blue", vi: "lặp lại", kr: "반복하다", audio: "./assets/audio/v17.mp3" },
    { id: "v18", group: "Đăng ký người nước ngoài", color: "blue", vi: "danh sách", kr: "목록", audio: "./assets/audio/v18.mp3" },
    { id: "v19", group: "Đăng ký người nước ngoài", color: "blue", vi: "không phải thành viên", kr: "비회원", audio: "./assets/audio/v19.mp3" },
    { id: "v20", group: "Đăng ký người nước ngoài", color: "blue", vi: "trong vòng", kr: "이내", audio: "./assets/audio/v20.mp3" },
    { id: "v21", group: "Đăng ký người nước ngoài", color: "blue", vi: "sửa lại", kr: "고치다", audio: "./assets/audio/v21.mp3" },
    { id: "v22", group: "Đăng ký người nước ngoài", color: "blue", vi: "chính xác", kr: "정확히", audio: "./assets/audio/v22.mp3" },

    // Gia hạn thời hạn cư trú (18 thẻ - green)
    { id: "v23", group: "Gia hạn thời hạn cư trú", color: "green", vi: "cư trú, lưu trú", kr: "체류하다", audio: "./assets/audio/v23.mp3" },
    { id: "v24", group: "Gia hạn thời hạn cư trú", color: "green", vi: "thời hạn cư trú", kr: "체류 기간", audio: "./assets/audio/v24.mp3" },
    { id: "v25", group: "Gia hạn thời hạn cư trú", color: "green", vi: "thời gian được phép cư trú", kr: "체류 가능 기간", audio: "./assets/audio/v25.mp3" },
    { id: "v26", group: "Gia hạn thời hạn cư trú", color: "green", vi: "ngày hết hạn cư trú", kr: "체류 기간 만료일", audio: "./assets/audio/v26.mp3" },
    { id: "v27", group: "Gia hạn thời hạn cư trú", color: "green", vi: "người tìm việc", kr: "구직자", audio: "./assets/audio/v27.mp3" },
    { id: "v28", group: "Gia hạn thời hạn cư trú", color: "green", vi: "giấy xác nhận đăng ký tìm việc", kr: "구직등록필증", audio: "./assets/audio/v28.mp3" },
    { id: "v29", group: "Gia hạn thời hạn cư trú", color: "green", vi: "bản cam kết tự nguyện xuất cảnh", kr: "자진 출국 각서", audio: "./assets/audio/v29.mp3" },
    { id: "v30", group: "Gia hạn thời hạn cư trú", color: "green", vi: "số lần được phép chuyển xưởng", kr: "사업장 변경 가능 횟수", audio: "./assets/audio/v30.mp3" },
    { id: "v31", group: "Gia hạn thời hạn cư trú", color: "green", vi: "gia hạn", kr: "연장하다", audio: "./assets/audio/v31.mp3" },
    { id: "v32", group: "Gia hạn thời hạn cư trú", color: "green", vi: "nhận được giấy phép", kr: "허가를 받다", audio: "./assets/audio/v32.mp3" },
    { id: "v33", group: "Gia hạn thời hạn cư trú", color: "green", vi: "chuyển việc", kr: "이직하다", audio: "./assets/audio/v33.mp3" },
    { id: "v34", group: "Gia hạn thời hạn cư trú", color: "green", vi: "về nước", kr: "귀국하다", audio: "./assets/audio/v34.mp3" },
    { id: "v35", group: "Gia hạn thời hạn cư trú", color: "green", vi: "hết hạn", kr: "만료되다", audio: "./assets/audio/v35.mp3" },
    { id: "v36", group: "Gia hạn thời hạn cư trú", color: "green", vi: "liên lạc", kr: "연락", audio: "./assets/audio/v36.mp3" },
    { id: "v37", group: "Gia hạn thời hạn cư trú", color: "green", vi: "tin tức", kr: "소식", audio: "./assets/audio/v37.mp3" },
    { id: "v38", group: "Gia hạn thời hạn cư trú", color: "green", vi: "rảnh, dư thời gian", kr: "여유", audio: "./assets/audio/v38.mp3" },
    { id: "v39", group: "Gia hạn thời hạn cư trú", color: "green", vi: "cơ quan lao động địa phương", kr: "지방고용노동관서", audio: "./assets/audio/v39.mp3" },
    { id: "v40", group: "Gia hạn thời hạn cư trú", color: "green", vi: "sự bất mãn", kr: "불만", audio: "./assets/audio/v40.mp3" },

    // Luật & Từ vựng EPS bổ sung (12 thẻ - orange)
    { id: "v41", group: "Luật & Từ vựng EPS bổ sung", color: "orange", vi: "Luật Quản lý Xuất nhập cảnh", kr: "출입국관리법", audio: "./assets/audio/v41.mp3" },
    { id: "v42", group: "Luật & Từ vựng EPS bổ sung", color: "orange", vi: "thẻ đăng ký người nước ngoài", kr: "외국인 등록증", audio: "./assets/audio/v42.mp3" },
    { id: "v43", group: "Luật & Từ vựng EPS bổ sung", color: "orange", vi: "Văn phòng Xuất nhập cảnh", kr: "출입국·외국인사무소", audio: "./assets/audio/v43.mp3" },
    { id: "v44", group: "Luật & Từ vựng EPS bổ sung", color: "orange", vi: "đặt lịch hẹn đến làm thủ tục", kr: "방문 예약", audio: "./assets/audio/v44.mp3" },
    { id: "v45", group: "Luật & Từ vựng EPS bổ sung", color: "orange", vi: "cư trú bất hợp pháp", kr: "불법 체류", audio: "./assets/audio/v45.mp3" },
    { id: "v46", group: "Luật & Từ vựng EPS bổ sung", color: "orange", vi: "bị xử phạt", kr: "처벌을 받다", audio: "./assets/audio/v46.mp3" },
    { id: "v47", group: "Luật & Từ vựng EPS bổ sung", color: "orange", vi: "giấy tờ tùy thân", kr: "신분증", audio: "./assets/audio/v47.mp3" },
    { id: "v48", group: "Luật & Từ vựng EPS bổ sung", color: "orange", vi: "Bộ Tư pháp", kr: "법무부", audio: "./assets/audio/v48.mp3" },
    { id: "v49", group: "Luật & Từ vựng EPS bổ sung", color: "orange", vi: "chỉ định", kr: "지정하다", audio: "./assets/audio/v49.mp3" },
    { id: "v50", group: "Luật & Từ vựng EPS bổ sung", color: "orange", vi: "vượt quá", kr: "초과하다", audio: "./assets/audio/v50.mp3" },
    { id: "v51", group: "Luật & Từ vựng EPS bổ sung", color: "orange", vi: "khai báo, trình báo", kr: "신고하다", audio: "./assets/audio/v51.mp3" },
    { id: "v52", group: "Luật & Từ vựng EPS bổ sung", color: "orange", vi: "trang web HiKorea", kr: "하이코리아", audio: "./assets/audio/v52.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-더라도' & '-는지/(으)ㄴ지' (16 thẻ)
  grammar: [
    {
      id: "g01",
      tag: "-더라도 (Nhượng bộ)",
      prompt: "Cho dù xưởng nóng thì vẫn nhớ đội mũ bảo hộ nhé. (덥다)",
      answer: "작업장이 덥더라도 안전모를 꼭 쓰세요.",
      note: "Nhượng bộ -> -더라도",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: "g02",
      tag: "-더라도 (Nhượng bộ)",
      prompt: "Dù ý kiến khác nhau vẫn phải tôn trọng đối phương. (다르다)",
      answer: "서로 의견이 다르더라도 상대방을 존중해야 해요.",
      note: "Nhượng bộ -> -더라도",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: "g03",
      tag: "-더라도 (Nhượng bộ)",
      prompt: "Dù có bận thì tháng này vẫn nhất định phải đăng ký nhé. (바쁘다)",
      answer: "바쁘더라도 이번 달에 꼭 하세요.",
      note: "Nhượng bộ -> -더라도",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: "g04",
      tag: "-더라도 (Nhượng bộ)",
      prompt: "Dù ban đầu công việc có khó thì lặp lại rồi sẽ quen ngay. (어렵다)",
      answer: "일이 처음에는 어렵더라도 반복하면 곧 익숙해질 거예요.",
      note: "Nhượng bộ -> -더라도",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: "g05",
      tag: "-더라도 (Nhượng bộ)",
      prompt: "Cho dù có trễ một chút thì cũng hãy đi cho an toàn nhé. (늦다)",
      answer: "조금 늦더라도 안전하게 갑시다.",
      note: "Nhượng bộ -> -더라도",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: "g06",
      tag: "-더라도 (Nhượng bộ)",
      prompt: "Dù không có tài khoản vẫn có thể đặt lịch với tư cách không thành viên. (없다)",
      answer: "아이디가 없더라도 비회원으로 신청할 수 있어요.",
      note: "Nhượng bộ -> -더라도",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: "g07",
      tag: "-더라도 (Nhượng bộ)",
      prompt: "Cho dù có mất thẻ cư trú vẫn có thể xin cấp lại được. (잃어버리다)",
      answer: "외국인 등록증을 잃어버리더라도 다시 발급받을 수 있어요.",
      note: "Nhượng bộ -> -더라도",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: "g08",
      tag: "-는지/(으)ㄴ지 (Suy đoán)",
      prompt: "Chắc giờ anh Agung đang làm việc nên không nghe máy. (일하다)",
      answer: "아궁 씨가 지금 일하는지 전화를 안 받네요.",
      note: "Động từ suy đoán -> -는지",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: "g09",
      tag: "-는지/(으)ㄴ지 (Suy đoán)",
      prompt: "Chắc bạn Zahra đang vui nên nét mặt rạng rỡ. (좋다)",
      answer: "자하라 씨가 기분이 좋은지 표정이 밝아요.",
      note: "Tính từ có 받침 -> -은지",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: "g10",
      tag: "-는지/(으)ㄴ지 (Suy đoán)",
      prompt: "Chắc bạn Dilova bị ốm nên bị sốt và ho. (아프다)",
      answer: "딜로바 씨가 아픈지 열이 나고 기침을 해요.",
      note: "Tính từ không 받침 -> -ㄴ지",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: "g11",
      tag: "-는지/(으)ㄴ지 (Suy đoán)",
      prompt: "Chắc gió thổi mạnh nên cửa sổ rung lên. (불다)",
      answer: "바람이 강하게 부는지 창문이 흔들려요.",
      note: "Động từ lược ㄹ -> 부는지",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: "g12",
      tag: "-는지/(으)ㄴ지 (Suy đoán)",
      prompt: "Chắc anh Madhu làm tốt nên đồng nghiệp hay hỏi anh ấy. (잘하다)",
      answer: "마두 씨가 일을 잘하는지 동료들이 마두 씨에게 물어요.",
      note: "Động từ suy đoán -> -는지",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: "g13",
      tag: "-는지/(으)ㄴ지 (Suy đoán)",
      prompt: "Chắc nhiều người muốn đến văn phòng XNC nên kín lịch hẹn tuần sau rồi. (많다)",
      answer: "출입국·외국인사무소에 방문하려는 사람이 많은지 다음 주까지 예약이 다 찼어요.",
      note: "Tính từ có 받침 -> -은지",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: "g14",
      tag: "-는지/(으)ㄴ지 (Suy đoán)",
      prompt: "Chắc dạo này bạn bận lắm nên không thấy liên lạc. (바쁘다)",
      answer: "요즘 너무 바쁜지 연락이 없어요.",
      note: "Tính từ không 받침 -> -ㄴ지",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: "g15",
      tag: "-는지/(으)ㄴ지 (Suy đoán)",
      prompt: "Chắc bạn ấy hài lòng với điều kiện làm việc và lương nên làm việc rất tốt. (마음에 들다)",
      answer: "근로 조건하고 임금이 마음에 드는지 잘 다니고 있어요.",
      note: "Động từ lược ㄹ -> 드는지",
      audio: "./assets/audio/g15.mp3"
    },
    {
      id: "g16",
      tag: "-는지/(으)ㄴ지 (Suy đoán)",
      prompt: "Chắc tốn nhiều thời gian nên thẻ vẫn chưa ra. (걸리다)",
      answer: "시간이 오래 걸리는지 아직 안 나왔어요.",
      note: "Động từ suy đoán -> -는지",
      audio: "./assets/audio/g16.mp3"
    }
  ],

  // TAB 4: BẪY CHỌN ĐUÔI '-는지' vs '-(으)ㄴ지' vs '-더라도' (14 câu, 3 nút lớn)
  // Phương án A: Trước khi trả lời chỉ hiện từ gốc (일하다)/(좋다)/(덥다); nhãn loại từ đưa vào giải thích.
  particles: [
    {
      id: 1,
      sentence: "아궁 씨가 지금 일하( ? ) 전화를 안 받네요. (일하다)",
      options: ["-는지", "-(으)ㄴ지", "-더라도"],
      answer: "-는지",
      explanation: "[일하다 — động từ suy đoán] Động từ suy đoán -> 일하는지."
    },
    {
      id: 2,
      sentence: "자하라 씨가 기분이 좋( ? ) 표정이 밝아요. (좋다)",
      options: ["-는지", "-(으)ㄴ지", "-더라도"],
      answer: "-(으)ㄴ지",
      explanation: "[좋다 — tính từ suy đoán] Tính từ có 받침 -> 좋은지."
    },
    {
      id: 3,
      sentence: "작업장이 덥( ? ) 안전모를 꼭 쓰세요. (덥다)",
      options: ["-는지", "-(으)ㄴ지", "-더라도"],
      answer: "-더라도",
      explanation: "[덥다 — nhượng bộ] Cho dù nóng vẫn... -> 덥더라도."
    },
    {
      id: 4,
      sentence: "바람이 강하게 불( ? ) 창문이 흔들려요. (불다)",
      options: ["-는지", "-(으)ㄴ지", "-더라도"],
      answer: "-는지",
      explanation: "[불다 — động từ suy đoán] Lược ㄹ -> 부는지."
    },
    {
      id: 5,
      sentence: "딜로바 씨가 아프( ? ) 열이 나고 기침을 해요. (아프다)",
      options: ["-는지", "-(으)ㄴ지", "-더라도"],
      answer: "-(으)ㄴ지",
      explanation: "[아프다 — tính từ suy đoán] Tính từ không 받침 -> 아픈지."
    },
    {
      id: 6,
      sentence: "바쁘( ? ) 이번 달에 꼭 등록하세요. (바쁘다)",
      options: ["-는지", "-(으)ㄴ지", "-더라도"],
      answer: "-더라도",
      explanation: "[바쁘다 — nhượng bộ] Cho dù bận vẫn... -> 바쁘더라도."
    },
    {
      id: 7,
      sentence: "마두 씨가 일을 잘하( ? ) 동료들이 자주 물어요. (잘하다)",
      options: ["-는지", "-(으)ㄴ지", "-더라도"],
      answer: "-는지",
      explanation: "[잘하다 — động từ suy đoán] Động từ -> 잘하는지."
    },
    {
      id: 8,
      sentence: "방문하려는 사람이 많( ? ) 예약이 다 찼어요. (많다)",
      options: ["-는지", "-(으)ㄴ지", "-더라도"],
      answer: "-(으)ㄴ지",
      explanation: "[많다 — tính từ suy đoán] Tính từ có 받침 -> 많은지."
    },
    {
      id: 9,
      sentence: "조금 늦( ? ) 안전하게 갑시다. (늦다)",
      options: ["-는지", "-(으)ㄴ지", "-더라도"],
      answer: "-더라도",
      explanation: "[늦다 — nhượng bộ] Cho dù trễ vẫn... -> 늦더라도."
    },
    {
      id: 10,
      sentence: "요즘 너무 바쁘( ? ) 연락이 없어요. (바쁘다)",
      options: ["-는지", "-(으)ㄴ지", "-더라도"],
      answer: "-(으)ㄴ지",
      explanation: "[바쁘다 — tính từ suy đoán] Tính từ không 받침 -> 바쁜지."
    },
    {
      id: 11,
      sentence: "아이디가 없( ? ) 비회원으로 신청할 수 있어요. (없다)",
      options: ["-는지", "-(으)ㄴ지", "-더라도"],
      answer: "-더라도",
      explanation: "[없다 — nhượng bộ] Cho dù không có vẫn... -> 없더라도."
    },
    {
      id: 12,
      sentence: "공장에 문제가 있( ? ) 작업장을 옮겼대요. (있다)",
      options: ["-는지", "-(으)ㄴ지", "-더라도"],
      answer: "-는지",
      explanation: "[있다 — suy đoán] 있다/없다 suy đoán -> 있는지."
    },
    {
      id: 13,
      sentence: "처음에는 어렵( ? ) 반복하면 익숙해질 거예요. (어렵다)",
      options: ["-는지", "-(으)ㄴ지", "-더라도"],
      answer: "-더라도",
      explanation: "[어렵다 — nhượng bộ] Cho dù khó vẫn... -> 어렵더라도."
    },
    {
      id: 14,
      sentence: "그 식당이 유명하( ? ) 사람이 항상 많아요. (유명하다)",
      options: ["-는지", "-(으)ㄴ지", "-더라도"],
      answer: "-(으)ㄴ지",
      explanation: "[유명하다 — tính từ suy đoán] Tính từ không 받침 -> 유명한지."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      prompt: "다음 중 맞는 문장을 고르십시오.",
      options: [
        "오늘은 작업이 빨리 끝났는 편이에요.",
        "타설했다가 갑자기 비가 와서 작업을 중단했어요.",
        "제가 재고를 파악하면서 아궁 씨가 물건을 옮겨요.",
        "외국인 등록증을 잃어버리더라도 다시 발급받을 수 있어요."
      ],
      correctIndex: 3,
      explanation: "④ đúng: 외국인 등록증을 잃어버리더라도 다시 발급받을 수 있어요. (Cho dù mất thẻ đăng ký người nước ngoài vẫn có thể xin cấp lại được)."
    },
    {
      id: 2,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "외국인 등록증을 발급받기 위해 필요한 서류를 작성했습니다. 그리고 출입국·외국인사무소에 방문해서 작성한 서류를 ( ________ ).",
      options: [
        "제출했습니다",
        "혼합했습니다",
        "절단했습니다",
        "조절했습니다"
      ],
      correctIndex: 0,
      vocab: [
        { kr: "작성하다", vi: "điền, lập đơn" },
        { kr: "제출하다", vi: "nộp hồ sơ, giấy tờ" },
        { kr: "혼합하다", vi: "trộn lẫn" },
        { kr: "절단하다", vi: "cắt" }
      ],
      translation: "Tôi đã điền các giấy tờ cần thiết để được cấp thẻ đăng ký người nước ngoài. Sau đó đến Văn phòng Xuất nhập cảnh để (nộp) các giấy tờ đã điền.",
      explanation: "① 제출했습니다 (đã nộp). Các từ khác: 혼합했습니다 (đã trộn), 절단했습니다 (đã cắt), 조절했습니다 (đã điều chỉnh)."
    },
    {
      id: 3,
      prompt: "다음 글을 읽고 내용과 같은 것을 고르십시오.",
      quoteBox: "<strong>유수프:</strong> 5개월 후에 체류 기간이 만료돼요. 지금 체류 기간 연장을 신청해야겠지요?<br/><br/><strong>디안:</strong> 지금은 신청 못 해요. 체류 기간 만료일 4개월 전부터 신청할 수 있어요.",
      options: [
        "유수프 씨는 체류 기간이 만료됐어요.",
        "유수프 씨는 체류 기간 만료일을 몰라요.",
        "유수프 씨는 체류 기간 연장을 신청하려고 해요.",
        "유수프 씨는 지금 체류 기간 연장을 신청할 수 있어요."
      ],
      correctIndex: 2,
      vocab: [
        { kr: "만료되다", vi: "hết hạn" },
        { kr: "체류 기간 연장", vi: "gia hạn thời hạn cư trú" },
        { kr: "만료일", vi: "ngày hết hạn" },
        { kr: "신청하다", vi: "đăng ký, nộp đơn xin" }
      ],
      translation: "Yusuf: 5 tháng nữa là hết hạn thời hạn cư trú rồi. Bây giờ phải đăng ký gia hạn thời hạn cư trú nhỉ?\nDian: Bây giờ chưa thể đăng ký đâu. Chỉ có thể đăng ký từ 4 tháng trước ngày hết hạn thời hạn cư trú.",
      explanation: "③ đúng: 유수프 씨는 체류 기간 연장을 신청하려고 해요. (Anh Yusuf đang định đăng ký gia hạn thời hạn cư trú). ① còn 5 tháng nữa mới hết hạn; ② anh ấy biết rõ ngày hết hạn; ④ chỉ nộp trước 4 tháng nên giờ chưa nộp được."
    },
    {
      id: 4,
      prompt: "다음 설명에 알맞은 것을 고르십시오.",
      passage: "E-9 비자 근로자가 3년의 체류 기간을 초과하여 체류하고자 하는 경우 이것을 받아야 합니다.",
      options: [
        "체류 가능 기간",
        "구직 신청 방법",
        "외국인 등록 절차",
        "체류 기간 연장 허가"
      ],
      correctIndex: 3,
      vocab: [
        { kr: "초과하다", vi: "vượt quá" },
        { kr: "체류하다", vi: "cư trú, lưu trú" },
        { kr: "허가", vi: "sự cho phép, giấy phép" }
      ],
      translation: "Trường hợp người lao động visa E-9 muốn tiếp tục cư trú vượt quá thời hạn cư trú 3 năm thì phải nhận được cái này.",
      explanation: "④ đúng: 체류 기간 연장 허가 (giấy phép gia hạn thời hạn cư trú)."
    },
    {
      id: 5,
      prompt: "다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "대한민국에서 90일을 초과하여 체류하려고 하는 외국인은 외국인 등록을 해야 합니다. 외국인 등록을 하려면 먼저 필요한 서류를 준비해서 인터넷으로 출입국·외국인사무소 방문 예약을 신청합니다. 그리고 예약일에 출입국·외국인사무소에 방문해서 준비한 서류를 내면 외국인 등록증을 발급받을 수 있습니다.",
      options: [
        "인터넷으로 외국인 등록증을 발급받을 수 있습니다.",
        "외국인 등록에 필요한 서류는 인터넷으로 내면 됩니다.",
        "체류 기간이 90일이 넘지 않아도 외국인 등록을 해야 합니다.",
        "출입국·외국인사무소에 방문하기 전에 미리 예약해야 됩니다."
      ],
      correctIndex: 3,
      vocab: [
        { kr: "초과하다", vi: "vượt quá" },
        { kr: "방문 예약", vi: "đặt lịch hẹn đến làm thủ tục" },
        { kr: "발급받다", vi: "được cấp" },
        { kr: "서류를 내다", vi: "nộp giấy tờ" }
      ],
      translation: "Người nước ngoài dự định cư trú tại Hàn Quốc vượt quá 90 ngày phải làm thủ tục đăng ký người nước ngoài. Để đăng ký, trước tiên phải chuẩn bị giấy tờ cần thiết rồi đặt lịch hẹn đến Văn phòng Xuất nhập cảnh qua mạng. Sau đó vào ngày hẹn, đến trực tiếp văn phòng nộp giấy tờ đã chuẩn bị là có thể được cấp thẻ đăng ký người nước ngoài.",
      explanation: "④ đúng: 출입국·외국인사무소에 방문하기 전에 미리 예약해야 됩니다. (Phải đặt lịch hẹn trước khi đến Văn phòng Xuất nhập cảnh). ①② nộp hồ sơ và nhận thẻ phải đến trực tiếp; ③ chỉ bắt buộc khi cư trú vượt quá 90 ngày."
    },
    {
      id: 6,
      prompt: "다음 중 문법과 내용이 모두 맞는 문장을 고르십시오.",
      options: [
        "요즘 너무 바쁜지 친구한테 연락이 없어요.",
        "요즘 너무 바쁘는지 친구한테 연락이 없어요.",
        "일이 힘들은지 포기하고 싶대요.",
        "기숙사에 살면 임대차 계약서를 내야 해요."
      ],
      correctIndex: 0,
      explanation: "① đúng: tính từ 바쁘다 không có 받침 dùng -ㄴ지 -> 바쁜지. (② tính từ không dùng -는지; ③ 힘들다 có 받침 ㄹ phải lược ㄹ -> 힘든지; ④ ở ký túc xá nộp 거주/숙소제공확인서, tự thuê nhà mới nộp 임대차 계약서)."
    },
    {
      id: 7,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "기숙사에서 사는 경우에는 회사로부터 ( ________ )을/를 받아서 제출해야 합니다.",
      options: [
        "숙소 제공 확인서",
        "임대차 계약서",
        "자진 출국 각서",
        "구직등록필증"
      ],
      correctIndex: 0,
      translation: "Trường hợp sống ở ký túc xá thì phải nhận (giấy xác nhận cung cấp nơi ở) từ công ty rồi nộp.",
      explanation: "① 숙소 제공 확인서 là giấy xác nhận cung cấp ký túc xá/nơi ở do công ty cấp."
    },
    {
      id: 8,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "국적이나 여권이 변경된 경우에는 사유가 발생한 날로부터 ( ________ ) 이내에 변경 신고를 해야 합니다.",
      options: [
        "15일",
        "90일",
        "4개월",
        "1년"
      ],
      correctIndex: 0,
      translation: "Trường hợp thay đổi quốc tịch hoặc hộ chiếu thì phải khai báo thay đổi trong vòng (15 ngày) kể từ ngày phát sinh lý do.",
      explanation: "① 15일: theo quy định thông tin văn hóa trang 303, thay đổi quốc tịch/hộ chiếu/nơi ở phải khai báo trong vòng 15 ngày."
    }
  ]
};
