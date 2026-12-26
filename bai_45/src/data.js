const LESSON_DATA = {
  meta: {
    lessonNumber: 45,
    titleKr: "농작물 재배",
    titleVi: "Trồng trọt nông sản",
    pdfPath: "./assets/pdf/Dap_an_Bai_45_EPS.pdf",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai45"
  },

  // TAB 1: LUYỆN NGHE NÔNG CỤ & THAO TÁC TRỒNG TRỌT (12 câu — phân bổ đều đáp án đúng 0/1/2/3)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Nông cụ cơ bản",
      audio: "./assets/audio/q01.mp3",
      transcript: "삽",
      translation: "cái xẻng",
      answer: "삽",
      options: ["삽", "호미", "곡괭이", "낫"],
      correctIndex: 0,
      explanation: "삽 là cái xẻng dùng để xúc / đào đất."
    },
    {
      id: 2,
      level: "Cấp 1 — Nông cụ cơ bản",
      audio: "./assets/audio/q02.mp3",
      transcript: "호미",
      translation: "cuốc nhỏ / liềm cào đất",
      answer: "호미",
      options: ["삽", "호미", "곡괭이", "예초기"],
      correctIndex: 1,
      explanation: "호미 là cuốc nhỏ / liềm cào đất dùng đào khoai, nhổ cỏ."
    },
    {
      id: 3,
      level: "Cấp 1 — Nông cụ cơ bản",
      audio: "./assets/audio/q03.mp3",
      transcript: "곡괭이",
      translation: "cuốc chim",
      answer: "곡괭이",
      options: ["호미", "삽", "곡괭이", "낫"],
      correctIndex: 2,
      explanation: "곡괭이 là cuốc chim dùng để cuốc đất cứng."
    },
    {
      id: 4,
      level: "Cấp 1 — Nông cụ thu hoạch",
      audio: "./assets/audio/q04.mp3",
      transcript: "낫",
      translation: "cái liềm",
      answer: "낫",
      options: ["호미", "삽", "예초기", "낫"],
      correctIndex: 3,
      explanation: "낫 là cái liềm dùng để gặt lúa (벼를 베다)."
    },
    {
      id: 5,
      level: "Cấp 2 — Máy nông nghiệp",
      audio: "./assets/audio/q05.mp3",
      transcript: "예초기",
      translation: "máy cắt cỏ",
      answer: "예초기",
      options: ["예초기", "경운기", "트랙터", "낫"],
      correctIndex: 0,
      explanation: "예초기 là máy cắt cỏ dùng để dọn cỏ dại (잡초를 제거하다)."
    },
    {
      id: 6,
      level: "Cấp 2 — Động từ thu hoạch",
      audio: "./assets/audio/q06.mp3",
      transcript: "따다",
      translation: "hái (quả / rau trên cây)",
      answer: "따다",
      options: ["뽑다", "따다", "캐다", "베다"],
      correctIndex: 1,
      explanation: "따다 là hái quả/rau mọc trên cây (고추, 오이, 복숭아)."
    },
    {
      id: 7,
      level: "Cấp 2 — Động từ thu hoạch",
      audio: "./assets/audio/q07.mp3",
      transcript: "뽑다",
      translation: "nhổ (cả cây / rễ)",
      answer: "뽑다",
      options: ["따다", "캐다", "뽑다", "심다"],
      correctIndex: 2,
      explanation: "뽑다 là nhổ lên cả cây/rễ (배추, 무, 잡초)."
    },
    {
      id: 8,
      level: "Cấp 2 — Động từ thu hoạch",
      audio: "./assets/audio/q08.mp3",
      transcript: "캐다",
      translation: "đào củ (dưới đất)",
      answer: "캐다",
      options: ["따다", "뽑다", "베다", "캐다"],
      correctIndex: 3,
      explanation: "캐다 là đào củ dưới đất (감자, 고구마)."
    },
    {
      id: 9,
      level: "Cấp 3 — Thao tác trồng lúa",
      audio: "./assets/audio/q09.mp3",
      transcript: "벼를 베다",
      translation: "gặt lúa",
      answer: "벼를 베다",
      options: ["벼를 베다", "모내기를 하다", "모종을 심다", "씨앗을 뿌리다"],
      correctIndex: 0,
      explanation: "벼를 베다 là gặt lúa, khác với 모내기를 하다 (cấy lúa)."
    },
    {
      id: 10,
      level: "Cấp 3 — Thao tác trồng lúa",
      audio: "./assets/audio/q10.mp3",
      transcript: "모내기를 하다",
      translation: "cấy lúa",
      answer: "모내기를 하다",
      options: ["모종을 심다", "모내기를 하다", "씨앗을 뿌리다", "거름을 주다"],
      correctIndex: 1,
      explanation: "모내기를 하다 là cấy lúa ở ruộng nước (논)."
    },
    {
      id: 11,
      level: "Cấp 3 — Chăm sóc vườn quả",
      audio: "./assets/audio/q11.mp3",
      transcript: "봉지를 씌우다",
      translation: "bọc túi cho trái cây",
      answer: "봉지를 씌우다",
      options: ["농약을 뿌리다", "마스크를 쓰다", "봉지를 씌우다", "장갑을 끼다"],
      correctIndex: 2,
      explanation: "봉지를 씌우다 là bọc túi cho trái cây để tránh thuốc trừ sâu và chim ăn."
    },
    {
      id: 12,
      level: "Cấp 3 — Chăm sóc vườn quả",
      audio: "./assets/audio/q12.mp3",
      transcript: "농약을 뿌리다",
      translation: "phun thuốc trừ sâu",
      answer: "농약을 뿌리다",
      options: ["봉지를 씌우다", "씨앗을 뿌리다", "거름을 주다", "농약을 뿌리다"],
      correctIndex: 3,
      explanation: "농약을 뿌리다 là phun thuốc trừ sâu, khác với 거름을 주다 (bón phân)."
    }
  ],

  // TAB 2: FLASHCARD TRỒNG TRỌT, VƯỜN QUẢ & TỪ VỰNG EPS (74 thẻ đơn lẻ — không phiên âm)
  vocab: [
    // Trồng trọt trên ruộng (36 thẻ - blue)
    { id: "v01", vi: "ruộng lúa (nước)", kr: "논", group: "Trồng trọt trên ruộng", color: "blue", audio: "./assets/audio/v01.mp3" },
    { id: "v02", vi: "ruộng cạn / vườn", kr: "밭", group: "Trồng trọt trên ruộng", color: "blue", audio: "./assets/audio/v02.mp3" },
    { id: "v03", vi: "nhà kính / nhà màng nilon", kr: "비닐하우스", group: "Trồng trọt trên ruộng", color: "blue", audio: "./assets/audio/v03.mp3" },
    { id: "v04", vi: "khay mạ", kr: "모판", group: "Trồng trọt trên ruộng", color: "blue", audio: "./assets/audio/v04.mp3" },
    { id: "v05", vi: "cấy lúa", kr: "모내기를 하다", group: "Trồng trọt trên ruộng", color: "blue", audio: "./assets/audio/v05.mp3" },
    { id: "v06", vi: "khay gieo hạt", kr: "파종 상자", group: "Trồng trọt trên ruộng", color: "blue", audio: "./assets/audio/v06.mp3" },
    { id: "v07", vi: "khay ươm cây", kr: "육모 상자", group: "Trồng trọt trên ruộng", color: "blue", audio: "./assets/audio/v07.mp3" },
    { id: "v08", vi: "cọc chống cây", kr: "지주대", group: "Trồng trọt trên ruộng", color: "blue", audio: "./assets/audio/v08.mp3" },
    { id: "v09", vi: "lắp đặt hàng rào lưới", kr: "울타리망을 설치하다", group: "Trồng trọt trên ruộng", color: "blue", audio: "./assets/audio/v09.mp3" },
    { id: "v10", vi: "dựng / giăng hàng rào lưới", kr: "울타리망을 치다", group: "Trồng trọt trên ruộng", color: "blue", audio: "./assets/audio/v10.mp3" },
    { id: "v11", vi: "gieo hạt giống", kr: "씨앗을 뿌리다", group: "Trồng trọt trên ruộng", color: "blue", audio: "./assets/audio/v11.mp3" },
    { id: "v12", vi: "trồng cây con", kr: "모종을 심다", group: "Trồng trọt trên ruộng", color: "blue", audio: "./assets/audio/v12.mp3" },
    { id: "v13", vi: "phân bón", kr: "비료", group: "Trồng trọt trên ruộng", color: "blue", audio: "./assets/audio/v13.mp3" },
    { id: "v14", vi: "bón phân", kr: "거름을 주다", group: "Trồng trọt trên ruộng", color: "blue", audio: "./assets/audio/v14.mp3" },
    { id: "v15", vi: "tưới nước bằng vòi", kr: "호스로 물을 대다", group: "Trồng trọt trên ruộng", color: "blue", audio: "./assets/audio/v15.mp3" },
    { id: "v16", vi: "máy cày", kr: "경운기", group: "Trồng trọt trên ruộng", color: "blue", audio: "./assets/audio/v16.mp3" },
    { id: "v17", vi: "máy kéo", kr: "트랙터", group: "Trồng trọt trên ruộng", color: "blue", audio: "./assets/audio/v17.mp3" },
    { id: "v18", vi: "cuốc nhỏ / liềm cào đất", kr: "호미", group: "Trồng trọt trên ruộng", color: "blue", audio: "./assets/audio/v18.mp3" },
    { id: "v19", vi: "cái xẻng", kr: "삽", group: "Trồng trọt trên ruộng", color: "blue", audio: "./assets/audio/v19.mp3" },
    { id: "v20", vi: "cuốc chim", kr: "곡괭이", group: "Trồng trọt trên ruộng", color: "blue", audio: "./assets/audio/v20.mp3" },
    { id: "v21", vi: "cái liềm", kr: "낫", group: "Trồng trọt trên ruộng", color: "blue", audio: "./assets/audio/v21.mp3" },
    { id: "v22", vi: "gặt lúa", kr: "벼를 베다", group: "Trồng trọt trên ruộng", color: "blue", audio: "./assets/audio/v22.mp3" },
    { id: "v23", vi: "ớt", kr: "고추", group: "Trồng trọt trên ruộng", color: "blue", audio: "./assets/audio/v23.mp3" },
    { id: "v24", vi: "dưa leo", kr: "오이", group: "Trồng trọt trên ruộng", color: "blue", audio: "./assets/audio/v24.mp3" },
    { id: "v25", vi: "bí ngô", kr: "호박", group: "Trồng trọt trên ruộng", color: "blue", audio: "./assets/audio/v25.mp3" },
    { id: "v26", vi: "cải thảo", kr: "배추", group: "Trồng trọt trên ruộng", color: "blue", audio: "./assets/audio/v26.mp3" },
    { id: "v27", vi: "củ cải trắng", kr: "무", group: "Trồng trọt trên ruộng", color: "blue", audio: "./assets/audio/v27.mp3" },
    { id: "v28", vi: "khoai lang", kr: "고구마", group: "Trồng trọt trên ruộng", color: "blue", audio: "./assets/audio/v28.mp3" },
    { id: "v29", vi: "khoai tây", kr: "감자", group: "Trồng trọt trên ruộng", color: "blue", audio: "./assets/audio/v29.mp3" },
    { id: "v30", vi: "hái", kr: "따다", group: "Trồng trọt trên ruộng", color: "blue", audio: "./assets/audio/v30.mp3" },
    { id: "v31", vi: "nhổ", kr: "뽑다", group: "Trồng trọt trên ruộng", color: "blue", audio: "./assets/audio/v31.mp3" },
    { id: "v32", vi: "đào củ", kr: "캐다", group: "Trồng trọt trên ruộng", color: "blue", audio: "./assets/audio/v32.mp3" },
    { id: "v33", vi: "hươu nước", kr: "고라니", group: "Trồng trọt trên ruộng", color: "blue", audio: "./assets/audio/v33.mp3" },
    { id: "v34", vi: "lá cây", kr: "잎사귀", group: "Trồng trọt trên ruộng", color: "blue", audio: "./assets/audio/v34.mp3" },
    { id: "v35", vi: "cành cây", kr: "나뭇가지", group: "Trồng trọt trên ruộng", color: "blue", audio: "./assets/audio/v35.mp3" },
    { id: "v36", vi: "dây rút", kr: "케이블타이", group: "Trồng trọt trên ruộng", color: "blue", audio: "./assets/audio/v36.mp3" },

    // Trồng cây ăn quả (26 thẻ - green)
    { id: "v37", vi: "vườn cây ăn quả", kr: "과수원", group: "Trồng cây ăn quả", color: "green", audio: "./assets/audio/v37.mp3" },
    { id: "v38", vi: "trái cây", kr: "과일", group: "Trồng cây ăn quả", color: "green", audio: "./assets/audio/v38.mp3" },
    { id: "v39", vi: "bọc túi (cho quả)", kr: "봉지를 씌우다", group: "Trồng cây ăn quả", color: "green", audio: "./assets/audio/v39.mp3" },
    { id: "v40", vi: "đeo khẩu trang", kr: "마스크를 쓰다", group: "Trồng cây ăn quả", color: "green", audio: "./assets/audio/v40.mp3" },
    { id: "v41", vi: "đeo găng tay", kr: "장갑을 끼다", group: "Trồng cây ăn quả", color: "green", audio: "./assets/audio/v41.mp3" },
    { id: "v42", vi: "thu hoạch", kr: "수확하다", group: "Trồng cây ăn quả", color: "green", audio: "./assets/audio/v42.mp3" },
    { id: "v43", vi: "cái thang", kr: "사다리", group: "Trồng cây ăn quả", color: "green", audio: "./assets/audio/v43.mp3" },
    { id: "v44", vi: "khuân vác, chở", kr: "나르다", group: "Trồng cây ăn quả", color: "green", audio: "./assets/audio/v44.mp3" },
    { id: "v45", vi: "gom lại", kr: "모으다", group: "Trồng cây ăn quả", color: "green", audio: "./assets/audio/v45.mp3" },
    { id: "v46", vi: "phun thuốc trừ sâu", kr: "농약을 뿌리다", group: "Trồng cây ăn quả", color: "green", audio: "./assets/audio/v46.mp3" },
    { id: "v47", vi: "máy cắt cỏ", kr: "예초기", group: "Trồng cây ăn quả", color: "green", audio: "./assets/audio/v47.mp3" },
    { id: "v48", vi: "nhổ cỏ dại", kr: "잡초를 제거하다", group: "Trồng cây ăn quả", color: "green", audio: "./assets/audio/v48.mp3" },
    { id: "v49", vi: "xếp / cho vào thùng", kr: "상자에 담다", group: "Trồng cây ăn quả", color: "green", audio: "./assets/audio/v49.mp3" },
    { id: "v50", vi: "chất lên xe tải", kr: "트럭에 싣다", group: "Trồng cây ăn quả", color: "green", audio: "./assets/audio/v50.mp3" },
    { id: "v51", vi: "đào", kr: "복숭아", group: "Trồng cây ăn quả", color: "green", audio: "./assets/audio/v51.mp3" },
    { id: "v52", vi: "dưa vàng", kr: "참외", group: "Trồng cây ăn quả", color: "green", audio: "./assets/audio/v52.mp3" },
    { id: "v53", vi: "lê", kr: "배", group: "Trồng cây ăn quả", color: "green", audio: "./assets/audio/v53.mp3" },
    { id: "v54", vi: "hồng", kr: "감", group: "Trồng cây ăn quả", color: "green", audio: "./assets/audio/v54.mp3" },
    { id: "v55", vi: "quýt", kr: "귤", group: "Trồng cây ăn quả", color: "green", audio: "./assets/audio/v55.mp3" },
    { id: "v56", vi: "việt quất", kr: "블루베리", group: "Trồng cây ăn quả", color: "green", audio: "./assets/audio/v56.mp3" },
    { id: "v57", vi: "nho", kr: "포도", group: "Trồng cây ăn quả", color: "green", audio: "./assets/audio/v57.mp3" },
    { id: "v58", vi: "nhẹ nhàng, khẽ", kr: "살짝", group: "Trồng cây ăn quả", color: "green", audio: "./assets/audio/v58.mp3" },
    { id: "v59", vi: "chín (trái cây)", kr: "익다", group: "Trồng cây ăn quả", color: "green", audio: "./assets/audio/v59.mp3" },
    { id: "v60", vi: "đỏ", kr: "붉다", group: "Trồng cây ăn quả", color: "green", audio: "./assets/audio/v60.mp3" },
    { id: "v61", vi: "biến đổi, thay đổi", kr: "변하다", group: "Trồng cây ăn quả", color: "green", audio: "./assets/audio/v61.mp3" },
    { id: "v62", vi: "để lại vết tay", kr: "손자국이 남다", group: "Trồng cây ăn quả", color: "green", audio: "./assets/audio/v62.mp3" },

    // Từ vựng EPS bổ sung (12 thẻ - orange)
    { id: "v63", vi: "chất dinh dưỡng", kr: "영양분", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v63.mp3" },
    { id: "v64", vi: "lá rụng", kr: "낙엽", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v64.mp3" },
    { id: "v65", vi: "phòng ngừa, ngăn chặn", kr: "방지하다", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v65.mp3" },
    { id: "v66", vi: "xẻng nhỏ trồng cây", kr: "모종삽", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v66.mp3" },
    { id: "v67", vi: "nông trại thông minh", kr: "스마트팜", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v67.mp3" },
    { id: "v68", vi: "năng suất", kr: "생산성", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v68.mp3" },
    { id: "v69", vi: "sức lao động", kr: "노동력", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v69.mp3" },
    { id: "v70", vi: "tiết kiệm, cắt giảm", kr: "절감하다", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v70.mp3" },
    { id: "v71", vi: "sản lượng thu hoạch", kr: "수확량", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v71.mp3" },
    { id: "v72", vi: "chất lượng", kr: "품질", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v72.mp3" },
    { id: "v73", vi: "tối ưu hóa", kr: "최적화하다", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v73.mp3" },
    { id: "v74", vi: "phổ biến, nhân rộng", kr: "보급", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v74.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-(으)ㄹ까 하다' & '-지 말고' (15 thẻ — mặt trước ẩn quy tắc)
  grammar: [
    {
      id: "g01",
      branch: "eulkkahada",
      branchLabel: "-(으)ㄹ까 하다",
      prompt: "Thời tiết lạnh nên hôm nay tôi định ăn món gì ấm nóng. (먹다)",
      answer: "날씨가 추우니까 오늘은 따뜻한 음식을 먹을까 해요.",
      note: "먹다 có 받침 ㄱ -> -을까 해요",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: "g02",
      branch: "eulkkahada",
      branchLabel: "-(으)ㄹ까 하다",
      prompt: "Ngày mai tôi tính gieo hạt ngoài ruộng. (뿌리다)",
      answer: "내일은 밭에 씨앗을 뿌릴까 해요.",
      note: "뿌리다 không 받침 -> -ㄹ까 해요",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: "g03",
      branch: "eulkkahada",
      branchLabel: "-(으)ㄹ까 하다",
      prompt: "Tôi định dọn dẹp xưởng làm việc. (하다)",
      answer: "저는 작업장 청소를 할까 해요.",
      note: "하다 không 받침 -> -ㄹ까 해요",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: "g04",
      branch: "eulkkahada",
      branchLabel: "-(으)ㄹ까 하다",
      prompt: "Buổi chiều tôi tính hái dưa leo. (따다)",
      answer: "오후에 오이를 딸까 해요.",
      note: "따다 không 받침 -> -ㄹ까 해요",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: "g05",
      branch: "eulkkahada",
      branchLabel: "-(으)ㄹ까 하다",
      prompt: "Ngày mai tôi định trồng cây con ngoài ruộng. (심다)",
      answer: "내일은 밭에 모종을 심을까 해요.",
      note: "심다 có 받침 ㅁ -> -을까 해요",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: "g06",
      branch: "eulkkahada",
      branchLabel: "-(으)ㄹ까 하다",
      prompt: "Tôi tính mua khay gieo hạt. (사다)",
      answer: "파종 상자를 살까 해요.",
      note: "사다 không 받침 -> -ㄹ까 해요",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: "g07",
      branch: "eulkkahada",
      branchLabel: "-(으)ㄹ까 하다",
      prompt: "Cuối tuần tôi định lắp nhà kính. (설치하다)",
      answer: "주말에 비닐하우스를 설치할까 해요.",
      note: "설치하다 không 받침 -> -ㄹ까 해요",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: "g08",
      branch: "eulkkahada",
      branchLabel: "-(으)ㄹ까 하다",
      prompt: "Tôi tính chở phân bón bằng xe đẩy. (옮기다)",
      answer: "비료를 수레로 옮길까 해요.",
      note: "옮기다 không 받침 -> -ㄹ까 해요",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: "g09",
      branch: "jimalgo",
      branchLabel: "-지 말고",
      prompt: "Đừng cho táo vào thùng mà hãy phân loại trước đi. (담다)",
      answer: "사과를 상자에 담지 말고 분류 작업부터 하세요.",
      note: "Động từ + -지 말고",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: "g10",
      branch: "jimalgo",
      branchLabel: "-지 말고",
      prompt: "Hôm nay lạnh quá nên đừng làm việc mà nghỉ thôi. (하다)",
      answer: "오늘은 너무 추우니까 작업을 하지 말고 쉽시다.",
      note: "Động từ + -지 말고",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: "g11",
      branch: "jimalgo",
      branchLabel: "-지 말고",
      prompt: "Vì nóng nên đừng tắt điều hòa mà hãy bật để đó. (끄다)",
      answer: "더우니까 에어컨을 끄지 말고 켜 두세요.",
      note: "Động từ + -지 말고",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: "g12",
      branch: "jimalgo",
      branchLabel: "-지 말고",
      prompt: "Đừng để dưa vàng ở đó mà hãy chuyển sang bên kia đi. (두다)",
      answer: "참외를 거기에 두지 말고 저쪽으로 옮기세요.",
      note: "Động từ + -지 말고",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: "g13",
      branch: "jimalgo",
      branchLabel: "-지 말고",
      prompt: "Đừng trèo lên thang mà hãy đứng ở dưới hái. (올라가다)",
      answer: "사다리에 올라가지 말고 아래에서 따세요.",
      note: "Động từ + -지 말고",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: "g14",
      branch: "jimalgo",
      branchLabel: "-지 말고",
      prompt: "Rễ sâu nên đừng nhổ bằng tay mà hãy dùng cuốc nhỏ. (뽑다)",
      answer: "뿌리가 깊으니까 손으로 뽑지 말고 호미를 사용하세요.",
      note: "Động từ + -지 말고",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: "g15",
      branch: "jimalgo",
      branchLabel: "-지 말고",
      prompt: "Đừng hái đào xanh mà chỉ hái đào đỏ thôi. (따다)",
      answer: "초록색 복숭아는 따지 말고 붉은 복숭아만 따세요.",
      note: "Động từ + -지 말고",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: BẪY CHIA ĐUÔI '-(으)ㄹ까 하다' ([-을까 하다] vs [-ㄹ까 하다]) — 14 câu
  particles: [
    {
      id: 1,
      sentence: "집에서 책을 좀 읽( ? ) 해요.",
      hintVi: "읽다",
      options: ["-을까 하다", "-ㄹ까 하다"],
      answer: "-을까 하다",
      explanation: "읽다 có 받침 ㄺ -> 읽을까 해요."
    },
    {
      id: 2,
      sentence: "오늘은 따뜻한 음식을 먹( ? ) 해요.",
      hintVi: "먹다",
      options: ["-을까 하다", "-ㄹ까 하다"],
      answer: "-을까 하다",
      explanation: "먹다 có 받침 ㄱ -> 먹을까 해요."
    },
    {
      id: 3,
      sentence: "내일은 밭에 모종을 심( ? ) 해요.",
      hintVi: "심다",
      options: ["-을까 하다", "-ㄹ까 하다"],
      answer: "-을까 하다",
      explanation: "심다 có 받침 ㅁ -> 심을까 해요."
    },
    {
      id: 4,
      sentence: "오전에는 배추를 뽑( ? ) 해요.",
      hintVi: "뽑다",
      options: ["-을까 하다", "-ㄹ까 하다"],
      answer: "-을까 하다",
      explanation: "뽑다 có 받침 ㅂ -> 뽑을까 해요."
    },
    {
      id: 5,
      sentence: "과일을 먼저 물로 씻( ? ) 해요.",
      hintVi: "씻다",
      options: ["-을까 하다", "-ㄹ까 하다"],
      answer: "-을까 하다",
      explanation: "씻다 có 받침 ㅅ -> 씻을까 해요."
    },
    {
      id: 6,
      sentence: "바람이 불어서 문을 닫( ? ) 해요.",
      hintVi: "닫다",
      options: ["-을까 하다", "-ㄹ까 하다"],
      answer: "-을까 하다",
      explanation: "닫다 có 받침 ㄷ -> 닫을까 해요."
    },
    {
      id: 7,
      sentence: "상자에 귤을 넣( ? ) 해요.",
      hintVi: "넣다",
      options: ["-을까 하다", "-ㄹ까 하다"],
      answer: "-을까 하다",
      explanation: "넣다 có 받침 ㅎ -> 넣을까 해요."
    },
    {
      id: 8,
      sentence: "피곤해서 일찍 자( ? ) 해요.",
      hintVi: "자다",
      options: ["-을까 하다", "-ㄹ까 하다"],
      answer: "-ㄹ까 하다",
      explanation: "자다 không 받침 -> 잘까 해요."
    },
    {
      id: 9,
      sentence: "더워서 창문을 열( ? ) 해요.",
      hintVi: "열다",
      options: ["-을까 하다", "-ㄹ까 하다"],
      answer: "-ㄹ까 하다",
      explanation: "열다 có 받침 ㄹ -> 열까 해요."
    },
    {
      id: 10,
      sentence: "오후에는 오이를 따( ? ) 해요.",
      hintVi: "따다",
      options: ["-을까 하다", "-ㄹ까 하다"],
      answer: "-ㄹ까 하다",
      explanation: "따다 không 받침 -> 딸까 해요."
    },
    {
      id: 11,
      sentence: "파종 상자를 더 사( ? ) 해요.",
      hintVi: "사다",
      options: ["-을까 하다", "-ㄹ까 하다"],
      answer: "-ㄹ까 하다",
      explanation: "사다 không 받침 -> 살까 해요."
    },
    {
      id: 12,
      sentence: "호미로 감자를 캐( ? ) 해요.",
      hintVi: "캐다",
      options: ["-을까 하다", "-ㄹ까 하다"],
      answer: "-ㄹ까 하다",
      explanation: "캐다 không 받침 -> 캘까 해요."
    },
    {
      id: 13,
      sentence: "낫으로 벼를 베( ? ) 해요.",
      hintVi: "베다",
      options: ["-을까 하다", "-ㄹ까 하다"],
      answer: "-ㄹ까 하다",
      explanation: "베다 không 받침 -> 벨까 해요."
    },
    {
      id: 14,
      sentence: "곧 모내기를 해서 논에 물을 대( ? ) 해요.",
      hintVi: "대다",
      options: ["-을까 하다", "-ㄹ까 하다"],
      answer: "-ㄹ까 하다",
      explanation: "대다 không 받침 -> 댈까 해요."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      type: "문장을 읽고 맞는 그림 고르기 (Trang 164)",
      prompt: "다음 내용과 관계있는 그림을 고르십시오.",
      passage: "고추를 따고 있습니다.",
      optionSvgTypes: ["mulch_film", "pick_chili", "pull_cabbage", "spray_pesticide"],
      options: ["비닐을 덮고 있습니다.", "고추를 따고 있습니다.", "배추를 뽑고 있습니다.", "농약을 뿌리고 있습니다."],
      correctIndex: 1,
      explanation: "고추를 따고 있습니다 là đang hái ớt (hình ②). Hình ① là đang phủ bạt nilon (비닐을 덮다), ③ là đang nhổ cải thảo (배추를 뽑다), ④ là đang phun thuốc trừ sâu (농약을 뿌리다)."
    },
    {
      id: 2,
      type: "빈칸에 들어갈 말 고르기 (Trang 164)",
      prompt: "빈칸에 들어갈 알맞은 것을 고르십시오.",
      passage: "모종을 심기 전에 ( ____ )을/를 뿌립니다. 그러면 땅에 영양분이 많아져서 작물이 튼튼하게 자랄 수 있습니다.",
      options: ["씨앗", "농약", "거름", "낙엽"],
      correctIndex: 2,
      explanation: "Để đất có nhiều chất dinh dưỡng (영양분) giúp cây con lớn khỏe mạnh trước khi trồng, người ta bón phân (거름을 뿌리다)."
    },
    {
      id: 3,
      type: "빈칸에 들어갈 말 고르기 (Trang 164)",
      prompt: "빈칸에 들어갈 알맞은 것을 고르십시오.",
      passage: "포도에 봉지를 ( ____ ) 농약이 포도에 닿지 않습니다. 그리고 비에 맞지 않고 새가 먹는 것도 방지할 수 있어서 좋습니다.",
      options: ["옮기면", "뽑으면", "씌우면", "박으면"],
      correctIndex: 2,
      explanation: "Nếu bọc túi cho nho (포도에 봉지를 씌우면) thì thuốc trừ sâu không dính vào nho, tránh mưa và ngăn chim ăn."
    },
    {
      id: 4,
      type: "설명하는 도구 고르기 (Trang 164)",
      prompt: "다음은 무엇에 대한 설명입니까?",
      passage: "밭에서 고구마를 캐거나 잡초의 뿌리를 제거할 때 손에 들고 사용하는 작업 도구입니다.",
      options: ["삽", "호미", "곡괭이", "모종삽"],
      correctIndex: 1,
      explanation: "Dụng cụ cầm tay dùng ở ruộng để đào khoai lang (고구마를 캐다) hoặc nhổ rễ cỏ dại (잡초의 뿌리를 제거하다) là cuốc nhỏ (호미)."
    },
    {
      id: 5,
      type: "글을 읽고 내용과 같은 것 고르기 (Trang 164)",
      prompt: "다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "스마트팜은 생산성을 향상시키기 위하여 정보통신기술을 활용하는 농업 방식입니다. 빅데이터와 인공지능 기술을 활용하여 농작물의 성장 조건을 최적화하기 때문에 노동력을 줄이는 데도 도움을 줍니다. 한국에서는 스마트팜을 활용하여 과일, 쌈채소뿐만 아니라 허브류 재배도 하고 있습니다. 그리고 정부에서는 스마트팜 보급과 발전을 위해 다양한 정책으로 지원하고 있습니다.",
      vocab: [
        { kr: "스마트팜", vi: "nông trại thông minh" },
        { kr: "생산성", vi: "năng suất" },
        { kr: "향상시키다", vi: "nâng cao, cải thiện" },
        { kr: "정보통신기술", vi: "công nghệ thông tin & truyền thông (ICT)" },
        { kr: "활용하다", vi: "ứng dụng, tận dụng" },
        { kr: "최적화하다", vi: "tối ưu hóa" },
        { kr: "노동력", vi: "sức lao động" },
        { kr: "쌈채소", vi: "rau cuốn (xà lách, lá vừng...)" },
        { kr: "허브류", vi: "các loại thảo mộc" },
        { kr: "보급", vi: "phổ biến, nhân rộng" }
      ],
      translation: "Nông trại thông minh là phương thức nông nghiệp ứng dụng công nghệ thông tin và truyền thông (ICT) nhằm nâng cao năng suất. Nhờ tận dụng dữ liệu lớn (Big Data) và trí tuệ nhân tạo (AI) để tối ưu hóa điều kiện sinh trưởng của cây trồng nên phương thức này còn giúp giảm bớt sức lao động. Tại Hàn Quốc, nông trại thông minh không chỉ được dùng để trồng trái cây, rau cuốn mà còn cả các loại thảo mộc. Ngoài ra, chính phủ cũng đang hỗ trợ bằng nhiều chính sách khác nhau để phổ biến và phát triển nông trại thông minh.",
      options: [
        "스마트팜은 정부의 지원 없이 운영되고 있습니다.",
        "스마트팜 방식을 이용하면 사람이 해야 할 일이 많아집니다.",
        "한국에서는 스마트팜 방식으로 쌈채소를 재배하지 않습니다.",
        "스마트팜은 농작물의 성장을 위해 인공지능 기술을 활용합니다."
      ],
      correctIndex: 3,
      explanation: "Đoạn văn nêu rõ nông trại thông minh sử dụng dữ liệu lớn và công nghệ trí tuệ nhân tạo (인공지능 기술) để tối ưu hóa điều kiện sinh trưởng của nông sản."
    },
    {
      id: 6,
      type: "문법 확인 — '-(으)ㄹ까 하다' (Câu mở rộng)",
      prompt: "다음 중 문법적으로 맞는 문장을 고르십시오.",
      options: [
        "내일은 밭에 모종을 심을까 해요.",
        "내일은 밭에 모종을 심ㄹ까 해요.",
        "오후에 오이를 따을까 해요.",
        "파종 상자를 사을까 해요."
      ],
      correctIndex: 0,
      explanation: "심다 có 받침 ㅁ -> 심을까 해요 (đúng). Các câu sai phải sửa thành 딸까 해요 (따다 không 받침), 살까 해요 (사다 không 받침)."
    },
    {
      id: 7,
      type: "빈칸 채우기 — '-지 말고' (Câu mở rộng)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "초록색 복숭아는 ( ____ ) 붉은 복숭아만 따세요.",
      options: ["따지 말고", "따기 전에", "따는 대신에", "따거나"],
      correctIndex: 0,
      explanation: "Đừng hái đào xanh mà chỉ hái đào đỏ thôi -> 따지 말고."
    },
    {
      id: 8,
      type: "어휘 확인 — Nông cụ (Câu mở rộng)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "논에서 ( ____ )(으)로 벼를 벱니다.",
      options: ["낫", "삽", "호미", "사다리"],
      correctIndex: 0,
      explanation: "Ở ruộng lúa nước (논), người ta dùng cái liềm (낫) để gặt lúa (벼를 베다)."
    }
  ]
};
