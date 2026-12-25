const LESSON_DATA = {
  meta: {
    lessonNumber: 41,
    titleKr: "섬유 제조",
    titleVi: "Sản xuất sợi / Dệt may",
    pdfPath: "./assets/pdf/Dap_an_Bai_41_EPS.pdf",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai41"
  },

  // TAB 1: LUYỆN NGHE BẢO QUẢN SỢI & GIA CÔNG NHUỘM (12 câu — phân bổ đều đáp án đúng 0/1/2/3)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Độ ẩm & Môi trường",
      audio: "./assets/audio/q01.mp3",
      transcript: "습하다",
      translation: "ẩm ướt",
      answer: "습하다",
      options: ["습하다", "건조하다", "일정하다", "민감하다"],
      correctIndex: 0,
      explanation: "습하다 là ẩm ướt, trái nghĩa với 건조하다 (khô ráo)."
    },
    {
      id: 2,
      level: "Cấp 1 — Độ ẩm & Môi trường",
      audio: "./assets/audio/q02.mp3",
      transcript: "건조하다",
      translation: "khô ráo / sấy khô",
      answer: "건조하다",
      options: ["습하다", "건조하다", "변색되다", "오염되다"],
      correctIndex: 1,
      explanation: "건조하다 là khô ráo (hoặc sấy khô)."
    },
    {
      id: 3,
      level: "Cấp 1 — Thao tác quản lý",
      audio: "./assets/audio/q03.mp3",
      transcript: "조절하다",
      translation: "điều chỉnh",
      answer: "조절하다",
      options: ["측정하다", "유지하다", "조절하다", "기록하다"],
      correctIndex: 2,
      explanation: "조절하다 là điều chỉnh (nhiệt độ/độ ẩm), khác với 측정하다 (đo đạc)."
    },
    {
      id: 4,
      level: "Cấp 1 — Thao tác quản lý",
      audio: "./assets/audio/q04.mp3",
      transcript: "측정하다",
      translation: "đo đạc",
      answer: "측정하다",
      options: ["조절하다", "유지하다", "제거하다", "측정하다"],
      correctIndex: 3,
      explanation: "측정하다 là đo đạc (bằng 온습도계)."
    },
    {
      id: 5,
      level: "Cấp 2 — Thao tác quản lý & Biến đổi",
      audio: "./assets/audio/q05.mp3",
      transcript: "유지하다",
      translation: "duy trì",
      answer: "유지하다",
      options: ["유지하다", "조절하다", "측정하다", "가공하다"],
      correctIndex: 0,
      explanation: "유지하다 là duy trì (nhiệt độ, độ ẩm ổn định)."
    },
    {
      id: 6,
      level: "Cấp 2 — Biến đổi chất lượng sợi",
      audio: "./assets/audio/q06.mp3",
      transcript: "변색되다",
      translation: "bị biến màu, phai màu",
      answer: "변색되다",
      options: ["오염되다", "변색되다", "약해지다", "엉키다"],
      correctIndex: 1,
      explanation: "변색되다 là bị biến màu/phai màu, khác với 오염되다 (bị nhiễm bẩn/ô nhiễm)."
    },
    {
      id: 7,
      level: "Cấp 2 — Biến đổi chất lượng sợi",
      audio: "./assets/audio/q07.mp3",
      transcript: "오염되다",
      translation: "bị nhiễm bẩn, ô nhiễm",
      answer: "오염되다",
      options: ["변색되다", "건조하다", "오염되다", "표백하다"],
      correctIndex: 2,
      explanation: "오염되다 là bị nhiễm bẩn, ô nhiễm."
    },
    {
      id: 8,
      level: "Cấp 2 — Phân loại sợi",
      audio: "./assets/audio/q08.mp3",
      transcript: "천연 섬유",
      translation: "sợi tự nhiên",
      answer: "천연 섬유",
      options: ["합성 섬유", "화학섬유", "편직물", "천연 섬유"],
      correctIndex: 3,
      explanation: "천연 섬유 là sợi tự nhiên (gồm 면, 모, 견)."
    },
    {
      id: 9,
      level: "Cấp 3 — Phân loại sợi & Quy trình nhuộm",
      audio: "./assets/audio/q09.mp3",
      transcript: "합성 섬유",
      translation: "sợi tổng hợp",
      answer: "합성 섬유",
      options: ["합성 섬유", "천연 섬유", "원사", "원료"],
      correctIndex: 0,
      explanation: "합성 섬유 là sợi tổng hợp (gồm 나일론, 아크릴, 폴리에스터)."
    },
    {
      id: 10,
      level: "Cấp 3 — Quy trình nhuộm",
      audio: "./assets/audio/q10.mp3",
      transcript: "표백하다",
      translation: "tẩy trắng",
      answer: "표백하다",
      options: ["염색하다", "표백하다", "세척하다", "말리다"],
      correctIndex: 1,
      explanation: "표백하다 là tẩy trắng vải (làm vải trắng lên)."
    },
    {
      id: 11,
      level: "Cấp 3 — Quy trình nhuộm",
      audio: "./assets/audio/q11.mp3",
      transcript: "염색하다",
      translation: "nhuộm màu",
      answer: "염색하다",
      options: ["표백하다", "세척하다", "염색하다", "헹구다"],
      correctIndex: 2,
      explanation: "염색하다 là nhuộm màu cho vải."
    },
    {
      id: 12,
      level: "Cấp 3 — Quy trình nhuộm",
      audio: "./assets/audio/q12.mp3",
      transcript: "세척하다",
      translation: "giặt, rửa sạch",
      answer: "세척하다",
      options: ["표백하다", "염색하다", "말리다", "세척하다"],
      correctIndex: 3,
      explanation: "세척하다 là giặt, rửa sạch vải sau khi nhuộm."
    }
  ],

  // TAB 2: 57 THẺ FLASHCARD ĐƠN LẺ (1 thẻ = 1 từ vựng; không phiên âm ngoặc vuông)
  vocab: [
    // Bảo quản & quản lý sợi (20 thẻ — Xanh dương)
    { id: "v01", kr: "원사", vi: "sợi (nguyên liệu)", group: "Bảo quản & quản lý sợi", color: "blue", audio: "./assets/audio/v01.mp3" },
    { id: "v02", kr: "습도", vi: "độ ẩm", group: "Bảo quản & quản lý sợi", color: "blue", audio: "./assets/audio/v02.mp3" },
    { id: "v03", kr: "습하다", vi: "ẩm ướt", group: "Bảo quản & quản lý sợi", color: "blue", audio: "./assets/audio/v03.mp3" },
    { id: "v04", kr: "건조하다", vi: "khô ráo / sấy khô", group: "Bảo quản & quản lý sợi", color: "blue", audio: "./assets/audio/v04.mp3" },
    { id: "v05", kr: "조절하다", vi: "điều chỉnh", group: "Bảo quản & quản lý sợi", color: "blue", audio: "./assets/audio/v05.mp3" },
    { id: "v06", kr: "측정하다", vi: "đo đạc", group: "Bảo quản & quản lý sợi", color: "blue", audio: "./assets/audio/v06.mp3" },
    { id: "v07", kr: "유지하다", vi: "duy trì", group: "Bảo quản & quản lý sợi", color: "blue", audio: "./assets/audio/v07.mp3" },
    { id: "v08", kr: "일정하다", vi: "ổn định, đều đặn", group: "Bảo quản & quản lý sợi", color: "blue", audio: "./assets/audio/v08.mp3" },
    { id: "v09", kr: "직사광선을 피하다", vi: "tránh ánh nắng trực tiếp", group: "Bảo quản & quản lý sợi", color: "blue", audio: "./assets/audio/v09.mp3" },
    { id: "v10", kr: "통풍이 잘되다", vi: "thông gió tốt", group: "Bảo quản & quản lý sợi", color: "blue", audio: "./assets/audio/v10.mp3" },
    { id: "v11", kr: "변색되다", vi: "bị biến màu, phai màu", group: "Bảo quản & quản lý sợi", color: "blue", audio: "./assets/audio/v11.mp3" },
    { id: "v12", kr: "오염되다", vi: "bị nhiễm bẩn, ô nhiễm", group: "Bảo quản & quản lý sợi", color: "blue", audio: "./assets/audio/v12.mp3" },
    { id: "v13", kr: "약해지다", vi: "trở nên yếu đi", group: "Bảo quản & quản lý sợi", color: "blue", audio: "./assets/audio/v13.mp3" },
    { id: "v14", kr: "장마철", vi: "mùa mưa", group: "Bảo quản & quản lý sợi", color: "blue", audio: "./assets/audio/v14.mp3" },
    { id: "v15", kr: "민감하다", vi: "nhạy cảm", group: "Bảo quản & quản lý sợi", color: "blue", audio: "./assets/audio/v15.mp3" },
    { id: "v16", kr: "주기적", vi: "định kỳ", group: "Bảo quản & quản lý sợi", color: "blue", audio: "./assets/audio/v16.mp3" },
    { id: "v17", kr: "관리 대장", vi: "sổ quản lý", group: "Bảo quản & quản lý sợi", color: "blue", audio: "./assets/audio/v17.mp3" },
    { id: "v18", kr: "온습도계", vi: "ẩm kế / nhiệt kế", group: "Bảo quản & quản lý sợi", color: "blue", audio: "./assets/audio/v18.mp3" },
    { id: "v19", kr: "적정", vi: "thích hợp", group: "Bảo quản & quản lý sợi", color: "blue", audio: "./assets/audio/v19.mp3" },
    { id: "v20", kr: "벌레", vi: "côn trùng, sâu bọ", group: "Bảo quản & quản lý sợi", color: "blue", audio: "./assets/audio/v20.mp3" },

    // Gia công nhuộm (25 thẻ — Xanh lá)
    { id: "v21", kr: "천연 섬유", vi: "sợi tự nhiên", group: "Gia công nhuộm", color: "green", audio: "./assets/audio/v21.mp3" },
    { id: "v22", kr: "면", vi: "bông (cotton)", group: "Gia công nhuộm", color: "green", audio: "./assets/audio/v22.mp3" },
    { id: "v23", kr: "모", vi: "len (wool)", group: "Gia công nhuộm", color: "green", audio: "./assets/audio/v23.mp3" },
    { id: "v24", kr: "견", vi: "lụa (silk)", group: "Gia công nhuộm", color: "green", audio: "./assets/audio/v24.mp3" },
    { id: "v25", kr: "합성 섬유", vi: "sợi tổng hợp", group: "Gia công nhuộm", color: "green", audio: "./assets/audio/v25.mp3" },
    { id: "v26", kr: "나일론", vi: "ni-lông", group: "Gia công nhuộm", color: "green", audio: "./assets/audio/v26.mp3" },
    { id: "v27", kr: "아크릴", vi: "acrylic", group: "Gia công nhuộm", color: "green", audio: "./assets/audio/v27.mp3" },
    { id: "v28", kr: "폴리에스터", vi: "polyester", group: "Gia công nhuộm", color: "green", audio: "./assets/audio/v28.mp3" },
    { id: "v29", kr: "원단을 넣다", vi: "cho vải vào", group: "Gia công nhuộm", color: "green", audio: "./assets/audio/v29.mp3" },
    { id: "v30", kr: "약품을 넣다", vi: "cho hóa chất vào", group: "Gia công nhuộm", color: "green", audio: "./assets/audio/v30.mp3" },
    { id: "v31", kr: "표백하다", vi: "tẩy trắng", group: "Gia công nhuộm", color: "green", audio: "./assets/audio/v31.mp3" },
    { id: "v32", kr: "원단을 펴다", vi: "trải phẳng vải", group: "Gia công nhuộm", color: "green", audio: "./assets/audio/v32.mp3" },
    { id: "v33", kr: "염료를 섞다", vi: "pha thuốc nhuộm", group: "Gia công nhuộm", color: "green", audio: "./assets/audio/v33.mp3" },
    { id: "v34", kr: "염색하다", vi: "nhuộm màu", group: "Gia công nhuộm", color: "green", audio: "./assets/audio/v34.mp3" },
    { id: "v35", kr: "세척하다", vi: "giặt, rửa sạch", group: "Gia công nhuộm", color: "green", audio: "./assets/audio/v35.mp3" },
    { id: "v36", kr: "말리다", vi: "phơi khô", group: "Gia công nhuộm", color: "green", audio: "./assets/audio/v36.mp3" },
    { id: "v37", kr: "하얗다", vi: "trắng", group: "Gia công nhuộm", color: "green", audio: "./assets/audio/v37.mp3" },
    { id: "v38", kr: "불순물", vi: "tạp chất", group: "Gia công nhuộm", color: "green", audio: "./assets/audio/v38.mp3" },
    { id: "v39", kr: "제거하다", vi: "loại bỏ", group: "Gia công nhuộm", color: "green", audio: "./assets/audio/v39.mp3" },
    { id: "v40", kr: "탈수", vi: "vắt nước, tách nước", group: "Gia công nhuộm", color: "green", audio: "./assets/audio/v40.mp3" },
    { id: "v41", kr: "서두르다", vi: "vội vàng, khẩn trương", group: "Gia công nhuộm", color: "green", audio: "./assets/audio/v41.mp3" },
    { id: "v42", kr: "고르다", vi: "đều, phẳng", group: "Gia công nhuộm", color: "green", audio: "./assets/audio/v42.mp3" },
    { id: "v43", kr: "엉키다", vi: "bị rối", group: "Gia công nhuộm", color: "green", audio: "./assets/audio/v43.mp3" },
    { id: "v44", kr: "막대기", vi: "que, gậy khuấy", group: "Gia công nhuộm", color: "green", audio: "./assets/audio/v44.mp3" },
    { id: "v45", kr: "젓다", vi: "khuấy", group: "Gia công nhuộm", color: "green", audio: "./assets/audio/v45.mp3" },

    // Từ vựng EPS bổ sung (12 thẻ — Vàng cam)
    { id: "v46", kr: "헹구다", vi: "xả, giũ sạch (bằng nước)", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v46.mp3" },
    { id: "v47", kr: "작업 지시서", vi: "phiếu chỉ thị công việc", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v47.mp3" },
    { id: "v48", kr: "방직 산업", vi: "ngành kéo sợi / dệt vải", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v48.mp3" },
    { id: "v49", kr: "화학섬유", vi: "sợi hóa học", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v49.mp3" },
    { id: "v50", kr: "편직물", vi: "vải dệt kim", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v50.mp3" },
    { id: "v51", kr: "기능성 섬유", vi: "sợi chức năng", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v51.mp3" },
    { id: "v52", kr: "고품질", vi: "chất lượng cao", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v52.mp3" },
    { id: "v53", kr: "소재", vi: "chất liệu, vật liệu", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v53.mp3" },
    { id: "v54", kr: "원료", vi: "nguyên liệu", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v54.mp3" },
    { id: "v55", kr: "가공하다", vi: "gia công", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v55.mp3" },
    { id: "v56", kr: "의류", vi: "quần áo, hàng may mặc", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v56.mp3" },
    { id: "v57", kr: "기록하다", vi: "ghi chép", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v57.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-거나' & '-아야/어야' (15 thẻ — ẩn gợi ý quy tắc ở mặt trước)
  grammar: [
    {
      id: "g01",
      branch: "geona",
      branchLabel: "Lựa chọn -거나 / (이)나",
      prompt: "Ở nơi làm việc không được hét lớn hoặc cáu gắt. (소리를 지르다)",
      answer: "작업장에서 소리를 지르거나 짜증을 내면 안 돼요.",
      note: "Động từ + -거나",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: "g02",
      branch: "geona",
      branchLabel: "Lựa chọn -거나 / (이)나",
      prompt: "Nếu thời tiết quá nóng hoặc lạnh thì không thể làm việc bên ngoài. (덥다)",
      answer: "날씨가 너무 덥거나 추우면 밖에서 작업할 수 없어요.",
      note: "Tính từ + -거나",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: "g03",
      branch: "geona",
      branchLabel: "Lựa chọn -거나 / (이)나",
      prompt: "Nếu thùng quá to hoặc nặng thì đừng bê một mình. (크다)",
      answer: "상자가 너무 크거나 무거우면 혼자 들지 마세요.",
      note: "Tính từ + -거나",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: "g04",
      branch: "geona",
      branchLabel: "Lựa chọn -거나 / (이)나",
      prompt: "Nếu sợi bị biến màu hoặc nhiễm bẩn thì không thể sử dụng. (변색되다)",
      answer: "원사가 변색되거나 오염되면 사용할 수 없어요.",
      note: "Động từ + -거나",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: "g05",
      branch: "geona",
      branchLabel: "Lựa chọn -거나 / (이)나",
      prompt: "Nếu mở cúc áo bảo hộ hoặc kéo khóa xuống thì nhìn không gọn gàng. (풀다)",
      answer: "작업복 단추를 풀거나 지퍼를 내리면 단정해 보이지 않아요.",
      note: "Động từ + -거나",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: "g06",
      branch: "geona",
      branchLabel: "Lựa chọn -거나 / (이)나",
      prompt: "Nếu bàn làm việc không được dọn gọn gàng thì có thể bị công cụ làm thương tay hoặc chân. (손)",
      answer: "작업대가 정리되어 있지 않으면 공구에 손이나 발을 다칠 수 있어요.",
      note: "Danh từ có 받침 + -이나",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: "g07",
      branch: "geona",
      branchLabel: "Lựa chọn -거나 / (이)나",
      prompt: "Vì trời mưa nên trong nhà chơi bóng bàn thôi đi. (탁구)",
      answer: "비가 오니까 실내에서 탁구나 치자.",
      note: "Danh từ không 받침 + -나",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: "g08",
      branch: "aya",
      branchLabel: "Điều kiện cần -아야/어야/해야",
      prompt: "Phải có quan hệ tốt với đồng nghiệp thì mới có thể có cuộc sống công ty vui vẻ. (좋다)",
      answer: "동료들과 사이가 좋아야 회사 생활을 즐겁게 할 수 있어요.",
      note: "좋다 nguyên âm ㅗ → 좋아야",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: "g09",
      branch: "aya",
      branchLabel: "Điều kiện cần -아야/어야/해야",
      prompt: "Phải khẩn trương làm việc thì mới có thể hoàn thành trước giờ xuất hàng. (서두르다)",
      answer: "작업을 서둘러야 출하 시간 전까지 끝낼 수 있어요.",
      note: "서두르다 bất quy tắc 르 → 서둘러야",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: "g10",
      branch: "aya",
      branchLabel: "Điều kiện cần -아야/어야/해야",
      prompt: "Phải xuất phát bây giờ thì mới không bị muộn đến công ty. (출발하다)",
      answer: "지금 출발해야 회사에 늦지 않을 거예요.",
      note: "하다 → 해야",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: "g11",
      branch: "aya",
      branchLabel: "Điều kiện cần -아야/어야/해야",
      prompt: "Phải trải phẳng vải ra thì vải mới nhuộm đều được. (펴 주다)",
      answer: "원단을 펴 줘야 원단이 고르게 염색돼요.",
      note: "펴 주다 → 펴 줘야",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: "g12",
      branch: "aya",
      branchLabel: "Điều kiện cần -아야/어야/해야",
      prompt: "Máy trộn phải sạch thì mới ra màu mong muốn. (깨끗하다)",
      answer: "혼합기가 깨끗해야 원하는 색이 나와요.",
      note: "하다 → 해야",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: "g13",
      branch: "aya",
      branchLabel: "Điều kiện cần -아야/어야/해야",
      prompt: "Phải chuẩn bị sẵn công việc trước thì mới có thể bắt đầu công việc ngay. (해 놓다)",
      answer: "작업 준비를 미리 해 놓아야 작업을 바로 시작할 수 있어요.",
      note: "놓다 nguyên âm ㅗ → 놓아야",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: "g14",
      branch: "aya",
      branchLabel: "Điều kiện cần -아야/어야/해야",
      prompt: "Phải để dụng cụ về chỗ cũ thì lần sau khi cần mới có thể dễ tìm. (두다)",
      answer: "공구를 제자리에 둬야 다음에 필요할 때 쉽게 찾을 수 있어요.",
      note: "두다 → 둬야",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: "g15",
      branch: "aya",
      branchLabel: "Điều kiện cần -아야/어야/해야",
      prompt: "Phải tìm từ nguyên nhân lỗi thì mới giải quyết được vấn đề. (찾다)",
      answer: "불량의 원인부터 찾아야 문제를 해결할 수 있어요.",
      note: "찾다 nguyên âm ㅏ → 찾아야",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: BẪY CHIA ĐUÔI '-아야 / -어야 / -해야' (14 câu — 3 nút chọn lớn)
  particles: [
    {
      id: 1,
      sentence: "제품이 상자에 잘 ( ? ) 안전해요.",
      hintVi: "담다",
      options: ["-아야", "-어야", "-해야"],
      answer: "-아야",
      explanation: "담다 nguyên âm ㅏ → 담아야."
    },
    {
      id: 2,
      sentence: "동료들과 사이가 ( ? ) 즐겁게 일해요.",
      hintVi: "좋다",
      options: ["-아야", "-어야", "-해야"],
      answer: "-아야",
      explanation: "좋다 nguyên âm ㅗ → 좋아야."
    },
    {
      id: 3,
      sentence: "작업을 ( ? ) 출하 시간 전까지 끝낼 수 있어요.",
      hintVi: "서두르다",
      options: ["-아야", "-어야", "-해야"],
      answer: "-어야",
      explanation: "서두르다 bất quy tắc 르 → 서둘러야."
    },
    {
      id: 4,
      sentence: "지금 ( ? ) 회사에 늦지 않을 거예요.",
      hintVi: "출발하다",
      options: ["-아야", "-어야", "-해야"],
      answer: "-해야",
      explanation: "출발하다 → 출발해야."
    },
    {
      id: 5,
      sentence: "원단을 ( ? ) 고르게 염색돼요.",
      hintVi: "펴 주다",
      options: ["-아야", "-어야", "-해야"],
      answer: "-어야",
      explanation: "펴 주다 → 펴 줘야."
    },
    {
      id: 6,
      sentence: "혼합기가 ( ? ) 원하는 색이 나와요.",
      hintVi: "깨끗하다",
      options: ["-아야", "-어야", "-해야"],
      answer: "-해야",
      explanation: "깨끗하다 → 깨끗해야."
    },
    {
      id: 7,
      sentence: "준비를 미리 해 ( ? ) 바로 시작할 수 있어요.",
      hintVi: "놓다",
      options: ["-아야", "-어야", "-해야"],
      answer: "-아야",
      explanation: "놓다 nguyên âm ㅗ → 놓아야."
    },
    {
      id: 8,
      sentence: "공구를 제자리에 ( ? ) 쉽게 찾을 수 있어요.",
      hintVi: "두다",
      options: ["-아야", "-어야", "-해야"],
      answer: "-어야",
      explanation: "두다 → 둬야."
    },
    {
      id: 9,
      sentence: "불량의 원인부터 ( ? ) 문제를 해결해요.",
      hintVi: "찾다",
      options: ["-아야", "-어야", "-해야"],
      answer: "-아야",
      explanation: "찾다 nguyên âm ㅏ → 찾아야."
    },
    {
      id: 10,
      sentence: "제품을 꼼꼼하게 ( ? ) 출하할 수 있어요.",
      hintVi: "검사하다",
      options: ["-아야", "-어야", "-해야"],
      answer: "-해야",
      explanation: "검사하다 → 검사해야."
    },
    {
      id: 11,
      sentence: "불순물을 ( ? ) 염색이 잘돼요.",
      hintVi: "제거하다",
      options: ["-아야", "-어야", "-해야"],
      answer: "-해야",
      explanation: "제거하다 → 제거해야."
    },
    {
      id: 12,
      sentence: "정확한 도면을 ( ? ) 실수가 없어요.",
      hintVi: "만들다",
      options: ["-아야", "-어야", "-해야"],
      answer: "-어야",
      explanation: "만들다 → 만들어야."
    },
    {
      id: 13,
      sentence: "설명서를 잘 ( ? ) 기계를 다룰 수 있어요.",
      hintVi: "읽다",
      options: ["-아야", "-어야", "-해야"],
      answer: "-어야",
      explanation: "읽다 → 읽어야."
    },
    {
      id: 14,
      sentence: "방청지로 꼼꼼하게 ( ? ) 녹슬지 않아요.",
      hintVi: "싸다",
      options: ["-아야", "-어야", "-해야"],
      answer: "-아야",
      explanation: "싸다 nguyên âm ㅏ → 싸야."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT — phân bổ đều đáp án đúng 2/2/2/2)
  reading: [
    {
      id: 1,
      type: "Chọn nội dung đúng theo tranh (Trang 124)",
      prompt: "다음 그림을 보고 맞는 문장을 고르십시오.",
      svgType: "thermometer",
      passage: "",
      options: [
        "① 스위치를 조절하고 있어요.",
        "② 온도를 측정하고 있어요.",
        "③ 원단을 염색하고 있어요.",
        "④ 원사를 말리고 있어요."
      ],
      correctIndex: 1,
      explanation: "② 온도를 측정하고 있어요. (đang đo nhiệt độ — hình nhiệt kế hiển thị 24.0℃)."
    },
    {
      id: 2,
      type: "Chọn câu đúng cách dùng từ (Trang 124)",
      prompt: "다음 중 밑줄 친 부분이 맞는 문장을 고르십시오.",
      passage: "",
      options: [
        "① 원사 창고의 습도를 <u>조절해요</u>.",
        "② 근무 중에 자주 짜증을 <u>질러요</u>.",
        "③ 날씨가 더우면 넥타이를 <u>잠가요</u>.",
        "④ 작업에 필요한 공구를 <u>데려가요</u>."
      ],
      correctIndex: 0,
      explanation: "① 원사 창고의 습도를 조절해요. (điều chỉnh độ ẩm kho sợi) là cách dùng từ đúng."
    },
    {
      id: 3,
      type: "Điền vào chỗ trống (Trang 124)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "염색 작업을 할 때 원단이 엉키면 염색이 잘되지 않습니다. 그래서 막대기로 저어서 원단을 ( &nbsp;&nbsp;&nbsp;&nbsp; ).",
      options: [
        "① 켜 줘야 합니다",
        "② 잘라 줘야 합니다",
        "③ 펴 줘야 합니다",
        "④ 갈아 줘야 합니다"
      ],
      correctIndex: 2,
      explanation: "③ 펴 줘야 합니다 (phải trải phẳng vải ra) — dùng gậy khuấy để trải phẳng vải thì nhuộm mới đều."
    },
    {
      id: 4,
      type: "Đọc hiểu mô tả công đoạn (Trang 124)",
      prompt: "다음 설명에 해당하는 작업은 무엇입니까?",
      passage: "염색이 끝난 후에 원단을 물로 헹궈서 남아 있는 염료를 제거하는 작업입니다.",
      options: [
        "① 표백 작업",
        "② 세척 작업",
        "③ 도장 작업",
        "④ 건조 작업"
      ],
      correctIndex: 1,
      explanation: "② 세척 작업 (công đoạn giặt/rửa sạch) — sau khi nhuộm xong xả vải bằng nước để loại bỏ thuốc nhuộm còn sót."
    },
    {
      id: 5,
      type: "Đọc hiểu đoạn văn (Trang 124)",
      prompt: "다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "한국의 섬유 산업과 방직 산업은 한국전쟁 이후 경제 재건을 위한 산업화 시기에 시작되었습니다. 그 후 지속적으로 성장하였으며, 2000년대에 이르러 한국의 섬유 산업에 첨단 기술이 도입되면서 기능성 섬유와 같은 고품질의 소재를 생산할 수 있게 되었습니다. 그 결과, 2022년 한국의 섬유 산업은 화학 섬유와 편직물을 중심으로 세계 시장 점유율 6위를 차지하게 되었습니다.",
      options: [
        "① 한국은 기능성 섬유 생산에 필요한 기술을 도입할 예정입니다.",
        "② 한국의 섬유 산업은 2000년대 이전까지 어려움을 겪었습니다.",
        "③ 한국의 화학 섬유와 편직물은 세계 시장 진출을 앞두고 있습니다.",
        "④ 한국의 섬유 산업은 한국의 산업화 시기에 시작됐습니다."
      ],
      correctIndex: 3,
      explanation: "④ đúng — câu đầu đoạn văn nêu rõ ngành sợi và dệt vải Hàn Quốc bắt đầu vào thời kỳ công nghiệp hóa tái thiết kinh tế sau chiến tranh Triều Tiên (산업화 시기에 시작되었습니다).",
      translation: "Ngành công nghiệp sợi và ngành kéo sợi dệt vải của Hàn Quốc bắt đầu vào thời kỳ công nghiệp hóa nhằm tái thiết kinh tế sau Chiến tranh Triều Tiên. Sau đó ngành tiếp tục phát triển bền vững, và bước sang thập niên 2000 khi công nghệ tiên tiến được đưa vào ngành sợi Hàn Quốc thì đã có thể sản xuất các chất liệu chất lượng cao như sợi chức năng. Kết quả là năm 2022, ngành công nghiệp sợi Hàn Quốc tập trung vào sợi hóa học và vải dệt kim đã chiếm vị trí thứ 6 về thị phần thế giới.",
      vocab: [
        { kr: "섬유 산업", vi: "ngành công nghiệp sợi" },
        { kr: "방직 산업", vi: "ngành kéo sợi / dệt vải" },
        { kr: "경제 재건", vi: "tái thiết kinh tế" },
        { kr: "산업화 시기", vi: "thời kỳ công nghiệp hóa" },
        { kr: "지속적으로", vi: "một cách liên tục, bền vững" },
        { kr: "첨단 기술", vi: "công nghệ tiên tiến" },
        { kr: "도입되다", vi: "được du nhập / đưa vào" },
        { kr: "기능성 섬유", vi: "sợi chức năng" },
        { kr: "고품질", vi: "chất lượng cao" },
        { kr: "편직물", vi: "vải dệt kim" },
        { kr: "시장 점유율", vi: "thị phần" }
      ]
    },
    {
      id: 6,
      type: "Câu mở rộng (Ngữ pháp -거나)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "원사가 ( &nbsp;&nbsp;&nbsp;&nbsp; ) 오염되면 사용할 수 없어요.",
      options: [
        "① 변색되이나",
        "② 변색되고자",
        "③ 변색되거나",
        "④ 변색되지만"
      ],
      correctIndex: 2,
      explanation: "③ 변색되거나 (động từ + -거나) — sợi bị biến màu hoặc nhiễm bẩn thì không thể sử dụng."
    },
    {
      id: 7,
      type: "Câu mở rộng (Ngữ pháp -아야/어야/해야)",
      prompt: "다음 중 문법적으로 맞는 문장을 고르십시오.",
      passage: "",
      options: [
        "① 작업을 서두르아야 끝낼 수 있어요.",
        "② 혼합기가 깨끗아야 색이 나와요.",
        "③ 공구를 제자리에 두아야 쉽게 찾아요.",
        "④ 작업을 서둘러야 시간 안에 끝낼 수 있어요."
      ],
      correctIndex: 3,
      explanation: "④ đúng — 서두르다 bất quy tắc 르 → 서둘러야. Sai: ① 서두르아야 → 서둘러야; ② 깨끗아야 → 깨끗해야; ③ 두아야 → 둬야."
    },
    {
      id: 8,
      type: "Câu mở rộng (Từ vựng Bài 41)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "원사는 ( &nbsp;&nbsp;&nbsp;&nbsp; )에 민감해서 직사광선을 피해야 합니다.",
      options: [
        "① 습도",
        "② 두께",
        "③ 압력",
        "④ 중량"
      ],
      correctIndex: 0,
      explanation: "① 습도 (độ ẩm) — sợi rất nhạy cảm với độ ẩm nên phải tránh ánh nắng trực tiếp."
    }
  ]
};
