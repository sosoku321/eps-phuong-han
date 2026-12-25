const LESSON_DATA = {
  meta: {
    lessonNumber: 42,
    titleKr: "가구 제작",
    titleVi: "Sản xuất nội thất",
    pdfPath: "./assets/pdf/Dap_an_Bai_42_EPS.pdf",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai42"
  },

  // TAB 1: LUYỆN NGHE DỤNG CỤ MỘC & QUY TRÌNH SƠN (12 câu — phân bổ đều đáp án đúng 0/1/2/3)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Dụng cụ mộc",
      audio: "./assets/audio/q01.mp3",
      transcript: "대패",
      translation: "cái bào gỗ",
      answer: "대패",
      options: ["대패", "끌", "클램프", "그라인더"],
      correctIndex: 0,
      explanation: "대패 là cái bào gỗ dùng để làm nhẵn bề mặt gỗ."
    },
    {
      id: 2,
      level: "Cấp 1 — Dụng cụ mộc",
      audio: "./assets/audio/q02.mp3",
      transcript: "끌",
      translation: "cái đục gỗ",
      answer: "끌",
      options: ["대패", "끌", "날물", "클램프"],
      correctIndex: 1,
      explanation: "끌 là cái đục gỗ dùng để khoét rãnh (홈을 파다)."
    },
    {
      id: 3,
      level: "Cấp 1 — Dụng cụ mộc",
      audio: "./assets/audio/q03.mp3",
      transcript: "클램프",
      translation: "cái kẹp gỗ",
      answer: "클램프",
      options: ["대패", "끌", "클램프", "테이블톱"],
      correctIndex: 2,
      explanation: "클램프 là cái kẹp gỗ dùng để cố định gỗ khi làm việc."
    },
    {
      id: 4,
      level: "Cấp 1 — Máy móc xưởng mộc",
      audio: "./assets/audio/q04.mp3",
      transcript: "테이블톱",
      translation: "máy cưa bàn",
      answer: "테이블톱",
      options: ["그라인더", "열풍기", "분무기", "테이블톱"],
      correctIndex: 3,
      explanation: "테이블톱 là máy cưa bàn dùng để cắt gỗ nguyên khối."
    },
    {
      id: 5,
      level: "Cấp 2 — Kích thước gỗ",
      audio: "./assets/audio/q05.mp3",
      transcript: "길이",
      translation: "chiều dài",
      answer: "길이",
      options: ["길이", "폭", "두께", "무게"],
      correctIndex: 0,
      explanation: "길이 là chiều dài, khác với 폭 (chiều rộng/khổ) và 두께 (độ dày)."
    },
    {
      id: 6,
      level: "Cấp 2 — Kích thước gỗ",
      audio: "./assets/audio/q06.mp3",
      transcript: "폭",
      translation: "chiều rộng / khổ",
      answer: "폭",
      options: ["길이", "폭", "두께", "깊이"],
      correctIndex: 1,
      explanation: "폭 là chiều rộng / khổ của tấm gỗ."
    },
    {
      id: 7,
      level: "Cấp 2 — Chà nhám & xử lý bề mặt",
      audio: "./assets/audio/q07.mp3",
      transcript: "사포",
      translation: "giấy nhám",
      answer: "사포",
      options: ["퍼티", "젯소", "사포", "바니시"],
      correctIndex: 2,
      explanation: "사포 là giấy nhám dùng để chà nhám (사포질을 하다)."
    },
    {
      id: 8,
      level: "Cấp 2 — Chà nhám & xử lý bề mặt",
      audio: "./assets/audio/q08.mp3",
      transcript: "퍼티",
      translation: "bột trét",
      answer: "퍼티",
      options: ["사포", "젯소", "페인트", "퍼티"],
      correctIndex: 3,
      explanation: "퍼티 là bột trét dùng để lấp đầy rãnh gỗ (홈을 메우다)."
    },
    {
      id: 9,
      level: "Cấp 3 — Vật liệu sơn phủ",
      audio: "./assets/audio/q09.mp3",
      transcript: "젯소",
      translation: "sơn lót",
      answer: "젯소",
      options: ["젯소", "바니시", "퍼티", "사포"],
      correctIndex: 0,
      explanation: "젯소 là sơn lót (초벌재), khác với 바니시 (sơn phủ bóng - 마감재)."
    },
    {
      id: 10,
      level: "Cấp 3 — Vật liệu sơn phủ",
      audio: "./assets/audio/q10.mp3",
      transcript: "바니시",
      translation: "sơn bóng",
      answer: "바니시",
      options: ["젯소", "바니시", "페인트", "퍼티"],
      correctIndex: 1,
      explanation: "바니시 là sơn bóng / sơn phủ bảo vệ bề mặt (마감재)."
    },
    {
      id: 11,
      level: "Cấp 3 — Dụng cụ sơn & sấy",
      audio: "./assets/audio/q11.mp3",
      transcript: "롤러",
      translation: "con lăn sơn",
      answer: "롤러",
      options: ["붓", "스프레이 건", "롤러", "열풍기"],
      correctIndex: 2,
      explanation: "롤러 là con lăn sơn, khác với 붓 (cọ sơn) và 스프레이 건 (súng phun)."
    },
    {
      id: 12,
      level: "Cấp 3 — Dụng cụ sơn & sấy",
      audio: "./assets/audio/q12.mp3",
      transcript: "열풍기",
      translation: "quạt sấy nóng",
      answer: "열풍기",
      options: ["분무기", "스프레이 건", "그라인더", "열풍기"],
      correctIndex: 3,
      explanation: "열풍기 là quạt sấy nóng dùng để sấy khô đồ gỗ sau khi sơn."
    }
  ],

  // TAB 2: 54 THẺ FLASHCARD ĐƠN LẺ (1 thẻ = 1 từ vựng; không phiên âm ngoặc vuông)
  vocab: [
    // Chuẩn bị làm đồ gỗ (17 thẻ — Xanh dương)
    { id: "v01", kr: "원목", vi: "gỗ nguyên khối", group: "Chuẩn bị làm đồ gỗ", color: "blue", audio: "./assets/audio/v01.mp3" },
    { id: "v02", kr: "목재", vi: "gỗ (vật liệu)", group: "Chuẩn bị làm đồ gỗ", color: "blue", audio: "./assets/audio/v02.mp3" },
    { id: "v03", kr: "센티미터", vi: "xăng-ti-mét (cm)", group: "Chuẩn bị làm đồ gỗ", color: "blue", audio: "./assets/audio/v03.mp3" },
    { id: "v04", kr: "밀리미터", vi: "mi-li-mét (mm)", group: "Chuẩn bị làm đồ gỗ", color: "blue", audio: "./assets/audio/v04.mp3" },
    { id: "v05", kr: "인치", vi: "inch", group: "Chuẩn bị làm đồ gỗ", color: "blue", audio: "./assets/audio/v05.mp3" },
    { id: "v06", kr: "길이", vi: "chiều dài", group: "Chuẩn bị làm đồ gỗ", color: "blue", audio: "./assets/audio/v06.mp3" },
    { id: "v07", kr: "폭", vi: "chiều rộng / khổ", group: "Chuẩn bị làm đồ gỗ", color: "blue", audio: "./assets/audio/v07.mp3" },
    { id: "v08", kr: "두께", vi: "độ dày", group: "Chuẩn bị làm đồ gỗ", color: "blue", audio: "./assets/audio/v08.mp3" },
    { id: "v09", kr: "테이블톱", vi: "máy cưa bàn", group: "Chuẩn bị làm đồ gỗ", color: "blue", audio: "./assets/audio/v09.mp3" },
    { id: "v10", kr: "날물", vi: "lưỡi cưa", group: "Chuẩn bị làm đồ gỗ", color: "blue", audio: "./assets/audio/v10.mp3" },
    { id: "v11", kr: "그라인더", vi: "máy mài", group: "Chuẩn bị làm đồ gỗ", color: "blue", audio: "./assets/audio/v11.mp3" },
    { id: "v12", kr: "대패", vi: "cái bào gỗ", group: "Chuẩn bị làm đồ gỗ", color: "blue", audio: "./assets/audio/v12.mp3" },
    { id: "v13", kr: "끌", vi: "cái đục gỗ", group: "Chuẩn bị làm đồ gỗ", color: "blue", audio: "./assets/audio/v13.mp3" },
    { id: "v14", kr: "클램프", vi: "cái kẹp gỗ", group: "Chuẩn bị làm đồ gỗ", color: "blue", audio: "./assets/audio/v14.mp3" },
    { id: "v15", kr: "메모하다", vi: "ghi chép lại", group: "Chuẩn bị làm đồ gỗ", color: "blue", audio: "./assets/audio/v15.mp3" },
    { id: "v16", kr: "홈을 파다", vi: "khoét rãnh", group: "Chuẩn bị làm đồ gỗ", color: "blue", audio: "./assets/audio/v16.mp3" },
    { id: "v54", kr: "-짜리", vi: "loại có cỡ / giá trị... (25mm짜리)", group: "Chuẩn bị làm đồ gỗ", color: "blue", audio: "./assets/audio/v54.mp3" },

    // Chà nhám & Sơn phủ (25 thẻ — Xanh lá)
    { id: "v17", kr: "분무기", vi: "bình xịt", group: "Chà nhám & Sơn phủ", color: "green", audio: "./assets/audio/v17.mp3" },
    { id: "v18", kr: "물을 뿌리다", vi: "phun / xịt nước", group: "Chà nhám & Sơn phủ", color: "green", audio: "./assets/audio/v18.mp3" },
    { id: "v19", kr: "사포", vi: "giấy nhám", group: "Chà nhám & Sơn phủ", color: "green", audio: "./assets/audio/v19.mp3" },
    { id: "v20", kr: "샌딩을 하다", vi: "chà nhám (sanding)", group: "Chà nhám & Sơn phủ", color: "green", audio: "./assets/audio/v20.mp3" },
    { id: "v21", kr: "사포질을 하다", vi: "chà nhám (dùng giấy nhám)", group: "Chà nhám & Sơn phủ", color: "green", audio: "./assets/audio/v21.mp3" },
    { id: "v22", kr: "홈", vi: "rãnh, vết lõm", group: "Chà nhám & Sơn phủ", color: "green", audio: "./assets/audio/v22.mp3" },
    { id: "v23", kr: "퍼티", vi: "bột trét", group: "Chà nhám & Sơn phủ", color: "green", audio: "./assets/audio/v23.mp3" },
    { id: "v24", kr: "퍼티헤라", vi: "dao trét bột", group: "Chà nhám & Sơn phủ", color: "green", audio: "./assets/audio/v24.mp3" },
    { id: "v25", kr: "홈을 메우다", vi: "trét đầy rãnh", group: "Chà nhám & Sơn phủ", color: "green", audio: "./assets/audio/v25.mp3" },
    { id: "v26", kr: "젯소", vi: "sơn lót (gesso)", group: "Chà nhám & Sơn phủ", color: "green", audio: "./assets/audio/v26.mp3" },
    { id: "v27", kr: "롤러", vi: "con lăn sơn", group: "Chà nhám & Sơn phủ", color: "green", audio: "./assets/audio/v27.mp3" },
    { id: "v28", kr: "초벌재를 칠하다", vi: "quét / lăn sơn lót", group: "Chà nhám & Sơn phủ", color: "green", audio: "./assets/audio/v28.mp3" },
    { id: "v29", kr: "초벌재를 바르다", vi: "bôi sơn lót", group: "Chà nhám & Sơn phủ", color: "green", audio: "./assets/audio/v29.mp3" },
    { id: "v30", kr: "페인트", vi: "sơn", group: "Chà nhám & Sơn phủ", color: "green", audio: "./assets/audio/v30.mp3" },
    { id: "v31", kr: "붓", vi: "cọ sơn", group: "Chà nhám & Sơn phủ", color: "green", audio: "./assets/audio/v31.mp3" },
    { id: "v32", kr: "페인트를 칠하다", vi: "sơn màu", group: "Chà nhám & Sơn phủ", color: "green", audio: "./assets/audio/v32.mp3" },
    { id: "v33", kr: "바니시", vi: "sơn bóng (varnish)", group: "Chà nhám & Sơn phủ", color: "green", audio: "./assets/audio/v33.mp3" },
    { id: "v34", kr: "마감재를 칠하다", vi: "sơn phủ bóng (lớp hoàn thiện)", group: "Chà nhám & Sơn phủ", color: "green", audio: "./assets/audio/v34.mp3" },
    { id: "v35", kr: "페인트를 섞다", vi: "pha sơn", group: "Chà nhám & Sơn phủ", color: "green", audio: "./assets/audio/v35.mp3" },
    { id: "v36", kr: "페인트를 혼합하다", vi: "trộn sơn", group: "Chà nhám & Sơn phủ", color: "green", audio: "./assets/audio/v36.mp3" },
    { id: "v37", kr: "스프레이 건", vi: "súng phun sơn", group: "Chà nhám & Sơn phủ", color: "green", audio: "./assets/audio/v37.mp3" },
    { id: "v38", kr: "열풍기", vi: "quạt sấy nóng", group: "Chà nhám & Sơn phủ", color: "green", audio: "./assets/audio/v38.mp3" },
    { id: "v39", kr: "말리다", vi: "làm khô / phơi khô", group: "Chà nhám & Sơn phủ", color: "green", audio: "./assets/audio/v39.mp3" },
    { id: "v40", kr: "건조시키다", vi: "sấy khô", group: "Chà nhám & Sơn phủ", color: "green", audio: "./assets/audio/v40.mp3" },
    { id: "v41", kr: "도색", vi: "việc sơn màu", group: "Chà nhám & Sơn phủ", color: "green", audio: "./assets/audio/v41.mp3" },

    // Từ vựng EPS bổ sung (12 thẻ — Vàng cam)
    { id: "v42", kr: "재단하다", vi: "cắt, xẻ (gỗ theo kích thước)", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v42.mp3" },
    { id: "v43", kr: "파다", vi: "khoét, đào (rãnh gỗ)", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v43.mp3" },
    { id: "v44", kr: "다듬다", vi: "gọt giũa, làm nhẵn bề mặt", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v44.mp3" },
    { id: "v45", kr: "선명하다", vi: "rõ nét, tươi sáng (màu sơn)", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v45.mp3" },
    { id: "v46", kr: "굳다", vi: "bị đông cứng, khô cứng (sơn)", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v46.mp3" },
    { id: "v47", kr: "뚜껑", vi: "nắp đậy", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v47.mp3" },
    { id: "v48", kr: "붙박이 가구", vi: "đồ nội thất gắn tường", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v48.mp3" },
    { id: "v49", kr: "수납장", vi: "tủ đựng đồ", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v49.mp3" },
    { id: "v50", kr: "철거하다", vi: "tháo dỡ, phá dỡ", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v50.mp3" },
    { id: "v51", kr: "견고하다", vi: "chắc chắn, bền vững", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v51.mp3" },
    { id: "v52", kr: "안정적", vi: "ổn định", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v52.mp3" },
    { id: "v53", kr: "실용적", vi: "thiết thực, tiện dụng", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v53.mp3" }
  ],

  // TAB 3: 15 THẺ PHẢN XẠ '-(으)ㄹ까 봐' & '-느냐고/(으)냐고 하다' (Mặt trước KHÔNG gợi ý quy tắc)
  grammar: [
    {
      id: "g01",
      branch: "kkabwa",
      branchLabel: "-(으)ㄹ까 봐",
      prompt: "Sợ bị thương ở tay nên tôi đeo găng tay chà nhám. (다치다)",
      answer: "손을 다칠까 봐 장갑을 끼고 사포질을 했어요.",
      note: "다치다 không 받침 → -ㄹ까 봐",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: "g02",
      branch: "kkabwa",
      branchLabel: "-(으)ㄹ까 봐",
      prompt: "Sợ gỗ nguyên khối bị ướt mưa nên tôi phủ bạt. (젖다)",
      answer: "원목이 비에 젖을까 봐 덮개를 덮었어요.",
      note: "젖다 có 받침 ㅈ → -을까 봐",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: "g03",
      branch: "kkabwa",
      branchLabel: "-(으)ㄹ까 봐",
      prompt: "Lo lắng sợ mắc lỗi trong lúc làm việc. (실수하다)",
      answer: "작업 중에 실수를 할까 봐 걱정돼요.",
      note: "실수하다 không 받침 → -ㄹ까 봐",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: "g04",
      branch: "kkabwa",
      branchLabel: "-(으)ㄹ까 봐",
      prompt: "Dậy muộn sợ trễ giờ làm nên tôi đã bắt taxi. (지각하다)",
      answer: "늦게 일어나서 회사에 지각할까 봐 택시를 탔어요.",
      note: "지각하다 không 받침 → -ㄹ까 봐",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: "g05",
      branch: "kkabwa",
      branchLabel: "-(으)ㄹ까 봐",
      prompt: "Sợ gỗ mỏng bị gãy nên tôi làm bằng giấy nhám. (부러지다)",
      answer: "원목이 얇아서 부러질까 봐 사포로 작업을 했어요.",
      note: "부러지다 không 받침 → -ㄹ까 봐",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: "g06",
      branch: "kkabwa",
      branchLabel: "-(으)ㄹ까 봐",
      prompt: "Xưởng ồn sợ không nghe thấy lời tôi nên tôi nói lớn. (못 듣다)",
      answer: "작업장이 시끄러워서 내 말을 못 들을까 봐 크게 말했어요.",
      note: "듣다 bất quy tắc ㄷ → 들을까 봐",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: "g07",
      branch: "kkabwa",
      branchLabel: "-(으)ㄹ까 봐",
      prompt: "Sợ gỗ bị rung lắc nên tôi kẹp cảo rồi mới làm. (흔들리다)",
      answer: "원목이 흔들릴까 봐 클램프를 끼우고 작업해요.",
      note: "흔들리다 không 받침 → -ㄹ까 봐",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: "g08",
      branch: "kkabwa",
      branchLabel: "-(으)ㄹ까 봐",
      prompt: "Sợ không kịp số lượng đơn hàng nên hôm nay tôi tăng ca. (못 맞추다)",
      answer: "주문량을 못 맞출까 봐 오늘은 야근해요.",
      note: "맞추다 không 받침 → -ㄹ까 봐",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: "g09",
      branch: "nyago",
      branchLabel: "-느냐고/(으)냐고 하다",
      prompt: "Agung hỏi tôi khi nào về quê. (가다)",
      answer: "아궁 씨가 나한테 언제 고향에 가냐고 물었어요.",
      note: "Văn nói rút gọn → -냐고",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: "g10",
      branch: "nyago",
      branchLabel: "-느냐고/(으)냐고 하다",
      prompt: "Phương hỏi bây giờ đang ở đâu. (있다)",
      answer: "프엉 씨가 지금 어디에 있느냐고 했어요.",
      note: "있다 → -느냐고",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: "g11",
      branch: "nyago",
      branchLabel: "-느냐고/(으)냐고 하다",
      prompt: "Agung hỏi khi nào đặt mua sơn bóng. (주문하다)",
      answer: "아궁 씨가 바니시를 언제 주문하느냐고 물었어요.",
      note: "Động từ → -느냐고",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: "g12",
      branch: "nyago",
      branchLabel: "-느냐고/(으)냐고 하다",
      prompt: "Tổ trưởng hỏi đã thổi hết bụi trên gỗ chưa. (털다)",
      answer: "반장님께서 목재의 먼지를 다 털었느냐고 하셨어요.",
      note: "Quá khứ → -았/었느냐고 (털다 → 털었느냐고)",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: "g13",
      branch: "nyago",
      branchLabel: "-느냐고/(으)냐고 하다",
      prompt: "Họ hỏi trét rãnh bằng cái gì. (메우다)",
      answer: "홈을 무엇으로 메우느냐고 했어요.",
      note: "Động từ → -느냐고",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: "g14",
      branch: "nyago",
      branchLabel: "-느냐고/(으)냐고 하다",
      prompt: "Họ hỏi phải bôi sơn bóng ở đâu. (바르다)",
      answer: "바니시를 어디에 발라야 하느냐고 했어요.",
      note: "Động từ → -느냐고",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: "g15",
      branch: "nyago",
      branchLabel: "-느냐고/(으)냐고 하다",
      prompt: "Họ hỏi khi nào bắt đầu công việc sơn màu. (시작하다)",
      answer: "도색 작업을 언제 시작하느냐고 했어요.",
      note: "Động từ → -느냐고",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: 14 CÂU BẪY CHIA ĐUÔI '-(으)ㄹ까 봐' (2 nút chọn lớn: -을까 봐 vs -ㄹ까 봐)
  particles: [
    {
      id: 1,
      sentence: "점심을 너무 많이 먹( ? ) 걱정돼요.",
      hintVi: "먹다",
      options: ["-을까 봐", "-ㄹ까 봐"],
      answer: "-을까 봐",
      explanation: "먹다 có 받침 ㄱ → 먹을까 봐."
    },
    {
      id: 2,
      sentence: "비에 목재가 젖( ? ) 덮개를 덮었어요.",
      hintVi: "젖다",
      options: ["-을까 봐", "-ㄹ까 봐"],
      answer: "-을까 봐",
      explanation: "젖다 có 받침 ㅈ → 젖을까 봐."
    },
    {
      id: 3,
      sentence: "시끄러워서 내 말을 못 듣( ? ) 크게 말했어요.",
      hintVi: "듣다",
      options: ["-을까 봐", "-ㄹ까 봐"],
      answer: "-을까 봐",
      explanation: "듣다 bất quy tắc ㄷ → 들을까 봐."
    },
    {
      id: 4,
      sentence: "손을 다치( ? ) 장갑을 끼고 작업했어요.",
      hintVi: "다치다",
      options: ["-을까 봐", "-ㄹ까 봐"],
      answer: "-ㄹ까 봐",
      explanation: "다치다 không 받침 → 다칠까 봐."
    },
    {
      id: 5,
      sentence: "원목이 얇아서 부러지( ? ) 조심했어요.",
      hintVi: "부러지다",
      options: ["-을까 봐", "-ㄹ까 봐"],
      answer: "-ㄹ까 봐",
      explanation: "부러지다 không 받침 → 부러질까 봐."
    },
    {
      id: 6,
      sentence: "원목이 흔들리( ? ) 클램프로 고정했어요.",
      hintVi: "흔들리다",
      options: ["-을까 봐", "-ㄹ까 봐"],
      answer: "-ㄹ까 봐",
      explanation: "흔들리다 không 받침 → 흔들릴까 봐."
    },
    {
      id: 7,
      sentence: "회사에 지각하( ? ) 택시를 탔어요.",
      hintVi: "지각하다",
      options: ["-을까 봐", "-ㄹ까 봐"],
      answer: "-ㄹ까 봐",
      explanation: "지각하다 không 받침 → 지각할까 봐."
    },
    {
      id: 8,
      sentence: "작업 중에 실수하( ? ) 메모해 두었어요.",
      hintVi: "실수하다",
      options: ["-을까 봐", "-ㄹ까 봐"],
      answer: "-ㄹ까 봐",
      explanation: "실수하다 không 받침 → 실수할까 봐."
    },
    {
      id: 9,
      sentence: "친구가 오래 기다리( ? ) 미리 연락했어요.",
      hintVi: "기다리다",
      options: ["-을까 봐", "-ㄹ까 봐"],
      answer: "-ㄹ까 봐",
      explanation: "기다리다 không 받침 → 기다릴까 봐."
    },
    {
      id: 10,
      sentence: "중요한 내용을 잊( ? ) 수첩에 적었어요.",
      hintVi: "잊다",
      options: ["-을까 봐", "-ㄹ까 봐"],
      answer: "-을까 봐",
      explanation: "잊다 có 받침 ㅈ → 잊을까 봐."
    },
    {
      id: 11,
      sentence: "문이 닫( ? ) 서둘러서 갔어요.",
      hintVi: "닫다",
      options: ["-을까 봐", "-ㄹ까 봐"],
      answer: "-을까 봐",
      explanation: "닫다 có 받침 ㄷ → 닫을까 봐."
    },
    {
      id: 12,
      sentence: "출근 시간에 늦( ? ) 일찍 출발했어요.",
      hintVi: "늦다",
      options: ["-을까 봐", "-ㄹ까 봐"],
      answer: "-을까 봐",
      explanation: "늦다 có 받침 ㅈ → 늦을까 봐."
    },
    {
      id: 13,
      sentence: "바람에 공구가 돌( ? ) 꽉 잡았어요.",
      hintVi: "돌다",
      options: ["-을까 봐", "-ㄹ까 봐"],
      answer: "-ㄹ까 봐",
      explanation: "돌다 có 받침 ㄹ → 돌까 봐."
    },
    {
      id: 14,
      sentence: "기계를 꼼꼼하게 점검하지 않으면 고장 나( ? ) 걱정돼요.",
      hintVi: "고장 나다",
      options: ["-을까 봐", "-ㄹ까 봐"],
      answer: "-ㄹ까 봐",
      explanation: "고장 나다 không 받침 → 고장 날까 봐."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      type: "Chọn nội dung đúng theo tranh (Trang 134)",
      prompt: "다음 그림을 보고 맞는 문장을 고르십시오.",
      svgType: "table_saw",
      passage: "",
      options: [
        "① 사포질을 하고 있어요.",
        "② 원목을 재단하고 있어요.",
        "③ 페인트를 칠하고 있어요.",
        "④ 클램프로 고정하고 있어요."
      ],
      correctIndex: 1,
      explanation: "② 원목을 재단하고 있어요. (đang cắt / xẻ gỗ nguyên khối trên máy cưa bàn 테이블톱)."
    },
    {
      id: 2,
      type: "Chọn câu đúng ngữ pháp (Trang 134)",
      prompt: "다음 중 문법적으로 맞는 문장을 고르십시오.",
      passage: "",
      options: [
        "① 작업장이 어디 있자고 했어요.",
        "② 언제 퇴근을 했느냐고 했어요.",
        "③ 뭘로 먼지를 털었다고 했어요.",
        "④ 몇 시에 점심을 먹으라고 했어요."
      ],
      correctIndex: 1,
      explanation: "② đúng — 언제 퇴근을 했느냐고 했어요. là trích dẫn câu hỏi (-느냐고 하다). Các câu còn lại là câu hỏi có từ để hỏi (어디, 뭘로, 몇 시) nhưng dùng sai đuôi trích dẫn (-자고, -다고, -으라고)."
    },
    {
      id: 3,
      type: "Điền vào chỗ trống (Trang 134)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "목재에 홈이 있어서 퍼티로 홈을 ( &nbsp;&nbsp;&nbsp;&nbsp; ).",
      options: [
        "① 팠어요",
        "② 메웠어요",
        "③ 뚫었어요",
        "④ 만들었어요"
      ],
      correctIndex: 1,
      explanation: "② 메웠어요 (đã trét đầy) — gỗ có rãnh nên dùng bột trét (퍼티) để lấp đầy rãnh (홈을 메우다)."
    },
    {
      id: 4,
      type: "Đọc hiểu mô tả công đoạn (Trang 134)",
      prompt: "다음 설명에 해당하는 작업은 무엇입니까?",
      passage: "재단을 마친 목재에 젯소를 발라 페인트 색깔이 더 선명하게 보이도록 하는 작업입니다.",
      options: [
        "① 도장 작업",
        "② 연마 작업",
        "③ 선반 작업",
        "④ 포장 작업"
      ],
      correctIndex: 0,
      explanation: "① 도장 작업 (công đoạn sơn phủ) — bôi sơn lót (젯소) để màu sơn (페인트) lên rõ nét hơn."
    },
    {
      id: 5,
      type: "Đọc hiểu đoạn văn (Trang 134)",
      prompt: "다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "빌트인 가구는 특정 공간에 맞추어 제작된 가구로 옷장과 수납장, 책장 등이 있습니다. 공간을 효율적으로 활용할 수는 있지만 설치와 철거 비용이 많이 들고 교체가 어렵다는 단점이 있습니다. 이러한 단점에도 불구하고 최근에는 인기가 많아져서 가전제품도 빌트인으로 제작되고 있습니다.",
      options: [
        "① 빌트인 가구는 설치하기가 쉽습니다.",
        "② 빌트인 가구는 쉽게 교체할 수 있습니다.",
        "③ 빌트인 가구는 요즘 별로 인기가 없습니다.",
        "④ 빌트인 가구는 공간을 효율적으로 사용하게 해 줍니다."
      ],
      correctIndex: 3,
      explanation: "④ đúng — đoạn văn nêu rõ đồ nội thất gắn tường giúp tận dụng không gian hiệu quả (공간을 효율적으로 활용할 수는 있지만...). Các đáp án ①, ②, ③ đều trái với nội dung bài.",
      translation: "Đồ nội thất âm tường (built-in) là loại nội thất được sản xuất vừa vặn với một không gian nhất định, bao gồm tủ quần áo, tủ đựng đồ, giá sách... Tuy có thể tận dụng không gian một cách hiệu quả, nhưng nó có nhược điểm là chi phí lắp đặt và tháo dỡ cao, đồng thời khó thay thế. Bất chấp những nhược điểm này, gần đây nó ngày càng trở nên phổ biến nên cả các thiết bị điện gia dụng cũng đang được sản xuất theo dạng âm tường.",
      vocab: [
        { kr: "빌트인 가구", vi: "đồ nội thất âm tường / gắn tường" },
        { kr: "특정 공간", vi: "không gian nhất định" },
        { kr: "수납장", vi: "tủ đựng đồ" },
        { kr: "효율적으로", vi: "một cách hiệu quả" },
        { kr: "활용하다", vi: "tận dụng, sử dụng" },
        { kr: "설치", vi: "sự lắp đặt" },
        { kr: "철거", vi: "sự tháo dỡ, phá dỡ" },
        { kr: "비용", vi: "chi phí" },
        { kr: "교체", vi: "sự thay thế" },
        { kr: "단점", vi: "nhược điểm" },
        { kr: "불구하고", vi: "bất chấp, mặc dù" },
        { kr: "가전제품", vi: "thiết bị điện gia dụng" }
      ]
    },
    {
      id: 6,
      type: "Câu mở rộng (Ngữ pháp -(으)ㄹ까 봐)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "작업장이 시끄러워서 내 말을 못 ( &nbsp;&nbsp;&nbsp;&nbsp; ) 크게 말했어요.",
      options: [
        "① 들을까 봐",
        "② 듣을까 봐",
        "③ 들었느냐고",
        "④ 듣자고"
      ],
      correctIndex: 0,
      explanation: "① 들을까 봐 — động từ 듣다 (nghe) bất quy tắc ㄷ khi cộng -을까 봐 đổi thành 들을까 봐."
    },
    {
      id: 7,
      type: "Câu mở rộng (Ngữ pháp -느냐고/(으)냐고 하다)",
      prompt: "다음 중 문법적으로 맞는 문장을 고르십시오.",
      passage: "",
      options: [
        "① 반장님이 오늘까지 작업을 끝낼 수 있느냐고 하셨어요.",
        "② 반장님이 오늘까지 작업을 끝낼 수 있자고 하셨어요.",
        "③ 반장님이 오늘까지 작업을 끝낼 수 있라고 하셨어요.",
        "④ 반장님이 오늘까지 작업을 끝낼 수 있은가 봐요."
      ],
      correctIndex: 0,
      explanation: "① đúng — trích dẫn câu hỏi với 있다 dùng -느냐고 하다 (있느냐고 하셨어요)."
    },
    {
      id: 8,
      type: "Câu mở rộng (Từ vựng Bài 42)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "원목의 표면을 다듬을 때는 ( &nbsp;&nbsp;&nbsp;&nbsp; )이/가 필요합니다.",
      options: [
        "① 대패",
        "② 끌",
        "③ 클램프",
        "④ 열풍기"
      ],
      correctIndex: 0,
      explanation: "① 대패 (cái bào gỗ) — dùng để bào nhẵn, gọt giũa bề mặt gỗ nguyên khối."
    }
  ]
};
