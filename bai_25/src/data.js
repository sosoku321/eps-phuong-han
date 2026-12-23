const LESSON_DATA = {
  meta: {
    lessonNumber: 25,
    titleKr: "외국인 근로자 지원기관",
    titleVi: "Cơ quan hỗ trợ lao động nước ngoài",
    pdfPath: "./assets/pdf/Dap_an_Bai_25_EPS.pdf",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai25"
  },

  // TAB 1: LUYỆN NGHE CHƯƠNG TRÌNH & HỖ TRỢ LAO ĐỘNG (12 câu — phân bổ đều đáp án đúng 0/1/2/3)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Thông báo tuyển sinh",
      audio: "./assets/audio/q01.mp3",
      transcript: "모집 기간",
      translation: "thời gian tuyển sinh / chiêu sinh",
      answer: "모집 기간",
      options: ["모집 기간", "교육 기간", "접수 방법", "교육 내용"],
      correctIndex: 0,
      explanation: "모집 기간 nghĩa là thời gian tuyển sinh / chiêu sinh, khác với 교육 기간 (thời gian đào tạo)."
    },
    {
      id: 2,
      level: "Cấp 1 — Thông báo tuyển sinh",
      audio: "./assets/audio/q02.mp3",
      transcript: "교육 기간",
      translation: "thời gian đào tạo",
      answer: "교육 기간",
      options: ["모집 기간", "교육 기간", "신청 방법", "상담 시간"],
      correctIndex: 1,
      explanation: "교육 기간 nghĩa là thời gian diễn ra khóa học/đào tạo."
    },
    {
      id: 3,
      level: "Cấp 1 — Hình thức đăng ký",
      audio: "./assets/audio/q03.mp3",
      transcript: "방문 접수",
      translation: "đăng ký trực tiếp",
      answer: "방문 접수",
      options: ["전화 접수", "인터넷 접수", "방문 접수", "접수 기간"],
      correctIndex: 2,
      explanation: "방문 접수 là đăng ký trực tiếp tại trung tâm, khác với 전화 접수 (qua điện thoại)."
    },
    {
      id: 4,
      level: "Cấp 1 — Hình thức đăng ký",
      audio: "./assets/audio/q04.mp3",
      transcript: "전화 접수",
      translation: "đăng ký qua điện thoại",
      answer: "전화 접수",
      options: ["방문 접수", "인터넷 접수", "참가 대상", "전화 접수"],
      correctIndex: 3,
      explanation: "전화 접수 là đăng ký qua điện thoại."
    },
    {
      id: 5,
      level: "Cấp 2 — Chương trình đào tạo",
      audio: "./assets/audio/q05.mp3",
      transcript: "법률 교육",
      translation: "giáo dục pháp luật",
      answer: "법률 교육",
      options: ["법률 교육", "안전 교육", "한국어 교육", "컴퓨터 교육"],
      correctIndex: 0,
      explanation: "법률 교육 là giáo dục pháp luật, khác với 안전 교육 (giáo dục an toàn)."
    },
    {
      id: 6,
      level: "Cấp 2 — Chương trình đào tạo",
      audio: "./assets/audio/q06.mp3",
      transcript: "안전 교육",
      translation: "giáo dục an toàn lao động",
      answer: "안전 교육",
      options: ["법률 교육", "안전 교육", "직업 훈련", "문화 체험"],
      correctIndex: 1,
      explanation: "안전 교육 là giáo dục an toàn lao động."
    },
    {
      id: 7,
      level: "Cấp 2 — Chương trình đào tạo",
      audio: "./assets/audio/q07.mp3",
      transcript: "직업 훈련",
      translation: "đào tạo nghề",
      answer: "직업 훈련",
      options: ["문화 체험", "법률 교육", "직업 훈련", "한국어 교육"],
      correctIndex: 2,
      explanation: "직업 훈련 là đào tạo nghề."
    },
    {
      id: 8,
      level: "Cấp 2 — Chương trình đào tạo",
      audio: "./assets/audio/q08.mp3",
      transcript: "문화 체험",
      translation: "trải nghiệm văn hóa",
      answer: "문화 체험",
      options: ["직업 훈련", "안전 교육", "자원 봉사", "문화 체험"],
      correctIndex: 3,
      explanation: "문화 체험 là trải nghiệm văn hóa (như làm kim chi 김치 체험)."
    },
    {
      id: 9,
      level: "Cấp 3 — Hoạt động hỗ trợ",
      audio: "./assets/audio/q09.mp3",
      transcript: "상담을 받다",
      translation: "nhận tư vấn",
      answer: "상담을 받다",
      options: ["상담을 받다", "무료 진료를 받다", "수업을 듣다", "행사에 참여하다"],
      correctIndex: 0,
      explanation: "상담을 받다 là nhận tư vấn."
    },
    {
      id: 10,
      level: "Cấp 3 — Hoạt động hỗ trợ",
      audio: "./assets/audio/q10.mp3",
      transcript: "무료 진료를 받다",
      translation: "khám bệnh miễn phí",
      answer: "무료 진료를 받다",
      options: ["상담을 받다", "무료 진료를 받다", "자원 봉사를 하다", "통역 서비스를 이용하다"],
      correctIndex: 1,
      explanation: "무료 진료를 받다 là được khám bệnh miễn phí."
    },
    {
      id: 11,
      level: "Cấp 3 — Hoạt động hỗ trợ",
      audio: "./assets/audio/q11.mp3",
      transcript: "행사에 참여하다",
      translation: "tham gia sự kiện",
      answer: "행사에 참여하다",
      options: ["자원 봉사를 하다", "수업을 듣다", "행사에 참여하다", "상담을 받다"],
      correctIndex: 2,
      explanation: "행사에 참여하다 là tham gia sự kiện."
    },
    {
      id: 12,
      level: "Cấp 3 — Hoạt động hỗ trợ",
      audio: "./assets/audio/q12.mp3",
      transcript: "자원 봉사를 하다",
      translation: "làm công việc tình nguyện",
      answer: "자원 봉사를 하다",
      options: ["행사에 참여하다", "무료 진료를 받다", "교육을 받다", "자원 봉사를 하다"],
      correctIndex: 3,
      explanation: "자원 봉사를 하다 là làm công việc tình nguyện."
    }
  ],

  // TAB 2: FLASHCARD GIÁO DỤC, HỖ TRỢ & TỪ VỰNG EPS (44 thẻ đơn lẻ — không phiên âm [...])
  vocab: [
    // Chương trình giáo dục (blue — 19 thẻ)
    { id: "v01", kr: "한국어 교육", vi: "giáo dục tiếng Hàn", group: "Chương trình giáo dục", color: "blue", audio: "./assets/audio/v01.mp3" },
    { id: "v02", kr: "컴퓨터 교육", vi: "giáo dục máy tính", group: "Chương trình giáo dục", color: "blue", audio: "./assets/audio/v02.mp3" },
    { id: "v03", kr: "법률 교육", vi: "giáo dục pháp luật", group: "Chương trình giáo dục", color: "blue", audio: "./assets/audio/v03.mp3" },
    { id: "v04", kr: "직업 훈련", vi: "đào tạo nghề", group: "Chương trình giáo dục", color: "blue", audio: "./assets/audio/v04.mp3" },
    { id: "v05", kr: "안전 교육", vi: "giáo dục an toàn", group: "Chương trình giáo dục", color: "blue", audio: "./assets/audio/v05.mp3" },
    { id: "v06", kr: "문화 체험", vi: "trải nghiệm văn hóa", group: "Chương trình giáo dục", color: "blue", audio: "./assets/audio/v06.mp3" },
    { id: "v07", kr: "모집", vi: "tuyển sinh", group: "Chương trình giáo dục", color: "blue", audio: "./assets/audio/v07.mp3" },
    { id: "v08", kr: "모집 기간", vi: "thời gian tuyển sinh", group: "Chương trình giáo dục", color: "blue", audio: "./assets/audio/v08.mp3" },
    { id: "v09", kr: "교육 기간", vi: "thời gian đào tạo", group: "Chương trình giáo dục", color: "blue", audio: "./assets/audio/v09.mp3" },
    { id: "v10", kr: "교육 내용", vi: "nội dung khóa học", group: "Chương trình giáo dục", color: "blue", audio: "./assets/audio/v10.mp3" },
    { id: "v11", kr: "신청 방법", vi: "phương thức đăng ký", group: "Chương trình giáo dục", color: "blue", audio: "./assets/audio/v11.mp3" },
    { id: "v12", kr: "방문 접수", vi: "đăng ký trực tiếp", group: "Chương trình giáo dục", color: "blue", audio: "./assets/audio/v12.mp3" },
    { id: "v13", kr: "전화 접수", vi: "đăng ký qua điện thoại", group: "Chương trình giáo dục", color: "blue", audio: "./assets/audio/v13.mp3" },
    { id: "v14", kr: "문의", vi: "hỏi đáp / liên hệ", group: "Chương trình giáo dục", color: "blue", audio: "./assets/audio/v14.mp3" },
    { id: "v15", kr: "상담", vi: "tư vấn", group: "Chương trình giáo dục", color: "blue", audio: "./assets/audio/v15.mp3" },
    { id: "v16", kr: "맞다", vi: "đúng, chính xác", group: "Chương trình giáo dục", color: "blue", audio: "./assets/audio/v16.mp3" },
    { id: "v17", kr: "여러", vi: "nhiều, vài", group: "Chương trình giáo dục", color: "blue", audio: "./assets/audio/v17.mp3" },
    { id: "v18", kr: "다", vi: "tất cả", group: "Chương trình giáo dục", color: "blue", audio: "./assets/audio/v18.mp3" },
    { id: "v44", kr: "초/중/고급 회화", vi: "hội thoại sơ/trung/cao cấp", group: "Chương trình giáo dục", color: "blue", audio: "./assets/audio/v44.mp3" },

    // Tham gia & Hỗ trợ (green — 13 thẻ)
    { id: "v19", kr: "수업을 듣다", vi: "tham gia lớp học / học bài", group: "Tham gia & Hỗ trợ", color: "green", audio: "./assets/audio/v19.mp3" },
    { id: "v20", kr: "상담을 받다", vi: "nhận tư vấn", group: "Tham gia & Hỗ trợ", color: "green", audio: "./assets/audio/v20.mp3" },
    { id: "v21", kr: "통역 서비스를 이용하다", vi: "dùng dịch vụ phiên dịch", group: "Tham gia & Hỗ trợ", color: "green", audio: "./assets/audio/v21.mp3" },
    { id: "v22", kr: "행사에 참여하다", vi: "tham gia sự kiện", group: "Tham gia & Hỗ trợ", color: "green", audio: "./assets/audio/v22.mp3" },
    { id: "v23", kr: "무료 진료를 받다", vi: "khám bệnh miễn phí", group: "Tham gia & Hỗ trợ", color: "green", audio: "./assets/audio/v23.mp3" },
    { id: "v24", kr: "자원 봉사를 하다", vi: "làm tình nguyện", group: "Tham gia & Hỗ trợ", color: "green", audio: "./assets/audio/v24.mp3" },
    { id: "v25", kr: "떨리다", vi: "hồi hộp, run", group: "Tham gia & Hỗ trợ", color: "green", audio: "./assets/audio/v25.mp3" },
    { id: "v26", kr: "걱정하다", vi: "lo lắng", group: "Tham gia & Hỗ trợ", color: "green", audio: "./assets/audio/v26.mp3" },
    { id: "v27", kr: "갖다주다", vi: "mang đến cho", group: "Tham gia & Hỗ trợ", color: "green", audio: "./assets/audio/v27.mp3" },
    { id: "v28", kr: "듣다", vi: "nghe / học", note: "Bất quy tắc ㄷ → 들었어요 / 들으러", group: "Tham gia & Hỗ trợ", color: "green", audio: "./assets/audio/v28.mp3" },
    { id: "v29", kr: "닫다", vi: "đóng", note: "Quy tắc thường → 닫아요 / 닫으러", group: "Tham gia & Hỗ trợ", color: "green", audio: "./assets/audio/v29.mp3" },
    { id: "v30", kr: "받다", vi: "nhận", note: "Quy tắc thường → 받아요 / 받으러", group: "Tham gia & Hỗ trợ", color: "green", audio: "./assets/audio/v30.mp3" },
    { id: "v31", kr: "묻다", vi: "chôn", note: "Quy tắc thường (nghĩa chôn đất) → 묻어요", group: "Tham gia & Hỗ trợ", color: "green", audio: "./assets/audio/v31.mp3" },

    // Từ vựng EPS bổ sung (orange — 12 thẻ)
    { id: "v32", kr: "참가 대상", vi: "đối tượng tham gia", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v32.mp3" },
    { id: "v33", kr: "접수 기간", vi: "thời gian tiếp nhận hồ sơ", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v33.mp3" },
    { id: "v34", kr: "접수 방법", vi: "cách thức đăng ký", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v34.mp3" },
    { id: "v35", kr: "인터넷 접수", vi: "đăng ký qua mạng internet", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v35.mp3" },
    { id: "v36", kr: "시상 내용", vi: "nội dung trao giải", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v36.mp3" },
    { id: "v37", kr: "참가 분야", vi: "lĩnh vực / hạng mục dự thi", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v37.mp3" },
    { id: "v38", kr: "고용허가제", vi: "chế độ cấp phép lao động (EPS)", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v38.mp3" },
    { id: "v39", kr: "사업주", vi: "chủ sử dụng lao động", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v39.mp3" },
    { id: "v40", kr: "체류", vi: "cư trú, lưu trú", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v40.mp3" },
    { id: "v41", kr: "귀국", vi: "về nước", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v41.mp3" },
    { id: "v42", kr: "권익 보호", vi: "bảo vệ quyền lợi", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v42.mp3" },
    { id: "v43", kr: "언어소통", vi: "giao tiếp ngôn ngữ", group: "Từ vựng EPS bổ sung", color: "orange", audio: "./assets/audio/v43.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-(으)러' & '-기 때문에' (15 thẻ — ẩn quy tắc ở mặt trước)
  grammar: [
    {
      id: "g01",
      branch: "eureo",
      branchLabel: "Mục đích di chuyển -(으)러",
      prompt: "Tôi đến để đăng ký lớp học tiếng Hàn. (신청하다)",
      answer: "한국어 수업을 신청하러 왔어요.",
      note: "신청하다 không có 받침 → + 러; đi với động từ di chuyển 오다.",
      audio: "./assets/audio/g01.mp3"
    },
    {
      id: "g02",
      branch: "eureo",
      branchLabel: "Mục đích di chuyển -(으)러",
      prompt: "Tôi đến trung tâm để nhận tư vấn. (받다)",
      answer: "상담을 받으러 상담센터에 갔어요.",
      note: "받다 có 받침 ㄷ thường → + 으러.",
      audio: "./assets/audio/g02.mp3"
    },
    {
      id: "g03",
      branch: "eureo",
      branchLabel: "Mục đích di chuyển -(으)러",
      prompt: "Tôi đến trung tâm để học tiếng Hàn. (배우다)",
      answer: "한국어를 배우러 센터에 다녀요.",
      note: "배우다 không có 받침 → + 러.",
      audio: "./assets/audio/g03.mp3"
    },
    {
      id: "g04",
      branch: "eureo",
      branchLabel: "Mục đích di chuyển -(으)러",
      prompt: "Ngày mai tôi phải đến tòa thị chính để làm hộ chiếu. (만들다)",
      answer: "내일은 여권을 만들러 시청에 가야 해요.",
      note: "만들다 có 받침 ㄹ → giữ nguyên ㄹ + 러.",
      audio: "./assets/audio/g04.mp3"
    },
    {
      id: "g05",
      branch: "eureo",
      branchLabel: "Mục đích di chuyển -(으)러",
      prompt: "Tôi đến để nghe buổi giáo dục pháp luật. (듣다)",
      answer: "법률 교육을 들으러 왔습니다.",
      note: "듣다 bất quy tắc ㄷ đổi thành ㄹ → 들으러.",
      audio: "./assets/audio/g05.mp3"
    },
    {
      id: "g06",
      branch: "eureo",
      branchLabel: "Mục đích di chuyển -(으)러",
      prompt: "Tôi đi Hàn Quốc để làm việc ở công ty Hàn Quốc. (일하다)",
      answer: "한국 회사에서 일하러 한국에 가요.",
      note: "일하다 không có 받침 → + 러.",
      audio: "./assets/audio/g06.mp3"
    },
    {
      id: "g07",
      branch: "eureo",
      branchLabel: "Mục đích di chuyển -(으)러",
      prompt: "Tôi ra công viên để đánh cầu lông. (치다)",
      answer: "배드민턴을 치러 공원에 가요.",
      note: "치다 không có 받침 → + 러.",
      audio: "./assets/audio/g07.mp3"
    },
    {
      id: "g08",
      branch: "eureo",
      branchLabel: "Mục đích di chuyển -(으)러",
      prompt: "Tôi vào phòng nghỉ để xem tivi. (보다)",
      answer: "텔레비전을 보러 휴게실에 가요.",
      note: "보다 không có 받침 → + 러.",
      audio: "./assets/audio/g08.mp3"
    },
    {
      id: "g09",
      branch: "gittaemune",
      branchLabel: "Nguyên nhân / Lý do -기 때문에",
      prompt: "Vì hôm nay tuyết rơi nên đường sẽ đông. (오다)",
      answer: "오늘은 눈이 오기 때문에 길이 복잡할 거예요.",
      note: "Gắn -기 때문에 trực tiếp sau gốc động từ 오다.",
      audio: "./assets/audio/g09.mp3"
    },
    {
      id: "g10",
      branch: "gittaemune",
      branchLabel: "Nguyên nhân / Lý do -기 때문에",
      prompt: "Vì ngày mai khám sức khỏe nên tôi không ăn tối. (받다)",
      answer: "내일 건강 검진을 받기 때문에 저녁을 안 먹어요.",
      note: "Gắn -기 때문에 trực tiếp sau gốc 받다.",
      audio: "./assets/audio/g10.mp3"
    },
    {
      id: "g11",
      branch: "gittaemune",
      branchLabel: "Nguyên nhân / Lý do -기 때문에",
      prompt: "Vì tiếng Hàn chưa giỏi nên tôi đã đăng ký lớp tiếng Hàn. (못하다)",
      answer: "한국어를 잘 못하기 때문에 한국어 수업을 신청했어요.",
      note: "Gắn -기 때문에 trực tiếp sau gốc 못하다.",
      audio: "./assets/audio/g11.mp3"
    },
    {
      id: "g12",
      branch: "gittaemune",
      branchLabel: "Nguyên nhân / Lý do -기 때문에",
      prompt: "Vì cảm cúm nên tôi đã không thể đi làm. (감기)",
      answer: "감기 때문에 회사에 못 갔어요.",
      note: "Danh từ 감기 + 때문에.",
      audio: "./assets/audio/g12.mp3"
    },
    {
      id: "g13",
      branch: "gittaemune",
      branchLabel: "Nguyên nhân / Lý do -기 때문에",
      prompt: "Vì có hẹn nên tôi phải đi một mình. (있다)",
      answer: "약속이 있기 때문에 나 혼자 가야 해요.",
      note: "Gắn -기 때문에 trực tiếp sau gốc 있다.",
      audio: "./assets/audio/g13.mp3"
    },
    {
      id: "g14",
      branch: "gittaemune",
      branchLabel: "Nguyên nhân / Lý do -기 때문에",
      prompt: "Vì làm tình nguyện nên cuối tuần hơi bận. (하다)",
      answer: "자원 봉사를 하기 때문에 주말에 좀 바빠요.",
      note: "Gắn -기 때문에 trực tiếp sau gốc 하다.",
      audio: "./assets/audio/g14.mp3"
    },
    {
      id: "g15",
      branch: "gittaemune",
      branchLabel: "Nguyên nhân / Lý do -기 때문에",
      prompt: "Vì có kỳ thi TOPIK nên phải học chăm chỉ. (있다)",
      answer: "토픽 시험이 있기 때문에 공부를 열심히 해야 돼요.",
      note: "Gắn -기 때문에 trực tiếp sau gốc 있다.",
      audio: "./assets/audio/g15.mp3"
    }
  ],

  // TAB 4: BẪY CHIA ĐUÔI MỤC ĐÍCH DI CHUYỂN '-(으)러' (-으러 vs -러 — 14 câu)
  particles: [
    {
      id: 1,
      sentence: "한국어 수업을 신청하( ? ) 왔어요.",
      hintVi: "신청하다",
      options: ["-으러", "-러"],
      answer: "-러",
      explanation: "신청하다 không có 받침 → 신청하러."
    },
    {
      id: 2,
      sentence: "법률 교육을 받( ? ) 센터에 가요.",
      hintVi: "받다",
      options: ["-으러", "-러"],
      answer: "-으러",
      explanation: "받다 có 받침 ㄷ thường → 받으러."
    },
    {
      id: 3,
      sentence: "여권을 만들( ? ) 시청에 가야 해요.",
      hintVi: "만들다",
      options: ["-으러", "-러"],
      answer: "-러",
      explanation: "만들다 có 받침 ㄹ → giữ nguyên ㄹ + 러 → 만들러."
    },
    {
      id: 4,
      sentence: "법률 교육을 듣( ? ) 왔습니다.",
      hintVi: "듣다",
      options: ["-으러", "-러"],
      answer: "-으러",
      explanation: "듣다 bất quy tắc ㄷ (ㄷ → ㄹ) → 들으러."
    },
    {
      id: 5,
      sentence: "점심을 먹( ? ) 식당에 가요.",
      hintVi: "먹다",
      options: ["-으러", "-러"],
      answer: "-으러",
      explanation: "먹다 có 받침 ㄱ → 먹으러."
    },
    {
      id: 6,
      sentence: "한국어를 배우( ? ) 센터에 다녀요.",
      hintVi: "배우다",
      options: ["-으러", "-러"],
      answer: "-러",
      explanation: "배우다 không có 받침 → 배우러."
    },
    {
      id: 7,
      sentence: "책을 읽( ? ) 도서관에 가요.",
      hintVi: "읽다",
      options: ["-으러", "-러"],
      answer: "-으러",
      explanation: "읽다 có 받침 ㄺ → 읽으러."
    },
    {
      id: 8,
      sentence: "친구와 놀( ? ) 공원에 가요.",
      hintVi: "놀다",
      options: ["-으러", "-러"],
      answer: "-러",
      explanation: "놀다 có 받침 ㄹ → giữ nguyên ㄹ + 러 → 놀러."
    },
    {
      id: 9,
      sentence: "배드민턴을 치( ? ) 체육관에 가요.",
      hintVi: "치다",
      options: ["-으러", "-러"],
      answer: "-러",
      explanation: "치다 không có 받침 → 치러."
    },
    {
      id: 10,
      sentence: "돈을 찾( ? ) 은행에 가요.",
      hintVi: "찾다",
      options: ["-으러", "-러"],
      answer: "-으러",
      explanation: "찾다 có 받침 ㅈ → 찾으러."
    },
    {
      id: 11,
      sentence: "텔레비전을 보( ? ) 휴게실에 가요.",
      hintVi: "보다",
      options: ["-으러", "-러"],
      answer: "-러",
      explanation: "보다 không có 받침 → 보러."
    },
    {
      id: 12,
      sentence: "소포를 부치( ? ) 우체국에 가요.",
      hintVi: "부치다",
      options: ["-으러", "-러"],
      answer: "-러",
      explanation: "부치다 không có 받침 → 부치러."
    },
    {
      id: 13,
      sentence: "옷을 입( ? ) 방에 갔어요.",
      hintVi: "입다",
      options: ["-으러", "-러"],
      answer: "-으러",
      explanation: "입다 có 받침 ㅂ → 입으러."
    },
    {
      id: 14,
      sentence: "한국에서 일하( ? ) 왔어요.",
      hintVi: "일하다",
      options: ["-으러", "-러"],
      answer: "-러",
      explanation: "일하다 không có 받침 → 일하러."
    }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT — câu 1–5 trang 298 giáo trình)
  reading: [
    {
      id: 1,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "<div style=\"text-align:center;font-size:1.25rem;font-weight:700\">신청 방법 : ( &nbsp;&nbsp;&nbsp;&nbsp; )</div>",
      options: [
        "① 인터넷 접수",
        "② 토픽 중급반",
        "③ 5월 1일~7월 31일",
        "④ 매주 일요일 오후 2시"
      ],
      correctIndex: 0,
      explanation: "신청 방법 (phương thức đăng ký) phải đi với ① 인터넷 접수 (đăng ký qua mạng internet). ② là nội dung khóa học, ③ là thời gian, ④ là lịch học."
    },
    {
      id: 2,
      prompt: "빈칸에 들어갈 알맞은 표현을 골라 문장을 완성하십시오.",
      passage: "주말에 프엉 씨가 외국인 노래 대회에 ( &nbsp;&nbsp;&nbsp;&nbsp; ) 회사 사람들과 함께 구경하러 가려고 합니다. 프엉 씨가 대회에서 상을 받으면 좋겠습니다.",
      vocab: [
        { kr: "노래 대회", vi: "cuộc thi hát" },
        { kr: "구경하러 가다", vi: "đi xem / cổ vũ" },
        { kr: "상을 받다", vi: "nhận giải thưởng" }
      ],
      options: [
        "① 나가기 때문에",
        "② 만나기 때문에",
        "③ 모집하기 때문에",
        "④ 방문하기 때문에"
      ],
      correctIndex: 0,
      explanation: "대회에 나가다 (tham gia cuộc thi) → ① 나가기 때문에 (vì Phương tham gia cuộc thi hát nên cả công ty định đi xem/cổ vũ)."
    },
    {
      id: 3,
      prompt: "빈칸에 들어갈 알맞은 표현을 골라 문장을 완성하십시오.",
      passage: "저는 다음 달부터 무료 직업 훈련을 받으려고 합니다. 직업 훈련은 인터넷으로만 신청할 수 있습니다. 모집 기간에 센터 홈페이지에서 ( &nbsp;&nbsp;&nbsp;&nbsp; ).",
      vocab: [
        { kr: "무료", vi: "miễn phí" },
        { kr: "직업 훈련", vi: "đào tạo nghề" },
        { kr: "모집 기간", vi: "thời gian tuyển sinh" },
        { kr: "홈페이지", vi: "trang web" }
      ],
      options: [
        "① 수업을 받을 수 있습니다",
        "② 수업료를 알 수 있습니다",
        "③ 접수 장소를 확인하면 됩니다",
        "④ 원하는 수업을 신청하면 됩니다"
      ],
      correctIndex: 3,
      explanation: "Vì chỉ có thể đăng ký trực tuyến (인터넷으로만 신청할 수 있습니다) nên trong thời gian tuyển sinh chỉ cần lên trang web trung tâm đăng ký khóa học mình muốn → ④ 원하는 수업을 신청하면 됩니다."
    },
    {
      id: 4,
      prompt: "다음 글을 읽고 내용과 같은 것을 고르십시오.",
      svgType: "festival",
      passage: "",
      vocab: [
        { kr: "문화축제", vi: "lễ hội văn hóa" },
        { kr: "일시", vi: "ngày giờ / thời gian" },
        { kr: "장소", vi: "địa điểm" },
        { kr: "행사 내용", vi: "nội dung sự kiện" },
        { kr: "축구 경기", vi: "trận đấu bóng đá" },
        { kr: "축하 공연", vi: "tiết mục chúc mừng / biểu diễn" },
        { kr: "시상식", vi: "lễ trao giải" }
      ],
      options: [
        "① 축제는 이틀 동안 열립니다.",
        "② 오전에는 축구 경기를 합니다.",
        "③ 노래 대회는 두 시에 끝납니다.",
        "④ 시상식 후 축하 공연이 있습니다."
      ],
      correctIndex: 1,
      explanation: "② đúng vì 10:00 sáng (오전) có trận đấu bóng đá (축구 경기). ① sai (chỉ diễn ra 1 ngày 27/10), ③ sai (14:00 bắt đầu thi hát), ④ sai (축하 공연 13:00 trước 시상식 16:00)."
    },
    {
      id: 5,
      prompt: "다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "외국인력상담센터는 한국 생활 및 사업장 문제로 어려움을 겪는 외국인 근로자들을 위해 18개의 언어로 서비스를 제공하고 있습니다. 또한 농촌 지역과 중소 도시에서 일하는 근로자들도 쉽게 이용할 수 있도록 매일 오전 9시부터 오후 6시까지 전화를 통한 상담 서비스도 제공하고 있습니다.",
      vocab: [
        { kr: "어려움을 겪다", vi: "gặp khó khăn" },
        { kr: "제공하다", vi: "cung cấp" },
        { kr: "농촌 지역", vi: "khu vực nông thôn" },
        { kr: "중소 도시", vi: "thành phố vừa và nhỏ" },
        { kr: "매일", vi: "mỗi ngày / hàng ngày" }
      ],
      translation: "Trung tâm Tư vấn Lao động Nước ngoài cung cấp dịch vụ bằng 18 ngôn ngữ dành cho người lao động nước ngoài gặp khó khăn về cuộc sống tại Hàn Quốc và vấn đề nơi làm việc. Ngoài ra, để người lao động làm việc ở vùng nông thôn và các thành phố vừa và nhỏ cũng có thể dễ dàng sử dụng, trung tâm còn cung cấp dịch vụ tư vấn qua điện thoại hàng ngày từ 9 giờ sáng đến 6 giờ chiều.",
      options: [
        "① 외국인력상담센터는 직장 관련 상담만 가능합니다.",
        "② 외국인력상담센터는 주말에도 서비스를 제공합니다.",
        "③ 외국인력상담센터는 한국어로만 서비스가 제공됩니다.",
        "④ 외국인력상담센터는 중소 도시 근로자를 위한 기관입니다."
      ],
      correctIndex: 1,
      explanation: "② đúng vì đoạn văn ghi 매일 (mỗi ngày, tức cả cuối tuần) từ 9:00 đến 18:00. ① sai (cả 한국 생활 lẫn 사업장 문제), ③ sai (18 ngôn ngữ), ④ sai (phục vụ tất cả lao động nước ngoài, không riêng thành phố vừa và nhỏ)."
    },
    {
      id: 6,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "가: 어떻게 오셨어요?<br/>나: 법률 교육을 ( &nbsp;&nbsp;&nbsp;&nbsp; ) 왔습니다.",
      options: [
        "① 들으러",
        "② 듣으러",
        "③ 들러",
        "④ 듣러"
      ],
      correctIndex: 0,
      explanation: "듣다 là động từ bất quy tắc ㄷ (ㄷ → ㄹ) khi gặp nguyên âm -으러 → ① 들으러."
    },
    {
      id: 7,
      prompt: "다음 중 문법에 맞는 문장을 고르십시오. (Chọn câu ĐÚNG ngữ pháp)",
      passage: "",
      options: [
        "① 밥을 먹으려고 손을 씻어요.",
        "② 밥을 먹으러 손을 씻어요.",
        "③ 여권을 만들으러 시청에 가요.",
        "④ 감기기 때문에 회사에 못 갔어요."
      ],
      correctIndex: 0,
      explanation: "① đúng vì 손을 씻다 không phải động từ di chuyển nên dùng -(으)려고. ② sai (-(으)러 chỉ đi với động từ di chuyển), ③ sai (만들다 → 만들러), ④ sai (danh từ 감기 + 때문에, không thêm 기)."
    },
    {
      id: 8,
      prompt: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "어제 갑자기 ( &nbsp;&nbsp;&nbsp;&nbsp; ) 때문에 회사에 못 갔습니다.",
      options: [
        "① 감기",
        "② 감기기",
        "③ 아픈",
        "④ 아프다"
      ],
      correctIndex: 0,
      explanation: "Trước 때문에 dùng trực tiếp danh từ → ① 감기 (감기 때문에: vì bị cảm cúm)."
    }
  ]
};
