const LESSON_DATA = {
  meta: {
    lessonNumber: 38,
    titleKr: "기계 조립",
    titleVi: "Lắp ráp máy móc",
    pdfPath: "./assets/pdf/Dap_an_Bai_38_EPS.pdf",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai38"
  },

  // TAB 1: LUYỆN NGHE DỤNG CỤ & LẮP RÁP MÁY MÓC (12 câu — phân bổ đều đáp án đúng 0/1/2/3)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Phân biệt các loại kìm",
      audio: "./assets/audio/q01.mp3",
      transcript: "플라이어",
      translation: "kìm thường",
      answer: "플라이어",
      options: ["플라이어", "롱 노즈 플라이어", "펜치", "니퍼"],
      correctIndex: 0,
      explanation: "플라이어 là kìm thường, khác với 롱 노즈 플라이어 (kìm mũi nhọn)."
    },
    {
      id: 2,
      level: "Cấp 1 — Phân biệt các loại kìm",
      audio: "./assets/audio/q02.mp3",
      transcript: "롱 노즈 플라이어",
      translation: "kìm mũi nhọn",
      answer: "롱 노즈 플라이어",
      options: ["플라이어", "롱 노즈 플라이어", "펜치", "니퍼"],
      correctIndex: 1,
      explanation: "롱 노즈 플라이어 là kìm mũi nhọn dùng ở vị trí nhỏ hẹp."
    },
    {
      id: 3,
      level: "Cấp 1 — Phân biệt các loại kìm",
      audio: "./assets/audio/q03.mp3",
      transcript: "펜치",
      translation: "kìm điện / kìm cắt dây",
      answer: "펜치",
      options: ["니퍼", "플라이어", "펜치", "스패너"],
      correctIndex: 2,
      explanation: "펜치 là kìm điện / kìm cắt dây."
    },
    {
      id: 4,
      level: "Cấp 1 — Phân biệt các loại kìm",
      audio: "./assets/audio/q04.mp3",
      transcript: "니퍼",
      translation: "kìm cắt / kìm bấm",
      answer: "니퍼",
      options: ["펜치", "플라이어", "풀러", "니퍼"],
      correctIndex: 3,
      explanation: "니퍼 là kìm cắt / kìm bấm."
    },
    {
      id: 5,
      level: "Cấp 2 — Cờ lê & Mỏ lết",
      audio: "./assets/audio/q05.mp3",
      transcript: "스패너",
      translation: "cờ lê",
      answer: "스패너",
      options: ["스패너", "멍키 스패너", "토크 렌치", "육각 렌치"],
      correctIndex: 0,
      explanation: "스패너 là cờ lê thường, khác với 멍키 스패너 (mỏ lết điều chỉnh cỡ)."
    },
    {
      id: 6,
      level: "Cấp 2 — Cờ lê & Mỏ lết",
      audio: "./assets/audio/q06.mp3",
      transcript: "멍키 스패너",
      translation: "mỏ lết (điều chỉnh cỡ)",
      answer: "멍키 스패너",
      options: ["스패너", "멍키 스패너", "파이프 렌치", "토크 렌치"],
      correctIndex: 1,
      explanation: "멍키 스패너 là mỏ lết có thể điều chỉnh độ mở theo kích thước bu lông/đai ốc."
    },
    {
      id: 7,
      level: "Cấp 2 — Các loại cần siết & 렌치",
      audio: "./assets/audio/q07.mp3",
      transcript: "토크 렌치",
      translation: "cần siết lực",
      answer: "토크 렌치",
      options: ["육각 렌치", "파이프 렌치", "토크 렌치", "스패너"],
      correctIndex: 2,
      explanation: "토크 렌치 là cần siết lực dùng để siết bu lông đúng lực quy định."
    },
    {
      id: 8,
      level: "Cấp 2 — Các loại cần siết & 렌치",
      audio: "./assets/audio/q08.mp3",
      transcript: "육각 렌치",
      translation: "lục giác",
      answer: "육각 렌치",
      options: ["토크 렌치", "파이프 렌치", "멍키 스패너", "육각 렌치"],
      correctIndex: 3,
      explanation: "육각 렌치 là cây lục giác (dùng cho ốc đầu lục giác)."
    },
    {
      id: 9,
      level: "Cấp 3 — Kìm nước & Thao tác lắp ráp",
      audio: "./assets/audio/q09.mp3",
      transcript: "파이프 렌치",
      translation: "kìm nước / mỏ lết răng",
      answer: "파이프 렌치",
      options: ["파이프 렌치", "육각 렌치", "토크 렌치", "스패너"],
      correctIndex: 0,
      explanation: "파이프 렌치 là kìm nước / mỏ lết răng dùng để siết ống."
    },
    {
      id: 10,
      level: "Cấp 3 — Động từ đối lập (Siết chặt)",
      audio: "./assets/audio/q10.mp3",
      transcript: "조이다",
      translation: "siết chặt",
      answer: "조이다",
      options: ["풀다", "조이다", "조립하다", "분해하다"],
      correctIndex: 1,
      explanation: "조이다 là siết chặt, trái nghĩa với 풀다 (nới lỏng / tháo ra)."
    },
    {
      id: 11,
      level: "Cấp 3 — Động từ đối lập (Nới lỏng)",
      audio: "./assets/audio/q11.mp3",
      transcript: "풀다",
      translation: "nới lỏng / tháo",
      answer: "풀다",
      options: ["조이다", "고정하다", "풀다", "조절하다"],
      correctIndex: 2,
      explanation: "풀다 là nới lỏng hoặc tháo ốc vít ra."
    },
    {
      id: 12,
      level: "Cấp 3 — Phân biệt tuốc nơ vít",
      audio: "./assets/audio/q12.mp3",
      transcript: "일자 드라이버",
      translation: "tuốc nơ vít dẹt",
      answer: "일자 드라이버",
      options: ["십자드라이버", "베어링", "기어", "일자 드라이버"],
      correctIndex: 3,
      explanation: "일자 드라이버 là tuốc nơ vít dẹt, khác với 십자드라이버 (tuốc nơ vít 4 cạnh)."
    }
  ],

  // TAB 2: FLASHCARD DỤNG CỤ, LẮP RÁP & TỪ VỰNG EPS (58 thẻ đơn lẻ — không phiên âm ngoặc vuông)
  vocab: [
    // Dụng cụ & Linh kiện (25 thẻ - blue)
    { id: "v01", color: "blue", group: "Dụng cụ & Linh kiện", vi: "kìm thường", kr: "플라이어", audio: "./assets/audio/v01.mp3" },
    { id: "v02", color: "blue", group: "Dụng cụ & Linh kiện", vi: "kìm mũi nhọn", kr: "롱 노즈 플라이어", audio: "./assets/audio/v02.mp3" },
    { id: "v03", color: "blue", group: "Dụng cụ & Linh kiện", vi: "kìm điện / kìm cắt dây", kr: "펜치", audio: "./assets/audio/v03.mp3" },
    { id: "v04", color: "blue", group: "Dụng cụ & Linh kiện", vi: "kìm cắt / kìm bấm", kr: "니퍼", audio: "./assets/audio/v04.mp3" },
    { id: "v05", color: "blue", group: "Dụng cụ & Linh kiện", vi: "cờ lê", kr: "스패너", audio: "./assets/audio/v05.mp3" },
    { id: "v06", color: "blue", group: "Dụng cụ & Linh kiện", vi: "mỏ lết (điều chỉnh cỡ)", kr: "멍키 스패너", audio: "./assets/audio/v06.mp3" },
    { id: "v07", color: "blue", group: "Dụng cụ & Linh kiện", vi: "cần siết lực", kr: "토크 렌치", audio: "./assets/audio/v07.mp3" },
    { id: "v08", color: "blue", group: "Dụng cụ & Linh kiện", vi: "lục giác", kr: "육각 렌치", audio: "./assets/audio/v08.mp3" },
    { id: "v09", color: "blue", group: "Dụng cụ & Linh kiện", vi: "kìm nước / mỏ lết răng", kr: "파이프 렌치", audio: "./assets/audio/v09.mp3" },
    { id: "v10", color: "blue", group: "Dụng cụ & Linh kiện", vi: "bu lông", kr: "볼트", audio: "./assets/audio/v10.mp3" },
    { id: "v11", color: "blue", group: "Dụng cụ & Linh kiện", vi: "đai ốc", kr: "너트", audio: "./assets/audio/v11.mp3" },
    { id: "v12", color: "blue", group: "Dụng cụ & Linh kiện", vi: "đinh vít", kr: "나사못", audio: "./assets/audio/v12.mp3" },
    { id: "v13", color: "blue", group: "Dụng cụ & Linh kiện", vi: "siết chặt", kr: "조이다", audio: "./assets/audio/v13.mp3" },
    { id: "v14", color: "blue", group: "Dụng cụ & Linh kiện", vi: "nới lỏng / tháo", kr: "풀다", audio: "./assets/audio/v14.mp3" },
    { id: "v15", color: "blue", group: "Dụng cụ & Linh kiện", vi: "trạng thái", kr: "상태", audio: "./assets/audio/v15.mp3" },
    { id: "v16", color: "blue", group: "Dụng cụ & Linh kiện", vi: "xác nhận", kr: "확인하다", audio: "./assets/audio/v16.mp3" },
    { id: "v17", color: "blue", group: "Dụng cụ & Linh kiện", vi: "lắp ráp", kr: "조립하다", audio: "./assets/audio/v17.mp3" },
    { id: "v18", color: "blue", group: "Dụng cụ & Linh kiện", vi: "chắc chắn", kr: "단단하다", audio: "./assets/audio/v18.mp3" },
    { id: "v19", color: "blue", group: "Dụng cụ & Linh kiện", vi: "bị hư hại", kr: "파손되다", audio: "./assets/audio/v19.mp3" },
    { id: "v20", color: "blue", group: "Dụng cụ & Linh kiện", vi: "lỏng lẻo", kr: "느슨하다", audio: "./assets/audio/v20.mp3" },
    { id: "v21", color: "blue", group: "Dụng cụ & Linh kiện", vi: "cố định", kr: "고정하다", audio: "./assets/audio/v21.mp3" },
    { id: "v22", color: "blue", group: "Dụng cụ & Linh kiện", vi: "điều chỉnh", kr: "조절하다", audio: "./assets/audio/v22.mp3" },
    { id: "v23", color: "blue", group: "Dụng cụ & Linh kiện", vi: "dây thép", kr: "철사", audio: "./assets/audio/v23.mp3" },
    { id: "v24", color: "blue", group: "Dụng cụ & Linh kiện", vi: "lực, sức mạnh", kr: "힘", audio: "./assets/audio/v24.mp3" },
    { id: "v25", color: "blue", group: "Dụng cụ & Linh kiện", vi: "tháo rời", kr: "분해하다", audio: "./assets/audio/v25.mp3" },

    // Lắp ráp & Tháo rời (21 thẻ - green)
    { id: "v26", color: "green", group: "Lắp ráp & Tháo rời", vi: "tuốc nơ vít dẹt", kr: "일자 드라이버", audio: "./assets/audio/v26.mp3" },
    { id: "v27", color: "green", group: "Lắp ráp & Tháo rời", vi: "tuốc nơ vít 4 cạnh", kr: "십자드라이버", audio: "./assets/audio/v27.mp3" },
    { id: "v28", color: "green", group: "Lắp ráp & Tháo rời", vi: "vòng bi", kr: "베어링", audio: "./assets/audio/v28.mp3" },
    { id: "v29", color: "green", group: "Lắp ráp & Tháo rời", vi: "bánh răng", kr: "기어", audio: "./assets/audio/v29.mp3" },
    { id: "v30", color: "green", group: "Lắp ráp & Tháo rời", vi: "lò xo xoắn", kr: "코일 스프링", audio: "./assets/audio/v30.mp3" },
    { id: "v31", color: "green", group: "Lắp ráp & Tháo rời", vi: "cảo tháo vòng bi", kr: "풀러", audio: "./assets/audio/v31.mp3" },
    { id: "v32", color: "green", group: "Lắp ráp & Tháo rời", vi: "thước thủy (đo độ thăng bằng)", kr: "수준기", audio: "./assets/audio/v32.mp3" },
    { id: "v33", color: "green", group: "Lắp ráp & Tháo rời", vi: "hình lục giác", kr: "육각형", audio: "./assets/audio/v33.mp3" },
    { id: "v34", color: "green", group: "Lắp ráp & Tháo rời", vi: "hình tứ giác / chữ nhật", kr: "사각형", audio: "./assets/audio/v34.mp3" },
    { id: "v35", color: "green", group: "Lắp ráp & Tháo rời", vi: "hình tròn", kr: "원형", audio: "./assets/audio/v35.mp3" },
    { id: "v36", color: "green", group: "Lắp ráp & Tháo rời", vi: "bị mài mòn", kr: "마모되다", audio: "./assets/audio/v36.mp3" },
    { id: "v37", color: "green", group: "Lắp ráp & Tháo rời", vi: "thay thế", kr: "교체하다", audio: "./assets/audio/v37.mp3" },
    { id: "v38", color: "green", group: "Lắp ráp & Tháo rời", vi: "phát sinh, xuất hiện", kr: "생기다", audio: "./assets/audio/v38.mp3" },
    { id: "v39", color: "green", group: "Lắp ráp & Tháo rời", vi: "biến mất", kr: "없어지다", audio: "./assets/audio/v39.mp3" },
    { id: "v40", color: "green", group: "Lắp ráp & Tháo rời", vi: "độ nghiêng / dốc", kr: "경사", audio: "./assets/audio/v40.mp3" },
    { id: "v41", color: "green", group: "Lắp ráp & Tháo rời", vi: "giải quyết", kr: "해결", audio: "./assets/audio/v41.mp3" },
    { id: "v42", color: "green", group: "Lắp ráp & Tháo rời", vi: "nam châm", kr: "자석", audio: "./assets/audio/v42.mp3" },
    { id: "v43", color: "green", group: "Lắp ráp & Tháo rời", vi: "mang lại, lấy tới", kr: "가져오다", audio: "./assets/audio/v43.mp3" },
    { id: "v44", color: "green", group: "Lắp ráp & Tháo rời", vi: "bằng phẳng", kr: "평평하다", audio: "./assets/audio/v44.mp3" },
    { id: "v45", color: "green", group: "Lắp ráp & Tháo rời", vi: "trục", kr: "축", audio: "./assets/audio/v45.mp3" },
    { id: "v46", color: "green", group: "Lắp ráp & Tháo rời", vi: "quay, xoay", kr: "돌아가다", audio: "./assets/audio/v46.mp3" },

    // Từ vựng EPS bổ sung (12 thẻ - orange)
    { id: "v47", color: "orange", group: "Từ vựng EPS bổ sung", vi: "hộp đựng dụng cụ", kr: "공구함", audio: "./assets/audio/v47.mp3" },
    { id: "v48", color: "orange", group: "Từ vựng EPS bổ sung", vi: "trình tự / thứ tự công việc", kr: "작업 순서", audio: "./assets/audio/v48.mp3" },
    { id: "v49", color: "orange", group: "Từ vựng EPS bổ sung", vi: "làm lại (do lỗi)", kr: "재작업", audio: "./assets/audio/v49.mp3" },
    { id: "v50", color: "orange", group: "Từ vựng EPS bổ sung", vi: "đo đạc", kr: "측정하다", audio: "./assets/audio/v50.mp3" },
    { id: "v51", color: "orange", group: "Từ vựng EPS bổ sung", vi: "tách rời, tháo rời", kr: "분리하다", audio: "./assets/audio/v51.mp3" },
    { id: "v52", color: "orange", group: "Từ vựng EPS bổ sung", vi: "loại bỏ, gỡ bỏ", kr: "제거하다", audio: "./assets/audio/v52.mp3" },
    { id: "v53", color: "orange", group: "Từ vựng EPS bổ sung", vi: "bị gãy", kr: "부러지다", audio: "./assets/audio/v53.mp3" },
    { id: "v54", color: "orange", group: "Từ vựng EPS bổ sung", vi: "kích thước, thông số", kr: "치수", audio: "./assets/audio/v54.mp3" },
    { id: "v55", color: "orange", group: "Từ vựng EPS bổ sung", vi: "xe điện (EV)", kr: "전기차", audio: "./assets/audio/v55.mp3" },
    { id: "v56", color: "orange", group: "Từ vựng EPS bổ sung", vi: "xe chạy bằng hydro", kr: "수소차", audio: "./assets/audio/v56.mp3" },
    { id: "v57", color: "orange", group: "Từ vựng EPS bổ sung", vi: "thân thiện với môi trường", kr: "친환경", audio: "./assets/audio/v57.mp3" },
    { id: "v58", color: "orange", group: "Từ vựng EPS bổ sung", vi: "tự lái (ô tô tự hành)", kr: "자율주행", audio: "./assets/audio/v58.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-(으)면서' & '-는 중이다' (15 thẻ — mặt trước ẩn ghi chú quy tắc)
  grammar: [
    {
      id: "g01",
      branch: "myeonseo",
      branchLabel: "Đồng thời -(으)면서",
      prompt: "Madhu luôn vừa cười vừa nói chuyện. (웃다)",
      answer: "마두 씨는 항상 웃으면서 이야기를 해요.",
      note: "웃다 có 받침 ㅅ → 웃으면서",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: "g02",
      branch: "myeonseo",
      branchLabel: "Đồng thời -(으)면서",
      prompt: "Nguy hiểm nên đừng vừa làm việc vừa nói chuyện. (작업하다)",
      answer: "위험하니까 작업하면서 이야기하지 마세요.",
      note: "작업하다 không 받침 → 작업하면서",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: "g03",
      branch: "myeonseo",
      branchLabel: "Đồng thời -(으)면서",
      prompt: "Vừa dọn hộp dụng cụ vừa kiểm tra tình trạng dụng cụ nhé. (정리하다)",
      answer: "공구함을 정리하면서 공구 상태를 꼭 확인하세요.",
      note: "정리하다 không 받침 → 정리하면서",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: "g04",
      branch: "myeonseo",
      branchLabel: "Đồng thời -(으)면서",
      prompt: "Phải vừa kéo cờ lê về phía trước vừa xoay thì lắp ráp mới tốt. (당기다)",
      answer: "스패너를 앞쪽으로 당기면서 돌려야 조립이 잘돼요.",
      note: "당기다 không 받침 → 당기면서",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: "g05",
      branch: "myeonseo",
      branchLabel: "Đồng thời -(으)면서",
      prompt: "Ở nơi làm việc phải vừa giúp đỡ nhau vừa làm việc hòa thuận. (돕다)",
      answer: "직장에서는 서로 도우면서 사이좋게 일해야 돼요.",
      note: "돕다 bất quy tắc ㅂ → 도우면서",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: "g06",
      branch: "myeonseo",
      branchLabel: "Đồng thời -(으)면서",
      prompt: "Vừa kiểm tra bản vẽ vừa lắp ráp linh kiện để không phải làm lại. (확인하다)",
      answer: "재작업하지 않게 작업 도면을 확인하면서 부품을 조립하세요.",
      note: "확인하다 không 받침 → 확인하면서",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: "g07",
      branch: "myeonseo",
      branchLabel: "Đồng thời -(으)면서",
      prompt: "Hãy vừa giữ quy tắc an toàn vừa làm việc. (지키다)",
      answer: "안전 규칙을 지키면서 작업하세요.",
      note: "지키다 không 받침 → 지키면서",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: "g08",
      branch: "myeonseo",
      branchLabel: "Đồng thời -(으)면서",
      prompt: "Vừa xem bản vẽ vừa kiểm tra trình tự công việc. (보다)",
      answer: "작업 도면을 보면서 작업 순서를 확인하세요.",
      note: "보다 không 받침 → 보면서",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: "g09",
      branch: "jungida",
      branchLabel: "Đang diễn ra -는 중이다",
      prompt: "Bây giờ tôi đang chất sản phẩm lên xe tải. (싣다)",
      answer: "지금 트럭에 제품을 싣는 중입니다.",
      note: "Động từ + -는 중입니다",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: "g10",
      branch: "jungida",
      branchLabel: "Đang diễn ra -는 중이다",
      prompt: "Tổ trưởng đang nói chuyện với giám đốc. (나누다)",
      answer: "반장님은 지금 사장님과 이야기를 나누는 중이에요.",
      note: "Động từ + -는 중이에요",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: "g11",
      branch: "jungida",
      branchLabel: "Đang diễn ra -는 중이다",
      prompt: "Do lắp ráp sai nên bây giờ tôi đang tháo rời sản phẩm. (분해하다)",
      answer: "조립이 잘못되어서 지금 제품을 분해하는 중입니다.",
      note: "Động từ + -는 중입니다",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: "g12",
      branch: "jungida",
      branchLabel: "Đang diễn ra -는 중이다",
      prompt: "Bây giờ tôi đang dùng cờ lê siết chặt đai ốc. (조이다)",
      answer: "지금 스패너로 너트를 단단하게 조이는 중입니다.",
      note: "Động từ + -는 중입니다",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: "g13",
      branch: "jungida",
      branchLabel: "Đang diễn ra -는 중이다",
      prompt: "Tôi đang dùng tuốc nơ vít dẹt để tháo đinh vít. (풀다)",
      answer: "일자 드라이버로 나사못을 푸는 중입니다.",
      note: "풀다 bỏ ㄹ + -는 중입니다",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: "g14",
      branch: "jungida",
      branchLabel: "Đang diễn ra -는 중이다",
      prompt: "Tôi đang mang linh kiện cần lắp ráp từ kho tới. (가져오다)",
      answer: "조립할 부품을 창고에서 가져오는 중입니다.",
      note: "Động từ + -는 중입니다",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: "g15",
      branch: "jungida",
      branchLabel: "Đang diễn ra -는 중이다",
      prompt: "Khi máy đang hoạt động thì đừng tắt nguồn điện. (작동)",
      answer: "기계가 작동 중일 때는 전원을 끄지 마세요.",
      note: "Danh từ + 중일 때",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: BẪY CHIA ĐUÔI '-(으)면서' (14 câu — 2 nút chọn lớn)
  particles: [
    {
      id: 1,
      sentence: "의자에 앉( ? ) 쉬세요.",
      hintVi: "앉다",
      options: ["-으면서", "-면서"],
      answer: "-으면서",
      explanation: "앉다 có 받침 ㄵ → 앉으면서."
    },
    {
      id: 2,
      sentence: "작업하( ? ) 이야기하지 마세요.",
      hintVi: "작업하다",
      options: ["-으면서", "-면서"],
      answer: "-면서",
      explanation: "작업하다 không 받침 → 작업하면서."
    },
    {
      id: 3,
      sentence: "밥을 먹( ? ) 텔레비전을 봐요.",
      hintVi: "먹다",
      options: ["-으면서", "-면서"],
      answer: "-으면서",
      explanation: "먹다 có 받침 ㄱ → 먹으면서."
    },
    {
      id: 4,
      sentence: "제품을 만들( ? ) 도면을 보세요.",
      hintVi: "만들다",
      options: ["-으면서", "-면서"],
      answer: "-면서",
      explanation: "만들다 giữ nguyên ㄹ → 만들면서."
    },
    {
      id: 5,
      sentence: "서로 돕( ? ) 사이좋게 일해야 돼요.",
      hintVi: "돕다",
      options: ["-으면서", "-면서"],
      answer: "-면서",
      explanation: "돕다 bất quy tắc ㅂ → 도우면서."
    },
    {
      id: 6,
      sentence: "항상 웃( ? ) 이야기를 해요.",
      hintVi: "웃다",
      options: ["-으면서", "-면서"],
      answer: "-으면서",
      explanation: "웃다 có 받침 ㅅ → 웃으면서."
    },
    {
      id: 7,
      sentence: "도면을 보( ? ) 부품을 조립하세요.",
      hintVi: "보다",
      options: ["-으면서", "-면서"],
      answer: "-면서",
      explanation: "보다 không 받침 → 보면서."
    },
    {
      id: 8,
      sentence: "스패너를 앞쪽으로 당기( ? ) 돌리세요.",
      hintVi: "당기다",
      options: ["-으면서", "-면서"],
      answer: "-면서",
      explanation: "당기다 không 받침 → 당기면서."
    },
    {
      id: 9,
      sentence: "설명서를 읽( ? ) 기계를 점검하세요.",
      hintVi: "읽다",
      options: ["-으면서", "-면서"],
      answer: "-으면서",
      explanation: "읽다 có 받침 ㄺ → 읽으면서."
    },
    {
      id: 10,
      sentence: "공구함을 정리하( ? ) 상태를 확인하세요.",
      hintVi: "정리하다",
      options: ["-으면서", "-면서"],
      answer: "-면서",
      explanation: "정리하다 không 받침 → 정리하면서."
    },
    {
      id: 11,
      sentence: "음악을 듣( ? ) 운동해요.",
      hintVi: "듣다",
      options: ["-으면서", "-면서"],
      answer: "-으면서",
      explanation: "듣다 bất quy tắc ㄷ → 들으면서."
    },
    {
      id: 12,
      sentence: "너트를 조이( ? ) 힘을 조절하세요.",
      hintVi: "조이다",
      options: ["-으면서", "-면서"],
      answer: "-면서",
      explanation: "조이다 không 받침 → 조이면서."
    },
    {
      id: 13,
      sentence: "창문을 닫( ? ) 불을 끄세요.",
      hintVi: "닫다",
      options: ["-으면서", "-면서"],
      answer: "-으면서",
      explanation: "닫다 có 받침 ㄷ → 닫으면서."
    },
    {
      id: 14,
      sentence: "나사를 풀( ? ) 부품을 분리하세요.",
      hintVi: "풀다",
      options: ["-으면서", "-면서"],
      answer: "-면서",
      explanation: "풀다 giữ nguyên ㄹ → 풀면서."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT — phân bổ đều đáp án đúng 0/1/2/3)
  reading: [
    {
      id: 1,
      type: "Chọn từ đúng theo tranh (Trang 94)",
      prompt: "다음 그림을 보고 맞는 것을 고르십시오.",
      svgType: "screwdriver",
      passage: "",
      options: [
        "① 멍키 스패너",
        "② 망치",
        "③ 드라이버",
        "④ 못"
      ],
      correctIndex: 2,
      explanation: "③ 드라이버 (tuốc nơ vít) — hình vẽ minh họa cái tuốc nơ vít dùng để vặn ốc vít (드라이버입니다.)."
    },
    {
      id: 2,
      type: "Nhóm từ liên quan (Trang 94)",
      prompt: "다음 단어와 관계있는 것은 무엇입니까?",
      passage: "스패너",
      options: [
        "① 기계",
        "② 공구",
        "③ 자재",
        "④ 부품"
      ],
      correctIndex: 1,
      explanation: "② 공구 (dụng cụ) — 스패너 (cờ lê) là một loại dụng cụ cầm tay."
    },
    {
      id: 3,
      type: "Chọn câu đúng cách dùng từ vựng (Trang 94)",
      prompt: "다음 중 단어의 쓰임이 맞는 문장을 고르십시오.",
      passage: "",
      options: [
        "① 펜치로 철사를 재요.",
        "② 니퍼로 철사를 뚫어요.",
        "③ 스패너로 너트를 묶어요.",
        "④ 드라이버로 나사를 돌려요."
      ],
      correctIndex: 3,
      explanation: "④ đúng — 드라이버로 나사를 돌려요 (dùng tuốc nơ vít vặn ốc vít)."
    },
    {
      id: 4,
      type: "Điền vào chỗ trống (Trang 94)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "오늘은 기계 ( &nbsp;&nbsp;&nbsp;&nbsp; )을/를 하는 날입니다. 제대로 작동하는지 확인해야 합니다.",
      options: [
        "① 점검",
        "② 청소",
        "③ 포장",
        "④ 분류"
      ],
      correctIndex: 0,
      explanation: "① 점검 (kiểm tra, bảo dưỡng) — kiểm tra xem máy có hoạt động đúng cách không."
    },
    {
      id: 5,
      type: "Đọc hiểu đoạn văn (Trang 94)",
      prompt: "다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "한국의 자동차 산업은 한국 경제 성장을 이끄는 중요한 산업 중 하나입니다. 2023년 기준 한국의 자동차 시장 점유율은 일본, 유럽, 중국, 미국에 이어 세계 5위입니다. 한국의 자동차 회사들은 미래의 자동차 기술인 전기차, 수소차와 같은 친환경 자동차기술과 자율주행 기술 개발에 많은 투자를 하고 있습니다.",
      options: [
        "① 미국은 2023년에 세계에서 가장 많은 자동차를 생산했습니다.",
        "② 2023년 한국의 자동차 시장 점유율은 세계에서 다섯 번째로 높습니다.",
        "③ 한국의 자동차 기업들은 수소차 개발에 투자를 하지 않습니다.",
        "④ 한국의 자동차 기업들은 자율주행 기술 개발에 관심이 없습니다."
      ],
      correctIndex: 1,
      explanation: "② đúng — đoạn văn nêu rõ tính đến năm 2023, thị phần ô tô Hàn Quốc đứng thứ 5 thế giới (sau Nhật Bản, châu Âu, Trung Quốc và Mỹ).",
      translation: "Ngành công nghiệp ô tô của Hàn Quốc là một trong những ngành quan trọng dẫn dắt sự tăng trưởng kinh tế Hàn Quốc. Tính đến năm 2023, thị phần thị trường ô tô của Hàn Quốc đứng thứ 5 thế giới sau Nhật Bản, châu Âu, Trung Quốc và Mỹ. Các công ty ô tô Hàn Quốc đang đầu tư nhiều vào phát triển công nghệ xe tự lái và công nghệ ô tô thân thiện với môi trường như xe điện, xe hydro — những công nghệ ô tô của tương lai.",
      vocab: [
        { kr: "자동차 산업", vi: "ngành công nghiệp ô tô" },
        { kr: "경제 성장", vi: "tăng trưởng kinh tế" },
        { kr: "이끌다", vi: "dẫn dắt" },
        { kr: "시장 점유율", vi: "thị phần" },
        { kr: "전기차", vi: "xe điện (EV)" },
        { kr: "수소차", vi: "xe chạy bằng hydro" },
        { kr: "친환경", vi: "thân thiện với môi trường" },
        { kr: "자율주행", vi: "tự lái (ô tô tự hành)" },
        { kr: "투자하다", vi: "đầu tư" }
      ]
    },
    {
      id: 6,
      type: "Câu mở rộng (Ngữ pháp -(으)면서)",
      prompt: "다음 중 문법적으로 맞는 문장을 고르십시오.",
      passage: "",
      options: [
        "① 직장에서는 서로 돕으면서 일해야 돼요.",
        "② 제품을 만들으면서 도면을 보세요.",
        "③ 직장에서는 서로 도우면서 일해야 돼요.",
        "④ 나사를 풀으면서 분리하세요."
      ],
      correctIndex: 2,
      explanation: "③ đúng — 돕다 (bất quy tắc ㅂ) + -(으)면서 → 도우면서. Sai: ① 돕으면서 → 도우면서; ② 만들으면서 → 만들면서; ④ 풀으면서 → 풀면서."
    },
    {
      id: 7,
      type: "Câu mở rộng (Ngữ pháp -는 중이다)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "지금 일자 드라이버로 나사못을 ( &nbsp;&nbsp;&nbsp;&nbsp; ).",
      options: [
        "① 푸는 중입니다",
        "② 풀는 중입니다",
        "③ 풀던데요",
        "④ 풀자고 했습니다"
      ],
      correctIndex: 0,
      explanation: "① 푸는 중입니다 — 풀다 bỏ ㄹ + -는 중입니다 → 푸는 중입니다."
    },
    {
      id: 8,
      type: "Câu mở rộng (Từ vựng Bài 38)",
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "부품이 단단하게 고정되어 있어서 ( &nbsp;&nbsp;&nbsp;&nbsp; )을/를 사용해서 분리했습니다.",
      options: [
        "① 수준기",
        "② 코일 스프링",
        "③ 자석",
        "④ 풀러"
      ],
      correctIndex: 3,
      explanation: "④ 풀러 (cảo tháo vòng bi) — dùng để tháo tách các bộ phận được cố định chắc chắn."
    }
  ]
};
