const LESSON_DATA = {
  meta: {
    lessonNumber: 8,
    titleKr: "가족과 친구",
    titleVi: "Gia đình và Bạn bè",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai8",
    pdfPath: "./assets/pdf/Dap_an_Bai_8_EPS.pdf"
  },

  // TAB 1: LUYỆN NGHE GIA ĐÌNH, KÍNH NGỮ & TÍNH CÁCH (12 câu trắc nghiệm 4 đáp án)
  listening: [
    {
      id: 1,
      level: "Nghe phân biệt: Gia đình",
      audio: "./assets/audio/q01.mp3",
      transcript: "할아버지",
      translation: "ông nội / ông ngoại",
      answer: "할아버지",
      options: ["할아버지", "할머니", "아버지", "어머니"],
      correctIndex: 0,
      explanation: "할아버지 nghĩa là ông nội / ông ngoại, khác với 할머니 (bà)."
    },
    {
      id: 2,
      level: "Nghe phân biệt: Gia đình",
      audio: "./assets/audio/q02.mp3",
      transcript: "형제",
      translation: "anh em trai",
      answer: "형제",
      options: ["자매", "형제", "남매", "부모님"],
      correctIndex: 1,
      explanation: "형제 nghĩa là anh em trai, mở đầu bằng phụ âm ㅎ."
    },
    {
      id: 3,
      level: "Nghe phân biệt: Gia đình",
      audio: "./assets/audio/q03.mp3",
      transcript: "자매",
      translation: "chị em gái",
      answer: "자매",
      options: ["형제", "남매", "자매", "아내"],
      correctIndex: 2,
      explanation: "자매 nghĩa là chị em gái, mở đầu bằng phụ âm ㅈ."
    },
    {
      id: 4,
      level: "Nghe phân biệt: Kính ngữ danh từ",
      audio: "./assets/audio/q04.mp3",
      transcript: "성함",
      translation: "tên / quý danh (kính ngữ)",
      answer: "성함",
      options: ["연세", "이름", "나이", "성함"],
      correctIndex: 3,
      explanation: "성함 là kính ngữ của 이름 (tên / quý danh)."
    },
    {
      id: 5,
      level: "Nghe phân biệt: Kính ngữ danh từ",
      audio: "./assets/audio/q05.mp3",
      transcript: "연세",
      translation: "tuổi / tuổi tác (kính ngữ)",
      answer: "연세",
      options: ["연세", "성함", "가족", "동생"],
      correctIndex: 0,
      explanation: "연세 là kính ngữ của 나이 (tuổi / tuổi tác)."
    },
    {
      id: 6,
      level: "Nghe phân biệt: Động từ kính ngữ",
      audio: "./assets/audio/q06.mp3",
      transcript: "계시다",
      translation: "có / ở (kính ngữ)",
      answer: "계시다",
      options: ["주무시다", "계시다", "드시다", "말씀하시다"],
      correctIndex: 1,
      explanation: "계시다 là kính ngữ của 있다 (có / ở)."
    },
    {
      id: 7,
      level: "Nghe phân biệt: Động từ kính ngữ",
      audio: "./assets/audio/q07.mp3",
      transcript: "주무시다",
      translation: "ngủ (kính ngữ)",
      answer: "주무시다",
      options: ["계시다", "편찮으시다", "주무시다", "잡수시다"],
      correctIndex: 2,
      explanation: "주무시다 là kính ngữ của 자다 (ngủ)."
    },
    {
      id: 8,
      level: "Nghe phân biệt: Động từ kính ngữ",
      audio: "./assets/audio/q08.mp3",
      transcript: "편찮으시다",
      translation: "đau / ốm (kính ngữ)",
      answer: "편찮으시다",
      options: ["말씀하시다", "주무시다", "친절하다", "편찮으시다"],
      correctIndex: 3,
      explanation: "편찮으시다 là kính ngữ của 아프다 (đau / ốm)."
    },
    {
      id: 9,
      level: "Nghe phân biệt: Tính cách",
      audio: "./assets/audio/q09.mp3",
      transcript: "활발하다",
      translation: "hoạt bát, sôi nổi",
      answer: "활발하다",
      options: ["활발하다", "얌전하다", "친절하다", "부지런하다"],
      correctIndex: 0,
      explanation: "활발하다 nghĩa là hoạt bát, sôi nổi, trái nghĩa với 얌전하다 (điềm đạm)."
    },
    {
      id: 10,
      level: "Nghe phân biệt: Tính cách",
      audio: "./assets/audio/q10.mp3",
      transcript: "얌전하다",
      translation: "điềm đạm, ít nói",
      answer: "얌전하다",
      options: ["활발하다", "얌전하다", "똑똑하다", "착하다"],
      correctIndex: 1,
      explanation: "얌전하다 nghĩa là điềm đạm, ít nói, mở đầu bằng 얌."
    },
    {
      id: 11,
      level: "Nghe phân biệt: Tính cách",
      audio: "./assets/audio/q11.mp3",
      transcript: "부지런하다",
      translation: "chăm chỉ, siêng năng",
      answer: "부지런하다",
      options: ["친절하다", "재미있다", "부지런하다", "잘생기다"],
      correctIndex: 2,
      explanation: "부지런하다 nghĩa là chăm chỉ, siêng năng."
    },
    {
      id: 12,
      level: "Nghe phân biệt: Tính cách",
      audio: "./assets/audio/q12.mp3",
      transcript: "친절하다",
      translation: "thân thiện, tử tế",
      answer: "친절하다",
      options: ["부지런하다", "활발하다", "귀엽다", "친절하다"],
      correctIndex: 3,
      explanation: "친절하다 nghĩa là thân thiện, tử tế."
    }
  ],

  // TAB 2: FLASHCARD GIA ĐÌNH, NGOẠI HÌNH & TỪ VỰNG EPS (36 thẻ đơn lẻ)
  vocab: [
    { id: 1, korean: "할아버지", meaning: "ông nội / ông ngoại", group: "family", groupLabel: "Gia đình & Kính ngữ", groupColor: "blue", audio: "./assets/audio/v01.mp3" },
    { id: 2, korean: "할머니", meaning: "bà nội / bà ngoại", group: "family", groupLabel: "Gia đình & Kính ngữ", groupColor: "blue", audio: "./assets/audio/v02.mp3" },
    { id: 3, korean: "부모님", meaning: "cha mẹ", group: "family", groupLabel: "Gia đình & Kính ngữ", groupColor: "blue", audio: "./assets/audio/v03.mp3" },
    { id: 4, korean: "아버지", meaning: "bố / ba", group: "family", groupLabel: "Gia đình & Kính ngữ", groupColor: "blue", audio: "./assets/audio/v04.mp3" },
    { id: 5, korean: "어머니", meaning: "mẹ / má", group: "family", groupLabel: "Gia đình & Kính ngữ", groupColor: "blue", audio: "./assets/audio/v05.mp3" },
    { id: 6, korean: "아내", meaning: "vợ", group: "family", groupLabel: "Gia đình & Kính ngữ", groupColor: "blue", audio: "./assets/audio/v06.mp3" },
    { id: 7, korean: "남편", meaning: "chồng", group: "family", groupLabel: "Gia đình & Kính ngữ", groupColor: "blue", audio: "./assets/audio/v07.mp3" },
    { id: 8, korean: "형", meaning: "anh trai (nam gọi)", group: "family", groupLabel: "Gia đình & Kính ngữ", groupColor: "blue", audio: "./assets/audio/v08.mp3" },
    { id: 9, korean: "오빠", meaning: "anh trai (nữ gọi)", group: "family", groupLabel: "Gia đình & Kính ngữ", groupColor: "blue", audio: "./assets/audio/v09.mp3" },
    { id: 10, korean: "누나", meaning: "chị gái (nam gọi)", group: "family", groupLabel: "Gia đình & Kính ngữ", groupColor: "blue", audio: "./assets/audio/v10.mp3" },
    { id: 11, korean: "언니", meaning: "chị gái (nữ gọi)", group: "family", groupLabel: "Gia đình & Kính ngữ", groupColor: "blue", audio: "./assets/audio/v11.mp3" },
    { id: 12, korean: "계시다", meaning: "có / ở (kính ngữ)", group: "family", groupLabel: "Gia đình & Kính ngữ", groupColor: "blue", audio: "./assets/audio/v12.mp3" },

    { id: 13, korean: "예쁘다", meaning: "xinh đẹp", group: "appearance", groupLabel: "Ngoại hình & Tính cách", groupColor: "green", audio: "./assets/audio/v13.mp3" },
    { id: 14, korean: "잘생기다", meaning: "đẹp trai", group: "appearance", groupLabel: "Ngoại hình & Tính cách", groupColor: "green", audio: "./assets/audio/v14.mp3" },
    { id: 15, korean: "멋있다", meaning: "ngầu, phong độ", group: "appearance", groupLabel: "Ngoại hình & Tính cách", groupColor: "green", audio: "./assets/audio/v15.mp3" },
    { id: 16, korean: "귀엽다", meaning: "dễ thương", group: "appearance", groupLabel: "Ngoại hình & Tính cách", groupColor: "green", audio: "./assets/audio/v16.mp3" },
    { id: 17, korean: "키가 크다", meaning: "cao", group: "appearance", groupLabel: "Ngoại hình & Tính cách", groupColor: "green", audio: "./assets/audio/v17.mp3" },
    { id: 18, korean: "키가 작다", meaning: "thấp", group: "appearance", groupLabel: "Ngoại hình & Tính cách", groupColor: "green", audio: "./assets/audio/v18.mp3" },
    { id: 19, korean: "머리가 길다", meaning: "tóc dài", group: "appearance", groupLabel: "Ngoại hình & Tính cách", groupColor: "green", audio: "./assets/audio/v19.mp3" },
    { id: 20, korean: "머리가 짧다", meaning: "tóc ngắn", group: "appearance", groupLabel: "Ngoại hình & Tính cách", groupColor: "green", audio: "./assets/audio/v20.mp3" },
    { id: 21, korean: "친절하다", meaning: "thân thiện, tử tế", group: "appearance", groupLabel: "Ngoại hình & Tính cách", groupColor: "green", audio: "./assets/audio/v21.mp3" },
    { id: 22, korean: "착하다", meaning: "hiền lành, tốt bụng", group: "appearance", groupLabel: "Ngoại hình & Tính cách", groupColor: "green", audio: "./assets/audio/v22.mp3" },
    { id: 23, korean: "부지런하다", meaning: "chăm chỉ, siêng năng", group: "appearance", groupLabel: "Ngoại hình & Tính cách", groupColor: "green", audio: "./assets/audio/v23.mp3" },
    { id: 24, korean: "똑똑하다", meaning: "thông minh", group: "appearance", groupLabel: "Ngoại hình & Tính cách", groupColor: "green", audio: "./assets/audio/v24.mp3" },

    { id: 25, korean: "높임말", meaning: "kính ngữ", group: "eps", groupLabel: "Từ vựng EPS bổ sung", groupColor: "orange", audio: "./assets/audio/v25.mp3" },
    { id: 26, korean: "반말", meaning: "lối nói trống không / thân mật", group: "eps", groupLabel: "Từ vựng EPS bổ sung", groupColor: "orange", audio: "./assets/audio/v26.mp3" },
    { id: 27, korean: "존중하다", meaning: "tôn trọng", group: "eps", groupLabel: "Từ vựng EPS bổ sung", groupColor: "orange", audio: "./assets/audio/v27.mp3" },
    { id: 28, korean: "이분", meaning: "vị này (kính ngữ)", group: "eps", groupLabel: "Từ vựng EPS bổ sung", groupColor: "orange", audio: "./assets/audio/v28.mp3" },
    { id: 29, korean: "외동아들", meaning: "con trai một", group: "eps", groupLabel: "Từ vựng EPS bổ sung", groupColor: "orange", audio: "./assets/audio/v29.mp3" },
    { id: 30, korean: "외동딸", meaning: "con gái một", group: "eps", groupLabel: "Từ vựng EPS bổ sung", groupColor: "orange", audio: "./assets/audio/v30.mp3" },
    { id: 31, korean: "쌍둥이", meaning: "anh/chị/em sinh đôi", group: "eps", groupLabel: "Từ vựng EPS bổ sung", groupColor: "orange", audio: "./assets/audio/v31.mp3" },
    { id: 32, korean: "날씬하다", meaning: "thon thả, mảnh mai", group: "eps", groupLabel: "Từ vựng EPS bổ sung", groupColor: "orange", audio: "./assets/audio/v32.mp3" },
    { id: 33, korean: "뚱뚱하다", meaning: "mập, béo", group: "eps", groupLabel: "Từ vựng EPS bổ sung", groupColor: "orange", audio: "./assets/audio/v33.mp3" },
    { id: 34, korean: "성실하다", meaning: "chăm chỉ, cần cù", group: "eps", groupLabel: "Từ vựng EPS bổ sung", groupColor: "orange", audio: "./assets/audio/v34.mp3" },
    { id: 35, korean: "명", meaning: "người (đơn vị đếm thông thường)", group: "eps", groupLabel: "Từ vựng EPS bổ sung", groupColor: "orange", audio: "./assets/audio/v35.mp3" },
    { id: 36, korean: "분", meaning: "vị (đơn vị đếm kính ngữ)", group: "eps", groupLabel: "Từ vựng EPS bổ sung", groupColor: "orange", audio: "./assets/audio/v36.mp3" }
  ],

  // TAB 3: FLASHCARD CHIA KÍNH NGỮ '-(으)시-' & TỪ KÍNH NGỮ ĐẶC BIỆT (15 thẻ)
  // Mặt trước chỉ hiện từ nguyên thể + nghĩa tiếng Việt để học viên tự suy nghĩ
  grammar: [
    {
      id: 1,
      branch: "eusida",
      branchLabel: "-으세요 / -으십니다",
      branchColor: "blue",
      promptVi: "읽다 (đọc)",
      korean: "읽으세요 / 읽으십니다",
      note: "Có 받침 ㄱ nên gắn -으세요 / -으십니다",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: 2,
      branch: "eusida",
      branchLabel: "-으세요 / -으십니다",
      branchColor: "blue",
      promptVi: "앉다 (ngồi)",
      korean: "앉으세요 / 앉으십니다",
      note: "Có 받침 ㅈ nên gắn -으세요 / -으십니다",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: 3,
      branch: "eusida",
      branchLabel: "-으세요 / -으십니다",
      branchColor: "blue",
      promptVi: "찾다 (tìm)",
      korean: "찾으세요 / 찾으십니다",
      note: "Có 받침 ㅈ nên gắn -으세요 / -으십니다",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: 4,
      branch: "eusida",
      branchLabel: "-으세요 / -으십니다",
      branchColor: "blue",
      promptVi: "입다 (mặc)",
      korean: "입으세요 / 입으십니다",
      note: "Có 받침 ㅂ nên gắn -으세요 / -으십니다",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: 5,
      branch: "sida",
      branchLabel: "-세요 / -십니다 (và bỏ ㄹ)",
      branchColor: "green",
      promptVi: "보다 (xem)",
      korean: "보세요 / 보십니다",
      note: "Không có 받침 nên gắn -세요 / -십니다",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: 6,
      branch: "sida",
      branchLabel: "-세요 / -십니다 (và bỏ ㄹ)",
      branchColor: "green",
      promptVi: "가다 (đi)",
      korean: "가세요 / 가십니다",
      note: "Không có 받침 nên gắn -세요 / -십니다",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: 7,
      branch: "sida",
      branchLabel: "-세요 / -십니다 (và bỏ ㄹ)",
      branchColor: "green",
      promptVi: "오다 (đến)",
      korean: "오세요 / 오십니다",
      note: "Không có 받침 nên gắn -세요 / -십니다",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: 8,
      branch: "sida",
      branchLabel: "-세요 / -십니다 (và bỏ ㄹ)",
      branchColor: "green",
      promptVi: "일하다 (làm việc)",
      korean: "일하세요 / 일하십니다",
      note: "Không có 받침 nên gắn -세요 / -십니다",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: 9,
      branch: "sida",
      branchLabel: "-세요 / -십니다 (và bỏ ㄹ)",
      branchColor: "green",
      promptVi: "만들다 (làm / nấu)",
      korean: "만드세요 / 만드십니다",
      note: "Gốc kết thúc bằng ㄹ: lược bỏ ㄹ rồi gắn -세요 / -십니다",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: 10,
      branch: "sida",
      branchLabel: "-세요 / -십니다 (và bỏ ㄹ)",
      branchColor: "green",
      promptVi: "살다 (sống)",
      korean: "사세요 / 사십니다",
      note: "Gốc kết thúc bằng ㄹ: lược bỏ ㄹ rồi gắn -세요 / -십니다",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: 11,
      branch: "special",
      branchLabel: "Từ kính ngữ đặc biệt",
      branchColor: "orange",
      promptVi: "있다 (có / ở)",
      korean: "계세요 / 계십니다",
      note: "Đổi sang từ kính ngữ 계시다",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: 12,
      branch: "special",
      branchLabel: "Từ kính ngữ đặc biệt",
      branchColor: "orange",
      promptVi: "먹다 (ăn)",
      korean: "드세요 / 드십니다",
      note: "Đổi sang từ kính ngữ 드시다 / 잡수시다",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: 13,
      branch: "special",
      branchLabel: "Từ kính ngữ đặc biệt",
      branchColor: "orange",
      promptVi: "자다 (ngủ)",
      korean: "주무세요 / 주무십니다",
      note: "Đổi sang từ kính ngữ 주무시다",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: 14,
      branch: "special",
      branchLabel: "Từ kính ngữ đặc biệt",
      branchColor: "orange",
      promptVi: "말하다 (nói)",
      korean: "말씀하세요 / 말씀하십니다",
      note: "Đổi sang từ kính ngữ 말씀하시다",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: 15,
      branch: "special",
      branchLabel: "Từ kính ngữ đặc biệt",
      branchColor: "orange",
      promptVi: "아프다 (đau / ốm)",
      korean: "편찮으세요 / 편찮으십니다",
      note: "Đổi sang từ kính ngữ 편찮으시다",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: BẪY NGỮ PHÁP '-으시-' vs '-시-' (VÀ LƯỢC BỎ 'ㄹ') (14 câu)
  particles: [
    {
      id: 1,
      sentence: "할아버지께서 신문을 ( ? ). [읽다]",
      hintVi: "Ông đang đọc báo.",
      options: ["-으세요 / -으십니다", "-세요 / -십니다"],
      answer: "-으세요 / -으십니다",
      explanation: "읽다 có 받침 ㄱ → 읽으세요 / 읽으십니다."
    },
    {
      id: 2,
      sentence: "할머니께서 텔레비전을 ( ? ). [보다]",
      hintVi: "Bà đang xem tivi.",
      options: ["-으세요 / -으십니다", "-세요 / -십니다"],
      answer: "-세요 / -십니다",
      explanation: "보다 không có 받침 → 보세요 / 보십니다."
    },
    {
      id: 3,
      sentence: "어머니께서 음식을 ( ? ). [만들다]",
      hintVi: "Mẹ đang nấu thức ăn.",
      options: ["-으세요 / -으십니다", "-세요 / -십니다"],
      answer: "-세요 / -십니다",
      explanation: "만들다 có 받침 ㄹ: lược bỏ ㄹ rồi gắn -세요 / -십니다 → 만드세요."
    },
    {
      id: 4,
      sentence: "아버지께서 회사에 ( ? ). [가다]",
      hintVi: "Bố đi làm ở công ty.",
      options: ["-으세요 / -으십니다", "-세요 / -십니다"],
      answer: "-세요 / -십니다",
      explanation: "가다 không có 받침 → 가세요 / 가십니다."
    },
    {
      id: 5,
      sentence: "부모님께서는 베트남에 ( ? ). [살다]",
      hintVi: "Bố mẹ sống ở Việt Nam.",
      options: ["-으세요 / -으십니다", "-세요 / -십니다"],
      answer: "-세요 / -십니다",
      explanation: "살다 có 받침 ㄹ: lược bỏ ㄹ rồi gắn -세요 / -십니다 → 사세요."
    },
    {
      id: 6,
      sentence: "반장님께서 의자에 ( ? ). [앉다]",
      hintVi: "Tổ trưởng ngồi trên ghế.",
      options: ["-으세요 / -으십니다", "-세요 / -십니다"],
      answer: "-으세요 / -으십니다",
      explanation: "앉다 có 받침 → 앉으세요 / 앉으십니다."
    },
    {
      id: 7,
      sentence: "선생님께서 책을 ( ? ). [쓰다]",
      hintVi: "Thầy/Cô viết sách.",
      options: ["-으세요 / -으십니다", "-세요 / -십니다"],
      answer: "-세요 / -십니다",
      explanation: "쓰다 không có 받침 → 쓰세요 / 쓰십니다."
    },
    {
      id: 8,
      sentence: "어머니께서 요리를 잘 ( ? ). [하다]",
      hintVi: "Mẹ nấu ăn rất ngon.",
      options: ["-으세요 / -으십니다", "-세요 / -십니다"],
      answer: "-세요 / -십니다",
      explanation: "하다 không có 받침 → 하세요 / 하십니다."
    },
    {
      id: 9,
      sentence: "할아버지께서 창문을 ( ? ). [닫다]",
      hintVi: "Ông đóng cửa sổ.",
      options: ["-으세요 / -으십니다", "-세요 / -십니다"],
      answer: "-으세요 / -으십니다",
      explanation: "닫다 có 받침 ㄷ → 닫으세요 / 닫으십니다."
    },
    {
      id: 10,
      sentence: "아버지께서 키가 ( ? ). [크다]",
      hintVi: "Bố có dáng người cao.",
      options: ["-으세요 / -으십니다", "-세요 / -십니다"],
      answer: "-세요 / -십니다",
      explanation: "크다 không có 받침 → 크세요 / 크십니다."
    },
    {
      id: 11,
      sentence: "어머니께서 가방을 ( ? ). [찾다]",
      hintVi: "Mẹ đang tìm túi xách.",
      options: ["-으세요 / -으십니다", "-세요 / -십니다"],
      answer: "-으세요 / -으십니다",
      explanation: "찾다 có 받침 ㅈ → 찾으세요 / 찾으십니다."
    },
    {
      id: 12,
      sentence: "할머니께서 문을 ( ? ). [열다]",
      hintVi: "Bà mở cửa.",
      options: ["-으세요 / -으십니다", "-세요 / -십니다"],
      answer: "-세요 / -십니다",
      explanation: "열다 có 받침 ㄹ: lược bỏ ㄹ rồi gắn -세요 / -십니다 → 여세요."
    },
    {
      id: 13,
      sentence: "사장님께서 옷을 ( ? ). [입다]",
      hintVi: "Giám đốc mặc quần áo.",
      options: ["-으세요 / -으십니다", "-세요 / -십니다"],
      answer: "-으세요 / -으십니다",
      explanation: "입다 có 받침 ㅂ → 입으세요 / 입으십니다."
    },
    {
      id: 14,
      sentence: "아버지께서 멋 ( ? ). [있다]",
      hintVi: "Bố rất phong độ.",
      options: ["-으세요 / -으십니다", "-세요 / -십니다"],
      answer: "-으세요 / -으십니다",
      explanation: "멋있다 có 받침 ㅆ → 멋있으세요 / 멋있으십니다."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      prompt: "1. 다음 문장과 관계있는 그림을 고르십시오.",
      svgType: "family_q1",
      box: "할머니입니다.",
      options: [
        "① Tranh ông cụ",
        "② Tranh em bé trai",
        "③ Tranh bà cụ",
        "④ Tranh thanh niên"
      ],
      correctIndex: 2,
      explanation: "할머니입니다 nghĩa là 'Là bà nội / bà ngoại', tương ứng với tranh ③ (Bà cụ)."
    },
    {
      id: 2,
      prompt: "2. 다음 단어와 비슷한 말은 무엇입니까?",
      box: "연세",
      options: [
        "① 이름",
        "② 나이",
        "③ 고향",
        "④ 국적"
      ],
      correctIndex: 1,
      explanation: "연세 là kính ngữ của 나이 (tuổi / tuổi tác). 이름: tên, 고향: quê hương, 국적: quốc tịch."
    },
    {
      id: 3,
      prompt: "3. 다음 단어와 반대말은 무엇입니까?",
      box: "활발하다",
      options: [
        "① 친절하다",
        "② 똑똑하다",
        "③ 얌전하다",
        "④ 부지런하다"
      ],
      correctIndex: 2,
      explanation: "활발하다 (hoạt bát, sôi nổi) trái nghĩa với 얌전하다 (điềm đạm, ít nói)."
    },
    {
      id: 4,
      prompt: "4. 다음 중 문법적으로 맞는 문장을 고르십시오.",
      options: [
        "① 어머니께서 청소를 하십니다.",
        "② 아버지께서 창문을 닦십니다.",
        "③ 할머니께서 음식을 만들십니다.",
        "④ 할아버지께서는 키가 크으십니다."
      ],
      correctIndex: 0,
      explanation: "하다 không có 받침 → 하십니다 (① đúng). ② 닦다 có 받침 → 닦으십니다; ③ 만들다 bỏ ㄹ → 만드십니다; ④ 크다 không có 받침 → 크십니다."
    },
    {
      id: 5,
      prompt: "5. 다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "한국에서는 자신보다 나이가 많은 사람에게 높임말을 사용합니다. 그리고 나이가 어려도 처음 만났거나 잘 모르는 사람에게는 높임말을 사용합니다. 하지만 자신보다 나이가 어리거나 친한 사람에게는 반말을 사용할 수 있습니다. 가족이나 친한 친구 사이에는 나이가 많아도 반말을 사용하기도 합니다.",
      vocab: [
        { kr: "자신보다", vi: "hơn bản thân mình" },
        { kr: "높임말", vi: "kính ngữ" },
        { kr: "처음 만나다", vi: "gặp lần đầu" },
        { kr: "친하다", vi: "thân thiết" },
        { kr: "반말", vi: "lối nói thân mật / trống không" },
        { kr: "사용하다", vi: "sử dụng" }
      ],
      translation: "Ở Hàn Quốc, người ta sử dụng kính ngữ với người lớn tuổi hơn mình. Và dù ít tuổi hơn nhưng với người mới gặp lần đầu hoặc chưa quen biết rõ thì vẫn sử dụng kính ngữ. Tuy nhiên, với người ít tuổi hơn hoặc người thân thiết thì có thể dùng lối nói thân mật (반말). Giữa gia đình hoặc bạn bè thân thiết, đôi khi dù nhiều tuổi hơn cũng có thể dùng 반말.",
      options: [
        "① 한국에서는 친한 사람에게 높임말을 사용해서 말합니다.",
        "② 한국 사람은 상대의 나이에 따라 사용하는 말이 다릅니다.",
        "③ 나이가 어린 사람에게는 친하지 않아도 반말을 사용합니다.",
        "④ 가족처럼 가까운 관계여도 나이가 많으면 높임말을 사용해야 합니다."
      ],
      correctIndex: 1,
      explanation: "Người Hàn Quốc phân biệt cách dùng 높임말 và 반말 tùy theo tuổi tác và mức độ thân thiết của đối phương (② đúng). Các câu ①, ③, ④ đều sai với nội dung đoạn văn."
    },
    {
      id: 6,
      prompt: "6. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "가: 할아버지께서 어디에 ( ____ )?\n나: 방에 계세요.",
      options: [
        "① 계세요",
        "② 주무세요",
        "③ 드세요",
        "④ 있으세요"
      ],
      correctIndex: 0,
      explanation: "Động từ kính ngữ của 있다 (có / ở) là 계시다 → chia đuôi kính ngữ là 계세요 (không dùng 있으세요)."
    },
    {
      id: 7,
      prompt: "7. 다음 중 문법적으로 맞는 문장을 고르십시오.",
      options: [
        "① 제 동생은 키가 크고 친절해요.",
        "② 제 동생은 키가 크으고 친절해요.",
        "③ 아버지께서 아침을 먹으십니다.",
        "④ 할머니께서 방에서 자십니다."
      ],
      correctIndex: 0,
      explanation: "Liên từ -고 gắn trực tiếp vào gốc 크다 → 크고 (① đúng, không thêm 으). ③ 먹다 phải dùng kính ngữ 드십니다; ④ 자다 phải dùng kính ngữ 주무십니다."
    },
    {
      id: 8,
      prompt: "8. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "저는 형제나 자매가 없는 ( ____ )입니다.",
      options: [
        "① 외동아들",
        "② 쌍둥이",
        "③ 부모님",
        "④ 남매"
      ],
      correctIndex: 0,
      explanation: "Không có anh em trai (형제) hay chị em gái (자매) nghĩa là con trai một (외동아들). 쌍둥이: sinh đôi, 부모님: cha mẹ, 남매: anh chị em."
    }
  ]
};
