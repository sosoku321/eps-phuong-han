const LESSON_DATA = {
  meta: {
    lessonId: "bai_57",
    titleKr: "고용허가제",
    titleVi: "Hệ thống cấp phép lao động",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai57",
    pdfPath: "./assets/pdf/Dap_an_Bai_57_EPS.pdf"
  },

  // TAB 1: LUYỆN NGHE NGÀNH NGHỀ & QUY TRÌNH EPS (12 câu)
  listening: [
    {
      id: 1,
      level: "Ngành nghề EPS",
      audio: "./assets/audio/q01.mp3",
      transcript: "제조업",
      answer: "제조업",
      translation: "ngành sản xuất (chế tạo)",
      options: ["제조업", "건설업", "조선업", "광업"],
      correctIndex: 0,
      explanation: "제조업 là ngành sản xuất, chế tạo trong nhà máy."
    },
    {
      id: 2,
      level: "Ngành nghề EPS",
      audio: "./assets/audio/q02.mp3",
      transcript: "건설업",
      answer: "건설업",
      translation: "ngành xây dựng",
      options: ["제조업", "건설업", "광업", "임업"],
      correctIndex: 1,
      explanation: "건설업 là ngành xây dựng công trình, nhà cửa."
    },
    {
      id: 3,
      level: "Ngành nghề EPS",
      audio: "./assets/audio/q03.mp3",
      transcript: "농업",
      answer: "농업",
      translation: "ngành nông nghiệp",
      options: ["축산업", "임업", "농업", "어업"],
      correctIndex: 2,
      explanation: "농업 là ngành nông nghiệp trồng trọt ngũ cốc, rau củ, trái cây."
    },
    {
      id: 4,
      level: "Ngành nghề EPS",
      audio: "./assets/audio/q04.mp3",
      transcript: "축산업",
      answer: "축산업",
      translation: "ngành chăn nuôi",
      options: ["농업", "어업", "임업", "축산업"],
      correctIndex: 3,
      explanation: "축산업 là ngành chăn nuôi gia súc, gia cầm."
    },
    {
      id: 5,
      level: "Ngành nghề EPS",
      audio: "./assets/audio/q05.mp3",
      transcript: "어업",
      answer: "어업",
      translation: "ngành ngư nghiệp",
      options: ["어업", "조선업", "농업", "축산업"],
      correctIndex: 0,
      explanation: "어업 là ngành ngư nghiệp, đánh bắt thủy hải sản."
    },
    {
      id: 6,
      level: "Ngành nghề EPS",
      audio: "./assets/audio/q06.mp3",
      transcript: "조선업",
      answer: "조선업",
      translation: "ngành đóng tàu",
      options: ["어업", "조선업", "제조업", "건설업"],
      correctIndex: 1,
      explanation: "조선업 là ngành đóng tàu (배를 만드는 업종)."
    },
    {
      id: 7,
      level: "Ngành nghề EPS",
      audio: "./assets/audio/q07.mp3",
      transcript: "임업",
      answer: "임업",
      translation: "ngành lâm nghiệp",
      options: ["농업", "광업", "임업", "축산업"],
      correctIndex: 2,
      explanation: "임업 là ngành lâm nghiệp, trồng và khai thác rừng."
    },
    {
      id: 8,
      level: "Ngành nghề EPS",
      audio: "./assets/audio/q08.mp3",
      transcript: "광업",
      answer: "광업",
      translation: "ngành khai khoáng",
      options: ["건설업", "임업", "제조업", "광업"],
      correctIndex: 3,
      explanation: "광업 là ngành khai khoáng (đào mỏ, khoáng sản)."
    },
    {
      id: 9,
      level: "Quy trình tuyển dụng EPS",
      audio: "./assets/audio/q09.mp3",
      transcript: "기능 시험",
      answer: "기능 시험",
      translation: "thi kiểm tra tay nghề / thể lực",
      options: ["기능 시험", "한국어능력시험", "사전 취업 교육", "사업장 배치"],
      correctIndex: 0,
      explanation: "기능 시험 là vòng 2 đánh giá tay nghề cơ bản, thể lực và phỏng vấn."
    },
    {
      id: 10,
      level: "Quy trình tuyển dụng EPS",
      audio: "./assets/audio/q10.mp3",
      transcript: "구직자 명부 작성 및 송부",
      answer: "구직자 명부 작성 및 송부",
      translation: "lập & gửi danh sách người tìm việc",
      options: ["표준근로계약 체결", "구직자 명부 작성 및 송부", "사업장 배치", "입국 및 취업 교육"],
      correctIndex: 1,
      explanation: "구직자 명부 작성 및 송부 là lập và gửi danh sách người tìm việc đã đỗ sang Hàn Quốc."
    },
    {
      id: 11,
      level: "Quy trình tuyển dụng EPS",
      audio: "./assets/audio/q11.mp3",
      transcript: "표준근로계약 체결",
      answer: "표준근로계약 체결",
      translation: "ký hợp đồng lao động chuẩn",
      options: ["구직자 명부 작성 및 송부", "사전 취업 교육", "표준근로계약 체결", "사업장 배치"],
      correctIndex: 2,
      explanation: "표준근로계약 체결 là ký hợp đồng lao động chuẩn với công ty tại Hàn Quốc."
    },
    {
      id: 12,
      level: "Quy trình tuyển dụng EPS",
      audio: "./assets/audio/q12.mp3",
      transcript: "사전 취업 교육",
      answer: "사전 취업 교육",
      translation: "đào tạo trước khi xuất cảnh",
      options: ["입국 및 취업 교육", "기능 시험", "사업장 배치", "사전 취업 교육"],
      correctIndex: 3,
      explanation: "사전 취업 교육 là khóa đào tạo trước khi xuất cảnh sang Hàn Quốc."
    }
  ],

  // TAB 2: FLASHCARD NGÀNH NGHỀ, QUY TRÌNH & CHẾ ĐỘ EPS (38 thẻ đơn lẻ)
  vocab: [
    // Ngành nghề EPS (blue - 13 thẻ)
    { id: "v01", kr: "제조업", vi: "ngành sản xuất (chế tạo)", group: "Ngành nghề EPS", color: "blue", audio: "./assets/audio/v01.mp3" },
    { id: "v02", kr: "건설업", vi: "ngành xây dựng", group: "Ngành nghề EPS", color: "blue", audio: "./assets/audio/v02.mp3" },
    { id: "v03", kr: "농업", vi: "ngành nông nghiệp", group: "Ngành nghề EPS", color: "blue", audio: "./assets/audio/v03.mp3" },
    { id: "v04", kr: "축산업", vi: "ngành chăn nuôi", group: "Ngành nghề EPS", color: "blue", audio: "./assets/audio/v04.mp3" },
    { id: "v05", kr: "어업", vi: "ngành ngư nghiệp", group: "Ngành nghề EPS", color: "blue", audio: "./assets/audio/v05.mp3" },
    { id: "v06", kr: "조선업", vi: "ngành đóng tàu", group: "Ngành nghề EPS", color: "blue", audio: "./assets/audio/v06.mp3" },
    { id: "v07", kr: "임업", vi: "ngành lâm nghiệp", group: "Ngành nghề EPS", color: "blue", audio: "./assets/audio/v07.mp3" },
    { id: "v08", kr: "광업", vi: "ngành khai khoáng", group: "Ngành nghề EPS", color: "blue", audio: "./assets/audio/v08.mp3" },
    { id: "v09", kr: "서비스업", vi: "ngành dịch vụ", group: "Ngành nghề EPS", color: "blue", audio: "./assets/audio/v09.mp3" },
    { id: "v10", kr: "호텔·콘도업", vi: "ngành khách sạn & căn hộ nghỉ dưỡng", group: "Ngành nghề EPS", color: "blue", audio: "./assets/audio/v10.mp3" },
    { id: "v11", kr: "음식서비스업", vi: "ngành dịch vụ ăn uống", group: "Ngành nghề EPS", color: "blue", audio: "./assets/audio/v11.mp3" },
    { id: "v12", kr: "업종", vi: "loại ngành nghề", group: "Ngành nghề EPS", color: "blue", audio: "./assets/audio/v12.mp3" },
    { id: "v13", kr: "가산점", vi: "điểm cộng", group: "Ngành nghề EPS", color: "blue", audio: "./assets/audio/v13.mp3" },

    // Quy trình tuyển dụng (green - 13 thẻ)
    { id: "v14", kr: "1차 평가", vi: "đánh giá vòng 1", group: "Quy trình tuyển dụng", color: "green", audio: "./assets/audio/v14.mp3" },
    { id: "v15", kr: "한국어능력시험", vi: "kỳ thi năng lực tiếng Hàn", group: "Quy trình tuyển dụng", color: "green", audio: "./assets/audio/v15.mp3" },
    { id: "v16", kr: "2차 평가", vi: "đánh giá vòng 2", group: "Quy trình tuyển dụng", color: "green", audio: "./assets/audio/v16.mp3" },
    { id: "v17", kr: "기능 시험", vi: "thi kiểm tra tay nghề / thể lực", group: "Quy trình tuyển dụng", color: "green", audio: "./assets/audio/v17.mp3" },
    { id: "v18", kr: "구직자 명부 작성 및 송부", vi: "lập & gửi danh sách người tìm việc", group: "Quy trình tuyển dụng", color: "green", audio: "./assets/audio/v18.mp3" },
    { id: "v19", kr: "표준근로계약 체결", vi: "ký hợp đồng lao động chuẩn", group: "Quy trình tuyển dụng", color: "green", audio: "./assets/audio/v19.mp3" },
    { id: "v20", kr: "사전 취업 교육", vi: "đào tạo trước khi xuất cảnh", group: "Quy trình tuyển dụng", color: "green", audio: "./assets/audio/v20.mp3" },
    { id: "v21", kr: "입국 및 취업 교육", vi: "đào tạo sau khi nhập cảnh", group: "Quy trình tuyển dụng", color: "green", audio: "./assets/audio/v21.mp3" },
    { id: "v22", kr: "사업장 배치", vi: "bố trí / phân công nơi làm việc", group: "Quy trình tuyển dụng", color: "green", audio: "./assets/audio/v22.mp3" },
    { id: "v23", kr: "비자", vi: "thị thực (visa)", group: "Quy trình tuyển dụng", color: "green", audio: "./assets/audio/v23.mp3" },
    { id: "v24", kr: "신입 사원", vi: "nhân viên mới", group: "Quy trình tuyển dụng", color: "green", audio: "./assets/audio/v24.mp3" },
    { id: "v25", kr: "공지", vi: "thông báo", group: "Quy trình tuyển dụng", color: "green", audio: "./assets/audio/v25.mp3" },
    { id: "v26", kr: "훨씬", vi: "hơn hẳn, nhiều hơn", group: "Quy trình tuyển dụng", color: "green", audio: "./assets/audio/v26.mp3" },

    // Chế độ & Từ vựng EPS bổ sung (orange - 12 thẻ)
    { id: "v27", kr: "고용노동부", vi: "Bộ Việc làm và Lao động", group: "Chế độ & Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v27.mp3" },
    { id: "v28", kr: "한국산업인력공단", vi: "Cơ quan Phát triển Nguồn nhân lực Hàn Quốc (HRD Korea)", group: "Chế độ & Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v28.mp3" },
    { id: "v29", kr: "재고용", vi: "tái tuyển dụng (gia hạn hợp đồng)", group: "Chế độ & Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v29.mp3" },
    { id: "v30", kr: "재입국 특례", vi: "diện đặc lệ tái nhập cảnh", group: "Chế độ & Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v30.mp3" },
    { id: "v31", kr: "사업장 변경", vi: "chuyển nơi làm việc", group: "Chế độ & Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v31.mp3" },
    { id: "v32", kr: "고용복지플러스센터", vi: "Trung tâm Việc làm và Phúc lợi", group: "Chế độ & Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v32.mp3" },
    { id: "v33", kr: "임금 체불", vi: "nợ lương, chậm trả lương", group: "Chế độ & Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v33.mp3" },
    { id: "v34", kr: "휴업", vi: "tạm ngừng hoạt động (công ty)", group: "Chế độ & Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v34.mp3" },
    { id: "v35", kr: "폐업", vi: "đóng cửa / giải thể (công ty)", group: "Chế độ & Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v35.mp3" },
    { id: "v36", kr: "선발 시험", vi: "kỳ thi tuyển chọn", group: "Chế độ & Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v36.mp3" },
    { id: "v37", kr: "합격하다", vi: "thi đậu, trúng tuyển", group: "Chế độ & Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v37.mp3" },
    { id: "v38", kr: "떨어지다", vi: "thi rớt, trượt", group: "Chế độ & Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v38.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-는/(으)ㄴ 줄 알았다, 몰랐다' & '-게 되다' (15 thẻ)
  grammar: [
    { id: "g01", branch: "jul", branchLabel: "-는/(으)ㄴ 줄 알았다/몰랐다", prompt: "Tôi không biết việc giao hàng được tính vào ngành dịch vụ. (포함되다)", answer: "택배 일이 서비스업에 포함되는 줄 몰랐어요.", note: "Động từ hiện tại -> -는 줄 몰랐어요", audio: "./assets/audio/g01.mp3" },
    { id: "g02", branch: "jul", branchLabel: "-는/(으)ㄴ 줄 알았다/몰랐다", prompt: "Tôi cứ tưởng anh Carlo đăng ký ngành đóng tàu. (신청하다)", answer: "칼로 씨가 조선업을 신청한 줄 알았어요.", note: "Động từ quá khứ -> -ㄴ 줄 알았어요", audio: "./assets/audio/g02.mp3" },
    { id: "g03", branch: "jul", branchLabel: "-는/(으)ㄴ 줄 알았다/몰랐다", prompt: "Tôi không biết mùa hè Hàn Quốc nóng đến thế. (덥다)", answer: "한국의 여름이 이렇게 더운 줄 몰랐어요.", note: "Tính từ bất quy tắc ㅂ -> 더운 줄 몰랐어요", audio: "./assets/audio/g03.mp3" },
    { id: "g04", branch: "jul", branchLabel: "-는/(으)ㄴ 줄 알았다/몰랐다", prompt: "Mải làm việc nên tôi không biết đã đến giờ ăn trưa rồi. (되다)", answer: "일하느라고 벌써 점심시간이 된 줄 몰랐어요.", note: "Quá khứ -> 된 줄 몰랐어요", audio: "./assets/audio/g04.mp3" },
    { id: "g05", branch: "jul", branchLabel: "-는/(으)ㄴ 줄 알았다/몰랐다", prompt: "Lúc nãy ồn quá nên tôi không biết tổ trưởng gọi mình. (부르다)", answer: "아까는 너무 시끄러워서 반장님이 저를 부르는 줄 몰랐어요.", note: "Hiện tại -> 부르는 줄 몰랐어요", audio: "./assets/audio/g05.mp3" },
    { id: "g06", branch: "jul", branchLabel: "-는/(으)ㄴ 줄 알았다/몰랐다", prompt: "Không thấy bạn Aziza nên tôi tưởng hôm nay bạn về sớm. (퇴근하다)", answer: "아지자 씨가 안 보여서 오늘은 일찍 퇴근한 줄 알았어요.", note: "Quá khứ -> 퇴근한 줄 알았어요", audio: "./assets/audio/g06.mp3" },
    { id: "g07", branch: "jul", branchLabel: "-는/(으)ㄴ 줄 알았다/몰랐다", prompt: "Thùng không to lắm nên tôi không biết nó nặng thế này. (무겁다)", answer: "상자가 크지 않아서 이렇게 무거운 줄 몰랐어요.", note: "Tính từ bất quy tắc ㅂ -> 무거운 줄 몰랐어요", audio: "./assets/audio/g07.mp3" },
    { id: "g08", branch: "jul", branchLabel: "-는/(으)ㄴ 줄 알았다/몰랐다", prompt: "Tôi không biết trong danh sách có cả ngành xây dựng. (있다)", answer: "건설업이 있는 줄 몰랐어요.", note: "있다 -> 있는 줄 몰랐어요", audio: "./assets/audio/g08.mp3" },
    { id: "g09", branch: "gedoeda", branchLabel: "-게 되다", prompt: "Tôi đã chuyển sang sống ở phòng cạnh bạn Dian. (살다)", answer: "디안 씨 옆 방에서 살게 되었어요.", note: "Thay đổi khách quan -> -게 되었어요", audio: "./assets/audio/g09.mp3" },
    { id: "g10", branch: "gedoeda", branchLabel: "-게 되다", prompt: "Tôi được làm việc cùng công ty với bạn Phương. (일하다)", answer: "프엉 씨하고 같은 회사에서 일하게 되었어요.", note: "Thay đổi khách quan -> -게 되었어요", audio: "./assets/audio/g10.mp3" },
    { id: "g11", branch: "gedoeda", branchLabel: "-게 되다", prompt: "Sau khi đến Hàn Quốc tôi hiểu biết thêm nhiều về Hàn Quốc. (알다)", answer: "한국에 온 후 한국에 대해 더 많이 알게 되었습니다.", note: "Thay đổi khách quan -> -게 되었습니다", audio: "./assets/audio/g11.mp3" },
    { id: "g12", branch: "gedoeda", branchLabel: "-게 되다", prompt: "Khóa đào tạo trước xuất cảnh xong nên tôi bắt đầu làm việc. (시작하다)", answer: "사전 취업 교육이 모두 끝나서 일을 시작하게 되었어요.", note: "Thay đổi khách quan -> -게 되었어요", audio: "./assets/audio/g12.mp3" },
    { id: "g13", branch: "gedoeda", branchLabel: "-게 되다", prompt: "Nhờ học đào tạo an toàn ở công ty nên tôi đã biết quy tắc an toàn. (알다)", answer: "회사에서 안전 교육을 받아서 안전 수칙을 알게 되었어요.", note: "Thay đổi khách quan -> -게 되었어요", audio: "./assets/audio/g13.mp3" },
    { id: "g14", branch: "gedoeda", branchLabel: "-게 되다", prompt: "Bạn cùng phòng về quê nên tôi ở phòng một mình. (쓰다)", answer: "룸메이트가 고향으로 돌아가서 혼자 방을 쓰게 되었어요.", note: "Thay đổi khách quan -> -게 되었어요", audio: "./assets/audio/g14.mp3" },
    { id: "g15", branch: "gedoeda", branchLabel: "-게 되다", prompt: "Đậu kỳ thi EPS-TOPIK nên tôi có cơ hội làm việc ở Hàn Quốc. (얻다)", answer: "한국어능력시험에 합격해서 한국에서 일할 기회를 얻게 되었어요.", note: "Thay đổi khách quan -> -게 되었어요", audio: "./assets/audio/g15.mp3" }
  ],

  // TAB 4: BẪY CHỌN ĐUÔI '-는 줄' vs '-(으)ㄴ 줄' (14 câu — chỉ hiện từ gốc khi làm bài)
  particles: [
    {
      id: 1,
      sentence: "지금 밖에 비가 오( ? ) 몰랐어요. [오다]",
      options: ["-는 줄", "-(으)ㄴ 줄"],
      answer: "-는 줄",
      explanation: "[오다 - hiện tại] Động từ hiện tại -> 오는 줄."
    },
    {
      id: 2,
      sentence: "건설업이 있( ? ) 몰랐어요. [있다]",
      options: ["-는 줄", "-(으)ㄴ 줄"],
      answer: "-는 줄",
      explanation: "[있다] 있다 -> 있는 줄."
    },
    {
      id: 3,
      sentence: "택배 일이 서비스업에 포함되( ? ) 몰랐어요. [포함되다]",
      options: ["-는 줄", "-(으)ㄴ 줄"],
      answer: "-는 줄",
      explanation: "[포함되다 - hiện tại] Động từ hiện tại -> 포함되는 줄."
    },
    {
      id: 4,
      sentence: "반장님이 저를 부르( ? ) 몰랐어요. [부르다]",
      options: ["-는 줄", "-(으)ㄴ 줄"],
      answer: "-는 줄",
      explanation: "[부르다 - hiện tại] Động từ hiện tại -> 부르는 줄."
    },
    {
      id: 5,
      sentence: "요즘 조선업에서 사람을 많이 뽑( ? ) 몰랐어요. [뽑다]",
      options: ["-는 줄", "-(으)ㄴ 줄"],
      answer: "-는 줄",
      explanation: "[뽑다 - hiện tại] Động từ hiện tại -> 뽑는 줄."
    },
    {
      id: 6,
      sentence: "친구가 아직 집에 없( ? ) 몰랐어요. [없다]",
      options: ["-는 줄", "-(으)ㄴ 줄"],
      answer: "-는 줄",
      explanation: "[없다] 없다 -> 없는 줄."
    },
    {
      id: 7,
      sentence: "칼로 씨가 조선업을 신청하( ? ) 알았어요. [신청하다]",
      options: ["-는 줄", "-(으)ㄴ 줄"],
      answer: "-(으)ㄴ 줄",
      explanation: "[신청하다 - quá khứ] Động từ quá khứ -> 신청한 줄."
    },
    {
      id: 8,
      sentence: "벌써 점심시간이 되( ? ) 몰랐어요. [되다]",
      options: ["-는 줄", "-(으)ㄴ 줄"],
      answer: "-(으)ㄴ 줄",
      explanation: "[되다 - quá khứ] Động từ quá khứ -> 된 줄."
    },
    {
      id: 9,
      sentence: "아지자 씨가 일찍 퇴근하( ? ) 알았어요. [퇴근하다]",
      options: ["-는 줄", "-(으)ㄴ 줄"],
      answer: "-(으)ㄴ 줄",
      explanation: "[퇴근하다 - quá khứ] Động từ quá khứ -> 퇴근한 줄."
    },
    {
      id: 10,
      sentence: "한국의 여름이 이렇게 덥( ? ) 몰랐어요. [덥다]",
      options: ["-는 줄", "-(으)ㄴ 줄"],
      answer: "-(으)ㄴ 줄",
      explanation: "[덥다 - tính từ] Bất quy tắc ㅂ -> 더운 줄."
    },
    {
      id: 11,
      sentence: "상자가 이렇게 무겁( ? ) 몰랐어요. [무겁다]",
      options: ["-는 줄", "-(으)ㄴ 줄"],
      answer: "-(으)ㄴ 줄",
      explanation: "[무겁다 - tính từ] Bất quy tắc ㅂ -> 무거운 줄."
    },
    {
      id: 12,
      sentence: "작업장이 이렇게 더럽( ? ) 몰랐어요. [더럽다]",
      options: ["-는 줄", "-(으)ㄴ 줄"],
      answer: "-(으)ㄴ 줄",
      explanation: "[더럽다 - tính từ] Bất quy tắc ㅂ -> 더러운 줄."
    },
    {
      id: 13,
      sentence: "왕민 씨가 키가 작( ? ) 몰랐어요. [작다]",
      options: ["-는 줄", "-(으)ㄴ 줄"],
      answer: "-(으)ㄴ 줄",
      explanation: "[작다 - tính từ] Tính từ có 받침 -> 작은 줄."
    },
    {
      id: 14,
      sentence: "기숙사가 회사에서 멀( ? ) 알았어요. [멀다]",
      options: ["-는 줄", "-(으)ㄴ 줄"],
      answer: "-(으)ㄴ 줄",
      explanation: "[멀다 - tính từ] Lược ㄹ -> 먼 줄."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      prompt: "다음 중 맞는 문장을 고르십시오.",
      options: [
        "작업장이 더럽은 줄 몰랐어요.",
        "지금 밖에 비가 오는 줄 몰랐어요.",
        "벌써 퇴근 시간이 되는 줄 몰랐어요.",
        "왕민 씨가 키가 작는 줄 몰랐어요."
      ],
      correctIndex: 1,
      explanation: "② đúng: động từ hiện tại 오다 -> 오는 줄 몰랐어요. (① 더럽다 bất quy tắc ㅂ phải là 더러운 줄; ③ quá khứ phải là 된 줄; ④ tính từ 작다 phải là 작은 줄)."
    },
    {
      id: 2,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "저는 배를 만드는 회사에서 일해 본 적이 있어요. 그래서 (          )을 신청했어요.",
      options: [
        "제조업",
        "조선업",
        "건설업",
        "축산업"
      ],
      correctIndex: 1,
      explanation: "배를 만드는 회사 (công ty đóng tàu) -> ② 조선업."
    },
    {
      id: 3,
      prompt: "다음 안내문에 대한 설명으로 맞는 것을 고르십시오.",
      noticeBox:
        "<div class='notice-title'>한국어능력시험(EPS-TOPIK)</div>" +
        "<div class='notice-body'>" +
        "• 시험 국가 : 중국<br/>" +
        "• 접수 기간 : 2024년 9월 13일 ~ 2024년 9월 15일<br/>" +
        "• 시험 공고일 : 2024년 9월 23일<br/>" +
        "• 시험일 : 2024년 9월 26일" +
        "</div>",
      options: [
        "이 시험은 9월 23일에 칩니다.",
        "이 시험은 한국에서 실시됩니다.",
        "이 시험은 사흘 동안 접수가 가능합니다.",
        "이 시험의 결과는 9월 26일에 알 수 있습니다."
      ],
      correctIndex: 2,
      explanation: "③ đúng: thời gian đăng ký từ 13/9 đến 15/9 (13, 14, 15 = 사흘 / 3 ngày). (① 23/9 là ngày thông báo; ② thi ở Trung Quốc; ④ 26/9 là ngày thi).",
      vocab: [
        { kr: "시험 국가", vi: "quốc gia tổ chức thi" },
        { kr: "접수 기간", vi: "thời gian tiếp nhận hồ sơ" },
        { kr: "시험 공고일", vi: "ngày thông báo lịch thi" },
        { kr: "사흘", vi: "3 ngày" }
      ],
      translation: "Kỳ thi năng lực tiếng Hàn (EPS-TOPIK)\n• Quốc gia thi: Trung Quốc\n• Thời gian đăng ký: 13/9/2024 ~ 15/9/2024\n• Ngày thông báo thi: 23/9/2024\n• Ngày thi: 26/9/2024"
    },
    {
      id: 4,
      prompt: "다음 설명에 해당하는 업종은 무엇입니까?",
      quoteBox: "고용허가제의 업종 중 하나로 곡식이나 채소, 과일을 재배하는 업종입니다.",
      options: [
        "임업",
        "농업",
        "광업",
        "어업"
      ],
      correctIndex: 1,
      explanation: "Ngành trồng trọt ngũ cốc, rau củ, trái cây (곡식이나 채소, 과일을 재배하는 업종) -> ② 농업."
    },
    {
      id: 5,
      prompt: "다음 글의 내용과 같은 것을 고르십시오.",
      passage: "고용허가제는 고용노동부가 한국 내의 인력 부족 문제를 해결하고 외국인 노동자를 합법적으로 고용하기 위해 마련한 제도입니다. 자국에서 선발 시험을 통과한 지원자들은 사업주와 계약 후 한국 비자를 받을 수 있습니다. 한국에 온 후에는 한국인 노동자들과 동등하게 노동법이 정한 기본적인 권리를 보장 받으며 일할 수 있습니다.",
      options: [
        "지원자들은 한국에 입국한 후 사업주와 고용 계약을 합니다.",
        "고용허가제는 한국에 살고 있는 외국인을 위한 취업 제도입니다.",
        "지원자들은 시험에 통과해야 한국에서 일할 기회를 얻을 수 있습니다.",
        "고용허가제로 한국에 온 외국인은 한국인들과 다른 노동법의 보호를 받습니다."
      ],
      correctIndex: 2,
      explanation: "③ đúng: ứng viên phải vượt qua kỳ thi tuyển chọn (선발 시험을 통과한 지원자) mới có thể ký hợp đồng và nhận visa làm việc tại Hàn Quốc. (① ký hợp đồng trước khi nhận visa/nhập cảnh; ② tuyển lao động từ nước sở tại; ④ được bảo vệ quyền lợi bình đẳng với người Hàn).",
      vocab: [
        { kr: "인력 부족", vi: "thiếu hụt nhân lực" },
        { kr: "합법적으로", vi: "một cách hợp pháp" },
        { kr: "선발 시험", vi: "kỳ thi tuyển chọn" },
        { kr: "동등하게", vi: "một cách bình đẳng" },
        { kr: "보장 받다", vi: "được bảo đảm" }
      ],
      translation: "Hệ thống cấp phép lao động là chế độ do Bộ Việc làm và Lao động thiết lập nhằm giải quyết vấn đề thiếu hụt nhân lực tại Hàn Quốc và tuyển dụng lao động nước ngoài một cách hợp pháp. Các ứng viên vượt qua kỳ thi tuyển chọn tại nước mình có thể nhận visa Hàn Quốc sau khi ký hợp đồng với chủ sử dụng lao động. Sau khi đến Hàn Quốc, họ có thể làm việc và được bảo đảm các quyền lợi cơ bản theo luật lao động bình đẳng với người lao động Hàn Quốc."
    },
    {
      id: 6,
      prompt: "다음 중 맞는 문장을 고르십시오.",
      options: [
        "한국에 일하러 가게 되었어요.",
        "한국에 일하러 가고 되었어요.",
        "날씨가 더웁은 줄 몰랐어요.",
        "기숙사가 회사에서 멀는 줄 알았어요."
      ],
      correctIndex: 0,
      explanation: "① đúng: cấu trúc -게 되다 (được đi làm ở Hàn Quốc). (② sai vì phải là -게; ③ bất quy tắc ㅂ phải là 더운 줄; ④ lược ㄹ phải là 먼 줄)."
    },
    {
      id: 7,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "사전 취업 교육이 모두 끝나서 다음 주부터 (          )하게 되었어요.",
      options: [
        "일을 시작",
        "시험에 떨어지",
        "비자를 반납",
        "폐업"
      ],
      correctIndex: 0,
      explanation: "Kết thúc khóa đào tạo trước xuất cảnh thì từ tuần sau bắt đầu làm việc -> ① 일을 시작하게 되었어요."
    },
    {
      id: 8,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "회사의 휴업이나 폐업으로 정상적인 근로가 어려울 때에는 (          )을/를 신청할 수 있습니다.",
      options: [
        "사업장 변경",
        "임금 체불",
        "가산점",
        "기능 시험"
      ],
      correctIndex: 0,
      explanation: "Khi công ty tạm ngừng hoạt động hoặc đóng cửa nên khó làm việc bình thường thì có thể đăng ký chuyển nơi làm việc -> ① 사업장 변경."
    }
  ]
};
