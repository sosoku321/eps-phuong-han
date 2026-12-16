const LESSON_DATA = {
  meta: {
    lessonNumber: 11,
    titleKr: "집안일",
    titleVi: "Việc nhà",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai11",
    pdfPath: "./assets/pdf/Dap_an_Bai_11_EPS.pdf"
  },

  // TAB 1: LUYỆN NGHE PHÂN LOẠI RÁC & VIỆC NHÀ (12 câu trắc nghiệm 4 đáp án)
  listening: [
    {
      id: 1,
      level: "Nghe phân biệt: Phân loại rác",
      audio: "./assets/audio/q01.mp3",
      transcript: "일반쓰레기",
      translation: "rác thải thông thường",
      answer: "일반쓰레기",
      options: ["일반쓰레기", "음식물쓰레기", "재활용품", "대형 쓰레기"],
      correctIndex: 0,
      explanation: "일반쓰레기 nghĩa là rác thải thông thường, mở đầu bằng 일반."
    },
    {
      id: 2,
      level: "Nghe phân biệt: Phân loại rác",
      audio: "./assets/audio/q02.mp3",
      transcript: "음식물쓰레기",
      translation: "rác thải thực phẩm",
      answer: "음식물쓰레기",
      options: ["일반쓰레기", "음식물쓰레기", "재활용품", "쓰레기봉투"],
      correctIndex: 1,
      explanation: "음식물쓰레기 nghĩa là rác thải thực phẩm, mở đầu bằng 음식물 (đồ ăn)."
    },
    {
      id: 3,
      level: "Nghe phân biệt: Phân loại rác",
      audio: "./assets/audio/q03.mp3",
      transcript: "재활용품",
      translation: "đồ tái chế",
      answer: "재활용품",
      options: ["일반쓰레기", "의류 수거함", "재활용품", "종량제 봉투"],
      correctIndex: 2,
      explanation: "재활용품 nghĩa là đồ tái chế (thủy tinh, giấy, lon thiếc, nhựa)."
    },
    {
      id: 4,
      level: "Nghe phân biệt: Phân loại rác",
      audio: "./assets/audio/q04.mp3",
      transcript: "따로 버리다",
      translation: "phân loại và vứt riêng từng loại",
      answer: "따로 버리다",
      options: ["같이 버리다", "수거함에 버리다", "봉투에 넣다", "따로 버리다"],
      correctIndex: 3,
      explanation: "따로 버리다 nghĩa là phân loại và vứt riêng từng loại."
    },
    {
      id: 5,
      level: "Nghe phân biệt: Giặt giũ",
      audio: "./assets/audio/q05.mp3",
      transcript: "빨래를 널다",
      translation: "phơi quần áo",
      answer: "빨래를 널다",
      options: ["빨래를 널다", "빨래를 걷다", "옷을 개다", "옷을 다리다"],
      correctIndex: 0,
      explanation: "빨래를 널다 nghĩa là phơi quần áo, trái nghĩa với 빨래를 걷다 (thu quần áo)."
    },
    {
      id: 6,
      level: "Nghe phân biệt: Giặt giũ",
      audio: "./assets/audio/q06.mp3",
      transcript: "빨래를 걷다",
      translation: "thu quần áo",
      answer: "빨래를 걷다",
      options: ["빨래를 널다", "빨래를 걷다", "세탁기를 돌리다", "청소기를 돌리다"],
      correctIndex: 1,
      explanation: "빨래를 걷다 nghĩa là thu quần áo đã phơi vào."
    },
    {
      id: 7,
      level: "Nghe phân biệt: Giặt giũ",
      audio: "./assets/audio/q07.mp3",
      transcript: "옷을 다리다",
      translation: "ủi / là quần áo",
      answer: "옷을 다리다",
      options: ["옷을 개다", "옷을 입다", "옷을 다리다", "옷을 빨다"],
      correctIndex: 2,
      explanation: "옷을 다리다 nghĩa là ủi / là quần áo (dùng bàn ủi 다리미)."
    },
    {
      id: 8,
      level: "Nghe phân biệt: Giặt giũ",
      audio: "./assets/audio/q08.mp3",
      transcript: "옷을 개다",
      translation: "gấp quần áo",
      answer: "옷을 개다",
      options: ["옷을 다리다", "옷을 벗다", "옷을 사다", "옷을 개다"],
      correctIndex: 3,
      explanation: "옷을 개다 nghĩa là gấp quần áo gọn gàng."
    },
    {
      id: 9,
      level: "Nghe phân biệt: Dọn dẹp",
      audio: "./assets/audio/q09.mp3",
      transcript: "먼지를 털다",
      translation: "phủi bụi",
      answer: "먼지를 털다",
      options: ["먼지를 털다", "바닥을 쓸다", "창문을 닦다", "방을 정리하다"],
      correctIndex: 0,
      explanation: "먼지를 털다 nghĩa là phủi bụi (먼지 = bụi)."
    },
    {
      id: 10,
      level: "Nghe phân biệt: Dọn dẹp",
      audio: "./assets/audio/q10.mp3",
      transcript: "청소기를 돌리다",
      translation: "chạy máy hút bụi",
      answer: "청소기를 돌리다",
      options: ["세탁기를 돌리다", "청소기를 돌리다", "바닥을 닦다", "쓰레기를 버리다"],
      correctIndex: 1,
      explanation: "청소기를 돌리다 nghĩa là chạy máy hút bụi, khác với 세탁기를 돌리다 (chạy máy giặt)."
    },
    {
      id: 11,
      level: "Nghe phân biệt: Nấu ăn",
      audio: "./assets/audio/q11.mp3",
      transcript: "밥을 짓다",
      translation: "nấu cơm",
      answer: "밥을 짓다",
      options: ["밥을 먹다", "설거지를 하다", "밥을 짓다", "음식을 만들다"],
      correctIndex: 2,
      explanation: "밥을 짓다 nghĩa là nấu cơm (tương đương 밥을 하다)."
    },
    {
      id: 12,
      level: "Nghe phân biệt: Nấu ăn",
      audio: "./assets/audio/q12.mp3",
      transcript: "설거지를 하다",
      translation: "rửa bát đĩa",
      answer: "설거지를 하다",
      options: ["청소를 하다", "빨래를 하다", "정리를 하다", "설거지를 하다"],
      correctIndex: 3,
      explanation: "설거지를 하다 nghĩa là rửa bát đĩa."
    }
  ],

  // TAB 2: 36 THẺ FLASHCARD ĐƠN LẺ (1 TỪ / 1 THẺ, KHÔNG PHIÊN ÂM)
  vocab: [
    // Nhóm 1: Phân loại rác thải (Xanh dương - 12 thẻ)
    { id: 1, group: "blue", groupLabel: "Phân loại rác thải", meaning: "rác thải thông thường", korean: "일반쓰레기", audio: "./assets/audio/v01.mp3" },
    { id: 2, group: "blue", groupLabel: "Phân loại rác thải", meaning: "rác thải thực phẩm", korean: "음식물쓰레기", audio: "./assets/audio/v02.mp3" },
    { id: 3, group: "blue", groupLabel: "Phân loại rác thải", meaning: "đồ tái chế", korean: "재활용품", audio: "./assets/audio/v03.mp3" },
    { id: 4, group: "blue", groupLabel: "Phân loại rác thải", meaning: "quần áo cũ", korean: "헌 옷", audio: "./assets/audio/v04.mp3" },
    { id: 5, group: "blue", groupLabel: "Phân loại rác thải", meaning: "thủy tinh", korean: "유리", audio: "./assets/audio/v05.mp3" },
    { id: 6, group: "blue", groupLabel: "Phân loại rác thải", meaning: "giấy", korean: "종이", audio: "./assets/audio/v06.mp3" },
    { id: 7, group: "blue", groupLabel: "Phân loại rác thải", meaning: "lon thiếc", korean: "캔", audio: "./assets/audio/v07.mp3" },
    { id: 8, group: "blue", groupLabel: "Phân loại rác thải", meaning: "nhựa", korean: "플라스틱", audio: "./assets/audio/v08.mp3" },
    { id: 9, group: "blue", groupLabel: "Phân loại rác thải", meaning: "bỏ vào túi đựng rác", korean: "쓰레기봉투에 넣다", audio: "./assets/audio/v09.mp3" },
    { id: 10, group: "blue", groupLabel: "Phân loại rác thải", meaning: "vứt riêng từng loại", korean: "따로 버리다", audio: "./assets/audio/v10.mp3" },
    { id: 11, group: "blue", groupLabel: "Phân loại rác thải", meaning: "bỏ vào thùng thu gom", korean: "수거함에 버리다", audio: "./assets/audio/v11.mp3" },
    { id: 12, group: "blue", groupLabel: "Phân loại rác thải", meaning: "vứt rác", korean: "쓰레기를 버리다", audio: "./assets/audio/v12.mp3" },

    // Nhóm 2: Việc nhà & Dụng cụ (Xanh lá - 12 thẻ)
    { id: 13, group: "green", groupLabel: "Việc nhà & Dụng cụ", meaning: "chạy máy giặt", korean: "세탁기를 돌리다", audio: "./assets/audio/v13.mp3" },
    { id: 14, group: "green", groupLabel: "Việc nhà & Dụng cụ", meaning: "phơi quần áo", korean: "빨래를 널다", audio: "./assets/audio/v14.mp3" },
    { id: 15, group: "green", groupLabel: "Việc nhà & Dụng cụ", meaning: "thu quần áo", korean: "빨래를 걷다", audio: "./assets/audio/v15.mp3" },
    { id: 16, group: "green", groupLabel: "Việc nhà & Dụng cụ", meaning: "ủi / là quần áo", korean: "옷을 다리다", audio: "./assets/audio/v16.mp3" },
    { id: 17, group: "green", groupLabel: "Việc nhà & Dụng cụ", meaning: "gấp quần áo", korean: "옷을 개다", audio: "./assets/audio/v17.mp3" },
    { id: 18, group: "green", groupLabel: "Việc nhà & Dụng cụ", meaning: "phủi bụi", korean: "먼지를 털다", audio: "./assets/audio/v18.mp3" },
    { id: 19, group: "green", groupLabel: "Việc nhà & Dụng cụ", meaning: "sắp xếp, dọn dẹp gọn gàng", korean: "정리하다", audio: "./assets/audio/v19.mp3" },
    { id: 20, group: "green", groupLabel: "Việc nhà & Dụng cụ", meaning: "quét (nhà, sân)", korean: "쓸다", audio: "./assets/audio/v20.mp3" },
    { id: 21, group: "green", groupLabel: "Việc nhà & Dụng cụ", meaning: "chạy máy hút bụi", korean: "청소기를 돌리다", audio: "./assets/audio/v21.mp3" },
    { id: 22, group: "green", groupLabel: "Việc nhà & Dụng cụ", meaning: "lau chùi", korean: "닦다", audio: "./assets/audio/v22.mp3" },
    { id: 23, group: "green", groupLabel: "Việc nhà & Dụng cụ", meaning: "nấu cơm", korean: "밥을 짓다", audio: "./assets/audio/v23.mp3" },
    { id: 24, group: "green", groupLabel: "Việc nhà & Dụng cụ", meaning: "rửa bát đĩa", korean: "설거지를 하다", audio: "./assets/audio/v24.mp3" },

    // Nhóm 3: Từ vựng EPS bổ sung (Vàng cam - 12 thẻ)
    { id: 25, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "túi đựng rác theo dung tích quy định", korean: "종량제 봉투", audio: "./assets/audio/v25.mp3" },
    { id: 26, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "rác thải cỡ lớn / cồng kềnh", korean: "대형 쓰레기", audio: "./assets/audio/v26.mp3" },
    { id: 27, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "tem dán thu phí rác cỡ lớn", korean: "폐기물 스티커", audio: "./assets/audio/v27.mp3" },
    { id: 28, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "thùng thu gom quần áo cũ", korean: "의류 수거함", audio: "./assets/audio/v28.mp3" },
    { id: 29, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "trung tâm hành chính phúc lợi", korean: "행정복지센터", audio: "./assets/audio/v29.mp3" },
    { id: 30, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "túi ni-lông / nhựa mỏng", korean: "비닐", audio: "./assets/audio/v30.mp3" },
    { id: 31, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "chai rỗng", korean: "빈 병", audio: "./assets/audio/v31.mp3" },
    { id: 32, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "loại bỏ nước / vắt ráo nước", korean: "물기를 제거하다", audio: "./assets/audio/v32.mp3" },
    { id: 33, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "xương gà", korean: "닭 뼈", audio: "./assets/audio/v33.mp3" },
    { id: 34, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "vỏ trứng", korean: "달걀 껍데기", audio: "./assets/audio/v34.mp3" },
    { id: 35, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "cái chăn, mền", korean: "담요", audio: "./assets/audio/v35.mp3" },
    { id: 36, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "ngày đã được quy định sẵn", korean: "정해진 날짜", audio: "./assets/audio/v36.mp3" }
  ],

  // TAB 3: 15 THẺ PHẢN XẠ '-아야/어야 돼요' & '-(으)ㄹ게요'
  grammar: [
    { id: 1, branch: "eya", branchColor: "blue", branchLabel: "Nghĩa vụ -아야/어야 돼요", promptVi: "Lon thiếc và chai thủy tinh phải vứt riêng. (버리다)", korean: "캔하고 유리병은 따로 버려야 돼요.", note: "버리다: ㅣ + 어 gộp thành 버려야 돼요", audio: "./assets/audio/g01.mp3" },
    { id: 2, branch: "eya", branchColor: "blue", branchLabel: "Nghĩa vụ -아야/어야 돼요", promptVi: "Rác thông thường phải bỏ vào túi đựng rác. (넣다)", korean: "일반 쓰레기는 쓰레기봉투에 넣어야 돼요.", note: "넣다 có nguyên âm ㅓ -> + 어야 돼요", audio: "./assets/audio/g02.mp3" },
    { id: 3, branch: "eya", branchColor: "blue", branchLabel: "Nghĩa vụ -아야/어야 돼요", promptVi: "Quần áo cũ phải bỏ vào thùng thu gom. (버리다)", korean: "헌 옷은 수거함에 버려야 돼요.", note: "버리다 -> 버려야 돼요", audio: "./assets/audio/g03.mp3" },
    { id: 4, branch: "eya", branchColor: "blue", branchLabel: "Nghĩa vụ -아야/어야 돼요", promptVi: "Cuối tuần phải dọn dẹp phòng. (청소하다)", korean: "주말에 방을 청소해야 돼요.", note: "하다 đổi thành 해야 돼요", audio: "./assets/audio/g04.mp3" },
    { id: 5, branch: "eya", branchColor: "blue", branchLabel: "Nghĩa vụ -아야/어야 돼요", promptVi: "Bây giờ phải chạy máy giặt. (돌리다)", korean: "지금 세탁기를 돌려야 돼요.", note: "돌리다: ㅣ + 어 gộp thành 돌려야 돼요", audio: "./assets/audio/g05.mp3" },
    { id: 6, branch: "eya", branchColor: "blue", branchLabel: "Nghĩa vụ -아야/어야 돼요", promptVi: "Phải lau cửa sổ. (닦다)", korean: "창문을 닦아야 돼요.", note: "닦다 có nguyên âm ㅏ -> + 아야 돼요", audio: "./assets/audio/g06.mp3" },
    { id: 7, branch: "eya", branchColor: "blue", branchLabel: "Nghĩa vụ -아야/어야 돼요", promptVi: "Phải thu quần áo vào. (걷다)", korean: "빨래를 걷어야 돼요.", note: "걷다 có nguyên âm ㅓ -> + 어야 돼요", audio: "./assets/audio/g07.mp3" },
    { id: 8, branch: "lgeyo", branchColor: "green", branchLabel: "Hứa hẹn -(으)ㄹ게요", promptVi: "Tôi sẽ nấu cơm. (짓다)", korean: "제가 밥을 지을게요.", note: "짓다 là bất quy tắc 'ㅅ': bỏ ㅅ rồi cộng 을게요 = 지을게요", audio: "./assets/audio/g08.mp3" },
    { id: 9, branch: "lgeyo", branchColor: "green", branchLabel: "Hứa hẹn -(으)ㄹ게요", promptVi: "Tôi sẽ rửa trái cây. (씻다)", korean: "제가 과일을 씻을게요.", note: "씻다 chia có quy tắc: giữ nguyên ㅅ rồi cộng 을게요 = 씻을게요", audio: "./assets/audio/g09.mp3" },
    { id: 10, branch: "lgeyo", branchColor: "green", branchLabel: "Hứa hẹn -(으)ㄹ게요", promptVi: "Tôi sẽ thu quần áo giúp bạn. (걷다)", korean: "제가 빨래를 걷을게요.", note: "걷다 có 받침 -> + 을게요", audio: "./assets/audio/g10.mp3" },
    { id: 11, branch: "lgeyo", branchColor: "green", branchLabel: "Hứa hẹn -(으)ㄹ게요", promptVi: "Tôi sẽ lau cửa sổ. (닦다)", korean: "제가 창문을 닦을게요.", note: "닦다 có 받침 -> + 을게요", audio: "./assets/audio/g11.mp3" },
    { id: 12, branch: "lgeyo", branchColor: "green", branchLabel: "Hứa hẹn -(으)ㄹ게요", promptVi: "Tôi sẽ nấu món ăn. (만들다)", korean: "제가 음식을 만들게요.", note: "만들다 có gốc ㄹ: giữ nguyên ㄹ rồi gắn 게요", audio: "./assets/audio/g12.mp3" },
    { id: 13, branch: "lgeyo", branchColor: "green", branchLabel: "Hứa hẹn -(으)ㄹ게요", promptVi: "Tôi sẽ quét sàn nhà. (쓸다)", korean: "제가 바닥을 쓸게요.", note: "쓸다 có gốc ㄹ: giữ nguyên ㄹ rồi gắn 게요", audio: "./assets/audio/g13.mp3" },
    { id: 14, branch: "lgeyo", branchColor: "green", branchLabel: "Hứa hẹn -(으)ㄹ게요", promptVi: "Tôi sẽ rửa bát đĩa. (설거지하다)", korean: "제가 설거지를 할게요.", note: "Không có 받침 -> + ㄹ게요", audio: "./assets/audio/g14.mp3" },
    { id: 15, branch: "lgeyo", branchColor: "green", branchLabel: "Hứa hẹn -(으)ㄹ게요", promptVi: "Tôi sẽ gấp quần áo. (개다)", korean: "제가 옷을 갤게요.", note: "Không có 받침 -> + ㄹ게요", audio: "./assets/audio/g15.mp3" }
  ],

  // TAB 4: BẪY CHIA ĐUÔI HỨA HẸN '-(으)ㄹ게요' (14 câu, 2 nút: -을게요 vs -ㄹ게요)
  particles: [
    { id: 1, sentence: "제가 밥을 ( ? ). (짓다)", hintVi: "Tôi sẽ nấu cơm", options: ["-을게요", "-ㄹ게요"], answer: "-을게요", explanation: "짓다 là bất quy tắc 'ㅅ': bỏ ㅅ rồi cộng -을게요 → 지을게요." },
    { id: 2, sentence: "제가 음식을 ( ? ). (만들다)", hintVi: "Tôi sẽ nấu món ăn", options: ["-을게요", "-ㄹ게요"], answer: "-ㄹ게요", explanation: "만들다 có 받침 ㄹ → gắn -ㄹ게요 thành 만들게요." },
    { id: 3, sentence: "제가 빨래를 ( ? ). (걷다)", hintVi: "Tôi sẽ thu quần áo", options: ["-을게요", "-ㄹ게요"], answer: "-을게요", explanation: "걷다 có 받침 ㄷ → 걷을게요." },
    { id: 4, sentence: "제가 설거지를 ( ? ). (하다)", hintVi: "Tôi sẽ rửa bát đĩa", options: ["-을게요", "-ㄹ게요"], answer: "-ㄹ게요", explanation: "하다 không có 받침 → 할게요." },
    { id: 5, sentence: "제가 사과를 깨끗이 ( ? ). (씻다)", hintVi: "Tôi sẽ rửa táo sạch sẽ", options: ["-을게요", "-ㄹ게요"], answer: "-을게요", explanation: "씻다 chia có quy tắc, giữ nguyên ㅅ rồi cộng -을게요 → 씻을게요." },
    { id: 6, sentence: "제가 바닥을 ( ? ). (쓸다)", hintVi: "Tôi sẽ quét sàn nhà", options: ["-을게요", "-ㄹ게요"], answer: "-ㄹ게요", explanation: "쓸다 có 받침 ㄹ → 쓸게요." },
    { id: 7, sentence: "제가 창문을 ( ? ). (닦다)", hintVi: "Tôi sẽ lau cửa sổ", options: ["-을게요", "-ㄹ게요"], answer: "-을게요", explanation: "닦다 có 받침 ㄲ → 닦을게요." },
    { id: 8, sentence: "제가 쓰레기봉투에 ( ? ). (넣다)", hintVi: "Tôi sẽ bỏ vào túi rác", options: ["-을게요", "-ㄹ게요"], answer: "-을게요", explanation: "넣다 có 받침 ㅎ → 넣을게요." },
    { id: 9, sentence: "제가 방을 ( ? ). (정리하다)", hintVi: "Tôi sẽ dọn dẹp phòng", options: ["-을게요", "-ㄹ게요"], answer: "-ㄹ게요", explanation: "정리하다 không có 받침 → 정리할게요." },
    { id: 10, sentence: "제가 창문을 ( ? ). (열다)", hintVi: "Tôi sẽ mở cửa sổ", options: ["-을게요", "-ㄹ게요"], answer: "-ㄹ게요", explanation: "열다 có 받침 ㄹ → 열게요." },
    { id: 11, sentence: "제가 문을 ( ? ). (닫다)", hintVi: "Tôi sẽ đóng cửa", options: ["-을게요", "-ㄹ게요"], answer: "-을게요", explanation: "닫다 có 받침 ㄷ → 닫을게요." },
    { id: 12, sentence: "제가 옷을 ( ? ). (개다)", hintVi: "Tôi sẽ gấp quần áo", options: ["-을게요", "-ㄹ게요"], answer: "-ㄹ게요", explanation: "개다 không có 받침 → 갤게요." },
    { id: 13, sentence: "제가 신발을 ( ? ). (벗다)", hintVi: "Tôi sẽ cởi giày", options: ["-을게요", "-ㄹ게요"], answer: "-을게요", explanation: "벗다 chia có quy tắc, giữ nguyên ㅅ → 벗을게요." },
    { id: 14, sentence: "제가 내일 일찍 ( ? ). (오다)", hintVi: "Ngày mai tôi sẽ đến sớm", options: ["-을게요", "-ㄹ게요"], answer: "-ㄹ게요", explanation: "오다 không có 받침 → 올게요." }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      prompt: "1. 다음 내용과 관계있는 그림을 고르십시오.",
      box: "전기밥솥입니다.",
      svgType: "chore_q1",
      options: [
        "① Tranh cái chảo rán",
        "② Tranh cái nồi nấu canh",
        "③ Tranh nồi cơm điện",
        "④ Tranh bàn ủi"
      ],
      correctIndex: 2,
      explanation: "전기밥솥입니다 nghĩa là 'Đây là nồi cơm điện', tương ứng với tranh ③. ① 프라이팬 (chảo rán), ② 냄비 (nồi nấu canh), ④ 다리미 (bàn ủi)."
    },
    {
      id: 2,
      prompt: "2. 다음 내용과 관계있는 그림을 고르십시오.",
      box: "설거지를 하고 있습니다.",
      svgType: "chore_q2",
      options: [
        "① Tranh đang quét nhà",
        "② Tranh đang rửa bát đĩa",
        "③ Tranh đang phơi quần áo",
        "④ Tranh đang ủi quần áo"
      ],
      correctIndex: 1,
      explanation: "설거지를 하고 있습니다 nghĩa là 'Đang rửa bát đĩa', tương ứng với tranh ②. ① 바닥을 쓸다 (quét nhà), ③ 빨래를 널다 (phơi đồ), ④ 옷을 다리다 (ủi đồ)."
    },
    {
      id: 3,
      prompt: "3. 다음 중 문법적으로 맞는 문장을 고르십시오.",
      options: [
        "① 어머니는 옷을 읽었어요.",
        "② 어제 청소기를 넣었어요.",
        "③ 친구는 창문을 쓸었어요.",
        "④ 오전에 세탁기를 돌렸어요."
      ],
      correctIndex: 3,
      explanation: "세탁기를 돌렸어요 (đã chạy máy giặt) đúng ngữ nghĩa và ngữ pháp (④ đúng). ① sai (quần áo không đi với 읽다 - đọc); ② sai (máy hút bụi đi với 돌리다); ③ sai (cửa sổ đi với 닦다, không đi với 쓸다)."
    },
    {
      id: 4,
      prompt: "4. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "요즘 회사 일이 바빠서 청소를 하지 못했습니다. 오늘은 청소도 하고 쓰레기도 ( ____ ).",
      options: [
        "① 만들 겁니다",
        "② 버릴 겁니다",
        "③ 보낼 겁니다",
        "④ 바꿀 겁니다"
      ],
      correctIndex: 1,
      explanation: "Cụm từ đúng là 쓰레기를 버리다 (vứt rác) → 버릴 겁니다 (② đúng). Nghĩa: Dạo này việc công ty bận nên tôi không dọn dẹp được. Hôm nay tôi sẽ dọn dẹp và vứt rác."
    },
    {
      id: 5,
      prompt: "5. 다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "한국에서는 쓰레기를 버릴 때 종류에 따라 분리해서 버립니다. 먼저 일반 쓰레기는 쓰레기봉투에 넣어서 버려야 합니다. 그리고 음식물은 음식물 쓰레기봉투에 담아서 버려야 합니다. 책상이나 텔레비전과 같이 큰 쓰레기를 버릴 때는 폐기물 스티커를 붙인 후 버리고, 헌 옷이나 신발 같은 것은 의류 수거함에 버립니다.",
      vocab: [
        { kr: "종류에 따라", vi: "tùy theo từng loại" },
        { kr: "분리하다", vi: "phân loại, tách riêng" },
        { kr: "담다", vi: "đựng, cho vào" },
        { kr: "폐기물 스티커", vi: "tem dán thu phí rác thải" },
        { kr: "붙이다", vi: "dán vào" },
        { kr: "의류 수거함", vi: "thùng thu gom quần áo cũ" }
      ],
      translation: "Ở Hàn Quốc, khi vứt rác người ta phân loại tùy theo từng loại rồi mới vứt. Trước tiên, rác thông thường phải cho vào túi đựng rác rồi vứt. Rác thực phẩm phải đựng vào túi đựng rác thực phẩm rồi vứt. Khi vứt rác cỡ lớn như bàn hay ti vi thì phải dán tem thu phí rác thải rồi mới vứt, còn những thứ như quần áo cũ hay giày dép thì bỏ vào thùng thu gom quần áo.",
      options: [
        "① 큰 쓰레기는 의류 수거함에 버리면 됩니다.",
        "② 쓰레기는 정해진 봉투에 넣어서 버려야 합니다.",
        "③ 음식물 쓰레기는 일반 쓰레기와 함께 버립니다.",
        "④ 헌 옷을 버릴 때는 폐기물 스티커를 붙여야 합니다."
      ],
      correctIndex: 1,
      explanation: "Đoạn văn nói rác thông thường phải bỏ vào 쓰레기봉투 và rác thực phẩm bỏ vào 음식물 쓰레기봉투 (② đúng). ① sai vì rác lớn phải dán 폐기물 스티커; ③ sai vì phải phân loại riêng; ④ sai vì quần áo cũ bỏ vào 의류 수거함."
    },
    {
      id: 6,
      prompt: "6. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "가: 캔하고 유리병을 같이 버려요?\n나: 아니요, ( ____ ).",
      options: [
        "① 따로 버려야 돼요",
        "② 따로 버리야 돼요",
        "③ 같이 버릴게요",
        "④ 수거함에 버려야 돼요"
      ],
      correctIndex: 0,
      explanation: "Lon thiếc và chai thủy tinh là đồ tái chế nên phải phân loại vứt riêng (따로 버려야 돼요). 버리다 chia đúng là 버려야 돼요 (① đúng, ② sai chính tả 버리야)."
    },
    {
      id: 7,
      prompt: "7. 다음 중 문법적으로 맞는 문장을 고르십시오.",
      options: [
        "① 제가 오늘 저녁에 밥을 지을게요.",
        "② 제가 오늘 저녁에 밥을 짓을게요.",
        "③ 이반 씨가 방을 청소할게요.",
        "④ 제가 먼저 집에 갈게요?"
      ],
      correctIndex: 0,
      explanation: "짓다 là bất quy tắc 'ㅅ' nên bỏ ㅅ trước -을게요 → 지을게요 (① đúng, ② sai). ③ sai vì -(으)ㄹ게요 chỉ dùng cho ngôi thứ nhất (저는/제가); ④ sai vì -(으)ㄹ게요 không dùng trong câu hỏi."
    },
    {
      id: 8,
      prompt: "8. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "책상이나 냉장고 같은 대형 쓰레기를 버릴 때는 ( ____ )를 붙인 후 집 앞에 버려야 합니다.",
      options: [
        "① 폐기물 스티커",
        "② 의류 수거함",
        "③ 음식물 쓰레기봉투",
        "④ 주방 세제"
      ],
      correctIndex: 0,
      explanation: "Khi vứt rác thải cỡ lớn (대형 쓰레기) như bàn, tủ lạnh thì phải dán tem thu phí rác cỡ lớn (폐기물 스티커) rồi đặt trước nhà → ① đúng."
    }
  ]
};
