const LESSON_DATA = {
  meta: {
    title: "Bài 5: 날짜와 요일 (Ngày và Thứ)",
    book: "EPS-TOPIK Quyển 1 (Bản mới)",
    pdfPath: "./assets/pdf/Dap_an_Bai_5_EPS.pdf",
    mqttBroker: "wss://broker.emqx.io:8084/mqtt",
    mqttTopicBase: "eps-topik-vn/bai5-ngay-va-thu"
  },

  listening: [
    {
      id: 1,
      audio: "./assets/audio/q01.mp3",
      options: ["6월 14일", "9월 14일", "6월 24일", "10월 14일"],
      correctIndex: 0,
      answer: "6월 14일",
      pronunciation: "[유월 십싸일]",
      explanation: "Tháng 6 đọc rút gọn là [유월], 14일 đọc là [십싸일]."
    },
    {
      id: 2,
      audio: "./assets/audio/q02.mp3",
      options: ["11월 25일", "10월 25일", "10월 15일", "4월 25일"],
      correctIndex: 1,
      answer: "10월 25일",
      pronunciation: "[시월 이시보일]",
      explanation: "Tháng 10 đọc rút gọn là [시월], 25일 nối âm là [이시보일]."
    },
    {
      id: 3,
      audio: "./assets/audio/q03.mp3",
      options: ["2월 1일", "2월 2일", "1월 2일", "1월 1일"],
      correctIndex: 2,
      answer: "1월 2일",
      pronunciation: "[이뤌 이일]",
      explanation: "1월 nối âm thành [이뤌] (có âm ㄹ), khác với 2월 [이월]."
    },
    {
      id: 4,
      audio: "./assets/audio/q04.mp3",
      options: ["6월 3일", "9월 4일", "10월 3일", "9월 3일"],
      correctIndex: 3,
      answer: "9월 3일",
      pronunciation: "[구월 사밀]",
      explanation: "3일 nối âm thành [사밀], khác với 4일 [사일]."
    },
    {
      id: 5,
      audio: "./assets/audio/q05.mp3",
      options: ["8월 15일", "8월 25일", "4월 15일", "7월 15일"],
      correctIndex: 0,
      answer: "8월 15일",
      pronunciation: "[파뤌 시보일]",
      explanation: "8월 15일 đọc nối âm là [파뤌 시보일]."
    },
    {
      id: 6,
      audio: "./assets/audio/q06.mp3",
      options: ["10월 4일", "11월 4일", "11월 3일", "12월 4일"],
      correctIndex: 1,
      answer: "11월 4일",
      pronunciation: "[시비뤌 사일]",
      explanation: "11월 nối âm liên tiếp thành [시비뤌]."
    },
    {
      id: 7,
      audio: "./assets/audio/q07.mp3",
      options: ["9월 6일", "6월 16일", "6월 6일", "7월 6일"],
      correctIndex: 2,
      answer: "6월 6일",
      pronunciation: "[유월 유길]",
      explanation: "Tháng 6 đọc là [유월], còn ngày 6 nối âm thành [유길]."
    },
    {
      id: 8,
      audio: "./assets/audio/q08.mp3",
      options: ["4월 16일", "3월 26일", "3월 6일", "3월 16일"],
      correctIndex: 3,
      answer: "3월 16일",
      pronunciation: "[사뭘 심뉴길]",
      explanation: "16일 biến âm đặc biệt thành [심뉴길]."
    },
    {
      id: 9,
      audio: "./assets/audio/q09.mp3",
      options: ["12월 24일", "11월 24일", "12월 14일", "2월 24일"],
      correctIndex: 0,
      answer: "12월 24일",
      pronunciation: "[시비월 이십싸일]",
      explanation: "12월 24일 đọc là [시비월 이십싸일]."
    },
    {
      id: 10,
      audio: "./assets/audio/q10.mp3",
      options: ["3월 8일", "4월 8일", "4월 18일", "8월 4일"],
      correctIndex: 1,
      answer: "4월 8일",
      pronunciation: "[사월 파릴]",
      explanation: "8일 nối âm thành [파릴]."
    },
    {
      id: 11,
      audio: "./assets/audio/q11.mp3",
      options: ["1월 7일", "7월 1일", "7월 7일", "8월 7일"],
      correctIndex: 2,
      answer: "7월 7일",
      pronunciation: "[치뤌 치릴]",
      explanation: "7월 7일 đọc nối âm là [치뤌 치릴]."
    },
    {
      id: 12,
      audio: "./assets/audio/q12.mp3",
      options: ["5월 2일", "5월 12일", "9월 20일", "5월 20일"],
      correctIndex: 3,
      answer: "5월 20일",
      pronunciation: "[오월 이시빌]",
      explanation: "20일 nối âm thành [이시빌]."
    }
  ],

  particles: [
    { id: 1, sentence: "월요일 ( ? ) 일해요.", answer: "에", explanation: "Thứ trong tuần là mốc cố định -> dùng 에" },
    { id: 2, sentence: "그저께 ( ? ) 영화를 봤어요.", answer: "X", explanation: "그저께 (hôm kia) không đi với 에" },
    { id: 3, sentence: "매일 ( ? ) 한국어를 공부해요.", answer: "X", explanation: "매일 (hàng ngày) mang nghĩa tần suất -> không dùng 에" },
    { id: 4, sentence: "주말 ( ? ) 집에서 쉬어요.", answer: "에", explanation: "주말 (cuối tuần) có dùng 에" },
    { id: 5, sentence: "모레 ( ? ) 병원에 갈 거예요.", answer: "X", explanation: "모레 (ngày kia) không đi với 에" },
    { id: 6, sentence: "매달 ( ? ) 고향에 돈을 보내요.", answer: "X", explanation: "매달 (hàng tháng) có chữ 매 -> không dùng 에" },
    { id: 7, sentence: "작년 ( ? ) 한국에 왔어요.", answer: "에", explanation: "작년 (năm ngoái) có dùng 에" },
    { id: 8, sentence: "주마다 ( ? ) 운동해요.", answer: "X", explanation: "Từ có đuôi 마다 không đi với 에" },
    { id: 9, sentence: "10월 1일 ( ? ) 친구가 와요.", answer: "에", explanation: "Ngày tháng cụ thể có dùng 에" },
    { id: 10, sentence: "해마다 ( ? ) 설날에 고향에 가요.", answer: "X", explanation: "해마다 (hàng năm) có đuôi 마다 -> không dùng 에" },
    { id: 11, sentence: "어제 ( ? ) 시장에 갔어요.", answer: "X", explanation: "어제 (hôm qua) không đi với 에" },
    { id: 12, sentence: "다음 주 ( ? ) 시험을 봐요.", answer: "에", explanation: "다음 주 (tuần sau) có dùng 에" },
    { id: 13, sentence: "날마다 ( ? ) 일해요.", answer: "X", explanation: "날마다 (mỗi ngày) không đi với 에" },
    { id: 14, sentence: "매월 ( ? ) 월급을 받아요.", answer: "X", explanation: "매월 (hàng tháng) không đi với 에" }
  ],

  pastVerbs: [
    { id: 1, branch: 1, branchColor: "blue", branchLabel: "Nhánh 1: Nguyên âm ㅏ / ㅗ -> + 았어요", base: "자다", past: "잤어요", meaning: "đã ngủ", note: "ㅏ + 았 -> 았 (rút gọn 잤어요)", audio: "./assets/audio/v01.mp3" },
    { id: 2, branch: 1, branchColor: "blue", branchLabel: "Nhánh 1: Nguyên âm ㅏ / ㅗ -> + 았어요", base: "가다", past: "갔어요", meaning: "đã đi", note: "ㅏ + 았 -> 았 (rút gọn 갔어요)", audio: "./assets/audio/v02.mp3" },
    { id: 3, branch: 1, branchColor: "blue", branchLabel: "Nhánh 1: Nguyên âm ㅏ / ㅗ -> + 았어요", base: "오다", past: "왔어요", meaning: "đã đến", note: "ㅗ + 았 = 왔", audio: "./assets/audio/v03.mp3" },
    { id: 4, branch: 1, branchColor: "blue", branchLabel: "Nhánh 1: Nguyên âm ㅏ / ㅗ -> + 았어요", base: "보다", past: "봤어요", meaning: "đã xem", note: "ㅗ + 았 = 봤", audio: "./assets/audio/v04.mp3" },
    { id: 5, branch: 1, branchColor: "blue", branchLabel: "Nhánh 1: Nguyên âm ㅏ / ㅗ -> + 았어요", base: "만나다", past: "만났어요", meaning: "đã gặp", note: "ㅏ + 았 -> 았 (만났어요)", audio: "./assets/audio/v05.mp3" },

    { id: 6, branch: 2, branchColor: "green", branchLabel: "Nhánh 2: Đuôi 하다 -> đổi thành 했어요", base: "일하다", past: "일했어요", meaning: "đã làm việc", note: "하다 -> 했어요", audio: "./assets/audio/v06.mp3" },
    { id: 7, branch: 2, branchColor: "green", branchLabel: "Nhánh 2: Đuôi 하다 -> đổi thành 했어요", base: "운동하다", past: "운동했어요", meaning: "đã tập thể dục", note: "하다 -> 했어요", audio: "./assets/audio/v07.mp3" },
    { id: 8, branch: 2, branchColor: "green", branchLabel: "Nhánh 2: Đuôi 하다 -> đổi thành 했어요", base: "요리하다", past: "요리했어요", meaning: "đã nấu ăn", note: "하다 -> 했어요", audio: "./assets/audio/v08.mp3" },
    { id: 9, branch: 2, branchColor: "green", branchLabel: "Nhánh 2: Đuôi 하다 -> đổi thành 했어요", base: "공부하다", past: "공부했어요", meaning: "đã học", note: "하다 -> 했어요", audio: "./assets/audio/v09.mp3" },
    { id: 10, branch: 2, branchColor: "green", branchLabel: "Nhánh 2: Đuôi 하다 -> đổi thành 했어요", base: "쇼핑하다", past: "쇼핑했어요", meaning: "đã mua sắm", note: "하다 -> 했어요", audio: "./assets/audio/v10.mp3" },

    { id: 11, branch: 3, branchColor: "orange", branchLabel: "Nhánh 3: Nguyên âm còn lại -> + 었어요", base: "먹다", past: "먹었어요", meaning: "đã ăn", note: "ㅓ + 었어요 -> 먹었어요", audio: "./assets/audio/v11.mp3" },
    { id: 12, branch: 3, branchColor: "orange", branchLabel: "Nhánh 3: Nguyên âm còn lại -> + 었어요", base: "쉬다", past: "쉬었어요", meaning: "đã nghỉ ngơi", note: "ㅟ + 었어요 -> 쉬었어요", audio: "./assets/audio/v12.mp3" },
    { id: 13, branch: 3, branchColor: "orange", branchLabel: "Nhánh 3: Nguyên âm còn lại -> + 었어요", base: "읽다", past: "읽었어요", meaning: "đã đọc", note: "Nối âm [일거써요]", audio: "./assets/audio/v13.mp3" },
    { id: 14, branch: 3, branchColor: "orange", branchLabel: "Nhánh 3: Nguyên âm còn lại -> + 었어요", base: "마시다", past: "마셨어요", meaning: "đã uống", note: "ㅣ + ㅓ = ㅕ (마셨어요)", audio: "./assets/audio/v14.mp3" }
  ],

  reading: [
    {
      id: 1,
      prompt: "[1~2] 다음 단어와 관계있는 것은 무엇입니까?",
      box: "7월 15일",
      passage: "",
      options: ["① 이름", "② 계절", "③ 날짜", "④ 시간"],
      correctIndex: 2,
      explanation: "7월 15일 (ngày 15 tháng 7) là ngày tháng -> chọn ③ 날짜."
    },
    {
      id: 2,
      prompt: "[1~2] 다음 단어와 관계있는 것은 무엇입니까?",
      box: "토요일, 일요일",
      passage: "",
      options: ["① 평일", "② 장소", "③ 주말", "④ 물건"],
      correctIndex: 2,
      explanation: "토요일 (Thứ Bảy) và 일요일 (Chủ nhật) là cuối tuần -> chọn ③ 주말."
    },
    {
      id: 3,
      prompt: "[3~4] 다음 중 밑줄 친 부분이 맞는 문장을 고르십시오.",
      box: "",
      passage: "",
      options: [
        "① 옷장가 있어요.",
        "② 저는 농부이 아닙니다.",
        "③ 저는 텔레비전를 봐요.",
        "④ 선생님은 한국 사람입니다."
      ],
      correctIndex: 3,
      explanation: "선생님 kết thúc bằng phụ âm nên đi với tiểu từ 은. (Đúng của các câu khác: ① 옷장이, ② 농부가, ③ 텔레비전을)."
    },
    {
      id: 4,
      prompt: "[3~4] 다음 중 밑줄 친 부분이 맞는 문장을 고르십시오.",
      box: "",
      passage: "",
      options: [
        "① 주말에 일하았어요.",
        "② 어제 신문을 읽었어요.",
        "③ 작년에 한국에 오였어요.",
        "④ 수요일에 영화관에 가었어요."
      ],
      correctIndex: 1,
      explanation: "읽다 chia quá khứ là 읽었어요. (Đúng của các câu khác: ① 일했어요, ③ 왔어요, ④ 갔어요)."
    },
    {
      id: 5,
      prompt: "5. 다음 글을 읽고 내용과 같은 것을 고르십시오.",
      box: "",
      passage: "한국의 달력은 양력과 음력을 함께 표시합니다. 회사와 학교의 일정, 국경일 등은 양력을 기준으로 합니다. 그러나 설날, 추석과 같은 전통 명절은 음력을 기준으로 합니다. 생일의 경우에도 양력을 기준으로 하는 사람이 있고, 음력을 기준으로 하는 사람이 있습니다. 이처럼 한국에서는 양력과 음력이 모두 사용됩니다.",
      vocab: [
        { kr: "달력", vi: "lịch" },
        { kr: "양력 / 음력", vi: "dương lịch / âm lịch" },
        { kr: "함께 표시하다", vi: "hiển thị cùng nhau" },
        { kr: "일정", vi: "lịch trình" },
        { kr: "국경일", vi: "ngày lễ quốc gia" },
        { kr: "기준으로 하다", vi: "lấy làm tiêu chuẩn / dựa theo" },
        { kr: "그러나", vi: "tuy nhiên, nhưng" },
        { kr: "전통 명절", vi: "ngày lễ truyền thống (설날: Tết, 추석: Trung Thu)" },
        { kr: "경우", vi: "trường hợp" },
        { kr: "기념하다", vi: "kỷ niệm" },
        { kr: "이처럼 / 모두", vi: "như vậy / tất cả" },
        { kr: "사용되다", vi: "được sử dụng" }
      ],
      translation: "Lịch của Hàn Quốc hiển thị cả dương lịch và âm lịch cùng nhau. Lịch trình của công ty và trường học, các ngày lễ quốc gia... đều lấy dương lịch làm tiêu chuẩn. Tuy nhiên, các ngày lễ truyền thống như Tết Nguyên Đán (Seollal), Trung Thu (Chuseok) thì lấy âm lịch làm tiêu chuẩn. Ngay cả trường hợp sinh nhật cũng có người lấy dương lịch làm tiêu chuẩn, và có người lấy âm lịch làm tiêu chuẩn. Như vậy, ở Hàn Quốc cả dương lịch và âm lịch đều được sử dụng.",
      options: [
        "① 한국에는 음력 달력이 따로 있습니다.",
        "② 회사의 일정은 음력을 기준으로 합니다.",
        "③ 음력으로 생일을 기념하는 사람도 있습니다.",
        "④ 한국의 전통 명절은 양력을 기준으로 합니다."
      ],
      correctIndex: 2,
      explanation: "Trong đoạn văn có câu: '음력을 기준으로 하는 사람이 있습니다' -> Có người kỷ niệm sinh nhật theo âm lịch."
    },
    {
      id: 6,
      prompt: "6. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "( ____ ) 영화를 봤어요.",
      passage: "",
      options: ["① 내일", "② 모레", "③ 그저께", "④ 매일"],
      correctIndex: 2,
      explanation: "봤어요 là thì quá khứ nên chọn 그저께 (hôm kia) và không đi với tiểu từ 에."
    },
    {
      id: 7,
      prompt: "7. 다음 중 문법적으로 맞는 문장을 고르십시오.",
      box: "",
      passage: "",
      options: [
        "① 매일 에 운동해요.",
        "② 어제에 일했어요.",
        "③ 주말마다 쉬어요.",
        "④ 모레에 병원에 가요."
      ],
      correctIndex: 2,
      explanation: "Từ có đuôi 마다 (주말마다) không dùng với 에. Các câu ① 매일, ② 어제, ④ 모레 đều sai vì có 에."
    },
    {
      id: 8,
      prompt: "8. 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
      box: "작년에 한국에 ( ____ ).",
      passage: "",
      options: ["① 와요", "② 왔어요", "③ 오였어요", "④ 오았어요"],
      correctIndex: 1,
      explanation: "작년 (năm ngoái) là quá khứ nên 오다 chia thành 왔어요 (ㅗ + 았 = 왔)."
    }
  ]
};
