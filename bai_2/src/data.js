const LESSON_DATA = {
  meta: {
    lessonNumber: 2,
    titleKr: "생활용품",
    titleVi: "Đồ dùng sinh hoạt",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai2",
    pdfPath: "./assets/pdf/Dap_an_Bai_2_EPS.pdf"
  },

  // TAB 1: LUYỆN NGHE & PHÂN BIỆT TỪ VỰNG ĐỒ VẬT (12 câu trắc nghiệm 4 đáp án)
  listening: [
    {
      id: 1,
      level: "Nghe phân biệt: Đồ văn phòng",
      audio: "./assets/audio/q01.mp3",
      transcript: "시계",
      translation: "Đồng hồ",
      answer: "시계",
      options: ["베개", "시계", "지갑", "가위"],
      correctIndex: 1,
      explanation: "시계 (đồng hồ) bắt đầu bằng phụ âm ㅅ, khác với 베개 (cái gối)."
    },
    {
      id: 2,
      level: "Nghe phân biệt: Đồ sinh hoạt",
      audio: "./assets/audio/q02.mp3",
      transcript: "베개",
      translation: "Cái gối",
      answer: "베개",
      options: ["베개", "시계", "거울", "이불"],
      correctIndex: 0,
      explanation: "베개 (cái gối) bắt đầu bằng phụ âm ㅂ và hai nguyên âm ㅔ, ㅐ."
    },
    {
      id: 3,
      level: "Nghe phân biệt: Đồ sinh hoạt",
      audio: "./assets/audio/q03.mp3",
      transcript: "열쇠",
      translation: "Chìa khóa",
      answer: "열쇠",
      options: ["연필", "여권", "열쇠", "의자"],
      correctIndex: 2,
      explanation: "열쇠 (chìa khóa) đọc căng âm tiết hai thành [열쐬], khác với 연필 (bút chì)."
    },
    {
      id: 4,
      level: "Nghe phân biệt: Đồ văn phòng",
      audio: "./assets/audio/q04.mp3",
      transcript: "연필",
      translation: "Bút chì",
      answer: "연필",
      options: ["열쇠", "여권", "볼펜", "연필"],
      correctIndex: 3,
      explanation: "연필 (bút chì) có âm bật hơi ㅍ ở âm tiết thứ hai."
    },
    {
      id: 5,
      level: "Nghe phân biệt: Đồ sinh hoạt",
      audio: "./assets/audio/q05.mp3",
      transcript: "여권",
      translation: "Hộ chiếu",
      answer: "여권",
      options: ["열쇠", "여권", "연필", "거울"],
      correctIndex: 1,
      explanation: "여권 (hộ chiếu) đọc căng âm tiết hai thành [여꿘]."
    },
    {
      id: 6,
      level: "Nghe phân biệt: Đồ văn phòng",
      audio: "./assets/audio/q06.mp3",
      transcript: "가위",
      translation: "Cái kéo",
      answer: "가위",
      options: ["거울", "가방", "가위", "가구"],
      correctIndex: 2,
      explanation: "가위 (cái kéo) có nguyên âm đôi 위 ở âm tiết thứ hai."
    },
    {
      id: 7,
      level: "Nghe phân biệt: Đồ sinh hoạt",
      audio: "./assets/audio/q07.mp3",
      transcript: "거울",
      translation: "Cái gương",
      answer: "거울",
      options: ["거울", "가위", "겨울", "가방"],
      correctIndex: 0,
      explanation: "거울 (cái gương) mở đầu bằng nguyên âm 어 [거], khác với 가위."
    },
    {
      id: 8,
      level: "Nghe phân biệt: Đồ sinh hoạt",
      audio: "./assets/audio/q08.mp3",
      transcript: "지갑",
      translation: "Ví tiền",
      answer: "지갑",
      options: ["지폐", "책상", "가방", "지갑"],
      correctIndex: 3,
      explanation: "지갑 (ví tiền) kết thúc bằng 받침 ㅂ, khác với 지폐 (tiền giấy)."
    },
    {
      id: 9,
      level: "Nghe phân biệt: Đồ sinh hoạt",
      audio: "./assets/audio/q09.mp3",
      transcript: "이불",
      translation: "Cái chăn",
      answer: "이불",
      options: ["이름", "이불", "우산", "의자"],
      correctIndex: 1,
      explanation: "이불 (cái chăn) có âm ㅂ và 받침 ㄹ ở cuối."
    },
    {
      id: 10,
      level: "Nghe phân biệt: Đồ sinh hoạt",
      audio: "./assets/audio/q10.mp3",
      transcript: "우산",
      translation: "Cái ô / dù",
      answer: "우산",
      options: ["이불", "여권", "우산", "수건"],
      correctIndex: 2,
      explanation: "우산 (cái ô) mở đầu bằng nguyên âm tròn môi 우."
    },
    {
      id: 11,
      level: "Nghe phân biệt: Đồ dùng EPS",
      audio: "./assets/audio/q11.mp3",
      transcript: "책상",
      translation: "Cái bàn",
      answer: "책상",
      options: ["책상", "계산기", "가방", "의자"],
      correctIndex: 0,
      explanation: "책상 (cái bàn) đọc căng âm tiết hai thành [책쌍]."
    },
    {
      id: 12,
      level: "Nghe phân biệt: Đồ dùng EPS",
      audio: "./assets/audio/q12.mp3",
      transcript: "칫솔",
      translation: "Bàn chải đánh răng",
      answer: "칫솔",
      options: ["치약", "휴지", "수건", "칫솔"],
      correctIndex: 3,
      explanation: "칫솔 (bàn chải đánh răng) đọc căng âm cuối thành [칟쏠]."
    }
  ],

  // TAB 2: FLASHCARD ĐỒ VĂN PHÒNG, ĐỒ SINH HOẠT & TỪ VỰNG EPS (38 thẻ — 1 từ / 1 thẻ)
  vocab: [
    // Nhóm 1: Đồ văn phòng & Chỉ định (14 thẻ - Xanh dương)
    { id: "v01", group: "office", groupColor: "blue", groupLabel: "Đồ văn phòng", meaning: "cái này", korean: "이것", audio: "./assets/audio/v01.mp3" },
    { id: "v02", group: "office", groupColor: "blue", groupLabel: "Đồ văn phòng", meaning: "cái đó", korean: "그것", audio: "./assets/audio/v02.mp3" },
    { id: "v03", group: "office", groupColor: "blue", groupLabel: "Đồ văn phòng", meaning: "cái kia", korean: "저것", audio: "./assets/audio/v03.mp3" },
    { id: "v04", group: "office", groupColor: "blue", groupLabel: "Đồ văn phòng", meaning: "bút chì", korean: "연필", audio: "./assets/audio/v04.mp3" },
    { id: "v05", group: "office", groupColor: "blue", groupLabel: "Đồ văn phòng", meaning: "bút bi", korean: "볼펜", audio: "./assets/audio/v05.mp3" },
    { id: "v06", group: "office", groupColor: "blue", groupLabel: "Đồ văn phòng", meaning: "cái kéo", korean: "가위", audio: "./assets/audio/v06.mp3" },
    { id: "v07", group: "office", groupColor: "blue", groupLabel: "Đồ văn phòng", meaning: "dao rọc giấy / dao", korean: "칼", audio: "./assets/audio/v07.mp3" },
    { id: "v08", group: "office", groupColor: "blue", groupLabel: "Đồ văn phòng", meaning: "đồng hồ", korean: "시계", audio: "./assets/audio/v08.mp3" },
    { id: "v09", group: "office", groupColor: "blue", groupLabel: "Đồ văn phòng", meaning: "lịch", korean: "달력", audio: "./assets/audio/v09.mp3" },
    { id: "v10", group: "office", groupColor: "blue", groupLabel: "Đồ văn phòng", meaning: "máy vi tính", korean: "컴퓨터", audio: "./assets/audio/v10.mp3" },
    { id: "v11", group: "office", groupColor: "blue", groupLabel: "Đồ văn phòng", meaning: "máy tính cầm tay", korean: "계산기", audio: "./assets/audio/v11.mp3" },
    { id: "v12", group: "office", groupColor: "blue", groupLabel: "Đồ văn phòng", meaning: "kính mắt", korean: "안경", audio: "./assets/audio/v12.mp3" },
    { id: "v13", group: "office", groupColor: "blue", groupLabel: "Đồ văn phòng", meaning: "cái cốc / ly", korean: "컵", audio: "./assets/audio/v13.mp3" },
    { id: "v14", group: "office", groupColor: "blue", groupLabel: "Đồ văn phòng", meaning: "điện thoại di động", korean: "휴대폰 / 휴대전화", audio: "./assets/audio/v14.mp3" },

    // Nhóm 2: Đồ sinh hoạt (12 thẻ - Xanh lá)
    { id: "v15", group: "living", groupColor: "green", groupLabel: "Đồ sinh hoạt", meaning: "giấy vệ sinh, khăn giấy", korean: "휴지", audio: "./assets/audio/v15.mp3" },
    { id: "v16", group: "living", groupColor: "green", groupLabel: "Đồ sinh hoạt", meaning: "ảnh gia đình", korean: "가족사진", audio: "./assets/audio/v16.mp3" },
    { id: "v17", group: "living", groupColor: "green", groupLabel: "Đồ sinh hoạt", meaning: "hộ chiếu", korean: "여권", audio: "./assets/audio/v17.mp3" },
    { id: "v18", group: "living", groupColor: "green", groupLabel: "Đồ sinh hoạt", meaning: "ví tiền", korean: "지갑", audio: "./assets/audio/v18.mp3" },
    { id: "v19", group: "living", groupColor: "green", groupLabel: "Đồ sinh hoạt", meaning: "chìa khóa", korean: "열쇠", audio: "./assets/audio/v19.mp3" },
    { id: "v20", group: "living", groupColor: "green", groupLabel: "Đồ sinh hoạt", meaning: "cặp sách, túi xách", korean: "가방", audio: "./assets/audio/v20.mp3" },
    { id: "v21", group: "living", groupColor: "green", groupLabel: "Đồ sinh hoạt", meaning: "cái ô / cây dù", korean: "우산", audio: "./assets/audio/v21.mp3" },
    { id: "v22", group: "living", groupColor: "green", groupLabel: "Đồ sinh hoạt", meaning: "mỹ phẩm", korean: "화장품", audio: "./assets/audio/v22.mp3" },
    { id: "v23", group: "living", groupColor: "green", groupLabel: "Đồ sinh hoạt", meaning: "cái gương", korean: "거울", audio: "./assets/audio/v23.mp3" },
    { id: "v24", group: "living", groupColor: "green", groupLabel: "Đồ sinh hoạt", meaning: "cái lược", korean: "빗", audio: "./assets/audio/v24.mp3" },
    { id: "v25", group: "living", groupColor: "green", groupLabel: "Đồ sinh hoạt", meaning: "cái gối", korean: "베개", audio: "./assets/audio/v25.mp3" },
    { id: "v26", group: "living", groupColor: "green", groupLabel: "Đồ sinh hoạt", meaning: "cái chăn / mền", korean: "이불", audio: "./assets/audio/v26.mp3" },

    // Nhóm 3: Từ vựng EPS bổ sung (12 thẻ - Vàng cam)
    { id: "v27", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "đồ dùng sinh hoạt thiết yếu", korean: "생필품", audio: "./assets/audio/v27.mp3" },
    { id: "v28", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "đồ điện gia dụng", korean: "가전제품", audio: "./assets/audio/v28.mp3" },
    { id: "v29", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "đồ nội thất", korean: "가구", audio: "./assets/audio/v29.mp3" },
    { id: "v30", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "tờ rơi quảng cáo khuyến mãi", korean: "전단지", audio: "./assets/audio/v30.mp3" },
    { id: "v31", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "phiếu giảm giá", korean: "할인 쿠폰", audio: "./assets/audio/v31.mp3" },
    { id: "v32", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "giao dịch trực tiếp", korean: "직거래", audio: "./assets/audio/v32.mp3" },
    { id: "v33", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "tiền giấy", korean: "지폐", audio: "./assets/audio/v33.mp3" },
    { id: "v34", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "cái bàn học / bàn làm việc", korean: "책상", audio: "./assets/audio/v34.mp3" },
    { id: "v35", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "cái ghế", korean: "의자", audio: "./assets/audio/v35.mp3" },
    { id: "v36", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "khăn tắm, khăn mặt", korean: "수건", audio: "./assets/audio/v36.mp3" },
    { id: "v37", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "bàn chải đánh răng", korean: "칫솔", audio: "./assets/audio/v37.mp3" },
    { id: "v38", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "kem đánh răng", korean: "치약", audio: "./assets/audio/v38.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '이에요 / 예요' & RÚT GỌN VĂN NÓI (15 thẻ)
  grammar: [
    { id: "g01", branch: "copula", branchColor: "blue", branchLabel: "이에요 / 예요", promptVi: "컵 (cái cốc)", korean: "컵이에요.", phonetic: "Là cái cốc.", audio: "./assets/audio/g01.mp3" },
    { id: "g02", branch: "copula", branchColor: "blue", branchLabel: "이에요 / 예요", promptVi: "시계 (đồng hồ)", korean: "시계예요.", phonetic: "Là đồng hồ.", audio: "./assets/audio/g02.mp3" },
    { id: "g03", branch: "copula", branchColor: "blue", branchLabel: "이에요 / 예요", promptVi: "가방 (cặp sách)", korean: "가방이에요.", phonetic: "Là cặp sách.", audio: "./assets/audio/g03.mp3" },
    { id: "g04", branch: "copula", branchColor: "blue", branchLabel: "이에요 / 예요", promptVi: "계산기 (máy tính)", korean: "계산기예요.", phonetic: "Là máy tính.", audio: "./assets/audio/g04.mp3" },
    { id: "g05", branch: "copula", branchColor: "blue", branchLabel: "이에요 / 예요", promptVi: "열쇠 (chìa khóa)", korean: "열쇠예요.", phonetic: "Là chìa khóa.", audio: "./assets/audio/g05.mp3" },
    { id: "g06", branch: "copula", branchColor: "blue", branchLabel: "이에요 / 예요", promptVi: "여권 (hộ chiếu)", korean: "여권이에요.", phonetic: "Là hộ chiếu.", audio: "./assets/audio/g06.mp3" },
    { id: "g07", branch: "shorten", branchColor: "green", branchLabel: "Rút gọn văn nói", promptVi: "이것은 무엇이에요? (Rút gọn văn nói)", korean: "이건 뭐예요?", phonetic: "Cái này là cái gì?", audio: "./assets/audio/g07.mp3" },
    { id: "g08", branch: "shorten", branchColor: "green", branchLabel: "Rút gọn văn nói", promptVi: "그것은 안경이에요. (Rút gọn văn nói)", korean: "그건 안경이에요.", phonetic: "Cái đó là kính mắt.", audio: "./assets/audio/g08.mp3" },
    { id: "g09", branch: "shorten", branchColor: "green", branchLabel: "Rút gọn văn nói", promptVi: "저것은 달력이에요. (Rút gọn văn nói)", korean: "저건 달력이에요.", phonetic: "Cái kia là tờ lịch.", audio: "./assets/audio/g09.mp3" },
    { id: "g10", branch: "shorten", branchColor: "green", branchLabel: "Rút gọn văn nói", promptVi: "이것이 휴대폰이에요. (Rút gọn với 이/가)", korean: "이게 휴대폰이에요.", phonetic: "Cái này là điện thoại.", audio: "./assets/audio/g10.mp3" },
    { id: "g11", branch: "shorten", branchColor: "green", branchLabel: "Rút gọn văn nói", promptVi: "저의 가방이에요. (Rút gọn sở hữu)", korean: "제 가방이에요.", phonetic: "Là cặp của tôi.", audio: "./assets/audio/g11.mp3" },
    { id: "g12", branch: "shorten", branchColor: "green", branchLabel: "Rút gọn văn nói", promptVi: "저의 열쇠예요. (Rút gọn sở hữu)", korean: "제 열쇠예요.", phonetic: "Là chìa khóa của tôi.", audio: "./assets/audio/g12.mp3" },
    { id: "g13", branch: "comm", branchColor: "orange", branchLabel: "Giao tiếp & Sở hữu", promptVi: "Đây là ảnh gia đình của anh Madu.", korean: "마두 씨의 가족사진이에요.", phonetic: "의 đọc là [에] — Sở hữu cách.", audio: "./assets/audio/g13.mp3" },
    { id: "g14", branch: "comm", branchColor: "orange", branchLabel: "Giao tiếp & Sở hữu", promptVi: "Bạn là người Việt Nam phải không?", korean: "베트남 사람이에요?", phonetic: "Lên giọng cuối câu để hỏi.", audio: "./assets/audio/g14.mp3" },
    { id: "g15", branch: "comm", branchColor: "orange", branchLabel: "Giao tiếp & Sở hữu", promptVi: "Chào ngày mai gặp lại ạ. (Trang trọng)", korean: "내일 뵙겠습니다.", phonetic: "[내일 뵙께씀니다]", audio: "./assets/audio/g15.mp3" }
  ],

  // TAB 4: BẪY PHỦ ĐỊNH '이 아니에요' vs '가 아니에요' (14 câu)
  particles: [
    { id: 1, sentence: "이것은 가방 ( ? ).", answer: "이 아니에요", explanation: "가방 có 받침 ㅇ → dùng 이 아니에요. (Lưu ý viết đúng: 아니에요, không viết 아니예요)." },
    { id: 2, sentence: "그것은 휴지 ( ? ).", answer: "가 아니에요", explanation: "휴지 không có 받침 → dùng 가 아니에요." },
    { id: 3, sentence: "저것은 베개 ( ? ).", answer: "가 아니에요", explanation: "베개 không có 받침 → dùng 가 아니에요." },
    { id: 4, sentence: "이건 지갑 ( ? ).", answer: "이 아니에요", explanation: "지갑 có 받침 ㅂ → dùng 이 아니에요." },
    { id: 5, sentence: "그건 열쇠 ( ? ).", answer: "가 아니에요", explanation: "열쇠 không có 받침 → dùng 가 아니에요." },
    { id: 6, sentence: "저건 책상 ( ? ).", answer: "이 아니에요", explanation: "책상 có 받침 ㅇ → dùng 이 아니에요." },
    { id: 7, sentence: "저는 의사 ( ? ).", answer: "가 아니에요", explanation: "의사 không có 받침 → dùng 가 아니에요." },
    { id: 8, sentence: "다라 씨는 목수 ( ? ).", answer: "가 아니에요", explanation: "목수 không có 받침 → dùng 가 아니에요." },
    { id: 9, sentence: "저는 인도 사람 ( ? ).", answer: "이 아니에요", explanation: "사람 có 받침 ㅁ → dùng 이 아니에요." },
    { id: 10, sentence: "이건 제 여권 ( ? ).", answer: "이 아니에요", explanation: "여권 có 받침 ㄴ → dùng 이 아니에요." },
    { id: 11, sentence: "그건 화장품 ( ? ).", answer: "이 아니에요", explanation: "화장품 có 받침 ㅁ → dùng 이 아니에요." },
    { id: 12, sentence: "저건 의자 ( ? ).", answer: "가 아니에요", explanation: "의자 không có 받침 → dùng 가 아니에요." },
    { id: 13, sentence: "이건 수건 ( ? ).", answer: "이 아니에요", explanation: "수건 có 받침 ㄴ → dùng 이 아니에요." },
    { id: 14, sentence: "그건 칫솔 ( ? ).", answer: "이 아니에요", explanation: "칫솔 có 받침 ㄹ → dùng 이 아니에요." }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      prompt: "1. 다음 그림을 보고 맞는 문장을 고르십시오.",
      svgType: "umbrella",
      box: "",
      passage: "",
      options: [
        "① 창문입니다.",
        "② 의자입니다.",
        "③ 구두입니다.",
        "④ 우산입니다."
      ],
      correctIndex: 3,
      explanation: "Hình vẽ cái ô / dù → Chọn ④ 우산입니다. (① cửa sổ, ② cái ghế, ③ giày da)."
    },
    {
      id: 2,
      prompt: "2. 다음 그림을 보고 맞는 문장을 고르십시오.",
      svgType: "pencil",
      box: "",
      passage: "",
      options: [
        "① 가위입니다.",
        "② 칼입니다.",
        "③ 연필입니다.",
        "④ 책입니다."
      ],
      correctIndex: 2,
      explanation: "Hình vẽ bút chì → Chọn ③ 연필입니다. (① cái kéo, ② dao, ④ quyển sách)."
    },
    {
      id: 3,
      prompt: "3. 다음 단어와 관계있는 것을 고르십시오.",
      box: "가방",
      passage: "",
      options: [
        "① 나라",
        "② 물건",
        "③ 장소",
        "④ 음식"
      ],
      correctIndex: 1,
      explanation: "가방 (cặp sách) là đồ vật → Chọn ② 물건 (đồ vật). (나라: đất nước, 장소: địa điểm, 음식: đồ ăn)."
    },
    {
      id: 4,
      prompt: "4. 다음 중 문법적으로 맞는 문장을 고르십시오.",
      box: "",
      passage: "",
      options: [
        "① 지갑는 없어요.",
        "② 달력이 아니에요.",
        "③ 동생가 운전기사예요.",
        "④ 열쇠은 책상 위에 있어요."
      ],
      correctIndex: 1,
      explanation: "달력 có 받침 ㄱ nên dùng tiểu từ 이 trước 아니에요 → ② \"달력이 아니에요.\" đúng. (Các câu sai: ① 지갑는 → 지갑은, ③ 동생가 → 동생이, ④ 열쇠은 → 열쇠는)."
    },
    {
      id: 5,
      prompt: "5. 다음 글을 읽고 내용과 같은 것을 고르십시오.",
      box: "",
      passage: "중고 거래 플랫폼을 이용하면 생필품을 싸게 구할 수 있습니다. 가전제품이나 가구와 같은 큰 물건부터 책, 옷, 신발까지 다양한 물건을 살 수 있습니다. 사용하지 않은 새 물건을 파는 경우도 있습니다. 물건을 거래할 때는 주로 직거래를 이용합니다.",
      vocab: [
        { kr: "중고 거래 플랫폼", vi: "nền tảng giao dịch đồ cũ" },
        { kr: "생필품", vi: "đồ dùng sinh hoạt thiết yếu" },
        { kr: "싸게 구하다", vi: "tìm mua được với giá rẻ" },
        { kr: "가전제품", vi: "đồ điện gia dụng" },
        { kr: "가구", vi: "đồ nội thất" },
        { kr: "새 물건", vi: "đồ mới (chưa qua sử dụng)" },
        { kr: "직거래", vi: "giao dịch trực tiếp" }
      ],
      translation: "Nếu sử dụng nền tảng giao dịch đồ cũ, bạn có thể tìm mua đồ dùng sinh hoạt thiết yếu với giá rẻ. Từ những món đồ lớn như đồ điện gia dụng hay đồ nội thất đến sách, quần áo, giày dép đều có thể mua đa dạng. Cũng có trường hợp bán đồ mới chưa qua sử dụng. Khi giao dịch đồ, người ta chủ yếu sử dụng hình thức giao dịch trực tiếp.",
      options: [
        "① 중고 거래 플랫폼으로 새 물건을 구입할 수 있습니다.",
        "② 중고 거래 플랫폼에서 비싼 가격에 물건이 거래됩니다.",
        "③ 물건을 거래할 때 대부분 택배를 이용해서 물건을 받습니다.",
        "④ 중고 거래 플랫폼에서 가구와 같은 물건은 구할 수 없습니다."
      ],
      correctIndex: 0,
      explanation: "Đoạn văn nêu rõ: \"사용하지 않은 새 물건을 파는 경우도 있습니다.\" (Cũng có trường hợp bán đồ mới chưa sử dụng) → Chọn ①."
    },
    {
      id: 6,
      prompt: "6. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "가: 이건 뭐예요?\n나: 제 ( ____ ).",
      passage: "",
      options: [
        "① 시계이에요",
        "② 시계예요",
        "③ 시계가 아니에요",
        "④ 시계은"
      ],
      correctIndex: 1,
      explanation: "시계 không có 받침 nên chia với 예요 → Chọn ② 시계예요."
    },
    {
      id: 7,
      prompt: "7. 다음 중 맞춤법과 문법이 모두 맞는 문장을 고르십시오.",
      box: "",
      passage: "",
      options: [
        "① 그건 제 열쇠가 아니에요.",
        "② 그건 제 열쇠이 아니에요.",
        "③ 그건 제 열쇠가 아니예요.",
        "④ 그건 저의는 열쇠예요."
      ],
      correctIndex: 0,
      explanation: "열쇠 không có 받침 dùng 가, và chính tả đúng là 아니에요 (không viết 아니예요) → Chọn ①."
    },
    {
      id: 8,
      prompt: "8. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "대형 마트에서 ( ____ )을 보고 할인 상품을 샀어요.",
      passage: "",
      options: [
        "① 여권",
        "② 전단지",
        "③ 베개",
        "④ 칫솔"
      ],
      correctIndex: 1,
      explanation: "전단지 nghĩa là tờ rơi quảng cáo khuyến mãi (xem tờ rơi ở siêu thị lớn rồi mua hàng giảm giá) → Chọn ②."
    }
  ]
};
