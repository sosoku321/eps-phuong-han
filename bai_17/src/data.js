const LESSON_DATA = {
  meta: {
    lessonNumber: 17,
    titleKr: "휴가",
    titleVi: "Kỳ nghỉ",
    pdfPath: "./assets/pdf/Dap_an_Bai_17_EPS.pdf",
    mqttTopicBase: "eps-phuong-han/bai17"
  },

  // TAB 1: LUYỆN NGHE DU LỊCH & ĐỊA ĐIỂM (12 câu)
  listening: [
    {
      id: 1,
      level: "Cấp 1 — Du lịch",
      audio: "./assets/audio/q01.mp3",
      transcript: "짐을 싸다",
      translation: "đóng gói hành lý",
      answer: "짐을 싸다",
      options: ["짐을 싸다", "짐을 풀다", "표를 사다", "숙소를 예약하다"],
      correctIndex: 0,
      explanation: "짐을 싸다 nghĩa là đóng gói hành lý, trái nghĩa với 짐을 풀다 (mở/dỡ hành lý)."
    },
    {
      id: 2,
      level: "Cấp 1 — Du lịch",
      audio: "./assets/audio/q02.mp3",
      transcript: "짐을 풀다",
      translation: "mở / dỡ hành lý",
      answer: "짐을 풀다",
      options: ["짐을 싸다", "짐을 풀다", "짐을 들다", "여행을 계획하다"],
      correctIndex: 1,
      explanation: "짐을 풀다 nghĩa là mở / dỡ hành lý sau khi đến nơi."
    },
    {
      id: 3,
      level: "Cấp 1 — Du lịch",
      audio: "./assets/audio/q03.mp3",
      transcript: "출발하다",
      translation: "xuất phát, khởi hành",
      answer: "출발하다",
      options: ["도착하다", "예약하다", "출발하다", "계획하다"],
      correctIndex: 2,
      explanation: "출발하다 nghĩa là xuất phát, khởi hành, trái nghĩa với 도착하다 (đến nơi)."
    },
    {
      id: 4,
      level: "Cấp 1 — Du lịch",
      audio: "./assets/audio/q04.mp3",
      transcript: "도착하다",
      translation: "đến nơi",
      answer: "도착하다",
      options: ["출발하다", "숙박하다", "이동하다", "도착하다"],
      correctIndex: 3,
      explanation: "도착하다 nghĩa là đến nơi."
    },
    {
      id: 5,
      level: "Cấp 2 — Hoạt động",
      audio: "./assets/audio/q05.mp3",
      transcript: "구경하다",
      translation: "ngắm cảnh, dạo xem",
      answer: "구경하다",
      options: ["구경하다", "관람하다", "예약하다", "계획하다"],
      correctIndex: 0,
      explanation: "구경하다 nghĩa là ngắm cảnh, dạo xem ngoài trời; khác với 관람하다 (tham quan bảo tàng, triển lãm)."
    },
    {
      id: 6,
      level: "Cấp 2 — Hoạt động",
      audio: "./assets/audio/q06.mp3",
      transcript: "관람하다",
      translation: "tham quan, thưởng lãm",
      answer: "관람하다",
      options: ["구경하다", "관람하다", "수영하다", "출발하다"],
      correctIndex: 1,
      explanation: "관람하다 nghĩa là tham quan, thưởng lãm (như bảo tàng 박물관)."
    },
    {
      id: 7,
      level: "Cấp 2 — Nơi lưu trú",
      audio: "./assets/audio/q07.mp3",
      transcript: "콘도",
      translation: "khu nghỉ dưỡng (condo)",
      answer: "콘도",
      options: ["펜션", "민박", "콘도", "호텔"],
      correctIndex: 2,
      explanation: "콘도 là khu nghỉ dưỡng (condo)."
    },
    {
      id: 8,
      level: "Cấp 2 — Nơi lưu trú",
      audio: "./assets/audio/q08.mp3",
      transcript: "펜션",
      translation: "nhà gỗ / biệt thự nghỉ dưỡng",
      answer: "펜션",
      options: ["콘도", "민박", "유스 호스텔", "펜션"],
      correctIndex: 3,
      explanation: "펜션 là nhà gỗ / biệt thự nghỉ dưỡng."
    },
    {
      id: 9,
      level: "Cấp 2 — Nơi lưu trú",
      audio: "./assets/audio/q09.mp3",
      transcript: "민박",
      translation: "nhà nghỉ bình dân / homestay",
      answer: "민박",
      options: ["민박", "호텔", "콘도", "펜션"],
      correctIndex: 0,
      explanation: "민박 là nhà nghỉ bình dân / homestay của người dân."
    },
    {
      id: 10,
      level: "Cấp 3 — Địa điểm",
      audio: "./assets/audio/q10.mp3",
      transcript: "유적지",
      translation: "khu di tích lịch sử",
      answer: "유적지",
      options: ["민속촌", "유적지", "놀이공원", "해수욕장"],
      correctIndex: 1,
      explanation: "유적지 là khu di tích lịch sử."
    },
    {
      id: 11,
      level: "Cấp 3 — Địa điểm",
      audio: "./assets/audio/q11.mp3",
      transcript: "민속촌",
      translation: "làng dân tộc truyền thống",
      answer: "민속촌",
      options: ["유적지", "온천", "민속촌", "박물관"],
      correctIndex: 2,
      explanation: "민속촌 là làng dân tộc truyền thống."
    },
    {
      id: 12,
      level: "Cấp 3 — Địa điểm",
      audio: "./assets/audio/q12.mp3",
      transcript: "온천",
      translation: "suối nước nóng",
      answer: "온천",
      options: ["해수욕장", "호수", "강", "온천"],
      correctIndex: 3,
      explanation: "온천 là suối nước nóng, khác với 해수욕장 (bãi tắm biển)."
    }
  ],

  // TAB 2: FLASHCARD DU LỊCH, ĐIỂM ĐẾN & TỪ VỰNG EPS (45 thẻ đơn lẻ)
  // 17 Du lịch & Lưu trú (blue) + 16 Điểm đến & Hoạt động (green) + 12 Từ vựng EPS bổ sung (orange)
  vocab: [
    // Nhóm 1: Du lịch & Lưu trú (blue — 17 thẻ)
    { id: 1, group: "blue", groupLabel: "Du lịch & Lưu trú", meaning: "lên kế hoạch du lịch", korean: "여행을 계획하다", audio: "./assets/audio/v01.mp3" },
    { id: 2, group: "blue", groupLabel: "Du lịch & Lưu trú", meaning: "mua vé", korean: "표를 사다", audio: "./assets/audio/v02.mp3" },
    { id: 3, group: "blue", groupLabel: "Du lịch & Lưu trú", meaning: "đặt chỗ ở trước", korean: "숙소를 예약하다", audio: "./assets/audio/v03.mp3" },
    { id: 4, group: "blue", groupLabel: "Du lịch & Lưu trú", meaning: "đóng gói hành lý", korean: "짐을 싸다", audio: "./assets/audio/v04.mp3" },
    { id: 5, group: "blue", groupLabel: "Du lịch & Lưu trú", meaning: "xuất phát, khởi hành", korean: "출발하다", audio: "./assets/audio/v05.mp3" },
    { id: 6, group: "blue", groupLabel: "Du lịch & Lưu trú", meaning: "đến nơi", korean: "도착하다", audio: "./assets/audio/v06.mp3" },
    { id: 7, group: "blue", groupLabel: "Du lịch & Lưu trú", meaning: "mở / dỡ hành lý", korean: "짐을 풀다", audio: "./assets/audio/v07.mp3" },
    { id: 8, group: "blue", groupLabel: "Du lịch & Lưu trú", meaning: "nơi lưu trú, chỗ ở", korean: "숙소", audio: "./assets/audio/v08.mp3" },
    { id: 9, group: "blue", groupLabel: "Du lịch & Lưu trú", meaning: "khách sạn", korean: "호텔", audio: "./assets/audio/v09.mp3" },
    { id: 10, group: "blue", groupLabel: "Du lịch & Lưu trú", meaning: "khu nghỉ dưỡng (condo)", korean: "콘도", audio: "./assets/audio/v10.mp3" },
    { id: 11, group: "blue", groupLabel: "Du lịch & Lưu trú", meaning: "nhà gỗ / biệt thự nghỉ dưỡng", korean: "펜션", audio: "./assets/audio/v11.mp3" },
    { id: 12, group: "blue", groupLabel: "Du lịch & Lưu trú", meaning: "nhà nghỉ bình dân / homestay", korean: "민박", audio: "./assets/audio/v12.mp3" },
    { id: 13, group: "blue", groupLabel: "Du lịch & Lưu trú", meaning: "nhà nghỉ thanh niên", korean: "유스 호스텔", audio: "./assets/audio/v13.mp3" },
    { id: 14, group: "blue", groupLabel: "Du lịch & Lưu trú", meaning: "lưu trú, ở lại qua đêm", korean: "묵다", audio: "./assets/audio/v14.mp3" },
    { id: 15, group: "blue", groupLabel: "Du lịch & Lưu trú", meaning: "kỳ nghỉ", korean: "휴가", audio: "./assets/audio/v15.mp3" },

    // Nhóm 2: Điểm đến & Hoạt động (green — 16 thẻ)
    { id: 16, group: "green", groupLabel: "Điểm đến & Hoạt động", meaning: "núi", korean: "산", audio: "./assets/audio/v16.mp3" },
    { id: 17, group: "green", groupLabel: "Điểm đến & Hoạt động", meaning: "hồ", korean: "호수", audio: "./assets/audio/v17.mp3" },
    { id: 18, group: "green", groupLabel: "Điểm đến & Hoạt động", meaning: "sông", korean: "강", audio: "./assets/audio/v18.mp3" },
    { id: 19, group: "green", groupLabel: "Điểm đến & Hoạt động", meaning: "biển", korean: "바다", audio: "./assets/audio/v19.mp3" },
    { id: 20, group: "green", groupLabel: "Điểm đến & Hoạt động", meaning: "hòn đảo", korean: "섬", audio: "./assets/audio/v20.mp3" },
    { id: 21, group: "green", groupLabel: "Điểm đến & Hoạt động", meaning: "suối nước nóng", korean: "온천", audio: "./assets/audio/v21.mp3" },
    { id: 22, group: "green", groupLabel: "Điểm đến & Hoạt động", meaning: "khu di tích", korean: "유적지", audio: "./assets/audio/v22.mp3" },
    { id: 23, group: "green", groupLabel: "Điểm đến & Hoạt động", meaning: "làng dân tộc truyền thống", korean: "민속촌", audio: "./assets/audio/v23.mp3" },
    { id: 24, group: "green", groupLabel: "Điểm đến & Hoạt động", meaning: "công viên giải trí", korean: "놀이공원", audio: "./assets/audio/v24.mp3" },
    { id: 25, group: "green", groupLabel: "Điểm đến & Hoạt động", meaning: "bãi tắm biển", korean: "해수욕장", audio: "./assets/audio/v25.mp3" },
    { id: 26, group: "green", groupLabel: "Điểm đến & Hoạt động", meaning: "đẹp, xinh đẹp", korean: "아름답다", audio: "./assets/audio/v26.mp3" },
    { id: 27, group: "green", groupLabel: "Điểm đến & Hoạt động", meaning: "nổi tiếng", korean: "유명하다", audio: "./assets/audio/v27.mp3" },
    { id: 28, group: "green", groupLabel: "Điểm đến & Hoạt động", meaning: "phong cảnh đẹp", korean: "경치가 좋다", audio: "./assets/audio/v28.mp3" },
    { id: 29, group: "green", groupLabel: "Điểm đến & Hoạt động", meaning: "ngắm cảnh, dạo xem", korean: "구경하다", audio: "./assets/audio/v29.mp3" },
    { id: 30, group: "green", groupLabel: "Điểm đến & Hoạt động", meaning: "tham quan, thưởng lãm", korean: "관람하다", audio: "./assets/audio/v30.mp3" },
    { id: 31, group: "green", groupLabel: "Điểm đến & Hoạt động", meaning: "leo núi", korean: "등산", audio: "./assets/audio/v31.mp3" },

    // Tiếp nối Mục 1 trong file Word (đã chuyển sang nhóm Xanh dương để khớp tài liệu học viên)
    { id: 32, group: "blue", groupLabel: "Du lịch & Lưu trú", meaning: "lần này", korean: "이번", audio: "./assets/audio/v32.mp3" },
    { id: 33, group: "blue", groupLabel: "Du lịch & Lưu trú", meaning: "vậy à? / thế sao?", korean: "그래요?", audio: "./assets/audio/v33.mp3" },

    // Nhóm 3: Từ vựng EPS bổ sung (orange — 12 thẻ)
    { id: 34, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "di sản văn hóa", korean: "문화유산", audio: "./assets/audio/v34.mp3" },
    { id: 35, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "cung điện", korean: "궁궐", audio: "./assets/audio/v35.mp3" },
    { id: 36, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "được bảo tồn nguyên vẹn", korean: "보존되어 있다", audio: "./assets/audio/v36.mp3" },
    { id: 37, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "khách du lịch", korean: "관광객", audio: "./assets/audio/v37.mp3" },
    { id: 38, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "tượng Phật", korean: "불상", audio: "./assets/audio/v38.mp3" },
    { id: 39, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "nhà ở truyền thống", korean: "전통 가옥", audio: "./assets/audio/v39.mp3" },
    { id: 40, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "viện bảo tàng", korean: "박물관", audio: "./assets/audio/v40.mp3" },
    { id: 41, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "bơi lội", korean: "수영하다", audio: "./assets/audio/v41.mp3" },
    { id: 42, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "kỳ nghỉ hè", korean: "여름휴가", audio: "./assets/audio/v42.mp3" },
    { id: 43, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "công ty du lịch", korean: "여행사", audio: "./assets/audio/v43.mp3" },
    { id: 44, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "văn hóa Phật giáo", korean: "불교문화", audio: "./assets/audio/v44.mp3" },
    { id: 45, group: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "văn hóa Nho giáo", korean: "유교 문화", audio: "./assets/audio/v45.mp3" }
  ],

  // TAB 3: FLASHCARD PHẢN XẠ '-(으)ㄹ 때' & '-(으)려고 하다' (15 thẻ)
  // Mặt trước KHÔNG ghi chú thích quy tắc ngữ pháp.
  grammar: [
    { id: 1, branch: "ttae", branchColor: "blue", branchLabel: "Thời điểm -(으)ㄹ 때", promptVi: "Khi có thời gian tôi đi du lịch. (있다)", korean: "시간이 있을 때 여행을 가요.", note: "있다 có 받침 → + 을 때", audio: "./assets/audio/g01.mp3" },
    { id: 2, branch: "ttae", branchColor: "blue", branchLabel: "Thời điểm -(으)ㄹ 때", promptVi: "Khi đi đảo Jeju tôi đi máy bay. (가다)", korean: "제주도에 갈 때 비행기를 타요.", note: "가다 không có 받침 → + ㄹ 때", audio: "./assets/audio/g02.mp3" },
    { id: 3, branch: "ttae", branchColor: "blue", branchLabel: "Thời điểm -(으)ㄹ 때", promptVi: "Khi nấu ăn tâm trạng tôi rất vui. (만들다)", korean: "음식을 만들 때 기분이 좋아요.", note: "만들다 có 받침 ㄹ → giữ ㄹ + 때", audio: "./assets/audio/g03.mp3" },
    { id: 4, branch: "ttae", branchColor: "blue", branchLabel: "Thời điểm -(으)ㄹ 때", promptVi: "Khi mệt tôi uống cà phê. (피곤하다)", korean: "피곤할 때 커피를 마셔요.", note: "피곤하다 không có 받침 → + ㄹ 때", audio: "./assets/audio/g04.mp3" },
    { id: 5, branch: "ttae", branchColor: "blue", branchLabel: "Thời điểm -(으)ㄹ 때", promptVi: "Khi rảnh rỗi tôi nghỉ ngơi ở phòng nghỉ. (한가하다)", korean: "한가할 때 휴게실에서 쉬어요.", note: "한가하다 không có 받침 → + ㄹ 때", audio: "./assets/audio/g05.mp3" },
    { id: 6, branch: "ttae", branchColor: "blue", branchLabel: "Thời điểm -(으)ㄹ 때", promptVi: "Khi thời tiết quang đãng tôi tập thể dục ở công viên. (맑다)", korean: "날씨가 맑을 때 공원에서 운동해요.", note: "맑다 có 받침 → + 을 때", audio: "./assets/audio/g06.mp3" },
    { id: 7, branch: "ttae", branchColor: "blue", branchLabel: "Thời điểm -(으)ㄹ 때", promptVi: "Khi ăn cơm tôi không xem điện thoại. (먹다)", korean: "밥을 먹을 때 휴대폰을 안 봐요.", note: "먹다 có 받침 ㄱ → + 을 때", audio: "./assets/audio/g07.mp3" },
    { id: 8, branch: "ttae", branchColor: "blue", branchLabel: "Thời điểm -(으)ㄹ 때", promptVi: "Kỳ nghỉ tôi sẽ đi Busan. (휴가)", korean: "휴가 때 부산에 갈 거예요.", note: "Danh từ thời gian 휴가 + 때; không dùng với 주말, 요일, 오전, 오후", audio: "./assets/audio/g08.mp3" },
    { id: 9, branch: "ryeogo", branchColor: "green", branchLabel: "Dự định -(으)려고 하다", promptVi: "Kỳ nghỉ tôi định đọc nhiều sách. (읽다)", korean: "저는 휴가 때 책을 많이 읽으려고 해요.", note: "읽다 có 받침 → + 으려고 해요", audio: "./assets/audio/g09.mp3" },
    { id: 10, branch: "ryeogo", branchColor: "green", branchLabel: "Dự định -(으)려고 하다", promptVi: "Năm sau tôi định chuyển nhà. (이사하다)", korean: "저는 내년에 이사하려고 해요.", note: "이사하다 không có 받침 → + 려고 해요", audio: "./assets/audio/g10.mp3" },
    { id: 11, branch: "ryeogo", branchColor: "green", branchLabel: "Dự định -(으)려고 하다", promptVi: "Buổi tối tôi định làm món Bulgogi. (만들다)", korean: "저녁에 불고기를 만들려고 해요.", note: "만들다 có 받침 ㄹ → giữ nguyên ㄹ + 려고 해요", audio: "./assets/audio/g11.mp3" },
    { id: 12, branch: "ryeogo", branchColor: "green", branchLabel: "Dự định -(으)려고 하다", promptVi: "Cuối tuần tôi định gặp bạn. (만나다)", korean: "주말에 친구를 만나려고 해요.", note: "만나다 không có 받침 → + 려고 해요", audio: "./assets/audio/g12.mp3" },
    { id: 13, branch: "ryeogo", branchColor: "green", branchLabel: "Dự định -(으)려고 하다", promptVi: "Tôi định đi đảo Jeju. (가다)", korean: "제주도에 가려고 해요.", note: "가다 không có 받침 → + 려고 해요", audio: "./assets/audio/g13.mp3" },
    { id: 14, branch: "ryeogo", branchColor: "green", branchLabel: "Dự định -(으)려고 하다", promptVi: "Tôi định ở lại khách sạn Hanok. (묵다)", korean: "한옥 호텔에서 묵으려고 해요.", note: "묵다 có 받침 ㄱ → + 으려고 해요", audio: "./assets/audio/g14.mp3" },
    { id: 15, branch: "ryeogo", branchColor: "green", branchLabel: "Dự định -(으)려고 하다", promptVi: "Tôi định tham quan khu di tích ở Gyeongju. (구경하다)", korean: "경주에서 유적지를 구경하려고 해요.", note: "구경하다 không có 받침 → + 려고 해요", audio: "./assets/audio/g15.mp3" }
  ],

  // TAB 4: BẪY CHIA ĐUÔI THỜI ĐIỂM '-(으)ㄹ 때' (-을 때 vs -ㄹ 때) (14 câu)
  particles: [
    { id: 1, sentence: "시간이 있( ? ) 여행을 가요. [있다]", hintVi: "Khi có thời gian", options: ["-을 때", "-ㄹ 때"], answer: "-을 때", explanation: "있다 có 받침 ㅆ → 있을 때." },
    { id: 2, sentence: "제주도에 가( ? ) 비행기를 타요. [가다]", hintVi: "Khi đi đảo Jeju", options: ["-을 때", "-ㄹ 때"], answer: "-ㄹ 때", explanation: "가다 không có 받침 → 갈 때." },
    { id: 3, sentence: "음식을 만들( ? ) 기분이 좋아요. [만들다]", hintVi: "Khi nấu ăn", options: ["-을 때", "-ㄹ 때"], answer: "-ㄹ 때", explanation: "만들다 có 받침 ㄹ → giữ nguyên ㄹ + 때 = 만들 때." },
    { id: 4, sentence: "밥을 먹( ? ) 이야기하지 마세요. [먹다]", hintVi: "Khi ăn cơm", options: ["-을 때", "-ㄹ 때"], answer: "-을 때", explanation: "먹다 có 받침 ㄱ → 먹을 때." },
    { id: 5, sentence: "피곤하( ? ) 커피를 마셔요. [피곤하다]", hintVi: "Khi mệt", options: ["-을 때", "-ㄹ 때"], answer: "-ㄹ 때", explanation: "피곤하다 không có 받침 → 피곤할 때." },
    { id: 6, sentence: "날씨가 맑( ? ) 공원에서 운동해요. [맑다]", hintVi: "Khi trời quang đãng", options: ["-을 때", "-ㄹ 때"], answer: "-을 때", explanation: "맑다 có 받침 ㄺ → 맑을 때." },
    { id: 7, sentence: "책을 읽( ? ) 안경을 써요. [읽다]", hintVi: "Khi đọc sách", options: ["-을 때", "-ㄹ 때"], answer: "-을 때", explanation: "읽다 có 받침 ㄺ → 읽을 때." },
    { id: 8, sentence: "한가하( ? ) 낮잠을 자요. [한가하다]", hintVi: "Khi rảnh rỗi", options: ["-을 때", "-ㄹ 때"], answer: "-ㄹ 때", explanation: "한가하다 không có 받침 → 한가할 때." },
    { id: 9, sentence: "부산에 오( ? ) KTX를 탔어요. [오다]", hintVi: "Khi đến Busan", options: ["-을 때", "-ㄹ 때"], answer: "-ㄹ 때", explanation: "오다 không có 받침 → 올 때." },
    { id: 10, sentence: "음악을 듣( ? ) 기분이 좋아요. [듣다]", hintVi: "Khi nghe nhạc", options: ["-을 때", "-ㄹ 때"], answer: "-을 때", explanation: "듣다 chia bất quy tắc ㄷ (đã học ở Bài 13): đổi ㄷ thành ㄹ rồi cộng -을 때 → 들을 때." },
    { id: 11, sentence: "기숙사에서 살( ? ) 편했어요. [살다]", hintVi: "Khi sống ở ký túc xá", options: ["-을 때", "-ㄹ 때"], answer: "-ㄹ 때", explanation: "살다 có 받침 ㄹ → giữ nguyên ㄹ + 때 = 살 때." },
    { id: 12, sentence: "숙소를 찾( ? ) 인터넷을 봐요. [찾다]", hintVi: "Khi tìm chỗ ở", options: ["-을 때", "-ㄹ 때"], answer: "-을 때", explanation: "찾다 có 받침 ㅈ → 찾을 때." },
    { id: 13, sentence: "기분이 좋( ? ) 노래를 불러요. [좋다]", hintVi: "Khi tâm trạng vui", options: ["-을 때", "-ㄹ 때"], answer: "-을 때", explanation: "좋다 có 받침 ㅎ → 좋을 때." },
    { id: 14, sentence: "친구하고 놀( ? ) 재미있어요. [놀다]", hintVi: "Khi chơi với bạn", options: ["-을 때", "-ㄹ 때"], answer: "-ㄹ 때", explanation: "놀다 có 받침 ㄹ → giữ nguyên ㄹ + 때 = 놀 때." }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      prompt: "[1] 다음 그림을 보고 맞는 문장을 고르십시오.",
      svgType: "vacation_packing",
      options: [
        "① 짐을 풀고 있습니다.",
        "② 짐을 싸고 있습니다.",
        "③ 표를 사고 있습니다.",
        "④ 숙소를 예약하고 있습니다."
      ],
      correctIndex: 1,
      explanation: "Hình vẽ người đang xếp quần áo vào vali kéo → ② 짐을 싸고 있습니다. đúng. ① 짐을 풀고 있습니다. (đang mở/dỡ hành lý), ③ 표를 사고 있습니다. (đang mua vé), ④ 숙소를 예약하고 있습니다. (đang đặt chỗ ở)."
    },
    {
      id: 2,
      prompt: "[2] 다음 단어와 관계있는 것은 무엇입니까?",
      box: "펜션",
      options: [
        "① 교통",
        "② 숙소",
        "③ 초대",
        "④ 취미"
      ],
      correctIndex: 1,
      explanation: "펜션 (nhà gỗ / biệt thự nghỉ dưỡng) là một loại hình nơi lưu trú → ② 숙소 đúng. ① 교통 (giao thông), ③ 초대 (lời mời), ④ 취미 (sở thích)."
    },
    {
      id: 3,
      prompt: "[3] 다음 중 문법적으로 맞는 문장을 고르십시오.",
      options: [
        "① 바다가 무척 아름답을 거예요.",
        "② 쓰레기는 봉투에 넣어야 해요.",
        "③ 저녁에 불고기를 만들으려고 해요.",
        "④ 청소하기 전에 창문을 열으야 돼요."
      ],
      correctIndex: 1,
      explanation: "② 쓰레기는 봉투에 넣어야 해요. đúng ngữ pháp (넣다 + 어야 해요). ① sai (아름답다 bất quy tắc ㅂ → 아름다울 거예요); ③ sai (만들다 có 받침 ㄹ → 만들려고 해요); ④ sai (열다 + 어야 돼요 → 열어야 돼요)."
    },
    {
      id: 4,
      prompt: "[4] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "휴가 때 친구하고 부산에 여행을 갈 겁니다. 싸고 좋은 호텔이 있어서 오늘 (          ).",
      options: [
        "① 양보했습니다",
        "② 정리했습니다",
        "③ 처방했습니다",
        "④ 예약했습니다"
      ],
      correctIndex: 3,
      explanation: "Thấy có khách sạn rẻ và tốt nên hôm nay đã đặt trước → ④ 예약했습니다. ① 양보했습니다 (đã nhường), ② 정리했습니다 (đã dọn dẹp/sắp xếp), ③ 처방했습니다 (đã kê đơn thuốc)."
    },
    {
      id: 5,
      prompt: "[5] 다음 글을 읽고 내용과 같은 것을 고르십시오.",
      passage: "서울에는 경복궁과 창덕궁 등 조선 시대의 궁궐이 잘 보존되어 있습니다. 이러한 역사적인 건축물은 현대적인 빌딩과 어우러져 서울의 모습을 더욱 아름답게 합니다. 안동은 조선 시대의 유교 문화가 고스란히 남아있는 도시입니다. 하회마을에는 전통 가옥이 그대로 보존되어 있습니다. 경주는 옛날 신라의 수도였던 도시로 다양한 문화유산이 보존되어 있습니다. 불국사와 석굴암은 신라의 불교문화를 상징하는 대표적인 문화유산입니다.",
      options: [
        "① 경복궁과 창덕궁은 불교문화를 상징하는 문화유산입니다.",
        "② 하회마을에 가면 신라 시대의 전통 가옥을 볼 수 있습니다.",
        "③ 경주는 조선 시대의 유교 문화가 잘 보존되어 있는 도시입니다.",
        "④ 서울은 조선 시대의 궁궐과 현대적 빌딩이 잘 어우러진 도시입니다."
      ],
      correctIndex: 3,
      explanation: "Đoạn văn nêu rõ Seoul có cung điện thời Joseon (경복궁, 창덕궁) hòa quyện cùng các tòa nhà hiện đại → ④ đúng. ① sai (불국사/석굴암 mới là văn hóa Phật giáo); ② sai (하회마을 ở 안동 là văn hóa Nho giáo thời Joseon); ③ sai (경주 là kinh đô cũ của 신라)."
      ,
      vocab: [
        { kr: "궁궐", vi: "cung điện" },
        { kr: "보존되어 있다", vi: "được bảo tồn nguyên vẹn" },
        { kr: "어우러지다", vi: "hòa quyện, kết hợp hài hòa" },
        { kr: "유교 문화", vi: "văn hóa Nho giáo" },
        { kr: "전통 가옥", vi: "nhà ở truyền thống" },
        { kr: "수도", vi: "kinh đô / thủ đô" },
        { kr: "문화유산", vi: "di sản văn hóa" },
        { kr: "불교문화", vi: "văn hóa Phật giáo" }
      ],
      translation: "Ở Seoul, các cung điện thời Joseon như Gyeongbokgung và Changdeokgung được bảo tồn rất tốt. Những công trình lịch sử này hòa quyện cùng các tòa nhà hiện đại làm cho vẻ đẹp của Seoul thêm rực rỡ. Andong là thành phố nơi văn hóa Nho giáo thời Joseon vẫn còn lưu giữ trọn vẹn. Ở làng Hahoe, những ngôi nhà truyền thống được bảo tồn nguyên trạng. Gyeongju từng là kinh đô cũ của vương triều Silla nên lưu giữ nhiều di sản văn hóa đa dạng. Chùa Bulguksa và hang Seokguram là những di sản văn hóa tiêu biểu tượng trưng cho văn hóa Phật giáo thời Silla."
    },
    {
      id: 6,
      prompt: "[6] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "가: 이번 휴가 때 뭐 하려고 해요?\n나: 친구하고 제주도에 (          ).",
      options: [
        "① 가려고 해요",
        "② 가으려고 해요",
        "③ 갈으려고 해요",
        "④ 가고 때요"
      ],
      correctIndex: 0,
      explanation: "가다 không có 받침 → cộng -려고 해요 = ① 가려고 해요 (định đi đảo Jeju)."
    },
    {
      id: 7,
      prompt: "[7] 다음 중 문법적으로 맞는 문장을 고르십시오.",
      options: [
        "① 시간이 있을 때 여행을 가려고 해요.",
        "② 주말 때 여행을 가려고 해요.",
        "③ 오후 때 책을 읽을 거예요.",
        "④ 음식을 만들을 때 기분이 좋아요."
      ],
      correctIndex: 0,
      explanation: "① đúng ngữ pháp (있다 + 을 때 → 있을 때; 가다 + 려고 해요 → 가려고 해요). ② và ③ sai vì không dùng 때 sau 주말, 오후 (phải dùng 에); ④ sai vì 만들다 có 받침 ㄹ phải là 만들 때."
    },
    {
      id: 8,
      prompt: "[8] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      passage: "경주에 가면 불국사 같은 (          )를 구경하고 싶습니다.",
      options: [
        "① 유적지",
        "② 해수욕장",
        "③ 온천",
        "④ 놀이공원"
      ],
      correctIndex: 0,
      explanation: "불국사 (chùa Bulguksa) là khu di tích lịch sử ở Gyeongju → ① 유적지 đúng. ② 해수욕장 (bãi tắm biển), ③ 온천 (suối nước nóng), ④ 놀이공원 (công viên giải trí)."
    }
  ]
};
