const LESSON_DATA = {
  meta: {
    lessonId: "bai_56",
    titleKr: "산업 재해 및 응급 처치",
    titleVi: "Tai nạn lao động & Sơ cứu",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai56",
    pdfPath: "./assets/pdf/Dap_an_Bai_56_EPS.pdf"
  },

  // TAB 1: LUYỆN NGHE THIẾT BỊ PCCC, TAI NẠN & SƠ CỨU (12 câu)
  listening: [
    {
      id: 1,
      level: "Thiết bị PCCC",
      audio: "./assets/audio/q01.mp3",
      transcript: "소화기",
      answer: "소화기",
      translation: "bình chữa cháy",
      options: ["소화기", "소방호스릴", "화재 경보기", "방화문"],
      correctIndex: 0,
      explanation: "소화기 là bình chữa cháy cầm tay dùng để dập lửa ban đầu."
    },
    {
      id: 2,
      level: "Thiết bị PCCC",
      audio: "./assets/audio/q02.mp3",
      transcript: "소방호스릴",
      answer: "소방호스릴",
      translation: "cuộn vòi chữa cháy",
      options: ["소화기", "소방호스릴", "소방 사다리", "화재 경보기"],
      correctIndex: 1,
      explanation: "소방호스릴 (소화전) là cuộn vòi / trụ nước chữa cháy nối với đường ống nước."
    },
    {
      id: 3,
      level: "Thiết bị PCCC",
      audio: "./assets/audio/q03.mp3",
      transcript: "화재 경보기",
      answer: "화재 경보기",
      translation: "chuông báo cháy",
      options: ["소화기", "방화문", "화재 경보기", "화재 비상 전화"],
      correctIndex: 2,
      explanation: "화재 경보기 là chuông báo cháy tự động hoặc nút nhấn báo cháy khi có hỏa hoạn."
    },
    {
      id: 4,
      level: "Thiết bị PCCC",
      audio: "./assets/audio/q04.mp3",
      transcript: "방화문",
      answer: "방화문",
      translation: "cửa chống cháy",
      options: ["소화기", "소방호스릴", "소방 사다리", "방화문"],
      correctIndex: 3,
      explanation: "방화문 là cửa chống cháy được lắp đặt để ngăn lửa lan rộng."
    },
    {
      id: 5,
      level: "Chấn thương",
      audio: "./assets/audio/q05.mp3",
      transcript: "삐다",
      answer: "삐다",
      translation: "bị bong gân, trật khớp",
      options: ["삐다", "베이다", "데다", "넘어지다"],
      correctIndex: 0,
      explanation: "삐다 là bị bong gân, trật khớp (ví dụ: 발목을 삐다)."
    },
    {
      id: 6,
      level: "Chấn thương",
      audio: "./assets/audio/q06.mp3",
      transcript: "베이다",
      answer: "베이다",
      translation: "bị cắt, đứt tay",
      options: ["삐다", "베이다", "데다", "넘어지다"],
      correctIndex: 1,
      explanation: "베이다 là bị cắt / đứt tay do vật sắc nhọn (ví dụ: 손가락이 베이다)."
    },
    {
      id: 7,
      level: "Chấn thương",
      audio: "./assets/audio/q07.mp3",
      transcript: "데다",
      answer: "데다",
      translation: "bị bỏng",
      options: ["삐다", "베이다", "데다", "넘어지다"],
      correctIndex: 2,
      explanation: "데다 là bị bỏng do lửa hoặc bề mặt nóng (ví dụ: 손을 데다)."
    },
    {
      id: 8,
      level: "Chấn thương",
      audio: "./assets/audio/q08.mp3",
      transcript: "넘어지다",
      answer: "넘어지다",
      translation: "bị trượt ngã, vấp ngã",
      options: ["삐다", "베이다", "데다", "넘어지다"],
      correctIndex: 3,
      explanation: "넘어지다 là bị trượt ngã, vấp ngã (ví dụ: 바닥이 미끄러워서 넘어지다)."
    },
    {
      id: 9,
      level: "Tai nạn & Ứng phó",
      audio: "./assets/audio/q09.mp3",
      transcript: "감전",
      answer: "감전",
      translation: "điện giật",
      options: ["감전", "질식", "기계 재해", "무너짐"],
      correctIndex: 0,
      explanation: "감전 là tai nạn điện giật, việc đầu tiên cần làm là ngắt điện (전원 차단)."
    },
    {
      id: 10,
      level: "Tai nạn & Ứng phó",
      audio: "./assets/audio/q10.mp3",
      transcript: "질식",
      answer: "질식",
      translation: "ngạt thở",
      options: ["감전", "질식", "화재", "무너짐"],
      correctIndex: 1,
      explanation: "질식 là bị ngạt thở do thiếu oxy hoặc khí độc, cần dừng việc và sơ tán."
    },
    {
      id: 11,
      level: "Tai nạn & Ứng phó",
      audio: "./assets/audio/q11.mp3",
      transcript: "기계 재해",
      answer: "기계 재해",
      translation: "tai nạn máy móc",
      options: ["감전", "질식", "기계 재해", "유해 물질 유출"],
      correctIndex: 2,
      explanation: "기계 재해 là tai nạn máy móc, cần dừng máy ngay lập tức (기계 정지)."
    },
    {
      id: 12,
      level: "Tai nạn & Ứng phó",
      audio: "./assets/audio/q12.mp3",
      transcript: "유해 물질 유출",
      answer: "유해 물질 유출",
      translation: "rò rỉ chất độc hại",
      options: ["감전", "기계 재해", "화재", "유해 물질 유출"],
      correctIndex: 3,
      explanation: "유해 물질 유출 là rò rỉ chất độc hại, cần khóa van (밸브 차단) và sơ tán."
    }
  ],

  // TAB 2: FLASHCARD PCCC, ỨNG PHÓ KHẨN CẤP & SƠ CỨU (50 thẻ đơn lẻ)
  vocab: [
    // Thiết bị PCCC & Tai nạn (blue - 26 thẻ)
    { id: "v01", kr: "소화기", vi: "bình chữa cháy", group: "Thiết bị PCCC & Tai nạn", color: "blue", audio: "./assets/audio/v01.mp3" },
    { id: "v02", kr: "소방호스릴", vi: "cuộn vòi chữa cháy", group: "Thiết bị PCCC & Tai nạn", color: "blue", audio: "./assets/audio/v02.mp3" },
    { id: "v03", kr: "소화전", vi: "trụ nước chữa cháy", group: "Thiết bị PCCC & Tai nạn", color: "blue", audio: "./assets/audio/v03.mp3" },
    { id: "v04", kr: "소방 사다리", vi: "thang chữa cháy", group: "Thiết bị PCCC & Tai nạn", color: "blue", audio: "./assets/audio/v04.mp3" },
    { id: "v05", kr: "소방장비", vi: "thiết bị chữa cháy", group: "Thiết bị PCCC & Tai nạn", color: "blue", audio: "./assets/audio/v05.mp3" },
    { id: "v06", kr: "화재 경보기", vi: "chuông báo cháy", group: "Thiết bị PCCC & Tai nạn", color: "blue", audio: "./assets/audio/v06.mp3" },
    { id: "v07", kr: "화재 비상 전화", vi: "điện thoại báo cháy", group: "Thiết bị PCCC & Tai nạn", color: "blue", audio: "./assets/audio/v07.mp3" },
    { id: "v08", kr: "방화문", vi: "cửa chống cháy", group: "Thiết bị PCCC & Tai nạn", color: "blue", audio: "./assets/audio/v08.mp3" },
    { id: "v09", kr: "삐다", vi: "bị bong gân, trật khớp", group: "Thiết bị PCCC & Tai nạn", color: "blue", audio: "./assets/audio/v09.mp3" },
    { id: "v10", kr: "베이다", vi: "bị cắt, đứt tay", group: "Thiết bị PCCC & Tai nạn", color: "blue", audio: "./assets/audio/v10.mp3" },
    { id: "v11", kr: "데다", vi: "bị bỏng", group: "Thiết bị PCCC & Tai nạn", color: "blue", audio: "./assets/audio/v11.mp3" },
    { id: "v12", kr: "넘어지다", vi: "bị ngã", group: "Thiết bị PCCC & Tai nạn", color: "blue", audio: "./assets/audio/v12.mp3" },
    { id: "v13", kr: "감전", vi: "điện giật", group: "Thiết bị PCCC & Tai nạn", color: "blue", audio: "./assets/audio/v13.mp3" },
    { id: "v14", kr: "전원 차단", vi: "ngắt nguồn điện", group: "Thiết bị PCCC & Tai nạn", color: "blue", audio: "./assets/audio/v14.mp3" },
    { id: "v15", kr: "질식", vi: "ngạt thở", group: "Thiết bị PCCC & Tai nạn", color: "blue", audio: "./assets/audio/v15.mp3" },
    { id: "v16", kr: "작업 중지", vi: "dừng công việc", group: "Thiết bị PCCC & Tai nạn", color: "blue", audio: "./assets/audio/v16.mp3" },
    { id: "v17", kr: "대피", vi: "sơ tán", group: "Thiết bị PCCC & Tai nạn", color: "blue", audio: "./assets/audio/v17.mp3" },
    { id: "v18", kr: "기계 재해", vi: "tai nạn máy móc", group: "Thiết bị PCCC & Tai nạn", color: "blue", audio: "./assets/audio/v18.mp3" },
    { id: "v19", kr: "기계 정지", vi: "dừng máy", group: "Thiết bị PCCC & Tai nạn", color: "blue", audio: "./assets/audio/v19.mp3" },
    { id: "v20", kr: "유해 물질 유출", vi: "rò rỉ chất độc hại", group: "Thiết bị PCCC & Tai nạn", color: "blue", audio: "./assets/audio/v20.mp3" },
    { id: "v21", kr: "밸브 차단", vi: "khóa van", group: "Thiết bị PCCC & Tai nạn", color: "blue", audio: "./assets/audio/v21.mp3" },
    { id: "v22", kr: "화재", vi: "hỏa hoạn, cháy", group: "Thiết bị PCCC & Tai nạn", color: "blue", audio: "./assets/audio/v22.mp3" },
    { id: "v23", kr: "무너짐", vi: "sập đổ", group: "Thiết bị PCCC & Tai nạn", color: "blue", audio: "./assets/audio/v23.mp3" },
    { id: "v24", kr: "인화성 물질 유출", vi: "rò rỉ chất dễ cháy", group: "Thiết bị PCCC & Tai nạn", color: "blue", audio: "./assets/audio/v24.mp3" },
    { id: "v25", kr: "점화원 제거", vi: "loại bỏ nguồn lửa", group: "Thiết bị PCCC & Tai nạn", color: "blue", audio: "./assets/audio/v25.mp3" },
    { id: "v26", kr: "화기 사용 금지", vi: "cấm dùng lửa", group: "Thiết bị PCCC & Tai nạn", color: "blue", audio: "./assets/audio/v26.mp3" },

    // Quy trình ứng phó khẩn cấp (green - 12 thẻ)
    { id: "v27", kr: "사고 발생", vi: "xảy ra tai nạn", group: "Quy trình ứng phó khẩn cấp", color: "green", audio: "./assets/audio/v27.mp3" },
    { id: "v28", kr: "긴급 대피", vi: "sơ tán khẩn cấp", group: "Quy trình ứng phó khẩn cấp", color: "green", audio: "./assets/audio/v28.mp3" },
    { id: "v29", kr: "응급조치", vi: "xử lý khẩn cấp", group: "Quy trình ứng phó khẩn cấp", color: "green", audio: "./assets/audio/v29.mp3" },
    { id: "v30", kr: "외치다", vi: "hét lên", group: "Quy trình ứng phó khẩn cấp", color: "green", audio: "./assets/audio/v30.mp3" },
    { id: "v31", kr: "화재 경보기 누르기", vi: "nhấn chuông báo cháy", group: "Quy trình ứng phó khẩn cấp", color: "green", audio: "./assets/audio/v31.mp3" },
    { id: "v32", kr: "소화기로 진화하기", vi: "dập lửa bằng bình chữa cháy", group: "Quy trình ứng phó khẩn cấp", color: "green", audio: "./assets/audio/v32.mp3" },
    { id: "v33", kr: "상태 파악하기", vi: "nắm bắt tình trạng", group: "Quy trình ứng phó khẩn cấp", color: "green", audio: "./assets/audio/v33.mp3" },
    { id: "v34", kr: "도움 요청하기", vi: "yêu cầu giúp đỡ", group: "Quy trình ứng phó khẩn cấp", color: "green", audio: "./assets/audio/v34.mp3" },
    { id: "v35", kr: "응급 처치하기", vi: "thực hiện sơ cứu", group: "Quy trình ứng phó khẩn cấp", color: "green", audio: "./assets/audio/v35.mp3" },
    { id: "v36", kr: "소방서", vi: "sở cứu hỏa (119)", group: "Quy trình ứng phó khẩn cấp", color: "green", audio: "./assets/audio/v36.mp3" },
    { id: "v37", kr: "경찰서", vi: "đồn cảnh sát (112)", group: "Quy trình ứng phó khẩn cấp", color: "green", audio: "./assets/audio/v37.mp3" },
    { id: "v38", kr: "원인 조사", vi: "điều tra nguyên nhân", group: "Quy trình ứng phó khẩn cấp", color: "green", audio: "./assets/audio/v38.mp3" },

    // Sơ cứu & EPS bổ sung (orange - 12 thẻ)
    { id: "v39", kr: "응급처치", vi: "sơ cứu (y tế tạm thời)", group: "Sơ cứu & EPS bổ sung", color: "orange", audio: "./assets/audio/v39.mp3" },
    { id: "v40", kr: "자동 심장 박동기", vi: "máy khử rung tim tự động", group: "Sơ cứu & EPS bổ sung", color: "orange", audio: "./assets/audio/v40.mp3" },
    { id: "v41", kr: "들것", vi: "cáng cứu thương", group: "Sơ cứu & EPS bổ sung", color: "orange", audio: "./assets/audio/v41.mp3" },
    { id: "v42", kr: "구급 가방", vi: "túi sơ cứu", group: "Sơ cứu & EPS bổ sung", color: "orange", audio: "./assets/audio/v42.mp3" },
    { id: "v43", kr: "산소 호흡기", vi: "bình thở oxy", group: "Sơ cứu & EPS bổ sung", color: "orange", audio: "./assets/audio/v43.mp3" },
    { id: "v44", kr: "비상 탈출용 호흡기", vi: "mặt nạ thở thoát hiểm", group: "Sơ cứu & EPS bổ sung", color: "orange", audio: "./assets/audio/v44.mp3" },
    { id: "v45", kr: "구명 부이", vi: "phao tròn cứu sinh", group: "Sơ cứu & EPS bổ sung", color: "orange", audio: "./assets/audio/v45.mp3" },
    { id: "v46", kr: "현장 보존", vi: "bảo toàn hiện trường", group: "Sơ cứu & EPS bổ sung", color: "orange", audio: "./assets/audio/v46.mp3" },
    { id: "v47", kr: "신고하다", vi: "trình báo, gọi báo", group: "Sơ cứu & EPS bổ sung", color: "orange", audio: "./assets/audio/v47.mp3" },
    { id: "v48", kr: "초기 진화", vi: "dập lửa ban đầu", group: "Sơ cứu & EPS bổ sung", color: "orange", audio: "./assets/audio/v48.mp3" },
    { id: "v49", kr: "관리감독자", vi: "người giám sát quản lý", group: "Sơ cứu & EPS bổ sung", color: "orange", audio: "./assets/audio/v49.mp3" },
    { id: "v50", kr: "누출되다", vi: "bị rò rỉ", group: "Sơ cứu & EPS bổ sung", color: "orange", audio: "./assets/audio/v50.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-(으)ㄹ 뻔하다' & '-자마자' (15 thẻ)
  grammar: [
    { id: "g01", branch: "ppeon", branchLabel: "-(으)ㄹ 뻔하다", prompt: "Vì kẹt xe nên tôi suýt nữa thì trễ. (늦다)", answer: "길이 막혀서 늦을 뻔했어요.", note: "Có 받침 -> -을 뻔했어요", audio: "./assets/audio/g01.mp3" },
    { id: "g02", branch: "ppeon", branchLabel: "-(으)ㄹ 뻔하다", prompt: "Vì sàn trơn nên tôi suýt nữa thì ngã. (넘어지다)", answer: "바닥이 미끄러워서 넘어질 뻔했어요.", note: "Không 받침 -> -ㄹ 뻔했어요", audio: "./assets/audio/g02.mp3" },
    { id: "g03", branch: "ppeon", branchLabel: "-(으)ㄹ 뻔하다", prompt: "Nếu không đeo kính bảo hộ thì suýt bị thương nặng. (다치다)", answer: "보안경을 쓰지 않았으면 크게 다칠 뻔했어요.", note: "Không 받침 -> -ㄹ 뻔했어요", audio: "./assets/audio/g03.mp3" },
    { id: "g04", branch: "ppeon", branchLabel: "-(으)ㄹ 뻔하다", prompt: "Tôi suýt nữa thì bị đứt ngón tay. (베이다)", answer: "손가락이 베일 뻔했어요.", note: "Không 받침 -> -ㄹ 뻔했어요", audio: "./assets/audio/g04.mp3" },
    { id: "g05", branch: "ppeon", branchLabel: "-(으)ㄹ 뻔하다", prompt: "Tôi suýt nữa thì bị bỏng tay. (데다)", answer: "손을 델 뻔했어요.", note: "Không 받침 -> -ㄹ 뻔했어요", audio: "./assets/audio/g05.mp3" },
    { id: "g06", branch: "ppeon", branchLabel: "-(으)ㄹ 뻔하다", prompt: "Tôi suýt nữa thì bị bong gân mắt cá chân. (삐다)", answer: "발목을 삘 뻔했어요.", note: "Không 받침 -> -ㄹ 뻔했어요", audio: "./assets/audio/g06.mp3" },
    { id: "g07", branch: "ppeon", branchLabel: "-(으)ㄹ 뻔하다", prompt: "Bạn cùng làm suýt chút nữa gây cháy khi đang hàn. (불을 내다)", answer: "동료가 용접하다가 불을 낼 뻔했어요.", note: "Không 받침 -> -ㄹ 뻔했어요", audio: "./assets/audio/g07.mp3" },
    { id: "g08", branch: "ppeon", branchLabel: "-(으)ㄹ 뻔하다", prompt: "Gas suýt chút nữa thì bị rò rỉ. (누출되다)", answer: "가스가 누출될 뻔했어요.", note: "Không 받침 -> -ㄹ 뻔했어요", audio: "./assets/audio/g08.mp3" },
    { id: "g09", branch: "jamaja", branchLabel: "-자마자", prompt: "Tôi sẽ gọi điện ngay khi đến công ty. (도착하다)", answer: "회사에 도착하자마자 전화할게요.", note: "Ngay sau khi -> -자마자", audio: "./assets/audio/g09.mp3" },
    { id: "g10", branch: "jamaja", branchLabel: "-자마자", prompt: "Ngay khi cháy tôi đã gọi báo 119. (나다)", answer: "불이 나자마자 119에 신고했어요.", note: "Ngay sau khi -> -자마자", audio: "./assets/audio/g10.mp3" },
    { id: "g11", branch: "jamaja", branchLabel: "-자마자", prompt: "Ngay khi tai nạn xảy ra đã dừng công việc. (발생하다)", answer: "사고가 발생하자마자 작업을 중지했어요.", note: "Ngay sau khi -> -자마자", audio: "./assets/audio/g11.mp3" },
    { id: "g12", branch: "jamaja", branchLabel: "-자마자", prompt: "Vừa về đến nhà thì có điện thoại từ công ty gọi tới. (도착하다)", answer: "집에 도착하자마자 회사에서 전화가 왔어요.", note: "Ngẫu nhiên -> chỉ dùng -자마자", audio: "./assets/audio/g12.mp3" },
    { id: "g13", branch: "jamaja", branchLabel: "-자마자", prompt: "Ngay khi làm đổ nước vào phích cắm tôi đã ngắt nguồn điện. (쏟다)", answer: "플러그에 물을 쏟자마자 전원을 차단했어요.", note: "Ngay sau khi -> -자마자", audio: "./assets/audio/g13.mp3" },
    { id: "g14", branch: "jamaja", branchLabel: "-자마자", prompt: "Ngay khi găng tay bị kẹt vào máy tôi đã dừng máy. (끼이다)", answer: "기계에 장갑이 끼이자마자 기계를 정지했어요.", note: "Ngay sau khi -> -자마자", audio: "./assets/audio/g14.mp3" },
    { id: "g15", branch: "jamaja", branchLabel: "-자마자", prompt: "Ngay khi nhận lương tôi đã gửi tiền cho bố mẹ. (받다)", answer: "월급을 받자마자 부모님께 송금했어요.", note: "Ngay sau khi -> -자마자", audio: "./assets/audio/g15.mp3" }
  ],

  // TAB 4: BẪY CHỌN ĐUÔI '-(으)ㄹ 뻔하다' vs '-자마자' (14 câu — ẩn gợi ý tiếng Việt trước khi trả lời)
  particles: [
    {
      id: 1,
      sentence: "바닥이 미끄러워서 넘어지( ? ).",
      options: ["-(으)ㄹ 뻔하다", "-자마자"],
      answer: "-(으)ㄹ 뻔하다",
      explanation: "Sàn trơn nên suýt ngã (thực tế chưa ngã) -> 넘어질 뻔했어요."
    },
    {
      id: 2,
      sentence: "불이 나( ? ) 119에 신고했어요.",
      options: ["-(으)ㄹ 뻔하다", "-자마자"],
      answer: "-자마자",
      explanation: "Vừa cháy liền gọi báo 119 ngay -> 나자마자."
    },
    {
      id: 3,
      sentence: "길이 막혀서 늦( ? ).",
      options: ["-(으)ㄹ 뻔하다", "-자마자"],
      answer: "-(으)ㄹ 뻔하다",
      explanation: "Kẹt xe nên suýt trễ (thực tế chưa trễ) -> 늦을 뻔했어요."
    },
    {
      id: 4,
      sentence: "사고가 발생하( ? ) 작업을 중지했어요.",
      options: ["-(으)ㄹ 뻔하다", "-자마자"],
      answer: "-자마자",
      explanation: "Ngay khi tai nạn xảy ra đã dừng việc ngay lập tức -> 발생하자마자."
    },
    {
      id: 5,
      sentence: "보안경을 안 썼으면 크게 다치( ? ).",
      options: ["-(으)ㄹ 뻔하다", "-자마자"],
      answer: "-(으)ㄹ 뻔하다",
      explanation: "Nếu không đeo kính bảo hộ thì suýt bị thương nặng (thực tế chưa bị) -> 다칠 뻔했어요."
    },
    {
      id: 6,
      sentence: "집에 도착하( ? ) 회사에서 전화가 왔어요.",
      options: ["-(으)ㄹ 뻔하다", "-자마자"],
      answer: "-자마자",
      explanation: "Vừa về đến nhà thì tình cờ có điện thoại từ công ty gọi tới -> 도착하자마자."
    },
    {
      id: 7,
      sentence: "가스 배관이 깨져서 가스가 누출되( ? ).",
      options: ["-(으)ㄹ 뻔하다", "-자마자"],
      answer: "-(으)ㄹ 뻔하다",
      explanation: "Ống gas vỡ nên gas suýt rò rỉ (phát hiện sớm) -> 누출될 뻔했어요."
    },
    {
      id: 8,
      sentence: "플러그에 물을 쏟( ? ) 전원을 차단했어요.",
      options: ["-(으)ㄹ 뻔하다", "-자마자"],
      answer: "-자마자",
      explanation: "Ngay khi làm đổ nước vào phích cắm đã ngắt điện ngay -> 쏟자마자."
    },
    {
      id: 9,
      sentence: "칼로 채소를 썰다가 손가락이 베이( ? ).",
      options: ["-(으)ㄹ 뻔하다", "-자마자"],
      answer: "-(으)ㄹ 뻔하다",
      explanation: "Thái rau suýt bị đứt ngón tay (thực tế chưa đứt) -> 베일 뻔했어요."
    },
    {
      id: 10,
      sentence: "월급을 받( ? ) 부모님께 송금했어요.",
      options: ["-(으)ㄹ 뻔하다", "-자마자"],
      answer: "-자마자",
      explanation: "Vừa nhận lương xong gửi tiền cho bố mẹ ngay -> 받자마자."
    },
    {
      id: 11,
      sentence: "철근에 걸려서 넘어지( ? ).",
      options: ["-(으)ㄹ 뻔하다", "-자마자"],
      answer: "-(으)ㄹ 뻔하다",
      explanation: "Vấp vào thanh sắt nên suýt ngã -> 넘어질 뻔했어요."
    },
    {
      id: 12,
      sentence: "기계에 장갑이 끼이( ? ) 기계를 정지했어요.",
      options: ["-(으)ㄹ 뻔하다", "-자마자"],
      answer: "-자마자",
      explanation: "Ngay khi găng tay bị kẹt vào máy đã dừng máy ngay -> 끼이자마자."
    },
    {
      id: 13,
      sentence: "용접하다가 불꽃이 튀어서 불을 내( ? ).",
      options: ["-(으)ㄹ 뻔하다", "-자마자"],
      answer: "-(으)ㄹ 뻔하다",
      explanation: "Tia lửa hàn bắn ra suýt gây cháy (chưa cháy lớn) -> 낼 뻔했어요."
    },
    {
      id: 14,
      sentence: "유해 물질이 유출되( ? ) 밖으로 대피했어요.",
      options: ["-(으)ㄹ 뻔하다", "-자마자"],
      answer: "-자마자",
      explanation: "Ngay khi chất độc hại bị rò rỉ đã sơ tán ra ngoài -> 유출되자마자."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      prompt: "1. 다음 그림을 보고 맞는 문장을 고르십시오.",
      svg: "oxygen-respirator",
      options: [
        "산소 호흡기입니다.",
        "구급 가방입니다.",
        "들것입니다.",
        "자동 심장 박동기입니다."
      ],
      correctIndex: 0,
      explanation: "Hình vẽ bình thở oxy dùng khi sơ cứu hoặc thoát hiểm → ① 산소 호흡기입니다. (② túi sơ cứu, ③ cáng cứu thương, ④ máy khử rung tim tự động)."
    },
    {
      id: 2,
      prompt: "2. 다음 그림을 보고 맞는 문장을 고르십시오.",
      svg: "fire-equipment",
      options: [
        "소방장비입니다.",
        "방화문입니다.",
        "화재 경보기입니다.",
        "화재 비상 전화입니다."
      ],
      correctIndex: 0,
      explanation: "Hình vẽ thiết bị chữa cháy (bình chữa cháy, cuộn vòi, trụ nước) → ① 소방장비입니다. (② cửa chống cháy, ③ chuông báo cháy, ④ điện thoại báo cháy)."
    },
    {
      id: 3,
      prompt: "3. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "오늘 작업장에 불이 나서 119에 ( ________ )을/를 했습니다. 다행히 큰 피해는 없었습니다.",
      options: ["신고", "교환", "안내", "신청"],
      correctIndex: 0,
      explanation: "119에 신고하다 = gọi trình báo cứu hỏa 119 → ① 신고."
    },
    {
      id: 4,
      prompt: "4. 다음 안내문의 내용과 같은 것을 고르십시오.",
      noticeBox: "화재 예방 교육 안내\n다음 주에 화재 예방 교육이 있습니다. 신입 사원 여러분은 반드시 참석해 주십시오.\n• 일시 : 9월 23일(월) 10:00~11:00\n• 장소 : 회의실(2층 사무실 옆)\n• 대상 : 신입 사원",
      options: [
        "화재 예방 교육은 주말에 있습니다.",
        "화재 예방 교육은 11시에 시작합니다.",
        "신입 사원은 교육을 듣지 않아도 됩니다.",
        "2층 회의실에서 화재 예방 교육을 합니다."
      ],
      correctIndex: 3,
      vocab: [
        { kr: "화재 예방 교육", vi: "đào tạo phòng cháy chữa cháy" },
        { kr: "신입 사원", vi: "nhân viên mới" },
        { kr: "반드시", vi: "nhất định, bắt buộc" },
        { kr: "참석하다", vi: "tham dự" }
      ],
      translation: "Thông báo đào tạo phòng cháy chữa cháy:\nTuần sau sẽ có buổi đào tạo phòng cháy chữa cháy. Các anh/chị nhân viên mới nhất định phải tham dự.\n• Thời gian: 23/9 (Thứ Hai) 10:00~11:00\n• Địa điểm: Phòng họp (cạnh văn phòng tầng 2)\n• Đối tượng: Nhân viên mới",
      explanation: "④ đúng: buổi đào tạo tổ chức tại phòng họp tầng 2 (회의실, 2층 사무실 옆). (① Thứ Hai không phải cuối tuần; ② bắt đầu lúc 10 giờ; ③ nhân viên mới bắt buộc phải tham dự)."
    },
    {
      id: 5,
      prompt: "5. 다음 설명에 알맞은 것을 고르십시오.",
      passage: "불을 끌 때 사용하는 기구로 쉽게 불을 끌 수 있는 화학물질이 채워져 있습니다.",
      options: ["소화기", "방화문", "소방호스릴", "화재 경보기"],
      correctIndex: 0,
      vocab: [
        { kr: "불을 끄다", vi: "dập lửa" },
        { kr: "기구", vi: "dụng cụ, thiết bị" },
        { kr: "화학물질", vi: "chất hóa học" },
        { kr: "채워져 있다", vi: "được nạp đầy bên trong" }
      ],
      translation: "Là dụng cụ dùng khi dập lửa, bên trong được nạp đầy hóa chất giúp dễ dàng dập tắt đám cháy.",
      explanation: "Dụng cụ dập lửa có nạp hóa chất bên trong là bình chữa cháy → ① 소화기."
    },
    {
      id: 6,
      prompt: "6. 다음 중 문법적으로 맞는 문장을 고르십시오.",
      options: [
        "바닥이 미끄러워서 넘어질 뻔했어요.",
        "바닥이 미끄러워서 넘어질 뻔해요.",
        "집에 도착하는 대로 회사에서 전화가 왔어요.",
        "불이 나는 뻔해서 119에 신고했어요."
      ],
      correctIndex: 0,
      explanation: "① đúng: -(으)ㄹ 뻔하다 luôn chia thì quá khứ (넘어질 뻔했어요). ② sai (dùng hiện tại); ③ sự việc ngẫu nhiên không dùng -는 대로 mà dùng -자마자; ④ sai cấu trúc (phải là 불이 나자마자)."
    },
    {
      id: 7,
      prompt: "7. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "사고 원인을 조사해야 하니까 사고 현장을 정리하지 말고 ( ________ )해야 합니다.",
      options: ["현장 보존", "초기 진화", "전원 차단", "긴급 대피"],
      correctIndex: 0,
      explanation: "Để điều tra nguyên nhân tai nạn (사고 원인을 조사하다), không được dọn dẹp mà phải bảo toàn hiện trường → ① 현장 보존."
    },
    {
      id: 8,
      prompt: "8. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "불이 ( ________ ) 큰 소리로 '불이야!' 하고 외치고 화재 경보기를 누르세요.",
      options: ["나자마자", "날 뻔해서", "나느라고", "나던"],
      correctIndex: 0,
      explanation: "Ngay khi lửa cháy thì hét lớn '불이야!' và nhấn chuông báo cháy → ① 나자마자."
    }
  ]
};
