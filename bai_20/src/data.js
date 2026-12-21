const LESSON_DATA = {
  meta: {
    lessonNumber: 20,
    titleKr: "인터넷과 스마트폰",
    titleVi: "Internet & Điện thoại thông minh",
    pdfPath: "./assets/pdf/Dap_an_Bai_20_EPS.pdf",
    mqttTopicBase: "eps-phuong-han/bai20"
  },

  // TAB 1: LUYỆN NGHE INTERNET & SMARTPHONE (12 câu)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Tài khoản",
      audio: "./assets/audio/q01.mp3",
      transcript: "회원 가입",
      translation: "đăng ký thành viên",
      answer: "회원 가입",
      options: ["회원 가입", "회원 탈퇴", "로그인", "로그아웃"],
      correctIndex: 0,
      explanation: "회원 가입 nghĩa là đăng ký thành viên, trái nghĩa với 회원 탈퇴 (hủy tài khoản)."
    },
    {
      id: 2,
      level: "Cấp 1 — Tài khoản",
      audio: "./assets/audio/q02.mp3",
      transcript: "회원 탈퇴",
      translation: "hủy tài khoản thành viên",
      answer: "회원 탈퇴",
      options: ["회원 가입", "회원 탈퇴", "검색", "저장"],
      correctIndex: 1,
      explanation: "회원 탈퇴 nghĩa là hủy tài khoản thành viên."
    },
    {
      id: 3,
      level: "Cấp 1 — Tài khoản",
      audio: "./assets/audio/q03.mp3",
      transcript: "로그인",
      translation: "đăng nhập",
      answer: "로그인",
      options: ["로그아웃", "이메일", "로그인", "와이파이"],
      correctIndex: 2,
      explanation: "로그인 là đăng nhập, trái nghĩa với 로그아웃 (đăng xuất)."
    },
    {
      id: 4,
      level: "Cấp 1 — Tài khoản",
      audio: "./assets/audio/q04.mp3",
      transcript: "로그아웃",
      translation: "đăng xuất",
      answer: "로그아웃",
      options: ["로그인", "비밀번호", "아이디", "로그아웃"],
      correctIndex: 3,
      explanation: "로그아웃 là đăng xuất khỏi tài khoản."
    },
    {
      id: 5,
      level: "Cấp 1 — Tài khoản",
      audio: "./assets/audio/q05.mp3",
      transcript: "아이디",
      translation: "tên đăng nhập (ID)",
      answer: "아이디",
      options: ["아이디", "비밀번호", "이모티콘", "블로그"],
      correctIndex: 0,
      explanation: "아이디 là tên đăng nhập (ID), khác với 비밀번호 (mật khẩu)."
    },
    {
      id: 6,
      level: "Cấp 1 — Tài khoản",
      audio: "./assets/audio/q06.mp3",
      transcript: "비밀번호",
      translation: "mật khẩu",
      answer: "비밀번호",
      options: ["아이디", "비밀번호", "와이파이", "웹사이트"],
      correctIndex: 1,
      explanation: "비밀번호 là mật khẩu (비밀 = bí mật, 번호 = số)."
    },
    {
      id: 7,
      level: "Cấp 2 — Trò chuyện & Tương tác",
      audio: "./assets/audio/q07.mp3",
      transcript: "채팅",
      translation: "nhắn tin trò chuyện",
      answer: "채팅",
      options: ["화상 채팅", "검색", "채팅", "댓글"],
      correctIndex: 2,
      explanation: "채팅 là nhắn tin trò chuyện bằng chữ, khác với 화상 채팅 (gọi video)."
    },
    {
      id: 8,
      level: "Cấp 2 — Trò chuyện & Tương tác",
      audio: "./assets/audio/q08.mp3",
      transcript: "화상 채팅",
      translation: "gọi video trò chuyện",
      answer: "화상 채팅",
      options: ["채팅", "이메일", "블로그", "화상 채팅"],
      correctIndex: 3,
      explanation: "화상 채팅 là gọi video trò chuyện (thấy hình ảnh)."
    },
    {
      id: 9,
      level: "Cấp 3 — Thao tác tải & Tin nhắn",
      audio: "./assets/audio/q09.mp3",
      transcript: "업로드하다",
      translation: "tải lên",
      answer: "업로드하다",
      options: ["업로드하다", "다운로드하다", "저장하다", "접속하다"],
      correctIndex: 0,
      explanation: "업로드하다 là tải lên (đăng lên mạng), trái nghĩa với 다운로드하다 (tải xuống)."
    },
    {
      id: 10,
      level: "Cấp 3 — Thao tác tải & Tin nhắn",
      audio: "./assets/audio/q10.mp3",
      transcript: "다운로드하다",
      translation: "tải xuống",
      answer: "다운로드하다",
      options: ["업로드하다", "다운로드하다", "취소하다", "로그인하다"],
      correctIndex: 1,
      explanation: "다운로드하다 là tải xuống về máy."
    },
    {
      id: 11,
      level: "Cấp 3 — Thao tác tải & Tin nhắn",
      audio: "./assets/audio/q11.mp3",
      transcript: "메시지를 보내다",
      translation: "gửi tin nhắn",
      answer: "메시지를 보내다",
      options: ["메시지를 확인하다", "댓글을 달다", "메시지를 보내다", "글을 쓰다"],
      correctIndex: 2,
      explanation: "메시지를 보내다 là gửi tin nhắn đi."
    },
    {
      id: 12,
      level: "Cấp 3 — Thao tác tải & Tin nhắn",
      audio: "./assets/audio/q12.mp3",
      transcript: "메시지를 확인하다",
      translation: "kiểm tra tin nhắn",
      answer: "메시지를 확인하다",
      options: ["메시지를 보내다", "글을 쓰다", "검색하다", "메시지를 확인하다"],
      correctIndex: 3,
      explanation: "메시지를 확인하다 là kiểm tra tin nhắn đã nhận."
    }
  ],

  // TAB 2: FLASHCARD INTERNET, SMARTPHONE & TỪ VỰNG EPS (48 thẻ: 1 thẻ = 1 từ)
  vocab: [
    // Internet & Tài khoản (18 thẻ) — Xanh dương
    { id: "v01", korean: "인터넷", meaning: "mạng internet", group: "blue", groupLabel: "Internet & Tài khoản", audio: "./assets/audio/v01.mp3" },
    { id: "v02", korean: "웹사이트", meaning: "trang web", group: "blue", groupLabel: "Internet & Tài khoản", audio: "./assets/audio/v02.mp3" },
    { id: "v03", korean: "홈페이지", meaning: "trang chủ", group: "blue", groupLabel: "Internet & Tài khoản", audio: "./assets/audio/v03.mp3" },
    { id: "v04", korean: "블로그", meaning: "blog", group: "blue", groupLabel: "Internet & Tài khoản", audio: "./assets/audio/v04.mp3" },
    { id: "v05", korean: "이메일", meaning: "thư điện tử (email)", group: "blue", groupLabel: "Internet & Tài khoản", audio: "./assets/audio/v05.mp3" },
    { id: "v06", korean: "검색", meaning: "tìm kiếm", group: "blue", groupLabel: "Internet & Tài khoản", audio: "./assets/audio/v06.mp3" },
    { id: "v07", korean: "채팅", meaning: "nhắn tin trò chuyện", group: "blue", groupLabel: "Internet & Tài khoản", audio: "./assets/audio/v07.mp3" },
    { id: "v08", korean: "화상 채팅", meaning: "gọi video trò chuyện", group: "blue", groupLabel: "Internet & Tài khoản", audio: "./assets/audio/v08.mp3" },
    { id: "v09", korean: "인터넷 카페", meaning: "hội nhóm / diễn đàn mạng", group: "blue", groupLabel: "Internet & Tài khoản", audio: "./assets/audio/v09.mp3" },
    { id: "v10", korean: "회원 가입", meaning: "đăng ký thành viên", group: "blue", groupLabel: "Internet & Tài khoản", audio: "./assets/audio/v10.mp3" },
    { id: "v11", korean: "회원 탈퇴", meaning: "hủy tài khoản thành viên", group: "blue", groupLabel: "Internet & Tài khoản", audio: "./assets/audio/v11.mp3" },
    { id: "v12", korean: "아이디", meaning: "tên đăng nhập (ID)", group: "blue", groupLabel: "Internet & Tài khoản", audio: "./assets/audio/v12.mp3" },
    { id: "v13", korean: "비밀번호", meaning: "mật khẩu", group: "blue", groupLabel: "Internet & Tài khoản", audio: "./assets/audio/v13.mp3" },
    { id: "v14", korean: "로그인", meaning: "đăng nhập", group: "blue", groupLabel: "Internet & Tài khoản", audio: "./assets/audio/v14.mp3" },
    { id: "v15", korean: "로그아웃", meaning: "đăng xuất", group: "blue", groupLabel: "Internet & Tài khoản", audio: "./assets/audio/v15.mp3" },
    { id: "v16", korean: "글", meaning: "bài viết", group: "blue", groupLabel: "Internet & Tài khoản", audio: "./assets/audio/v16.mp3" },
    { id: "v17", korean: "쓰다", meaning: "viết", group: "blue", groupLabel: "Internet & Tài khoản", audio: "./assets/audio/v17.mp3" },
    { id: "v18", korean: "보내다", meaning: "gửi", group: "blue", groupLabel: "Internet & Tài khoản", audio: "./assets/audio/v18.mp3" },

    // Smartphone & Tương tác (18 thẻ) — Xanh lá
    { id: "v19", korean: "스마트폰", meaning: "điện thoại thông minh", group: "green", groupLabel: "Smartphone & Tương tác", audio: "./assets/audio/v19.mp3" },
    { id: "v20", korean: "애플리케이션", meaning: "ứng dụng (app)", group: "green", groupLabel: "Smartphone & Tương tác", audio: "./assets/audio/v20.mp3" },
    { id: "v21", korean: "에스엔에스", meaning: "mạng xã hội (SNS)", group: "green", groupLabel: "Smartphone & Tương tác", audio: "./assets/audio/v21.mp3" },
    { id: "v22", korean: "모바일 메신저", meaning: "ứng dụng nhắn tin", group: "green", groupLabel: "Smartphone & Tương tác", audio: "./assets/audio/v22.mp3" },
    { id: "v23", korean: "이모티콘", meaning: "biểu tượng cảm xúc", group: "green", groupLabel: "Smartphone & Tương tác", audio: "./assets/audio/v23.mp3" },
    { id: "v24", korean: "와이파이", meaning: "mạng Wi-Fi", group: "green", groupLabel: "Smartphone & Tương tác", audio: "./assets/audio/v24.mp3" },
    { id: "v25", korean: "메시지를 보내다", meaning: "gửi tin nhắn", group: "green", groupLabel: "Smartphone & Tương tác", audio: "./assets/audio/v25.mp3" },
    { id: "v26", korean: "메시지를 확인하다", meaning: "kiểm tra tin nhắn", group: "green", groupLabel: "Smartphone & Tương tác", audio: "./assets/audio/v26.mp3" },
    { id: "v27", korean: "댓글을 달다", meaning: "viết bình luận", group: "green", groupLabel: "Smartphone & Tương tác", audio: "./assets/audio/v27.mp3" },
    { id: "v28", korean: "저장하다", meaning: "lưu lại", group: "green", groupLabel: "Smartphone & Tương tác", audio: "./assets/audio/v28.mp3" },
    { id: "v29", korean: "올리다", meaning: "đăng tải / tải lên (Hàn)", group: "green", groupLabel: "Smartphone & Tương tác", audio: "./assets/audio/v29.mp3" },
    { id: "v30", korean: "업로드하다", meaning: "tải lên (upload)", group: "green", groupLabel: "Smartphone & Tương tác", audio: "./assets/audio/v30.mp3" },
    { id: "v31", korean: "내려받다", meaning: "tải về / tải xuống (Hàn)", group: "green", groupLabel: "Smartphone & Tương tác", audio: "./assets/audio/v31.mp3" },
    { id: "v32", korean: "다운로드하다", meaning: "tải xuống (download)", group: "green", groupLabel: "Smartphone & Tương tác", audio: "./assets/audio/v32.mp3" },
    { id: "v33", korean: "맛집", meaning: "quán ăn ngon nổi tiếng", group: "green", groupLabel: "Smartphone & Tương tác", audio: "./assets/audio/v33.mp3" },
    { id: "v34", korean: "가르치다", meaning: "chỉ, dạy", group: "green", groupLabel: "Smartphone & Tương tác", audio: "./assets/audio/v34.mp3" },
    { id: "v35", korean: "보이다", meaning: "cho thấy", group: "green", groupLabel: "Smartphone & Tương tác", audio: "./assets/audio/v35.mp3" },
    { id: "v36", korean: "이야기하다", meaning: "nói chuyện", group: "green", groupLabel: "Smartphone & Tương tác", audio: "./assets/audio/v36.mp3" },

    // Từ vựng EPS bổ sung (12 thẻ) — Vàng cam
    { id: "v37", korean: "배달 앱", meaning: "ứng dụng giao đồ ăn", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v37.mp3" },
    { id: "v38", korean: "배달시키다", meaning: "đặt giao đồ ăn", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v38.mp3" },
    { id: "v39", korean: "평점", meaning: "điểm đánh giá (sao)", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v39.mp3" },
    { id: "v40", korean: "리뷰", meaning: "bài đánh giá / nhận xét", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v40.mp3" },
    { id: "v41", korean: "결제 수단", meaning: "phương thức thanh toán", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v41.mp3" },
    { id: "v42", korean: "신용 카드", meaning: "thẻ tín dụng", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v42.mp3" },
    { id: "v43", korean: "간편 결제", meaning: "thanh toán nhanh / tiện lợi", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v43.mp3" },
    { id: "v44", korean: "할인하다", meaning: "giảm giá", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v44.mp3" },
    { id: "v45", korean: "쿠폰", meaning: "phiếu giảm giá", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v45.mp3" },
    { id: "v46", korean: "조리 중이다", meaning: "đang được chế biến", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v46.mp3" },
    { id: "v47", korean: "접속하다", meaning: "truy cập", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v47.mp3" },
    { id: "v48", korean: "취소하다", meaning: "hủy bỏ", group: "orange", groupLabel: "Từ vựng EPS bổ sung", audio: "./assets/audio/v48.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-고 있다' & '-(으)ㄹ래요' (15 thẻ)
  // Mặt trước tuyệt đối KHÔNG ghi chú thích quy tắc ngữ pháp
  grammar: [
    { id: "g01", branch: "goitda", branchColor: "blue", branchLabel: "Tiến diễn -고 있다", promptVi: "Tôi đang tìm kiếm khách sạn. (검색하다)", korean: "호텔을 검색하고 있어요.", note: "Hành động đang diễn ra -> -고 있어요", audio: "./assets/audio/g01.mp3" },
    { id: "g02", branch: "goitda", branchColor: "blue", branchLabel: "Tiến diễn -고 있다", promptVi: "Tôi đang viết bài lên blog. (쓰다)", korean: "블로그에 글을 쓰고 있어요.", note: "Hành động đang diễn ra -> -고 있어요", audio: "./assets/audio/g02.mp3" },
    { id: "g03", branch: "goitda", branchColor: "blue", branchLabel: "Tiến diễn -고 있다", promptVi: "Madu đang ăn trưa ở nhà hàng. (먹다)", korean: "마두 씨가 식당에서 점심을 먹고 있어요.", note: "Hành động đang diễn ra -> -고 있어요", audio: "./assets/audio/g03.mp3" },
    { id: "g04", branch: "goitda", branchColor: "blue", branchLabel: "Tiến diễn -고 있다", promptVi: "Tôi đang tìm câu lạc bộ cầu lông trên diễn đàn. (찾다)", korean: "인터넷 카페에서 배드민턴 동호회를 찾고 있어요.", note: "Gắn -고 있어요 sau gốc động từ 찾다", audio: "./assets/audio/g04.mp3" },
    { id: "g05", branch: "goitda", branchColor: "blue", branchLabel: "Tiến diễn -고 있다", promptVi: "Tôi đang mua sắm trên trang web mua sắm. (쇼핑하다)", korean: "쇼핑 사이트에서 쇼핑하고 있어요.", note: "Gắn -고 있어요 sau gốc động từ 쇼핑하다", audio: "./assets/audio/g05.mp3" },
    { id: "g06", branch: "goitda", branchColor: "blue", branchLabel: "Tiến diễn -고 있다", promptVi: "Em trai tôi đang đi học ở trường. (다니다)", korean: "동생은 학교에 다니고 있어요.", note: "Trạng thái lặp lại kéo dài trong hiện tại -> -고 있어요", audio: "./assets/audio/g06.mp3" },
    { id: "g07", branch: "goitda", branchColor: "blue", branchLabel: "Tiến diễn -고 있다", promptVi: "Tôi đang gọi video với gia đình. (화상 채팅을 하다)", korean: "가족들하고 화상 채팅을 하고 있어요.", note: "Hành động đang diễn ra -> -고 있어요", audio: "./assets/audio/g07.mp3" },

    { id: "g08", branch: "llaeyo", branchColor: "green", branchLabel: "Ý hướng -(으)ㄹ래요", promptVi: "Tôi định đọc sách. (읽다)", korean: "저는 책을 읽을래요.", note: "읽다 có 받침 -> + 을래요", audio: "./assets/audio/g08.mp3" },
    { id: "g09", branch: "llaeyo", branchColor: "green", branchLabel: "Ý hướng -(으)ㄹ래요", promptVi: "Vì mệt nên tôi định về nhà. (가다)", korean: "피곤해서 집에 갈래요.", note: "가다 không có 받침 -> + ㄹ래요", audio: "./assets/audio/g09.mp3" },
    { id: "g10", branch: "llaeyo", branchColor: "green", branchLabel: "Ý hướng -(으)ㄹ래요", promptVi: "Tối nay cùng nấu món Hàn nhé? (만들다)", korean: "저녁에 같이 한국 음식을 만들래요?", note: "만들다 có 받침 ㄹ -> giữ nguyên ㄹ + 래요", audio: "./assets/audio/g10.mp3" },
    { id: "g11", branch: "llaeyo", branchColor: "green", branchLabel: "Ý hướng -(으)ㄹ래요", promptVi: "Sáng mai bạn định ăn gì? (먹다)", korean: "아침에 뭘 먹을래요?", note: "먹다 có 받침 ㄱ -> + 을래요", audio: "./assets/audio/g11.mp3" },
    { id: "g12", branch: "llaeyo", branchColor: "green", branchLabel: "Ý hướng -(으)ㄹ래요", promptVi: "Bạn định nghe nhạc cùng tôi không? (듣다)", korean: "같이 음악을 들을래요?", note: "듣다 bất quy tắc ㄷ đổi thành ㄹ -> 들을래요", audio: "./assets/audio/g12.mp3" },
    { id: "g13", branch: "llaeyo", branchColor: "green", branchLabel: "Ý hướng -(으)ㄹ래요", promptVi: "Bạn định viết email không? (쓰다)", korean: "이메일을 쓸래요?", note: "쓰다 không có 받침 -> + ㄹ래요", audio: "./assets/audio/g13.mp3" },
    { id: "g14", branch: "llaeyo", branchColor: "green", branchLabel: "Ý hướng -(으)ㄹ래요", promptVi: "Thứ Bảy này cùng xem phim nhé? (보다)", korean: "이번 토요일에 영화 볼래요?", note: "보다 không có 받침 -> + ㄹ래요", audio: "./assets/audio/g14.mp3" },
    { id: "g15", branch: "llaeyo", branchColor: "green", branchLabel: "Ý hướng -(으)ㄹ래요", promptVi: "Bạn có thể cho tôi biết ID của bạn được không? (가르쳐 주다)", korean: "아이디 좀 가르쳐 줄래요?", note: "주다 không có 받침 -> + ㄹ래요", audio: "./assets/audio/g15.mp3" }
  ],

  // TAB 4: BẪY CHIA ĐUÔI '-(으)ㄹ래요' (-을래요 vs -ㄹ래요) (14 câu)
  particles: [
    { id: 1, sentence: "아침에 뭘 먹( ? )?", hintVi: "먹다", options: ["-을래요", "-ㄹ래요"], answer: "-을래요", explanation: "먹다 có 받침 ㄱ -> 먹을래요" },
    { id: 2, sentence: "피곤해서 집에 가( ? ).", hintVi: "가다", options: ["-을래요", "-ㄹ래요"], answer: "-ㄹ래요", explanation: "가다 không có 받침 -> 갈래요" },
    { id: 3, sentence: "저녁에 같이 한국 음식을 만들( ? )?", hintVi: "만들다", options: ["-을래요", "-ㄹ래요"], answer: "-ㄹ래요", explanation: "만들다 có 받침 ㄹ -> 만들래요" },
    { id: 4, sentence: "저는 책을 읽( ? ).", hintVi: "읽다", options: ["-을래요", "-ㄹ래요"], answer: "-을래요", explanation: "읽다 có 받침 ㄺ -> 읽을래요" },
    { id: 5, sentence: "이메일을 쓰( ? )?", hintVi: "쓰다", options: ["-을래요", "-ㄹ래요"], answer: "-ㄹ래요", explanation: "쓰다 không có 받침 -> 쓸래요" },
    { id: 6, sentence: "같이 음악을 듣( ? )?", hintVi: "듣다", options: ["-을래요", "-ㄹ래요"], answer: "-을래요", explanation: "듣다 bất quy tắc ㄷ -> 들을래요" },
    { id: 7, sentence: "이번 토요일에 영화 보( ? )?", hintVi: "보다", options: ["-을래요", "-ㄹ래요"], answer: "-ㄹ래요", explanation: "보다 không có 받침 -> 볼래요" },
    { id: 8, sentence: "뭘 마시( ? )?", hintVi: "마시다", options: ["-을래요", "-ㄹ래요"], answer: "-ㄹ래요", explanation: "마시다 không có 받침 -> 마실래요" },
    { id: 9, sentence: "회사 근처 식당에서 밥을 먹( ? )?", hintVi: "먹다", options: ["-을래요", "-ㄹ래요"], answer: "-을래요", explanation: "먹다 có 받침 ㄱ -> 먹을래요" },
    { id: 10, sentence: "공원에서 같이 산책하( ? )?", hintVi: "산책하다", options: ["-을래요", "-ㄹ래요"], answer: "-ㄹ래요", explanation: "산책하다 không có 받침 -> 산책할래요" },
    { id: 11, sentence: "아이디 좀 가르쳐 주( ? )?", hintVi: "주다", options: ["-을래요", "-ㄹ래요"], answer: "-ㄹ래요", explanation: "주다 không có 받침 -> 줄래요" },
    { id: 12, sentence: "주말에 기숙사에서 쉬( ? ).", hintVi: "쉬다", options: ["-을래요", "-ㄹ래요"], answer: "-ㄹ래요", explanation: "쉬다 không có 받침 -> 쉴래요" },
    { id: 13, sentence: "같이 사진을 찍( ? )?", hintVi: "찍다", options: ["-을래요", "-ㄹ래요"], answer: "-을래요", explanation: "찍다 có 받침 ㄱ -> 찍을래요" },
    { id: 14, sentence: "기숙사에 살( ? ).", hintVi: "살다", options: ["-을래요", "-ㄹ래요"], answer: "-ㄹ래요", explanation: "살다 có 받침 ㄹ -> 살래요" }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      prompt: "[1] 다음 단어와 관계있는 것은 무엇입니까?",
      box: "인터넷 카페",
      options: [
        "① 집들이",
        "② 보증금",
        "③ 이모티콘",
        "④ 회원 가입"
      ],
      correctIndex: 3,
      explanation: "인터넷 카페 (hội nhóm / diễn đàn mạng) liên quan đến ④ 회원 가입 (đăng ký thành viên)."
    },
    {
      id: 2,
      prompt: "[2] 다음 중 문법적으로 맞는 문장을 고르십시오.",
      options: [
        "① 이메일을 쓰을래요?",
        "② 아침에 뭘 먹을래요?",
        "③ 어디에서 만들을래요?",
        "④ 같이 음악을 듣을래요?"
      ],
      correctIndex: 1,
      explanation: "② đúng vì 먹다 có 받침 ㄱ nên cộng -을래요 -> 먹을래요. ① sai (쓰다 -> 쓸래요), ③ sai (만들다 giữ nguyên ㄹ -> 만들래요), ④ sai (듣다 bất quy tắc ㄷ -> 들을래요)."
    },
    {
      id: 3,
      prompt: "[3] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "저는 글 쓰는 것을 좋아합니다. 요즘은 (          )에 한국 생활이나 문화를 소개하는 글을 쓰고 있습니다.",
      options: [
        "① 메뉴판",
        "② 요리법",
        "③ 블로그",
        "④ 동호회"
      ],
      correctIndex: 2,
      explanation: "Viết bài giới thiệu cuộc sống hoặc văn hóa Hàn Quốc trên ③ 블로그 (blog)."
    },
    {
      id: 4,
      prompt: "[4] 다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "아궁: 이번 제주도 여행도 너무 좋았어요. 지난번에는 비가 왔는데 이번에는 날씨도 좋았고 음식도 맛있었어요. 다음 휴가도 같이 가요.\n마두: 저도요. 제 SNS에 여행 사진을 올렸으니까 보러 오세요.",
      options: [
        "① 이번 휴가 때 제주도에 비가 왔습니다.",
        "② 마두 씨 SNS에 여행 사진이 있습니다.",
        "③ 아궁 씨는 제주도에 처음 가 봤습니다.",
        "④ 휴가 때 먹은 음식은 맛이 없었습니다."
      ],
      correctIndex: 1,
      explanation: "Madu nói '제 SNS에 여행 사진을 올렸으니까 보러 오세요.' -> ② đúng (Trên SNS của Madu có ảnh chuyến du lịch). ① sai (lần trước mưa, lần này thời tiết đẹp); ③ sai (지난번 = lần trước, nên không phải lần đầu); ④ sai (đồ ăn ngon)."
    ,
      vocab: [
        { kr: "제주도", vi: "đảo Jeju" },
        { kr: "지난번", vi: "lần trước" },
        { kr: "날씨", vi: "thời tiết" },
        { kr: "휴가", vi: "kỳ nghỉ" },
        { kr: "올리다", vi: "đăng tải lên" },
        { kr: "보러 오다", vi: "đến xem" }
      ],
      translation: "Agung: Chuyến du lịch đảo Jeju lần này cũng thích lắm. Lần trước trời mưa nhưng lần này thời tiết đẹp và đồ ăn cũng ngon. Kỳ nghỉ sau chúng ta lại đi cùng nhau nhé.\nMadu: Mình cũng vậy. Mình đã đăng ảnh chuyến đi lên SNS rồi, bạn vào xem nhé."
    },
    {
      id: 5,
      prompt: "[5] 다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "한국에서는 전화나 앱을 통해 음식을 배달시키는 사람들이 많습니다. 특히 '배달 앱'을 이용하면 식당의 메뉴와 사용자들의 평점을 볼 수 있고 음식이 언제 배달되는지 확인할 수도 있습니다. 그리고 현금 외에도 카드, 휴대폰 등의 다양한 결제 수단이 있어 편리할 뿐만 아니라 할인을 해 주거나 쿠폰을 주기 때문에 인기가 많습니다.",
      options: [
        "① 배달 앱은 현금 결제가 안 됩니다.",
        "② 앱으로 주문하면 할인을 받지 못합니다.",
        "③ 음식을 주문할 때 전화가 앱보다 편합니다.",
        "④ 앱을 사용하면 배달 시간을 알 수 있습니다."
      ],
      correctIndex: 3,
      explanation: "Đoạn văn nêu rõ '음식이 언제 배달되는지 확인할 수도 있습니다.' -> ④ đúng (Có thể kiểm tra khi nào đồ ăn được giao). ① sai (ngoài tiền mặt còn có thẻ, điện thoại — vẫn thanh toán tiền mặt được); ② sai (có giảm giá và tặng coupon); ③ sai (đoạn văn nhấn mạnh dùng app rất tiện lợi)."
    ,
      vocab: [
        { kr: "배달시키다", vi: "đặt giao đồ ăn" },
        { kr: "이용하다", vi: "sử dụng" },
        { kr: "사용자", vi: "người dùng" },
        { kr: "평점", vi: "điểm đánh giá (sao)" },
        { kr: "확인하다", vi: "kiểm tra, xác nhận" },
        { kr: "현금", vi: "tiền mặt" },
        { kr: "결제 수단", vi: "phương thức thanh toán" },
        { kr: "편리하다", vi: "tiện lợi" },
        { kr: "할인", vi: "giảm giá" },
        { kr: "쿠폰", vi: "phiếu giảm giá" }
      ],
      translation: "Ở Hàn Quốc có nhiều người đặt giao đồ ăn qua điện thoại hoặc ứng dụng. Đặc biệt, nếu sử dụng 'ứng dụng giao đồ ăn' thì có thể xem thực đơn của nhà hàng, điểm đánh giá của người dùng và cũng có thể kiểm tra khi nào đồ ăn được giao. Hơn nữa, ngoài tiền mặt còn có nhiều phương thức thanh toán đa dạng như thẻ, điện thoại nên không chỉ tiện lợi mà còn giảm giá hoặc tặng phiếu giảm giá nên rất được ưa chuộng."
    },
    {
      id: 6,
      prompt: "[6] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "가: 지금 뭐 하고 있어요?\n나: 친구한테 문자 메시지를 (          ).",
      options: [
        "① 보내고 있어요",
        "② 보냈고 있어요",
        "③ 보낼래요",
        "④ 보냈어요"
      ],
      correctIndex: 0,
      explanation: "Hỏi '지금 뭐 하고 있어요?' (Bây giờ đang làm gì?) nên trả lời bằng thì hiện tại tiếp diễn ① 보내고 있어요 (đang gửi)."
    },
    {
      id: 7,
      prompt: "[7] 다음 중 문법적으로 맞는 문장을 고르십시오.",
      options: [
        "① 이번 주말에 같이 영화를 볼래요?",
        "② 어제 친구하고 같이 영화를 볼래요.",
        "③ 지금 집에서 음악을 들었고 있어요.",
        "④ 내일 공원에서 같이 놀을래요?"
      ],
      correctIndex: 0,
      explanation: "① đúng vì 보다 không có 받침 nên cộng -ㄹ래요 -> 볼래요. ② sai (không dùng -(으)ㄹ래요 cho quá khứ 어제); ③ sai (không chia quá khứ trước -고 있다 -> 듣고 있어요); ④ sai (놀다 có 받침 ㄹ -> 놀래요)."
    },
    {
      id: 8,
      prompt: "[8] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "음식을 주문할 때 다른 사용자들이 남긴 (          )과 리뷰를 보고 메뉴를 고릅니다.",
      options: [
        "① 평점",
        "② 비밀번호",
        "③ 회원 탈퇴",
        "④ 와이파이"
      ],
      correctIndex: 0,
      explanation: "Khi đặt đồ ăn, người dùng xem ① 평점 (điểm đánh giá) và 리뷰 (bài nhận xét) để chọn món."
    }
  ]
};
