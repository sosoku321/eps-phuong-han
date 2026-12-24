const LESSON_DATA = {
  meta: {
    lessonNumber: 34,
    titleKr: "성희롱 및 성추행 예방",
    titleVi: "Phòng chống quấy rối & xâm hại tình dục",
    pdfPath: "./assets/pdf/Dap_an_Bai_34_EPS.pdf",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai34"
  },

  // TAB 1: LUYỆN NGHE PHÒNG CHỐNG QUẤY RỐI & XỬ LÝ (12 câu — phân bổ đều đáp án đúng 0/1/2/3)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Thủ phạm",
      audio: "./assets/audio/q01.mp3",
      transcript: "가해자",
      translation: "thủ phạm / người gây hại",
      answer: "가해자",
      options: ["가해자", "피해자", "증인", "증거"],
      correctIndex: 0,
      explanation: "가해자 là thủ phạm / người gây hại, trái nghĩa với 피해자 (nạn nhân)."
    },
    {
      id: 2,
      level: "Cấp 1 — Nạn nhân",
      audio: "./assets/audio/q02.mp3",
      transcript: "피해자",
      translation: "nạn nhân",
      answer: "피해자",
      options: ["가해자", "피해자", "증인", "상사"],
      correctIndex: 1,
      explanation: "피해자 là nạn nhân bị quấy rối hoặc gây hại."
    },
    {
      id: 3,
      level: "Cấp 1 — Bằng chứng",
      audio: "./assets/audio/q03.mp3",
      transcript: "증거",
      translation: "bằng chứng",
      answer: "증거",
      options: ["증인", "경고", "증거", "감봉"],
      correctIndex: 2,
      explanation: "증거 là bằng chứng (để trình báo), khác với 증인 (nhân chứng)."
    },
    {
      id: 4,
      level: "Cấp 1 — Nhân chứng",
      audio: "./assets/audio/q04.mp3",
      transcript: "증인",
      translation: "nhân chứng",
      answer: "증인",
      options: ["증거", "피해자", "가해자", "증인"],
      correctIndex: 3,
      explanation: "증인 là nhân chứng (người chứng kiến sự việc)."
    },
    {
      id: 5,
      level: "Cấp 2 — Cảm giác khó chịu",
      audio: "./assets/audio/q05.mp3",
      transcript: "불쾌감",
      translation: "cảm giác khó chịu",
      answer: "불쾌감",
      options: ["불쾌감", "수치심", "거부감", "굴욕감"],
      correctIndex: 0,
      explanation: "불쾌감 là cảm giác khó chịu, bực bội khi nghe/thấy điều không đúng mực."
    },
    {
      id: 6,
      level: "Cấp 2 — Cảm giác xấu hổ",
      audio: "./assets/audio/q06.mp3",
      transcript: "수치심",
      translation: "cảm giác xấu hổ, nhục nhã",
      answer: "수치심",
      options: ["불쾌감", "수치심", "거부감", "유대감"],
      correctIndex: 1,
      explanation: "수치심 là cảm giác xấu hổ, nhục nhã."
    },
    {
      id: 7,
      level: "Cấp 2 — Cảm giác bài xích",
      audio: "./assets/audio/q07.mp3",
      transcript: "거부감",
      translation: "cảm giác khó chịu, bài xích",
      answer: "거부감",
      options: ["불쾌감", "수치심", "거부감", "친근함"],
      correctIndex: 2,
      explanation: "거부감 là cảm giác bài xích, khó chịu và không muốn tiếp nhận."
    },
    {
      id: 8,
      level: "Cấp 2 — Lời đùa nhạy cảm",
      audio: "./assets/audio/q08.mp3",
      transcript: "성적 농담",
      translation: "lời đùa nhạy cảm về tình dục",
      answer: "성적 농담",
      options: ["음담패설", "음란물", "신체 접촉", "성적 농담"],
      correctIndex: 3,
      explanation: "성적 농담 là lời đùa nhạy cảm về tình dục."
    },
    {
      id: 9,
      level: "Cấp 3 — Lời nói tục tĩu",
      audio: "./assets/audio/q09.mp3",
      transcript: "음담패설",
      translation: "lời nói tục tĩu, dâm ô",
      answer: "음담패설",
      options: ["음담패설", "성적 농담", "음란물", "성차별적 언어"],
      correctIndex: 0,
      explanation: "음담패설 là lời nói tục tĩu, dâm ô."
    },
    {
      id: 10,
      level: "Cấp 3 — Ấn phẩm khiêu dâm",
      audio: "./assets/audio/q10.mp3",
      transcript: "음란물",
      translation: "ấn phẩm, hình ảnh khiêu dâm",
      answer: "음란물",
      options: ["음담패설", "음란물", "성적 농담", "성범죄"],
      correctIndex: 1,
      explanation: "음란물 là ấn phẩm, hình ảnh hoặc video khiêu dâm."
    },
    {
      id: 11,
      level: "Cấp 3 — Trình báo",
      audio: "./assets/audio/q11.mp3",
      transcript: "신고하다",
      translation: "khai báo, trình báo",
      answer: "신고하다",
      options: ["요구하다", "보호하다", "신고하다", "강요하다"],
      correctIndex: 2,
      explanation: "신고하다 là khai báo, trình báo sự việc với cơ quan chức năng hoặc công ty."
    },
    {
      id: 12,
      level: "Cấp 3 — Yêu cầu",
      audio: "./assets/audio/q12.mp3",
      transcript: "요구하다",
      translation: "yêu cầu",
      answer: "요구하다",
      options: ["신고하다", "사과하다", "조심하다", "요구하다"],
      correctIndex: 3,
      explanation: "요구하다 là yêu cầu (ví dụ: yêu cầu xin lỗi)."
    }
  ],

  // TAB 2: FLASHCARD TỪ VỰNG (52 thẻ đơn lẻ: 1 thẻ = 1 từ; không phiên âm [...])
  vocab: [
    // Nhóm 1: Quấy rối tình dục (blue — 20 thẻ)
    { id: 1, kr: "불쾌감", vi: "cảm giác khó chịu", group: "Quấy rối tình dục", color: "blue", audio: "./assets/audio/v01.mp3" },
    { id: 2, kr: "수치심", vi: "cảm giác xấu hổ, nhục nhã", group: "Quấy rối tình dục", color: "blue", audio: "./assets/audio/v02.mp3" },
    { id: 3, kr: "거부감", vi: "cảm giác khó chịu, bài xích", group: "Quấy rối tình dục", color: "blue", audio: "./assets/audio/v03.mp3" },
    { id: 4, kr: "성적 농담", vi: "lời đùa nhạy cảm về tình dục", group: "Quấy rối tình dục", color: "blue", audio: "./assets/audio/v04.mp3" },
    { id: 5, kr: "성차별적 언어", vi: "ngôn ngữ phân biệt giới tính", group: "Quấy rối tình dục", color: "blue", audio: "./assets/audio/v05.mp3" },
    { id: 6, kr: "성희롱", vi: "quấy rối tình dục", group: "Quấy rối tình dục", color: "blue", audio: "./assets/audio/v06.mp3" },
    { id: 7, kr: "신체 접촉", vi: "đụng chạm cơ thể", group: "Quấy rối tình dục", color: "blue", audio: "./assets/audio/v07.mp3" },
    { id: 8, kr: "음담패설", vi: "lời nói tục tĩu, dâm ô", group: "Quấy rối tình dục", color: "blue", audio: "./assets/audio/v08.mp3" },
    { id: 9, kr: "음란물", vi: "ấn phẩm / hình ảnh khiêu dâm", group: "Quấy rối tình dục", color: "blue", audio: "./assets/audio/v09.mp3" },
    { id: 10, kr: "느끼다", vi: "cảm thấy", group: "Quấy rối tình dục", color: "blue", audio: "./assets/audio/v10.mp3" },
    { id: 11, kr: "상대방", vi: "đối phương", group: "Quấy rối tình dục", color: "blue", audio: "./assets/audio/v11.mp3" },
    { id: 12, kr: "심하다", vi: "nghiêm trọng, quá mức", group: "Quấy rối tình dục", color: "blue", audio: "./assets/audio/v12.mp3" },
    { id: 13, kr: "아까", vi: "lúc nãy", group: "Quấy rối tình dục", color: "blue", audio: "./assets/audio/v13.mp3" },
    { id: 14, kr: "표정", vi: "nét mặt, biểu cảm", group: "Quấy rối tình dục", color: "blue", audio: "./assets/audio/v14.mp3" },
    { id: 15, kr: "깜짝", vi: "giật mình", group: "Quấy rối tình dục", color: "blue", audio: "./assets/audio/v15.mp3" },
    { id: 16, kr: "놀라다", vi: "ngạc nhiên, hốt hoảng", group: "Quấy rối tình dục", color: "blue", audio: "./assets/audio/v16.mp3" },
    { id: 17, kr: "의도", vi: "ý định", group: "Quấy rối tình dục", color: "blue", audio: "./assets/audio/v17.mp3" },
    { id: 18, kr: "예민하다", vi: "nhạy cảm", group: "Quấy rối tình dục", color: "blue", audio: "./assets/audio/v18.mp3" },
    { id: 19, kr: "문제", vi: "vấn đề", group: "Quấy rối tình dục", color: "blue", audio: "./assets/audio/v19.mp3" },
    { id: 20, kr: "조심하다", vi: "cẩn thận", group: "Quấy rối tình dục", color: "blue", audio: "./assets/audio/v20.mp3" },

    // Nhóm 2: Phòng chống & Xử lý (green — 20 thẻ)
    { id: 21, kr: "성 인지 감수성", vi: "nhận thức nhạy cảm về giới", group: "Phòng chống & Xử lý", color: "green", audio: "./assets/audio/v21.mp3" },
    { id: 22, kr: "양성평등", vi: "bình đẳng giới", group: "Phòng chống & Xử lý", color: "green", audio: "./assets/audio/v22.mp3" },
    { id: 23, kr: "성별 차이", vi: "sự khác biệt giới tính", group: "Phòng chống & Xử lý", color: "green", audio: "./assets/audio/v23.mp3" },
    { id: 24, kr: "가해자", vi: "thủ phạm / người gây hại", group: "Phòng chống & Xử lý", color: "green", audio: "./assets/audio/v24.mp3" },
    { id: 25, kr: "피해자", vi: "nạn nhân", group: "Phòng chống & Xử lý", color: "green", audio: "./assets/audio/v25.mp3" },
    { id: 26, kr: "증거", vi: "bằng chứng", group: "Phòng chống & Xử lý", color: "green", audio: "./assets/audio/v26.mp3" },
    { id: 27, kr: "증인", vi: "nhân chứng", group: "Phòng chống & Xử lý", color: "green", audio: "./assets/audio/v27.mp3" },
    { id: 28, kr: "의사를 표현하다", vi: "bày tỏ ý kiến / thái độ", group: "Phòng chống & Xử lý", color: "green", audio: "./assets/audio/v28.mp3" },
    { id: 29, kr: "신고하다", vi: "khai báo, trình báo", group: "Phòng chống & Xử lý", color: "green", audio: "./assets/audio/v29.mp3" },
    { id: 30, kr: "요구하다", vi: "yêu cầu", group: "Phòng chống & Xử lý", color: "green", audio: "./assets/audio/v30.mp3" },
    { id: 31, kr: "발생하다", vi: "xảy ra, phát sinh", group: "Phòng chống & Xử lý", color: "green", audio: "./assets/audio/v31.mp3" },
    { id: 32, kr: "이해하다", vi: "hiểu", group: "Phòng chống & Xử lý", color: "green", audio: "./assets/audio/v32.mp3" },
    { id: 33, kr: "행동하다", vi: "hành động", group: "Phòng chống & Xử lý", color: "green", audio: "./assets/audio/v33.mp3" },
    { id: 34, kr: "상황", vi: "tình huống", group: "Phòng chống & Xử lý", color: "green", audio: "./assets/audio/v34.mp3" },
    { id: 35, kr: "알아차리다", vi: "nhận ra", group: "Phòng chống & Xử lý", color: "green", audio: "./assets/audio/v35.mp3" },
    { id: 36, kr: "분명하다", vi: "rõ ràng", group: "Phòng chống & Xử lý", color: "green", audio: "./assets/audio/v36.mp3" },
    { id: 37, kr: "당하다", vi: "bị, chịu (điều không hay)", group: "Phòng chống & Xử lý", color: "green", audio: "./assets/audio/v37.mp3" },
    { id: 38, kr: "확보하다", vi: "thu thập, bảo đảm", group: "Phòng chống & Xử lý", color: "green", audio: "./assets/audio/v38.mp3" },
    { id: 39, kr: "성범죄", vi: "tội phạm tình dục", group: "Phòng chống & Xử lý", color: "green", audio: "./assets/audio/v39.mp3" },
    { id: 40, kr: "성추행", vi: "xâm hại tình dục", group: "Phòng chống & Xử lý", color: "green", audio: "./assets/audio/v40.mp3" },

    // Nhóm 3: Từ vựng EPS bổ sung (orange — 12 thẻ)
    { id: 41, kr: "예방 교육", vi: "buổi tập huấn phòng ngừa", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v41.mp3" },
    { id: 42, kr: "굴욕감", vi: "cảm giác nhục nhã, bị sỉ nhục", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v42.mp3" },
    { id: 43, kr: "불이익", vi: "sự bất lợi, thiệt thòi", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v43.mp3" },
    { id: 44, kr: "강요하다", vi: "ép buộc, cưỡng ép", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v44.mp3" },
    { id: 45, kr: "보호하다", vi: "bảo vệ", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v45.mp3" },
    { id: 46, kr: "형사 처벌", vi: "hình phạt hình sự", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v46.mp3" },
    { id: 47, kr: "손해배상", vi: "bồi thường thiệt hại", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v47.mp3" },
    { id: 48, kr: "경고", vi: "cảnh cáo", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v48.mp3" },
    { id: 49, kr: "감봉", vi: "cắt / trừ lương", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v49.mp3" },
    { id: 50, kr: "해고", vi: "sa thải", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v50.mp3" },
    { id: 51, kr: "정신적 고통", vi: "nỗi đau / tổn thương tinh thần", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v51.mp3" },
    { id: 52, kr: "근무 환경", vi: "môi trường làm việc", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v52.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-던데요' & '-(느)ㄴ다고/다고 하다' (15 thẻ — mặt trước KHÔNG ghi gợi ý quy tắc)
  grammar: [
    {
      id: 1,
      branch: "deondeyo",
      branchLabel: "-던데요",
      prompt: "Bộ phim xem hôm qua thú vị lắm đấy. (재미있다)",
      answer: "어제 본 영화가 재미있던데요.",
      note: "Kể lại trải nghiệm trực tiếp + -던데요",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: 2,
      branch: "deondeyo",
      branchLabel: "-던데요",
      prompt: "Sáng nay tôi thấy Agung mặc vest đấy. (입고 있다)",
      answer: "오전에 아궁 씨를 봤는데 정장을 입고 있던데요.",
      note: "Hành động đang diễn ra đã nhìn thấy + -던데요",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: 3,
      branch: "deondeyo",
      branchLabel: "-던데요",
      prompt: "Nét mặt của Nitchanan trông tối sầm lại đấy. (어둡다)",
      answer: "닛차난 씨의 표정이 어둡던데요.",
      note: "Gắn -던데요 trực tiếp sau 어둡다",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: 4,
      branch: "deondeyo",
      branchLabel: "-던데요",
      prompt: "Hôm qua tôi lần đầu ăn thử canh kim chi rồi, không cay lắm đâu. (맵지 않다)",
      answer: "어제 김치찌개를 처음 먹어 봤는데 별로 맵지 않던데요.",
      note: "Gắn -던데요 sau 맵지 않- → 맵지 않던데요",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: 5,
      branch: "deondeyo",
      branchLabel: "-던데요",
      prompt: "Tôi đã đến thử ký túc xá nơi Amina đang sống, cơ sở vật chất tốt lắm đấy. (좋다)",
      answer: "아미나 씨가 살고 있는 기숙사에 가 봤는데 시설이 좋던데요.",
      note: "Gắn -던데요 sau 좋다",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: 6,
      branch: "deondeyo",
      branchLabel: "-던데요",
      prompt: "Thứ sáu tôi đi karaoke với Carlo, anh ấy hát hay lắm đấy. (잘하다)",
      answer: "금요일에 칼로 씨하고 노래방에 갔는데 노래를 잘하던데요.",
      note: "Gắn -던데요 sau 잘하다",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: 7,
      branch: "deondeyo",
      branchLabel: "-던데요",
      prompt: "Cảnh sắc đảo Jeju đẹp thật sự đấy. (아름답다)",
      answer: "제주도 경치가 정말 아름답던데요.",
      note: "Gắn -던데요 trực tiếp sau 아름답다",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: 8,
      branch: "dago",
      branchLabel: "-(느)ㄴ다고/다고 하다",
      prompt: "Carlo nói tháng sau sẽ chuyển nhà. (이사하다)",
      answer: "칼로 씨가 다음 달에 이사한다고 해요.",
      note: "이사하다 động từ không 받침 → -ㄴ다고 해요",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: 9,
      branch: "dago",
      branchLabel: "-(느)ㄴ다고/다고 하다",
      prompt: "Amina nói ngày mai sẽ tham gia buổi tập huấn phòng chống quấy rối tình dục. (듣다)",
      answer: "아미나 씨가 내일 성희롱 예방 교육을 듣는다고 해요.",
      note: "듣다 động từ có 받침 → -는다고 해요",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: 10,
      branch: "dago",
      branchLabel: "-(느)ㄴ다고/다고 하다",
      prompt: "Phương nói không nên đùa quá trớn đâu. (좋다)",
      answer: "프엉 씨가 심한 농담은 안 하는 게 좋다고 해요.",
      note: "좋다 tính từ → -다고 해요",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: 11,
      branch: "dago",
      branchLabel: "-(느)ㄴ다고/다고 하다",
      prompt: "Jinsu nói ngày mai là sinh nhật của Madhu. (생일)",
      answer: "진수 씨가 내일이 마두 씨 생일이라고 해요.",
      note: "Danh từ 생일 → -(이)라고 해요",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: 12,
      branch: "dago",
      branchLabel: "-(느)ㄴ다고/다고 하다",
      prompt: "Madhu nói dạo này xưởng nhiều việc lắm. (많다)",
      answer: "마두 씨가 요즘 공장에 일이 많다고 해요.",
      note: "많다 tính từ → -다고 해요",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: 13,
      branch: "dago",
      branchLabel: "-(느)ㄴ다고/다고 하다",
      prompt: "Nghe nói ngày mai tất cả đều phải tham gia buổi tập huấn phòng chống quấy rối tình dục. (받아야 하다)",
      answer: "내일 모두 성희롱 예방 교육을 받아야 한다고 해요.",
      note: "Động từ 하다 → -ㄴ다고 해요",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: 14,
      branch: "dago",
      branchLabel: "-(느)ㄴ다고/다고 하다",
      prompt: "Nghe nói hôm qua Phương không ngủ được. (못 자다)",
      answer: "어제 프엉 씨가 잠을 못 잤다고 해요.",
      note: "Thì quá khứ -았/었- → -다고 해요",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: 15,
      branch: "dago",
      branchLabel: "-(느)ㄴ다고/다고 하다",
      prompt: "Nghe nói lời đùa nhạy cảm về tình dục là vấn đề rất nhạy cảm. (문제)",
      answer: "성적 농담은 아주 예민한 문제라고 해요.",
      note: "Danh từ 문제 không 받침 → -라고 해요",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: BẪY CHIA TRÍCH DẪN GIÁN TIẾP ('-는다고' vs '-ㄴ다고' vs '-다고') (14 câu — 3 nút chọn lớn)
  particles: [
    { id: 1, sentence: "칼로 씨가 점심을 먹( ? ) 해요.", hintVi: "먹다", options: ["-는다고", "-ㄴ다고", "-다고"], answer: "-는다고", explanation: "먹다 động từ có 받침 → 먹는다고." },
    { id: 2, sentence: "진수 씨가 내일 오( ? ) 해요.", hintVi: "오다", options: ["-는다고", "-ㄴ다고", "-다고"], answer: "-ㄴ다고", explanation: "오다 động từ không 받침 → 온다고." },
    { id: 3, sentence: "이 식당 불고기가 정말 맛있( ? ) 해요.", hintVi: "맛있다", options: ["-는다고", "-ㄴ다고", "-다고"], answer: "-다고", explanation: "맛있다 tính từ → 맛있다고." },
    { id: 4, sentence: "아미나 씨가 예방 교육을 듣( ? ) 해요.", hintVi: "듣다", options: ["-는다고", "-ㄴ다고", "-다고"], answer: "-는다고", explanation: "듣다 động từ có 받침 → 듣는다고." },
    { id: 5, sentence: "유수프 씨가 요즘 많이 바쁘( ? ) 해요.", hintVi: "바쁘다", options: ["-는다고", "-ㄴ다고", "-다고"], answer: "-다고", explanation: "바쁘다 tính từ → 바쁘다고." },
    { id: 6, sentence: "마두 씨가 불고기를 만들( ? ) 해요.", hintVi: "만들다", options: ["-는다고", "-ㄴ다고", "-다고"], answer: "-ㄴ다고", explanation: "만들다 bỏ ㄹ + ㄴ다고 → 만든다고." },
    { id: 7, sentence: "오늘 성희롱 예방 교육이 있( ? ) 해요.", hintVi: "있다", options: ["-는다고", "-ㄴ다고", "-다고"], answer: "-다고", explanation: "있다 luôn cộng -다고 → 있다고." },
    { id: 8, sentence: "마두 씨가 다음 달에 이사하( ? ) 해요.", hintVi: "이사하다", options: ["-는다고", "-ㄴ다고", "-다고"], answer: "-ㄴ다고", explanation: "이사하다 động từ không 받침 → 이사한다고." },
    { id: 9, sentence: "상대방이 불쾌감을 느낄 수 있( ? ) 해요.", hintVi: "있다", options: ["-는다고", "-ㄴ다고", "-다고"], answer: "-다고", explanation: "-(으)ㄹ 수 있다 → 있다고." },
    { id: 10, sentence: "요즘 공장에 일이 많( ? ) 해요.", hintVi: "많다", options: ["-는다고", "-ㄴ다고", "-다고"], answer: "-다고", explanation: "많다 tính từ → 많다고." },
    { id: 11, sentence: "아궁 씨가 책을 읽( ? ) 해요.", hintVi: "읽다", options: ["-는다고", "-ㄴ다고", "-다고"], answer: "-는다고", explanation: "읽다 động từ có 받침 → 읽는다고." },
    { id: 12, sentence: "성 인지 감수성이 필요하( ? ) 해요.", hintVi: "필요하다", options: ["-는다고", "-ㄴ다고", "-다고"], answer: "-다고", explanation: "필요하다 tính từ → 필요하다고." },
    { id: 13, sentence: "프엉 씨가 어제 잠을 못 잤( ? ) 해요.", hintVi: "못 잤다", options: ["-는다고", "-ㄴ다고", "-다고"], answer: "-다고", explanation: "Thì quá khứ -았/었- → -다고." },
    { id: 14, sentence: "반장님이 지금 회사에 가( ? ) 해요.", hintVi: "가다", options: ["-는다고", "-ㄴ다고", "-다고"], answer: "-ㄴ다고", explanation: "가다 động từ không 받침 → 간다고." }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      type: "Chọn câu đúng ngữ pháp (Trang 54)",
      prompt: "다음 중 밑줄 친 부분이 맞는 문장을 고르십시오.",
      passage: "",
      options: [
        "① 오늘 성희롱 예방 교육이 <u>있는다고</u> 합니다.",
        "② 불필요한 신체 접촉을 하면 <u>안되는다고</u> 합니다.",
        "③ 나의 농담에 상대방은 불쾌감을 <u>느낄 수 있다고</u> 합니다.",
        "④ 직장 내 성희롱 예방을 위해 성 인지 감수성이 <u>필요한다고</u> 합니다."
      ],
      correctIndex: 2,
      explanation: "③ -(으)ㄹ 수 있다 + -다고 합니다 dùng đúng. Sai: ① 있는다고 → 있다고; ② 안되는다고 → 안 된다고; ④ 필요한다고 → 필요하다고."
    },
    {
      id: 2,
      type: "Điền vào chỗ trống (Trang 54)",
      prompt: "빈칸에 들어갈 알맞은 단어를 고르십시오.",
      passage: "상대방이 불쾌감을 느낄 수 있는 ( &nbsp;&nbsp;&nbsp;&nbsp; )을/를 하면 안 됩니다.",
      options: [
        "① 규칙",
        "② 농담",
        "③ 초대",
        "④ 이사"
      ],
      correctIndex: 1,
      explanation: "② 농담 (lời đùa) khiến đối phương cảm thấy khó chịu là điều không được làm."
    },
    {
      id: 3,
      type: "Điền vào chỗ trống (Trang 54)",
      prompt: "빈칸에 들어갈 알맞은 단어를 고르십시오.",
      passage: "성희롱을 당했을 때는 ( &nbsp;&nbsp;&nbsp;&nbsp; )을/를 확보하고 신고해야 합니다.",
      options: [
        "① 장비",
        "② 시간",
        "③ 증거",
        "④ 재료"
      ],
      correctIndex: 2,
      explanation: "③ 증거 (bằng chứng) — khi bị quấy rối tình dục phải thu thập bằng chứng và trình báo."
    },
    {
      id: 4,
      type: "Điền vào chỗ trống (Trang 54)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "직장 동료에게 농담을 했습니다. 그런데 내 농담을 듣고 직장 동료의 표정이 안 좋았습니다. 내 농담이 불쾌하다고 해서 ( &nbsp;&nbsp;&nbsp;&nbsp; ).",
      options: [
        "① 빨리 사과했습니다.",
        "② 먼저 준비했습니다.",
        "③ 미리 예방했습니다.",
        "④ 자주 화를 냈습니다."
      ],
      correctIndex: 0,
      explanation: "① 빨리 사과했습니다 (đã nhanh chóng xin lỗi) phù hợp khi đồng nghiệp thấy khó chịu vì lời đùa."
    },
    {
      id: 5,
      type: "Đọc hiểu đoạn văn (Trang 54)",
      prompt: "다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "직장 내 성희롱은 직장에서 발생하는 성적인 괴롭힘이나 성적인 강요를 말합니다. 이는 성적인 언어나 행동, 원치 않는 신체 접촉 등을 포함합니다. 성희롱은 피해자에게 심각한 정신적 고통을 줄 수 있으며, 직장 분위기를 나쁘게 만듭니다. 이를 예방하기 위해 회사는 성희롱 예방 교육을 실시하고 있습니다.",
      options: [
        "① 성희롱은 신체 접촉만 포함합니다.",
        "② 성희롱은 피해자에게 큰 정신적 고통을 줄 수 있다.",
        "③ 성희롱 문제가 발생하면 성희롱 예방 교육을 합니다.",
        "④ 직장 분위기가 나쁘면 성희롱이 발생할 수 있습니다."
      ],
      correctIndex: 1,
      explanation: "② đúng — đoạn văn nêu rõ: 성희롱은 피해자에게 심각한 정신적 고통을 줄 수 있으며 (có thể gây tổn thương tinh thần nghiêm trọng cho nạn nhân).",
      translation: "Quấy rối tình dục tại nơi làm việc là chỉ hành vi quấy rối hoặc cưỡng ép mang tính tình dục xảy ra ở công ty. Hành vi này bao gồm lời nói hoặc hành động mang tính tình dục, sự đụng chạm cơ thể không mong muốn... Quấy rối tình dục có thể gây ra tổn thương tinh thần nghiêm trọng cho nạn nhân và làm xấu bầu không khí làm việc. Để phòng ngừa điều này, công ty đang tổ chức các buổi tập huấn phòng chống quấy rối tình dục.",
      vocab: [
        { kr: "직장 내 성희롱", vi: "quấy rối tình dục nơi làm việc" },
        { kr: "괴롭힘", vi: "sự quấy rối, bắt nạt" },
        { kr: "강요", vi: "sự cưỡng ép" },
        { kr: "원치 않다", vi: "không mong muốn" },
        { kr: "포함하다", vi: "bao gồm" },
        { kr: "정신적 고통", vi: "tổn thương tinh thần" },
        { kr: "실시하다", vi: "thực hiện, tổ chức" }
      ]
    },
    {
      id: 6,
      type: "Câu mở rộng (-던데요)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "아까 유진 씨의 표정이 많이 ( &nbsp;&nbsp;&nbsp;&nbsp; ). 무슨 일 있어요?",
      options: [
        "① 어둡던데요",
        "② 어둡는다고 해요",
        "③ 어두우면",
        "④ 어둡거든요"
      ],
      correctIndex: 0,
      explanation: "① 어둡던데요 (trông tối sầm lại đấy) dùng đúng để kể lại điều trực tiếp nhìn thấy. ② 어둡는다고 해요 sai ngữ pháp (tính từ không cộng -는다고)."
    },
    {
      id: 7,
      type: "Câu mở rộng (-(느)ㄴ다고/다고 하다)",
      prompt: "다음 중 문법적으로 맞는 문장을 고르십시오.",
      passage: "",
      options: [
        "① 아미나 씨가 내일 교육을 듣는다고 해요.",
        "② 아미나 씨가 내일 교육을 듣다고 해요.",
        "③ 요즘 공장에 일이 많는다고 해요.",
        "④ 어제 영화가 재미있ㄴ다고 해요."
      ],
      correctIndex: 0,
      explanation: "① 듣다 là động từ có 받침 → 듣는다고 해요. Sai: ② 듣다고 → 듣는다고; ③ 많는다고 → 많다고; ④ 재미있ㄴ다고 → 재미있다고."
    },
    {
      id: 8,
      type: "Câu mở rộng (Từ vựng Bài 34)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "직장 내 성희롱을 예방하려면 ( &nbsp;&nbsp;&nbsp;&nbsp; )을/를 이해하고 성차별적 언어를 사용하지 않아야 합니다.",
      options: [
        "① 양성평등",
        "② 손해배상",
        "③ 형사 처벌",
        "④ 음란물"
      ],
      correctIndex: 0,
      explanation: "① 양성평등 (bình đẳng giới) — để phòng chống quấy rối tình dục nơi làm việc cần hiểu rõ bình đẳng giới."
    }
  ]
};
