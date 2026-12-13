const LESSON_DATA = {
  meta: {
    lessonNumber: 5,
    titleKr: "날짜와 요일",
    titleVi: "Ngày và Thứ",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-phuong-han/bai5",
    pdfPath: "./assets/pdf/Dap_an_Bai_5_EPS.pdf"
  },

  // TAB 1: LUYỆN NGHE THỨ, NGÀY & THÁNG (12 câu trắc nghiệm 4 đáp án)
  listening: [
    {
      id: 1,
      level: "Nghe phân biệt: Thứ trong tuần",
      audio: "./assets/audio/q01.mp3",
      transcript: "목요일",
      translation: "Thứ Năm",
      answer: "목요일",
      options: ["목요일", "월요일", "금요일", "일요일"],
      correctIndex: 0,
      explanation: "목요일 (thứ Năm) bắt đầu bằng phụ âm ㅁ, khác với 월요일 (thứ Hai) và 금요일 (thứ Sáu)."
    },
    {
      id: 2,
      level: "Nghe phân biệt: Thứ trong tuần",
      audio: "./assets/audio/q02.mp3",
      transcript: "월요일",
      translation: "Thứ Hai",
      answer: "월요일",
      options: ["일요일", "월요일", "화요일", "수요일"],
      correctIndex: 1,
      explanation: "월요일 (thứ Hai) bắt đầu bằng nguyên âm đôi 워, khác với 일요일 (Chủ Nhật)."
    },
    {
      id: 3,
      level: "Nghe phân biệt: Tháng đặc biệt",
      audio: "./assets/audio/q03.mp3",
      transcript: "유월",
      translation: "Tháng 6",
      answer: "6월",
      options: ["9월", "5월", "6월", "7월"],
      correctIndex: 2,
      explanation: "Tháng 6 (6월) trong tiếng Hàn đọc là 유월, khác với 9월 (구월 — tháng 9)."
    },
    {
      id: 4,
      level: "Nghe phân biệt: Tháng đặc biệt",
      audio: "./assets/audio/q04.mp3",
      transcript: "시월",
      translation: "Tháng 10",
      answer: "10월",
      options: ["11월", "12월", "4월", "10월"],
      correctIndex: 3,
      explanation: "Tháng 10 (10월) đọc rút gọn là 시월, khác với 11월 (십일월 — tháng 11)."
    },
    {
      id: 5,
      level: "Nghe phân biệt: Ngày & Tháng",
      audio: "./assets/audio/q05.mp3",
      transcript: "시월 십칠일",
      translation: "Ngày 17 tháng 10",
      answer: "10월 17일",
      options: ["10월 17일", "10월 7일", "11월 17일", "4월 17일"],
      correctIndex: 0,
      explanation: "Ngày 17 tháng 10 (10월 17일) đọc là 시월 십칠일: tháng 10 (시월) và ngày 17 (십칠일)."
    },
    {
      id: 6,
      level: "Nghe phân biệt: Ngày & Tháng",
      audio: "./assets/audio/q06.mp3",
      transcript: "일월 이일",
      translation: "Ngày 2 tháng 1",
      answer: "1월 2일",
      options: ["2월 1일", "1월 2일", "1월 12일", "2월 2일"],
      correctIndex: 1,
      explanation: "Ngày 2 tháng 1 (1월 2일 — 일월 이일) đảo ngược thứ tự số với ngày 1 tháng 2 (2월 1일 — 이월 일일)."
    },
    {
      id: 7,
      level: "Nghe phân biệt: Ngày & Tháng",
      audio: "./assets/audio/q07.mp3",
      transcript: "삼월 십사일",
      translation: "Ngày 14 tháng 3",
      answer: "3월 14일",
      options: ["4월 13일", "3월 24일", "3월 14일", "4월 3일"],
      correctIndex: 2,
      explanation: "Ngày 14 tháng 3 (3월 14일) đọc là 삼월 십사일."
    },
    {
      id: 8,
      level: "Nghe phân biệt: Ngày & Tháng",
      audio: "./assets/audio/q08.mp3",
      transcript: "팔월 이십일일",
      translation: "Ngày 21 tháng 8",
      answer: "8월 21일",
      options: ["8월 11일", "7월 21일", "9월 22일", "8월 21일"],
      correctIndex: 3,
      explanation: "Ngày 21 tháng 8 (8월 21일) đọc là 팔월 이십일일 (이십일 = 21)."
    },
    {
      id: 9,
      level: "Nghe phân biệt: Mốc thời gian",
      audio: "./assets/audio/q09.mp3",
      transcript: "그저께",
      translation: "Hôm kia",
      answer: "그저께",
      options: ["그저께", "어제", "오늘", "모레"],
      correctIndex: 0,
      explanation: "그저께 nghĩa là hôm kia, gồm 3 âm tiết rõ ràng."
    },
    {
      id: 10,
      level: "Nghe phân biệt: Mốc thời gian",
      audio: "./assets/audio/q10.mp3",
      transcript: "모레",
      translation: "Ngày kia",
      answer: "모레",
      options: ["내일", "모레", "어제", "매일"],
      correctIndex: 1,
      explanation: "모레 nghĩa là ngày kia, bắt đầu bằng phụ âm ㅁ."
    },
    {
      id: 11,
      level: "Nghe phân biệt: Thứ trong tuần",
      audio: "./assets/audio/q11.mp3",
      transcript: "수요일",
      translation: "Thứ Tư",
      answer: "수요일",
      options: ["토요일", "화요일", "수요일", "금요일"],
      correctIndex: 2,
      explanation: "수요일 (thứ Tư) bắt đầu bằng 수, khác với 토요일 (thứ Bảy)."
    },
    {
      id: 12,
      level: "Nghe phân biệt: Ngày & Tháng",
      audio: "./assets/audio/q12.mp3",
      transcript: "십이월 이십오일",
      translation: "Ngày 25 tháng 12",
      answer: "12월 25일",
      options: ["11월 25일", "10월 15일", "2월 25일", "12월 25일"],
      correctIndex: 3,
      explanation: "Ngày 25 tháng 12 (12월 25일 — Giáng sinh) đọc là 십이월 이십오일."
    }
  ],

  // TAB 2: FLASHCARD TỪ VỰNG THỨ, NGÀY THÁNG & TỪ EPS (36 thẻ đơn lẻ: 1 thẻ = 1 từ vựng)
  vocab: [
    { id: "v01", group: "time", groupColor: "blue", groupLabel: "Thứ & Mốc thời gian", meaning: "Thứ Hai", korean: "월요일", audio: "./assets/audio/v01.mp3" },
    { id: "v02", group: "time", groupColor: "blue", groupLabel: "Thứ & Mốc thời gian", meaning: "Thứ Ba", korean: "화요일", audio: "./assets/audio/v02.mp3" },
    { id: "v03", group: "time", groupColor: "blue", groupLabel: "Thứ & Mốc thời gian", meaning: "Thứ Tư", korean: "수요일", audio: "./assets/audio/v03.mp3" },
    { id: "v04", group: "time", groupColor: "blue", groupLabel: "Thứ & Mốc thời gian", meaning: "Thứ Năm", korean: "목요일", audio: "./assets/audio/v04.mp3" },
    { id: "v05", group: "time", groupColor: "blue", groupLabel: "Thứ & Mốc thời gian", meaning: "Thứ Sáu", korean: "금요일", audio: "./assets/audio/v05.mp3" },
    { id: "v06", group: "time", groupColor: "blue", groupLabel: "Thứ & Mốc thời gian", meaning: "Thứ Bảy", korean: "토요일", audio: "./assets/audio/v06.mp3" },
    { id: "v07", group: "time", groupColor: "blue", groupLabel: "Thứ & Mốc thời gian", meaning: "Chủ Nhật", korean: "일요일", audio: "./assets/audio/v07.mp3" },
    { id: "v08", group: "time", groupColor: "blue", groupLabel: "Thứ & Mốc thời gian", meaning: "ngày thường (T2–T6)", korean: "평일", audio: "./assets/audio/v08.mp3" },
    { id: "v09", group: "time", groupColor: "blue", groupLabel: "Thứ & Mốc thời gian", meaning: "cuối tuần (T7–CN)", korean: "주말", audio: "./assets/audio/v09.mp3" },
    { id: "v10", group: "time", groupColor: "blue", groupLabel: "Thứ & Mốc thời gian", meaning: "hôm qua", korean: "어제", audio: "./assets/audio/v10.mp3" },
    { id: "v11", group: "time", groupColor: "blue", groupLabel: "Thứ & Mốc thời gian", meaning: "hôm nay", korean: "오늘", audio: "./assets/audio/v11.mp3" },
    { id: "v12", group: "time", groupColor: "blue", groupLabel: "Thứ & Mốc thời gian", meaning: "ngày mai", korean: "내일", audio: "./assets/audio/v12.mp3" },

    { id: "v13", group: "date", groupColor: "green", groupLabel: "Tháng & Ngày", meaning: "Tháng 1", korean: "일월", audio: "./assets/audio/v13.mp3" },
    { id: "v14", group: "date", groupColor: "green", groupLabel: "Tháng & Ngày", meaning: "Tháng 2", korean: "이월", audio: "./assets/audio/v14.mp3" },
    { id: "v15", group: "date", groupColor: "green", groupLabel: "Tháng & Ngày", meaning: "Tháng 3", korean: "삼월", audio: "./assets/audio/v15.mp3" },
    { id: "v16", group: "date", groupColor: "green", groupLabel: "Tháng & Ngày", meaning: "Tháng 4", korean: "사월", audio: "./assets/audio/v16.mp3" },
    { id: "v17", group: "date", groupColor: "green", groupLabel: "Tháng & Ngày", meaning: "Tháng 5", korean: "오월", audio: "./assets/audio/v17.mp3" },
    { id: "v18", group: "date", groupColor: "green", groupLabel: "Tháng & Ngày", meaning: "Tháng 6 (đặc biệt)", korean: "유월", audio: "./assets/audio/v18.mp3" },
    { id: "v19", group: "date", groupColor: "green", groupLabel: "Tháng & Ngày", meaning: "Tháng 7", korean: "칠월", audio: "./assets/audio/v19.mp3" },
    { id: "v20", group: "date", groupColor: "green", groupLabel: "Tháng & Ngày", meaning: "Tháng 8", korean: "팔월", audio: "./assets/audio/v20.mp3" },
    { id: "v21", group: "date", groupColor: "green", groupLabel: "Tháng & Ngày", meaning: "Tháng 9", korean: "구월", audio: "./assets/audio/v21.mp3" },
    { id: "v22", group: "date", groupColor: "green", groupLabel: "Tháng & Ngày", meaning: "Tháng 10 (đặc biệt)", korean: "시월", audio: "./assets/audio/v22.mp3" },
    { id: "v23", group: "date", groupColor: "green", groupLabel: "Tháng & Ngày", meaning: "Tháng 11", korean: "십일월", audio: "./assets/audio/v23.mp3" },
    { id: "v24", group: "date", groupColor: "green", groupLabel: "Tháng & Ngày", meaning: "Tháng 12", korean: "십이월", audio: "./assets/audio/v24.mp3" },

    { id: "v25", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "Dương lịch", korean: "양력", audio: "./assets/audio/v25.mp3" },
    { id: "v26", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "Âm lịch", korean: "음력", audio: "./assets/audio/v26.mp3" },
    { id: "v27", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "Tết Nguyên Đán", korean: "설날", audio: "./assets/audio/v27.mp3" },
    { id: "v28", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "Tết Trung Thu", korean: "추석", audio: "./assets/audio/v28.mp3" },
    { id: "v29", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "Ngày Quốc lễ", korean: "국경일", audio: "./assets/audio/v29.mp3" },
    { id: "v30", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "Ngày nghỉ lễ chính thức", korean: "공휴일", audio: "./assets/audio/v30.mp3" },
    { id: "v31", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "Ngày nghỉ bù", korean: "대체휴일", audio: "./assets/audio/v31.mp3" },
    { id: "v32", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "hôm kia", korean: "그저께", audio: "./assets/audio/v32.mp3" },
    { id: "v33", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "ngày kia", korean: "모레", audio: "./assets/audio/v33.mp3" },
    { id: "v34", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "hàng tháng", korean: "매달", audio: "./assets/audio/v34.mp3" },
    { id: "v35", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "hàng tuần / mỗi tuần", korean: "주마다", audio: "./assets/audio/v35.mp3" },
    { id: "v36", group: "eps", groupColor: "orange", groupLabel: "Từ vựng EPS bổ sung", meaning: "rạp chiếu phim", korean: "영화관", audio: "./assets/audio/v36.mp3" }
  ],

  // TAB 3: FLASHCARD CHIA THÌ QUÁ KHỨ '-았어요 / -었어요 / -했어요' (15 thẻ)
  grammar: [
    { id: "g01", branch: "at", branchColor: "blue", branchLabel: "Nhóm -았어요", promptVi: "가다 (đi)", korean: "갔어요", note: "Trùng ㅏ nên gộp thành 갔어요", audio: "./assets/audio/g01.mp3" },
    { id: "g02", branch: "at", branchColor: "blue", branchLabel: "Nhóm -았어요", promptVi: "자다 (ngủ)", korean: "잤어요", note: "Trùng ㅏ nên gộp thành 잤어요", audio: "./assets/audio/g02.mp3" },
    { id: "g03", branch: "at", branchColor: "blue", branchLabel: "Nhóm -았어요", promptVi: "만나다 (gặp)", korean: "만났어요", note: "Trùng ㅏ nên gộp thành 만났어요", audio: "./assets/audio/g03.mp3" },
    { id: "g04", branch: "at", branchColor: "blue", branchLabel: "Nhóm -았어요", promptVi: "오다 (đến)", korean: "왔어요", note: "ㅗ + 았 gộp thành 왔", audio: "./assets/audio/g04.mp3" },
    { id: "g05", branch: "at", branchColor: "blue", branchLabel: "Nhóm -았어요", promptVi: "보다 (xem)", korean: "봤어요", note: "ㅗ + 았 gộp thành 봤", audio: "./assets/audio/g05.mp3" },

    { id: "g06", branch: "eot", branchColor: "green", branchLabel: "Nhóm -었어요", promptVi: "먹다 (ăn)", korean: "먹었어요", note: "Nguyên âm khác ㅏ/ㅗ → + 었어요", audio: "./assets/audio/g06.mp3" },
    { id: "g07", branch: "eot", branchColor: "green", branchLabel: "Nhóm -었어요", promptVi: "읽다 (đọc)", korean: "읽었어요", note: "Nguyên âm khác ㅏ/ㅗ → + 었어요", audio: "./assets/audio/g07.mp3" },
    { id: "g08", branch: "eot", branchColor: "green", branchLabel: "Nhóm -었어요", promptVi: "쉬다 (nghỉ ngơi)", korean: "쉬었어요", note: "Nguyên âm khác ㅏ/ㅗ → + 었어요", audio: "./assets/audio/g08.mp3" },
    { id: "g09", branch: "eot", branchColor: "green", branchLabel: "Nhóm -었어요", promptVi: "마시다 (uống)", korean: "마셨어요", note: "ㅣ + 었 gộp thành 셨", audio: "./assets/audio/g09.mp3" },
    { id: "g10", branch: "eot", branchColor: "green", branchLabel: "Nhóm -었어요", promptVi: "쓰다 (viết / dùng)", korean: "썼어요", note: "Lược bỏ ㅡ rồi cộng 었어요", audio: "./assets/audio/g10.mp3" },
    { id: "g11", branch: "eot", branchColor: "green", branchLabel: "Nhóm -었어요", promptVi: "배우다 (học)", korean: "배웠어요", note: "ㅜ + 었 gộp thành 웠", audio: "./assets/audio/g11.mp3" },

    { id: "g12", branch: "haet", branchColor: "orange", branchLabel: "Nhóm -했어요", promptVi: "일하다 (làm việc)", korean: "일했어요", note: "하다 đổi thành 했어요", audio: "./assets/audio/g12.mp3" },
    { id: "g13", branch: "haet", branchColor: "orange", branchLabel: "Nhóm -했어요", promptVi: "운동하다 (tập thể dục)", korean: "운동했어요", note: "하다 đổi thành 했어요", audio: "./assets/audio/g13.mp3" },
    { id: "g14", branch: "haet", branchColor: "orange", branchLabel: "Nhóm -했어요", promptVi: "쇼핑하다 (mua sắm)", korean: "쇼핑했어요", note: "하다 đổi thành 했어요", audio: "./assets/audio/g14.mp3" },
    { id: "g15", branch: "haet", branchColor: "orange", branchLabel: "Nhóm -했어요", promptVi: "요리하다 (nấu ăn)", korean: "요리했어요", note: "하다 đổi thành 했어요", audio: "./assets/audio/g15.mp3" }
  ],

  // TAB 4: BẪY TIỂU TỪ THỜI GIAN '에' (14 câu)
  particles: [
    { id: 1, sentence: "월요일 ( ? ) 한국어를 공부해요.", answer: "Dùng 에", explanation: "Thứ trong tuần là mốc thời gian cố định → dùng 에." },
    { id: 2, sentence: "오늘 ( ? ) 영화를 봐요.", answer: "Không dùng (X)", explanation: "오늘 là ngày tương đối → không dùng 에." },
    { id: 3, sentence: "5월 20일 ( ? ) 친구가 와요.", answer: "Dùng 에", explanation: "Ngày tháng cụ thể → dùng 에." },
    { id: 4, sentence: "어제 ( ? ) 빵을 먹었어요.", answer: "Không dùng (X)", explanation: "어제 là ngày tương đối → không dùng 에." },
    { id: 5, sentence: "주말 ( ? ) 집에서 쉬어요.", answer: "Dùng 에", explanation: "주말 là mốc thời gian cố định → dùng 에." },
    { id: 6, sentence: "내일 ( ? ) 병원에 가요.", answer: "Không dùng (X)", explanation: "내일 là ngày tương đối → không dùng 에." },
    { id: 7, sentence: "매일 ( ? ) 운동해요.", answer: "Không dùng (X)", explanation: "매일 chỉ tần suất lặp lại → không dùng 에." },
    { id: 8, sentence: "작년 ( ? ) 한국에 왔어요.", answer: "Dùng 에", explanation: "작년 là mốc năm cụ thể → dùng 에." },
    { id: 9, sentence: "그저께 ( ? ) 친구를 만났어요.", answer: "Không dùng (X)", explanation: "그저께 là ngày tương đối → không dùng 에." },
    { id: 10, sentence: "다음 주 ( ? ) 시험을 봐요.", answer: "Dùng 에", explanation: "다음 주 là mốc tuần cụ thể → dùng 에." },
    { id: 11, sentence: "매달 ( ? ) 고향에 돈을 보내요.", answer: "Không dùng (X)", explanation: "매달 chỉ tần suất lặp lại → không dùng 에." },
    { id: 12, sentence: "모레 ( ? ) 쇼핑해요.", answer: "Không dùng (X)", explanation: "모레 là ngày tương đối → không dùng 에." },
    { id: 13, sentence: "토요일 ( ? ) 요리했어요.", answer: "Dùng 에", explanation: "Thứ trong tuần → dùng 에." },
    { id: 14, sentence: "주마다 ( ? ) 등산해요.", answer: "Không dùng (X)", explanation: "주마다 có chữ 마다 chỉ tần suất → không dùng 에." }
  ],

  // TAB 5: THI THỬ ĐỌC HIỂU EPS-TOPIK (8 câu chuẩn CBT)
  reading: [
    {
      id: 1,
      prompt: "1. 다음 단어와 관계있는 것을 고르십시오.",
      box: "7월 15일",
      passage: "",
      options: [
        "① 이름",
        "② 계절",
        "③ 날짜",
        "④ 시간"
      ],
      correctIndex: 2,
      explanation: "\"7월 15일\" (ngày 15 tháng 7) là ngày tháng (날짜) → Chọn ③."
    },
    {
      id: 2,
      prompt: "2. 다음 단어와 관계있는 것을 고르십시오.",
      box: "토요일, 일요일",
      passage: "",
      options: [
        "① 평일",
        "② 장소",
        "③ 주말",
        "④ 물건"
      ],
      correctIndex: 2,
      explanation: "Thứ Bảy và Chủ Nhật (토요일, 일요일) là cuối tuần (주말) → Chọn ③."
    },
    {
      id: 3,
      prompt: "3. 다음 중 밑줄 친 부분이 맞는 문장을 고르십시오.",
      box: "",
      passage: "",
      options: [
        "① 옷장가 있어요.",
        "② 저는 농부이 아닙니다.",
        "③ 저는 텔레비전를 봐요.",
        "④ 선생님은 한국 사람입니다."
      ],
      correctIndex: 3,
      explanation: "④ \"선생님은 한국 사람입니다.\" đúng ngữ pháp. Các câu sai: ① 옷장이, ② 농부가, ③ 텔레비전을."
    },
    {
      id: 4,
      prompt: "4. 다음 중 밑줄 친 부분이 맞는 문장을 고르십시오.",
      box: "",
      passage: "",
      options: [
        "① 주말에 일하았어요.",
        "② 어제 신문을 읽었어요.",
        "③ 작년에 한국에 오였어요.",
        "④ 수요일에 영화관에 가었어요."
      ],
      correctIndex: 1,
      explanation: "② \"어제 신문을 읽었어요.\" chia đúng thì quá khứ. Các câu sai: ① 일했어요, ③ 왔어요, ④ 갔어요."
    },
    {
      id: 5,
      prompt: "5. 다음 글을 읽고 내용과 같은 것을 고르십시오.",
      box: "",
      passage: "한국의 달력은 양력과 음력을 함께 표시합니다. 회사와 학교의 일정, 국경일 등은 양력을 기준으로 합니다. 그러나 설날, 추석과 같은 전통 명절은 음력을 기준으로 합니다. 생일의 경우에도 양력을 기준으로 하는 사람이 있고, 음력을 기준으로 하는 사람이 있습니다. 이처럼 한국에서는 양력과 음력이 모두 사용됩니다.",
      vocab: [
        { kr: "달력", vi: "lịch" },
        { kr: "양력", vi: "dương lịch" },
        { kr: "음력", vi: "âm lịch" },
        { kr: "함께 표시하다", vi: "hiển thị cùng nhau" },
        { kr: "일정", vi: "lịch trình" },
        { kr: "국경일", vi: "ngày lễ quốc gia" },
        { kr: "기준으로 하다", vi: "lấy làm tiêu chuẩn / dựa theo" },
        { kr: "전통 명절", vi: "ngày lễ truyền thống (설날: Tết, 추석: Trung Thu)" },
        { kr: "기념하다", vi: "kỷ niệm" }
      ],
      translation: "Lịch của Hàn Quốc hiển thị cả dương lịch và âm lịch cùng nhau. Lịch trình của công ty và trường học, các ngày lễ quốc gia... đều lấy dương lịch làm tiêu chuẩn. Tuy nhiên, các ngày lễ truyền thống như Tết Nguyên Đán (Seollal), Trung Thu (Chuseok) thì lấy âm lịch làm tiêu chuẩn. Ngay cả trường hợp sinh nhật cũng có người lấy dương lịch làm tiêu chuẩn, và có người lấy âm lịch làm tiêu chuẩn. Như vậy, ở Hàn Quốc cả dương lịch và âm lịch đều được sử dụng.",
      options: [
        "① 한국에는 음력 달력이 따로 있습니다.",
        "② 회사의 일정은 음력을 기준으로 합니다.",
        "③ 음력으로 생일을 기념하는 사람도 있습니다.",
        "④ 한국의 전통 명절은 양력을 기준으로 합니다."
      ],
      correctIndex: 2,
      explanation: "Đoạn văn nêu rõ: \"생일의 경우에도 양력을 기준으로 하는 사람이 있고, 음력을 기준으로 하는 사람이 있습니다.\" → Có người kỷ niệm sinh nhật theo âm lịch."
    },
    {
      id: 6,
      prompt: "6. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "가: 오늘이 몇 월 며칠이에요?\n나: 10월 5일( ____ ).",
      passage: "",
      options: [
        "① 이에요",
        "② 예요",
        "③ 에요",
        "④ 아니에요"
      ],
      correctIndex: 0,
      explanation: "Danh từ \"일\" (ngày) có 받침 ㄹ nên dùng đuôi câu \"이에요\" → Chọn ①."
    },
    {
      id: 7,
      prompt: "7. 다음 중 문법적으로 맞는 문장을 고르십시오.",
      box: "",
      passage: "",
      options: [
        "① 그저께 친구를 만났어요.",
        "② 그저께에 친구를 만났어요.",
        "③ 매일은 운동했어요.",
        "④ 내일에 병원에 갔어요."
      ],
      correctIndex: 0,
      explanation: "그저께 (hôm kia) là ngày tương đối nên không dùng tiểu từ 에, và chia quá khứ 만났어요 → Chọn ①."
    },
    {
      id: 8,
      prompt: "8. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "한국에서는 설날과 추석을 ( ____ )으로 쇱니다.",
      passage: "",
      options: [
        "① 양력",
        "② 음력",
        "③ 요일",
        "④ 주말"
      ],
      correctIndex: 1,
      explanation: "Ở Hàn Quốc, Tết Nguyên Đán (설날) và Trung Thu (추석) được tính và đón theo Âm lịch (음력) → Chọn ②."
    }
  ]
};
