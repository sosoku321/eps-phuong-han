const LESSON_DATA = {
  meta: {
    lessonNumber: 54,
    titleKr: "산업 안전 및 보건 수칙",
    titleVi: "Quy tắc an toàn & vệ sinh lao động",
    pdfPath: "./assets/pdf/Dap_an_Bai_54_EPS.pdf",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai54"
  },

  // TAB 1: LUYỆN NGHE QUY TẮC AN TOÀN & BẢO HỘ LAO ĐỘNG (12 câu — phân bổ đều đáp án đúng 0/1/2/3)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Nhóm nguy cơ",
      audio: "./assets/audio/q01.mp3",
      transcript: "화학물질",
      translation: "hóa chất",
      answer: "화학물질",
      options: ["화학물질", "석면", "소음", "밀폐공간"],
      correctIndex: 0,
      explanation: "화학물질 là hóa chất (cần bật thông gió, cấm ăn uống/hút thuốc và tắm rửa sau khi làm)."
    },
    {
      id: 2,
      level: "Cấp 1 — Nhóm nguy cơ",
      audio: "./assets/audio/q02.mp3",
      transcript: "석면",
      translation: "amiăng",
      answer: "석면",
      options: ["화학물질", "석면", "소음", "밀폐공간"],
      correctIndex: 1,
      explanation: "석면 là amiăng, khi tháo dỡ phải đeo đồ bảo hộ cá nhân và tránh nơi cấm."
    },
    {
      id: 3,
      level: "Cấp 1 — Nhóm nguy cơ",
      audio: "./assets/audio/q03.mp3",
      transcript: "소음",
      translation: "tiếng ồn",
      answer: "소음",
      options: ["화학물질", "석면", "소음", "산소 부족"],
      correctIndex: 2,
      explanation: "소음 là tiếng ồn lớn tại nơi làm việc (cần đeo nút bịt tai 귀마개)."
    },
    {
      id: 4,
      level: "Cấp 1 — Nhóm nguy cơ",
      audio: "./assets/audio/q04.mp3",
      transcript: "밀폐공간",
      translation: "không gian kín",
      answer: "밀폐공간",
      options: ["화학물질", "석면", "비상구", "밀폐공간"],
      correctIndex: 3,
      explanation: "밀폐공간 là không gian kín, dễ thiếu oxy và có khí độc hại."
    },
    {
      id: 5,
      level: "Cấp 2 — Thiết bị bảo hộ cá nhân",
      audio: "./assets/audio/q05.mp3",
      transcript: "안전모",
      translation: "mũ bảo hộ",
      answer: "안전모",
      options: ["안전대", "안전모", "안전화", "귀마개"],
      correctIndex: 1,
      explanation: "안전모 là mũ bảo hộ chống ngã và vật rơi từ trên cao."
    },
    {
      id: 6,
      level: "Cấp 2 — Thiết bị bảo hộ cá nhân",
      audio: "./assets/audio/q06.mp3",
      transcript: "안전대",
      translation: "dây đai an toàn",
      answer: "안전대",
      options: ["안전모", "안전화", "안전대", "귀마개"],
      correctIndex: 2,
      explanation: "안전대 là dây đai an toàn dùng khi làm việc ở nơi có nguy cơ ngã cao."
    },
    {
      id: 7,
      level: "Cấp 2 — Thiết bị bảo hộ cá nhân",
      audio: "./assets/audio/q07.mp3",
      transcript: "안전화",
      translation: "giày bảo hộ",
      answer: "안전화",
      options: ["안전모", "안전대", "귀마개", "안전화"],
      correctIndex: 3,
      explanation: "안전화 là giày bảo hộ chống vật rơi vào chân hoặc bị kẹp chân."
    },
    {
      id: 8,
      level: "Cấp 2 — Thiết bị bảo hộ cá nhân",
      audio: "./assets/audio/q08.mp3",
      transcript: "귀마개",
      translation: "nút bịt tai",
      answer: "귀마개",
      options: ["귀마개", "안전모", "안전대", "송기마스크"],
      correctIndex: 0,
      explanation: "귀마개 là nút bịt tai bảo vệ thính giác ở khu vực có tiếng ồn."
    },
    {
      id: 9,
      level: "Cấp 3 — Thoát hiểm & Phòng ngừa",
      audio: "./assets/audio/q09.mp3",
      transcript: "비상구",
      translation: "lối thoát hiểm",
      answer: "비상구",
      options: ["비상 망치", "탈출 사다리", "비상구", "구조 창문"],
      correctIndex: 2,
      explanation: "비상구 là lối thoát hiểm dùng để nhanh chóng ra ngoài khi có sự cố/hỏa hoạn."
    },
    {
      id: 10,
      level: "Cấp 3 — Thoát hiểm & Phòng ngừa",
      audio: "./assets/audio/q10.mp3",
      transcript: "비상 망치",
      translation: "búa thoát hiểm",
      answer: "비상 망치",
      options: ["비상구", "탈출 사다리", "구조 창문", "비상 망치"],
      correctIndex: 3,
      explanation: "비상 망치 là búa thoát hiểm dùng để đập vỡ kính thoát ra ngoài."
    },
    {
      id: 11,
      level: "Cấp 3 — Thoát hiểm & Phòng ngừa",
      audio: "./assets/audio/q11.mp3",
      transcript: "탈출 사다리",
      translation: "thang thoát hiểm",
      answer: "탈출 사다리",
      options: ["탈출 사다리", "비상구", "비상 망치", "구조 창문"],
      correctIndex: 0,
      explanation: "탈출 사다리 là thang thoát hiểm dùng khi có tình huống nguy hiểm."
    },
    {
      id: 12,
      level: "Cấp 3 — Thoát hiểm & Phòng ngừa",
      audio: "./assets/audio/q12.mp3",
      transcript: "전원 차단",
      translation: "ngắt nguồn điện",
      answer: "전원 차단",
      options: ["방호덮개 설치", "전원 차단", "안전 난간", "스위치 잠금장치 설치"],
      correctIndex: 1,
      explanation: "전원 차단 là ngắt nguồn điện khi kiểm tra, sửa chữa máy móc."
    }
  ],

  // TAB 2: FLASHCARD AN TOÀN, PHÒNG NGỪA TAI NẠN & THOÁT HIỂM (42 thẻ đơn lẻ — không phiên âm ngoặc vuông)
  vocab: [
    // Quy tắc an toàn & vệ sinh (14 thẻ — xanh dương)
    { id: "v01", kr: "화학물질", vi: "hóa chất", group: "Quy tắc an toàn & vệ sinh", color: "blue", audio: "./assets/audio/v01.mp3" },
    { id: "v02", kr: "석면", vi: "amiăng", group: "Quy tắc an toàn & vệ sinh", color: "blue", audio: "./assets/audio/v02.mp3" },
    { id: "v03", kr: "소음", vi: "tiếng ồn", group: "Quy tắc an toàn & vệ sinh", color: "blue", audio: "./assets/audio/v03.mp3" },
    { id: "v04", kr: "밀폐공간", vi: "không gian kín", group: "Quy tắc an toàn & vệ sinh", color: "blue", audio: "./assets/audio/v04.mp3" },
    { id: "v05", kr: "산소 부족", vi: "thiếu oxy", group: "Quy tắc an toàn & vệ sinh", color: "blue", audio: "./assets/audio/v05.mp3" },
    { id: "v06", kr: "수칙을 지키다", vi: "tuân thủ quy tắc", group: "Quy tắc an toàn & vệ sinh", color: "blue", audio: "./assets/audio/v06.mp3" },
    { id: "v07", kr: "수칙을 어기다", vi: "vi phạm quy tắc", group: "Quy tắc an toàn & vệ sinh", color: "blue", audio: "./assets/audio/v07.mp3" },
    { id: "v08", kr: "흡연이나 음식물 섭취를 하지 않다", vi: "không hút thuốc hay ăn uống", group: "Quy tắc an toàn & vệ sinh", color: "blue", audio: "./assets/audio/v08.mp3" },
    { id: "v09", kr: "환기 장치를 켜다", vi: "bật thiết bị thông gió", group: "Quy tắc an toàn & vệ sinh", color: "blue", audio: "./assets/audio/v09.mp3" },
    { id: "v10", kr: "작업 후에 샤워하다", vi: "tắm rửa sau khi làm việc", group: "Quy tắc an toàn & vệ sinh", color: "blue", audio: "./assets/audio/v10.mp3" },
    { id: "v11", kr: "개인 보호구를 착용하다", vi: "đeo / mặc đồ bảo hộ cá nhân", group: "Quy tắc an toàn & vệ sinh", color: "blue", audio: "./assets/audio/v11.mp3" },
    { id: "v12", kr: "출입 금지 장소에 들어가지 않다", vi: "không vào nơi cấm vào", group: "Quy tắc an toàn & vệ sinh", color: "blue", audio: "./assets/audio/v12.mp3" },
    { id: "v13", kr: "귀마개를 착용하다", vi: "đeo nút bịt tai", group: "Quy tắc an toàn & vệ sinh", color: "blue", audio: "./assets/audio/v13.mp3" },
    { id: "v14", kr: "산소 부족 시 작업을 중단하고 대피하다", vi: "khi thiếu oxy thì dừng việc và sơ tán", group: "Quy tắc an toàn & vệ sinh", color: "blue", audio: "./assets/audio/v14.mp3" },

    // Phòng ngừa tai nạn lao động (16 thẻ — xanh lá)
    { id: "v15", kr: "안전보건교육 실시", vi: "thực hiện đào tạo an toàn vệ sinh", group: "Phòng ngừa tai nạn lao động", color: "green", audio: "./assets/audio/v15.mp3" },
    { id: "v16", kr: "점검 수리 중 전원 차단", vi: "ngắt điện khi kiểm tra, sửa chữa", group: "Phòng ngừa tai nạn lao động", color: "green", audio: "./assets/audio/v16.mp3" },
    { id: "v17", kr: "스위치 잠금장치 설치", vi: "lắp khóa công tắc", group: "Phòng ngừa tai nạn lao động", color: "green", audio: "./assets/audio/v17.mp3" },
    { id: "v18", kr: "작업 수칙 준수", vi: "tuân thủ quy tắc làm việc", group: "Phòng ngừa tai nạn lao động", color: "green", audio: "./assets/audio/v18.mp3" },
    { id: "v19", kr: "작업 발판", vi: "sàn thao tác", group: "Phòng ngừa tai nạn lao động", color: "green", audio: "./assets/audio/v19.mp3" },
    { id: "v20", kr: "안전 난간", vi: "lan can an toàn", group: "Phòng ngừa tai nạn lao động", color: "green", audio: "./assets/audio/v20.mp3" },
    { id: "v21", kr: "개구부 방호덮개 설치", vi: "lắp nắp che lỗ hở", group: "Phòng ngừa tai nạn lao động", color: "green", audio: "./assets/audio/v21.mp3" },
    { id: "v22", kr: "방호장치 해체 금지", vi: "cấm tháo thiết bị bảo vệ", group: "Phòng ngừa tai nạn lao động", color: "green", audio: "./assets/audio/v22.mp3" },
    { id: "v23", kr: "동작 중인 기계에 접촉 금지", vi: "cấm chạm vào máy đang hoạt động", group: "Phòng ngừa tai nạn lao động", color: "green", audio: "./assets/audio/v23.mp3" },
    { id: "v24", kr: "안전모", vi: "mũ bảo hộ", group: "Phòng ngừa tai nạn lao động", color: "green", audio: "./assets/audio/v24.mp3" },
    { id: "v25", kr: "안전대", vi: "dây đai an toàn", group: "Phòng ngừa tai nạn lao động", color: "green", audio: "./assets/audio/v25.mp3" },
    { id: "v26", kr: "안전화", vi: "giày bảo hộ", group: "Phòng ngừa tai nạn lao động", color: "green", audio: "./assets/audio/v26.mp3" },
    { id: "v27", kr: "사고를 막다", vi: "ngăn chặn tai nạn", group: "Phòng ngừa tai nạn lao động", color: "green", audio: "./assets/audio/v27.mp3" },
    { id: "v28", kr: "사고를 줄이다", vi: "giảm thiểu tai nạn", group: "Phòng ngừa tai nạn lao động", color: "green", audio: "./assets/audio/v28.mp3" },
    { id: "v29", kr: "조작하다", vi: "vận hành, thao tác", group: "Phòng ngừa tai nạn lao động", color: "green", audio: "./assets/audio/v29.mp3" },
    { id: "v30", kr: "반드시", vi: "nhất định, bắt buộc", group: "Phòng ngừa tai nạn lao động", color: "green", audio: "./assets/audio/v30.mp3" },

    // Thoát hiểm & EPS bổ sung (12 thẻ — vàng cam)
    { id: "v31", kr: "비상구", vi: "lối thoát hiểm", group: "Thoát hiểm & EPS bổ sung", color: "amber", audio: "./assets/audio/v31.mp3" },
    { id: "v32", kr: "대피로", vi: "lối sơ tán / đường thoát nạn", group: "Thoát hiểm & EPS bổ sung", color: "amber", audio: "./assets/audio/v32.mp3" },
    { id: "v33", kr: "비상 망치", vi: "búa thoát hiểm (phá kính)", group: "Thoát hiểm & EPS bổ sung", color: "amber", audio: "./assets/audio/v33.mp3" },
    { id: "v34", kr: "탈출 사다리", vi: "thang thoát hiểm", group: "Thoát hiểm & EPS bổ sung", color: "amber", audio: "./assets/audio/v34.mp3" },
    { id: "v35", kr: "구조 창문", vi: "cửa sổ cứu hộ", group: "Thoát hiểm & EPS bổ sung", color: "amber", audio: "./assets/audio/v35.mp3" },
    { id: "v36", kr: "미닫이 문", vi: "cửa trượt / cửa lùa", group: "Thoát hiểm & EPS bổ sung", color: "amber", audio: "./assets/audio/v36.mp3" },
    { id: "v37", kr: "질식 위험", vi: "nguy cơ ngạt thở", group: "Thoát hiểm & EPS bổ sung", color: "amber", audio: "./assets/audio/v37.mp3" },
    { id: "v38", kr: "공기호흡기", vi: "bình thở khí / dưỡng khí", group: "Thoát hiểm & EPS bổ sung", color: "amber", audio: "./assets/audio/v38.mp3" },
    { id: "v39", kr: "송기마스크", vi: "mặt nạ cấp khí", group: "Thoát hiểm & EPS bổ sung", color: "amber", audio: "./assets/audio/v39.mp3" },
    { id: "v40", kr: "관계자 외 출입 금지", vi: "người không phận sự cấm vào", group: "Thoát hiểm & EPS bổ sung", color: "amber", audio: "./assets/audio/v40.mp3" },
    { id: "v41", kr: "긴급 상황", vi: "tình huống khẩn cấp", group: "Thoát hiểm & EPS bổ sung", color: "amber", audio: "./assets/audio/v41.mp3" },
    { id: "v42", kr: "유해가스", vi: "khí độc hại", group: "Thoát hiểm & EPS bổ sung", color: "amber", audio: "./assets/audio/v42.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-도록 하다' & '-기 위해' (15 thẻ — mặt trước ẩn ghi chú quy tắc)
  grammar: [
    {
      id: "g01",
      branch: "dorok",
      branchLabel: "-도록 하다",
      prompt: "Khi làm việc hãy đeo đầy đủ bảo hộ cá nhân. (착용하다)",
      answer: "작업을 할 때는 개인 보호구를 착용하도록 하세요.",
      note: "Lời nhắc khẳng định → -도록 하세요",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: "g02",
      branch: "dorok",
      branchLabel: "-도록 하다",
      prompt: "Hãy tuân thủ quy tắc an toàn. (지키다)",
      answer: "안전 규칙을 지키도록 하세요.",
      note: "Lời nhắc khẳng định → -도록 하세요",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: "g03",
      branch: "dorok",
      branchLabel: "-도록 하다",
      prompt: "Nếu tiếng ồn lớn hãy đeo nút bịt tai. (착용하다)",
      answer: "소음이 심하면 귀마개를 착용하도록 하세요.",
      note: "Lời nhắc khẳng định → -도록 하세요",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: "g04",
      branch: "dorok",
      branchLabel: "-도록 하다",
      prompt: "Dụng cụ làm việc dùng xong hãy cất gọn ngay. (바로 정리하다)",
      answer: "작업 도구는 사용하고 나서 바로 정리하도록 하세요.",
      note: "Lời nhắc khẳng định → -도록 하세요",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: "g05",
      branch: "dorok",
      branchLabel: "-도록 하다",
      prompt: "Trước khi vào hãy đo nồng độ oxy. (측정하다)",
      answer: "출입 전에 산소 농도를 측정하도록 하세요.",
      note: "Lời nhắc khẳng định → -도록 하세요",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: "g06",
      branch: "dorok",
      branchLabel: "-도록 하다",
      prompt: "Đừng đi vào nơi này nhé. (들어가다)",
      answer: "이곳에는 들어가지 않도록 하세요.",
      note: "Lời nhắc phủ định → -지 않도록 하세요",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: "g07",
      branch: "dorok",
      branchLabel: "-도록 하다",
      prompt: "Đừng để đi làm trễ giờ nhé. (늦다)",
      answer: "출근 시간에 늦지 않도록 하세요.",
      note: "Lời nhắc phủ định → -지 않도록 하세요",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: "g08",
      branch: "dorok",
      branchLabel: "-도록 하다",
      prompt: "Trong xưởng đừng hút thuốc nhé. (피우다)",
      answer: "작업장에서는 담배를 피우지 않도록 하세요.",
      note: "Lời nhắc phủ định → -지 않도록 하세요",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: "g09",
      branch: "wihae",
      branchLabel: "-기 위해",
      prompt: "Tôi định đi Hàn Quốc để kiếm tiền. (벌다)",
      answer: "돈을 벌기 위해 한국에 가려고 해요.",
      note: "Mục đích động từ → -기 위해",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: "g10",
      branch: "wihae",
      branchLabel: "-기 위해",
      prompt: "Tôi đã mở cửa sổ để thông gió. (하다)",
      answer: "환기를 하기 위해 창문을 열었습니다.",
      note: "Mục đích động từ → -기 위해",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: "g11",
      branch: "wihae",
      branchLabel: "-기 위해",
      prompt: "Tôi đã đóng gói để giao hàng sản phẩm. (납품하다)",
      answer: "제품을 납품하기 위해 포장을 했습니다.",
      note: "Mục đích động từ → -기 위해",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: "g12",
      branch: "wihae",
      branchLabel: "-기 위해",
      prompt: "Tôi sẽ đi ngân hàng để gửi tiền về quê. (송금하다)",
      answer: "고향으로 송금하기 위해 은행에 갈 겁니다.",
      note: "Mục đích động từ → -기 위해",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: "g13",
      branch: "wihae",
      branchLabel: "-기 위해",
      prompt: "Lắp nắp bảo vệ để ngăn chặn tai nạn kẹp tay chân. (막다)",
      answer: "끼임 사고를 막기 위해 방호덮개를 설치합니다.",
      note: "Mục đích động từ → -기 위해",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: "g14",
      branch: "wihae",
      branchLabel: "-기 위해",
      prompt: "Lắp lan can an toàn để phòng ngừa tai nạn ngã cao. (방지하다)",
      answer: "추락 사고를 방지하기 위해 안전 난간을 설치합니다.",
      note: "Mục đích động từ → -기 위해",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: "g15",
      branch: "wihae",
      branchLabel: "-기 위해",
      prompt: "Tôi đã mua nhân sâm biếu vì sức khỏe của bố mẹ. (건강)",
      answer: "부모님의 건강을 위해 인삼을 사 드렸어요.",
      note: "Mục đích danh từ → 을/를 위해 (không dùng 기)",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: BẪY CHỌN ĐUÔI '-도록 하다' vs '-지 않도록 하다' vs '-기 위해' (14 câu)
  particles: [
    {
      id: 1,
      sentence: "작업을 시작하기 전에 환기 장치를 켜( ? )세요.",
      hintVi: "켜다",
      options: ["-도록 하다", "-지 않도록 하다", "-기 위해"],
      answer: "-도록 하다",
      explanation: "Lời nhắc khẳng định → 켜도록 하세요 (hãy bật thiết bị thông gió)."
    },
    {
      id: 2,
      sentence: "이곳은 위험하니까 들어가( ? )세요.",
      hintVi: "들어가다",
      options: ["-도록 하다", "-지 않도록 하다", "-기 위해"],
      answer: "-지 않도록 하다",
      explanation: "Lời nhắc phủ định (đừng vào) → 들어가지 않도록 하세요."
    },
    {
      id: 3,
      sentence: "추락 사고를 예방하( ? ) 안전대를 착용합니다.",
      hintVi: "예방하다",
      options: ["-도록 하다", "-지 않도록 하다", "-기 위해"],
      answer: "-기 위해",
      explanation: "Mục đích (để phòng ngừa tai nạn ngã cao) → 예방하기 위해."
    },
    {
      id: 4,
      sentence: "남은 음식은 냉장고에 보관하( ? )세요.",
      hintVi: "보관하다",
      options: ["-도록 하다", "-지 않도록 하다", "-기 위해"],
      answer: "-도록 하다",
      explanation: "Lời nhắc khẳng định → 보관하도록 하세요 (hãy bảo quản trong tủ lạnh)."
    },
    {
      id: 5,
      sentence: "출근 시간에 늦( ? )세요.",
      hintVi: "늦다",
      options: ["-도록 하다", "-지 않도록 하다", "-기 위해"],
      answer: "-지 않도록 하다",
      explanation: "Lời nhắc phủ định (đừng trễ giờ) → 늦지 않도록 하세요."
    },
    {
      id: 6,
      sentence: "환기를 하( ? ) 창문을 열었습니다.",
      hintVi: "하다",
      options: ["-도록 하다", "-지 않도록 하다", "-기 위해"],
      answer: "-기 위해",
      explanation: "Mục đích (để thông gió) → 하기 위해."
    },
    {
      id: 7,
      sentence: "화학물질 작업 후에는 서둘러 샤워하( ? )세요.",
      hintVi: "샤워하다",
      options: ["-도록 하다", "-지 않도록 하다", "-기 위해"],
      answer: "-도록 하다",
      explanation: "Lời nhắc khẳng định → 샤워하도록 하세요 (hãy nhanh chóng tắm rửa)."
    },
    {
      id: 8,
      sentence: "동작 중인 기계에 가까이 접근하( ? )세요.",
      hintVi: "접근하다",
      options: ["-도록 하다", "-지 않도록 하다", "-기 위해"],
      answer: "-지 않도록 하다",
      explanation: "Lời nhắc phủ định (đừng đến gần) → 접근하지 않도록 하세요."
    },
    {
      id: 9,
      sentence: "끼임 사고를 막( ? ) 방호덮개를 설치했습니다.",
      hintVi: "막다",
      options: ["-도록 하다", "-지 않도록 하다", "-기 위해"],
      answer: "-기 위해",
      explanation: "Mục đích (để ngăn tai nạn kẹp) → 막기 위해."
    },
    {
      id: 10,
      sentence: "구조 작업을 할 때 공기호흡기를 착용하( ? )세요.",
      hintVi: "착용하다",
      options: ["-도록 하다", "-지 않도록 하다", "-기 위해"],
      answer: "-도록 하다",
      explanation: "Lời nhắc khẳng định → 착용하도록 하세요 (hãy đeo bình thở khí)."
    },
    {
      id: 11,
      sentence: "작업장에서 담배를 피우( ? )세요.",
      hintVi: "피우다",
      options: ["-도록 하다", "-지 않도록 하다", "-기 위해"],
      answer: "-지 않도록 하다",
      explanation: "Lời nhắc phủ định (đừng hút thuốc) → 피우지 않도록 하세요."
    },
    {
      id: 12,
      sentence: "돈을 벌( ? ) 한국에 가려고 해요.",
      hintVi: "벌다",
      options: ["-도록 하다", "-지 않도록 하다", "-기 위해"],
      answer: "-기 위해",
      explanation: "Mục đích (để kiếm tiền) → 벌기 위해."
    },
    {
      id: 13,
      sentence: "작업이 끝나면 바로 도구를 정리하( ? )세요.",
      hintVi: "정리하다",
      options: ["-도록 하다", "-지 않도록 하다", "-기 위해"],
      answer: "-도록 하다",
      explanation: "Lời nhắc khẳng định → 정리하도록 하세요 (hãy cất gọn dụng cụ ngay)."
    },
    {
      id: 14,
      sentence: "다른 사람이 스위치를 켜( ? ) 잠금장치를 설치하세요.",
      hintVi: "켜다",
      options: ["-도록 하다", "-지 않도록 하다", "-기 위해"],
      answer: "-지 않도록 하다",
      explanation: "Phủ định (để người khác không bật). Lưu ý dạng nối tự nhiên trong câu là 켜지 않도록 (không thêm -세요 vì vế sau đã có 설치하세요)."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT — phân bổ đều đáp án 0/1/2/3)
  reading: [
    {
      id: 1,
      prompt: "1. 다음 설명에 맞는 표지를 고르십시오.\n\"음식물을 먹지 마십시오.\"",
      optionSvgs: [
        "sign-no-smoking",
        "sign-no-food",
        "sign-no-fire",
        "sign-no-entry"
      ],
      options: [
        "금연 표지",
        "음식물 섭취 금지 표지",
        "화기 금지 표지",
        "통행 금지 표지"
      ],
      correctIndex: 1,
      explanation: "\"음식물을 먹지 마십시오.\" = Xin đừng ăn uống thực phẩm -> ② biển cấm ăn uống (음식물 섭취 금지)."
    },
    {
      id: 2,
      prompt: "2. 다음 중 단어의 쓰임이 맞는 문장을 고르십시오.",
      options: [
        "이상이 있으면 기계를 예방하세요.",
        "소음이 심하면 귀마개를 켜세요.",
        "안전을 위해 수칙을 지키세요.",
        "작업 전에 환기 장치를 착용하세요."
      ],
      correctIndex: 2,
      explanation: "③ đúng (안전을 위해 수칙을 지키세요 = hãy tuân thủ quy tắc vì an toàn). ① phải dùng 점검하다/수리하다; ② 귀마개를 착용하다; ④ 환기 장치를 켜다."
    },
    {
      id: 3,
      prompt: "3. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "이 작업장은 소음이 심합니다. ( ____ )를 반드시 착용하도록 하십시오.",
      options: [
        "마스크",
        "보호대",
        "안전대",
        "귀마개"
      ],
      correctIndex: 3,
      explanation: "소음이 심하다 (tiếng ồn lớn) -> phải đeo nút bịt tai (귀마개) -> ④ 귀마개."
    },
    {
      id: 4,
      prompt: "4. 다음 안내문의 내용과 같은 것을 고르십시오.",
      rulesBox: {
        title: "안전 수칙",
        items: [
          "안전모 착용",
          "흡연 금지",
          "관계자 외 출입 금지",
          "작업 중 반드시 환기"
        ]
      },
      options: [
        "보호구를 반드시 착용해야 합니다.",
        "여기에서는 담배를 피워도 됩니다.",
        "누구든지 작업장에 들어갈 수 있습니다.",
        "작업이 끝나면 환기 장치를 켜야 합니다."
      ],
      correctIndex: 0,
      explanation: "Bảng nội quy ghi '안전모 착용' (đeo mũ bảo hộ) -> phải đeo đồ bảo hộ -> ① đúng."
    },
    {
      id: 5,
      prompt: "5. 다음 글의 내용과 같은 것을 고르십시오.",
      passage: "비상구는 갑작스러운 사고가 생겼을 때 빨리 밖으로 나갈 수 있도록 만들어 놓은 출입구입니다. 비상구를 나타내는 표지판은 녹색입니다. 만약 건물에 화재가 발생하면 엘리베이터를 타지 말고 비상구를 통해 밖으로 나가야 합니다. 평소에 비상구가 어디에 있는지 알아 두면 긴급 상황에서 시간을 절약할 수 있습니다.",
      vocab: [
        { kr: "갑작스러운 사고", vi: "tai nạn đột ngột" },
        { kr: "출입구", vi: "lối ra vào" },
        { kr: "나타내다", vi: "biểu thị, thể hiện" },
        { kr: "화재가 발생하다", vi: "xảy ra hỏa hoạn" },
        { kr: "절약하다", vi: "tiết kiệm" }
      ],
      translation: "Lối thoát hiểm là cửa ra vào được làm để có thể nhanh chóng đi ra ngoài khi có sự cố đột ngột xảy ra. Biển báo chỉ lối thoát hiểm có màu xanh lá cây. Nếu trong tòa nhà xảy ra hỏa hoạn thì không được đi thang máy mà phải đi ra ngoài qua lối thoát hiểm. Nếu bình thường bạn biết sẵn lối thoát hiểm ở đâu thì trong tình huống khẩn cấp sẽ tiết kiệm được thời gian.",
      options: [
        "화재가 발생하면 엘리베이터로 이동해야 합니다.",
        "비상구를 나타내는 표지판의 색깔은 다양합니다.",
        "비상구는 사람들이 건물로 들어가는 출입구입니다.",
        "비상구의 위치를 알아 두면 빨리 나갈 수 있습니다."
      ],
      correctIndex: 3,
      explanation: "Đoạn văn nói nếu bình thường biết vị trí lối thoát hiểm thì trong tình huống khẩn cấp sẽ tiết kiệm thời gian / ra ngoài nhanh -> ④ đúng."
    },
    {
      id: 6,
      prompt: "6. 다음 중 문법이 맞는 문장을 고르십시오.",
      options: [
        "출입 금지 장소에 들어가지 않도록 하세요.",
        "출입 금지 장소에 안 들어가도록 하세요.",
        "부모님의 건강기 위해 인삼을 샀어요.",
        "안전을 기 위해 수칙을 지키세요."
      ],
      correctIndex: 0,
      explanation: "① đúng (phủ định của -도록 하다 là -지 않도록 하다). ② không dùng 안; ③/④ danh từ chỉ dùng 을/를 위해 (건강을 위해, 안전을 위해)."
    },
    {
      id: 7,
      prompt: "7. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "기계를 점검하거나 수리할 때에는 반드시 전원을 ( ____ )해야 합니다.",
      options: [
        "착용",
        "섭취",
        "차단",
        "준수"
      ],
      correctIndex: 2,
      explanation: "Khi kiểm tra hoặc sửa chữa máy móc, bắt buộc phải ngắt nguồn điện (전원을 차단하다) -> ③ 차단."
    },
    {
      id: 8,
      prompt: "8. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "높은 곳에서 작업할 때에는 떨어질 위험이 있으니 ( ____ )을/를 착용하세요.",
      options: [
        "귀마개",
        "안전대",
        "비상 망치",
        "탈출 사다리"
      ],
      correctIndex: 1,
      explanation: "Làm việc ở nơi cao có nguy cơ ngã (떨어질 위험) nên phải đeo dây đai an toàn (안전대) -> ② 안전대."
    }
  ]
};
