const LESSON_DATA = {
  meta: {
    lessonNumber: 15,
    titleKr: "옷차림",
    titleVi: "Trang phục",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai15",
    pdfPath: "./assets/pdf/Dap_an_Bai_15_EPS.pdf"
  },

  // TAB 1: LUYỆN NGHE TRANG PHỤC & MÀU SẮC (12 câu trắc nghiệm 4 đáp án)
  listening: [
    {
      id: 1,
      level: "Nghe phân biệt: Trang phục",
      audio: "./assets/audio/q01.mp3",
      transcript: "청바지",
      translation: "quần jean",
      answer: "청바지",
      options: ["청바지", "반바지", "치마", "원피스"],
      correctIndex: 0,
      explanation: "청바지 nghĩa là quần jean, mở đầu bằng 청, khác với 반바지 (quần đùi)."
    },
    {
      id: 2,
      level: "Nghe phân biệt: Trang phục",
      audio: "./assets/audio/q02.mp3",
      transcript: "반바지",
      translation: "quần đùi, quần ngắn",
      answer: "반바지",
      options: ["청바지", "반바지", "티셔츠", "잠바"],
      correctIndex: 1,
      explanation: "반바지 nghĩa là quần đùi / quần ngắn, mở đầu bằng 반."
    },
    {
      id: 3,
      level: "Nghe phân biệt: Giày dép",
      audio: "./assets/audio/q03.mp3",
      transcript: "구두",
      translation: "giày tây / giày cao gót",
      answer: "구두",
      options: ["장화", "운동화", "구두", "슬리퍼"],
      correctIndex: 2,
      explanation: "구두 nghĩa là giày tây / giày cao gót, khác với 장화 (ủng đi mưa)."
    },
    {
      id: 4,
      level: "Nghe phân biệt: Giày dép",
      audio: "./assets/audio/q04.mp3",
      transcript: "장화",
      translation: "ủng đi mưa",
      answer: "장화",
      options: ["구두", "양말", "슬리퍼", "장화"],
      correctIndex: 3,
      explanation: "장화 nghĩa là ủng đi mưa, kết thúc bằng 화."
    },
    {
      id: 5,
      level: "Nghe phân biệt: Giày dép",
      audio: "./assets/audio/q05.mp3",
      transcript: "운동화",
      translation: "giày thể thao",
      answer: "운동화",
      options: ["운동화", "슬리퍼", "구두", "양말"],
      correctIndex: 0,
      explanation: "운동화 nghĩa là giày thể thao."
    },
    {
      id: 6,
      level: "Nghe phân biệt: Phụ kiện",
      audio: "./assets/audio/q06.mp3",
      transcript: "안경",
      translation: "kính mắt",
      answer: "안경",
      options: ["선글라스", "안경", "모자", "양말"],
      correctIndex: 1,
      explanation: "안경 nghĩa là kính mắt thường, khác với 선글라스 (kính râm)."
    },
    {
      id: 7,
      level: "Nghe phân biệt: Phụ kiện",
      audio: "./assets/audio/q07.mp3",
      transcript: "선글라스",
      translation: "kính râm",
      answer: "선글라스",
      options: ["안경", "원피스", "선글라스", "티셔츠"],
      correctIndex: 2,
      explanation: "선글라스 nghĩa là kính râm (chống nắng)."
    },
    {
      id: 8,
      level: "Nghe phân biệt: Màu sắc",
      audio: "./assets/audio/q08.mp3",
      transcript: "주황색",
      translation: "màu cam",
      answer: "주황색",
      options: ["노란색", "빨간색", "갈색", "주황색"],
      correctIndex: 3,
      explanation: "주황색 là màu cam, mở đầu bằng 주황, khác với 노란색 (màu vàng)."
    },
    {
      id: 9,
      level: "Nghe phân biệt: Màu sắc",
      audio: "./assets/audio/q09.mp3",
      transcript: "노란색",
      translation: "màu vàng",
      answer: "노란색",
      options: ["노란색", "주황색", "초록색", "하얀색"],
      correctIndex: 0,
      explanation: "노란색 là màu vàng, mở đầu bằng 노."
    },
    {
      id: 10,
      level: "Nghe phân biệt: Màu sắc",
      audio: "./assets/audio/q10.mp3",
      transcript: "하늘색",
      translation: "màu xanh da trời",
      answer: "하늘색",
      options: ["파란색", "하늘색", "보라색", "회색"],
      correctIndex: 1,
      explanation: "하늘색 là màu xanh da trời nhạt (하늘 = bầu trời), khác với 파란색 (xanh dương đậm)."
    },
    {
      id: 11,
      level: "Nghe phân biệt: Màu sắc",
      audio: "./assets/audio/q11.mp3",
      transcript: "파란색",
      translation: "màu xanh dương",
      answer: "파란색",
      options: ["하늘색", "초록색", "파란색", "까만색"],
      correctIndex: 2,
      explanation: "파란색 là màu xanh dương."
    },
    {
      id: 12,
      level: "Nghe phân biệt: Màu sắc",
      audio: "./assets/audio/q12.mp3",
      transcript: "까만색",
      translation: "màu đen",
      answer: "까만색",
      options: ["하얀색", "갈색", "회색", "까만색"],
      correctIndex: 3,
      explanation: "까만색 là màu đen (tương đương 검은색), khác với 하얀색 (màu trắng)."
    }
  ],

  // TAB 2: FLASHCARD TRANG PHỤC, MÀU SẮC & TỪ VỰNG EPS (36 thẻ đơn lẻ — 1 thẻ = 1 từ)
  vocab: [
    // Nhóm 1: Trang phục & Phụ kiện (blue - 12 thẻ)
    { id: "v01", korean: "청바지", meaning: "quần jean", group: "blue", groupLabel: "Trang phục & Phụ kiện", audio: "./assets/audio/v01.mp3" },
    { id: "v02", korean: "티셔츠", meaning: "áo phông", group: "blue", groupLabel: "Trang phục & Phụ kiện", audio: "./assets/audio/v02.mp3" },
    { id: "v03", korean: "잠바", meaning: "áo khoác", group: "blue", groupLabel: "Trang phục & Phụ kiện", audio: "./assets/audio/v03.mp3" },
    { id: "v04", korean: "치마", meaning: "chân váy", group: "blue", groupLabel: "Trang phục & Phụ kiện", audio: "./assets/audio/v04.mp3" },
    { id: "v05", korean: "반바지", meaning: "quần đùi, quần ngắn", group: "blue", groupLabel: "Trang phục & Phụ kiện", audio: "./assets/audio/v05.mp3" },
    { id: "v06", korean: "원피스", meaning: "váy liền thân", group: "blue", groupLabel: "Trang phục & Phụ kiện", audio: "./assets/audio/v06.mp3" },
    { id: "v07", korean: "운동화", meaning: "giày thể thao", group: "blue", groupLabel: "Trang phục & Phụ kiện", audio: "./assets/audio/v07.mp3" },
    { id: "v08", korean: "슬리퍼", meaning: "dép lê", group: "blue", groupLabel: "Trang phục & Phụ kiện", audio: "./assets/audio/v08.mp3" },
    { id: "v09", korean: "구두", meaning: "giày tây / giày cao gót", group: "blue", groupLabel: "Trang phục & Phụ kiện", audio: "./assets/audio/v09.mp3" },
    { id: "v10", korean: "양말", meaning: "tất, vớ", group: "blue", groupLabel: "Trang phục & Phụ kiện", audio: "./assets/audio/v10.mp3" },
    { id: "v11", korean: "장화", meaning: "ủng đi mưa", group: "blue", groupLabel: "Trang phục & Phụ kiện", audio: "./assets/audio/v11.mp3" },
    { id: "v12", korean: "선글라스", meaning: "kính râm", group: "blue", groupLabel: "Trang phục & Phụ kiện", audio: "./assets/audio/v12.mp3" },

    // Nhóm 2: Màu sắc & Đặc điểm (green - 12 thẻ)
    { id: "v13", korean: "빨간색", meaning: "màu đỏ", group: "green", groupLabel: "Màu sắc & Đặc điểm", audio: "./assets/audio/v13.mp3" },
    { id: "v14", korean: "주황색", meaning: "màu cam", group: "green", groupLabel: "Màu sắc & Đặc điểm", audio: "./assets/audio/v14.mp3" },
    { id: "v15", korean: "노란색", meaning: "màu vàng", group: "green", groupLabel: "Màu sắc & Đặc điểm", audio: "./assets/audio/v15.mp3" },
    { id: "v16", korean: "초록색", meaning: "màu xanh lá cây", group: "green", groupLabel: "Màu sắc & Đặc điểm", audio: "./assets/audio/v16.mp3" },
    { id: "v17", korean: "하늘색", meaning: "xanh da trời", group: "green", groupLabel: "Màu sắc & Đặc điểm", audio: "./assets/audio/v17.mp3" },
    { id: "v18", korean: "파란색", meaning: "xanh dương", group: "green", groupLabel: "Màu sắc & Đặc điểm", audio: "./assets/audio/v18.mp3" },
    { id: "v19", korean: "보라색", meaning: "màu tím", group: "green", groupLabel: "Màu sắc & Đặc điểm", audio: "./assets/audio/v19.mp3" },
    { id: "v20", korean: "분홍색", meaning: "màu hồng", group: "green", groupLabel: "Màu sắc & Đặc điểm", audio: "./assets/audio/v20.mp3" },
    { id: "v21", korean: "회색", meaning: "màu xám", group: "green", groupLabel: "Màu sắc & Đặc điểm", audio: "./assets/audio/v21.mp3" },
    { id: "v22", korean: "까만색", meaning: "màu đen", group: "green", groupLabel: "Màu sắc & Đặc điểm", audio: "./assets/audio/v22.mp3" },
    { id: "v23", korean: "하얀색", meaning: "màu trắng", group: "green", groupLabel: "Màu sắc & Đặc điểm", audio: "./assets/audio/v23.mp3" },
    { id: "v24", korean: "갈색", meaning: "màu nâu", group: "green", groupLabel: "Màu sắc & Đặc điểm", audio: "./assets/audio/v24.mp3" },

    // Nhóm 3: Từ vựng EPS bổ sung (orange - 12 thẻ)
    { id: "v25", korean: "전통 의상", meaning: "trang phục truyền thống", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v25.mp3" },
    { id: "v26", korean: "한복", meaning: "Hanbok (trang phục truyền thống Hàn Quốc)", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v26.mp3" },
    { id: "v27", korean: "생활한복", meaning: "Hanbok cách tân", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v27.mp3" },
    { id: "v28", korean: "저고리", meaning: "áo khoác ngắn truyền thống", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v28.mp3" },
    { id: "v29", korean: "조끼", meaning: "áo ghi-lê / áo gile không tay", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v29.mp3" },
    { id: "v30", korean: "평상복", meaning: "quần áo mặc thường ngày", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v30.mp3" },
    { id: "v31", korean: "화려하다", meaning: "rực rỡ, lộng lẫy", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v31.mp3" },
    { id: "v32", korean: "단순하다", meaning: "đơn giản", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v32.mp3" },
    { id: "v33", korean: "실용적이다", meaning: "mang tính thực tế, tiện dụng", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v33.mp3" },
    { id: "v34", korean: "어울리다", meaning: "hợp, phù hợp", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v34.mp3" },
    { id: "v35", korean: "신랑", meaning: "chú rể", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v35.mp3" },
    { id: "v36", korean: "신부", meaning: "cô dâu", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v36.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-고 있다' & '-(으)ㄴ' (15 thẻ)
  // Mặt trước chỉ giữ động/tính từ gốc trong ngoặc, ẩn mọi gợi ý quy tắc.
  grammar: [
    {
      id: "g01",
      branch: "state",
      branchLabel: "Trạng thái -고 있다",
      branchColor: "blue",
      promptVi: "Minsu đang mặc quần jean. (입다)",
      korean: "민수 씨는 청바지를 입고 있어요.",
      note: "Quần áo dùng 입다 + -고 있어요.",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: "g02",
      branch: "state",
      branchLabel: "Trạng thái -고 있다",
      branchColor: "blue",
      promptVi: "Em tôi đang đi giày thể thao. (신다)",
      korean: "동생은 운동화를 신고 있어요.",
      note: "Giày tất dùng 신다 + -고 있어요.",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: "g03",
      branch: "state",
      branchLabel: "Trạng thái -고 있다",
      branchColor: "blue",
      promptVi: "Wangmin đang đội mũ. (쓰다)",
      korean: "왕민 씨는 모자를 쓰고 있어요.",
      note: "Mũ, kính dùng 쓰다 + -고 있어요.",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: "g04",
      branch: "state",
      branchLabel: "Trạng thái -고 계시다",
      branchColor: "blue",
      promptVi: "Bà đang đeo kính. (쓰다)",
      korean: "할머니께서 안경을 쓰고 계세요.",
      note: "Người lớn tuổi dùng kính ngữ -고 계세요.",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: "g05",
      branch: "state",
      branchLabel: "Trạng thái -고 계시다",
      branchColor: "blue",
      promptVi: "Ông đang mặc áo khoác. (입다)",
      korean: "할아버지께서 잠바를 입고 계세요.",
      note: "Người lớn tuổi dùng kính ngữ -고 계세요.",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: "g06",
      branch: "modifier",
      branchLabel: "Định ngữ -(으)ㄴ",
      branchColor: "green",
      promptVi: "Tôi đã mua một chiếc váy liền thân đẹp. (예쁘다)",
      korean: "예쁜 원피스를 샀어요.",
      note: "예쁘다 không có 받침 -> 예쁜.",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: "g07",
      branch: "modifier",
      branchLabel: "Định ngữ -(으)ㄴ",
      branchColor: "green",
      promptVi: "Tôi mặc chiếc áo khoác ấm áp. (따뜻하다)",
      korean: "따뜻한 잠바를 입어요.",
      note: "따뜻하다 không có 받침 -> 따뜻한.",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: "g08",
      branch: "modifier",
      branchLabel: "Định ngữ -(으)ㄴ",
      branchColor: "green",
      promptVi: "Trên bàn có chiếc túi nhỏ. (작다)",
      korean: "책상 위에 작은 가방이 있어요.",
      note: "작다 có 받침 ㄱ -> 작은.",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: "g09",
      branch: "modifier",
      branchLabel: "Định ngữ -(으)ㄴ",
      branchColor: "green",
      promptVi: "Tôi không thích chân váy ngắn. (짧다)",
      korean: "저는 짧은 치마를 안 좋아해요.",
      note: "짧다 có 받침 -> 짧은.",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: "g10",
      branch: "modifier",
      branchLabel: "Định ngữ -(으)ㄴ",
      branchColor: "green",
      promptVi: "Tôi đã mua chiếc quần dài. (길다)",
      korean: "긴 바지를 샀어요.",
      note: "길다 có 받침 ㄹ: lược bỏ ㄹ rồi gắn ㄴ -> 긴.",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: "g11",
      branch: "modifier",
      branchLabel: "Định ngữ -(으)ㄴ",
      branchColor: "green",
      promptVi: "Tôi thích màu sắc tươi sáng. (밝다)",
      korean: "저는 밝은 색깔을 좋아해요.",
      note: "밝다 có 받침 -> 밝은.",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: "g12",
      branch: "exception",
      branchLabel: "Ngoại lệ -는 & BQT ㅂ",
      branchColor: "orange",
      promptVi: "Tôi đã mua táo ngon ở chợ. (맛있다)",
      korean: "시장에서 맛있는 사과를 샀어요.",
      note: "Từ kết thúc bằng 있다/없다 bắt buộc gắn -는 -> 맛있는.",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: "g13",
      branch: "exception",
      branchLabel: "Ngoại lệ -는 & BQT ㅂ",
      branchColor: "orange",
      promptVi: "Tôi đang đọc cuốn sách thú vị. (재미있다)",
      korean: "재미있는 책을 읽고 있어요.",
      note: "Từ kết thúc bằng 있다/없다 bắt buộc gắn -는 -> 재미있는.",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: "g14",
      branch: "exception",
      branchLabel: "Ngoại lệ -는 & BQT ㅂ",
      branchColor: "orange",
      promptVi: "Tôi không thích thời tiết nóng. (덥다)",
      korean: "더운 날씨를 안 좋아해요.",
      note: "덥다 (bất quy tắc ㅂ): đổi ㅂ thành 우 rồi gắn ㄴ -> 더운.",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: "g15",
      branch: "exception",
      branchLabel: "Ngoại lệ -는 & BQT ㅂ",
      branchColor: "orange",
      promptVi: "Tôi không thích thời tiết lạnh. (춥다)",
      korean: "추운 날씨를 안 좋아해요.",
      note: "춥다 (bất quy tắc ㅂ): đổi ㅂ thành 우 rồi gắn ㄴ -> 추운.",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: BẪY CHIA ĐỊNH NGỮ '-(으)ㄴ' vs '-는' (14 câu, 3 nút chọn lớn)
  particles: [
    { id: 1, sentence: "책상 위에 작( ? ) 가방이 있어요.", hintVi: "작다", options: ["-은", "-ㄴ", "-는"], answer: "-은", explanation: "작다 có 받침 ㄱ -> 작은 가방." },
    { id: 2, sentence: "시장에서 맛있( ? ) 사과를 샀어요.", hintVi: "맛있다", options: ["-은", "-ㄴ", "-는"], answer: "-는", explanation: "맛있다 kết thúc bằng 있다 -> 맛있는 사과." },
    { id: 3, sentence: "예쁘( ? ) 원피스를 살 거예요.", hintVi: "예쁘다", options: ["-은", "-ㄴ", "-는"], answer: "-ㄴ", explanation: "예쁘다 không có 받침 -> 예쁜 원피스." },
    { id: 4, sentence: "저는 짧( ? ) 치마를 안 좋아해요.", hintVi: "짧다", options: ["-은", "-ㄴ", "-는"], answer: "-은", explanation: "짧다 có 받침 -> 짧은 치마." },
    { id: 5, sentence: "어제 재미있( ? ) 영화를 봤어요.", hintVi: "재미있다", options: ["-은", "-ㄴ", "-는"], answer: "-는", explanation: "재미있다 kết thúc bằng 있다 -> 재미있는 영화." },
    { id: 6, sentence: "저는 밝( ? ) 색깔을 좋아해요.", hintVi: "밝다", options: ["-은", "-ㄴ", "-는"], answer: "-은", explanation: "밝다 có 받침 -> 밝은 색깔." },
    { id: 7, sentence: "따뜻하( ? ) 잠바를 입어요.", hintVi: "따뜻하다", options: ["-은", "-ㄴ", "-는"], answer: "-ㄴ", explanation: "따뜻하다 không có 받침 -> 따뜻한 잠바." },
    { id: 8, sentence: "머리가 길( ? ) 사람이 제 친구예요.", hintVi: "길다", options: ["-은", "-ㄴ", "-는"], answer: "-ㄴ", explanation: "길다 có 받침 ㄹ: bỏ ㄹ rồi gắn -ㄴ -> 긴 사람." },
    { id: 9, sentence: "이 식당에는 맛없( ? ) 음식이 없어요.", hintVi: "맛없다", options: ["-은", "-ㄴ", "-는"], answer: "-는", explanation: "맛없다 kết thúc bằng 없다 -> 맛없는 음식." },
    { id: 10, sentence: "키가 크( ? ) 사람이 딜로바 씨예요.", hintVi: "크다", options: ["-은", "-ㄴ", "-는"], answer: "-ㄴ", explanation: "크다 không có 받침 -> 큰 사람." },
    { id: 11, sentence: "가방이 많( ? ) 사람이 유수프 씨예요.", hintVi: "많다", options: ["-은", "-ㄴ", "-는"], answer: "-은", explanation: "많다 có 받침 -> 많은 사람." },
    { id: 12, sentence: "멋있( ? ) 구두를 신고 있어요.", hintVi: "멋있다", options: ["-은", "-ㄴ", "-는"], answer: "-는", explanation: "멋있다 kết thúc bằng 있다 -> 멋있는 구두." },
    { id: 13, sentence: "날씨가 좋( ? ) 날에 산책했어요.", hintVi: "좋다", options: ["-은", "-ㄴ", "-는"], answer: "-은", explanation: "좋다 có 받침 ㅎ -> 좋은 날." },
    { id: 14, sentence: "저는 재미없( ? ) 책은 안 읽어요.", hintVi: "재미없다", options: ["-은", "-ㄴ", "-는"], answer: "-는", explanation: "재미없다 kết thúc bằng 없다 -> 재미없는 책." }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      prompt: "1. 다음 내용과 관계있는 그림을 고르십시오.",
      box: "티셔츠입니다.",
      svgType: "clothing_q1",
      options: [
        "① Áo phông ngắn tay (티셔츠)",
        "② Quần jean (청바지)",
        "③ Váy liền thân (원피스)",
        "④ Giày thể thao (운동화)"
      ],
      correctIndex: 0,
      explanation: "티셔츠입니다 nghĩa là 'Là áo phông' → ① hình áo phông ngắn tay đúng."
    },
    {
      id: 2,
      prompt: "2. 다음 중 밑줄 친 부분이 맞는 문장을 고르십시오.",
      options: [
        "① 맛있은 빵을 먹었어요.",
        "② 예쁜 원피스를 살 거예요.",
        "③ 덥은 날씨를 안 좋아해요.",
        "④ 머리가 짧는 사람이 제 친구예요."
      ],
      correctIndex: 1,
      explanation: "② 예쁜 원피스를 살 거예요 đúng ngữ pháp (예쁘다 không có 받침 -> 예쁜). ① phải là 맛있는; ③ phải là 더운; ④ phải là 짧은."
    },
    {
      id: 3,
      prompt: "3. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "어제 날씨가 아주 더웠어요. 그래서 짧은 바지를 ( ____ ).",
      options: [
        "① 입었어요",
        "② 버렸어요",
        "③ 정리했어요",
        "④ 교환했어요"
      ],
      correctIndex: 0,
      explanation: "Trời rất nóng nên đã mặc quần ngắn → ① 입었어요 (đã mặc). ② vứt bỏ, ③ sắp xếp, ④ đổi."
    },
    {
      id: 4,
      prompt: "4. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "제 가족사진이에요. 동생은 키가 작고 모자를 ( ____ ).",
      options: [
        "① 입고 있어요",
        "② 타고 있어요",
        "③ 신고 있어요",
        "④ 쓰고 있어요"
      ],
      correctIndex: 3,
      explanation: "Mũ (모자) đi với động từ 쓰다 + -고 있어요 → ④ 쓰고 있어요 (đang đội)."
    },
    {
      id: 5,
      prompt: "5. 다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "한복은 한국의 전통 의상으로 색상이 화려하고 디자인이 아름답습니다. 한국 사람들은 설날이나 결혼식과 같이 특별하고 중요한 날에 한복을 입습니다. 최근에는 전통 한복을 개량하여 만든 생활한복이 인기를 끌고 있습니다. 생활한복은 디자인이 단순하고 실용적이어서 일상생활에서도 편하게 입을 수 있습니다.",
      vocab: [
        { kr: "전통 의상", vi: "trang phục truyền thống" },
        { kr: "색상", vi: "màu sắc" },
        { kr: "화려하다", vi: "rực rỡ, lộng lẫy" },
        { kr: "특별하다", vi: "đặc biệt" },
        { kr: "개량하다", vi: "cải tiến, cách tân" },
        { kr: "인기를 끌다", vi: "thu hút sự yêu thích, nổi tiếng" },
        { kr: "단순하다", vi: "đơn giản" },
        { kr: "실용적이다", vi: "thực tế, tiện dụng" },
        { kr: "일상생활", vi: "đời sống hằng ngày" }
      ],
      translation: "Hanbok là trang phục truyền thống của Hàn Quốc với màu sắc rực rỡ và thiết kế đẹp mắt. Người Hàn Quốc mặc Hanbok vào những ngày đặc biệt và quan trọng như Tết âm lịch hay lễ cưới. Gần đây, Hanbok cách tân (생활한복) được cải tiến từ Hanbok truyền thống đang rất được ưa chuộng. Hanbok cách tân có thiết kế đơn giản và tiện dụng nên có thể mặc thoải mái cả trong đời sống hằng ngày.",
      options: [
        "① 생활한복은 화려하고 디자인이 아름답습니다.",
        "② 최근에 한국 사람들이 전통 한복을 많이 입습니다.",
        "③ 생활한복은 일상생활에서 편하게 입을 수 있습니다.",
        "④ 한국의 전통 의상은 색상이 단순하여 인기가 많습니다."
      ],
      correctIndex: 2,
      explanation: "Đoạn văn nêu rõ '생활한복은 디자인이 단순하고 실용적이어서 일상생활에서도 편하게 입을 수 있습니다' → ③ đúng."
    },
    {
      id: 6,
      prompt: "6. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "가: 할머니께서 지금 뭐 하고 계세요?\n나: 안경을 ( ____ ).",
      options: [
        "① 쓰고 계세요",
        "② 입고 계세요",
        "③ 신고 계세요",
        "④ 쓰고 있어요"
      ],
      correctIndex: 0,
      explanation: "Kính mắt (안경) đi với 쓰다, chủ ngữ là bà (할머니) nên dùng kính ngữ -고 계세요 → ① 쓰고 계세요."
    },
    {
      id: 7,
      prompt: "7. 다음 중 문법적으로 맞는 문장을 고르십시오.",
      options: [
        "① 시장에서 맛있는 사과를 샀어요.",
        "② 시장에서 맛있은 사과를 샀어요.",
        "③ 오늘은 추운 게 아니고 덥은 날씨예요.",
        "④ 머리가 길은 사람이 마두 씨예요."
      ],
      correctIndex: 0,
      explanation: "① đúng vì 맛있다 kết thúc bằng 있다 nên gắn -는 thành 맛있는. ② sai (맛있은); ③ sai (phải là 더운); ④ sai (phải là 긴)."
    },
    {
      id: 8,
      prompt: "8. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "결혼식에서 신랑 어머니는 푸른색 한복을, 신부 어머니는 분홍색 ( ____ )을 입습니다.",
      options: [
        "① 한복",
        "② 슬리퍼",
        "③ 장화",
        "④ 선글라스"
      ],
      correctIndex: 0,
      explanation: "Trong lễ cưới, mẹ chú rể mặc Hanbok xanh, mẹ cô dâu mặc Hanbok màu hồng → ① 한복."
    }
  ]
};
