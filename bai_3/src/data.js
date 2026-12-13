const LESSON_DATA = {
  meta: {
    lessonNumber: 3,
    titleKr: "위치와 장소",
    titleVi: "Vị trí và Địa điểm",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai3",
    pdfPath: "./assets/pdf/Dap_an_Bai_3_EPS.pdf"
  },

  // TAB 1: LUYỆN NGHE & PHÂN BIỆT TỪ VỰNG ĐỒ DÙNG & ĐỊA ĐIỂM (12 câu trắc nghiệm 4 đáp án)
  listening: [
    {
      id: 1,
      level: "Nghe phân biệt: Đồ nội thất",
      audio: "./assets/audio/q01.mp3",
      transcript: "식탁",
      translation: "Bàn ăn",
      answer: "식탁",
      options: ["식탁", "식당", "책상", "세탁기"],
      correctIndex: 0,
      explanation: "식탁 (bàn ăn) kết thúc bằng phụ âm bật hơi ㅌ, khác với 식당 (nhà hàng)."
    },
    {
      id: 2,
      level: "Nghe phân biệt: Địa điểm",
      audio: "./assets/audio/q02.mp3",
      transcript: "식당",
      translation: "Nhà hàng",
      answer: "식당",
      options: ["식탁", "식당", "시장", "서점"],
      correctIndex: 1,
      explanation: "식당 (nhà hàng) kết thúc bằng 받침 ㅇ ở âm tiết thứ hai, khác với 식탁 (bàn ăn)."
    },
    {
      id: 3,
      level: "Nghe phân biệt: Đồ nội thất",
      audio: "./assets/audio/q03.mp3",
      transcript: "침대",
      translation: "Cái giường",
      answer: "침대",
      options: ["의자", "소파", "침대", "집"],
      correctIndex: 2,
      explanation: "침대 (cái giường) bắt đầu bằng phụ âm bật hơi ㅊ và có 받침 ㅁ."
    },
    {
      id: 4,
      level: "Nghe phân biệt: Đồ nội thất",
      audio: "./assets/audio/q04.mp3",
      transcript: "옷장",
      translation: "Tủ quần áo",
      answer: "옷장",
      options: ["의자", "냉장고", "신발장", "옷장"],
      correctIndex: 3,
      explanation: "옷장 (tủ quần áo) bắt đầu bằng nguyên âm 오 và 받침 ㅅ."
    },
    {
      id: 5,
      level: "Nghe phân biệt: Địa điểm",
      audio: "./assets/audio/q05.mp3",
      transcript: "약국",
      translation: "Hiệu thuốc",
      answer: "약국",
      options: ["약국", "우체국", "은행", "병원"],
      correctIndex: 0,
      explanation: "약국 (hiệu thuốc) bắt đầu bằng nguyên âm 야 và kết thúc bằng 받침 ㄱ."
    },
    {
      id: 6,
      level: "Nghe phân biệt: Địa điểm",
      audio: "./assets/audio/q06.mp3",
      transcript: "우체국",
      translation: "Bưu điện",
      answer: "우체국",
      options: ["약국", "우체국", "편의점", "미용실"],
      correctIndex: 1,
      explanation: "우체국 (bưu điện) mở đầu bằng nguyên âm tròn môi 우, gồm 3 âm tiết."
    },
    {
      id: 7,
      level: "Nghe phân biệt: Không gian nhà ở",
      audio: "./assets/audio/q07.mp3",
      transcript: "거실",
      translation: "Phòng khách",
      answer: "거실",
      options: ["부엌", "화장실", "거실", "기숙사"],
      correctIndex: 2,
      explanation: "거실 (phòng khách) mở đầu bằng 거, khác với 화장실 (nhà vệ sinh)."
    },
    {
      id: 8,
      level: "Nghe phân biệt: Không gian nhà ở",
      audio: "./assets/audio/q08.mp3",
      transcript: "부엌",
      translation: "Nhà bếp",
      answer: "부엌",
      options: ["거실", "방", "은행", "부엌"],
      correctIndex: 3,
      explanation: "부엌 (nhà bếp) có âm tiết thứ hai là 엌 với 받침 ㅋ."
    },
    {
      id: 9,
      level: "Nghe phân biệt: Đồ điện tử",
      audio: "./assets/audio/q09.mp3",
      transcript: "세탁기",
      translation: "Máy giặt",
      answer: "세탁기",
      options: ["세탁기", "청소기", "냉장고", "선풍기"],
      correctIndex: 0,
      explanation: "세탁기 (máy giặt) bắt đầu bằng 세탁 (giặt giũ) + 기 (máy)."
    },
    {
      id: 10,
      level: "Nghe phân biệt: Đồ điện tử",
      audio: "./assets/audio/q10.mp3",
      transcript: "냉장고",
      translation: "Tủ lạnh",
      answer: "냉장고",
      options: ["에어컨", "냉장고", "전자레인지", "전기밥솥"],
      correctIndex: 1,
      explanation: "냉장고 (tủ lạnh) kết thúc bằng âm 고, khác với 에어컨 (máy điều hòa)."
    },
    {
      id: 11,
      level: "Nghe phân biệt: Địa điểm",
      audio: "./assets/audio/q11.mp3",
      transcript: "미용실",
      translation: "Tiệm làm tóc / salon",
      answer: "미용실",
      options: ["이용실", "세탁실", "미용실", "사무실"],
      correctIndex: 2,
      explanation: "미용실 (tiệm làm tóc/salon) có phụ âm đầu ㅁ, khác với 이용실 (tiệm cắt tóc nam)."
    },
    {
      id: 12,
      level: "Nghe phân biệt: Địa điểm",
      audio: "./assets/audio/q12.mp3",
      transcript: "편의점",
      translation: "Cửa hàng tiện lợi",
      answer: "편의점",
      options: ["슈퍼마켓", "커피숍", "백화점", "편의점"],
      correctIndex: 3,
      explanation: "편의점 (cửa hàng tiện lợi) có âm đầu bật hơi ㅍ, khác với 백화점 (trung tâm thương mại)."
    }
  ],

  // TAB 2: FLASHCARD ĐỒ GIA DỤNG, ĐỊA ĐIỂM & TỪ VỰNG EPS (46 thẻ — 1 từ / 1 thẻ)
  vocab: [
    // Nhóm 1: Đồ nội thất & Điện tử (12 thẻ - Xanh dương)
    { id: "v01", group: "furniture", groupColor: "blue", groupLabel: "Đồ nội thất & Điện tử", meaning: "máy điều hòa", korean: "에어컨", audio: "./assets/audio/v01.mp3" },
    { id: "v02", group: "furniture", groupColor: "blue", groupLabel: "Đồ nội thất & Điện tử", meaning: "cái giường", korean: "침대", audio: "./assets/audio/v02.mp3" },
    { id: "v03", group: "furniture", groupColor: "blue", groupLabel: "Đồ nội thất & Điện tử", meaning: "cái ghế", korean: "의자", audio: "./assets/audio/v03.mp3" },
    { id: "v04", group: "furniture", groupColor: "blue", groupLabel: "Đồ nội thất & Điện tử", meaning: "bàn học, bàn làm việc", korean: "책상", audio: "./assets/audio/v04.mp3" },
    { id: "v05", group: "furniture", groupColor: "blue", groupLabel: "Đồ nội thất & Điện tử", meaning: "tủ quần áo", korean: "옷장", audio: "./assets/audio/v05.mp3" },
    { id: "v06", group: "furniture", groupColor: "blue", groupLabel: "Đồ nội thất & Điện tử", meaning: "ghế sô-pha", korean: "소파", audio: "./assets/audio/v06.mp3" },
    { id: "v07", group: "furniture", groupColor: "blue", groupLabel: "Đồ nội thất & Điện tử", meaning: "ti-vi", korean: "텔레비전", audio: "./assets/audio/v07.mp3" },
    { id: "v08", group: "furniture", groupColor: "blue", groupLabel: "Đồ nội thất & Điện tử", meaning: "lò vi sóng", korean: "전자레인지", audio: "./assets/audio/v08.mp3" },
    { id: "v09", group: "furniture", groupColor: "blue", groupLabel: "Đồ nội thất & Điện tử", meaning: "máy giặt", korean: "세탁기", audio: "./assets/audio/v09.mp3" },
    { id: "v10", group: "furniture", groupColor: "blue", groupLabel: "Đồ nội thất & Điện tử", meaning: "tủ lạnh", korean: "냉장고", audio: "./assets/audio/v10.mp3" },
    { id: "v11", group: "furniture", groupColor: "blue", groupLabel: "Đồ nội thất & Điện tử", meaning: "máy hút bụi", korean: "청소기", audio: "./assets/audio/v11.mp3" },
    { id: "v12", group: "furniture", groupColor: "blue", groupLabel: "Đồ nội thất & Điện tử", meaning: "bàn ăn", korean: "식탁", audio: "./assets/audio/v12.mp3" },

    // Nhóm 2: Địa điểm & Chỉ định (22 thẻ - Xanh lá)
    { id: "v13", group: "place", groupColor: "green", groupLabel: "Địa điểm & Chỉ định", meaning: "ở đây (gần người nói)", korean: "여기", audio: "./assets/audio/v13.mp3" },
    { id: "v14", group: "place", groupColor: "green", groupLabel: "Địa điểm & Chỉ định", meaning: "ở đó (gần người nghe)", korean: "거기", audio: "./assets/audio/v14.mp3" },
    { id: "v15", group: "place", groupColor: "green", groupLabel: "Địa điểm & Chỉ định", meaning: "ở kia (xa cả hai)", korean: "저기", audio: "./assets/audio/v15.mp3" },
    { id: "v16", group: "place", groupColor: "green", groupLabel: "Địa điểm & Chỉ định", meaning: "ở đâu", korean: "어디", audio: "./assets/audio/v16.mp3" },
    { id: "v17", group: "place", groupColor: "green", groupLabel: "Địa điểm & Chỉ định", meaning: "công ty", korean: "회사", audio: "./assets/audio/v17.mp3" },
    { id: "v18", group: "place", groupColor: "green", groupLabel: "Địa điểm & Chỉ định", meaning: "văn phòng", korean: "사무실", audio: "./assets/audio/v18.mp3" },
    { id: "v19", group: "place", groupColor: "green", groupLabel: "Địa điểm & Chỉ định", meaning: "nhà hàng, quán ăn", korean: "식당", audio: "./assets/audio/v19.mp3" },
    { id: "v20", group: "place", groupColor: "green", groupLabel: "Địa điểm & Chỉ định", meaning: "ngân hàng", korean: "은행", audio: "./assets/audio/v20.mp3" },
    { id: "v21", group: "place", groupColor: "green", groupLabel: "Địa điểm & Chỉ định", meaning: "quán cà phê", korean: "커피숍", audio: "./assets/audio/v21.mp3" },
    { id: "v22", group: "place", groupColor: "green", groupLabel: "Địa điểm & Chỉ định", meaning: "cửa hàng tiện lợi", korean: "편의점", audio: "./assets/audio/v22.mp3" },
    { id: "v23", group: "place", groupColor: "green", groupLabel: "Địa điểm & Chỉ định", meaning: "chợ", korean: "시장", audio: "./assets/audio/v23.mp3" },
    { id: "v24", group: "place", groupColor: "green", groupLabel: "Địa điểm & Chỉ định", meaning: "tiệm làm tóc, salon", korean: "미용실", audio: "./assets/audio/v24.mp3" },
    { id: "v25", group: "place", groupColor: "green", groupLabel: "Địa điểm & Chỉ định", meaning: "siêu thị", korean: "슈퍼마켓", audio: "./assets/audio/v25.mp3" },
    { id: "v26", group: "place", groupColor: "green", groupLabel: "Địa điểm & Chỉ định", meaning: "hiệu thuốc", korean: "약국", audio: "./assets/audio/v26.mp3" },
    { id: "v27", group: "place", groupColor: "green", groupLabel: "Địa điểm & Chỉ định", meaning: "bệnh viện", korean: "병원", audio: "./assets/audio/v27.mp3" },
    { id: "v28", group: "place", groupColor: "green", groupLabel: "Địa điểm & Chỉ định", meaning: "bưu điện", korean: "우체국", audio: "./assets/audio/v28.mp3" },
    { id: "v29", group: "place", groupColor: "green", groupLabel: "Địa điểm & Chỉ định", meaning: "nhà", korean: "집", audio: "./assets/audio/v29.mp3" },
    { id: "v30", group: "place", groupColor: "green", groupLabel: "Địa điểm & Chỉ định", meaning: "phòng", korean: "방", audio: "./assets/audio/v30.mp3" },
    { id: "v31", group: "place", groupColor: "green", groupLabel: "Địa điểm & Chỉ định", meaning: "nhà vệ sinh", korean: "화장실", audio: "./assets/audio/v31.mp3" },
    { id: "v32", group: "place", groupColor: "green", groupLabel: "Địa điểm & Chỉ định", meaning: "phòng khách", korean: "거실", audio: "./assets/audio/v32.mp3" },
    { id: "v33", group: "place", groupColor: "green", groupLabel: "Địa điểm & Chỉ định", meaning: "nhà bếp", korean: "부엌", audio: "./assets/audio/v33.mp3" },
    { id: "v34", group: "place", groupColor: "green", groupLabel: "Địa điểm & Chỉ định", meaning: "ký túc xá", korean: "기숙사", audio: "./assets/audio/v34.mp3" },

    // Nhóm 3: Từ vựng EPS bổ sung (12 thẻ - Vàng cam)
    { id: "v35", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "quạt máy", korean: "선풍기", audio: "./assets/audio/v35.mp3" },
    { id: "v36", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "tiệm cắt tóc nam", korean: "이용실", audio: "./assets/audio/v36.mp3" },
    { id: "v37", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "vùng lân cận, gần đây", korean: "근처", audio: "./assets/audio/v37.mp3" },
    { id: "v38", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "vùng thủ đô (Seoul-Incheon-Gyeonggi)", korean: "수도권", audio: "./assets/audio/v38.mp3" },
    { id: "v39", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "thành phố công nghiệp", korean: "공업 도시", audio: "./assets/audio/v39.mp3" },
    { id: "v40", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "sân bay quốc tế", korean: "국제공항", audio: "./assets/audio/v40.mp3" },
    { id: "v41", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "bến cảng", korean: "항구", audio: "./assets/audio/v41.mp3" },
    { id: "v42", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "phòng giặt ủi (trong ký túc xá)", korean: "세탁실", audio: "./assets/audio/v42.mp3" },
    { id: "v43", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "bàn trang điểm", korean: "화장대", audio: "./assets/audio/v43.mp3" },
    { id: "v44", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "tủ giày", korean: "신발장", audio: "./assets/audio/v44.mp3" },
    { id: "v45", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "bếp ga", korean: "가스레인지", audio: "./assets/audio/v45.mp3" },
    { id: "v46", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "nồi cơm điện", korean: "전기밥솥", audio: "./assets/audio/v46.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '이/가 있어요, 없어요' & HỎI VỊ TRÍ '어디에 있어요?' (15 thẻ)
  grammar: [
    { id: "g01", branch: "exist", branchColor: "blue", branchLabel: "이/가 있어요, 없어요", promptVi: "Có cái giường.", korean: "침대가 있어요.", phonetic: "침대 không có 받침 → 가 있어요.", audio: "./assets/audio/g01.mp3" },
    { id: "g02", branch: "exist", branchColor: "blue", branchLabel: "이/가 있어요, 없어요", promptVi: "Không có tủ quần áo.", korean: "옷장이 없어요.", phonetic: "옷장 có 받침 ㅇ → 이 없어요.", audio: "./assets/audio/g02.mp3" },
    { id: "g03", branch: "exist", branchColor: "blue", branchLabel: "이/가 있어요, 없어요", promptVi: "Có máy điều hòa không?", korean: "에어컨이 있어요?", phonetic: "Lên giọng cuối câu để hỏi.", audio: "./assets/audio/g03.mp3" },
    { id: "g04", branch: "exist", branchColor: "blue", branchLabel: "이/가 있어요, 없어요", promptVi: "Không, không có máy điều hòa.", korean: "아니요, 에어컨이 없어요.", phonetic: "에어컨 có 받침 ㄴ → 이 없어요.", audio: "./assets/audio/g04.mp3" },
    { id: "g05", branch: "exist", branchColor: "blue", branchLabel: "이/가 있어요, 없어요", promptVi: "Trong phòng có bàn. Cũng có cả ghế nữa.", korean: "방에 책상이 있어요. 의자도 있어요.", phonetic: "Tiểu từ 도 (cũng) thay thế cho 이/가.", audio: "./assets/audio/g05.mp3" },
    { id: "g06", branch: "location", branchColor: "green", branchLabel: "Địa điểm + 에 있어요", promptVi: "Wangmin đang ở trong văn phòng.", korean: "왕민은 사무실에 있어요.", phonetic: "에 chỉ nơi tồn tại của người / vật.", audio: "./assets/audio/g06.mp3" },
    { id: "g07", branch: "location", branchColor: "green", branchLabel: "Địa điểm + 에 있어요", promptVi: "Ở phòng khách có ghế sô-pha.", korean: "거실에 소파가 있어요.", phonetic: "[Địa điểm]에 [Đồ vật]이/가 있어요.", audio: "./assets/audio/g07.mp3" },
    { id: "g08", branch: "location", branchColor: "green", branchLabel: "Địa điểm + 에 있어요", promptVi: "Ở nhà bếp có tủ lạnh.", korean: "부엌에 냉장고가 있어요.", phonetic: "냉장고 không có 받침 → 가 있어요.", audio: "./assets/audio/g08.mp3" },
    { id: "g09", branch: "location", branchColor: "green", branchLabel: "Địa điểm + 에 있어요", promptVi: "Bạn Nitchanan đang ở đâu?", korean: "닛차난 씨는 어디에 있어요?", phonetic: "Hỏi vị trí: 어디에 있어요?", audio: "./assets/audio/g09.mp3" },
    { id: "g10", branch: "location", branchColor: "green", branchLabel: "Địa điểm + 에 있어요", promptVi: "Bạn ấy đang ở bệnh viện.", korean: "병원에 있어요.", phonetic: "Trả lời ngắn gọn: [Địa điểm]에 있어요.", audio: "./assets/audio/g10.mp3" },
    { id: "g11", branch: "location", branchColor: "green", branchLabel: "Địa điểm + 에 있어요", promptVi: "Ở ký túc xá có máy giặt không?", korean: "기숙사에 세탁기가 있어요?", phonetic: "세탁기 không có 받침 → 가 있어요.", audio: "./assets/audio/g11.mp3" },
    { id: "g12", branch: "location", branchColor: "green", branchLabel: "Địa điểm + 에 있어요", promptVi: "Ở cửa hàng tiện lợi có lò vi sóng.", korean: "편의점에 전자레인지가 있어요.", phonetic: "전자레인지 không có 받침 → 가 있어요.", audio: "./assets/audio/g12.mp3" },
    { id: "g13", branch: "comm", branchColor: "orange", branchLabel: "Hỏi vị trí & Giao tiếp", promptVi: "Đây là đâu vậy?", korean: "여기는 어디예요?", phonetic: "Dùng 여기 cho địa điểm (khác với 이것).", audio: "./assets/audio/g13.mp3" },
    { id: "g14", branch: "comm", branchColor: "orange", branchLabel: "Hỏi vị trí & Giao tiếp", promptVi: "Đây là phòng giặt ủi.", korean: "여기는 세탁실이에요.", phonetic: "세탁실 có 받침 ㄹ → 이에요.", audio: "./assets/audio/g14.mp3" },
    { id: "g15", branch: "comm", branchColor: "orange", branchLabel: "Hỏi vị trí & Giao tiếp", promptVi: "Vâng, tổ trưởng. Tôi đã hiểu rồi ạ.", korean: "네, 반장님. 알겠습니다.", phonetic: "Câu phản hồi chuẩn khi nhận chỉ thị ở công xưởng.", audio: "./assets/audio/g15.mp3" }
  ],

  // TAB 4: BẪY TIỂU TỪ '이' vs '가' (TRƯỚC '있어요 / 없어요') (14 câu)
  particles: [
    { id: 1, sentence: "방에 책상 ( ? ).", answer: "이 있어요/없어요", explanation: "책상 có 받침 ㅇ → dùng 이 있어요/없어요." },
    { id: 2, sentence: "거실에 소파 ( ? ).", answer: "가 있어요/없어요", explanation: "소파 không có 받침 → dùng 가 있어요/없어요." },
    { id: 3, sentence: "부엌에 냉장고 ( ? ).", answer: "가 있어요/없어요", explanation: "냉장고 không có 받침 → dùng 가 있어요/없어요." },
    { id: 4, sentence: "방에 옷장 ( ? ).", answer: "이 있어요/없어요", explanation: "옷장 có 받침 ㅇ → dùng 이 있어요/없어요." },
    { id: 5, sentence: "거실에 텔레비전 ( ? ).", answer: "이 있어요/없어요", explanation: "텔레비전 có 받침 ㄴ → dùng 이 있어요/없어요." },
    { id: 6, sentence: "기숙사에 침대 ( ? ).", answer: "가 있어요/없어요", explanation: "침대 không có 받침 → dùng 가 있어요/없어요." },
    { id: 7, sentence: "사무실에 에어컨 ( ? ).", answer: "이 있어요/없어요", explanation: "에어컨 có 받침 ㄴ → dùng 이 있어요/없어요." },
    { id: 8, sentence: "편의점에 전자레인지 ( ? ).", answer: "가 있어요/없어요", explanation: "전자레인지 không có 받침 → dùng 가 있어요/없어요." },
    { id: 9, sentence: "집에 세탁기 ( ? ).", answer: "가 있어요/없어요", explanation: "세탁기 không có 받침 → dùng 가 있어요/없어요." },
    { id: 10, sentence: "부엌에 식탁 ( ? ).", answer: "이 있어요/없어요", explanation: "식탁 có 받침 ㄱ → dùng 이 있어요/없어요." },
    { id: 11, sentence: "방에 선풍기 ( ? ).", answer: "가 있어요/없어요", explanation: "선풍기 không có 받침 → dùng 가 있어요/없어요." },
    { id: 12, sentence: "부엌에 전기밥솥 ( ? ).", answer: "이 있어요/없어요", explanation: "전기밥솥 có 받침 ㅌ → dùng 이 있어요/없어요." },
    { id: 13, sentence: "사무실에 의자 ( ? ).", answer: "가 있어요/없어요", explanation: "의자 không có 받침 → dùng 가 있어요/없어요." },
    { id: 14, sentence: "근처에 약국 ( ? ).", answer: "이 있어요/없어요", explanation: "약국 có 받침 ㄱ → dùng 이 있어요/없어요." }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      prompt: "1. 다음 그림을 보고 맞는 문장을 고르십시오.",
      svgType: "chair",
      box: "",
      passage: "",
      options: [
        "① 의자입니다.",
        "② 책상입니다.",
        "③ 침대입니다.",
        "④ 옷장입니다."
      ],
      correctIndex: 0,
      explanation: "Hình vẽ cái ghế → Chọn ① 의자입니다. (② cái bàn, ③ cái giường, ④ tủ quần áo)."
    },
    {
      id: 2,
      prompt: "2. 다음 단어와 관계있는 것을 고르십시오.",
      box: "소파",
      passage: "",
      options: [
        "① 계절",
        "② 날씨",
        "③ 가구",
        "④ 취미"
      ],
      correctIndex: 2,
      explanation: "소파 (ghế sô-pha) là đồ nội thất → Chọn ③ 가구 (đồ nội thất). (계절: mùa, 날씨: thời tiết, 취미: sở thích)."
    },
    {
      id: 3,
      prompt: "3. 다음 중 문법적으로 맞는 문장을 고르십시오.",
      box: "",
      passage: "",
      options: [
        "① 방에 옷장가 없어요.",
        "② 저는 농부이 아니에요.",
        "③ 다라 씨는 회사에 있어요.",
        "④ 유수프는 식당에 밥을 먹어요."
      ],
      correctIndex: 2,
      explanation: "③ \"다라 씨는 회사에 있어요.\" đúng ngữ pháp (에 đi với 있어요 chỉ vị trí tồn tại). Các câu sai: ① 옷장가 → 옷장이, ② 농부이 → 농부가, ④ 식당에 밥을 먹어요 → 식당에서 밥을 먹어요."
    },
    {
      id: 4,
      prompt: "4. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "머리가 너무 길어요. 내일 머리를 자르러 ( ____ )에 갈 거예요.",
      passage: "",
      options: [
        "① 커피숍",
        "② 편의점",
        "③ 우체국",
        "④ 미용실"
      ],
      correctIndex: 3,
      explanation: "Tóc quá dài, ngày mai đi cắt tóc (머리를 자르러) thì phải đến tiệm làm tóc → Chọn ④ 미용실. (① quán cà phê, ② cửa hàng tiện lợi, ③ bưu điện)."
    },
    {
      id: 5,
      prompt: "5. 다음 글을 읽고 내용과 같은 것을 고르십시오.",
      box: "",
      passage: "한국에는 한 개의 특별시와 한 개의 특별자치시, 여섯 개의 광역시가 있습니다. 서울은 한국의 수도이자 한국에서 가장 큰 도시입니다. 대한민국의 관문인 인천은 한국의 도시 중에서 세 번째로 큰 곳입니다. 아름다운 해변이 있는 부산은 한국에서 두 번째로 큰 도시이며 관광객들이 많이 찾는 곳입니다.",
      vocab: [
        { kr: "특별시", vi: "thành phố đặc biệt (Seoul)" },
        { kr: "특별자치시", vi: "thành phố tự trị đặc biệt (Sejong)" },
        { kr: "광역시", vi: "thành phố trực thuộc trung ương" },
        { kr: "수도", vi: "thủ đô" },
        { kr: "관문", vi: "cửa ngõ" },
        { kr: "해변", vi: "bãi biển" },
        { kr: "관광객", vi: "khách du lịch" }
      ],
      translation: "Ở Hàn Quốc có 1 thành phố đặc biệt, 1 thành phố tự trị đặc biệt và 6 thành phố trực thuộc trung ương. Seoul là thủ đô của Hàn Quốc và cũng là thành phố lớn nhất Hàn Quốc. Incheon — cửa ngõ của Đại Hàn Dân Quốc — là nơi lớn thứ ba trong các thành phố của Hàn Quốc. Busan, nơi có những bãi biển đẹp, là thành phố lớn thứ hai ở Hàn Quốc và là nơi nhiều khách du lịch tìm đến.",
      options: [
        "① 인천은 한국의 도시 중에서 두 번째로 큰 곳입니다.",
        "② 한국에는 특별시와 광역시가 모두 여섯 개 있습니다.",
        "③ 관광객들은 아름다운 해변을 보려고 부산을 찾습니다.",
        "④ 한국에서 가장 큰 도시인 서울은 대한민국의 관문입니다."
      ],
      correctIndex: 2,
      explanation: "Đoạn văn nêu rõ Busan có bãi biển đẹp và khách du lịch tìm đến nhiều → Chọn ③. (Các câu sai: ① 인천 thứ ba không phải thứ hai; ② có 1 특별시 + 6 광역시 = 7; ④ 관문 là 인천, không phải 서울)."
    },
    {
      id: 6,
      prompt: "6. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "가: 기숙사에 냉장고가 있어요?\n나: 아니요, 냉장고( ____ ).",
      passage: "",
      options: [
        "① 가 없어요",
        "② 이 없어요",
        "③ 에 없어요",
        "④ 을 없어요"
      ],
      correctIndex: 0,
      explanation: "냉장고 không có 받침 nên dùng tiểu từ 가 trước 없어요 → Chọn ① 가 없어요."
    },
    {
      id: 7,
      prompt: "7. 다음 중 문법적으로 맞는 문장을 고르십시오.",
      box: "",
      passage: "",
      options: [
        "① 부엌에 식탁이 있어요.",
        "② 부엌에 식탁가 있어요.",
        "③ 이곳은 사무실예요.",
        "④ 에어컨은 없어요. 선풍기이 있어요."
      ],
      correctIndex: 0,
      explanation: "식탁 có 받침 ㄱ nên dùng 이 있어요 → ① \"부엌에 식탁이 있어요.\" đúng. (② 식탁가 → 식탁이, ③ 사무실예요 → 사무실이에요, ④ 선풍기이 → 선풍기가)."
    },
    {
      id: 8,
      prompt: "8. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "더워서 ( ____ )하고 에어컨을 켰어요.",
      passage: "",
      options: [
        "① 선풍기",
        "② 세탁기",
        "③ 청소기",
        "④ 전기밥솥"
      ],
      correctIndex: 0,
      explanation: "Vì trời nóng (더워서) nên bật quạt máy (선풍기) và điều hòa (에어컨) → Chọn ① 선풍기. (② máy giặt, ③ máy hút bụi, ④ nồi cơm điện)."
    }
  ]
};
