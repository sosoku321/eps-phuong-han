const LESSON_DATA = {
  meta: {
    lessonNumber: 40,
    titleKr: "플라스틱 고무 성형",
    titleVi: "Đúc nhựa & cao su",
    pdfPath: "./assets/pdf/Dap_an_Bai_40_EPS.pdf",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai40"
  },

  // TAB 1: LUYỆN NGHE PHA TRỘN, ĐO LƯỜNG & LỖI SẢN PHẨM (12 câu — phân bổ đều đáp án đúng 0/1/2/3)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Dụng cụ đo trọng lượng & chiều dài",
      audio: "./assets/audio/q01.mp3",
      transcript: "접시 저울",
      translation: "cân đĩa",
      answer: "접시 저울",
      options: ["접시 저울", "전자 저울", "자", "줄자"],
      correctIndex: 0,
      explanation: "접시 저울 là cân đĩa, khác với 전자 저울 (cân điện tử)."
    },
    {
      id: 2,
      level: "Cấp 1 — Dụng cụ đo trọng lượng & chiều dài",
      audio: "./assets/audio/q02.mp3",
      transcript: "전자 저울",
      translation: "cân điện tử",
      answer: "전자 저울",
      options: ["접시 저울", "전자 저울", "버니어 캘리퍼스", "혼합기"],
      correctIndex: 1,
      explanation: "전자 저울 là cân điện tử cho kết quả đo trọng lượng chính xác."
    },
    {
      id: 3,
      level: "Cấp 1 — Dụng cụ đo trọng lượng & chiều dài",
      audio: "./assets/audio/q03.mp3",
      transcript: "줄자",
      translation: "thước dây / thước cuộn",
      answer: "줄자",
      options: ["자", "버니어 캘리퍼스", "줄자", "접시 저울"],
      correctIndex: 2,
      explanation: "줄자 là thước dây / thước cuộn dùng đo chiều dài."
    },
    {
      id: 4,
      level: "Cấp 1 — Dụng cụ đo trọng lượng & chiều dài",
      audio: "./assets/audio/q04.mp3",
      transcript: "버니어 캘리퍼스",
      translation: "thước kẹp vernier",
      answer: "버니어 캘리퍼스",
      options: ["자", "줄자", "전자 저울", "버니어 캘리퍼스"],
      correctIndex: 3,
      explanation: "버니어 캘리퍼스 là thước kẹp vernier dùng đo kích thước chính xác."
    },
    {
      id: 5,
      level: "Cấp 2 — Chiều đo & Lỗi sản phẩm",
      audio: "./assets/audio/q05.mp3",
      transcript: "가로",
      translation: "chiều ngang / rộng",
      answer: "가로",
      options: ["가로", "세로", "두께", "무게"],
      correctIndex: 0,
      explanation: "가로 là chiều ngang / rộng, trái nghĩa với 세로 (chiều dọc / dài)."
    },
    {
      id: 6,
      level: "Cấp 2 — Chiều đo & Lỗi sản phẩm",
      audio: "./assets/audio/q06.mp3",
      transcript: "세로",
      translation: "chiều dọc / dài",
      answer: "세로",
      options: ["가로", "세로", "길이", "비율"],
      correctIndex: 1,
      explanation: "세로 là chiều dọc / dài."
    },
    {
      id: 7,
      level: "Cấp 2 — Chiều đo & Lỗi sản phẩm",
      audio: "./assets/audio/q07.mp3",
      transcript: "휘다",
      translation: "bị cong, bị vênh",
      answer: "휘다",
      options: ["깨지다", "성형이 덜 되다", "휘다", "섞다"],
      correctIndex: 2,
      explanation: "휘다 là bị cong, bị vênh."
    },
    {
      id: 8,
      level: "Cấp 2 — Chiều đo & Lỗi sản phẩm",
      audio: "./assets/audio/q08.mp3",
      transcript: "깨지다",
      translation: "bị vỡ, bị nứt",
      answer: "깨지다",
      options: ["휘다", "성형이 덜 되다", "녹슬다", "깨지다"],
      correctIndex: 3,
      explanation: "깨지다 là bị vỡ, bị nứt."
    },
    {
      id: 9,
      level: "Cấp 3 — Thao tác xử lý & Pha trộn",
      audio: "./assets/audio/q09.mp3",
      transcript: "성형이 덜 되다",
      translation: "đúc chưa hoàn chỉnh",
      answer: "성형이 덜 되다",
      options: ["성형이 덜 되다", "휘다", "깨지다", "불량품이 나오다"],
      correctIndex: 0,
      explanation: "성형이 덜 되다 là đúc chưa hoàn chỉnh (thiếu nhựa/cao su)."
    },
    {
      id: 10,
      level: "Cấp 3 — Thao tác xử lý & Pha trộn",
      audio: "./assets/audio/q10.mp3",
      transcript: "압력을 낮추다",
      translation: "giảm áp suất",
      answer: "압력을 낮추다",
      options: ["압력을 높이다", "압력을 낮추다", "온도를 낮추다", "온도를 높이다"],
      correctIndex: 1,
      explanation: "압력을 낮추다 là giảm áp suất, trái nghĩa với 압력을 높이다 (tăng áp suất)."
    },
    {
      id: 11,
      level: "Cấp 3 — Thao tác xử lý & Pha trộn",
      audio: "./assets/audio/q11.mp3",
      transcript: "온도를 높이다",
      translation: "tăng nhiệt độ",
      answer: "온도를 높이다",
      options: ["온도를 낮추다", "압력을 높이다", "온도를 높이다", "온도를 조절하다"],
      correctIndex: 2,
      explanation: "온도를 높이다 là tăng nhiệt độ, trái nghĩa với 온도를 낮추다 (giảm nhiệt độ)."
    },
    {
      id: 12,
      level: "Cấp 3 — Thao tác xử lý & Pha trộn",
      audio: "./assets/audio/q12.mp3",
      transcript: "첨가제",
      translation: "chất phụ gia",
      answer: "첨가제",
      options: ["원재료", "혼합기", "불량품", "첨가제"],
      correctIndex: 3,
      explanation: "첨가제 là chất phụ gia cho vào khi pha trộn cùng 원재료 (nguyên liệu thô)."
    }
  ],

  // TAB 2: FLASHCARD TỪ VỰNG ĐƠN LẺ (50 thẻ — 1 thẻ = 1 từ duy nhất, không phiên âm ngoặc vuông)
  vocab: [
    // Pha trộn & Đo lường (17 thẻ - blue)
    { id: "v01", color: "blue", group: "Pha trộn & Đo lường", vi: "trộn, pha trộn", kr: "혼합하다", audio: "./assets/audio/v01.mp3" },
    { id: "v02", color: "blue", group: "Pha trộn & Đo lường", vi: "nguyên liệu thô", kr: "원재료", audio: "./assets/audio/v02.mp3" },
    { id: "v03", color: "blue", group: "Pha trộn & Đo lường", vi: "chất phụ gia", kr: "첨가제", audio: "./assets/audio/v03.mp3" },
    { id: "v04", color: "blue", group: "Pha trộn & Đo lường", vi: "máy trộn", kr: "혼합기", audio: "./assets/audio/v04.mp3" },
    { id: "v05", color: "blue", group: "Pha trộn & Đo lường", vi: "tỷ lệ", kr: "비율", audio: "./assets/audio/v05.mp3" },
    { id: "v06", color: "blue", group: "Pha trộn & Đo lường", vi: "đưa vào, nạp vào", kr: "투입하다", audio: "./assets/audio/v06.mp3" },
    { id: "v07", color: "blue", group: "Pha trộn & Đo lường", vi: "đo đạc, đo lường", kr: "측정하다", audio: "./assets/audio/v07.mp3" },
    { id: "v08", color: "blue", group: "Pha trộn & Đo lường", vi: "cân đĩa", kr: "접시 저울", audio: "./assets/audio/v08.mp3" },
    { id: "v09", color: "blue", group: "Pha trộn & Đo lường", vi: "cân điện tử", kr: "전자 저울", audio: "./assets/audio/v09.mp3" },
    { id: "v10", color: "blue", group: "Pha trộn & Đo lường", vi: "cân trọng lượng", kr: "무게를 재다", audio: "./assets/audio/v10.mp3" },
    { id: "v11", color: "blue", group: "Pha trộn & Đo lường", vi: "đo khối lượng", kr: "중량을 측정하다", audio: "./assets/audio/v11.mp3" },
    { id: "v12", color: "blue", group: "Pha trộn & Đo lường", vi: "chiều ngang / rộng", kr: "가로", audio: "./assets/audio/v12.mp3" },
    { id: "v13", color: "blue", group: "Pha trộn & Đo lường", vi: "chiều dọc / dài", kr: "세로", audio: "./assets/audio/v13.mp3" },
    { id: "v14", color: "blue", group: "Pha trộn & Đo lường", vi: "thước thẳng", kr: "자", audio: "./assets/audio/v14.mp3" },
    { id: "v15", color: "blue", group: "Pha trộn & Đo lường", vi: "thước dây / thước cuộn", kr: "줄자", audio: "./assets/audio/v15.mp3" },
    { id: "v16", color: "blue", group: "Pha trộn & Đo lường", vi: "thước kẹp vernier", kr: "버니어 캘리퍼스", audio: "./assets/audio/v16.mp3" },
    { id: "v17", color: "blue", group: "Pha trộn & Đo lường", vi: "đo chiều dài", kr: "길이를 측정하다", audio: "./assets/audio/v17.mp3" },

    // Lỗi sản phẩm & Xử lý (21 thẻ - green)
    { id: "v18", color: "green", group: "Lỗi sản phẩm & Xử lý", vi: "kiểm tra", kr: "검사하다", audio: "./assets/audio/v18.mp3" },
    { id: "v19", color: "green", group: "Lỗi sản phẩm & Xử lý", vi: "sản phẩm lỗi", kr: "불량품", audio: "./assets/audio/v19.mp3" },
    { id: "v20", color: "green", group: "Lỗi sản phẩm & Xử lý", vi: "xuất hiện sản phẩm lỗi", kr: "불량품이 나오다", audio: "./assets/audio/v20.mp3" },
    { id: "v21", color: "green", group: "Lỗi sản phẩm & Xử lý", vi: "bị cong, bị vênh", kr: "휘다", audio: "./assets/audio/v21.mp3" },
    { id: "v22", color: "green", group: "Lỗi sản phẩm & Xử lý", vi: "đúc chưa hoàn chỉnh", kr: "성형이 덜 되다", audio: "./assets/audio/v22.mp3" },
    { id: "v23", color: "green", group: "Lỗi sản phẩm & Xử lý", vi: "bị vỡ, bị nứt", kr: "깨지다", audio: "./assets/audio/v23.mp3" },
    { id: "v24", color: "green", group: "Lỗi sản phẩm & Xử lý", vi: "xuất hiện đốm đen", kr: "검은 점이 생기다", audio: "./assets/audio/v24.mp3" },
    { id: "v25", color: "green", group: "Lỗi sản phẩm & Xử lý", vi: "xuất hiện vệt đen", kr: "검은 줄이 생기다", audio: "./assets/audio/v25.mp3" },
    { id: "v26", color: "green", group: "Lỗi sản phẩm & Xử lý", vi: "dừng hoạt động", kr: "작동을 중지하다", audio: "./assets/audio/v26.mp3" },
    { id: "v27", color: "green", group: "Lỗi sản phẩm & Xử lý", vi: "xem xét, kiểm tra kỹ", kr: "살펴보다", audio: "./assets/audio/v27.mp3" },
    { id: "v28", color: "green", group: "Lỗi sản phẩm & Xử lý", vi: "áp suất", kr: "압력", audio: "./assets/audio/v28.mp3" },
    { id: "v29", color: "green", group: "Lỗi sản phẩm & Xử lý", vi: "giảm áp suất", kr: "압력을 낮추다", audio: "./assets/audio/v29.mp3" },
    { id: "v30", color: "green", group: "Lỗi sản phẩm & Xử lý", vi: "tăng áp suất", kr: "압력을 높이다", audio: "./assets/audio/v30.mp3" },
    { id: "v31", color: "green", group: "Lỗi sản phẩm & Xử lý", vi: "điều chỉnh nhiệt độ", kr: "온도를 조절하다", audio: "./assets/audio/v31.mp3" },
    { id: "v32", color: "green", group: "Lỗi sản phẩm & Xử lý", vi: "giảm nhiệt độ", kr: "온도를 낮추다", audio: "./assets/audio/v32.mp3" },
    { id: "v33", color: "green", group: "Lỗi sản phẩm & Xử lý", vi: "tăng nhiệt độ", kr: "온도를 높이다", audio: "./assets/audio/v33.mp3" },
    { id: "v34", color: "green", group: "Lỗi sản phẩm & Xử lý", vi: "sản phẩm", kr: "제품", audio: "./assets/audio/v34.mp3" },
    { id: "v35", color: "green", group: "Lỗi sản phẩm & Xử lý", vi: "có vấn đề / bất thường", kr: "이상이 있다", audio: "./assets/audio/v35.mp3" },
    { id: "v36", color: "green", group: "Lỗi sản phẩm & Xử lý", vi: "bề mặt", kr: "표면", audio: "./assets/audio/v36.mp3" },
    { id: "v37", color: "green", group: "Lỗi sản phẩm & Xử lý", vi: "nguyên nhân", kr: "원인", audio: "./assets/audio/v37.mp3" },
    { id: "v38", color: "green", group: "Lỗi sản phẩm & Xử lý", vi: "thực hiện biện pháp xử lý", kr: "조치를 취하다", audio: "./assets/audio/v38.mp3" },

    // Từ vựng EPS bổ sung (12 thẻ - orange)
    { id: "v39", color: "orange", group: "Từ vựng EPS bổ sung", vi: "trộn, pha trộn", kr: "섞다", audio: "./assets/audio/v39.mp3" },
    { id: "v40", color: "orange", group: "Từ vựng EPS bổ sung", vi: "vật tư tiêu hao", kr: "소모품", audio: "./assets/audio/v40.mp3" },
    { id: "v41", color: "orange", group: "Từ vựng EPS bổ sung", vi: "sản phẩm mới", kr: "신제품", audio: "./assets/audio/v41.mp3" },
    { id: "v42", color: "orange", group: "Từ vựng EPS bổ sung", vi: "sản phẩm sản xuất", kr: "생산품", audio: "./assets/audio/v42.mp3" },
    { id: "v43", color: "orange", group: "Từ vựng EPS bổ sung", vi: "nhiên liệu hóa thạch", kr: "화석 연료", audio: "./assets/audio/v43.mp3" },
    { id: "v44", color: "orange", group: "Từ vựng EPS bổ sung", vi: "tàn phá môi trường", kr: "환경 파괴", audio: "./assets/audio/v44.mp3" },
    { id: "v45", color: "orange", group: "Từ vựng EPS bổ sung", vi: "biến đổi khí hậu", kr: "기후 변화", audio: "./assets/audio/v45.mp3" },
    { id: "v46", color: "orange", group: "Từ vựng EPS bổ sung", vi: "năng lượng mặt trời", kr: "태양광 에너지", audio: "./assets/audio/v46.mp3" },
    { id: "v47", color: "orange", group: "Từ vựng EPS bổ sung", vi: "năng lượng gió", kr: "풍력 에너지", audio: "./assets/audio/v47.mp3" },
    { id: "v48", color: "orange", group: "Từ vựng EPS bổ sung", vi: "năng lượng thủy điện", kr: "수력 에너지", audio: "./assets/audio/v48.mp3" },
    { id: "v49", color: "orange", group: "Từ vựng EPS bổ sung", vi: "khí nhà kính", kr: "온실가스", audio: "./assets/audio/v49.mp3" },
    { id: "v50", color: "orange", group: "Từ vựng EPS bổ sung", vi: "phát thải carbon", kr: "탄소 배출", audio: "./assets/audio/v50.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-는 대신에' & '-나/(으)ㄴ가 보다' (15 thẻ — mặt trước ẩn ghi chú quy tắc)
  grammar: [
    {
      id: "g01",
      branch: "daesin",
      branchLabel: "Thay vì -는 대신에",
      prompt: "Thay vì gõ bằng búa thì hãy thử vặn bằng tuốc nơ vít. (두드리다)",
      answer: "망치로 두드리는 대신에 드라이버로 조여 보세요.",
      note: "Động từ + -는 대신에",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: "g02",
      branch: "daesin",
      branchLabel: "Thay vì -는 대신에",
      prompt: "Thay vì đo bằng thước thẳng hãy đo bằng thước kẹp vernier. (재다)",
      answer: "자로 재는 대신에 버니어 캘리퍼스로 측정하세요.",
      note: "Động từ + -는 대신에",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: "g03",
      branch: "daesin",
      branchLabel: "Thay vì -는 대신에",
      prompt: "Thay vì chuyển bằng xe đẩy tay thì hãy vận chuyển bằng xe nâng. (옮기다)",
      answer: "핸드 카트로 옮기는 대신에 지게차로 운반하세요.",
      note: "Động từ + -는 대신에",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: "g04",
      branch: "daesin",
      branchLabel: "Thay vì -는 대신에",
      prompt: "Thay vì đóng bằng búa thì phải vặn bằng tuốc nơ vít. (박다)",
      answer: "망치로 박는 대신에 드라이버로 조여야 돼요.",
      note: "Động từ + -는 대신에",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: "g05",
      branch: "daesin",
      branchLabel: "Thay vì -는 대신에",
      prompt: "Thay vì cân đĩa hãy cân trọng lượng bằng cân điện tử. (접시 저울)",
      answer: "접시 저울 대신에 전자 저울로 중량을 재세요.",
      note: "Danh từ + 대신에",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: "g06",
      branch: "daesin",
      branchLabel: "Thay vì -는 대신에",
      prompt: "Thay vì kéo cắt hãy thử dùng máy cắt điện. (절단 가위)",
      answer: "절단 가위 대신에 전기 절단기를 사용해 보세요.",
      note: "Danh từ + 대신에",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: "g07",
      branch: "daesin",
      branchLabel: "Thay vì -는 대신에",
      prompt: "Thay vì đi về quê vào kỳ nghỉ tôi định đi du lịch cùng đồng nghiệp. (가다)",
      answer: "휴가 때 고향에 가는 대신에 동료들과 여행을 가려고 합니다.",
      note: "Động từ + -는 대신에",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: "g08",
      branch: "boda",
      branchLabel: "Phỏng đoán -나/(으)ㄴ가 보다",
      prompt: "9 giờ tối rồi mà mọi người vẫn làm việc thì phải. (일하다)",
      answer: "밤 9시인데 아직도 사람들이 일하나 봐요.",
      note: "Động từ → -나 봐요",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: "g09",
      branch: "boda",
      branchLabel: "Phỏng đoán -나/(으)ㄴ가 보다",
      prompt: "Hình như nhiệt độ cao quá. Phải hạ nhiệt độ xuống thôi. (높다)",
      answer: "온도가 높은가 봐요. 온도를 낮춰야겠어요.",
      note: "Tính từ có 받침 → -은가 봐요",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: "g10",
      branch: "boda",
      branchLabel: "Phỏng đoán -나/(으)ㄴ가 보다",
      prompt: "Hình như áp suất thấp quá. Phải tăng áp suất lên thôi. (낮다)",
      answer: "압력이 낮은가 봐요. 압력을 높여야겠어요.",
      note: "Tính từ có 받침 → -은가 봐요",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: "g11",
      branch: "boda",
      branchLabel: "Phỏng đoán -나/(으)ㄴ가 보다",
      prompt: "Hình như máy có vấn đề. Phải dừng hoạt động thôi. (있다)",
      answer: "기계에 이상이 있나 봐요. 작동을 중지해야겠어요.",
      note: "있다 luôn cộng -나 봐요",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: "g12",
      branch: "boda",
      branchLabel: "Phỏng đoán -나/(으)ㄴ가 보다",
      prompt: "Hôm nay cũng tăng ca à? Chắc là nhiều việc lắm. (많다)",
      answer: "오늘도 야근을 해요? 일이 많은가 봐요.",
      note: "Tính từ có 받침 → -은가 봐요",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: "g13",
      branch: "boda",
      branchLabel: "Phỏng đoán -나/(으)ㄴ가 보다",
      prompt: "Carlo hôm nay cũng không đi làm. Chắc là ốm nặng rồi. (아프다)",
      answer: "칼로 씨가 오늘도 출근을 안 했어요. 많이 아픈가 봐요.",
      note: "Tính từ không 받침 → -ㄴ가 봐요",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: "g14",
      branch: "boda",
      branchLabel: "Phỏng đoán -나/(으)ㄴ가 보다",
      prompt: "Mọi người vẫn chưa tan làm. Hình như hôm nay tăng ca. (야근을 하다)",
      answer: "사람들이 아직 퇴근을 안 했네요. 오늘 야근을 하나 봐요.",
      note: "Động từ → -나 봐요",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: "g15",
      branch: "boda",
      branchLabel: "Phỏng đoán -나/(으)ㄴ가 보다",
      prompt: "Bàn làm việc sạch sẽ ghê. Hình như Amina đã dọn dẹp rồi. (정리했다)",
      answer: "작업대가 깨끗하네요. 아미나 씨가 정리했나 봐요.",
      note: "Quá khứ → -았/었나 봐요",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: BẪY CHIA ĐUÔI '-나 / -은가 / -ㄴ가 보다' (14 câu — 3 nút chọn lớn)
  particles: [
    {
      id: 1,
      sentence: "밤 9시인데 아직도 사람들이 일하( ? ) 봐요.",
      hintVi: "일하다",
      options: ["-나", "-은가", "-ㄴ가"],
      answer: "-나",
      explanation: "일하다 là động từ → 일하나 봐요."
    },
    {
      id: 2,
      sentence: "온도가 너무 높( ? ) 봐요.",
      hintVi: "높다",
      options: ["-나", "-은가", "-ㄴ가"],
      answer: "-은가",
      explanation: "높다 là tính từ có 받침 ㅍ → 높은가 봐요."
    },
    {
      id: 3,
      sentence: "압력이 낮( ? ) 봐요. 압력을 높여야겠어요.",
      hintVi: "낮다",
      options: ["-나", "-은가", "-ㄴ가"],
      answer: "-은가",
      explanation: "낮다 là tính từ có 받침 ㅈ → 낮은가 봐요."
    },
    {
      id: 4,
      sentence: "기계에 이상이 있( ? ) 봐요.",
      hintVi: "있다",
      options: ["-나", "-은가", "-ㄴ가"],
      answer: "-나",
      explanation: "있다 luôn cộng -나 → 있나 봐요."
    },
    {
      id: 5,
      sentence: "요즘 일이 많( ? ) 봐요.",
      hintVi: "많다",
      options: ["-나", "-은가", "-ㄴ가"],
      answer: "-은가",
      explanation: "많다 là tính từ có 받침 ㄶ → 많은가 봐요."
    },
    {
      id: 6,
      sentence: "칼로 씨가 많이 아프( ? ) 봐요.",
      hintVi: "아프다",
      options: ["-나", "-은가", "-ㄴ가"],
      answer: "-ㄴ가",
      explanation: "아프다 là tính từ không 받침 → 아픈가 봐요."
    },
    {
      id: 7,
      sentence: "디안 씨 기분이 안 좋( ? ) 봐요.",
      hintVi: "좋다",
      options: ["-나", "-은가", "-ㄴ가"],
      answer: "-은가",
      explanation: "좋다 là tính từ có 받침 ㅎ → 좋은가 봐요."
    },
    {
      id: 8,
      sentence: "반장님이 요즘 많이 바쁘( ? ) 봐요.",
      hintVi: "바쁘다",
      options: ["-나", "-은가", "-ㄴ가"],
      answer: "-ㄴ가",
      explanation: "바쁘다 là tính từ không 받침 → 바쁜가 봐요."
    },
    {
      id: 9,
      sentence: "오늘 작업이 힘들( ? ) 봐요.",
      hintVi: "힘들다",
      options: ["-나", "-은가", "-ㄴ가"],
      answer: "-ㄴ가",
      explanation: "힘들다 là tính từ có 받침 ㄹ → 힘든가 봐요."
    },
    {
      id: 10,
      sentence: "사람들이 지금 점심을 먹( ? ) 봐요.",
      hintVi: "먹다",
      options: ["-나", "-은가", "-ㄴ가"],
      answer: "-나",
      explanation: "먹다 là động từ → 먹나 봐요."
    },
    {
      id: 11,
      sentence: "창고에 완충재가 없( ? ) 봐요.",
      hintVi: "없다",
      options: ["-나", "-은가", "-ㄴ가"],
      answer: "-나",
      explanation: "없다 luôn cộng -나 → 없나 봐요."
    },
    {
      id: 12,
      sentence: "아미나 씨가 작업대를 정리했( ? ) 봐요.",
      hintVi: "정리했다",
      options: ["-나", "-은가", "-ㄴ가"],
      answer: "-나",
      explanation: "Thì quá khứ -았/었- → -나 봐요."
    },
    {
      id: 13,
      sentence: "작업장이 넓어서 쓰기 편하( ? ) 봐요.",
      hintVi: "편하다",
      options: ["-나", "-은가", "-ㄴ가"],
      answer: "-ㄴ가",
      explanation: "편하다 là tính từ không 받침 → 편한가 봐요."
    },
    {
      id: 14,
      sentence: "페인트 작업을 해서 냄새가 심하( ? ) 봐요.",
      hintVi: "심하다",
      options: ["-나", "-은가", "-ㄴ가"],
      answer: "-ㄴ가",
      explanation: "심하다 là tính từ không 받침 → 심한가 봐요."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      type: "Chọn nội dung đúng theo tranh (Trang 114)",
      prompt: "다음 그림과 관계있는 내용은 무엇입니까?",
      svgType: "dial_scale",
      passage: "",
      options: [
        "① 저울 - 무게를 재요.",
        "② 저울 - 철사를 펴요.",
        "③ 줄자 - 무게를 재요.",
        "④ 줄자 - 철사를 펴요."
      ],
      correctIndex: 0,
      explanation: "① 저울 - 무게를 재요. (đúng — hình vẽ minh họa cân đĩa 접시 저울 dùng để cân trọng lượng)."
    },
    {
      id: 2,
      type: "Từ đồng nghĩa (Trang 114)",
      prompt: "다음 단어와 의미가 비슷한 말은 무엇입니까?",
      passage: "혼합하다",
      options: [
        "① 담다",
        "② 묶다",
        "③ 섞다",
        "④ 쌓다"
      ],
      correctIndex: 2,
      explanation: "③ 섞다 (trộn, pha trộn) đồng nghĩa với 혼합하다."
    },
    {
      id: 3,
      type: "Chọn câu đúng cách dùng từ (Trang 114)",
      prompt: "다음 중 밑줄 친 부분이 맞는 문장을 고르십시오.",
      passage: "",
      options: [
        "① 불꽃의 크기를 <u>절단해요</u>.",
        "② 기계의 압력을 <u>조절해요</u>.",
        "③ 창고의 온도를 <u>보관해요</u>.",
        "④ 작업장의 창문을 <u>지시해요</u>."
      ],
      correctIndex: 1,
      explanation: "② 기계의 압력을 조절해요. (điều chỉnh áp suất của máy) là cách dùng từ đúng."
    },
    {
      id: 4,
      type: "Điền vào chỗ trống (Trang 114)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "( &nbsp;&nbsp;&nbsp;&nbsp; )이 나왔습니다. 제품의 생산을 중지하고 원인을 찾아야 합니다.",
      options: [
        "① 소모품",
        "② 신제품",
        "③ 생산품",
        "④ 불량품"
      ],
      correctIndex: 3,
      explanation: "④ 불량품 (sản phẩm lỗi) — xuất hiện sản phẩm lỗi thì phải dừng sản xuất và tìm nguyên nhân."
    },
    {
      id: 5,
      type: "Đọc hiểu đoạn văn (Trang 114)",
      prompt: "다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "세계 각국은 화석 연료의 사용으로 인한 환경 파괴와 기후 변화에 대응하기 위하여 친환경 에너지 개발에 힘쓰고 있습니다. 친환경 에너지는 초기 설치 비용이 높아 경제적으로 부담이 될 수 있지만, 운영 비용이 낮고 무제한으로 사용할 수 있다는 장점이 있습니다. 또한 화석 연료의 고갈을 막고 온실가스를 줄여 급격한 기후 변화에 따른 재난에 대비할 수 있게 해 줍니다.",
      options: [
        "① 세계 각국은 화석 연료 개발에 힘쓰고 있습니다.",
        "② 화석 연료 사용으로 기후 변화에 대비할 수 있습니다.",
        "③ 친환경 에너지 사용으로 온실가스를 줄일 수 있습니다.",
        "④ 친환경 에너지는 설치에 대한 경제적 부담이 적습니다."
      ],
      correctIndex: 2,
      explanation: "③ đúng — đoạn văn nêu rõ năng lượng thân thiện môi trường giúp ngăn cạn kiệt nhiên liệu hóa thạch và giảm khí nhà kính (온실가스를 줄여).",
      translation: "Các quốc gia trên thế giới đang nỗ lực phát triển năng lượng thân thiện với môi trường để ứng phó với tình trạng tàn phá môi trường và biến đổi khí hậu do việc sử dụng nhiên liệu hóa thạch. Năng lượng thân thiện môi trường tuy có chi phí lắp đặt ban đầu cao gây gánh nặng kinh tế, nhưng có ưu điểm là chi phí vận hành thấp và có thể sử dụng vô hạn. Ngoài ra còn giúp ngăn chặn sự cạn kiệt nhiên liệu hóa thạch và giảm khí nhà kính để ứng phó với thiên tai do biến đổi khí hậu đột ngột.",
      vocab: [
        { kr: "화석 연료", vi: "nhiên liệu hóa thạch" },
        { kr: "환경 파괴", vi: "tàn phá môi trường" },
        { kr: "기후 변화", vi: "biến đổi khí hậu" },
        { kr: "친환경 에너지", vi: "năng lượng thân thiện môi trường" },
        { kr: "초기 설치 비용", vi: "chi phí lắp đặt ban đầu" },
        { kr: "운영 비용", vi: "chi phí vận hành" },
        { kr: "고갈", vi: "sự cạn kiệt" },
        { kr: "온실가스", vi: "khí nhà kính" },
        { kr: "재난", vi: "thiên tai, thảm họa" }
      ]
    },
    {
      id: 6,
      type: "Câu mở rộng (Ngữ pháp -는 대신에)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "길이를 정확히 재야 하니까 자로 재는 ( &nbsp;&nbsp;&nbsp;&nbsp; ) 버니어 캘리퍼스로 측정하세요.",
      options: [
        "① 대신에",
        "② 전에",
        "③ 중입니다",
        "④ 편이에요"
      ],
      correctIndex: 0,
      explanation: "① 대신에 (thay vì) — thay vì đo bằng thước thẳng thì hãy đo bằng thước kẹp vernier."
    },
    {
      id: 7,
      type: "Câu mở rộng (Ngữ pháp -나/(으)ㄴ가 보다)",
      prompt: "다음 중 문법적으로 맞는 문장을 고르십시오.",
      passage: "",
      options: [
        "① 기계에 이상이 있나 봐요.",
        "② 기계에 이상이 있은가 봐요.",
        "③ 온도가 높나 봐요.",
        "④ 압력이 낮나 봐요."
      ],
      correctIndex: 0,
      explanation: "① đúng — 있다 luôn cộng -나 봐요. Sai: ② 있은가 봐요 → 있나 봐요; ③ 높나 봐요 → 높은가 봐요; ④ 낮나 봐요 → 낮은가 봐요."
    },
    {
      id: 8,
      type: "Câu mở rộng (Từ vựng Bài 40)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "제품이 너무 높은 압력을 받아서 ( &nbsp;&nbsp;&nbsp;&nbsp; ). 압력을 낮추세요.",
      options: [
        "① 깨졌어요",
        "② 섞었어요",
        "③ 투입했어요",
        "④ 청소했어요"
      ],
      correctIndex: 0,
      explanation: "① 깨졌어요 (bị vỡ/nứt) — sản phẩm chịu áp suất quá cao nên bị vỡ/nứt, cần giảm áp suất."
    }
  ]
};
