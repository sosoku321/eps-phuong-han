const LESSON_DATA = {
  meta: {
    lessonNumber: 10,
    titleKr: "물건 구입",
    titleVi: "Mua sắm đồ vật",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai10",
    pdfPath: "./assets/pdf/Dap_an_Bai_10_EPS.pdf"
  },

  // TAB 1: LUYỆN NGHE TRẠNG THÁI & MUA SẮM (12 câu trắc nghiệm 4 đáp án)
  listening: [
    {
      id: 1,
      level: "Nghe phân biệt: Tính từ",
      audio: "./assets/audio/q01.mp3",
      transcript: "싱싱하다",
      translation: "tươi ngon",
      answer: "싱싱하다",
      options: ["싱싱하다", "상하다", "시원하다", "심심하다"],
      correctIndex: 0,
      explanation: "싱싱하다 nghĩa là tươi ngon (trái cây, rau củ), trái nghĩa với 상하다 (bị hỏng)."
    },
    {
      id: 2,
      level: "Nghe phân biệt: Tính từ",
      audio: "./assets/audio/q02.mp3",
      transcript: "상하다",
      translation: "bị hỏng, ôi thiu",
      answer: "상하다",
      options: ["싱싱하다", "상하다", "사랑하다", "사다"],
      correctIndex: 1,
      explanation: "상하다 nghĩa là bị hỏng, ôi thiu, mở đầu bằng 상."
    },
    {
      id: 3,
      level: "Nghe phân biệt: Tính từ",
      audio: "./assets/audio/q03.mp3",
      transcript: "가볍다",
      translation: "nhẹ",
      answer: "가볍다",
      options: ["무겁다", "귀엽다", "가볍다", "바쁘다"],
      correctIndex: 2,
      explanation: "가볍다 nghĩa là nhẹ, trái nghĩa với 무겁다 (nặng)."
    },
    {
      id: 4,
      level: "Nghe phân biệt: Tính từ",
      audio: "./assets/audio/q04.mp3",
      transcript: "무겁다",
      translation: "nặng",
      answer: "무겁다",
      options: ["가볍다", "어렵다", "맵다", "무겁다"],
      correctIndex: 3,
      explanation: "무겁다 nghĩa là nặng, mở đầu bằng 무."
    },
    {
      id: 5,
      level: "Nghe phân biệt: Mua sắm",
      audio: "./assets/audio/q05.mp3",
      transcript: "교환하다",
      translation: "đổi hàng",
      answer: "교환하다",
      options: ["교환하다", "환불하다", "계산하다", "포장하다"],
      correctIndex: 0,
      explanation: "교환하다 nghĩa là đổi hàng (tương đương 바꾸다), mở đầu bằng 교."
    },
    {
      id: 6,
      level: "Nghe phân biệt: Mua sắm",
      audio: "./assets/audio/q06.mp3",
      transcript: "환불하다",
      translation: "hoàn tiền, trả lại hàng",
      answer: "환불하다",
      options: ["교환하다", "환불하다", "계산하다", "할인하다"],
      correctIndex: 1,
      explanation: "환불하다 nghĩa là hoàn tiền, trả lại hàng, mở đầu bằng 환."
    },
    {
      id: 7,
      level: "Nghe phân biệt: Mua sắm",
      audio: "./assets/audio/q07.mp3",
      transcript: "포장하다",
      translation: "đóng gói, gói quà",
      answer: "포장하다",
      options: ["계산하다", "주문하다", "포장하다", "교환하다"],
      correctIndex: 2,
      explanation: "포장하다 nghĩa là đóng gói, gói quà, mở đầu bằng 포."
    },
    {
      id: 8,
      level: "Nghe phân biệt: Mua sắm",
      audio: "./assets/audio/q08.mp3",
      transcript: "계산하다",
      translation: "tính tiền, thanh toán",
      answer: "계산하다",
      options: ["포장하다", "교환하다", "환불하다", "계산하다"],
      correctIndex: 3,
      explanation: "계산하다 nghĩa là tính tiền, thanh toán."
    },
    {
      id: 9,
      level: "Nghe phân biệt: Mua sắm",
      audio: "./assets/audio/q09.mp3",
      transcript: "값을 깎다",
      translation: "mặc cả, giảm giá",
      answer: "값을 깎다",
      options: ["값을 깎다", "값을 주다", "가방에 넣다", "문을 닫다"],
      correctIndex: 0,
      explanation: "값을 깎다 nghĩa là mặc cả, giảm giá."
    },
    {
      id: 10,
      level: "Nghe phân biệt: Tiền tệ",
      audio: "./assets/audio/q10.mp3",
      transcript: "사만 오천 원",
      translation: "45.000 won",
      answer: "45,000원",
      options: ["54,000원", "45,000원", "40,000원", "50,000원"],
      correctIndex: 1,
      explanation: "사만 오천 원 là 45.000 won (사만 = 40.000, 오천 = 5.000)."
    },
    {
      id: 11,
      level: "Nghe phân biệt: Tiền tệ",
      audio: "./assets/audio/q11.mp3",
      transcript: "이만 삼천 원",
      translation: "23.000 won",
      answer: "23,000원",
      options: ["32,000원", "2,300원", "23,000원", "20,000원"],
      correctIndex: 2,
      explanation: "이만 삼천 원 là 23.000 won (이만 = 20.000, 삼천 = 3.000)."
    },
    {
      id: 12,
      level: "Nghe phân biệt: Tiền tệ",
      audio: "./assets/audio/q12.mp3",
      transcript: "신용카드",
      translation: "thẻ tín dụng",
      answer: "신용카드",
      options: ["현금", "상품권", "영수증", "신용카드"],
      correctIndex: 3,
      explanation: "신용카드 nghĩa là thẻ tín dụng, khác với 현금 (tiền mặt) và 상품권 (phiếu quà tặng)."
    }
  ],

  // TAB 2: 36 THẺ FLASHCARD TỪ VỰNG ĐƠN LẺ (1 thẻ = 1 từ, không phiên âm)
  vocab: [
    // Nhóm 1: Trạng thái & Kích thước (12 từ) — Màu Xanh dương
    { id: "v01", korean: "크다", meaning: "to, lớn", group: "blue", groupLabel: "Trạng thái & Kích thước", audio: "./assets/audio/v01.mp3" },
    { id: "v02", korean: "작다", meaning: "nhỏ, bé", group: "blue", groupLabel: "Trạng thái & Kích thước", audio: "./assets/audio/v02.mp3" },
    { id: "v03", korean: "많다", meaning: "nhiều", group: "blue", groupLabel: "Trạng thái & Kích thước", audio: "./assets/audio/v03.mp3" },
    { id: "v04", korean: "적다", meaning: "ít", group: "blue", groupLabel: "Trạng thái & Kích thước", audio: "./assets/audio/v04.mp3" },
    { id: "v05", korean: "가볍다", meaning: "nhẹ", group: "blue", groupLabel: "Trạng thái & Kích thước", audio: "./assets/audio/v05.mp3" },
    { id: "v06", korean: "무겁다", meaning: "nặng", group: "blue", groupLabel: "Trạng thái & Kích thước", audio: "./assets/audio/v06.mp3" },
    { id: "v07", korean: "싱싱하다", meaning: "tươi ngon", group: "blue", groupLabel: "Trạng thái & Kích thước", audio: "./assets/audio/v07.mp3" },
    { id: "v08", korean: "상하다", meaning: "bị hỏng, ôi thiu", group: "blue", groupLabel: "Trạng thái & Kích thước", audio: "./assets/audio/v08.mp3" },
    { id: "v09", korean: "싸다", meaning: "rẻ", group: "blue", groupLabel: "Trạng thái & Kích thước", audio: "./assets/audio/v09.mp3" },
    { id: "v10", korean: "비싸다", meaning: "đắt, mắc", group: "blue", groupLabel: "Trạng thái & Kích thước", audio: "./assets/audio/v10.mp3" },
    { id: "v11", korean: "길다", meaning: "dài", group: "blue", groupLabel: "Trạng thái & Kích thước", audio: "./assets/audio/v11.mp3" },
    { id: "v12", korean: "짧다", meaning: "ngắn", group: "blue", groupLabel: "Trạng thái & Kích thước", audio: "./assets/audio/v12.mp3" },

    // Nhóm 2: Tiền tệ & Mua sắm (12 từ) — Màu Xanh lá
    { id: "v13", korean: "지폐", meaning: "tiền giấy", group: "green", groupLabel: "Tiền tệ & Mua sắm", audio: "./assets/audio/v13.mp3" },
    { id: "v14", korean: "동전", meaning: "tiền xu", group: "green", groupLabel: "Tiền tệ & Mua sắm", audio: "./assets/audio/v14.mp3" },
    { id: "v15", korean: "현금", meaning: "tiền mặt", group: "green", groupLabel: "Tiền tệ & Mua sắm", audio: "./assets/audio/v15.mp3" },
    { id: "v16", korean: "신용카드", meaning: "thẻ tín dụng", group: "green", groupLabel: "Tiền tệ & Mua sắm", audio: "./assets/audio/v16.mp3" },
    { id: "v17", korean: "상품권", meaning: "phiếu quà tặng", group: "green", groupLabel: "Tiền tệ & Mua sắm", audio: "./assets/audio/v17.mp3" },
    { id: "v18", korean: "가격", meaning: "giá cả", group: "green", groupLabel: "Tiền tệ & Mua sắm", audio: "./assets/audio/v18.mp3" },
    { id: "v19", korean: "값을 깎다", meaning: "mặc cả, giảm giá", group: "green", groupLabel: "Tiền tệ & Mua sắm", audio: "./assets/audio/v19.mp3" },
    { id: "v20", korean: "계산하다", meaning: "tính tiền", group: "green", groupLabel: "Tiền tệ & Mua sắm", audio: "./assets/audio/v20.mp3" },
    { id: "v21", korean: "넣다", meaning: "bỏ vào", group: "green", groupLabel: "Tiền tệ & Mua sắm", audio: "./assets/audio/v21.mp3" },
    { id: "v22", korean: "포장하다", meaning: "đóng gói", group: "green", groupLabel: "Tiền tệ & Mua sắm", audio: "./assets/audio/v22.mp3" },
    { id: "v23", korean: "교환하다", meaning: "đổi hàng", group: "green", groupLabel: "Tiền tệ & Mua sắm", audio: "./assets/audio/v23.mp3" },
    { id: "v24", korean: "환불하다", meaning: "hoàn tiền, trả hàng", group: "green", groupLabel: "Tiền tệ & Mua sắm", audio: "./assets/audio/v24.mp3" },

    // Nhóm 3: Từ vựng EPS bổ sung (12 từ) — Màu Vàng cam
    { id: "v25", korean: "무인 판매점", meaning: "cửa hàng không người bán", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v25.mp3" },
    { id: "v26", korean: "무인결제기", meaning: "máy thanh toán tự động", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v26.mp3" },
    { id: "v27", korean: "할인 행사", meaning: "chương trình giảm giá, khuyến mãi", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v27.mp3" },
    { id: "v28", korean: "생필품", meaning: "nhu yếu phẩm hàng ngày", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v28.mp3" },
    { id: "v29", korean: "컵라면", meaning: "mì ly, mì cốc", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v29.mp3" },
    { id: "v30", korean: "포도", meaning: "quả nho", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v30.mp3" },
    { id: "v31", korean: "상자", meaning: "thùng, hộp", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v31.mp3" },
    { id: "v32", korean: "한 벌", meaning: "một bộ (đơn vị đếm quần áo)", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v32.mp3" },
    { id: "v33", korean: "티셔츠", meaning: "áo phông, áo thun", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v33.mp3" },
    { id: "v34", korean: "운동화", meaning: "giày thể thao", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v34.mp3" },
    { id: "v35", korean: "모바일 결제", meaning: "thanh toán di động", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v35.mp3" },
    { id: "v36", korean: "사전 결제", meaning: "thanh toán trước", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v36.mp3" }
  ],

  // TAB 3: 15 THẺ FLASHCARD PHẢN XẠ '-네요' & '-아/어/해 주세요'
  grammar: [
    { id: "g01", branch: "neyo", branchColor: "blue", branchLabel: "Cảm thán -네요", promptVi: "Quả dưa hấu to thật đấy! (크다)", korean: "수박이 정말 크네요.", note: "Gắn -네요 trực tiếp sau gốc tính từ", audio: "./assets/audio/g01.mp3" },
    { id: "g02", branch: "neyo", branchColor: "blue", branchLabel: "Cảm thán -네요", promptVi: "Trái cây tươi ngon quá nhỉ! (싱싱하다)", korean: "과일이 싱싱하네요.", note: "Gắn -네요 trực tiếp sau gốc tính từ", audio: "./assets/audio/g02.mp3" },
    { id: "g03", branch: "neyo", branchColor: "blue", branchLabel: "Cảm thán -네요", promptVi: "Chiếc quần hơi dài nhỉ! (길다)", korean: "바지가 좀 기네요.", note: "Gốc kết thúc bằng ㄹ: lược bỏ ㄹ rồi gắn -네요", audio: "./assets/audio/g03.mp3" },
    { id: "g04", branch: "neyo", branchColor: "blue", branchLabel: "Cảm thán -네요", promptVi: "Nấu món ăn Hàn Quốc giỏi quá! (만들다)", korean: "한국 음식을 잘 만드네요.", note: "Gốc kết thúc bằng ㄹ: lược bỏ ㄹ rồi gắn -네요", audio: "./assets/audio/g04.mp3" },
    { id: "g05", branch: "neyo", branchColor: "blue", branchLabel: "Cảm thán -네요", promptVi: "Hôm nay gió thổi nhiều quá! (불다)", korean: "오늘 바람이 많이 부네요.", note: "Gốc kết thúc bằng ㄹ: lược bỏ ㄹ rồi gắn -네요", audio: "./assets/audio/g05.mp3" },
    { id: "g06", branch: "neyo", branchColor: "blue", branchLabel: "Cảm thán -네요", promptVi: "Quả dưa hấu này đắt quá nhỉ! (비싸다)", korean: "이 수박은 비싸네요.", note: "Gắn -네요 sau gốc tính từ", audio: "./assets/audio/g06.mp3" },
    { id: "g07", branch: "juseyo", branchColor: "green", branchLabel: "Nhờ vả -아/어/해 주세요", promptVi: "Làm ơn giảm giá một chút giúp tôi. (깎다)", korean: "좀 깎아 주세요.", note: "깎다 có nguyên âm ㅏ -> + 아 주세요", audio: "./assets/audio/g07.mp3" },
    { id: "g08", branch: "juseyo", branchColor: "green", branchLabel: "Nhờ vả -아/어/해 주세요", promptVi: "Hãy đóng cửa sổ giúp tôi. (닫다)", korean: "창문을 닫아 주세요.", note: "닫다 có nguyên âm ㅏ -> + 아 주세요", audio: "./assets/audio/g08.mp3" },
    { id: "g09", branch: "juseyo", branchColor: "green", branchLabel: "Nhờ vả -아/어/해 주세요", promptVi: "Hãy bỏ vào túi giấy giúp tôi. (넣다)", korean: "종이 가방에 넣어 주세요.", note: "넣다 có nguyên âm ㅓ -> + 어 주세요", audio: "./assets/audio/g09.mp3" },
    { id: "g10", branch: "juseyo", branchColor: "green", branchLabel: "Nhờ vả -아/어/해 주세요", promptVi: "Hãy rửa dâu tây giúp tôi một chút. (씻다)", korean: "딸기를 좀 씻어 주세요.", note: "씻다 có nguyên âm ㅣ -> + 어 주세요", audio: "./assets/audio/g10.mp3" },
    { id: "g11", branch: "juseyo", branchColor: "green", branchLabel: "Nhờ vả -아/어/해 주세요", promptVi: "Chiếc hộp nặng. Hãy cầm giúp tôi một chút. (들다)", korean: "상자가 무거워요. 좀 들어 주세요.", note: "들다 có nguyên âm ㅡ -> + 어 주세요", audio: "./assets/audio/g11.mp3" },
    { id: "g12", branch: "juseyo", branchColor: "green", branchLabel: "Nhờ vả -아/어/해 주세요", promptVi: "Quần nhỏ. Hãy đổi giúp tôi. (바꾸다)", korean: "바지가 작아요. 바꿔 주세요.", note: "바꾸다: ㅜ + ㅓ gộp thành 바꿔 주세요", audio: "./assets/audio/g12.mp3" },
    { id: "g13", branch: "juseyo", branchColor: "orange", branchLabel: "Nhờ vả -해 주세요", promptVi: "Hãy đóng gói giúp tôi. (포장하다)", korean: "포장해 주세요.", note: "Đuôi 하다 đổi thành 해 주세요", audio: "./assets/audio/g13.mp3" },
    { id: "g14", branch: "juseyo", branchColor: "orange", branchLabel: "Nhờ vả -해 주세요", promptVi: "Hãy đổi hàng giúp tôi. (교환하다)", korean: "교환해 주세요.", note: "Đuôi 하다 đổi thành 해 주세요", audio: "./assets/audio/g14.mp3" },
    { id: "g15", branch: "juseyo", branchColor: "orange", branchLabel: "Nhờ vả -해 주세요", promptVi: "Hãy tính tiền giúp tôi. (계산하다)", korean: "계산해 주세요.", note: "Đuôi 하다 đổi thành 해 주세요", audio: "./assets/audio/g15.mp3" }
  ],

  // TAB 4: BẪY CHIA ĐUÔI NHỜ VẢ '-아 주세요' vs '-어 주세요' vs '-해 주세요' (14 câu)
  particles: [
    {
      id: 1,
      sentence: "값이 비싸요. 좀 ( ? ). [깎다]",
      hintVi: "Giá đắt quá. Làm ơn giảm giá một chút giúp tôi.",
      options: ["-아 주세요", "-어 주세요", "-해 주세요"],
      answer: "-아 주세요",
      explanation: "깎다 có nguyên âm ㅏ -> 깎아 주세요."
    },
    {
      id: 2,
      sentence: "종이 가방에 신발을 ( ? ). [넣다]",
      hintVi: "Hãy bỏ đôi giày vào túi giấy giúp tôi.",
      options: ["-아 주세요", "-어 주세요", "-해 주세요"],
      answer: "-어 주세요",
      explanation: "넣다 có nguyên âm ㅓ -> 넣어 주세요."
    },
    {
      id: 3,
      sentence: "이 선물을 예쁘게 ( ? ). [포장하다]",
      hintVi: "Hãy gói món quà này thật đẹp giúp tôi.",
      options: ["-아 주세요", "-어 주세요", "-해 주세요"],
      answer: "-해 주세요",
      explanation: "포장하다 có đuôi 하다 -> 포장해 주세요."
    },
    {
      id: 4,
      sentence: "날씨가 추워요. 창문을 ( ? ). [닫다]",
      hintVi: "Trời lạnh rồi. Hãy đóng cửa sổ giúp tôi.",
      options: ["-아 주세요", "-어 주세요", "-해 주세요"],
      answer: "-아 주세요",
      explanation: "닫다 có nguyên âm ㅏ -> 닫아 주세요."
    },
    {
      id: 5,
      sentence: "상자가 무거워요. 상자를 좀 ( ? ). [들다]",
      hintVi: "Chiếc hộp nặng quá. Hãy cầm giúp tôi chiếc hộp.",
      options: ["-아 주세요", "-어 주세요", "-해 주세요"],
      answer: "-어 주세요",
      explanation: "들다 có nguyên âm ㅡ -> 들어 주세요."
    },
    {
      id: 6,
      sentence: "신발이 작아요. 다른 신발로 ( ? ). [교환하다]",
      hintVi: "Giày chật rồi. Hãy đổi sang đôi giày khác giúp tôi.",
      options: ["-아 주세요", "-어 주세요", "-해 주세요"],
      answer: "-해 주세요",
      explanation: "교환하다 có đuôi 하다 -> 교환해 주세요."
    },
    {
      id: 7,
      sentence: "사과를 먹기 전에 물로 ( ? ). [씻다]",
      hintVi: "Trước khi ăn táo, hãy rửa bằng nước giúp tôi.",
      options: ["-아 주세요", "-어 주세요", "-해 주세요"],
      answer: "-어 주세요",
      explanation: "씻다 có nguyên âm ㅣ -> 씻어 주세요."
    },
    {
      id: 8,
      sentence: "오렌지가 정말 싸네요. 이것으로 ( ? ). [계산하다]",
      hintVi: "Cam rẻ thật đấy. Hãy tính tiền cái này giúp tôi.",
      options: ["-아 주세요", "-어 주세요", "-해 주세요"],
      answer: "-해 주세요",
      explanation: "계산하다 có đuôi 하다 -> 계산해 주세요."
    },
    {
      id: 9,
      sentence: "사무실이 어지러워요. 사무실을 좀 ( ? ). [청소하다]",
      hintVi: "Văn phòng bừa bộn quá. Hãy dọn dẹp văn phòng giúp tôi.",
      options: ["-아 주세요", "-어 주세요", "-해 주세요"],
      answer: "-해 주세요",
      explanation: "청소하다 có đuôi 하다 -> 청소해 주세요."
    },
    {
      id: 10,
      sentence: "이 책을 천천히 ( ? ). [읽다]",
      hintVi: "Hãy đọc quyển sách này chậm rãi giúp tôi.",
      options: ["-아 주세요", "-어 주세요", "-해 주세요"],
      answer: "-어 주세요",
      explanation: "읽다 có nguyên âm ㅣ -> 읽어 주세요."
    },
    {
      id: 11,
      sentence: "바지가 마음에 안 들어요. 환불 ( ? ). [하다]",
      hintVi: "Tôi không ưng chiếc quần này. Hãy hoàn tiền giúp tôi.",
      options: ["-아 주세요", "-어 주세요", "-해 주세요"],
      answer: "-해 주세요",
      explanation: "환불하다 có đuôi 하다 -> 환불해 주세요."
    },
    {
      id: 12,
      sentence: "방이 너무 더워요. 문을 좀 ( ? ). [열다]",
      hintVi: "Phòng nóng quá. Hãy mở cửa giúp tôi một chút.",
      options: ["-아 주세요", "-어 주세요", "-해 주세요"],
      answer: "-어 주세요",
      explanation: "열다 có nguyên âm ㅕ -> 열어 주세요."
    },
    {
      id: 13,
      sentence: "지금은 일해요. 오후에 다시 ( ? ). [전화하다]",
      hintVi: "Bây giờ tôi đang làm việc. Chiều hãy gọi lại giúp tôi.",
      options: ["-아 주세요", "-어 주세요", "-해 주세요"],
      answer: "-해 주세요",
      explanation: "전화하다 có đuôi 하다 -> 전화해 주세요."
    },
    {
      id: 14,
      sentence: "사과가 상했어요. 싱싱한 사과로 ( ? ). [바꾸다]",
      hintVi: "Táo bị hỏng rồi. Hãy đổi sang táo tươi ngon giúp tôi.",
      options: ["-아 주세요", "-어 주세요", "-해 주세요"],
      answer: "-어 주세요",
      explanation: "바꾸다 có nguyên âm ㅜ: 바꾸 + 어 주세요 = 바꿔 주세요."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      prompt: "1. 다음 그림을 보고 알맞은 단어나 문장을 고르십시오.",
      box: "동전입니다.",
      svgType: "shop_q1",
      options: [
        "① Tranh thẻ tín dụng",
        "② Tranh đôi giày",
        "③ Tranh đồng tiền xu 100 won",
        "④ Tranh hộp quà"
      ],
      correctIndex: 2,
      explanation: "동전입니다 nghĩa là 'Đây là tiền xu', tương ứng với tranh ③ (đồng tiền xu 100 won)."
    },
    {
      id: 2,
      prompt: "2. 다음 단어와 관계있는 것은 무엇입니까?",
      box: "딸기",
      options: [
        "① 교통",
        "② 과일",
        "③ 음료수",
        "④ 기념일"
      ],
      correctIndex: 1,
      explanation: "딸기 (dâu tây) thuộc nhóm 과일 (trái cây) nên ② đúng. 교통: giao thông, 음료수: đồ uống, 기념일: ngày kỷ niệm."
    },
    {
      id: 3,
      prompt: "3. 다음 중 문법적으로 맞는 문장을 고르십시오.",
      options: [
        "① 상자가 아주 무겁었어요.",
        "② 동생의 가방이 예쁘어요.",
        "③ 오늘 날씨가 정말 덥어요.",
        "④ 한국 음식을 잘 만드네요."
      ],
      correctIndex: 3,
      explanation: "만들다 có phụ âm cuối ㄹ nên bỏ ㄹ trước -네요 → 만드네요 (④ đúng). ① sai (phải là 무거웠어요); ② sai (phải là 예뻐요); ③ sai (phải là 더워요)."
    },
    {
      id: 4,
      prompt: "4. 다음 안내문의 내용과 같은 것을 고르십시오.",
      box: "'하나마트' 할인 행사\n9월 12일부터 15일까지 3일동안!\n• 콜라 2,900원 (1+1)\n• 포도 한 상자 12,900원\n• 휴지 12개 10,000원",
      options: [
        "① 휴지는 할인을 안 합니다.",
        "② 9월 12일까지 싸게 팝니다.",
        "③ 포도는 한 상자에 17,900원입니다.",
        "④ 콜라는 한 병을 사면 한 병을 더 줍니다."
      ],
      correctIndex: 3,
      explanation: "Tờ rơi ghi 콜라 2,900원 (1+1) nghĩa là mua 1 chai tặng thêm 1 chai nên ④ đúng. ① sai vì giấy vệ sinh nằm trong chương trình giảm giá; ② sai vì giảm giá từ ngày 12/9 (부터); ③ sai vì nho 12,900원."
    },
    {
      id: 5,
      prompt: "5. 다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "최근에 한국에서는 무인 판매점이 늘고 있습니다. 무인 판매점에는 직원이 없어서 손님이 무인결제기를 이용해 직접 계산해야 합니다. 24시간 문을 열기 때문에 밤에도 편리하게 물건을 살 수 있습니다. 그리고 여러 나라 말로 안내가 나와 있어서 외국인도 쉽게 이용할 수 있습니다.",
      vocab: [
        { kr: "무인 판매점", vi: "cửa hàng không người bán" },
        { kr: "늘다", vi: "tăng lên" },
        { kr: "직원", vi: "nhân viên" },
        { kr: "무인결제기", vi: "máy thanh toán tự động" },
        { kr: "직접 계산하다", vi: "tự mình thanh toán" },
        { kr: "이용하다", vi: "sử dụng" }
      ],
      translation: "Gần đây ở Hàn Quốc, các cửa hàng không người bán đang ngày càng tăng. Ở cửa hàng không người bán không có nhân viên nên khách hàng phải dùng máy thanh toán tự động để tự tính tiền. Vì mở cửa 24 giờ nên ban đêm cũng có thể mua đồ rất tiện lợi. Ngoài ra, hướng dẫn có sẵn bằng nhiều thứ tiếng nên người nước ngoài cũng có thể sử dụng dễ dàng.",
      options: [
        "① 무인 판매점 수가 점점 줄어들고 있습니다.",
        "② 무인 판매점에서는 직원이 계산을 도와줍니다.",
        "③ 밤에도 무인 판매점에서 물건을 살 수 있습니다.",
        "④ 무인 판매점은 외국인들이 이용하기에 불편합니다."
      ],
      correctIndex: 2,
      explanation: "Đoạn văn nói cửa hàng mở cửa 24 giờ nên ban đêm vẫn mua đồ được (③ đúng). ① sai vì số lượng đang tăng (늘고 있습니다); ② sai vì không có nhân viên; ④ sai vì người nước ngoài dễ dàng sử dụng (쉽게 이용할 수 있습니다)."
    },
    {
      id: 6,
      prompt: "6. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "가: 이 바지 얼마예요?\n나: 45,000원이에요.\n가: 비싸네요. 좀 ( ____ ).",
      options: [
        "① 깎아 주세요",
        "② 깎어 주세요",
        "③ 깎해 주세요",
        "④ 깎네요"
      ],
      correctIndex: 0,
      explanation: "Động từ 깎다 có nguyên âm ㅏ nên chia nhờ vả là 깎아 주세요 (làm ơn giảm giá giúp tôi) → ① đúng."
    },
    {
      id: 7,
      prompt: "7. 다음 중 문법적으로 맞는 문장을 고르십시오.",
      options: [
        "① 바지가 좀 기네요.",
        "② 바지가 좀 길네요.",
        "③ 종이 가방에 넣아 주세요.",
        "④ 신발을 교환아 주세요."
      ],
      correctIndex: 0,
      explanation: "길다 có phụ âm cuối ㄹ nên bỏ ㄹ trước -네요 → 바지가 좀 기네요 (① đúng). ③ sai (phải là 넣어 주세요); ④ sai (phải là 교환해 주세요)."
    },
    {
      id: 8,
      prompt: "8. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "무인 판매점에서는 직원이 없어서 고객이 ( ____ )를 이용해 직접 결제합니다.",
      options: [
        "① 무인결제기",
        "② 상품권",
        "③ 종이 가방",
        "④ 컵라면"
      ],
      correctIndex: 0,
      explanation: "Tại cửa hàng không người bán, khách hàng tự thanh toán bằng máy thanh toán tự động (무인결제기) → ① đúng. 상품권: phiếu quà tặng, 종이 가방: túi giấy, 컵라면: mì ly."
    }
  ]
};
