const LESSON_DATA = {
  meta: {
    lessonNumber: 31,
    titleKr: "복장과 근무 태도",
    titleVi: "Trang phục và thái độ làm việc",
    pdfPath: "./assets/pdf/Dap_an_Bai_31_EPS.pdf",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai31"
  },

  // TAB 1: LUYỆN NGHE TRANG PHỤC & THÁI ĐỘ LÀM VIỆC (12 câu — phân bổ đều đáp án đúng 0/1/2/3)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Cài cúc áo",
      audio: "./assets/audio/q01.mp3",
      transcript: "단추를 잠그다",
      translation: "cài cúc áo",
      answer: "단추를 잠그다",
      options: ["단추를 잠그다", "단추를 풀다", "지퍼를 올리다", "넥타이를 매다"],
      correctIndex: 0,
      explanation: "단추를 잠그다 là cài cúc áo, trái nghĩa với 단추를 풀다 (tháo/cởi cúc áo)."
    },
    {
      id: 2,
      level: "Cấp 1 — Tháo/cởi cúc áo",
      audio: "./assets/audio/q02.mp3",
      transcript: "단추를 풀다",
      translation: "tháo / cởi cúc áo",
      answer: "단추를 풀다",
      options: ["단추를 잠그다", "단추를 풀다", "지퍼를 내리다", "벗다"],
      correctIndex: 1,
      explanation: "단추를 풀다 là tháo/cởi cúc áo."
    },
    {
      id: 3,
      level: "Cấp 1 — Kéo khóa lên",
      audio: "./assets/audio/q03.mp3",
      transcript: "지퍼를 올리다",
      translation: "kéo khóa lên",
      answer: "지퍼를 올리다",
      options: ["지퍼를 내리다", "단추를 잠그다", "지퍼를 올리다", "갈아입다"],
      correctIndex: 2,
      explanation: "지퍼를 올리다 là kéo khóa lên, trái nghĩa với 지퍼를 내리다 (kéo khóa xuống)."
    },
    {
      id: 4,
      level: "Cấp 1 — Kéo khóa xuống",
      audio: "./assets/audio/q04.mp3",
      transcript: "지퍼를 내리다",
      translation: "kéo khóa xuống",
      answer: "지퍼를 내리다",
      options: ["지퍼를 올리다", "넥타이를 풀다", "벗다", "지퍼를 내리다"],
      correctIndex: 3,
      explanation: "지퍼를 내리다 là kéo khóa xuống."
    },
    {
      id: 5,
      level: "Cấp 2 — Thắt cà vạt",
      audio: "./assets/audio/q05.mp3",
      transcript: "넥타이를 매다",
      translation: "thắt cà vạt",
      answer: "넥타이를 매다",
      options: ["넥타이를 매다", "넥타이를 풀다", "단추를 잠그다", "갈아입다"],
      correctIndex: 0,
      explanation: "넥타이를 매다 là thắt cà vạt (không dùng động từ 잠그다)."
    },
    {
      id: 6,
      level: "Cấp 2 — Tháo cà vạt",
      audio: "./assets/audio/q06.mp3",
      transcript: "넥타이를 풀다",
      translation: "tháo cà vạt",
      answer: "넥타이를 풀다",
      options: ["넥타이를 매다", "넥타이를 풀다", "지퍼를 내리다", "벗다"],
      correctIndex: 1,
      explanation: "넥타이를 풀다 là tháo cà vạt."
    },
    {
      id: 7,
      level: "Cấp 2 — Lễ phép",
      audio: "./assets/audio/q07.mp3",
      transcript: "예의가 있다",
      translation: "lễ phép, lịch sự",
      answer: "예의가 있다",
      options: ["예의가 없다", "성실하다", "예의가 있다", "단정하다"],
      correctIndex: 2,
      explanation: "예의가 있다 là lễ phép, lịch sự; trái nghĩa với 예의가 없다 (vô lễ)."
    },
    {
      id: 8,
      level: "Cấp 2 — Vô lễ",
      audio: "./assets/audio/q08.mp3",
      transcript: "예의가 없다",
      translation: "vô lễ, thiếu phép tắc",
      answer: "예의가 없다",
      options: ["예의가 있다", "불쾌하다", "무시하다", "예의가 없다"],
      correctIndex: 3,
      explanation: "예의가 없다 là vô lễ, thiếu phép tắc."
    },
    {
      id: 9,
      level: "Cấp 3 — Nói trống không",
      audio: "./assets/audio/q09.mp3",
      transcript: "반말을 하다",
      translation: "nói trống không",
      answer: "반말을 하다",
      options: ["반말을 하다", "존댓말을 하다", "칭찬하다", "배려하다"],
      correctIndex: 0,
      explanation: "반말을 하다 là nói trống không, trái nghĩa với 존댓말을 하다 (nói kính ngữ)."
    },
    {
      id: 10,
      level: "Cấp 3 — Nói kính ngữ",
      audio: "./assets/audio/q10.mp3",
      transcript: "존댓말을 하다",
      translation: "nói kính ngữ",
      answer: "존댓말을 하다",
      options: ["반말을 하다", "존댓말을 하다", "존중하다", "사과하다"],
      correctIndex: 1,
      explanation: "존댓말을 하다 là nói chuyện dùng kính ngữ."
    },
    {
      id: 11,
      level: "Cấp 3 — Tích cực",
      audio: "./assets/audio/q11.mp3",
      transcript: "긍정적이다",
      translation: "tích cực",
      answer: "긍정적이다",
      options: ["부정적이다", "성실하다", "긍정적이다", "정중하다"],
      correctIndex: 2,
      explanation: "긍정적이다 là có thái độ tích cực, trái nghĩa với 부정적이다 (tiêu cực)."
    },
    {
      id: 12,
      level: "Cấp 3 — Tiêu cực",
      audio: "./assets/audio/q12.mp3",
      transcript: "부정적이다",
      translation: "tiêu cực",
      answer: "부정적이다",
      options: ["긍정적이다", "불쾌하다", "함부로 하다", "부정적이다"],
      correctIndex: 3,
      explanation: "부정적이다 là có thái độ tiêu cực."
    }
  ],

  // TAB 2: FLASHCARD TRANG PHỤC, THÁI ĐỘ & TỪ VỰNG EPS (54 thẻ đơn lẻ; 1 thẻ = 1 từ; KHÔNG phiên âm [...])
  vocab: [
    // Trang phục làm việc (19 thẻ — blue)
    { id: "v01", kr: "작업복", vi: "đồ bảo hộ / đồng phục lao động", group: "Trang phục làm việc", color: "blue", audio: "./assets/audio/v01.mp3" },
    { id: "v02", kr: "유니폼", vi: "đồng phục", group: "Trang phục làm việc", color: "blue", audio: "./assets/audio/v02.mp3" },
    { id: "v03", kr: "정장", vi: "trang phục lịch sự / lễ phục", group: "Trang phục làm việc", color: "blue", audio: "./assets/audio/v03.mp3" },
    { id: "v04", kr: "양복", vi: "bộ vest / âu phục", group: "Trang phục làm việc", color: "blue", audio: "./assets/audio/v04.mp3" },
    { id: "v05", kr: "갈아입다", vi: "thay quần áo", group: "Trang phục làm việc", color: "blue", audio: "./assets/audio/v05.mp3" },
    { id: "v06", kr: "벗다", vi: "cởi ra (quần áo, giày dép)", group: "Trang phục làm việc", color: "blue", audio: "./assets/audio/v06.mp3" },
    { id: "v07", kr: "단추를 잠그다", vi: "cài cúc áo", group: "Trang phục làm việc", color: "blue", audio: "./assets/audio/v07.mp3" },
    { id: "v08", kr: "단추를 풀다", vi: "tháo / cởi cúc áo", group: "Trang phục làm việc", color: "blue", audio: "./assets/audio/v08.mp3" },
    { id: "v09", kr: "지퍼를 올리다", vi: "kéo khóa lên", group: "Trang phục làm việc", color: "blue", audio: "./assets/audio/v09.mp3" },
    { id: "v10", kr: "지퍼를 내리다", vi: "kéo khóa xuống", group: "Trang phục làm việc", color: "blue", audio: "./assets/audio/v10.mp3" },
    { id: "v11", kr: "넥타이를 매다", vi: "thắt cà vạt", group: "Trang phục làm việc", color: "blue", audio: "./assets/audio/v11.mp3" },
    { id: "v12", kr: "넥타이를 풀다", vi: "tháo cà vạt", group: "Trang phục làm việc", color: "blue", audio: "./assets/audio/v12.mp3" },
    { id: "v13", kr: "단정하다", vi: "gọn gàng, chỉnh tề", group: "Trang phục làm việc", color: "blue", audio: "./assets/audio/v13.mp3" },
    { id: "v14", kr: "새", vi: "mới", group: "Trang phục làm việc", color: "blue", audio: "./assets/audio/v14.mp3" },
    { id: "v15", kr: "예전", vi: "cũ / trước đây", group: "Trang phục làm việc", color: "blue", audio: "./assets/audio/v15.mp3" },
    { id: "v16", kr: "그렇다", vi: "như vậy", group: "Trang phục làm việc", color: "blue", audio: "./assets/audio/v16.mp3" },
    { id: "v17", kr: "작업하다", vi: "làm việc", group: "Trang phục làm việc", color: "blue", audio: "./assets/audio/v17.mp3" },
    { id: "v18", kr: "안전하다", vi: "an toàn", group: "Trang phục làm việc", color: "blue", audio: "./assets/audio/v18.mp3" },
    { id: "v19", kr: "익숙해지다", vi: "trở nên quen thuộc", group: "Trang phục làm việc", color: "blue", audio: "./assets/audio/v19.mp3" },

    // Thái độ làm việc (23 thẻ — green)
    { id: "v20", kr: "예의가 있다", vi: "lễ phép", group: "Thái độ làm việc", color: "green", audio: "./assets/audio/v20.mp3" },
    { id: "v21", kr: "예의가 없다", vi: "vô lễ", group: "Thái độ làm việc", color: "green", audio: "./assets/audio/v21.mp3" },
    { id: "v22", kr: "반말을 하다", vi: "nói trống không", group: "Thái độ làm việc", color: "green", audio: "./assets/audio/v22.mp3" },
    { id: "v23", kr: "존댓말을 하다", vi: "nói kính ngữ", group: "Thái độ làm việc", color: "green", audio: "./assets/audio/v23.mp3" },
    { id: "v24", kr: "칭찬하다", vi: "khen ngợi", group: "Thái độ làm việc", color: "green", audio: "./assets/audio/v24.mp3" },
    { id: "v25", kr: "존중하다", vi: "tôn trọng", group: "Thái độ làm việc", color: "green", audio: "./assets/audio/v25.mp3" },
    { id: "v26", kr: "배려하다", vi: "quan tâm, nhường nhịn", group: "Thái độ làm việc", color: "green", audio: "./assets/audio/v26.mp3" },
    { id: "v27", kr: "성실하다", vi: "chăm chỉ, chân thành", group: "Thái độ làm việc", color: "green", audio: "./assets/audio/v27.mp3" },
    { id: "v28", kr: "긍정적이다", vi: "tích cực", group: "Thái độ làm việc", color: "green", audio: "./assets/audio/v28.mp3" },
    { id: "v29", kr: "부정적이다", vi: "tiêu cực", group: "Thái độ làm việc", color: "green", audio: "./assets/audio/v29.mp3" },
    { id: "v30", kr: "함부로 하다", vi: "làm bừa, đối xử tùy tiện", group: "Thái độ làm việc", color: "green", audio: "./assets/audio/v30.mp3" },
    { id: "v31", kr: "피해를 주다", vi: "gây hại, làm phiền", group: "Thái độ làm việc", color: "green", audio: "./assets/audio/v31.mp3" },
    { id: "v32", kr: "무시하다", vi: "phớt lờ, coi thường", group: "Thái độ làm việc", color: "green", audio: "./assets/audio/v32.mp3" },
    { id: "v33", kr: "불쾌하다", vi: "khó chịu, không vui", group: "Thái độ làm việc", color: "green", audio: "./assets/audio/v33.mp3" },
    { id: "v34", kr: "서로", vi: "lẫn nhau", group: "Thái độ làm việc", color: "green", audio: "./assets/audio/v34.mp3" },
    { id: "v35", kr: "의견", vi: "ý kiến", group: "Thái độ làm việc", color: "green", audio: "./assets/audio/v35.mp3" },
    { id: "v36", kr: "사용하다", vi: "sử dụng", group: "Thái độ làm việc", color: "green", audio: "./assets/audio/v36.mp3" },
    { id: "v37", kr: "공장", vi: "nhà máy, xưởng", group: "Thái độ làm việc", color: "green", audio: "./assets/audio/v37.mp3" },
    { id: "v38", kr: "공장장", vi: "quản đốc / giám đốc nhà máy", group: "Thái độ làm việc", color: "green", audio: "./assets/audio/v38.mp3" },
    { id: "v39", kr: "다행", vi: "may mắn", group: "Thái độ làm việc", color: "green", audio: "./assets/audio/v39.mp3" },
    { id: "v40", kr: "참", vi: "thật sự, rất", group: "Thái độ làm việc", color: "green", audio: "./assets/audio/v40.mp3" },
    { id: "v41", kr: "항상", vi: "luôn luôn", group: "Thái độ làm việc", color: "green", audio: "./assets/audio/v41.mp3" },
    { id: "v42", kr: "앞으로", vi: "sau này, từ nay về sau", group: "Thái độ làm việc", color: "green", audio: "./assets/audio/v42.mp3" },

    // Từ vựng EPS bổ sung (12 thẻ — orange)
    { id: "v43", kr: "복장", vi: "trang phục", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v43.mp3" },
    { id: "v44", kr: "근무 태도", vi: "thái độ làm việc", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v44.mp3" },
    { id: "v45", kr: "직위", vi: "chức vụ, vị trí", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v45.mp3" },
    { id: "v46", kr: "직책", vi: "chức trách", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v46.mp3" },
    { id: "v47", kr: "호칭", vi: "cách xưng hô, danh xưng", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v47.mp3" },
    { id: "v48", kr: "직장 상사", vi: "cấp trên ở nơi làm việc", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v48.mp3" },
    { id: "v49", kr: "후배", vi: "hậu bối, người vào làm sau", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v49.mp3" },
    { id: "v50", kr: "선배님", vi: "tiền bối, anh/chị đi trước", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v50.mp3" },
    { id: "v51", kr: "정중하다", vi: "lịch sự, trang trọng", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v51.mp3" },
    { id: "v52", kr: "바람직하다", vi: "đúng đắn, đáng khích lệ", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v52.mp3" },
    { id: "v53", kr: "친근함", vi: "sự thân thiện, gần gũi", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v53.mp3" },
    { id: "v54", kr: "사과", vi: "lời xin lỗi", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v54.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-아/어 보이다' & '-게' (15 thẻ — MẶT TRƯỚC KHÔNG GHI QUY TẮC NGỮ PHÁP)
  grammar: [
    {
      id: "g01",
      branch: "boida",
      branchLabel: "Trông có vẻ -아/어 보이다",
      prompt: "Tâm trạng trông có vẻ tốt nhỉ. (좋다)",
      answer: "기분이 좋아 보여요.",
      note: "좋다 có nguyên âm ㅗ → + 아 보여요.",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: "g02",
      branch: "boida",
      branchLabel: "Trông có vẻ -아/어 보이다",
      prompt: "Món bulgogi trông rất ngon. (맛있다)",
      answer: "불고기가 아주 맛있어 보여요.",
      note: "맛있다 có nguyên âm ㅣ → + 어 보여요.",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: "g03",
      branch: "boida",
      branchLabel: "Trông có vẻ -아/어 보이다",
      prompt: "Jinsu trông có vẻ rất mệt mỏi. (피곤하다)",
      answer: "진수 씨가 너무 피곤해 보여요.",
      note: "Đuôi 하다 → 해 보여요.",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: "g04",
      branch: "boida",
      branchLabel: "Trông có vẻ -아/어 보이다",
      prompt: "Cái thùng trông có vẻ nặng, tôi khiêng giúp nhé? (무겁다)",
      answer: "상자가 무거워 보여요. 같이 들어 줄까요?",
      note: "무겁다 bất quy tắc ㅂ đổi thành 우 → 무거워 보여요.",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: "g05",
      branch: "boida",
      branchLabel: "Trông có vẻ -아/어 보이다",
      prompt: "Jaya trông có vẻ không khỏe/bị ốm. (아프다)",
      answer: "자야 씨가 아파 보여요.",
      note: "아프다 lược ㅡ gặp 아 → 아파 보여요.",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: "g06",
      branch: "boida",
      branchLabel: "Trông có vẻ -아/어 보이다",
      prompt: "Đồ bảo hộ trông hơi chật một chút. (작다)",
      answer: "작업복이 좀 작아 보여요.",
      note: "작다 có nguyên âm ㅏ → + 아 보여요.",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: "g07",
      branch: "boida",
      branchLabel: "Trông có vẻ -아/어 보이다",
      prompt: "Dọn bớt đồ không dùng nên phòng trông rộng rãi. (넓다)",
      answer: "안 쓰는 물건을 치우니까 방이 넓어 보여요.",
      note: "넓다 có nguyên âm ㅓ → + 어 보여요.",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: "g08",
      branch: "boida",
      branchLabel: "Trông có vẻ -아/어 보이다",
      prompt: "Cài cúc áo vào trông rất gọn gàng. (단정하다)",
      answer: "단추를 잠그니까 단정해 보여요.",
      note: "Đuôi 하다 → 해 보여요.",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: "g09",
      branch: "ge",
      branchLabel: "Phó từ hóa -게",
      prompt: "Carlo lúc nào cũng làm việc chăm chỉ. (성실하다)",
      answer: "칼로 씨는 항상 성실하게 일하네요.",
      note: "Gắn -게 trực tiếp sau tính từ.",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: "g10",
      branch: "ge",
      branchLabel: "Phó từ hóa -게",
      prompt: "Vì đói nên tôi ăn trưa rất ngon miệng. (맛있다)",
      answer: "배가 고파서 점심을 아주 맛있게 먹었어요.",
      note: "Gắn -게 sau 맛있다.",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: "g11",
      branch: "ge",
      branchLabel: "Phó từ hóa -게",
      prompt: "Vì trời nóng nên tôi đã cắt tóc ngắn. (짧다)",
      answer: "날씨가 더워서 머리를 짧게 잘랐어요.",
      note: "Gắn -게 sau 짧다.",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: "g12",
      branch: "ge",
      branchLabel: "Phó từ hóa -게",
      prompt: "Carlo kể chuyện rất thú vị. (재미있다)",
      answer: "칼로 씨는 이야기를 재미있게 해요.",
      note: "Gắn -게 sau 재미있다.",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: "g13",
      branch: "ge",
      branchLabel: "Phó từ hóa -게",
      prompt: "Madhu lúc nào cũng ăn mặc gọn gàng. (단정하다)",
      answer: "마두 씨는 항상 옷을 단정하게 입어요.",
      note: "Gắn -게 sau 단정하다.",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: "g14",
      branch: "ge",
      branchLabel: "Phó từ hóa -게",
      prompt: "Ra chợ có thể mua quần áo rẻ. (싸다)",
      answer: "시장에 가면 옷을 싸게 살 수 있어요.",
      note: "Gắn -게 sau 싸다.",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: "g15",
      branch: "ge",
      branchLabel: "Phó từ hóa -게",
      prompt: "Tôi đã mặc quần áo ấm rồi. (따뜻하다)",
      answer: "옷을 따뜻하게 입었어요.",
      note: "Gắn -게 sau 따뜻하다.",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: BẪY CHIA ĐUÔI '-아/어/해 보이다' (14 câu — 3 nút chọn lớn)
  particles: [
    {
      id: 1,
      sentence: "오늘 기분이 정말 ( ? ).",
      hintVi: "좋다",
      options: ["-아 보여요", "-어 보여요", "-해 보여요"],
      answer: "-아 보여요",
      explanation: "좋다 có nguyên âm ㅗ → 좋아 보여요."
    },
    {
      id: 2,
      sentence: "작업복이 좀 ( ? ).",
      hintVi: "작다",
      options: ["-아 보여요", "-어 보여요", "-해 보여요"],
      answer: "-아 보여요",
      explanation: "작다 có nguyên âm ㅏ → 작아 보여요."
    },
    {
      id: 3,
      sentence: "불고기가 아주 ( ? ).",
      hintVi: "맛있다",
      options: ["-아 보여요", "-어 보여요", "-해 보여요"],
      answer: "-어 보여요",
      explanation: "맛있다 có nguyên âm ㅣ → 맛있어 보여요."
    },
    {
      id: 4,
      sentence: "단추를 잠그니까 ( ? ).",
      hintVi: "단정하다",
      options: ["-아 보여요", "-어 보여요", "-해 보여요"],
      answer: "-해 보여요",
      explanation: "단정하다 → 단정해 보여요."
    },
    {
      id: 5,
      sentence: "방을 치우니까 아주 ( ? ).",
      hintVi: "넓다",
      options: ["-아 보여요", "-어 보여요", "-해 보여요"],
      answer: "-어 보여요",
      explanation: "넓다 có nguyên âm ㅓ → 넓어 보여요."
    },
    {
      id: 6,
      sentence: "어제 늦게 자서 너무 ( ? ).",
      hintVi: "피곤하다",
      options: ["-아 보여요", "-어 보여요", "-해 보여요"],
      answer: "-해 보여요",
      explanation: "피곤하다 → 피곤해 보여요."
    },
    {
      id: 7,
      sentence: "상자가 많이 ( ? ).",
      hintVi: "무겁다",
      options: ["-아 보여요", "-어 보여요", "-해 보여요"],
      answer: "-어 보여요",
      explanation: "무겁다 bất quy tắc ㅂ → 무거워 보여요."
    },
    {
      id: 8,
      sentence: "감기에 걸려서 얼굴이 ( ? ).",
      hintVi: "아프다",
      options: ["-아 보여요", "-어 보여요", "-해 보여요"],
      answer: "-아 보여요",
      explanation: "아프다 lược ㅡ → 아파 보여요."
    },
    {
      id: 9,
      sentence: "이 의자가 아주 ( ? ).",
      hintVi: "편하다",
      options: ["-아 보여요", "-어 보여요", "-해 보여요"],
      answer: "-해 보여요",
      explanation: "편하다 → 편해 보여요."
    },
    {
      id: 10,
      sentence: "새 유니폼이 파란색이라서 ( ? ).",
      hintVi: "시원하다",
      options: ["-아 보여요", "-어 보여요", "-해 보여요"],
      answer: "-해 보여요",
      explanation: "시원하다 → 시원해 보여요."
    },
    {
      id: 11,
      sentence: "가방이 좀 ( ? ).",
      hintVi: "크다",
      options: ["-아 보여요", "-어 보여요", "-해 보여요"],
      answer: "-어 보여요",
      explanation: "크다 lược ㅡ → 커 보여요."
    },
    {
      id: 12,
      sentence: "요즘 일이 많아서 ( ? ).",
      hintVi: "바쁘다",
      options: ["-아 보여요", "-어 보여요", "-해 보여요"],
      answer: "-아 보여요",
      explanation: "바쁘다 lược ㅡ → 바빠 보여요."
    },
    {
      id: 13,
      sentence: "작업복이 하얀색이라서 ( ? ).",
      hintVi: "깔끔하다",
      options: ["-아 보여요", "-어 보여요", "-해 보여요"],
      answer: "-해 보여요",
      explanation: "깔끔하다 → 깔끔해 보여요."
    },
    {
      id: 14,
      sentence: "그 신발은 좀 ( ? ).",
      hintVi: "불편하다",
      options: ["-아 보여요", "-어 보여요", "-해 보여요"],
      answer: "-해 보여요",
      explanation: "불편하다 → 불편해 보여요."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      type: "Từ trái nghĩa (Trang 24)",
      prompt: "다음 단어의 반대말을 고르십시오.<br/><strong>잠그다</strong>",
      passage: "",
      options: [
        "① 벗다",
        "② 풀다",
        "③ 올리다",
        "④ 내리다"
      ],
      correctIndex: 1,
      explanation: "② 풀다 (tháo/cởi cúc) là từ trái nghĩa với 잠그다 (cài cúc)."
    },
    {
      id: 2,
      type: "Chọn câu ĐÚNG cách dùng từ vựng (Trang 24)",
      prompt: "다음 중 밑줄 친 표현이 맞는 문장을 고르십시오.",
      passage: "",
      options: [
        "① 셔츠를 입고 넥타이를 잠갔어요.",
        "② 작업복이 불편해서 지퍼를 맸어요.",
        "③ 출근한 후에 유니폼으로 내렸어요.",
        "④ 날씨가 더워서 작업복 단추를 풀었어요."
      ],
      correctIndex: 3,
      explanation: "④ đúng — 단추를 풀다 = tháo cúc áo. (① 넥타이를 매다; ② 지퍼를 내리다/올리다; ③ 유니폼으로 갈아입다)."
    },
    {
      id: 3,
      type: "Điền vào chỗ trống (Trang 24)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "어제 공장장님께서 항상 성실하게 일한다고 ( ____ )을/를 해 주셨습니다. 그 말을 들으니까 기분이 좋았습니다. 앞으로 더 열심히 일할 겁니다.",
      options: [
        "① 사과",
        "② 축하",
        "③ 칭찬",
        "④ 인사"
      ],
      correctIndex: 2,
      explanation: "③ 칭찬 (lời khen ngợi) đúng — nghe lời khen vì luôn làm việc chăm chỉ nên thấy vui và muốn cố gắng hơn."
    },
    {
      id: 4,
      type: "Điền vào chỗ trống (Trang 24)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "작업장에서 일할 때는 항상 작업복을 입어야 합니다. 그래서 출근한 후에 바로 작업복으로 ( ____ ) 일을 시작합니다.",
      options: [
        "① 만들고",
        "② 부르고",
        "③ 갈아입고",
        "④ 건너가고"
      ],
      correctIndex: 2,
      explanation: "③ 갈아입고 đúng — thay sang đồ bảo hộ rồi bắt đầu làm việc."
    },
    {
      id: 5,
      type: "Đọc hiểu đoạn văn (Trang 24 — nguyên văn)",
      prompt: "다음 글의 내용과 같은 것을 고르십시오.",
      passage: "한국에서는 직장 상사에게 '반장님'처럼 직책 다음에 '-님'을 붙여 부릅니다. 만약 '과장님'이 여러 명이라면 구분을 위해 '김 과장님', '이민주 과장님'과 같이 이름이나 성을 붙여 부르면 됩니다. 동료나 후배를 부를 때는 이름 뒤에 '씨'를 붙여서 '진수 씨', '유진 씨'처럼 부릅니다. 친한 동료일 경우 직장 밖에서 '형', '누나'와 같은 가족 호칭을 써서 부르기도 합니다.",
      vocab: [
        { kr: "직장 상사", vi: "cấp trên ở nơi làm việc" },
        { kr: "직책", vi: "chức trách, chức vụ" },
        { kr: "구분", vi: "sự phân biệt" },
        { kr: "성", vi: "họ (của tên người)" },
        { kr: "동료", vi: "đồng nghiệp" },
        { kr: "후배", vi: "hậu bối, người vào làm sau" },
        { kr: "가족 호칭", vi: "cách xưng hô như trong gia đình (anh, chị...)" }
      ],
      translation: "Ở Hàn Quốc, khi gọi cấp trên ở nơi làm việc thì gắn '-님' sau chức trách như '반장님' (tổ trưởng). Nếu có nhiều '과장님' (trưởng phòng) thì để phân biệt có thể gắn thêm tên hoặc họ vào trước như '김 과장님', '이민주 과장님'. Khi gọi đồng nghiệp hoặc hậu bối thì gắn '씨' sau tên như '진수 씨', '유진 씨'. Trường hợp là đồng nghiệp thân thiết, ngoài nơi làm việc người ta cũng dùng cách xưng hô như trong gia đình như '형' (anh), '누나' (chị).",
      options: [
        "① 상사를 부를 때는 이름 뒤에 '씨'를 붙여 부릅니다.",
        "② 동료나 후배에게는 직책에 '-님'을 붙여 부릅니다.",
        "③ 친한 사이일 경우 가족 호칭을 사용하지 않습니다.",
        "④ 같은 직책인 사람이 여러 명이면 직책 앞에 성을 붙여 부릅니다."
      ],
      correctIndex: 3,
      explanation: "④ đúng — khớp nguyên văn: 만약 '과장님'이 여러 명이라면 구분을 위해 '김 과장님', '이민주 과장님'과 같이 이름이나 성을 붙여 부르면 됩니다."
    },
    {
      id: 6,
      type: "Điền vào chỗ trống (Mở rộng)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "마두 씨는 항상 옷을 ( ____ ) 입습니다. 그래서 아주 단정해 보입니다.",
      options: [
        "① 단정하게",
        "② 단정하고",
        "③ 단정하면",
        "④ 단정하러"
      ],
      correctIndex: 0,
      explanation: "① 단정하게 đúng — phó từ hóa -게 (mặc quần áo gọn gàng)."
    },
    {
      id: 7,
      type: "Chọn câu ĐÚNG ngữ pháp (Mở rộng)",
      prompt: "다음 중 문법적으로 맞는 문장을 고르십시오.",
      passage: "",
      options: [
        "① 상자가 너무 무거워 보여요.",
        "② 상자가 너무 무겁아 보여요.",
        "③ 마두 씨는 항상 성실하아 일해요.",
        "④ 불고기가 맛있아 보여요."
      ],
      correctIndex: 0,
      explanation: "① đúng — 무겁다 bất quy tắc ㅂ → 무거워 보여요. (③ 성실하게; ④ 맛있어 보여요)."
    },
    {
      id: 8,
      type: "Điền vào chỗ trống (Mở rộng)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "일하고 있는 동료에게 ( ____ ) 안 됩니다. 항상 서로 배려하고 존중해야 합니다.",
      options: [
        "① 피해를 주면",
        "② 칭찬하면",
        "③ 존중하면",
        "④ 배려하면"
      ],
      correctIndex: 0,
      explanation: "① 피해를 주면 đúng — không được gây phiền/ảnh hưởng xấu cho đồng nghiệp đang làm việc."
    }
  ]
};
